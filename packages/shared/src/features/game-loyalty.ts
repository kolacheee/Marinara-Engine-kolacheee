// Loyalty (3D Overworld plan, phase 9): how content each companion is with the company, from 0 to 100, what each likes
// and dislikes doing, and when one brings up a matter of their own or walks out. Pure: the server says what happened,
// the Party pane shows where they stand and the Game Master plays it. The player's own character has none.
import { isJsonRecord } from "../utils/json-record.js";
import { GAME_LIFE_SKILLS, type GameLifeSkill } from "./game-life-skills.js";

export type GameLoyaltyWork = GameLifeSkill | "guarding";

export interface GameLoyalty {
  value: number;
  /** The game day their work last counted toward it: once a day. */
  worked?: number;
  /** The day they said they would leave if nothing changes. */
  warned?: number;
  /** Their personal matter: brought up, or seen through. */
  matter?: "raised" | "settled";
}
/** Kept in the game's metadata as `gameLoyalty`, by lower-case name. */
export type GameLoyaltyBook = Record<string, GameLoyalty>;

export const GAME_LOYALTY_START = 50;
/** Days between a companion's warning and their leaving. */
export const GAME_LOYALTY_NOTICE_DAYS = 14;

export type GameLoyaltyBand = "devoted" | "loyal" | "steady" | "unhappy" | "leaving";
export function gameLoyaltyBand(value: number): GameLoyaltyBand {
  return value >= 80 ? "devoted" : value >= 60 ? "loyal" : value >= 35 ? "steady" : value >= 15 ? "unhappy" : "leaving";
}

/** How fast a companion works, by how content they are. */
export const GAME_LOYALTY_PACE: Readonly<Record<GameLoyaltyBand, number>> = Object.freeze({
  devoted: 1.1,
  loyal: 1,
  steady: 1,
  unhappy: 0.8,
  leaving: 0.6,
});

/** What moves loyalty, and by how much. */
export const GAME_LOYALTY_EVENTS = Object.freeze({
  /** a day of work they like, or dislike */
  liked: 2,
  disliked: -3,
  /** a week's keep paid in full, or left owing */
  paid: 1,
  unpaid: -8,
  /** gone hungry for a day */
  hungry: -4,
  /** a day fed and looked after, for one who had thought of leaving (company campaign, 12-23: a warning could not be
   *  answered in time, so it always ended in a goodbye) */
  kept: 1,
  hurt: -5,
  captured: -10,
  rescued: 15,
  /** a month in reserve without seeing the party */
  forgotten: -5,
  /** their personal matter seen through */
  settled: 25,
});
export type GameLoyaltyEvent = keyof typeof GAME_LOYALTY_EVENTS;

const keyOf = (name: string) => name.trim().toLowerCase();

export function gameLoyaltyBook(meta: Record<string, unknown> | null | undefined): GameLoyaltyBook {
  const out: GameLoyaltyBook = {};
  for (const [name, kept] of Object.entries(isJsonRecord(meta?.gameLoyalty) ? meta.gameLoyalty : {})) {
    if (!isJsonRecord(kept) || typeof kept.value !== "number" || !Number.isFinite(kept.value)) continue;
    out[keyOf(name)] = {
      value: Math.min(100, Math.max(0, kept.value)),
      ...(typeof kept.worked === "number" ? { worked: kept.worked } : {}),
      ...(typeof kept.warned === "number" ? { warned: kept.warned } : {}),
      ...(kept.matter === "raised" || kept.matter === "settled" ? { matter: kept.matter } : {}),
    };
  }
  return out;
}

export function gameLoyaltyOf(book: GameLoyaltyBook, name: string): GameLoyalty {
  return book[keyOf(name)] ?? { value: GAME_LOYALTY_START };
}

/** Two kinds of work a companion enjoys and one they can't stand, the same every time for the same name. Without
 *  magic in the setting nobody has a view on enchanting. */
export function gameWorkTastes(name: string, magic = true): { likes: GameLoyaltyWork[]; dislikes: GameLoyaltyWork } {
  const left: GameLoyaltyWork[] = [...GAME_LIFE_SKILLS.filter((skill) => magic || skill !== "enchanting"), "guarding"];
  let h = 2166136261;
  for (const letter of keyOf(name)) h = Math.imul(h ^ letter.charCodeAt(0), 16777619) >>> 0;
  const next = () => {
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
    return left.splice(h % left.length, 1)[0]!;
  };
  return { likes: [next(), next()], dislikes: next() };
}

export interface GameLoyaltyChange {
  book: GameLoyaltyBook;
  before: GameLoyaltyBand;
  after: GameLoyaltyBand;
}

