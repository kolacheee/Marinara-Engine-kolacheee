/**
 * A maker's world plays as it was written (Sonnet builder playtests, 2027-01-01): when it begins, a place in a town on the
 * map, animals that don't finish a fight of the story, a quest's item past a failed check, a guard that is a guard.
 */
import assert from "node:assert/strict";
import {
  coinsNamed,
  marinaraArchetypeInText,
  worldInHours,
  worldKitPromptText,
  worldPersonHours,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  applyStoryTags,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  gameStoryFromMetadata,
  marinaraEnemyFamilyByName,
  gameDungeonDone,
  parseWorldKit,
  readStoryLedger,
  worldPlaceMap,
  worldSiteLocks,
  storyObjectives,
  storyQuestTripsText,
  storyTurnPromptText,
  parseInventoryTagBody,
  worldTown,
  worldTownHoursText,
  worldCalendarStartTold,
  storyTurn,
  worldCast,
  worldCalendarStartDescribed,
  worldEditsCapabilityMinor,
  worldEditsEmpty,
  worldEditsSchema,
  worldKitStarted,
  worldTrip,
  worldTownWork,
  worldLinkBy,
  storyChoiceQuestion,
  storyChoiceShown,
  storyChoiceWaits,
  storyCapabilityMinor,
  storyState,
  readStoryLedger as ledgerOf,
  worldBuildingHasRooms,
  worldFestivalsOn,
  worldNobodyLives,
  worldWaystoneWords,
  type GameWorld,
  type StoryTurnWorld,
} from "../../../packages/shared/src/index.js";
import {
  storyScriptPromptText,
  worldCampOf,
  worldGroundLooks,
  worldPlaceNearest,
  worldTentKind,
  worldTransportLines,
  worldTransportTrip,
} from "../../../packages/shared/src/index.js";
import { setupCardsWithPlayer } from "../../../packages/server/src/services/game/game-setup.service.js";
import { withQuestItemsSourced, withoutGiftsAgain } from "../../../packages/server/src/services/game/story-gifts.js";
import { marinaraMythCreature, resolveGameInventoryHolder } from "../../../packages/shared/src/index.js";
import { worldOfIslands } from "../../../packages/shared/src/features/world/compile.js";
import { figureLook } from "../../../packages/client/src/lib/figure-look.js";
import { worldSpareNames } from "../../../packages/shared/src/features/world/person-names.js";
import { partyKitContext } from "../../../packages/server/src/services/game/combat-encounter-context.js";
import { placedFoesDanger } from "../../../packages/server/src/services/game/dungeon-spawns.service.js";
import { storyOpeningClock } from "../../../packages/server/src/services/game/story-shift.js";

// Without a persona the card of the maker's player is the player's own, not a companion beside them.
const cardNames = (names: string[], made: string | undefined, alone: boolean) =>
  setupCardsWithPlayer(
    names.map((name) => ({ name })),
    made,
    alone,
  ).map(({ name }) => name);
assert.deepEqual(cardNames(["Miss Ivy Penrose"], undefined, true), ["Player"]);
assert.deepEqual(cardNames(["Wren", "ivy penrose"], "Ivy Penrose", false), ["Wren", "Player"]);
assert.deepEqual(cardNames(["Wren"], "Ivy Penrose", false), ["Wren"]);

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

