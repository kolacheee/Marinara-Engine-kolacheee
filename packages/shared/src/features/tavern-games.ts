// Dice and cards at the inn (the owner, 2026-12-25: tavern games). Six Dice is played to a score against somebody:
// throw, set aside what scores, and throw the rest again or keep what the turn has made. Twenty-One is a hand of cards.
// Both are fair and played without the Game Master; the server throws and draws, and keeps the game between moves.

export type TavernGameKind = "dice" | "cards";
export type TavernRandom = (sides: number) => number;

// Six Dice

export const SIX_DICE_GOAL = 2000;

/** What a set of dice is worth when every one of them scores, or 0 when one of them doesn't. */
export function sixDiceScore(dice: readonly number[]): number {
  if (!dice.length) return 0;
  const count = [0, 0, 0, 0, 0, 0, 0];
  for (const die of dice) count[die]!++;
  const each = count.slice(1);
  let sum = 0;
  if (dice.length === 6 && each.every((n) => n === 1)) return 1500;
  // a run of five, with a sixth die that has to score by itself
  for (const [from, worth] of [
    [1, 500],
    [2, 750],
  ] as const)
    if (dice.length >= 5 && [0, 1, 2, 3, 4].every((step) => count[from + step]! > 0)) {
      const rest = [...dice];
      for (let step = 0; step < 5; step++) rest.splice(rest.indexOf(from + step), 1);
      const more = sixDiceScore(rest);
      if (!rest.length || more) return worth + more;
    }
  for (let face = 1; face <= 6; face++) {
    const n = count[face]!;
    if (n >= 3) sum += (face === 1 ? 1000 : face * 100) * 2 ** (n - 3);
    else if (n && face === 1) sum += n * 100;
    else if (n && face === 5) sum += n * 50;
    else if (n) return 0;
  }
  return sum;
}

/** Every way to set some of these dice aside that scores, by the places of the dice, the best first. */
export function sixDiceChoices(dice: readonly number[]): Array<{ keep: number[]; score: number }> {
  const out: Array<{ keep: number[]; score: number }> = [];
  for (let mask = 1; mask < 1 << dice.length; mask++) {
    const keep = dice.flatMap((_, place) => (mask & (1 << place) ? [place] : []));
    const score = sixDiceScore(keep.map((place) => dice[place]!));
    if (score) out.push({ keep, score });
  }
  return out.sort((a, b) => b.score - a.score || a.keep.length - b.keep.length);
}

/** One throw of a turn: the dice, those set aside of them, and what the turn holds then. A throw nothing scores in
 *  keeps nothing and ends the turn with nothing. */
export interface SixDiceThrow {
  dice: number[];
  kept: number[];
  held: number;
}
export interface SixDiceGame {
  kind: "dice";
  scores: { you: number; them: number };
  /** The dice on the table, thrown and waiting for the player to choose. */
  dice: number[];
  /** What the player's turn has made so far. */
  held: number;
  /** The other side's last turn, to be told. */
  theirs?: SixDiceThrow[];
  /** The player's last throw scored nothing. */
  bust?: number[];
  won?: boolean;
}

const roll = (count: number, random: TavernRandom) => Array.from({ length: count }, () => random(6));

/** How many points somebody at the inn is content with, by the dice they would have left to throw. */
const CONTENT = [0, 200, 250, 350, 500, 900, 9999];

function theirTurn(score: number, random: TavernRandom): { score: number; throws: SixDiceThrow[] } {
  const throws: SixDiceThrow[] = [];
  let left = 6;
  let held = 0;
  for (;;) {
    const dice = roll(left, random);
    const choices = sixDiceChoices(dice);
    if (!choices.length) return { score, throws: [...throws, { dice, kept: [], held: 0 }] };
    // One good die and the rest thrown again, when the best the throw has is small; otherwise all that scores.
    const best = choices[0]!;
    const single = choices.filter((each) => each.keep.length === 1)[0];
    const pick = left > 3 && best.score <= 150 && best.keep.length < left && single ? single : best;
    held += pick.score;
    left -= pick.keep.length;
    throws.push({ dice, kept: pick.keep, held });
    if (left === 0) left = 6;
    if (score + held >= SIX_DICE_GOAL || held >= CONTENT[left]!) return { score: score + held, throws };
  }
}

/** The player's next throw; a throw with nothing in it is the other side's turn at once. */
function yourThrow(game: SixDiceGame, count: number, random: TavernRandom): SixDiceGame {
  const dice = roll(count, random);
  if (sixDiceChoices(dice).length) return { ...game, dice };
  return passTurn({ ...game, held: 0, bust: dice }, random);
}

function passTurn(game: SixDiceGame, random: TavernRandom): SixDiceGame {
  const turn = theirTurn(game.scores.them, random);
  const next: SixDiceGame = {
    ...game,
    scores: { ...game.scores, them: turn.score },
    theirs: turn.throws,
    held: 0,
    dice: [],
  };
  if (turn.score >= SIX_DICE_GOAL) return { ...next, won: false };
  const dice = roll(6, random);
  // Nothing in a first throw is rare (about 1 in 40); it is thrown again rather than lost before anything was chosen.
  return sixDiceChoices(dice).length ? { ...next, dice } : { ...next, dice: roll6(random) };
}
function roll6(random: TavernRandom): number[] {
  for (let tries = 0; tries < 50; tries++) {
    const dice = roll(6, random);
    if (sixDiceChoices(dice).length) return dice;
  }
  return [1, 2, 3, 4, 6, 6];
}

