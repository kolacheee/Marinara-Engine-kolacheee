// #7742 regression: a game checkpoint saves the game's own chat-metadata keys (party cards, NPCs,
// journal, inventory, …) and loading it puts them back. Before, a checkpoint captured only the turn
// snapshot, the spatial snapshot and the engine state, so a load rewound the scene while the party,
// the NPCs and the items stayed as they were after the save.
//
// Three parts:
//   1) The pure helpers: only allow-listed keys are captured; a load restores what was captured,
//      clears what was added later, moves the party sheet revision forward and drops the
//      inventory's turn record.
//   2) End-to-end: create → change metadata → POST /game/checkpoint/load → keys are back, settings
//      and keys outside the allow-list are untouched.
//   2b) The chat's characterIds column (the party's library members) is rewound with the metadata,
//      so a member recruited after the save does not come back at the next session start. 2d: also
//      when the save had no gamePartyCharacterIds yet.
//   3) A checkpoint from before the field (gameMetadataData null) loads as it always did.
import assert from "node:assert/strict";
import Fastify from "../../packages/server/node_modules/fastify/fastify.js";
import { gameRoutes } from "../../packages/server/src/routes/game.routes.js";
import { createChatsStorage } from "../../packages/server/src/services/storage/chats.storage.js";
import { createGameStateStorage } from "../../packages/server/src/services/storage/game-state.storage.js";
import {
  buildCheckpointGameMetadataRestore,
  captureCheckpointGameMetadata,
  CHECKPOINT_CAPTURED_KEYS_FIELD,
  CHECKPOINT_GAME_METADATA_KEYS,
  createCheckpointService,
} from "../../packages/server/src/services/game/checkpoint.service.js";
import { gameRepliesBefore } from "../../packages/server/src/services/game/game-market.service.js";
import { createGameEngineStateStorage } from "../../packages/server/src/services/storage/game-engine-state.storage.js";
import { parseJsonRecord } from "../../packages/server/src/utils/large-json.js";
import { gameCheckpoints } from "../../packages/server/src/db/schema/index.js";
import { eq } from "../../packages/server/src/db/file-query.js";
import { takeFightSeed } from "../../packages/server/src/services/game/fight-seeds.js";

