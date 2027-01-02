// ──────────────────────────────────────────────
// Gathering on the 3D Overworld (gameplay plan, "play without a model call per action", foundation step):
// the land carries gathering nodes (herbs, ore, timber, salvage, fish, crops), placed from the world's own seed by the ground
// look of each cell, so client and server see the same nodes without storing them. Taking from a node is
// resolved here from data with a seeded roll (game seed + the game's action counter): no model call. The take
// goes into the inventory, passes time on the clock and is written to a digest the GM reads on the next turn.
// A node regrows a few days after it was taken.
// ──────────────────────────────────────────────
import type { CombatItemEffect } from "../../types/combat-encounter.js";
import type { GameWorld } from "./game-world.js";
import type { GameLifeSkill } from "../game-life-skills.js";
import { worldInstrumentRecipes } from "./instruments.js";
import { WORLD_KIT_RECIPE_BOOKS, WORLD_RECIPE_BOOK } from "./recipe-book.js";
import { worldRegionBand } from "./spawns.js";
import { worldGroundCells, worldGroundLooks, type WorldGroundLook, type WorldSeason } from "./overworld.js";
import { worldDrawnSeason } from "./climate.js";
import { worldRoamGrid, type WorldPoint } from "./roam.js";
import { worldHasMagic, worldKitArtFamily, worldKitWordsFamily } from "./art-family.js";
import { WORLD_RICH_SPOTS, worldRichesAt, type WorldRichAmount, type WorldRiches } from "./riches.js";
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { rulesetGatherTable } from "../rulesets/gathering.js";

export const WORLD_GATHER_KINDS = Object.freeze(["herb", "ore", "timber", "salvage", "fish", "crop", "game"] as const);
export type WorldGatherKind = (typeof WORLD_GATHER_KINDS)[number];

/** Which node a ground look grows, and how often a cell of it carries one. */
const KIND_OF: Partial<Record<WorldGroundLook, [WorldGatherKind, number]>> = {
  grass: ["herb", 0.07],
  plains: ["herb", 0.07],
  scrub: ["herb", 0.08],
  marsh: ["herb", 0.12],
  paddies: ["herb", 0.05],
  jungle: ["herb", 0.12],
  forest: ["timber", 0.1],
  conifer_forest: ["timber", 0.1],
  autumn_forest: ["timber", 0.1],
  bamboo: ["timber", 0.1],
  dead_forest: ["timber", 0.08],
  hills: ["ore", 0.1],
  mountains: ["ore", 0.12],
  desert: ["ore", 0.04],
  snow: ["ore", 0.04],
  craters: ["ore", 0.12],
  asteroids: ["ore", 0.14],
  wasteland: ["salvage", 0.1],
  ruins: ["salvage", 0.14],
  industry: ["salvage", 0.08],
  slums: ["salvage", 0.06],
};

/** Herbs under other ground's main node, and how often. */
const UNDERGROWTH: Partial<Record<WorldGroundLook, number>> = {
  forest: 0.035,
  conifer_forest: 0.025,
  autumn_forest: 0.035,
  bamboo: 0.03,
  hills: 0.03,
  scrub: 0.02,
  farmland: 0.05,
  dead_forest: 0.02,
};

/** Ore showing here and there in other ground, so a land with no hills has its metals too. */
const OUTCROPS: Partial<Record<WorldGroundLook, number>> = {
  wasteland: 0.03,
  scrub: 0.02,
  plains: 0.008,
  forest: 0.008,
};

/** Ground where crops can be gathered (gone wild, or a corner a farmer lets go), and how often. */
const CROPS: Partial<Record<WorldGroundLook, number>> = {
  farmland: 0.09,
  paddies: 0.09,
  plains: 0.03,
  grass: 0.025,
  scrub: 0.02,
  wasteland: 0.012,
};

/** Ground where wild game leaves a trail to follow (the owner 2027-01-01: hunting as its own skill), and how often. */
const GAME_TRAILS: Partial<Record<WorldGroundLook, number>> = {
  forest: 0.03,
  conifer_forest: 0.03,
  autumn_forest: 0.03,
  bamboo: 0.02,
  jungle: 0.03,
  grass: 0.03,
  plains: 0.035,
  scrub: 0.03,
  hills: 0.025,
  marsh: 0.02,
  snow: 0.015,
  desert: 0.008,
  wasteland: 0.012,
  dead_forest: 0.012,
};

/** Water a shore fishing spot looks out on. */
const FISH_WATER = new Set<WorldGroundLook>(["sea", "lake", "toxic_water"]);

/** What a node gives, per art family: [common, rare]. The land holds two common metals, so a region can be rich in
 *  one and poor in the other (riches.ts). A hunt gives meat, and the hide beside it (`hide`). */
