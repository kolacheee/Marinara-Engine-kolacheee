// Life aboard, step 7.3 (approved by the owner 2027-01-01): mutiny and discipline. The crew living aboard the company's
// ship share one mood, the mean of their loyalty (game-loyalty.ts). Low, it grows a step a day from grumbling to
// refusing orders (the unhappy man no station) to mutiny; the captain answers with extra rations, shore leave, a talk,
// the brig or punishment, each with its cost. Pure: the server runs the days (game-loyalty.service.ts) and the answers
// (game-ships.service.ts). Numbers are mine, to be tuned in play.
import { isJsonRecord } from "../../utils/json-record.js";
import { gameLoyaltyBand, gameLoyaltyMove, gameLoyaltyOf, type GameLoyaltyBook } from "../game-loyalty.js";

export const SHIP_MOODS = ["calm", "grumbling", "refusing", "mutiny"] as const;
export type ShipMood = (typeof SHIP_MOODS)[number];
export const SHIP_ANSWERS = ["rations", "leave", "talk", "brig", "punish"] as const;
export type ShipAnswer = (typeof SHIP_ANSWERS)[number];

/** Kept in the game's metadata as `gameShipMutiny`. */
export interface ShipMutiny {
  mood: ShipMood;
  /** The day the mood last changed. */
  since: number;
  /** The day the captain last answered: once a day. */
  answered?: number;
  /** Who sits in the brig, and until which day. */
  brig?: Record<string, number>;
}

/** Below these mean loyalties the mood grows a step (grumbling, refusing, mutiny); it eases back five above them. */
const GROWS: Record<Exclude<ShipMood, "calm">, number> = { grumbling: 40, refusing: 30, mutiny: 20 };
/** Days a mood holds before it can grow again. */
const HOLDS = 2;
/** Days a mutiny is left unanswered before the mutineers leave the company. */
export const SHIP_MUTINY_DAYS = 2;
const BRIG_DAYS = 3;

export function shipMutinyFromMetadata(meta: Record<string, unknown>): ShipMutiny {
  const raw = meta.gameShipMutiny;
  if (!isJsonRecord(raw) || !SHIP_MOODS.includes(raw.mood as ShipMood)) return { mood: "calm", since: 0 };
  return raw as unknown as ShipMutiny;
}

/** The crew's one mood: the mean of their loyalty, the unhappiest first as ringleader. */
export function shipCrewMood(book: GameLoyaltyBook, crew: readonly string[]) {
  const values = crew.map((name) => ({ name, value: gameLoyaltyOf(book, name).value }));
  const mean = values.length ? values.reduce((sum, one) => sum + one.value, 0) / values.length : 100;
  const sorted = [...values].sort((a, b) => a.value - b.value);
  return {
    mean: Math.round(mean),
    ringleader: sorted[0] && sorted[0].value < 35 ? sorted[0].name : null,
    unhappy: sorted.filter((one) => one.value < 35).map((one) => one.name),
  };
}

/** Who will not man a station: the unhappy, once the crew refuses orders, and anyone in the brig. */
export function shipRefusers(
  meta: Record<string, unknown>,
  book: GameLoyaltyBook,
  crew: readonly string[],
  day: number,
) {
  const held = shipMutinyFromMetadata(meta);
  const out = new Set(
    Object.entries(held.brig ?? {})
      .filter(([, until]) => until >= day)
      .map(([name]) => name),
  );
  if (held.mood === "refusing" || held.mood === "mutiny")
    for (const name of shipCrewMood(book, crew).unhappy) out.add(name);
  return out;
}

const next = (mood: ShipMood, by: 1 | -1): ShipMood =>
  SHIP_MOODS[Math.max(0, Math.min(SHIP_MOODS.length - 1, SHIP_MOODS.indexOf(mood) + by))]!;

/** The days passing aboard: the mood grows or eases one step at a time, and an unanswered mutiny ends with the
 *  mutineers leaving. `lines` are for the Game Master; `leaves` for the caller to take out of the company. */
