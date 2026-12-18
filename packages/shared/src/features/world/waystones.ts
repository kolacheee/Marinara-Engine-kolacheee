// ──────────────────────────────────────────────
// Waystones on the 3D Overworld (fork, the owner 2026-12-18: "Waystones are fine and can be a faster method of
// fast travel + allow the party to reach places they don't have the ability to (sci-fi setting but the party
// doesn't have a spaceship, or other scenarios)"). A network the party steps through in an hour, whatever the
// ways between would need:
// - a town stone in each larger settlement (in the setting's words: a waystone, a teleportation array, an
//   airport, a transit gate), on the network from the start: the party goes from any to any;
// - wild stones out on the land, seeded from the world's own seed, which join the network once the party has
//   touched one (attuned);
// - one on every stretch of land the party cannot walk to (an island, a plateau ringed by peaks), on the
//   network from the start, so a party without a ship or wings can still get there.
// Placed from the world alone (client and server see the same stones); only the attuned ids are kept.
// ──────────────────────────────────────────────
import type { GameWorld } from "./game-world.js";
import { worldGatherHash } from "./gather.js";
import { worldGroundCells, worldGroundLooks } from "./overworld.js";
import { worldRoamGrid, type WorldPoint } from "./roam.js";
import { worldKitArtFamily } from "./art-family.js";

export interface WorldWaystone {
  /** `t<placeId>` for a town stone, `w<cell>` for a wild one. */
  id: string;
  /** What it is called: "the waystone at Ashby", "the waystone on the Tarn hills". */
  name: string;
  at: WorldPoint;
  /** A town stone: the settlement it stands in. */
  town?: string;
  /** On the network without touching it (a town stone, or one on land the party cannot walk to). */
  known: boolean;
  /** The land it stands on cannot be walked to from the party's start. */
  cutOff?: true;
}

/** What waystones are called in a setting: the town stone and the wild one (none: the setting has no wild ones). */
export interface WorldWaystoneWords {
  town: string;
  wild?: string;
  /** The verb a trip by one takes: "stepped through", "flew". */
  went: string;
  /** How long a trip takes, in minutes. */
  minutes: number;
}

export function worldWaystoneWords(game: GameWorld): WorldWaystoneWords {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const id = game.kit.id;
  if (/cyber/.test(id)) return { town: "hyperloop terminal", went: "rode the hyperloop", minutes: 90 };
  if (family === "scifi") return { town: "transit gate", wild: "ancient gate", went: "stepped through", minutes: 60 };
  if (family === "wuxia")
    return { town: "teleportation array", wild: "teleportation array", went: "stepped through", minutes: 60 };
  if (family === "wasteland") return { town: "transit pod", wild: "old transit pod", went: "rode", minutes: 90 };
  if (/supernatural/.test(id)) return { town: "ley stone", wild: "ley stone", went: "stepped through", minutes: 60 };
  if (family === "modern") return { town: "airport", went: "flew", minutes: 180 };
  if (family === "jazz_age") return { town: "airfield", went: "flew", minutes: 240 };
  return { town: "waystone", wild: "waystone", went: "stepped through", minutes: 60 };
}

/** How close the party must stand to touch a wild stone or use one (cells). */
export const WORLD_WAYSTONE_REACH = 1.2;
/** Wild stones stand at least this far apart (cells). */
const WILD_APART = 9;
/** A stretch of land smaller than this (cells) gets no stone of its own. */
const CUT_OFF_MIN = 6;

const cache = new WeakMap<GameWorld["world"], WorldWaystone[]>();

