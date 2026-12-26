// Quests as a maker writes them (the owner, 2026-12-26: quests and questlines with or without prerequisites, a main
// questline, companions' own quests), made into what a story already plays: a flag that counts the quest's steps and one
// event for its start, each step and its failing. Prerequisites are conditions on other quests' flags.
import type { StoryCondition, StoryEvent, StoryFlag, StoryScript } from "./story.js";

type StoryQuestWritten = StoryScript["quests"][number];

/** The flag a quest is counted in, for a story's own conditions too: 0 not begun, 1 on its first step. */
export const storyQuestFlag = (questId: string) => `quest-${questId}`;
const eventId = (questId: string, part: number | "begins" | "fails") => `quest-${questId}-${part}`;
/** The flag's value once the quest is done, and once it has failed. */
const doneAt = (quest: StoryQuestWritten) => quest.steps.length + 1;
const FAILED = -1;

/** The conditions for a quest to begin: its own, the quests before it done, and its companion along. */
function beginsIf(quest: StoryQuestWritten, byId: ReadonlyMap<string, StoryQuestWritten>): StoryCondition[] {
  return [
    ...(quest.after ?? []).flatMap((id): StoryCondition[] => {
      const before = byId.get(id);
      return before ? [{ flag: storyQuestFlag(id), is: "=", value: doneAt(before) }] : [];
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
    const put = (
      part: number | "begins" | "fails",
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
        { tell: `The quest "${title}" begins: ${summary} First step: ${steps[0]!.text}` },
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
              ? `In the quest "${title}" a step is done: ${step.text} Next: ${next.text}`
              : `The quest "${title}" is done.`,
          },
          ...(next ? [] : (quest.reward ?? [])),
        ],
      );
    });
    if (quest.fails)
      put(
        "fails",
        quest.fails.on,
        [{ flag, is: ">=", value: 1 }, { flag, is: "<", value: doneAt(quest) }, ...(quest.fails.if ?? [])],
        `the quest "${title}" can no longer be done`,
        [{ set: flag, value: FAILED }, { tell: quest.fails.tell ?? `The quest "${title}" has failed.` }],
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
    for (const id of quest.after ?? []) if (!byId.has(id)) issues.push(`${where}: no quest "${id}" to come after.`);
    // A quest that waits for itself, straight or through others, never begins.
    const waits = new Set<string>();
    const queue = [...(quest.after ?? [])];
    for (let id = queue.pop(); id !== undefined; id = queue.pop()) {
      if (waits.has(id)) continue;
      waits.add(id);
      queue.push(...(byId.get(id)?.after ?? []));
    }
    if (waits.has(quest.id)) issues.push(`${where}: it waits for itself.`);
    quest.steps.forEach((step, index) => {
      if (step.done.on === "flags" && !step.if?.length)
        issues.push(`${where}, step ${index + 1}: nothing says when it is done.`);
    });
    if (quest.fails?.on.on === "flags" && !quest.fails.if?.length)
      issues.push(`${where}: nothing says when it has failed.`);
  }
  return issues;
}

/** An issue with what a quest was made into, in the words of the quest. */
export function storyQuestIssueText(story: StoryScript, issue: string): string {
  if (issue.startsWith('Event "party-begins"')) return issue.replace('Event "party-begins"', "Starting companions");
  for (const quest of story.quests) {
    const flag = `Flag "${storyQuestFlag(quest.id)}"`;
    if (issue.startsWith(flag)) return `Quest "${quest.id}"${issue.slice(flag.length)}`;
    for (const part of ["begins", "fails", ...quest.steps.map((_, index) => index + 1)] as const) {
      const event = `Event "${eventId(quest.id, part as number)}"`;
      if (issue.startsWith(event))
        return `Quest "${quest.id}", ${typeof part === "number" ? `step ${part}` : part}${issue.slice(event.length)}`;
    }
  }
  return issue;
}
