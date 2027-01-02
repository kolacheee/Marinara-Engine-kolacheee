// The world compile: a pure function of the seed, the setting kit and the brief. It lays
// out the ground, the tree of places down to the settlements, each settlement's size, prosperity and
// tags, and the links between them with their travel times. The same inputs give the same world, byte
// for byte, on the server and in the browser. Every part draws from its own stream, keyed by a field
// path (`seed|places|<layer>`), so changing one part of the generator never reshuffles another; a
// change to what any stream draws is a new generator version, because a world pins the version it was
// made with.
import { worldCityQuarters } from "./real-cities.js";
import { mulberry32 } from "../tactical-combat/rng.js";
import type { WorldBrief, WorldBriefPlace, WorldEarth } from "../../schemas/world-brief.schema.js";
import { worldBriefDeepestLayer } from "../../schemas/world-brief.schema.js";
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { genreArtFamily, worldKitArtFamily, worldKitVariant } from "./art-family.js";
import {
  WORLD_EARTH_KM_PER_DAY,
  worldEarthDrainage,
  worldEarthFields,
  worldEarthGround,
  worldEarthSizeRank,
} from "./earth.js";
import type { WorldPlaceGood, WorldPlaceFoes } from "./edits.js";
import { worldEarthEraScale } from "./earth-history.js";
import { worldBriefDistances } from "./brief-distances.js";
import type { WorldPlaceHold } from "./hold-kinds.js";
import type { WorldLandFields, WorldResource, WorldRiver } from "./land.js";
import {
  WORLD_RESOURCE_TAG_WORDS,
  worldDrainage,
  worldLandPath,
  worldLandPull,
  worldPathLength,
  worldResources,
  worldRoadFords,
  worldStepCost,
} from "./land.js";

export const WORLD_GENERATOR_VERSION = 13;
/** The generator versions this Engine makes again from a recipe exactly as they were made: 13 lays a
 *  world of islands out as islands, its settlements shared out among them (worldOfIslands), 12 joins the ports
 *  of each sea by lanes (worldSeaLanes), 11 names places in the setting's sound; 10 keeps a
 *  built-up setting's city to the settlements, with open ground between (worldUrbanize), 9 grows the
 *  world's history out of its land (the oldest towns on the best sites, growth on harbours, roads and ore,
 *  lost places that failed for a reason: history-land.ts; the map is 8's), 8 lays the
 *  roads along the land (round the ranges, through the passes, over the rivers where they must, joining into
 *  trunk roads: worldLandPath), 7 runs rivers
 *  down the shaped ground and marks the resources settlements grow around (harbours, passes, ore, salt,
 *  timber, fishing waters, rich river soil, falls, fords), drawing settlements to them (land.ts), 6 shapes the
 *  ground as land is made (plates and mountain ranges, seas and lakes, winds and rain shadows, ground by
 *  role: compileShapedGround), 5 puts
 *  settlements where people settle (by water, on good ground, the biggest on the best sites, spaced as
 *  market towns are) and gives them tags their ground fits (no port without water), 4 keeps fields
 *  and suburbs to small rings around the settlements (worldCultivate), 3 sets each
 *  town lot a cell back from its street with a path from its door out to it, 2 adds sites (caves, ruins,
 *  crypts a few steps out of the settlements; design-game-overworld-sites.md), 1 has none. A recipe of a
 *  version it reads stays editable and sharable as a recipe. */
export const WORLD_GENERATOR_VERSIONS_READ: readonly number[] = Object.freeze([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13,
]);
export function worldGeneratorReads(version: unknown): boolean {
  return typeof version === "number" && WORLD_GENERATOR_VERSIONS_READ.includes(version);
}

export const WORLD_PROSPERITIES = Object.freeze(["struggling", "modest", "thriving"] as const);
export type WorldProsperity = (typeof WORLD_PROSPERITIES)[number];

export interface WorldPlace {
  id: string;
  name: string;
  /** The kit layer it is in, and how deep that layer is (0 is outermost). */
  layer: string;
  depth: number;
  parentId: string | null;
  /** A ground cell, for every place compiled with a position. */
  at: { x: number; y: number };
  /** The kit culture its people mostly are. */
  culture: string;
  /** Settlements only: the kit size id and its rank on the ladder (0 is smallest). */
  size?: string;
  rank?: number;
  prosperity?: WorldProsperity;
  /** A settlement nobody lives in any more, from the world's first day. */
  abandoned?: true;
  tags: string[];
  note?: string;
  lore?: string[];
  /** What it sells, as its maker listed it. */
  sells?: WorldPlaceGood[];
  /** Who its maker says holds it, for the rooms the Engine draws there. */
  foes?: WorldPlaceFoes;
  /** True for a place the brief named; false for one the compile drew. */
  named: boolean;
  /** The names it went by before a hand edit renamed it, still read as it. */
  aliases?: string[];
  /** A place added by hand, in the world's edit layer, rather than compiled. */
  byHand?: true;
  /** A place kept when its world was grown again (reroll.ts): the seed and id its town, rooms and people are still
   *  drawn from, so it stays the place it was. */
  drawn?: { seed: number; id: string };
  /** A dungeon the story put on the map (story-dungeons.ts), and what it was said to be. */
  dungeon?: { kind?: string; set?: string };
  /** It lies underground (holds.ts): whose it is and how it looks. */
  hold?: WorldPlaceHold;
}

export interface WorldLink {
  from: string;
  to: string;
  /** The kit travel way that makes the trip. */
  way: string;
  /** The trip's length in the kit's days. */
  days: number;
  /** Generator 8: the cells a way over land runs along, from `from` to `to` (y * width + x), laid along the
   *  land rather than straight. */
  path?: number[];
  /** A sea lane: the cells of water a ship sails over between two ports, from `from` to `to`. */
  sea?: number[];
}

export interface CompiledWorld {
  generatorVersion: number;
  seed: number;
  width: number;
  height: number;
  /** The kit terrain ids, and the ground as one character per cell (an index into them, base 36). */
  terrain: string[];
  ground: string;
  places: WorldPlace[];
  links: WorldLink[];
  /** Where the party starts: a settlement, or the place inside one the brief starts it in. */
  startId: string;
  /** Generator 7: the rivers, each from its source to where it ends (cells, y * width + x). */
  rivers?: WorldRiver[];
  /** Generator 7: the resources settlements grow around, and the fords where the ways cross rivers. */
  resources?: WorldResource[];
}

export interface WorldCompileInput {
  seed: number;
  kit: WorldKit;
  brief?: WorldBrief | null;
  /** Strict grounding: the brief's places and no more than the tree needs to hold them (a player
   *  who wants nothing invented beside their lore). Otherwise the scale fills the world around them. */
  strict?: boolean;
  /** The generator version to make it as (a recipe's own); the latest when left out. */
  generatorVersion?: number;
}

// Field-path streams

function fnv1a(text: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

/** A random stream of its own for one part of the world, keyed by the seed and a field path. */
export function worldStream(seed: number, ...path: Array<string | number>): () => number {
  return mulberry32(fnv1a(`${seed >>> 0}|${path.join("|")}`));
}

/** The seed and id a place's town, rooms and people are drawn from: its own, or those it was kept with. */
export function worldPlaceDraw(
  game: { seed: number; world: Pick<CompiledWorld, "places"> },
  placeId: string,
): { seed: number; id: string } {
  return game.world.places.find((place) => place.id === placeId)?.drawn ?? { seed: game.seed, id: placeId };
}

const pick = <T>(items: readonly T[], random: () => number): T => items[Math.floor(random() * items.length)]!;
const between = (low: number, high: number, random: () => number) => low + Math.floor(random() * (high - low + 1));

// Scale

/** Each scale's map, in cells across and down. */
export const WORLD_GROUND_SIZE = {
  site: [24, 16],
  town: [32, 24],
  region: [48, 32],
  realm: [64, 44],
  world: [96, 64],
  sector: [48, 32],
} as const;
/** How many settlements a world of each scale has, at least and at most. */
export const WORLD_SETTLEMENTS = {
  site: [1, 1],
  town: [1, 4],
  region: [8, 14],
  realm: [20, 36],
  world: [48, 80],
  sector: [24, 40],
} as const;
/** The days one ground cell takes at walking pace (speed 1). */
export const WORLD_DAYS_PER_CELL = {
  site: 1 / 96,
  town: 1 / 24,
  region: 1 / 4,
  realm: 1 / 2,
  world: 1,
  sector: 2,
} as const;

// The ground

function valueNoise(seed: number, label: string, width: number, height: number): Float64Array {
  const out = new Float64Array(width * height);
  let amplitude = 1;
  let total = 0;
  for (let octave = 0; octave < 4; octave++) {
    const step = Math.max(2, Math.round(Math.max(width, height) / (3 * 2 ** octave)));
    const columns = Math.ceil(width / step) + 2;
    const rows = Math.ceil(height / step) + 2;
    const random = worldStream(seed, "ground", label, octave);
    const lattice = Array.from({ length: columns * rows }, () => random());
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const gx = x / step;
        const gy = y / step;
        const x0 = Math.floor(gx);
        const y0 = Math.floor(gy);
        const fx = gx - x0;
        const fy = gy - y0;
        const sx = fx * fx * (3 - 2 * fx);
        const sy = fy * fy * (3 - 2 * fy);
        const corner = y0 * columns + x0;
        const top = lattice[corner]! * (1 - sx) + lattice[corner + 1]! * sx;
        const bottom = lattice[corner + columns]! * (1 - sx) + lattice[corner + columns + 1]! * sx;
        out[y * width + x] = out[y * width + x]! + (top * (1 - sy) + bottom * sy) * amplitude;
      }
    }
    total += amplitude;
    amplitude /= 2;
  }
  for (let index = 0; index < out.length; index++) out[index]! /= total;
  return out;
}

/** Cells sorted by a value, lowest first, ties by position, so the order never depends on the engine. */
const byValue = (values: Float64Array, cells: number[]) =>
  [...cells].sort((left, right) => values[left]! - values[right]! || left - right);

/** Splits cells among classes by share: in order of a value, so each class is one stretch of it. */
function shareOut(
  cells: number[],
  values: Float64Array,
  classes: Array<{ index: number; share: number }>,
  out: Uint8Array,
) {
  if (classes.length === 0 || cells.length === 0) return;
  const sorted = byValue(values, cells);
  const total = classes.reduce((sum, entry) => sum + entry.share, 0);
  let start = 0;
  let running = 0;
  classes.forEach((entry, position) => {
    running += entry.share;
    const end = position === classes.length - 1 ? sorted.length : Math.round((running / total) * sorted.length);
    for (let index = start; index < end; index++) out[sorted[index]!] = entry.index;
    start = end;
  });
}

/** The kit's ground classes, in the order a world's ground indexes them: one open class when the kit
 *  names none. */
export function worldTerrainEntries(kit: WorldKit) {
  return kit.terrain ?? [{ id: kit.layers[0]!.id, label: kit.layers[0]!.label, kind: "open" as const, share: 1 }];
}

/** Ground the real Earth has that a setting's palette may lack (owner 2026-11-07: the Sahara showed as
 *  grassland in a fantasy setting): each added, with no share of its own, when the kit has none like it,
 *  so the Earth seed lays it only where the real land is that and the kit's own ground is too far from it
 *  (worldEarthGround takes the nearest class to the real climate). A dead world (wasteland, dead forest)
 *  grows no jungle or forest. Drawn worlds never use them. */
const EARTH_CLIMATE_GROUND: ReadonlyArray<{ id: string; label: string; has: RegExp; lush?: true }> = [
  { id: "desert", label: "Desert", has: /desert|dune|sand/ },
  { id: "scrubland", label: "Scrubland", has: /scrub|brush|heath|badland/ },
  { id: "jungle", label: "Jungle", has: /jungle|rainforest|tropic/, lush: true },
  { id: "snowfields", label: "Snowfields", has: /snow|tundra|\bice\b|glacier|frost/ },
  { id: "marsh", label: "Marsh", has: /marsh|swamp|bog|\bfen|wetland/ },
  { id: "hills", label: "Hills", has: /hill|highland|moor|upland/ },
];

/** The kit's ground classes and the Earth's own it lacks (EARTH_CLIMATE_GROUND), for an Earth world. */
export function worldEarthTerrain(kit: WorldKit) {
  const own = worldTerrainEntries(kit);
  const dead = own.some((entry) => /waste|blight|ash|dead/.test(entry.id));
  const extra = EARTH_CLIMATE_GROUND.filter(
    (each) =>
      !own.some((entry) => each.has.test(entry.id)) &&
      !own.some((entry) => entry.id === each.id) &&
      !(each.lush && dead),
  ).map((each) => ({ id: each.id, label: each.label, kind: "open" as const, share: 0 }));
  return [...own, ...extra];
}

function compileGround(seed: number, kit: WorldKit, width: number, height: number) {
  const terrain = worldTerrainEntries(kit);
  const elevation = valueNoise(seed, "elevation", width, height);
  const moisture = valueNoise(seed, "moisture", width, height);
  const classes = terrain.map((entry, index) => ({ index, share: entry.share, kind: entry.kind }));
  const total = classes.reduce((sum, entry) => sum + entry.share, 0);
  const shareOf = (kind: string) =>
    classes.filter((entry) => entry.kind === kind).reduce((sum, entry) => sum + entry.share, 0);
  const all = Array.from({ length: width * height }, (_, index) => index);
  const sorted = byValue(elevation, all);
  const waterCount = Math.round((shareOf("water") / total) * sorted.length);
  const barrierCount = Math.round((shareOf("barrier") / total) * sorted.length);
  const kinds = new Uint8Array(width * height);
  // Low ground is water, high ground is the barrier, and the rest is open, split by how wet it is.
  shareOut(
    sorted.slice(0, waterCount),
    moisture,
    classes.filter((entry) => entry.kind === "water"),
    kinds,
  );
  shareOut(
    sorted.slice(sorted.length - barrierCount),
    moisture,
    classes.filter((entry) => entry.kind === "barrier"),
    kinds,
  );
  shareOut(
    sorted.slice(waterCount, sorted.length - barrierCount),
    moisture,
    classes.filter((entry) => entry.kind === "open"),
    kinds,
  );
  return { terrain, kinds };
}

// ── Shaped ground (generator 6): plates, ranges, winds and biomes ──

/** How many crustal plates a map of each scale is cut into. */
const PLATES = { site: 3, town: 3, region: 5, realm: 7, world: 11, sector: 6 } as const;

/** Where an open ground class sits from driest to wettest, read from its id; unknown words sit mid-way. */
function wetness(id: string): number {
  const order: Array<[RegExp, number]> = [
    [/desert|dune|sand/, 0],
    [/waste|blight|ash|crater|dead|ruin|rubble/, 1],
    [/scrub|brush|heath|badland/, 2],
    [/prairie|plain|steppe|savanna/, 3],
    [/grass|meadow|pasture/, 4],
    [/farm|field|orchard|vineyard|suburb|residential|village|padd|rice/, 5],
    [/autumn|maple|birch/, 6],
    [/forest|wood|grove|taiga|conifer|pine|spruce|boreal|firs?\b/, 6.5],
    [/bamboo/, 7],
    [/jungle|rainforest|tropic/, 8],
  ];
  return order.find(([words]) => words.test(id))?.[1] ?? 4.5;
}

