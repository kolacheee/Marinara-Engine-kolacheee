// Company talk (the owner, 2026-12-25: "Something like camp/company talk would be really nice and immersive to have"):
// the player sits down with the company, and two or three of them talk among themselves. The Engine picks who and about
// what, from what lies between them and has lain longest, so no two evenings are alike; the Game Master writes it.
import { gameBondPairs, type GameBondBook } from "./game-bonds.js";

export type CompanyTalkKind = "bond" | "story" | "captive" | "trouble" | "fight" | "player" | "small";
export interface CompanyTalkPast {
  day: number;
  kind: CompanyTalkKind;
  who: string[];
  about?: string;
}
export interface CompanyTalk {
  kind: CompanyTalkKind;
  who: string[];
  /** What it is about, for the Game Master. */
  about: string;
}
export interface CompanyTalkInput {
  /** Who is there, the player's own character left out. */
  names: readonly string[];
  bonds: GameBondBook;
  /** Unfinished stories of their own, by name. */
  stories: ReadonlyArray<{ name: string; arc: string }>;
  captives: readonly string[];
  /** Those unhappy with the company. */
  unhappy: readonly string[];
  /** A fight since they last sat down. */
  fought: boolean;
  player: string;
  past: readonly CompanyTalkPast[];
}

const SMALL = [
  "the worst meal any of them has eaten, and who cooked it",
  "what they would do with more money than they could spend",
  "home: whether there is one, and who would open the door",
  "a superstition one of them keeps and another laughs at",
  "who snores, who hogs the blanket and who never takes the last watch",
  "a tale one of them tells badly and another knows the true end of",
  "what they were before this, and what they were bad at",
  "a game, a song or a bet to pass the evening",
  "somebody they once loved, or thought they did",
  "what they will do when all this is over",
] as const;

/** Who talks tonight and about what: what is weightiest among them that they have not just talked of. */
export function companyTalk(input: CompanyTalkInput, random: () => number): CompanyTalk | null {
  const { names, past } = input;
  if (!names.length) return null;
  const recent = past.slice(-4);
  const lately = new Map(names.map((name) => [name, recent.filter((talk) => talk.who.includes(name)).length]));
  // the quiet ones get their turn
  const others = (taken: readonly string[]) =>
    names
      .filter((name) => !taken.includes(name))
      .map((name) => ({ name, at: lately.get(name)! + random() }))
      .sort((a, b) => a.at - b.at)
      .map((each) => each.name);
  const joined = (who: string[], most = names.length > 2 && random() < 0.5 ? 3 : 2) =>
    [...who, ...others(who)].slice(0, Math.max(who.length, most));
  const options: Array<CompanyTalk & { weight: number }> = [];
  const [strong] = gameBondPairs(input.bonds, names).filter(
    (pair) =>
      !past.slice(-3).some((talk) => talk.kind === "bond" && talk.who.includes(pair.a) && talk.who.includes(pair.b)),
  );
  if (strong)
    options.push({
      kind: "bond",
      who: joined([strong.a, strong.b]),
      about: `what is between ${strong.a} and ${strong.b}${strong.why ? ` since ${strong.why}` : ""}${strong.value < 0 ? ": it comes out in the open, over something small" : ""}`,
      weight: 2 + Math.abs(strong.value) / 25,
    });
  const story = input.stories
    .filter(
      ({ name }) =>
        names.includes(name) && !past.slice(-3).some((talk) => talk.kind === "story" && talk.who[0] === name),
    )
    .map((each) => ({ ...each, at: random() }))
    .sort((a, b) => a.at - b.at)[0];
  if (story)
    options.push({
      kind: "story",
      who: joined([story.name]),
      about: `something ${story.name} carries with them (${story.arc}): one piece of it slips out or is asked after, not the whole`,
      weight: 4,
    });
  if (input.captives.length)
    options.push({
      kind: "captive",
      who: joined([]),
      about: `${input.captives.join(" and ")}, held captive: whose fault it was, and what is to be done`,
      weight: 6,
    });
  const [sour] = input.unhappy.filter((name) => names.includes(name));
  if (sour)
    options.push({
      kind: "trouble",
      who: joined([sour]),
      about: `what ${sour} has had enough of in how this company is run, said to another of them before it is said to ${input.player}`,
      weight: 5,
    });
  if (input.fought)
    options.push({
      kind: "fight",
      who: joined([]),
      about: "the last fight: who did what, who froze, who owes whom",
      weight: 4,
    });
  options.push({
    kind: "player",
    who: joined([]),
    about: `${input.player}: what they make of the way ${input.player} leads, with ${input.player} within earshot`,
    weight: 2,
  });
  const used = new Set(past.map((talk) => talk.about));
  const fresh = SMALL.filter((each) => !used.has(each));
  const small = (fresh.length ? fresh : SMALL)[Math.floor(random() * (fresh.length || SMALL.length))]!;
  options.push({ kind: "small", who: joined([]), about: small, weight: 3 });
  // not the same kind of evening twice running
  const last = past.at(-1)?.kind;
  const open = options.filter((option) => option.kind !== last);
  const pool = open.length ? open : options;
  let roll = random() * pool.reduce((sum, option) => sum + option.weight, 0);
  const picked = pool.find((option) => (roll -= option.weight) < 0) ?? pool.at(-1)!;
  return { kind: picked.kind, who: picked.who, about: picked.about };
}

/** The scene as the Game Master is asked for it. */
export function companyTalkText(talk: CompanyTalk, place: string, player: string): string {
  const [first, ...rest] = talk.who;
  return [
    `The player asked to sit down and talk with the company ${place}. This reply is only that scene.`,
    rest.length
      ? `${[first, ...rest].join(", ").replace(/, ([^,]*)$/u, " and $1")} talk among themselves about ${talk.about}.`
      : `${first} talks with ${player} about ${talk.about}.`,
    `Write it mostly as their own dialogue, eight to fourteen lines, each in their own voice, answering and interrupting one another; ${player} is there and hears it, and does not speak unless the player writes it.`,
    "Let them disagree, joke or fall silent, and leave every question open. Do not add danger, strangers, news or a new job, do not recap the plot, and do not let them mention anything they could not know.",
    "End at a point where the player can join in, take a side, ask something or leave it, and offer those as choices.",
    'Add [world: minutes="30"], and [bond: ...] or [plot: companion="Name" step="touched"] only if the talk changed something.',
  ].join(" ");
}
