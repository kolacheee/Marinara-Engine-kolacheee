// ──────────────────────────────────────────────
// The market (3D Overworld plan, phase 9): what the world's gathered and made goods are worth, what each settlement
// wants and has plenty of, how a price falls when one town is sold too much of a thing and climbs back by the day,
// and the special orders for made goods a settlement posts. Pure and seeded, so the map, the shops and the Game
// Master all read the same prices. Prices are in days of food; the server turns them into the game's coins.
// ──────────────────────────────────────────────
import {
  gameInventoryStackKind,
  type GameInventoryQuality,
  type GameInventoryStack,
} from "../../utils/game-inventory-stacks.js";
import { GAME_LIFE_SKILL_MAX, GAME_QUALITY_WORTH } from "../game-life-skills.js";
import type { GameWorld } from "./game-world.js";
import { worldDrawnSeason } from "./climate.js";
import { WORLD_INSTRUMENT_RECIPE } from "./instruments.js";
import { worldRichesAt } from "./riches.js";
import { worldKitArtFamily } from "./art-family.js";
import { COMPANY_ANIMAL_SPECS } from "../game-livestock.js";
import {
  WORLD_LEGENDARY_FINDS,
  worldGatherHash,
  worldGatherNodes,
  worldGatherYields,
  worldSeasonCrop,
  worldSeasonCrops,
  worldRecipes,
  type WorldGatherKind,
  type WorldRecipe,
  worldNobodyLives,
} from "./gather.js";

/** A common piece straight from the land, in days of food. */
const RAW_WORTH: Record<WorldGatherKind, number> = {
  herb: 0.3,
  fish: 0.4,
  timber: 0.35,
  salvage: 0.45,
  ore: 0.5,
  crop: 0.25,
  game: 0.5,
};
/** What an animal's daily goods are worth over their keep (feed and the animal's price), and a season's wool or honey. */
const LIVESTOCK_MARGIN = 1.5;
const LIVESTOCK_SEASONAL_WORTH = 1;
/** A rare find beside a common one. */
const RARE_WORTH = 4;
/** A legendary find (gather.ts), times a common piece. */
const LEGEND_WORTH = 25;
/** An hour of plain making, and how much more each level of difficulty adds. */
const HOUR_WORTH = 0.35;
const HARDER_WORTH = 0.25;

/** What each good the setting's land and workshops give is worth, in days of food, whether or not this world has the
 *  land for it: a trader's stock or a find still has its price. */
export const worldGoodsWorth = (game: GameWorld, recipes: readonly WorldRecipe[] = worldRecipes(game)) =>
  pricedGoods([...worldGatherYields(game), ...worldSeasonCrops(game)], recipes, legendsOf(game));

/** The setting's legendary finds, by the kind of spot that gives them. */
const legendsOf = (game: GameWorld, kinds?: ReadonlySet<WorldGatherKind>) =>
  Object.entries(WORLD_LEGENDARY_FINDS[worldKitArtFamily(game.kit) ?? "fantasy"] ?? {}).flatMap(([kind, item]) =>
    item && (!kinds || kinds.has(kind as WorldGatherKind)) ? [{ kind: kind as WorldGatherKind, item }] : [],
  );

/** What a stall asks over a good's worth: above what any town pays for one it is short of, so nothing bought is sold on
 *  over the same counter for more. */
const STALL_ASKS = 1.6;
/** How near (in cells) fishing water lies for a settlement's stalls to have fish. */
const FISH_CELLS = 6;
/** What the fields and the water about a settlement put on its stalls on a day, with prices in days of food: the crop of
 *  the season, its rare kind in a place bigger than the smallest, and fish where there is water to catch it in (playtest,
 *  2026-12-25: a fish market sold no fish, and nothing in the shops told the season). */
export function worldSeasonGoods(
  game: GameWorld,
  town: { at: { x: number; y: number }; rank?: number },
  day: number,
): Array<{ item: string; worth: number }> {
  const [crop, fineCrop] = worldSeasonCrop(game, worldDrawnSeason(game, day));
  const fish = worldGatherNodes(game).find(
    (node) => node.kind === "fish" && Math.hypot(node.at.x - town.at.x, node.at.y - town.at.y) <= FISH_CELLS,
  );
  const worths = worldGoodsWorth(game);
  return [crop, ...((town.rank ?? 0) > 0 ? [fineCrop] : []), ...(fish ? [fish.item] : [])].flatMap((item) => {
    const worth = worths.get(item);
    return worth ? [{ item, worth: worth * STALL_ASKS }] : [];
  });
}