// What a quest asks for is done when it was done before the quest came to it, and a check its step waits for to succeed
// goes on at a cost when it fails: neither can ever happen again.
const rows = Array.from({ length: 10 }, (_, y) => (y === 0 || y === 9 ? "#".repeat(12) : `#${".".repeat(10)}#`)).join(
  "",
);
const mapped: GameWorld = {
  ...game,
  edits: {
    editsVersion: 3,
    onlyMade: true,
    sites: [{ place: house.id, lock: "sealed" }],
    maps: [
      {
        id: "m1",
        place: house.id,
        width: 12,
        height: 10,
        ground: rows,
        entry: { x: 2, y: 8 },
        chests: [{ id: "c1", x: 5, y: 5, name: "Coffer", holds: [] }],
      },
    ],
  } as never,
};
assert.ok(worldPlaceMap(mapped, house.id));
const early = checkStoryScript(mapped, {
  storyVersion: 1,
  checks: [{ id: "wire", skill: "Engineering", difficulty: "hard", fail: { tell: "Sparks fly." } }],
  quests: [
    {
      id: "coffer",
      title: "The coffer",
      summary: "Get into it.",
      main: true,
      begins: { on: "start" },
      onBegin: [{ check: "wire" }],
      steps: [
        { text: "Cut the wire.", done: { on: "rolled", check: "wire", result: "pass" } },
        { text: "Open the coffer.", done: { on: "opened", place: house.id, thing: "c1" } },
      ],
    },
  ],
});
assert.ok(early.ok, JSON.stringify(early));
const wired = gameStoryFromMetadata({ gameStory: early.story }, mapped)!;
const done = gameDungeonDone(
  { gameMadeDungeons: { [house.id]: { open: [], empty: ["c1"], found: [], gone: [] } } },
  mapped.edits!.maps,
);
assert.deepEqual(done, [{ place: house.id, thing: "c1" }]);
const played: string[] = [];
const goOn = (behind: typeof done) => {
  const now = storyTurn(wired, {
    game: mapped,
    replies: played,
    latest: played.at(-1) ?? null,
    repliesBefore: played.length,
    told: [],
    day: 1,
    party: [],
    done: behind,
    roll: () => ({ passed: false, said: "3 against 16" }),
  } as unknown as StoryTurnWorld);
  played.push(`${now.prepend}They go on.`);
  return now;
};
const first = goOn([]);
const costs = first.tells.some((tell) => /at a cost/u.test(tell)) ? first : goOn([]);
assert.ok(
  costs.tells.some((tell) => /at a cost/u.test(tell)),
  JSON.stringify(costs.tells),
);
assert.equal(storyObjectives(wired, costs.state)[0]!.text, "Open the coffer.");
assert.equal(storyObjectives(wired, goOn([]).state)[0]!.done, false);
assert.equal(storyObjectives(wired, goOn(done).state)[0]!.done, true);
assert.ok(readStoryLedger(played).length);

// A building its maker locked is shut inside its town too, until the Game Master opens it.
assert.equal(worldSiteLocks(mapped, null, []).get(house.id), "sealed");
assert.equal(worldSiteLocks(mapped, null, ['[map: reveal name="Cheese House"]']).has(house.id), false);

// The maker's people are who their names and work say, and nobody drawn has a first name of theirs (round 9).
const made: GameWorld = (() => {
  const inputs = {
    kit,
    ...stored,
    edits: worldEditsSchema.parse({
      editsVersion: 1,
      places: [{ id: place("Ashford").id, name: "Dry Fork" }],
      player: { name: "Tobin Reyes" },
      addedPeople: [
        { id: `${place("Ashford").id}-e1`, placeId: place("Ashford").id, name: "Josie", role: "kid with a lost dog" },
        { id: `${place("Ashford").id}-e2`, placeId: place("Ashford").id, name: "Rhonda Ames", role: "mechanic" },
        { id: `${place("Ashford").id}-e3`, placeId: place("Ashford").id, name: "Pete", role: "mother of a child" },
      ],
    }),
  };
  return { ...inputs, world: compileGameWorld(inputs) };
})();
const cast = worldCast(made, place("Ashford").id);
const josie = cast.find((each) => each.name === "Josie")!;
assert.equal(josie.sex, "woman");
assert.ok(josie.years! >= 7 && josie.years! <= 12, `a kid of ${josie.years}`);
const rhonda = cast.find((each) => each.name === "Rhonda Ames")!;
assert.equal(rhonda.sex, "woman");
assert.ok(rhonda.years! >= 18 && rhonda.years! < 60, `a mechanic of ${rhonda.years}`);
assert.ok(cast.find((each) => each.name === "Pete")!.years! >= 18);
assert.ok(!cast.some((each) => /^tobin\b/iu.test(each.name)));

// Somebody who never joined the party is not sent out of it; one who travels along is.
const leaving = checkStoryScript(made, {
  storyVersion: 1,
  flags: [{ id: "told", kind: "bool", initial: false }],
  events: [
    {
      id: "parting",
      when: { on: "start" },
      do: [{ dismiss: `${place("Ashford").id}-e2` }, { set: "told", value: true }],
    },
  ],
});
assert.ok(leaving.ok, JSON.stringify(leaving));
const parting = gameStoryFromMetadata({ gameStory: leaving.story }, made)!;
const left = (names: string[]) => {
  const turn = storyTurn(parting, {
    game: made,
    replies: [],
    latest: null,
    repliesBefore: 0,
    told: [],
    day: 1,
    party: names,
    player: "",
  } as unknown as StoryTurnWorld);
  return JSON.stringify(turn).includes('change=\\"remove\\"');
};
assert.equal(left([]), false);
assert.equal(left(["Tobin Reyes"]), false);
assert.equal(left(["Tobin Reyes", "Rhonda Ames"]), true);