const ISLANDS =
  /\b(?:archipelagos?|(?:two|three|four|five|six|seven|eight|nine|ten|many|several|few|scattered|hundred|thousand|chain of|string of|ring of)(?: [\w'-]+){0,2} (?:islands?|isles?|islets?)|(?:islands?|isles?) (?:kingdoms?|settlements?|villages?|towns?|chains?|realms?|nations?|peoples?)|between the (?:islands|isles)|(?:islands|isles) (?:of|and|in)\b)/iu;
/** Whether this world is one of islands in the sea: a pirate setting, or a premise or places that tell of more than one
 *  island. "Two island settlements with sea between them" was one stretch of land with lakes (Sonnet builder playtest,
 *  2027-01-02). */
export function worldOfIslands(
  kit: Pick<WorldKit, "variant" | "terrain">,
  brief: Pick<WorldBrief, "premise" | "places"> | null | undefined,
): boolean {
  if (!kit.terrain?.some((entry) => entry.kind === "water")) return false;
  if (kit.variant === "pirate") return true;
  if (!brief) return false;
  const own = brief.places.filter((place) =>
    /\b(?:islands?|isles?|islets?)\b/iu.test(`${place.name} ${place.note ?? ""}`),
  );
  return own.length > 1 || ISLANDS.test(brief.premise);
}
/** How many islands a map of each scale has, and the least of it that is sea. */
const ISLAND_COUNT = { site: 2, town: 3, region: 5, realm: 7, world: 11, sector: 5 } as const;
const ISLAND_SEA = 0.6;
/** High in the middle of each island and low between them, whatever the noise does to their shores. */
function islandHeights(seed: number, scale: WorldKit["scale"], width: number, height: number): Float64Array {
  const random = worldStream(seed, "ground", "islands");
  const middles: Array<{ x: number; y: number; r: number }> = [];
  const size = Math.sqrt((width * height) / ISLAND_COUNT[scale]);
  while (middles.length < ISLAND_COUNT[scale]) {
    let best = { x: width / 2, y: height / 2 };
    let clear = -1;
    for (let attempt = 0; attempt < 24; attempt++) {
      const at = { x: width * (0.16 + random() * 0.68), y: height * (0.18 + random() * 0.64) };
      const near = Math.min(Infinity, ...middles.map((each) => Math.hypot(each.x - at.x, each.y - at.y)));
      if (near > clear) [best, clear] = [at, near];
    }
    middles.push({ ...best, r: size * (0.42 + random() * 0.24) });
  }
  const shore = valueNoise(seed, "island-shores", width, height);
  return Float64Array.from({ length: width * height }, (_, cell) => {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    const [first, second] = middles
      .map((each) => 1 - Math.hypot(x - each.x, y - each.y) / each.r)
      .sort((a, b) => b - a);
    // the strait between two of them, and open sea along the map's edge
    const strait = Math.max(0, 0.35 - (first! - (second ?? -Infinity))) * 1.6;
    const edge = Math.max(0, 2 - Math.min(x, y, width - 1 - x, height - 1 - y)) * 0.35;
    return first! + (shore[cell]! - 0.5) * 0.5 - strait - edge;
  });
}
/** The stretches of land of a map, numbered; water is -1. */
function landStretches(isWater: Uint8Array, width: number): Int32Array {
  const out = new Int32Array(isWater.length).fill(-1);
  let count = 0;
  for (let start = 0; start < isWater.length; start++) {
    if (isWater[start] || out[start] !== -1) continue;
    const part = [start];
    out[start] = count;
    for (const at of part)
      for (const next of [at % width ? at - 1 : -1, (at + 1) % width ? at + 1 : -1, at - width, at + width])
        if (next >= 0 && next < isWater.length && !isWater[next] && out[next] === -1) {
          out[next] = count;
          part.push(next);
        }
    count++;
  }
  return out;
}

/**
 * The ground as land is made: the map is cut into a few crustal plates, each continental (high) or oceanic
 * (low), drifting their own way; where two meet head on the land is pushed up into a range along the seam,
 * with gaps where the noise dips (passes). The kit's shares still decide how much is water and how much is
 * mountain, so water fills the oceanic plates and basins and the mountains are the ranges. Wet air blows
 * in off the water on the prevailing wind (westerlies, or the trade winds and polar easterlies by latitude
 * on a whole world), drops its rain as it climbs and leaves a dry shadow behind each range. Open ground is
 * then laid by role: hills on the high ground below the ranges, marshes on wet low ground by the water,
 * snow where it is cold, and the rest from dry to wet (desert, scrub, plains, grass, fields, forest,
 * jungle), so forests take the windward slopes and the dry country lies in the lee.
 */
function compileShapedGround(seed: number, kit: WorldKit, width: number, height: number, islands = false) {
  const terrain = worldTerrainEntries(kit);
  const count = width * height;
  const all = Array.from({ length: count }, (_, index) => index);
  const random = worldStream(seed, "ground", "plates");
  const total = terrain.reduce((sum, entry) => sum + entry.share, 0);
  const waterShare =
    terrain.filter((entry) => entry.kind === "water").reduce((sum, entry) => sum + entry.share, 0) / total;

  // Plates: a centre, a drift, and continental or oceanic; at least one of each where there is water.
  const plateCount = PLATES[kit.scale];
  const plates = Array.from({ length: plateCount }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const speed = 0.5 + random() * 0.5;
    return {
      x: random() * width,
      y: random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      land: index === 0 || (index === 1 && waterShare > 0) ? index === 0 : random() > waterShare * 1.1,
    };
  });
  const warp = valueNoise(seed, "plate-warp", width, height);
  const plateOf = new Uint8Array(count);
  for (const cell of all) {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    let best = 0;
    let bestDistance = Infinity;
    plates.forEach((plate, index) => {
      // Ragged seams: the noise bends each plate's reach by up to a fifth of the map.
      const d =
        Math.hypot(x - plate.x, y - plate.y) +
        (warp[cell]! - 0.5) * 0.4 * Math.max(width, height) * ((index % 2) * 2 - 1);
      if (d < bestDistance) {
        best = index;
        bestDistance = d;
      }
    });
    plateOf[cell] = best;
  }
  // Seams that close (the plates drive into each other) push up ranges; the push is how hard they meet.
  const push = new Float64Array(count);
  const seam: number[] = [];
  for (const cell of all) {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    const a = plates[plateOf[cell]!]!;
    for (const [dx, dy] of [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ] as const) {
      const [nx, ny] = [x + dx, y + dy];
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const other = plateOf[ny * width + nx]!;
      if (other === plateOf[cell]) continue;
      const b = plates[other]!;
      const [nxv, nyv] = [b.x - a.x, b.y - a.y];
      const length = Math.hypot(nxv, nyv) || 1;
      const closing = ((a.vx - b.vx) * nxv + (a.vy - b.vy) * nyv) / length;
      if (closing > push[cell]!) push[cell] = closing;
    }
    if (push[cell]! > 0) seam.push(cell);
  }
  // Uplift falls off with distance from the seam (breadth grows with the map, and swells and narrows along
  // it); where the passes noise dips, the range sinks into a gap.
  const passes = valueNoise(seed, "passes", width, height);
  const breadth = Math.max(1.5, Math.max(width, height) / 28);
  const uplift = new Float64Array(count);
  for (const cell of all) {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    let lift = 0;
    for (const at of seam) {
      const d = Math.hypot(x - (at % width), y - Math.floor(at / width));
      if (d > breadth * 3) continue;
      lift = Math.max(lift, push[at]! * Math.exp(-((d / (breadth * (0.5 + passes[at]!))) ** 2)));
    }
    uplift[cell] = lift;
  }
  // Continental plates stand high and oceanic ones low, eased into each other as shelves.
  const base = new Float64Array(count);
  const reach = Math.max(1, Math.round(Math.max(width, height) / 20));
  for (const cell of all) {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    let sum = 0;
    let n = 0;
    for (let dy = -reach; dy <= reach; dy++)
      for (let dx = -reach; dx <= reach; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        sum += plates[plateOf[ny * width + nx]!]!.land ? 1 : 0;
        n++;
      }
    base[cell] = sum / n;
  }
  const rough = valueNoise(seed, "elevation", width, height);
  const elevation = new Float64Array(count);
  for (const cell of all)
    elevation[cell] = base[cell]! * 0.55 + rough[cell]! * 0.45 + uplift[cell]! * (0.15 + 0.85 * passes[cell]!) * 0.9;

  if (islands) {
    const isle = islandHeights(seed, kit.scale, width, height);
    for (const cell of all) elevation[cell] = Math.max(0, 0.5 + isle[cell]! * 0.5) + elevation[cell]! * 0.12;
  }
  const sorted = byValue(elevation, all);
  const shareOfKind = (kind: string) =>
    terrain.filter((entry) => entry.kind === kind).reduce((sum, entry) => sum + entry.share, 0);
  const sea = shareOfKind("water") / total;
  const waterCount = Math.round((islands ? Math.max(ISLAND_SEA, sea) : sea) * count);
  const barrierCount = Math.round(
    islands
      ? (shareOfKind("barrier") / Math.max(1e-6, total - shareOfKind("water"))) * (count - waterCount)
      : (shareOfKind("barrier") / total) * count,
  );
  const isWater = new Uint8Array(count);
  for (const cell of sorted.slice(0, waterCount)) isWater[cell] = 1;
  const isBarrier = new Uint8Array(count);
  for (const cell of sorted.slice(count - barrierCount)) isBarrier[cell] = 1;

  // Winds: from the west on a region or realm (veering by the seed); on a whole world, by latitude.
  const veer = (random() - 0.5) * 0.8;
  const windAt = (y: number): [number, number] => {
    if (kit.scale !== "world") return [Math.cos(veer), Math.sin(veer)];
    const latitude = Math.abs((y / (height - 1)) * 140 - 70);
    const toward = latitude < 30 || latitude >= 60 ? -1 : 1;
    return [toward, 0];
  };
  // Moisture carried on the wind: full over water, rained out as the air climbs, a little lost each step.
  let carried = new Float64Array(count).fill(0.5);
  const rain = new Float64Array(count);
  const sample = (field: Float64Array, x: number, y: number) => {
    const cx = Math.min(width - 1, Math.max(0, x));
    const cy = Math.min(height - 1, Math.max(0, y));
    const [x0, y0] = [Math.floor(cx), Math.floor(cy)];
    const [x1, y1] = [Math.min(width - 1, x0 + 1), Math.min(height - 1, y0 + 1)];
    const [fx, fy] = [cx - x0, cy - y0];
    // Read in place: this runs for every cell of every wind step, and a helper made here each time cost half the compile.
    const [top, bottom] = [y0 * width, y1 * width];
    return (
      (field[top + x0]! * (1 - fx) + field[top + x1]! * fx) * (1 - fy) +
      (field[bottom + x0]! * (1 - fx) + field[bottom + x1]! * fx) * fy
    );
  };
  const steps = Math.max(width, height);
  for (let step = 0; step < steps; step++) {
    const next = new Float64Array(count);
    for (const cell of all) {
      if (isWater[cell]) {
        next[cell] = 1;
        continue;
      }
      const [x, y] = [cell % width, Math.floor(cell / width)];
      const [wx, wy] = windAt(y);
      const upwind = sample(carried, x - wx, y - wy);
      const climb = Math.max(0, elevation[cell]! - sample(elevation, x - wx, y - wy));
      const fall = Math.min(upwind, upwind * (0.04 + climb * 6 + (isBarrier[cell] ? 0.25 : 0)));
      next[cell] = upwind - fall;
      if (step === steps - 1) rain[cell] = fall;
    }
    carried = next;
  }
  const wobble = valueNoise(seed, "moisture", width, height);
  const moisture = new Float64Array(count);
  {
    // Rain smoothed over a couple of cells, so a shore that takes the first rain is not a band of its own.
    const raw = new Float64Array(count);
    for (const cell of all) raw[cell] = carried[cell]! * 0.55 + rain[cell]! * 2.5;
    for (const cell of all) {
      const [x, y] = [cell % width, Math.floor(cell / width)];
      let sum = 0;
      let n = 0;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= width || ny >= height || isWater[ny * width + nx]) continue;
          sum += raw[ny * width + nx]!;
          n++;
        }
      moisture[cell] = (n ? sum / n : raw[cell]!) + wobble[cell]! * 0.6;
    }
  }
  // Patches: what breaks the hills and marshes into pieces rather than a band round every range and shore.
  // (Ranked to an even spread from 0 to 1: value noise bunches round the middle, too weak to break a band.)
  const patches = new Float64Array(count);
  {
    const raw = valueNoise(seed, "patches", width, height);
    byValue(raw, all).forEach((cell, rank) => (patches[cell] = rank / (count - 1)));
  }
  // Cold: up the mountains, and toward the poles on a whole world.
  const cold = new Float64Array(count);
  for (const cell of all) {
    const y = Math.floor(cell / width);
    const latitude = kit.scale === "world" ? Math.abs((y / (height - 1)) * 140 - 70) / 70 : 0.3;
    cold[cell] = latitude * 0.7 + elevation[cell]! * 0.6 + wobble[cell]! * 0.1;
  }

  const kinds = new Uint8Array(count);
  // Water: lakes in the small closed bodies, seas in the big ones.
  const waterCells = all.filter((cell) => isWater[cell]);
  const body = new Float64Array(count);
  {
    const seen = new Uint8Array(count);
    for (const start of waterCells) {
      if (seen[start]) continue;
      const part = [start];
      seen[start] = 1;
      for (let i = 0; i < part.length; i++) {
        const [x, y] = [part[i]! % width, Math.floor(part[i]! / width)];
        for (const [dx, dy] of [
          [1, 0],
          [0, 1],
          [-1, 0],
          [0, -1],
        ] as const) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const at = ny * width + nx;
          if (isWater[at] && !seen[at]) {
            seen[at] = 1;
            part.push(at);
          }
        }
      }
      for (const cell of part) body[cell] = part.length + rough[cell]! * 0.5;
    }
  }
  const lakeWords = /lake|pond|river|loch|lagoon|canal|toxic/;
  const waterClasses = terrain
    .map((entry, index) => ({ index, share: entry.share, kind: entry.kind, lake: lakeWords.test(entry.id) }))
    .filter((entry) => entry.kind === "water")
    .sort((a, b) => Number(b.lake) - Number(a.lake) || a.index - b.index);
  shareOut(waterCells, body, waterClasses, kinds);
  shareOut(
    all.filter((cell) => isBarrier[cell]),
    moisture,
    terrain
      .map((entry, index) => ({ index, share: entry.share, kind: entry.kind }))
      .filter((entry) => entry.kind === "barrier"),
    kinds,
  );
  // Open ground by role.
  let open = all.filter((cell) => !isWater[cell] && !isBarrier[cell]);
  const openClasses = terrain.map((entry, index) => ({ ...entry, index })).filter((entry) => entry.kind === "open");
  const take = (test: RegExp, value: (cell: number) => number) => {
    const chosen = openClasses.filter((entry) => test.test(entry.id));
    if (!chosen.length) return;
    const want = Math.round((chosen.reduce((sum, entry) => sum + entry.share, 0) / total) * count);
    const values = new Float64Array(count);
    for (const cell of open) values[cell] = -value(cell);
    const ranked = byValue(values, open).slice(0, Math.min(want, open.length));
    const picked = new Set(ranked);
    shareOut(
      ranked,
      moisture,
      chosen.map((entry) => ({ index: entry.index, share: entry.share })),
      kinds,
    );
    open = open.filter((cell) => !picked.has(cell));
    for (const entry of chosen) openClasses.splice(openClasses.indexOf(entry), 1);
  };
  const nearWater = (cell: number) => {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx >= 0 && ny >= 0 && nx < width && ny < height && isWater[ny * width + nx]) return 1;
      }
    return 0;
  };
  take(/hill|highland|moor|upland/, (cell) => elevation[cell]! + patches[cell]! * 0.4);
  take(/snow|tundra|\bice\b|glacier|frost/, (cell) => cold[cell]!);
  take(
    /marsh|swamp|bog|\bfen|wetland/,
    (cell) => moisture[cell]! * 0.2 + nearWater(cell) * 0.25 - elevation[cell]! * 0.3 + (1 - patches[cell]!),
  );
  shareOut(
    open,
    moisture,
    openClasses
      .sort((a, b) => wetness(a.id) - wetness(b.id) || a.index - b.index)
      .map((entry) => ({ index: entry.index, share: entry.share })),
    kinds,
  );
  return { terrain, kinds, land: { elevation, moisture, uplift, isWater, isBarrier } };
}

