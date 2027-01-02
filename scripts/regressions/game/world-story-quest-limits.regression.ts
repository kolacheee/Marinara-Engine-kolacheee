/**
 * A quest's time limits and what its beginning, steps and failing bring (Capability API 1.887):
 *
 *   - A limit counts from when the quest begins, or from when its step is the one to do, in hours of the game's clock
 *     or in the Game Master's replies; a step done on the turn its time is up still counts.
 *   - Whichever way it fails, `onFail` happens with that way's own `do`; a quest after a lost one begins then.
 *   - The player and the Game Master are shown what is left, and a regenerated reply finds the same turn.
 */
import assert from "node:assert/strict";

import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readStoryLedger,
  storyAsPlayed,
  storyCapabilityMinor,
  storyObjectives,
  storyPaceNotice,
  storyQuestTripsText,
  storyState,
  storyTurn,
  storyTurnPromptText,
  type GameWorld,
  type StoryScriptInput,
} from "../../../packages/shared/src/index.js";
import { gameLimitClock, gameStoryClock } from "../../../packages/server/src/services/game/time.service.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const layer = kit.layers.find((each) => each.settlements)!.id;
const checked = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "A river kingdom",
  places: [
    { name: "Ashford", layer, size: kit.sizes.at(-1)!.id, tags: [] },
    { name: "Millbrook", layer, size: kit.sizes[0]!.id, tags: [] },
  ],
  groups: [{ name: "The Red Hand", kind: kit.groupKinds[0]!.id, seat: "Ashford" }],
  peopleNames: kit.cultures.map((culture) => ({
    culture: culture.id,
    given: ["Ama", "Tobin", "Hesk", "Mira", "Elara", "Oswin", "Bryn", "Cato", "Tamsin", "Wren", "Edda", "Fenn"],
    family: ["Arnwald", "Fennick", "Holt", "Marrow", "Voss", "Drey", "Callow"],
  })),
});
assert.ok(checked.ok, JSON.stringify(checked));
const inputs = {
  kit,
  seed: 31,
  generatorVersion: WORLD_GENERATOR_VERSION,
  grounding: "expand" as const,
  brief: checked.brief,
};
const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
const start = game.world.places.find((place) => place.id === game.world.startId)!;
const away = game.world.places.find((place) => ["Ashford", "Millbrook"].includes(place.name) && place.id !== start.id)!;

type Quest = NonNullable<StoryScriptInput["quests"]>[number];
const HOUR = 60;
// A game that has saved no time yet still has a clock: its first limit was begun without one and never ran out.
assert.equal(typeof gameStoryClock(undefined), "number");

/** A game played reply by reply: each turn's clock, and what the Game Master wrote after the Engine's own part. */
function play(quests: Quest[]) {
  const read = checkStoryScript(game, {
    storyVersion: 1,
    quests,
    flags: [{ id: "lost", kind: "number", initial: 0 }],
  });
  assert.ok(read.ok, JSON.stringify(read));
  const story = storyAsPlayed(read.story);
  const replies: string[] = [];
  const next = (clock: number | undefined, said = "On it goes.") => {
    const world = {
      game,
      repliesBefore: replies.length,
      latest: replies.at(-1) ?? null,
      told: [],
      day: 0,
      fight: null,
      ...(clock === undefined ? {} : { clock }),
    };
    const turn = storyTurn(story, { ...world, replies: [...replies] });
    assert.deepEqual(storyTurn(story, { ...world, replies: [...replies] }), turn, "the same reply finds the same turn");
    // What the reply records is what the turn said.
    assert.deepEqual(storyState(story, readStoryLedger([...replies, turn.prepend])), turn.state);
    replies.push(`${turn.prepend}${said}`);
    return turn;
  };
  const log = (clock?: number) =>
    storyObjectives(story, storyState(story, readStoryLedger(replies)), {
      turn: replies.length + 1,
      ...(clock === undefined ? {} : { clock }),
    });
  return { story, next, log, written: read.story };
}

const bell: Quest = {
  id: "bell",
  title: "The drowned bell",
  summary: "Raise the bell before the flood.",
  onBegin: [{ tell: "Rain starts." }],
  limit: { hours: 48, tell: "The river takes the bell.", do: [{ add: "lost", amount: 10 }] },
  steps: [
    { text: "Reach the town.", done: { on: "arrive", place: away.id }, do: [{ tell: "The ferryman waves." }] },
    { text: "Raise it.", done: { on: "gm" }, limit: { turns: 2 } },
  ],
  onFail: [{ add: "lost", amount: 1 }],
};
const after: Quest = {
  id: "after",
  title: "After the flood",
  summary: "Help those who lost their homes.",
  after: [{ quest: "bell", is: "failed" }],
  steps: [{ text: "Find them shelter.", done: { on: "gm" } }],
};

