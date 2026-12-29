/**
 * What parts a story's ways from Capability API 1.889: choices the player is given, skill checks the Engine rolls, twists
 * hinted at before they come out; and what a story does to the world and its people with the Game Master's own tags.
 */
import assert from "node:assert/strict";

import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  applyStoryTags,
  applyWorldTags,
  checkStoryScript,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  readEnvironmentHolds,
  readStoryLedger,
  readWorldLedger,
  storyAsPlayed,
  storyCapabilityMinor,
  storyChoiceShown,
  storyScriptPromptText,
  storyScriptSchema,
  storyStartedAt,
  storyState,
  storyTurn,
  storyTurnParty,
  storyTurnPromptText,
  worldCast,
  worldPresent,
  worldWarNow,
  type GameWorld,
  type StoryScriptInput,
  type StoryTurnWorld,
} from "../../../packages/shared/src/index.js";
import {
  storyBodyCards,
  storyCheckDifficulty,
  storyCheckRoller,
} from "../../../packages/server/src/services/game/story-rolls.service.js";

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
  groups: [
    { name: "The Red Hand", kind: kit.groupKinds[0]!.id, seat: "Ashford" },
    { name: "The Grey Cloaks", kind: kit.groupKinds[0]!.id, seat: "Millbrook" },
  ],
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
const ashford = game.world.places.find((place) => place.name === "Ashford")!;
const [mira, tobin] = worldCast(game, ashford.id).filter((person) => person.named);
assert.ok(mira && tobin);

type Extra = Partial<StoryTurnWorld>;
const mark = (event: string) => `[story: event="${event}"]`;
const read = (script: Omit<StoryScriptInput, "storyVersion">) => checkStoryScript(game, { storyVersion: 1, ...script });

/** A game played reply by reply, the Game Master's own tags answered as the server answers them. */
function play(script: Omit<StoryScriptInput, "storyVersion">) {
  const checkedScript = read(script);
  assert.ok(checkedScript.ok, JSON.stringify(checkedScript));
  const story = storyAsPlayed(checkedScript.story);
  assert.deepEqual(storyAsPlayed(story), story, "a script as played is played as it is");
  const replies: string[] = [];
  const next = (player: string | null = null, said = "", extra: Extra = {}) => {
    const turn = storyTurn(story, {
      game,
      replies: [...replies],
      repliesBefore: replies.length,
      latest: replies.at(-1) ?? null,
      told: [],
      day: 0,
      fight: null,
      player,
      playerName: "Ada",
      ...extra,
    });
    assert.deepEqual(storyState(story, readStoryLedger([...replies, turn.prepend])), turn.state);
    replies.push(
      turn.prepend +
        applyStoryTags(
          `${said} So it goes.`,
          story,
          game,
          turn.state,
          turn.tripped,
          undefined,
          storyTurnParty(turn),
          "Ada",
        ),
    );
    return { ...turn, asked: storyTurnPromptText(story, turn) };
  };
  const state = () => storyState(story, readStoryLedger(replies));
  return {
    story,
    next,
    replies,
    state,
    shown: () => storyChoiceShown(story, state()),
    minor: storyCapabilityMinor(checkedScript.story),
  };
}
const flag = (id: string, more = {}) => ({ id, kind: "bool" as const, initial: false, ...more });