// ── Part 1: pure helpers ──
{
  const metadata = {
    gameNpcs: [{ id: "n1", name: "Old Wick", reputation: 10 }],
    gameInventory: [{ name: "Rope", quantity: 1 }],
    gameSystemPrompt: "a setting, never rewound",
    gameId: "g1",
  };
  const captured = captureCheckpointGameMetadata(metadata);
  assert.deepEqual(
    captured,
    {
      gameNpcs: metadata.gameNpcs,
      gameInventory: metadata.gameInventory,
      [CHECKPOINT_CAPTURED_KEYS_FIELD]: [...CHECKPOINT_GAME_METADATA_KEYS],
    },
    "only allow-listed keys are captured, with the keys it covered",
  );
  assert.notEqual(captured!.gameNpcs, metadata.gameNpcs, "the capture is a copy, not a live reference");
  assert.deepEqual(
    captureCheckpointGameMetadata({ gameSystemPrompt: "x" }),
    { [CHECKPOINT_CAPTURED_KEYS_FIELD]: [...CHECKPOINT_GAME_METADATA_KEYS] },
    "nothing to capture still names the keys it covered, so a load clears what came later",
  );

  const current = {
    gameNpcs: [
      { id: "n1", name: "Old Wick", reputation: -40 },
      { id: "n2", name: "Mira" },
    ],
    gameInventory: [],
    gameInventoryTurn: { messageId: "m9", before: [], swipes: {} },
    gameJournal: { entries: ["added after the save"] },
    gamePartySheet: { hp: 3 },
    gamePartySheetRevision: 4,
  };
  const patch = buildCheckpointGameMetadataRestore(captured!, current);
  assert.deepEqual(patch.gameNpcs, metadata.gameNpcs, "a captured key is restored");
  assert.deepEqual(patch.gameInventory, metadata.gameInventory);
  assert.equal(patch.gameJournal, null, "a key added after the save is cleared");
  assert.equal(patch.gamePartySheet, null);
  assert.equal(patch.gamePartySheetRevision, 5, "the party sheet revision moves forward, never back");
  assert.equal(patch.gameInventoryTurn, null, "the turn record of replaced stacks is dropped");
  assert.equal(Object.hasOwn(patch, "gameMorale"), false, "a key absent then and now is left alone");

  // The State Editor's story script and HUD widgets rewind with it (#7743), and the custom-widgets setting
  // is restored as it was, not worked out from the widgets: setup can keep widgets with it off.
  const widget = { id: "courage", type: "progress_bar", label: "Courage", position: "hud_left", config: {} };
  const editorCaptured = captureCheckpointGameMetadata({
    gameStory: { storyVersion: 1 },
    gameWidgetState: [widget],
    enableCustomWidgets: false,
  })!;
  const rewound = buildCheckpointGameMetadataRestore(editorCaptured, {
    gameStory: { storyVersion: 1, events: ["added after the save"] },
    gameWidgetState: [],
    enableCustomWidgets: false,
  });
  assert.deepEqual(rewound.gameStory, { storyVersion: 1 }, "the story script is restored");
  assert.deepEqual(rewound.gameWidgetState, [widget], "the widgets are restored");
  assert.equal(rewound.enableCustomWidgets, false, "and the setting as it was, though it had widgets");
  const cleared = buildCheckpointGameMetadataRestore(captureCheckpointGameMetadata({ gameNpcs: [] })!, {
    gameWidgetState: [widget],
    gameStory: { storyVersion: 1 },
  });
  assert.equal(cleared.gameWidgetState, null, "widgets added after the save are cleared");
  assert.equal(Object.hasOwn(cleared, "enableCustomWidgets"), false, "the setting is left alone when it had none");
  assert.equal(cleared.gameStory, null, "a story added after the save is cleared");

  // A capture from before the State Editor's keys joined the list names no keys: it never saw a story
  // or widgets, so a load must leave them as they are, not read them as added later and clear them.
  const legacy = buildCheckpointGameMetadataRestore(
    { gameNpcs: [] },
    { gameNpcs: [{ id: "n9" }], gameStory: { storyVersion: 1 }, gameWidgetState: [widget], enableCustomWidgets: true },
  );
  assert.deepEqual(legacy.gameNpcs, [], "an older checkpoint still restores the keys it had");
  assert.equal(Object.hasOwn(legacy, "gameStory"), false, "and leaves the current story untouched");
  assert.equal(Object.hasOwn(legacy, "gameWidgetState"), false, "and the current widgets");
  assert.equal(Object.hasOwn(legacy, "enableCustomWidgets"), false, "and their flag");
  // A key it names but that later left the list is left alone too.
  const named = buildCheckpointGameMetadataRestore(
    { [CHECKPOINT_CAPTURED_KEYS_FIELD]: ["gameNpcs", "gameRetiredKey"] },
    { gameNpcs: [{ id: "n9" }], gameRetiredKey: 1, gameStory: { storyVersion: 1 } },
  );
  assert.deepEqual(Object.keys(named), ["gameNpcs"], "only keys it covered that the list still has");
  assert.equal(named.gameNpcs, null);
  for (const key of Object.keys(patch)) {
    assert.ok(
      (CHECKPOINT_GAME_METADATA_KEYS as readonly string[]).includes(key) ||
        key === "gamePartySheetRevision" ||
        key === "gameInventoryTurn",
      `the restore only writes allow-listed keys and their companions (${key})`,
    );
  }
}

// ── Parts 2 and 3: end-to-end through the routes ──
const { getDB, closeDB } = await import("../../packages/server/src/db/connection.js");
const db = await getDB();
const chats = createChatsStorage(db);
const stateStore = createGameStateStorage(db);
const checkpointSvc = createCheckpointService(db);
const createdChatIds: string[] = [];

const app = Fastify();
app.decorate("db", db);
await app.register(gameRoutes, { prefix: "/api/game" });

