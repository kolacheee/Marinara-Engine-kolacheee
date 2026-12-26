// The story's threads as the Game Master's own tags leave them, what is due and what happens without the party; the
// bonds between companions, and the evening they talk among themselves.
import assert from "node:assert/strict";
import {
  companyTalk,
  companyTalkText,
  gameBondBand,
  gameBondKey,
  gameBondPairs,
  gameBondsAfterReplies,
  gameBondsLived,
  gameBondsText,
  marinaraRandom,
  readStoryPlot,
  storyPlotDue,
  storyPlotText,
  storyQuests,
} from "../../../packages/shared/src/index.js";
import { storyCarry } from "../../../packages/server/src/services/game/company-talk.service.js";
import { loyaltyDayPatch } from "../../../packages/server/src/services/game/game-loyalty.service.js";
import { buildGmSceneState, buildGmSystemPrompt } from "../../../packages/server/src/services/game/gm-prompts.js";

const quiet = (count: number) => Array.from({ length: count }, () => "The road goes on.");

// Threads open, move and close; what was opened and forgotten is brought back.
{
  const replies = [
    '[plot: thread="The stamped parcel" step="open" note="addressed to Harlow Mill"]',
    '[plot: thread="Prisoner at Karr" step="open" until="day 6" otherwise="the baron hangs her at dawn"]',
    '[plot: thread="the Stamped Parcel" step="moved"][plot: thread="A debt" step="open"][plot: thread="A debt" step="closed"]',
  ];
  const plot = readStoryPlot(replies);
  assert.deepEqual(
    plot.threads.map((thread) => [thread.name, thread.opened, thread.moved, thread.until]),
    [
      ["The stamped parcel", 1, 3, undefined],
      ["Prisoner at Karr", 2, 2, 6],
    ],
  );
  const plan = { twists: [], companions: [] };
  assert.doesNotMatch(storyPlotText(plot, plan, 3), /Run/u);
  assert.match(storyPlotText(plot, plan, 4), /Running out: "Prisoner at Karr"/u);
  assert.match(storyPlotText(plot, plan, 7), /happened without them: the baron hangs her at dawn/u);
  assert.doesNotMatch(storyPlotText(plot, plan), /Running out|Run out/u, "no clock, nothing runs out");
  // The party set out for her: more time, or none needed at all.
  const later = readStoryPlot([...replies, '[plot: thread="Prisoner at Karr" step="moved" until="9"]']);
  assert.doesNotMatch(storyPlotText(later, plan, 7), /Run out/u);
  const free = readStoryPlot([...replies, '[plot: thread="Prisoner at Karr" step="moved" until="none"]']);
  assert.doesNotMatch(storyPlotText(free, plan, 30), /Run/u);
  assert.match(storyPlotDue(readStoryPlot([...replies, ...quiet(8)]), plan), /bring back "Prisoner at Karr"/u);
  // The main quest named again and again with the same goal stands still, and is taken a step on.
  const stuck = '[plot: thread="The dry wells" step="moved" goal="Find who fouls the wells" main="yes"]';
  const none = { twists: [], companions: [] };
  const still = (more: number) => storyPlotDue(readStoryPlot(Array.from({ length: more }, () => stuck)), none);
  assert.equal(still(8), "");
  assert.match(still(9), /main quest "The dry wells" a real step on/u);
  const moved = stuck.replace("Find who fouls the wells", "Follow the tanker");
  assert.equal(storyPlotDue(readStoryPlot([...Array.from({ length: 9 }, () => stuck), moved]), none), "");
}

