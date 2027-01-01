// The tunnels under a town, cut from its own streets (the owner, 2026-12-25, asked whether what lies under a city is
// generated or matches the city on top of it: both). The main sewers run under the main streets and the squares, drains
// under the side streets, and every way down in the street is a ladder in the tunnels below it, so the one taken decides
// where the party comes out. The chambers beside them are dug from the town's seed: the same on every visit.
import { z } from "zod";
import {
  DUNGEON_EXIT_PROP,
  carveCorridor,
  finishDungeonMap,
  floorConnected,
  gameDungeonMapFromDungeon,
  mulberry32,
  type DungeonGround,
  type DungeonRoom,
  type GameDungeonMap,
} from "./dungeon-map.js";
import { gameDungeonSiteMap } from "./dungeon-spawns.js";
import { worldTownHd2dSpotsFromMetadata } from "./town-hd2d.js";
import type { WorldTownBelow } from "./below.js";

/** The town's streets as its 3D view drew them, coarsely (client lib/hd2d/gen2/below.js). */
export const worldTownStreetsSchema = z
  .object({
    w: z.number().int().min(16).max(62),
    h: z.number().int().min(16).max(46),
    /** A character a cell: "." none, "m" a main street, "s" a square, "d" a side street. */
    k: z
      .string()
      .regex(/^[.msd]+$/u)
      .max(62 * 46),
    /** How many maps the town is across, to know how far apart two of its maps are. */
    across: z.number().int().min(1).max(64),
    /** The ways down: the cell of this plan, which of the town's maps it is on, where, and what it stands by. */
    ways: z
      .array(
        z
          .object({
            x: z.number().int().min(1).max(60),
            y: z.number().int().min(1).max(44),
            c: z.number().int().min(0).max(4096),
            tx: z.number().min(0).max(128),
            ty: z.number().min(0).max(128),
            near: z.string().max(60),
          })
          .strict(),
      )
      .min(1)
      .max(24),
  })
  .strict()
  .refine((plan) => plan.k.length === plan.w * plan.h, { message: "A plan's cells fill its width and height" })
  .refine((plan) => plan.ways.every((way) => way.x < plan.w - 1 && way.y < plan.h - 1), {
    message: "Every way down stands on the plan",
  });
export type WorldTownStreets = z.infer<typeof worldTownStreetsSchema>;

export const worldTownBelowKeptSchema = z
  .object({ settlementId: z.string().min(1).max(16), district: z.string().min(1).max(40).optional(), streets: worldTownStreetsSchema })
  .strict();
export type WorldTownBelowKept = z.infer<typeof worldTownBelowKeptSchema>;

/** The towns whose streets are kept for what lies under them, the latest first. */
const KEPT_MAX = 60;
export function worldTownStreetsKept(metadata: Record<string, unknown> | null | undefined): WorldTownBelowKept[] {
  const raw = metadata?.gameTownBelow;
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((each) => {
    const parsed = worldTownBelowKeptSchema.safeParse(each);
    return parsed.success ? [parsed.data] : [];
  });
}
/** The kept plans with one more; a town's streets stay as they were first seen. */
export function worldTownStreetsKeptWith(kept: WorldTownBelowKept[], one: WorldTownBelowKept): WorldTownBelowKept[] {
  if (kept.some((each) => each.settlementId === one.settlementId && each.district === one.district)) return kept;
  return [one, ...kept].slice(0, KEPT_MAX);
}

type Cell = { x: number; y: number };

/** Every separate piece of floor, the largest first. */
function pieces(ground: DungeonGround[], width: number): number[][] {
  const seen = new Uint8Array(ground.length);
  const found: number[][] = [];
  for (let i = 0; i < ground.length; i++) {
    if (seen[i] || ground[i] !== "floor") continue;
    const piece = [i];
    seen[i] = 1;
    for (let head = 0; head < piece.length; head++) {
      const cell = piece[head]!;
      const x = cell % width;
      for (const next of [x > 0 ? cell - 1 : -1, x < width - 1 ? cell + 1 : -1, cell - width, cell + width])
        if (next >= 0 && next < ground.length && !seen[next] && ground[next] === "floor") {
          seen[next] = 1;
          piece.push(next);
        }
    }
    found.push(piece);
  }
  return found.sort((a, b) => b.length - a.length);
}