/** Loyalty moved by an amount. Back above the line, a warning is forgotten. */
export function gameLoyaltyMove(book: GameLoyaltyBook, name: string, by: number): GameLoyaltyChange {
  const held = gameLoyaltyOf(book, name);
  const value = Math.min(100, Math.max(0, held.value + by));
  const after = gameLoyaltyBand(value);
  const { warned, ...rest } = held;
  const next = { ...rest, value, ...(warned !== undefined && after === "leaving" ? { warned } : {}) };
  return { book: { ...book, [keyOf(name)]: next }, before: gameLoyaltyBand(held.value), after };
}

/** Something that happened to a companion. */
export function gameLoyaltyAfter(book: GameLoyaltyBook, name: string, event: GameLoyaltyEvent): GameLoyaltyChange {
  const change = gameLoyaltyMove(book, name, GAME_LOYALTY_EVENTS[event]);
  if (event === "settled") change.book[keyOf(name)]!.matter = "settled";
  return change;
}

/** A day's work done, liked, disliked or neither. It counts once a day, however many pieces were made. */
export function gameLoyaltyWorked(
  book: GameLoyaltyBook,
  name: string,
  work: { task: GameLoyaltyWork; day: number; magic?: boolean },
): GameLoyaltyBook {
  const tastes = gameWorkTastes(name, work.magic);
  const event = tastes.likes.includes(work.task) ? "liked" : tastes.dislikes === work.task ? "disliked" : null;
  if (!event || gameLoyaltyOf(book, name).worked === work.day) return book;
  const moved = gameLoyaltyAfter(book, name, event).book;
  moved[keyOf(name)]!.worked = work.day;
  return moved;
}

/** A day with food and nobody owed: it slowly brings back one who was unhappy, and changes nothing for the rest. */
export function gameLoyaltyKept(book: GameLoyaltyBook, name: string): GameLoyaltyBook {
  const band = gameLoyaltyBand(gameLoyaltyOf(book, name).value);
  return band === "unhappy" || band === "leaving" ? gameLoyaltyAfter(book, name, "kept").book : book;
}

/** What the days bring: a companion at the end of their patience warns the party, and two weeks later leaves; a devoted
 *  one brings up a matter of their own, once. The caller acts on what is returned. */
export function gameLoyaltyDay(
  book: GameLoyaltyBook,
  names: readonly string[],
  day: number,
): { book: GameLoyaltyBook; warns: string[]; leaves: string[]; raises: string[] } {
  const next = { ...book };
  const warns: string[] = [];
  const leaves: string[] = [];
  const raises: string[] = [];
  for (const name of names) {
    const held = gameLoyaltyOf(book, name);
    const band = gameLoyaltyBand(held.value);
    if (band === "leaving" && held.warned === undefined) {
      next[keyOf(name)] = { ...held, warned: day };
      warns.push(name);
    } else if (band === "leaving" && day - held.warned! >= GAME_LOYALTY_NOTICE_DAYS) leaves.push(name);
    else if (band === "devoted" && !held.matter && !raises.length) {
      // one at a time, so two never bring theirs up in the same scene
      next[keyOf(name)] = { ...held, matter: "raised" };
      raises.push(name);
    }
  }
  return { book: next, warns, leaves, raises };
}

/** What a companion makes of being treated well or badly in the story: a third of what the bond with anyone else would
 *  move by, and never more than ten at once. */
export const gameLoyaltyFromBond = (change: number) => Math.max(-10, Math.min(10, Math.round(change / 3)));

/** The companions' standing for the Game Master. Those a maker `wrote` are told without the drawn tastes: their own words
 *  say who they are (Sonnet builder playtest, 2027-01-01: a physician who "enjoys woodcutting"). */
export function gameLoyaltyLine(
  book: GameLoyaltyBook,
  names: readonly string[],
  magic: boolean,
  wrote: ReadonlySet<string> = new Set(),
): string {
  if (!names.length) return "";
  const lines = names.slice(0, 24).map((name) => {
    const held = gameLoyaltyOf(book, name);
    const tastes = gameWorkTastes(name, magic);
    const matter =
      held.matter === "raised"
        ? "; has a personal matter the party can help with, not yet settled"
        : gameLoyaltyBand(held.value) === "leaving"
          ? "; has said they will leave soon unless things change"
          : "";
    const drawn = wrote.has(keyOf(name)) ? "" : `, enjoys ${tastes.likes.join(" and ")}, dislikes ${tastes.dislikes}`;
    return `${name}: ${gameLoyaltyBand(held.value)}${drawn}${matter}`;
  });
  return `How the companions feel about the company (let it colour what they say; never state the word or a number): ${lines.join(". ")}.`;
}