// ── A quest that begins before the game has a time: all of it is left, counted from the first hour the game has (a story
// that opens in the evening, Sonnet builder playtest, 2027-01-01) ──
{
  assert.equal(gameLimitClock(undefined, {}), undefined);
  assert.equal(gameLimitClock(undefined, { edits: { begins: { hour: 17 } } }), (24 + 17) * HOUR);
  const { next, log } = play([bell]);
  next(undefined);
  assert.deepEqual(log(500)[0]!.left, { minutes: 48 * HOUR });
  next(500);
  assert.deepEqual(log(500 + 8 * HOUR)[0]!.left, { minutes: 40 * HOUR });
  assert.deepEqual(next(500 + 48 * HOUR).tripped, ["quest-bell-late"]);
}

// ── The whole quest's time, on the game's clock ──
{
  const { next, log, written } = play([bell, after]);
  assert.equal(storyCapabilityMinor(written), 887);
  const begun = next(100);
  assert.deepEqual(begun.tripped, ["quest-bell-begins"]);
  assert.ok(begun.tells.some((tell) => tell.includes("The party has 2 days for all of it")));
  assert.ok(begun.tells.includes("Rain starts."), "what it brings as it begins");
  assert.match(begun.prepend, /\[story: lasts="quest-bell-late" since="100" turn="1" by="engine" result="ok"\]/);
  assert.deepEqual(log(100)[0]!.left, { minutes: 48 * HOUR });
  const later = next(100 + 40 * HOUR);
  assert.deepEqual(later.tripped, []);
  assert.deepEqual(log(100 + 40 * HOUR)[0]!.left, { minutes: 8 * HOUR });
  const turn = next(100 + 41 * HOUR);
  assert.match(storyTurnPromptText(play([bell]).story, turn), /Time left: 7 hours\./);
  assert.deepEqual(next(99 + 48 * HOUR).tripped, [], "a minute short");
  const lost = next(100 + 48 * HOUR);
  assert.deepEqual(lost.tripped, ["quest-bell-late", "quest-after-begins"], "lost, and what comes after it begins");
  assert.equal(lost.state.flags.lost, 11, "the limit's own and the quest's");
  assert.ok(lost.tells.some((tell) => tell.startsWith("Time is up") && tell.includes("The river takes the bell.")));
  assert.equal(lost.state.lasting, undefined, "nothing is counted any more");
  // Lost for good: the Game Master is reminded of it on the turns after (Sonnet builder playtest, 2026-12-31).
  const said = storyTurnPromptText(play([bell]).story, next(200 + 48 * HOUR));
  assert.match(said, /Quests that are over\.[^\n]*\n- "The drowned bell": lost\. .*The river takes the bell\./);
  const [first, second] = log(200 + 48 * HOUR);
  assert.equal(first!.failed, true);
  assert.equal(first!.late, true);
  assert.equal(first!.left, undefined);
  assert.equal(second!.title, "After the flood");
}

// ── A step's own time, in replies, from when it is the step to do ──
{
  const { next, log } = play([bell, after]);
  next(0);
  next(10, `[place: name="${away.name}" result="ok"] There.`);
  const there = next(20);
  assert.deepEqual(there.tripped, ["quest-bell-1"]);
  assert.ok(there.tells.includes("The ferryman waves."), "what the step brings");
  assert.deepEqual(log(20)[0]!.left, { minutes: 48 * HOUR - 20, turns: 2 });
  assert.deepEqual(next(30).tripped, []);
  assert.deepEqual(log(30)[0]!.left, { minutes: 48 * HOUR - 30, turns: 1 });
  // Done in the last reply it had: it counts, though its time is up as the next begins.
  next(40, `[story: event="quest-bell-2" set="quest-bell=3" result="ok"] It rises.`);
  assert.deepEqual(next(50).tripped, []);
  assert.equal(log(50)[0]!.done, true);

  const slow = play([bell, after]);
  slow.next(0);
  slow.next(10, `[place: name="${away.name}" result="ok"] There.`);
  slow.next(20);
  slow.next(30);
  slow.next(40);
  const late = slow.next(50);
  assert.deepEqual(late.tripped, ["quest-bell-late-2", "quest-after-begins"]);
  assert.equal(late.state.flags.lost, 1, "the quest's own only");
}

// ── Done on the very turn its time is up ──
{
  const { next } = play([{ ...bell, steps: [bell.steps[0]!] }]);
  next(0);
  next(10, `[place: name="${away.name}" result="ok"] There.`);
  assert.deepEqual(next(48 * HOUR).tripped, ["quest-bell-1"]);
}

