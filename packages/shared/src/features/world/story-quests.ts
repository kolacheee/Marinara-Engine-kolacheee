// Quests as a maker writes them (the owner, 2026-12-26: quests and questlines with or without prerequisites, a main
// questline, companions' own quests), made into what a story already plays: a flag that counts the quest's steps and one
// event for its start, each step and its failing. Prerequisites are conditions on other quests' flags.
import { STORY_ASKED, storyBranchesPlayed, storyChoiceFlag } from "./story-branches.js";
import type { StoryCondition, StoryEvent, StoryFlag, StoryScript } from "./story.js";

type StoryQuestWritten = StoryScript["quests"][number];

/** The flag a quest is counted in, for a story's own conditions too: 0 not begun, 1 on its first step. */
export const storyQuestFlag = (questId: string) => `quest-${questId}`;
/** The part of a quest an event plays: its beginning, a step being done, its time or a step's running out, a way it fails;
 *  a counted step happening once more, the steps open together all done, another of its endings, the player giving it
 *  up, and its being there to take on again. */
type QuestPart =
  | number
  | "begins"
  | "late"
  | `late-${number}`
  | "fails"
  | `fails-${number}`
  | `tick-${number}`
  | `stage-${number}`
  | `end-${number}`
  | "dropped"
  | "again";
const eventId = (questId: string, part: QuestPart) => `quest-${questId}-${part}`;
const failsPart = (index: number): QuestPart => (index ? `fails-${index + 1}` : "fails");
/** The flag's value once the quest is done, and once it has failed. */
const doneAt = (quest: StoryQuestWritten) => quest.steps.length + 1;
const FAILED = -1;

type Single = Exclude<StoryCondition, { any: unknown }>;

/** The quests one waits for, and what for: done, unless it says failed, or over either way. */
export function storyQuestAfter(quest: Pick<StoryQuestWritten, "after">) {
  return (quest.after ?? []).map((each): { quest: string; is: "done" | "failed" | "over"; outcome?: string } =>
    typeof each === "string" ? { quest: each, is: "done" } : each,
  );
}

/** The flag that says which of its other endings a quest had: 0 for its last step's, then each of `outcomes` from 1. */
const endFlag = (flag: string) => `${flag}-end`;
/** The number the player's giving a quest up adds to. */
const dropFlag = (flag: string) => `${flag}-drop`;

interface StepPlayed {
  /** The number the quest's flag has when it opens. */
  open: number;
  optional: boolean;
  /** Its own flag, when the quest's does not say alone that it is done: 1 done, below 0 missed. */
  flag?: string;
  /** How many times it has happened, of something counted. */
  counter?: string;
}

/** A quest's steps as they are played. Each needed step, with those open together with it, is one stage, at the number
 *  of its first step; an optional step opens with the next stage (or `together` with the one before it, or the last) and
 *  stays open until the quest is over. */
export function storyQuestSteps(quest: Pick<StoryQuestWritten, "id" | "steps">): StepPlayed[] {
  const stages: number[][] = [];
  const stageOf = quest.steps.map((step, index) => {
    if (step.optional) return step.together && stages.length ? stages.length - 1 : stages.length;
    if (step.together && stages.length) stages.at(-1)!.push(index);
    else stages.push([index]);
    return stages.length - 1;
  });
  return quest.steps.map((step, index) => {
    const at = Math.min(stageOf[index]!, stages.length - 1);
    const stage = stages[at] ?? [0];
    const flag = storyQuestFlag(quest.id);
    return {
      // A quest begins at 1, also when an optional step is written before the first needed one.
      open: at <= 0 ? 1 : stage[0]! + 1,
      optional: !!step.optional,
      ...(step.optional || stage.length > 1 ? { flag: `${flag}-s${index + 1}` } : {}),
      ...(step.times ? { counter: `${flag}-n${index + 1}` } : {}),
    };
  });
}

