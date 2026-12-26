// The colours of realms, armies, houses and gangs (shared group-colors.ts).
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  compileGameWorld,
  worldBriefSchema,
  worldColorsWorn,
  worldGroupColors,
  worldTownColors,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

const kitOf = (id: string) => WORLD_STARTER_KITS.find((kit) => kit.id === id)!;
const worldOf = (id: string, groups: unknown[], seed = 7): GameWorld => {
  const kit = kitOf(id);
  const brief = worldBriefSchema.parse({ briefVersion: 1, premise: "Two houses want one river.", groups });
  const inputs = { kit, seed, grounding: undefined, brief } as unknown as Parameters<typeof compileGameWorld>[0];
  return { ...inputs, world: compileGameWorld(inputs) } as unknown as GameWorld;
};
const kind = (id: string, label: string) => kitOf(id).groupKinds.find((each) => each.label === label)!.id;
const noble = kind("high_fantasy", "noble house");

const game = worldOf("high_fantasy", [
  { name: "House Vey", kind: noble, rivals: ["House Marrow"] },
  { name: "House Marrow", kind: noble, rivals: ["House Vey"] },
  { name: "The Crimson Guard", kind: kind("high_fantasy", "knightly order"), note: "holds the White Ford" },
  { name: "Order of Tarn", kind: kind("high_fantasy", "knightly order"), note: "riders in black and gold cloaks" },
  { name: "Night Hands", kind: kind("high_fantasy", "thieves' guild"), colors: "teal and white" },
  { name: "Pell's Bakery", kind: kind("high_fantasy", "shop") },
]);
const vey = worldGroupColors(game, "House Vey")!;
assert.deepEqual(worldGroupColors(game, "House Vey"), vey, "the same colours every time");
assert.notEqual(vey.main, worldGroupColors(game, "House Marrow")!.main, "rivals are told apart");
assert.match(
  worldGroupColors(game, "the Crimson Guard")!.words,
  /^deep red and /,
  "a name's colour; a place's is not theirs",
);
assert.equal(worldGroupColors(game, "Order of Tarn")!.words, "black and gold", "what a note says they wear");
assert.deepEqual(
  [worldGroupColors(game, "Night Hands")!.words, worldGroupColors(game, "Night Hands")!.wear],
  ["teal and white", "mark"],
);
assert.equal(worldGroupColors(game, "Pell's Bakery"), undefined, "a shop has none");

// who is one of them
assert.equal(worldColorsWorn(game, "a knight of the Order of Tarn")?.words, "black and gold");
assert.equal(worldColorsWorn(game, "Crimson Guard sergeant", true)?.wear, "uniform");
assert.equal(
  worldColorsWorn(game, "Tarn knight", true)?.words,
  "black and gold",
  "a fighter called by its order's name",
);
assert.equal(worldColorsWorn(game, "a clerk who fled House Vey last winter"), undefined, "not whoever left them");
assert.equal(worldColorsWorn(game, "a baker with flour on her sleeves"), undefined);

// a town's guards are its realm's where no such group keeps it, and the same in every town of it
const towns = game.world.places.filter((place) => place.rank !== undefined);
const guards = towns.map((town) => worldTownColors(game, null, town.id));
assert.ok(guards.every(Boolean));
const realm = guards.find((each) => each && !game.brief.groups.some((group) => group.name === each.of))!;
assert.equal(worldColorsWorn(game, `a baker from ${realm.of}`), undefined, "a realm's people dress as they like");
assert.equal(worldColorsWorn(game, `${realm.of} pikeman`, true)?.main, realm.main, "its soldiers don't");

// The crown's own soldiers wear what the realm wears, in their seat and beyond it (Sonnet army playtest, 2026-12-26).
{
  const seat = towns.find((town) => worldTownColors(game, null, town.id)?.of === realm.of)!;
  const crown = { name: "Crown Garrison", kind: kind("high_fantasy", "knightly order"), colors: "green and silver" };
  const crowned = worldOf("high_fantasy", [{ ...crown, seat: seat.name }]);
  assert.equal(worldTownColors(crowned, null, seat.id)?.words, "green and silver");
  assert.equal(worldGroupColors(crowned, realm.of)?.words, "green and silver");
  const order = worldOf("high_fantasy", [{ ...crown, name: "Order of Tarn", seat: seat.name }]);
  assert.equal(worldTownColors(order, null, seat.id)?.of, "Order of Tarn");
  assert.notEqual(worldGroupColors(order, realm.of)?.words, "green and silver");
}

// today the police are in blue, whoever runs the town, and a firm is no livery
const today = worldOf("modern_supernatural", [
  { name: "Halden Police Department", kind: kind("modern_supernatural", "police department") },
  { name: "Wick & Sons", kind: kind("modern_supernatural", "company") },
]);
assert.equal(worldGroupColors(today, "Halden Police Department")!.words, "dark blue and silver");
assert.equal(worldGroupColors(today, "Wick & Sons"), undefined);
for (const town of today.world.places.filter((place) => place.rank !== undefined))
  assert.equal(worldTownColors(today, null, town.id), undefined);