// ── More than one way to fail, and a quest after one that is over either way ──
{
  const either = { ...after, after: [{ quest: "bell", is: "over" as const }] };
  const ways: Quest = {
    ...bell,
    limit: undefined,
    fails: [
      { on: { on: "arrive", place: away.id }, tell: "Too far.", do: [{ add: "lost", amount: 5 }] },
      { on: { on: "turn", turn: 3 } },
    ],
    steps: [bell.steps[1]!],
  };
  const { next, story } = play([ways, either]);
  next(0);
  next(0);
  const lost = next(0);
  assert.deepEqual(lost.tripped, ["quest-bell-fails-2", "quest-after-begins"]);
  assert.equal(lost.state.flags.lost, 1);
  assert.ok(story.events.some((event) => event.id === "quest-bell-fails"));

  const won = play([ways, either]);
  won.next(0, `[story: event="quest-bell-1" set="quest-bell=2" result="ok"] It rises.`);
  assert.deepEqual(won.next(0).tripped, ["quest-after-begins"]);
}

// ── A clock the game does not have holds nobody to hours ──
{
  const { next, log } = play([bell]);
  next(undefined);
  assert.equal(log()[0]!.left, undefined);
  for (let n = 0; n < 5; n++) assert.deepEqual(next(undefined).tripped, []);
}

// ── An event of the script's own, again and again ──
{
  const read = checkStoryScript(game, {
    storyVersion: 1,
    flags: [{ id: "tide", kind: "number", initial: 0 }],
    events: [{ id: "tide", when: { on: "lasts", hours: 6 }, repeat: true, do: [{ add: "tide", amount: 1 }] }],
  });
  assert.ok(read.ok);
  const replies: string[] = [];
  const at = (clock: number) => {
    const turn = storyTurn(read.story, {
      game,
      replies: [...replies],
      repliesBefore: replies.length,
      latest: replies.at(-1) ?? null,
      told: [],
      day: 0,
      fight: null,
      clock,
    });
    replies.push(`${turn.prepend}On.`);
    return turn.state.flags.tide;
  };
  assert.deepEqual([0, 5 * HOUR, 6 * HOUR, 11 * HOUR, 12 * HOUR].map(at), [0, 0, 1, 1, 2]);
}

// ── What does not fit is refused, in the quest's own words ──
{
  const refused = (quests: unknown[]) => {
    const read = checkStoryScript(game, { storyVersion: 1, quests });
    assert.ok(!read.ok);
    return read.issues.join("\n");
  };
  assert.match(
    refused([{ ...bell, onFail: undefined, limit: { hours: 1, do: [{ fight: "none" }] } }]),
    /Quest "bell", its time running out: no fight/,
  );
  assert.match(
    refused([{ ...bell, onFail: undefined, limit: undefined, fails: [{ on: { on: "flags" } }] }]),
    /way to fail 1: nothing says/,
  );
  assert.match(refused([{ ...after, after: [{ quest: "after", is: "failed" }] }]), /waits for itself/);
  refused([{ ...bell, limit: { hours: 1, turns: 1 } }]);
}

// ── What the Game Master is told so a quest moves on: how far it is, what the Engine itself gives, and that nothing new
// stands in the way of a party that got nowhere for several replies (live playtest, 2026-12-31) ──
{
  const { story, next } = play([
    {
      id: "book",
      title: "The survey",
      summary: "Bring the survey back.",
      steps: [
        { text: "Look around.", done: { on: "gm" } },
        { text: "Reach the town.", done: { on: "arrive", place: away.id } },
      ],
      reward: [{ give: { item: "Old survey" } }],
    },
  ]);
  const replies: string[] = [];
  const reply = (clock: number, said?: string) => {
    const turn = next(clock, said);
    replies.push(`${turn.prepend}${said ?? ""}`);
    return turn;
  };
  const first = reply(100);
  assert.match(storyTurnPromptText(story, first), /Engine itself puts "Old survey" in the party's inventory/);
  assert.ok(storyQuestTripsText(story, first, game, start.id).includes(`${away.name} about`));
  assert.equal(storyQuestTripsText(story, first, game, away.id), "");
  // From out in the land, only the way still ahead.
  const near = { x: away.at.x + (start.at.x - away.at.x) / 50, y: away.at.y + (start.at.y - away.at.y) / 50 };
  assert.notEqual(
    storyQuestTripsText(story, first, game, start.id, near),
    storyQuestTripsText(story, first, game, start.id),
  );
  assert.equal(
    storyQuestTripsText(story, first, game, start.id, start.at),
    storyQuestTripsText(story, first, game, start.id),
  );
  let turn = first;
  for (let n = 1; n <= 4; n++) turn = reply(100 + n);
  assert.match(storyPaceNotice(story, turn, replies.slice(0, 4))!, /^This reply takes the party no further/);
  for (let n = 5; n <= 7; n++) turn = reply(100 + n);
  assert.match(storyPaceNotice(story, turn, replies)!, /^The party has been at "The survey" for 7 replies/);
}

console.log("world-story-quest-limits: ok");
