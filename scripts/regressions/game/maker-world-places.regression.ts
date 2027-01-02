/**
 * What the sixteenth round of Sonnet builder playtests found (2027-01-01): open places are no rooms, an animal is an
 * animal, and a small party is judged by what it can do.
 */
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  marinaraPartyStrength,
  parseWorldKit,
  worldAnimalCompanion,
  worldBuildingHasRooms,
  worldEditsCapabilityMinor,
  worldEditsSchema,
  worldAddedPersonNamed,
  worldOpenAir,
  worldPersonLook,
  worldClimateAt,
  worldPlaceMap,
  worldPlainAnimal,
  worldTown,
  worldTownDistricts,
  type GameWorld,
  type WorldEdits,
} from "../../../packages/shared/src/index.js";
import { writtenItem } from "../../../packages/server/src/services/game/made-dungeon.service.js";
import { placedFoesDanger } from "../../../packages/server/src/services/game/dungeon-spawns.service.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const worldOf = (kit: GameWorld["kit"], premise: string, name: string, size: string, edits?: WorldEdits): GameWorld => {
  const layer = kit.layers.find((each) => each.settlements)!.id;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise,
    places: [{ name, layer, size, tags: [], start: true }],
  });
  assert.ok(checked.ok, JSON.stringify(checked));
  const stored = {
    seed: 31,
    generatorVersion: WORLD_GENERATOR_VERSION,
    grounding: "expand" as const,
    brief: checked.brief,
    ...(edits ? { edits } : {}),
  };
  return { kit, ...stored, world: compileGameWorld({ kit, ...stored }) };
};
const plain = worldOf(kit, "A village among orchards.", "Millbrook", kit.sizes[1]!.id);
const home = plain.world.places.find((each) => each.name === "Millbrook")!;
const inside = kit.layers[kit.layers.findIndex((each) => each.settlements) + 1]!.id;
const added = (
  [
    ["Long Orchard", "Rows of old apple trees in the grass"],
    ["The Village Green", "Grass, a pond and one old oak"],
    ["Cider Barn", "A weathered barn with barrels up to the roof"],
  ] as const
).map(([name, note], i) => ({ id: `e${i + 1}`, name, layer: inside, parentId: home.id, at: home.at, note }));
const edits = { editsVersion: 1, added } as WorldEdits;
const game = worldOf(kit, "A village among orchards.", "Millbrook", kit.sizes[1]!.id, edits);
const town = worldTown(game, home.id)!;
const building = (name: string) => town.buildings.find((each) => each.name === name)!;
for (const name of ["Long Orchard", "The Village Green"]) {
  assert.equal(worldBuildingHasRooms(game, building(name)), false, `${name} has no rooms`);
  const map = worldPlaceMap(game, building(name).placeId!);
  assert.ok(map && map.props.length > 0, `${name} is walked outside`);
}
assert.ok(worldBuildingHasRooms(game, building("Cider Barn")));

// A dog is a dog; a badger who keeps a shop is one of the people.
const animal = (person: Parameters<typeof worldPlainAnimal>[1]) => worldPlainAnimal(game, person);
assert.equal(
  animal({ species: "dog", look: "A brindle lurcher with a wiry coat, never far from the miller's cart" }),
  "dog",
);
assert.equal(animal({ species: "old horse" }), "horse");
assert.equal(animal({ species: "badger", look: "in a green waistcoat" }), undefined);
assert.equal(animal({ species: "fox", role: "innkeeper" }), undefined);
assert.equal(animal({ species: "talking cat" }), undefined);
assert.equal(animal({ species: "dog", figure: "dog" }), undefined);
assert.equal(animal({ species: "human" }), undefined);
// (round 17: a wolfhound is a dog, and so is whoever its maker made one by hand)
assert.equal(animal({ species: "Wolfhound", look: "A big shaggy grey wolfhound with one white ear" }), "dog");
assert.equal(animal({ species: "human", figure: "beast:dog" }), "dog");
const hound = { id: `${home.id}-e1`, placeId: home.id, name: "Sooty", species: "Wolfhound" };
const kennel = { ...game, edits: { ...edits, addedPeople: [hound] } } as GameWorld;
assert.equal(worldAnimalCompanion(kennel, "sooty"), "dog");
const chosen = worldEditsSchema.parse({ editsVersion: 1, addedPeople: [{ ...hound, figure: "beast:dog" }] });
assert.equal(worldEditsCapabilityMinor(chosen), 961);

