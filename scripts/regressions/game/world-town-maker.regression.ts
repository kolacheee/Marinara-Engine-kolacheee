// A 3D town made by hand: how it is built, the door a building stands at or what it stands beside, and the pieces put
// down in it, as the town generator and the scene read them.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldEditsSchema,
  worldEditsVersioned,
  worldPlacesByHand,
  worldTown,
  worldTownEditIssues,
  worldTownHd2dKeptSchema,
  worldTownHd2dSpec,
  type GameWorld,
  type WorldEdits,
} from "../../../packages/shared/src/index.js";
import { g2specOf, placeWorldTown, townIndex } from "../../../packages/client/src/lib/hd2d/town-index.js";

const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy"));
assert.ok(read.ok);
const { kit } = read;
const brief = checkWorldBrief(kit, { briefVersion: 1, premise: kit.summary, places: [], placeNames: [], events: [] });
assert.ok(brief.ok);
const make = (edits?: WorldEdits): GameWorld => {
  const inputs = { kit, seed: 21, grounding: "expand" as const, brief: brief.brief, ...(edits ? { edits } : {}) };
  return { ...inputs, world: compileGameWorld(inputs) };
};
const plain = make();
const settlement = plain.world.places.find((place) => worldTownHd2dSpec(plain, place.id)?.rank === 1)!;
const was = worldTownHd2dSpec(plain, settlement.id)!;
const town = (towns: unknown[], added?: unknown[]) =>
  worldEditsVersioned(worldEditsSchema.parse({ editsVersion: 3, towns, ...(added ? { added } : {}) }));

// How it is built: what the maker says, and the rest as the world has it.
const dry = was.csite === "plain" || was.csite === "river";
const built = town([
  {
    settlement: settlement.id,
    plan: { draw: 123, walled: true, planted: true, trade: "cloth", ...(dry ? { basis: "port" } : {}) },
  },
]);
assert.equal(built.editsVersion, 3);
assert.deepEqual(worldTownEditIssues(plain, built), []);
const spec = worldTownHd2dSpec(make(built), settlement.id)!;
assert.deepEqual(spec, { ...was, seed: 123, walled: true, planted: true, trade: "cloth" }, "no harbour without water");
assert.ok(worldTownHd2dKeptSchema.safeParse({ settlementId: settlement.id, spec }).success, "a game keeps it");
assert.ok(worldPlacesByHand(make(built)).has(settlement.id));
const index = (each: object) => townIndex(g2specOf(each as Record<string, unknown>));
const walled = index(spec) as ReturnType<typeof index> & { walled: boolean };
assert.equal(walled.walled, true);
assert.equal((index(was) as typeof walled).walled, false);

// A named place stood at a door, another beside the church; the pieces go with the town.
const layer = kit.layers[kit.layers.findIndex((each) => each.settlements) + 1]!;
const added = ["The Gilded Goose Inn", "The Quiet Archive"].map((name, at) => ({
  id: `e${at + 1}`,
  name,
  layer: layer.id,
  parentId: settlement.id,
  at: settlement.at,
}));
const named = worldTown(make(town([], added)), settlement.id)!;
const idOf = (name: string) => named.buildings.find((building) => building.name === name)!.id;
const doors = index(was);
const lot = doors.lots.at(-1)!.key;
const pieces = [{ piece: "statue", x: 20.5, y: 18.25, turn: 90 }];
const layout = town(
  [
    {
      settlement: settlement.id,
      stands: [
        { building: idOf("The Quiet Archive"), door: lot },
        { building: idOf("The Gilded Goose Inn"), near: "the church" },
      ],
      pieces,
    },
  ],
  added,
);
assert.deepEqual(worldTownEditIssues(plain, layout), []);
const laidOut = worldTown(make(layout), settlement.id)!;
assert.deepEqual(laidOut.pieces, pieces);
assert.equal(laidOut.buildings.find((building) => building.name === "The Gilded Goose Inn")?.near, "the church");
const placed = placeWorldTown(doors, laidOut);
assert.equal(placed.byWorld.get(idOf("The Quiet Archive")), lot);
assert.equal(new Set(placed.byWorld.values()).size, placed.byWorld.size, "one building to a door");
// A door this town no longer has: the building stands where the town puts it.
laidOut.buildings.find((building) => building.name === "The Quiet Archive")!.door3d = "p99999";
assert.ok(placeWorldTown(doors, laidOut).byWorld.has(idOf("The Quiet Archive")));
// The story moving a building has the last word.
const moved = worldTown(make(layout), settlement.id, {
  places: [],
  stands: [{ placeId: settlement.id, what: "The Quiet Archive", near: "the market" }],
} as never)!;
const archive = moved.buildings.find((building) => building.name === "The Quiet Archive")!;
assert.deepEqual([archive.near, archive.door3d], ["the market", undefined]);

const twice = [idOf("The Quiet Archive"), idOf("The Gilded Goose Inn")].map((building) => ({ building, door: lot }));
assert.match(
  worldTownEditIssues(plain, town([{ settlement: settlement.id, stands: twice }], added)).join(" "),
  /one door/,
);
assert.match(
  worldTownEditIssues(plain, town([{ settlement: settlement.id, stands: [{ building: "nobody", door: lot }] }])).join(
    " ",
  ),
  /no building "nobody"/,
);

// The maker's own look for a town, and named places by the handful: every one gets a building.
const many = Array.from({ length: 8 }, (_, i) => ({ ...added[0]!, id: `e${i + 90}`, name: `House ${i}` }));
const looks = town(
  [{ settlement: settlement.id, plan: { size: "village", houses: "thatch", fair: true, stilts: true } }],
  many,
);
assert.deepEqual(worldTownEditIssues(plain, looks), []);
const looked = worldTownHd2dSpec(make(looks), settlement.id)!;
assert.deepEqual([looked.rank, looked.houses, looked.fair, looked.stilts], [0, "thatch", true, true]);
const homed = worldTown(make(looks), settlement.id)!;
assert.ok(many.every(({ id }) => homed.buildings.some((building) => building.id === id)));
console.log("world-town-maker: ok");
