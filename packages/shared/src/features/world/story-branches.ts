// Where a story parts ways (the owner, 2026-12-26: choices and skill checks, each result with its own consequences, and
// twists hinted at before they come out): what a maker writes, made into flags and events the story already plays.
import type { StoryCondition, StoryEvent, StoryFlag, StoryScript } from "./story.js";

/** The flag that says where a choice stands: 0 not asked, -1 the player has to choose, 1 chosen. */
export const storyChoiceFlag = (choice: string) => `choice-${choice}`;
/** The yes-or-no flag of one option, true once it is the one chosen; also the event that plays it. */
export const storyOptionFlag = (choice: string, option: string) => `choice-${choice}-${option}`;
/** The flag that says how a check came out: 0 not rolled, -1 to be rolled, 1 passed, 2 failed. */
export const storyCheckFlag = (check: string) => `check-${check}`;
/** The flag that says how far a twist is out: 0 nobody knows of it, 1 it is hinted at, 2 it is out. */
export const storyTwistFlag = (twist: string) => `twist-${twist}`;
export const STORY_ASKED = -1;
export const STORY_PASSED = 1;
export const STORY_FAILED = 2;

type Act = StoryEvent["do"][number];

/** Whether a script has any of it to be made into flags and events. */
const branches = (story: StoryScript) => story.choices.length + story.checks.length + story.twists.length > 0;

/** An action on a choice, a check or a twist, as what it sets. */
function played(action: Act, twists: ReadonlyMap<string, StoryScript["twists"][number]>): Act[] {
  const only = action.if ? { if: action.if } : {};
  if ("choose" in action) return [{ set: storyChoiceFlag(action.choose), value: STORY_ASKED, ...only }];
  if ("check" in action) return [{ set: storyCheckFlag(action.check), value: STORY_ASKED, ...only }];
  if ("hint" in action) return [{ set: storyTwistFlag(action.hint), value: 1, ...only }];
  if ("reveal" in action) {
    const twist = twists.get(action.reveal);
    return [
      { set: storyTwistFlag(action.reveal), value: 2, ...only },
      ...(twist
        ? [
            {
              tell: `This comes out now, and changes how the players see things: ${twist.truth}`.slice(0, 600),
              ...only,
            },
          ]
        : []),
    ];
  }
  return [action];
}

/** The script with its choices, checks and twists as flags, events and directions, before its own. Quests are flags and
 *  events by then, so what they do can ask, roll and hint too. */
export function storyBranchesPlayed(story: StoryScript): StoryScript {
  if (!branches(story)) return story;
  const twists = new Map(story.twists.map((twist) => [twist.id, twist]));
  const flags: StoryFlag[] = [];
  const events: StoryEvent[] = [];
  const told = (tell: string | undefined): Act[] => (tell ? [{ tell }] : []);
  for (const choice of story.choices) {
    const flag = storyChoiceFlag(choice.id);
    flags.push({
      id: flag,
      kind: "number",
      initial: 0,
      choice: {
        ...(choice.text ? { text: choice.text } : {}),
        options: choice.options.map((option) => ({ id: option.id, text: option.text })),
      },
    });
    for (const option of choice.options) {
      flags.push({ id: storyOptionFlag(choice.id, option.id), kind: "bool", initial: false });
      events.push({
        id: storyOptionFlag(choice.id, option.id),
        when: { on: "chosen", choice: choice.id, option: option.id },
        if: [{ flag, is: "=", value: STORY_ASKED }, ...(option.if ?? [])],
        repeat: true,
        gm: true,
        do: [
          { set: flag, value: 1 },
          ...choice.options.map((each) => ({
            set: storyOptionFlag(choice.id, each.id),
            value: each.id === option.id,
          })),
          { tell: `The player has chosen "${option.text}". Go on from that; what comes of it is settled.` },
          ...told(option.tell),
          ...(option.do ?? []),
        ],
      });
    }
  }
  for (const check of story.checks) {
    const flag = storyCheckFlag(check.id);
    const { skill, difficulty, who, what } = check;
    flags.push({
      id: flag,
      kind: "number",
      initial: 0,
      check: { skill, difficulty, ...(who ? { who } : {}), ...(what ? { what } : {}) },
    });
    for (const result of ["pass", "fail"] as const) {
      const comes = check[result];
      if (!comes?.tell && !comes?.do?.length) continue;
      events.push({
        id: `${flag}-${result}`,
        when: { on: "rolled", check: check.id, result },
        repeat: true,
        do: [...told(comes.tell), ...(comes.do ?? [])],
      });
    }
  }
  for (const twist of story.twists) flags.push({ id: storyTwistFlag(twist.id), kind: "number", initial: 0 });
  return {
    ...story,
    choices: [],
    checks: [],
    twists: [],
    flags: [...flags, ...story.flags],
    directions: [
      ...story.twists.map((twist) => ({
        id: storyTwistFlag(twist.id),
        text: `The players don't know this yet, so never say it: ${twist.truth} ${twist.hint ? `Leave signs of it: ${twist.hint}` : "Leave small signs of it that make sense once it is out."}`.slice(
          0,
          600,
        ),
        if: [{ flag: storyTwistFlag(twist.id), is: "=" as const, value: 1 }] as StoryCondition[],
      })),
      ...story.directions,
    ],
    events: [...events, ...story.events].map((event) => ({
      ...event,
      do: event.do.flatMap((action) => played(action, twists)),
    })),
  };
}

