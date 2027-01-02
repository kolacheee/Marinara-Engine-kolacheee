/**
 * What a quest can hold from Capability API 1.888: optional steps and steps in any order, steps counted, other ways it is
 * done with rewards of their own, giving it up, taking it on again; and what a story can take, pay, teach and ask of the
 * world (the hour, the season, standing, what the party carries).
 */
import assert from "node:assert/strict";

import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  applyStoryTags,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readStoryLedger,
  readToldLedger,
  storyAsPlayed,
  storyCapabilityMinor,
  storyObjectives,
  storyObjectivesAhead,
  storyPaceNotice,
  storyQuestPlaces,
  storyState,
  storyTurn,
  storyTurnParty,
  storyTurnPromptText,
  worldCast,
  type GameWorld,
  type StoryScriptInput,
  type StoryTurnWorld,
} from "../../../packages/shared/src/index.js";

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

type Quest = NonNullable<StoryScriptInput["quests"]>[number];
type Extra = Partial<StoryTurnWorld>;
const HOUR = 60;
const gm = { on: "gm" } as const;
const mark = (event: string) => `[story: event="${event}"]`;

/** A game played reply by reply, the Game Master's own tags answered as the server answers them. */
function play(script: Omit<StoryScriptInput, "storyVersion">) {
  const read = checkStoryScript(game, { storyVersion: 1, ...script });
  assert.ok(read.ok, JSON.stringify(read));
  const story = storyAsPlayed(read.story);
  const replies: string[] = [];
  const next = (said = "", extra: Extra = {}) => {
    const turn = storyTurn(story, {
      game,
      replies: [...replies],
      repliesBefore: replies.length,
      latest: replies.at(-1) ?? null,
      told: [],
      day: 0,
      fight: null,
      ...extra,
    });
    assert.deepEqual(storyState(story, readStoryLedger([...replies, turn.prepend])), turn.state);
    replies.push(
      turn.prepend +
        applyStoryTags(`${said} So it goes.`, story, game, turn.state, turn.tripped, undefined, storyTurnParty(turn)),
    );
    return turn;
  };
  const log = () => storyObjectives(story, storyState(story, readStoryLedger(replies)))[0]!;
  return { story, next, log, replies, minor: storyCapabilityMinor(read.story) };
}
const quest = (more: Partial<Quest> & Pick<Quest, "steps">): Quest => ({
  id: "bell",
  title: "The drowned bell",
  summary: "Raise the bell.",
  ...more,
});
const flags = [{ id: "won", kind: "number" as const, initial: 0 }];
const won = (amount: number) => ({ add: "won", amount });

// ── Steps in any order, and an optional one that stays open ──
{
  const { next, log, minor } = play({
    flags,
    quests: [
      quest({
        steps: [
          { text: "Find a rope.", done: gm },
          { text: "Find a boat.", done: gm, together: true },
          { text: "Ask the ferryman's blessing.", done: gm, optional: true, together: true, do: [won(10)] },
          { text: "Raise it.", done: gm },
        ],
        reward: [won(1)],
      }),
    ],
  });
  assert.equal(minor, 888);
  const first = next(mark("quest-bell-2"));
  assert.ok(first.tells.some((tell) => tell.includes("Find a rope. / Find a boat. / (optional) Ask")));
  assert.deepEqual(
    log().goals!.map((goal) => [goal.state, goal.optional ?? false]),
    [
      ["open", false],
      ["done", false],
      ["open", true],
    ],
  );
  assert.equal(log().text, "Find a rope.");
  assert.deepEqual(log().progress, { at: 1, goal: 3 });
  assert.match(storyTurnPromptText(play({ quests: [] }).story, first), /^/);
  next(mark("quest-bell-4"));
  assert.equal(log().done, false, "the last step waits for the first ones");
  next(mark("quest-bell-1"));
  assert.deepEqual(next().tripped, ["quest-bell-stage-1"]);
  assert.deepEqual(
    log().goals!.map((goal) => goal.text),
    ["Ask the ferryman's blessing.", "Raise it."],
    "the optional one is still there",
  );
  next(mark("quest-bell-3"));
  const end = next(mark("quest-bell-4"));
  assert.equal(end.state.flags.won, 10);
  assert.equal(log().done, true);
  assert.equal(next().state.flags.won, 11, "the reward once");
}

