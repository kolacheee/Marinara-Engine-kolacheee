/**
 * A maker's world plays as it was written (Sonnet builder playtests, 2027-01-01): when it begins, a place in a town on the
 * map, animals that don't finish a fight of the story, a quest's item past a failed check, a guard that is a guard.
 */
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  gameStoryFromMetadata,
  marinaraEnemyFamilyByName,
  parseWorldKit,
  storyObjectives,
  storyTurn,
  worldCalendarStartDescribed,
  worldEditsCapabilityMinor,
  worldEditsEmpty,
  worldEditsSchema,
  worldKitStarted,
  worldTrip,
  type GameWorld,
  type StoryTurnWorld,
} from "../../../packages/shared/src/index.js";
import { withQuestItemsSourced } from "../../../packages/server/src/services/game/story-gifts.js";
import { partyKitContext } from "../../../packages/server/src/services/game/combat-encounter-context.js";
import { storyOpeningClock } from "../../../packages/server/src/services/game/story-shift.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;

// The season the description is set in is the one play begins in; what the maker chose comes first.
const season = (told: string) => worldCalendarStartDescribed(kit, told);
assert.equal(season("Autumn is ending early and the first snow is days away."), 260);
assert.equal(season("The bell must ring again before winter."), 260);
assert.equal(season("A mild summer, and the river is low."), 120);
assert.equal(season("Every winter the wolves come down."), undefined);
assert.equal(season("They wait for next spring."), undefined);
assert.equal(season("A river kingdom."), undefined);
assert.equal(worldKitStarted(kit, "in winter", undefined, 200).calendar.start, 200);
const begins = worldEditsSchema.parse({ editsVersion: 1, begins: { day: 200, hour: 22 } });
assert.equal(worldEditsCapabilityMinor(begins), 956);
assert.equal(worldEditsEmpty(begins), false);

// An hour the opening only looks ahead to is not the hour it begins at.
assert.equal(
  storyOpeningClock("The crew meets in the back room of the bakery, and at midnight the train carries it away."),
  null,
);
assert.equal(storyOpeningClock("At midnight the bells ring over the square.")?.hour, 0);

const layer = kit.layers.find((each) => each.settlements)!.id;
const brief = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "A river kingdom",
  places: [
    { name: "Ashford", layer, size: kit.sizes.at(-1)!.id, tags: [], start: true },
    { name: "Millbrook", layer, size: kit.sizes[1]!.id, tags: [] },
  ],
  peopleNames: kit.cultures.map((culture) => ({
    culture: culture.id,
    given: ["Ama", "Tobin", "Hesk", "Mira", "Elara", "Oswin", "Bryn", "Cato"],
    family: ["Arnwald", "Fennick", "Holt", "Marrow", "Voss"],
  })),
});
assert.ok(brief.ok, JSON.stringify(brief));
const stored = {
  seed: 31,
  generatorVersion: WORLD_GENERATOR_VERSION,
  grounding: "expand" as const,
  brief: brief.brief,
};
const game: GameWorld = { kit, ...stored, world: compileGameWorld({ kit, ...stored }) };
const place = (name: string) => game.world.places.find((each) => each.name === name)!;
const { rank: _rank, ...town } = place("Millbrook");
const house = { ...town, id: "house", name: "Cheese House", depth: town.depth + 1, parentId: town.id };
game.world.places.push(house);

// A house in the next town is as far as the town.
const trip = worldTrip(game, place("Ashford").id, house.id);
assert.ok(trip);
assert.deepEqual(trip, worldTrip(game, place("Ashford").id, place("Millbrook").id));
assert.equal(worldTrip(game, place("Millbrook").id, house.id), null);

// "Win a fight" in a place its raiders hold waits for them, not for three ticks met on the way.
Object.assign(house, { foes: { who: "Hill raiders", level: 2 } });
const checked = checkStoryScript(game, {
  storyVersion: 1,
  quests: [
    {
      id: "hold",
      title: "Free the house",
      summary: "Raiders hold it.",
      main: true,
      begins: { on: "start" },
      place: house.id,
      steps: [{ text: "Drive them out.", done: { on: "fight", outcome: "victory" } }],
    },
  ],
});
assert.ok(checked.ok, JSON.stringify(checked));
const story = gameStoryFromMetadata({ gameStory: checked.story }, game)!;
const after = (player: string) =>
  storyObjectives(
    story,
    storyTurn(story, {
      game,
      replies: ["They go in."],
      latest: "They go in.",
      repliesBefore: 1,
      told: [],
      day: 1,
      party: [],
      fight: "victory",
      player,
    } as unknown as StoryTurnWorld).state,
  )[0]!.done;
assert.equal(after("[combat_result]\nDefeated: Barn Tick 1, Barn Tick 2"), false);
assert.equal(after("[combat_result]\nDefeated: Barn Tick, Hill Raider"), true);

// A failed check beside a quest's own item leaves the party its item; other finds wait on the check.
const quests = "Find the stolen saddle and bring it back.";
assert.match(withQuestItemsSourced('[inventory: action="add" item="Stolen Saddle"]', quests), /source="story"/u);
assert.doesNotMatch(withQuestItemsSourced('[inventory: action="add" item="Silver Ring"]', quests), /source=/u);

// The fight's setup is shown what each of the party is and holds.
const kitTold = partyKitContext(
  {
    gamePartyCharacterIds: [],
    gameCharacterCards: [{ name: "Ila", class: "Ranger", abilities: ["Long Shot"] }],
    gameInventory: [{ name: "Broadsword", quantity: 1, holder: "Ila", equipped: true }],
  },
  "Ila",
);
assert.match(kitTold, /Ila: Ranger\. Abilities: Long Shot/u);

assert.equal(marinaraEnemyFamilyByName("Night watchman 2", "the_1920s")?.id, "shieldbearer");
assert.equal(marinaraEnemyFamilyByName("Old-World Sentry", "the_1920s"), undefined);
assert.equal(marinaraEnemyFamilyByName("Guard dog", "the_1920s"), undefined);