/** What a shop gives of the price it asks for a thing it sells itself. */
const SECOND_HAND = 0.25;

/** What a hunt or a fight leaves of an animal, by the last word of its name, whatever the animal was. */
const TROPHY =
  /\b(?:skins?|hides?|pelts?|furs?|feathers?|plumes?|fangs?|claws?|talons?|tusks?|horns|antlers?|venom)$/iu;
/** What a shop gives for one, in days of food. */
const TROPHY_WORTH = 0.4;

/** What the counter buys, in days of food: the goods above, and anything else with a price (a charm or a blade won in a
 *  fight) at a share of it. `prices`: what the shops ask for the things the party carries, by name, in the smallest
 *  coin; `dayFood`: a day's food in it; `carried`: the names of all the party carries, for what no list has a price for (the
 *  story's adder skins, Sonnet fantasy playtest, 2026-12-25). */
export function worldShopWorth(
  game: GameWorld,
  recipes: readonly WorldRecipe[],
  dayFood: number,
  prices: ReadonlyMap<string, number>,
  carried: Iterable<string> = [],
): Map<string, number> {
  const worths = worldGoodsWorth(game, recipes);
  for (const [name, price] of prices)
    if (!worths.has(name)) worths.set(name, (price * SECOND_HAND) / Math.max(1, dayFood));
  for (const name of carried) if (!worths.has(name) && TROPHY.test(name.trim())) worths.set(name, TROPHY_WORTH);
  return worths;
}

/** The same prices for only what this world's own land can give, and what can be made of it: what a settlement asks
 *  for, and which recipes its shops sell. */
const goodsToBeHad = (game: GameWorld, recipes: readonly WorldRecipe[]) => {
  const nodes = worldGatherNodes(game);
  return pricedGoods(nodes, recipes, legendsOf(game, new Set(nodes.map((node) => node.kind))));
};

/** A recipe may be made from other recipes' goods; one whose inputs no one can name a price for is left out. */
function pricedGoods(
  land: ReadonlyArray<{ kind: WorldGatherKind; item: string; rare: string }>,
  recipes: readonly WorldRecipe[],
  legends: ReadonlyArray<{ kind: WorldGatherKind; item: string }> = [],
): Map<string, number> {
  const worth = new Map<string, number>();
  for (const { kind, item, rare } of land) {
    worth.set(item, RAW_WORTH[kind]);
    worth.set(rare, RAW_WORTH[kind] * RARE_WORTH);
  }
  for (const { kind, item } of legends) if (!worth.has(item)) worth.set(item, RAW_WORTH[kind] * LEGEND_WORTH);
  // what the company's animals give (business playtest 2027-01-01: eggs had no price, so an omelette never sold)
  for (const spec of Object.values(COMPANY_ANIMAL_SPECS)) {
    const daily = Object.values(spec.daily ?? {}).reduce((sum, n) => sum + n, 0);
    for (const good of Object.keys(spec.daily ?? {}))
      if (!worth.has(good))
        worth.set(
          good,
          Math.max(0.1, Math.round(((LIVESTOCK_MARGIN * (spec.feed + 0.02 * spec.price)) / daily) * 100) / 100),
        );
    for (const good of Object.keys(spec.seasonal ?? {}))
      if (!worth.has(good)) worth.set(good, LIVESTOCK_SEASONAL_WORTH);
    for (const good of Object.keys(spec.butcher ?? {})) if (!worth.has(good)) worth.set(good, RAW_WORTH.game);
  }
  let waiting = recipes.filter((recipe) => !worth.has(recipe.output.item));
  while (waiting.length) {
    const left = waiting.filter((recipe) => {
      let sum = (recipe.minutes / 60) * HOUR_WORTH * (1 + HARDER_WORTH * ((recipe.difficulty ?? 1) - 1));
      for (const input of recipe.inputs) {
        const each = worth.get(input.item);
        if (each === undefined) return true;
        sum += each * input.count;
      }
      worth.set(recipe.output.item, Math.round((sum / Math.max(1, recipe.output.count)) * 100) / 100);
      return false;
    });
    if (left.length === waiting.length) break;
    waiting = left;
  }
  return worth;
}