// ── The quest log between replies: what the party did is marked at once, what comes of it waits for the reply ──
{
  const place = game.world.places.find((each) => each.name === "Millbrook")!;
  const { next, story, replies } = play({
    quests: [
      quest({
        steps: [
          { text: "Go to Millbrook.", done: { on: "arrive", place: place.id } },
          { text: "Betray the miller.", done: gm },
        ],
      }),
    ],
  });
  next();
  const before = storyState(story, readStoryLedger(replies));
  const ahead = (told: string) =>
    storyTurn(story, {
      game,
      replies,
      repliesBefore: replies.length,
      latest: replies.at(-1)!,
      told: readToldLedger(told),
      day: 0,
      fight: null,
    }).state;
  const [still] = storyObjectivesAhead(story, before, ahead(""));
  assert.equal(still!.reached, undefined, "nothing done, nothing marked");
  const [there] = storyObjectivesAhead(story, before, ahead('[place: name="Millbrook"]'));
  assert.equal(there!.reached, true);
  assert.equal(there!.text, "Go to Millbrook.", "the next step is the next reply's to tell");
  assert.equal(there!.done, false);
}

// ── A place a quest sends the party to is open from that step on ──
{
  const place = game.world.places.find((each) => each.name === "Millbrook")!.id;
  const { next, story, replies } = play({
    quests: [
      quest({
        steps: [
          { text: "Ask the miller.", done: gm },
          { text: "Go to Millbrook.", done: { on: "arrive", place } },
          { text: "Report back.", done: gm },
        ],
      }),
    ],
    events: [{ id: "scene", when: { on: "arrive", place }, do: [{ tell: "It rains." }] }],
  });
  assert.deepEqual([...storyQuestPlaces(story, replies)], [], "not before its quest, and never for a scene alone");
  next();
  assert.deepEqual([...storyQuestPlaces(story, replies)], [place], "from the quest's beginning");
  next(mark("quest-bell-1"));
  next();
  assert.deepEqual([...storyQuestPlaces(story, replies)], [place]);
  next("", { told: readToldLedger('[place: name="Millbrook"]') });
  next();
  assert.deepEqual([...storyQuestPlaces(story, replies)], [place], "and it stays open once the step is done");
}

// ── Counted: by the Game Master, and by the Engine ──
{
  const { next, log, story } = play({
    quests: [quest({ steps: [{ text: "Search the graves.", done: gm, times: 3 }] })],
  });
  assert.ok(story.flags.some((flag) => flag.id === "quest-bell-n1" && flag.gm));
  next(`[story: flag="quest-bell-n1" add="2"]`);
  assert.deepEqual(log().goals, [{ text: "Search the graves.", state: "open", at: 2, times: 3 }]);
  const told = next();
  assert.match(storyTurnPromptText(story, told), /Search the graves\. \(2 of 3 so far\)/);
  assert.doesNotMatch(storyTurnPromptText(story, told), /quest-bell-n1 = /);
  next(`[story: flag="quest-bell-n1" add="5"]`);
  next();
  assert.equal(log().done, true);

  const fights = play({
    quests: [quest({ steps: [{ text: "Beat them.", done: { on: "fight", outcome: "victory" }, times: 2 }] })],
  });
  fights.next();
  fights.next("", { fight: "victory" });
  fights.next("", { fight: "defeat" });
  assert.equal(fights.log().goals![0]!.at, 1);
  assert.deepEqual(fights.next("", { fight: "victory" }).tripped, ["quest-bell-tick-1", "quest-bell-1"]);
  assert.equal(fights.log().done, true);
}

