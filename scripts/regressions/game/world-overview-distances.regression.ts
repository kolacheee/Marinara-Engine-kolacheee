// A distance the world overview tells is laid on the map (Old-School Essentials test, 2027-01-01: "a day's walk down
// the east road lies Ardevain", with Ardevain 22 days off on the map, in a game whose brief listed no places).
import assert from "node:assert/strict";

import {
  WORLD_DAYS_PER_CELL,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldBriefDistances,
  worldDistanceSentences,
} from "../../../packages/shared/src/index.js";

// One place named: it is that far from where the party starts.
assert.deepEqual(
  worldBriefDistances("A day's walk down the east road lies Ardevain.", [
    { name: "Luchama", start: true },
    { name: "Ardevain" },
  ]),
  [{ place: "Luchama", from: "Ardevain", days: 1 }],
);
// Two named after the distance: the last is laid by the first.
assert.deepEqual(
  worldBriefDistances("Two days north of Keld lies Ardevain.", [{ name: "Keld", start: true }, { name: "Ardevain" }]),
  [{ place: "Ardevain", from: "Keld", days: 2 }],
);
assert.equal(
  worldDistanceSentences("Luchama is a trade town.\nA day's walk down the east road lies [Ardevain]. Wolves roam."),
  "A day's walk down the east road lies Ardevain.",
);
assert.equal(worldDistanceSentences("Nothing here is far."), undefined);

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const world = (overview?: string) => {
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "Bandits hold the passes.",
    ...(overview && { overview }),
  });
  assert.ok(checked.ok, JSON.stringify(checked));
  return compileGameWorld({ kit, seed: 4242, brief: checked.brief, generatorVersion: 11 } as never);
};
const plain = world();
const start = plain.places.find((place) => place.id === plain.startId)!;
const towns = plain.places.filter((place) => place.rank !== undefined && place.id !== start.id);
const perCell = WORLD_DAYS_PER_CELL[kit.scale] ?? 1 / 4;
const days = (a: { at: { x: number; y: number } }, b: { at: { x: number; y: number } }) =>
  Math.hypot(a.at.x - b.at.x, a.at.y - b.at.y) * perCell * 1.25;
const far = towns.reduce((best, place) => (days(place, start) > days(best, start) ? place : best));
assert.ok(days(far, start) > 4, `${far.name} is ${days(far, start)} days off`);

const told = world(`A day's walk down the east road lies ${far.name}.`);
// The towns keep their names (sites out in the land are named by the town nearest them, so those may change).
const townNames = (places: typeof plain.places) =>
  places.filter((place) => place.rank !== undefined).map((place) => place.name);
assert.deepEqual(townNames(told.places), townNames(plain.places));
assert.equal(told.startId, plain.startId);
const there = told.places.find((place) => place.name === far.name)!;
const home = told.places.find((place) => place.id === told.startId)!;
assert.deepEqual(home.at, start.at);
assert.ok(days(there, home) < 2.5, `${there.name} is ${days(there, home)} days off, not a day`);
console.log("world-overview-distances: ok");