async function seedGameChat(name: string, metadata: Record<string, unknown>) {
  const chat = await chats.create({ name, mode: "game", characterIds: [] });
  assert.ok(chat);
  createdChatIds.push(chat.id);
  await chats.patchMetadata(chat.id, metadata);
  const message = await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    characterId: null,
    content: "turn 1",
  } as Parameters<typeof chats.createMessage>[0]);
  assert.ok(message);
  await stateStore.create({
    chatId: chat.id,
    messageId: message.id,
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
  } as Parameters<typeof stateStore.create>[0]);
  const snapshot = await stateStore.getLatest(chat.id);
  assert.ok(snapshot);
  return { chatId: chat.id, snapshot };
}

const createCheckpoint = (
  chatId: string,
  snapshot: { id: string; messageId: string },
  triggerType: "manual" | "combat_start" = "manual",
) =>
  checkpointSvc.create({
    chatId,
    snapshotId: snapshot.id,
    spatialSnapshotId: null,
    messageId: snapshot.messageId,
    label: "before the quarry",
    triggerType,
  });

const loadCheckpoint = async (chatId: string, checkpointId: string) => {
  const res = await app.inject({
    method: "POST",
    url: "/api/game/checkpoint/load",
    payload: { chatId, checkpointId },
  });
  assert.equal(res.statusCode, 200, `checkpoint load should succeed: ${res.statusCode} ${res.body}`);
};

const metadataOf = async (chatId: string) => parseJsonRecord((await chats.getById(chatId))!.metadata);