// ── Other endings, and a quest that comes after one of them ──
{
  const ending: Quest = quest({
    steps: [
      { text: "Catch him.", done: gm },
      { text: "Bring him in.", done: gm },
    ],
    reward: [won(1)],
    outcomes: [
      { id: "free", title: "He goes free", on: gm, last: true, do: [won(5)] },
      { id: "dead", title: "He dies", on: gm },
    ],
  });
  const grateful: Quest = {
    id: "thanks",
    title: "Thanks",
    summary: "He remembers.",
    after: [{ quest: "bell", is: "done", outcome: "free" }],
    steps: [{ text: "Meet him.", done: gm }],
  };
  const free = play({ flags, quests: [ending, grateful] });
  free.next(mark("quest-bell-end-1"));
  assert.equal(free.log().done, false, "only on the last step");
  free.next(mark("quest-bell-1"));
  free.next(mark("quest-bell-end-1"));
  const after = free.next();
  assert.equal(after.state.flags.won, 5, "in place of the reward");
  assert.equal(free.log().outcome, "He goes free");
  assert.deepEqual(after.tripped, ["quest-thanks-begins"]);
  const dead = play({ flags, quests: [ending, grateful] });
  dead.next(mark("quest-bell-end-2"));
  assert.deepEqual(dead.next().tripped, []);
  assert.equal(dead.log().outcome, "He dies");
}

// ── Something optional whose time is up is only missed ──
{
  const { next, log } = play({
    quests: [
      quest({
        steps: [
          { text: "Raise it.", done: gm },
          { text: "Before dark.", done: gm, optional: true, limit: { hours: 1 } },
        ],
      }),
    ],
  });
  next("", { clock: 0 });
  next("", { clock: 2 * HOUR });
  assert.deepEqual(
    log().goals!.map((goal) => goal.state),
    ["open", "missed"],
  );
  assert.equal(log().failed, undefined);
}

// ── Given up by the player, then taken on again ──
{
  const { next, log } = play({
    flags,
    quests: [
      quest({
        steps: [
          { text: "Two of them.", done: gm, times: 2 },
          { text: "And this.", done: gm, optional: true },
        ],
        drop: true,
        onFail: [won(-1)],
        again: { hours: 24, lost: true },
      }),
    ],
  });
  next(`[story: flag="quest-bell-n1" add="1"] ${mark("quest-bell-2")}`, { clock: 0 });
  assert.equal(log().drop, "quest-bell-drop");
  const spends = [{ id: "a", flag: "quest-bell-drop", add: 1, quiet: true as const }];
  const given = next("", { clock: HOUR, spends });
  assert.deepEqual(given.tripped, ["quest-bell-dropped"]);
  assert.equal(given.state.flags.won, -1);
  assert.ok(!given.tells.some((tell) => tell.includes("item's use")));
  assert.equal(log().failed, true);
  assert.deepEqual(next("", { clock: 2 * HOUR, spends }).tripped, [], "once");
  const again = next("", { clock: 26 * HOUR, spends });
  assert.deepEqual(again.tripped, ["quest-bell-again", "quest-bell-begins"]);
  assert.deepEqual(
    log().goals!.map((goal) => [goal.state, goal.at]),
    [
      ["open", 0],
      ["open", undefined],
    ],
    "from the start",
  );
  next(`[story: flag="quest-bell-n1" add="2"]`, { clock: 27 * HOUR, spends });
  assert.deepEqual(next("", { clock: 28 * HOUR, spends }).tripped, ["quest-bell-1"], "its steps a second time");
  assert.equal(log().done, true);
  assert.deepEqual(
    next("", { clock: 60 * HOUR, spends }).tripped,
    ["quest-bell-again", "quest-bell-begins"],
    "a third",
  );
}