/** The tunnels under the streets of a plan, a ladder at each of its ways down. */
export function worldTownTunnels(input: {
  streets: WorldTownStreets;
  settlementId: string;
  set: string;
  name: string;
  seed: number;
  id: string;
  /** The way down taken; without it, the party comes in at the first. */
  way?: number;
}): GameDungeonMap {
  const { streets } = input;
  const { w: width, h: height } = streets;
  const random = mulberry32(input.seed ^ 0x51ed270b);
  const cellOf = (i: number): Cell => ({ x: i % width, y: Math.floor(i / width) });
  const edge = (x: number, y: number) => x < 2 || y < 2 || x >= width - 2 || y >= height - 2;
  const ground = [...streets.k].map((char, i): DungeonGround => {
    const { x, y } = cellOf(i);
    return char === "." || edge(x, y) ? "rock" : "floor";
  });
  // A street that runs aslant meets its next cell only at the corner: the tunnel is opened between them.
  for (let y = 2; y < height - 3; y++)
    for (let x = 2; x < width - 3; x++) {
      const i = y * width + x;
      const [a, b, c, d] = [ground[i], ground[i + 1], ground[i + width], ground[i + width + 1]];
      if (a === "floor" && d === "floor" && b !== "floor" && c !== "floor") ground[i + 1] = "floor";
      if (b === "floor" && c === "floor" && a !== "floor" && d !== "floor") ground[i] = "floor";
    }
  // Under each way down a landing, off the edge.
  const ways = streets.ways.map((way) => ({
    ...way,
    x: Math.max(2, Math.min(width - 3, way.x)),
    y: Math.max(2, Math.min(height - 3, way.y)),
  }));
  for (const way of ways) ground[way.y * width + way.x] = "floor";
  const nearest = (from: number[], to: number[]): [Cell, Cell] => {
    let best = Infinity;
    let pair: [Cell, Cell] = [cellOf(from[0]!), cellOf(to[0]!)];
    for (const i of from)
      for (const j of to) {
        const [a, b] = [cellOf(i), cellOf(j)];
        const away = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
        if (away < best) [best, pair] = [away, [a, b]];
      }
    return pair;
  };
  // A drain cut off from the rest is joined to it; a scrap with no way down in it is filled in.
  for (let rest = pieces(ground, width); rest.length > 1; rest = pieces(ground, width)) {
    const small = rest.at(-1)!;
    const used = ways.some((way) => small.includes(way.y * width + way.x));
    if (small.length < 4 && !used) for (const i of small) ground[i] = "rock";
    else {
      const [a, b] = nearest(small, rest[0]!);
      carveCorridor(ground, width, a, b, false, random);
    }
  }
  // The first way down's landing is the first area, where nobody waits; the chambers are the others.
  const first = ways[0]!;
  const rooms: DungeonRoom[] = [{ x: first.x - 1, y: first.y - 1, w: 3, h: 3 }];
  for (let y = first.y - 1; y <= first.y + 1; y++)
    for (let x = first.x - 1; x <= first.x + 1; x++) if (!edge(x, y)) ground[y * width + x] = "floor";
  const tunnels = pieces(ground, width)[0]!;
  const want = Math.min(16, Math.max(5, Math.round((width * height) / 150)));
  for (let tries = 0; tries < want * 60 && rooms.length <= want; tries++) {
    const w = 4 + Math.floor(random() * 4);
    const h = 3 + Math.floor(random() * 4);
    const x = 2 + Math.floor(random() * (width - w - 4));
    const y = 2 + Math.floor(random() * (height - h - 4));
    let free = true;
    for (let cy = y - 1; cy <= y + h && free; cy++)
      for (let cx = x - 1; cx <= x + w && free; cx++) free = ground[cy * width + cx] === "rock";
    if (!free) continue;
    const middle = (y + Math.floor(h / 2)) * width + x + Math.floor(w / 2);
    const [a, b] = nearest([middle], tunnels);
    if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) > 11) continue;
    for (let cy = y; cy < y + h; cy++) for (let cx = x; cx < x + w; cx++) ground[cy * width + cx] = "floor";
    carveCorridor(ground, width, a, b, false, random);
    rooms.push({ x, y, w, h });
  }
  // The water: down the middle of a tunnel wide enough to walk beside it, with a crossing every few steps.
  const wet = new Set<number>();
  for (const i of tunnels) {
    const { x, y } = cellOf(i);
    if ((x + y) % 7 < 2 || ways.some((way) => Math.abs(way.x - x) < 2 && Math.abs(way.y - y) < 2)) continue;
    let walks = true;
    for (let dy = -1; dy <= 1 && walks; dy++)
      for (let dx = -1; dx <= 1 && walks; dx++) walks = ground[(y + dy) * width + x + dx] === "floor";
    if (walks) wet.add(i);
  }
  const poured = new Set<number>();
  for (const i of wet) {
    if (poured.has(i)) continue;
    const pool = [i];
    poured.add(i);
    for (let head = 0; head < pool.length; head++)
      for (const next of [pool[head]! - 1, pool[head]! + 1, pool[head]! - width, pool[head]! + width])
        if (wet.has(next) && !poured.has(next)) {
          poured.add(next);
          pool.push(next);
        }
    for (const cell of pool) ground[cell] = "liquid";
    if (!floorConnected(ground, width)) for (const cell of pool) ground[cell] = "floor";
  }
  const exits = ways.map(({ x, y }) => ({ x, y }));
  const made = finishDungeonMap({ set: input.set, seed: input.seed, width, height, ground, rooms, random, exits });
  const kept = gameDungeonMapFromDungeon(made, input.name, input.id);
  const taken = ways[input.way ?? 0] ?? first;
  return {
    ...kept,
    at: { x: taken.x, y: taken.y },
    under: {
      settlementId: input.settlementId,
      ways: ways.map(({ x, y, c, tx, ty, near }) => ({ x, y, c, tx, ty, near })),
    },
  };
}