// Round 10: a month told with a word before it is the month it begins in.
const dated = {
  calendar: WORLD_STARTER_KITS.map((each) => each.calendar).find((each) => each.months?.includes("January"))!,
};
const january = worldCalendarStartTold(dated as typeof kit, "January 1, and the harbour is empty.");
assert.notEqual(january, undefined);
assert.equal(worldCalendarStartTold(dated as typeof kit, "It is a grey January and the harbour is empty."), january);

// A reward of a bare number is that much of the game's money.
const bare = parseInventoryTagBody('action="earn" amount="200"')!;
assert.deepEqual([bare.count, bare.items], [200, ["coins"]]);

// Somebody with a title is met by their name, the way to them is told, and so is who gives the quest.
const titled: GameWorld = {
  ...game,
  edits: worldEditsSchema.parse({
    editsVersion: 1,
    addedPeople: [
      { id: `${place("Millbrook").id}-e1`, placeId: place("Millbrook").id, name: "Mr. Pettifer", role: "shopkeeper" },
      { id: `${place("Millbrook").id}-e2`, placeId: place("Millbrook").id, name: "Nell Ruddock", role: "keeper" },
      { id: `${place("Millbrook").id}-e3`, placeId: place("Millbrook").id, name: "Tom Ruddock", role: "fisher" },
    ],
  }),
};
const meeting = checkStoryScript(titled, {
  storyVersion: 1,
  quests: [
    {
      id: "returns",
      title: "The wet returns",
      summary: "Ask who lent the book.",
      main: true,
      from: `${place("Millbrook").id}-e2`,
      steps: [
        { text: "Talk to Mr. Pettifer.", done: { on: "meet", person: `${place("Millbrook").id}-e1` } },
        { text: "Go home.", done: { on: "gm" } },
      ],
    },
  ],
});
assert.ok(meeting.ok, JSON.stringify(meeting));
const asking = gameStoryFromMetadata({ gameStory: meeting.story }, titled)!;
const replies: string[] = [];
const turnAfter = (said: string) => {
  const turn = storyTurn(asking, {
    game: titled,
    replies: [...replies],
    latest: replies.at(-1) ?? null,
    repliesBefore: replies.length,
    told: [],
    day: 1,
    party: [],
    player: "",
  } as unknown as StoryTurnWorld);
  replies.push(`${turn.prepend}${said}`);
  return turn;
};
const opened = turnAfter(
  'Inside, the old man looks up. Mr. Pettifer wipes his hands. [Pettifer] [main] [neutral]: "Yes?"',
);
assert.match(
  storyQuestTripsText(asking, opened, titled, place("Ashford").id),
  /^By the map, from here: Millbrook about/u,
);
assert.match(
  storyTurnPromptText(
    asking,
    opened,
    (id) => worldCast(titled, place("Millbrook").id).find((each) => each.id === id)?.name,
  ),
  /Nell Ruddock gives the party this quest\./u,
);
assert.equal(Number(turnAfter("On it goes.").state.flags["quest-returns"]), 2);

// People the maker made live apart unless they share a family name, and nobody in the party is told as somewhere in town.
const streets = worldTown(titled, place("Millbrook").id)!;
const homeOf = (n: number) => streets.homeOf[`${place("Millbrook").id}-e${n}`];
assert.equal(homeOf(2), homeOf(3));
assert.notEqual(homeOf(1), homeOf(2));
const hours = worldTownHoursText(streets, 15, 1, ["Nell Ruddock"]);
assert.match(hours, /Mr\. Pettifer: the home of Mr\. Pettifer/u);
assert.doesNotMatch(hours, /Nell Ruddock:/u);

// Round 11: a quest that ends in a choice keeps its deadline while the choice stands open, and the deadline's ending comes.
const audience = checkStoryScript(titled, {
  storyVersion: 1,
  quests: [
    {
      id: "audience",
      title: "The audience",
      summary: "Name the poisoner.",
      main: true,
      limit: { turns: 3, do: [{ ending: "late" }] },
      steps: [{ text: "Tell the court.", done: { on: "gm" } }],
      reward: [{ choose: "whom" }],
    },
  ],
  choices: [
    {
      id: "whom",
      text: "Whom do you name?",
      options: [
        { id: "a", text: "Name Wei", if: [{ item: "Sealed Receipt", is: ">=", count: 1 }], do: [{ ending: "named" }] },
        { id: "b", text: "Name Lian", do: [{ ending: "named" }] },
      ],
    },
  ],
  endings: [
    { id: "late", title: "An Empty Seal", epilogue: "Nobody was named." },
    { id: "named", title: "Named", epilogue: "Somebody was named." },
  ],
});
assert.ok(audience.ok, JSON.stringify(audience));
const court = gameStoryFromMetadata({ gameStory: audience.story }, titled)!;
const said: string[] = [];
const courtTurn = (reply: string) => {
  const turn = storyTurn(court, {
    game: titled,
    replies: [...said],
    latest: said.at(-1) ?? null,
    repliesBefore: said.length,
    told: [],
    day: 1,
    party: [],
    player: "",
  } as unknown as StoryTurnWorld);
  said.push(turn.prepend + applyStoryTags(reply, court, titled, turn.state, turn.tripped));
  return turn;
};
courtTurn("The court waits.");
courtTurn('[story: event="quest-audience-1"] You step forward.');
const offered = courtTurn("You bow and say nothing.");
assert.match(storyTurnPromptText(court, offered), /Not open to them, .*"Name Wei"/u);
assert.equal(offered.state.ended ?? null, null);
let last = offered;
for (let n = 0; n < 4 && !last.state.ended; n++) last = courtTurn("You wait.");
assert.equal(last.state.ended, "late");