/** What is wrong with the choices, checks and twists themselves; what they do is checked on what they are made into. */
export function storyBranchIssues(story: StoryScript, all: readonly StoryEvent[]): string[] {
  const issues: string[] = [];
  const ids = (what: string, list: ReadonlyArray<{ id: string }>) => {
    const seen = new Set<string>();
    for (const { id } of list) {
      if (seen.has(id)) issues.push(`Two ${what} are called "${id}".`);
      seen.add(id);
    }
    return seen;
  };
  ids("choices", story.choices);
  const checks = ids("skill checks", story.checks);
  const twists = ids("twists", story.twists);
  const choices = new Map(story.choices.map((choice) => [choice.id, choice]));
  for (const choice of story.choices) {
    ids(`options of the choice "${choice.id}"`, choice.options);
    const texts = choice.options.map((option) => storyChoiceSaid(option.text));
    if (new Set(texts).size < texts.length) issues.push(`Choice "${choice.id}": two of its options say the same.`);
  }
  for (const event of all) {
    const where = `Event "${event.id}"`;
    const { when } = event;
    if (when.on === "chosen" && !choices.get(when.choice)?.options.some((option) => option.id === when.option))
      issues.push(`${where}: no choice "${when.choice}" with the option "${when.option}".`);
    if (when.on === "rolled" && !checks.has(when.check)) issues.push(`${where}: no skill check "${when.check}".`);
    for (const action of event.do) {
      if ("choose" in action && !choices.has(action.choose)) issues.push(`${where}: no choice "${action.choose}".`);
      if ("check" in action && !checks.has(action.check)) issues.push(`${where}: no skill check "${action.check}".`);
      if ("hint" in action && !twists.has(action.hint)) issues.push(`${where}: no twist "${action.hint}".`);
      if ("reveal" in action && !twists.has(action.reveal)) issues.push(`${where}: no twist "${action.reveal}".`);
    }
  }
  return issues;
}

/** An issue with what a choice or a check was made into, in the words of the choice or check. */
export function storyBranchIssueText(story: StoryScript, issue: string): string {
  for (const choice of story.choices)
    for (const option of choice.options) {
      const event = `Event "${storyOptionFlag(choice.id, option.id)}"`;
      if (issue.startsWith(event)) return `Choice "${choice.id}", "${option.text}"${issue.slice(event.length)}`;
    }
  for (const check of story.checks)
    for (const [result, said] of [
      ["pass", "when it is passed"],
      ["fail", "when it fails"],
    ] as const) {
      const event = `Event "${storyCheckFlag(check.id)}-${result}"`;
      if (issue.startsWith(event)) return `Skill check "${check.id}", ${said}${issue.slice(event.length)}`;
    }
  return issue;
}

/** An option as it is compared with what the player sends. */
export const storyChoiceSaid = (text: string) =>
  text
    .trim()
    .replace(/^["'“”]+|["'“”.!]+$/gu, "")
    .replace(/[‘’]/gu, "'")
    .replace(/\s+/gu, " ")
    .toLowerCase();

/** Whether the player's message is this option: picked on its card, or typed as it stands. */
export function storyOptionTaken(message: string | null | undefined, option: string): boolean {
  if (!message) return false;
  const wanted = storyChoiceSaid(option);
  return (
    [...message.matchAll(/\[choice:([^[\]]*)\]/giu)].some(([, said]) => storyChoiceSaid(said ?? "") === wanted) ||
    storyChoiceSaid(message) === wanted
  );
}
