import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldBriefSchema,
  normalizeGameInventoryStacks,
  gameInventoryCoinWorth,
  GAME_COMPANY_MAX,
  type GameHiringBoard,
} from "../../../packages/shared/src/index.js";

// This file also runs directly, without the regression runner's environment setup.
const dir = mkdtempSync(join(tmpdir(), "roster-hiring-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { default: Fastify } = await import("../../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { gameRosterRoutes } = await import("../../../packages/server/src/routes/game-roster.routes.js");
const { gameRoutes } = await import("../../../packages/server/src/routes/game.routes.js");
const { gameHomeMoney } = await import("../../../packages/server/src/services/game/game-homes.service.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");
const db = await getDB();
const chats = createChatsStorage(db);
const app = Fastify();
app.decorate("db", db);
await app.register(gameRosterRoutes, { prefix: "/api/game/roster" });
await app.register(gameRoutes, { prefix: "/api/game" });
const chat = await chats.create({ name: "Hiring", mode: "game", characterIds: [] });
const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata) as Record<string, unknown>;
const post = (path: string, payload: Record<string, unknown>) =>
  app.inject({ method: "POST", url: `/api/game/${path}`, payload: { chatId: chat.id, ...payload } });
const board = async () => {
  const reply = await app.inject({ method: "GET", url: `/api/game/roster/hiring-board?chatId=${chat.id}` });
  assert.equal(reply.statusCode, 200, reply.body);
  return reply.json<GameHiringBoard>();
};
try {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
  assert.ok(parsed.ok);
  await chats.patchMetadata(chat.id, {
    gameWorldKit: parsed.kit,
    gameWorld: {
      seed: 5,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief: worldBriefSchema.parse({ briefVersion: 1, premise: "Travellers gather at the inn.", places: [] }),
    },
    gameSetupConfig: { genre: "fantasy", partyCharacterIds: [] },
    gamePartyCharacterIds: [],
    gameCharacterCards: [{ name: "Hero" }],
    gameTime: { day: 1, hour: 9, minute: 0 },
  });
  const world = await loadGameWorld(db, chat.id, await meta());
  assert.ok(world);
  const town = world.world.places.find((p) => p.rank !== undefined)!;
  assert.ok(town);
  await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="${town.name}" size="town" result="ok"]`,
  });
  const money = await gameHomeMoney(db, chat.id);
  assert.ok(money);
  // Story recruitment uses the real route, with existing cards to avoid a provider call.
  for (const name of ["Alba", "Bram", "Cora", "Dara"]) {
    await chats.patchMetadata(chat.id, (current) => ({
      gameCharacterCards: [...(current.gameCharacterCards as unknown[]), { name }],
    }));
    const reply = await post("party/recruit", { characterName: name, characterId: null });
    assert.equal(reply.statusCode, 200, reply.body);
    if (name === "Dara")
      assert.equal(reply.json().rosterStatus, "reserve", "fifth person including the player joins reserve");
  }
  let current = await meta();
  assert.equal((current.gamePartyCharacterIds as string[]).length, 3);
  assert.deepEqual(
    (current.gameReserves as { name: string; post: unknown }[]).map((r) => [r.name, r.post]),
    [["Dara", { kind: "camp" }]],
  );
  // A submitted fight cannot field the reserve, even if a stale client asks to.
  const fighter = (name: string) => ({ id: name, name, hp: 20, maxHp: 20, attack: 8, defense: 5, speed: 6, level: 1 });
  let reply = await post("combat/tactical/start", {
    party: [fighter("Hero"), fighter("Dara")],
    enemies: [fighter("Foe")],
    seed: 12,
    weather: null,
  });
  assert.equal(reply.statusCode, 409, reply.body);
  reply = await post("combat/tactical/start", {
    party: [fighter("Hero"), fighter("Alba")],
    enemies: [fighter("Foe")],
    seed: 12,
    weather: null,
  });
  assert.equal(reply.statusCode, 200, reply.body);
  assert.ok(reply.json().state.units.every((u: { name: string }) => u.name !== "Dara"));
  await chats.patchMetadata(chat.id, { gameActiveState: "exploration", encounterActive: false });
  const first = await board();
  assert.equal(first.reason, undefined);
  assert.ok(first.offers.length >= 1 && first.offers.length <= 3);
  assert.equal(first.refreshDay, 4);
  assert.deepEqual((await board()).offers, first.offers, "reloading does not reroll");
  const offer = first.offers[0]!;
  assert.ok(offer.name && offer.look && offer.line && offer.fee > 0 && offer.feeSaid);
  const beforePoor = await meta();
  reply = await post("roster/hire", { offerId: offer.id });
  assert.equal(reply.statusCode, 409, reply.body);
  assert.equal(reply.json().reason, "money");
  assert.deepEqual(await meta(), beforePoor, "an unaffordable hire changes neither money nor roster");
  const coin = money.family[0]!;
  const stacks = normalizeGameInventoryStacks([{ id: "purse", name: coin.name, item: coin.item, quantity: 100000 }]);
  // an earlier time with the company, warning and all (Sonnet company playtest, 2026-12-23)
  await chats.patchMetadata(chat.id, {
    gameInventory: stacks,
    gameLoyalty: { [offer.name.toLowerCase()]: { value: 0, warned: 1 }, other: { value: 40 } },
  });
  const worth = () =>
    meta().then((m) => gameInventoryCoinWorth(normalizeGameInventoryStacks(m.gameInventory), undefined, money.family));
  const beforeWorth = await worth();
  const hires = await Promise.all([
    post("roster/hire", { offerId: offer.id }),
    post("roster/hire", { offerId: offer.id }),
  ]);
  assert.deepEqual(hires.map((r) => r.statusCode).sort(), [200, 409], hires.map((r) => r.body).join("\n"));
  assert.equal(await worth(), beforeWorth - offer.fee, "concurrent hires charge once");
  current = await meta();
  assert.equal((current.gamePartyCharacterIds as unknown[]).length, 3);
  assert.equal((current.gameReserves as { name: string }[]).filter((r) => r.name === offer.name).length, 1);
  assert.ok((await board()).offers.find((o) => o.id === offer.id)?.hired);
  assert.deepEqual(current.gameLoyalty, { other: { value: 40 } }, "a hire starts afresh");
  // the Game Master hears of the hire at the next turn, so it does not meet them as a stranger
  const told = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined)?.lines ?? [];
  assert.ok(
    told.some((line) => line.startsWith(`hired ${offer.name} from the hiring board`) && line.includes("in reserve")),
    JSON.stringify(told),
  );
  await chats.patchMetadata(chat.id, { gameTime: { day: 3, hour: 23, minute: 59 } });
  assert.deepEqual(
    (await board()).offers.map((o) => o.id),
    first.offers.map((o) => o.id),
  );
  await chats.patchMetadata(chat.id, { gameTime: { day: 4, hour: 0, minute: 0 } });
  const refreshed = await board();
  assert.equal(refreshed.refreshDay, 7);
  assert.ok(refreshed.offers.length >= 1 && refreshed.offers.length <= 3);
  assert.ok(refreshed.offers.every((o) => o.id !== offer.id));
  {
    // Someone who joins by the story while the board is up leaves it (Sonnet company playtest, 2026-12-23: a member
    // in reserve was still offered for 2 gold).
    const joined = refreshed.offers.at(-1)!;
    const reserves = (await meta()).gameReserves as Array<Record<string, unknown>>;
    await chats.patchMetadata(chat.id, {
      gameReserves: [...reserves, { ...reserves[0]!, id: "npc:story-joined", name: joined.name }],
    });
    assert.ok(
      (await board()).offers.every((o) => o.id !== joined.id),
      "a member is not offered",
    );
    await chats.patchMetadata(chat.id, { gameReserves: reserves });
    assert.ok(
      (await board()).offers.some((o) => o.id === joined.id),
      "the offer is the same period's",
    );
  }
  const beforeExpired = await meta();
  reply = await post("roster/hire", { offerId: offer.id });
  assert.equal(reply.json().reason, "offer");
  assert.deepEqual(await meta(), beforeExpired);
  const next = refreshed.offers[0]!;
  await chats.patchMetadata(chat.id, {
    gameReserves: Array.from({ length: GAME_COMPANY_MAX - 4 }, (_, i) => ({
      id: `npc:full-${i}`,
      name: `Full ${i}`,
      card: { name: `Full ${i}` },
      post: { kind: "place", placeId: town.id },
    })),
  });
  const beforeFull = await meta();
  reply = await post("roster/hire", { offerId: next.id });
  assert.equal(reply.statusCode, 409);
  assert.equal(reply.json().reason, "full");
  assert.deepEqual(await meta(), beforeFull);
  reply = await post("party/recruit", { characterName: "Extra", characterId: null });
  assert.equal(reply.statusCode, 409, reply.body);
  assert.match(reply.body, /company is full.*24/);
  assert.deepEqual(await meta(), beforeFull, "company-full refusal happens before any model call or write");
  await chats.patchMetadata(chat.id, { gameActiveState: "combat" });
  assert.equal((await board()).reason, "combat");
  // Play22 F05: the story's encounter flag stays up after a director fight is won; the won fight decides.
  const { createGameEngineStateStorage } =
    await import("../../../packages/server/src/services/storage/game-engine-state.storage.js");
  const { COMBAT_DIRECTOR_NAMESPACE } =
    await import("../../../packages/server/src/services/game/combat-director-session.js");
  const fightRowId = await createGameEngineStateStorage(db).create({
    chatId: chat.id,
    messageId: "won-fight",
    swipeIndex: 0,
    gameType: COMBAT_DIRECTOR_NAMESPACE,
    schemaVersion: 1,
    state: JSON.stringify({ outcome: "victory" }),
    committed: true,
  });
  await chats.patchMetadata(chat.id, { gameActiveState: "exploration", encounterActive: true });
  assert.equal((await board()).reason, undefined, "a won fight does not keep the board locked");
  await createGameEngineStateStorage(db).updateStateById(fightRowId, JSON.stringify({}), true, chat.id);
  assert.equal((await board()).reason, "combat", "a fight with no outcome yet still locks it");
  await createGameEngineStateStorage(db).updateStateById(
    fightRowId,
    JSON.stringify({ outcome: "victory" }),
    true,
    chat.id,
  );
  await chats.patchMetadata(chat.id, { encounterActive: false });
  await chats.patchMetadata(chat.id, { gameActiveState: "exploration", gameDungeonMap: { id: "dungeon" } });
  assert.equal((await board()).reason, "dungeon");
  console.log("hiring: real recruitment, fight exclusion, fees, refresh, concurrent hire and refusals passed");
} finally {
  await app.close();
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