// ── Cultivated ground (generator 4) ──

/** Which kit terrains are worked ground: fields (farmland, paddies) or suburbs. By the words in the id,
 *  in step with the look the overworld gives it (worldTerrainLook; the overworld regression checks they
 *  agree): an id that reads as another look first is neither. */
export function worldCultivatedTerrain(terrain: { id: string; kind: string }): "fields" | "suburb" | null {
  if (terrain.kind !== "open") return null;
  const words: Array<[RegExp, "fields" | "suburb" | null]> = [
    [/nebula|asteroid|debris|belt|space|void|vacuum|orbit|dead|bamboo/, null],
    [/padd|rice/, "fields"],
    [/ruin|rubble|waste|blight|ash|slum|shanty|industr|factory|dock/, null],
    [/suburb|residential|village/, "suburb"],
    [/sprawl|city|urban|core|downtown|corporate|district/, null],
    [/farm|field|orchard|vineyard|pasture/, "fields"],
  ];
  return words.find(([pattern]) => pattern.test(terrain.id))?.[1] ?? null;
}

/** How far fields and suburbs reach from a settlement, by its tier (0 a hamlet to 3 a city), in cells. */
const FIELDS_REACH = [0.8, 1.3, 1.8, 2.5];
const SUBURB_REACH = [0, 0, 1, 1.5];

/**
 * Fields and suburbs kept to the settlements (user, 2026-11-06: "this is overworld, so farm should be
 * small and suburbs even smaller, and condensed around settlements"): every cell of a worked terrain away
 * from them becomes the wild open ground most common around it, then each settlement gets a ragged ring of
 * fields, and a town or city a tighter ring of suburbs inside it, on open ground only.
 */
function worldCultivate(
  seed: number,
  terrain: Array<{ id: string; kind: string; share: number }>,
  kinds: Uint8Array,
  width: number,
  height: number,
  settlements: Array<{ cell: number; tier: number; reach?: { fields: number; suburb: number } }>,
) {
  const worked = terrain.map((entry) => worldCultivatedTerrain(entry));
  const biggest = (kind: "fields" | "suburb") =>
    terrain
      .map((entry, index) => ({ index, share: entry.share }))
      .filter(({ index }) => worked[index] === kind)
      .sort((a, b) => b.share - a.share || a.index - b.index)[0]?.index;
  const [fields, suburb] = [biggest("fields"), biggest("suburb")];
  if (fields === undefined && suburb === undefined) return;
  const wild = terrain
    .map((entry, index) => ({ index, share: entry.share }))
    .filter(({ index }) => terrain[index]!.kind === "open" && worked[index] === null)
    .sort((a, b) => b.share - a.share || a.index - b.index);
  if (wild.length === 0) return;
  const before = Uint8Array.from(kinds);
  for (let cell = 0; cell < kinds.length; cell++) {
    if (worked[before[cell]!] === null) continue;
    const [x, y] = [cell % width, Math.floor(cell / width)];
    const count = new Map<number, number>();
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const near = before[ny * width + nx]!;
        if (terrain[near]!.kind === "open" && worked[near] === null) count.set(near, (count.get(near) ?? 0) + 1);
      }
    const best = [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
    kinds[cell] = best ? best[0] : wild[0]!.index;
  }
  const noise = valueNoise(seed, "cultivated", width, height);
  const lay = (
    index: number | undefined,
    kind: "fields" | "suburb",
    reach: (tier: number) => number,
    grain: number,
  ) => {
    if (index === undefined) return;
    for (const { cell, tier, reach: real } of settlements) {
      // A real city (the Earth seed) reaches as far as it really does, when that is further.
      const far = Math.max(reach(tier), real?.[kind] ?? 0);
      if (far <= 0) continue;
      const [cx, cy] = [cell % width, Math.floor(cell / width)];
      const span = Math.ceil(far);
      for (let dy = -span; dy <= span; dy++)
        for (let dx = -span; dx <= span; dx++) {
          const [x, y] = [cx + dx, cy + dy];
          if (x < 0 || y < 0 || x >= width || y >= height) continue;
          const at = y * width + x;
          if (at === cell || terrain[kinds[at]!]!.kind !== "open") continue;
          // Ragged: the ring's edge moves in and out with the noise, by up to `grain` cells. A real city
          // wider than a few cells keeps its parks and woods (where the noise is lowest).
          const inside = Math.hypot(dx, dy);
          if (far > 3 && inside > 1.5 && noise[at]! < 0.33) continue;
          if (inside <= far + (noise[at]! - 0.5) * 2 * grain) kinds[at] = index;
        }
    }
  };
  lay(fields, "fields", (tier) => FIELDS_REACH[tier] ?? 1, 0.6);
  lay(suburb, "suburb", (tier) => SUBURB_REACH[tier] ?? 0, 0.4);
}

/** A built-up terrain's part in a city (open ground only): its core, the sprawl around it, the slums at its
 *  edge, or its industry. */
export function worldUrbanTerrain(terrain: {
  id: string;
  kind: string;
}): "core" | "sprawl" | "slums" | "industry" | null {
  if (terrain.kind !== "open") return null;
  const words: Array<[RegExp, "core" | "sprawl" | "slums" | "industry"]> = [
    [/slum|shanty|favela|squat/, "slums"],
    [/industr|factory|factories|dock|refiner|foundr|mill/, "industry"],
    [/core|downtown|corporate|arcolog|financial/, "core"],
    [/sprawl|city|urban|district|metro/, "sprawl"],
  ];
  return words.find(([pattern]) => pattern.test(terrain.id))?.[1] ?? null;
}

/** How far a city's parts reach from a settlement, by its tier (0 a hamlet to 3 a city), in cells. */
const SPRAWL_REACH = [1, 1.8, 2.8, 4];
const CORE_REACH = [0, 0, 0.9, 1.6];
const SLUMS_BAND = [0.8, 1, 1.3, 1.6];

/**
 * A city kept to its settlements (user, 2026-11-07, on the cyberpunk map wall to wall with city: "what's
 * going on with the sci-fi world???"): in a setting whose open ground is mostly built-up, every built-up
 * cell becomes the open ground most common around it (the badlands between the cities), then each settlement
 * gets a ragged sprawl, slums in a broken band round its edge, industry by the water and in patches, and a
 * town or city a core at its heart. A setting with no open ground but its city keeps the map as it was.
 */
/**
 * Generator 10: a setting's ruins where the old world's towns and roads stood, not scattered by weight.
 * The same share of the ground stays ruins, but laid by what was there: the bones of the old towns the
 * living ones are built on, the old highways' verges, and a few dead cities, each on a river or a shore
 * where cities stand, away from today's settlements. The rest of the ground it held becomes the open
 * ground around it.
 */
function worldRuinsLaid(
  seed: number,
  terrain: Array<{ id: string; kind: string }>,
  kinds: Uint8Array,
  width: number,
  height: number,
  settlements: Array<{ cell: number; tier: number }>,
  highways: number[][],
  rivers: ReadonlySet<number>,
) {
  const ruin = terrain.findIndex((entry) => entry.kind === "open" && /\bruin/i.test(entry.id));
  if (ruin < 0) return;
  const total = kinds.reduce((sum, kind) => sum + (kind === ruin ? 1 : 0), 0);
  if (!total) return;
  const isOpen = (at: number) => terrain[kinds[at]!]!.kind === "open";
  const plain = terrain
    .map((entry, index) => ({
      index,
      cells: entry.kind === "open" && index !== ruin ? kinds.filter((kind) => kind === index).length : -1,
    }))
    .sort((a, b) => b.cells - a.cells || a.index - b.index)[0]!;
  if (plain.cells < 0) return;
  // Each ruin cell first becomes the open ground most of its neighbours are (else the commonest).
  const before = Uint8Array.from(kinds);
  for (let cell = 0; cell < kinds.length; cell++) {
    if (before[cell] !== ruin) continue;
    const [x, y] = [cell % width, Math.floor(cell / width)];
    const count = new Map<number, number>();
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const near = before[ny * width + nx]!;
        if (near !== ruin && terrain[near]!.kind === "open") count.set(near, (count.get(near) ?? 0) + 1);
      }
    const best = [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
    kinds[cell] = best ? best[0] : plain.index;
  }
  const score = new Float64Array(kinds.length);
  const noise = valueNoise(seed, "ruins", width, height);
  const settled = new Set(settlements.map(({ cell }) => cell));
  const spread = (cx: number, cy: number, reach: number, weight: number) => {
    const span = Math.ceil(reach);
    for (let dy = -span; dy <= span; dy++)
      for (let dx = -span; dx <= span; dx++) {
        const [x, y] = [cx + dx, cy + dy];
        if (x < 0 || y < 0 || x >= width || y >= height) continue;
        const distance = Math.hypot(dx, dy);
        if (distance <= reach) score[y * width + x] = score[y * width + x]! + weight * (1 - distance / (reach + 1));
      }
  };
  // The living towns stand on the old ones: the bigger the town, the wider the old city around it.
  for (const { cell, tier } of settlements) spread(cell % width, Math.floor(cell / width), 2 + tier * 0.7, 4);
  // The old highways' verges: wrecks, toll houses and fallen overpasses.
  for (const path of highways) for (const cell of path) spread(cell % width, Math.floor(cell / width), 0.5, 1.5);
  // A few dead cities where cities stand (a river or a shore), far from the living.
  const random = worldStream(seed, "ruins");
  const wet = (at: number) => {
    const [x, y] = [at % width, Math.floor(at / width)];
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const near = ny * width + nx;
        if (rivers.has(near) || terrain[kinds[near]!]!.kind === "water") return true;
      }
    return false;
  };
  const sites: number[] = [];
  const wanted = Math.max(2, Math.round(kinds.length / 900));
  const far = (at: number, from: Iterable<number>, reach: number) => {
    for (const other of from)
      if (Math.hypot((other % width) - (at % width), Math.floor(other / width) - Math.floor(at / width)) < reach)
        return false;
    return true;
  };
  const candidates = [...kinds.keys()]
    .filter((at) => isOpen(at) && wet(at) && far(at, settled, 5))
    .map((at) => ({ at, order: noise[at]! + random() * 0.3 }))
    .sort((a, b) => b.order - a.order || a.at - b.at);
  for (const { at } of candidates) {
    if (sites.length >= wanted) break;
    if (far(at, sites, 8)) sites.push(at);
  }
  for (const at of sites) spread(at % width, Math.floor(at / width), 4, 5);
  // The same share of ruins as the setting asked for, on the cells that held most, never on a town.
  const order = [...kinds.keys()]
    .filter((at) => isOpen(at) && !settled.has(at))
    .map((at) => ({ at, value: score[at]! + noise[at]! * 1.2 }))
    .sort((a, b) => b.value - a.value || a.at - b.at);
  for (const { at } of order.slice(0, total)) kinds[at] = ruin;
}

function worldUrbanize(
  seed: number,
  terrain: Array<{ id: string; kind: string; share: number }>,
  kinds: Uint8Array,
  width: number,
  height: number,
  settlements: Array<{ cell: number; tier: number }>,
) {
  const part = terrain.map((entry) => worldUrbanTerrain(entry));
  const open = terrain.reduce((sum, entry) => sum + (entry.kind === "open" ? entry.share : 0), 0);
  const built = terrain.reduce((sum, entry, index) => sum + (part[index] ? entry.share : 0), 0);
  if (open <= 0 || built / open <= 0.5) return;
  const biggest = (which: "core" | "sprawl" | "slums" | "industry") =>
    terrain
      .map((entry, index) => ({ index, share: entry.share }))
      .filter(({ index }) => part[index] === which)
      .sort((a, b) => b.share - a.share || a.index - b.index)[0]?.index;
  const wild = terrain
    .map((entry, index) => ({ index, share: entry.share }))
    .filter(({ index }) => terrain[index]!.kind === "open" && part[index] === null)
    .sort((a, b) => b.share - a.share || a.index - b.index);
  if (wild.length === 0) return;
  const before = Uint8Array.from(kinds);
  for (let cell = 0; cell < kinds.length; cell++) {
    if (part[before[cell]!] === null) continue;
    const [x, y] = [cell % width, Math.floor(cell / width)];
    const count = new Map<number, number>();
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const [nx, ny] = [x + dx, y + dy];
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const near = before[ny * width + nx]!;
        if (terrain[near]!.kind === "open" && part[near] === null) count.set(near, (count.get(near) ?? 0) + 1);
      }
    const best = [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
    kinds[cell] = best ? best[0] : wild[0]!.index;
  }
  const [core, sprawl, slums, industry] = [biggest("core"), biggest("sprawl"), biggest("slums"), biggest("industry")];
  const noise = valueNoise(seed, "urban", width, height);
  const patches = valueNoise(seed, "urban-industry", width, height);
  const wet = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < width && y < height && terrain[kinds[y * width + x]!]!.kind === "water";
  const isOpen = (at: number) => terrain[kinds[at]!]!.kind === "open";
  // Outermost first, each part laid over the one before it.
  const lay = (
    index: number | undefined,
    reach: (tier: number) => number,
    grain: number,
    keep?: (at: number) => boolean,
  ) => {
    if (index === undefined) return;
    for (const { cell, tier } of settlements) {
      const far = reach(tier);
      if (far <= 0) continue;
      const [cx, cy] = [cell % width, Math.floor(cell / width)];
      const span = Math.ceil(far + grain);
      for (let dy = -span; dy <= span; dy++)
        for (let dx = -span; dx <= span; dx++) {
          const [x, y] = [cx + dx, cy + dy];
          if (x < 0 || y < 0 || x >= width || y >= height) continue;
          const at = y * width + x;
          if (!isOpen(at) || (keep && !keep(at))) continue;
          if (Math.hypot(dx, dy) <= far + (noise[at]! - 0.5) * 2 * grain) kinds[at] = index;
        }
    }
  };
  const sprawlAt = (tier: number) => SPRAWL_REACH[tier] ?? 1;
  // The slums: a broken band past the sprawl's edge (where the noise is high), else nothing.
  lay(
    slums,
    (tier) => sprawlAt(tier) + (SLUMS_BAND[tier] ?? 1),
    0.5,
    (at) => noise[at]! > 0.42,
  );
  lay(sprawl ?? core, sprawlAt, 0.8);
  // Industry on the sprawl's waterfront and in a few patches of it.
  lay(industry, sprawlAt, 0.8, (at) => {
    const [x, y] = [at % width, Math.floor(at / width)];
    const shore = wet(x - 1, y) || wet(x + 1, y) || wet(x, y - 1) || wet(x, y + 1);
    return (shore && patches[at]! > 0.3) || patches[at]! > 0.72;
  });
  lay(core ?? sprawl, (tier) => CORE_REACH[tier] ?? 0, 0.3);
}

// ── Places ──

interface Draft {
  depth: number;
  parent: number | null;
  brief?: WorldBriefPlace;
  name?: string;
  culture?: string;
  cell?: number;
  cells?: number[];
  size?: number;
  prosperity?: WorldProsperity;
  tags?: string[];
  /** The Earth seed: a real city's people. */
  pop?: number;
}

/** A shop, an inn, a school: what stands in a settlement's streets, unless its description puts it out of town. Laid a walk
 *  out, a village's three shops were missing from its own streets (Sonnet builder playtest, 2026-12-31). */
