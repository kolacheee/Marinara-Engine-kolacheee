// Voyage events (the owner 2027-01-02, "life aboard"): a crossing in the company's own ship may meet something on the
// way: a distress call, a derelict, a storm, a stowaway, sickness aboard, a patrol, a beast of the deep, or fair
// winds. The player picks what to do, the best hand aboard for it rolls, and the outcome costs or pays hull, money,
// goods or loyalty, all worked out here with no model call. The Game Master is told once what happened, with the
// walk's own telling. Seeded by the walk, so the same crossing always meets the same thing.
import type { GameLifeSkill } from "../game-life-skills.js";
import { shipDeck, type ShipDeck } from "./interior.js";
import { shipHullClass, shipHullClasses, type GameShip, type ShipLine } from "./ships.js";

export type VoyageEra = "sea" | "engine" | "space";
export const shipVoyageEra = (line: ShipLine): VoyageEra =>
  line === "space" ? "space" : line === "steam" || line === "motor" || line === "scrap" ? "engine" : "sea";

/** What a choice's outcome does. Money and goods are counted in days of food (the setting's prices). */
export interface VoyageEffect {
  /** Hull the ship loses (below 0) or gains. */
  hull?: number;
  /** Money won (above 0) or lost, in days of food. */
  money?: number;
  /** Units of the ship's mending material found. */
  mends?: number;
  /** Loyalty every companion gains or loses. */
  loyalty?: number;
  /** A hand joins the company's camp (a stowaway taken on, a rescued sailor). */
  recruit?: boolean;
  /** Hours lost on the way. */
  hours?: number;
  /** A fight between ships starts: the role of the foe (ships/fight.ts SHIP_ROLES words), for the next reply. */
  fight?: string;
}

export interface VoyageChoice {
  id: string;
  /** The life skill whose best hand aboard rolls, or none: a choice that always goes as told. */
  skill?: GameLifeSkill;
  /** What the roll needs beaten (d10 + skill level against 5 + this). */
  difficulty?: number;
  pass: VoyageEffect;
  fail?: VoyageEffect;
}

export interface VoyageEventKind {
  id: string;
  /** How often it comes up, against the others. */
  weight: number;
  /** The eras it can happen in. */
  eras: readonly VoyageEra[];
  choices: readonly VoyageChoice[];
}

export const VOYAGE_EVENTS: readonly VoyageEventKind[] = Object.freeze([
  {
    id: "distress",
    weight: 3,
    eras: ["sea", "engine", "space"],
    choices: [
      {
        id: "help",
        skill: "medicine",
        difficulty: 3,
        pass: { loyalty: 2, recruit: true, hours: 6 },
        fail: { hours: 6, hull: -5 },
      },
      { id: "trap", skill: "research", difficulty: 4, pass: { money: 3, hours: 3 }, fail: { fight: "pirate" } },
      { id: "ignore", pass: { loyalty: -1 } },
    ],
  },
  {
    id: "derelict",
    weight: 3,
    eras: ["sea", "engine", "space"],
    choices: [
      {
        id: "salvage",
        skill: "salvaging",
        difficulty: 3,
        pass: { mends: 2, money: 2, hours: 8 },
        fail: { hull: -8, hours: 8 },
      },
      // boarding it walks the wreck room by room (voyageDerelict below)
      { id: "board", pass: { hours: 6 } },
      { id: "pass", pass: {} },
    ],
  },
  {
    id: "storm",
    weight: 4,
    eras: ["sea", "engine", "space"],
    choices: [
      { id: "through", skill: "tinkering", difficulty: 4, pass: { hours: 2 }, fail: { hull: -15, loyalty: -1 } },
      { id: "around", pass: { hours: 18 } },
      { id: "shelter", skill: "research", difficulty: 2, pass: { hours: 10 }, fail: { hull: -8, hours: 10 } },
    ],
  },
  {
    id: "stowaway",
    weight: 2,
    eras: ["sea", "engine", "space"],
    choices: [
      { id: "crew", pass: { recruit: true, loyalty: -1 } },
      { id: "talk", skill: "trading", difficulty: 3, pass: { money: 2 }, fail: { money: -1 } },
      { id: "ashore", pass: { loyalty: 1, hours: 4 } },
    ],
  },
  {
    id: "sickness",
    weight: 2,
    eras: ["sea", "engine", "space"],
    choices: [
      { id: "treat", skill: "medicine", difficulty: 4, pass: { loyalty: 1 }, fail: { loyalty: -3 } },
      { id: "cook", skill: "cooking", difficulty: 3, pass: { loyalty: 1 }, fail: { loyalty: -2, money: -1 } },
      { id: "port", pass: { hours: 24, money: -2 } },
    ],
  },
  {
    id: "patrol",
    weight: 3,
    eras: ["sea", "engine", "space"],
    choices: [
      { id: "papers", skill: "trading", difficulty: 3, pass: {}, fail: { money: -3, hours: 6 } },
      { id: "bribe", pass: { money: -2 } },
      { id: "run", skill: "tinkering", difficulty: 5, pass: { hours: 2 }, fail: { fight: "navy" } },
    ],
  },
  {
    id: "beast",
    weight: 2,
    eras: ["sea", "space"],
    choices: [
      { id: "fight", skill: "hunting", difficulty: 5, pass: { money: 4, loyalty: 1 }, fail: { hull: -20 } },
      { id: "slip", skill: "tinkering", difficulty: 3, pass: { hours: 4 }, fail: { hull: -10 } },
      { id: "feed", pass: { money: -2, hours: 2 } },
    ],
  },
  {
    id: "fair",
    weight: 3,
    eras: ["sea", "engine", "space"],
    choices: [
      { id: "press", pass: { hours: -6 } },
      { id: "fish", skill: "fishing", difficulty: 2, pass: { money: 2, loyalty: 1 }, fail: {} },
      { id: "rest", pass: { loyalty: 1 } },
    ],
  },
]);

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const seedOf = (text: string) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