const YIELDS: Record<string, Record<WorldGatherKind | "ore2" | "hide", [string, string]>> = {
  fantasy: {
    herb: ["Wild herbs", "Silverleaf"],
    ore: ["Iron ore", "Silver nugget"],
    ore2: ["Copper ore", "Silver nugget"],
    timber: ["Firewood", "Heartwood"],
    salvage: ["Old stonework", "Tarnished coin"],
    fish: ["Trout", "Golden carp"],
    crop: ["Barley", "Saffron"],
    game: ["Venison", "Stag antlers"],
    hide: ["Raw hide", "Stag antlers"],
  },
  wuxia: {
    herb: ["Spirit grass", "Lingzhi mushroom"],
    ore: ["Iron ore", "Spirit jade"],
    ore2: ["Copper ore", "Spirit jade"],
    timber: ["Bamboo poles", "Fragrant camphor"],
    salvage: ["Broken tiles", "Old bronze coin"],
    fish: ["River carp", "Jade koi"],
    crop: ["Rice", "Tea leaves"],
    game: ["Wild boar meat", "Musk pod"],
    hide: ["Boar hide", "Musk pod"],
  },
  modern: {
    herb: ["Wild herbs", "Wild ginseng"],
    ore: ["Copper ore", "Quartz crystal"],
    ore2: ["Iron ore", "Quartz crystal"],
    timber: ["Firewood", "Burl wood"],
    salvage: ["Scrap metal", "Working electronics"],
    fish: ["Bass", "Prize trout"],
    crop: ["Potatoes", "Truffles"],
    game: ["Venison", "Trophy antlers"],
    hide: ["Deer hide", "Trophy antlers"],
  },
  jazz_age: {
    herb: ["Wild herbs", "Wild ginseng"],
    ore: ["Copper ore", "Gold flake"],
    ore2: ["Iron ore", "Gold flake"],
    timber: ["Firewood", "Burl wood"],
    salvage: ["Scrap metal", "Silver pocket watch"],
    fish: ["Bass", "Prize trout"],
    crop: ["Corn", "Tobacco leaf"],
    game: ["Venison", "Fox pelt"],
    hide: ["Deer hide", "Fox pelt"],
  },
  wasteland: {
    herb: ["Edible weeds", "Clean seeds"],
    ore: ["Scrap iron", "Copper wire"],
    ore2: ["Lead scrap", "Copper wire"],
    timber: ["Dry wood", "Seasoned plank"],
    salvage: ["Salvage", "Sealed ration tin"],
    fish: ["Mutant fish", "Clean-water eel"],
    crop: ["Hardy tubers", "Clean grain"],
    game: ["Rad-rat meat", "Clean pelt"],
    hide: ["Mutant hide", "Clean pelt"],
  },
  scifi: {
    herb: ["Bio samples", "Rare spores"],
    ore: ["Ore chunks", "Iridium"],
    ore2: ["Titanium ore", "Iridium"],
    timber: ["Fibre cane", "Living resin"],
    salvage: ["Scrap parts", "Data chip"],
    fish: ["Gill fauna", "Luminous ray"],
    crop: ["Hydro greens", "Vanilla orchid"],
    game: ["Xeno meat", "Iridescent scales"],
    hide: ["Xeno hide", "Iridescent scales"],
  },
};

/** The legendary find of each kind of spot, per art family (the owner 2027-01-01: level-10 gathers and recipes for
 *  every skill): only a master (level 10) finds one, at the hardest spots (WORLD_LEGEND_DIFFICULTY), now and then.
 *  A family leaves out the kinds of spot its maps don't have. The legendary recipes (recipe-book.ts) are made from them. */
export const WORLD_LEGENDARY_FINDS: Readonly<Record<string, Partial<Record<WorldGatherKind, string>>>> = Object.freeze({
  fantasy: {
    herb: "Moonpetal",
    ore: "Star iron",
    timber: "Elder heartwood",
    fish: "Sunscale pike",
    crop: "Sunwheat",
    game: "White stag pelt",
  },
  wuxia: {
    herb: "Thousand-year ginseng",
    ore: "Heaven-fall iron",
    timber: "Immortal peach wood",
    fish: "Dragon carp scale",
    crop: "Celestial rice",
    game: "Qilin horn",
  },
  modern: {
    herb: "Ghost orchid",
    ore: "Gold nugget",
    timber: "Ancient redwood burl",
    fish: "Record sturgeon",
    game: "Albino deer hide",
  },
  jazz_age: {
    herb: "Ghost orchid",
    ore: "Gold nugget",
    timber: "Old-growth walnut",
    fish: "Prize sturgeon",
    crop: "Heirloom tobacco",
    game: "Silver fox pelt",
  },
  wasteland: {
    herb: "Pure-water lotus",
    ore: "Pre-war titanium",
    timber: "Petrified ironwood",
    salvage: "Intact fusion cell",
    fish: "Clean-water king salmon",
    crop: "Untainted heirloom seeds",
    game: "Alpha mutant hide",
  },
  scifi: {
    herb: "Starbloom spores",
    ore: "Neutronium shard",
    salvage: "Precursor core",
    fish: "Leviathan roe",
    crop: "Genesis seed pod",
    game: "Void-beast carapace",
  },
});
/** The least difficulty a spot needs to hold a legendary find. */
export const WORLD_LEGEND_DIFFICULTY = 9;
/** How often a master's take at such a spot turns one up. */
export const WORLD_LEGEND_ODDS = 0.1;

/** What the fields give in spring and in winter ([common, rare]); in summer and autumn it is the setting's own crop
 *  above. Fields under a dome or lamps have no season. */
const SEASON_CROPS: Record<string, Partial<Record<WorldSeason, [string, string]>>> = {
  fantasy: { spring: ["Garden peas", "Wild strawberries"], winter: ["Winter leeks", "Frost apples"] },
  wuxia: { spring: ["Bamboo shoots", "Peach blossoms"], winter: ["Winter cabbage", "Snow pears"] },
  modern: { spring: ["Asparagus", "Morel mushrooms"], winter: ["Kale", "Blood oranges"] },
  jazz_age: { spring: ["Garden peas", "Morel mushrooms"], winter: ["Turnips", "Hothouse grapes"] },
  wasteland: { spring: ["Bitter greens", "Sweet berries"], winter: ["Frost roots", "Cellar mushrooms"] },
};