// Pay for "Player" is the player's, whatever they are called.
assert.deepEqual(resolveGameInventoryHolder("Player", { player: "Clem Dawson", members: ["Ruth"] }), {
  ok: true,
  bag: {},
});

// Round 12: the day a clock has reached starts its event, however the nights were counted.
const finale12 = checkStoryScript(titled, {
  storyVersion: 1,
  endings: [{ id: "finale", title: "Curtain", epilogue: "The curtain falls." }],
  events: [{ id: "finale", when: { on: "day", day: 22 }, do: [{ ending: "finale" }] }],
});
assert.ok(finale12.ok, JSON.stringify(finale12));
const curtain12 = gameStoryFromMetadata({ gameStory: finale12.story }, titled)!;
const on = (clock: number) =>
  storyTurn(curtain12, {
    game: titled,
    replies: ["The theater is quiet."],
    latest: "The theater is quiet.",
    repliesBefore: 1,
    told: [],
    day: 3,
    clock,
    party: [],
    player: "",
  } as unknown as StoryTurnWorld).state.ended ?? null;
assert.equal(on(21 * 1440), null);
assert.equal(on(22 * 1440 + 60), "finale");

// A festival at the harbor of a town is that town's, and a harbor has no rooms.
const harbor = { ...place("Millbrook"), id: "harbor", name: "Millbrook Harbor", parentId: place("Millbrook").id };
const festive = {
  ...titled,
  brief: {
    ...titled.brief,
    festivals: [{ name: "Harbor Night", season: "spring", day: 5, place: "Millbrook Harbor" }],
  },
  world: { ...titled.world, places: [...titled.world.places, harbor] },
} as unknown as GameWorld;
const night = (at?: string) => worldFestivalsOn(festive, 5, at).find((feast) => feast.name === "Harbor Night");
assert.equal(night(place("Millbrook").id)?.away, undefined);
assert.ok(night(place("Millbrook").id));
assert.equal(night()?.away, "Millbrook Harbor");
for (const [name, rooms] of [
  ["Millbrook Harbor", false],
  ["Harbor Inn", true],
  ["Lantern Stairs", false],
] as const)
  assert.equal(
    worldBuildingHasRooms(festive, { kind: "place", placeId: "harbor", name } as Parameters<
      typeof worldBuildingHasRooms
    >[1]),
    rooms,
    name,
  );

// Round 13: a link that takes a ship is no river to walk along, a river is, and one with a ship sails.
const nordic = WORLD_STARTER_KITS.find((each) => each.travel.some((way) => way.id === "longship"))!;
const crossing = { from: "a", to: "b", way: "longship", days: 1 };
const by = (ways: string[]) => worldLinkBy(crossing, { ways: new Set(ways), kit: nordic.travel })?.way ?? null;
assert.equal(by(["river"]), null);
assert.equal(by(["river", "longship"]), "longship");
assert.equal(
  worldLinkBy({ ...crossing, way: "river" }, { ways: new Set(["river"]), kit: nordic.travel })?.way,
  "river",
);