/** What lies under a town as the party comes into it: cut from its streets where the party has seen them, else laid out
 *  from its name. Opened by the story, the party climbs down the way nearest to where it last stood. */
export function gameTownBelowMap(input: {
  metadata: Record<string, unknown> | null | undefined;
  below: WorldTownBelow;
  seed: number;
  id: string;
  way?: number;
}): GameDungeonMap {
  const { below, metadata } = input;
  const spot = worldTownHd2dSpotsFromMetadata(metadata).find((each) => each.settlementId === below.settlementId);
  // a giant city's streets are its district's (the one the party stood in)
  const streets = worldTownStreetsKept(metadata).find((each) => each.settlementId === below.settlementId && each.district === spot?.district)?.streets;
  if (!streets) return gameDungeonSiteMap({ setId: below.set, name: below.name, siteSeed: input.seed, id: input.id });
  let way = input.way;
  if (way === undefined && spot && spot.c >= 0) {
    // (a town map is 52 by 48 cells)
    const whole = (c: number, x: number, y: number) => [
      (c % streets.across) * 52 + x,
      Math.floor(c / streets.across) * 48 + y,
    ];
    const [px, py] = whole(spot.c, spot.x, spot.y);
    let best = Infinity;
    streets.ways.forEach((each, index) => {
      const [x, y] = whole(each.c, each.tx, each.ty);
      const away = Math.hypot(x! - px!, y! - py!);
      if (away < best) [best, way] = [away, index];
    });
  }
  return worldTownTunnels({
    streets,
    settlementId: below.settlementId,
    set: below.set,
    name: below.name,
    seed: input.seed,
    id: input.id,
    ...(way === undefined ? {} : { way }),
  });
}

/** Where in the town the ladder the party stands on comes up, or null when it stands on none of them. */
export function gameTownBelowWayUp(map: GameDungeonMap): {
  settlementId: string;
  c: number;
  x: number;
  y: number;
} | null {
  if (map.props[map.at.y * map.width + map.at.x] !== String(DUNGEON_EXIT_PROP)) return null;
  const way = map.under?.ways.find((each) => each.x === map.at.x && each.y === map.at.y);
  return way && map.under ? { settlementId: map.under.settlementId, c: way.c, x: way.tx, y: way.ty } : null;
}
