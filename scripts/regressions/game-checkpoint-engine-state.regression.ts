// #5077 regression: game checkpoints must restore the turn-game engine state (game_engine_state),
// not just the story + spatial snapshots. Loading a checkpoint used to rewind the narration and the
// map while an active turn-game (UNO/Chess/Poker/8-ball, and any future capability-package per-message
// game state) kept its post-checkpoint state.
//
// Two parts:
//   1) getLatestAtOrBefore(chatId, ts) selects the latest engine snapshot at/before a timestamp. The
//      engine state's own (message, swipe) anchor is INDEPENDENT of the game/spatial snapshot anchors
//      a checkpoint captures, so createdAt (set once, never mutated) is the reliable checkpoint-time
//      key.
//   2) End-to-end: after POST /game/checkpoint/load, getTurnGameView shows the checkpoint-time engine
//      state, not the post-checkpoint one. This exercises BOTH the restore-side clone and the
//      resolveTurnGameAnchor `checkpoint_restore` rule (without which the cloned row would stay
//      invisible behind the last real assistant message, so the restore write would be inert).
//
// The turn-game <-> checkpoint overlap is not reachable through normal play today (turn-games are
// conversation-mode only; checkpoints are game-mode), so the state is constructed directly. A tiny
// echo engine is registered so getTurnGameView has a valid engine and a trivially-comparable view.
import assert from "node:assert/strict";
import Fastify from "../../packages/server/node_modules/fastify/fastify.js";
// Import from the built dist (not src): the server runner resolves `@marinara-engine/shared` to
// dist/index.js via the package `exports`, and the turn-game engine registry is module-level state, so
// registering here must target the SAME module instance the runner reads or getTurnGameEngine won't
// see the echo engine.
import { registerTurnGameEngine, type AnyTurnGameEngine } from "../../packages/shared/dist/index.js";
import { gameRoutes } from "../../packages/server/src/routes/game.routes.js";
import { createChatsStorage } from "../../packages/server/src/services/storage/chats.storage.js";
import { createGameStateStorage } from "../../packages/server/src/services/storage/game-state.storage.js";
import { createGameEngineStateStorage } from "../../packages/server/src/services/storage/game-engine-state.storage.js";
import { COMBAT_DIRECTOR_NAMESPACE } from "../../packages/server/src/services/game/combat-director-session.js";
import { CYA_NAMESPACE } from "../../packages/server/src/services/game/cya-rules.js";
import {
  createCheckpointService,
  saveToldFightEnd,
  standingMessages,
} from "../../packages/server/src/services/game/checkpoint.service.js";
import { getTurnGameView } from "../../packages/server/src/services/turn-games/turn-game-runner.service.js";

const { getDB, closeDB } = await import("../../packages/server/src/db/connection.js");
const db = await getDB();
const chats = createChatsStorage(db);
const createdChatIds: string[] = [];
const engineStore = createGameEngineStateStorage(db);
const stateStore = createGameStateStorage(db);
const checkpointSvc = createCheckpointService(db);

const tick = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Minimal turn-game engine whose public view is just the parsed state, so we can assert on it
// directly. Only gameType + publicView are exercised by getTurnGameView / loadGame.
const ECHO_GAME = "checkpoint-restore-test";
const echoEngine = {
  gameType: ECHO_GAME,
  schemaVersion: 1,
  minPlayers: 1,
  maxPlayers: 8,
  publicView: (state: unknown) => state,
  isTerminal: () => ({ done: false }),
} as unknown as AnyTurnGameEngine;
const unregisterEngine = registerTurnGameEngine(echoEngine);

const mkEngineState = (chatId: string, messageId: string, marker: string) =>
  engineStore.create({
    chatId,
    messageId,
    swipeIndex: 0,
    gameType: ECHO_GAME,
    schemaVersion: 1,
    state: JSON.stringify({ marker }),
    committed: true,
  });

const emptyState = {
  swipeIndex: 0,
  date: "",
  time: "",
  location: "",
  weather: "",
  temperature: "",
  worldCustomFields: [],
  presentCharacters: [],
  recentEvents: [],
  playerStats: null,
  personaStats: null,
  fieldLocks: {},
  hiddenTrackerFields: [],
  committed: true,
} as unknown as Parameters<typeof stateStore.create>[0];