/** The [common, rare] crop the fields give in a season; the setting's own the year round where it has no other. */
export const worldSeasonCrop = (game: Pick<GameWorld, "kit">, season: WorldSeason): [string, string] =>
  SEASON_CROPS[worldKitArtFamily(game.kit) ?? "fantasy"]?.[season] ?? yieldsOf(game).crop;

/** Every crop of the setting's year that is not its main one, for prices. */
export const worldSeasonCrops = (game: Pick<GameWorld, "kit">) =>
  Object.values(SEASON_CROPS[worldKitArtFamily(game.kit) ?? "fantasy"] ?? {}).map(([item, rare]) => ({
    kind: "crop" as const,
    item,
    rare,
  }));

/** A node as it is in a season: a field gives what grows then, as richly as the land gives its main crop. */
export function worldNodeInSeason<T extends Pick<WorldGatherNode, "kind" | "item" | "rare">>(
  game: Pick<GameWorld, "kit">,
  node: T,
  season: WorldSeason,
): T {
  if (node.kind !== "crop") return node;
  const [item, rare] = worldSeasonCrop(game, season);
  return node.item === item ? node : { ...node, item, rare };
}

/** The gathering nodes as they stand on a game day, the fields in their season and any find lying in plain sight. */
export function worldGatherNodesOn(game: GameWorld, day: number): WorldGatherNode[] {
  const season = worldDrawnSeason(game, day);
  return worldGatherNodes(game).map((node) => worldNodeShowing(game, worldNodeInSeason(game, node, season), day));
}
/** A node as it stands on a game day (what worldGatherNodesOn gives for it). */
export const worldGatherNodeOn = (game: GameWorld, node: WorldGatherNode, day: number): WorldGatherNode =>
  worldNodeShowing(game, worldNodeInSeason(game, node, worldDrawnSeason(game, day)), day);

/** Share of nodes that show a rare find in plain sight in each growing spell (WORLD_GATHER_REGROW_DAYS days). */
export const WORLD_RARE_SHOWING = 0.06;
/** Share of the hardest spots (WORLD_LEGEND_DIFFICULTY) that show the setting's legendary find in a growing spell. */
export const WORLD_LEGEND_SHOWING = 0.04;
/** Whether a rare or legendary find lies at a node in plain sight (the owner 2027-01-01): the same for client and
 *  server, from the world's seed, the node and the growing spell the day falls in. Taking from it brings the rare
 *  find for sure, and the legendary one for a master (worldGatherRoll). */
export function worldNodeShowing(game: GameWorld, node: WorldGatherNode, day: number): WorldGatherNode {
  const spell = Math.floor(day / WORLD_GATHER_REGROW_DAYS),
    id = Number(node.id.slice(1)) || 0;
  const legendary = WORLD_LEGENDARY_FINDS[worldKitArtFamily(game.kit) ?? "fantasy"]?.[node.kind];
  if (
    legendary &&
    worldGatherHash(game.seed, id, spell, 37) < WORLD_LEGEND_SHOWING &&
    worldGatherDifficulty(game, node) >= WORLD_LEGEND_DIFFICULTY
  )
    return { ...node, showing: "legendary", legend: legendary };
  if (worldGatherHash(game.seed, id, spell, 31) < WORLD_RARE_SHOWING) return { ...node, showing: "rare" };
  return node;
}

/** Days a taken node takes to grow back. */
export const WORLD_GATHER_REGROW_DAYS = 3;
/** Minutes one take spends. */
export const WORLD_GATHER_MINUTES: Record<WorldGatherKind, number> = {
  herb: 20,
  ore: 45,
  timber: 40,
  salvage: 30,
  fish: 40,
  crop: 25,
  game: 60,
};
/** How near (in cells) the party must stand to take from a node. */
export const WORLD_GATHER_REACH = 1.2;

export interface WorldGatherNode {
  /** Stable id: `g<cell>`. */
  id: string;
  kind: WorldGatherKind;
  /** Map point (cells with fractions), inside its cell. */
  at: WorldPoint;
  /** What it gives, common and rare. */
  item: string;
  rare: string;
  /** How good the common one is here, where that is not simply common, and how much of it the land has. */
  quality?: WorldRiches["quality"];
  amount: WorldRichAmount;
  /** What comes with each take beside the common good: a hunt's hides. */
  also?: string;
  /** A rare (or legendary) find lying there in plain sight (worldNodeShowing), which the map draws beside the common
   *  good; taking from the node brings it. `legend` names the legendary find. */
  showing?: "rare" | "legendary";
  legend?: string;
}