const IN_STREETS =
  /\b(?:\w*shop|store|market|bazaar|bakery|bakehouse|butchery?|grocer(?:y|'?s)?|inn|tavern|pub|bar|cafe|caf\u00e9|teahouse|tea ?house|restaurant|diner|saloon|hotel|hostel|boarding ?house|post ?office|(?:town|guild|village|city) ?hall|guildhall|office|bank|school|library|theat(?:er|re)|cinema|smithy|forge|clinic|hospital|pit ?head|wash ?house|harbou?r|docks?|wharf|quay|mill|chapel|church|pharmacy|apothecary|barber|tailor|bath ?house|police station|courthouse|museum|gallery|gym|arcade|night ?club|casino)s?\b/iu;
const OUT_OF_TOWN =
  /\b(?:outside|beyond|miles?|leagues?|hours?|days?|abandoned|ruin(?:s|ed)?|caves?|cliffs?|islands?|in the (?:woods|forest|hills|mountains|desert|wilds?|marsh|swamp)|on the road|roadside|wayside|out in)\b/iu;
export function worldStandsInStreets(place: { name: string; note?: string }): boolean {
  const is = place.note?.split(/[.;:!?,]\s|\s(?:that|where|which|who|run|kept|owned|with|known|famous)\s/iu)[0] ?? "";
  return IN_STREETS.test(`${place.name} ${is}`) && !OUT_OF_TOWN.test(`${place.name} ${place.note ?? ""}`);
}

/** Picks well-spread cells: of a handful of candidates, the one furthest from those already taken. */
function spreadCells(
  candidates: number[],
  count: number,
  taken: number[],
  width: number,
  random: () => number,
): number[] {
  const chosen: number[] = [];
  if (candidates.length === 0) return chosen;
  const distance = (a: number, b: number) =>
    Math.hypot((a % width) - (b % width), Math.floor(a / width) - Math.floor(b / width));
  for (let index = 0; index < count; index++) {
    let best = -1;
    let bestDistance = -1;
    for (let attempt = 0; attempt < 12; attempt++) {
      const cell = pick(candidates, random);
      const near = [...taken, ...chosen].reduce((min, other) => Math.min(min, distance(cell, other)), Infinity);
      if (near > bestDistance) {
        best = cell;
        bestDistance = near;
      }
    }
    chosen.push(best);
  }
  return chosen;
}

/** Each cell to the nearest of the seeds (ties to the first), so a region is one patch of ground. */
function partition(cells: number[], seeds: number[], width: number): number[][] {
  const parts = seeds.map(() => [] as number[]);
  for (const cell of cells) {
    let best = 0;
    let bestDistance = Infinity;
    seeds.forEach((seedCell, index) => {
      const dx = (cell % width) - (seedCell % width);
      const dy = Math.floor(cell / width) - Math.floor(seedCell / width);
      const distance = dx * dx + dy * dy;
      if (distance < bestDistance) {
        best = index;
        bestDistance = distance;
      }
    });
    parts[best]!.push(cell);
  }
  return parts;
}

/** Shares `total` children out among `parents` (each at least one), by seeded weights. */
function shareChildren(parents: number, total: number, random: () => number): number[] {
  const counts = Array.from({ length: parents }, () => 1);
  const weights = counts.map(() => 0.5 + random());
  const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
  let left = Math.max(0, total - parents);
  const extra = weights.map((weight) => Math.floor((weight / weightTotal) * left));
  extra.forEach((count, index) => (counts[index]! += count));
  left -= extra.reduce((sum, count) => sum + count, 0);
  for (let index = 0; left > 0; index = (index + 1) % parents, left--) counts[index]! += 1;
  return counts;
}

// ── Site and situation (generator 5): where people settle ──

/** Ground words, read from a terrain's id as the overworld reads its look. */
const FERTILE_GROUND = /grass|plain|prairie|farm|field|padd|rice|meadow|steppe|pasture|orchard|vineyard|suburb/;
const POOR_GROUND =
  /marsh|swamp|bog|\bfen|wetland|desert|dune|snow|tundra|\bice\b|glacier|toxic|waste|blight|dead|crater|ash/;
const WOODED_GROUND = /forest|wood|grove|bamboo|jungle|taiga|conifer|pine/;
const HILL_GROUND = /hill|highland|moor|upland/;

/** How good each cell is to settle on (site): fresh water or a shore beside it, fertile ground under and
 *  around it, a mix of ground to draw on (fields, wood, water), and not at the edge of the known map. */
function siteValues(terrain: Array<{ id: string; kind: string }>, kinds: Uint8Array, width: number, height: number) {
  const out = new Float64Array(width * height);
  const kindAt = (x: number, y: number) =>
    x < 0 || y < 0 || x >= width || y >= height ? null : terrain[kinds[y * width + x]!]!;
  // Fields and suburbs are laid around the settlements after they are placed (generator 4), so the
  // ground under a worked terrain reads as plain open ground here, neither good nor bad.
  const fertile = (entry: { id: string; kind: string }) =>
    !worldCultivatedTerrain(entry) && FERTILE_GROUND.test(entry.id);
  const own = (entry: { id: string; kind: string }) =>
    worldCultivatedTerrain(entry)
      ? 0.5
      : fertile(entry)
        ? 1
        : POOR_GROUND.test(entry.id)
          ? -1.5
          : HILL_GROUND.test(entry.id)
            ? 0.4
            : WOODED_GROUND.test(entry.id)
              ? 0.1
              : 0.5;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const here = kindAt(x, y)!;
      let value = own(here);
      let water1 = false;
      let water2 = false;
      const around = new Set<string>();
      let fertileCount = 0;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const entry = kindAt(x + dx, y + dy);
          if (!entry || (dx === 0 && dy === 0)) continue;
          const ring = Math.max(Math.abs(dx), Math.abs(dy));
          around.add(entry.id);
          if (entry.kind === "water") ring === 1 ? (water1 = true) : (water2 = true);
          if (fertile(entry)) fertileCount++;
        }
      // A shore or a lakeside is the strongest pull; a day's walk from water still counts for something.
      value += water1 ? 1.2 : water2 ? 0.5 : 0;
      value += Math.min(1, fertileCount / 12);
      value += 0.1 * Math.min(4, around.size - 1);
      if (x < 2 || y < 2 || x >= width - 2 || y >= height - 2) value -= 1;
      out[y * width + x] = value;
    }
  }
  return out;
}

/** Settlements onto their area's cells, biggest first: each takes a good site (site value) that keeps
 *  clear of the places already set, the bigger ones further apart, as market towns share out the land
 *  between them (central places). Of the few best cells, the stream picks one. */
function settleCells(
  candidates: number[],
  ranks: number[],
  taken: number[],
  site: Float64Array,
  width: number,
  random: () => number,
  /** What each of them asks of the ground on top of that: a fishing village, the shore. */
  asks: ReadonlyArray<Float64Array | null> = [],
  /** In a world of islands, the one each cell is on: no island has a second settlement before each has one. */
  isle: Int32Array | null = null,
): number[] {
  const chosen = new Array<number>(ranks.length);
  if (candidates.length === 0) return [];
  const order = ranks.map((rank, index) => ({ rank, index })).sort((a, b) => b.rank - a.rank || a.index - b.index);
  const top = Math.max(...ranks);
  // The spacing a settlement's market area asks for: the area shared evenly, wider for each rank up.
  const even = Math.sqrt(candidates.length / ranks.length);
  const near = candidates.map(() => Infinity);
  const nearBig = candidates.map(() => Infinity);
  const set = (cell: number, big: boolean) =>
    candidates.forEach((other, index) => {
      const d = Math.hypot((cell % width) - (other % width), Math.floor(cell / width) - Math.floor(other / width));
      if (d < near[index]!) near[index] = d;
      if (big && d < nearBig[index]!) nearBig[index] = d;
    });
  for (const cell of taken) set(cell, false);
  const used = new Set(taken);
  const onIsle = new Map<number, number>();
  const room = new Map<number, number>();
  if (isle) {
    for (const cell of candidates) room.set(isle[cell]!, (room.get(isle[cell]!) ?? 0) + 1);
    for (const cell of taken) onIsle.set(isle[cell]!, (onIsle.get(isle[cell]!) ?? 0) + 1);
  }
  for (const { rank, index } of order) {
    // (a rock in the sea is no island to live on)
    const least = Math.min(...[...room].filter(([, cells]) => cells >= 8).map(([id]) => onIsle.get(id) ?? 0));
    const wanted = even * (0.75 + 0.25 * rank);
    const wantedBig = even * (0.8 + 0.4 * rank);
    const big = rank >= Math.max(1, top - 1);
    const scored = candidates
      .map((cell, position) => {
        if (used.has(cell)) return { cell, score: -Infinity };
        const crowd = Math.min(1, near[position]! / wanted);
        const crowdBig = big ? Math.min(1, nearBig[position]! / wantedBig) : 1;
        const shared = isle && (room.get(isle[cell]!)! < 8 || (onIsle.get(isle[cell]!) ?? 0) > least) ? -6 : 0;
        return {
          cell,
          score: shared + site[cell]! + (asks[index]?.[cell] ?? 0) + 3 * (crowd - 1) + 3 * (crowdBig - 1),
        };
      })
      .sort((a, b) => b.score - a.score || a.cell - b.cell);
    const best = scored.slice(0, Math.min(4, scored.length)).filter((entry) => entry.score > -Infinity);
    const cell = best.length ? best[Math.floor(random() * best.length)]!.cell : pick(candidates, random);
    chosen[index] = cell;
    used.add(cell);
    set(cell, big);
    if (isle) onIsle.set(isle[cell]!, (onIsle.get(isle[cell]!) ?? 0) + 1);
  }
  return chosen;
}

/** Words that put a place at the water's edge: "the fishing village", "Dole Head Light", "a sea cave". */
const SHORE_WORDS =
  /(?<!space)(?:\b(?:sea|sea-?side|port|ports|harbou?rs?|docks?|quays?|quayside|wharf|wharves|piers?|jetty|beach|cove|bay|coast|coastal|shore|shoreline|sea ?cliffs?|sea ?caves?|fishing|tides?|tidal|surf|moorings?|fishermen|fishers|fisher(?:folk|man)?|ferry|shipyard|light ?house|smugglers?|boat ?house)\b)/iu;
export const worldAsksShore = (words: ReadonlyArray<string | undefined>) =>
  SHORE_WORDS.test(words.filter(Boolean).join(". ").replace(/[_-]/gu, " "));

/** How near each cell is to water: 1 beside it, down to 0 from nine cells away; all 0 where there is none. */
export function worldShoreNear(isWater: (cell: number) => boolean, width: number, height: number): Float64Array {
  const away = new Int32Array(width * height).fill(-1);
  let edge: number[] = [];
  for (let cell = 0; cell < away.length; cell++) if (isWater(cell)) edge.push(cell);
  for (const cell of edge) away[cell] = 0;
  for (let step = 1; edge.length && step <= 9; step++) {
    const next: number[] = [];
    for (const cell of edge)
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const [x, y] = [(cell % width) + dx, Math.floor(cell / width) + dy];
        const at = y * width + x;
        if (x < 0 || y < 0 || x >= width || y >= height || away[at] !== -1) continue;
        away[at] = step;
        next.push(at);
      }
    edge = next;
  }
  return Float64Array.from(away, (step) => (step < 0 ? 0 : Math.max(0, 1 - Math.max(0, step - 1) / 8)));
}

/** What a settlement's tag needs of the ground around it, read from the tag's words: a port needs water
 *  beside it, a mine hills or mountains near, a forest tag woods beside it, a farm tag fields. */
const TAG_SITUATIONS: Array<[RegExp, "water" | "heights" | "woods" | "fields"]> = [
  [/port|harbo|dock|wharf|pier|beach|fish|ferry|shipyard|lighthouse/, "water"],
  [/mine|mining|quarry|mountain|pass\b|peak/, "heights"],
  [/forest|woods|bamboo|lumber|grove/, "woods"],
  [/farm|field|agricult|orchard|vineyard|ranch|padd/, "fields"],
];
const SPACE_TAGS = /spaceport|space|orbital|jump|gate/;
/** Water tags a river town can carry (generator 7): a river port, a ferry; not a sea port or a beach. */
const RIVER_TAGS = /river|ferry|canal/;

/** The ways the land's roads are laid by: where there are roads, a ride on one's own horse is no road of its own
 *  (the party rides along the road: worldLinkBy). */
function worldPublicWays<Way extends { id: string; crosses?: string; needs?: readonly string[] }>(kit: {
  travel: readonly Way[];
}): readonly Way[] {
  if (!kit.travel.some((way) => /(?:^|_)(?:road|highway)$/.test(way.id) && !way.needs?.length)) return kit.travel;
  return kit.travel.filter((way) => !(way.id === "horseback" && way.needs?.length));
}

export function worldTagSituation(tag: string) {
  if (SPACE_TAGS.test(tag)) return undefined;
  return TAG_SITUATIONS.find(([words]) => words.test(tag))?.[1];
}

