import assert from "node:assert/strict";
import {
  companyBuildingLight,
  companyBuildingShape,
  companyGrowthAsk,
  companyGrowthReason,
  companyGrown,
  companyRoomsGive,
  companyStationRoom,
  type CompanyBuildingShape,
  companyCanInstall,
  companyContext,
  applyWorldTags,
  companyJobReason,
  companyThe,
  companyOrdersSchema,
  companyConvoy,
  companyCapacity,
  companyBeds,
  companyBuildingBeds,
  companyBedsFree,
  companyRecruitFits,
  companyUpgrade,
  companyUpgradeAsk,
  companyUpgradeReason,
  companyStations,
  companyRecipeStation,
  settleCompany,
  worldHomeTag,
  readToldLedger,
  worldPresent,
  WORLD_STARTER_KITS,
  parseWorldKit,
  compileGameWorld,
  worldBriefSchema,
  type GameWorld,
  type GameCompany,
  type CompanyBuilding,
} from "../../../packages/shared/src/index.js";
const parsed = parseWorldKit(WORLD_STARTER_KITS.find((k) => k.id === "high_fantasy")!);
assert.ok(parsed.ok);
const basis = {
  kit: parsed.kit,
  seed: 5,
  grounding: "expand" as const,
  brief: worldBriefSchema.parse({ briefVersion: 1, premise: "A company town.", places: [] }),
};
const world: GameWorld = { ...basis, world: compileGameWorld(basis) };
const town = world.world.places.find((p) => p.rank !== undefined)!;
const building: CompanyBuilding = {
  placeId: town.id,
  words: "Market stall",
  owners: ["Hero"],
  how: "rented",
  price: 10,
  day: 1,
  kind: "stall",
  stations: ["workbench"],
  shop: true,
  rentPerMonth: 10,
  nextRentDay: 31,
};
const company: GameCompany = {
  buildings: [building],
  stashes: {
    [town.id]: {
      items: [
        { id: "food", name: "Rations", quantity: 3 },
        { id: "water", name: "Water", quantity: 3 },
      ],
      money: 20,
      orders: [],
    },
  },
  members: { a: { since: 1440, wagePerDay: 0, morale: 50 } },
  currency: [{ name: "Copper", item: "coin:copper", value: 1 }],
  supplies: ["food", "water"].map((id) => ({
    id: id === "food" ? "provisions" : id,
    label: id,
    names: [id === "food" ? "Rations" : "Water"],
    use: "day",
    per: "member",
    count: 1,
    every: 1,
    start: 7,
    out: { effects: [], after: 1 },
  })),
};
const reserves = [{ id: "a", name: "Ana", card: null, post: { kind: "place", placeId: town.id } }];
const meta = { gameCompany: company, gameReserves: reserves, gameInventory: [] };
assert.equal(companyCanInstall(building, "forge", ["forge"]), undefined);
assert.equal(companyCanInstall(undefined, "forge", ["forge"]), "needs-building");
// A field is open ground for crops: no crafting station goes in one.
assert.equal(companyCanInstall({ ...building, kind: "field" }, "workbench", ["workbench"]), "station-field");
assert.equal(companyJobReason(company, town.id, { kind: "craft", station: "forge" }), "needs-forge");
assert.equal(companyJobReason(company, town.id, { kind: "craft", station: "workbench" }), undefined);
assert.equal(companyJobReason(company, "away", { kind: "sell" }), "needs-shop");
assert.equal(companyJobReason(company, town.id, { kind: "sell" }), undefined);
// gathering needs a post at a place: offered in the camp it was refused (Sonnet company playtest, 2026-12-23)
assert.equal(companyJobReason(company, undefined, { kind: "gather" }), "needs-place");
assert.equal(companyJobReason(company, town.id, { kind: "gather" }), undefined);
assert.equal(companyCapacity(company, town.id), 20);
// Beds: a place holds as many as it has beds, and an owned building can be given more, a bigger store or a better station.
{
  const kept = structuredClone(company);
  const stall = kept.buildings.find((b) => b.placeId === town.id)!;
  Object.assign(stall, {
    kind: "stall",
    how: "bought",
    stations: ["workbench"],
    upgrades: undefined,
    lapsed: undefined,
  });
  const posted = (n: number) =>
    Array.from({ length: n }, (_, i) => ({
      id: `p${i}`,
      name: `P${i}`,
      card: null,
      post: { kind: "place" as const, placeId: town.id },
    }));
  const camp = Array.from({ length: 4 }, (_, i) => ({
    id: `c${i}`,
    name: `C${i}`,
    card: null,
    post: { kind: "camp" as const },
  }));
  assert.equal(companyBeds(kept, town.id), 1);
  assert.equal(companyBedsFree(kept, posted(1), town.id), 0);
  const crew = ["a", "b", "c"];
  const fits = (reserves: object[], place?: string) =>
    companyRecruitFits({ gameCompany: kept, gameReserves: reserves }, crew, place);
  assert.equal(fits(camp.slice(1)), true, "the camp has room");
  assert.equal(fits(camp, town.id), true, "the stall has a bed");
  assert.equal(fits([...camp, ...posted(1)], town.id), false, "every bed is taken");
  const prices = { building: 100, stations: [{ kind: "workbench" as const, price: 20 }] };
  assert.equal(companyUpgradeAsk(stall, "beds", prices), 15);
  companyUpgrade(stall, "beds");
  assert.equal(companyUpgradeAsk(stall, "beds", prices), 30, "each step costs more");
  companyUpgrade(stall, "store");
  assert.deepEqual([companyBeds(kept, town.id), companyCapacity(kept, town.id)], [3, 30]);
  // a cart on the road gives no beds or store at the place it left until it is back
  {
    const cart = { id: "cart-1", words: "the cart", placeId: town.id };
    const home = { ...kept, carts: [cart] };
    const withCart = [companyBeds(home, town.id), companyCapacity(home, town.id)];
    assert.ok(withCart[0]! > 3 && withCart[1]! > 30, "a cart at home adds beds and store");
    const away = {
      ...kept,
      carts: [
        {
          ...cart,
          trip: { to: "far", toName: "Far", fromName: "Here", arrive: 9999, days: 2, members: [], hired: 0, cargo: [] },
        },
      ],
    };
    assert.deepEqual([companyBeds(away, town.id), companyCapacity(away, town.id)], [3, 30]);
  }
  assert.equal(companyUpgradeReason(stall, "forge"), "needs-forge");
  assert.equal(companyUpgradeReason(stall, "workbench"), undefined);
  companyUpgrade(stall, "workbench");
  assert.equal(companyUpgradeReason(stall, "workbench"), "upgraded");
  assert.equal(companyUpgradeReason({ ...stall, how: "rented" }, "store"), "needs-owned");
}
const context = companyContext(meta, (id) => (id === town.id ? town.name : undefined));
// a line for the place, and one with the company's own count of people and carts
assert.equal(context.length, 2);
assert.match(context[1]!, /The company besides the active party: .* carts?\./);
assert.ok(context[0]!.includes("workbench") && context[0]!.includes("Ana") && context[0]!.includes("shop: yes"));
assert.equal(companyRecipeStation({ id: "ingot", skill: "smithing" }), "forge");
const nonMagic = { ...world, kit: { ...world.kit, id: "modern", family: "modern", summary: "A modern city." } };
assert.ok(!companyStations(nonMagic).some((s) => s.kind === "enchanting"));
const tag = worldHomeTag({ ...building, price: "10", place: town.name });
const old = worldHomeTag({ words: "Old cottage", place: town.name, owners: ["Hero"], how: "given" });
const answered = applyWorldTags(old + tag, world, []);
assert.ok(JSON.stringify(answered).includes("workbench"));
const folded = worldPresent(world, readToldLedger(old + tag));
assert.equal(folded.homes?.length, 2);
assert.equal(folded.homes?.[0]?.kind, undefined);
assert.equal(folded.homes?.[1]?.kind, "stall");
assert.deepEqual(folded.homes?.[1]?.stations, ["workbench"]);
assert.equal(folded.homes?.[1]?.shop, true);
assert.ok(companyOrdersSchema.safeParse([{ kind: "protect", item: "Potion", count: 1 }]).success);
for (const orders of [
  [{ kind: "keep", item: "", count: 1 }],
  [{ kind: "keep", item: "Arrow", count: -1 }],
  [{ kind: "keep", item: "Arrow", count: 1.5 }],
  [
    { kind: "keep", item: "Arrow", count: 1 },
    { kind: "keep", item: "arrow", count: 2 },
  ],
])
  assert.equal(companyOrdersSchema.safeParse(orders).success, false);