/** A small seeded hash (0..1) of integers. */
export function worldGatherHash(...parts: number[]): number {
  let h = 2166136261;
  for (const part of parts) {
    h = Math.imul(h ^ (part | 0), 16777619) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
  }
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

const cache = new WeakMap<GameWorld["world"], WorldGatherNode[]>();

const yieldsOf = (game: Pick<GameWorld, "kit">) => YIELDS[worldKitArtFamily(game.kit) ?? "fantasy"] ?? YIELDS.fantasy!;

/** What the land gives in a setting, by kind of spot: a common good, and the rare find beside it. */
export const worldGatherYields = (game: Pick<GameWorld, "kit">) =>
  Object.entries(yieldsOf(game)).map(([slot, [item, rare]]) => ({
    kind: (slot === "ore2" ? "ore" : slot === "hide" ? "game" : slot) as WorldGatherKind,
    item,
    rare,
  }));

/** The gathering nodes of a world (kept per world): seeded by its seed and each cell's ground look. */
export function worldGatherNodes(game: GameWorld): WorldGatherNode[] {
  const cached = cache.get(game.world);
  if (cached) return cached;
  const { world } = game;
  const yields = yieldsOf(game);
  /** What a spot of a kind gives here: of the two metals, the one the land has more of comes up more often. */
  const spot = (kind: WorldGatherKind, cell: number, riches: ReadonlyMap<string, WorldRiches>) => {
    const amount = (item: string) => riches.get(item)?.amount ?? "some";
    let [item, rare] = yields[kind];
    if (kind === "ore") {
      const [one, other] = [WORLD_RICH_SPOTS[amount(item)], WORLD_RICH_SPOTS[amount(yields.ore2[0])]];
      if (worldGatherHash(world.seed, cell, 6) * (one + other) >= one) [item, rare] = yields.ore2;
    }
    const quality = riches.get(item)?.quality;
    return {
      kind,
      item,
      rare,
      amount: amount(item),
      ...(quality ? { quality } : {}),
      ...(kind === "game" ? { also: yields.hide[0] } : {}),
    };
  };
  /** How often a kind of spot turns up here beside the usual. */
  const often = (kind: WorldGatherKind, riches: ReadonlyMap<string, WorldRiches>) => {
    const much = (item: string) => WORLD_RICH_SPOTS[riches.get(item)?.amount ?? "some"];
    return kind === "ore" ? (much(yields.ore[0]) + much(yields.ore2[0])) / 2 : much(yields[kind][0]);
  };
  // A star map has no land to roam (the owner 2026-12-18: an equivalent for what space is missing): every place is
  // worked from orbit or its docks: a world's surface yields samples or its seas' fauna, a station or wreck salvage,
  // the rest (belts, moons, outposts) ore. Taken from the place card, not by walking up to it.
  if (game.kit.scale === "sector") {
    const nodes: WorldGatherNode[] = world.places.map((place) => {
      const cell = Math.round(place.at.y) * world.width + Math.round(place.at.x),
        h = worldGatherHash(world.seed, cell, 7);
      const riches = worldRichesAt(game, place.at);
      // One spot a place, so a region rich in a thing has it at more of its places, as a land region has more spots
      // of it (playtest, 2026-12-22: "plenty of" on a sector's cards came with no more of it than "scarce").
      const odds: Array<[WorldGatherKind, number]> = (
        place.rank !== undefined
          ? [
              ["herb", 0.4],
              ["crop", 0.3],
              ["fish", 0.3],
            ]
          : [
              ["salvage", 0.5],
              ["ore", 0.5],
            ]
      ).map(([kind, base]) => [kind as WorldGatherKind, (base as number) * often(kind as WorldGatherKind, riches)]);
      const total = odds.reduce((sum, [, weight]) => sum + weight, 0);
      let left = h * total;
      const kind = (odds.find(([, weight]) => (left -= weight) < 0) ?? odds.at(-1)!)[0];
      return {
        id: `g${cell}`,
        at: { x: place.at.x, y: place.at.y },
        ...spot(kind, cell, riches),
      };
    });
    cache.set(game.world, nodes);
    return nodes;
  }
  const looks = worldGroundLooks(game);
  const cells = worldGroundCells(world);
  const grid = worldRoamGrid(game);
  // A big town covers more ground, and nothing grows in its streets (corn in the middle of a 1920s metropolis, Sonnet
  // playtest, 2026-12-25).
  const towns = world.places
    .filter((place) => place.rank !== undefined)
    .map((place) => ({ at: place.at, keep: 1.6 + Math.max(0, place.rank! - 2) * 0.8 }));
  const riverCells = new Set(
    (world.rivers ?? []).flatMap((river) => river.path.filter((_, i) => (river.width[i] ?? 1) >= 2)),
  );
  const nodes: WorldGatherNode[] = [];
  for (let y = 1; y < world.height - 1; y++)
    for (let x = 1; x < world.width - 1; x++) {
      const cell = y * world.width + x;
      const look = looks[cells[cell]!];
      if (!(grid.days[cell]! > 0) || grid.road[cell]) continue;
      if (towns.some(({ at, keep }) => Math.hypot(at.x - x, at.y - y) < keep)) continue;
      // A fishing spot: a shore cell (land beside a sea or lake), standing at the water's edge, or a river's bank.
      const wet = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].find(([dx, dy]) => FISH_WATER.has(looks[cells[cell + dy! * world.width + dx!]!]!));
      const riches = worldRichesAt(game, { x, y });
      const fishing = wet
        ? worldGatherHash(world.seed, cell, 4) < 0.1 * often("fish", riches)
        : riverCells.has(cell) && worldGatherHash(world.seed, cell, 4) < 0.14 * often("fish", riches);
      let rule: [WorldGatherKind, number] | undefined = fishing ? ["fish", 1] : look ? KIND_OF[look] : undefined;
      if (rule && !fishing && worldGatherHash(world.seed, cell, 1) > rule[1] * often(rule[0], riches)) rule = undefined;
      // Herbs also grow under trees and on hillsides, more thinly: a land of forest and hills still has some.
      if (
        !rule &&
        look &&
        UNDERGROWTH[look] &&
        worldGatherHash(world.seed, cell, 5) < UNDERGROWTH[look]! * often("herb", riches)
      )
        rule = ["herb", 1];
      if (!rule && look && CROPS[look] && worldGatherHash(world.seed, cell, 8) < CROPS[look]! * often("crop", riches))
        rule = ["crop", 1];
      if (
        !rule &&
        look &&
        GAME_TRAILS[look] &&
        worldGatherHash(world.seed, cell, 10) < GAME_TRAILS[look]! * often("game", riches)
      )
        rule = ["game", 1];
      if (
        !rule &&
        look &&
        OUTCROPS[look] &&
        worldGatherHash(world.seed, cell, 9) < OUTCROPS[look]! * often("ore", riches)
      )
        rule = ["ore", 1];
      if (!rule) continue;
      const jx = (worldGatherHash(world.seed, cell, 2) - 0.5) * 0.5;
      const jy = (worldGatherHash(world.seed, cell, 3) - 0.5) * 0.5;
      nodes.push({
        id: `g${cell}`,
        ...spot(rule[0], cell, riches),
        at: {
          x: Math.round((x + (wet ? wet[0]! * 0.42 + jy * 0.4 : jx)) * 100) / 100,
          y: Math.round((y + (wet ? wet[1]! * 0.42 + jx * 0.4 : jy)) * 100) / 100,
        },
      });
    }
  cache.set(game.world, nodes);
  return nodes;
}