export function compileWorld({
  seed,
  kit,
  brief,
  strict = false,
  generatorVersion = WORLD_GENERATOR_VERSION,
}: WorldCompileInput): CompiledWorld {
  seed = seed >>> 0;
  const [width, height] = WORLD_GROUND_SIZE[kit.scale];
  // Generator 6 shapes the ground as land is made (plates, ranges, winds); space (a sector, or a kit whose
  // ground is open space) keeps the plain noise, having no land to shape.
  // The Earth seed: the real Earth over the brief's area, when it was sampled at this scale.
  const earth =
    generatorVersion >= 10 && brief?.earth && brief.earth.scale === kit.scale && kit.scale !== "sector"
      ? brief.earth
      : null;
  const earthFields = earth
    ? worldEarthFields(earth, width, height, WORLD_DAYS_PER_CELL[kit.scale] * WORLD_EARTH_KM_PER_DAY)
    : null;
  const earthGround =
    earth && earthFields
      ? worldEarthGround(
          worldEarthTerrain(kit),
          earthFields,
          width,
          height,
          wetness,
          (entry) => !!worldCultivatedTerrain(entry) || !!worldUrbanTerrain(entry),
          valueNoise(seed, "earth", width, height),
          WORLD_DAYS_PER_CELL[kit.scale] * WORLD_EARTH_KM_PER_DAY,
        )
      : null;
  const islands = generatorVersion >= 13 && !brief?.join && worldOfIslands(kit, brief);
  const shaped = earthGround
    ? { terrain: worldEarthTerrain(kit), ...earthGround }
    : generatorVersion >= 6 &&
        kit.scale !== "sector" &&
        !worldTerrainEntries(kit).some((entry) => /space|void|vacuum|nebula|orbit/.test(entry.id))
      ? compileShapedGround(seed, kit, width, height, islands)
      : null;
  const { terrain, kinds } = shaped ?? compileGround(seed, kit, width, height);
  // Another map past an edge of the one before it: the ground along the edge it meets that map by is the
  // ground that map showed past its own edge, so the land runs on across (world maps, beyond.ts).
  if (brief?.join && !earth && generatorVersion >= 10) {
    const along = brief.join.side === "north" || brief.join.side === "south" ? width : height;
    const depth = Math.floor(brief.join.ground.length / along);
    for (let index = 0; index < depth * along; index++) {
      const kind = parseInt(brief.join.ground[index]!, 36);
      if (!(kind < terrain.length)) continue;
      const [row, at] = [Math.floor(index / along), index % along];
      const [jx, jy]: [number, number] =
        brief.join.side === "north"
          ? [at, row]
          : brief.join.side === "south"
            ? [at, height - 1 - row]
            : brief.join.side === "west"
              ? [row, at]
              : [width - 1 - row, at];
      if (jx < 0 || jy < 0 || jx >= width || jy >= height) continue;
      const cell = jy * width + jx;
      kinds[cell] = kind;
      if (shaped?.land) {
        const water = terrain[kind]!.kind === "water";
        const barrier = terrain[kind]!.kind === "barrier";
        shaped.land.isWater[cell] = water ? 1 : 0;
        shaped.land.isBarrier[cell] = barrier ? 1 : 0;
        if (water) shaped.land.elevation[cell] = 0;
        else if (barrier) shaped.land.elevation[cell] = Math.max(shaped.land.elevation[cell]!, 0.8);
        else if (shaped.land.elevation[cell]! <= 0.05) shaped.land.elevation[cell] = 0.2;
      }
    }
  }
  // Generator 7: rivers down the shaped ground, and the resources settlements grow around, on a map big
  // enough to hold them (a region and up; a town or a site is too small a piece of land). On Earth, the
  // real rivers, at any scale.
  const landFields: WorldLandFields | null =
    generatorVersion >= 7 &&
    shaped &&
    (earthGround || kit.scale === "region" || kit.scale === "realm" || kit.scale === "world")
      ? { width, height, ...shaped.land, groundId: (cell: number) => terrain[kinds[cell]!]!.id }
      : null;
  const ranDown = landFields ? worldDrainage(landFields) : null;
  const drainage = ranDown && earth && earthGround ? worldEarthDrainage(landFields!, ranDown, earth) : ranDown;
  const resources: WorldResource[] =
    landFields && drainage ? worldResources(landFields, drainage, worldStream(seed, "resources")) : [];
  const kindOf = (cell: number) => terrain[kinds[cell]!]!.kind;
  const settlementsDepth = kit.layers.findIndex((layer) => layer.settlements);
  const deepest = worldBriefDeepestLayer(kit);
  const briefPlaces = brief?.places ?? [];
  const depthOfLayer = new Map(kit.layers.map((layer, index) => [layer.id, index]));
  const sizeIndex = new Map(kit.sizes.map((size, index) => [size.id, index]));

  // How many places each layer has: the brief's own, and at least what the scale asks for.
  const counts = worldStream(seed, "counts");
  const scaleSettlements = between(WORLD_SETTLEMENTS[kit.scale][0], WORLD_SETTLEMENTS[kit.scale][1], counts);
  const scaleTop = kit.scale === "world" ? between(3, 6, counts) : 1;
  const ownAt = (depth: number) => briefPlaces.filter((place) => depthOfLayer.get(place.layer) === depth).length;
  const settlementTarget = Math.max(strict ? 1 : scaleSettlements, ownAt(settlementsDepth));
  const topTarget = Math.max(1, strict ? ownAt(0) : scaleTop);
  const fanout = settlementsDepth > 0 ? (settlementTarget / topTarget) ** (1 / settlementsDepth) : 1;

  const drafts: Draft[] = [];
  const atDepth = (depth: number) =>
    drafts.map((draft, index) => ({ draft, index })).filter((entry) => entry.draft.depth === depth);
  const nameKey = (name: string) => name.toLowerCase();
  const briefIndex = new Map<string, number>();

  if (earth && earthGround) {
    earthDrafts();
  } else {
    for (let depth = 0; depth <= Math.min(settlementsDepth, deepest); depth++) {
      const own = briefPlaces.filter((place) => depthOfLayer.get(place.layer) === depth);
      const target =
        depth === settlementsDepth
          ? settlementTarget
          : depth === 0
            ? topTarget
            : strict
              ? 0
              : Math.round(topTarget * fanout ** depth);
      const parents = depth === 0 ? [] : atDepth(depth - 1);
      const count = Math.max(target, own.length, parents.length);
      const random = worldStream(seed, "places", depth);
      // The brief's places first, each in its parent when it names one, then drawn places, so every
      // parent has at least one child and the rest are shared out by seeded weights.
      const parentOf = (place: WorldBriefPlace) => {
        if (!place.parent) return undefined;
        const parentIndex = briefIndex.get(nameKey(place.parent));
        // A parent more than one layer out is reached through one of its children at this layer's
        // parent depth; the compile keeps it simple and puts the place under the named place's first
        // child at that depth, or the named place itself when it is the layer just above.
        if (parentIndex === undefined) return undefined;
        let at = parentIndex;
        while (drafts[at]!.depth < depth - 1) {
          const child = drafts.findIndex((draft) => draft.parent === at);
          if (child < 0) break;
          at = child;
        }
        return drafts[at]!.depth === depth - 1 ? at : undefined;
      };
      const assigned: Array<{ parent: number | null; brief?: WorldBriefPlace }> = own.map((place) => ({
        parent: depth === 0 ? null : (parentOf(place) ?? null),
        brief: place,
      }));
      const drawn = count - own.length;
      if (depth === 0) {
        for (let index = 0; index < drawn; index++) assigned.push({ parent: null });
      } else {
        const children = new Map<number, number>();
        for (const entry of assigned)
          if (entry.parent !== null) children.set(entry.parent, (children.get(entry.parent) ?? 0) + 1);
        // Places the brief left without a parent are counted with the drawn ones.
        const unplaced = assigned.filter((entry) => entry.parent === null);
        const shares = shareChildren(parents.length, drawn + unplaced.length, random);
        const slots: number[] = [];
        parents.forEach(({ index }, position) => {
          const owed = Math.max(0, shares[position]! - (children.get(index) ?? 0));
          for (let n = 0; n < owed; n++) slots.push(index);
        });
        // Every parent with no child yet takes one of the slots first.
        const shuffled = slots
          .map((slot) => ({ slot, order: random() }))
          .sort((a, b) => a.order - b.order)
          .map((entry) => entry.slot);
        for (const entry of unplaced) entry.parent = shuffled.shift() ?? parents[0]!.index;
        for (const parentIndex of shuffled) assigned.push({ parent: parentIndex });
        for (const { index } of parents) {
          if (!assigned.some((entry) => entry.parent === index)) assigned.push({ parent: index });
        }
      }
      // Siblings are kept together, in the order of their parents.
      assigned.sort((left, right) => (left.parent ?? -1) - (right.parent ?? -1));
      for (const entry of assigned) {
        drafts.push({ depth, parent: entry.parent, ...(entry.brief ? { brief: entry.brief } : {}) });
        if (entry.brief) briefIndex.set(nameKey(entry.brief.name), drafts.length - 1);
      }
    }
  }

  /**
   * The Earth seed's tree of places: the real cities in the area (the brief's own where it names them, then
   * the biggest, spaced as the scale spaces towns), in their real countries and states, each country and
   * state the ground nearest its cities. A place of the brief that is no real city is set on open ground
   * near the others; a layer deeper than a state is one part of it, named as the setting names places.
   */
  function earthDrafts() {
    type City = WorldEarth["cities"][number];
    const area = width * height;
    const nearestOpen = (cell: number) => {
      if (kindOf(cell) === "open") return cell;
      const [x0, y0] = [cell % width, Math.floor(cell / width)];
      for (let r = 1; r <= 3; r++)
        for (let dy = -r; dy <= r; dy++)
          for (let dx = -r; dx <= r; dx++) {
            const [x, y] = [x0 + dx, y0 + dy];
            if (x >= 0 && y >= 0 && x < width && y < height && kindOf(y * width + x) === "open") return y * width + x;
          }
      return cell;
    };
    const cities = earth!.cities
      .filter((city) => city.cell < area)
      .map((city) => ({ ...city, cell: nearestOpen(city.cell) }));
    const byName = new Map<string, City>();
    for (const city of cities) if (!byName.has(nameKey(city.name))) byName.set(nameKey(city.name), city);
    type Pick = { city?: City; brief?: WorldBriefPlace; cell: number };
    const picks: Pick[] = [];
    const taken = new Set<number>();
    const own = briefPlaces.filter((place) => depthOfLayer.get(place.layer) === settlementsDepth);
    for (const place of own) {
      const city = byName.get(nameKey(place.name));
      if (city && !picks.some((pick) => pick.city === city) && !taken.has(city.cell)) {
        picks.push({ city, brief: place, cell: city.cell });
        taken.add(city.cell);
      } else picks.push({ brief: place, cell: -1 });
    }
    const gap = kit.scale === "town" || kit.scale === "site" ? 1 : 2;
    const apart = (cell: number) =>
      [...taken].every(
        (other) =>
          Math.max(
            Math.abs((other % width) - (cell % width)),
            Math.abs(Math.floor(other / width) - Math.floor(cell / width)),
          ) >= gap,
      );
    if (!strict)
      for (const city of cities) {
        if (picks.length >= settlementTarget) break;
        if (picks.some((pick) => pick.city === city) || kindOf(city.cell) !== "open" || !apart(city.cell)) continue;
        picks.push({ city, cell: city.cell });
        taken.add(city.cell);
      }
    const random = worldStream(seed, "earth", "places");
    const openCells = Array.from({ length: area }, (_, cell) => cell).filter((cell) => kindOf(cell) === "open");
    const freeCell = () =>
      spreadCells(
        openCells.filter((cell) => !taken.has(cell)),
        1,
        [...taken],
        width,
        random,
      )[0] ?? 0;
    if (!picks.length) picks.push({ cell: -1 });
    for (const pick of picks)
      if (pick.cell < 0) {
        pick.cell = freeCell();
        taken.add(pick.cell);
      }

    // Each settlement's place in the layers above it: the brief's own parents, else its country and state.
    const chains = picks.map((pick) => {
      const chain: Array<string | undefined> = Array.from({ length: settlementsDepth }, () => undefined);
      let parent = pick.brief?.parent;
      for (let guard = 0; parent && guard < 12; guard++) {
        const place = briefPlaces.find((each) => nameKey(each.name) === nameKey(parent!));
        if (!place) break;
        const depth = depthOfLayer.get(place.layer);
        if (depth !== undefined && depth < settlementsDepth) chain[depth] ??= place.name;
        parent = place.parent;
      }
      if (pick.city && settlementsDepth > 0) chain[0] ??= pick.city.country;
      if (pick.city && settlementsDepth > 1) chain[1] ??= pick.city.state ?? pick.city.country;
      return chain;
    });
    // A place with no real city of its own is in the country and state of the nearest that has one.
    const distance = (a: number, b: number) =>
      Math.hypot((a % width) - (b % width), Math.floor(a / width) - Math.floor(b / width));
    picks.forEach((pick, index) => {
      if (pick.city) return;
      const near = picks
        .map((other, at) => ({ other, at }))
        .filter(({ other }) => other.city)
        .sort((a, b) => distance(a.other.cell, pick.cell) - distance(b.other.cell, pick.cell))[0];
      if (near) chains[index] = chains[index]!.map((name, depth) => name ?? chains[near.at]![depth]);
    });
    const keyOf = (chain: Array<string | undefined>, depth: number) =>
      chain
        .slice(0, depth + 1)
        .map((name) => (name ? nameKey(name) : "?"))
        .join("|");
    const draftOf = new Map<string, number>();
    for (let depth = 0; depth < settlementsDepth; depth++)
      picks.forEach((_, index) => {
        const key = keyOf(chains[index]!, depth);
        if (draftOf.has(key)) return;
        const name = chains[index]![depth];
        const own = name
          ? briefPlaces.find(
              (place) => depthOfLayer.get(place.layer) === depth && nameKey(place.name) === nameKey(name),
            )
          : undefined;
        drafts.push({
          depth,
          parent: depth === 0 ? null : draftOf.get(keyOf(chains[index]!, depth - 1))!,
          ...(own ? { brief: own } : {}),
          ...(name ? { name: own?.name ?? name } : {}),
        });
        draftOf.set(key, drafts.length - 1);
        if (own) briefIndex.set(nameKey(own.name), drafts.length - 1);
      });
    const capital = kit.sizes.findIndex((size) => /capital/i.test(size.id));
    picks.forEach((pick, index) => {
      const own = pick.brief?.size !== undefined ? sizeIndex.get(pick.brief.size) : undefined;
      const size =
        own ??
        (pick.city?.capital && capital >= 0
          ? capital
          : pick.city
            ? Math.min(
                capital >= 0 ? capital - 1 : kit.sizes.length - 1,
                // Weighed against the cities of its own time.
                worldEarthSizeRank(pick.city.pop / worldEarthEraScale(earth!.year), kit.sizes.length),
              )
            : 0);
      drafts.push({
        depth: settlementsDepth,
        parent: settlementsDepth === 0 ? null : draftOf.get(keyOf(chains[index]!, settlementsDepth - 1))!,
        ...(pick.brief ? { brief: pick.brief } : {}),
        ...(pick.brief || pick.city ? { name: pick.brief?.name ?? pick.city!.name } : {}),
        cell: pick.cell,
        size: Math.max(0, size),
        ...(pick.city ? { pop: pick.city.pop } : {}),
      });
      if (pick.brief) briefIndex.set(nameKey(pick.brief.name), drafts.length - 1);
    });
    // The brief's places above the settlements that hold none of them: on open ground, in the place it
    // names (or the first at the layer above).
    for (let depth = 0; depth < settlementsDepth; depth++)
      for (const place of briefPlaces.filter((each) => depthOfLayer.get(each.layer) === depth)) {
        if (briefIndex.has(nameKey(place.name))) continue;
        const parent =
          depth === 0
            ? null
            : (briefIndex.get(nameKey(place.parent ?? "")) ?? drafts.findIndex((draft) => draft.depth === depth - 1));
        const cell = freeCell();
        taken.add(cell);
        drafts.push({
          depth,
          parent: parent !== null && parent >= 0 ? parent : null,
          brief: place,
          cell,
          cells: [cell],
        });
        briefIndex.set(nameKey(place.name), drafts.length - 1);
      }
    // Each place above the settlements holds the ground nearest its settlements, and stands at its biggest.
    const settled = drafts
      .map((draft, index) => ({ draft, index }))
      .filter(({ draft }) => draft.depth === settlementsDepth);
    const ancestors = (index: number) => {
      const out: number[] = [];
      for (let at = drafts[index]!.parent; at !== null && out.length < 12; at = drafts[at]!.parent) out.push(at);
      return out;
    };
    const holds = new Map<number, number[]>();
    for (let cell = 0; cell < area; cell++) {
      let best = settled[0]!;
      for (const entry of settled)
        if (distance(entry.draft.cell!, cell) < distance(best.draft.cell!, cell)) best = entry;
      for (const at of ancestors(best.index)) holds.set(at, [...(holds.get(at) ?? []), cell]);
    }
    drafts.forEach((draft, index) => {
      if (draft.depth >= settlementsDepth || draft.cell !== undefined) return;
      const mine = settled.filter(({ index: at }) => ancestors(at).includes(index));
      const seat = mine.reduce((a, b) => ((b.draft.size ?? 0) > (a.draft.size ?? 0) ? b : a), mine[0]!);
      draft.cell = seat.draft.cell!;
      draft.cells = holds.get(index) ?? [draft.cell];
      // A part of a state is named for its seat: "Xuzhou Prefecture".
      if (!draft.name && seat.draft.name) {
        const label = kit.layers[draft.depth]!.label;
        draft.name = `${seat.draft.name} ${label.charAt(0).toUpperCase()}${label.slice(1)}`;
      }
    });
  }

  // Sizes come from their own stream and never from where a settlement is, so generator 5 sizes them
  // first and puts the biggest on the best sites; earlier generators size them after placing them.
  function sizeSettlements() {
    const settlements = atDepth(settlementsDepth);
    const ladder = kit.sizes.length;
    const top =
      kit.scale === "site" ? Math.min(1, ladder - 1) : kit.scale === "town" ? Math.floor((ladder - 1) / 2) : ladder - 1;
    {
      const random = worldStream(seed, "sizes");
      for (const { draft } of settlements) if (draft.brief?.size) draft.size = sizeIndex.get(draft.brief.size);
      const unsized = settlements
        .filter(({ draft }) => draft.size === undefined)
        .map((entry) => ({ ...entry, order: random() }))
        .sort((a, b) => a.order - b.order);
      // One top place for each outermost place, twice as many at each rank below, the rest smallest.
      let quota = Math.max(1, topTarget - settlements.filter(({ draft }) => draft.size === top).length);
      let rank = top;
      for (const { draft } of unsized) {
        while (quota <= 0 && rank > 0) {
          rank--;
          quota = Math.max(
            1,
            2 ** (top - rank) * topTarget - settlements.filter(({ draft: other }) => other.size === rank).length,
          );
        }
        draft.size = rank;
        quota--;
      }
    }
  }
  const siteAware = generatorVersion >= 5;
  if (siteAware && !earthGround) sizeSettlements();
  const site = siteAware ? siteValues(terrain, kinds, width, height) : null;
  if (site && drainage) {
    const pull = worldLandPull(width, height, drainage, resources);
    for (let cell = 0; cell < site.length; cell++) site[cell] = site[cell]! + pull[cell]!;
  }

  // Where everything is: nested patches of ground, and settlements on open ground
  const allCells = Array.from({ length: width * height }, (_, index) => index);
  const shore = worldShoreNear((cell) => kindOf(cell) === "water", width, height).map((near) => near * 4);
  const asksShore = (draft: (typeof drafts)[number]) =>
    !!draft.brief && worldAsksShore([draft.brief.name, draft.brief.note, ...draft.brief.tags]);
  const isle = islands && shaped ? landStretches(shaped.land.isWater, width) : null;
  for (let depth = 0; depth <= (earthGround ? -1 : settlementsDepth); depth++) {
    const random = worldStream(seed, "positions", depth);
    const groups = new Map<number | null, number[]>();
    for (const { draft, index } of atDepth(depth))
      groups.set(draft.parent, [...(groups.get(draft.parent) ?? []), index]);
    const taken: number[] = [];
    for (const [parent, members] of groups) {
      const area = parent === null ? allCells : (drafts[parent]!.cells ?? allCells);
      const open = area.filter((cell) => kindOf(cell) === "open");
      const candidates = open.length > 0 ? open : area.length > 0 ? area : allCells;
      const cells =
        site && depth === settlementsDepth
          ? settleCells(
              candidates,
              members.map((member) => drafts[member]!.size ?? 0),
              taken,
              site,
              width,
              random,
              members.map((member) => (asksShore(drafts[member]!) ? shore : null)),
              isle,
            )
          : spreadCells(candidates, members.length, taken, width, random);
      taken.push(...cells);
      if (depth < settlementsDepth) {
        const parts = partition(area.length > 0 ? area : allCells, cells, width);
        members.forEach((member, position) => {
          drafts[member]!.cell = cells[position]!;
          drafts[member]!.cells = parts[position]!;
        });
      } else {
        members.forEach((member, position) => (drafts[member]!.cell = cells[position]!));
      }
    }
  }

  // Places the brief says lie a day's walk (an hour up the river, two days' ride) from another are laid that far off.
  if (generatorVersion >= 11 && !earthGround && brief) layBriefDistances();
  function layBriefDistances() {
    const towns = atDepth(settlementsDepth).filter((entry) => entry.draft.brief && entry.draft.cell !== undefined);
    const said = worldBriefDistances(
      brief!.premise,
      towns.map(({ draft }) => {
        const size = kit.sizes.find((each) => each.id === draft.brief!.size);
        return {
          name: draft.brief!.name,
          size: size ? `${size.id} ${size.label}`.toLowerCase() : undefined,
          tags: draft.brief!.tags,
          note: draft.brief!.note,
          start: draft.brief!.start,
        };
      }),
    );
    if (!said.length) return;
    const perCell = WORLD_DAYS_PER_CELL[kit.scale] ?? 1 / 4;
    const byName = new Map(towns.map((entry) => [nameKey(entry.draft.brief!.name), entry.draft]));
    const others = () =>
      atDepth(settlementsDepth).flatMap((entry) => (entry.draft.cell !== undefined ? [entry.draft] : []));
    const xy = (cell: number) => [cell % width, Math.floor(cell / width)] as const;
    const apart = (a: number, b: number) => Math.hypot(xy(a)[0] - xy(b)[0], xy(a)[1] - xy(b)[1]);
    const fixed = new Set<Draft>();
    for (const each of said) {
      const draft = byName.get(nameKey(each.place));
      const from = byName.get(nameKey(each.from));
      if (!draft || !from || fixed.has(draft)) continue;
      fixed.add(from);
      // (ways wind: a day's road is a little less than a day in a straight line)
      const want = Math.max(1.5, each.days / perCell / 1.25);
      const now = apart(draft.cell!, from.cell!);
      if (Math.abs(now - want) <= Math.max(1, want * 0.35)) {
        fixed.add(draft);
        continue;
      }
      const near = others().filter((other) => other !== draft);
      let best: { cell: number; miss: number } | null = null;
      for (const cell of allCells) {
        if (kindOf(cell) !== "open") continue;
        if (near.some((other) => apart(other.cell!, cell) < 2)) continue;
        const miss =
          Math.abs(apart(cell, from.cell!) - want) +
          (asksShore(draft) ? shore[cell]! / 4 : 0) +
          (isle && isle[cell] === isle[from.cell!] ? 4 : 0);
        if (!best || miss < best.miss) best = { cell, miss };
      }
      if (!best || best.miss >= Math.abs(now - want)) continue;
      draft.cell = best.cell;
      fixed.add(draft);
      // it now lies in whichever outer place holds that ground, unless the brief named the one it is in
      if (!draft.brief?.parent && settlementsDepth > 0) {
        const holder = atDepth(settlementsDepth - 1).find((entry) => entry.draft.cells?.includes(best!.cell));
        if (holder) draft.parent = holder.index;
      }
    }
  }

  // Who lives where: one culture per top place, mostly kept by the layers inside it
  const cultures = kit.cultures.map((culture) => culture.id);
  for (let depth = 0; depth <= Math.min(settlementsDepth + 1, kit.layers.length - 1); depth++) {
    const random = worldStream(seed, "cultures", depth);
    atDepth(depth).forEach(({ draft }, position) => {
      if (draft.parent === null) draft.culture = position === 0 ? cultures[0]! : pick(cultures, random);
      else {
        const inherited = drafts[draft.parent]!.culture ?? cultures[0]!;
        draft.culture = depth === 1 && cultures.length > 1 && random() < 0.25 ? pick(cultures, random) : inherited;
      }
    });
  }

  // Settlements: size on the kit's ladder (few big, many small), prosperity, tags
  const settlements = atDepth(settlementsDepth);
  const ladder = kit.sizes.length;
  if (!siteAware) sizeSettlements();
  {
    const random = worldStream(seed, "prosperity");
    for (const { draft } of settlements) {
      const roll = random();
      draft.prosperity = roll < 0.25 ? "struggling" : roll < 0.75 ? "modest" : "thriving";
    }
  }
  {
    const random = worldStream(seed, "tags");
    const kitTags = kit.placeTags.map((tag) => tag.id);
    const situationOf = (cell: number) => {
      const fits = new Set<string>();
      const [x0, y0] = [cell % width, Math.floor(cell / width)];
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const [x, y] = [x0 + dx, y0 + dy];
          if (x < 0 || y < 0 || x >= width || y >= height) continue;
          const entry = terrain[kinds[y * width + x]!]!;
          const beside = Math.max(Math.abs(dx), Math.abs(dy)) <= 1;
          if (beside && entry.kind === "water") fits.add("water");
          // Generator 7: a river big enough to sail beside it (for a river port, a ferry; not a sea port).
          if (beside && (drainage?.riverAt.get(y * width + x) ?? 0) >= 3) fits.add("river");
          if (entry.kind === "barrier" || HILL_GROUND.test(entry.id) || /asteroid|debris/.test(entry.id))
            fits.add("heights");
          if (beside && WOODED_GROUND.test(entry.id)) fits.add("woods");
          // A farm needs workable ground beside it: fields, or open ground that is neither wood nor waste.
          if (
            beside &&
            (FERTILE_GROUND.test(entry.id) ||
              (entry.kind === "open" && !WOODED_GROUND.test(entry.id) && !POOR_GROUND.test(entry.id)))
          )
            fits.add("fields");
        }
      return fits;
    };
    for (const { draft } of settlements) {
      if (draft.brief?.tags.length) {
        draft.tags = [...draft.brief.tags];
        continue;
      }
      const roll = random();
      const count = kitTags.length === 0 ? 0 : roll < 0.3 ? 0 : roll < 0.8 ? 1 : 2;
      const tags = new Set<string>();
      if (!siteAware) {
        while (tags.size < Math.min(count, kitTags.length)) tags.add(pick(kitTags, random));
      } else {
        // Situation (generator 5): a tag the ground around it fits is likelier, one it does not fit never
        // drawn, and a sizable settlement on a shore is mostly a port when the kit has one.
        const fits = situationOf(draft.cell!);
        const fitsTag = (tag: string) => {
          const needs = worldTagSituation(tag);
          return !needs || fits.has(needs) || (needs === "water" && fits.has("river") && RIVER_TAGS.test(tag));
        };
        const weights = kitTags.map((tag): number => (!worldTagSituation(tag) ? 1 : fitsTag(tag) ? 3 : 0));
        const port =
          kitTags.find((tag) => worldTagSituation(tag) === "water" && fits.has("water")) ??
          kitTags.find((tag) => worldTagSituation(tag) === "water" && fitsTag(tag));
        if (port && (draft.size ?? 0) >= 1 && random() < 0.6) tags.add(port);
        while (tags.size < count) {
          const total = weights.reduce((sum, weight, index) => sum + (tags.has(kitTags[index]!) ? 0 : weight), 0);
          if (total <= 0) break;
          let at = random() * total;
          const next = kitTags.findIndex((tag, index) => !tags.has(tag) && (at -= weights[index]!) < 0);
          tags.add(kitTags[next < 0 ? kitTags.length - 1 : next]!);
        }
        // Generator 7: a resource beside it is what it lives by, so it carries the setting's tag for it
        // (one its ground fits).
        const [x0, y0] = [draft.cell! % width, Math.floor(draft.cell! / width)];
        for (const resource of resources) {
          if (tags.size >= 3) break;
          if (Math.max(Math.abs(resource.at.x - x0), Math.abs(resource.at.y - y0)) > 1) continue;
          const tag = kitTags.find((each) => WORLD_RESOURCE_TAG_WORDS[resource.kind].test(each) && fitsTag(each));
          if (tag) tags.add(tag);
        }
      }
      draft.tags = [...tags];
    }
  }

  // Inside the one town: the layer below the settlements, for a world of one site or town
  if (deepest > settlementsDepth) {
    const main = settlements.reduce(
      (best, entry) => ((entry.draft.size ?? 0) > (best.draft.size ?? 0) ? entry : best),
      settlements[0]!,
    );
    const random = worldStream(seed, "inside", main.index);
    const own = briefPlaces.filter((place) => depthOfLayer.get(place.layer) === deepest);
    const drawn = strict ? 0 : kit.scale === "site" ? between(3, 6, random) : between(4, 8, random);
    const count = Math.max(own.length, drawn);
    const near = (center: number) =>
      allCells.filter(
        (cell) =>
          Math.abs((cell % width) - (center % width)) <= 3 &&
          Math.abs(Math.floor(cell / width) - Math.floor(center / width)) <= 3,
      );
    const cells = spreadCells(near(main.draft.cell!), count, [], width, random);
    for (let index = 0; index < count; index++) {
      // A place the brief puts in one of the settlements goes there; every other is in the main one.
      const named = own[index]?.parent ? briefIndex.get(nameKey(own[index]!.parent!)) : undefined;
      const home = named !== undefined && drafts[named]!.depth === settlementsDepth ? named : main.index;
      const free =
        home === main.index ? cells[index]! : spreadCells(near(drafts[home]!.cell!), 1, [], width, random)[0]!;
      const cell =
        generatorVersion >= 11 && own[index] && worldStandsInStreets(own[index]!) ? drafts[home]!.cell! : free;
      drafts.push({
        depth: deepest,
        parent: home,
        ...(own[index] ? { brief: own[index] } : {}),
        cell,
        culture: drafts[home]!.culture,
        tags: own[index]?.tags ? [...own[index]!.tags] : [],
      });
      // So the party can start inside the town, where the brief says.
      if (own[index]) briefIndex.set(nameKey(own[index]!.name), drafts.length - 1);
    }
  }

  // Names: the brief's own, each culture's pool, then seeded names (numbered layers before v11).
  {
    const used = new Set([
      ...briefPlaces.map((place) => nameKey(place.name)),
      ...drafts.flatMap((draft) => (draft.name ? [nameKey(draft.name)] : [])),
    ]);
    const pools = new Map(
      (brief?.placeNames ?? []).map((group) => {
        const random = worldStream(seed, "names", group.culture);
        return [
          group.culture,
          group.names
            .map((name) => ({ name, order: random() }))
            .sort((a, b) => a.order - b.order)
            .map((entry) => entry.name),
        ];
      }),
    );
    const numbered = new Map<string, number>();
    const generated = settingPlaceNames(seed, kit);
    for (const draft of drafts) {
      if (draft.brief) {
        draft.name = draft.brief.name;
        continue;
      }
      // On Earth, a real place keeps its real name.
      if (draft.name) continue;
      const pool = [pools.get(draft.culture ?? "") ?? [], ...pools.values()];
      // So does the part of a real city: Pilsen, not an invented "Port Oakton" (its best-known quarters in their order).
      const town = brief?.earth && draft.parent !== null ? drafts[draft.parent]! : undefined;
      let name =
        town?.depth === settlementsDepth
          ? worldCityQuarters(town.name ?? "")?.find((each) => !used.has(nameKey(each)))
          : undefined;
      for (const names of name ? [] : pool) {
        while (names.length > 0 && !name) {
          const next = names.shift()!;
          if (!used.has(nameKey(next))) name = next;
        }
        if (name) break;
      }
      if (!name && generatorVersion >= 11) {
        do {
          name = generated(draft.culture ?? "");
        } while (used.has(nameKey(name)));
      }
      // Kept byte-for-byte for recipes saved by generators 1–10.
      if (!name) {
        const layer = kit.layers[draft.depth]!;
        do {
          const n = (numbered.get(layer.id) ?? 0) + 1;
          numbered.set(layer.id, n);
          name = `${layer.label} ${n}`;
        } while (used.has(nameKey(name)));
      }
      used.add(nameKey(name));
      draft.name = name;
    }
  }

  // The setup's world overview tells distances between the map's own places, by the names they were just given ("a day's
  // walk down the east road lies Ardevain"): those places are laid that far off too (OSE playtest 2027-01-01: the first
  // quest's town a day away in the overview, 22 days on the map).
  if (generatorVersion >= 11 && !earthGround && brief?.overview) layOverviewDistances(brief.overview);
  function layOverviewDistances(text: string) {
    const towns = atDepth(settlementsDepth).filter((entry) => entry.draft.cell !== undefined && entry.draft.name);
    if (towns.length < 2) return;
    const xy = (cell: number) => [cell % width, Math.floor(cell / width)] as const;
    const apart = (a: number, b: number) => Math.hypot(xy(a)[0] - xy(b)[0], xy(a)[1] - xy(b)[1]);
    // the overview is told from where the party starts: the same town the start below picks, and it stays
    const greatest = towns.reduce((best, entry) => ((entry.draft.size ?? 0) > (best.draft.size ?? 0) ? entry : best));
    const asked = brief?.startSize ? kit.sizes.findIndex((size) => size.id === brief.startSize) : -1;
    const rankOff = (draft: Draft) => Math.abs((draft.size ?? 0) - asked);
    const start =
      towns.find((entry) => entry.draft.brief?.start)?.draft ??
      (asked < 0
        ? greatest.draft
        : [...towns]
            .map((entry) => entry.draft)
            .sort(
              (a, b) =>
                rankOff(a) - rankOff(b) || apart(a.cell!, greatest.draft.cell!) - apart(b.cell!, greatest.draft.cell!),
            )[0]!);
    const said = worldBriefDistances(
      text,
      towns.map(({ draft }) => ({
        name: draft.name!,
        size: (() => {
          const size = draft.size === undefined ? undefined : kit.sizes[draft.size];
          return size ? `${size.id} ${size.label}`.toLowerCase() : undefined;
        })(),
        tags: draft.tags,
        start: draft === start,
      })),
    );
    if (!said.length) return;
    const perCell = WORLD_DAYS_PER_CELL[kit.scale] ?? 1 / 4;
    const byName = new Map(towns.map((entry) => [nameKey(entry.draft.name!), entry.draft]));
    const fixed = new Set<Draft>([start]);
    for (const each of said) {
      const draft = byName.get(nameKey(each.place));
      const from = byName.get(nameKey(each.from));
      if (!draft || !from || draft === from) continue;
      // the start and a place already laid stay; the other one moves
      const mover = !fixed.has(draft) ? draft : !fixed.has(from) ? from : undefined;
      if (!mover) continue;
      const anchor = mover === draft ? from : draft;
      const want = Math.max(1.5, each.days / perCell / 1.25);
      const now = apart(draft.cell!, from.cell!);
      fixed.add(anchor);
      if (Math.abs(now - want) <= Math.max(1, want * 0.35)) {
        fixed.add(mover);
        continue;
      }
      // a town of the asked starting size may not come nearer the greatest town than the start, or the start would change
      const keepsStart = (cell: number) =>
        asked < 0 ||
        rankOff(mover) > rankOff(start) ||
        apart(cell, greatest.draft.cell!) > apart(start.cell!, greatest.draft.cell!);
      const near = towns.map((entry) => entry.draft).filter((other) => other !== mover);
      let best: { cell: number; miss: number } | null = null;
      for (const cell of allCells) {
        if (kindOf(cell) !== "open") continue;
        if (near.some((other) => apart(other.cell!, cell) < 2) || !keepsStart(cell)) continue;
        const miss = Math.abs(apart(cell, anchor.cell!) - want) + (asksShore(mover) ? shore[cell]! / 4 : 0);
        if (!best || miss < best.miss) best = { cell, miss };
      }
      if (!best || best.miss >= Math.abs(now - want)) continue;
      mover.cell = best.cell;
      fixed.add(mover);
      if (!mover.brief?.parent && settlementsDepth > 0) {
        const holder = atDepth(settlementsDepth - 1).find((entry) => entry.draft.cells?.includes(best!.cell));
        if (holder) mover.parent = holder.index;
      }
    }
  }

  // Generator 4: fields and suburbs only near the settlements, before the ways are laid over the ground.
  // On Earth a real city's built-up ground is as wide as its people make it (about 5.5 km across a
  // million, 34 km for Tokyo's 37), with its fields a few kilometres further.
  const kmPerCell = WORLD_DAYS_PER_CELL[kit.scale] * WORLD_EARTH_KM_PER_DAY;
  const realReach = (draft: Draft) => {
    if (!draft.pop) return undefined;
    const suburb = Math.sqrt(draft.pop) / 180 / kmPerCell;
    return { suburb, fields: suburb + 3 / kmPerCell };
  };
  if (generatorVersion >= 4)
    worldCultivate(
      seed,
      terrain,
      kinds,
      width,
      height,
      settlements.map(({ draft }) => ({
        cell: draft.cell!,
        tier: ladder > 1 ? Math.round((draft.size! / (ladder - 1)) * 3) : 3,
        ...(realReach(draft) ? { reach: realReach(draft)! } : {}),
      })),
    );
  // Generator 10: a built-up setting's city only around its settlements.
  if (generatorVersion >= 10)
    worldUrbanize(
      seed,
      terrain,
      kinds,
      width,
      height,
      settlements.map(({ draft }) => ({
        cell: draft.cell!,
        tier: ladder > 1 ? Math.round((draft.size! / (ladder - 1)) * 3) : 3,
      })),
    );

  const places: WorldPlace[] = drafts.map((draft, index) => {
    const cell = draft.cell ?? 0;
    const settlement = draft.depth === settlementsDepth;
    return {
      id: `p${index}`,
      name: draft.name!,
      layer: kit.layers[draft.depth]!.id,
      depth: draft.depth,
      parentId: draft.parent === null ? null : `p${draft.parent}`,
      at: { x: cell % width, y: Math.floor(cell / width) },
      culture: draft.culture ?? cultures[0]!,
      ...(settlement ? { size: kit.sizes[draft.size!]!.id, rank: draft.size!, prosperity: draft.prosperity! } : {}),
      // (never where the party begins: it starts among people)
      ...(settlement && draft.brief?.abandoned && !draft.brief.start ? { abandoned: true as const } : {}),
      tags: draft.tags ?? (draft.brief?.tags ? [...draft.brief.tags] : []),
      ...(draft.brief?.note ? { note: draft.brief.note } : {}),
      ...(draft.brief?.lore?.length ? { lore: [...draft.brief.lore] } : {}),
      named: Boolean(draft.brief),
    };
  });

  const links = compileLinks(
    kit,
    kinds,
    terrain,
    width,
    places.filter((place) => place.depth === settlementsDepth),
    generatorVersion >= 8 && drainage
      ? {
          rivers: new Set(drainage.riverAt.keys()),
          crossOnly: generatorVersion >= 10,
          lanes: generatorVersion >= 12,
        }
      : undefined,
  );

  // Generator 10: ruins where the old world's towns and highways stood.
  if (generatorVersion >= 10) {
    const fast = worldPublicWays(kit)
      .filter((way) => (way.crosses ?? "open") === "open")
      .sort((a, b) => (b.speed ?? 1) - (a.speed ?? 1))[0];
    worldRuinsLaid(
      seed,
      terrain.map((entry, index) => ({ id: entry.id ?? String(index), kind: entry.kind })),
      kinds,
      width,
      height,
      settlements.map(({ draft }) => ({
        cell: draft.cell!,
        tier: ladder > 1 ? Math.round((draft.size! / (ladder - 1)) * 3) : 3,
      })),
      links
        .filter((link) => link.path && (/highway|motorway|freeway|interstate/i.test(link.way) || link.way === fast?.id))
        .map((link) => link.path!),
      new Set(drainage?.riverAt.keys() ?? []),
    );
  }

  // Generator 7: a ford where a way over open ground crosses a river, and the settlements beside it a
  // crossing (its tag, where the setting has one).
  if (drainage) {
    const settledCells = new Set(settlementIdsCells());
    const overland = links.filter(
      (link) => link.path || (kit.travel.find((way) => way.id === link.way)?.crosses ?? "open") === "open",
    );
    const at = new Map(places.map((place) => [place.id, place.at]));
    const fords = worldRoadFords(
      width,
      height,
      drainage.riverAt,
      overland.map((link) => ({ from: at.get(link.from)!, to: at.get(link.to)!, path: link.path })),
      settledCells,
      (cell) => kindOf(cell) === "water",
    );
    resources.push(...fords);
    const crossing = kit.placeTags.map((tag) => tag.id).find((tag) => WORLD_RESOURCE_TAG_WORDS.ford.test(tag));
    if (crossing)
      for (const place of places) {
        if (place.depth !== settlementsDepth || place.named || place.tags.length >= 3 || place.tags.includes(crossing))
          continue;
        if (fords.some((ford) => Math.max(Math.abs(ford.at.x - place.at.x), Math.abs(ford.at.y - place.at.y)) <= 1))
          place.tags.push(crossing);
      }
  }
  function settlementIdsCells() {
    return places.filter((place) => place.depth === settlementsDepth).map((place) => place.at.y * width + place.at.x);
  }

  // Where the party starts: the brief's starting place (or the first settlement inside it), else the
  // biggest settlement of the first outermost place.
  const startBrief = briefPlaces.find((place) => place.start);
  const startDraft = startBrief ? briefIndex.get(nameKey(startBrief.name)) : undefined;
  const settlementIds = places.filter((place) => place.depth === settlementsDepth);
  const within = (place: WorldPlace, ancestorId: string): boolean => {
    for (
      let at: WorldPlace | undefined = place;
      at;
      at = at.parentId ? places[Number(at.parentId.slice(1))] : undefined
    ) {
      if (at.id === ancestorId) return true;
    }
    return false;
  };
  const startFrom =
    startDraft !== undefined
      ? (settlementIds.find((place) => within(place, `p${startDraft}`)) ?? places[startDraft])
      : undefined;
  const greatest = settlementIds.reduce(
    (best, place) => ((place.rank ?? 0) > (best.rank ?? 0) ? place : best),
    settlementIds[0]!,
  );
  // The size the player asked to start in: the one nearest the greatest town, so there is a world round it.
  const asked = brief?.startSize ? kit.sizes.findIndex((size) => size.id === brief.startSize) : -1;
  const off = (place: WorldPlace) => Math.hypot(place.at.x - greatest.at.x, place.at.y - greatest.at.y);
  const fallback =
    asked < 0
      ? greatest
      : [...settlementIds].sort(
          (a, b) => Math.abs((a.rank ?? 0) - asked) - Math.abs((b.rank ?? 0) - asked) || off(a) - off(b),
        )[0]!;

  // Generator 2: sites out of the settlements, after everything else, so they change nothing else.
  // Never in a strict world, which holds the brief's places and nothing invented beside them.
  if (generatorVersion >= 2 && !strict)
    places.push(...compileSites(seed, kit, places, kindOf, width, height, settlementsDepth));

  return {
    generatorVersion,
    seed,
    width,
    height,
    terrain: terrain.map((entry) => entry.id),
    ground: Array.from(kinds, (index) => index.toString(36)).join(""),
    places,
    links,
    startId: (startFrom ?? fallback).id,
    ...(drainage ? { rivers: drainage.rivers, resources } : {}),
  };
}