/** Triggers that only ever happen once in a game: not for a step counted, nor a quest taken on again. */
const ONCE: readonly string[] = ["start", "turn", "day"];

/** How long a limit gives, for the Game Master. */
function limitText(limit: NonNullable<StoryQuestWritten["limit"]>): string {
  if ("turns" in limit) return `${limit.turns} ${limit.turns === 1 ? "reply" : "replies"}`;
  const days = Math.floor(limit.hours / 24);
  const hours = limit.hours % 24;
  return [
    ...(days ? [`${days} day${days === 1 ? "" : "s"}`] : []),
    ...(hours ? [`${hours} hour${hours === 1 ? "" : "s"}`] : []),
  ].join(" and ");
}

/** Whether somebody joins the party in the quest itself: it can't wait for them to be in it (Sonnet builder playtest,
 *  2026-12-31: a companion's quest with the companion as its reward could never begin). */
const storyQuestBrings = (quest: StoryQuestWritten, person: string): boolean =>
  [
    ...(quest.onBegin ?? []),
    ...(quest.reward ?? []),
    ...quest.steps.flatMap((step) => step.do ?? []),
    ...(quest.outcomes ?? []).flatMap((outcome) => outcome.do ?? []),
  ].some((act) => "recruit" in act && act.recruit === person);

/** The conditions for a quest to begin: its own, the quests before it done, and its companion along unless they join in it. */
function beginsIf(quest: StoryQuestWritten, byId: ReadonlyMap<string, StoryQuestWritten>): StoryCondition[] {
  return [
    ...storyQuestAfter(quest).flatMap(({ quest: id, is, outcome }): StoryCondition[] => {
      const before = byId.get(id);
      if (!before) return [];
      const flag = storyQuestFlag(id);
      const ending = outcome ? (before.outcomes ?? []).findIndex((each) => each.id === outcome) + 1 : 0;
      const done: Single = ending
        ? { flag: endFlag(flag), is: "=", value: ending }
        : { flag, is: "=", value: doneAt(before) };
      const failed: Single = { flag, is: "=", value: FAILED };
      return [is === "over" ? { any: [done, failed] } : is === "failed" ? failed : done];
    }),
    ...(quest.companion && !storyQuestBrings(quest, quest.companion)
      ? [{ party: quest.companion, is: "in" as const }]
      : []),
    ...(quest.if ?? []),
  ];
}

/** The script as it is played: who joins at the start, and every quest a flag and its events, before the script's own.
 *  `chosen` are the optional companions the player kept; all of them when it is not said. */
