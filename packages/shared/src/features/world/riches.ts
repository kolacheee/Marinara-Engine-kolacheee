// ──────────────────────────────────────────────
// What each region's land is rich and poor in (the owner 2026-12-22): how much of each material it holds and how
// good it is. One region has plenty of fine copper and poor iron, the next little metal of any worth and the best
// farmland for days around. A region is the land nearest a settlement, as for the danger bands. Every material is
// ranked among the world's own regions, by a slow field over the map (so neighbours are alike) and by the ground it
// is found in, so each world has a rich and a poor place for everything. Pure and seeded: nothing is stored.
// ──────────────────────────────────────────────
import type { GameInventoryQuality } from "../../utils/game-inventory-stacks.js";
import type { GameWorld } from "./game-world.js";
import { worldGatherHash, worldGatherYields, type WorldGatherKind } from "./gather.js";
import type { WorldResourceKind } from "./land.js";
import { worldGroundCells, worldGroundLooks, type WorldGroundLook } from "./overworld.js";

export type WorldRichAmount = "scarce" | "some" | "plenty";

export interface WorldRiches {
  kind: WorldGatherKind;
  item: string;
  rare: string;
  amount: WorldRichAmount;
  /** The quality of what is taken there; undefined is common. */
  quality?: Extract<GameInventoryQuality, "crude" | "fine">;
}

/** How often a spot of a material turns up beside the usual, and how much a day's gathering or farming brings. */
export const WORLD_RICH_SPOTS: Readonly<Record<WorldRichAmount, number>> = Object.freeze({
  scarce: 0.4,
  some: 1,
  plenty: 1.8,
});
export const WORLD_RICH_TAKES: Readonly<Record<WorldRichAmount, number>> = Object.freeze({
  scarce: 0.5,
  some: 1,
  plenty: 1.4,
});

/** The share of regions with little (and with poor), and from which share on there is plenty (and it is fine). */
const POOR_SHARE = 0.3;
const RICH_SHARE = 0.7;
/** How far round a settlement its ground speaks for the region, in cells. */
const LAND_REACH = 6;

/** Ground good for a kind of material, 0 to 1. A kind left out is down to the slow field alone. */
const GOOD_GROUND: Partial<Record<WorldGatherKind, Partial<Record<WorldGroundLook, number>>>> = {
  ore: { mountains: 1, hills: 0.8, craters: 0.8, asteroids: 1, desert: 0.3, snow: 0.3 },
  crop: { farmland: 1, paddies: 1, plains: 0.7, grass: 0.6, marsh: 0.3, scrub: 0.2, jungle: 0.2, forest: 0.2 },
  timber: { forest: 1, conifer_forest: 1, autumn_forest: 1, bamboo: 1, jungle: 0.8, dead_forest: 0.4 },
  game: {
    forest: 0.9,
    conifer_forest: 1,
    autumn_forest: 0.9,
    plains: 0.8,
    grass: 0.7,
    hills: 0.6,
    jungle: 0.7,
    scrub: 0.5,
  },
};
/** The world's own marks (land.ts) that speak for a material. */
const GOOD_MARK: Partial<Record<WorldResourceKind, WorldGatherKind>> = {
  ore: "ore",
  fertile: "crop",
  timber: "timber",
  fish: "fish",
};

type Region = { id: string; at: { x: number; y: number }; goods: Map<string, WorldRiches> };
const cache = new WeakMap<GameWorld["world"], Region[]>();

/** A slow field over the map, 0 to 1: a hash at each point of a coarse grid, smoothed between them. */
function slowField(seed: number, salt: number, x: number, y: number): number {
  const [x0, y0] = [Math.floor(x), Math.floor(y)];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const [tx, ty] = [smooth(x - x0), smooth(y - y0)];
  const at = (dx: number, dy: number) => worldGatherHash(seed, salt, x0 + dx, y0 + dy);
  const top = at(0, 0) * (1 - tx) + at(1, 0) * tx;
  const foot = at(0, 1) * (1 - tx) + at(1, 1) * tx;
  return top * (1 - ty) + foot * ty;
}