/** What a settlement pays over or under for: up to three goods it is short of, and what its own land gives. */
export interface WorldTownTaste {
  wants: string[];
  plenty: string[];
}

const TASTE_DAYS = 28;
const WANTED = 1.5;
const PLENTY = 0.7;
const NEAR_CELLS = 8;

const keyOf = (id: string) => [...id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const seededPick = <T>(items: readonly T[], count: number, roll: (n: number) => number): T[] => {
  const left = [...items];
  const out: T[] = [];
  for (let i = 0; left.length && i < count; i++) out.push(left.splice(Math.floor(roll(i) * left.length), 1)[0]!);
  return out;
};

/** What a settlement wants this season (four weeks), and what it has plenty of. A place with no rank buys nothing. */
export function worldTownTaste(
  game: GameWorld,
  townId: string,
  day: number,
  recipes: readonly WorldRecipe[] = worldRecipes(game),
): WorldTownTaste | null {
  const town = game.world.places.find((place) => place.id === townId);
  if (!town || town.rank === undefined) return null;
  const near = worldGatherNodes(game).filter(
    (node) => Math.hypot(node.at.x - town.at.x, node.at.y - town.at.y) <= NEAR_CELLS,
  );
  // what its land has little of is no cheaper for being dug up there
  const riches = worldRichesAt(game, town.at);
  const plenty = [
    ...new Set(near.map((node) => node.item).filter((item) => riches.get(item)?.amount !== "scarce")),
  ].sort();
  const short = [...goodsToBeHad(game, recipes).keys()].filter((item) => !plenty.includes(item)).sort();
  const season = Math.floor(Math.max(0, day - 1) / TASTE_DAYS);
  const wants = seededPick(short, Math.min(3, 1 + town.rank), (n) =>
    worldGatherHash(game.seed, keyOf(townId), season, 71, n),
  );
  return { wants, plenty };
}

/** What each settlement was sold lately, by item: how many pieces it still has on its shelves as of a day. Kept in
 *  the game's metadata as `gameMarket`. */
export type WorldMarket = Record<string, Record<string, { count: number; day: number }>>;

export function worldMarketFromMetadata(meta: Record<string, unknown> | null | undefined): WorldMarket {
  const kept = meta?.gameMarket;
  if (!kept || typeof kept !== "object" || Array.isArray(kept)) return {};
  const out: WorldMarket = {};
  for (const [town, items] of Object.entries(kept)) {
    if (!items || typeof items !== "object" || Array.isArray(items)) continue;
    for (const [item, held] of Object.entries(items as Record<string, unknown>)) {
      const { count, day } = (held ?? {}) as { count?: unknown; day?: unknown };
      if (typeof count === "number" && count > 0 && typeof day === "number") (out[town] ??= {})[item] = { count, day };
    }
  }
  return out;
}

/** Pieces a settlement uses up in a day: a village a little, a capital a good deal. */
const usedUp = (rank: number) => 4 + rank * 3;

/** How many pieces sold to a settlement are still on its shelves today. */
export function worldMarketStock(market: WorldMarket, townId: string, item: string, day: number, rank: number): number {
  const held = market[townId]?.[item];
  return held ? Math.max(0, held.count - Math.max(0, day - held.day) * usedUp(rank)) : 0;
}

/** The market after a sale. Shelves that have emptied since are dropped, so it never grows without end. */
export function worldMarketAfterSale(
  market: WorldMarket,
  sale: { townId: string; item: string; count: number; day: number; rank: number },
): WorldMarket {
  const town: WorldMarket[string] = {};
  for (const [item, held] of Object.entries(market[sale.townId] ?? {}))
    if (worldMarketStock(market, sale.townId, item, sale.day, sale.rank) > 0) town[item] = held;
  town[sale.item] = {
    count: worldMarketStock(market, sale.townId, sale.item, sale.day, sale.rank) + sale.count,
    day: sale.day,
  };
  return { ...market, [sale.townId]: town };
}

/** What a shop gives for a thing, as a share of its price: on the map's counter from here up with practice in trade, and
 *  in the story as it is. */
export const WORLD_SHOP_PAYS = 0.6;

/** What a settlement pays for the next pieces of a good, in days of food, for the whole lot. Each piece already on the
 *  shelves takes 4% off the next, down to a third; a seller practised in trade gets a better share. */
export function worldMarketPays(args: {
  worth: number;
  item: string;
  count: number;
  taste: WorldTownTaste | null;
  /** Pieces on the shelves before this sale (worldMarketStock). */
  stock: number;
  quality?: GameInventoryQuality;
  /** The seller's trade level, 1 to 10. */
  trade?: number;
}): number {
  const asked = args.taste?.wants.includes(args.item) ? WANTED : args.taste?.plenty.includes(args.item) ? PLENTY : 1;
  const share = WORLD_SHOP_PAYS + 0.04 * (Math.min(GAME_LIFE_SKILL_MAX, Math.max(1, args.trade ?? 1)) - 1);
  const each = args.worth * asked * share * (args.quality ? GAME_QUALITY_WORTH[args.quality].sells : 1);
  let sum = 0;
  for (let i = 0; i < args.count; i++) sum += each * Math.max(1 / 3, 1 - 0.04 * (args.stock + i));
  return Math.round(sum * 100) / 100;
}

// ── Selling over the counter: what a settlement's shops give for the goods the party carries, piece by piece. ──

/** How many pieces the party sold in each settlement, and on which day (`gameShopSold`). */
export type WorldShopSold = Record<string, { day: number; count: number }>;

export const worldShopSoldFromMetadata = (meta: Record<string, unknown> | null | undefined): WorldShopSold => {
  const raw = meta?.gameShopSold;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  return Object.fromEntries(
    Object.entries(raw as Record<string, { day?: unknown; count?: unknown } | null>).filter(
      ([, each]) => typeof each?.day === "number" && typeof each?.count === "number" && each.count > 0,
    ),
  ) as WorldShopSold;
};

export interface WorldShopOffer {
  /** Which goods: one item of one quality by one maker (gameInventoryStackKind). */
  kind: string;
  item: string;
  quality?: GameInventoryQuality;
  held: number;
  asked: "wanted" | "plenty" | "usual";
  /** What the shops give for 1, 2, 3... of them, in the smallest coin. 0: too few to be worth a coin. */
  prices: number[];
}

/** What the shops here give for each kind of goods the party carries, dearest first. Nothing worn, bound or fake is
 *  offered, and no price runs past `left`, the pieces the shops still take today. */
export function worldShopOffers(args: {
  stacks: readonly GameInventoryStack[];
  /** worldGoodsWorth */
  worths: ReadonlyMap<string, number>;
  taste: WorldTownTaste | null;
  market: WorldMarket;
  town: { id: string; rank: number };
  day: number;
  /** The seller's trade level. */
  trade: number;
  /** A day's food in the smallest coin. */
  dayFood: number;
  left: number;
}): WorldShopOffer[] {
  const kinds = new Map<string, { stack: GameInventoryStack; held: number }>();
  for (const stack of args.stacks) {
    if (stack.equipped || stack.bound || stack.truly || !args.worths.has(stack.name)) continue;
    const kind = gameInventoryStackKind(stack);
    kinds.set(kind, { stack, held: (kinds.get(kind)?.held ?? 0) + stack.quantity });
  }
  return [...kinds]
    .map(([kind, { stack, held }]) => {
      const stock = worldMarketStock(args.market, args.town.id, stack.name, args.day, args.town.rank);
      const most = Math.max(0, Math.min(held, Math.floor(args.left)));
      return {
        kind,
        item: stack.name,
        ...(stack.quality ? { quality: stack.quality } : {}),
        held,
        asked: args.taste?.wants.includes(stack.name)
          ? ("wanted" as const)
          : args.taste?.plenty.includes(stack.name)
            ? ("plenty" as const)
            : ("usual" as const),
        prices: Array.from({ length: most }, (_, i) =>
          Math.floor(
            args.dayFood *
              worldMarketPays({
                worth: args.worths.get(stack.name)!,
                item: stack.name,
                count: i + 1,
                taste: args.taste,
                stock,
                quality: stack.quality,
                trade: args.trade,
              }) +
              1e-6,
          ),
        ),
      };
    })
    .sort((a, b) => (b.prices[0] ?? 0) - (a.prices[0] ?? 0) || a.item.localeCompare(b.item));
}

// ── Special orders: once a fortnight a settlement of some size asks for one made thing, sometimes well made. It pays
// about twice what a shop would, since someone has to be able to make it. ──

const ORDER_DAYS = 14;

export interface WorldSpecialOrder {
  /** `<town>:order:<fortnight>` */
  id: string;
  town: string;
  item: string;
  count: number;
  /** The worst quality taken; undefined takes any but crude. */
  quality?: "fine" | "masterwork";
  /** The pay, in days of food. */
  rate: number;
  /** The last day it is taken. */
  until: number;
}

export function worldSpecialOrder(
  game: GameWorld,
  townId: string,
  day: number,
  recipes: readonly WorldRecipe[] = worldRecipes(game),
): WorldSpecialOrder | null {
  const town = game.world.places.find((place) => place.id === townId);
  if (!town?.rank || worldNobodyLives(game, townId)) return null;
  const { rank } = town;
  // only what this world's own land can make
  const worths = goodsToBeHad(game, recipes);
  const made = recipes
    // a village asks for plainer work than a capital
    .filter((recipe) => recipe.graded && worths.has(recipe.output.item) && (recipe.difficulty ?? 1) <= 2 + rank * 2)
    .sort((a, b) => a.id.localeCompare(b.id));
  if (!made.length) return null;
  const term = Math.floor(Math.max(0, day - 1) / ORDER_DAYS);
  const roll = (n: number) => worldGatherHash(game.seed, keyOf(townId), term, 137, n);
  const recipe = made[Math.floor(roll(0) * made.length)]!;
  const worth = worths.get(recipe.output.item)!;
  // a bigger place has pickier buyers
  const picky = roll(1) + town.rank * 0.08;
  const quality = picky > 1.05 ? "masterwork" : picky > 0.7 ? "fine" : undefined;
  const count = quality === "masterwork" ? 1 : 1 + Math.floor(roll(2) * (quality ? 2 : 4));
  return {
    id: `${townId}:order:${term}`,
    town: townId,
    item: recipe.output.item,
    count,
    ...(quality ? { quality } : {}),
    rate: Math.round(count * worth * 1.6 * (quality ? GAME_QUALITY_WORTH[quality].sells : 1) * 10) / 10,
    until: (term + 1) * ORDER_DAYS,
  };
}

const RANKS = { crude: -1, common: 0, fine: 1, masterwork: 2 } as const;

/** Which of the party's stacks fill a special order, the least good that will do first, or null when it holds too few.
 *  A fake is never offered. */
export function worldOrderStacks(
  stacks: readonly GameInventoryStack[],
  order: Pick<WorldSpecialOrder, "item" | "count" | "quality">,
): Array<{ kind: string; count: number }> | null {
  const rank = (stack: GameInventoryStack) => RANKS[stack.quality ?? "common"];
  const least = RANKS[order.quality ?? "common"];
  const fits = new Map<string, { rank: number; count: number }>();
  for (const stack of stacks) {
    if (stack.name.toLowerCase() !== order.item.toLowerCase() || stack.truly || rank(stack) < least) continue;
    const kind = gameInventoryStackKind(stack);
    fits.set(kind, { rank: rank(stack), count: (fits.get(kind)?.count ?? 0) + stack.quantity });
  }
  const out: Array<{ kind: string; count: number }> = [];
  let left = order.count;
  for (const [kind, lot] of [...fits].sort((a, b) => a[1].rank - b[1].rank)) {
    if (left < 1) break;
    const count = Math.min(left, lot.count);
    out.push({ kind, count });
    left -= count;
  }
  return left > 0 ? null : out;
}

// ── Recipes to find and research (the owner 2027-01-01, as in Kenshi): the plain ones everybody knows. Any other
// is first found written down: a shop sells it, a ruin hides it (its chests, its foes, its heart), or somebody teaches
// it (the Game Master hands over the notes), so the notes are an item like any other. Notes alone make nothing: one of
// the company researches them at a study desk, and from then on the whole company knows the recipe, whatever becomes of
// the notes. ──

/** The written recipe, as the party carries it. */
export const worldRecipeNotes = (recipe: Pick<WorldRecipe, "output">) => `Recipe: ${recipe.output.item}`;

/** The ids of the recipes the company has researched (game metadata `gameRecipesResearched`). */
export function worldRecipesResearched(meta: Record<string, unknown> | null | undefined): string[] {
  const raw = meta?.gameRecipesResearched;
  return Array.isArray(raw) ? raw.filter((id): id is string => typeof id === "string" && id.length > 0) : [];
}

/** The recipes the company cannot make yet: every found one it has not researched. */
export function worldRecipesUnknown(recipes: readonly WorldRecipe[], researched: Iterable<string>): WorldRecipe[] {
  const known = new Set(researched);
  return recipes.filter((recipe) => recipe.source && !known.has(recipe.id));
}

/** The recipes the party holds the notes for and has still to research. */
export function worldRecipePlans(
  recipes: readonly WorldRecipe[],
  carried: Iterable<string>,
  researched: Iterable<string>,
): WorldRecipe[] {
  const names = new Set([...carried].map((name) => name.toLowerCase()));
  return worldRecipesUnknown(recipes, researched).filter((recipe) => names.has(worldRecipeNotes(recipe).toLowerCase()));
}

/** The recipes nobody in the party has found yet: neither researched nor held as notes. */
export function worldRecipesUnfound(
  recipes: readonly WorldRecipe[],
  carried: Iterable<string>,
  researched: Iterable<string>,
): WorldRecipe[] {
  const held = new Set(worldRecipePlans(recipes, carried, researched).map((recipe) => recipe.id));
  return worldRecipesUnknown(recipes, researched).filter((recipe) => !held.has(recipe.id));
}

/** How far past the researcher's own Research level a recipe can be worked out: further is too advanced yet. */
export const WORLD_RESEARCH_AHEAD = 3;

/** Whether somebody at a Research level can take the notes on, and how long it takes them: an hour and a half for
 *  each level of the recipe, less for a practised researcher (`time` from gameLifeSkillPerks). */
export function worldResearchWork(
  recipe: Pick<WorldRecipe, "difficulty">,
  level: number,
  time = 1,
): { minutes: number; difficulty: number; tooHard: boolean } {
  const difficulty = recipe.difficulty ?? 3;
  return {
    difficulty,
    minutes: Math.max(30, Math.round(difficulty * 90 * time)),
    tooHard: difficulty > level + WORLD_RESEARCH_AHEAD,
  };
}

/** The recipes a settlement sells this season, and each one's price in days of food: a town two, a big one three. */
export function worldTownRecipes(
  game: GameWorld,
  townId: string,
  day: number,
  recipes: readonly WorldRecipe[] = worldRecipes(game),
): Array<{ recipe: WorldRecipe; price: number }> {
  const town = game.world.places.find((place) => place.id === townId);
  if (!town?.rank) return [];
  const worths = goodsToBeHad(game, recipes);
  const found = recipes.filter((recipe) => recipe.source === "town").sort((a, b) => a.id.localeCompare(b.id));
  const season = Math.floor(Math.max(0, day - 1) / TASTE_DAYS);
  const pick = (music: boolean, count: number, salt: number) =>
    seededPick(
      found.filter((recipe) => recipe.id.startsWith(WORLD_INSTRUMENT_RECIPE) === music),
      count,
      (n) => worldGatherHash(game.seed, keyOf(townId), season, salt, n),
    );
  // plans for instruments are sold beside the other recipes, or those would seldom be seen
  return [...pick(false, town.rank > 1 ? 3 : 2, 211), ...pick(true, town.rank > 1 ? 2 : 1, 223)].map((recipe) => ({
    recipe,
    price: Math.round((recipe.difficulty ?? 1) * 2 + (worths.get(recipe.output.item) ?? 1) * 4),
  }));
}

/** For the Game Master: what the party could still be taught, and how a lesson is handed over. */
export function worldRecipesLine(unknown: readonly WorldRecipe[]): string {
  if (!unknown.length) return "";
  const names = unknown.slice(0, 6).map((recipe) => recipe.output.item);
  return `The party cannot yet make: ${names.join(", ")}${unknown.length > names.length ? " and more" : ""}. When someone teaches one or the party finds it written down, add the item "${worldRecipeNotes(unknown[0]!)}" (named for what it makes) to the inventory. Notes alone make nothing: somebody in the party must research them at a study desk in a settlement before the recipe can be made.`;
}