/** The waystones of a world (kept per world). */
export function worldWaystones(game: GameWorld): WorldWaystone[] {
  const cached = cache.get(game.world);
  if (cached) return cached;
  const { world, kit } = game;
  const words = worldWaystoneWords(game);
  const stones: WorldWaystone[] = [];
  // Town stones: the larger half of the size ladder (every settlement on a ladder of one or two).
  const top = Math.max(0, kit.sizes.length - 1);
  const least = top <= 1 ? 0 : Math.ceil(top / 2);
  for (const place of world.places)
    if (place.rank !== undefined && place.rank >= least)
      stones.push({
        id: `t${place.id}`,
        name: `the ${words.town} at ${place.name}`,
        at: place.at,
        town: place.id,
        known: true,
      });
  if (!words.wild || kit.scale === "sector") {
    cache.set(game.world, stones);
    return stones;
  }
  // Wild stones: on open land off the roads, away from towns and from each other.
  const grid = worldRoamGrid(game);
  const { width, height } = world;
  const looks = worldGroundLooks(game);
  const cells = worldGroundCells(world);
  const towns = world.places.filter((place) => place.rank !== undefined).map((place) => place.at);
  // The stretches of land a party on foot can walk between (roads and bridges join them).
  const part = new Int32Array(width * height).fill(-1);
  const sizes: number[] = [];
  for (let start = 0; start < width * height; start++) {
    if (part[start]! >= 0 || !(grid.days[start]! > 0)) continue;
    const id = sizes.length;
    let size = 0;
    const queue = [start];
    part[start] = id;
    while (queue.length) {
      const cell = queue.pop()!;
      size++;
      const x = cell % width;
      const y = (cell - x) / width;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const next = ny * width + nx;
        if (part[next]! >= 0 || !(grid.days[next]! > 0)) continue;
        part[next] = id;
        queue.push(next);
      }
    }
    sizes.push(size);
  }
  // The land the party starts on (and any land a town stands on is reached by the town's own stone).
  const startAt = world.places.find((place) => place.id === world.startId)?.at;
  const home = startAt ? part[Math.round(startAt.y) * width + Math.round(startAt.x)]! : -1;
  const townParts = new Set(
    world.places
      .filter((place) => place.rank !== undefined && place.rank >= least)
      .map((place) => part[Math.round(place.at.y) * width + Math.round(place.at.x)]!),
  );
  const fit = (cell: number) => {
    const x = cell % width;
    const y = (cell - x) / width;
    if (x < 1 || y < 1 || x >= width - 1 || y >= height - 1) return false;
    if (!(grid.days[cell]! > 0) || grid.road[cell]) return false;
    if (looks[cells[cell]!] === "city" || looks[cells[cell]!] === "suburb") return false;
    return !towns.some((at) => Math.hypot(at.x - x, at.y - y) < 2.5);
  };
  const far = (x: number, y: number) =>
    stones.every((stone) => stone.town || Math.hypot(stone.at.x - x, stone.at.y - y) >= WILD_APART);
  const place = (cell: number, cutOff: boolean) => {
    const x = cell % width;
    const y = (cell - x) / width;
    const near = world.places
      .filter((each) => each.rank !== undefined)
      .reduce<{ name: string; d: number } | undefined>((best, each) => {
        const d = Math.hypot(each.at.x - x, each.at.y - y);
        return !best || d < best.d ? { name: each.name, d } : best;
      }, undefined);
    stones.push({
      id: `w${cell}`,
      name: near ? `the ${words.wild} near ${near.name}` : `the ${words.wild}`,
      at: { x, y },
      known: cutOff,
      ...(cutOff ? { cutOff: true as const } : {}),
    });
  };
  // One on each stretch the party cannot walk to from its start, unless a town stone already stands on it.
  const best = new Map<number, { cell: number; score: number }>();
  for (let cell = 0; cell < width * height; cell++) {
    const id = part[cell]!;
    if (id < 0 || id === home || townParts.has(id) || sizes[id]! < CUT_OFF_MIN || !fit(cell)) continue;
    const score = worldGatherHash(world.seed, cell, 71);
    if (!best.has(id) || score > best.get(id)!.score) best.set(id, { cell, score });
  }
  for (const { cell } of [...best.values()].sort((a, b) => a.cell - b.cell)) place(cell, true);
  // Then the rest, thinly, seeded: hills, mountainsides and ruins first.
  const favour: Record<string, number> = { hills: 0.05, ruins: 0.08, mountains: 0.05, craters: 0.04 };
  for (let cell = 0; cell < width * height; cell++) {
    if (!fit(cell)) continue;
    const chance = favour[looks[cells[cell]!]!] ?? 0.008;
    if (worldGatherHash(world.seed, cell, 72) >= chance) continue;
    const x = cell % width;
    const y = (cell - x) / width;
    if (!far(x, y)) continue;
    place(cell, part[cell] !== home && !townParts.has(part[cell]!));
  }
  cache.set(game.world, stones);
  return stones;
}

/** A waystone by id. */
export function worldWaystone(game: GameWorld, id: string): WorldWaystone | undefined {
  return worldWaystones(game).find((stone) => stone.id === id);
}

/** The waystones the party can travel to: the known ones and those it attuned. */
export function worldWaystonesOpen(
  game: GameWorld,
  attuned: ReadonlyArray<string> | null | undefined,
): WorldWaystone[] {
  const touched = new Set(attuned ?? []);
  return worldWaystones(game).filter((stone) => stone.known || touched.has(stone.id));
}

/** The stone the party stands at (within reach), if any. */
export function worldWaystoneAt(game: GameWorld, at: WorldPoint | null | undefined): WorldWaystone | undefined {
  if (!at) return undefined;
  let found: WorldWaystone | undefined;
  let best = Infinity;
  for (const stone of worldWaystones(game)) {
    const d = Math.hypot(stone.at.x - at.x, stone.at.y - at.y);
    const reach = stone.town ? 1.5 : WORLD_WAYSTONE_REACH;
    if (d <= reach && d < best) {
      best = d;
      found = stone;
    }
  }
  return found;
}
