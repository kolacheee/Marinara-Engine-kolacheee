// What a world's maker says of its people and shops is what stands in the town: somebody who is an animal is drawn as one
// or as the figure chosen for them, a shop is the trade its description names and sells what was listed, a building that is
// no shop sells nothing, and a small world holds only what was asked for (Sonnet builder playtests, 2026-12-31). And what a
// maker's enemies are up against, measured before anybody plays it.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  gameDungeonMapFromDungeon,
  generateDungeonMap,
  marinaraBestiaryNames,
  parseWorldKit,
  readWorldSnapshot,
  worldAddedPersonNamed,
  worldAnimalFigure,
  worldAnimalTold,
  worldCalendarDays,
  worldCast,
  worldEditsSchema,
  worldEditsVersioned,
  worldHistory,
  worldHomeSaid,
  worldMarketBook,
  worldOutInTheLand,
  worldPeopleNamed,
  worldPlaceIs,
  worldPlayerLooks,
  worldPlayerText,
  worldSnapshot,
  worldTown,
  worldWhereYouAreText,
  type GameWorld,
} from "../../../packages/shared/src/index.js";
import { figureLook, withFigure } from "../../../packages/client/src/lib/figure-look.js";
import { buildingShop } from "../../../packages/client/src/lib/hd2d/town-index.js";
import {
  dungeonFoeMarks,
  dungeonSiteHere,
  placedFoesDanger,
} from "../../../packages/server/src/services/game/dungeon-spawns.service.js";
import { readWrittenWorldPart } from "../../../packages/server/src/services/game/world-part-writer.js";

// ── Figures ──
assert.equal(worldAnimalFigure("Hedgehog"), "hedgehog");
assert.equal(worldAnimalFigure("a stray human"), undefined);
assert.equal(worldAnimalTold("A stout old badger in a green waistcoat."), "badger");
assert.equal(figureLook("Hedgehog, small, red scarf").animal, "hedgehog");
assert.equal(figureLook("A hunter with a badger-hair brush").animal, undefined);
const chosen = withFigure(figureLook("Hedgehog, red scarf"), "fox");
assert.deepEqual([chosen.race, chosen.animal], ["animalfolk", "fox"], "the maker's choice before the words");
assert.equal(withFigure(chosen, "human").race, undefined);

// ── A small world of a maker's own ──
const read = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy"));
assert.ok(read.ok);
const { kit } = read;
const at = kit.layers.findIndex((layer) => layer.settlements);
const layer = kit.layers[at]!;
const brief = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "A cozy village of animals who live like people",
  places: [{ name: "Hazel Dell", layer: layer.id, size: kit.sizes[0]!.id, tags: [] }],
  placeNames: [],
  events: [],
});
assert.ok(brief.ok);
const make = (edits?: unknown): GameWorld => {
  const inputs = {
    kit,
    seed: 21,
    grounding: "expand" as const,
    brief: brief.brief,
    ...(edits ? { edits: worldEditsVersioned(worldEditsSchema.parse(edits)) } : {}),
  };
  return { ...inputs, world: compileGameWorld(inputs) };
};
const plain = make();
const dell = plain.world.places.find((place) => place.name === "Hazel Dell")!;
const shop = (n: number, name: string, note: string, sells?: unknown[]) => ({
  id: `e${n}`,
  name,
  layer: kit.layers[at + 1]!.id,
  parentId: dell.id,
  at: dell.at,
  note,
  ...(sells ? { sells } : {}),
});
const small = make({
  editsVersion: 3,
  onlyMade: true,
  added: [
    shop(1, "The Lantern Shop", "A lantern shop run by an old badger.", [{ name: "Brass lantern", cost: "costly" }]),
    shop(2, "Hazel Crumb", "A bakery on the green."),
    shop(3, "The Harbour Office", "An office where the ships are written down."),
  ],
  addedPeople: [{ id: `${dell.id}-e1`, placeId: dell.id, name: "Barnaby", species: "badger" }],
});
const settled = (game: GameWorld) => game.world.places.filter((place) => place.depth >= at).map((place) => place.name);
assert.ok(settled(plain).length > 4, "the Engine draws more places where it may");
assert.deepEqual(settled(small).sort(), ["Hazel Crumb", "Hazel Dell", "The Harbour Office", "The Lantern Shop"]);
assert.deepEqual(
  worldCast(small, dell.id).map((person) => person.name),
  ["Barnaby"],
  "nobody the maker did not ask for",
);

