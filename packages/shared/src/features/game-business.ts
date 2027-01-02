// Businesses the company runs (the owner, 2027-01-01: "running a business and/or a shop ... contributes to the
// gathering/crafting loop"; a tavern first). A business is one of the company's buildings with a trade set on it: the
// trade says what it serves from the building's store, the service it sells, the stations it needs and who comes. A
// day of it is settled from data when the clock passes, like every other company job: no model call. Plan doc:
// "Company businesses and bigger buildings: plan". Numbers are first-pass calls, not the owner's.
import type { GameInventoryQuality, GameInventoryStack } from "../utils/game-inventory-stacks.js";
import { GAME_QUALITY_WORTH, type GameLifeSkill } from "./game-life-skills.js";
import type { WorldRecipe } from "./world/gather.js";
import {
  COMPANY_SIGNATURE_DRAW,
  COMPANY_SPECIAL_DRAW,
  COMPANY_SPECIAL_MARKUP,
  COMPANY_TASTE_MATCH,
  COMPANY_USE_TASTES,
  companyCustomer,
  companyDinersWants,
  companyGoodTags,
  type CompanyDiners,
  type CompanyTasteTag,
} from "./game-business-menu.js";

/** What a good is to a business: a dish, a drink, a remedy, a piece of gear, or clothes and leather. */
export const COMPANY_GOOD_USES = ["meal", "drink", "remedy", "gear", "clothes"] as const;
export type CompanyGoodUse = (typeof COMPANY_GOOD_USES)[number];

/** The trades a building can be given. The general store is today's shop (the Sell job), so it is no trade here. */
export const COMPANY_TRADES = [
  "tavern",
  "food",
  "brewery",
  "smithy",
  "apothecary",
  "outfitter",
  "stable",
  "bathhouse",
  "gaming",
  "escort",
  "enchanter",
] as const;
export type CompanyTrade = (typeof COMPANY_TRADES)[number];

type Building = "home" | "stall" | "storefront" | "workshop" | "warehouse" | "field";
type Station = "forge" | "workbench" | "still" | "loom" | "stove" | "enchanting" | "tannery" | "dairy" | "smokehouse";

export interface CompanyTradeSpec {
  /** The buildings it can run in. */
  buildings: readonly Building[];
  /** The stations it needs there, all of them. */
  stations: readonly Station[];
  /** What a customer takes from the store, in order: one of each they can have. */
  serves: readonly CompanyGoodUse[];
  /** What a served good goes for, over its worth: the customer pays for the table, the fire and the pouring. */
  markup: number;
  /** Customers on a day in the smallest place, at middling standing, before rivals. */
  customers: number;
  /** Pieces each customer takes of a good: a brewery sells by the barrel to taverns and households. */
  each: number;
  /** A service sold beside the goods, needing no stock: its worth in days of food, and the skill that raises it. */
  service?: { words: string; worth: number; skill: GameLifeSkill };
  /** Lets the beds nobody in the company sleeps in. */
  rooms?: true;
  /** How quickly its customers tire of one dish (game-business-menu.ts): 2 for an eating house, 0.5 for a brewery. */
  bored?: number;
}