// A twist is planted, shown twice, then due to come out; a companion nobody asks about gets their turn.
{
  const plan = { twists: ["The patron did it."], companions: ["Tie Bao"] };
  assert.equal(storyPlotDue(readStoryPlot(quiet(3)), plan), "");
  assert.match(storyPlotDue(readStoryPlot(quiet(5)), plan), /plant the first sign of twist 1/u);
  const hinted = [
    '[plot: twist="1" step="hinted"]',
    '[plot: twist="1" step="hinted"][plot: companion="Tie Bao" step="touched"]',
  ];
  assert.equal(storyPlotDue(readStoryPlot([...hinted, ...quiet(2)]), plan), "");
  assert.match(storyPlotDue(readStoryPlot([...hinted, ...quiet(6)]), plan), /reveal twist 1/u);
  const out = [...hinted, '[plot: twist="1" step="revealed"]', ...quiet(9)];
  assert.match(storyPlotDue(readStoryPlot(out), plan), /Tie Bao's own story/u);
  assert.equal(storyPlotText(readStoryPlot([]), { twists: [], companions: [] }), "", "a game with no plan");
}

// The quest log: what the party took on, the main one first; what is over with how it ended; secrets never.
{
  const replies = [
    '[plot: thread="The lost pianist" step="open" goal="Ask at the docks" from="Mae" where="Port Garland" main="yes" until="9" note="Gone since Wednesday"]',
    '[plot: thread="Who watches Mae" step="open" note="a black car"]',
    '[plot: thread="Rats in the cellar" step="open" goal="Clear the cellar"][plot: thread="A debt" step="open" goal="Pay Ferro"]',
    '[plot: thread="A debt" step="closed" note="Paid in full"]',
    '[plot: thread="Rats in the cellar" step="failed" note="They burned the house"]',
    '[plot: thread="The lost pianist" step="moved" goal="Search the wards"]',
  ];
  const plot = readStoryPlot(replies);
  assert.deepEqual(storyQuests(plot, 3), [
    {
      name: "The lost pianist",
      goal: "Search the wards",
      note: "Gone since Wednesday",
      from: "Mae",
      where: "Port Garland",
      main: true,
      time: "week",
    },
  ]);
  assert.equal(storyQuests(plot, 10)[0]!.time, "late");
  assert.deepEqual(plot.ended, [
    { name: "A debt", outcome: "done", note: "Paid in full" },
    { name: "Rats in the cellar", outcome: "failed", note: "They burned the house" },
  ]);
  const carried = storyCarry({}, replies) as { gameQuestsEnded: never[]; gameStoryThreads: never[] };
  const next = readStoryPlot([], carried.gameStoryThreads, carried.gameQuestsEnded);
  assert.equal(next.ended.length, 2);
  assert.equal(storyQuests(next)[0]!.goal, "Search the wards");
}

// The plan's clocks get a day in play, and a clock once in play or done with is not asked for again.
{
  const plan = {
    twists: ["A"],
    companions: [],
    clocks: [{ name: "The Land Vote", failure: "The council approves it." }],
  };
  assert.match(storyPlotDue(readStoryPlot(quiet(2)), plan), /set "The Land Vote" going/u);
  assert.match(storyPlotText(readStoryPlot([]), plan, 1), /left alone ends so: The council approves it\./u);
  const going = readStoryPlot(['[plot: thread="Land vote" step="open" until="9" otherwise="It passes."]', ...quiet(2)]);
  assert.doesNotMatch(storyPlotText(going, plan, 2), /Not yet in play|set "/u);
  const done = readStoryPlot([
    '[plot: thread="Land vote" step="open"][plot: thread="Land vote" step="closed"]',
    "",
    "",
  ]);
  assert.doesNotMatch(storyPlotText(done, plan, 2), /Not yet in play|set "/u);
}

// Bonds: the Game Master's tags move them, days and fights a little, and a retelling takes its own back.
const names = ["Tie Bao", "Mo Qiu", "Lin"];
{
  const told = gameBondsAfterReplies(
    {},
    [
      '[bond: a="Tie Bao" b="Mo" by="-12" why="the burned letters"][bond: a="Tie Bao" b="Stranger" by="5"]',
      '[bond: b="tie bao" a="Mo Qiu" by="-90" as="old rivals"]',
    ],
    names,
  );
  assert.deepEqual(told, {
    [gameBondKey("Mo Qiu", "Tie Bao")]: { value: -32, word: "old rivals", why: "the burned letters" },
  });
  assert.equal(gameBondBand(-32), "odds");
  let lived = told;
  for (let day = 0; day < 60; day++) lived = gameBondsLived(lived, names, "together");
  assert.equal(lived[gameBondKey("Tie Bao", "Mo Qiu")]!.value, -32, "days alone mend no feud");
  assert.equal(lived[gameBondKey("Tie Bao", "Lin")]!.value, 20, "and friendship by days alone has its end");
  assert.equal(gameBondsLived(lived, names, "fought")[gameBondKey("Tie Bao", "Lin")]!.value, 22);
  assert.equal(gameBondPairs(lived, names)[0]!.word, "old rivals");
  assert.match(gameBondsText(lived, names), /Tie Bao and Mo Qiu are at odds \(old rivals\), since the burned letters/u);
  assert.equal(gameBondsText({}, ["Lin"]), "", "one companion has no pair");
  const close = { [gameBondKey("Lin", "Mo Qiu")]: { value: 50 } };
  assert.match(
    gameBondsText(close, names, ["Mo Qiu"]),
    /Lin will not let the party forget that Mo Qiu is held captive/u,
  );
}

// The days on the road together count, once a day.
{
  const meta = {
    gameCharacterCards: names.map((name) => ({ name })),
    gamePartyCharacterIds: names,
    gameLoyaltyDay: 3,
  };
  const days = (day: number, hungry = false) =>
    loyaltyDayPatch(meta, { day, player: "Lin", hungry, memberIds: new Map(), characterIds: [] })?.metadata.gameBonds;
  assert.deepEqual(
    days(5),
    {
      [gameBondKey("Tie Bao", "Mo Qiu")]: { value: 2 },
      [gameBondKey("Tie Bao", "Lin")]: { value: 2 },
      [gameBondKey("Mo Qiu", "Lin")]: { value: 2 },
    },
    "the player gets to know them on the road as well",
  );
  assert.equal(days(3), undefined);
  // A new session can't read the old one's replies: what they told goes with it.
  const carried = storyCarry(meta, [
    '[bond: a="Tie Bao" b="Mo Qiu" by="10"][plot: thread="The parcel" step="open"]',
  ]) as { gameBonds: Record<string, unknown>; gameStoryThreads: Array<{ name: string }> };
  assert.deepEqual(carried.gameBonds, { [gameBondKey("Tie Bao", "Mo Qiu")]: { value: 10 } });
  assert.equal(readStoryPlot([], carried.gameStoryThreads as never).threads[0]!.name, "The parcel");
}

// Company talk: somebody different, about something different, and never the same kind of evening twice running.
{
  const past: Parameters<typeof companyTalk>[0]["past"][number][] = [];
  for (let evening = 0; evening < 20; evening++) {
    const talk = companyTalk(
      {
        names,
        bonds: { [gameBondKey("Tie Bao", "Mo Qiu")]: { value: -40 } },
        stories: [{ name: "Tie Bao", arc: "He lost a caravan." }],
        captives: [],
        unhappy: [],
        fought: evening % 2 === 0,
        player: "Ada",
        past,
      },
      marinaraRandom(`talk:${evening}`),
    )!;
    assert.ok(talk.who.length >= 2 && new Set(talk.who).size === talk.who.length);
    assert.notEqual(talk.kind, past.at(-1)?.kind);
    past.push({ day: evening, ...talk });
  }
  assert.ok(new Set(past.map((talk) => talk.kind)).size >= 4);
  for (const name of names)
    assert.ok(
      past.some((talk) => talk.who.includes(name)),
      `${name} speaks`,
    );
  const alone = companyTalk(
    { names: ["Lin"], bonds: {}, stories: [], captives: [], unhappy: [], fought: false, player: "Ada", past: [] },
    () => 0.5,
  )!;
  assert.match(companyTalkText(alone, "around the fire", "Ada"), /Lin talks with Ada about/u);
  assert.equal(
    companyTalk(
      { names: [], bonds: {}, stories: [], captives: [], unhappy: [], fought: false, player: "Ada", past: [] },
      () => 0,
    ),
    null,
  );
}

// The Game Master is told the companions' own stories, finished ones left out.
{
  const base = { npcs: [], map: null, partyCards: [], partyNames: names, plotTwists: null, storyArc: null } as never;
  const prompt = buildGmSystemPrompt({
    ...(base as object),
    partyArcs: [
      { name: "Tie Bao", arc: "He lost a caravan.", goal: "clear his name" },
      { name: "Lin", arc: "Found her sister.", goal: "", completed: true },
    ],
  } as never);
  assert.match(prompt, /Tie Bao: He lost a caravan\. Wants: clear his name/u);
  assert.doesNotMatch(prompt, /Found her sister/u);
  assert.match(
    buildGmSceneState({ ...(base as object), companyTalk: "Sit down." } as never),
    /<company_talk>\nSit down\./u,
  );
}
console.log("story-plot-bonds: ok");