/** The chance a crossing of so many days meets something: a day's sailing one in three, a week's most likely. */
export const voyageEventChance = (days: number) => Math.min(0.85, 1 - Math.pow(2 / 3, Math.max(0, days)));

/** What a crossing meets, if anything: by the walk's id, its days and the ship's line. */
/** `factor` scales the chance: a third on a light life at sea (ships/life.ts). */
export function voyageEventFor(walkId: string, days: number, line: ShipLine, factor = 1): VoyageEventKind | null {
  const rnd = mulberry(seedOf(`voyage:${walkId}`));
  if (rnd() >= voyageEventChance(days) * factor) return null;
  const era = shipVoyageEra(line);
  const open = VOYAGE_EVENTS.filter((event) => event.eras.includes(era));
  let pick = rnd() * open.reduce((sum, event) => sum + event.weight, 0);
  for (const event of open) if ((pick -= event.weight) < 0) return event;
  return open.at(-1)!;
}

/** The roll of a choice: d10 plus the best hand's skill level against 5 plus its difficulty, seeded by the walk. */
export function voyageRoll(
  walkId: string,
  choice: VoyageChoice,
  level: number,
): { passed: boolean; roll: number; need: number } {
  if (!choice.skill) return { passed: true, roll: 0, need: 0 };
  const roll = 1 + Math.floor(mulberry(seedOf(`voyage-roll:${walkId}:${choice.id}`))() * 10);
  const need = 5 + (choice.difficulty ?? 0);
  return { passed: roll + level >= need, roll: roll + level, need };
}

/** The ship after an outcome: never sunk by an event, never mended past whole. */
export function voyageShipAfter(ship: GameShip, effect: VoyageEffect, maxHull: number): GameShip {
  if (!effect.hull) return ship;
  return { ...ship, hull: Math.max(1, Math.min(maxHull, ship.hull + effect.hull)) };
}

const VOYAGE_WORDS: Record<string, Record<VoyageEra, string>> = {
  distress: {
    sea: "a distress signal from a foundering boat",
    engine: "a mayday from a boat in trouble",
    space: "a distress beacon from a crippled ship",
  },
  derelict: { sea: "a drifting wreck", engine: "an abandoned hulk adrift", space: "a dead ship drifting" },
  storm: { sea: "a storm", engine: "a gale", space: "an ion storm" },
  stowaway: { sea: "a stowaway in the hold", engine: "a stowaway below decks", space: "a stowaway in the cargo bay" },
  sickness: {
    sea: "sickness among the crew",
    engine: "a fever among the crew",
    space: "a sickness spreading through the crew",
  },
  patrol: {
    sea: "a patrol ship that signals to heave to",
    engine: "a patrol boat that orders the ship to stop",
    space: "a patrol cutter that orders the ship to hold for inspection",
  },
  beast: {
    sea: "a great beast of the deep",
    engine: "a great beast of the deep",
    space: "a vast creature of the void",
  },
  fair: { sea: "fair winds", engine: "calm, clear water", space: "a clear, quiet lane" },
};

