// ──────────────────────────────────────────────
// What kind of planet each world of a star map is (owner, 2027-01-01: "colony towns should get their planet's own
// weather"). The star map draws each `world` place as one of these (client lib/overworld3d/space.js), and the
// climate reads the same pick, so a colony on a red dust world gets dust storms and one on an ice world snow.
// The pick is the one the star map has always made: candidates from the place's tags, the least used first, one
// seeded draw per place, in the world's own place order.
// ──────────────────────────────────────────────
import type { WorldClimateZone, WorldExoticSky } from "./climate.js";

export const WORLD_PLANET_TYPES = Object.freeze([
  "terran_a",
  "terran_b",
  "ocean",
  "desert",
  "ice",
  "lava",
  "barren",
  "rust",
  "gas_a",
  "gas_b",
  "gas_c",
  "toxic",
] as const);
export type WorldPlanetType = (typeof WORLD_PLANET_TYPES)[number];

const GAS = new Set<WorldPlanetType>(["gas_a", "gas_b", "gas_c"]);
const BY_TAG: Readonly<Record<string, readonly WorldPlanetType[]>> = {
  agriculture: ["terran_a", "terran_b", "ocean"],
  mining: ["barren", "rust", "lava"],
  research_station: ["ice", "gas_b", "toxic", "gas_c"],
  trade_hub: ["desert", "ocean", "gas_a"],
  spaceport: ["terran_a", "desert"],
  frontier: ["rust", "ice", "desert"],
  ancient_ruins: ["barren", "toxic", "desert"],
  capital: ["terran_a", "terran_b", "ocean"],
};

/** The star map's own seeded draws (client lib/overworld3d/noise.js rng and strSeed). */
function rng(seed: number): () => number {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function strSeed(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export interface WorldPlanetPlace {
  id: string;
  layer?: string;
  size?: string;
  rank?: number;
  tags?: readonly string[];
}

const cache = new WeakMap<readonly WorldPlanetPlace[], Map<number, Map<string, WorldPlanetType>>>();

/**
 * The planet type of every `world` place that is a planet (a wheel habitat has none), by place id. `seed` is the
 * world's seed (`world.seed`), as the star map reads it.
 */
export function worldPlanetTypes(places: readonly WorldPlanetPlace[], seed: number): Map<string, WorldPlanetType> {
  const bySeed = cache.get(places) ?? new Map<number, Map<string, WorldPlanetType>>();
  cache.set(places, bySeed);
  const hit = bySeed.get(seed);
  if (hit) return hit;
  const out = new Map<string, WorldPlanetType>();
  const used: Partial<Record<WorldPlanetType, number>> = {};
  for (const place of places) {
    if (place.layer !== "world" || place.size === "habitat") continue;
    const rank = place.rank ?? 0;
    const draw = rng(strSeed(place.id) ^ (seed * 977));
    let cand: WorldPlanetType[] = [];
    for (const tag of place.tags ?? []) cand.push(...(BY_TAG[tag] ?? []));
    if (rank >= 3) cand = cand.filter((type) => !GAS.has(type));
    if (rank === 4) cand = ["terran_a"];
    if (!cand.length) cand = WORLD_PLANET_TYPES.filter((type) => rank < 3 || !GAS.has(type));
    cand.sort((a, b) => (used[a] ?? 0) - (used[b] ?? 0) || a.localeCompare(b));
    const least = cand.filter((type) => (used[type] ?? 0) === (used[cand[0]!] ?? 0));
    const type = least[Math.floor(draw() * least.length)]!;
    used[type] = (used[type] ?? 0) + 1;
    out.set(place.id, type);
  }
  bySeed.set(seed, out);
  return out;
}

/**
 * The climate on a planet's surface, where its colonies stand. Null where nobody lives under an open sky: gas giants
 * (their towns float in sealed habitats) and airless barren rocks (domes).
 */
export const WORLD_PLANET_CLIMATE: Readonly<
  Record<
    WorldPlanetType,
    { zone: WorldClimateZone; meanTemp: number; swing: number; wet: number; sandy: boolean; exotic?: WorldExoticSky } | null
  >
> = Object.freeze({
  terran_a: { zone: "oceanic", meanTemp: 11, swing: 7, wet: 0.6, sandy: false },
  terran_b: { zone: "subtropical", meanTemp: 18, swing: 7, wet: 0.65, sandy: false },
  ocean: { zone: "oceanic", meanTemp: 14, swing: 4, wet: 0.8, sandy: false },
  desert: { zone: "hot_desert", meanTemp: 27, swing: 9, wet: 0.08, sandy: true },
  ice: { zone: "ice", meanTemp: -22, swing: 10, wet: 0.3, sandy: false, exotic: "methane" },
  lava: { zone: "hot_desert", meanTemp: 34, swing: 5, wet: 0.05, sandy: false, exotic: "ash" },
  barren: null,
  rust: { zone: "cold_desert", meanTemp: -8, swing: 14, wet: 0.05, sandy: true },
  gas_a: null,
  gas_b: null,
  gas_c: null,
  toxic: { zone: "subtropical", meanTemp: 24, swing: 4, wet: 0.75, sandy: false, exotic: "acid" },
});
