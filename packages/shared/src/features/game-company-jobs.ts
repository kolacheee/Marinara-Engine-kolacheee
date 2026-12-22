// Phase 9 step C: what a reserve posted at a company place does with a working day. Resolved from data when the clock
// passes (settleCompany), never on a timer: gathering near the place into its stash, making a known recipe at a
// station the company owns there, selling the stash's goods from its shop, or a paid shift in the settlement.
// Reserves earn no XP and learn no life skill off screen (owner 2026-12-22): they work at the level they have.
import type { GameInventoryQuality, GameInventoryStack } from "../utils/game-inventory-stacks.js";
import type { GameCompany, CompanyJob, CompanyStash } from "./game-company.js";
import { companyCapacity, companyBuildingsHere, companyRecipeStation, companySellReason } from "./game-company.js";
import type { GameReserve } from "./game-companion-roster.js";
import {
  GAME_GATHER_SKILL,
  gameCraftQuality,
  gameLifeSkillLevel,
  gameLifeSkillPerks,
  gameLifeSkillsOf,
  gameRecipeWork,
  type GameLifeSkillBook,
} from "./game-life-skills.js";
import { WORLD_GATHER_MINUTES, worldGatherHash, type WorldGatherKind, type WorldRecipe } from "./world/gather.js";
import {
  worldMarketAfterSale,
  worldMarketPays,
  worldMarketStock,
  type WorldMarket,
  type WorldTownTaste,
} from "./world/market.js";

/** A working day: eight hours, like a shift in town. */
export const COMPANY_JOB_MINUTES = 8 * 60;

/** What a place offers its workers, worked out by the server from the world and the market. */
export interface CompanyJobPlace {
  /** Its settlement's id and size, where it is one (selling and paid work need one). */
  townId?: string;
  rank?: number;
  /** What the land near it gives, by kind. */
  gather: Array<{ kind: WorldGatherKind; item: string; rare: string }>;
  /** The recipes the company knows. */
  recipes: readonly WorldRecipe[];
  /** Goods' worth in days of food (worldGoodsWorth). */
  worth: Readonly<Record<string, number>>;
  taste: WorldTownTaste | null;
  /** A day's food in the money's smallest coin. */
  dayFood: number;
  /** A day's shift, in days of food (worldTownWork's rate). */
  workRate?: number;
}

export interface CompanyJobWorld {
  seed: number;
  places: Readonly<Record<string, CompanyJobPlace>>;
  skills: GameLifeSkillBook;
  market: WorldMarket;
  /** Goods nobody sells off without an order: food and drink the reserves live on. */
  supplies: readonly string[];
  /** An amount of money in the setting's words. */
  say?: (amount: number) => string;
}

