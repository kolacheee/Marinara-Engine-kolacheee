/**
 * Quests as a maker writes them: a questline runs in order, a companion's quest waits for the companion, a reward comes
 * with the last step, a quest can fail, and one that could never be done is refused in the quest's own words.
 */
import assert from "node:assert/strict";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  gameStoryFromMetadata,
  gameStoryWritten,
  parseWorldKit,
  readToldLedger,
  storyCapabilityMinor,
  storyObjectives,
  storyTurn,
  storyTurnPromptText,
  applyStoryTags,
  worldCast,
  type GameWorld,
  type StoryScriptInput,
  type StoryTurnWorld,
} from "../../../packages/shared/src/index.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const layer = kit.layers.find((each) => each.settlements)!.id;
const brief = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "A river kingdom",
  places: [
    { name: "Ashford", layer, size: kit.sizes.at(-1)!.id, tags: [], start: true },
    { name: "Millbrook", layer, size: kit.sizes[0]!.id, tags: [] },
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
const millbrook = game.world.places.find((place) => place.name === "Millbrook")!.id;
const friend = worldCast(game, game.world.places.find((place) => place.name === "Ashford")!.id).find(
  (person) => person.named,
)!;

const input: StoryScriptInput = {
  storyVersion: 1,
  flags: [{ id: "late", kind: "bool", initial: false }],
  quests: [
    {
      id: "bell",
      title: "The silent bell",
      summary: "Millbrook's bell has stopped, and nobody will say why.",
      main: true,
      steps: [
        { text: "Go to Millbrook.", done: { on: "arrive", place: millbrook } },
        { text: "Find out who took the clapper.", done: { on: "gm" }, tell: "The miller owns up to it." },
      ],
      reward: [{ give: { item: "Bronze clapper", summary: "Heavier than it looks" } }],
    },
    {
      id: "ring",
      title: "Ring it again",
      summary: "Hang the clapper where it belongs.",
      main: true,
      after: ["bell"],
      steps: [{ text: "Hang the clapper.", done: { on: "gm" } }],
      fails: [{ on: { on: "flags" }, if: [{ flag: "late", is: "=", value: true }] }],
    },
    {
      id: "friend",
      title: "An old debt",
      summary: "A friend has a debt to settle.",
      companion: friend.id,
      begins: { on: "start" },
      steps: [{ text: "Hear it out.", done: { on: "gm" } }],
    },
  ],
};
const checked = checkStoryScript(game, input);
assert.ok(checked.ok, JSON.stringify(checked));
assert.equal(storyCapabilityMinor(checked.story), 887);
// Kept as written, played as flags and events.
const meta = { gameStory: checked.story };
assert.equal(gameStoryWritten(meta, game)!.quests.length, 3);
const story = gameStoryFromMetadata(meta, game)!;
assert.equal(story.quests.length, 0);

const replies: string[] = [];
let party: string[] = [];
const turn = (told: StoryTurnWorld["told"] = []) =>
  storyTurn(story, {
    game,
    replies,
    latest: replies.at(-1) ?? null,
    repliesBefore: replies.length,
    told,
    day: 1,
    party,
  } as StoryTurnWorld);
/** The turn is played, and the Game Master's reply after it says `text`. */
const play = (text: string, told: StoryTurnWorld["told"] = []) => {
  const now = turn(told);
  replies.push(now.prepend + applyStoryTags(text, story, game, now.state, now.tripped));
  return now;
};
const log = (now: ReturnType<typeof turn>) =>
  storyObjectives(story, now.state).map((quest) => [quest.title, quest.text, quest.done]);

const first = play("The road is long.");
assert.deepEqual(log(first), [["The silent bell", "Go to Millbrook.", false]]);
assert.match(storyTurnPromptText(story, first), /Main quest "The silent bell"/u);
assert.doesNotMatch(storyTurnPromptText(story, first), /quest-bell = /u);

const there = play('They look around. [story: event="quest-bell-2"]', [{ at: "Millbrook" }] as never);
assert.deepEqual(log(there), [["The silent bell", "Find out who took the clapper.", false]]);

const after = play("The bell tower waits.");
assert.deepEqual(log(after), [
  ["The silent bell", "Millbrook's bell has stopped, and nobody will say why.", true],
  ["Ring it again", "Hang the clapper.", false],
]);
assert.ok(after.tells.some((tell) => tell.includes("miller owns up")));

// The companion's quest begins once they travel with the party.
party = [friend.name];
assert.ok(log(play("They walk on.")).some(([title]) => title === "An old debt"));

// Who starts with the party: always, or as the player kept them when setting the game up.
const starts = (companions: StoryScriptInput["companions"], gameStartCompanions?: string[]) =>
  gameStoryFromMetadata({ gameStory: { storyVersion: 1, companions }, gameStartCompanions }, game)!.events.flatMap(
    (event) => event.do.flatMap((action) => ("recruit" in action ? [action.recruit] : [])),
  );
assert.deepEqual(starts([{ person: friend.id }], []), [friend.id]);
assert.deepEqual(starts([{ person: friend.id, optional: true }]), [friend.id]);
assert.deepEqual(starts([{ person: friend.id, optional: true }], []), []);

const issuesOf = (quests: StoryScriptInput["quests"]) => {
  const result = checkStoryScript(game, { storyVersion: 1, quests });
  return result.ok ? [] : result.issues;
};
const step = { text: "Do it.", done: { on: "gm" as const } };
const plain = { title: "One", summary: "A thing.", steps: [step] };
assert.deepEqual(
  issuesOf([
    { ...plain, id: "one", after: ["two"] },
    { ...plain, id: "two", after: ["one"] },
  ]),
  ['Quest "one": it waits for itself.', 'Quest "two": it waits for itself.'],
);
assert.deepEqual(issuesOf([{ ...plain, id: "one", after: ["none"] }]), ['Quest "one": no quest "none" to come after.']);
assert.deepEqual(issuesOf([{ ...plain, id: "one", steps: [{ text: "Go.", done: { on: "arrive", place: "p999" } }] }]), [
  'Quest "one", step 1: no place "p999" in this world.',
]);
assert.deepEqual(issuesOf([{ ...plain, id: "one", steps: [{ text: "Wait.", done: { on: "flags" } }] }]), [
  'Quest "one", step 1: nothing says when it is done.',
]);

// Setup is told the story is written, by its quests, so the Game Master plots no second one beside it.
{
  const { setupStoryPromptText } = await import("../../../packages/server/src/services/game/gm-prompts.js");
  const told = setupStoryPromptText(game, story);
  assert.match(told, /^<written_story>/);
  for (const quest of gameStoryWritten(meta, game)!.quests) assert.ok(told.includes(quest.title), quest.title);
  assert.equal(setupStoryPromptText(game, null), "");
}

// What the story hands over is not handed over again by the Game Master under another name.
{
  const { withoutGiftsAgain } = await import("../../../packages/server/src/services/game/story-gifts.js");
  const given = '[inventory: action="add" item="Cowl Talisman" result="ok"]';
  const rope = '[inventory: action="add" item="rope"]';
  assert.equal(withoutGiftsAgain(`Here.[inventory: action="add" item="the talisman"]${rope}`, given), `Here.${rope}`);
  assert.equal(withoutGiftsAgain(rope, ""), rope);
}

// Somebody only talked of has not been met: they have to speak, or stand in the telling itself.
{
  const meeting = checkStoryScript(game, {
    storyVersion: 1,
    events: [{ id: "hello", when: { on: "meet", person: friend.id }, do: [{ tell: "They nod." }] }],
  });
  assert.ok(meeting.ok);
  const met = (reply: string) =>
    storyTurn(meeting.story, {
      game,
      replies: [reply],
      latest: reply,
      repliesBefore: 1,
      told: [],
      day: 1,
      party: [],
    } as StoryTurnWorld).tells.length > 0;
  assert.equal(met(`[Guard] [main] [neutral]: "${friend.name} keeps the lantern. Come on."`), false);
  for (const told of [
    `Word in the lane is that ${friend.name} has not yet come down from the mill.`,
    `The cook asks about ${friend.name}.`,
    `A letter from ${friend.name} lies on the desk.`,
  ])
    assert.equal(met(told), false, told);
  assert.equal(met(`${friend.name} waits for you at the gate.`), true);
  assert.equal(met(`${friend.name} looks up from the bench.`), true);
  assert.equal(met(`[${friend.name}] [main] [neutral]: "You're late."`), true);
}
console.log("Story quest regressions passed.");

// A place gone into and left again before the next reply has been entered (Sonnet builder playtest, 2027-01-01).
{
  const passing = checkStoryScript(game, {
    storyVersion: 1,
    events: [{ id: "bell", when: { on: "arrive", place: millbrook }, do: [{ tell: "The bell is silent." }] }],
  });
  assert.ok(passing.ok);
  const told = (tags: string) =>
    storyTurn(passing.story, {
      game,
      replies: ["The road."],
      latest: "The road.",
      repliesBefore: 1,
      told: readToldLedger(tags),
      day: 1,
      party: [],
    } as unknown as StoryTurnWorld).tells.length;
  assert.equal(told('[place: name="Millbrook"][place: name="Ashford"]'), 1);
  assert.equal(told('[place: name="Ashford"]'), 0);
}
