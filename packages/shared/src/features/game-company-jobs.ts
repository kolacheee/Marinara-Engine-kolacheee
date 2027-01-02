// Phase 9 step C: what a reserve posted at a company place does with a working day. Resolved from data when the clock
// passes (settleCompany), never on a timer: gathering near the place into its stash, making a known recipe at a
// station the company owns there, selling the stash's goods from its shop, or a paid shift in the settlement.
// Reserves earn no XP, but like everybody they learn life skills from the work they do, at a slower pace (the owner,
// 2026-12-22: no XP for people who are never in fights, unless there is a life skill system).
import { shipCalled, shipMaxHull, type GameShip } from "./ships/ships.js";
import { shipMendsItem, shipRepairStint, shipRepairWork } from "./ships/repair.js";
import type { GameInventoryQuality, GameInventoryStack } from "../utils/game-inventory-stacks.js";
import type { GameCompany, CompanyJob, CompanyStash } from "./game-company.js";
import {
  COMPANY_FINE_STATION,
  companyCapacity,
  companyBuildingsHere,
  companyFieldsHere,
  companyRecipeStation,
  companySellReason,
  companyBusinessHere,
  companyBeds,
} from "./game-company.js";
import {
  COMPANY_STANDING_START,
  COMPANY_TRADE_SPECS,
  companyBusinessDay,
  companyBusinessMusic,
  COMPANY_MUSIC_DRAW,
  companyBusinessSeats,
  companyServeCapacity,
  companyDrinkLaw,
  COMPANY_HAND_WAGE,
  COMPANY_HANDS_MAX,
  type CompanyBusinessDay,
  type CompanyGoodUse,
  companyGoodUse,
  companyMenuStation,
} from "./game-business.js";
import { companyHerdTend } from "./game-livestock.js";
import { buildingYardSeats } from "./building-layout.js";
import {
  companyBathDay,
  companyBathExtras,
  companyBathFuel,
  companyBathScented,
  companySaunaPowered,
} from "./game-business-baths.js";
import {
  COMPANY_USE_TASTES,
  companyGoodTags,
  companyMenuAfter,
  companyMenuSize,
  companyMenuToday,
  companySpecialToday,
  companyStaples,
  type CompanyDiners,
  type CompanyTasteTag,
} from "./game-business-menu.js";
import {
  COMPANY_LAMP_FUEL,
  companyBuildingLight,
  companyBuildingShape,
  companyRoomsGive,
  type CompanyLight,
} from "./game-building-growth.js";
import type { GameReserve } from "./game-companion-roster.js";
import {
  GAME_GATHER_SKILL,
  GAME_QUALITY_WORTH,
  GAME_STUFF_LEVELS,
  gameStuffGrade,
  gameStuffQuality,
  gameCraftQuality,
  gameLifeSkillLevel,
  gameLifeSkillPerks,
  gameLifeSkillsOf,
  gameRecipeWork,
  type GameLifeSkillBook,
  type GameLifeSkillPractice,
} from "./game-life-skills.js";
import { GAME_LOYALTY_PACE, gameLoyaltyBand, gameLoyaltyOf, type GameLoyaltyBook } from "./game-loyalty.js";
import { WORLD_GATHER_MINUTES, worldGatherHash, type WorldGatherKind, type WorldRecipe } from "./world/gather.js";
import { WORLD_RICH_TAKES, type WorldRichAmount, type WorldRiches } from "./world/riches.js";
import {
  worldMarketAfterSale,
  worldMarketPays,
  worldMarketStock,
  type WorldMarket,
  type WorldTownTaste,
} from "./world/market.js";

/** A working day: eight hours, like a shift in town. */
export const COMPANY_JOB_MINUTES = 8 * 60;

/** One material of the land near a place: how much of it there is and how good (world/riches.ts). */
export interface CompanyLand {
  kind: WorldGatherKind;
  item: string;
  rare: string;
  difficulty: number;
  amount?: WorldRichAmount;
  quality?: WorldRiches["quality"];
}

/** What a place offers its workers, worked out by the server from the world and the market. */
export interface CompanyJobPlace {
  /** Its settlement's id and size, where it is one (selling and paid work need one). */
  townId?: string;
  townName?: string;
  rank?: number;
  /** What the land near it gives, by kind. */
  gather: CompanyLand[];
  /** What a field there grows. */
  farm?: CompanyLand;
  /** The recipes the company knows. */
  recipes: readonly WorldRecipe[];
  /** Goods' worth in days of food (worldGoodsWorth). */
  worth: Readonly<Record<string, number>>;
  taste: WorldTownTaste | null;
  /** A day's food in the money's smallest coin. */
  dayFood: number;
  /** Who would attack it (a grudge, a war, or the setting's own raiders), and how much likelier than usual. */
  raiders?: string;
  peril?: number;
  /** A day's shift, in days of food (worldTownWork's rate). */
  workRate?: number;
  /** Who eats here, for a business's menu (game-business-menu.ts); absent, read off the land near it. */
  diners?: CompanyDiners;
}

export interface CompanyJobWorld {
  seed: number;
  places: Readonly<Record<string, CompanyJobPlace>>;
  skills: GameLifeSkillBook;
  /** How they feel about the company: it sets their pace, and the work moves it. */
  loyalty: GameLoyaltyBook;
  /** Whether the setting has magic (what somebody may like or dislike doing). */
  magic: boolean;
  market: WorldMarket;
  /** The place the party is at now. */
  partyAt?: string;
  /** Goods nobody sells off without an order: food and drink the reserves live on. */
  supplies: readonly string[];
  /** An amount of money in the setting's words. */
  say?: (amount: number) => string;
  /** What each made good is to a business (a dish, a drink, a remedy), from the setting's recipes. */
  uses?: Readonly<Record<string, CompanyGoodUse>>;
  /** The setting's family, for a business's name and whether lamps need fuel. */
  family?: string;
  /** The season, for what a business's customers want, and on any day (animals' young and wool at its turn). */
  season?: CompanyDiners["season"];
  seasonOf?: (day: number) => CompanyDiners["season"];
  /** Winter days are short: windows give less light to a day's work. */
  winter?: boolean;
  /** The company's ships, for repair work: changed in place by a day of it (ships/repair.ts). */
  ships?: GameShip[];
  /** Where people taken in an attack near these places are held: a real place on the map (the nearest site, or
   *  else the nearest other settlement). None: nobody is taken. */
  hideout?: (near: readonly string[]) => { id: string; name: string } | undefined;
}

