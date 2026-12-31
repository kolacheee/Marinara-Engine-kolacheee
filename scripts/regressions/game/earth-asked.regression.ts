// A setting that names a real city is played in the real one, in its year and its money (Sonnet 1920s playtest,
// 2026-12-26: "London in 1926" was a made-up "Highcombe" that charged dollars).
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldBriefSchema,
  worldCityQuarter,
  worldEarthAsked,
  worldHomeSaid,
  worldKitItems,
  worldKitInYear,
  worldVehicleShopGoods,
  worldKitPaidIn,
  worldPresent,
  worldRoute,
} from "../../../packages/shared/src/index.js";
import { loadWorldEarthData } from "../../../packages/server/src/services/game/earth-data.js";
import {
  worldBriefOnEarth,
  worldEarthFor,
  worldKitPaidOnEarth,
} from "../../../packages/server/src/services/game/world-writing.service.js";

const kitOf = (id: string) => {
  const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === id)!);
  assert.ok(read.ok);
  return read.kit;
};
const data = await loadWorldEarthData();
const asked = (id: string, text: string) => {
  const found = worldEarthAsked(data, kitOf(id), text);
  return found && `${found.name} ${found.city} ${found.year ?? ""}`.trim();
};
assert.equal(asked("the_1920s", "A night reporter in foggy London, 1926."), "London true 1926");
assert.equal(asked("modern_supernatural", "Vampires feud in New York City"), "New York true");
assert.equal(asked("modern_day", "Seoul: an idol trainee's life"), "Seoul true");
assert.equal(asked("modern_day", "Florence runs a bakery in a small town in Norway"), "Norway false");
// said beside its year, after a street, as somebody's quarter or as the setting (Sonnet 1998 playtest)
for (const said of [
  "Urban crime, Chicago 1998",
  "1998 Chicago. Rain, payphones.",
  "An office above a laundromat on 47th Street, Chicago, in the autumn of 1998",
  "It is 1998 on Chicago's South Side.",
  "The city is Chicago, the year 1998.",
])
  assert.equal(asked("modern_day", said), "Chicago true 1998", said);
for (const said of [
  "A singer, Paris Vane, seeks work.",
  "Rain on Sydney's face",
  "My friends Austin, Dallas, and Phoenix meet",
  "The band plays Boston covers",
])
  assert.equal(asked("modern_day", said), null, said);
// a small city everybody knows, by any of its names, and one said with its country or state
assert.equal(asked("the_1920s", "Swashbuckling intrigue in Venice, carnival of 1890."), "Venice true 1890");
assert.equal(asked("modern_day", "A canal boat pilot in Bruges"), "Brugge true");
assert.equal(asked("modern_day", "Witches quarrel in Salem, Massachusetts."), "Salem true");
assert.equal(asked("modern_day", "A quiet life in Whitby"), null);
assert.equal(asked("modern_day", "Night shift in Homestead, Pittsburgh."), "Pittsburgh true");
assert.equal(asked("modern_day", "A baker in a small town in Oregon"), "Oregon false");
// a person, an invented town, a fantasy realm and the stars stay as they are
assert.equal(asked("modern_day", "Jordan is a baker. Nice people live in the small town of Hollow Creek."), null);
assert.equal(asked("high_fantasy", "A thief in London"), null);
assert.equal(asked("space_opera", "A pilot in London"), null);

// A small place is the one by the city the words name: Homestead beside Pittsburgh was put in Florida.
const steelTown = async (premise: string) => {
  const kit = kitOf("modern_day");
  const layer = kit.layers.find((each) => each.settlements)!.id;
  const places = [{ name: "Homestead", layer, start: true }];
  return (await worldEarthFor(kit, worldBriefSchema.parse({ briefVersion: 1, premise, places }), {}))!.area;
};
assert.equal(await steelTown("Pittsburgh in 1998. Steel workers in the old Homestead mill."), "Pittsburgh");
assert.equal(await steelTown("Life in Homestead, Florida."), "Homestead");