export function storyAsPlayed(story: StoryScript, chosen?: readonly unknown[]): StoryScript {
  if (!story.quests.length && !story.companions.length) return storyBranchesPlayed(story);
  const byId = new Map(story.quests.map((quest) => [quest.id, quest]));
  const flags: StoryFlag[] = [];
  const events: StoryEvent[] = [];
  const along = story.companions.filter((each) => !each.optional || !chosen || chosen.includes(each.person));
  if (along.length)
    events.push({ id: "party-begins", when: { on: "start" }, do: along.map(({ person }) => ({ recruit: person })) });
  for (const quest of story.quests) {
    const flag = storyQuestFlag(quest.id);
    const { title, summary, steps } = quest;
    const played = storyQuestSteps(quest);
    const stages = [...new Set(played.filter((step) => !step.optional).map((step) => step.open))];
    const openAt = (value: number) => steps.flatMap((step, index) => (played[index]!.open === value ? [step] : []));
    const underWay: StoryCondition[] = [
      { flag, is: ">=", value: 1 },
      { flag, is: "<", value: doneAt(quest) },
    ];
    /** While a step is there to do. */
    const isOpen = (index: number): StoryCondition[] => {
      const step = played[index]!;
      return [
        ...(step.optional
          ? [{ flag, is: ">=" as const, value: step.open }, underWay[1]!]
          : [{ flag, is: "=" as const, value: step.open }]),
        ...(step.flag ? [{ flag: step.flag, is: "=" as const, value: 0 }] : []),
      ];
    };
    // A quest that ends in a choice has its time until the choice is made: put to the player and left open, the deadline's
    // own ending never came (Sonnet builder playtest, 2027-01-01).
    const asks = (quest.reward ?? []).flatMap((action) => ("choose" in action ? [storyChoiceFlag(action.choose)] : []));
    const limited: StoryCondition[] = asks.length
      ? [
          underWay[0]!,
          { any: [underWay[1] as Single, ...asks.map((id) => ({ flag: id, is: "=" as const, value: STORY_ASKED }))] },
        ]
      : underWay;
    const limits: Array<[QuestPart, NonNullable<StoryQuestWritten["limit"]>, StoryCondition[], number?]> = [
      ...(quest.limit ? [["late", quest.limit, limited] as [QuestPart, typeof quest.limit, StoryCondition[]]] : []),
      ...steps.flatMap((step, index): Array<[QuestPart, typeof step.limit & {}, StoryCondition[], number]> =>
        step.limit ? [[`late-${index + 1}`, step.limit, isOpen(index), index]] : [],
      ),
    ];
    /** What any of its ways to fail does. */
    const failed = (tell: string, act: StoryEvent["do"] = []): StoryEvent["do"] => [
      { set: flag, value: FAILED },
      { tell },
      ...act,
      ...(quest.onFail ?? []),
    ];
    const timeFor = (what: string, limit: StoryQuestWritten["limit"]) =>
      limit ? ` The party has ${limitText(limit)} for ${what}; let them know that time matters.` : "";
    const put = (
      part: QuestPart,
      when: StoryEvent["when"],
      conditions: StoryCondition[],
      note: string,
      act: StoryEvent["do"],
      repeat = !!quest.again,
    ) =>
      events.push({
        id: eventId(quest.id, part),
        when,
        ...(conditions.length ? { if: conditions } : {}),
        ...(when.on === "gm" ? { gm: true as const, note: note.slice(0, 200) } : {}),
        ...(repeat ? { repeat: true as const } : {}),
        do: act,
      });
    /** What there is to do from a stage on, for the Game Master. */
    const toDo = (value: number) =>
      openAt(value)
        .map((step) => `${step.optional ? "(optional) " : ""}${step.text}${timeFor("that", step.limit)}`)
        .join(" / ");
    /** A stage behind the party: on to the next, or the quest is done. */
    const onward = (value: number): StoryEvent["do"] => {
      const next = stages[stages.indexOf(value) + 1];
      return [
        { set: flag, value: next ?? doneAt(quest) },
        { tell: next ? `In the quest "${title}" comes next: ${toDo(next)}` : `The quest "${title}" is done.` },
      ];
    };
    const rewardAfter = (value: number) => (value === stages.at(-1) ? (quest.reward ?? []) : []);
    const number = (id: string, more: Partial<StoryFlag> = {}) =>
      flags.push({ id, kind: "number", initial: 0, ...more } as StoryFlag);

    number(flag, {
      quest: {
        title,
        text: summary,
        hidden: true,
        steps: steps.map((step) => step.text),
        ...(quest.main ? { main: true as const } : {}),
        ...(quest.companion ? { companion: quest.companion } : {}),
        ...(quest.from ? { from: quest.from } : {}),
        ...(quest.place ? { place: quest.place } : {}),
        ...(limits.length ? { limits: limits.map(([part]) => eventId(quest.id, part)) } : {}),
        parts: played.map((step, index) => ({
          open: step.open,
          ...(step.optional ? { optional: true as const } : {}),
          ...(step.flag ? { flag: step.flag } : {}),
          ...(step.counter ? { counter: step.counter, times: steps[index]!.times } : {}),
        })),
        ...(quest.outcomes
          ? { ended: { flag: endFlag(flag), titles: quest.outcomes.map((outcome) => outcome.title) } }
          : {}),
        ...(quest.drop ? { drop: dropFlag(flag) } : {}),
      },
    });
    played.forEach((step, index) => {
      if (step.flag) number(step.flag);
      if (!step.counter) return;
      const { text, done, times } = steps[index]!;
      number(step.counter, {
        min: 0,
        max: times!,
        ...(done.on === "gm"
          ? {
              gm: true as const,
              note: `times so far, of ${times}, in the quest "${title}": ${text} (add as it happens, while that is there to do)`.slice(
                0,
                200,
              ),
            }
          : {}),
      });
    });
    if (quest.outcomes) number(endFlag(flag));
    if (quest.drop) number(dropFlag(flag));

    put(
      "begins",
      // "From the start" still waits for its companion, who joins on the first turn, and for the quests before it.
      !quest.begins || quest.begins.on === "start" ? { on: "flags" } : quest.begins,
      [...(quest.again ? [{ flag, is: "=" as const, value: 0 }] : []), ...beginsIf(quest, byId)],
      `the quest "${title}" begins (it is offered and the party takes it on)`,
      [
        { set: flag, value: 1 },
        { show: flag },
        {
          tell: `The quest "${title}" begins: ${summary}${timeFor("all of it", quest.limit)} First: ${toDo(1)}`,
        },
        ...(quest.onBegin ?? []),
      ],
    );
    // Before the steps, so an ending that says more than the last step wins on the turn both happen.
    quest.outcomes?.forEach((outcome, index) =>
      put(
        `end-${index + 1}`,
        outcome.on,
        [...(outcome.last ? [{ flag, is: "=" as const, value: stages.at(-1)! }] : underWay), ...(outcome.if ?? [])],
        `the quest "${title}" is done this way: ${outcome.title}`,
        [
          { set: flag, value: doneAt(quest) },
          { set: endFlag(flag), value: index + 1 },
          { tell: `The quest "${title}" is done, and ended so: ${outcome.title}` },
          ...(outcome.tell ? [{ tell: outcome.tell }] : []),
          ...(outcome.do ?? []),
        ],
      ),
    );
    steps.forEach((step, index) => {
      const { open, optional, flag: own, counter } = played[index]!;
      const doing = [...isOpen(index), ...(step.if ?? [])];
      if (counter && step.done.on !== "gm")
        put(
          `tick-${index + 1}`,
          step.done,
          [...doing, { flag: counter, is: "<", value: step.times! }],
          "",
          [{ add: counter, amount: 1 }],
          true,
        );
      put(
        index + 1,
        counter ? { on: "flags" } : step.done,
        counter ? [...doing, { flag: counter, is: ">=", value: step.times! }] : doing,
        `this step of the quest "${title}" is done: ${step.text}`,
        [
          ...(own ? [{ set: own, value: 1 }] : []),
          ...(step.tell ? [{ tell: step.tell }] : []),
          { tell: `In the quest "${title}" ${optional ? "something optional" : "a step"} is done: ${step.text}` },
          ...(own ? [] : onward(open)),
          ...(step.do ?? []),
          ...(own ? [] : rewardAfter(open)),
        ],
      );
    });
    for (const value of stages) {
      const together = played.filter((step) => step.open === value && !step.optional && step.flag);
      if (!together.length) continue;
      put(
        `stage-${value}`,
        { on: "flags" },
        [{ flag, is: "=", value }, ...together.map((step) => ({ flag: step.flag!, is: ">=" as const, value: 1 }))],
        "",
        [...onward(value), ...rewardAfter(value)],
      );
    }
    // After the steps, so one done on the very turn its time is up still counts.
    for (const [part, limit, held, index] of limits) {
      const step = index === undefined ? undefined : steps[index]!;
      const up = `Time is up for ${step ? `this in the quest "${title}": ${step.text}` : `the quest "${title}".`}`;
      const more = limit.tell ? ` ${limit.tell}` : "";
      put(
        part,
        "turns" in limit ? { on: "lasts", turns: limit.turns } : { on: "lasts", hours: limit.hours },
        held,
        "",
        // Something optional is only missed; the quest goes on.
        step?.optional
          ? [
              { set: played[index!]!.flag!, value: FAILED },
              { tell: `${up} It was optional, and the quest goes on.${more}` },
              ...(limit.do ?? []),
            ]
          : [
              ...failed(`${up} The quest has failed.${more}`, limit.do),
              ...(step
                ? []
                : asks.map((id) => ({ set: id, value: 0, if: [{ flag: id, is: "=" as const, value: STORY_ASKED }] }))),
            ],
      );
    }
    quest.fails?.forEach((way, index) =>
      put(
        failsPart(index),
        way.on,
        [...underWay, ...(way.if ?? [])],
        `the quest "${title}" can no longer be done${way.tell ? `: ${way.tell}` : ""}`,
        failed(way.tell ?? `The quest "${title}" has failed.`, way.do),
      ),
    );
    if (quest.drop)
      put(
        "dropped",
        { on: "flags" },
        [...underWay, { flag: dropFlag(flag), is: ">=", value: 1 }],
        "",
        failed(`The player has given up the quest "${title}". It has failed; show what comes of that.`),
      );
    if (quest.again) {
      const done: Single = { flag, is: "=", value: doneAt(quest) };
      put(
        "again",
        { on: "lasts", hours: quest.again.hours },
        [quest.again.lost ? { any: [done, { flag, is: "=", value: FAILED }] } : done],
        "",
        [
          { set: flag, value: 0 },
          ...[
            ...played.flatMap((step) => [step.flag, step.counter]),
            quest.outcomes && endFlag(flag),
            quest.drop && dropFlag(flag),
          ].flatMap((id) => (id ? [{ set: id, value: 0 }] : [])),
          { tell: `The quest "${title}" can be taken on again.` },
        ],
      );
    }
  }
  return storyBranchesPlayed({
    ...story,
    quests: [],
    companions: [],
    flags: [...flags, ...story.flags],
    events: [...events, ...story.events],
  });
}

