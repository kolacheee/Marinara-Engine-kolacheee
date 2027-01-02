// The company's animals (design "Company business menus and customer tastes", Livestock, 2027-01-01): bought at a
// town's market, housed in pens on a building the company owns, fed each day from the store, tended for eggs and milk
// and at each season's turn for wool, honey and silk, bred for herd growth, and butchered for meat, hides and lard.
// Hungry animals give less, then sicken, then die, each step warned of the day before. Tending trains farming.

import type { GameInventoryStack } from "../utils/game-inventory-stacks.js";

export const COMPANY_PENS = Object.freeze(["coop", "pen", "byre", "apiary", "silkhouse", "tank"] as const);
export type CompanyPen = (typeof COMPANY_PENS)[number];

export const COMPANY_ANIMALS = Object.freeze([
  "hen",
  "duck",
  "goose",
  "goat",
  "sheep",
  "pig",
  "cattle",
  "buffalo",
  "bees",
  "silkworm",
  "vat",
  "insects",
  "algae",
] as const);
export type CompanyAnimal = (typeof COMPANY_ANIMALS)[number];

export interface CompanyAnimalSpec {
  pen: CompanyPen;
  /** Price of one at a market, in days of food. */
  price: number;
  /** Feed eaten a day, in pieces of the store's feed (crops, hay). */
  feed: number;
  /** Goods given each day while fed, per animal. */
  daily?: Readonly<Record<string, number>>;
  /** Goods given at each season's turn, per animal, and the seasons it gives them in (absent: every one). */
  seasonal?: Readonly<Record<string, number>>;
  seasons?: readonly string[];
  /** What butchering one gives. */
  butcher?: Readonly<Record<string, number>>;
  /** Young per pair at each season's turn (bees: a swarm per colony, in spring). */
  young: number;
  /** How hard tending it is, for the farming skill. */
  difficulty: number;
}

export const COMPANY_ANIMAL_SPECS: Readonly<Record<CompanyAnimal, CompanyAnimalSpec>> = Object.freeze({
  hen: {
    pen: "coop",
    price: 0.5,
    feed: 0.1,
    daily: { Egg: 0.7 },
    butcher: { Chicken: 1, Feathers: 1 },
    young: 2,
    difficulty: 2,
  },
  duck: {
    pen: "coop",
    price: 0.5,
    feed: 0.1,
    daily: { "Duck egg": 0.5 },
    butcher: { Duck: 1, Feathers: 1 },
    young: 2,
    difficulty: 2,
  },
  goose: {
    pen: "coop",
    price: 0.8,
    feed: 0.15,
    daily: { "Goose egg": 0.2 },
    butcher: { Goose: 1, Feathers: 2 },
    young: 1,
    difficulty: 3,
  },
  goat: {
    pen: "pen",
    price: 3,
    feed: 0.5,
    daily: { "Goat milk": 1 },
    butcher: { "Goat meat": 3, Hide: 1 },
    young: 1,
    difficulty: 3,
  },
  sheep: {
    pen: "pen",
    price: 3,
    feed: 0.5,
    seasonal: { Wool: 2 },
    seasons: ["spring", "summer"],
    butcher: { Mutton: 4, Hide: 1 },
    young: 1,
    difficulty: 4,
  },
  pig: { pen: "pen", price: 4, feed: 0.7, butcher: { Pork: 6, Lard: 2, Hide: 1 }, young: 3, difficulty: 4 },
  cattle: {
    pen: "byre",
    price: 12,
    feed: 1.5,
    daily: { Milk: 3 },
    butcher: { Beef: 10, Hide: 2 },
    young: 0.5,
    difficulty: 6,
  },
  buffalo: {
    pen: "byre",
    price: 12,
    feed: 1.5,
    daily: { "Buffalo milk": 2 },
    butcher: { Beef: 9, Hide: 2 },
    young: 0.5,
    difficulty: 6,
  },
  bees: {
    pen: "apiary",
    price: 5,
    feed: 0,
    seasonal: { Honey: 4, Beeswax: 1 },
    seasons: ["summer", "autumn"],
    young: 1,
    difficulty: 7,
  },
  silkworm: {
    pen: "silkhouse",
    price: 1,
    feed: 0.05,
    seasonal: { "Silk cocoon": 3 },
    seasons: ["summer"],
    young: 2,
    difficulty: 7,
  },
  vat: {
    pen: "tank",
    price: 8,
    feed: 0.5,
    daily: { "Cultured milk": 2 },
    butcher: { "Vat meat": 4 },
    young: 1,
    difficulty: 8,
  },
  insects: {
    pen: "tank",
    price: 2,
    feed: 0.2,
    daily: { "Protein meal": 1 },
    butcher: { "Protein meal": 3 },
    young: 3,
    difficulty: 5,
  },
  algae: { pen: "tank", price: 2, feed: 0, daily: { Algae: 2 }, young: 1, difficulty: 4 },
});