const app = Fastify();
app.decorate("db", db);
await app.register(gameRoutes, { prefix: "/api/game" });

try {
  // ── Part 1: getLatestAtOrBefore selects the checkpoint-time snapshot ──
  {
    const chat = await chats.create({ name: "engine ts key", mode: "game", characterIds: [] });
    assert.ok(chat);
    createdChatIds.push(chat.id);
    await mkEngineState(chat.id, "m1", "first");
    await tick(8);
    const midTs = (await engineStore.getLatest(chat.id))!.createdAt;
    await tick(8);
    await mkEngineState(chat.id, "m2", "second");
    await tick(8);
    await mkEngineState(chat.id, "m3", "third");

    const atOrBefore = await engineStore.getLatestAtOrBefore(chat.id, midTs);
    assert.ok(atOrBefore, "getLatestAtOrBefore returns a row at/before the reference timestamp");
    assert.equal(
      JSON.parse(atOrBefore.state).marker,
      "first",
      "getLatestAtOrBefore returns the latest snapshot at/before the reference timestamp, not a newer one",
    );
  }

  // ── Part 2: end-to-end restore rewinds the engine state ──
  {
    const chat = await chats.create({ name: "checkpoint engine restore", mode: "game", characterIds: [] });
    assert.ok(chat);
    createdChatIds.push(chat.id);

    // M1 assistant message + a game_state_snapshot at M1 (what the checkpoint captures) + the
    // checkpoint-time engine state.
    const m1 = await chats.createMessage({
      chatId: chat.id,
      role: "assistant",
      characterId: null,
      content: "turn 1",
    } as Parameters<typeof chats.createMessage>[0]);
    assert.ok(m1);
    await stateStore.create({ ...emptyState, chatId: chat.id, messageId: m1.id });
    await mkEngineState(chat.id, m1.id, "checkpoint");
    // A Choose Your Action fight, found under the message that began it.
    const mkFight = (messageId: string, round: number) =>
      engineStore.create({
        chatId: chat.id,
        messageId,
        swipeIndex: 0,
        gameType: CYA_NAMESPACE,
        schemaVersion: 1,
        state: JSON.stringify({ round }),
        committed: true,
      });
    const fightId = await mkFight(m1.id, 1);
    const openFight = (startMessageId: string) =>
      chats.patchMetadata(chat.id, {
        gameActiveState: "combat",
        gameCombatState: { combatStyle: "cya", startMessageId },
      });
    const openNow = async () => {
      const meta = JSON.parse((await chats.getById(chat.id))!.metadata as unknown as string);
      return [meta.gameActiveState, meta.gameCombatState?.startMessageId];
    };
    await openFight(m1.id);
    await tick(8);

    const snapshot = await stateStore.getLatest(chat.id);
    assert.ok(snapshot);
    const cpId = await checkpointSvc.create({
      chatId: chat.id,
      snapshotId: snapshot.id,
      spatialSnapshotId: null,
      messageId: snapshot.messageId,
      label: "test cp",
      triggerType: "manual",
      location: null,
      gameState: null,
      weather: null,
      timeOfDay: null,
      turnNumber: null,
    });
    await tick(8);

    // Post-checkpoint: a newer assistant message + a newer engine state.
    const m2 = await chats.createMessage({
      chatId: chat.id,
      role: "assistant",
      characterId: null,
      content: "turn 2",
    } as Parameters<typeof chats.createMessage>[0]);
    assert.ok(m2);
    await mkEngineState(chat.id, m2.id, "post");
    await engineStore.updateStateById(fightId, JSON.stringify({ round: 4 }));
    await mkFight(m2.id, 2);
    await openFight(m2.id);

    const beforeView = (await getTurnGameView(db, chat.id)) as { marker?: string } | null;
    assert.equal(beforeView?.marker, "post", "before restore, the turn-game shows the post-checkpoint state");

    const res = await app.inject({
      method: "POST",
      url: "/api/game/checkpoint/load",
      payload: { chatId: chat.id, checkpointId: cpId },
    });
    assert.equal(res.statusCode, 200, `checkpoint load should succeed: ${res.statusCode} ${res.body}`);
    const restoreMsgId = (JSON.parse(res.body) as { messageId: string }).messageId;

    // The checkpoint-time engine state was cloned onto the restore anchor.
    const clonedAtRestore = await engineStore.getByChatAndMessage(chat.id, restoreMsgId, 0);
    assert.ok(clonedAtRestore, "the restore cloned a turn-game engine row onto the restore anchor");
    assert.equal(
      JSON.parse(clonedAtRestore.state).marker,
      "checkpoint",
      "the checkpoint-time engine state is cloned onto the restore anchor",
    );

    // ...and it is what the game now shows (resolveTurnGameAnchor honours the checkpoint_restore
    // system message, so the cloned row is the visible one instead of the post-checkpoint state).
    const afterView = (await getTurnGameView(db, chat.id)) as { marker?: string } | null;
    assert.equal(afterView?.marker, "checkpoint", "after restore, the turn-game rewinds to the checkpoint-time state");
    const fights = await engineStore.listForChat(chat.id, CYA_NAMESPACE);
    assert.deepEqual(
      fights.map((row) => [row.messageId, JSON.parse(row.state).round]),
      [[m1.id, 1]],
      "a fight goes back to its round under its own message, and one begun since is gone",
    );
    assert.deepEqual(await openNow(), ["combat", m1.id], "the fight on the screen is the checkpoint's own");
    // An older checkpoint loaded in between takes the fight away: this one brings it back.
    await engineStore.deleteForChat(chat.id, CYA_NAMESPACE);
    for (const _again of [1, 2]) {
      const again = await app.inject({
        method: "POST",
        url: "/api/game/checkpoint/load",
        payload: { chatId: chat.id, checkpointId: cpId },
      });
      assert.equal(again.statusCode, 200, again.body);
      assert.deepEqual(
        (await engineStore.listForChat(chat.id, CYA_NAMESPACE)).map((row) => [
          row.messageId,
          JSON.parse(row.state).round,
        ]),
        [[m1.id, 1]],
        "a fight that is gone comes back with the checkpoint that has it",
      );
    }
  }

  // ── Part 3: a fight on the board, won, undone by a save and fought again ──
  {
    const chat = await chats.create({ name: "fight fought again", mode: "game", characterIds: [] });
    assert.ok(chat);
    createdChatIds.push(chat.id);
    const reply = await chats.createMessage({
      chatId: chat.id,
      role: "assistant",
      characterId: null,
      content: "They draw. [state: combat]",
    } as Parameters<typeof chats.createMessage>[0]);
    assert.ok(reply);
    await stateStore.create({ ...emptyState, chatId: chat.id, messageId: reply.id });
    const save = async (triggerType: "combat_start" | "combat_end") => {
      const snapshot = (await stateStore.getLatest(chat.id))!;
      await tick(8);
      const id = await checkpointSvc.create({
        chatId: chat.id,
        snapshotId: snapshot.id,
        messageId: snapshot.messageId,
        label: triggerType,
        triggerType,
        gameState: triggerType === "combat_start" ? "combat" : "exploration",
      });
      await tick(8);
      return id;
    };
    const load = async (checkpointId: string) => {
      const res = await app.inject({
        method: "POST",
        url: "/api/game/checkpoint/load",
        payload: { chatId: chat.id, checkpointId },
      });
      assert.equal(res.statusCode, 200, res.body);
      await tick(8);
    };
    const fight = (gameType: string, round: number) =>
      engineStore.create({
        chatId: chat.id,
        messageId: reply.id,
        swipeIndex: 0,
        gameType,
        schemaVersion: 1,
        state: JSON.stringify({ round }),
        committed: true,
      });
    const rounds = async (gameType: string) =>
      (await engineStore.listForChat(chat.id, gameType)).map((row) => [row.messageId, JSON.parse(row.state).round]);
    for (const gameType of [COMBAT_DIRECTOR_NAMESPACE, CYA_NAMESPACE]) {
      const first = await fight(gameType, 1);
      const began = await save("combat_start");
      await engineStore.updateStateById(first, JSON.stringify({ round: 5 }));
      const won = await save("combat_end");
      await load(began);
      assert.deepEqual(await rounds(gameType), [], "the save of its beginning has it fought anew");
      const second = await fight(gameType, 1);
      const beganAgain = await save("combat_start");
      await engineStore.updateStateById(second, JSON.stringify({ round: 9 }));
      await load(beganAgain);
      assert.deepEqual(await rounds(gameType), [], "also where it was begun after a load");
      await load(won);
      assert.deepEqual(await rounds(gameType), [[reply.id, 5]], "the won fight is won again, not waiting to begin");
      await engineStore.deleteForChat(chat.id, gameType);
    }

    // The end is saved once the story has been told it, and a look at an end not yet told makes no saves.
    const goTo = async (newState: "combat" | "exploration") => {
      const res = await app.inject({
        method: "POST",
        url: "/api/game/state/transition",
        payload: { chatId: chat.id, newState },
      });
      assert.equal(res.statusCode, 200, res.body);
      await tick(8);
    };
    const saves = async () => (await checkpointSvc.listForChat(chat.id)).map((one) => one.triggerType);
    const owed = async () => JSON.parse(String((await chats.getById(chat.id))!.metadata)).gameFightOwed ?? null;
    for (const old of await checkpointSvc.listForChat(chat.id)) await checkpointSvc.deleteById(old.id, chat.id);
    const row = await fight(COMBAT_DIRECTOR_NAMESPACE, 1);
    await goTo("combat");
    const [begins] = await checkpointSvc.listForChat(chat.id);
    await engineStore.updateStateById(row, JSON.stringify({ round: 3, outcome: "victory" }));
    for (let i = 0; i < 2; i++) {
      await goTo("exploration");
      const { messageId, over } = await owed();
      assert.deepEqual([messageId, over], [reply.id, true]);
      await saveToldFightEnd(app.db, chat.id);
      assert.deepEqual(await saves(), ["combat_start"], "not told yet");
      await goTo("combat");
      assert.equal(await owed(), null);
    }
    await goTo("exploration");
    const told = await chats.createMessage({
      chatId: chat.id,
      role: "assistant",
      characterId: null,
      content: "The road is quiet.",
    } as Parameters<typeof chats.createMessage>[0]);
    await stateStore.create({ ...emptyState, chatId: chat.id, messageId: told!.id });
    await saveToldFightEnd(app.db, chat.id);
    await saveToldFightEnd(app.db, chat.id);
    assert.deepEqual((await saves()).sort(), ["combat_end", "combat_start"]);
    const ended = (await checkpointSvc.listForChat(chat.id)).find((one) => one.triggerType === "combat_end")!;
    assert.equal(ended.messageId, told!.id, "the save has the reply that tells it");
    // The screen writes what that reply did to the widgets a moment later: the save has it too.
    const widgets = [{ id: "miles", type: "counter", label: "Miles", position: "hud_left", config: { count: 1 } }];
    const put = await app.inject({ method: "PUT", url: `/api/game/${chat.id}/widgets`, payload: { widgets } });
    assert.equal(put.statusCode, 200, put.body);
    const kept = async () => JSON.parse(String((await chats.getById(chat.id))!.metadata)).gameWidgetState ?? null;
    const counted = await kept();
    assert.ok(counted);
    await load(begins!.id);
    assert.equal(await kept(), null);
    const again = await owed();
    assert.deepEqual([again.messageId, again.over], [reply.id, false], "the save of its beginning opens it again");
    const played = await chats.listMessages(chat.id);
    assert.ok(!standingMessages(played).some((one) => one.id === told!.id), "what it took back is no story any more");
    await goTo("combat");
    assert.equal((await saves()).filter((one) => one === "combat_start").length, 1, "and is not saved a second time");
    await load(ended.id);
    assert.deepEqual(await kept(), counted);
    assert.equal(await owed(), null);
  }

  console.log("Game checkpoint engine-state regression checks passed.");
} finally {
  // Don't leave seeded chats behind across repeated runs (cascades to their snapshots + engine state).
  for (const id of createdChatIds) await chats.remove(id).catch(() => {});
  unregisterEngine();
  await app.close();
  await closeDB();
}