/** A node by id. */
export function worldGatherNode(game: GameWorld, id: string): WorldGatherNode | undefined {
  return worldGatherNodes(game).find((node) => node.id === id);
}

export interface WorldGatherTake {
  item: string;
  /** Crude or fine, by the land it came from. */
  quality?: WorldRiches["quality"];
  count: number;
  /** Whether a rare thing turned up beside it, and what: one of it, on top of the haul. */
  rare: boolean;
  found?: string;
  /** What came with it (a hunt's hides), and how many. */
  also?: { item: string; count: number };
  /** The legendary find a master turned up at one of the hardest spots. */
  legend?: string;
  minutes: number;
  /** One line for the GM's digest. */
  line: string;
}

/** How hard a node is to work, as the life skill level it suits: the land's own danger, so the best practice is
 *  far from home. */
export function worldGatherDifficulty(game: GameWorld, node: WorldGatherNode): number {
  const at = { x: Math.round(node.at.x), y: Math.round(node.at.y) };
  // Far from any settlement the work is harder too, even where the land is safe (2027-01-01: a modern map's regions
  // top out around 7, which left every gathering skill short of level 10): a level for each WORLD_REMOTE_CELLS.
  const towns = game.world.places.filter((place) => place.rank !== undefined);
  const far = towns.length
    ? Math.min(...towns.map((place) => Math.hypot(place.at.x - node.at.x, place.at.y - node.at.y)))
    : 0;
  return Math.min(10, Math.max(1, worldRegionBand(game, at).low, Math.floor(far / WORLD_REMOTE_CELLS)));
}
/** Cells from the nearest settlement for each level a node's work is harder by its remoteness alone. */
export const WORLD_REMOTE_CELLS = 1.6;

/** What a take gives: seeded by the game seed and the action counter, so a take is the same if asked again.
 *  `perks` are the worker's (gameLifeSkillPerks): quicker, and more often a rare find or a piece extra. */
export function worldGatherRoll(
  game: GameWorld,
  node: WorldGatherNode,
  counter: number,
  perks: { time: number; rare: number; extra: number } = { time: 1, rare: 0, extra: 0 },
  /** The worker's level at the work: a master (10) may turn up the legendary find at the hardest spots. */
  level = 1,
): WorldGatherTake {
  const roll = worldGatherHash(game.seed, counter, Number(node.id.slice(1)) || 0, 7);
  // a rare find lying in plain sight is taken for sure; elsewhere one turns up now and then
  const rare = node.showing === "rare" || roll > 0.9 - perks.rare;
  const extra = worldGatherHash(game.seed, counter, 13) < perks.extra ? 1 : 0;
  const count = 1 + Math.floor(worldGatherHash(game.seed, counter, 11) * 3) + extra;
  const item = node.item;
  const verb = {
    herb: "gathered",
    ore: "mined",
    timber: "cut",
    salvage: "salvaged",
    fish: "caught",
    crop: "harvested",
    game: "hunted",
  }[node.kind];
  const quality = node.quality;
  // one hide for each beast or two brought down
  const also = node.also ? { item: node.also, count: Math.max(1, Math.ceil(count / 2)) } : undefined;
  const legendary = WORLD_LEGENDARY_FINDS[worldKitArtFamily(game.kit) ?? "fantasy"]?.[node.kind];
  // a legendary find in plain sight is a master's for sure, and left where it lies by anyone less
  const seen = node.showing === "legendary" ? (node.legend ?? legendary) : undefined;
  const legend =
    legendary &&
    level >= 10 &&
    (seen ||
      (worldGatherDifficulty(game, node) >= WORLD_LEGEND_DIFFICULTY &&
        worldGatherHash(game.seed, counter, Number(node.id.slice(1)) || 0, 23) < WORLD_LEGEND_ODDS))
      ? (seen ?? legendary)
      : undefined;
  const left = seen && !legend ? ` (left the ${seen} where it lay: only a master can take it)` : "";
  return {
    item,
    ...(quality ? { quality } : {}),
    count,
    rare,
    ...(rare ? { found: node.rare } : {}),
    ...(also ? { also } : {}),
    ...(legend ? { legend } : {}),
    minutes: Math.round(WORLD_GATHER_MINUTES[node.kind] * perks.time),
    line: `${verb} ${count} × ${quality ? `${quality} ` : ""}${item}${also ? ` and ${also.count} × ${also.item}` : ""}${rare ? ` and found 1 × ${node.rare} (a rare find)` : ""}${legend ? ` and found 1 × ${legend} (a legendary find)` : ""}${left}`,
  };
}