export const COMPANY_TRADE_SPECS: Readonly<Record<CompanyTrade, CompanyTradeSpec>> = Object.freeze({
  tavern: {
    buildings: ["storefront", "home", "workshop", "warehouse"],
    stations: ["stove"],
    serves: ["meal", "drink"],
    markup: 1.6,
    customers: 10,
    each: 1,
    rooms: true,
  },
  food: {
    buildings: ["stall", "storefront", "home", "workshop"],
    stations: ["stove"],
    serves: ["meal"],
    markup: 1.3,
    customers: 14,
    each: 1,
    bored: 2,
  },
  brewery: {
    buildings: ["workshop", "warehouse", "storefront"],
    stations: ["still"],
    serves: ["drink"],
    markup: 1.3,
    customers: 3,
    each: 4,
    bored: 0.5,
  },
  smithy: {
    buildings: ["workshop", "storefront"],
    stations: ["forge"],
    serves: ["gear"],
    markup: 1.25,
    customers: 4,
    each: 1,
    service: { words: "repairs", worth: 0.6, skill: "smithing" },
  },
  apothecary: {
    buildings: ["storefront", "workshop", "home", "stall"],
    stations: ["still"],
    serves: ["remedy"],
    markup: 1.4,
    customers: 5,
    each: 1,
    service: { words: "treatment", worth: 0.8, skill: "medicine" },
  },
  outfitter: {
    buildings: ["storefront", "workshop", "stall"],
    stations: ["loom"],
    serves: ["clothes"],
    markup: 1.3,
    customers: 4,
    each: 1,
    service: { words: "alterations", worth: 0.4, skill: "tailoring" },
  },
  stable: {
    buildings: ["warehouse", "workshop", "home"],
    stations: [],
    serves: [],
    markup: 1,
    customers: 6,
    each: 1,
    service: { words: "animals or vehicles stabled", worth: 0.35, skill: "farming" },
  },
  bathhouse: {
    buildings: ["storefront", "home", "warehouse"],
    stations: ["stove"],
    serves: ["drink"],
    markup: 1.3,
    customers: 10,
    each: 1,
    service: { words: "baths and rubdowns", worth: 0.3, skill: "medicine" },
  },
  gaming: {
    buildings: ["storefront", "warehouse", "home"],
    stations: [],
    serves: ["drink"],
    markup: 1.5,
    customers: 9,
    each: 1,
    service: { words: "nights at the tables", worth: 0.3, skill: "trading" },
  },
  escort: {
    buildings: ["home", "storefront", "warehouse", "workshop"],
    stations: [],
    serves: [],
    markup: 1,
    customers: 1,
    each: 1,
    service: { words: "escort contracts", worth: 2.5, skill: "trading" },
  },
  enchanter: {
    buildings: ["storefront", "workshop"],
    stations: ["enchanting"],
    serves: [],
    markup: 1,
    customers: 2,
    each: 1,
    service: { words: "enchantments", worth: 2, skill: "enchanting" },
  },
});

/** A trade's name in each family of settings; a kit's own shop words are not read for these. */
const TRADE_WORDS: Readonly<Record<CompanyTrade, Readonly<Record<string, string>>>> = Object.freeze({
  tavern: {
    fantasy: "Tavern",
    norse: "Mead hall",
    arabian: "Coffee house",
    pirate: "Rum tavern",
    wuxia: "Teahouse",
    korea: "Jumak tavern",
    japan: "Izakaya",
    jazz_age: "Diner",
    frontier: "Saloon",
    victorian: "Public house",
    modern: "Bar and grill",
    wasteland: "Saloon",
    scifi: "Cantina",
  },
  food: {
    fantasy: "Bakery",
    norse: "Flatbread oven",
    arabian: "Bakery",
    pirate: "Cook shop",
    wuxia: "Dumpling stall",
    korea: "Gukbap house",
    japan: "Noodle stall",
    jazz_age: "Lunch counter",
    frontier: "Chuck house",
    victorian: "Chop house",
    modern: "Cafe",
    wasteland: "Ration kitchen",
    scifi: "Noodle bar",
  },
  brewery: {
    fantasy: "Brewery",
    norse: "Mead brewery",
    arabian: "Sherbet house",
    pirate: "Rum distillery",
    wuxia: "Winery",
    korea: "Makgeolli brewery",
    japan: "Sake brewery",
    jazz_age: "Distillery",
    frontier: "Still house",
    victorian: "Brewery",
    modern: "Craft brewery",
    wasteland: "Still shack",
    scifi: "Synthahol works",
  },
  smithy: {
    fantasy: "Smithy",
    norse: "Smithy",
    arabian: "Coppersmith",
    pirate: "Gunsmith and smithy",
    wuxia: "Smithy",
    korea: "Smithy",
    japan: "Swordsmith",
    jazz_age: "Machine shop",
    frontier: "Blacksmith and farrier",
    victorian: "Foundry",
    modern: "Repair shop",
    wasteland: "Scrap smithy",
    scifi: "Fab shop",
  },
  apothecary: {
    fantasy: "Apothecary",
    norse: "Healer's house",
    arabian: "Attar and apothecary",
    pirate: "Surgeon's shop",
    wuxia: "Medicine hall",
    korea: "Yakbang herb shop",
    japan: "Herb doctor",
    jazz_age: "Drugstore",
    frontier: "Apothecary",
    victorian: "Chemist",
    modern: "Pharmacy",
    wasteland: "Medic tent",
    scifi: "Med bay",
  },
  outfitter: {
    fantasy: "Tailor and leatherworks",
    norse: "Weaver and leatherworks",
    arabian: "Cloth souk stall",
    pirate: "Sailmaker and tailor",
    wuxia: "Silk house",
    korea: "Hanbok tailor",
    japan: "Kimono house",
    jazz_age: "Haberdashery",
    frontier: "Dry goods store",
    victorian: "Tailor and outfitter",
    modern: "Boutique",
    wasteland: "Outfitter",
    scifi: "Outfitter",
  },
  stable: {
    fantasy: "Livery stable",
    norse: "Horse farm",
    arabian: "Camel and horse stable",
    pirate: "Livery stable",
    wuxia: "Post station",
    korea: "Post-horse station",
    japan: "Post-town stable",
    jazz_age: "Garage",
    frontier: "Livery stable",
    victorian: "Livery and cab yard",
    modern: "Parking garage",
    wasteland: "Caravan yard",
    scifi: "Hangar dock",
  },
  bathhouse: {
    fantasy: "Bathhouse",
    norse: "Bath house",
    arabian: "Hammam",
    pirate: "Bathhouse",
    wuxia: "Bathhouse",
    korea: "Bathhouse",
    japan: "Sentō",
    jazz_age: "Barbershop and baths",
    frontier: "Bathhouse and barber",
    victorian: "Turkish baths",
    modern: "Gym and spa",
    wasteland: "Wash house",
    scifi: "Spa pods",
  },
  gaming: {
    fantasy: "Gaming house",
    norse: "Dice and tafl hall",
    arabian: "Backgammon house",
    pirate: "Gaming den",
    wuxia: "Gambling den",
    korea: "Tujeon gambling den",
    japan: "Dice house",
    jazz_age: "Jazz club",
    frontier: "Gambling hall",
    victorian: "Music hall",
    modern: "Club",
    wasteland: "Fight pit",
    scifi: "Holo arcade",
  },
  escort: {
    fantasy: "Sellsword hall",
    norse: "Sworn band hall",
    arabian: "Caravan guards",
    pirate: "Privateer articles",
    wuxia: "Escort agency",
    korea: "Bodyguards for hire",
    japan: "Yōjinbō for hire",
    jazz_age: "Detective agency",
    frontier: "Stage guards and trail scouts",
    victorian: "Private enquiry agency",
    modern: "Security firm",
    wasteland: "Mercenary post",
    scifi: "Security contractors",
  },
  enchanter: {
    fantasy: "Enchanter",
    norse: "Seiðr woman",
    arabian: "Jinn-binder",
    pirate: "Obeah house",
    wuxia: "Talisman shop",
    korea: "Mudang's shrine",
    japan: "Ofuda shrine stall",
    jazz_age: "Enchanter",
    frontier: "Medicine show",
    victorian: "Spiritualist parlour",
    modern: "Enchanter",
    wasteland: "Enchanter",
    scifi: "Enchanter",
  },
});