// (round 19: an ordinary owl among talking foxes is an owl, and a camel is a camel)
const foxes = ["Russet", "Vix", "Tod"].map((name, i) => ({
  ...hound,
  id: `${home.id}-e${i + 2}`,
  name,
  species: "fox",
  role: "a talking fox",
}));
const owl = { ...hound, name: "Marigold", species: "owl", role: "An ordinary owl", noFigure: true as const };
const court = { ...game, edits: { ...edits, addedPeople: [owl, ...foxes] } } as GameWorld;
assert.equal(worldAnimalCompanion(court, "Marigold"), "owl");
assert.equal(worldAnimalCompanion(court, "Russet"), undefined);
assert.equal(animal({ species: "camel", role: "Pack camel" }), "camel");
const ridden = worldEditsSchema.parse({ editsVersion: 1, addedPeople: [{ ...hound, figure: "beast:camel" }] });
assert.equal(worldEditsCapabilityMinor(ridden), 980);

// (round 18: the job "puppy" with no species, drawn as a dog, is no middle-aged woman)
const pup = { id: `${home.id}-e1`, placeId: home.id, name: "Bramble", role: "puppy" };
const litter = (more: object) => ({ ...game, edits: { ...edits, addedPeople: [{ ...pup, ...more }] } }) as GameWorld;
assert.equal(worldAnimalCompanion(litter({}), "Bramble"), "dog");
for (const more of [{}, { figure: "dog" }, { figure: "beast:dog", role: "friend" }])
  assert.doesNotMatch(worldPersonLook(worldAddedPersonNamed(litter(more), "Bramble")!), /woman|\bman\b|hair|head/iu);

// A snowman is a thing of the cold, never a thief, and the editor is told what it becomes.
const snow = placedFoesDanger("high_fantasy", [{ creature: "snowman", name: "Frost Gobbler" }])!;
assert.deepEqual([snow.exact, snow.closest], [false, [{ creature: "snowman", as: "Rime Mote" }]]);

// A well is outdoors.
assert.ok(worldOpenAir("Lower Town Well") && !worldOpenAir("The Wishing Well Inn"));

// A pier is outdoors, whatever number it has.
assert.ok(worldOpenAir("Pier Nine") && worldOpenAir("Dock 12") && !worldOpenAir("Dockers' Hall"));

// A chest's item keeps its maker's name, unless the ruleset's own does something.
const lantern = { id: "lantern", name: "Lantern" } as Parameters<typeof writtenItem>[0];
const sword = { id: "sword", name: "Longsword", slots: ["main"] } as unknown as Parameters<typeof writtenItem>[0];
assert.equal(writtenItem(lantern, "Rime Lantern"), undefined);
assert.equal(writtenItem(lantern, "lantern"), lantern);
assert.equal(writtenItem(sword, "Grandfather's Longsword"), sword);

// One hero is less than a quarter of four.
assert.ok(marinaraPartyStrength(1) < 1 && marinaraPartyStrength(4) === 4);
assert.ok(marinaraPartyStrength(2) > marinaraPartyStrength(1));

// A world of only its maker's own has no city districts nobody wrote.
const space = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "space_opera")!);
assert.ok(space.ok);
const alone = { editsVersion: 1, onlyMade: true } as WorldEdits;
const shipGame = worldOf(
  space.kit,
  "A generation ship between the stars.",
  "The Long Turn",
  space.kit.sizes.at(-1)!.id,
  alone,
);
const shipId = shipGame.world.places.find((each) => each.name === "The Long Turn")!.id;
assert.deepEqual(worldTownDistricts(shipGame, shipId).list, []);
// Nor the weather of a planet.
const port = shipGame.world.places.find((each) => each.id === shipId)!;
assert.equal(worldClimateAt(shipGame, port.at.y * shipGame.world.width + port.at.x).zone, "space");
