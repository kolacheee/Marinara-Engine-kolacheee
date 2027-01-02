import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  companyContext,
  companyHasShop,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  parseWorldKit,
  worldBriefSchema,
  worldOverworldHere,
  worldPresent,
  companyBuildingId,
  worldSites,
  type GameCompany,
  worldLandTax,
  worldLandTaxRate,
  worldHomeTag,
} from "../../../packages/shared/src/index.js";
const dir = mkdtempSync(join(tmpdir(), "company-property-"));
process.env.DATA_DIR = dir;
process.env.FILE_STORAGE_DIR = join(dir, "files");
process.env.MARINARA_ENV_FILE = join(dir, ".env");
process.env.MARINARA_LITE = "true";
const { default: Fastify } = await import("../../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../../packages/server/src/services/storage/chats.storage.js");
const { gameCompanyRoutes } = await import("../../../packages/server/src/routes/game-company.routes.js");
const { gameHomeMoney, gameHomeWorth } =
  await import("../../../packages/server/src/services/game/game-homes.service.js");
const { loadGameWorld } = await import("../../../packages/server/src/services/game/game-world.service.js");
const { createGameStateActions } =
  await import("../../../packages/server/src/services/game/game-state-actions.service.js");
const db = await getDB();
const chats = createChatsStorage(db);
const app = Fastify();
app.decorate("db", db);
await app.register(gameCompanyRoutes, { prefix: "/api/game/roster" });
const chat = await chats.create({ name: "Property", mode: "game", characterIds: [] });
const meta = async () => JSON.parse((await chats.getById(chat.id))!.metadata) as Record<string, unknown>;
const act = (change: Record<string, unknown>) =>
  app.inject({ method: "POST", url: "/api/game/roster/company", payload: { chatId: chat.id, change } });