/** What is wrong with the quests themselves; what they name in the world is checked on what they are made into. */
export function storyQuestIssues(story: StoryScript): string[] {
  const issues: string[] = [];
  const byId = new Map(story.quests.map((quest) => [quest.id, quest]));
  const seen = new Set<string>();
  if (new Set(story.companions.map((each) => each.person)).size < story.companions.length)
    issues.push("A starting companion is listed twice.");
  for (const quest of story.quests) {
    const where = `Quest "${quest.id}"`;
    if (seen.has(quest.id)) issues.push(`Two quests are called "${quest.id}".`);
    seen.add(quest.id);
    for (const { quest: id, is, outcome } of storyQuestAfter(quest)) {
      if (!byId.has(id)) issues.push(`${where}: no quest "${id}" to come after.`);
      else if (outcome && (is !== "done" || !byId.get(id)!.outcomes?.some((each) => each.id === outcome)))
        issues.push(`${where}: the quest "${id}" has no ending "${outcome}" to come after.`);
    }
    // A quest that waits for itself, straight or through others, never begins.
    const waits = new Set<string>();
    const before = (id: string) => storyQuestAfter(byId.get(id) ?? {}).map((each) => each.quest);
    const queue = before(quest.id);
    for (let id = queue.pop(); id !== undefined; id = queue.pop()) {
      if (waits.has(id)) continue;
      waits.add(id);
      queue.push(...before(id));
    }
    if (waits.has(quest.id)) issues.push(`${where}: it waits for itself.`);
    quest.steps.forEach((step, index) => {
      const at = `${where}, step ${index + 1}`;
      if (step.done.on === "flags" && !step.if?.length) issues.push(`${at}: nothing says when it is done.`);
      if (step.times && [...ONCE, "flags", "lasts"].includes(step.done.on))
        issues.push(`${at}: what finishes it happens once, so it cannot be counted.`);
    });
    if (quest.steps.every((step) => step.optional))
      issues.push(`${where}: every step is optional, so nothing ends it.`);
    const endings = new Set<string>();
    for (const outcome of quest.outcomes ?? []) {
      if (endings.has(outcome.id)) issues.push(`${where}: two of its endings are called "${outcome.id}".`);
      endings.add(outcome.id);
      if (outcome.on.on === "flags" && !outcome.if?.length)
        issues.push(`${where}, "${outcome.title}": nothing says when it ends so.`);
    }
    if (
      quest.again &&
      [quest.begins, ...quest.steps.map((step) => step.done), ...(quest.outcomes ?? []).map((each) => each.on)].some(
        (when) => when && when.on !== "start" && ONCE.includes(when.on),
      )
    )
      issues.push(`${where}: it can be taken on again, but waits for a day or a turn that comes once.`);
    quest.fails?.forEach((way, index) => {
      if (way.on.on === "flags" && !way.if?.length)
        issues.push(`${where}, way to fail ${index + 1}: nothing says when it has failed.`);
    });
  }
  return issues;
}