/** How many of its animals a pen holds, and its price in days of food. */
export const COMPANY_PEN_SPECS: Readonly<Record<CompanyPen, { holds: number; price: number }>> = Object.freeze({
  coop: { holds: 12, price: 8 },
  pen: { holds: 6, price: 12 },
  byre: { holds: 4, price: 20 },
  apiary: { holds: 4, price: 10 },
  silkhouse: { holds: 10, price: 12 },
  tank: { holds: 6, price: 30 },
});

/** The animals each setting keeps. */
const BY_FAMILY: Readonly<Record<string, readonly CompanyAnimal[]>> = {
  fantasy: ["hen", "goose", "goat", "sheep", "pig", "cattle", "bees"],
  jazz_age: ["hen", "goose", "goat", "sheep", "pig", "cattle", "bees"],
  modern: ["hen", "goose", "goat", "sheep", "pig", "cattle", "bees"],
  wuxia: ["hen", "duck", "pig", "buffalo", "silkworm", "bees"],
  wasteland: ["hen", "goat", "pig", "bees"],
  scifi: ["vat", "insects", "algae"],
};
export function companyAnimalsOf(family: string | undefined): readonly CompanyAnimal[] {
  return BY_FAMILY[family ?? "fantasy"] ?? BY_FAMILY.fantasy!;
}

/** The feed animals eat: a store's crops (the land's, by name) and anything called hay, fodder, feed or grain. */
const FEED = /\b(hay|fodder|feed|grain|straw|silage|oats|barley|corn|maize|millet|bran|nutrient\w*|feedstock)\b/iu;

/** One kind of animal the company keeps at a building. */
export interface CompanyHerd {
  kind: CompanyAnimal;
  count: number;
  /** Days in a row without enough feed. */
  hungry?: number;
  /** Days left of a sickness (no goods given). */
  sick?: number;
  /** Goods given and waiting to be collected by a keeper. */
  ready?: Record<string, number>;
  /** Feed owed below a whole piece. */
  owed?: number;
}

/** What the pens of a building hold, by kind of pen. */
export function companyPenRoom(pens: Partial<Record<CompanyPen, number>> | undefined, pen: CompanyPen): number {
  return (pens?.[pen] ?? 0) * COMPANY_PEN_SPECS[pen].holds;
}

/** How many more of an animal a building's pens have room for. */
export function companyAnimalRoom(
  pens: Partial<Record<CompanyPen, number>> | undefined,
  herds: readonly CompanyHerd[] | undefined,
  kind: CompanyAnimal,
): number {
  const pen = COMPANY_ANIMAL_SPECS[kind].pen;
  const used = (herds ?? []).filter((h) => COMPANY_ANIMAL_SPECS[h.kind].pen === pen).reduce((s, h) => s + h.count, 0);
  return Math.max(0, companyPenRoom(pens, pen) - used);
}

