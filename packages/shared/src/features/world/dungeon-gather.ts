// ──────────────────────────────────────────────
// Gathering below ground (owner 2026-12-31: a random cave as a treasure trove felt wrong; caves should have good
// gathering nodes, mostly what the region has, now and then a rare or a finer one). A cave's floors carry a few
// nodes, seeded by the map, taken like the Overworld's (overworld.service gather, ids `d…`). What they give is the
// region's own (worldRichesAt at the place): its metal and its herbs. Deeper floors more often hold a finer grade
// or a rare find as the node's own yield.
// ──────────────────────────────────────────────
import type { GameWorld } from "./game-world.js";
import { dungeonFromGameDungeonMap, type GameDungeonMap } from "./dungeon-map.js";
import { worldGatherHash, worldGatherYields, type WorldGatherKind, type WorldGatherNode } from "./gather.js";
import { worldRichesAt } from "./riches.js";

/** The sets that are dug or grown rather than built, and what their nodes are: ore and the herb share. */
const CAVE_NODES: Record<string, { herb: number; rareOdds: number }> = {
  cave_rock: { herb: 0.35, rareOdds: 0.08 },
  cave_ice: { herb: 0.15, rareOdds: 0.1 },
  cave_crystal: { herb: 0.1, rareOdds: 0.3 },
  cave_lava: { herb: 0.05, rareOdds: 0.18 },
  mine: { herb: 0, rareOdds: 0.12 },
};

/** Whether a map grows gathering nodes. */
export const dungeonHasGathering = (map: Pick<GameDungeonMap, "set" | "hand">) => !map.hand && Object.hasOwn(CAVE_NODES, map.set);

/** The gathering nodes on this floor of a cave: two to four against its walls, away from the way in. */
export function dungeonGatherNodes(game: GameWorld, map: GameDungeonMap): WorldGatherNode[] {
  const rule = CAVE_NODES[map.set];
  if (!rule || map.hand) return [];
  const place = map.place ? game.world.places.find((each) => each.id === map.place) : undefined;
  const at = place?.at ?? { x: game.world.width / 2, y: game.world.height / 2 };
  const riches = worldRichesAt(game, at);
  const yields = worldGatherYields(game);
  const ores = yields.filter((each) => each.kind === "ore");
  const herb = yields.find((each) => each.kind === "herb");
  const cells = dungeonFromGameDungeonMap(map);
  const W = cells.width,
    floor = map.floor ?? 1,
    seed = (map.siteSeed ?? map.seed) * 31 + floor;
  const open = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < W && y < cells.height && cells.ground[y * W + x] === "floor" && cells.props[y * W + x] === -1;
  const wall = (x: number, y: number) => x < 0 || y < 0 || x >= W || y >= cells.height || cells.ground[y * W + x] === "wall";
  const spots: Array<{ x: number; y: number; h: number }> = [];
  for (let y = 1; y < cells.height - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      if (!open(x, y) || cells.blocked?.has(y * W + x)) continue;
      if (map.at && Math.hypot(map.at.x - x, map.at.y - y) < 6) continue;
      if (![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => wall(x + dx!, y + dy!))) continue;
      spots.push({ x, y, h: worldGatherHash(seed, x, y, 21) });
    }
  spots.sort((a, b) => a.h - b.h);
  const want = 2 + Math.floor(worldGatherHash(seed, 22) * 3);
  const nodes: WorldGatherNode[] = [];
  const amountOf = (item: string) => riches.get(item)?.amount ?? "some";
  for (const spot of spots) {
    if (nodes.length >= want) break;
    if (nodes.some((each) => Math.hypot(each.at.x - spot.x, each.at.y - spot.y) < 5)) continue;
    const i = nodes.length;
    const roll = (k: number) => worldGatherHash(seed, spot.x, spot.y, k);
    const kind: WorldGatherKind = herb && roll(23) < rule.herb ? "herb" : "ore";
    // the region's metals by how much of each it has
    let pick = kind === "herb" ? herb! : ores[0]!;
    if (kind === "ore" && ores[1]) {
      const [a, b] = [ores[0]!, ores[1]].map((each) => ({ scarce: 0.4, some: 1, plenty: 1.8 })[amountOf(each.item)]);
      if (roll(24) * (a! + b!) >= a!) pick = ores[1];
    }
    const deeper = (floor - 1) * 0.08;
    const base = riches.get(pick.item)?.quality;
    let quality = base;
    // a finer seam than the region's usual, more often the deeper the floor
    if (roll(25) < 0.15 + deeper) quality = base === "crude" ? undefined : "fine";
    // or the rare thing itself is what the node gives
    const rareNode = roll(26) < rule.rareOdds + deeper;
    nodes.push({
      id: `d${(Math.floor(worldGatherHash(seed, 27) * 1e6) * 10 + i) % 2147483647}`,
      kind,
      at: { x: spot.x, y: spot.y },
      item: rareNode ? pick.rare : pick.item,
      rare: pick.rare,
      ...(quality && !rareNode ? { quality } : {}),
      amount: amountOf(pick.item),
    });
  }
  return nodes;
}

/**
 * What a cave site holds that the land round a settlement lacks (dungeon step 3, owner 2027-01-02: clearing a site can
 * open a material to the nearest town). A cave gives the region's metals and herbs and, beside them, their rare finds:
 * those the town's land has none of. Empty for a site that is no cave.
 */
export function dungeonSiteGoods(game: GameWorld, set: string | null | undefined, townHas: readonly string[]): string[] {
  const rule = set ? CAVE_NODES[set] : undefined;
  if (!rule) return [];
  const yields = worldGatherYields(game).filter((each) => each.kind === "ore" || (each.kind === "herb" && rule.herb > 0));
  const items = yields.flatMap((each) => (rule.rareOdds >= 0.1 || each.kind === "ore" ? [each.rare] : []));
  return [...new Set(items)].filter((item) => item && !townHas.includes(item)).slice(0, 3);
}