/** Pending actions since the last turn, kept in chat metadata (`gameActsPending`). */
export interface WorldActsPending {
  lines: string[];
  /** Notable beats the GM should hear at once (a rare find). */
  notable?: boolean;
}

export function worldActsFromMetadata(meta: Record<string, unknown> | null | undefined): WorldActsPending | null {
  const raw = meta?.gameActsPending as WorldActsPending | undefined;
  return raw && Array.isArray(raw.lines) && raw.lines.length ? raw : null;
}

/** The digest the GM reads: what the party did on the map since the last turn, folded by item. */
export function worldActsDigest(pending: WorldActsPending | null): string {
  if (!pending) return "";
  const folded = new Map<string, number>();
  for (const line of pending.lines) folded.set(line, (folded.get(line) ?? 0) + 1);
  const parts = [...folded].map(([line, n]) => (n > 1 ? `${line} (${n} times)` : line));
  return `On the map since the last turn, the party: ${parts.join("; ")}. These are done and already in the inventory: acknowledge them briefly if it fits, do not narrate them again or add them twice.`;
}

// ──────────────────────────────────────────────
// Crafting and camping (gameplay plan step 2, first pass): recipes turn gathered goods into useful things,
// at a campfire anywhere in the wild or at a workshop in a settlement. Like a take, a craft is resolved from
// data (inputs held, the station where the party is) and joins the digest; no model call.
// ──────────────────────────────────────────────

/** Where a thing is made: at any campfire, or in a settlement, whose workshops have every other station. A company's
 *  own stations (game-company.ts) are what its people work at while the party is away. */
export type WorldCraftStation =
  | "camp"
  | "town"
  | "forge"
  | "workbench"
  | "still"
  | "loom"
  | "stove"
  | "enchanting"
  | "tannery"
  | "dairy"
  | "smokehouse";

export interface WorldRecipe {
  id: string;
  station: WorldCraftStation;
  inputs: Array<{ item: string; count: number }>;
  output: { item: string; count: number };
  minutes: number;
  /** The life skill it is made with, and the level it suits (1 to 10): easier than the maker's level by three, it
   *  teaches nothing more. */
  skill?: GameLifeSkill;
  difficulty?: number;
  /** Where the recipe is found, for one nobody starts with: sold in towns, or written down in a ruin. */
  source?: "town" | "ruin";
  /** How well it is made matters (crude to masterwork); materials such as planks and ingots are all alike. */
  graded?: true;
  /** A legendary recipe (level 10, from the legendary finds): a master's piece always comes out masterwork. */
  legendary?: true;
  /** What one piece does when it is used in a fight; `power` is the share of the target's health it heals or harms.
   *  Without it the item is as useful there as the Game Master says. */
  fight?: Pick<CombatItemEffect, "type" | "target" | "element"> & { power: number };
}

/** The recipes of a world's setting, made from its own gathered goods. */
export function worldRecipes(game: Pick<GameWorld, "kit">): WorldRecipe[] {
  const magic = worldHasMagic(game.kit);
  return everyRecipe(game).filter((recipe) => magic || recipe.skill !== "enchanting");
}
const everyRecipe = (game: Pick<GameWorld, "kit">): readonly WorldRecipe[] => {
  const book = bookOf(game);
  let all = withInstruments.get(book)?.get(game.kit.id);
  if (!all) {
    all = [...book, ...worldInstrumentRecipes(game.kit)];
    withInstruments.set(book, (withInstruments.get(book) ?? new Map<string, WorldRecipe[]>()).set(game.kit.id, all));
  }
  return all;
};
/** The setting's own book with its instruments after it, by the book and the kit. */
const withInstruments = new WeakMap<readonly WorldRecipe[], Map<string, WorldRecipe[]>>();
const bookOf = (game: Pick<GameWorld, "kit">): readonly WorldRecipe[] =>
  WORLD_KIT_RECIPE_BOOKS[worldKitWordsFamily(game.kit) ?? ""] ??
  WORLD_RECIPE_BOOK[worldKitArtFamily(game.kit) ?? "fantasy"] ??
  WORLD_RECIPE_BOOK.fantasy!;

/** Hours a camp rests the party. */
export const WORLD_CAMP_HOURS = 8;

// ──────────────────────────────────────────────
// Jobs (gameplay plan step 3, first pass): each settlement posts gathering orders for goods its own land
// gives, new each week, seeded by the world, the town and the week. Handing one in at that town takes the
// goods and pays in the game's money, resolved from data; the line joins the digest.
// ──────────────────────────────────────────────

export interface WorldJob {
  /** `<town>:<week>:<n>` */
  id: string;
  town: string;
  item: string;
  count: number;
  /** The pay, in the price of a day's food in that town (the server turns it into coins). */
  rate: number;
  /** Days out and back to where the goods are found: the order pays each member's keep for them on top (loop panel
   *  r3: herbs four cells out cost more in rations and lamp oil than the order paid). */
  tripDays: number;
}