// Generator 11. Each kit/culture has an independent stream: names never consume placement randomness.
// The cartesian vocabulary is walked without replacement; a second compound extends it if exhausted.
function settingPlaceNames(seed: number, kit: WorldKit): (culture: string) => string {
  const family = worldKitArtFamily(kit) ?? genreArtFamily(kit.label, kit.summary);
  const cyber =
    family === "scifi" &&
    /cyber|megacity|arcology/i.test(
      `${kit.id} ${kit.label} ${kit.summary} ${kit.layers.map((layer) => layer.id).join(" ")}`,
    );
  const variant = worldKitVariant(kit);
  const vocab =
    variant === "korean"
      ? [
          "Han Cheong Dong Seo Nam Buk Song Gyeong Jeon Hwa Pyeong Gang An Yang Sin Cheon Geum Baek",
          "-ri -dong -gol -chon ju won seong san do po gang nae",
        ]
      : variant === "japanese"
        ? [
            "Aki Fuji Hana Kawa Kita Matsu Mori Naka Nishi Oka Sakura Shira Taka Yama Yoshi Kuro Hiro Tsuru",
            "mura machi zawa hara kawa yama saki shima da ta oka hama",
          ]
        : variant === "norse"
          ? [
              "Arn Bjorn Eld Falk Grim Hrafn Holm Kald Lund Orm Sig Skar Stein Sol Thor Ulf Vind",
              "gard stad vik fjord nes dal by heim borg",
            ]
          : variant === "arabian"
            ? [
                "Qasr Wadi Bir Ain Tell Jabal Dar Ras Bab",
                "al-Rih al-Nur al-Qamar al-Safa al-Milh al-Zahra al-Nakhl al-Bahr al-Shams al-Fidda al-Warda al-Saqr al-Yasmin",
              ]
            : variant === "pirate"
              ? [
                  "Gull Coral Salt Palm Storm Rum Shark Turtle Anchor Gallows Silver Pearl Parrot Cutlass Hangman's Lantern",
                  "Cay Bay Cove Harbor Reef Point Haven Landing",
                ]
              : variant === "western"
                ? [
                    "Dry Dusty Silver Copper Red Lone Broken Coyote Eagle Bitter Sage Cotton Buffalo Rattlesnake Mesquite Widow's",
                    "Creek Gulch Springs Flats Bluff Ridge Rock Crossing Wells",
                  ]
                : family === "wuxia"
                  ? [
                      "Qing Yun Bai Jin Long Shan Hai Yue Feng Tian Lin Nan Bei Dong Xi He",
                      "an zhou shan cheng ning yang guan ping ling kou yuan xiang",
                    ]
                  : family === "modern" || family === "jazz_age"
                    ? [
                        "Ash Alder Brook Bracken Elm Hart Hazel Kings Mill Oak Reed Rose West Whit Willow Wood",
                        "ford ton ham bury wick bridge field haven brook vale",
                      ]
                    : family === "wasteland"
                      ? [
                          "Ash Rust Dust Cinder Scrap Salt Flint Iron Bone Red Dry Broken Last Scorch Soot Dead",
                          "well yard ridge shelter camp hollow watch reach pit crossing",
                        ]
                      : cyber
                        ? [
                            "Chrome Neon Cobalt Circuit Copper Helix Vector Prism Relay Static Quartz Ion Flux Signal Delta Vertex",
                            "Ward Block District Stack Hub Loop Grid Spire",
                          ]
                        : family === "scifi"
                          ? [
                              "Aster Kepler Vela Rigel Carina Lyra Cygnus Altair Nadir Zenith Apogee Meridian Helix Vega Pulsar Quasar",
                              "Station Colony Anchorage Outpost Relay Haven Array Reach",
                            ]
                          : [
                              "Ael Bel Cor Dor El Fen Gal Har Is Kel Lor Mor Nor Or Pel Quin Ril Syl Tal Val Wyn Yll",
                              "ador ath enor eth ilor imar ond oris oth uin yth aren",
                            ];
  const stems = vocab[0]!.split(" ");
  const ends = vocab[1]!.split(" ");
  const prefixes =
    (family === "modern" || family === "jazz_age") && variant !== "western" ? ["", "New ", "North ", "East "] : [""];
  const joiner = family === "scifi" || ["arabian", "pirate", "western"].includes(variant ?? "") ? " " : "";
  const states = new Map<string, { offset: number; next: number }>();
  const capacity = stems.length * ends.length * prefixes.length;
  return (culture) => {
    let state = states.get(culture);
    if (!state) {
      const random = worldStream(seed, "place-names-v11", kit.id, culture);
      state = { offset: Math.floor(random() * capacity), next: 0 };
      states.set(culture, state);
    }
    // 97 is coprime to each vocabulary size, so the stride visits every combination once.
    // Higher digits add compounds without a numeric suffix.
    let ordinal = state.next++;
    const parts: string[] = [];
    do {
      const n = (ordinal * 97 + state.offset) % capacity;
      parts.push(
        `${prefixes[Math.floor(n / (stems.length * ends.length))]}${stems[n % stems.length]}${joiner}${ends[Math.floor(n / stems.length) % ends.length]}`,
      );
      ordinal = Math.floor(ordinal / capacity) - 1;
    } while (ordinal >= 0);
    return parts.join("-");
  };
}