// ── What the world is like, and what a story takes, pays and teaches ──
{
  const event = (id: string, condition: unknown) =>
    ({ id, when: { on: "flags" }, if: [condition], do: [{ tell: id }] }) as never;
  const script = {
    events: [
      event("night", { hours: { from: 22, to: 5 } }),
      event("day", { hours: { from: 5, to: 22 } }),
      event("liked", { standing: "the red hand", is: ">=", value: 15 }),
      event("disliked", { standing: "The Red Hand", is: "<", value: 0 }),
      event("three", { item: "Silver bell", is: ">=", count: 3 }),
      event("by-id", { item: "herbs/moonwort", is: ">=", count: 1 }),
      event("none", { item: "Rope", is: "<", count: 1 }),
      event("seasons", { any: ["spring", "summer", "autumn", "winter"].map((season) => ({ season, is: "=" })) }),
    ],
  };
  const known = play(script);
  assert.equal(known.minor, 888);
  const facts = {
    hour: 23,
    standing: { "The Red Hand": 20 },
    items: [
      { name: "Silver Bell", count: 1 },
      { name: "silver bell", count: 2 },
      { name: "Moonwort", item: "herbs/moonwort", count: 1 },
    ],
  };
  assert.deepEqual(known.next("", { facts }).tripped, ["night", "liked", "three", "by-id", "none", "seasons"]);
  assert.deepEqual(play(script).next().tripped, ["seasons"], "what a game does not know never holds");

  // One that repeats waits for the night to have passed.
  const nights = play({
    flags,
    events: [{ id: "night", when: { on: "flags" }, repeat: true, if: [{ hours: { from: 22, to: 5 } }], do: [won(1)] }],
  });
  const at = (hour: number) => nights.next("", { facts: { hour } }).state.flags.won;
  assert.deepEqual([21, 22, 23, 4, 5, 12, 22, 23].map(at), [0, 1, 1, 1, 1, 1, 2, 2]);

  const paid = play({
    events: [
      {
        id: "pay",
        when: { on: "start" },
        do: [
          { take: { item: "Silver bell", count: 3 } },
          { earn: { amount: "12 silver" } },
          { sheet: { field: "XP", by: 50 } },
        ],
      },
    ],
  }).next();
  assert.match(paid.prepend, /\[inventory: action="remove" item="Silver bell" count="3"\]/);
  assert.match(paid.prepend, /\[inventory: action="earn" amount="12 silver"\]/);
  assert.equal(paid.sheet, '[sheet: who="party" op="advance" field="XP" by="50"]');
}

// ── A meeting from before the step does not do it; a finished step stays in the log ──
{
  const maren = game.world.places.flatMap((place) => worldCast(game, place.id)).find((person) => person.named)!;
  const { next, log, replies, story } = play({
    quests: [
      quest({
        steps: [
          { text: "Take the lamp.", done: gm },
          { text: "Bring it to her.", done: { on: "meet", person: maren.id } },
        ],
      }),
    ],
  });
  next(`${maren.name} waves from the tower.`);
  assert.deepEqual(next(mark("quest-bell-1")).tripped, []);
  const told = next();
  assert.deepEqual(told.tripped, [], "met before the lamp was found");
  assert.match(storyPaceNotice(story, told)!, /no further than one step/);
  assert.deepEqual(log().past, ["Take the lamp."]);
  next(`${maren.name} stands at the foot of the tower.`);
  assert.deepEqual(next().tripped, ["quest-bell-2"], replies.join("\n"));
}

// ── An optional step written first does not hold the quest up ──
{
  const place = game.world.places.find((each) => each.name === "Millbrook")!.id;
  const { next, log } = play({
    quests: [
      quest({
        steps: [
          { text: "Ring the bell.", done: gm, optional: true },
          { text: "Go to Millbrook.", done: { on: "arrive", place } },
          { text: "Raise it.", done: gm },
        ],
      }),
    ],
  });
  next();
  assert.deepEqual(
    log().goals!.map((goal) => goal.text),
    ["Ring the bell.", "Go to Millbrook."],
  );
  assert.deepEqual(next("", { told: readToldLedger('[place: name="Millbrook"]') }).tripped, ["quest-bell-2"]);
  next(mark("quest-bell-3"));
  assert.equal(log().done, true);
}

// ── What does not fit ──
{
  const refused = (more: Partial<Quest> & Pick<Quest, "steps">) => {
    const read = checkStoryScript(game, { storyVersion: 1, quests: [quest(more)] });
    assert.ok(!read.ok);
    return read.issues.join("\n");
  };
  const step = { text: "Do it.", done: gm };
  assert.match(refused({ steps: [{ ...step, optional: true }] }), /every step is optional/);
  assert.match(refused({ steps: [{ text: "Wait.", done: { on: "day", day: 3 }, times: 2 }] }), /cannot be counted/);
  assert.match(refused({ steps: [{ text: "Wait.", done: { on: "day", day: 3 } }], again: { hours: 1 } }), /comes once/);
  assert.match(refused({ steps: [step], if: [{ standing: "Nobody", is: ">=", value: 1 }] }), /no group "Nobody"/);
}

console.log("world-story-quest-shapes: ok");