// What a search finds is told with the step it belongs to, and a choice waits for the check that comes with it.
const fog = checkStoryScript(titled, {
  storyVersion: 1,
  quests: [
    {
      id: "fog",
      title: "The fog",
      summary: "Find who did it.",
      main: true,
      steps: [
        { text: "Search the stairs.", done: { on: "gm" }, tell: "A cold wick and a ferrule lie there." },
        { text: "Face them.", done: { on: "gm" }, do: [{ check: "read" }] },
      ],
      reward: [{ choose: "who" }],
    },
  ],
  checks: [{ id: "read", skill: "Insight", difficulty: 15, pass: { do: [] }, fail: { do: [] } }],
  choices: [
    {
      id: "who",
      text: "Whom do you name?",
      options: [
        { id: "a", text: "The doctor", do: [] },
        { id: "b", text: "The landlady", do: [] },
      ],
    },
  ],
});
assert.ok(fog.ok, JSON.stringify(fog));
const fogStory = gameStoryFromMetadata({ gameStory: fog.story }, titled)!;
const fogSaid: string[] = [];
const fogTurn = (reply: string, mark?: string) => {
  const turn = storyTurn(fogStory, {
    game: titled,
    replies: [...fogSaid],
    latest: fogSaid.at(-1) ?? null,
    repliesBefore: fogSaid.length,
    told: [],
    day: 1,
    party: [],
    player: "",
    roll: () => ({ passed: true, said: "15" }),
  } as unknown as StoryTurnWorld);
  const tag = mark ? `[story: event="${mark}"] ` : "";
  fogSaid.push(turn.prepend + applyStoryTags(tag + reply, fogStory, titled, turn.state, turn.tripped));
  return { text: storyTurnPromptText(fogStory, turn), after: storyState(fogStory, ledgerOf(fogSaid)) };
};
fogTurn("Fog.");
assert.match(fogTurn("You search.", "quest-fog-1").text, /not to give away before: A cold wick/u);
const faced = fogTurn("You face them.", "quest-fog-2");
assert.doesNotMatch(faced.text, /A cold wick and a ferrule lie there\..*not to give away/u);
assert.deepEqual(storyChoiceShown(fogStory, faced.after), []);
const told13 = fogTurn("They flinch.");
assert.match(told13.text, /rolled the Insight check/u);
assert.deepEqual(storyChoiceShown(fogStory, told13.after), ["The doctor", "The landlady"]);
assert.equal(storyChoiceQuestion(fogStory, told13.after), "Whom do you name?");

// A settlement its maker left empty has no work or orders; one with somebody in it does.
const lonely = { ...titled, edits: { ...titled.edits, onlyMade: true as const } } as GameWorld;
const other = lonely.world.places.find((each) => each.rank !== undefined && each.name !== "Millbrook")!;
assert.equal(worldTownWork(lonely, other.id, 1), null);
assert.ok(worldTownWork(lonely, place("Millbrook").id, 1));
assert.ok(worldTownWork(titled, other.id, 1));

// Round 14: who somebody is by a maker's words, and names in a setting's own sound.
const people14 = (added: Array<Record<string, string>>) => {
  const edited = {
    ...titled,
    edits: {
      editsVersion: 1,
      addedPeople: added.map((each, n) => ({
        id: `${place("Millbrook").id}-e${n + 1}`,
        placeId: place("Millbrook").id,
        ...each,
      })),
    },
  } as unknown as GameWorld;
  return worldCast(edited, place("Millbrook").id)
    .slice(-added.length)
    .map((each) => each.sex);
};
assert.deepEqual(
  people14([
    { name: "Xo Pruitt", role: "night janitor", manner: "Talks of his wife and never finishes a sentence." },
    { name: "Xo Hale", role: "keeper", secret: "She drove past the night he vanished. He waved." },
    { name: "Umm Salma", role: "spice merchant" },
    { name: "Walt Pruitt", role: "night janitor" },
  ]),
  ["man", "woman", "woman", "man"],
);
const names14 = (id: string) => worldSpareNames(WORLD_STARTER_KITS.find((each) => each.id === id)!).given;
assert.ok(names14("arabian_nights").includes("Layla") && names14("norse_saga").includes("Sigrid"));

// Round 15: a settlement its maker calls abandoned stands empty, whoever generated the rest.
const fallen = {
  ...titled,
  edits: undefined,
  world: {
    ...titled.world,
    places: titled.world.places.map((each) =>
      each.name === "Millbrook" ? { ...each, abandoned: true as const } : each,
    ),
  },
} as unknown as GameWorld;
assert.ok(worldNobodyLives(fallen, place("Millbrook").id));
assert.deepEqual(worldCast(fallen, place("Millbrook").id), []);
assert.ok(!worldNobodyLives(fallen, place("Ashford").id) && worldCast(fallen, place("Ashford").id).length > 0);