/** What an order pays per piece, in everyday prices, by the work of gathering it: a few pieces fill an hour, so
 *  an order of six herbs pays about a day's plain living, ore and salvage more for the heavier work. */
const JOB_KIND_PAY: Record<string, number> = {
  herb: 1,
  crop: 1,
  fish: 1.2,
  timber: 1.2,
  salvage: 1.4,
  ore: 1.6,
  game: 1.5,
};

/** Whether nobody lives in a settlement: in a world of only its maker's own, one they gave no people and no shop, and in any
 *  world one left abandoned (Sonnet
 *  builder playtest, 2027-01-01: an island with a barrow on it had a shop, a hiring board and dice at the inn). */
export function worldNobodyLives(game: GameWorld, townId: string): boolean {
  if (!game.edits?.onlyMade && !game.world.places.find((place) => place.id === townId)?.abandoned) return false;
  const inTown = (id: string | undefined) => {
    for (let at = id; at; at = game.world.places.find((place) => place.id === at)?.parentId ?? undefined)
      if (at === townId) return true;
    return false;
  };
  return !(
    game.edits?.addedPeople?.some((person) => inTown(person.placeId) || inTown(person.at)) ||
    game.edits?.added?.some((place) => place.sells && inTown(place.id))
  );
}

/** The gathering orders a settlement posts in a week (game day / 7). */
export function worldTownJobs(game: GameWorld, townId: string, day: number): WorldJob[] {
  const town = game.world.places.find((place) => place.id === townId);
  if (!town || town.rank === undefined || worldNobodyLives(game, townId)) return [];
  const week = Math.floor(Math.max(0, day - 1) / 7);
  const near = worldGatherNodesOn(game, day).filter(
    (node) => Math.hypot(node.at.x - town.at.x, node.at.y - town.at.y) <= 8,
  );
  const items = [...new Set(near.map((node) => node.item))];
  const kindOf = new Map(near.map((node) => [node.item, node.kind]));
  if (!items.length) return [];
  const n = Math.min(3, 1 + (town.rank ?? 0));
  const perCell = worldRoamGrid(game).perCell;
  const townKey = [...townId].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  const jobs: WorldJob[] = [];
  for (let i = 0; i < n; i++) {
    const r = worldGatherHash(game.seed, townKey, week, i);
    const item = items[Math.floor(r * items.length)]!;
    if (jobs.some((job) => job.item === item)) continue;
    const count = 3 + Math.floor(worldGatherHash(game.seed, townKey, week, i, 5) * 5);
    // out to the nearest place it is found and back over rough ground, and a quarter day more for each further node
    // (a node gives a few pieces)
    const nearest = Math.min(
      ...near
        .filter((node) => node.item === item)
        .map((node) => Math.hypot(node.at.x - town.at.x, node.at.y - town.at.y)),
    );
    const tripDays = Math.round((2 * nearest * perCell * 1.3 + 0.25 * Math.max(0, Math.ceil(count / 2) - 1)) * 10) / 10;
    jobs.push({
      id: `${townId}:${week}:${i}`,
      town: townId,
      item,
      count,
      rate: Math.round(count * 0.6 * (JOB_KIND_PAY[kindOf.get(item)!] ?? 1) * 10) / 10, // in days of food (loop panel r2: orders paid ~15 times a shift)
      tripDays,
    });
  }
  return jobs;
}

// ── Paid work (fork, loop panel r1: a new party had no coin and the only income was a gathering order a long walk
// away). A settlement with a rank offers one shift a day: eight hours of the town's plain work, paid in the game's
// money at a few everyday prices; the party eats through the shift like any other time. ──

export interface WorldWorkShift {
  /** `work:<town>:<day>`: one shift a day in each town. */
  id: string;
  town: string;
  label: string;
  hours: number;
  /** The pay, in the price of a day's food in that town (the server turns it into coins). */
  rate: number;
}

const WORK_LABELS: Record<string, string> = {
  fantasy: "Day labour at the market and the wharves",
  wuxia: "Hire on as a porter",
  modern: "A temp shift",
  jazz_age: "Odd jobs about town",
  wasteland: "A shift with the scrap crew",
  scifi: "A shift on the cargo docks",
};

/** The day's shift a settlement offers, or null where nobody hires (a place with no rank). */
export function worldTownWork(game: GameWorld, townId: string, day: number): WorldWorkShift | null {
  const town = game.world.places.find((place) => place.id === townId);
  if (!town || town.rank === undefined || worldNobodyLives(game, townId)) return null;
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  return {
    id: `work:${townId}:${day}`,
    town: townId,
    label: WORK_LABELS[family] ?? WORK_LABELS.fantasy!,
    hours: 8,
    // a modern day's pay is worth far more meals: about a tenth of a month's rent (Sonnet slice-of-life playtest,
    // 2026-12-25: a full day behind a counter paid 14 dollars)
    rate: (1.5 + 0.25 * Math.min(4, town.rank)) * (family === "modern" || family === "jazz_age" ? 3 : 1),
  }; // days of food (loop panel r2: a space shift paid 13 days of rations)
}

// ── What gathered and made goods do (the owner 2026-12-18: "record the effect of what these things do (maybe a herb
// poisons someone when consumed raw but when made into a potion it heals)"). In a game without a ruleset its
// goods are plain items, so the effect is said in words the Game Master keeps to; a ruleset's own items say it
// with their `use` (Capability API 1.870 lets a ruleset's gathering and recipes be its items). ──