export const companyTradeWords = (trade: CompanyTrade, family?: string): string =>
  TRADE_WORDS[trade][family ?? "fantasy"] ?? TRADE_WORDS[trade].fantasy!;

/** Drinks by name, where no recipe says (a kit's bought ale, a trader's coffee). */
const DRINK =
  /\b(?:ale|beer|lager|stout|mead|wine|cider|perry|spirits?|whiske?y|gin|rum|brandy|vodka|sake|baijiu|liquor|moonshine|tea|coffee|juice|soda|cola|milk|broth|synthahol|grog|kvass|toddy|punch|cocktail)s?\b/iu;
const REMEDY =
  /\b(?:potion|remedy|salve|poultice|tonic|elixir|medicine|bandages?|antidote|stimpak|medkit|pills?|draught|tincture)s?\b/iu;
const MEAL =
  /\b(?:bread|loaf|stew|soup|pie|roast|jerky|cakes?|meal|ration|dumplings?|noodles?|rice|porridge|pasties?|sandwich|burger|skewers?|terrine|mash|pate|pâté|pudding|biscuits?|flatbread)s?\b/iu;

/** What each good the setting makes is to a business, from the recipe that makes it, else from its name. */
export function companyGoodUses(recipes: readonly WorldRecipe[]): Record<string, CompanyGoodUse> {
  const uses: Record<string, CompanyGoodUse> = {};
  for (const recipe of recipes) {
    const item = recipe.output.item;
    // a kitchen's own ingredients (butter, cream) are cooked with, not served
    if (/^(?:butter|cream)$/iu.test(item)) continue;
    const use: CompanyGoodUse | undefined = DRINK.test(item)
      ? "drink"
      : recipe.skill === "cooking"
        ? "meal"
        : recipe.skill === "medicine"
          ? "remedy"
          : recipe.skill === "smithing" || recipe.skill === "woodworking" || recipe.skill === "tinkering"
            ? "gear"
            : recipe.skill === "tailoring" || recipe.skill === "leatherworking"
              ? "clothes"
              : undefined;
    if (use) uses[item.toLowerCase()] = use;
  }
  return uses;
}