// A meeting announced for later isn't one; somebody who says where they will wait is there.
const metBy = (reply: string) => {
  const met = checkStoryScript(titled, {
    storyVersion: 1,
    quests: [
      {
        id: "duel",
        title: "The duel",
        summary: "Tom Ruddock has called somebody out.",
        main: true,
        begins: { on: "start" },
        steps: [
          { text: "Meet Tom Ruddock.", done: { on: "meet", person: `${place("Millbrook").id}-e3` } },
          { text: "Talk it over.", done: { on: "meet", person: `${place("Millbrook").id}-e2` } },
        ],
      },
    ],
  });
  assert.ok(met.ok, JSON.stringify(met));
  const story = gameStoryFromMetadata({ gameStory: met.story }, titled)!;
  const said: string[] = [];
  const turnOf = (next: string) => {
    const turn = storyTurn(story, {
      game: titled,
      replies: [...said],
      latest: said.at(-1) ?? null,
      repliesBefore: said.length,
      told: [],
      day: 1,
      party: [],
      player: "",
    } as unknown as StoryTurnWorld);
    said.push(`${turn.prepend}${next}`);
    return turn.state;
  };
  turnOf(reply);
  const state = turnOf("It goes on.");
  return Number(state.flags["quest-duel"]) > 1;
};
assert.equal(metBy("The notice reads: Tom Ruddock will wait at the bridge, seven days hence."), false);
assert.equal(metBy("Tom Ruddock looks up from his nets and nods to you."), true);
assert.equal(metBy('"I will wait here," says Tom Ruddock, and sits down on the wall.'), true);

// Lands of the past keep their own feasts and have no portals.
for (const id of ["feudal_japan", "joseon_korea"]) {
  const land = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === id)!);
  assert.ok(land.ok);
  const there = { ...titled, kit: land.kit, edits: undefined } as unknown as GameWorld;
  assert.equal(worldWaystoneWords(there), null);
  assert.ok(Array.from({ length: 360 }, (_, day) => worldFestivalsOn(there, day + 1)).flat().length > 0);
}

// Round 17: going up to somebody is meeting them, and a fight that was lost is begun again where the party comes back to it.
const riverside = { ...titled, world: { ...titled.world, startId: place("Millbrook").id } } as GameWorld;
const upstream = titled;
const bridge = { ruddock: `${place("Millbrook").id}-e3` };
const brawl = checkStoryScript(riverside, {
  storyVersion: 1,
  fights: [{ id: "brawl", name: "Ruddock's men", creatures: [{ creature: "Bandit", count: 2 }] }],
  quests: [
    {
      id: "toll",
      title: "The toll",
      summary: "Get past Ruddock.",
      main: true,
      begins: { on: "start" },
      steps: [
        { text: "Beat Ruddock's men.", done: { on: "fight", outcome: "victory", fight: "brawl" } },
        { text: "Go home.", done: { on: "gm" } },
      ],
    },
  ],
  events: [{ id: "ambush", when: { on: "meet", person: bridge.ruddock }, do: [{ fight: "brawl" }] }],
});
assert.ok(brawl.ok, JSON.stringify(brawl));
const brawlStory = gameStoryFromMetadata({ gameStory: brawl.story }, riverside)!;
const brawlSaid: string[] = [];
const brawlTurn = (player: string, fight?: "defeat" | "victory", game = riverside) => {
  const turn = storyTurn(brawlStory, {
    game,
    replies: [...brawlSaid],
    latest: brawlSaid.at(-1) ?? null,
    repliesBefore: brawlSaid.length,
    told: [],
    day: 1,
    party: [],
    player,
    ...(fight ? { fight } : {}),
  } as unknown as StoryTurnWorld);
  brawlSaid.push(turn.prepend + applyStoryTags("It goes on.", brawlStory, game, turn.state, turn.tripped));
  return turn.tripped.includes("ambush");
};
brawlTurn("");
assert.equal(brawlTurn("I look at the river."), false);
// (words for somebody in another town are no meeting)
assert.equal(brawlTurn("I go up to Tom Ruddock.", undefined, upstream), false);
assert.equal(brawlTurn("I go up to Tom Ruddock."), true);
brawlTurn("", "defeat");
assert.equal(brawlTurn("I rest."), false);
assert.equal(brawlTurn("I go up to Tom Ruddock."), true);
brawlTurn("", "victory");
assert.equal(brawlTurn("I go up to Tom Ruddock."), false);