try {
  // Loading an earlier bag cannot undo a paid move that is still in the shared round.
  {
    const { chatId, snapshot } = await seedGameChat("Submitted potion", {
      gameInventory: [{ id: "potion", name: "Potion", quantity: 1 }],
    });
    const checkpointId = await createCheckpoint(chatId, snapshot);
    const submissions = { guest: { operationId: "paid", itemResult: "Rowan uses Potion." } };
    const room = { role: "host", status: "active", round: { phase: "collecting", submissions } };
    await chats.patchMetadata(chatId, { gameInventory: [], multiplayer: room });
    const refused = await app.inject({
      method: "POST",
      url: "/api/game/checkpoint/load",
      payload: { chatId, checkpointId },
    });
    assert.equal(refused.statusCode, 409, refused.body);
    assert.deepEqual((await metadataOf(chatId)).gameInventory, []);
    assert.equal(await chats.countMessages(chatId), 1);
    await chats.patchMetadata(chatId, { multiplayer: { ...room, status: "ended" } });
    await loadCheckpoint(chatId, checkpointId);
    assert.deepEqual((await metadataOf(chatId)).gameInventory, [{ id: "potion", name: "Potion", quantity: 1 }]);
  }
  // ── Part 2: create → change → load rewinds the game's metadata ──
  {
    const atSave = {
      gameCharacterCards: [{ name: "Luna", hp: 12 }],
      gameNpcs: [{ id: "n1", name: "Old Wick", reputation: 10 }],
      gameInventory: [{ name: "Rope", quantity: 1 }],
      gameMorale: 50,
      gameSystemPrompt: "keep this",
      gameIconPack: "none",
    };
    const { chatId, snapshot } = await seedGameChat("checkpoint metadata restore", atSave);
    const checkpointId = await createCheckpoint(chatId, snapshot);

    await chats.patchMetadata(chatId, {
      gameCharacterCards: [{ name: "Luna", hp: 2 }],
      gameNpcs: [...atSave.gameNpcs, { id: "n2", name: "Mira" }],
      gameInventory: [
        { name: "Rope", quantity: 1 },
        { name: "Iron bar", quantity: 1 },
      ],
      gameJournal: { entries: ["met Mira"] },
      gameMorale: 10,
      gameSystemPrompt: "changed after the save",
      gameIconPack: "local/orchard",
    });

    await loadCheckpoint(chatId, checkpointId);
    const after = await metadataOf(chatId);
    assert.deepEqual(after.gameCharacterCards, atSave.gameCharacterCards, "party cards are rewound");
    assert.deepEqual(after.gameNpcs, atSave.gameNpcs, "an NPC met after the save is gone again");
    assert.deepEqual(after.gameInventory, atSave.gameInventory, "the inventory is rewound");
    assert.equal(after.gameMorale, 50);
    assert.equal(after.gameJournal, null, "a journal started after the save is cleared");
    assert.equal(after.gameSystemPrompt, "changed after the save", "settings are never rewound");
    assert.equal(after.gameIconPack, "local/orchard", "the restored items use the campaign's current icons");
  }

  // ── Part 2b: the characterIds mirror of the party is rewound too ──
  {
    const { chatId, snapshot } = await seedGameChat("checkpoint party mirror", {
      gamePartyCharacterIds: ["char-luna", "npc:old-wick"],
    });
    await chats.patchMetadataWithCharacterIds(chatId, () => ({ metadata: {}, characterIds: ["char-luna"] }));
    const checkpointId = await createCheckpoint(chatId, snapshot);

    await chats.patchMetadataWithCharacterIds(chatId, () => ({
      metadata: { gamePartyCharacterIds: ["char-luna", "char-mira", "npc:old-wick"] },
      characterIds: ["char-luna", "char-mira"],
    }));

    await loadCheckpoint(chatId, checkpointId);
    const chat = await chats.getById(chatId);
    assert.deepEqual((await metadataOf(chatId)).gamePartyCharacterIds, ["char-luna", "npc:old-wick"]);
    assert.deepEqual(
      JSON.parse(chat!.characterIds as unknown as string),
      ["char-luna"],
      "a member recruited after the save leaves the chat's characters too",
    );
  }

  // ── Part 2c: a checkpoint taken before the game had any of the keys still clears them ──
  {
    const { chatId, snapshot } = await seedGameChat("checkpoint empty capture", { gameSystemPrompt: "keep" });
    const checkpointId = await createCheckpoint(chatId, snapshot);
    const [row] = await db.select().from(gameCheckpoints).where(eq(gameCheckpoints.id, checkpointId));
    assert.deepEqual(
      JSON.parse(row!.gameMetadataData!),
      { [CHECKPOINT_CAPTURED_KEYS_FIELD]: [...CHECKPOINT_GAME_METADATA_KEYS] },
      "an empty capture is stored with the keys it covered, not as a legacy null",
    );
    await chats.patchMetadata(chatId, { gameJournal: { entries: ["after the save"] } });

    await loadCheckpoint(chatId, checkpointId);
    assert.equal((await metadataOf(chatId)).gameJournal, null, "a key added after an empty capture is cleared");
  }

  // ── Part 2d: a save without gamePartyCharacterIds still rewinds characterIds ──
  {
    const { chatId, snapshot } = await seedGameChat("checkpoint party column only", { gameMorale: 50 });
    await chats.patchMetadataWithCharacterIds(chatId, () => ({ metadata: {}, characterIds: ["char-luna"] }));
    const checkpointId = await createCheckpoint(chatId, snapshot);

    await chats.patchMetadataWithCharacterIds(chatId, () => ({
      metadata: { gamePartyCharacterIds: ["char-luna", "char-mira"] },
      characterIds: ["char-luna", "char-mira"],
    }));

    await loadCheckpoint(chatId, checkpointId);
    const chat = await chats.getById(chatId);
    assert.equal((await metadataOf(chatId)).gamePartyCharacterIds, null, "the later party list is cleared");
    assert.deepEqual(
      JSON.parse(chat!.characterIds as unknown as string),
      ["char-luna"],
      "the chat's characters go back to the save, even with no party list in it",
    );
  }

  // ── Part 3: a checkpoint from before the field loads as it did ──
  {
    const { chatId, snapshot } = await seedGameChat("legacy checkpoint", { gameMorale: 50 });
    const checkpointId = await createCheckpoint(chatId, snapshot);
    await db.update(gameCheckpoints).set({ gameMetadataData: null }).where(eq(gameCheckpoints.id, checkpointId));
    await chats.patchMetadata(chatId, { gameMorale: 10 });

    await loadCheckpoint(chatId, checkpointId);
    assert.equal((await metadataOf(chatId)).gameMorale, 10, "an old checkpoint leaves the metadata alone");
  }

  // ── Part 4: what was played after the save did not happen, and its fight can be fought again ──
  {
    const { chatId, snapshot } = await seedGameChat("undone play", {});
    const first = snapshot.messageId;
    const before = await createCheckpoint(chatId, snapshot);
    const say = async (role: string, content: string, extra?: Record<string, unknown>) =>
      (await chats.createMessage({
        chatId,
        role,
        characterId: null,
        content,
        ...(extra ? { extra } : {}),
      } as Parameters<typeof chats.createMessage>[0]))!.id;
    const engine = createGameEngineStateStorage(db);
    const fight = (messageId: string, createdAt: string) =>
      engine.create({
        chatId,
        messageId,
        swipeIndex: 0,
        gameType: "experience:marinara-engine.combat",
        schemaVersion: 1,
        state: "{}",
        committed: true,
        createdAt,
      } as Parameters<typeof engine.create>[0]);
    await fight(first, new Date(Date.now() + 1000).toISOString());
    // The save of a fight's beginning may come a moment after the fight was set up: it is fought from the start all the
    // same, not found as it ended.
    {
      const other = await seedGameChat("a fight begun again", {});
      await engine.create({
        chatId: other.chatId,
        messageId: other.snapshot.messageId,
        swipeIndex: 0,
        gameType: "experience:marinara-engine.cya",
        schemaVersion: 1,
        state: JSON.stringify({ seed: 4711 }),
        committed: true,
        createdAt: new Date(Date.now() - 60_000).toISOString(),
      } as Parameters<typeof engine.create>[0]);
      const began = await createCheckpoint(other.chatId, other.snapshot, "combat_start");
      await loadCheckpoint(other.chatId, began);
      assert.ok(
        !(await engine.getByChatAndMessage(
          other.chatId,
          other.snapshot.messageId,
          0,
          "experience:marinara-engine.cya",
        )),
      );
      // On the same board, in the same order of turns: its seed waits for the screen that begins it anew.
      const anchor = other.snapshot.messageId;
      assert.deepEqual([takeFightSeed(other.chatId, anchor), takeFightSeed(other.chatId, anchor)], [4711, undefined]);
    }
    const lost = await say("user", "[combat_result] defeat");
    const secret = await say("assistant", "They wake in a cell.", { hiddenFromAI: true });
    const during = await createCheckpoint(chatId, { id: snapshot.id, messageId: secret });
    const later = await say("assistant", "The trial begins.");
    const undone = async () =>
      Object.fromEntries(
        (await chats.listMessages(chatId)).map((message) => {
          const extra = parseJsonRecord(message.extra);
          return [message.id, [!!extra.undoneByCheckpoint, extra.hiddenFromAI === true]];
        }),
      );

    await loadCheckpoint(chatId, before);
    let now = await undone();
    assert.deepEqual([now[first], now[lost], now[secret], now[later]].map(String), [
      "false,false",
      "true,true",
      "true,true",
      "true,true",
    ]);
    assert.equal(
      (await engine.getByChatAndMessage(chatId, first, 0, "experience:marinara-engine.combat"))?.id,
      undefined,
    );
    assert.equal((await gameRepliesBefore(db, chatId)).all.join("|"), "turn 1", "the world never heard of it");

    // The other way: a save made in the story that was undone brings that story back, as it was.
    const other = await say("assistant", "This time they win.");
    await loadCheckpoint(chatId, during);
    now = await undone();
    assert.deepEqual([now[first], now[lost], now[secret], now[later], now[other]].map(String), [
      "false,false",
      "false,false",
      "false,true",
      "true,true",
      "true,true",
    ]);
  }

  console.log("Game checkpoint metadata regression checks passed.");
} finally {
  for (const id of createdChatIds) await chats.remove(id).catch(() => {});
  await app.close();
  await closeDB();
}