/** Good spots a worker gets to in a day near their post: a spot grows back in days, so a day's walk finds only so many. */
const COMPANY_GATHER_SPOTS = 16;

/** Picks a farmer brings in from a field in a day, and how many people one field keeps busy. Half again what a day's
 *  walk finds of the same crop wild, and no walk between rows, so a field is worth its price. */
const COMPANY_FARM_ROWS = 24;
export const COMPANY_FIELD_HANDS = 3;

/** Days of food a seller leaves in the store for each of the people posted there. */
export const COMPANY_FOOD_DAYS = 14;
/**
 * A business kitchen (or bar, or brewhouse) cooks for a crowd: a dish or drink it serves comes out as this many
 * servings from twice the ingredients (business playtest 2027-01-01: one cook made four plates a day for twenty
 * customers, and the house lost standing every day).
 */
export const COMPANY_KITCHEN_BATCH = { servings: 4, inputs: 2 } as const;
/** What a business keeps back of its own meals for the people posted there: one day each. */
export const COMPANY_SERVE_FOOD_DAYS = 1;

/** A good day's take of one thing: with a pile like that in store, a gatherer turns to something else. */
const GATHER_PILE = 30;

/** Pieces a seller moves in a day: more passers-by in a bigger place, and more to a practised trader. */
export const companySellPieces = (rank: number, tradeLevel = 0) => 10 + 4 * rank + 2 * tradeLevel;
/** Days of a seller's work a store holds of one good before the gatherers stop bringing it, unless a crafter there
 *  works with it: a store piled past what can be sold is wasted days (company simulation, 2026-12-23: 500-900 goods
 *  piled up in 90 days with one gatherer and one seller). */
const STOCKED_DAYS = 3;