export function companyGoodUse(
  name: string,
  uses: Readonly<Record<string, CompanyGoodUse>> | undefined,
): CompanyGoodUse | undefined {
  const known = uses?.[name.toLowerCase()];
  if (known) return known;
  if (DRINK.test(name)) return "drink";
  if (REMEDY.test(name)) return "remedy";
  if (MEAL.test(name)) return "meal";
  return undefined;
}

/** What a town's stall asks over a good's worth (market.ts STALL_ASKS). */
export const WORLD_STALL_ASKS = 1.6;

/** Seats or counter room by building, before comfort: a customer sits a while, so about two to a seat in a day. */
const COMPANY_SEATS: Readonly<Record<Building, number>> = Object.freeze({
  home: 8,
  stall: 5,
  storefront: 14,
  workshop: 10,
  warehouse: 24,
  field: 0,
});
export const companyBusinessSeats = (kind: Building, comfort = 0) =>
  Math.round(COMPANY_SEATS[kind] * (1 + 0.25 * comfort));

/** Where a business starts in its town's eyes, out of 100. */
export const COMPANY_STANDING_START = 30;

/** Hired hands from the town (plan call: members or hired hands at a daily wage): at most this many to a business, each
 *  serving like a beginner, each paid this many days of food a day the house is open. First-pass numbers. */
export const COMPANY_HANDS_MAX = 3;
export const COMPANY_HAND_WAGE = 0.4;

/** What the law says about selling drink, by the setting's family (plan call: a licence where the setting has one): free
 *  in the old worlds and the wastes, a licence to buy in the present day and among the stars, and the 1920s forbid it
 *  outright, so a house pours in secret (a speakeasy: dearer drink, and now and then the police). */
export type CompanyDrinkLaw = "free" | "licence" | "prohibition";
export const companyDrinkLaw = (family: string | undefined): CompanyDrinkLaw =>
  family === "jazz_age" ? "prohibition" : family === "modern" || family === "scifi" ? "licence" : "free";
/** A drink licence, bought once for a house, in days of food. */
export const COMPANY_LICENCE_DAYS = 30;
/** A speakeasy's drink goes for this much more; the police come on about one day in this many, take half the drink and
 *  fine the house this many days of food. */
export const COMPANY_SPEAKEASY_MARKUP = 1.4;
export const COMPANY_RAID_ODDS = 0.04;
export const COMPANY_RAID_FINE_DAYS = 10;
/** A well-liked house draws its rivals' spite now and then (plan call: rivals split the trade, and sometimes make
 *  trouble the Game Master can tell): from this standing, on about one day in this many, standing falls by a few. */
export const COMPANY_RIVAL_STANDING = 55;
export const COMPANY_RIVAL_ODDS = 0.03;
export const COMPANY_RIVAL_HIT = 6;

/** Customers one person serves in a day; more with practice. */
export const companyServeCapacity = (tradeLevel = 1) => 12 + 2 * tradeLevel;

/** How many come on a day: more in a bigger place and to a better-liked house, fewer where the town has its own houses
 *  of the kind, never more than the seats turn over. `roll` in 0..1 gives a day its ups and downs. */
export function companyBusinessCustomers(args: {
  trade: CompanyTrade;
  rank: number;
  standing: number;
  seats: number;
  /** How much the town wants what it serves, 1 as usual. */
  want?: number;
  roll: number;
}): number {
  const spec = COMPANY_TRADE_SPECS[args.trade];
  // the town's own houses of the kind: one in a village, more in a city, the company's share of the trade shrinking
  const rivals = 1 + Math.max(0, args.rank);
  const share = (1 + 0.5 * rivals) / (1 + rivals);
  const base = spec.customers * (1 + 0.8 * Math.max(0, args.rank)) * share;
  const liked = 0.5 + args.standing / 100;
  const day = 0.8 + 0.4 * args.roll;
  return Math.max(0, Math.min(2 * args.seats, Math.round(base * liked * day * (args.want ?? 1))));
}

export interface CompanyBusinessDay {
  customers: number;
  served: number;
  /** Came and went away with nothing: too few to serve them, or nothing to give. */
  turnedAway: number;
  /** Of those, the ones there were too few people serving for. */
  overCapacity?: number;
  /** Pieces served, by name (a positive count of each). */
  sold: Record<string, number>;
  /** Services sold (repairs, treatment) and beds let. */
  services: number;
  rooms: number;
  /** Taken in, in the money's smallest coin. */
  earned: number;
  /** The house's standing after the day. */
  standing: number;
  /** Spent buying in from the town's market, by piece. */
  spent: number;
  bought: Record<string, number>;
  /** The police came (a speakeasy): drink taken, by piece, and the fine paid. */
  raid?: { seized: Record<string, number>; fine: number };
  /** A rival made trouble: standing lost. */
  rival?: number;
  /** With a menu: customers who found what they wanted, those who did not, what the latter wanted, and the fine or
   *  better pieces sold of each item. */
  matched?: number;
  missed?: Partial<Record<CompanyTasteTag, number>>;
  fineSold?: Record<string, number>;
  /** With a menu: dishes kept on it (or today's special) that ran out by the day's end. */
  soldOut?: string[];
  /** With a menu: today's special. */
  special?: string;
}