const gear = [{ id: "sword", name: "Sword", quantity: 2, charges: 3 }];
const move = { placeId: town.id, stackId: "sword", count: 1, from: {}, to: { stash: true as const } };
const into = companyConvoy(company, gear, move, [undefined, "Ana"]);
assert.ok(into.ok);
assert.equal(into.stacks[0]?.quantity, 1);
const kept = into.company.stashes[town.id]!.items.find((s) => s.name === "Sword")!;
assert.equal(kept.charges, 3);
const back = companyConvoy(
  into.company,
  into.stacks,
  { ...move, stackId: kept.id, from: { stash: true }, to: { holder: "Ana" } },
  [undefined, "Ana"],
);
assert.ok(back.ok);
assert.equal(back.stacks.find((s) => s.holder === "Ana")?.charges, 3);
assert.equal(
  back.stacks.reduce((n, s) => n + s.quantity, 0),
  2,
);
assert.equal(companyConvoy(company, gear, { ...move, to: { holder: "Away" } }, [undefined]).ok, false);
assert.equal(companyConvoy(company, gear, { ...move, count: 3 }, [undefined]).ok, false);
assert.equal(companyConvoy(company, [{ ...gear[0]!, bound: true }], move, [undefined]).ok, false);
assert.deepEqual(gear, [{ id: "sword", name: "Sword", quantity: 2, charges: 3 }]);
// Carried in one at a time, food joins the stack already in the stash instead of taking a stack each; a stack that
// differs (charges) stays apart.
{
  const food = [{ id: "bread", name: "Bread", quantity: 3 }];
  let carried = { company, stacks: food as typeof food };
  for (let i = 0; i < 3; i++) {
    const step = companyConvoy(carried.company, carried.stacks, { ...move, stackId: "bread" }, [undefined]);
    assert.ok(step.ok);
    carried = step;
  }
  assert.deepEqual(
    carried.company.stashes[town.id]!.items.filter((s) => s.name === "Bread").map((s) => s.quantity),
    [3],
  );
  const swords = companyConvoy(
    into.company,
    into.stacks.map((s) => ({ ...s, charges: 1 })),
    move,
    [undefined],
  );
  assert.ok(swords.ok);
  assert.equal(swords.company.stashes[town.id]!.items.filter((s) => s.name === "Sword").length, 2);
}
const fed = settleCompany(meta, 4 * 1440);
assert.deepEqual(fed.company.stashes[town.id]!.items, []);
assert.equal(fed.company.members.a!.hungry, false);
assert.equal(fed.company.members.a!.thirsty, false);
assert.deepEqual(settleCompany({ ...meta, gameCompany: fed.company }, 4 * 1440).lines, []);
const hungry = settleCompany({ ...meta, gameCompany: fed.company }, 5 * 1440);
assert.equal(hungry.company.members.a!.hungry, true);
assert.equal(hungry.company.members.a!.thirsty, true);
assert.deepEqual(hungry.company.stashes[town.id]!.items, [], "upkeep grants no starting supplies");
const due = settleCompany(meta, 61 * 1440);
assert.equal(due.company.stashes[town.id]!.money, 0);
assert.equal(due.company.buildings[0]!.nextRentDay, 91);
const unpaid = settleCompany({ ...meta, gameCompany: due.company }, 91 * 1440);
assert.equal(unpaid.company.buildings[0]!.warnedDay, 91);
assert.equal(unpaid.company.buildings[0]!.lapsed, undefined);
const lapse = settleCompany({ ...meta, gameCompany: unpaid.company }, 92 * 1440);
assert.equal(lapse.ended.length, 1);
assert.equal(companyJobReason(lapse.company, town.id, { kind: "sell" }), "needs-shop");
const purse = settleCompany(
  {
    ...meta,
    gameCompany: { ...company, stashes: { [town.id]: { items: [], orders: [], money: 0 } } },
    gameInventory: [{ id: "purse", item: "coin:copper", name: "Copper", quantity: 20 }],
  },
  31 * 1440,
);
assert.equal(purse.inventory[0]?.quantity, 10);
const wage = settleCompany(
  { ...meta, gameCompany: { ...company, members: { a: { since: 1440, wagePerDay: 3, morale: 50 } } } },
  3 * 1440,
);
assert.equal(wage.company.stashes[town.id]!.money, 14);
assert.equal(wage.company.members.a!.morale, 50, "no morale execution in step B");
// Legacy home storage moves exactly once, even when its stack id collides with a carried item.
const legacy = settleCompany(
  {
    ...meta,
    gameInventory: gear,
    gameHomeStores: { [`${town.id}:market stall`]: [{ id: "sword", name: "Old blade", quantity: 1, charges: 2 }] },
  },
  1440,
);
assert.equal(legacy.company.stashes[town.id]!.items.find((s) => s.name === "Old blade")?.charges, 2);
assert.notEqual(legacy.company.stashes[town.id]!.items.find((s) => s.name === "Old blade")?.id, "sword");
assert.deepEqual(legacy.homeStores[`${town.id}:market stall`], []);
const again = settleCompany({ ...meta, gameCompany: legacy.company, gameHomeStores: legacy.homeStores }, 1440);
assert.equal(again.company.stashes[town.id]!.items.filter((s) => s.name === "Old blade").length, 1);
assert.equal(
  companyStations({ ...world, kit: { ...world.kit, magic: false } }).some((s) => s.kind === "enchanting"),
  false,
);
// A long settlement is the same as daily settlement, including the rental warning and lapse.
let daily: Record<string, unknown> = meta;
for (let day = 2; day <= 95; day++) {
  const result = settleCompany(daily, day * 1440);
  daily = { ...daily, gameCompany: result.company, gameInventory: result.inventory };
}
const once = settleCompany(meta, 95 * 1440);
assert.deepEqual(daily.gameCompany, once.company);
console.info("company property shared regressions passed");
// a building's words read once with their article (Sonnet company playtest, 2026-12-23: "the a cooper's workshop")
assert.deepEqual(
  ["a cooper's workshop", "the old mill", "warehouse on the market street", "our stall"].map(companyThe),
  ["the cooper's workshop", "the old mill", "the warehouse on the market street", "our stall"],
);