/** Eggs and milk keep this many days' worth before the rest spoils. */
const SPOILS_DAYS = 3;
/** Steps of hunger: fewer goods, then sick, then one dies a day. */
export const COMPANY_HUNGRY_SICK = 3;
export const COMPANY_HUNGRY_DIE = 6;
/** A crowded pen (over this share full) may fall sick: the chance a day, and the days it lasts. */
const CROWDED = 0.8;
const SICK_ODDS = 0.02;
const SICK_DAYS = 4;

export interface CompanyHerdDay {
  /** Feed eaten, by good. */
  ate: Record<string, number>;
  /** Lines for the journal (warnings the day before each step, deaths, young born, goods ready). */
  lines: string[];
  died: number;
  born: number;
}

/** A day for a building's animals: they eat from the store, give goods to be collected, and at a season's turn give
 *  wool, honey or silk and have young where the pens have room. Changes `herds` and `items` in place. */
export function companyHerdDay(args: {
  herds: CompanyHerd[];
  pens: Partial<Record<CompanyPen, number>> | undefined;
  items: GameInventoryStack[];
  /** Crop names of the land about (also feed). */
  crops: ReadonlySet<string>;
  season: string;
  /** The season turned today. */
  turned: boolean;
  /** 0..1, for sickness. */
  roll: number;
  /** The building's name, for the journal. */
  where: string;
}): CompanyHerdDay {
  const out: CompanyHerdDay = { ate: {}, lines: [], died: 0, born: 0 };
  const winter = args.season === "winter";
  const isFeed = (name: string) => args.crops.has(name.toLowerCase()) || FEED.test(name);
  for (const herd of args.herds) {
    if (herd.count <= 0) continue;
    const spec = COMPANY_ANIMAL_SPECS[herd.kind];
    // feed, in whole pieces, the fraction carried to the next day
    let need = spec.feed * herd.count * (winter ? 1.5 : 1) + (herd.owed ?? 0);
    const whole = Math.floor(need + 1e-9);
    let left = whole;
    for (const s of args.items) {
      if (!left) break;
      if (s.holder || s.quantity <= 0 || !isFeed(s.name)) continue;
      const take = Math.min(left, s.quantity);
      s.quantity -= take;
      left -= take;
      out.ate[s.name] = (out.ate[s.name] ?? 0) + take;
    }
    herd.owed = Math.round((need - whole) * 1000) / 1000 || undefined;
    if (!herd.owed) delete herd.owed;
    const fed = left === 0;
    need = 0;
    const name = companyAnimalPlural(herd.kind);
    if (fed) delete herd.hungry;
    else {
      herd.hungry = (herd.hungry ?? 0) + 1;
      if (herd.hungry === COMPANY_HUNGRY_SICK - 1)
        out.lines.push(`The ${name} at ${args.where} have too little feed and will fall sick tomorrow without more.`);
      if (herd.hungry === COMPANY_HUNGRY_DIE - 1)
        out.lines.push(`The ${name} at ${args.where} are starving and will start to die tomorrow without feed.`);
      if (herd.hungry >= COMPANY_HUNGRY_DIE) {
        herd.count--;
        out.died++;
        out.lines.push(`One of the ${name} at ${args.where} died of hunger.`);
      }
    }
    // a crowded pen may fall sick
    const room = companyPenRoom(args.pens, spec.pen);
    if (!herd.sick && room && herd.count > CROWDED * room && args.roll < SICK_ODDS) {
      herd.sick = SICK_DAYS;
      out.lines.push(`The ${name} at ${args.where} have fallen sick from crowding and give nothing for a few days.`);
    }
    const sick = (herd.sick ?? 0) > 0 || (herd.hungry ?? 0) >= COMPANY_HUNGRY_SICK;
    if (herd.sick) herd.sick--;
    if (!herd.sick) delete herd.sick;
    const share = sick ? 0 : herd.hungry ? 0.5 : 1;
    const ready = (herd.ready ??= {});
    for (const [good, each] of Object.entries(spec.daily ?? {})) {
      const most = Math.ceil(each * herd.count * SPOILS_DAYS);
      ready[good] = Math.min(most, Math.round(((ready[good] ?? 0) + each * herd.count * share) * 100) / 100);
    }
    if (args.turned && !sick) {
      if (!spec.seasons || spec.seasons.includes(args.season))
        for (const [good, each] of Object.entries(spec.seasonal ?? {}))
          ready[good] = (ready[good] ?? 0) + each * herd.count;
      // young where the pens have room: a pair has them each season; bees swarm in spring
      const pairs = herd.kind === "bees" ? (args.season === "spring" ? herd.count : 0) : Math.floor(herd.count / 2);
      const young = Math.min(
        Math.floor(pairs * spec.young + (args.roll < (pairs * spec.young) % 1 ? 1 : 0)),
        companyAnimalRoom(args.pens, args.herds, herd.kind),
      );
      if (young > 0) {
        herd.count += young;
        out.born += young;
        out.lines.push(
          herd.kind === "bees"
            ? `The bees at ${args.where} swarmed into ${young} new ${young === 1 ? "colony" : "colonies"}.`
            : `${young} young ${young === 1 ? herd.kind : companyAnimalPlural(herd.kind)} were born at ${args.where}.`,
        );
      }
    }
  }
  for (let i = args.herds.length - 1; i >= 0; i--) if (args.herds[i]!.count <= 0) args.herds.splice(i, 1);
  for (let i = args.items.length - 1; i >= 0; i--) if (args.items[i]!.quantity <= 0) args.items.splice(i, 1);
  return out;
}

