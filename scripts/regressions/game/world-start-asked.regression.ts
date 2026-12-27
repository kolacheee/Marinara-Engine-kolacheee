// The game begins where the player's own words have them live, underground too, in a room their group gives them.
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readToldLedger,
  withWorldHolds,
  worldBriefOfKit,
  worldPremiseAsked,
  worldPresent,
  worldStartAsked,
  type GameWorld,
  type WorldBrief,
} from "../../../packages/shared/src/index.js";
import { setupHomeTag } from "../../../packages/server/src/services/game/story-powers.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((kit) => kit.id === "post_apocalyptic")!);
assert.ok(parsed.ok);
const { kit } = parsed;
const layer = kit.layers.find((each) => each.settlements)!.id;
const briefOf = (places: unknown[]): WorldBrief => {
  const checked = checkWorldBrief(kit, { briefVersion: 1, premise: kit.summary, places, placeNames: [], events: [] });
  assert.ok(checked.ok, JSON.stringify(checked));
  return checked.brief;
};
const worldOf = (brief: WorldBrief): GameWorld => {
  const inputs = { kit, seed: 77, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand" as const, brief };
  return withWorldHolds({ ...inputs, world: compileGameWorld(inputs) } as GameWorld);
};
const startOf = (game: GameWorld) => game.world.places.find((place) => place.id === game.world.startId)!;

// the lore's bunker, as the playtest's lorebook gave it: no size, no start
const lore = briefOf([
  {
    name: "The Bunker",
    layer,
    tags: [],
    note: "An underground bunker where survivors live together; members get rooms without rent in return for missions.",
  },
  { name: "Rookery", layer, tags: [], note: "A market town." },
]);
const words = "A wasteland after the war. I live in a bunker with other survivors and have a room there.";
const asked = worldStartAsked(kit, lore, words);
assert.equal(asked.places.find((place) => place.start)?.name, "The Bunker");
const home = worldOf(asked);
assert.equal(startOf(home).name, "The Bunker");
assert.equal(startOf(home).hold?.kind, "bunker");

assert.equal(worldStartAsked(kit, lore, "We live in Rookery.").places.find((place) => place.start)?.name, "Rookery");
for (const silent of ["", "The party wants to find the bunker.", "We live in Rookery and in the Bunker by turns."])
  assert.equal(worldStartAsked(kit, lore, silent), lore, `nothing certain is said: ${silent}`);

// no lore names one: a lived-in bunker is put on the map, and is where they start
// of two towns named, the one the words open with
{
  const [one, two] = lore.places.filter((place) => kit.layers.find((layer) => layer.id === place.layer)?.settlements);
  assert.ok(one && two);
  const opens = `A quiet world\n${two.name}, autumn 1925. A librarian visits a house in ${one.name}.`;
  assert.equal(worldStartAsked(kit, lore, opens).places.find((place) => place.start)?.name, two.name);
}
const bare = worldStartAsked(kit, briefOf([]), words);
assert.equal(bare.startBelow, "bunker");
const checkedAgain = checkWorldBrief(kit, bare);
assert.ok(checkedAgain.ok && checkedAgain.brief.startBelow === "bunker", "it is kept with the brief");
const made = worldOf(bare);
assert.equal(startOf(made).hold?.kind, "bunker");
assert.ok(startOf(made).rank !== undefined, "people live there");
assert.equal(startOf(worldOf(briefOf([]))).hold, undefined);

// a premise left over from another setting
const fantasy = WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!;
assert.equal(worldBriefOfKit(kit, { premise: fantasy.summary }).premise, kit.summary);
// The player's own story is the present day, from the setting or from Preferences (Sonnet D&D playtest, 2026-12-27).
{
  const story = "A burned caravan lies beside the mile-shrine on the road to Stonereach.";
  const own = { premise: kit.summary };
  assert.equal(worldPremiseAsked(kit, own, story).premise, story);
  assert.equal(worldPremiseAsked(kit, own, "A wasteland", `${story} ${story}`).premise, `${story} ${story}`);
  assert.equal(worldPremiseAsked(kit, own, "A wasteland", "Much dialogue, no permadeath, please."), own);
  assert.equal(worldPremiseAsked(kit, { premise: "Water is short." }, story).premise, "Water is short.");
}
assert.equal(worldBriefOfKit(kit, { premise: "Water is short." }).premise, "Water is short.");

// the room is theirs from the first day, with what is expected for it
const tag = setupHomeTag(
  home,
  {
    words: "a bunk room on the second level",
    how: "provided",
    group: "The Bunker council",
    duty: "runs for food",
    rent: "",
  },
  "Alex",
)!;
const [room] = worldPresent(home, readToldLedger(tag)).homes ?? [];
assert.deepEqual(
  [room?.placeId, room?.how, room?.by, room?.duty, room?.owners, room?.price],
  [home.world.startId, "provided", "The Bunker council", "runs for food", ["Alex"], undefined],
);
assert.equal(setupHomeTag(home, { words: "a flat", how: "rented" }, "Alex"), null);
assert.equal(setupHomeTag(home, undefined, "Alex"), null);
console.info("world start asked: ok");