/** The tool a gathering job needs, in the words most kits use; the member or the stash must hold one. */
export const COMPANY_GATHER_TOOLS: Readonly<Record<WorldGatherKind, RegExp>> = Object.freeze({
  herb: /\b(sickle|knife|shears|herb(alist)?'?s? (kit|pouch|satchel)|trowel|scalpel)\b/i,
  ore: /\b(pick|pickaxe|mattock|drill|hammer)\b/i,
  timber: /\b(axe|hatchet|saw|chainsaw|cutter)\b/i,
  fish: /\b(net|rod|pole|line|hook|spear|trap)\b/i,
  salvage: /\b(crowbar|pry ?bar|wrench|toolkit|tool kit|tools|cutter)\b/i,
  crop: /\b(sickle|scythe|hoe|spade|shovel|rake|trowel)\b/i,
  game: /\b(bow|crossbow|rifle|shotgun|musket|snares?|traps?|spear|sling)\b/i,
});

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
const countIn = (items: readonly GameInventoryStack[], name: string) =>
  items.filter((s) => same(s.name, name)).reduce((sum, s) => sum + s.quantity, 0);

function addTo(
  stash: CompanyStash,
  capacity: number,
  name: string,
  count: number,
  made?: { quality?: GameInventoryQuality; maker?: string },
  id = () => `job-${Math.random().toString(36).slice(2, 10)}`,
): boolean {
  const match = stash.items.find(
    (s) => same(s.name, name) && !s.holder && s.quality === made?.quality && (s.maker ?? "") === (made?.maker ?? ""),
  );
  if (match) {
    match.quantity += count;
    return true;
  }
  if (stash.items.length >= capacity) return false;
  stash.items.push({
    id: id(),
    name,
    quantity: count,
    ...(made?.quality ? { quality: made.quality } : {}),
    ...(made?.maker ? { maker: made.maker } : {}),
  });
  return true;
}

function takeFrom(stash: CompanyStash, name: string, count: number) {
  let left = count;
  stash.items = stash.items.flatMap((s) => {
    if (!left || !same(s.name, name)) return [s];
    const used = Math.min(left, s.quantity);
    left -= used;
    return used === s.quantity ? [] : [{ ...s, quantity: s.quantity - used }];
  });
}

/** How many of a good the stash may sell: an order to protect keeps all, one to keep (or sell over) a count keeps
 *  that many; unless an order says otherwise, what crafters there work with is kept, and food and drink for two weeks of
 *  the people posted there; the rest may go. */
function sellable(
  stash: CompanyStash,
  name: string,
  kept: readonly string[],
  food: readonly string[],
  people: number,
  days = COMPANY_FOOD_DAYS,
) {
  const held = countIn(stash.items, name);
  const orders = stash.orders.filter((o) => same(o.item, name));
  if (orders.some((o) => o.kind === "protect")) return 0;
  const keep = orders.filter((o) => o.kind !== "protect").map((o) => o.count);
  if (keep.length) return Math.max(0, held - Math.max(...keep));
  if (kept.some((s) => same(s, name))) return 0;
  return food.some((s) => same(s, name)) ? Math.max(0, held - days * people) : held;
}

/** Why a job does nothing today (shown in the Party pane), or undefined when it can run. */
export function companyJobBlocked(
  company: GameCompany,
  reserve: GameReserve,
  job: CompanyJob | undefined,
  place: CompanyJobPlace | undefined,
  inventory: readonly GameInventoryStack[],
  /** The day it is for; without one, any permit held counts. */
  day?: number,
  /** The setting's family and season, for how the benches are lit. */
  light: { family?: string; winter?: boolean } = {},
): string | undefined {
  if (!job || job.kind === "rest" || job.kind === "guard") return undefined;
  if (reserve.post.kind !== "place" || !place) return "needs-place";
  const placeId = reserve.post.placeId;
  const stash = company.stashes[placeId] ?? { items: [], money: 0, orders: [] };
  if (job.kind === "gather")
    return companyGatherKind(reserve, place, stash, inventory, job.item)
      ? undefined
      : place.gather.length
        ? "needs-tool"
        : "nothing-near";
  if (job.kind === "tend")
    return companyBuildingsHere(company, placeId).some((b) => b.herds?.length) ? undefined : "needs-animals";
  if (job.kind === "farm") {
    if (!companyFieldsHere(company, placeId)) return "needs-field";
    if (!place.farm) return "nothing-near";
    return companyTools(reserve, stash, inventory).some((t) => COMPANY_GATHER_TOOLS.crop.test(t))
      ? undefined
      : "needs-tool";
  }
  if (job.kind === "craft") {
    if (!companyBuildingsHere(company, placeId).some((b) => b.stations.includes(job.station)))
      return `needs-${job.station}`;
    if (companyBenchLight(company, placeId, job.station, stash, light) === "dark") return "needs-light";
    return companyCraftRecipe(job, place, stash) ? undefined : "needs-inputs";
  }
  if (job.kind === "sell") return place.townId ? companySellReason(company, placeId, day) : "needs-shop";
  if (job.kind === "serve") return place.townId && companyBusinessHere(company, placeId) ? undefined : "needs-business";
  if (job.kind === "work") return place.townId && place.workRate ? undefined : "needs-settlement";
  return undefined;
}

/** How well the benches a crafter works at are lit through a day's work (the owner 2027-01-01: light is a requirement
 *  for crafting at a bench): the best-lit building here with the station. The work is done by day, so windows count;
 *  a windowless room works by its lamps, which burn the store's fuel unless the setting has power. */
export function companyBenchLight(
  company: GameCompany,
  placeId: string,
  station: string,
  stash: CompanyStash | undefined,
  world: { family?: string; winter?: boolean } = {},
): CompanyLight {
  const fuel = !!stash?.items.some((item) => !item.holder && COMPANY_LAMP_FUEL.test(item.name));
  const order = { dark: 0, dim: 1, lit: 2 } as const;
  return companyBuildingsHere(company, placeId)
    .filter((b) => (b.stations as readonly string[]).includes(station))
    .map((b) => companyBuildingLight(b, { hour: 12, winter: world.winter }, { family: world.family, fuel }).light)
    .reduce<CompanyLight>((best, each) => (order[each] > order[best] ? each : best), "dark");
}
/** Work in dim light takes a quarter longer and goes as if the maker were a level worse. */
export const COMPANY_DIM_WORK = { time: 1.25, level: -1 } as const;

/** What somebody has to work with: what they carry, and what lies in the store. */
const companyTools = (reserve: GameReserve, stash: CompanyStash, inventory: readonly GameInventoryStack[]) =>
  [...inventory.filter((s) => s.holder && same(s.holder, reserve.name)), ...stash.items].map((s) => s.name);

/** What a member can gather here: what the land gives that they hold (or the stash holds) the tool for. Only `picked`
 *  when the land has it. */
export function companyGatherable(
  reserve: GameReserve,
  place: CompanyJobPlace,
  stash: CompanyStash,
  inventory: readonly GameInventoryStack[],
  picked?: string,
): CompanyJobPlace["gather"] {
  const tools = companyTools(reserve, stash, inventory);
  const asked = picked ? place.gather.filter((g) => same(g.item, picked)) : [];
  return (asked.length ? asked : place.gather).filter((g) => tools.some((t) => COMPANY_GATHER_TOOLS[g.kind].test(t)));
}

/** The gathering a member does here when nobody picked it: a kind the land gives and they hold (or the stash holds) the tool for. What a
 *  crafter posted here is short of comes first, then what the store isn't already piled with, then what they are best
 *  at, then what the land is richest in. */
function companyGatherKind(
  reserve: GameReserve,
  place: CompanyJobPlace,
  stash: CompanyStash,
  inventory: readonly GameInventoryStack[],
  picked?: string,
  skills?: GameLifeSkillBook,
  wanted: readonly string[] = [],
): CompanyJobPlace["gather"][number] | undefined {
  const can = companyGatherable(reserve, place, stash, inventory, picked);
  const level = (g: (typeof can)[number]) =>
    skills ? gameLifeSkillLevel(gameLifeSkillsOf(skills, reserve.name)[GAME_GATHER_SKILL[g.kind]]) : 0;
  const short = (g: (typeof can)[number]) =>
    wanted.some((w) => (same(w, g.item) || same(w, g.rare)) && countIn(stash.items, w) < GATHER_PILE) ? 0 : 1;
  const piles = (g: (typeof can)[number]) => Math.floor(countIn(stash.items, g.item) / GATHER_PILE);
  const rich = (g: (typeof can)[number]) =>
    WORLD_RICH_TAKES[g.amount ?? "some"] * (g.quality ? GAME_QUALITY_WORTH[g.quality].sells : 1);
  return can.sort((a, b) => short(a) - short(b) || piles(a) - piles(b) || level(b) - level(a) || rich(b) - rich(a))[0];
}

const companyRecipesFor = (job: Extract<CompanyJob, { kind: "craft" }>, place: CompanyJobPlace) =>
  place.recipes.filter(
    (r) =>
      companyRecipeStation(r) === job.station &&
      (!job.recipe || r.id === job.recipe || same(r.output.item, job.recipe)),
  );

/** What the businesses at a place want made, best first: today's special, the items kept on the menu, the house's
 *  signature, then what sold most this week; each with how many the store should hold (two days of its sales, at
 *  least COMPANY_MENU_KEEP). Also the tastes customers asked for and went without. */
export const COMPANY_MENU_KEEP = 6;
/** Following the menu, cooks keep enough for this many days of the customers who came. */
export const COMPANY_MENU_DEMAND_DAYS = 1.5;
export function companyMenuWants(
  company: GameCompany,
  placeId: string,
): { items: Array<{ name: string; keep: number }>; missed: CompanyTasteTag[] } {
  const items = new Map<string, number>();
  const missed = new Map<CompanyTasteTag, number>();
  for (const b of company.buildings) {
    if (b.placeId !== placeId || !b.trade || !b.menu) continue;
    const m = b.menu;
    // two days of what it sells (this week's or last week's sales, whichever is more), and enough for a day and a half
    // of the customers who came, shared out by what each dish sells (business playtest 2027-01-01: stocking by sales
    // alone kept six plates for twenty customers, and sales never grew)
    const sales = { ...m.lastWeek, ...m.week };
    const total = Object.values(sales).reduce((n, v) => n + v, 0);
    const dishes = Math.max(1, Object.keys(sales).length);
    const keep = (name: string) =>
      Math.max(
        COMPANY_MENU_KEEP,
        Math.ceil((Math.max(m.week?.[name] ?? 0, m.lastWeek?.[name] ?? 0) / 7) * 2),
        Math.ceil(COMPANY_MENU_DEMAND_DAYS * (m.demand ?? 0) * (total ? (sales[name] ?? 0) / total : 1 / dishes)),
      );
    const add = (name: string | undefined) => {
      if (name && !items.has(name.toLowerCase())) items.set(name.toLowerCase(), keep(name.toLowerCase()));
    };
    add(m.special);
    for (const name of m.pinned ?? []) add(name);
    add(m.signature);
    for (const [name] of Object.entries({ ...m.lastWeek, ...m.week }).sort((a, b) => b[1] - a[1])) add(name);
    for (const [tag, n] of Object.entries(m.missed ?? {}) as Array<[CompanyTasteTag, number]>)
      if (n > 0) missed.set(tag, (missed.get(tag) ?? 0) + n);
  }
  return {
    items: [...items].map(([name, keep]) => ({ name, keep })),
    missed: [...missed].sort((a, b) => b[1] - a[1]).map(([tag]) => tag),
  };
}

/** The recipe a crafter makes next. One they were given is kept to; otherwise, where a business here has a menu, what
 *  the menu is short of comes first (in the menu's order), then a dish with a taste customers went without, then
 *  anything else they can make. */
function companyCraftRecipe(
  job: Extract<CompanyJob, { kind: "craft" }>,
  place: CompanyJobPlace,
  stash: CompanyStash,
  wants?: ReturnType<typeof companyMenuWants>,
) {
  const can = companyRecipesFor(job, place).filter((r) =>
    r.inputs.every((i) => countIn(stash.items, i.item) >= i.count),
  );
  if (job.recipe || !wants) return can[0];
  // following the menu, the cook makes only what runs short (business playtest 2027-01-01: a cook kept making 50
  // plates a day for 16 customers and spent the profit on ingredients); a dish not on the menu yet is started at most
  // up to a small stock, so new dishes get tried
  const rank = (r: WorldRecipe) => {
    const name = r.output.item.toLowerCase();
    const at = wants.items.findIndex((w) => w.name === name);
    if (at >= 0 && countIn(stash.items, r.output.item) < wants.items[at]!.keep) return at;
    const tags = companyGoodTags(
      r.output.item,
      r.inputs.map((i) => i.item),
    );
    const miss = wants.missed.findIndex((tag) => tags.includes(tag));
    if (miss >= 0 && countIn(stash.items, r.output.item) < COMPANY_MENU_KEEP) return 100 + miss;
    if (at < 0 && countIn(stash.items, r.output.item) < COMPANY_MENU_KEEP) return 1000;
    return Infinity;
  };
  return can
    .map((r, i) => ({ r, k: rank(r), i }))
    .filter((e) => e.k < Infinity)
    .sort((a, b) => a.k - b.k || a.i - b.i)[0]?.r;
}

/** The goods the crafters posted at a place need for what they are making. */
function companyCraftInputs(
  company: GameCompany,
  reserves: readonly GameReserve[],
  placeId: string,
  place: CompanyJobPlace,
): string[] {
  return reserves.flatMap((r) => {
    const job = company.members[r.id]?.job;
    if (r.post.kind !== "place" || r.post.placeId !== placeId || job?.kind !== "craft") return [];
    return companyRecipesFor(job, place).flatMap((recipe) => recipe.inputs.map((input) => input.item));
  });
}

/** What a cart sent from a place takes: the store's goods, but not what the people staying behind work with (the
 *  tools of their gathering and farming, a crafter's materials), nor two weeks of their food, nor what an order keeps
 *  (playtest, 2026-12-22: a cart took the farmer's hoe and the farm stopped). At most `capacity` stacks. */
export function companyCartLoad(args: {
  company: GameCompany;
  placeId: string;
  staying: readonly GameReserve[];
  food: readonly string[];
  capacity: number;
  place?: CompanyJobPlace;
}): { cargo: GameInventoryStack[]; left: GameInventoryStack[] } {
  const { company, placeId, staying, food, capacity } = args;
  const stash = company.stashes[placeId] ?? { items: [], money: 0, orders: [] };
  const here = staying.filter((r) => r.post.kind === "place" && r.post.placeId === placeId);
  const jobs = here.map((r) => company.members[r.id]?.job?.kind);
  const tool = (name: string) =>
    jobs.some((j) => j === "gather" || j === "farm") && Object.values(COMPANY_GATHER_TOOLS).some((re) => re.test(name));
  const inputs = args.place ? companyCraftInputs(company, here, placeId, args.place) : [];
  const ordered = (name: string) => stash.orders.some((o) => same(o.item, name) && o.kind !== "sell-over");
  let meals = here.length * COMPANY_FOOD_DAYS;
  const cargo: GameInventoryStack[] = [];
  const left: GameInventoryStack[] = [];
  for (const s of stash.items) {
    if (cargo.length >= capacity || ordered(s.name) || tool(s.name) || inputs.some((i) => same(i, s.name))) {
      left.push(s);
      continue;
    }
    const keep = food.some((f) => same(f, s.name)) ? Math.min(meals, s.quantity) : 0;
    meals -= keep;
    if (keep) left.push({ ...s, quantity: keep });
    if (s.quantity > keep) cargo.push(keep ? { ...s, id: `${s.id}-cart`, quantity: s.quantity - keep } : s);
  }
  return { cargo, left };
}

export interface CompanyJobDay {
  /** What came of it, for the member's line: goods by name, money earned. */
  made: Record<string, number>;
  earned: number;
  /** Why nothing (more) came of it. */
  stopped?: string;
  /** What the day's work teaches. */
  practice?: Pick<GameLifeSkillPractice, "skill" | "minutes" | "difficulty">;
  /** A business's day, for the one who keeps its book. */
  business?: CompanyBusinessDay;
  /** Paid to hired hands that day. */
  wages?: number;
}

/** One reserve's working day at their post. Changes `company` (the stash) and returns the market after any sale. */
export function companyJobDay(args: {
  company: GameCompany;
  reserve: GameReserve;
  job: CompanyJob | undefined;
  inventory: readonly GameInventoryStack[];
  world: CompanyJobWorld;
  day: number;
  market: WorldMarket;
  /** Everyone in reserve: what one makes, another doesn't sell. */
  reserves?: readonly GameReserve[];
}): { day: CompanyJobDay; market: WorldMarket } {
  const { company, reserve, job, world, day } = args;
  let market = args.market;
  const out: CompanyJobDay = { made: {}, earned: 0 };
  if (job?.kind === "repair") return { day: companyShipRepairDay(args), market };
  if (!job || job.kind === "rest" || job.kind === "guard" || reserve.post.kind !== "place") return { day: out, market };
  const placeId = reserve.post.placeId;
  const place = world.places[placeId];
  const blocked = companyJobBlocked(company, reserve, job, place, args.inventory, day, world);
  if (blocked || !place) return { day: { ...out, stopped: blocked ?? "needs-place" }, market };
  const stash = (company.stashes[placeId] ??= { items: [], money: 0, orders: [] });
  const capacity = companyCapacity(company, placeId);
  const skills = gameLifeSkillsOf(world.skills, reserve.name);
  const who = [...reserve.id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const roll = (n: number, salt: number) => worldGatherHash(world.seed, day, who, n, salt);
  const minutesToday =
    COMPANY_JOB_MINUTES * GAME_LOYALTY_PACE[gameLoyaltyBand(gameLoyaltyOf(world.loyalty, reserve.name).value)];
  let serial = 0;
  const id = () => `job-${placeId}-${day}-${who.toString(36)}-${serial++}`;
  if (job.kind === "farm") {
    // so many people to a field; whoever was posted first has the work
    const hands = (args.reserves ?? [reserve]).filter(
      (r) => r.post.kind === "place" && r.post.placeId === placeId && company.members[r.id]?.job?.kind === "farm",
    );
    if (hands.findIndex((r) => r.id === reserve.id) >= companyFieldsHere(company, placeId) * COMPANY_FIELD_HANDS)
      return { day: { ...out, stopped: "field-full" }, market };
  }
  if (job.kind === "gather" || job.kind === "farm") {
    const farming = job.kind === "farm";
    const wanted = companyCraftInputs(company, args.reserves ?? [], placeId, place);
    const g = farming
      ? place.farm!
      : companyGatherKind(
          reserve,
          place,
          stash,
          args.inventory,
          job.kind === "gather" ? job.item : undefined,
          world.skills,
          wanted,
        )!;
    // where someone sells, a store already holding days of what can be sold of it (and no crafter here wants it) is
    // not given more; goods kept for the carts to take elsewhere pile as they like
    const sellers = (args.reserves ?? []).filter(
      (r) => r.post.kind === "place" && r.post.placeId === placeId && company.members[r.id]?.job?.kind === "sell",
    ).length;
    const stocked = STOCKED_DAYS * sellers * companySellPieces(place.rank ?? 0);
    if (sellers && countIn(stash.items, g.item) >= stocked && !wanted.some((w) => same(w, g.item)))
      return { day: { ...out, stopped: "stocked" }, market };
    const perks = gameLifeSkillPerks(gameLifeSkillLevel(skills[GAME_GATHER_SKILL[g.kind]]));
    // a land rich in it gives more for the same day's work, a poor one less
    const takes = Math.max(
      1,
      Math.round(
        WORLD_RICH_TAKES[g.amount ?? "some"] *
          Math.min(
            // the walk between wild spots; a field's rows are side by side
            farming ? Infinity : Math.floor(minutesToday / (WORLD_GATHER_MINUTES[g.kind] * perks.time)),
            Math.round(
              ((farming ? COMPANY_FARM_ROWS : COMPANY_GATHER_SPOTS) * minutesToday) / COMPANY_JOB_MINUTES / perks.time,
            ),
          ),
      ),
    );
    out.practice = { skill: GAME_GATHER_SKILL[g.kind], minutes: COMPANY_JOB_MINUTES, difficulty: g.difficulty };
    for (let n = 0; n < takes; n++) {
      const rare = roll(n, 7) > 0.9 - perks.rare;
      const count = 1 + Math.floor(roll(n, 11) * 3) + (roll(n, 13) < perks.extra ? 1 : 0);
      const { item, quality } = g;
      // a rare find comes on top of the haul
      if (rare && addTo(stash, capacity, g.rare, 1, undefined, id)) out.made[g.rare] = (out.made[g.rare] ?? 0) + 1;
      if (!addTo(stash, capacity, item, count, quality ? { quality } : undefined, id)) {
        out.stopped = "stash-full";
        break;
      }
      const label = `${quality ? `${quality} ` : ""}${item}`;
      out.made[label] = (out.made[label] ?? 0) + count;
    }
  } else if (job.kind === "tend") {
    // the troughs are filled from the store each day; a keeper collects what the animals gave, about 12 animals'
    // worth, and a second keeper posted here collects from what the first left
    const herds = companyBuildingsHere(company, placeId).flatMap((b) => b.herds ?? []);
    const { goods, difficulty } = companyHerdTend(herds);
    const level = gameLifeSkillLevel(skills.farming);
    for (const [good, count] of Object.entries(goods)) {
      // a skilled keeper's animals give some fine goods
      const fine = Math.round(count * Math.max(0, Math.min(0.6, (level - 5) * 0.12)));
      if (fine && addTo(stash, capacity, good, fine, { quality: "fine" }, id))
        out.made[`fine ${good}`] = (out.made[`fine ${good}`] ?? 0) + fine;
      if (count - fine && !addTo(stash, capacity, good, count - fine, undefined, id)) {
        out.stopped = "stash-full";
        break;
      }
      if (count - fine) out.made[good] = (out.made[good] ?? 0) + count - fine;
    }
    out.practice = { skill: "farming", minutes: COMPANY_JOB_MINUTES, difficulty };
  } else if (job.kind === "craft") {
    let minutes = minutesToday;
    const wants = companyMenuWants(company, placeId);
    for (let n = 0; minutes > 0; n++) {
      const recipe = companyCraftRecipe(job, place, stash, wants);
      if (!recipe) {
        if (!n)
          out.stopped = !job.recipe && wants && companyCraftRecipe(job, place, stash) ? "menu-stocked" : "needs-inputs";
        break;
      }
      const work = gameRecipeWork(recipe);
      const use = companyGoodUse(recipe.output.item, world.uses);
      const batch =
        (use === "meal" || use === "drink") &&
        companyBuildingsHere(company, placeId).some(
          (b) =>
            b.trade &&
            companyMenuStation([b], placeId, job.station) &&
            (COMPANY_TRADE_SPECS[b.trade].serves as readonly string[]).includes(use),
        );
      const times = batch ? COMPANY_KITCHEN_BATCH.inputs : 1;
      // not enough for a full pot: the usual small amount instead
      const scale = batch && recipe.inputs.every((i) => countIn(stash.items, i.item) >= i.count * times) ? times : 1;
      const fine = companyBuildingsHere(company, placeId).some((b) => b.upgrades?.fine?.includes(job.station));
      const dim = companyBenchLight(company, placeId, job.station, stash, world) === "dim";
      const level =
        gameLifeSkillLevel(skills[work.skill]) +
        (fine ? COMPANY_FINE_STATION.level : 0) +
        (dim ? COMPANY_DIM_WORK.level : 0);
      const perks = gameLifeSkillPerks(level);
      const spent = Math.max(
        1,
        Math.round(
          recipe.minutes * perks.time * (fine ? COMPANY_FINE_STATION.time : 1) * (dim ? COMPANY_DIM_WORK.time : 1),
        ),
      );
      if (spent > minutes && n) break;
      minutes -= spent;
      const count =
        (scale > 1 ? recipe.output.count * COMPANY_KITCHEN_BATCH.servings : recipe.output.count) +
        (roll(n, 17) < perks.extra ? 1 : 0);
      const before = structuredClone(stash.items);
      for (const input of recipe.inputs) takeFrom(stash, input.item, input.count * scale);
      const stuff = gameStuffGrade(
        before,
        stash.items,
        recipe.inputs.map((input) => input.item),
      );
      const quality = recipe.graded
        ? gameCraftQuality(level + stuff * GAME_STUFF_LEVELS, work.difficulty, roll(n, 19))
        : gameStuffQuality(stuff);
      // a crude piece is nobody's pride, and a material nobody's work: only better pieces carry their maker's name
      if (
        !addTo(
          stash,
          capacity,
          recipe.output.item,
          count,
          quality ? { quality, ...(quality === "crude" || !recipe.graded ? {} : { maker: reserve.name }) } : undefined,
          id,
        )
      ) {
        stash.items = before;
        out.stopped = "stash-full";
        break;
      }
      out.practice = { ...work, minutes: (out.practice?.minutes ?? 0) + spent };
      const label = `${quality ? `${quality} ` : ""}${recipe.output.item}`;
      out.made[label] = (out.made[label] ?? 0) + count;
    }
  } else if (job.kind === "sell") {
    // a stall or shop serves the passers-by of a day: more of them in a bigger place
    const trade = gameLifeSkillLevel(skills.trading);
    let pieces = companySellPieces(place.rank ?? 0, trade);
    // what a crafter posted here works with is not for sale
    const kept = companyCraftInputs(company, args.reserves ?? [], placeId, place);
    const people = (args.reserves ?? [reserve]).filter(
      (r) => r.post.kind === "place" && r.post.placeId === placeId,
    ).length;
    let unbought = false;
    for (const stack of [...stash.items].sort((a, b) => (place.worth[b.name] ?? 0) - (place.worth[a.name] ?? 0))) {
      const worth = place.worth[stack.name];
      if (worth === undefined && !stack.holder) unbought = true;
      if (!pieces || worth === undefined || stack.holder) continue;
      const count = Math.min(pieces, stack.quantity, sellable(stash, stack.name, kept, world.supplies, people));
      if (count <= 0) continue;
      const stock = worldMarketStock(market, place.townId!, stack.name, day, place.rank ?? 0);
      const pays = worldMarketPays({
        worth,
        item: stack.name,
        count,
        taste: place.taste,
        stock,
        quality: stack.quality,
        trade,
      });
      const money = Math.max(1, Math.round(pays * place.dayFood));
      takeFrom(stash, stack.name, count);
      market = worldMarketAfterSale(market, {
        townId: place.townId!,
        item: stack.name,
        count,
        day,
        rank: place.rank ?? 0,
      });
      stash.money += money;
      out.earned += money;
      out.made[stack.name] = (out.made[stack.name] ?? 0) - count;
      pieces -= count;
    }
    // goods nobody here buys are named as such, not as an empty stash (Sonnet company playtest, 2026-12-23: 18 lamp
    // oil sat on the counter four days, the log saying there was nothing to sell)
    if (!out.earned) out.stopped = unbought ? "no-buyers" : "nothing-to-sell";
    // a bigger place has the harder customers
    else
      out.practice = {
        skill: "trading",
        minutes: COMPANY_JOB_MINUTES,
        difficulty: Math.min(10, 1 + 2 * (place.rank ?? 0)),
      };
  } else if (job.kind === "serve") {
    const business = companyBusinessHere(company, placeId)!;
    const spec = COMPANY_TRADE_SPECS[business.trade!];
    const servers = (args.reserves ?? [reserve]).filter(
      (r) => r.post.kind === "place" && r.post.placeId === placeId && company.members[r.id]?.job?.kind === "serve",
    );
    const practice = {
      skill: "trading" as const,
      minutes: COMPANY_JOB_MINUTES,
      difficulty: Math.min(10, 1 + 2 * (place.rank ?? 0)),
    };
    // the first server posted keeps the day's book for everyone serving here; the others learn the trade beside them
    if (servers.length && servers[0]!.id !== reserve.id) return { day: { ...out, practice }, market };
    const levels = servers.map((r) => gameLifeSkillLevel(gameLifeSkillsOf(world.skills, r.name).trading));
    const service = spec.service
      ? Math.max(
          1,
          ...servers.map((r) => gameLifeSkillLevel(gameLifeSkillsOf(world.skills, r.name)[spec.service!.skill])),
        )
      : undefined;
    const kept = companyCraftInputs(company, args.reserves ?? [], placeId, place);
    const people = (args.reserves ?? [reserve]).filter(
      (r) => r.post.kind === "place" && r.post.placeId === placeId,
    ).length;
    const hands = Math.max(0, Math.min(COMPANY_HANDS_MAX, business.hands ?? 0));
    const law = companyDrinkLaw(world.family);
    // today's menu: the pinned items, what sold best, what the store has most of; a special the player set, else the
    // item that best fits what the town wants today (design 2027-01-01)
    const menued = spec.serves.some((use) => COMPANY_USE_TASTES[use]);
    const menu = menued ? (business.menu ??= {}) : {};
    const servable = stash.items.filter(
      (s) => !s.holder && spec.serves.some((use) => companyGoodUse(s.name, world.uses) === use),
    );
    const items = companyMenuToday({
      menu,
      stock: servable.map((s) => ({ name: s.name, quantity: s.quantity, use: companyGoodUse(s.name, world.uses) })),
      size: companyMenuSize(business.kind, place.rank ?? 0, business.trade),
    });
    const diners: CompanyDiners = {
      ...(place.diners ?? {
        staples: companyStaples([...place.gather.map((g) => g.kind), ...(place.farm ? ["crop"] : [])]),
        rich: Math.min(0.4, 0.1 + 0.05 * (place.rank ?? 0)),
      }),
      ...(world.season ? { season: world.season } : {}),
    };
    const inputsOf = new Map(place.recipes.map((rc) => [rc.output.item.toLowerCase(), rc.inputs.map((i) => i.item)]));
    const tagsOf = (name: string) => companyGoodTags(name, inputsOf.get(name.toLowerCase()) ?? []);
    const stocked = new Set(servable.filter((s) => s.quantity > 0).map((s) => s.name.toLowerCase()));
    const special =
      menu.special && items.includes(menu.special.toLowerCase())
        ? menu.special.toLowerCase()
        : companySpecialToday(items, stocked, diners, tagsOf);
    // a bathhouse's extra rooms: more customers and places to bathe; a sauna burns firewood where there is no power
    const bathing = business.trade === "bathhouse";
    const bathFuel = stash.items.find((s) => !s.holder && s.quantity > 0 && companyBathFuel(s.name));
    const bath = bathing ? companyBathDay(business, { family: world.family, fuel: !!bathFuel }) : null;
    const result = companyBusinessDay({
      // live music on a day someone serves (owner 2027-01-02): more customers
      ...((bath?.draw ?? 1) * COMPANY_MUSIC_DRAW[companyBusinessMusic(business)] !== 1 ? { draw: (bath?.draw ?? 1) * COMPANY_MUSIC_DRAW[companyBusinessMusic(business)] } : {}),
      ...(menued
        ? {
            menu: {
              items,
              ...(special ? { special } : {}),
              ...(menu.signature ? { signature: menu.signature.toLowerCase() } : {}),
              ...(menu.appeal ? { appeal: menu.appeal } : {}),
              ...(menu.pinned?.length ? { pinned: menu.pinned } : {}),
            },
            diners,
            tagsOf,
            seed: (world.seed ^ Math.imul(day, 2654435761) ^ (placeId.length * 7919)) >>> 0,
          }
        : {}),
      trade: business.trade!,
      items: stash.items,
      // a kitchen's meals are for its customers: the workers keep back only today's share (Sellers still keep 14 days)
      sellable: (name) => sellable(stash, name, kept, world.supplies, people, COMPANY_SERVE_FOOD_DAYS),
      worth: place.worth,
      uses: world.uses,
      dayFood: place.dayFood,
      rank: place.rank ?? 0,
      standing: business.standing ?? COMPANY_STANDING_START,
      // builders in the house take half the room
      seats: Math.round(
        (companyBusinessSeats(business.kind, business.upgrades?.comfort ?? 0) +
          companyRoomsGive(companyBuildingShape(business)).seats +
          (bath?.seats ?? 0) +
          // a yard's outdoor seats serve guests who stay (build mode yards): a beer garden
          (/^(tavern|food|gaming)$/.test(business.trade ?? "") ? buildingYardSeats(business.layout) : 0)) *
          (business.works ? 0.5 : 1),
      ),
      // drink kept in a cellar ages into something better
      markup: 1 + Math.min(0.3, 0.05 * companyRoomsGive(companyBuildingShape(business)).cellar),
      // hired hands serve like beginners beside the members
      // hired hands alone (no member serving): only the hands
      capacity:
        (reserve.id.startsWith("hands:") ? [] : levels.length ? levels : [gameLifeSkillLevel(skills.trading)]).reduce(
          (sum, level) => sum + companyServeCapacity(level),
          0,
        ) +
        hands * companyServeCapacity(1),
      drink: law === "free" || (law === "licence" && business.licence) ? "open" : law === "licence" ? "none" : "secret",
      ...(service !== undefined ? { serviceLevel: service } : {}),
      bedsFree: Math.max(0, companyBeds(company, placeId) - people),
      ...(business.buyIn ? { buyIn: { money: stash.money } } : {}),
      roll: roll(1, 31),
      luck: roll(1, 37),
    });
    business.standing = result.standing;
    business.lastServed = result.served;
    if (bath) {
      if (bath.sauna && bathFuel && !companySaunaPowered(world.family)) takeFrom(stash, bathFuel.name, 1);
      // scented and private baths: dearer baths among the day's, each scented one using a scented good from the store
      const scents = stash.items.filter((s) => !s.holder && s.quantity > 0 && companyBathScented(s.name));
      const extra = companyBathExtras(business, {
        services: result.services,
        worth: (spec.service?.worth ?? 0.3) * (1 + 0.1 * Math.max(0, (service ?? 1) - 1)) * place.dayFood,
        scentedStock: scents.reduce((sum, s) => sum + s.quantity, 0),
        rank: place.rank ?? 0,
        roll: roll(1, 41),
      });
      let use = extra.scented;
      for (const s of scents) {
        if (use <= 0) break;
        const n = Math.min(use, s.quantity);
        takeFrom(stash, s.name, n);
        use -= n;
      }
      result.earned += Math.round(extra.earned);
      business.bathDay = { scented: extra.scented, private: extra.private, sauna: bath.sauna };
    }
    if (menued) companyMenuAfter(menu, day, result, spec.bored ?? 1, items, spec.each);
    // the hands are paid for the day whatever it brought, and a raid's fine is paid from the till
    const wages = Math.round(hands * COMPANY_HAND_WAGE * place.dayFood);
    const fine = result.raid?.fine ?? 0;
    const net = result.earned - result.spent - wages - fine;
    stash.money = Math.max(0, stash.money + net);
    out.earned += net;
    if (wages) out.wages = wages;
    for (const [item, n] of Object.entries(result.sold)) out.made[item] = (out.made[item] ?? 0) - n;
    out.business = result;
    if (!result.served) out.stopped = result.customers ? "nothing-to-serve" : "no-customers";
    else out.practice = practice;
  } else if (job.kind === "work") {
    const money = Math.max(1, Math.round(place.dayFood * place.workRate!));
    stash.money += money;
    out.earned += money;
  }
  return { day: out, market };
}

/** A member's days of work, said for the company's log and the Game Master. */
export function companyJobLine(
  name: string,
  job: CompanyJob,
  days: number,
  made: Record<string, number>,
  earned: string | null,
  stopped?: string,
): string {
  const goods = Object.entries(made).filter(([, n]) => n);
  const got = goods.filter(([, n]) => n > 0).map(([item, n]) => `${n} × ${item}`);
  const sold = goods.filter(([, n]) => n < 0).map(([item, n]) => `${-n} × ${item}`);
  const what = [
    got.length
      ? `${{ gather: "gathered", farm: "harvested", tend: "collected" }[job.kind as string] ?? "made"} ${got.join(", ")}`
      : "",
    sold.length ? `sold ${sold.join(", ")}` : "",
    earned ? `${job.kind === "work" ? "earned" : "took in"} ${earned}` : "",
  ].filter(Boolean);
  const over = days === 1 ? "today" : `over ${days} days`;
  if (what.length)
    return `${name} ${what.join("; ")} ${over}${stopped ? ` (then stopped: ${stopped.replace(/-/g, " ")})` : ""}.`;
  return `${name} could not ${job.kind}: ${(stopped ?? "nothing to do").replace(/-/g, " ")}.`;
}

/** A reserve's day of repair on the company's ships (the owner 2027-01-01: someone in the company repairs them, as a job
 *  anyone can be given). They work aboard with the party (in the camp) or where the party is; the first damaged ship
 *  gets the day, with the materials in the stash there or, aboard, in the party's bags. */
function companyShipRepairDay(args: Parameters<typeof companyJobDay>[0]): CompanyJobDay {
  const { reserve, world, company } = args;
  const out: CompanyJobDay = { made: {}, earned: 0 };
  const ships = world.ships ?? [];
  const ship = ships.find((each) => each.hull < shipMaxHull(each) || each.down?.length);
  if (!ships.length) return { ...out, stopped: "needs-ship" };
  if (!ship) return { ...out, stopped: "ship-whole" };
  const aboard =
    reserve.post.kind === "camp" || (reserve.post.kind === "place" && reserve.post.placeId === world.partyAt);
  if (!aboard) return { ...out, stopped: "ship-away" };
  const mends = shipMendsItem(ship);
  const pile =
    reserve.post.kind === "place"
      ? (company.stashes[reserve.post.placeId] ??= { items: [], money: 0, orders: [] }).items
      : (args.inventory as GameInventoryStack[]);
  const held = pile.filter((stack) => same(stack.name, mends)).reduce((sum, stack) => sum + stack.quantity, 0);
  const level = gameLifeSkillLevel(gameLifeSkillsOf(world.skills, reserve.name).tinkering);
  const minutes =
    COMPANY_JOB_MINUTES * GAME_LOYALTY_PACE[gameLoyaltyBand(gameLoyaltyOf(world.loyalty, reserve.name).value)];
  const stint = shipRepairStint(ship, { level, minutes, materials: held });
  if (!stint.mended && !stint.fixed.length)
    return { ...out, stopped: stint.stopped === "whole" ? "ship-whole" : "needs-mends" };
  let left = stint.used;
  for (const stack of pile) {
    if (!left || !same(stack.name, mends)) continue;
    const take = Math.min(left, stack.quantity);
    stack.quantity -= take;
    left -= take;
  }
  for (let index = pile.length - 1; index >= 0; index--) if (pile[index]!.quantity <= 0) pile.splice(index, 1);
  Object.assign(ship, stint.ship);
  if (!stint.ship.down) delete ship.down;
  out.made[`hull mended on the ${shipCalled(ship)}`] = stint.mended;
  out.practice = { ...shipRepairWork(ship), minutes };
  return stint.stopped === "materials" ? { ...out, stopped: "needs-mends" } : out;
}