// A choice: shown until it is taken, each option with its own consequences, one of them only for those who can.
{
  const { next, state, shown, minor, replies } = play({
    flags: [flag("rich"), flag("spared"), flag("met", { gm: true })],
    choices: [
      {
        id: "bandit",
        text: "What to do with the captured bandit",
        options: [
          {
            id: "spare",
            text: "Let him go.",
            tell: "He runs, and will remember it.",
            do: [{ set: "spared", value: true }],
          },
          { id: "jail", text: "Hand him to the guard" },
          { id: "buy", text: "Buy his silence", if: [{ flag: "rich", is: "=", value: true }] },
        ],
      },
    ],
    events: [
      { id: "asked", when: { on: "turn", turn: 2 }, do: [{ choose: "bandit" }] },
      { id: "after", when: { on: "chosen", choice: "bandit", option: "spare" }, do: [{ tell: "The guard saw it." }] },
    ],
  });
  assert.equal(minor, 889);
  next();
  assert.deepEqual(shown(), []);
  const asked = next();
  assert.deepEqual(shown(), ["Let him go.", "Hand him to the guard"], "an option nobody can take is not offered");
  assert.match(asked.asked, /What to do with the captured bandit/u);
  assert.match(asked.asked, /never write a \[choices:\]/u);
  assert.doesNotMatch(asked.asked, /choice-bandit =/u, "its flag is not told as a story value");
  next("I look around.");
  assert.equal(shown().length, 2, "still open until it is taken");
  const taken = next("[choice: let him go]");
  assert.deepEqual(taken.tripped, ["choice-bandit-spare", "after"]);
  assert.ok(taken.tells.includes("He runs, and will remember it.") && taken.tells.includes("The guard saw it."));
  assert.equal(state().flags.spared, true);
  assert.equal(state().flags["choice-bandit-spare"], true, "later conditions can read which was taken");
  assert.deepEqual(shown(), []);
  assert.deepEqual(next("Let him go").tripped, [], "a choice is taken once");
  assert.equal(replies.length, 5);
}

// The same choice in the player's own words: the Game Master marks it, and what comes of it is there at once.
{
  const { next, state, shown } = play({
    flags: [flag("spared")],
    choices: [
      {
        id: "bandit",
        options: [
          { id: "spare", text: "Let him go", tell: "He runs.", do: [{ set: "spared", value: true }] },
          { id: "jail", text: "Hand him over" },
        ],
      },
    ],
    events: [
      { id: "asked", when: { on: "start" }, do: [{ choose: "bandit" }] },
      { id: "after", when: { on: "chosen", choice: "bandit", option: "spare" }, do: [{ tell: "The guard saw it." }] },
    ],
  });
  next();
  next("I cut his ropes and look away.", mark("choice-bandit-spare"));
  assert.equal(state().flags.spared, true);
  assert.deepEqual(shown(), []);
  assert.deepEqual(next().tells.includes("The guard saw it."), true, "what waits for the option happens too");
}

// A skill check: rolled the turn it is asked, its result's consequences in the same turn, and a choice may lead to it.
{
  const script: Omit<StoryScriptInput, "storyVersion"> = {
    flags: [flag("inside")],
    checks: [
      {
        id: "climb",
        skill: "Athletics",
        difficulty: "hard",
        what: "climbing the wall",
        pass: { tell: "They are over the wall.", do: [{ set: "inside", value: true }] },
        fail: { do: [{ harm: { amount: "half" } }] },
      },
    ],
    choices: [
      {
        id: "gate",
        options: [
          { id: "wall", text: "Climb the wall", do: [{ check: "climb" }] },
          { id: "knock", text: "Knock" },
        ],
      },
    ],
    events: [{ id: "asked", when: { on: "start" }, do: [{ choose: "gate" }] }],
  };
  const passed = play(script);
  passed.next();
  const roll = (won: boolean) => () => ({ passed: won, record: "[skill_check: x]", said: "Ada rolled 18 against 16" });
  const turn = passed.next("[choice: Climb the wall]", "", { roll: roll(true) });
  assert.deepEqual(turn.tripped, ["choice-gate-wall", "check-climb-pass"]);
  assert.match(turn.prepend, /\[skill_check: x\]/u, "the player sees the roll");
  assert.ok(turn.tells.some((tell) => /climbing the wall.*18 against 16.*succeeded/u.test(tell)));
  assert.equal(passed.state().flags.inside, true);
  assert.equal(passed.state().flags["check-climb"], 1);
  const failed = play(script);
  failed.next();
  const down = failed.next("[choice: Climb the wall]", "", { roll: roll(false) });
  assert.equal(down.body, '[harm: who="party" amount="half"]');
  assert.equal(failed.state().flags["check-climb"], 2);
}

