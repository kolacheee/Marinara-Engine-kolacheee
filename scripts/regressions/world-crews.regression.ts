/**
 * Survivor groups after the fall (the owner, 2027-01-02).
 *
 *   - Every settlement of a post-apocalyptic world is held by groups: at most six in a city, three in a town, two in a
 *     village; none in a world that didn't fall.
 *   - Sizes: bands of 5-20 are the most, groups of 20-80 common, large groups of 80-300 rare (never more than one to a
 *     city, none in towns or villages); a large group holds more streets than any band.
 *   - The groups of a settlement together are fewer than the people who live there.
 *   - Names of groups and of their people are unique in the world; a group has a leader and named members.
 *   - The same world gives the same groups, and the world's state holds them from the first day of play.
 */
import assert from "node:assert/strict";

import {
  WORLD_CREW_CAP,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readWorldLedger,
  worldCrewPlaceKind,
  worldCrewTier,
  worldCrewsAt,
  worldCrewsAtStart,
  worldPeopleOf,
  worldPresent,
  type GameWorld,
} from "../../packages/shared/src/index.js";

function game(id: string, seed: number): GameWorld {
  const input = WORLD_STARTER_KITS.find((each) => each.id === id)!;
  const parsed = parseWorldKit(input);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const layer = kit.layers.find((each) => each.settlements)!.id;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "x",
    places: ["Ashby", "Wending", "Calder"].map((name) => ({ name, layer, tags: [] })),
    groups: [],
    placeNames: [{ culture: kit.cultures[0]!.id, names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Dunmere", "Orrin", "Tamsk", "Vell"] }],
  });
  assert.ok(checked.ok);
  const inputs = { kit, seed, grounding: "expand" as const, brief: checked.brief, generatorVersion: 9 };
  return { ...inputs, world: compileGameWorld(inputs) } as GameWorld;
}

const tiers = { band: 0, group: 0, large: 0 };
let cities = 0;
for (const id of ["zombie_outbreak", "nuclear_winter", "drowned_world"]) {
  for (const seed of [101, 4242, 777, 9001, 31337]) {
    const what = `${id}/${seed}`;
    const world = game(id, seed);
    const crews = worldCrewsAtStart(world);
    assert.deepEqual(worldCrewsAtStart(game(id, seed)), crews, `${what}: the same groups every time`);
    const settlements = world.world.places.filter((place) => place.rank !== undefined && !place.abandoned);
    assert.ok(crews.length >= settlements.length, `${what}: every settlement has a group`);
    const names = new Set<string>(), people = new Set<string>();
    for (const crew of crews) {
      assert.ok(!names.has(crew.name), `${what}: ${crew.name} is named once`);
      names.add(crew.name);
      for (const person of [crew.leader, ...crew.members]) {
        assert.ok(person && !people.has(person), `${what}: ${person} belongs to one group`);
        people.add(person);
      }
      assert.ok(crew.members.length >= 1 && crew.members.length <= 4, `${what}: ${crew.name} has named members`);
      assert.ok(crew.size >= 5 && crew.size <= 300, `${what}: ${crew.name} is ${crew.size}`);
      assert.ok(crew.supplies >= 0 && crew.supplies <= 100 && crew.turf >= 1);
      tiers[worldCrewTier(crew.size)]++;
    }
    for (const place of settlements) {
      const here = worldCrewsAt(crews, place.id);
      const kind = worldCrewPlaceKind(world, place);
      if (kind === "city") cities++;
      assert.ok(here.length >= 1 && here.length <= WORLD_CREW_CAP[kind], `${what}: ${place.name} (${kind}) has ${here.length} groups`);
      const large = here.filter((crew) => worldCrewTier(crew.size) === "large");
      assert.ok(large.length <= (kind === "city" ? 1 : 0), `${what}: ${place.name} has ${large.length} large groups`);
      for (const big of large)
        for (const other of here.filter((crew) => worldCrewTier(crew.size) === "band"))
          assert.ok(big.turf > other.turf, `${what}: ${big.name} holds more streets than ${other.name}`);
      const held = here.reduce((sum, crew) => sum + crew.size, 0);
      assert.ok(held <= Math.max(5 * here.length, worldPeopleOf(world, place.id)), `${what}: ${place.name} groups hold ${held} of ${worldPeopleOf(world, place.id)}`);
    }
    // The world's state holds them from the first day.
    assert.deepEqual(worldPresent(world, readWorldLedger([])).crews, crews, `${what}: the state starts with the groups`);
  }
}
assert.ok(tiers.band > tiers.group, `bands are the most (${JSON.stringify(tiers)})`);
assert.ok(tiers.large >= 1 && tiers.large <= Math.max(1, cities * 0.35), `large groups are rare (${tiers.large} in ${cities} cities)`);
console.log(`groups by size ${JSON.stringify(tiers)} over ${cities} cities`);

// A world that didn't fall has none.
for (const id of ["high_fantasy", "modern_day", "cyberpunk"]) {
  const world = game(id, 101);
  assert.deepEqual(worldCrewsAtStart(world), [], `${id}: no survivor groups`);
  assert.equal(worldPresent(world, readWorldLedger([])).crews, undefined, `${id}: the state has none`);
}
console.log("world-crews: ok");