/** The tool a gathering job needs, in the words most kits use; the member or the stash must hold one. */
export const COMPANY_GATHER_TOOLS: Readonly<Record<WorldGatherKind, RegExp>> = Object.freeze({
  herb: /\b(sickle|knife|shears|herb(alist)?'?s? (kit|pouch|satchel)|trowel|scalpel)\b/i,
  ore: /\b(pick|pickaxe|mattock|drill|hammer)\b/i,
  timber: /\b(axe|hatchet|saw|chainsaw|cutter)\b/i,
  fish: /\b(net|rod|pole|line|hook|spear|trap)\b/i,
  salvage: /\b(crowbar|pry ?bar|wrench|toolkit|tool kit|tools|cutter)\b/i,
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
 *  that many; the reserves' food and drink are kept unless an order says otherwise; the rest may go. */
function sellable(stash: CompanyStash, name: string, supplies: readonly string[]): number {
  const held = countIn(stash.items, name);
  const orders = stash.orders.filter((o) => same(o.item, name));
  if (orders.some((o) => o.kind === "protect")) return 0;
  const keep = orders.filter((o) => o.kind !== "protect").map((o) => o.count);
  if (keep.length) return Math.max(0, held - Math.max(...keep));
  return supplies.some((s) => same(s, name)) ? 0 : held;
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
): string | undefined {
  if (!job || job.kind === "rest" || job.kind === "guard") return undefined;
  if (reserve.post.kind !== "place" || !place) return "needs-place";
  const placeId = reserve.post.placeId;
  const stash = company.stashes[placeId] ?? { items: [], money: 0, orders: [] };
  if (job.kind === "gather")
    return companyGatherKind(reserve, place, stash, inventory)
      ? undefined
      : place.gather.length
        ? "needs-tool"
        : "nothing-near";
  if (job.kind === "craft") {
    if (!companyBuildingsHere(company, placeId).some((b) => b.stations.includes(job.station)))
      return `needs-${job.station}`;
    return companyCraftRecipe(job, place, stash) ? undefined : "needs-inputs";
  }
  if (job.kind === "sell") return place.townId ? companySellReason(company, placeId, day) : "needs-shop";
  if (job.kind === "work") return place.townId && place.workRate ? undefined : "needs-settlement";
  return undefined;
}

/** The gathering a member can do here: a kind the land gives and they hold (or the stash holds) the tool for, the one
 *  they are best at. */
function companyGatherKind(
  reserve: GameReserve,
  place: CompanyJobPlace,
  stash: CompanyStash,
  inventory: readonly GameInventoryStack[],
  skills?: GameLifeSkillBook,
): CompanyJobPlace["gather"][number] | undefined {
  const tools = companyTools(reserve, stash, inventory).map((s) => s.name);
  const can = place.gather.filter((g) => tools.some((t) => COMPANY_GATHER_TOOLS[g.kind].test(t)));
  const level = (g: (typeof can)[number]) =>
    skills ? gameLifeSkillLevel(gameLifeSkillsOf(skills, reserve.name)[GAME_GATHER_SKILL[g.kind]]) : 0;
  return can.sort((a, b) => level(b) - level(a))[0];
}

/** The tools a worker can reach: their own first, then the stash's. */
function companyTools(reserve: GameReserve, stash: CompanyStash, inventory: readonly GameInventoryStack[]) {
  return [...inventory.filter((s) => s.holder && same(s.holder, reserve.name)), ...stash.items];
}

function companyCraftRecipe(job: Extract<CompanyJob, { kind: "craft" }>, place: CompanyJobPlace, stash: CompanyStash) {
  const fits = place.recipes.filter(
    (r) =>
      companyRecipeStation(r) === job.station &&
      (!job.recipe || r.id === job.recipe || same(r.output.item, job.recipe)),
  );
  return fits.find((r) => r.inputs.every((i) => countIn(stash.items, i.item) >= i.count));
}

export interface CompanyJobDay {
  /** What came of it, for the member's line: goods by name, money earned. */
  made: Record<string, number>;
  earned: number;
  /** Why nothing (more) came of it. */
  stopped?: string;
  /** A tool that wore out today: carried by the worker (the caller takes it from the inventory) or in the stash. */
  broke?: { id: string; name: string; carried: boolean };
}

/** A working day's wear on a tool, as minutes of a common one's life: a fine tool lasts half again as long, a
 *  masterwork twice, a crude one half. A common tool lasts forty working days. */
export const COMPANY_TOOL_LIFE_MINUTES = 40 * COMPANY_JOB_MINUTES;
const LASTS: Record<GameInventoryQuality, number> = { crude: 0.5, fine: 1.5, masterwork: 2 };

/** One reserve's working day at their post. Changes `company` (the stash) and returns the market after any sale. */
export function companyJobDay(args: {
  company: GameCompany;
  reserve: GameReserve;
  job: CompanyJob | undefined;
  inventory: readonly GameInventoryStack[];
  world: CompanyJobWorld;
  day: number;
  market: WorldMarket;
}): { day: CompanyJobDay; market: WorldMarket } {
  const { company, reserve, job, world, day } = args;
  let market = args.market;
  const out: CompanyJobDay = { made: {}, earned: 0 };
  if (!job || job.kind === "rest" || job.kind === "guard" || reserve.post.kind !== "place") return { day: out, market };
  const placeId = reserve.post.placeId;
  const place = world.places[placeId];
  const blocked = companyJobBlocked(company, reserve, job, place, args.inventory, day);
  if (blocked || !place) return { day: { ...out, stopped: blocked ?? "needs-place" }, market };
  const stash = (company.stashes[placeId] ??= { items: [], money: 0, orders: [] });
  const capacity = companyCapacity(company, placeId);
  const skills = gameLifeSkillsOf(world.skills, reserve.name);
  const who = [...reserve.id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const roll = (n: number, salt: number) => worldGatherHash(world.seed, day, who, n, salt);
  let serial = 0;
  const id = () => `job-${placeId}-${day}-${who.toString(36)}-${serial++}`;
  if (job.kind === "gather") {
    const g = companyGatherKind(reserve, place, stash, args.inventory, world.skills)!;
    const perks = gameLifeSkillPerks(gameLifeSkillLevel(skills[GAME_GATHER_SKILL[g.kind]]));
    const takes = Math.max(1, Math.floor(COMPANY_JOB_MINUTES / (WORLD_GATHER_MINUTES[g.kind] * perks.time)));
    for (let n = 0; n < takes; n++) {
      const rare = roll(n, 7) > 0.9 - perks.rare;
      const count = rare ? 1 : 1 + Math.floor(roll(n, 11) * 3) + (roll(n, 13) < perks.extra ? 1 : 0);
      const item = rare ? g.rare : g.item;
      if (!addTo(stash, capacity, item, count, undefined, id)) {
        out.stopped = "stash-full";
        break;
      }
      out.made[item] = (out.made[item] ?? 0) + count;
    }
    // the day wears the tool it was done with
    const tool = companyTools(reserve, stash, args.inventory).find((s) => COMPANY_GATHER_TOOLS[g.kind].test(s.name))!;
    const wear = (company.wear ??= {});
    wear[tool.id] = (wear[tool.id] ?? 0) + COMPANY_JOB_MINUTES / (tool.quality ? LASTS[tool.quality] : 1);
    if (wear[tool.id]! >= COMPANY_TOOL_LIFE_MINUTES) {
      delete wear[tool.id];
      const carried = !stash.items.includes(tool);
      if (!carried)
        stash.items = stash.items.flatMap((s) =>
          s !== tool ? [s] : s.quantity > 1 ? [{ ...s, quantity: s.quantity - 1 }] : [],
        );
      out.broke = { id: tool.id, name: tool.name, carried };
    }
  } else if (job.kind === "craft") {
    let minutes = COMPANY_JOB_MINUTES;
    for (let n = 0; minutes > 0; n++) {
      const recipe = companyCraftRecipe(job, place, stash);
      if (!recipe) {
        if (!n) out.stopped = "needs-inputs";
        break;
      }
      const work = gameRecipeWork(recipe);
      const level = gameLifeSkillLevel(skills[work.skill]);
      const perks = gameLifeSkillPerks(level);
      const spent = Math.max(1, Math.round(recipe.minutes * perks.time));
      if (spent > minutes && n) break;
      minutes -= spent;
      const quality = recipe.graded ? gameCraftQuality(level, work.difficulty, roll(n, 19)) : undefined;
      const count = recipe.output.count + (roll(n, 17) < perks.extra ? 1 : 0);
      const before = structuredClone(stash.items);
      for (const input of recipe.inputs) takeFrom(stash, input.item, input.count);
      // a crude piece is nobody's pride: only better ones carry their maker's name
      if (
        !addTo(
          stash,
          capacity,
          recipe.output.item,
          count,
          quality ? { quality, ...(quality === "crude" ? {} : { maker: reserve.name }) } : undefined,
          id,
        )
      ) {
        stash.items = before;
        out.stopped = "stash-full";
        break;
      }
      const label = `${quality ? `${quality} ` : ""}${recipe.output.item}`;
      out.made[label] = (out.made[label] ?? 0) + count;
    }
  } else if (job.kind === "sell") {
    // a stall or shop serves the passers-by of a day: more of them in a bigger place
    let pieces = 3 + 2 * (place.rank ?? 0);
    const trade = gameLifeSkillLevel(skills.trading);
    for (const stack of [...stash.items].sort((a, b) => (place.worth[b.name] ?? 0) - (place.worth[a.name] ?? 0))) {
      const worth = place.worth[stack.name];
      if (!pieces || worth === undefined || stack.holder) continue;
      const count = Math.min(pieces, stack.quantity, sellable(stash, stack.name, world.supplies));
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
    if (!out.earned) out.stopped = "nothing-to-sell";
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
    got.length ? `${job.kind === "gather" ? "gathered" : "made"} ${got.join(", ")}` : "",
    sold.length ? `sold ${sold.join(", ")}` : "",
    earned ? `${job.kind === "work" ? "earned" : "took in"} ${earned}` : "",
  ].filter(Boolean);
  const over = days === 1 ? "today" : `over ${days} days`;
  if (what.length)
    return `${name} ${what.join("; ")} ${over}${stopped ? ` (then stopped: ${stopped.replace(/-/g, " ")})` : ""}.`;
  return `${name} could not ${job.kind}: ${(stopped ?? "nothing to do").replace(/-/g, " ")}.`;
}