// Bigger buildings (2027-01-01): out to the plot, then up to the setting's storeys and down where the ground allows.
{
  const shop = { kind: "storefront" as const, how: "bought" };
  const town = { family: "fantasy", rank: 0 };
  // a storefront (2 by 2 on a 3 by 4 plot) grows a row wide, then one deep, then fills its plot
  let b: { kind: "storefront"; how: string; shape?: CompanyBuildingShape } = { ...shop };
  for (let i = 0; i < 2; i++) {
    assert.equal(companyGrowthReason(b, "extend", "seats", town), undefined);
    b = { ...b, shape: companyGrown(b, "extend", "seats") };
  }
  assert.equal(companyGrowthReason(b, "extend", "seats", town), "plot-full");
  assert.deepEqual(companyBuildingShape(b).size, { w: 3, d: 3 });
  assert.equal(companyRoomsGive(companyBuildingShape(b)).seats, 3 * 4, "two rows of two bays, three seats a bay");
  // the plot next door lets it spread again, twice at most
  b = { ...b, shape: companyGrown(b, "plot") };
  assert.equal(companyGrowthReason(b, "extend", "seats", town), undefined);
  b = { ...b, shape: companyGrown(b, "plot") };
  assert.equal(companyGrowthReason(b, "plot", undefined, town), "plots-full");
  // a village allows two storeys; a modern city twelve
  b = { ...b, shape: companyGrown(b, "floor", "beds") };
  assert.equal(companyGrowthReason(b, "floor", "beds", town), "storeys-full");
  assert.equal(companyGrowthReason(b, "floor", "beds", { family: "modern", rank: 2 }), undefined);
  assert.equal(companyRoomsGive(companyBuildingShape(b)).beds, 3 * 3 - 1, "a storey's bays less the stairs");
  // basements: not on wet ground, a cellar only below, one deep in a fantasy town
  assert.equal(companyGrowthReason(b, "basement", "cellar", { ...town, wet: true }), "ground-wet");
  assert.equal(companyGrowthReason(b, "extend", "cellar", town), "cellar-below");
  b = { ...b, shape: companyGrown(b, "basement", "cellar") };
  assert.equal(companyGrowthReason(b, "basement", "cellar", town), "basements-full");
  // rented buildings take no building work; a storey costs more than the one below, building stuff pays some
  assert.equal(companyGrowthReason({ ...shop, how: "rented" }, "floor", "beds", town), "needs-owned");
  const low = companyGrowthAsk({ kind: "storefront" }, "floor", 10);
  const high = companyGrowthAsk(b, "floor", 10);
  assert.ok(high.price > low.price);
  const helped = companyGrowthAsk({ kind: "storefront" }, "floor", 10, 1000);
  assert.ok(helped.price < low.price && helped.materials > 0);
  // stations need room: a storefront holds two, workshop bays make room for more
  assert.equal(companyStationRoom({ kind: "storefront" }), 2);
  assert.equal(
    companyStationRoom({
      kind: "storefront",
      shape: { ...companyBuildingShape({ kind: "storefront" }), rooms: { workshop: 4 } },
    }),
    4,
  );
}

