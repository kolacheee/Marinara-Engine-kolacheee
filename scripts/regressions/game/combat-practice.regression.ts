// A practice bout is fought on a throwaway copy of the party: it can be won in either built-in style, it leaves the
// game it was asked from as it was, no chat list shows it, and it goes when it is over.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { DirectedCombatView, DirectedCommand } from "../../../packages/shared/src/index.js";
const dir = mkdtempSync(join(tmpdir(), "combat-practice-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { default: Fastify } = await import("../../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { combatDirectorRoutes } = await import("../../../packages/server/src/routes/combat-director.routes.js");
const db = await getDB();
const chats = createChatsStorage(db);
const app = Fastify();
app.decorate("db", db);
await app.register(combatDirectorRoutes, { prefix: "/d" });
const DEBUG = !!process.env.PRACTICE_DEBUG;
try {
  const game = (await chats.create({ name: "Real", mode: "game", characterIds: [] } as never))!;
  await chats.patchMetadata(game.id, {
    gameId: "real",
    gameSetupConfig: { genre: "fantasy", partyCharacterIds: [], marinaraClasses: true, combatDirector: true },
    gameCharacterCards: [{ name: "Ayla", marinaraVitals: { hpLost: 9, mpLost: 2 } }, { name: "Bren" }],
    gameInventory: [{ id: "a", name: "Healing Potion", quantity: 2 }],
    gameStorySecret: "never copied",
  });
  const before = (await chats.getById(game.id))!.metadata;
  for (const style of ["classic", "tactical"] as const) {
    const made = await app.inject({
      method: "POST",
      url: "/d/practice",
      payload: { chatId: game.id, style, partner: "Sparring partner" },
    });
    assert.equal(made.statusCode, 200, made.body);
    const bout = made.json();
    assert.equal(bout.style, style);
    assert.deepEqual(
      bout.party.map((one: { name: string }) => one.name),
      ["Ayla", "Bren"],
    );
    const copy = JSON.parse((await chats.getById(bout.chatId))!.metadata);
    assert.equal(copy.gameStorySecret, undefined);
    assert.ok(!(await chats.list()).some((chat) => chat.id === bout.chatId), "no list shows it");
    const { positioned: _p, ...start } = bout;
    const opened = await app.inject({ method: "POST", url: "/d/start", payload: start });
    assert.equal(opened.statusCode, 200, opened.body);
    let view = opened.json().session as DirectedCombatView;
    const send = async (command: DirectedCommand) => {
      const answer = await app.inject({
        method: "POST",
        url: "/d/command",
        payload: {
          chatId: bout.chatId,
          anchor: bout.anchor,
          id: view.id,
          instanceId: view.instanceId,
          revision: view.revision,
          requestId: `r${view.revision}-${Math.random()}`,
          command,
        },
      });
      assert.equal(answer.statusCode, 200, answer.body);
      view = answer.json().session;
    };
    let turns = 0;
    for (; !view.outcome && turns < 60; turns++) {
      const foe = view.enemies.find((one) => one.hp > 0)!;
      if (view.mercy) await send({ type: "mercy", choice: "spare" });
      else if (view.stage === "decision") await send({ type: "continue" });
      else if (style === "classic") {
        if (view.stage === "select" && !view.actorId) await send({ type: "begin", unitId: view.party[0]!.id });
        else
          await send({
            type: "classic",
            action: turns === 1 ? { type: "defend" } : { type: "attack", targetId: foe.id },
          });
      } else if (view.stage === "select" && !view.actorId) {
        const next = view.tactical!.units.find((unit) => unit.side === "party" && unit.hp > 0 && !unit.hasActed);
        await send(next ? { type: "begin", unitId: next.id } : { type: "tactical", action: { type: "endTurn" } });
      } else {
        const me = view.tactical!.units.find((unit) => unit.id === view.actorId)!;
        await send({ type: "tactical", action: { type: "wait", unitId: me.id } });
        if (turns > 6) break;
      }
      if (DEBUG)
        console.log(
          style,
          turns,
          view.stage,
          view.actorId,
          view.enemies.map((one) => `${one.hp}/${one.maxHp}`).join(),
          view.party.map((one) => `${one.hp}/${one.maxHp} mp${one.mp}`).join(),
          JSON.stringify(view.log.filter((line) => line.source === "manual").slice(-3)),
        );
    }
    if (style === "classic") {
      assert.equal(view.outcome, "victory", "the partner loses to plain attacks");
      assert.ok(turns >= 5, `it lasts long enough to teach (${turns})`);
      assert.ok(
        view.party.every((one) => one.hp > one.maxHp / 2),
        "and hardly hurts",
      );
    }
    assert.equal((await chats.getById(game.id))!.metadata, before, "the game is as it was");
    const refused = await app.inject({ method: "DELETE", url: `/d/practice/${game.id}` });
    assert.equal(refused.statusCode, 404, "only a practice copy can be put away this way");
    if (style === "classic") continue; // the next start sweeps this one up
    assert.equal((await chats.listPractice()).length, 1);
    assert.equal((await app.inject({ method: "DELETE", url: `/d/practice/${bout.chatId}` })).statusCode, 200);
    assert.equal((await chats.listPractice()).length, 0);
  }
  console.log("combat-practice: ok");
} finally {
  await app.close();
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