/** The line the Game Master hears about a voyage event, once. */
export function voyageLine(
  event: VoyageEventKind,
  choice: VoyageChoice,
  passed: boolean,
  line: ShipLine,
  by: string | null,
  ship: string,
): string {
  const era = shipVoyageEra(line);
  const effect = passed ? choice.pass : (choice.fail ?? {});
  const bits: string[] = [];
  if (effect.hull && effect.hull < 0) bits.push(`the ${ship} took damage (it keeps it until repaired)`);
  if (effect.money && effect.money > 0) bits.push("they came away with money or goods");
  if (effect.money && effect.money < 0) bits.push("it cost them money");
  if (effect.mends) bits.push("they salvaged material to mend the ship");
  if (effect.recruit) bits.push("someone new came aboard and joined the company");
  if (effect.loyalty && effect.loyalty > 0) bits.push("the crew's spirits rose");
  if (effect.loyalty && effect.loyalty < 0) bits.push("the crew grumbled");
  if (effect.hours && effect.hours > 0) bits.push("it cost them time");
  if (effect.hours && effect.hours < 0) bits.push("they made good time");
  const who = choice.skill && by ? ` ${by} took it on and ${passed ? "it went well" : "it went badly"};` : "";
  const fight = effect.fight
    ? ` Then ${effect.fight} ships come at the ${ship}: the next reply opens with them closing in, as a fight between ships.`
    : "";
  return `on the voyage the ${ship} met ${VOYAGE_WORDS[event.id]?.[era] ?? event.id}; the party chose to ${VOYAGE_CHOICE_WORDS[choice.id] ?? choice.id}.${who} ${bits.length ? bits.join(", ") : "nothing else came of it"}.${fight}`;
}

const VOYAGE_CHOICE_WORDS: Record<string, string> = {
  help: "go to their aid",
  trap: "approach with care, expecting a trap",
  ignore: "sail on",
  salvage: "strip it for salvage",
  board: "go aboard and search it room by room",
  pass: "leave it be",
  through: "drive straight through",
  around: "go the long way around",
  shelter: "find shelter and wait it out",
  crew: "put the stowaway to work",
  talk: "question the stowaway",
  ashore: "set the stowaway down at the next landfall",
  treat: "treat the sick",
  cook: "feed the crew better",
  port: "put in at the nearest port",
  papers: "show their papers",
  bribe: "pay the patrol off",
  run: "run for it",
  fight: "fight it off",
  slip: "slip past it",
  feed: "throw it food and steer clear",
  press: "make the most of it",
  fish: "fish along the way",
  rest: "let the crew rest",
};

/** The hull class's size, for scaling damage: a big ship shrugs off what cripples a small one. */
export function voyageEffectFor(effect: VoyageEffect, ship: GameShip): VoyageEffect {
  const size = shipHullClass(ship.hullClass)?.size ?? 1;
  return effect.hull ? { ...effect, hull: Math.round(effect.hull * (0.6 + 0.4 * size)) } : effect;
}

// ── derelicts to board (the owner 2027-01-02, life aboard) ───────────────────────────────────────────────────────

/** What a derelict's room holds: something to take, a danger, or nothing. */
export interface DerelictRoom {
  kind: "loot" | "trap" | "empty";
  /** Money in days of food, and mending material, for loot. */
  money?: number;
  mends?: number;
  /** The skill that spots and gets past a danger, and how hard it is. */
  skill?: GameLifeSkill;
  difficulty?: number;
}

export interface Derelict {
  hullClass: string;
  deck: ShipDeck;
  rooms: DerelictRoom[];
}

/** The wreck a walk's derelict is: a hull of the setting's own line, laid out as a deck below (interior.ts) with its
 *  berths empty, and in each room something to take, a danger or nothing, seeded by the walk. The passage by the
 *  ladder is where the party comes aboard: nothing there. */
export function voyageDerelict(walkId: string, line: ShipLine): Derelict {
  const rnd = mulberry(seedOf(`derelict:${walkId}`));
  const classes = shipHullClasses(line).slice(0, 3);
  const hull = classes[Math.floor(rnd() * classes.length)]!;
  const deck = shipDeck(
    { id: `derelict-${walkId}`, item: hull.label, name: "", hullClass: hull.id, hull: 0 },
    { wreck: true },
  );
  const rooms = deck.rooms.map((_, index): DerelictRoom => {
    if (index === 0) return { kind: "empty" };
    const roll = rnd();
    const hold = deck.berths[index] === null;
    if (roll < (hold ? 0.55 : 0.4))
      return {
        kind: "loot",
        money: 1 + Math.floor(rnd() * (hold ? 4 : 3)),
        ...(hold && rnd() < 0.6 ? { mends: 1 + Math.floor(rnd() * 2) } : {}),
      };
    if (roll < 0.7)
      return { kind: "trap", skill: rnd() < 0.5 ? "tinkering" : "salvaging", difficulty: 2 + Math.floor(rnd() * 4) };
    return { kind: "empty" };
  });
  return { hullClass: hull.id, deck, rooms };
}

/** A danger in a derelict's room met: d10 plus the best hand's skill against 5 plus its difficulty, seeded. */
export function derelictTrapRoll(walkId: string, room: number, trap: DerelictRoom, level: number) {
  const roll = 1 + Math.floor(mulberry(seedOf(`derelict-trap:${walkId}:${room}`))() * 10);
  return { passed: roll + level >= 5 + (trap.difficulty ?? 0) };
}
