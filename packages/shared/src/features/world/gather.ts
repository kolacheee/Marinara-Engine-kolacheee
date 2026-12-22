// ──────────────────────────────────────────────
// Gathering on the 3D Overworld (gameplay plan, "play without a model call per action", foundation step):
// the land carries gathering nodes (herbs, ore, timber, salvage), placed from the world's own seed by the ground
// look of each cell, so client and server see the same nodes without storing them. Taking from a node is
// resolved here from data with a seeded roll (game seed + the game's action counter): no model call. The take
// goes into the inventory, passes time on the clock and is written to a digest the GM reads on the next turn.
// A node regrows a few days after it was taken.
// ──────────────────────────────────────────────
import type { CombatItemEffect } from "../../types/combat-encounter.js";
import type { GameWorld } from "./game-world.js";
import type { GameLifeSkill } from "../game-life-skills.js";
import { worldRegionBand } from "./spawns.js";
import { worldGroundCells, worldGroundLooks, type WorldGroundLook } from "./overworld.js";
import { worldRoamGrid, type WorldPoint } from "./roam.js";
import { worldHasMagic, worldKitArtFamily } from "./art-family.js";
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { rulesetGatherTable } from "../rulesets/gathering.js";

export const WORLD_GATHER_KINDS = Object.freeze(["herb", "ore", "timber", "salvage", "fish"] as const);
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

/** Water a shore fishing spot looks out on. */
const FISH_WATER = new Set<WorldGroundLook>(["sea", "lake", "toxic_water"]);

/** What a node gives, per art family: [common, rare]. */
const YIELDS: Record<string, Record<WorldGatherKind, [string, string]>> = {
  fantasy: {
    herb: ["Wild herbs", "Silverleaf"],
    ore: ["Iron ore", "Silver nugget"],
    timber: ["Firewood", "Heartwood"],
    salvage: ["Old stonework", "Tarnished coin"],
    fish: ["Trout", "Golden carp"],
  },
  wuxia: {
    herb: ["Spirit grass", "Lingzhi mushroom"],
    ore: ["Iron ore", "Spirit jade"],
    timber: ["Bamboo poles", "Fragrant camphor"],
    salvage: ["Broken tiles", "Old bronze coin"],
    fish: ["River carp", "Jade koi"],
  },
  modern: {
    herb: ["Wild herbs", "Wild ginseng"],
    ore: ["Copper ore", "Quartz crystal"],
    timber: ["Firewood", "Burl wood"],
    salvage: ["Scrap metal", "Working electronics"],
    fish: ["Bass", "Prize trout"],
  },
  jazz_age: {
    herb: ["Wild herbs", "Wild ginseng"],
    ore: ["Copper ore", "Gold flake"],
    timber: ["Firewood", "Burl wood"],
    salvage: ["Scrap metal", "Silver pocket watch"],
    fish: ["Bass", "Prize trout"],
  },
  wasteland: {
    herb: ["Edible weeds", "Clean seeds"],
    ore: ["Scrap iron", "Copper wire"],
    timber: ["Dry wood", "Seasoned plank"],
    salvage: ["Salvage", "Sealed ration tin"],
    fish: ["Mutant fish", "Clean-water eel"],
  },
  scifi: {
    herb: ["Bio samples", "Rare spores"],
    ore: ["Ore chunks", "Iridium"],
    timber: ["Fibre cane", "Living resin"],
    salvage: ["Scrap parts", "Data chip"],
    fish: ["Gill fauna", "Luminous ray"],
  },
};