const view = async () => {
  const response = await app.inject({ method: "GET", url: `/api/game/roster/company?chatId=${chat.id}` });
  assert.equal(response.statusCode, 200, response.body);
  return response.json<{ company: GameCompany; placeId: string; stations: unknown[] }>();
};
try {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((k) => k.id === "high_fantasy")!);
  assert.ok(parsed.ok);
  await chats.patchMetadata(chat.id, {
    gameWorldKit: parsed.kit,
    gameWorld: {
      seed: 5,
      generatorVersion: WORLD_GENERATOR_VERSION,
      grounding: "expand",
      brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A quiet market.", places: [] }),
    },
    gameSetupConfig: { genre: "fantasy", partyCharacterIds: [] },
    gameCharacterCards: [{ name: "Hero" }],
    gameTime: { day: 1, hour: 9, minute: 0 },
  });
  const world = await loadGameWorld(db, chat.id, await meta());
  assert.ok(world);
  const town = world.world.places.find((p) => p.rank !== undefined)!;
  // A story that opens somewhere the world doesn't list: the company is where the overworld shows the party.
  await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="The Old Inn By Nowhere" result="ok"]`,
  });
  assert.equal((await view()).placeId, worldOverworldHere(world, worldPresent(world, []), undefined)!.id);
  await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="${town.name}" size="town" result="ok"]`,
  });
  const money = await gameHomeMoney(db, chat.id);
  assert.ok(money);
  // A Classic game's shops also sell gear for its classes; who is in the party moves no price of a house or a rent.
  for (const cards of [
    [{ name: "Hero" }],
    [{ name: "Hero" }, { name: "Bo", marinara: { activeClass: "blade", level: 1 } }],
  ]) {
    await chats.patchMetadata(chat.id, {
      gameSetupConfig: { genre: "fantasy", partyCharacterIds: [], marinaraClasses: true },
      gameCharacterCards: cards,
    });
    assert.equal((await gameHomeMoney(db, chat.id))?.everyday, money.everyday, `${cards.length} in the party`);
  }
  await chats.patchMetadata(chat.id, {
    gameSetupConfig: { genre: "fantasy", partyCharacterIds: [] },
    gameCharacterCards: [{ name: "Hero" }],
  });
  // Days told in the story are eaten; in a town nobody starves by the telling.
  const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
  const overworld = createOverworld(db);
  const bag = async () => {
    const now = await meta();
    const food = (now.gameInventory as Array<{ name: string; quantity: number }>).find(
      (s) => s.name === "Trail rations",
    );
    return { food: food?.quantity ?? 0, supplies: now.gameSupplies as { short: Record<string, number> } };
  };
  await chats.patchMetadata(chat.id, {
    gameSupplies: { started: true, away: 0, dark: 0, short: {} },
    gameInventory: [{ id: "food", name: "Trail rations", quantity: 10 }],
  });
  const road = { at: { x: town.at.x + 9, y: town.at.y } };
  // (days at home in a town eat nothing from the bags, whatever room the story calls it)
  await overworld.overworldEatToldTime(chat.id, 14 * 1440, [], { place: town.name });
  await overworld.overworldEatToldTime(chat.id, 14 * 1440, [], { place: "The back room" });
  assert.equal((await bag()).food, 10);
  // (out on a road by the story's word, though the map has the party in town still)
  await overworld.overworldEatToldTime(chat.id, 1440, [], { place: town.name, road: "The road to Greystane" });
  assert.equal((await bag()).food, 8);
  await overworld.overworldEatToldTime(chat.id, 1440, [], road);
  assert.equal((await bag()).food, 6); // two people, two days
  await overworld.overworldEatToldTime(chat.id, 30 * 1440, [], road);
  assert.equal((await bag()).food, 0);
  assert.deepEqual((await bag()).supplies.short, {});
  // Food the reply took from the bags itself is not eaten a second time; what it left out still is.
  await chats.patchMetadata(chat.id, {
    gameSupplies: { started: true, away: 0, dark: 0, short: {} },
    gameInventory: [{ id: "food", name: "Trail rations", quantity: 10 }],
  });
  await overworld.overworldEatToldTime(chat.id, 2 * 1440, [{ name: "trail rations", count: 4 }], road);
  assert.equal((await bag()).food, 10);
  await overworld.overworldEatToldTime(chat.id, 2 * 1440, [{ name: "Trail rations", count: 2 }], road);
  assert.equal((await bag()).food, 8);
  // The purse and provisions are there before the opening is written, and only once.
  await chats.patchMetadata(chat.id, { gameInventory: [], gameSupplies: null, gamePurseStarted: null });
  await overworld.startOverworld(chat.id);
  const setOut = (await meta()).gameInventory as Array<{ name: string; quantity: number }>;
  assert.ok(setOut.some((stack) => money.family.some((coin) => coin.name === stack.name)));
  await overworld.startOverworld(chat.id);
  assert.deepEqual((await meta()).gameInventory, setOut);
  await chats.patchMetadata(chat.id, { gameInventory: [], gameSupplies: null, gameActsPending: null });
  // The player names the company, and the Game Master is told; an empty name takes it away.
  let result = await act({ action: "rename", name: '  The "Gilded"  [Lanterns] ' });
  assert.equal(result.statusCode, 200, result.body);
  assert.equal((await meta()).gameCompanyName, "The Gilded Lanterns");
  assert.match(companyContext(await meta(), () => undefined)[0]!, /called "The Gilded Lanterns"/);
  await act({ action: "rename", name: "  " });
  assert.equal((await meta()).gameCompanyName ?? null, null);
  assert.ok(!companyContext(await meta(), () => undefined).some((line) => /is called/.test(line)));
  result = await act({ action: "acquire", kind: "stall", how: "rented" });
  assert.equal(result.statusCode, 409, result.body);
  assert.equal(result.json().reason, "money");
  const coin = money.family[0]!;
  await chats.patchMetadata(chat.id, {
    gameInventory: [
      { id: "purse", name: coin.name, item: coin.item, quantity: 100000 },
      { id: "tool", name: "Hammer", quantity: 2 },
    ],
    gameReserves: [{ id: "npc:ada", name: "Ada", card: null, post: { kind: "camp" } }],
  });
  result = await act({ action: "acquire", kind: "stall", how: "rented" });
  assert.equal(result.statusCode, 200, result.body);
  // the rent's coins are in the journal's item log, as a hire's are
  assert.ok(
    ((await meta()).gameJournal as { inventoryLog: Array<{ item: string; action: string }> }).inventoryLog.some(
      (entry) => entry.item === coin.name && entry.action === "used",
    ),
    "rent is in the item log",
  );
  let data = await view();
  const building = data.company.buildings.find((b) => b.kind === "stall")!;
  assert.ok(building);
  const before = JSON.stringify((await meta()).gameInventory);
  result = await act({ action: "install", buildingId: companyBuildingId(building), station: "workbench" });
  assert.equal(result.statusCode, 200, result.body);
  assert.notEqual(JSON.stringify((await meta()).gameInventory), before);
  result = await act({ action: "acquire", kind: "warehouse", how: "bought" });
  assert.equal(result.statusCode, 200, result.body);
  {
    // A business, its pens and animals live only in the company's own record: the next load must keep them.
    const store = (await view()).company.buildings.find((b) => b.kind === "warehouse")!;
    const id = companyBuildingId(store);
    for (const change of [
      { action: "install", buildingId: id, station: "stove" },
      { action: "trade", buildingId: id, trade: "tavern" },
      { action: "pen", buildingId: id, pen: "coop" },
      { action: "herd", buildingId: id, op: "buy", kind: "hen", count: 3 },
    ]) {
      result = await act(change);
      assert.equal(result.statusCode, 200, `${change.action}: ${result.body}`);
    }
    const kept = (await view()).company.buildings.find((b) => b.kind === "warehouse")!;
    assert.equal(kept.trade, "tavern");
    assert.deepEqual(kept.pens, { coop: 1 });
    assert.deepEqual(kept.herds, [{ kind: "hen", count: 3 }], "bought today, so nothing is ready yet");
    result = await act({ action: "trade", buildingId: id, trade: null });
    assert.equal(result.statusCode, 200, result.body);
    assert.equal((await view()).company.buildings.find((b) => b.kind === "warehouse")!.trade, undefined);
  }
  {
    // Land tax (owner 2026-12-22, like Kenshi): what is owned pays the town each month; a rental pays none. The offers
    // say it beside the price, and a field is for sale on the edge of town.
    const taxed = await app.inject({ method: "GET", url: `/api/game/roster/company?chatId=${chat.id}` });
    const seen = taxed.json<{
      company: GameCompany;
      offers: Array<{ kind: string; words: string; price: number; tax: number }>;
    }>();
    const rate = worldLandTaxRate(world.world.seed, town);
    const warehouse = seen.company.buildings.find((b) => b.kind === "warehouse")!;
    assert.equal(warehouse.tax?.townName, town.name);
    assert.equal(warehouse.tax?.perMonth, worldLandTax(warehouse.price!, rate));
    assert.equal(warehouse.tax?.nextDay, warehouse.day + 30);
    assert.equal(seen.company.buildings.find((b) => b.kind === "stall")!.tax, undefined);
    const offered = seen.offers.find((o) => o.kind === "field")!;
    assert.equal(offered.words, "field on the edge of town");
    assert.equal(offered.tax, worldLandTax(offered.price, rate));
    result = await act({ action: "acquire", kind: "field", how: "rented" });
    assert.equal(result.statusCode, 200, result.body);
    assert.ok(
      (await view()).company.buildings.some((b) => b.kind === "field" && b.words === "field on the edge of town"),
    );
  }
  {
    // A house's own card shows and moves what is in the place's shared store, so nothing left there seems lost.
    const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
    const overworld = createOverworld(db);
    const home = (await view()).company.buildings.find((b) => b.kind === "warehouse")!.words;
    const seen = async () => (await overworld.readHomeStore(chat.id, { home })) as { kept: Array<{ id: string }> };
    assert.deepEqual(await overworld.storeAtHome(chat.id, { home, id: "tool", take: false }), { ok: true });
    await view();
    const kept = (await seen()).kept;
    assert.equal(kept.length, 1);
    assert.deepEqual(await overworld.storeAtHome(chat.id, { home, id: kept[0]!.id, take: true }), { ok: true });
    assert.equal((await seen()).kept.length, 0);
    const bag = (await meta()).gameInventory as Array<{ id: string; name: string; quantity: number }>;
    const hammer = bag.filter((s) => s.name === "Hammer");
    assert.deepEqual(
      hammer.map((s) => s.quantity),
      [2],
    );
    await chats.patchMetadata(chat.id, {
      gameInventory: bag.map((s) => (s.id === hammer[0]!.id ? { ...s, id: "tool" } : s)),
    });
  }
  {
    // A home with no price of its own (one the party started with) is valued once: its land tax stays as first set
    // rather than moving with the prices seen since (playtest, 2026-12-23: 1611, then 530, then 403 copper cash).
    const tag = worldHomeTag({ words: "an old courtyard", place: town.name, owners: ["Hero"], how: "start" });
    const pending = ((await meta()).gameHomesPending as string[] | undefined) ?? [];
    await chats.patchMetadata(chat.id, { gameHomesPending: [...pending, tag] });
    const first = (await view()).company.buildings.find((b) => b.words === "an old courtyard")!;
    assert.ok(first?.tax, "a home of one's own pays land tax");
    const company = (await meta()).gameCompany as GameCompany;
    await chats.patchMetadata(chat.id, {
      gameCompany: {
        ...company,
        buildings: company.buildings.map((b) =>
          b.words === "an old courtyard" ? { ...b, tax: { ...b.tax!, perMonth: first.tax!.perMonth + 7 } } : b,
        ),
      },
    });
    const again = (await view()).company.buildings.find((b) => b.words === "an old courtyard")!;
    assert.equal(again.tax?.perMonth, first.tax!.perMonth + 7, "the tax stays as first set");
    await chats.patchMetadata(chat.id, {
      gameHomesPending: pending,
      gameCompany: {
        ...((await meta()).gameCompany as GameCompany),
        buildings: ((await meta()).gameCompany as GameCompany).buildings.filter((b) => b.words !== "an old courtyard"),
      },
    });
  }
  {
    // A house the party owns in the town is its bed: the night's rest there is free, and the overworld offers it as
    // such rather than rooms at the inn (playtest, 2026-12-23).
    const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
    const overworld = createOverworld(db);
    const lodgingOf = async () =>
      ((await overworld.readOverworld(chat.id)) as { overworld: { lodging?: { price: number; home?: string } } })
        .overworld.lodging;
    assert.equal((await lodgingOf())?.home, undefined, "a stall and a warehouse are no bed");
    // The Game Master is told a day's wage and a cart's price on the game's own scale, not only rooms and food
    // (Sonnet company playtest, 2026-12-23: the story sold a hand-cart for 14 copper where the cart costs 16 gold).
    const told = await overworld.overworldPricesLine(
      chat.id,
      await meta(),
      (await loadGameWorld(db, chat.id, await meta()))!,
    );
    assert.match(told, /a day's hired work \(eight hours, once a day\) pays one worker about \S/);
    assert.match(told, /a cart or wagon \S/);
    const tag = worldHomeTag({ words: "a courtyard house", place: town.name, owners: ["Hero"], how: "bought" });
    const pending = ((await meta()).gameHomesPending as string[] | undefined) ?? [];
    await chats.patchMetadata(chat.id, { gameHomesPending: [...pending, tag] });
    assert.equal((await lodgingOf())?.home, "a courtyard house");
    const purse = JSON.stringify((await meta()).gameInventory);
    const rest = await overworld.actOverworld(chat.id, { kind: "camp", rooms: true });
    assert.ok(!(rest instanceof Error) && !("statusCode" in (rest as object)), JSON.stringify(rest));
    assert.equal(JSON.stringify((await meta()).gameInventory), purse, "a night at home costs nothing");
    // The rest is on the clock already: the turn that tells it must know it for one (Sonnet company playtest,
    // 2026-12-23: a turn telling rooms taken moved the clock 8 h more).
    const { OVERWORLD_RESTED } = await import("../../../packages/server/src/services/game/overworld.service.js");
    const acts = ((await meta()).gameActsPending as { lines: string[] } | undefined)?.lines ?? [];
    assert.ok(
      acts.some((line) => OVERWORLD_RESTED.test(line)),
      JSON.stringify(acts),
    );
    await chats.patchMetadata(chat.id, { gameHomesPending: pending });
  }
  {
    // The party's own tavern (plan step 7, 2027-01-01): rooms there at cost, and a shift worked there fills its till
    const { createOverworld } = await import("../../../packages/server/src/services/game/overworld.service.js");
    const overworld = createOverworld(db);
    const lodgingOf = async () =>
      ((await overworld.readOverworld(chat.id)) as { overworld: { lodging?: { price: number; inn?: string } } })
        .overworld.lodging;
    const inn = await lodgingOf();
    const had = (await meta()).gameCompany as GameCompany;
    const stag = {
      ...had.buildings[0]!,
      words: "the stag",
      kind: "storefront" as const,
      stations: ["stove" as const],
      placeId: town.id,
      trade: "tavern" as const,
      tradeName: "The Stag",
      standing: 30,
    };
    await chats.patchMetadata(chat.id, { gameCompany: { ...had, buildings: [...had.buildings, stag] } });
    const own = await lodgingOf();
    assert.equal(own?.inn, "The Stag");
    assert.ok(inn && own && own.price < inn.price, `${inn?.price} ${own?.price}`);
    const clock = (await meta()).gameTime as Record<string, unknown>;
    await chats.patchMetadata(chat.id, { gameTime: { ...clock, hour: 9, minute: 0 } });
    const purse = JSON.stringify((await meta()).gameInventory);
    const till = ((await meta()).gameCompany as GameCompany).stashes[town.id]?.money ?? 0;
    const worked = (await overworld.actOverworld(chat.id, { kind: "work" })) as { line?: string };
    assert.match(worked.line ?? JSON.stringify(worked), /at their own The Stag/);
    const after = (await meta()).gameCompany as GameCompany;
    assert.ok((after.stashes[town.id]?.money ?? 0) > till, "the takings go into the till");
    assert.equal(JSON.stringify((await meta()).gameInventory), purse, "not into the party's purse");
    await chats.patchMetadata(chat.id, {
      gameCompany: had,
      gameTime: clock,
    });
  }
  result = await act({ action: "post", memberId: "npc:ada", placeId: town.id });
  assert.equal(result.statusCode, 200, result.body);
  const move = { action: "convoy", placeId: town.id, stackId: "tool", count: 1, from: {}, to: { stash: true } };
  for (const [patch, reason] of [
    [{ gameActiveState: "combat" }, "combat"],
    [{ gameActiveState: "exploration", gameDungeonMap: {} }, "dungeon"],
  ] as const) {
    await chats.patchMetadata(chat.id, patch);
    result = await act(move);
    assert.equal(result.statusCode, 409, result.body);
    assert.equal(result.json().reason, reason);
  }
  await chats.patchMetadata(chat.id, { gameDungeonMap: null });
  result = await act({ ...move, placeId: "elsewhere" });
  assert.equal(result.statusCode, 409, result.body);
  assert.equal(result.json().reason, "elsewhere");
  result = await act({ ...move, to: { holder: "Remote" } });
  assert.equal(result.statusCode, 409, result.body);
  // play23: a won director fight leaves the story's encounter flag up; the company is not locked by it.
  const { createGameEngineStateStorage } =
    await import("../../../packages/server/src/services/storage/game-engine-state.storage.js");
  const { COMBAT_DIRECTOR_NAMESPACE } =
    await import("../../../packages/server/src/services/game/combat-director-session.js");
  await createGameEngineStateStorage(db).create({
    chatId: chat.id,
    messageId: "won-fight",
    swipeIndex: 0,
    gameType: COMBAT_DIRECTOR_NAMESPACE,
    schemaVersion: 1,
    state: JSON.stringify({ outcome: "victory" }),
    committed: true,
  });
  // play23: the story names a spot inside the town ("East Market"); the party is still at the town.
  await chats.patchMetadata(chat.id, { encounterActive: true, gameWorldAt: { ...town.at, place: town.name } });
  await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="East Market" size="town" result="ok"]`,
  });
  assert.equal((await view()).placeId, town.id);
  // Without a roamed spot too: a road the world doesn't list keeps the party by the last place it does, for the
  // company and the overworld alike (it fell back to the world's first town on the map, to nowhere for the company).
  await chats.patchMetadata(chat.id, { gameWorldAt: null });
  assert.equal((await view()).placeId, town.id);
  await chats.patchMetadata(chat.id, { gameWorldAt: { ...town.at, place: town.name } });
  // A walk that arrived at another town, not yet told: the company stands there, as the overworld shows it (P9).
  const other = world.world.places.find((p) => p.rank !== undefined && p.id !== town.id)!;
  await chats.patchMetadata(chat.id, {
    gameWorldWalk: { id: "walk-1", from: town.id, to: other.id, days: 2, ways: ["road"] },
  });
  const walked = (await view()) as unknown as { placeId: string; reason?: string };
  assert.equal(walked.placeId, other.id);
  assert.notEqual(walked.reason, "elsewhere");
  await chats.patchMetadata(chat.id, { gameWorldWalk: null });
  assert.equal((await view()).placeId, town.id);
  result = await act(move);
  assert.equal(result.statusCode, 200, result.body);
  data = await view();
  const stored = data.company.stashes[town.id]!.items.find((s) => s.name === "Hammer")!;
  assert.ok(stored);
  result = await act({ ...move, stackId: stored.id, from: { stash: true }, to: { holder: "Ada" } });
  assert.equal(result.statusCode, 200, result.body);
  result = await act({
    action: "job",
    memberId: "npc:ada",
    job: { kind: "craft", station: "workbench", recipe: "planks" },
  });
  assert.equal(result.statusCode, 200, result.body);
  // The pane says why the job can't run as soon as it is set, before a day of it is lost (no timber in the stash).
  assert.equal((await view()).company.members["npc:ada"]!.jobStopped, "needs-inputs");
  assert.equal(((await meta()).gameCompany as GameCompany).members["npc:ada"]!.jobStopped, undefined, "not saved");
  result = await act({ action: "orders", placeId: town.id, orders: [{ kind: "keep", item: "Planks", count: 20 }] });
  assert.equal(result.statusCode, 200, result.body);
  result = await act({ action: "orders", placeId: town.id, orders: [{ kind: "keep", item: "Planks", count: -1 }] });
  assert.ok(result.statusCode >= 400);
  await createGameStateActions(db).advanceGameTime({ chatId: chat.id, minutes: 2880 });
  const settled = (await meta()).gameCompany as GameCompany;
  assert.equal(settled.members["npc:ada"]!.hungry, true);
  assert.equal(settled.members["npc:ada"]!.jobMinutes, 0);
  assert.equal(settled.stashes[town.id]!.items.length, 0, "orders did not execute");
  // Step C: the job ran, and with no timber in the stash it says why it stopped.
  assert.equal(settled.members["npc:ada"]!.jobStopped, "needs-inputs");
  result = await act({ action: "job", memberId: "npc:ada", job: { kind: "work" } });
  assert.equal(result.statusCode, 200, result.body);
  const moneyBefore = settled.stashes[town.id]!.money;
  await createGameStateActions(db).advanceGameTime({ chatId: chat.id, minutes: 1440 });
  const worked = (await meta()).gameCompany as GameCompany;
  assert.ok(worked.stashes[town.id]!.money > moneyBefore, "a day's shift paid into the stash");
  assert.match(JSON.stringify((await meta()).gameJournal), /Ada earned/);
  // A reserve buys a day's food at what the shops ask for provisions, not at the money's everyday price (playtest,
  // 2026-12-22: a space worker paid 40 credits a day while the dock shop sold a Ration Pack for 5).
  const ration = await createOverworld(db).overworldProvisionsPrice(chat.id, await meta(), world);
  assert.ok(ration && ration !== money.everyday, `provisions ${ration}, everyday ${money.everyday}`);
  // Gathering says before it starts whether it can run here, and with which of the setting's tools (playtest, 2026-12-23).
  const gather = (await view()).gather?.["npc:ada"];
  assert.ok(gather && gather.tools.every((tool) => typeof tool === "string"), JSON.stringify(gather));
  result = await act({ action: "job", memberId: "npc:ada", job: { kind: "gather" } });
  if (gather.reason) assert.equal(JSON.parse(result.body).reason, gather.reason, result.body);
  else assert.equal(result.statusCode, 200, result.body);
  // Selling from an empty store is refused with its reason, not left to stand at the stall all day.
  const emptied = (await meta()).gameCompany as GameCompany;
  if (!emptied.stashes[town.id]?.items.length && companyHasShop(emptied, town.id)) {
    result = await act({ action: "job", memberId: "npc:ada", job: { kind: "sell" } });
    assert.equal(JSON.parse(result.body).reason, "nothing-to-sell", result.body);
  }
  result = await act({ action: "job", memberId: "npc:ada", job: { kind: "rest" } });
  assert.equal(result.statusCode, 200, result.body);
  const fed = (await meta()).gameCompany as GameCompany;
  const fedBefore = fed.stashes[town.id]!.money;
  await createGameStateActions(db).advanceGameTime({ chatId: chat.id, minutes: 1440 });
  const fedAfter = ((await meta()).gameCompany as GameCompany).stashes[town.id]!.money;
  assert.ok(fedBefore >= ration, `the stash has ${fedBefore} for food`);
  assert.equal(fedBefore - fedAfter, ration, `one day's food at ${ration}: ${fedBefore} -> ${fedAfter}`);
  // Step D: a cart and a week's permit, paid from the purse; the permit runs on from one still good.
  result = await act({ action: "cart" });
  assert.equal(result.statusCode, 200, result.body);
  result = await act({ action: "permit", length: "week" });
  assert.equal(result.statusCode, 200, result.body);
  const today = (await view()) as unknown as { day: number; company: GameCompany };
  assert.equal(today.company.carts?.length, 1);
  assert.equal(today.company.permits?.[town.id]?.until, today.day + 6);
  result = await act({ action: "permit", length: "day" });
  assert.equal(
    ((await view()) as unknown as { company: GameCompany }).company.permits?.[town.id]?.until,
    today.day + 7,
  );
  const journal = JSON.stringify((await meta()).gameJournal);
  await view();
  assert.equal(JSON.stringify((await meta()).gameJournal), journal, "polling does not repeat upkeep");
  // Step D: send the cart with Ada to the nearest other settlement; on arrival she is posted there.
  const routes = (await view()) as unknown as {
    destinations: Array<{ id: string; days: number }>;
    company: GameCompany;
  };
  assert.ok(routes.destinations.length);
  // Each says what it pays well for and has plenty of, for a trade route.
  assert.ok(
    (routes.destinations as Array<{ wants?: string[]; plenty?: string[] }>).some(
      (d) => d.wants?.length || d.plenty?.length,
    ),
    JSON.stringify(routes.destinations),
  );
  const dest = routes.destinations[0]!;
  result = await act({
    action: "send-cart",
    cartId: routes.company.carts![0]!.id,
    to: dest.id,
    members: ["npc:ada"],
    hired: 1,
  });
  assert.equal(result.statusCode, 200, result.body);
  assert.ok(((await meta()).gameCompany as GameCompany).carts![0]!.trip);
  // The cart's destination has its own permit, bought from here before it gets there; a town no cart is going to has
  // none to sell (playtest, 2026-12-22: a permit bought at home was no use where the cart sold).
  assert.ok(
    (routes.destinations as Array<{ permits?: unknown[] }>)[0]!.permits?.length,
    "each destination says what its permit costs",
  );
  const nowhere = routes.destinations.find((d) => d.id !== dest.id);
  if (nowhere) {
    result = await act({ action: "permit", length: "day", townId: nowhere.id });
    assert.equal(result.statusCode, 409, result.body);
    assert.equal(result.json().reason, "no-cart-there");
  }
  result = await act({ action: "permit", length: "week", townId: dest.id });
  assert.equal(result.statusCode, 200, result.body);
  assert.ok((((await meta()).gameCompany as GameCompany).permits?.[dest.id]?.until ?? 0) > 0);
  await createGameStateActions(db).advanceGameTime({ chatId: chat.id, minutes: (dest.days + 1) * 1440 });
  const after = await meta();
  assert.equal((after.gameCompany as GameCompany).carts![0]!.placeId, dest.id);
  assert.deepEqual((after.gameReserves as Array<{ id: string; post: unknown }>).find((r) => r.id === "npc:ada")!.post, {
    kind: "place",
    placeId: dest.id,
  });
  assert.match(JSON.stringify(after.gameJournal), /Cart 1 reached/);
  // A captive is freed by a ransom paid where they are held, out at a site, and nowhere else.
  const site = worldSites(world)[0]!;
  assert.ok(site, "the world has a site to hold a captive at");
  const company = (await meta()).gameCompany as GameCompany;
  company.members["npc:ada"] = {
    ...company.members["npc:ada"]!,
    captive: { placeId: site.id, name: site.name, ransom: 50, day: 1 },
  };
  await chats.patchMetadata(chat.id, { gameCompany: company });
  result = await act({ action: "ransom", memberId: "npc:ada" });
  assert.equal(result.statusCode, 409, result.body);
  assert.equal(result.json().reason, "elsewhere");
  await chats.createMessage({
    chatId: chat.id,
    role: "assistant",
    content: `[place: name="${site.name}" result="ok"]`,
  });
  assert.equal(((await view()) as unknown as { heldHere: string }).heldHere, site.id);
  const purse = JSON.stringify((await meta()).gameInventory);
  result = await act({ action: "ransom", memberId: "npc:ada" });
  assert.equal(result.statusCode, 200, result.body);
  const ransomed = await meta();
  assert.equal((ransomed.gameCompany as GameCompany).members["npc:ada"]!.captive, undefined);
  assert.notEqual(JSON.stringify(ransomed.gameInventory), purse, "the ransom is paid from the purse");
  assert.match(JSON.stringify(ransomed.gameJournal), new RegExp(`to free Ada at ${site.name}`));
  result = await act({ action: "ransom", memberId: "npc:ada" });
  assert.equal(result.statusCode, 409, "nobody left to ransom");
  {
    // A month on, the rent the company's day takes is a row in the item log too, so the log adds up to the purse
    // (Sonnet company playtest, 2026-12-23)
    const { settleGameCompany } = await import("../../../packages/server/src/services/game/game-company.service.js");
    const rows = () =>
      meta().then((m) => m.gameJournal) as Promise<{ inventoryLog: Array<{ item: string; action: string }> }>;
    const logged = (await rows()).inventoryLog.length;
    const later = (await meta()).gameTime as { day: number };
    await chats.patchMetadata(chat.id, { gameTime: { day: later.day + 35, hour: 9, minute: 0 } });
    await settleGameCompany(db, chat.id);
    const after = (await rows()).inventoryLog.slice(logged);
    assert.ok(
      after.some((entry) => entry.action === "used"),
      `the month's upkeep is in the item log: ${JSON.stringify(after)}`,
    );
  }
  console.info("company property route regressions passed");
  // a price told with words after it is still read whole (Sonnet village playtest, 2026-12-23: "1 silver 6 copper a
  // month" was read as 1 copper)
  {
    const coins = {
      family: [
        { item: "coin:gold", name: "gold", value: 100 },
        { item: "coin:silver", name: "silver", value: 10 },
        { item: "coin:copper", name: "copper", value: 1 },
      ],
      everyday: 4,
    };
    assert.equal(gameHomeWorth("1 silver 6 copper a month", coins), 16);
    assert.equal(gameHomeWorth("1 gold and 4 silver", coins), 140);
    assert.equal(gameHomeWorth("3 crowns", coins), undefined);
  }
} finally {
  await app.close();
  closeDB();
  rmSync(dir, { recursive: true, force: true });
}