const setting = "London in 1926. The player is a night reporter at the Morning Ledger.";
const kit = kitOf("the_1920s");
const empty = worldBriefSchema.parse({ briefVersion: 1, premise: kit.summary });
const brief = await worldBriefOnEarth(kit, empty, { setting });
assert.equal(brief.earth?.year, 1926);
assert.equal(brief.premise, setting);
const checked = checkWorldBrief(kit, brief);
assert.ok(checked.ok);
const recipe = { kit, brief: checked.brief, grounding: "expand" as const, seed: 5 };
const inputs = { ...recipe, generatorVersion: WORLD_GENERATOR_VERSION };
const world = { ...inputs, world: compileGameWorld(inputs) };
const start = world.world.places.find((place) => place.id === (worldPresent(world, []).placeId ?? world.world.startId));
assert.equal(start?.name, "London");
assert.equal(start?.rank, kit.sizes.length - 1);
// The Southampton train took eleven hours.
const port = world.world.places.find((place) => place.name === "Southampton")!;
const hours = worldRoute(world.world, start!.id, port.id)!.days * 24;
assert.ok(hours > 1.5 && hours < 4, `${hours} h to Southampton`);
assert.equal(await worldBriefOnEarth(kit, empty, { setting: "A river town of bootleggers" }), empty);

// A city's parts are its own, not invented ones (Sonnet GURPS playtest: a "Port Oakton" in Chicago).
{
  const today = kitOf("modern_day");
  const none = worldBriefSchema.parse({ briefVersion: 1, premise: today.summary });
  const read = checkWorldBrief(today, await worldBriefOnEarth(today, none, { setting: "Chicago, 1998." }));
  assert.ok(read.ok);
  const { places } = compileGameWorld({ ...inputs, kit: today, brief: read.brief });
  const city = places.find((place) => place.name === "Chicago")!;
  const parts = places.filter((place) => place.parentId === city.id && place.layer === "neighborhood");
  assert.ok(parts.length > 2);
  // (the wild sites around it are named for the city: "Chicago Caves")
  for (const { name } of parts) assert.ok(worldCityQuarter("Chicago", name) || name.startsWith("Chicago "), name);
}

// No motorcar and no airplane in 1890 (Sonnet Fate playtest, 2026-12-27).
{
  const jazz = kitOf("the_1920s");
  const then = worldKitInYear(jazz, 1890);
  const ways = then.travel.map((way) => way.id);
  assert.ok(ways.includes("carriage") && ways.includes("rail"));
  assert.ok(!ways.includes("motorcar") && !ways.includes("airplane"));
  assert.deepEqual(
    worldVehicleShopGoods(then).map((thing) => thing.name),
    ["Carriage"],
  );
  assert.ok(!then.shop!.some((thing) => /snub-nose|aspirin/iu.test(thing.name)));
  assert.equal(worldKitInYear(jazz, 1926), jazz);
  assert.equal(worldKitInYear(jazz, undefined), jazz);
}

const paid = await worldKitPaidOnEarth(kit, brief);
// (Dublin and Calcutta were both the British Empire's then)
assert.deepEqual(worldKitPaidIn(kit, "India", 1926).money?.units.at(-1), { label: "rupee", value: 64 });
assert.deepEqual(
  paid.money?.units.map((unit) => unit.label),
  ["penny", "shilling", "pound"],
);
const family = paid.money!.units.map((unit) => ({ name: unit.label, value: unit.value }));
assert.equal(worldHomeSaid(18, family), "1 shilling 6 pence");
assert.ok(worldKitItems(paid));
assert.equal(await worldKitPaidOnEarth(kit, empty), kit);
assert.equal(brief.earth?.country, "United Kingdom");

// A quarter of a city is no town hours away; a village said to lie in the city it is near stays one.
const layer = kit.layers.find((each) => each.settlements)!.id;
const quartered = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "x",
  places: [
    { name: "Fleet Street", layer, start: true },
    { name: "London", layer, size: kit.sizes.at(-1)!.id },
    { name: "Westminster", layer },
    { name: "The Embankment", layer: "district", parent: "Westminster" },
    { name: "Gravesend", layer, parent: "London" },
  ],
  groups: [{ name: "The Courier", kind: kit.groupKinds[0]!.id, seat: "Fleet Street" }],
});
assert.ok(quartered.ok);
assert.deepEqual(
  quartered.brief.places.map((place) => [place.name, !!place.start]),
  [
    ["London", true],
    ["Gravesend", false],
  ],
);
assert.match(quartered.brief.places[0]!.note ?? "", /Fleet Street, Westminster, The Embankment/u);
assert.equal(quartered.brief.groups[0]?.seat, "London");
if (process.env.DUMP_LONDON) {
  const { writeFileSync } = await import("node:fs");
  writeFileSync(process.env.DUMP_LONDON, JSON.stringify({ kit: paid, brief: checked.brief }));
}
console.info("earth asked: ok");
