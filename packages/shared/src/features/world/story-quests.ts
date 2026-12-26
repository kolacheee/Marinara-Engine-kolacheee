// Quests as a maker writes them (the owner, 2026-12-26: quests and questlines with or without prerequisites, a main
// questline, companions' own quests), made into what a story already plays: a flag that counts the quest's steps and one
// event for its start, each step and its failing. Prerequisites are conditions on other quests' flags.
import type { StoryCondition, StoryEvent, StoryFlag, StoryScript } from "./story.js";

type StoryQuestWritten = StoryScript["quests"][number];

/** The flag a quest is counted in, for a story's own conditions too: 0 not begun, 1 on its first step. */
export const storyQuestFlag = (questId: string) => `quest-${questId}`;
/** The part of a quest an event plays: its beginning, a step being done, its time or a step's running out, a way it fails. */
type QuestPart = number | "begins" | "late" | `late-${number}` | "fails" | `fails-${number}`;
const eventId = (questId: string, part: QuestPart) => `quest-${questId}-${part}`;
const failsPart = (index: number): QuestPart => (index ? `fails-${index + 1}` : "fails");
/** The flag's value once the quest is done, and once it has failed. */
const doneAt = (quest: StoryQuestWritten) => quest.steps.length + 1;
const FAILED = -1;

type Single = Exclude<StoryCondition, { any: unknown }>;

/** The quests one waits for, and what for: done, unless it says failed, or over either way. */
export function storyQuestAfter(quest: Pick<StoryQuestWritten, "after">) {
  return (quest.after ?? []).map((each) => (typeof each === "string" ? { quest: each, is: "done" as const } : each));
}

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

/** The conditions for a quest to begin: its own, the quests before it done, and its companion along. */
function beginsIf(quest: StoryQuestWritten, byId: ReadonlyMap<string, StoryQuestWritten>): StoryCondition[] {
  return [
    ...storyQuestAfter(quest).flatMap(({ quest: id, is }): StoryCondition[] => {
      const before = byId.get(id);
      if (!before) return [];
      const flag = storyQuestFlag(id);
      const done: Single = { flag, is: "=", value: doneAt(before) };
      const failed: Single = { flag, is: "=", value: FAILED };
      return [is === "over" ? { any: [done, failed] } : is === "failed" ? failed : done];
    }),
    ...(quest.companion ? [{ party: quest.companion, is: "in" as const }] : []),
    ...(quest.if ?? []),
  ];
}

/** The script as it is played: who joins at the start, and every quest a flag and its events, before the script's own.
 *  `chosen` are the optional companions the player kept; all of them when it is not said. */
export function storyAsPlayed(story: StoryScript, chosen?: readonly unknown[]): StoryScript {
  if (!story.quests.length && !story.companions.length) return story;
  const byId = new Map(story.quests.map((quest) => [quest.id, quest]));
  const flags: StoryFlag[] = [];
  const events: StoryEvent[] = [];
  const along = story.companions.filter((each) => !each.optional || !chosen || chosen.includes(each.person));
  if (along.length)
    events.push({ id: "party-begins", when: { on: "start" }, do: along.map(({ person }) => ({ recruit: person })) });
  for (const quest of story.quests) {
    const flag = storyQuestFlag(quest.id);
    const { title, summary, steps } = quest;
    const limits: Array<[QuestPart, NonNullable<StoryQuestWritten["limit"]>, StoryCondition[]]> = [
      ...(quest.limit
        ? [
            [
              "late",
              quest.limit,
              [
                { flag, is: ">=", value: 1 },
                { flag, is: "<", value: doneAt(quest) },
              ],
            ] as const,
          ]
        : []),
      ...steps.flatMap((step, index) =>
        step.limit ? [[`late-${index + 1}`, step.limit, [{ flag, is: "=", value: index + 1 }]] as const] : [],
      ),
    ].map(([part, limit, held]) => [part as QuestPart, limit, [...held] as StoryCondition[]]);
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
    ) =>
      events.push({
        id: eventId(quest.id, part),
        when,
        ...(conditions.length ? { if: conditions } : {}),
        ...(when.on === "gm" ? { gm: true as const, note } : {}),
        do: act,
      });
    flags.push({
      id: flag,
      kind: "number",
      initial: 0,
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
      },
    });
    put(
      "begins",
      // "From the start" still waits for its companion, who joins on the first turn, and for the quests before it.
      !quest.begins || quest.begins.on === "start" ? { on: "flags" } : quest.begins,
      beginsIf(quest, byId),
      `the quest "${title}" begins (it is offered and the party takes it on)`,
      [
        { set: flag, value: 1 },
        { show: flag },
        {
          tell: `The quest "${title}" begins: ${summary} First step: ${steps[0]!.text}${timeFor("all of it", quest.limit)}${timeFor("this step", steps[0]!.limit)}`,
        },
        ...(quest.onBegin ?? []),
      ],
    );
    steps.forEach((step, index) => {
      const next = steps[index + 1];
      put(
        index + 1,
        step.done,
        [{ flag, is: "=", value: index + 1 }, ...(step.if ?? [])],
        `this step of the quest "${title}" is done: ${step.text}`.slice(0, 200),
        [
          { set: flag, value: index + 2 },
          ...(step.tell ? [{ tell: step.tell }] : []),
          {
            tell: next
              ? `In the quest "${title}" a step is done: ${step.text} Next: ${next.text}${timeFor("that", next.limit)}`
              : `The quest "${title}" is done.`,
          },
          ...(step.do ?? []),
          ...(next ? [] : (quest.reward ?? [])),
        ],
      );
    });
    // After the steps, so one done on the very turn its time is up still counts.
    for (const [part, limit, held] of limits) {
      const step = part === "late" ? undefined : steps[Number(part.toString().slice("late-".length)) - 1];
      put(
        part,
        "turns" in limit ? { on: "lasts", turns: limit.turns } : { on: "lasts", hours: limit.hours },
        held,
        "",
        failed(
          `Time is up${step ? ` for this step of the quest "${title}": ${step.text}` : ` for the quest "${title}".`} The quest has failed.${limit.tell ? ` ${limit.tell}` : ""}`,
          limit.do,
        ),
      );
    }
    quest.fails?.forEach((way, index) =>
      put(
        failsPart(index),
        way.on,
        [{ flag, is: ">=", value: 1 }, { flag, is: "<", value: doneAt(quest) }, ...(way.if ?? [])],
        `the quest "${title}" can no longer be done${way.tell ? `: ${way.tell}` : ""}`.slice(0, 200),
        failed(way.tell ?? `The quest "${title}" has failed.`, way.do),
      ),
    );
  }
  return {
    ...story,
    quests: [],
    companions: [],
    flags: [...flags, ...story.flags],
    events: [...events, ...story.events],
  };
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
    for (const { quest: id } of storyQuestAfter(quest))
      if (!byId.has(id)) issues.push(`${where}: no quest "${id}" to come after.`);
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
      if (step.done.on === "flags" && !step.if?.length)
        issues.push(`${where}, step ${index + 1}: nothing says when it is done.`);
    });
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
        [`late-${index + 1}`, `step ${index + 1}, its time running out`],
      ]),
      ...(quest.fails ?? []).map((_, index): [QuestPart, string] => [failsPart(index), `way to fail ${index + 1}`]),
    ];
    for (const [part, name] of parts) {
      const event = `Event "${eventId(quest.id, part)}"`;
      if (issue.startsWith(event)) return `Quest "${quest.id}", ${name}${issue.slice(event.length)}`;
    }
  }
  return issue;
}