/** A keeper's day: collect what the animals gave, as far as one keeper looks after (about 12 animals; fewer
 *  collected from a bigger herd). Returns the goods collected, whole pieces only, and the hardest animal tended (for
 *  the farming skill). Changes `herds` in place. */
export function companyHerdTend(
  herds: CompanyHerd[],
  keepers = 1,
): { goods: Record<string, number>; difficulty: number } {
  const animals = herds.reduce((s, h) => s + h.count, 0);
  const share = animals ? Math.min(1, (12 * keepers) / animals) : 0;
  const goods: Record<string, number> = {};
  let difficulty = 1;
  for (const herd of herds) {
    difficulty = Math.max(difficulty, COMPANY_ANIMAL_SPECS[herd.kind].difficulty);
    for (const [good, n] of Object.entries(herd.ready ?? {})) {
      const got = Math.floor(n * share + 1e-9);
      if (!got) continue;
      goods[good] = (goods[good] ?? 0) + got;
      herd.ready![good] = Math.round((n - got) * 100) / 100;
      if (herd.ready![good]! <= 0) delete herd.ready![good];
    }
  }
  return { goods, difficulty };
}

/** What butchering `count` of an animal gives. */
export function companyButcher(kind: CompanyAnimal, count: number): Record<string, number> {
  return Object.fromEntries(
    Object.entries(COMPANY_ANIMAL_SPECS[kind].butcher ?? {}).map(([good, n]) => [good, n * count]),
  );
}

/** An animal's price at a market, in days of food: cheaper where the land is farmed or grazed. */
export function companyAnimalPrice(kind: CompanyAnimal, pasture: boolean): number {
  return Math.round(COMPANY_ANIMAL_SPECS[kind].price * (pasture ? 0.8 : 1) * 100) / 100;
}

const PLURAL: Partial<Record<CompanyAnimal, string>> = {
  goose: "geese",
  sheep: "sheep",
  cattle: "cattle",
  buffalo: "buffalo",
  bees: "bee colonies",
  vat: "vats of culture",
  insects: "insect trays",
  algae: "algae tanks",
  silkworm: "silkworm trays",
};
export function companyAnimalPlural(kind: CompanyAnimal): string {
  return PLURAL[kind] ?? `${kind}s`;
}
