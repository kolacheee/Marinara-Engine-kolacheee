// Real cities as they lie (fork, the owner on a 1998 Chicago, 2026-12-26): the listed plans hold together, a plan's
// skeleton has its shore, river, quarters and landmarks on their real sides, and a city of our own day has no walls.
import assert from "node:assert/strict";
import {
  type CompiledWorld,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  worldCityLayout,
  worldCityPlan,
  worldCityQuarterIn,
  worldCityQuarters,
  worldPlaceByName,
  worldTownHd2dSpec,
} from "../../../packages/shared/src/index.js";

const CITIES =
  "london, paris, berlin, new york, chicago, los angeles, san francisco, new orleans, boston, tokyo, kyoto, osaka, shanghai, seoul, rome, vienna, moscow, istanbul, dublin, edinburgh, manchester, amsterdam, prague".split(
    ", ",
  );
for (const city of CITIES) {
  const plan = worldCityPlan(city);
  assert.ok(plan, city);
  const known = new Set(worldCityQuarters(city));
  for (const quarter of plan.quarters) {
    assert.ok(known.has(quarter.name), `${city}: ${quarter.name}`);
    assert.ok(Number.isFinite(quarter.x) && Number.isFinite(quarter.y));
  }
  assert.ok(plan.quarters.length >= known.size - 2, city);
  assert.ok(plan.marks.length >= 10, city);
  for (const mark of plan.marks) assert.doesNotMatch(mark.name, /^[+#=~]|@/u, `${city}: ${mark.name}`);
}
const named = (year: number) => worldCityPlan("Chicago", year)!.marks.map((mark) => mark.name);
assert.ok(named(1998).includes("Sears Tower") && !named(1926).includes("Sears Tower"));
assert.ok(named(1926).includes("Union Stock Yards") && !named(1998).includes("Union Stock Yards"));
assert.equal(worldCityPlan("Springfield"), undefined);
// The town lies around the quarter the story begins in (Sonnet Fate playtest, 2026-12-26: a story of Galata began in
// Sultanahmet).
assert.equal(worldCityQuarterIn("Istanbul", "a room above a Galata coffeehouse"), "galata");
assert.equal(worldCityQuarterIn("Istanbul", "a room above a coffeehouse"), undefined);
// ...or round the street it names (Sonnet GURPS playtest, 2026-12-26: an office on 47th stood in the Loop).
assert.equal(worldCityQuarterIn("Chicago", "a second-floor office on 47th Street"), "bronzeville");
assert.equal(worldCityQuarterIn("Chicago", "47th and Prairie, by the tracks"), "bronzeville");
assert.equal(worldCityQuarterIn("Chicago", "an office on the South Side"), "bronzeville");
assert.equal(worldCityQuarterIn("Chicago", "a flat off 47th, close to Hyde Park"), "hyde park");
const lies = (city: string, name: string) => worldCityPlan(city)!.quarters.find((quarter) => quarter.name === name)!;
assert.ok(lies("istanbul", "Galata").y > lies("istanbul", "Sultanahmet").y);
assert.ok(
  Math.hypot(lies("istanbul/galata", "Galata").x, lies("istanbul/galata", "Galata").y) <
    Math.hypot(lies("istanbul", "Galata").x, lies("istanbul", "Galata").y),
);
// ...or the quarter written as a place of its own (Sonnet GURPS playtest, 2026-12-26: Lakeview's story lay by the Loop).
{
  const kit = WORLD_STARTER_KITS.find((each) => each.id === "modern_day")!;
  const start = (inside: string, name = "Lakeview") => {
    const read = checkWorldBrief(kit, {
      briefVersion: 1,
      premise: "Detectives.",
      places: [
        { name: "Illinois", layer: "region" },
        { name: "Chicago", layer: "city", parent: "Illinois", size: "metropolis" },
        { name: "Evanston", layer: "city", parent: "Illinois" },
        { name, layer: "neighborhood", parent: inside, start: true },
      ],
    });
    assert.ok(read.ok);
    const earth = { lon: -87.75, lat: 41.83, scale: "town", area: "Illinois, Chicago", year: 1998, cities: [] };
    const game = { seed: 7, generatorVersion: WORLD_GENERATOR_VERSION, kit, brief: read.brief } as never as Parameters<
      typeof compileGameWorld
    >[0];
    const world = compileGameWorld(game);
    const chicago = world.places.find((each) => each.name === "Chicago")!;
    return worldTownHd2dSpec({ ...game, brief: { ...read.brief, earth }, world } as never, chicago.id)?.city;
  };
  assert.equal(start("Chicago"), "chicago/lakeview");
  assert.equal(start("Chicago", "Hollow Row"), "chicago");
  assert.equal(start("Evanston"), "chicago", "another town's Lakeview");
}
assert.equal(worldCityPlan("constructor"), undefined);
assert.equal(worldCityLayout("Chicago", "United States of America"), "grid");
assert.equal(worldCityLayout("London", "United Kingdom"), "grown");
assert.equal(worldCityLayout("Neon Harbor"), "grid");

const lib = "../../../packages/client/src/lib/hd2d/gen2/";
const { citySpec } = await import(`${lib}cityspec.js`);
const { citySkeleton } = await import(`${lib}city2.js`);
const { K, MW, MH } = await import(`${lib}grid.js`);
type Ward = { name: string; cells: number; x0: number; x1: number; y0: number; y1: number };
const drawn = (spec: Record<string, unknown>) => {
  const S = citySkeleton(citySpec({ seed: 3, cpop: 60000, region: "en", cyear: 1998, ...spec }));
  const G = S.G;
  const at = (name: string) => {
    const ward = (S.wards as Ward[]).find((each) => each.cells > 0 && each.name === name);
    assert.ok(ward, name);
    return [(ward.x0 + ward.x1) / 2, (ward.y0 + ward.y1) / 2] as const;
  };
  const share = (kind: number, x0: number, y0: number, x1: number, y1: number) => {
    let n = 0;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (G.k[y * G.W + x] === kind) n++;
    return n / ((x1 - x0) * (y1 - y0));
  };
  const walls = (G.k as Uint8Array).filter((kind) => kind === K.WALL || kind === K.DITCH || kind === K.GATE).length;
  assert.equal(walls, 0, "a modern city stands open");
  assert.deepEqual([G.W % MW, G.H % MH], [0, 0]);
  assert.equal(S.gatesReached, S.gates.length, "every road in reaches the middle");
  assert.equal(new Set((S.wards as Ward[]).map((ward) => ward.name)).size, S.wards.length, "no two wards share a name");
  return { S, G, at, share };
};
{
  const { S, G, at, share } = drawn({ city: "chicago", csite: "lake", plan: "grid" });
  assert.ok(share(K.SEA, G.W - 8, 0, G.W, G.H) > 0.95 && share(K.SEA, 0, 0, 8, G.H) === 0, "the lake is to the east");
  const [loop, pilsen, park] = [at("The Loop"), at("Pilsen"), at("Lincoln Park")];
  assert.ok(pilsen[0] < loop[0] && pilsen[1] > loop[1], "Pilsen is south-west of the Loop");
  assert.ok(park[1] < loop[1], "Lincoln Park is north of it");
  assert.equal(S.markets[0].name, "Daley Plaza");
  const mark = (name: string) => S.marks.find((each: { name: string }) => each.name === name);
  assert.ok(mark("Navy Pier").x > mark("Union Station").x);
}
{
  const { G, share } = drawn({ city: "edinburgh", csite: "coast", plan: "grown" });
  assert.ok(share(K.SEA, 0, 0, G.W, 6) > 0.95, "the Forth is to the north");
}
{
  const { at } = drawn({ city: "prague", csite: "river", plan: "grown" });
  assert.ok(at("Malá Strana")[0] < at("Staré Město")[0], "over the Vltava, to the west");
}
drawn({ csite: "plain", plan: "grid", cyear: 2000 });

// The elevated railways (fork, the owner, 2026-12-26: "Why are the elevated train lines missing"): the lines of the
// game's year, over the drawn streets, each piece of shared track once, stations found by name.
type Line = { name: string; from: number; to?: number; stops: { name: string; x: number; y: number }[] };
const { isWay, isWater } = await import(`${lib}grid.js`);
const { realSpot } = await import(`${lib}cityturn.js`);
let railed = 0;
for (const city of CITIES) {
  for (const line of (worldCityPlan(city)!.rails ?? []) as Line[]) {
    railed++;
    assert.ok(line.stops.filter((stop) => stop.name).length >= 2, `${city}: ${line.name}`);
    assert.ok(
      line.stops.every((stop) => Number.isFinite(stop.x) && Number.isFinite(stop.y)),
      `${city}: ${line.name}`,
    );
    assert.ok(line.from > 1800 && (line.to ?? 9999) > line.from, `${city}: ${line.name}`);
  }
}
assert.ok(railed > 25);
const lines = (city: string, year: number) => ((worldCityPlan(city, year)!.rails ?? []) as Line[]).map((l) => l.name);
assert.ok(
  lines("chicago", 1926).includes("Humboldt Park Elevated") &&
    !lines("chicago", 1998).includes("Humboldt Park Elevated"),
);
assert.equal(lines("chicago", 1880).length, 0);
assert.ok(lines("new york", 1926).length > lines("new york", 1998).length);
// a station by the name it had that year, and none before it opened (Vinetastrasse 1930, Grenelle until 1949)
{
  const stops = (city: string, year: number, line: string) =>
    ((worldCityPlan(city, year)!.rails ?? []) as Line[]).find((l) => l.name === line)!.stops.map((stop) => stop.name);
  const north = "Schönhauser Allee Hochbahn";
  assert.deepEqual(stops("berlin", 1920, north).filter(Boolean), ["Danziger Strasse", "Nordring"]);
  assert.deepEqual(stops("berlin", 1960, north).filter(Boolean), [
    "Dimitroffstrasse",
    "Schönhauser Allee",
    "Vinetastrasse",
  ]);
  assert.ok(
    stops("berlin", 1998, "Stadtbahn").includes("Hackescher Markt") &&
      stops("berlin", 1930, "Stadtbahn").includes("Börse"),
  );
  assert.ok(
    stops("paris", 1930, "Métro Line 6").includes("Grenelle") &&
      stops("paris", 1960, "Métro Line 6").includes("Bir-Hakeim"),
  );
  const logan = (year: number) => stops("chicago", year, "Logan Square Elevated");
  assert.ok(!logan(1900).includes("Lake Street Transfer") && logan(1926).includes("Lake Street Transfer"));
  assert.equal(logan(1900).length, logan(1926).length, "the train passes a station not yet open");
  assert.ok(!logan(1951).includes("Lake Street Transfer"));
}
{
  const { S, G } = drawn({ city: "chicago", csite: "lake", plan: "grid", cyear: 1926, cpop: 120000 });
  const loop = S.rails.find((line: { name: string }) => line.name === "Loop Elevated");
  assert.ok(
    loop.pts.length >= 5 && Math.hypot(loop.pts[0][0] - loop.pts.at(-1)[0], loop.pts[0][1] - loop.pts.at(-1)[1]) < 2,
    "a ring",
  );
  const ground = (x: number, y: number) => G.k[Math.floor(y) * G.W + Math.floor(x)];
  type Piece = { a: number[]; b: number[]; dx: number; dy: number };
  const over = (S.track as Piece[]).filter(({ a, b }) => {
    const kind = ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    return isWay(kind) || isWater(kind);
  });
  assert.ok(
    S.track.length > 200 && over.length > S.track.length * 0.97,
    `${over.length} of ${S.track.length} over streets`,
  );
  const middles = new Set(
    (S.track as Piece[]).map(({ a, b }) => `${Math.round(a[0] + b[0])},${Math.round(a[1] + b[1])}`),
  );
  assert.ok(middles.size > S.track.length * 0.97, "shared track is laid once");
  const lake = S.stations.find((stop: { name: string }) => stop.name === "Clark and Lake");
  assert.ok(lake.lines.length >= 2, "several lines call at Clark and Lake");
  assert.equal(realSpot(S, "the platform at Clark and Lake").stop, "Clark and Lake");
  assert.equal(realSpot(S, "Quincy station").stop, "Quincy");
  assert.equal(realSpot(S, "Union Station").stop, undefined);
  assert.ok(!realSpot(S, "the police station on Division Street")?.stop);
  // a park is its grass, and a street called after one is a street
  const green =
    realSpot(S, "Grant Park pavilion") ??
    realSpot(S, `the park in ${S.wards.find((ward: { cells: number }) => ward.cells > 0).name}`);
  assert.ok(
    green.open && S.precincts.some((one: { type: string; cx: number }) => one.type === "park" && one.cx === green.x),
  );
  assert.ok(!realSpot(S, `Park Street, ${S.wards.find((ward: { cells: number }) => ward.cells > 0).name}`).open);
}

// A city that shares its state's name is the one a story means (the opening in New York stayed on the region map).
{
  const places = [
    { id: "p1", name: "New York", layer: "region" },
    { id: "p2", name: "New York", layer: "city", rank: 4 },
  ];
  assert.equal(worldPlaceByName({ places } as unknown as CompiledWorld, "new york")?.id, "p2");
}
