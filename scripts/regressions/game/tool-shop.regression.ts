// Gathering tools for sale (phase 9): a company's gatherers need a tool for the work, so every starter setting's
// shops sell one for each kind of gathering and one for farming, at a fair price in every settlement, and the item
// book has them so they can be bought.
import assert from "node:assert/strict";
import {
  COMPANY_GATHER_TOOLS,
  parseWorldKit,
  WORLD_GATHER_KINDS,
  WORLD_STARTER_KITS,
  WORLD_TOOL_WORKS,
  worldKitItems,
  worldSupplies,
  worldSupplyShopGoods,
  worldSupplyStandingVehicles,
  worldSupplyState,
  worldSupplyTick,
  worldToolShopGoods,
  worldTools,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

// farming's tool words (the farm job's own, where game-company-jobs has them)
const CROP =
  (COMPANY_GATHER_TOOLS as Record<string, RegExp>).crop ?? /\b(sickle|scythe|hoe|spade|shovel|rake|trowel)\b/i;
assert.ok(WORLD_STARTER_KITS.length >= 6);
for (const input of WORLD_STARTER_KITS) {
  const parsed = parseWorldKit(input);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const tools = worldToolShopGoods(kit);
  const sold = [...(kit.shop ?? []), ...worldSupplyShopGoods(kit), ...tools];
  for (const kind of WORLD_GATHER_KINDS) {
    const found = sold.find((thing) => (thing.from ?? 0) === 0 && COMPANY_GATHER_TOOLS[kind].test(thing.name));
    assert.ok(found, `${kit.id} sells a ${kind} tool in every settlement`);
    assert.ok(COMPANY_GATHER_TOOLS[kind].test(worldTools(kit)[kind]), `${kit.id}'s own ${kind} tool is one`);
  }
  assert.ok(CROP.test(worldTools(kit).crop), `${kit.id}'s farming tool is one`);
  assert.ok(
    sold.some((thing) => (thing.from ?? 0) === 0 && CROP.test(thing.name)),
    `${kit.id} sells a farming tool`,
  );
  // fairly priced: more than a meal, less than a month of meals
  const meal = Math.min(...worldSupplyShopGoods(kit).map((thing) => thing.price), Infinity);
  for (const tool of tools) {
    assert.ok(tool.price > 0, `${kit.id} ${tool.name}`);
    if (Number.isFinite(meal)) assert.ok(tool.price < meal * 40, `${kit.id} ${tool.name} costs ${tool.price}`);
  }
  // in the item book, so a shop can price and sell them
  const book = worldKitItems(kit);
  if (book)
    for (const tool of tools)
      assert.ok(
        Object.values(book.entries)
          .flat()
          .some((entry) => entry.label === tool.name),
        `${kit.id}'s item book has ${tool.name}`,
      );
}
assert.deepEqual(new Set(WORLD_TOOL_WORKS), new Set([...WORLD_GATHER_KINDS, "crop"]));

// a kit with no shop sells none; a kit that already sells the tool keeps its own
assert.deepEqual(worldToolShopGoods({ id: "x", family: "fantasy" }), []);
const own = worldToolShopGoods({
  id: "x",
  family: "fantasy",
  shop: [
    { name: "Pickaxe", price: 2 },
    { name: "Bread", price: 1 },
  ],
});
assert.ok(!own.some((tool) => tool.name === "Pickaxe"));
assert.equal(own.find((tool) => tool.tool === "fish")?.price, 3);

console.log("tool-shop: ok");

// A ship named only after the stores were given still comes with its first fuel, once, and then flies.
{
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "space_opera")!);
  assert.ok(parsed.ok);
  const supplies = worldSupplies({ kit: parsed.kit } as GameWorld);
  const bags = new Map<string, number>();
  const held = (name: string) => bags.get(name) ?? 0;
  const none = { members: 3, vehicles: ["Pistol"] };
  const first = worldSupplyTick(supplies, worldSupplyState(null), held, none);
  const ship = { members: 3, vehicles: ["Pistol", "freighter"] };
  assert.ok(worldSupplyStandingVehicles(supplies, held, ["freighter"]).has("freighter"));
  const fuelled = worldSupplyTick(supplies, first.state, held, ship);
  assert.ok(fuelled.add.length > 0);
  for (const each of fuelled.add) bags.set(each.name, each.count);
  assert.equal(worldSupplyStandingVehicles(supplies, held, ["freighter"]).size, 0);
  assert.equal(worldSupplyTick(supplies, worldSupplyState(fuelled.state), () => 0, ship).add.length, 0);
}

// A hungry party that makes camp with food in the bags eats it there.
{
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "space_opera")!);
  assert.ok(parsed.ok);
  const supplies = worldSupplies({ kit: parsed.kit } as GameWorld);
  const food = supplies.find((each) => each.id === "provisions")!;
  const hungry = { ...worldSupplyState(null), started: true, away: 4, short: { provisions: 22 } };
  const camp = (packs: number) =>
    worldSupplyTick(supplies, hungry, (name) => (name === food.names[0] ? packs : 0), {
      members: 4,
      awayMinutes: 480,
      rest: true,
    } as Parameters<typeof worldSupplyTick>[3]);
  assert.deepEqual([camp(9).take, camp(9).state.short.provisions], [[{ name: food.names[0], count: 4 }], undefined]);
  assert.equal(camp(1).take[0]?.count, 1);
  assert.ok((camp(1).state.short.provisions ?? 0) < 22);
  assert.equal(camp(0).state.short.provisions, 22);
}
