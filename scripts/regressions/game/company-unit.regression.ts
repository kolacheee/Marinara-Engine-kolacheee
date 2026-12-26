// The company as a unit of the group the player serves (the owner, 2026-12-26): led by rank, staffed and colored by the
// group, sent on its orders without the player, and given back with the service.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  WORLD_GENERATOR_VERSION,
  activeGamePartyIds,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  companyContext,
  companyFromMetadata,
  gameCompanyColors,
  gameReservesFromMetadata,
  parseWorldKit,
  worldHomesPendingFromMetadata,
  worldServiceCommand,
} from "../../../packages/shared/src/index.js";

const leads = (rank: string | undefined, role = "soldier", rankAt = 0) => worldServiceCommand({ rank, role, rankAt });
assert.deepEqual(
  ["Private", "Sergeant", "First Mate", "Captain", "Knight Captain", "Major", "Chief Inspector"].map((r) => leads(r)),
  [0, 4, 9, 16, 16, 23, 16],
);
assert.equal(leads(undefined, "captain of the guard"), 16);
assert.equal(leads("Outrider", "rider", 2), 9);
assert.equal(leads(undefined, "scout"), 0);

const dir = mkdtempSync(join(tmpdir(), "company-unit-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { createGameCompany } = await import("../../../packages/server/src/services/game/game-company.service.js");
const { createGameHiring } = await import("../../../packages/server/src/services/game/game-hiring.service.js");
const { moveGameRoster } = await import("../../../packages/server/src/services/game/game-roster.service.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");
try {
  const db = await getDB();
  const chats = createChatsStorage(db);
  for (const kitId of ["high_fantasy", "modern_day", "space_opera"]) {
    const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === kitId)!);
    assert.ok(read.ok);
    const kit = read.kit;
    const checked = checkWorldBrief(kit, {
      briefVersion: 1,
      premise: "x",
      groups: [{ name: "The Grey Company", kind: kit.groupKinds[0]!.id, allies: [], rivals: [] }],
    });
    assert.ok(checked.ok);
    const chat = (await chats.create({ name: kitId, mode: "game", characterIds: [] }))!;
    await chats.patchMetadata(chat.id, {
      gameWorldKit: kit,
      gameWorld: { seed: 5, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief: checked.brief },
      gameSetupConfig: { genre: kitId, partyCharacterIds: [] },
      gameCharacterCards: [{ name: "Hero" }],
      gameTime: { day: 1, hour: 9, minute: 0 },
    });
    const say = (content: string) =>
      chats.createMessage({ chatId: chat.id, role: "assistant", characterId: null, content });
    const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata) as Record<string, unknown>;
    const world = (await loadGameWorld(db, chat.id, await meta()))!;
    const town = world.world.places.find((each) => each.rank !== undefined)!;
    const group = "The Grey Company";
    const day = (n: number) => chats.patchMetadata(chat.id, { gameTime: { day: n, hour: 9, minute: 0 } });
    const people = async () => gameReservesFromMetadata(await meta());
    await say(`[place: name="${town.name}" size="town" result="ok"]`);
    await say(`[world: service="soldier" group="${group}" pay="wage" result="ok"]`);
    const company = createGameCompany(db);
    const hiring = createGameHiring(db);
    const why = async (act: Promise<unknown>) => {
      const got = await act.catch((error: unknown) => error);
      return (got as { body?: { reason?: string } }).body?.reason;
    };

    assert.equal(await why(company.act(chat.id, { action: "unit", group, name: "Third Company" })), "no-command");
    assert.equal(await why(hiring.muster(chat.id)), "not-in-service");
    await say(`[world: service="soldier" group="${group}" rank="Captain" result="ok"]`);
    await company.act(chat.id, { action: "unit", group, name: "Third Company" });
    let now = await meta();
    assert.equal(companyFromMetadata(now).unit?.name, "Third Company");
    const theirs = gameCompanyColors(now);

    // Three at once to a unit with nobody, then one every few days.
    for (let i = 0; i < 3; i++) assert.equal(await why(hiring.muster(chat.id)), undefined);
    assert.equal(await why(hiring.muster(chat.id)), "sent-lately");
    // They walk with the player while there is room; then all three wait in the reserve.
    for (const id of activeGamePartyIds(await meta())) await moveGameRoster(db, { chatId: chat.id, rest: id } as never);
    const sent = await people();
    assert.equal(sent.length, 3);
    assert.equal(new Set(sent.map((each) => each.name)).size, 3);
    now = await meta();
    assert.ok(
      companyContext(now, { [town.id]: town.name }).some((line) => /Third Company.*3 of them sent by/u.test(line)),
    );

    // Nothing to do yet; then two go without the player.
    const two = sent.slice(0, 2).map((each) => each.id);
    const send = () => company.act(chat.id, { action: "send-orders", members: two });
    assert.equal(await why(send()), "no-orders");
    await say('[world: days="12" result="ok"]');
    await day(13);
    // whom the group sent it feeds: nobody went hungry in the twelve days
    await company.view(chat.id);
    now = await meta();
    assert.ok(sent.every((each) => !companyFromMetadata(now).members[each.id]?.hungry));
    await send();
    now = await meta();
    const { until } = companyFromMetadata(now).unit!.orders!;
    assert.match(worldHomesPendingFromMetadata(now).join(""), /duty="begun".*until="\d+"/u);
    assert.equal(await why(send()), "orders-out");
    const move = await moveGameRoster(db, { chatId: chat.id, call: two[0]! } as never);
    assert.ok(!move.ok, "nobody out on orders can be called");
    await say(`[world: days="${until - 13}" result="ok"]`);
    await day(until);
    await company.view(chat.id);
    now = await meta();
    assert.equal(companyFromMetadata(now).unit!.orders, undefined);
    assert.match(worldHomesPendingFromMetadata(now).join(""), /duty="(?:done|failed)"/u);
    assert.equal((await people()).length, 3);

    // The service ends: those the group sent go back, and its colors with them.
    await company.act(chat.id, { action: "resign", group });
    await company.view(chat.id);
    now = await meta();
    assert.equal(companyFromMetadata(now).unit, undefined);
    assert.equal((await people()).length, 0);
    assert.equal(gameCompanyColors(now), undefined);
    console.info(`${kitId}: ${group}, ${JSON.stringify(theirs)}, ${sent.map((each) => each.name).join(", ")}`);
  }
} finally {
  await closeDB();
  rmSync(dir, { recursive: true, force: true });
}
console.info("company unit: ok");