function regionsOf(game: GameWorld): Region[] {
  const cached = cache.get(game.world);
  if (cached) return cached;
  const { world } = game;
  const space = game.kit.scale === "sector";
  // On a star map every body and station is its own region.
  const homes = world.places.filter((place) => space || (place.rank !== undefined && !place.byHand));
  const regions: Region[] = homes.map((place) => ({ id: place.id, at: place.at, goods: new Map() }));
  cache.set(world, regions);
  if (!regions.length) return regions;
  const looks = worldGroundLooks(game);
  const cells = worldGroundCells(world);
  const step = Math.max(5, world.width / 6);
  const ground = (region: Region, kind: WorldGatherKind) => {
    const good = GOOD_GROUND[kind];
    if (space || !good) return 0;
    let sum = 0;
    let count = 0;
    for (let y = region.at.y - LAND_REACH; y <= region.at.y + LAND_REACH; y++)
      for (let x = region.at.x - LAND_REACH; x <= region.at.x + LAND_REACH; x++) {
        if (x < 0 || y < 0 || x >= world.width || y >= world.height) continue;
        sum += good[looks[cells[y * world.width + x]!]!] ?? 0;
        count++;
      }
    const marked = (world.resources ?? []).some(
      (mark) =>
        GOOD_MARK[mark.kind] === kind && Math.hypot(mark.at.x - region.at.x, mark.at.y - region.at.y) <= LAND_REACH + 2,
    );
    return Math.min(1, (count ? sum / count : 0) + (marked ? 0.3 : 0));
  };
  worldGatherYields(game).forEach(({ kind, item, rare }, index) => {
    /** Where each region stands among them all, 0 (the least) to 1. */
    const standing = (score: (region: Region) => number) => {
      const scored = regions.map((region) => ({ id: region.id, score: score(region) }));
      scored.sort((a, b) => a.score - b.score || a.id.localeCompare(b.id));
      return new Map(scored.map(({ id }, rank) => [id, (rank + 0.5) / scored.length]));
    };
    const field = (salt: number) => (region: Region) =>
      slowField(world.seed, salt + index * 2, region.at.x / step, region.at.y / step);
    const amounts = standing((region) => field(201)(region) + ground(region, kind));
    const goodness = standing(field(202));
    for (const region of regions) {
      const much = amounts.get(region.id)!;
      const good = goodness.get(region.id)!;
      region.goods.set(item, {
        kind,
        item,
        rare,
        amount: much < POOR_SHARE ? "scarce" : much > RICH_SHARE ? "plenty" : "some",
        ...(good < POOR_SHARE ? { quality: "crude" as const } : good > RICH_SHARE ? { quality: "fine" as const } : {}),
      });
    }
  });
  return regions;
}

/** What the land at a map point holds, by material; empty in a world with no settlement. */
export function worldRichesAt(game: GameWorld, at: { x: number; y: number }): ReadonlyMap<string, WorldRiches> {
  let best: Region | undefined;
  let far = Infinity;
  for (const region of regionsOf(game)) {
    const away = (region.at.x - at.x) ** 2 + (region.at.y - at.y) ** 2;
    if (away < far) [best, far] = [region, away];
  }
  return best?.goods ?? new Map();
}

/** What is worth telling of a region's land: what it has plenty of or little of, and what is fine or poor there, of
 *  the materials somebody could find (`there`) and the soil. The best first. */
export function worldRichesTold(game: GameWorld, at: { x: number; y: number }, there: ReadonlySet<string>) {
  const weight = (each: WorldRiches) =>
    ({ plenty: 2, some: 1, scarce: 0 })[each.amount] + (each.quality === "fine" ? 1 : each.quality ? -1 : 0);
  return [...worldRichesAt(game, at).values()]
    .filter((each) => (each.kind === "crop" || there.has(each.item)) && (each.amount !== "some" || each.quality))
    .sort((a, b) => weight(b) - weight(a));
}

/** The same in words, for the Game Master: "plenty of fine Copper ore; little Iron ore, and poor". */
export function worldRichesLine(game: GameWorld, at: { x: number; y: number }, there: ReadonlySet<string>): string {
  const said = worldRichesTold(game, at, there).map(({ kind, item, amount, quality }) => {
    if (kind === "crop") {
      const soil = { scarce: "thin soil", some: "fair soil", plenty: "rich soil, very good for growing crops" }[amount];
      return `${soil}${quality ? ` (${quality === "fine" ? "fine" : "poor"} ${item})` : ""}`;
    }
    const much = { scarce: "little", some: "some", plenty: "plenty of" }[amount];
    return `${much} ${quality === "fine" ? "fine " : quality ? "poor " : ""}${item}`;
  });
  return said.join("; ");
}