/** A business's day: customers take what the store has of what the trade serves, the best first; services and let beds
 *  are paid beside. Changes `items` in place (pieces served leave the store). Pure apart from that. */
/** Standing lost for each dish kept on the menu (or today's special) that runs out by the day's end, and the most a
 *  day can lose that way. */
export const COMPANY_SOLD_OUT_HIT = 0.25;
export const COMPANY_SOLD_OUT_MAX = 0.75;

export function companyBusinessDay(args: {
  trade: CompanyTrade;
  items: GameInventoryStack[];
  /** What may leave the store of each good (orders, crafters' inputs, the food the people here live on). */
  sellable: (name: string) => number;
  worth: Readonly<Record<string, number>>;
  uses?: Readonly<Record<string, CompanyGoodUse>>;
  dayFood: number;
  rank: number;
  standing: number;
  seats: number;
  /** How many the servers here can see to, together. */
  capacity: number;
  /** The best level among them at the trade's service skill, and at trading. */
  serviceLevel?: number;
  bedsFree?: number;
  want?: number;
  /** Over the trade's own markup (a cellar's aged drink). */
  markup?: number;
  /** Buying in from the town's market what the store has run out of, with the money the place holds. */
  buyIn?: { money: number };
  /** Drink by the law here: sold openly, not at all (no licence), or in secret (a speakeasy). */
  drink?: "open" | "none" | "secret";
  roll: number;
  /** A second roll in 0..1, for the police and the rivals. */
  luck?: number;
  /** Today's menu (lower-case names, game-business-menu.ts): customers choose only from it, by what they want. Absent:
   *  every customer takes the dearest of each thing the trade serves, as before menus. */
  menu?: {
    items: readonly string[];
    special?: string;
    signature?: string;
    appeal?: Readonly<Record<string, number>>;
    /** Kept on the menu by the player: regulars expect them, and mind when they run out. */
    pinned?: readonly string[];
  };
  /** Who eats in the town (with a menu). */
  diners?: CompanyDiners;
  /** The tags of a good (default: read off its name). */
  tagsOf?: (name: string) => readonly CompanyTasteTag[];
  /** A seed for the day's customers (with a menu). */
  seed?: number;
  /** Customers times this (a bathhouse's extra rooms, game-business-baths.ts). */
  draw?: number;
}): CompanyBusinessDay {
  const spec = COMPANY_TRADE_SPECS[args.trade];
  const menu = args.menu;
  const onMenu = menu ? new Set(menu.items.map((name) => name.toLowerCase())) : null;
  const tagsOf = args.tagsOf ?? ((name: string) => companyGoodTags(name));
  const diners = args.diners ?? { staples: ["grain"] };
  // what customers here may want: only tastes some good this trade serves could meet (a brewery's buyers want a
  // strong or a light drink, not fish)
  const servedTags = new Set(spec.serves.flatMap((use) => COMPANY_USE_TASTES[use] ?? []));
  const near = companyDinersWants(diners).filter(([tag]) => servedTags.has(tag));
  const wants = near.length ? near : companyDinersWants(diners);
  const inStock = (name: string) =>
    args.items.some((s) => !s.holder && s.quantity > 0 && s.name.toLowerCase() === name);
  let customers = companyBusinessCustomers(args);
  if (args.draw && args.draw !== 1) customers = Math.min(2 * args.seats, Math.round(customers * args.draw));
  if (menu) {
    // the house's signature draws visitors; a special that suits the season one more
    // (a share of one customer is a chance of one, so a small house gains as much as a large one on average)
    let draw = 1;
    if (menu.signature && inStock(menu.signature)) draw *= COMPANY_SIGNATURE_DRAW;
    const seasonal = diners.season
      ? companyDinersWants({ staples: [], season: diners.season })
          .filter(([, w]) => w >= 2)
          .map(([t]) => t)
      : [];
    if (menu.special && inStock(menu.special) && tagsOf(menu.special).some((t) => seasonal.includes(t)))
      draw *= COMPANY_SPECIAL_DRAW;
    const luck = ((args.seed ?? Math.floor(args.roll * 1e9)) % 1000) / 1000;
    customers = Math.floor(customers * draw + luck);
    customers = Math.min(2 * args.seats, customers);
  }
  const out: CompanyBusinessDay = {
    customers,
    served: 0,
    turnedAway: 0,
    sold: {},
    services: 0,
    rooms: 0,
    earned: 0,
    standing: args.standing,
    spent: 0,
    bought: {},
    ...(menu ? { matched: 0, missed: {}, fineSold: {} } : {}),
  };
  // what the market sells of each use, cheapest first, at a stall's price: dearer than making it, so buying in keeps
  // the customers, not the profit
  const market = (use: CompanyGoodUse) =>
    Object.entries(args.worth)
      .filter(([name]) => companyGoodUse(name, args.uses) === use)
      .sort((a, b) => a[1] - b[1])[0];
  let purse = args.buyIn?.money ?? 0;
  const seen = Math.min(customers, args.capacity);
  out.turnedAway = customers - seen;
  if (customers > seen) out.overCapacity = customers - seen;
  const price = (worth: number, quality?: GameInventoryQuality, use?: CompanyGoodUse) =>
    worth *
    spec.markup *
    (use === "drink" ? (args.markup ?? 1) * (args.drink === "secret" ? COMPANY_SPEAKEASY_MARKUP : 1) : 1) *
    (quality ? GAME_QUALITY_WORTH[quality].sells : 1) *
    args.dayFood;
  let earned = 0;
  let fine = 0;
  let crude = 0;
  const taken: Record<string, number> = {};
  const appeal = (name: string) => menu?.appeal?.[name.toLowerCase()] ?? 1;
  const candidates = (use: CompanyGoodUse) =>
    args.items.filter(
      (s) =>
        !s.holder &&
        s.quantity > 0 &&
        args.worth[s.name] !== undefined &&
        companyGoodUse(s.name, args.uses) === use &&
        (!onMenu || onMenu.has(s.name.toLowerCase())) &&
        (taken[s.name.toLowerCase()] ?? 0) + spec.each <= args.sellable(s.name),
    );
  const dearest = (a: GameInventoryStack, b: GameInventoryStack) =>
    price(args.worth[b.name]!, b.quality) - price(args.worth[a.name]!, a.quality) || b.quantity - a.quantity;
  // without a menu: the dearest; with one: what the customer wants, the best-liked first (the well off the dearest,
  // others the cheapest of it), else a plain filler
  const pick = (use: CompanyGoodUse, who?: { tags: CompanyTasteTag[]; rich: boolean }) => {
    const all = candidates(use);
    if (!who) return { stack: all.sort(dearest)[0], match: false };
    const liked = (s: GameInventoryStack) => tagsOf(s.name).some((t) => who.tags.includes(t));
    // the well off choose the dearer dish, others the cheaper; of one dish the house serves its best first
    const dish = (a: GameInventoryStack, b: GameInventoryStack) =>
      (who.rich ? 1 : -1) * (args.worth[b.name]! - args.worth[a.name]!) || dearest(a, b);
    const order = (a: GameInventoryStack, b: GameInventoryStack) => appeal(b.name) - appeal(a.name) || dish(a, b);
    const hit = all.filter(liked).sort(order)[0];
    if (hit) return { stack: hit, match: true };
    return { stack: all.sort(dish)[0], match: false };
  };
  for (let c = 0; c < seen; c++) {
    let got = false;
    const who = menu
      ? companyCustomer(wants, diners.rich ?? 0.15, args.seed ?? Math.floor(args.roll * 1e9), c)
      : undefined;
    let matched = false;
    for (const use of spec.serves) {
      if (use === "drink" && args.drink === "none") continue; // no licence: no drink poured
      const picked = pick(use, who);
      const stack = picked.stack;
      if (!stack && args.buyIn) {
        // nothing in store: bought from the town's market for this customer, and served at once
        const buy = market(use);
        const cost = buy ? Math.max(1, Math.round(buy[1] * WORLD_STALL_ASKS * spec.each * args.dayFood)) : Infinity;
        if (buy && cost <= purse) {
          purse -= cost;
          out.spent += cost;
          out.bought[buy[0]] = (out.bought[buy[0]] ?? 0) + spec.each;
          out.sold[buy[0]] = (out.sold[buy[0]] ?? 0) + spec.each;
          earned += spec.each * price(buy[1], undefined, use);
          got = true;
          continue;
        }
      }
      if (!stack) continue;
      const count = Math.min(spec.each, stack.quantity);
      stack.quantity -= count;
      taken[stack.name.toLowerCase()] = (taken[stack.name.toLowerCase()] ?? 0) + count;
      out.sold[stack.name] = (out.sold[stack.name] ?? 0) + count;
      const key = stack.name.toLowerCase();
      earned +=
        count *
        price(args.worth[stack.name]!, stack.quality, use) *
        (menu
          ? appeal(key) * (picked.match ? COMPANY_TASTE_MATCH : 1) * (menu.special === key ? COMPANY_SPECIAL_MARKUP : 1)
          : 1);
      if (picked.match) matched = true;
      if (menu && (stack.quality === "fine" || stack.quality === "masterwork"))
        out.fineSold![key] = (out.fineSold![key] ?? 0) + count;
      if (stack.quality === "fine" || stack.quality === "masterwork") fine++;
      else if (stack.quality === "crude") crude++;
      got = true;
    }
    if (spec.service && (!spec.serves.length || c % 2 === 0)) {
      // a house of services serves everybody with them; where it sells goods too, every other customer wants the work
      // done as well, paid by the worker's skill
      earned += spec.service.worth * (1 + 0.1 * Math.max(0, (args.serviceLevel ?? 1) - 1)) * args.dayFood;
      out.services++;
      got = true;
    }
    if (got) out.served++;
    else out.turnedAway++;
    if (who && got) {
      if (matched) out.matched!++;
      else for (const t of who.tags) out.missed![t] = (out.missed![t] ?? 0) + 1;
    }
  }
  args.items.splice(0, args.items.length, ...args.items.filter((s) => s.quantity > 0));
  if (spec.rooms && args.bedsFree) {
    // a traveller for a bed on about half the nights, more in a busier place
    const let_ = Math.min(
      args.bedsFree,
      Math.round(args.bedsFree * Math.min(1, 0.35 + 0.15 * args.rank + 0.3 * args.roll)),
    );
    out.rooms = let_;
    earned += let_ * 0.5 * (1 + 0.25 * Math.max(0, args.rank)) * args.dayFood;
  }
  out.earned = Math.round(earned);
  // Standing: served customers and good food raise it, customers sent away and crude food lower it.
  const away = customers ? out.turnedAway / customers : 0;
  let move = out.served ? 0.5 : 0;
  if (out.served && fine * 2 >= out.served) move += 0.5;
  if (crude * 2 > Math.max(1, out.served)) move -= 0.5;
  if (away > 0.25) move -= 1;
  if (customers && !out.served) move -= 1;
  // with a menu: most customers finding what they wanted raises it, few doing so lowers it
  // with a menu: a dish kept on it, or today's special, that ran out lets the regulars down
  if (menu) {
    if (menu.special) out.special = menu.special;
    const left = new Set(args.items.filter((st) => st.quantity > 0).map((st) => st.name.toLowerCase()));
    const expected = [
      ...new Set([...(menu.pinned ?? []), ...(menu.special ? [menu.special] : [])].map((n) => n.toLowerCase())),
    ];
    const out_ = expected.filter((name) => !left.has(name));
    if (out_.length) {
      out.soldOut = out_;
      move -= Math.min(COMPANY_SOLD_OUT_MAX, COMPANY_SOLD_OUT_HIT * out_.length);
    }
  }
  if (menu && out.served) {
    const share = (out.matched ?? 0) / out.served;
    if (share >= 0.5) move += 0.5;
    else if (share < 0.2) move -= 0.25;
  }
  out.standing = Math.max(0, Math.min(100, args.standing + move));
  const luck = args.luck ?? 1;
  if (args.drink === "secret" && out.served && luck < COMPANY_RAID_ODDS) {
    // the police: half of every drink in the store is poured away, and the house is fined; the town hears of it
    const seized: Record<string, number> = {};
    for (const stack of args.items)
      if (!stack.holder && companyGoodUse(stack.name, args.uses) === "drink") {
        const n = Math.ceil(stack.quantity / 2);
        stack.quantity -= n;
        seized[stack.name] = (seized[stack.name] ?? 0) + n;
      }
    args.items.splice(0, args.items.length, ...args.items.filter((s) => s.quantity > 0));
    out.raid = { seized, fine: Math.round(COMPANY_RAID_FINE_DAYS * args.dayFood) };
    out.standing = Math.max(0, out.standing - 3);
  } else if (out.standing >= COMPANY_RIVAL_STANDING && luck > 1 - COMPANY_RIVAL_ODDS) {
    out.rival = COMPANY_RIVAL_HIT;
    out.standing = Math.max(0, out.standing - COMPANY_RIVAL_HIT);
  }
  return out;
}