/** Days a taken node takes to grow back. */
export const WORLD_GATHER_REGROW_DAYS = 3;
/** Minutes one take spends. */
export const WORLD_GATHER_MINUTES: Record<WorldGatherKind, number> = {
  herb: 20,
  ore: 45,
  timber: 40,
  salvage: 30,
  fish: 40,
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

/** The gathering nodes of a world (kept per world): seeded by its seed and each cell's ground look. */
export function worldGatherNodes(game: GameWorld): WorldGatherNode[] {
  const cached = cache.get(game.world);
  if (cached) return cached;
  const { world } = game;
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const yields = YIELDS[family] ?? YIELDS.fantasy!;
  // A star map has no land to roam (the owner 2026-12-18: an equivalent for what space is missing): every place is
  // worked from orbit or its docks: a world's surface yields samples or its seas' fauna, a station or wreck salvage,
  // the rest (belts, moons, outposts) ore. Taken from the place card, not by walking up to it.
  if (game.kit.scale === "sector") {
    const nodes: WorldGatherNode[] = world.places.map((place) => {
      const cell = Math.round(place.at.y) * world.width + Math.round(place.at.x),
        h = worldGatherHash(world.seed, cell, 7);
      const kind: WorldGatherKind =
        place.rank !== undefined ? (h < 0.6 ? "herb" : "fish") : h < 0.5 ? "salvage" : "ore";
      const [item, rare] = yields[kind];
      return { id: `g${cell}`, kind, at: { x: place.at.x, y: place.at.y }, item, rare };
    });
    cache.set(game.world, nodes);
    return nodes;
  }
  const looks = worldGroundLooks(game);
  const cells = worldGroundCells(world);
  const grid = worldRoamGrid(game);
  const towns = world.places.filter((place) => place.rank !== undefined).map((place) => place.at);
  const riverCells = new Set(
    (world.rivers ?? []).flatMap((river) => river.path.filter((_, i) => (river.width[i] ?? 1) >= 2)),
  );
  const nodes: WorldGatherNode[] = [];
  for (let y = 1; y < world.height - 1; y++)
    for (let x = 1; x < world.width - 1; x++) {
      const cell = y * world.width + x;
      const look = looks[cells[cell]!];
      if (!(grid.days[cell]! > 0) || grid.road[cell]) continue;
      if (towns.some((at) => Math.hypot(at.x - x, at.y - y) < 1.6)) continue;
      // A fishing spot: a shore cell (land beside a sea or lake), standing at the water's edge, or a river's bank.
      const wet = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].find(([dx, dy]) => FISH_WATER.has(looks[cells[cell + dy! * world.width + dx!]!]!));
      const fishing = wet
        ? worldGatherHash(world.seed, cell, 4) < 0.1
        : riverCells.has(cell) && worldGatherHash(world.seed, cell, 4) < 0.14;
      let rule: [WorldGatherKind, number] | undefined = fishing ? ["fish", 1] : look ? KIND_OF[look] : undefined;
      if (rule && !fishing && worldGatherHash(world.seed, cell, 1) > rule[1]) rule = undefined;
      // Herbs also grow under trees and on hillsides, more thinly: a land of forest and hills still has some.
      if (!rule && look && UNDERGROWTH[look] && worldGatherHash(world.seed, cell, 5) < UNDERGROWTH[look]!)
        rule = ["herb", 1];
      if (!rule) continue;
      const [item, rare] = yields[rule[0]];
      const jx = (worldGatherHash(world.seed, cell, 2) - 0.5) * 0.5;
      const jy = (worldGatherHash(world.seed, cell, 3) - 0.5) * 0.5;
      nodes.push({
        id: `g${cell}`,
        kind: rule[0],
        at: {
          x: Math.round((x + (wet ? wet[0]! * 0.42 + jy * 0.4 : jx)) * 100) / 100,
          y: Math.round((y + (wet ? wet[1]! * 0.42 + jx * 0.4 : jy)) * 100) / 100,
        },
        item,
        rare,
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
  count: number;
  rare: boolean;
  minutes: number;
  /** One line for the GM's digest. */
  line: string;
}

/** How hard a node is to work, as the life skill level it suits: the land's own danger, so the best practice is
 *  far from home. */
export function worldGatherDifficulty(game: GameWorld, node: WorldGatherNode): number {
  const at = { x: Math.round(node.at.x), y: Math.round(node.at.y) };
  return Math.min(10, Math.max(1, worldRegionBand(game, at).low));
}

/** What a take gives: seeded by the game seed and the action counter, so a take is the same if asked again.
 *  `perks` are the worker's (gameLifeSkillPerks): quicker, and more often a rare find or a piece extra. */
export function worldGatherRoll(
  game: GameWorld,
  node: WorldGatherNode,
  counter: number,
  perks: { time: number; rare: number; extra: number } = { time: 1, rare: 0, extra: 0 },
): WorldGatherTake {
  const roll = worldGatherHash(game.seed, counter, Number(node.id.slice(1)) || 0, 7);
  const rare = roll > 0.9 - perks.rare;
  const extra = worldGatherHash(game.seed, counter, 13) < perks.extra ? 1 : 0;
  const count = rare ? 1 : 1 + Math.floor(worldGatherHash(game.seed, counter, 11) * 3) + extra;
  const item = rare ? node.rare : node.item;
  const verb = { herb: "gathered", ore: "mined", timber: "cut", salvage: "salvaged", fish: "caught" }[node.kind];
  return {
    item,
    count,
    rare,
    minutes: Math.round(WORLD_GATHER_MINUTES[node.kind] * perks.time),
    line: `${verb} ${count} × ${item}${rare ? " (a rare find)" : ""}`,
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

export type WorldCraftStation = "camp" | "town";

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
  /** How well it is made matters (crude to masterwork); materials such as planks and ingots are all alike. */
  graded?: true;
  /** What one piece does when it is used in a fight; `power` is the share of the target's health it heals or harms.
   *  Without it the item is as useful there as the Game Master says. */
  fight?: Pick<CombatItemEffect, "type" | "target" | "element"> & { power: number };
}

/** Outputs per art family, by recipe id. */
const OUTPUTS: Record<string, Record<string, string>> = {
  fantasy: {
    remedy: "Herbal remedy",
    tonic: "Potent tonic",
    ingot: "Iron ingot",
    planks: "Timber planks",
    kit: "Repair kit",
    torch: "Torches",
    cook: "Grilled fish",
  },
  wuxia: {
    remedy: "Herbal decoction",
    tonic: "Spirit elixir",
    ingot: "Iron ingot",
    planks: "Bamboo slats",
    kit: "Repair kit",
    torch: "Lantern candles",
    cook: "Steamed fish",
  },
  modern: {
    remedy: "Homemade salve",
    tonic: "Wild herb tea",
    ingot: "Copper wire spool",
    planks: "Lumber",
    kit: "Repair kit",
    torch: "Flares",
    cook: "Campfire fish",
  },
  jazz_age: {
    remedy: "Herbal remedy",
    tonic: "Strong tonic",
    ingot: "Copper wire spool",
    planks: "Lumber",
    kit: "Repair kit",
    torch: "Flares",
    cook: "Campfire fish",
  },
  wasteland: {
    remedy: "Weed poultice",
    tonic: "Seed broth",
    ingot: "Scrap plate",
    planks: "Boards",
    kit: "Repair kit",
    torch: "Rag torches",
    cook: "Smoked fish strips",
  },
  scifi: {
    remedy: "Med gel",
    tonic: "Stim shot",
    ingot: "Refined ore",
    planks: "Fibre panels",
    kit: "Repair kit",
    torch: "Glow sticks",
    cook: "Seared fillet",
  },
};

/** The recipes of a world's setting, named from its own gathered goods. */
export function worldRecipes(game: Pick<GameWorld, "kit">): WorldRecipe[] {
  const magic = worldHasMagic(game.kit);
  return everyRecipe(game).filter((recipe) => magic || recipe.skill !== "enchanting");
}
function everyRecipe(game: Pick<GameWorld, "kit">): WorldRecipe[] {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const y = YIELDS[family] ?? YIELDS.fantasy!;
  const o = OUTPUTS[family] ?? OUTPUTS.fantasy!;
  return [
    {
      id: "remedy",
      graded: true,
      fight: { type: "heal", target: "ally", power: 0.25 },
      skill: "medicine",
      difficulty: 1,
      station: "camp",
      inputs: [{ item: y.herb[0], count: 3 }],
      output: { item: o.remedy!, count: 1 },
      minutes: 30,
    },
    {
      id: "tonic",
      graded: true,
      fight: { type: "heal", target: "ally", power: 0.45 },
      skill: "medicine",
      difficulty: 4,
      station: "camp",
      inputs: [
        { item: y.herb[1], count: 1 },
        { item: y.herb[0], count: 2 },
      ],
      output: { item: o.tonic!, count: 1 },
      minutes: 45,
    },
    {
      id: "torch",
      skill: "tinkering",
      difficulty: 1,
      station: "camp",
      inputs: [{ item: y.timber[0], count: 2 }],
      output: { item: o.torch!, count: 3 },
      minutes: 20,
    },
    {
      id: "cook",
      graded: true,
      skill: "cooking",
      difficulty: 1,
      station: "camp",
      inputs: [{ item: y.fish[0], count: 2 }],
      output: { item: o.cook!, count: 2 },
      minutes: 30,
    },
    {
      id: "ingot",
      skill: "smithing",
      difficulty: 2,
      station: "town",
      inputs: [{ item: y.ore[0], count: 3 }],
      output: { item: o.ingot!, count: 1 },
      minutes: 60,
    },
    {
      id: "planks",
      skill: "woodworking",
      difficulty: 1,
      station: "town",
      inputs: [{ item: y.timber[0], count: 3 }],
      output: { item: o.planks!, count: 2 },
      minutes: 45,
    },
    {
      id: "kit",
      graded: true,
      skill: "tinkering",
      difficulty: 3,
      station: "town",
      inputs: [
        { item: y.salvage[0], count: 2 },
        { item: y.ore[0], count: 1 },
      ],
      output: { item: o.kit!, count: 1 },
      minutes: 50,
    },
  ];
}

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
const JOB_KIND_PAY: Record<string, number> = { herb: 1, fish: 1.2, timber: 1.2, salvage: 1.4, ore: 1.6 };

/** The gathering orders a settlement posts in a week (game day / 7). */
export function worldTownJobs(game: GameWorld, townId: string, day: number): WorldJob[] {
  const town = game.world.places.find((place) => place.id === townId);
  if (!town || town.rank === undefined) return [];
  const week = Math.floor(Math.max(0, day - 1) / 7);
  const near = worldGatherNodes(game).filter((node) => Math.hypot(node.at.x - town.at.x, node.at.y - town.at.y) <= 8);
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
  if (!town || town.rank === undefined) return null;
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  return {
    id: `work:${townId}:${day}`,
    town: townId,
    label: WORK_LABELS[family] ?? WORK_LABELS.fantasy!,
    hours: 8,
    rate: 1.5 + 0.25 * Math.min(4, town.rank),
  }; // days of food (loop panel r2: a space shift paid 13 days of rations)
}

// ── What gathered and made goods do (the owner 2026-12-18: "record the effect of what these things do (maybe a herb
// poisons someone when consumed raw but when made into a potion it heals)"). In a game without a ruleset its
// goods are plain items, so the effect is said in words the Game Master keeps to; a ruleset's own items say it
// with their `use` (Capability API 1.870 lets a ruleset's gathering and recipes be its items). ──

/** What each of a world's gathered and made goods does, by item name. */
export function worldGoodsEffects(game: GameWorld): Record<string, string> {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const y = YIELDS[family] ?? YIELDS.fantasy!;
  const o = OUTPUTS[family] ?? OUTPUTS.fantasy!;
  return {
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
    [o.kit!]: "mends one damaged piece of gear or a broken lock, cart wheel or device",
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
    const table = rulesetGatherTable(definition, habitat as Parameters<typeof rulesetGatherTable>[1], kind);
    if (table) return table;
  }
  return undefined;
}

/** What a setting's camp recipe of this id makes, by name ("Torches", "Grilled fish"). */
export function worldRecipeOutputName(game: GameWorld, id: string): string | undefined {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  return (OUTPUTS[family] ?? OUTPUTS.fantasy!)[id];
}