/** A new game; who throws first is drawn. */
export function startSixDice(random: TavernRandom): SixDiceGame {
  const game: SixDiceGame = { kind: "dice", scores: { you: 0, them: 0 }, dice: [], held: 0 };
  return random(2) === 1 ? { ...game, dice: roll6(random) } : passTurn(game, random);
}

/** Sets dice aside and throws the rest, or keeps the turn's points. Null when those dice don't score. */
export function playSixDice(
  game: SixDiceGame,
  move: { keep: readonly number[]; then: "throw" | "stop" },
  random: TavernRandom,
): SixDiceGame | null {
  if (game.won !== undefined) return null;
  const keep = [...new Set(move.keep)].filter((place) => place >= 0 && place < game.dice.length);
  const score = sixDiceScore(keep.map((place) => game.dice[place]!));
  if (!score) return null;
  const { bust: _bust, theirs: _theirs, ...rest } = game;
  const held = game.held + score;
  if (move.then === "stop") {
    const you = game.scores.you + held;
    const scored = { ...rest, scores: { ...game.scores, you }, held: 0 };
    return you >= SIX_DICE_GOAL ? { ...scored, dice: [], won: true } : passTurn(scored, random);
  }
  return yourThrow({ ...rest, held }, game.dice.length - keep.length || 6, random);
}

// Twenty-One

export const CARD_SUITS = ["spades", "hearts", "diamonds", "clubs"] as const;
export interface TavernCard {
  /** 1 is an ace, 11 to 13 the court. */
  rank: number;
  suit: (typeof CARD_SUITS)[number];
}
export interface TwentyOneGame {
  kind: "cards";
  you: TavernCard[];
  /** Until the hand is over, only the first is on the table. */
  them: TavernCard[];
  won?: boolean;
  /** Even: the stake goes back. */
  even?: true;
}

/** The hand's count: an ace is eleven where it can be. */
export function twentyOneCount(cards: readonly TavernCard[]): number {
  const low = cards.reduce((sum, card) => sum + Math.min(10, card.rank), 0);
  return cards.some((card) => card.rank === 1) && low + 10 <= 21 ? low + 10 : low;
}

/** One card off a pack without those already out. */
function draw(out: readonly TavernCard[], random: TavernRandom): TavernCard {
  for (;;) {
    const card: TavernCard = { rank: random(13), suit: CARD_SUITS[random(4) - 1]! };
    if (!out.some((each) => each.rank === card.rank && each.suit === card.suit)) return card;
  }
}

function settle(game: TwentyOneGame, random: TavernRandom): TwentyOneGame {
  const you = twentyOneCount(game.you);
  if (you > 21) return { ...game, won: false };
  const them = [...game.them];
  while (twentyOneCount(them) < 17) them.push(draw([...game.you, ...them], random));
  const theirs = twentyOneCount(them);
  if (theirs === you) return { ...game, them, even: true };
  return { ...game, them, won: theirs > 21 || you > theirs };
}

export function startTwentyOne(random: TavernRandom): TwentyOneGame {
  const them = [draw([], random)];
  const you = [draw(them, random)];
  you.push(draw([...them, ...you], random));
  const game: TwentyOneGame = { kind: "cards", you, them };
  return twentyOneCount(you) === 21 ? settle(game, random) : game;
}

export function playTwentyOne(game: TwentyOneGame, move: "card" | "stop", random: TavernRandom): TwentyOneGame | null {
  if (game.won !== undefined || game.even) return null;
  if (move === "stop") return settle(game, random);
  const next = { ...game, you: [...game.you, draw([...game.you, ...game.them], random)] };
  return twentyOneCount(next.you) >= 21 ? settle(next, random) : next;
}

export type TavernGame = SixDiceGame | TwentyOneGame;
export const tavernGameOver = (game: TavernGame) => game.won !== undefined || (game.kind === "cards" && !!game.even);

/** What may be laid down, in everyday goods, and what a settlement's regulars lose in a day before nobody plays for coin. */
export const TAVERN_STAKES = [1, 3, 8] as const;
export const TAVERN_PURSE = 20;
export const TAVERN_MINUTES: Record<TavernGameKind, number> = { dice: 20, cards: 5 };
/** Open from noon to two in the morning. */
export const tavernOpen = (hour: number) => hour >= 12 || hour < 2;

export type TavernMove =
  | { kind: "start"; game: TavernGameKind; stake: number; with?: string }
  | { kind: "dice"; keep: number[]; then: "throw" | "stop" }
  | { kind: "cards"; then: "card" | "stop" }
  | { kind: "leave" };

/** The table as the player sees it. The other side's next cards aren't drawn before their turn, so nothing is secret. */
export interface TavernView {
  /** The settlement the party is in, or null when there is none to play in. */
  town: string | null;
  open: boolean;
  /** What the party's purses hold, in the game's words. */
  purse?: string;
  stakes: Array<{ stake: number; said: string; can: boolean }>;
  /** Nobody here plays for coin any more today. */
  dry: boolean;
  companions: string[];
  game: { stake: number; said?: string; with?: string; state: TavernGame } | null;
}