// Sites (generator 2): caves, ruins and crypts a few steps out of the settlements

/** The word a site of each kind is named with, by the setting's art family. */
const SITE_WORDS: Record<string, Record<"cave" | "ruins" | "dungeon", string>> = {
  default: { cave: "Caves", ruins: "Ruins", dungeon: "Crypt" },
  modern: { cave: "Caves", ruins: "Ruins", dungeon: "Tunnels" },
  jazz_age: { cave: "Caves", ruins: "Ruins", dungeon: "Tunnels" },
  scifi: { cave: "Tunnels", ruins: "Derelict", dungeon: "Bunker" },
  wasteland: { cave: "Caves", ruins: "Ruins", dungeon: "Bunker" },
};

/** Up to two sites in each region (the layer the settlements are in), each beside one of its settlements:
 *  on open ground two to four cells out, in the layer inside the settlements, named after the settlement
 *  and what it is ("Hollin Caves"). The kinds are the setting's own scenes that are caves, ruins or
 *  dungeons, else all three. A kit with no layer inside its settlements has no sites. */
function compileSites(
  seed: number,
  kit: WorldKit,
  places: WorldPlace[],
  kindOf: (cell: number) => string,
  width: number,
  height: number,
  settlementsDepth: number,
): WorldPlace[] {
  const inner = kit.layers[settlementsDepth + 1];
  if (!inner) return [];
  const words = SITE_WORDS[worldKitArtFamily(kit) ?? ""] ?? SITE_WORDS.default!;
  const sceneKinds = [
    ...new Set(
      (kit.scenes ?? [])
        .map((scene) => scene.like)
        .filter(
          (like): like is "cave" | "ruins" | "dungeon" => like === "cave" || like === "ruins" || like === "dungeon",
        ),
    ),
  ];
  const kinds = sceneKinds.length ? sceneKinds : (["cave", "ruins", "dungeon"] as const);
  const settlements = places.filter((place) => place.depth === settlementsDepth);
  const taken = new Set(places.map((place) => place.at.y * width + place.at.x));
  const names = new Set(places.map((place) => place.name.toLowerCase()));
  const regions = new Map<string, WorldPlace[]>();
  for (const settlement of settlements) {
    const key = settlement.parentId ?? "";
    regions.set(key, [...(regions.get(key) ?? []), settlement]);
  }
  const sites: WorldPlace[] = [];
  for (const [region, members] of regions) {
    const random = worldStream(seed, "sites", region);
    const count = Math.min(members.length, between(1, 2, random));
    const order = [...members];
    for (let index = order.length - 1; index > 0; index--) {
      const other = Math.floor(random() * (index + 1));
      [order[index], order[other]] = [order[other]!, order[index]!];
    }
    const chosen = order.slice(0, count);
    for (const settlement of chosen) {
      const open: number[] = [];
      for (let dy = -4; dy <= 4; dy++)
        for (let dx = -4; dx <= 4; dx++) {
          const [x, y] = [settlement.at.x + dx, settlement.at.y + dy];
          const far = Math.max(Math.abs(dx), Math.abs(dy));
          if (far < 2 || x < 1 || y < 1 || x >= width - 1 || y >= height - 1) continue;
          const cell = y * width + x;
          if (!taken.has(cell) && kindOf(cell) === "open") open.push(cell);
        }
      const kind = pick(kinds, random);
      const name = `${settlement.name} ${words[kind]}`;
      if (!open.length || names.has(name.toLowerCase())) continue;
      const cell = pick(open, random);
      taken.add(cell);
      names.add(name.toLowerCase());
      sites.push({
        id: `p${places.length + sites.length}`,
        name,
        layer: inner.id,
        depth: settlementsDepth + 1,
        parentId: settlement.id,
        at: { x: cell % width, y: Math.floor(cell / width) },
        culture: settlement.culture,
        // Named for what it is ("Ruins"), never tagged: a kit's tags are its own words.
        tags: [],
        named: false,
      });
    }
  }
  return sites;
}