export function shipMutinyDays(
  held: ShipMutiny,
  book: GameLoyaltyBook,
  crew: readonly string[],
  day: number,
  captain = "the captain",
): { held: ShipMutiny; lines: string[]; leaves: string[] } {
  const brig = Object.fromEntries(Object.entries(held.brig ?? {}).filter(([, until]) => until >= day));
  let state: ShipMutiny = { ...held, brig };
  if (!Object.keys(brig).length) delete state.brig;
  if (!crew.length) return { held: { mood: "calm", since: day }, lines: [], leaves: [] };
  const mood = shipCrewMood(book, crew);
  const lines: string[] = [];
  const leaves: string[] = [];
  const up = next(state.mood, 1);
  const grows = up !== state.mood && mood.mean < GROWS[up as Exclude<ShipMood, "calm">] && day - state.since >= HOLDS;
  // the first grumble needs no waiting: it is how the captain hears of it
  const first = state.mood === "calm" && mood.mean < GROWS.grumbling;
  const eases = state.mood !== "calm" && mood.mean >= GROWS[state.mood as Exclude<ShipMood, "calm">] + 5;
  if (state.mood === "mutiny" && !eases && day - state.since >= SHIP_MUTINY_DAYS) {
    leaves.push(...mood.unhappy);
    lines.push(
      `lost ${mood.unhappy.join(", ")}: the mutineers took the ship's boat at the first chance and left the company for good`,
    );
    state = { ...state, mood: "grumbling", since: day };
  } else if (first || grows) {
    state = { ...state, mood: first ? "grumbling" : up, since: day };
    const who = mood.ringleader ? `, with ${mood.ringleader} loudest` : "";
    lines.push(
      state.mood === "grumbling"
        ? `heard the crew grumbling aboard${who}: they want better food, pay or a run ashore; play it in passing`
        : state.mood === "refusing"
          ? `found the crew refusing orders: ${mood.unhappy.join(", ")} will not stand their stations until ${captain} answers them`
          : `faced a mutiny aboard: ${mood.unhappy.join(", ")} have taken the deck and demand better terms. Play it as a standoff ${captain} can talk down, buy off or fight; unanswered for ${SHIP_MUTINY_DAYS} days, they leave with the ship's boat`,
    );
  } else if (eases) {
    state = { ...state, mood: next(state.mood, -1), since: day };
    if (state.mood === "calm") lines.push("saw the crew settle down again aboard");
  }
  return { held: state, lines, leaves };
}

/** What an answer costs, in days of food for each of the crew (paid in money), and where it can be given. */
export const SHIP_ANSWER_COST: Record<ShipAnswer, { food: number; port?: boolean }> = {
  rations: { food: 1 },
  leave: { food: 0.5, port: true },
  talk: { food: 0 },
  brig: { food: 0 },
  punish: { food: 0 },
};

/** The captain answers the crew: what it does to each one's loyalty and to the mood. `roll` (0 to 1) decides a talk,
 *  which goes better the calmer the crew still is and the better the captain's way with words (`skill`, 0 to 10). */
export function shipAnswer(
  held: ShipMutiny,
  book: GameLoyaltyBook,
  crew: readonly string[],
  answer: ShipAnswer,
  day: number,
  opts: { roll: number; skill?: number; navy?: boolean },
): { held: ShipMutiny; book: GameLoyaltyBook; line: string; worked: boolean } {
  const mood = shipCrewMood(book, crew);
  const all = (by: number, but?: string | null) => {
    for (const name of crew) if (name !== but) book = gameLoyaltyMove(book, name, by).book;
  };
  let state: ShipMutiny = { ...held, answered: day };
  let worked = true;
  let line: string;
  const ease = () => {
    if (state.mood !== "calm") state = { ...state, mood: next(state.mood, -1), since: day };
  };
  const ring =
    mood.ringleader ?? [...crew].sort((a, b) => gameLoyaltyOf(book, a).value - gameLoyaltyOf(book, b).value)[0]!;
  if (answer === "rations") {
    all(5);
    line = "broke out extra rations and grog for the crew";
  } else if (answer === "leave") {
    all(10);
    ease();
    line = "gave the crew a run ashore";
  } else if (answer === "talk") {
    const chance = Math.max(0.15, Math.min(0.9, 0.35 + (opts.skill ?? 0) * 0.05 + (mood.mean - 20) / 100));
    worked = opts.roll < chance;
    all(worked ? 4 : -2);
    if (worked) ease();
    line = worked ? "talked the crew round" : "tried to talk the crew round, and made it worse";
  } else if (answer === "brig") {
    book = gameLoyaltyMove(book, ring, -10).book;
    all(3, ring);
    ease();
    state = { ...state, brig: { ...(state.brig ?? {}), [ring]: day + BRIG_DAYS } };
    line = `put ${ring} in the brig for ${BRIG_DAYS} days`;
  } else {
    // punishment cows them for now, but it is remembered; a navy crew expects the lash and takes it less hard
    book = gameLoyaltyMove(book, ring, opts.navy ? -12 : -20).book;
    all(opts.navy ? -1 : -3, ring);
    ease();
    line = `had ${ring} punished in front of the crew`;
  }
  return { held: state, book, line, worked };
}

/** The mood aboard for the Game Master, when it is not calm. */
export function shipMutinyLine(held: ShipMutiny): string {
  if (held.mood === "calm") return "";
  return `- The crew aboard is ${held.mood === "grumbling" ? "grumbling" : held.mood === "refusing" ? "refusing orders" : "in mutiny"}; the Engine keeps it and the captain answers from the ship's panel: let it show in what the crew say and do.`;
}

export const shipMoodBand = gameLoyaltyBand;