// Round 19: a tomb out in the land is not at the oasis it belongs to; money is taken as well as given; a twist told with a
// choice comes before it; the story's reward is paid once.
const oasis = titled.world.places.find((each) => each.rank !== undefined)!;
const far = { x: (oasis.at.x + 6) % titled.world.width, y: oasis.at.y };
const tomb = {
  ...oasis,
  id: "e77",
  name: "Tomb of Ashet",
  parentId: oasis.id,
  at: far,
  rank: undefined,
  size: undefined,
};
const desert = {
  ...titled,
  world: { ...titled.world, places: [...titled.world.places, tomb] },
} as unknown as GameWorld;
const expedition = checkStoryScript(desert, {
  storyVersion: 1,
  twists: [{ id: "queen", truth: "The queen was never dead." }],
  choices: [
    {
      id: "crown",
      text: "What of the crown?",
      options: [
        { id: "a", text: "Seal it" },
        { id: "b", text: "Sell it" },
      ],
    },
  ],
  events: [
    { id: "water", when: { on: "arrive", place: oasis.id }, do: [{ tell: "The camel drinks." }] },
    { id: "hired", when: { on: "arrive", place: "e77" }, do: [{ earn: { amount: "-30 silver" } }] },
    { id: "truth", when: { on: "turn", turn: 40 }, gm: true, do: [{ reveal: "queen" }, { choose: "crown" }] },
    { id: "plain", when: { on: "turn", turn: 40 }, gm: true, do: [{ choose: "crown" }] },
  ],
});
assert.ok(expedition.ok, JSON.stringify(expedition));
assert.equal(storyCapabilityMinor(expedition.story), 980);
const dig = gameStoryFromMetadata({ gameStory: expedition.story }, desert)!;
const dug = storyTurn(dig, {
  game: desert,
  replies: ['[place: name="Tomb of Ashet" result="ok"] Dust.'],
  latest: '[place: name="Tomb of Ashet" result="ok"] Dust.',
  repliesBefore: 1,
  told: [],
  day: 1,
  party: [],
  player: "",
} as unknown as StoryTurnWorld);
assert.deepEqual(dug.tripped, ["hired"]);
assert.match(dug.prepend, /action="pay" amount="30 silver"/u);
const waits = (id: string) => {
  const state = storyState(dig, []);
  return storyChoiceWaits(dig, applyStoryTags(`She smiles. [story: event="${id}"]`, dig, desert, state, []));
};
assert.equal(waits("truth"), true);
assert.equal(waits("plain"), false);
const paid = '[inventory: action="earn" amount="40 silver"]';
assert.equal(withoutGiftsAgain(`Here. [inventory: action="earn" item="silver" count="40"]`, paid).trim(), "Here.");
assert.match(withoutGiftsAgain(`Here. [inventory: action="earn" amount="5 silver"]`, paid), /5 silver/u);

// Round 20: a past night is not the hour the opening begins at.
assert.equal(storyOpeningClock("Nobody has spoken of the night the royal bell was lost."), null);

// Before a quest begins, the Game Master knows who offers it and what it asks.
const bellQuest = checkStoryScript(made, {
  storyVersion: 1,
  quests: [
    {
      id: "bell",
      title: "The Drowned Bell",
      summary: "Bring the bell up from the keep.",
      from: josie.id,
      begins: { on: "gm" },
      steps: [{ text: "Find the bell.", done: { on: "gm" } }],
    },
  ],
});
assert.ok(bellQuest.ok, JSON.stringify(bellQuest));
const asksFor = storyScriptPromptText(gameStoryFromMetadata({ gameStory: bellQuest.story }, made)!, (id) =>
  id === josie.id ? "Josie" : undefined,
);
assert.match(asksFor, /Josie offers this quest\. What it asks: .*Bring the bell up/u);

// Cabs stay on their land; where water lies between two places a ferry goes.
const water = worldGroundLooks(game).indexOf("sea");
const island = {
  ...game,
  kit: { ...kit, scale: "town" as const },
  world: { ...game.world, ground: [...game.world.ground].map(() => water.toString(36)).join("") },
} as GameWorld;
assert.ok(water >= 0);
const rides = worldTransportLines(island);
const ferry = rides.find((each) => each.id === "ferry")!;
const [ash, mill] = [place("Ashford").id, place("Millbrook").id];
assert.ok(worldTransportTrip(island, ferry, ash, mill));
const cab = rides.find((each) => each.id === "taxi");
if (cab) assert.equal(worldTransportTrip(island, cab, ash, mill), null);

// A circus is tents and wagons, and a town called after one is not.
assert.equal(worldCampOf("Cirque Lumière"), "circus");
assert.equal(worldCampOf("Millbrook"), undefined);
assert.equal(worldTentKind("The Big Top"), "bigtop");
assert.equal(worldTentKind("The Ticket Booth"), "booth");
assert.equal(worldTentKind("Old Mill"), undefined);

// Beside a mill with the village twice as far off, the party is at the mill.
const spots = [
  { id: "village", at: { x: 10, y: 10 }, rank: 0 },
  { id: "mill", at: { x: 11.4, y: 10 } },
];
const nearest = (x: number) => worldPlaceNearest(spots, { x, y: 10.7 })?.id;
assert.deepEqual([nearest(11.4), nearest(10.6)], ["mill", "village"]);

