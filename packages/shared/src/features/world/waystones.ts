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
import { worldGroundCells, worldGroundLooks, type WorldRoute } from "./overworld.js";
import { worldTrip } from "./sites.js";
import { worldRoamGrid, type WorldPoint } from "./roam.js";
import { worldKitArtFamily } from "./art-family.js";
import { WORLD_DAYS_PER_CELL } from "./compile.js";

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

/** What waystones are called in a setting, or null for a setting without them (the owner 2026-12-18: "not all
 *  settings will have waystones, as that's more of a magical/fantasy/sci-fi type of vibe"): those settings have
 *  transport lines for hire instead (`worldTransportLines`). */
export function worldWaystoneWords(game: GameWorld): WorldWaystoneWords | null {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const id = game.kit.id;
  if (/cyber/.test(id)) return null;
  if (family === "scifi") return { town: "transit gate", wild: "ancient gate", went: "stepped through", minutes: 60 };
  if (family === "wuxia")
    return { town: "teleportation array", wild: "teleportation array", went: "stepped through", minutes: 60 };
  if (/supernatural/.test(id)) return { town: "ley stone", wild: "ley stone", went: "stepped through", minutes: 60 };
  if (family === "fantasy") return { town: "waystone", wild: "waystone", went: "stepped through", minutes: 60 };
  return null;
}

// ── Transport lines for hire (the owner 2026-12-18: "non-magical historical settings could have transportation
// companies that provide a ship or carriage ride service") ──

export interface WorldTransportLine {
  /** `line-<way>` for a way it lends, `coach` for the road service. */
  id: string;
  /** In the setting's words: "shipping line", "coach line". */
  word: string;
  /** The kit ways a trip with it may take, whatever the party has. */
  ways: string[];
  /** The settlements with an office, where trips start and end. */
  offices: string[];
  /** Fare per day of travel, in the game's everyday price (a meal, a night's bed). */
  fare: number;
  /** How much faster than the ways' own pace it goes (a coach changes horses). */
  pace: number;
}

/** What a way that needs something is hired as, by the words in its id: [word, fare, ports only]. */
const HIRED: Array<[RegExp, string, number, boolean]> = [
  // (fares in everyday prices a day: a passage costs a few meals and beds' worth, never less than the walk's own food;
  // at one everyday price a day a hire cost a copper and always beat walking)
  [/sea|ship|steam|ferry|barge/, "shipping line", 4, true],
  [/air|plane/, "air service", 12, false],
  [/aerodyne/, "AV cab company", 5, false],
  [/(^|_)car$|motorcar/, "car hire", 4, false],
];
/** The road service per setting family, where there is one. */
const COACH: Record<string, string> = {
  fantasy: "coach line",
  wuxia: "escort agency",
  jazz_age: "motor coach line",
  wasteland: "caravan company",
};

/** The cab of a one-town map, per family. */
const TAXI: Record<string, string> = { modern: "taxi", scifi: "air cab", fantasy: "hackney carriage", jazz_age: "cab", wuxia: "sedan chair", wasteland: "rickshaw" };

const lineCache = new WeakMap<GameWorld["world"], WorldTransportLine[]>();

/** The transport lines a world has for hire: a line for each way the kit gates that a company would run (a ship
 *  for the sea lanes, an airliner, hired cars), with offices in the larger settlements (ports only, for a ship),
 *  and the road service of a setting that has one. None in space: its gates are the way without a ship. */
export function worldTransportLines(game: GameWorld): WorldTransportLine[] {
  const cached = lineCache.get(game.world);
  if (cached) return cached;
  const { world, kit } = game;
  const family = worldKitArtFamily(kit) ?? "fantasy";
  const top = Math.max(0, kit.sizes.length - 1);
  const least = top <= 1 ? 0 : Math.ceil(top / 2);
  const towns = world.places.filter((place) => place.rank !== undefined);
  const larger = towns.filter((place) => place.rank! >= least).map((place) => place.id);
  // The public ways (roads, ferries, rail): a line uses them to and from its offices.
  const open = kit.travel.filter((each) => !each.needs?.length).map((each) => each.id);
  const lines: WorldTransportLine[] = [];
  if (kit.scale !== "sector")
    for (const way of kit.travel) {
      if (!way.needs?.length) continue;
      const hired = HIRED.find(([words]) => words.test(way.id));
      if (!hired) continue;
      const [, word, fare, ports] = hired;
      const offices = ports
        ? towns
            .filter((place) =>
              world.links.some((link) => link.way === way.id && (link.from === place.id || link.to === place.id)),
            )
            .map((place) => place.id)
        : larger;
      if (offices.length < 2) continue;
      // A line carries the party by its own way, and by the public ways to and from its offices.
      lines.push({ id: `line-${way.id}`, word, ways: [way.id, ...open], offices, fare, pace: 1 });
    }
  const coach = COACH[family];
  // A coach goes the public ways twice as fast as the party would on foot or by its own cart.
  if (coach && larger.length >= 2)
    lines.push({ id: "coach", word: coach, ways: open, offices: larger, fare: 3, pace: 2 });
  // A map of one town and its surrounds (modern day: one city, its tunnels and parks) has a taxi to every place on
  // it: with offices only in the larger settlements it had no line at all.
  else if (kit.scale === "town" && !lines.length) {
    const all = world.places.map((place) => place.id);
    if (all.length >= 2) lines.push({ id: "taxi", word: TAXI[family] ?? "taxi", ways: open, offices: all, fare: 2, pace: 3 });
  }
  lineCache.set(game.world, lines);
  return lines;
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
  if (!words) {
    cache.set(game.world, stones);
    return stones;
  }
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

/** A trip with a transport line between two of its offices: by the line's own ways only. Null when they are not
 *  both its offices or its ways do not join them. */
export function worldTransportTrip(
  game: GameWorld,
  line: WorldTransportLine,
  fromId: string,
  toId: string,
): WorldRoute | null {
  if (!line.offices.includes(fromId) || !line.offices.includes(toId)) return null;
  // a cab goes straight across its one town's map, links or none (a modern map's tunnels and parks have no links)
  if (line.id === "taxi") {
    const from = game.world.places.find((place) => place.id === fromId), to = game.world.places.find((place) => place.id === toId);
    if (!from || !to || fromId === toId) return null;
    const days = Math.max(0.01, Math.round(((Math.hypot(to.at.x - from.at.x, to.at.y - from.at.y) * WORLD_DAYS_PER_CELL[game.kit.scale]) / line.pace) * 100) / 100);
    return { path: [fromId, toId], legs: [{ from: fromId, to: toId, way: line.ways[0] ?? "walking", days }], days };
  }
  const trip = worldTrip(game, fromId, toId, { ways: new Set(line.ways), kit: game.kit.travel });
  // A line for a way is offered only where its own way is used: elsewhere the public ways go there anyway.
  if (trip && line.id.startsWith("line-") && !trip.legs.some((leg) => leg.way === line.ways[0])) return null;
  if (!trip || line.pace === 1) return trip;
  const legs = trip.legs.map((leg) => ({ ...leg, days: Math.round((leg.days / line.pace) * 100) / 100 }));
  return { ...trip, legs, days: Math.round((trip.days / line.pace) * 100) / 100 };
}

/** What a trip costs, in the game's smallest coin, given its everyday price: never less than one day's fare. */
export function worldTransportFare(line: WorldTransportLine, days: number, everyday: number): number {
  return Math.max(1, Math.round(everyday * line.fare * Math.max(1, days)));
}