/** What each of a world's gathered and made goods does, by item name. */
export function worldGoodsEffects(game: GameWorld): Record<string, string> {
  const y = yieldsOf(game);
  const o = Object.fromEntries(everyRecipe(game).map((recipe) => [recipe.id, recipe.output.item]));
  return {
    ...Object.fromEntries(
      everyRecipe(game).flatMap(({ skill, fight, output }) => {
        const does =
          fight?.type === "heal"
            ? `heals about ${Math.round(fight.power * 100)}% of a character's health`
            : fight
              ? "thrown, it does a little harm to one enemy"
              : skill === "cooking"
                ? "a good meal: ends hunger for the day"
                : "";
        return does ? [[output.item, does]] : [];
      }),
    ),
    [y.herb[0]]:
      `bitter and mildly poisonous eaten raw (an upset stomach, a little harm); made into ${o.remedy} it heals`,
    [y.herb[1]]:
      `potent: eaten raw it dizzies and sickens (poisoned for an hour or so); with common herbs it makes ${o.tonic}`,
    [y.fish[0]]: `raw, it can make whoever eats it ill; cooked as ${o.cook} it is a good meal`,
    [y.fish[1]]: "a prize catch, worth good money to a cook or a collector",
    [o.remedy!]: "heals light wounds (about a quarter of a character's health) and settles a poisoned stomach",
    [o.tonic!]: "heals well (nearly half of a character's health) and clears tiredness",
    [o.cook!]: "a hearty meal: ends hunger for the day",
    [o.torch!]: "light for an hour or so each, in the dark or underground",
    [o.kit!]: `mends one damaged piece of gear or a broken lock, ${["fantasy", "wuxia"].includes(worldKitArtFamily(game.kit) ?? "fantasy") ? "cart wheel" : "machine"} or device`,
  };
}

/** What the setting's made goods do in a fight, worked out by the Engine rather than guessed for each one. */
export function worldGoodsFightEffects(recipes: readonly WorldRecipe[]): CombatItemEffect[] {
  return recipes.flatMap((recipe) =>
    recipe.fight
      ? [
          {
            name: recipe.output.item,
            ...recipe.fight,
            description: `${recipe.fight.type === "heal" ? "Heals" : "Deals"} ${Math.round(recipe.fight.power * 100)}% of the target's health`,
            consumes: true,
            // `power` is a share of the target's health, as a ruleset item's is
            ruleset: true as const,
          },
        ]
      : [],
  );
}

/** A line for the Game Master on what the goods the party carries do, or "" when it carries none of them. */
export function worldGoodsEffectsLine(game: GameWorld, held: ReadonlyArray<string>): string {
  const effects = worldGoodsEffects(game);
  const names = [...new Set(held)].filter((name) => effects[name]);
  if (!names.length) return "";
  return `What the party's gathered and made goods do (keep to this when they are eaten or used): ${names
    .map((name) => `${name}: ${effects[name]}`)
    .join("; ")}.`;
}

// ── A ruleset's own gathering and recipes (Capability API 1.870, read ahead on the fork) ──

/** A ruleset's recipes in the world's own shape, its items by name (`nameOf` a ref, from the game's item book);
 *  null when it declares none (the setting's own recipes stand). A workshop is a town's. */
export function worldRulesetRecipes(
  definition: RulesetDefinition | null | undefined,
  nameOf: (ref: string) => string | undefined,
): WorldRecipe[] | null {
  const recipes = definition?.items?.recipes;
  if (!recipes?.length) return null;
  const name = (ref: string) => nameOf(ref) ?? ref.split("/")[1]!.replace(/-/g, " ");
  return recipes.map((recipe) => ({
    id: recipe.id,
    station: recipe.station === "workshop" ? "town" : "camp",
    inputs: recipe.inputs.map((part) => ({ item: name(part.item), count: part.count })),
    output: { item: name(recipe.output.item), count: recipe.output.count },
    minutes: recipe.minutes ?? (recipe.station === "workshop" ? 60 : 30),
  }));
}

/** The loot table a ruleset rolls for a gathering node, by the habitats of its cell (the first that has a line). */
export function worldRulesetGatherTable(
  definition: RulesetDefinition | null | undefined,
  habitats: readonly string[],
  kind: WorldGatherKind,
): string | undefined {
  if (!definition?.items?.gathering?.length) return undefined;
  for (const habitat of habitats) {
    // a ruleset's lines know no crops or game yet: the setting's own come from those
    if (kind === "crop" || kind === "game") return undefined;
    const table = rulesetGatherTable(definition, habitat as Parameters<typeof rulesetGatherTable>[1], kind);
    if (table) return table;
  }
  return undefined;
}

/** What a setting's camp recipe of this id makes, by name ("Torches", "Grilled fish"). */
export function worldRecipeOutputName(game: GameWorld, id: string): string | undefined {
  return everyRecipe(game).find((recipe) => recipe.id === id)?.output.item;
}

/** The meals the setting's cooks make, by name: the plain ones anybody can cook, and the fine ones. */
export function worldMeals(game: Pick<GameWorld, "kit">): { plain: string[]; fine: string[] } {
  const meals = everyRecipe(game).filter((recipe) => recipe.skill === "cooking" && recipe.graded);
  const names = (fine: boolean) => meals.filter((meal) => !!meal.source === fine).map((meal) => meal.output.item);
  return { plain: names(false), fine: names(true) };
}