// Links: a connected web over the settlements, each trip by the way that fits the ground

/** The ways between settlements: a connected web over them, each trip by the way that fits the ground.
 *  Exported for the edit layer, which lays them again when places move or the ground is painted. */
export function compileLinks(
  kit: WorldKit,
  kinds: Uint8Array,
  terrain: Array<{ kind: string; id?: string }>,
  width: number,
  settlements: WorldPlace[],
  /** Generator 8: lay the ways over land along the land (round ranges, through passes, over rivers where
   *  they must), the rivers' cells given. */
  routed?: { rivers: ReadonlySet<number>; crossOnly?: boolean; lanes?: boolean },
): WorldLink[] {
  if (settlements.length < 2) return [];
  const distance = (a: WorldPlace, b: WorldPlace) => Math.hypot(a.at.x - b.at.x, a.at.y - b.at.y);
  const pairs = new Set<string>();
  const edges: Array<[number, number]> = [];
  const add = (a: number, b: number) => {
    const key = a < b ? `${a}:${b}` : `${b}:${a}`;
    if (a === b || pairs.has(key)) return;
    pairs.add(key);
    edges.push(a < b ? [a, b] : [b, a]);
  };
  // A minimum spanning tree keeps every settlement reachable (Prim's, ties by order).
  const inTree = new Set<number>([0]);
  while (inTree.size < settlements.length) {
    let best: [number, number] | null = null;
    let bestDistance = Infinity;
    for (const a of inTree) {
      settlements.forEach((place, b) => {
        if (inTree.has(b)) return;
        const d = distance(settlements[a]!, place);
        if (d < bestDistance) {
          best = [a, b];
          bestDistance = d;
        }
      });
    }
    const [a, b] = best!;
    add(a, b);
    inTree.add(b);
  }
  // Then each settlement's nearest neighbour, so the web has loops rather than one long chain.
  settlements.forEach((place, a) => {
    let nearest = -1;
    let nearestDistance = Infinity;
    settlements.forEach((other, b) => {
      if (a === b) return;
      const d = distance(place, other);
      if (d < nearestDistance) {
        nearest = b;
        nearestDistance = d;
      }
    });
    if (nearest >= 0) add(a, nearest);
  });

  const ways = worldPublicWays(kit).map((way) => ({
    id: way.id,
    crosses: way.crosses ?? "open",
    speed: way.speed ?? 1,
  }));
  const first = (crosses: string) => ways.find((way) => way.crosses === crosses);
  const fastest = (crosses: string) =>
    ways
      .filter((way) => way.crosses === crosses)
      .reduce<(typeof ways)[number] | undefined>(
        (best, way) => (!best || way.speed > best.speed ? way : best),
        undefined,
      );
  const daysPerCell = WORLD_DAYS_PER_CELL[kit.scale];
  edges.sort((left, right) => left[0] - right[0] || left[1] - right[1]);
  if (routed) {
    const ways = routeLinks(edges);
    return !routed.lanes ? ways : [...ways, ...worldSeaLanes(kit, kinds, terrain, width, settlements, ways)];
  }
  return edges.map(([a, b]) => {
    const from = settlements[a]!;
    const to = settlements[b]!;
    // What the straight line between them crosses decides the way: a barrier needs a way that
    // crosses anything (the kit's first), mostly water the fastest boat, otherwise the fastest way
    // over open ground.
    const steps = Math.max(1, Math.ceil(distance(from, to)));
    let water = 0;
    let barrier = false;
    for (let step = 0; step <= steps; step++) {
      const x = Math.round(from.at.x + ((to.at.x - from.at.x) * step) / steps);
      const y = Math.round(from.at.y + ((to.at.y - from.at.y) * step) / steps);
      const kind = terrain[kinds[y * width + x]!]!.kind;
      if (kind === "barrier") barrier = true;
      if (kind === "water") water++;
    }
    const overWater = water / (steps + 1) > 0.3;
    const way =
      (barrier ? first("any") : overWater ? (fastest("water") ?? first("any")) : fastest("open")) ??
      first("open") ??
      fastest("any") ??
      ways[0]!;
    const days = Math.max(0.001, Math.round(((distance(from, to) * daysPerCell) / way.speed) * 1000) / 1000);
    return { from: from.id, to: to.id, way: way.id, days };
  });

  /** Generator 8: the ways laid along the land, shortest first so the longer ones join them. */
  function routeLinks(sorted: Array<[number, number]>): WorldLink[] {
    const height = kinds.length / width;
    const cost = Float64Array.from(kinds, (index) => {
      const entry = terrain[index]!;
      return worldStepCost(entry.id ?? "", entry.kind);
    });
    const road = new Set<number>();
    const cellOf = (place: WorldPlace) => place.at.y * width + place.at.x;
    const laid = new Map<string, WorldLink>();
    const byLength = [...sorted].sort(
      (left, right) =>
        distance(settlements[left[0]]!, settlements[left[1]]!) -
          distance(settlements[right[0]]!, settlements[right[1]]!) ||
        left[0] - right[0] ||
        left[1] - right[1],
    );
    for (const [a, b] of byLength) {
      const [from, to] = [settlements[a]!, settlements[b]!];
      const straight = distance(from, to);
      const steps = Math.max(1, Math.ceil(straight));
      let water = 0;
      for (let step = 0; step <= steps; step++) {
        const x = Math.round(from.at.x + ((to.at.x - from.at.x) * step) / steps);
        const y = Math.round(from.at.y + ((to.at.y - from.at.y) * step) / steps);
        if (terrain[kinds[y * width + x]!]!.kind === "water") water++;
      }
      const path = worldLandPath(
        width,
        height,
        cost,
        routed!.rivers,
        road,
        cellOf(from),
        cellOf(to),
        routed!.crossOnly ?? false,
      );
      const length = path ? worldPathLength(path, width) : Infinity;
      // Over the water when there is no way round by land, or the way round is far longer than sailing.
      const boat = fastest("water");
      const sail = boat && water / (steps + 1) > 0.3 && length > straight * 1.6;
      let way: (typeof ways)[number];
      let cells: number[] | undefined;
      if (!path || sail) {
        way = (boat ?? first("any") ?? fastest("open") ?? ways[0])!;
      } else {
        // Over the mountains (a pass the land leaves no way round) by the way that crosses anything.
        const climbs = path.some((cell) => terrain[kinds[cell]!]!.kind === "barrier");
        // A public airline is no way over a pass: an age of planes has roads there (Sonnet modern playtest,
        // 2026-12-23: a town an hour's walk off was reached "by plane", and the 1920s needed an airplane of one's own).
        const over = kit.travel.some((each) => /plane\b/i.test(each.id)) ? undefined : first("any");
        way = ((climbs && over ? over : fastest("open")) ?? first("open") ?? fastest("any") ?? ways[0])!;
        if (way.crosses === "open" || climbs) {
          cells = path;
          for (const cell of path) road.add(cell);
        }
      }
      const days = Math.max(0.001, Math.round((((cells ? length : straight) * daysPerCell) / way.speed) * 1000) / 1000);
      laid.set(`${a}:${b}`, { from: from.id, to: to.id, way: way.id, days, ...(cells ? { path: cells } : {}) });
    }
    return sorted.map(([a, b]) => laid.get(`${a}:${b}`)!);
  }
}

/** The smallest water ships sail between ports on, in cells: a pond or a narrow lake has none. */
const SEA_CELLS = 10;
/** The shortest lane beside a road, in cells. */
const SHORTEST_LANE = 5;

/** The settlements that are ports, each with the cells of open water it lies on. A hamlet is one only when its name or
 *  tags say so. */
export function worldPortWaters(
  kinds: ArrayLike<number>,
  terrain: ReadonlyArray<{ kind: string }>,
  width: number,
  settlements: readonly WorldPlace[],
): { sea: Int32Array; ports: Map<string, number[]> } {
  const height = kinds.length / width;
  const sea = new Int32Array(kinds.length).fill(-1);
  const around = (cell: number) => {
    const [x, y] = [cell % width, Math.floor(cell / width)];
    const near: number[] = [];
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++)
        if ((dx || dy) && x + dx >= 0 && y + dy >= 0 && x + dx < width && y + dy < height)
          near.push((y + dy) * width + x + dx);
    return near;
  };
  const wet = (cell: number) => terrain[kinds[cell]!]?.kind === "water";
  let waters = 0;
  for (let start = 0; start < kinds.length; start++) {
    if (!wet(start) || sea[start] !== -1) continue;
    const cells = [start];
    sea[start] = waters;
    for (const cell of cells)
      for (const next of around(cell))
        if (wet(next) && sea[next] === -1) {
          sea[next] = waters;
          cells.push(next);
        }
    if (cells.length < SEA_CELLS) for (const cell of cells) sea[cell] = -2;
    else waters++;
  }
  const ports = new Map<string, number[]>();
  for (const place of settlements) {
    if (place.abandoned) continue;
    const said = worldAsksShore([place.name, ...place.tags, place.note]);
    if (!place.rank && !said) continue;
    const at = place.at.y * width + place.at.x;
    const beside = around(at);
    // (a port the story names may lie a cell back from the shore)
    const cells = [at, ...beside, ...(said ? beside.flatMap(around) : [])].filter((cell) => sea[cell]! >= 0);
    if (cells.length) ports.set(place.id, [...new Set(cells)]);
  }
  return { sea, ports };
}

/** The lanes ships sail: every port joined to the others on its water, each by the shortest lanes and to its nearest
 *  port. A pair the web above already joins by sea gets no second lane; a pair with a road between them may have both
 *  (ship playtest, 2027-01-02: a world of pirates had two crossings, and its pirate port none). */
function worldSeaLanes(
  kit: WorldKit,
  kinds: Uint8Array,
  terrain: Array<{ kind: string; id?: string }>,
  width: number,
  settlements: WorldPlace[],
  laid: readonly WorldLink[],
): WorldLink[] {
  const boats = kit.scale === "sector" ? [] : worldPublicWays(kit).filter((way) => way.crosses === "water");
  const open = boats.filter((way) => !/river|canal|barge/i.test(way.id));
  const boat = [...open].sort((a, b) => (b.speed ?? 1) - (a.speed ?? 1))[0];
  if (!boat) return [];
  const height = kinds.length / width;
  const { sea, ports } = worldPortWaters(kinds, terrain, width, settlements);
  const ids = [...ports.keys()];
  const dry = Float64Array.from(sea, (water) => (water >= 0 ? 1 : Infinity));
  const sailed = new Set(
    laid.filter((link) => !link.path).flatMap((link) => [`${link.from}:${link.to}`, `${link.to}:${link.from}`]),
  );
  const roads = new Set(
    laid.filter((link) => link.path).flatMap((link) => [`${link.from}:${link.to}`, `${link.to}:${link.from}`]),
  );
  const routes: Array<{ a: number; b: number; cells: number[]; length: number }> = [];
  ids.forEach((from, a) => {
    const reach = seaReach(dry, width, height, ports.get(from)!);
    ids.forEach((to, b) => {
      if (b <= a) return;
      const end = ports.get(to)!.reduce((best, cell) => (reach.far[cell]! < reach.far[best]! ? cell : best));
      if (!Number.isFinite(reach.far[end]!)) return;
      const cells = [end];
      while (reach.back[cells[0]!]! >= 0) cells.unshift(reach.back[cells[0]!]!);
      // (from quay to quay: the cell of water before each town counts too)
      routes.push({ a, b, cells, length: reach.far[end]! + 1 });
    });
  });
  routes.sort((one, other) => one.length - other.length || one.a - other.a || one.b - other.b);
  const group = ids.map((_, index) => index);
  const root = (index: number): number => (group[index] === index ? index : root(group[index]!));
  const joined = new Set<number>();
  const daysPerCell = WORLD_DAYS_PER_CELL[kit.scale];
  return routes.flatMap(({ a, b, cells, length }) => {
    const nearest = !joined.has(a) || !joined.has(b);
    const joins = root(a) !== root(b);
    if (!nearest && !joins) return [];
    const [from, to] = [ids[a]!, ids[b]!];
    group[root(a)] = root(b);
    // Across one bay people take the road: the two share a harbor, and each still sails to a port farther off.
    if (length < SHORTEST_LANE && roads.has(`${from}:${to}`)) return [];
    joined.add(a).add(b);
    if (sailed.has(`${from}:${to}`)) return [];
    const days = Math.max(0.001, Math.round(((length * daysPerCell) / (boat.speed ?? 1)) * 1000) / 1000);
    return [{ from, to, way: boat.id, days, sea: cells }];
  });
}

/** How far each cell of water is from a port's own, and the cell each is reached from. */
function seaReach(dry: Float64Array, width: number, height: number, starts: readonly number[]) {
  const far = new Float64Array(dry.length).fill(Infinity);
  const back = new Int32Array(dry.length).fill(-1);
  let edge = [...starts];
  for (const cell of starts) far[cell] = 0;
  while (edge.length) {
    const next = new Set<number>();
    for (const cell of edge) {
      const [x, y] = [cell % width, Math.floor(cell / width)];
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if ((!dx && !dy) || x + dx < 0 || y + dy < 0 || x + dx >= width || y + dy >= height) continue;
          const to = (y + dy) * width + x + dx;
          const length = far[cell]! + (dx && dy ? Math.SQRT2 : 1) * dry[to]!;
          if (length < far[to]! - 1e-9) {
            far[to] = length;
            back[to] = cell;
            next.add(to);
          }
        }
    }
    edge = [...next];
  }
  return { far, back };
}

/** For the land past the map's edge (beyond.ts): the ground's noise and where a ground class sits from dry
 *  to wet, as the map's own ground is made with. */
export { valueNoise as worldValueNoise, wetness as worldWetness };
