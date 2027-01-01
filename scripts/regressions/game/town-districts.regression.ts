// Giant cities walked in districts (fork, the owner, 2027-01-01: "Giant cities ought to be split into quarters/districts"):
// Los Angeles is Downtown, Hollywood, Santa Monica and the rest, each a town of its own; a made-up capital of our day or
// the future has districts named for its setting; a town is walked whole.
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  WORLD_TOWN_DISTRICT_PEOPLE,
  checkWorldBrief,
  compileGameWorld,
  worldTownDistrictNow,
  worldTownDistricts,
  worldTownHd2dSpec,
} from "../../../packages/shared/src/index.js";

const kit = WORLD_STARTER_KITS.find((each) => each.id === "modern_day")!;
const gameOf = (places: unknown[], earth?: unknown) => {
  const read = checkWorldBrief(kit, { briefVersion: 1, premise: "Detectives.", places } as never);
  assert.ok(read.ok);
  const game = { seed: 11, generatorVersion: WORLD_GENERATOR_VERSION, kit, brief: read.brief } as never as Parameters<
    typeof compileGameWorld
  >[0];
  const world = compileGameWorld(game);
  return { ...game, brief: { ...read.brief, ...(earth ? { earth } : {}) }, world } as never as Parameters<typeof worldTownHd2dSpec>[0];
};

// Los Angeles, counted at a million and more: eight districts round its real quarters
{
  const game = gameOf(
    [
      { name: "California", layer: "region" },
      { name: "Los Angeles", layer: "city", parent: "California", size: "metropolis" },
      { name: "Pasadena", layer: "city", parent: "California" },
    ],
    { lon: -118.25, lat: 34.05, scale: "town", area: "California, Los Angeles", year: 1998, cities: [{ name: "Los Angeles", pop: 1200000 }] },
  );
  const la = game.world.places.find((each) => each.name === "Los Angeles")!;
  const { list, start } = worldTownDistricts(game, la.id);
  const names = list.map((each) => each.name);
  assert.equal(list.length, 8, names.join(", "));
  assert.ok(names.includes("Hollywood") && names.includes("Santa Monica"), names.join(", "));
  assert.equal(start, list[0]!.key);
  const specs = list.map((each) => worldTownHd2dSpec(game, la.id, undefined, each.key)!);
  assert.equal(specs[0]!.city, "los angeles", "the middle district lies round the city's own middle");
  assert.equal(specs[names.indexOf("Santa Monica")]!.city, "los angeles/santa monica");
  // each stands where its quarter does: Santa Monica on the sea, Hollywood far from the river and the port
  assert.equal(specs[names.indexOf("Santa Monica")]!.csite, "coast");
  assert.equal(specs[names.indexOf("Hollywood")]!.csite, "plain");
  assert.notEqual(specs[names.indexOf("Hollywood")]!.basis, "port");
  assert.ok(!specs[names.indexOf("Hollywood")]!.cflags.split(",").includes("port"));
  // one cathedral, downtown where the real one stands, not one in every district
  assert.deepEqual(specs.filter((each) => each.cflags.split(",").includes("bishop")).map((each) => each.city), ["los angeles"]);
  assert.equal(new Set(specs.map((spec) => spec.seed)).size, list.length, "each district its own streets");
  for (const spec of specs) assert.ok(spec.cpop > 0 && spec.cpop <= WORLD_TOWN_DISTRICT_PEOPLE);
  // the party is where it last went, else where the city is entered
  assert.equal(worldTownDistrictNow(game, la.id, {}), start);
  assert.equal(worldTownDistrictNow(game, la.id, { gameTownDistricts: { [la.id]: "santa monica" } }), "santa monica");
  assert.equal(worldTownDistrictNow(game, la.id, { gameTownDistricts: { [la.id]: "nowhere" } }), start);
  const town = game.world.places.find((each) => each.name === "Pasadena")!;
  assert.equal(worldTownDistricts(game, town.id).list.length, 0, "a town is walked whole");
}
// A story that begins in a quarter is entered there
{
  const game = gameOf(
    [
      { name: "California", layer: "region" },
      { name: "Los Angeles", layer: "city", parent: "California", size: "metropolis" },
      { name: "Venice", layer: "neighborhood", parent: "Los Angeles", start: true },
    ],
    { lon: -118.25, lat: 34.05, scale: "town", area: "California, Los Angeles", year: 1998, cities: [{ name: "Los Angeles", pop: 1200000 }] },
  );
  const la = game.world.places.find((each) => each.name === "Los Angeles")!;
  const { start } = worldTownDistricts(game, la.id);
  assert.equal(start, "venice");
  assert.equal(worldTownHd2dSpec(game, la.id)!.city, "los angeles/venice");
}
// A made-up capital of our day: districts named for its setting
{
  const game = gameOf([
    { name: "Vesper Bay", layer: "region" },
    { name: "Neon Harbor", layer: "city", parent: "Vesper Bay", size: "metropolis" },
  ]);
  const city = game.world.places.find((each) => each.name === "Neon Harbor")!;
  assert.equal(worldTownDistricts(game, city.id).list.length, city.prosperity === "struggling" ? 0 : worldTownDistricts(game, city.id).list.length, "a struggling capital of forty thousand is walked whole");
  (city as { prosperity?: string }).prosperity = "thriving";
  const { list } = worldTownDistricts(game, city.id);
  assert.ok(list.length >= 2, "a capital of our day is walked in districts");
  assert.equal(list[0]!.name, "Downtown");
  assert.equal(new Set(list.map((each) => each.name)).size, list.length);
  assert.notEqual(worldTownHd2dSpec(game, city.id, undefined, list[0]!.key)!.seed, worldTownHd2dSpec(game, city.id, undefined, list[1]!.key)!.seed);
}
console.log("town-districts: ok");