// A check the Game Master's own moment asks for is rolled as the next turn begins; the prompt says to stop there.
{
  const { story, next, state } = play({
    checks: [{ id: "lie", skill: "Deception", difficulty: 12, fail: { tell: "She knows." } }],
    events: [
      { id: "lied", when: { on: "gm" }, gm: true, note: "the player lies to the queen", do: [{ check: "lie" }] },
    ],
  });
  assert.match(storyScriptPromptText(story), /rolls a Deception check: end your reply as it is tried/u);
  next(null, mark("lied"), { roll: () => assert.fail("not yet") });
  assert.equal(state().flags["check-lie"], -1);
  const turn = next(null, "", { roll: () => ({ passed: false, said: "5 against 12" }) });
  assert.ok(turn.tells.includes("She knows."));
}

// The rolls themselves, by the Engine's own rules and off the ladder of a ruleset.
{
  assert.equal(storyCheckDifficulty("hard"), 16);
  assert.equal(storyCheckDifficulty(13), 13);
  const ladder = {
    resolution: { difficultyLadder: [5, 10, 15, 20, 25].map((dc, index) => ({ label: `Step ${index}`, dc })) },
  } as never;
  assert.equal(storyCheckDifficulty("easy", ladder), 10);
  assert.equal(storyCheckDifficulty("very_hard", ladder), 25);
  const context = { skills: { athletics: 3 }, attributes: null, sheetAttributes: {} };
  const rolled = storyCheckRoller(context, {}, "Ada", () => 14)({ skill: "Athletics", difficulty: "hard" });
  assert.equal(rolled.passed, true);
  assert.match(rolled.record!, /^\[skill_check: /u);
  assert.match(rolled.said, /^Ada rolled 17 against 16/u);
}

// A twist: nobody knows of it, then the Game Master leaves signs, then it is out.
{
  const { next } = play({
    twists: [{ id: "mayor", truth: "The mayor sent the wolves.", hint: "his boots are muddy each dawn" }],
    events: [
      { id: "signs", when: { on: "turn", turn: 2 }, do: [{ hint: "mayor" }] },
      { id: "out", when: { on: "turn", turn: 3 }, do: [{ reveal: "mayor" }] },
    ],
  });
  assert.doesNotMatch(next().asked, /mayor/u);
  assert.match(next().asked, /never say it: The mayor sent the wolves\. Leave signs of it: his boots/u);
  const out = next().asked;
  assert.match(out, /comes out now.*The mayor sent the wolves/u);
  assert.doesNotMatch(out, /never say it/u);
}

// What it does to the world and its people is what the Game Master's own tags do.
{
  const { next, replies } = play({
    events: [
      {
        id: "all",
        when: { on: "start" },
        do: [
          { sky: { place: ashford.id, weather: "blizzard", light: "dark", note: "the witch's grief" } },
          { pass: { hours: 6 } },
          { pass: { days: 2 } },
          { heal: { amount: "full" } },
          { injure: { who: "Ada", part: "leg", what: "a broken leg", days: 20 } },
          { death: { person: mira.id, how: "of the fever" } },
          { regard: { person: tobin.id, for: "betrayed" } },
          { prices: { place: ashford.id, goods: "food", days: 14 } },
          { home: { what: "a mill on the river", place: ashford.id } },
          { service: { as: "scouts", group: "The Red Hand", rank: "Runner", pay: "wage" } },
          { tale: { text: "They walked out of the snow", mood: "awe", weight: 3 } },
          { grudge: { who: "The Grey Cloaks", over: "the burned barn" } },
          { war: { sides: ["The Red Hand", "The Grey Cloaks"], over: "the river tolls" } },
          { danger: { place: ashford.id, low: 6, high: 9 } },
          { clear: true },
        ],
      },
      {
        id: "peace",
        when: { on: "turn", turn: 2 },
        do: [{ war: { ends: true } }, { sky: { place: ashford.id, release: true } }],
      },
    ],
  });
  const turn = next();
  assert.equal(turn.hours, 6);
  assert.equal(
    turn.body,
    '[mend: who="party" amount="full"] [hurt: who="Ada" part="leg" what="a broken leg" days="20"]',
  );
  assert.match(turn.asked, new RegExp(`${mira.name} dies: of the fever`, "u"));
  const answered = applyWorldTags(replies[0]!, game, []);
  assert.doesNotMatch(answered, /\[world:[^\]]*refused/u);
  const ledger = readWorldLedger([answered]);
  const present = worldPresent(game, ledger);
  const war = worldWarNow(present);
  assert.equal(war?.state, "open");
  assert.deepEqual(war?.sides, ["The Red Hand", "The Grey Cloaks"]);
  assert.equal(war?.cause, "the river tolls");
  assert.equal(present.service?.[0]?.group, "The Red Hand");
  assert.equal(present.homes?.[0]?.owners?.[0], "Ada");
  assert.ok(present.grudges?.some((grudge) => grudge.who === "The Grey Cloaks"));
  assert.equal(readEnvironmentHolds([replies[0]!])[0]?.weather, "blizzard");
  assert.match(answered, new RegExp(`\\[reputation: npc="${tobin.name}" action="betrayed"\\]`, "u"));
  assert.match(answered, /\[danger: place="Ashford" low="6" high="9"\]/u);
  next();
  const after = applyWorldTags(replies[1]!, game, ledger);
  assert.doesNotMatch(after, /refused/u);
  assert.equal(worldWarNow(worldPresent(game, [...ledger, ...readWorldLedger([after])])), undefined);
  assert.deepEqual(readEnvironmentHolds(replies), []);
}

// Classic Marinara's cards: half their health at most, never the last of it, and an injury to each.
{
  const cards = [{ name: "Ada" }, { name: "Mira" }];
  const hurt = storyBodyCards(cards, '[hurt: who="party" part="arm" days="10"]', 3)!;
  assert.equal(JSON.stringify(hurt).match(/"part":"arm"/gu)?.length, 2);
  assert.equal(storyBodyCards(cards, "", 3), null);
}

// What can't be is said in the maker's words.
{
  const issues = (script: Omit<StoryScriptInput, "storyVersion">) => {
    const result = read(script);
    assert.ok(!result.ok);
    return result.issues.join("\n");
  };
  const options = [
    { id: "a", text: "Go left", do: [{ check: "gone" }] },
    { id: "b", text: "go left." },
  ];
  const said = issues({
    choices: [{ id: "way", options }],
    events: [
      { id: "one", when: { on: "chosen", choice: "way", option: "c" }, do: [{ reveal: "nothing" }] },
      { id: "two", when: { on: "start" }, do: [{ war: { sides: ["Ashford", "The Red Hand"] } }] },
    ],
  });
  assert.match(said, /Choice "way": two of its options say the same/u);
  assert.match(said, /Choice "way", "Go left": no skill check "gone"/u);
  assert.match(said, /no choice "way" with the option "c"/u);
  assert.match(said, /no twist "nothing"/u);
  assert.match(said, /between two lands or between two groups/u);
}

// A maker's test begins where they put the story: the quest under way does not begin again, and what is not the story's is refused.
{
  const story = storyAsPlayed(
    storyScriptSchema.parse({
      storyVersion: 1,
      flags: [{ id: "bridge", kind: "bool", initial: false }],
      quests: [
        {
          id: "thief",
          title: "The thief",
          summary: "Find them.",
          steps: [
            { text: "Search the reeds.", done: { on: "gm" } },
            { text: "Ask at the inn.", done: { on: "gm" } },
          ],
        },
      ],
    }),
  );
  const told = storyStartedAt(story, { "quest-thief": 2, bridge: true });
  const state = storyState(story, readStoryLedger([told!]));
  assert.deepEqual(state.flags, { bridge: true, "quest-thief": 2 });
  assert.deepEqual(state.shown, ["quest-thief"]);
  assert.equal(state.fired["quest-thief-begins"], 1);
  assert.equal(storyStartedAt(story, { bridge: false }), "", "what a new game has anyway is not told");
  assert.equal(storyStartedAt(story, { nobody: 1 }), null);
  assert.equal(storyStartedAt(story, { bridge: 1 }), null);
}
console.info("World story branches regression passed.");
