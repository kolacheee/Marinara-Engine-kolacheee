// What a world's maker says of its people and shops is what stands in the town: somebody who is an animal is drawn as one
// or as the figure chosen for them, a shop is the trade its description names and sells what was listed, a building that is
// no shop sells nothing, and a small world holds only what was asked for (Sonnet builder playtests, 2026-12-31). And what a
// maker's enemies are up against, measured before anybody plays it.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  marinaraBestiaryNames,
  parseWorldKit,
  worldAnimalFigure,
  worldAnimalTold,
  worldCast,
  worldEditsSchema,
  worldEditsVersioned,
  worldHomeSaid,
  worldPlaceIs,
  worldTown,
  type GameWorld,
} from "../../../packages/shared/src/index.js";
import { figureLook, withFigure } from "../../../packages/client/src/lib/figure-look.js";
import { buildingShop } from "../../../packages/client/src/lib/hd2d/town-index.js";
import { placedFoesDanger } from "../../../packages/server/src/services/game/dungeon-spawns.service.js";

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