// Round 21: a player a group names is nobody to meet, and an age written in words is the age.
const school: GameWorld = (() => {
  const inputs = {
    kit,
    ...stored,
    edits: worldEditsSchema.parse({
      editsVersion: 1,
      player: { name: "Tobin Reyes" },
      addedPeople: [
        {
          id: `${place("Ashford").id}-e1`,
          placeId: place("Ashford").id,
          name: "Juno Park",
          role: "student",
          look: "Girl of sixteen with short black hair",
        },
      ],
    }),
  };
  return { ...inputs, world: compileGameWorld(inputs) };
})();
assert.equal(worldCast(school, place("Ashford").id).find((each) => each.name === "Juno Park")!.years, 16);

// Somebody stood only at night hours on a hand-made map is nowhere by day.
const ghostId = `${place("Ashford").id}-e1`;
const haunted = {
  ...school,
  edits: {
    ...school.edits,
    maps: [{ spots: [{ x: 1, y: 1, people: [ghostId], from: 23, to: 4 }] }],
  },
} as unknown as GameWorld;
assert.deepEqual(worldPersonHours(haunted, ghostId), [[23, 4]]);
assert.deepEqual(
  [22, 23, 3, 4].map((hour) => worldInHours([[23, 4]], hour)),
  [false, true, true, false],
);
assert.equal(worldPersonHours(school, ghostId), null);

// Coins in a setting's own money are said as people say them.
assert.equal(coinsNamed("dollar"), "dollars");

// Powers make a channeler, not a blade.
assert.equal(marinaraArchetypeInText("A student with telekinetic powers"), "channeler");

// A kit without feuds still lets the story's own fights happen.
assert.match(worldKitPromptText(kit), /The exception is what the story of this world brings itself|world changes/u);

// A mastiff in a setting whose hounds have other names is a hound.
const dog = placedFoesDanger("modern_supernatural", [{ creature: "Mastiff", count: 1, level: 2 }]);
assert.match(dog!.closest![0]!.as, /Stray/u);

// Round 22: "Slay Brontes" waits for the Brontes its maker put on the map, not for the harpies before him.
const cave = {
  ...game,
  edits: {
    ...game.edits,
    maps: [{ place: house.id, foes: [{ id: "f1", creature: "Cyclops", name: "Brontes the Cyclops", x: 2, y: 2 }] }],
  },
} as unknown as GameWorld;
const slayChecked = checkStoryScript(game, {
  storyVersion: 1,
  quests: [
    {
      id: "slay",
      title: "The cave",
      summary: "Brontes takes people.",
      main: true,
      begins: { on: "start" },
      steps: [{ text: "Slay Brontes in his cave.", done: { on: "fight", outcome: "victory" } }],
    },
  ],
});
assert.ok(slayChecked.ok, JSON.stringify(slayChecked));
const slay = gameStoryFromMetadata({ gameStory: slayChecked.story }, game)!;
const slain = (defeated: string) =>
  storyObjectives(
    slay,
    storyTurn(slay, {
      game: cave,
      replies: ["They go in."],
      latest: "They go in.",
      repliesBefore: 1,
      told: [],
      day: 1,
      party: [],
      fight: "victory",
      player: `[combat_result]\nDefeated: ${defeated}`,
    } as unknown as StoryTurnWorld).state,
  )[0]!.done;
assert.equal(slain("Harpy A, Harpy B"), false);
assert.equal(slain("Brontes the Cyclops"), true);

// A creature of myth is itself in a setting that has no name for it; a "Giant Rat" and a "Troll Hunter" are not.
const cyclops = placedFoesDanger("high_fantasy", [{ creature: "Cyclops", count: 1, level: 4 }]);
assert.deepEqual(cyclops!.closest, [{ creature: "Cyclops", own: true, as: "Hill Lout" }]);
assert.equal(marinaraMythCreature("Brontes, the cyclops", "high_fantasy")?.name, "Cyclops");
for (const name of ["Giant Rat", "Troll Hunter", "Dragon Priest"])
  assert.equal(marinaraMythCreature(name, "high_fantasy"), undefined, name);

// A monk's habit is a robe, and a boy of fifteen has no beard or bald head.
assert.match(JSON.stringify(figureLook("Stooped old monk in a black habit", false)), /robe/u);

// Two islands with the sea between them are two islands.
const isles = WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!;
const premise = { premise: "Two island settlements with sea between them.", places: [] } as never;
assert.equal(worldOfIslands(isles, premise), true);
assert.equal(worldOfIslands(isles, null), false);