/** Why a building can't take a trade, or undefined when it can. */
export function companyTradeReason(
  building: { kind: Building; stations: readonly Station[]; lapsed?: boolean } | undefined,
  trade: CompanyTrade,
): string | undefined {
  if (!building || building.lapsed) return "needs-building";
  const spec = COMPANY_TRADE_SPECS[trade];
  if (!spec.buildings.includes(building.kind)) return "wrong-building";
  const missing = spec.stations.find((s) => !building.stations.includes(s));
  return missing ? `needs-${missing}` : undefined;
}

/** The business in a line for the journal and the Game Master. */
export function companyBusinessLine(
  name: string,
  day: Pick<CompanyBusinessDay, "served" | "turnedAway" | "sold" | "services" | "rooms" | "overCapacity">,
  earned: string,
  service?: string,
): string {
  const goods = Object.entries(day.sold).map(([item, n]) => `${n} × ${item}`);
  const parts = [
    `served ${day.served} customer${day.served === 1 ? "" : "s"}${goods.length ? ` (${goods.join(", ")})` : ""}`,
    ...(day.services && service ? [`${day.services} ${service}`] : []),
    ...(day.rooms ? [`${day.rooms} bed${day.rooms === 1 ? "" : "s"} let`] : []),
  ];
  // say when the servers were the limit, so the player knows to post another or hire hands (business playtest)
  const busy = Math.min(day.turnedAway, day.overCapacity ?? 0);
  const away = day.turnedAway
    ? `; ${day.turnedAway} went away unserved${
        busy * 2 >= day.turnedAway
          ? `, ${busy === day.turnedAway ? "all" : busy} because too few people were serving (post another server or hire hands)`
          : ""
      }`
    : "";
  return `${name} ${parts.join(", ")}, took in ${earned}${away}.`;
}