/** An issue with what a quest was made into, in the words of the quest. */
export function storyQuestIssueText(story: StoryScript, issue: string): string {
  if (issue.startsWith('Event "party-begins"')) return issue.replace('Event "party-begins"', "Starting companions");
  for (const quest of story.quests) {
    const flag = `Flag "${storyQuestFlag(quest.id)}"`;
    if (issue.startsWith(flag)) return `Quest "${quest.id}"${issue.slice(flag.length)}`;
    const parts: Array<[QuestPart, string]> = [
      ["begins", "begins"],
      ["late", "its time running out"],
      ...quest.steps.flatMap((_, index): Array<[QuestPart, string]> => [
        [index + 1, `step ${index + 1}`],
        [`tick-${index + 1}`, `step ${index + 1}`],
        [`late-${index + 1}`, `step ${index + 1}, its time running out`],
        [`stage-${index + 1}`, `step ${index + 1}`],
      ]),
      ...(quest.outcomes ?? []).map((each, index): [QuestPart, string] => [`end-${index + 1}`, `"${each.title}"`]),
      ["dropped", "being given up"],
      ["again", "being taken on again"],
      ...(quest.fails ?? []).map((_, index): [QuestPart, string] => [failsPart(index), `way to fail ${index + 1}`]),
    ];
    for (const [part, name] of parts) {
      const event = `Event "${eventId(quest.id, part)}"`;
      if (issue.startsWith(event)) return `Quest "${quest.id}", ${name}${issue.slice(event.length)}`;
    }
  }
  return issue;
}

/** The tags that put a story where a maker's test begins (Capability API 1.889): each named flag at its value, a quest
 *  under way or behind the party begun and in the log, as if the Game Master had told it. `story` as it is played.
 *  Null when a flag is not the story's, or cannot be what it is given. */
export function storyStartedAt(story: StoryScript, flags: Record<string, boolean | number>): string | null {
  const declared = new Map(story.flags.map((flag) => [flag.id, flag]));
  const begins = new Set(story.events.map((event) => event.id));
  const tags: string[] = [];
  for (const [id, value] of Object.entries(flags)) {
    const flag = declared.get(id);
    if (!flag || typeof value !== (flag.kind === "bool" ? "boolean" : "number")) return null;
    if (value === flag.initial) continue;
    const begun = `${id}-begins`;
    tags.push(
      `[story: result="ok"${begins.has(begun) ? ` event="${begun}"` : ""} set="${id}=${value}"${flag.quest ? ` show="${id}"` : ""}]`,
    );
  }
  return tags.join("");
}
