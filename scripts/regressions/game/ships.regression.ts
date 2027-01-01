// Ships the company owns (the owner 2027-01-01): a ship is bought, told by the story or won as a bag item, and kept as
// a record with its hull class and the hull it has left; it opens the ways its kind of ship sails, by its condition,
// and sells for what it is worth in the shape it is in.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  parseWorldKit,
  shipCanCross,
  shipHullFromName,
  shipLineOf,
  shipMeansNames,
  shipSellDays,
  shipState,
  shipsContext,
  shipsSynced,
  worldTravelMeans,
  worldVehicleShopGoods,
  worldWayVehicle,
} from "../../../packages/shared/src/index.js";

const kitOf = (id: string) => {
  const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(read.ok);
  return read.kit;
};

// Names: the class a name's words say, and no ship for what only speaks of one.
assert.equal(shipHullFromName("Pirate frigate", "sail")?.label, "Frigate");
assert.equal(shipHullFromName("Courier ship", "space")?.label, "Cutter");
assert.equal(shipHullFromName("Courier", "space")?.label, "Cutter");
assert.equal(shipHullFromName("Lander", "space")?.label, "Shuttle");
assert.equal(shipHullFromName("Patrol boat", "motor")?.label, "Patrol boat");
assert.equal(shipHullFromName("Ship's deed", "sail")?.label, "Brig");
assert.equal(shipHullFromName("Ship in a bottle", "sail"), undefined);
assert.equal(shipHullFromName("Passage to Tortuga", "sail"), undefined);
assert.equal(shipHullFromName("Longsword", "sail"), undefined);
assert.equal(shipLineOf(kitOf("pirate_isles")), "sail");
assert.equal(shipLineOf(kitOf("space_opera")), "space");
assert.equal(shipLineOf(kitOf("norse_saga")), "longship");

// Records follow the bags: one per ship held, kept by item name, gone when the item is.
const bags = [
  { name: "Brig", count: 1, nickname: "The Gull" },
  { name: "Rum", count: 3 },
];
const first = shipsSynced([], bags, "sail", 4);
assert.equal(first.length, 1);
assert.equal(first[0]!.name, "The Gull");
assert.equal(first[0]!.hull, 80);
assert.equal(first[0]!.since, 4);
const hurt = [{ ...first[0]!, hull: 30 }];
assert.equal(shipsSynced(hurt, bags, "sail")[0]!.hull, 30, "a ship keeps the hull it lost");
assert.deepEqual(shipsSynced(hurt, [{ name: "Rum", count: 3 }], "sail"), []);

// Condition: slower below half, limping below a quarter, crippled at none; it never heals by itself.
assert.equal(shipState({ ...first[0]!, hull: 80 }), "sound");
assert.equal(shipState({ ...first[0]!, hull: 30 }), "damaged");
assert.equal(shipState({ ...first[0]!, hull: 10 }), "limping");
assert.equal(shipState({ ...first[0]!, hull: 0 }), "crippled");
assert.ok(!shipCanCross({ ...first[0]!, hull: 10 }));
assert.ok(!shipCanCross({ ...first[0]!, down: ["drive"] }));

// Travel: a brig sails the sea lanes a "ship" opens; a crippled one opens nothing.
const pirate = kitOf("pirate_isles");
const sea = pirate.travel.find((way) => way.needs?.includes("ship"))!;
assert.ok(worldTravelMeans(pirate, shipMeansNames(first))!.ways.has(sea.id));
assert.ok(!worldTravelMeans(pirate, shipMeansNames([{ ...first[0]!, hull: 0 }]))!.ways.has(sea.id));
assert.equal(worldWayVehicle(pirate, sea.id, ["Rum", "Brig"]), "Brig");

// A space ship: a cutter flies the jump lanes, a shuttle only the shuttle runs.
const opera = kitOf("space_opera");
const jump = opera.travel.find((way) => way.id.includes("jump"))!;
const cutter = shipsSynced([], [{ name: "Courier ship", count: 1 }], "space");
const shuttle = shipsSynced([], [{ name: "Shuttle", count: 1 }], "space");
assert.ok(worldTravelMeans(opera, shipMeansNames(cutter))!.ways.has(jump.id));
assert.ok(!worldTravelMeans(opera, shipMeansNames(shuttle))!.ways.has(jump.id));

// Shipyards sell the setting's four hull classes, the largest only in the largest ports, dearer as they grow.
const yard = worldVehicleShopGoods(pirate).filter((good) =>
  ["Sloop", "Brig", "Frigate", "Galleon"].includes(good.name),
);
assert.deepEqual(
  yard.map((good) => good.name),
  ["Sloop", "Brig", "Frigate", "Galleon"],
);
assert.ok(yard.every((good, index) => index === 0 || good.price > yard[index - 1]!.price));
assert.equal(yard.at(-1)!.from, pirate.sizes.length - 1);
assert.ok(yard.every((good) => good.ways.includes(sea.id)));
assert.ok(!worldVehicleShopGoods(pirate).some((good) => good.name === "Sailing ship"));
const starYard = worldVehicleShopGoods(opera).map((good) => good.name);
assert.ok(
  ["Shuttle", "Cutter", "Freighter", "Frigate"].every((name) => starYard.includes(name)),
  starYard.join(),
);

// Selling: three fifths of its worth by condition, salvage when crippled.
const whole = shipSellDays(first[0]!);
assert.equal(whole, 120);
assert.ok(shipSellDays({ ...first[0]!, hull: 40 }) < whole);
assert.equal(shipSellDays({ ...first[0]!, hull: 0 }), 20);

// The Game Master hears what the company owns and that it mends only by repair.
const said = shipsContext([{ ...first[0]!, hull: 30, down: ["weapons"] }]).join("\n");
assert.match(said, /"The Gull", a brig/);
assert.match(said, /damaged \(hull 30\/80\)/);
assert.match(said, /out of action: cannon/);
assert.match(said, /only by repair/);

console.log("ships regression passed");