/**
 * The station a cook can work "from the menu" at, with no fixed recipe: one that a business here uses for its trade.
 * The cook then makes what the menu is short of (companyMenuWants).
 */
export function companyMenuStation(
  buildings: ReadonlyArray<{ placeId: string; trade?: CompanyTrade; stations: readonly string[]; lapsed?: boolean }>,
  placeId: string | undefined,
  station?: string,
): string | undefined {
  for (const b of buildings) {
    if (b.placeId !== placeId || b.lapsed || !b.trade) continue;
    const uses = COMPANY_TRADE_SPECS[b.trade].stations as readonly string[];
    const hit = b.stations.find((s) => uses.includes(s) && (!station || s === station));
    if (hit) return hit;
  }
  return undefined;
}

// ---------- live music (owner 2027-01-02: a live performance draws more customers). The models thread draws the
// players in 3D from the same answer, so the bonus and the picture always agree. ----------
/** Trades whose guests stay a while, where someone plays of an evening. */
const MUSIC_TRADES: ReadonlySet<CompanyTrade> = new Set<CompanyTrade>(["tavern", "food", "gaming"]);
/** Customers times this on a day music plays: one player on free floor, or two or three on a stage platform. */
export const COMPANY_MUSIC_DRAW = Object.freeze({ none: 1, player: 1.1, stage: 1.15 } as const);
export type CompanyBusinessMusic = keyof typeof COMPANY_MUSIC_DRAW;
/** Whether music plays at a company business, and how: a `stage` piece standing (not broken) in its layout gives a stage
 *  at any size; otherwise a guest trade in a footprint of 9 bays or more (a house or workshop, not a stall or shopfront)
 *  has one player. Closed (no one serves today) or lapsed: none. */
export function companyBusinessMusic(
  b: {
    trade?: CompanyTrade;
    lapsed?: boolean;
    shape?: { size?: { w: number; d: number } };
    kind?: string;
    layout?: { floors?: ReadonlyArray<{ props: ReadonlyArray<{ type: string; broken?: boolean }> }> };
  },
  open = true,
): CompanyBusinessMusic {
  if (!open || b.lapsed || !b.trade) return "none";
  if (b.layout?.floors?.some((f) => f.props.some((p) => p.type === "stage" && !p.broken))) return "stage";
  if (!MUSIC_TRADES.has(b.trade)) return "none";
  const size = b.shape?.size ?? ({ home: { w: 3, d: 3 }, workshop: { w: 3, d: 3 }, warehouse: { w: 5, d: 5 } } as Record<string, { w: number; d: number }>)[b.kind ?? ""];
  return size && size.w * size.d >= 9 ? "player" : "none";
}