// ── Its snapshot reads back, with what its places sell (it was made again on every read, 2027-01-01) ──
{
  const back = readWorldSnapshot(JSON.parse(JSON.stringify(worldSnapshot(small))));
  assert.ok(back.ok, back.ok ? "" : back.issues.join(" "));
}

// ── A past nobody wrote is none of it ──
assert.ok(worldHistory(plain).events.length > 0);
assert.deepEqual(
  worldHistory(small).events.filter((event) => !event.fixed),
  [],
);

// ── Shops ──
assert.equal(worldPlaceIs("A lantern shop run by an old badger. It smells of oil."), "A lantern shop");
const buildings = worldTown(small, dell.id)!.buildings;
const sold = (name: string) =>
  buildingShop(
    buildings.find((each) => each.name === name)!,
    "fantasy",
  );
assert.equal(sold("The Lantern Shop")?.room, "Lamp shop");
assert.equal(sold("Hazel Crumb")?.room, "Bakery");
assert.equal(sold("The Harbour Office"), null, "an office is no shop");
const money = [
  { name: "brass button", value: 5 },
  { name: "button", value: 1 },
];
assert.equal(worldHomeSaid(9, money), "1 brass button 4 buttons");

// ── Shops the description names stand in the streets, a cave or an inn on the road does not ──
const oneTown = { ...kit, scale: "town" as const };
const told = checkWorldBrief(oneTown, {
  briefVersion: 1,
  premise: "A village",
  places: [
    { name: "Hazel Dell", layer: layer.id, size: kit.sizes[0]!.id, tags: [], start: true },
    ...[
      ["Dell Post", "A post office where the postmice sort letters."],
      ["Gull Cave", "A sea cave the smugglers' shop used."],
      ["The Last Lantern", "An inn on the road, an hour from the village."],
    ].map(([name, note]) => ({ name, note, layer: kit.layers[at + 1]!.id, parent: "Hazel Dell", tags: [] })),
  ],
  placeNames: [],
  events: [],
});
assert.ok(told.ok);
const laid = compileGameWorld({
  kit: oneTown,
  seed: 21,
  grounding: "expand",
  brief: told.brief,
  generatorVersion: 11,
} as never);
const placed = (name: string) => laid.places.find((place) => place.name === name)!;
const out = (name: string) => worldOutInTheLand(placed(name), placed("Hazel Dell"));
assert.deepEqual(placed("Dell Post").at, placed("Hazel Dell").at);
assert.equal(out("Dell Post"), false);
assert.ok(placed("Gull Cave").at !== undefined && placed("The Last Lantern").at.x !== undefined);
assert.notDeepEqual(placed("Gull Cave").at, placed("Hazel Dell").at);
assert.notDeepEqual(placed("The Last Lantern").at, placed("Hazel Dell").at);

// ── What the description's own writer adds: a shop's keeper lives in town, a friend comes along, a village's pit is in the
// village, and whoever holds the old mine is in its rooms under the name they were given (live playtest, 2026-12-31) ──
const village = make({
  editsVersion: 1,
  places: [{ id: dell.id, note: "A mining village around the Dell Pithead." }],
  added: [shop(1, "The Lantern Shop", "A lantern shop run by an old badger")],
});
const described = { game: village, story: null, ask: "", described: true as const };
const folk = readWrittenWorldPart({ ...described, part: "people" } as never, {
  people: [
    { place: "e1", name: "Barnaby Burrowes", role: "Lantern keeper", species: "badger" },
    { place: dell.id, name: "Bramble", role: "A friend", species: "hedgehog", companion: true },
  ],
});
assert.ok(folk.ok && "people" in folk.value);
const [barnaby, bramble] = folk.value.people;
assert.deepEqual([barnaby!.placeId, barnaby!.at], [dell.id, "e1"]);
assert.deepEqual((folk.value as { companions?: string[] }).companions, [bramble!.id]);
const peopled = make({ ...village.edits, addedPeople: folk.value.people });
assert.deepEqual(
  worldPeopleNamed(peopled, ["e1"], "Barnaby Burrowes looks up.").map((person) => person.name),
  ["Barnaby Burrowes"],
  "the keeper is met in the shop",
);
assert.equal(worldAddedPersonNamed(peopled, "bramble")?.name, "Bramble");
const inner = kit.layers[at + 1]!.id;
const sites = readWrittenWorldPart({ ...described, part: "places" } as never, {
  places: [
    { name: "The Dell Pithead", layer: inner, near: dell.id, far: "close" },
    {
      name: "Old Cutter Mine",
      layer: inner,
      near: dell.id,
      far: "close",
      foes: { who: "bandits", boss: "Kelda Rafter" },
    },
  ],
});
assert.ok(sites.ok && "places" in sites.value);
const [pit, mine] = sites.value.places;
assert.deepEqual(pit!.at, dell.at);
assert.notDeepEqual(mine!.at, dell.at);
const held = make({ ...village.edits, added: [...village.edits!.added!, ...sites.value.places] });
assert.match(
  worldWhereYouAreText(held, { place: held.world.places.find((place) => place.id === mine!.id)! }),
  /Enemies hold this place: bandits, led by Kelda Rafter/u,
);
const rooms = gameDungeonMapFromDungeon(generateDungeonMap("dungeon_mine", 9, "medium"), "Old Cutter Mine", "map-1");
const meta = {
  gameDungeonMap: { ...rooms, place: mine!.id },
  gameSetupConfig: { marinaraClasses: true, genre: "fantasy" },
  gameWorldKit: { id: "high_fantasy" },
};
const visit = { meta, setup: meta.gameSetupConfig, world: held, partyPlace: "Old Cutter Mine" };
assert.deepEqual(dungeonSiteHere(visit)!.state.called, { holder: "bandit", lord: "Kelda Rafter" });
const marks = await dungeonFoeMarks(visit);
assert.ok(marks.some((mark) => mark.members.some((member) => member.name === "bandit" && member.person)));
assert.equal(marks.flatMap((mark) => mark.members).filter((member) => member.name === "Kelda Rafter").length, 1);

