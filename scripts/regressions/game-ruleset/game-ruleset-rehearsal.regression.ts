/**
 * A fight tried out before it starts (fork).
 *
 *   - Too easy means every try won with little health lost, too hard means hardly ever won with the opponents mostly
 *     standing, both by the game's difficulty.
 *   - Opponents grow a step at a time and are taken back when the party would lose; they shrink while the party has no
 *     chance, and a party with some chance keeps the hard fight.
 *   - Through the real route: a party far stronger than its level says meets more than its budget alone brings, and a
 *     ruleset with no `floor` keeps the fight as told.
 */
import assert from "node:assert/strict";

import { fiveEText } from "../fixtures/ruleset-harness.js";
import { makeTempStore } from "../fixtures/temp-store.js";
import { rulesetSheetBuildSchema, type DirectedCombatView } from "../../../packages/shared/src/index.js";

const store = makeTempStore("ruleset-rehearsal");
const { rehearsedTooEasy, rehearsedTooHard, rulesetFittedEnemies } =
  await import("../../../packages/server/src/services/game/ruleset-rehearsal.service.js");
const { default: Fastify } = await import("../../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createGameRulesetsStorage } =
  await import("../../../packages/server/src/services/storage/game-rulesets.storage.js");
const { createGameStateStorage } = await import("../../../packages/server/src/services/storage/game-state.storage.js");
const { combatDirectorRoutes } = await import("../../../packages/server/src/routes/combat-director.routes.js");

try {
  const seen = (won: number, lost: number, dealt: number) => ({ tries: 4, won, lost, dealt, rounds: 3 });
  assert.ok(rehearsedTooEasy(seen(1, 0.05, 1)));
  assert.ok(!rehearsedTooEasy(seen(1, 0.4, 1)));
  assert.ok(rehearsedTooEasy({ ...seen(1, 0.12, 1), rounds: 1.8 }), "over at once for an eighth of their health");
  assert.ok(
    !rehearsedTooEasy({ ...seen(1, 0.21, 1), rounds: 1.8 }),
    "a fifth of their health is a short fight, no walkover",
  );
  assert.ok(!rehearsedTooEasy(seen(1, 0.12, 1)), "an ordinary fight is left alone");
  assert.ok(!rehearsedTooEasy(seen(0.75, 0.05, 1)), "a try lost is no easy fight");
  assert.ok(rehearsedTooHard(seen(0, 1, 0.1)));
  assert.ok(!rehearsedTooHard(seen(0, 1, 0.4)), "a fight the party loses is no hopeless one");

  // Opponents as a plain count, so each share of the budget is a fight of its own.
  const told = [{ name: "Rat", creature: "rat" }];
  const at = (times: number) => ({
    enemies: Array.from({ length: Math.round(times * 10) }, () => told[0]!),
    lines: [`x${times}`],
  });
  const fit = async (results: Record<string, ReturnType<typeof seen> | null>) => {
    const asked: number[] = [];
    const fitted = await rulesetFittedEnemies({ enemies: told, lines: [] }, at, async (_enemies, times) => {
      asked.push(times);
      return results[times] ?? null;
    });
    return { times: fitted.times, asked, lines: fitted.lines };
  };
  assert.deepEqual(await fit({ 1: seen(1, 0.4, 1) }), { times: 1, asked: [1], lines: [] });
  assert.deepEqual(await fit({ 1: null }), { times: 1, asked: [1], lines: [] }, "nothing measured, nothing changed");
  assert.deepEqual(await fit({ 1: seen(1, 0, 1), 1.35: seen(1, 0.05, 1), 1.8: seen(1, 0.3, 1) }), {
    times: 1.8,
    asked: [1, 1.35, 1.8],
    lines: ["x1.8"],
  });
  assert.equal((await fit({ 1: seen(1, 0, 1), 1.35: seen(1, 0.05, 1), 1.8: seen(0, 1, 0.5) })).times, 1.35);
  assert.equal((await fit({ 1: seen(0, 1, 0.1), 0.75: seen(0, 1, 0.2), 0.55: seen(0, 1, 0.5) })).times, 0.55);
  assert.equal((await fit({ 1: seen(0.25, 0.9, 0.6), 0.75: seen(1, 0.02, 1) })).times, 1);
  assert.equal((await fit({ 1: seen(0, 1, 0.6) })).times, 1, "losing is no reason to make it smaller");

  // Two heroes of level 1 with a champion's numbers, and two weak creatures told.
  const document = (id: string, floor?: number) => {
    const one = JSON.parse(fiveEText) as Record<string, any>;
    one.id = id;
    const worth: Record<string, number> = { cr_0: 10, cr_1_8: 25, cr_1_4: 50, cr_1_2: 100, cr_1: 200, cr_2: 450 };
    for (const tier of one.combat.threat.tiers) tier.worth = worth[tier.id] ?? 1000;
    one.combat.threat.budget = {
      level: ["level"],
      steps: [{ id: "fair", label: "Fair" }],
      byLevel: [{ level: 1, worth: [200] }],
      ...(floor ? { floor } : {}),
    };
    return JSON.stringify(one);
  };
  const hero = rulesetSheetBuildSchema.parse({
    abilities: { str: 30, dex: 20, con: 20, int: 10, wis: 10, cha: 10 },
    fields: { level: 1, ac: 22, speed: 30, hp_max: 200 },
    lists: {
      attacks: [
        { name: "Longsword", ability: "str", proficient: true, bonus: 5, damage: "6d8", damage_type: "slashing" },
      ],
    },
  });
  const db = await getDB();
  const app = Fastify();
  app.decorate("db", db);
  await app.register(combatDirectorRoutes, { prefix: "/combat" });
  const chats = createChatsStorage(db);
  const states = createGameStateStorage(db);
  const start = async (id: string, floor?: number) => {
    const rulesetId = `local/${id}`;
    await createGameRulesetsStorage(db).put({
      rulesetId,
      version: 1,
      sourceKind: "local",
      definition: document(id, floor),
    });
    const chat = await chats.create({ name: "Tried out", mode: "game", characterIds: [] });
    const anchor = await chats.createMessage({ chatId: chat.id, role: "assistant", content: "[state: combat]" });
    await chats.patchMetadata(chat.id, {
      gameSetupConfig: { combatDirector: true, difficulty: "Normal" },
      gameRuleset: { id: rulesetId, version: 1, packageId: null, options: {} },
      gameCharacterCards: ["Brenna", "Corwin"].map((name) => ({ name, rulesetSheet: { v: 1, build: hero } })),
    });
    await states.create({
      chatId: chat.id,
      messageId: anchor.id,
      swipeIndex: 0,
      date: "",
      time: "",
      location: "road",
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
    });
    const unit = (who: string, name: string, side: "player" | "enemy") => ({
      id: who,
      name,
      side,
      hp: 30,
      maxHp: 30,
      attack: 8,
      defense: 6,
      speed: 6,
      level: 1,
      skills: [],
    });
    const answer = await app.inject({
      method: "POST",
      url: "/combat/start",
      payload: {
        chatId: chat.id,
        anchor: anchor.id,
        style: "ruleset",
        party: [unit("brenna", "Brenna", "player"), unit("corwin", "Corwin", "player")],
        enemies: [1, 2].map((n) => ({
          ...unit(`lurker${n}`, `Thorn Lurker ${n}`, "enemy"),
          creature: "creatures/thorn-lurker",
        })),
      },
    });
    assert.equal(answer.statusCode, 200, answer.body);
    const session = answer.json().session as DirectedCombatView;
    assert.equal(session.party.length, 2);
    const fighters = session.ruleset!.combatants;
    assert.ok(
      fighters.every((one) => one.health.value === one.health.max),
      "nobody carries a wound out of a try",
    );
    return { enemies: fighters.filter((one) => one.side === "enemy").length, lines: session.ruleset!.adjustments };
  };
  const plain = await start("rehearse-plain");
  assert.equal(plain.enemies, 2, "a ruleset with no floor keeps the fight as told");
  const sized = await start("rehearse-floor", 0.2);
  assert.ok(sized.enemies > 2, `a party this strong meets more: ${sized.enemies}\n${sized.lines.join("\n")}`);
  console.log(`rehearsal regression passed (${sized.enemies} opponents)`);
  await app.close();
} finally {
  await closeDB();
  await store.remove();
}