// Light at the benches (2027-01-01): windows by day, lamps at any hour if they have fuel or power.
{
  const shop = { kind: "storefront" as const };
  const noon = { hour: 12 };
  const night = { hour: 23 };
  assert.equal(companyBuildingLight(shop, noon).light, "dim", "a storefront's own small windows");
  assert.equal(companyBuildingLight(shop, night).light, "dark");
  assert.match(companyBuildingLight(shop, night).reason!, /no lamps and it's night/);
  const windows = { ...shop, lighting: { windows: 2, lamps: 0 } };
  assert.equal(companyBuildingLight(windows, noon).light, "lit");
  assert.equal(companyBuildingLight(windows, { ...noon, overcast: true }).light, "dim");
  assert.equal(companyBuildingLight({ kind: "warehouse" as const }, noon).light, "dark", "a warehouse has no windows");
  // lamps need something to burn, unless the setting has power
  const lamps = { ...shop, lighting: { windows: 1, lamps: 2 } };
  assert.equal(companyBuildingLight(lamps, night).light, "dark");
  assert.match(companyBuildingLight(lamps, night).reason!, /nothing to burn/);
  assert.equal(companyBuildingLight(lamps, night, { fuel: true }).light, "lit");
  assert.equal(companyBuildingLight(lamps, night, { family: "modern" }).light, "lit");
  assert.equal(
    companyBuildingLight({ ...shop, lighting: { windows: 1, lamps: 1 } }, night, { fuel: true }).light,
    "dim",
  );
}

// One building's beds (the party sleeps there instead of the inn when there is one for each): its kind's own, the beds
// bought for it and the bedrooms it has grown (2027-01-01).
assert.equal(companyBuildingBeds({ kind: "warehouse" }), 2);
assert.equal(companyBuildingBeds({ kind: "warehouse", upgrades: { beds: 1 }, shape: { rooms: { beds: 3 } } }), 7);