// ── A burrow with foes lies out in the land even when it was written as in the village, and the player's character is
// the player's alone (Sonnet builder playtest, 2026-12-31) ──
const den = readWrittenWorldPart({ ...described, part: "places" } as never, {
  places: [{ name: "Badger's Burrow", layer: inner, near: dell.id, far: "in", foes: { who: "badgers" } }],
});
assert.ok(den.ok && "places" in den.value);
assert.notDeepEqual(den.value.places[0]!.at, dell.at);
const cast = readWrittenWorldPart({ ...described, part: "people" } as never, {
  player: { name: "Pip", role: "The village's new messenger", species: "squirrel", years: 10, look: "a green scarf" },
  people: [
    { place: dell.id, name: "Pip", role: "Messenger" },
    { place: dell.id, name: "Juniper", role: "A friend" },
  ],
});
assert.ok(cast.ok && "people" in cast.value);
assert.deepEqual(
  cast.value.people.map((person) => person.name),
  ["Juniper"],
);
const { player } = make({ ...village.edits, player: (cast.value as { player?: unknown }).player }).edits!;
assert.equal(figureLook(worldPlayerLooks(player)).animal, "squirrel");
assert.match(worldPlayerText(player), /Pip[\s\S]*squirrel[\s\S]*new messenger/u);
assert.doesNotMatch(worldPlayerText(player, true), /squirrel/u, "who they are is the persona's");

// ── And nobody leads, celebrates or sells what its maker never made ──
assert.deepEqual(worldHistory(small).leaders, {});
assert.ok(!worldHistory(small).events.some((event) => event.kind === "leadership"));
const year = { from: 0, to: 365 };
const feasts = (game: GameWorld) =>
  worldCalendarDays(game, year, { names: [], placeId: dell.id }).flatMap((day) => day.festivals);
assert.ok(feasts(plain).length > 0);
assert.deepEqual(feasts(small), []);
const book = { entries: ["Brass lantern", "Longsword", "Rope"].map((name) => ({ name })) };
const goods = (game: GameWorld, place: string) => worldMarketBook(book, game, place).entries.map((each) => each.name);
assert.deepEqual(goods(small, "The Lantern Shop"), ["Brass lantern"]);
assert.deepEqual(goods(small, "Hazel Crumb"), ["Brass lantern", "Longsword", "Rope"]);

// ── How hard placed enemies are ──
const skeleton = marinaraBestiaryNames("high_fantasy").find((each) => /walking skeleton/iu.test(each.about))!;
const three = placedFoesDanger("high_fantasy", [{ creature: skeleton.name, count: 3 }])!;
assert.equal(three.exact, true);
assert.equal(three.level, skeleton.from, "against a party of the level they are first met at");
assert.equal(three.ratings[0], "beyond", "three against one");
const order = ["trivial", "easy", "normal", "hard", "deadly", "beyond"];
const ranks = three.ratings.map((rating) => order.indexOf(rating));
assert.deepEqual(
  [...ranks].sort((a, b) => b - a),
  ranks,
  "never harder for a larger party",
);
assert.equal(placedFoesDanger("high_fantasy", [{ creature: "Moon jelly" }])!.exact, false);
console.log("What makers say of people, shops and enemies is what stands in the world.");
