// ──────────────────────────────────────────────
// Gathering tools for sale (fork, phase 9): a company's gatherers each need a tool for the work (game-company-jobs.ts
// COMPANY_GATHER_TOOLS), so every settlement's shop sells one for each kind of gathering and one for farming, named
// for the setting and priced off a day's food as the other supplies are (supplies.ts).
// ──────────────────────────────────────────────
import { worldKitArtFamily } from "./art-family.js";
import type { WorldGatherKind } from "./gather.js";

/** The work a tool is for: each kind of gathering, and farming a field. */
export type WorldToolWork = WorldGatherKind | "crop";
export const WORLD_TOOL_WORKS: readonly WorldToolWork[] = Object.freeze([
  "herb",
  "ore",
  "timber",
  "fish",
  "salvage",
  "crop",
  "game",
]);

/** Each setting's tool for each work, named so the company's tool words find it. */
const TOOLS: Record<string, Record<WorldToolWork, string>> = {
  fantasy: {
    herb: "Herb knife",
    ore: "Pickaxe",
    timber: "Woodcutter's axe",
    fish: "Fishing rod",
    salvage: "Crowbar",
    crop: "Hoe",
    game: "Hunting bow",
  },
  wuxia: {
    herb: "Herb sickle",
    ore: "Miner's pick",
    timber: "Hatchet",
    fish: "Bamboo fishing rod",
    salvage: "Pry bar",
    crop: "Hoe",
    game: "Hunting bow",
  },
  modern: {
    herb: "Garden shears",
    ore: "Pickaxe",
    timber: "Hatchet",
    fish: "Fishing rod",
    salvage: "Crowbar",
    crop: "Garden hoe",
    game: "Hunting rifle",
  },
  jazz_age: {
    herb: "Pruning shears",
    ore: "Pickaxe",
    timber: "Felling axe",
    fish: "Fishing rod",
    salvage: "Crowbar",
    crop: "Hoe",
    game: "Hunting rifle",
  },
  wasteland: {
    herb: "Scav knife",
    ore: "Rusty pickaxe",
    timber: "Hatchet",
    fish: "Fishing line",
    salvage: "Crowbar",
    crop: "Shovel",
    game: "Snare wire",
  },
  scifi: {
    herb: "Sample scalpel",
    ore: "Mining drill",
    timber: "Fibre cutter",
    fish: "Gill net",
    salvage: "Hydraulic pry bar",
    crop: "Hydroponic trowel",
    game: "Stun rifle",
  },
};

/** A tool's price in days of one member's food: a hand tool is a few days' keep, heavier ones more. */
const TOOL_DAYS: Record<WorldToolWork, number> = { herb: 3, fish: 3, crop: 4, salvage: 4, timber: 5, ore: 6, game: 6 };

/** Food a kit's own shop sells, by name, for its price (the supplies' own words). */
const FOOD =
  /\b(bread|rations?|sandwich(es)?|buns?|jerky|biscuits?|tins?|canned|dumplings?|rice balls?|noodles?|meals?)\b/i;

/** The setting's tool for each work, by name. */
export function worldTools(kit: { id: string; family?: string }): Record<WorldToolWork, string> {
  // (a cyberpunk city has the hardware store of our own days, no gill nets or mining drills)
  return (/cyber/iu.test(kit.id) ? TOOLS.modern : TOOLS[worldKitArtFamily(kit) ?? "fantasy"]) ?? TOOLS.fantasy!;
}

/** What a day's food costs in a kit's own shop: what its tools and instruments are priced by. */
export function worldKitMeal(kit: {
  shop?: ReadonlyArray<{ name: string; price: number; from?: number; service?: boolean }>;
}): number {
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  if (!goods.length) return 1;
  const cheapest = Math.max(
    1,
    Math.min(...goods.filter((thing) => (thing.from ?? 0) === 0).map((thing) => thing.price), Infinity) ||
      goods[0]!.price,
  );
  return goods.find((thing) => FOOD.test(thing.name))?.price ?? Math.max(1, Math.round(cheapest * 1.5));
}

/** The tools a settlement's shop sells, in every place, for a kit that has a shop: one for each work, unless the kit's
 *  own shop already sells a thing by that name. */
export function worldToolShopGoods(kit: {
  id: string;
  family?: string;
  shop?: ReadonlyArray<{ name: string; price: number; from?: number; service?: boolean }>;
}): Array<{ name: string; price: number; from: number; service?: undefined; tool: WorldToolWork }> {
  const goods = (kit.shop ?? []).filter((thing) => !thing.service);
  if (!goods.length) return [];
  const meal = worldKitMeal(kit);
  const have = new Set(goods.map((thing) => thing.name.toLowerCase()));
  const round = (value: number) => {
    const step = value >= 1000 ? 50 : value >= 100 ? 10 : 1;
    return Math.max(1, Math.round(value / step) * step);
  };
  const tools = worldTools(kit);
  return WORLD_TOOL_WORKS.flatMap((work) =>
    have.has(tools[work].toLowerCase())
      ? []
      : [{ name: tools[work], price: round(meal * TOOL_DAYS[work]), from: 0, tool: work }],
  );
}
