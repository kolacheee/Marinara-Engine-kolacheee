// Generated dungeon, cave and station maps (Game Mode): a grid of rock, floor, wall and liquid, props
// from the set's eight (slot 5 is the way out: stairs, a ladder or a hatch), named rooms, and where the
// party comes in. Pure and seeded: the same seed and set always lay out the same map.

import { gameDungeonFoesSchema } from "./dungeon-foe-schema.js";
import { WORLD_PLACE_LOOKS, worldPlaceLook, type WorldPlaceLook } from "./place-looks.js";
import type { WorldPlaceMap } from "./place-maps.js";
import { worldMapWordsSchema, type WorldMapWords } from "./edits.js";
import { z } from "zod";
import { WORLD_KIT_VARIANTS } from "../../schemas/world-kit.schema.js";

import {
  gameDungeonChestSchema,
  gameDungeonDoorSchema,
  gameDungeonStrangerSchema,
  gameDungeonSecretSchema,
  gameDungeonFixtureSchema,
  gameDungeonHazardSchema,
  gameDungeonThingCells,
  gameDungeonThings,
  madeDungeonWalkText,
  dungeonTrapSettled,
  type MadeDungeonState,
} from "./made-dungeon.js";
import { UNDERGROUND_PIECES, type UndergroundPlacedPiece } from "./underground-looks.js";
import { carvedLayout } from "./carved-plans.js";

export type DungeonKind = "cave" | "dungeon" | "station";

/** Ground of a cell. Rock is solid and drawn as nothing; a wall is rock that borders an open cell. */
export const DUNGEON_GROUND = ["rock", "floor", "wall", "liquid"] as const;
export type DungeonGround = (typeof DUNGEON_GROUND)[number];

/** The prop slot that is always the way out (stairs down, a ladder, a hatch) in every set. */
export const DUNGEON_EXIT_PROP = 5;

export interface DungeonSet {
  id: string;
  kind: DungeonKind;
  label: string;
  /** Words for the Game Master: the floor, the walls, the liquid, and each prop slot 0..7. */
  floor: string;
  wall: string;
  liquid: string;
  props: readonly [string, string, string, string, string, string, string, string];
}

/** The props of every place people live in or built underground (UNDERGROUND_SLOTS). */
const LIVED_PROPS = [
  "a hearth",
  "a table",
  "rubble",
  "a strongbox",
  "stores",
  "the door",
  "a lamp post",
  "a pillar",
] as const;

export const DUNGEON_SETS: readonly DungeonSet[] = Object.freeze([
  {
    id: "cave_rock",
    kind: "cave",
    label: "Rock cave",
    floor: "rough rock",
    wall: "rugged rock walls",
    liquid: "dark water",
    props: [
      "a stalagmite",
      "small stalagmites",
      "a boulder",
      "rubble",
      "glowing mushrooms",
      "a ladder down",
      "a rope and bucket",
      "bones",
    ],
  },
  {
    id: "cave_ice",
    kind: "cave",
    label: "Ice cave",
    floor: "frozen ice",
    wall: "walls of glacial ice",
    liquid: "freezing water",
    props: [
      "an ice spire",
      "icicles",
      "a frozen boulder",
      "a snow drift",
      "a frozen chest",
      "stairs down",
      "an ice crystal",
      "a frozen skeleton",
    ],
  },
  {
    id: "cave_crystal",
    kind: "cave",
    label: "Crystal cave",
    floor: "glinting stone",
    wall: "crystal-studded walls",
    liquid: "a glowing pool",
    props: [
      "violet crystals",
      "teal crystals",
      "crystal shards",
      "a geode",
      "a mossy boulder",
      "stairs down",
      "a miner's lantern",
      "a mining cart",
    ],
  },
  {
    id: "cave_lava",
    kind: "cave",
    label: "Lava cave",
    floor: "black basalt",
    wall: "volcanic rock",
    liquid: "molten lava",
    props: [
      "a basalt column",
      "a smoking vent",
      "obsidian shards",
      "a charred boulder",
      "a scorched chest",
      "stairs down",
      "a brazier",
      "a dragon skull",
    ],
  },
  {
    id: "dungeon_crypt",
    kind: "dungeon",
    label: "Crypt",
    floor: "worn flagstones",
    wall: "stone brick walls",
    liquid: "a murky channel",
    props: [
      "a sarcophagus",
      "a skeleton",
      "a torch stand",
      "a chest",
      "a spike trap",
      "stairs down",
      "a cracked stone brazier",
      "a pillar",
    ],
  },
  {
    id: "dungeon_sewer",
    kind: "dungeon",
    label: "Sewer",
    floor: "slimy walkways",
    wall: "mossy brick walls",
    liquid: "sewer water",
    props: ["a grate", "a pipe outlet", "junk", "a rat nest", "a crate", "a ladder up", "a valve wheel", "a barrel"],
  },
  {
    id: "dungeon_temple",
    kind: "dungeon",
    label: "Sunken temple",
    floor: "cracked sandstone",
    wall: "carved temple walls",
    liquid: "a still pool",
    props: [
      "a broken statue",
      "an altar",
      "a fallen column",
      "an urn",
      "a golden idol",
      "stairs down",
      "a toppled offering bowl spilling coins",
      "a brazier",
    ],
  },
  // Buildings laid out to a plan (building plans, 2026-11-14): slot 5 the door out, 6 a locked door, 7
  // rubble; 0-4 the furniture rooms are dressed with by their purpose.
  {
    id: "building_manor",
    kind: "dungeon",
    label: "Manor house",
    floor: "worn floorboards and rugs",
    wall: "panelled plaster walls",
    liquid: "standing water",
    props: ["a table", "a bed", "bookshelves", "a hearth", "a chest", "a door", "a locked door", "rubble"],
  },
  {
    id: "building_keep",
    kind: "dungeon",
    label: "Keep",
    floor: "flagstones and rushes",
    wall: "thick stone walls",
    liquid: "standing water",
    props: [
      "a trestle table",
      "a cot",
      "a weapon rack",
      "a brazier",
      "a strongbox",
      "a door",
      "a locked door",
      "rubble",
    ],
  },
  {
    id: "building_temple",
    kind: "dungeon",
    label: "Temple",
    floor: "worn tiles",
    wall: "carved stone walls",
    liquid: "a flooded floor",
    props: [
      "a pew",
      "an altar",
      "shelves of scrolls",
      "a brazier",
      "an offering chest",
      "a door",
      "a locked door",
      "rubble",
    ],
  },
  {
    id: "station_corridor",
    kind: "station",
    label: "Station corridor",
    floor: "deck plates",
    wall: "bulkheads",
    liquid: "spilled coolant",
    props: [
      "a supply crate",
      "a terminal",
      "a stack of supply drums",
      "a maintenance robot",
      "a coolant tank",
      "a ladder hatch",
      "a vent",
      "cargo containers",
    ],
  },
  {
    id: "station_lab",
    kind: "station",
    label: "Research lab",
    floor: "white lab tiles",
    wall: "lab walls",
    liquid: "a chemical spill",
    props: [
      "a specimen tube",
      "a lab bench",
      "a holo display",
      "a medical bed",
      "a sample freezer",
      "a ladder hatch",
      "a server rack",
      "a broken robot",
    ],
  },
  {
    id: "station_engine",
    kind: "station",
    label: "Engine room",
    floor: "grated decking",
    wall: "pipe-lined walls",
    liquid: "plasma coolant",
    props: [
      "a reactor core",
      "a generator",
      "a pipe junction",
      "a control console",
      "fuel canisters",
      "a ladder hatch",
      "a sparking cable box",
      "a tool cart",
    ],
  },
  {
    id: "station_hydro",
    kind: "station",
    label: "Hydroponics bay",
    floor: "drained decking",
    wall: "glass panels and plant racks",
    liquid: "a nutrient basin",
    props: [
      "a planter",
      "a fruit tree pod",
      "a water tank",
      "a grow-light rack",
      "seed storage",
      "a ladder hatch",
      "a gardening robot",
      "a compost bin",
    ],
  },
  ...(
    [
      [
        "undercity",
        "dungeon",
        "Undercity",
        "swept flagstones and planks",
        "old vaults with doors in them",
        "a cistern",
      ],
      ["warren", "dungeon", "Warren", "worn stone under old carpets", "brick walls lined with shelves", "a black pool"],
      ["hold_dwarf", "dungeon", "Dwarf hold", "squared stone", "carved stone with bands of runes", "a deep pool"],
      ["cavern_drow", "cave", "Cavern city", "polished rock", "sheer cavern walls", "black water"],
      ["bunker", "dungeon", "Bunker", "sealed concrete", "thick concrete walls", "a flooded floor"],
      ["catacomb", "dungeon", "Catacombs", "packed earth and old paving", "walls of bones and niches", "seeping water"],
      ["deep_road", "cave", "Deep road", "a paved road through the rock", "hewn rock", "an underground river"],
    ] as const
  ).map(([id, kind, label, floor, wall, liquid]): DungeonSet => ({
    id,
    kind,
    label,
    floor,
    wall,
    liquid,
    props: LIVED_PROPS,
  })),
]);

export interface DungeonRoom {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DungeonMap {
  set: string;
  seed: number;
  width: number;
  height: number;
  /** Row-major, `width * height`. */
  ground: DungeonGround[];
  /** Row-major prop slot per cell, or -1. */
  props: number[];
  rooms: DungeonRoom[];
  /** Where the party comes in, on the way-out prop. */
  entrance: { x: number; y: number };
  /** A map made by hand: its props are drawn only and never block a walk. */
  drawnProps?: true;
  /** A map made by hand's own words for the Game Master (1.357). */
  words?: WorldMapWords;
  /** How it looks in 3D where its set does not say (place-looks.ts). */
  look?: WorldPlaceLook;
  /** A building's rooms by name (building plans), as its rooms are ordered. */
  roomNames?: readonly string[];
  /** Cells the party walks round (traps it has found, what stands on the floor). */
  blocked?: ReadonlySet<number>;
  /** The look of a place underground and the pieces in it (underground-looks.ts). */
  style?: string;
  /** The world's period for a carved place (gameDungeonMapSchema.period). */
  period?: string;
  /** The sub-setting's condition over the set (gameDungeonMapSchema.variant). */
  variant?: string;
  pieces?: readonly UndergroundPlacedPiece[];
}

/** The cells of a map `width` wide a piece keeps anybody from standing on. */
export function undergroundPieceBlocks(placed: UndergroundPlacedPiece, width: number): number[] {
  const piece = UNDERGROUND_PIECES[placed.name];
  if (!piece || (piece.kind !== "block" && (piece.kind !== "span" || placed.state === "open"))) return [];
  if (piece.kind === "span" && !piece.states?.includes("open")) return [];
  const [w, d] = (placed.turn ?? 0) % 2 ? [piece.d, piece.w] : [piece.w, piece.d];
  return Array.from({ length: w * d }, (_, n) => (placed.y + Math.floor(n / w)) * width + placed.x + (n % w));
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const at = (map: { width: number }, x: number, y: number) => y * map.width + x;

/** Props that lie flat on the floor (rubble, bones, a vent grate, spilt coins): drawn underfoot, so walked over.
 *  Slots per set, as the set's props list them. A spike trap lies flat too but stays in the way. */
export const DUNGEON_FLOOR_PROPS: Readonly<Record<string, readonly number[]>> = {
  cave_rock: [3, 4, 7],
  cave_ice: [1, 3],
  cave_crystal: [2],
  cave_lava: [2],
  dungeon_crypt: [1],
  dungeon_sewer: [0, 2, 3],
  dungeon_temple: [6],
  station_corridor: [6],
  undercity: [2],
  warren: [2],
  hold_dwarf: [2],
  cavern_drow: [2],
  bunker: [2],
  catacomb: [2],
  deep_road: [2],
};

/** Whether a prop is one the party steps over (DUNGEON_FLOOR_PROPS). */
export function dungeonFloorProp(set: string, prop: number): boolean {
  return DUNGEON_FLOOR_PROPS[set]?.includes(prop) ?? false;
}

/** Whether the party can stand on a cell: floor, the way out, or floor clutter. Liquid, walls, rock and props block. */
export function dungeonWalkable(map: DungeonMap, x: number, y: number): boolean {
  if (x < 0 || y < 0 || x >= map.width || y >= map.height) return false;
  const i = at(map, x, y);
  if (map.blocked?.has(i)) return false;
  if (map.drawnProps) return map.ground[i] === "floor";
  const prop = map.props[i]!;
  return map.ground[i] === "floor" && (prop === -1 || prop === DUNGEON_EXIT_PROP || dungeonFloorProp(map.set, prop));
}

/** The shortest walk between two cells, four ways, as the cells after the start; null when none. */
export function dungeonPath(
  map: DungeonMap,
  from: { x: number; y: number },
  to: { x: number; y: number },
): { x: number; y: number }[] | null {
  if (!dungeonWalkable(map, to.x, to.y)) return null;
  const prev = new Int32Array(map.width * map.height).fill(-2);
  const start = at(map, from.x, from.y);
  prev[start] = -1;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const cell = queue[head]!;
    const x = cell % map.width;
    const y = (cell - x) / map.width;
    if (x === to.x && y === to.y) {
      const path: { x: number; y: number }[] = [];
      for (let c = cell; c !== start; c = prev[c]!) path.unshift({ x: c % map.width, y: Math.floor(c / map.width) });
      return path;
    }
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      const nx = x + dx;
      const ny = y + dy;
      if (!dungeonWalkable(map, nx, ny)) continue;
      const next = at(map, nx, ny);
      if (prev[next] !== -2) continue;
      prev[next] = cell;
      queue.push(next);
    }
  }
  return null;
}

function carveRoom(ground: DungeonGround[], width: number, room: DungeonRoom) {
  for (let y = room.y; y < room.y + room.h; y++)
    for (let x = room.x; x < room.x + room.w; x++) ground[y * width + x] = "floor";
}

export function carveCorridor(
  ground: DungeonGround[],
  width: number,
  a: { x: number; y: number },
  b: { x: number; y: number },
  wide: boolean,
  random: () => number,
) {
  const horizontalFirst = random() < 0.5;
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    const dx = Math.sign(x1 - x0);
    const dy = Math.sign(y1 - y0);
    for (let x = x0, y = y0; ; x += dx, y += dy) {
      ground[y * width + x] = "floor";
      if (wide) ground[(y + (dx ? 1 : 0)) * width + x + (dy ? 1 : 0)] = "floor";
      if (x === x1 && y === y1) break;
    }
  };
  if (horizontalFirst) {
    line(a.x, a.y, b.x, a.y);
    line(b.x, a.y, b.x, b.y);
  } else {
    line(a.x, a.y, a.x, b.y);
    line(a.x, b.y, b.x, b.y);
  }
}

const centre = (room: DungeonRoom) => ({ x: room.x + Math.floor(room.w / 2), y: room.y + Math.floor(room.h / 2) });

/** Rooms that do not touch, a margin of rock between them and from the edge. */
function placeRooms(
  width: number,
  height: number,
  count: number,
  min: number,
  max: number,
  random: () => number,
): DungeonRoom[] {
  const rooms: DungeonRoom[] = [];
  for (let tries = 0; tries < count * 30 && rooms.length < count; tries++) {
    const w = min + Math.floor(random() * (max - min + 1));
    const h = min + Math.floor(random() * (max - min + 1));
    const x = 2 + Math.floor(random() * (width - w - 4));
    const y = 2 + Math.floor(random() * (height - h - 4));
    const room = { x, y, w, h };
    if (rooms.some((r) => x < r.x + r.w + 2 && r.x < x + w + 2 && y < r.y + r.h + 2 && r.y < y + h + 2)) continue;
    rooms.push(room);
  }
  // In reading order of their centres, so the way in is always the first.
  return rooms;
}

function caveGround(width: number, height: number, random: () => number): DungeonGround[] {
  let open = Array.from({ length: width * height }, (_, i) => {
    const x = i % width;
    const y = Math.floor(i / width);
    if (x < 2 || y < 2 || x >= width - 2 || y >= height - 2) return false;
    return random() < 0.55;
  });
  for (let step = 0; step < 5; step++) {
    open = open.map((_, i) => {
      const x = i % width;
      const y = Math.floor(i / width);
      if (x < 2 || y < 2 || x >= width - 2 || y >= height - 2) return false;
      let n = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && open[(y + dy) * width + x + dx]) n++;
      return n >= 5 || (open[i] === true && n >= 4);
    });
  }
  return open.map((cell) => (cell ? "floor" : "rock"));
}

/** Keeps only the largest connected open area, so every floor cell can be walked to. */
function keepLargest(ground: DungeonGround[], width: number, height: number) {
  const seen = new Int32Array(width * height).fill(-1);
  let best = -1;
  let bestSize = 0;
  let label = 0;
  for (let i = 0; i < ground.length; i++) {
    if (ground[i] !== "floor" || seen[i] !== -1) continue;
    const queue = [i];
    seen[i] = label;
    for (let head = 0; head < queue.length; head++) {
      const c = queue[head]!;
      const x = c % width;
      for (const n of [c - 1, c + 1, c - width, c + width]) {
        if (n < 0 || n >= ground.length || (n === c - 1 && x === 0) || (n === c + 1 && x === width - 1)) continue;
        if (ground[n] === "floor" && seen[n] === -1) {
          seen[n] = label;
          queue.push(n);
        }
      }
    }
    if (queue.length > bestSize) {
      bestSize = queue.length;
      best = label;
    }
    label++;
  }
  for (let i = 0; i < ground.length; i++) if (ground[i] === "floor" && seen[i] !== best) ground[i] = "rock";
}

/** Areas of a cave as rooms: the open cells of each quarter-sized block, boxed. */
function caveRooms(ground: DungeonGround[], width: number, height: number): DungeonRoom[] {
  const rooms: DungeonRoom[] = [];
  const bw = Math.ceil(width / 3);
  const bh = Math.ceil(height / 3);
  for (let by = 0; by < 3; by++)
    for (let bx = 0; bx < 3; bx++) {
      let minX = Infinity,
        minY = Infinity,
        maxX = -1,
        maxY = -1,
        n = 0;
      for (let y = by * bh; y < Math.min(height, (by + 1) * bh); y++)
        for (let x = bx * bw; x < Math.min(width, (bx + 1) * bw); x++)
          if (ground[y * width + x] === "floor") {
            n++;
            minX = Math.min(minX, x);
            minY = Math.min(minY, y);
            maxX = Math.max(maxX, x);
            maxY = Math.max(maxY, y);
          }
      if (n >= 12) rooms.push({ x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 });
    }
  return rooms;
}

/** Whether every floor cell is one area, four ways. */
export function floorConnected(ground: DungeonGround[], width: number): boolean {
  const first = ground.indexOf("floor");
  if (first < 0) return true;
  const seen = new Uint8Array(ground.length);
  const queue = [first];
  seen[first] = 1;
  for (let head = 0; head < queue.length; head++) {
    const c = queue[head]!;
    const x = c % width;
    for (const n of [x > 0 ? c - 1 : -1, x < width - 1 ? c + 1 : -1, c - width, c + width]) {
      if (n < 0 || n >= ground.length || seen[n] || ground[n] !== "floor") continue;
      seen[n] = 1;
      queue.push(n);
    }
  }
  return queue.length === ground.filter((cell) => cell === "floor").length;
}

export const DUNGEON_MAP_SIZES = { small: [28, 20], medium: [40, 28], large: [56, 36] } as const;
export type DungeonMapSize = keyof typeof DUNGEON_MAP_SIZES;

export function generateDungeonMap(setId: string, seed: number, size: DungeonMapSize = "medium", variant?: string): DungeonMap {
  const set = DUNGEON_SETS.find((each) => each.id === setId) ?? DUNGEON_SETS[0]!;
  const [width, height] = DUNGEON_MAP_SIZES[size];
  // The set is part of the seed (dungeon panel 2026-12-31): seed 7 no longer gives every cave, or every crypt, sewer
  // and ruin, the same map.
  let mix = 0x9e3779b9;
  for (const ch of set.id) mix = Math.imul(mix ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  // A station is built to its world's own kind (sci-fi panels 2026-12-31 to 2027-01-01: a cyberpunk and a space-opera
  // station of one seed were the same plan): the world's kit is part of its seed and picks its plans.
  if (variant && set.kind === "station") for (const ch of variant) mix = Math.imul(mix ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  const random = mulberry32(seed ^ mix);
  const carved = carvedLayout(set.id, width, height, random, set.kind === "station" ? variant : undefined);
  if (carved) {
    if (carved.way) carved.props[carved.way.y * width + carved.way.x] = -1;
    const map = finishDungeonMap({ set: set.id, seed, width, height, ground: carved.ground, rooms: carved.rooms, random, ...(carved.way ? { exits: [carved.way] } : {}), preset: carved.props });
    // A station's airlock holds only its ladder hatch, so a party coming aboard has room to stand (sci-fi panel round 55:
    // a robot or holo display on the far wall left no row for four).
    if (set.kind === "station" && map.entrance) {
      const e = map.entrance, lock = map.rooms.find((r) => e.x >= r.x && e.x < r.x + r.w && e.y >= r.y && e.y < r.y + r.h);
      if (lock) for (let y = lock.y; y < lock.y + lock.h; y++) for (let x = lock.x; x < lock.x + lock.w; x++) if (map.props[y * width + x] !== DUNGEON_EXIT_PROP) map.props[y * width + x] = -1;
    }
    return map;
  }
  let ground: DungeonGround[];
  let rooms: DungeonRoom[];
  if (set.kind === "cave") {
    ground = caveGround(width, height, random);
    keepLargest(ground, width, height);
    rooms = caveRooms(ground, width, height);
  } else {
    ground = Array.from({ length: width * height }, () => "rock" as DungeonGround);
    const count = Math.round((width * height) / (set.kind === "station" ? 110 : 90));
    rooms =
      set.kind === "station"
        ? placeRooms(width, height, count, 4, 8, random)
        : placeRooms(width, height, count, 3, 7, random);
    rooms.sort((a, b) => a.y - b.y || a.x - b.x);
    for (const room of rooms) carveRoom(ground, width, room);
    // Each room joined to the nearest already joined, so all are reachable.
    for (let i = 1; i < rooms.length; i++) {
      const here = centre(rooms[i]!);
      let nearest = rooms[0]!;
      for (const other of rooms.slice(0, i)) {
        const c = centre(other);
        const n = centre(nearest);
        if (Math.abs(c.x - here.x) + Math.abs(c.y - here.y) < Math.abs(n.x - here.x) + Math.abs(n.y - here.y))
          nearest = other;
      }
      carveCorridor(ground, width, here, centre(nearest), set.kind === "station", random);
    }
  }
  return finishDungeonMap({ set: set.id, seed, width, height, ground, rooms, random });
}

/** Pools, walls, the way in and the props of a place whose floor is laid out. */
export function finishDungeonMap(input: {
  set: string;
  seed: number;
  width: number;
  height: number;
  ground: DungeonGround[];
  rooms: DungeonRoom[];
  random: () => number;
  /** Its ways out where they are given, the first the way in (the ladders under a town). */
  exits?: ReadonlyArray<{ x: number; y: number }>;
  /** Pools and props already laid by the set's own planner (carved-plans.ts): no random pools or props are added. */
  preset?: number[];
}): DungeonMap {
  const { width, height, ground, rooms, random, exits, preset } = input;
  // Liquid: a pool inside some rooms, never on their edge, so a room stays walkable round it.
  if (!preset)
    for (const room of rooms) {
      if (room.w < 5 || room.h < 5 || random() > 0.35) continue;
      const pw = 1 + Math.floor(random() * (room.w - 4));
      const ph = 1 + Math.floor(random() * (room.h - 4));
      const px = room.x + 2 + Math.floor(random() * (room.w - pw - 3));
      const py = room.y + 2 + Math.floor(random() * (room.h - ph - 3));
      const poured: number[] = [];
      for (let y = py; y < py + ph; y++)
        for (let x = px; x < px + pw; x++)
          if (ground[y * width + x] === "floor") {
            ground[y * width + x] = "liquid";
            poured.push(y * width + x);
          }
      // A pool that would cut the floor in two is not poured.
      if (!floorConnected(ground, width)) for (const i of poured) ground[i] = "floor";
    }
  // Walls: rock that borders an open cell (eight ways).
  const isOpen = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < width && y < height && ground[y * width + x] !== "rock" && ground[y * width + x] !== "wall";
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (ground[y * width + x] !== "rock") continue;
      let near = false;
      for (let dy = -1; dy <= 1 && !near; dy++)
        for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && isOpen(x + dx, y + dy)) near = true;
      if (near) ground[y * width + x] = "wall";
    }
  const map: DungeonMap = {
    set: input.set,
    seed: input.seed,
    width,
    height,
    ground,
    props: preset ? [...preset] : ground.map(() => -1),
    rooms,
    entrance: { x: 0, y: 0 },
  };
  // The way in: the way-out prop in the first room, on a floor cell, set into a back wall where it can be
  // (the wall rising two cells right behind it), else the first floor cell.
  const solid = (x: number, y: number) => y < 0 || ground[y * width + x] === "rock" || ground[y * width + x] === "wall";
  const firstFloor = (room: DungeonRoom) => {
    let first: { x: number; y: number } | null = null;
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        if (ground[y * width + x] !== "floor") continue;
        if (solid(x, y - 1) && solid(x, y - 2)) return { x, y };
        first ??= { x, y };
      }
    return first;
  };
  const way = exits?.[0] ??
    (rooms[0] && firstFloor(rooms[0])) ?? { x: Math.floor(width / 2), y: Math.floor(height / 2) };
  map.entrance = way;
  for (const exit of exits ?? [way]) map.props[at(map, exit.x, exit.y)] = DUNGEON_EXIT_PROP;
  // Props: a few per room against its walls, never closing a way through (checked by walking).
  const reachable = () => {
    let n = 0;
    let open = 0;
    const seen = new Uint8Array(width * height);
    const queue = [at(map, way.x, way.y)];
    seen[queue[0]!] = 1;
    for (let head = 0; head < queue.length; head++) {
      const c = queue[head]!;
      const x = c % width;
      const y = Math.floor(c / width);
      n++;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const)
        if (dungeonWalkable(map, x + dx, y + dy) && !seen[at(map, x + dx, y + dy)]) {
          seen[at(map, x + dx, y + dy)] = 1;
          queue.push(at(map, x + dx, y + dy));
        }
    }
    for (let i = 0; i < ground.length; i++)
      if (ground[i] === "floor" && (map.props[i] === -1 || map.props[i] === DUNGEON_EXIT_PROP)) open++;
    return n === open;
  };
  if (!preset)
    for (const room of rooms) {
      const want = 1 + Math.floor(random() * Math.max(1, Math.floor((room.w * room.h) / 12)));
      for (let k = 0, tries = 0; k < want && tries < 20; tries++) {
        const x = room.x + Math.floor(random() * room.w);
        const y = room.y + Math.floor(random() * room.h);
        const i = at(map, x, y);
        if (ground[i] !== "floor" || map.props[i] !== -1) continue;
        const slots = [0, 1, 2, 3, 4, 6, 7];
        map.props[i] = slots[Math.floor(random() * slots.length)]!;
        if (!reachable()) {
          map.props[i] = -1;
          continue;
        }
        k++;
      }
    }
  return map;
}

/** An eastern building's rooms (site-plans EASTERN_TEMPLATES) tell its words apart from the western plans'. */
const EASTERN_ROOMS =
  /ancestral hall|incense court|mountain gate|spirit way|stele pavilion|magistrate|clerks' office|coffin chamber|sutra library|main courtyard|embroidery tower|heavenly kings|cage jail|offering hall/i;
type SetWords = { label: string; floor: string; wall: string; liquid: string; props: readonly string[] };
const EASTERN_SET_WORDS: Record<string, SetWords> = {
  building_manor: {
    label: "Courtyard house",
    floor: "grey brick tiles and reed mats",
    wall: "plastered walls and lattice doors",
    liquid: "standing water",
    props: ["a low table", "a canopied bed", "scroll shelves", "a brick stove", "a camphor chest", "a door", "a locked door", "rubble"],
  },
  building_keep: {
    label: "Yamen",
    floor: "grey brick paving",
    wall: "rammed-earth and brick walls",
    liquid: "standing water",
    props: ["a magistrate's table", "a plank bed", "a halberd rack", "a charcoal brazier", "an iron-bound chest", "a door", "a locked door", "rubble"],
  },
  building_temple: {
    label: "Temple halls",
    floor: "grey stone tiles",
    wall: "red lacquered columns and plaster walls",
    liquid: "a flooded floor",
    props: ["a row of prayer cushions", "an altar with incense", "sutra shelves", "a bronze incense burner", "an offering box", "a door", "a locked door", "rubble"],
  },
  dungeon_crypt: {
    label: "Tomb",
    floor: "worn stone slabs",
    wall: "brick vaults",
    liquid: "a murky channel",
    props: ["a lacquered coffin", "a skeleton", "an oil lamp", "a grave-goods chest", "a spike trap", "stairs down", "a cracked bronze tripod", "a red lacquered column"],
  },
};

/** A 1920s or modern building's rooms (site-plans period templates), by building, and its words. */
const PERIOD_WORDS: ReadonlyArray<readonly [RegExp, SetWords]> = [
  [/squad room|booking room|muster room|cell block|turnkey's/i, { label: "Police station", floor: "linoleum and tiled floors", wall: "glazed brick walls", liquid: "standing water", props: ["a desk", "an iron bunk", "filing cabinets", "a radiator", "a locker", "a door", "a locked door", "rubble"] }],
  [/day room|seclusion room|hydrotherapy|superintendent's|nurses' station/i, { label: "Asylum", floor: "terrazzo and linoleum", wall: "glazed brick walls over a painted dado", liquid: "standing water", props: ["a table", "an iron hospital bed", "a medicine cabinet", "a radiator", "a steel cabinet", "a door", "a locked door", "rubble"] }],
  [/prison cell|solitary cell|sally port|warden's|mess hall/i, { label: "Prison", floor: "painted concrete", wall: "cinderblock walls", liquid: "standing water", props: ["a steel table", "a bunk", "a steel shelf", "a radiator", "a locker", "a door", "a barred door", "rubble"] }],
  [/hotel lobby|guest room|lift lobby|suite|linen closet/i, { label: "Hotel", floor: "carpet and marble", wall: "papered walls", liquid: "standing water", props: ["a table", "a bed", "a wardrobe", "a fireplace", "a trunk", "a door", "a locked door", "rubble"] }],
  [/bar room|bandstand|card room|boss's office|liquor store/i, { label: "Speakeasy", floor: "tiled and boarded floors", wall: "papered walls and brick", liquid: "spilled liquor", props: ["a card table", "a bed", "a back bar", "a stove", "a whiskey crate", "a door", "a hidden door", "rubble"] }],
  [/stair hall|drawing room|billiard room|butler's pantry|morning room|master bedroom|dressing room|linen room|sewing room|wine cellar|servants' hall/i, { label: "Mansion", floor: "parquet and carpets", wall: "papered walls over oak panelling", liquid: "standing water", props: ["a table", "a bed", "bookcases", "a fireplace", "a trunk", "a door", "a locked door", "rubble"] }],
  [/parish hall|sacristy|sunday school|parish office|organ loft/i, { label: "Parish church", floor: "encaustic tiles", wall: "stone walls and oak panelling", liquid: "a flooded floor", props: ["a pew", "an altar", "hymn-book shelves", "a radiator", "a collection box", "a door", "a locked door", "rubble"] }],
  [/crypt corridor|columbarium|receiving vault|family room|coffin store/i, { label: "Mausoleum", floor: "marble and brick", wall: "marble crypt fronts", liquid: "a murky channel", props: ["a casket on a bier", "a crypt front", "a wreath stand", "a bronze-bound chest", "a loose floor slab", "stairs down", "a flower vase", "a marble column"] }],
];

/** A carved place's words in a later world (round-2 panels 2026-12-31: a modern crypt with a sarcophagus and
 *  a spike trap, a sewer with torches): by set, then period. Props keep the set's slots. */
const CARVED_PERIOD_WORDS: Readonly<Record<string, Partial<Record<string, SetWords>>>> = (() => {
  const mausoleum: SetWords = { label: "Mausoleum", floor: "marble and brick", wall: "marble crypt fronts", liquid: "a murky channel", props: ["a casket on a bier", "a crypt front", "a wreath stand", "a bronze-bound strongbox", "a loose floor slab", "stairs down", "a flower vase", "a marble column"] };
  const sewer: SetWords = { label: "Storm drain", floor: "concrete walkways", wall: "brick and concrete culverts", liquid: "drain water", props: ["a drain grate", "an outfall pipe", "junk", "heaped bin bags", "a crate", "a ladder up", "an electrical cabinet", "a chemical drum"] };
  // sci-fi worlds (round-42 panel: a cyberpunk city's sewer and a space colony's ruin told as a fantasy sewer and temple)
  const duct = (label: string): SetWords => ({ label, floor: "grated walkways", wall: "ribbed duct walls", liquid: "waste runoff", props: ["a drain grate", "an outflow pipe", "scrap", "heaped refuse sacks", "a crate", "a ladder up", "an electrical cabinet", "a chemical drum"] });
  const ruin = (label: string, wall: string): SetWords => ({ label, floor: "cracked flagstones", wall, liquid: "a still pool", props: ["a broken statue", "an altar", "a fallen column", "an urn", "an idol", "stairs down", "a toppled offering bowl spilling coins", "a brazier"] });
  const tunnels = (label: string): SetWords => ({ label, floor: "rough rock", wall: "raw rock walls", liquid: "seep water", props: ["a rock spire", "small rock spires", "a boulder", "rubble", "glowing lichen", "a ladder down", "a rope and bucket", "bones"] });
  return {
    dungeon_temple: { cyberpunk: ruin("Forgotten shrine", "old carved walls under the city"), space: ruin("Precursor ruin", "carved walls of an older people") },
    cave_rock: { cyberpunk: tunnels("Undercity tunnels"), space: tunnels("Rock tunnels") },
    dungeon_crypt: {
      // an eastern world's carved crypt: a tomb of lacquered coffins and red columns (eastern round-36 panel: a western crypt's words)
      eastern: { label: "Tomb vault", floor: "worn brick", wall: "brick vault walls", liquid: "seep water", props: ["a lacquered coffin", "a skeleton", "a torch stand", "a chest", "a spike trap", "stairs down", "a cracked stone brazier", "a red column"] },
      twenties: mausoleum,
      modern: mausoleum,
      // (a wasteland's carved crypt is drawn as the old stone one: its own words fit what the party sees)
    },
    // a planned building's levels whose rooms name no building (an upper floor, a basement): its kind's words
    ...Object.fromEntries(
      (
        [
          ["building_manor", "Mansion"],
          ["building_temple", "Parish church"],
          ["building_crypt", "Mausoleum"],
        ] as const
      ).map(([id, label]) => {
        const words = PERIOD_WORDS.find(([, each]) => each.label === label)![1];
        return [id, { twenties: words, modern: words, wasteland: words }];
      }),
    ),
    building_keep: Object.fromEntries(
      (["twenties", "modern", "wasteland"] as const).map((p) => [
        p,
        { label: "Institution", floor: "linoleum and terrazzo", wall: "painted plaster over glazed brick", liquid: "standing water", props: ["a table", "an iron bed", "steel shelving", "a radiator", "a locker", "a door", "a locked door", "rubble"] },
      ]),
    ),
    dungeon_sewer: { twenties: { ...sewer, label: "Sewer", wall: "brick culverts", props: [...sewer.props.slice(0, 3), "a rat nest", ...sewer.props.slice(4, 6), "a valve wheel", "an oil drum"] }, modern: sewer, wasteland: { ...sewer, wall: "cracked concrete culverts", liquid: "foul water" } , cyberpunk: duct("Drainage tunnels"), space: duct("Reclamation ducts") , eastern: { label: "Drainage culvert", floor: "stone walkways", wall: "dressed stone culvert walls", liquid: "drain water", props: ["a grate", "a pipe outlet", "junk", "a rat nest", "a crate", "a ladder up", "a glazed water jar", "a glazed jar"] } },
  };
})();

/** Which period buildings a planned set can be (round-6 panel: a mansion's attic with a card room was called a speakeasy). */
const PERIOD_KINDS: Readonly<Record<string, readonly string[]>> = {
  building_manor: ["Mansion"],
  building_keep: ["Police station", "Asylum", "Prison", "Hotel", "Speakeasy"],
  building_temple: ["Parish church"],
  building_crypt: ["Mausoleum"],
};
/** A period building's words: of the kinds its set can be, the one most of the level's rooms name. */
function periodWordsFor(setId: string, names: readonly string[]): SetWords | undefined {
  const kinds = PERIOD_KINDS[setId];
  let best: SetWords | undefined, most = 0;
  for (const [pattern, words] of PERIOD_WORDS) {
    if (kinds && !kinds.includes(words.label)) continue;
    const count = names.filter((name) => pattern.test(name)).length;
    if (count > most) { best = words; most = count; }
  }
  return best;
}

/** Today's and a wasteland's buildings stand derelict (the 3D view draws them stained, unlit, littered): their
 *  words say so (round-13 panels: a modern manor told as "parquet and carpets" with a fireplace). */
function derelictWords(words: SetWords): SetWords {
  const worn = (text: string | undefined) => text && `${text.replace(/^(?:an?|the) /, "")}, stained, damp and peeling`;
  return {
    ...words,
    label: `Derelict ${words.label.toLowerCase()}`,
    ...(words.floor ? { floor: `${words.floor.replace(/\bcarpets?\b/, "rotten carpet")}, littered and water-stained` } : {}),
    ...(words.wall ? { wall: worn(words.wall) } : {}),
    ...(words.props ? { props: words.props.map((prop) => prop === "a fireplace" ? "a cold, boarded fireplace" : prop === "a stove" ? "a rusted stove" : prop) } : {}),
  };
}

/** What a room's own piece is called where the room says so (round-11 panel: a bell chamber's bell was "a pew", a
 *  bedroom's wardrobe "bookcases"): the same slots the 3D view draws by room name. */
function roomPropWord(name: string | undefined, prop: number): string | undefined {
  if (!name) return undefined;
  if (/^bell (?:chamber|loft)/i.test(name) && prop === 0) return "a bell in an oak frame";
  if (/bedroom|guest room|suite|nursery|dressing room/i.test(name)) return ({ 1: "a bed", 2: "a wardrobe", 3: "a fireplace" } as Record<number, string>)[prop];
  return undefined;
}

/** A station's areas by what they hold (sci-fi panels 2026-12-31 to 2027-01-01: every room was only "area N"): area 1
 *  is the airlock the party comes in by, the last is the module round the set's one anchor piece (station() in
 *  carved-plans.ts orders them so), and each other module is named by the piece it holds most of. */
const STATION_AREAS: Readonly<Record<string, { heart: string; by: Readonly<Record<number, string>>; other: string }>> = {
  station_corridor: { heart: "cargo bay", by: { 0: "stores", 1: "ops room", 2: "drum store", 3: "maintenance bay", 4: "coolant room", 7: "cargo hold" }, other: "crew quarters" },
  station_lab: { heart: "containment lab", by: { 1: "wet lab", 2: "briefing room", 3: "med bay", 4: "cold store", 6: "server room", 7: "workshop" }, other: "lab" },
  station_engine: { heart: "reactor hall", by: { 1: "generator room", 2: "pump room", 3: "control room", 4: "fuel store", 6: "power room", 7: "workshop" }, other: "service bay" },
  station_hydro: { heart: "grow hall", by: { 0: "planter bay", 1: "orchard", 2: "water plant", 4: "seed store", 6: "tool store", 7: "compost room" }, other: "grow bay" },
};
const STATION_ALIAS: Readonly<Record<string, string>> = {
  stores: "storeroom", "ops room": "comms room", "drum store": "tank store", "maintenance bay": "repair bay", "coolant room": "chiller room", "cargo hold": "loading bay", "crew quarters": "bunk room",
  "wet lab": "prep lab", "briefing room": "meeting room", "med bay": "sick bay", "cold store": "sample store", "server room": "data room", workshop: "fab shop", lab: "side lab",
  "generator room": "turbine room", "pump room": "valve room", "control room": "monitor room", "fuel store": "fuel bunker", "power room": "switch room", "service bay": "plant room",
  "grow bay": "nursery bay", "planter bay": "bed bay", orchard: "fruit bay", "seed store": "seed vault", "tool store": "potting shed", "compost room": "mulch room", "water plant": "pump bay",
};
const STATION_HEART_SLOT: Readonly<Record<string, number>> = { station_corridor: 7, station_lab: 0, station_engine: 0, station_hydro: 3 };
function stationAreaNames(map: DungeonMap): string[] | undefined {
  const kit = STATION_AREAS[map.set];
  if (!kit || map.roomNames || map.rooms.length < 2) return undefined;
  const seen = new Map<string, number>();
  const heartSlot = STATION_HEART_SLOT[map.set];
  return map.rooms.map((room, index) => {
    const counts = new Map<number, number>();
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        const prop = map.props[at(map, x, y)]!;
        if (prop >= 0 && prop !== DUNGEON_EXIT_PROP) counts.set(prop, (counts.get(prop) ?? 0) + 1);
      }
    // named by what it holds (round-35 panel: a "containment lab" full of beds): the anchor piece names its module
    // wherever it stands, and a name already given passes to the room's next piece before it is numbered
    const ranked = [...counts]
      .filter(([prop]) => kit.by[prop] || prop === heartSlot)
      .sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    const top = ranked[0]?.[1] ?? 0;
    const label = (prop: number) => (prop === heartSlot ? kit.heart : kit.by[prop]!);
    let name: string;
    if (index === 0) name = "airlock";
    else if (heartSlot !== undefined && counts.has(heartSlot)) name = kit.heart;
    else {
      // a second room of the same pieces takes that piece's other name, not a minor piece's (round-39 panel: a
      // "compost room" holding four grow racks and one bin); a minor piece names it only when it is near as many
      const first = ranked[0] ? label(ranked[0][0]) : kit.other;
      const alias = STATION_ALIAS[first];
      const near = ranked.slice(1).find(([prop, count]) => count * 10 >= top * 6 && !seen.has(label(prop)));
      name = !seen.has(first) ? first : near ? label(near[0]) : alias && !seen.has(alias) ? alias : first;
    }
    const n = (seen.get(name) ?? 0) + 1;
    seen.set(name, n);
    return n > 1 ? `${name} ${n}` : name;
  });
}

/** The map in words for the Game Master: each room's props, and where the way out is. */
/** What a sub-setting's condition looks like in any of its places, as the 3D layer draws it (client variant.js). */
const VARIANT_WORDS: Partial<Record<string, string>> = {
  overgrown: "Ivy hangs down the walls, moss and grass grow through the cracked floor, and roots have broken in.",
  frozen: "Frost covers the floor, icicles hang from the walls, and snow has drifted in against them.",
  flooded: "Standing water a hand deep covers every floor, with a tide line on the walls.",
  haunted: "Cobwebs fill the corners, and the few candles burn with a cold blue light.",
  derelict: "The main lights are dead; red emergency lamps and hanging cables are all that is left.",
};

/** A sub-setting's own words for the carved places it changes most (a Wild West crypt is a burial vault on boot hill,
 *  not a marble mausoleum). The props keep the set's slots: for a crypt, 0 a coffin, 1 remains, 2 a light, 3 a chest,
 *  4 a trap, 5 the way down, 6 a brazier or the like, 7 a pillar. */
const CULTURE_WORDS: Partial<Record<string, Partial<Record<string, SetWords>>>> = {
  western: {
    dungeon_crypt: { label: "Burial vault", floor: "packed earth and planks", wall: "adobe and timber walls", liquid: "a muddy seep", props: ["a pine coffin", "a skeleton in a duster", "an oil lantern", "a strongbox", "a bear trap", "a ladder down", "a cast-iron stove", "a timber post"] },
    cave_rock: { label: "Mine shaft", floor: "rough rock and cart rails", wall: "timbered rock walls", liquid: "seep water", props: ["a timber prop", "ore carts", "a boulder", "rubble", "a dynamite crate", "a ladder down", "a rope and bucket", "bones"] },
  },
  victorian: {
    dungeon_crypt: { label: "Catacomb vault", floor: "worn flagstones", wall: "soot-stained brick vaults", liquid: "a murky channel", props: ["a lead coffin", "a skeleton", "a gas lamp", "an iron deed box", "a spring trap", "stairs down", "a coal brazier", "a cast-iron column"] },
  },
  norse: {
    dungeon_crypt: { label: "Barrow", floor: "packed earth and flat stones", wall: "drystone and turf walls", liquid: "a black peat pool", props: ["a burial ship's prow", "a draugr's bones", "a torch in a socket", "a grave chest", "a spiked pit", "a stone stair down", "a fire pit", "a carved standing stone"] },
    dungeon_temple: { label: "Old hof", floor: "flagstones and rushes", wall: "carved timber and stone walls", liquid: "a blót pool", props: ["a toppled idol", "a stone altar", "a fallen carved post", "a mead cauldron", "a golden arm-ring hoard", "stairs down", "a spilled offering bowl", "a fire pit"] },
  },
  arabian: {
    dungeon_crypt: { label: "Desert tomb", floor: "sand-drifted stone", wall: "plastered walls painted with faded patterns", liquid: "a dry cistern", props: ["a carved stone sarcophagus", "a wrapped body", "a brass oil lamp", "a cedar chest", "a sand pit trap", "stairs down", "a brass incense burner", "a horseshoe-arched column"] },
    dungeon_temple: { label: "Buried palace hall", floor: "patterned tiles under sand", wall: "tiled walls with carved plaster", liquid: "a dry fountain", props: ["a broken statue", "a marble throne dais", "a fallen column", "a brass urn", "a jewelled lamp", "stairs down", "a spilled coffer of coins", "a brass brazier"] },
  },
  pirate: {
    cave_rock: { label: "Smugglers' cave", floor: "wet rock and sand", wall: "sea-worn rock walls", liquid: "tidewater", props: ["a stack of kegs", "rope coils and nets", "a boulder", "a beached rowboat", "lanterns on a crate", "a rope ladder down", "a sea chest", "a skeleton in a coat"] },
    dungeon_crypt: { label: "Sea cave tomb", floor: "wet stone", wall: "barnacled rock walls", liquid: "tidewater", props: ["a captain's coffin", "a skeleton", "a ship's lantern", "a sea chest", "a spiked net trap", "a rope ladder down", "a rusted cannon", "a ship's mast post"] },
  },
  japanese: {
    dungeon_crypt: { label: "Burial mound chamber", floor: "fitted stone slabs", wall: "great fitted stone walls", liquid: "seep water", props: ["a stone coffin", "a skeleton in old armor", "a stone lantern", "a lacquered chest", "a spike pit", "stairs down", "a haniwa figure", "a cedar post"] },
    dungeon_temple: { label: "Abandoned temple", floor: "worn wooden boards", wall: "paper screens and dark cedar walls", liquid: "a moss pond", props: ["a toppled Buddha statue", "an altar with offerings", "a fallen pillar", "a bronze bell", "a gilded shrine", "stairs down", "a spilled offering box", "a stone lantern"] },
  },
  korean: {
    dungeon_crypt: { label: "Royal tomb chamber", floor: "granite slabs", wall: "painted granite walls", liquid: "seep water", props: ["a stone coffin", "a skeleton", "a stone lantern", "a lacquered chest", "a spike pit", "stairs down", "a stone guardian statue", "a granite pillar"] },
    dungeon_temple: { label: "Mountain temple", floor: "wooden floorboards", wall: "dancheong-painted walls", liquid: "a spring basin", props: ["a toppled Buddha statue", "an altar", "a fallen pillar", "a bronze bell", "a gilded shrine", "stairs down", "a spilled offering bowl", "a stone pagoda"] },
  },
};

/** The words a map's set goes by where it stands: eastern, period or carved-in-a-period words over the set's own. */
function dungeonSetWords(map: Pick<DungeonMap, "set" | "roomNames" | "period" | "variant">) {
  const base = DUNGEON_SETS.find((each) => each.id === map.set) ?? DUNGEON_SETS[0]!;
  const names = map.roomNames ?? [];
  const set0 =
    (!map.roomNames && map.variant ? CULTURE_WORDS[map.variant]?.[base.id] : undefined) ||
    (names.some((name) => EASTERN_ROOMS.test(name)) && EASTERN_SET_WORDS[base.id]) ||
    periodWordsFor(base.id, names) ||
    (map.period ? CARVED_PERIOD_WORDS[base.id]?.[map.period] : undefined) ||
    base;
  const set = (map.period === "modern" || map.period === "wasteland") && set0 !== base && base.id.startsWith("building_") ? derelictWords(set0) : set0;
  return { base, set0, set };
}

/** What each of a map's eight prop slots is, in the words its set goes by there ("a camphor chest"). */
export function dungeonPropWords(map: Pick<DungeonMap, "set" | "roomNames" | "period">): readonly string[] {
  return dungeonSetWords(map).set.props;
}

/** What the prop standing at a cell is, in words: its room's own word for that slot where the room has one. */
export function dungeonPropWordAt(map: Pick<DungeonMap, "set" | "roomNames" | "period" | "rooms" | "props" | "width">, x: number, y: number): string | undefined {
  const slot = map.props[y * map.width + x];
  if (slot === undefined || slot < 0) return undefined;
  const { set0, set } = dungeonSetWords(map);
  const room = map.rooms.findIndex((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
  const name = room >= 0 ? map.roomNames?.[room] : undefined;
  const own = name ? roomPropWord(name, slot) : undefined;
  return own === "a fireplace" && set !== set0 ? "a cold, boarded fireplace" : (own ?? set.props[slot]);
}

export function dungeonMapWords(map: DungeonMap): string {
  const { set0, set } = dungeonSetWords(map);
  if (!map.rooms.length) {
    // A map made by hand has no areas, and its pack's props are its own: what it is, not what stands
    // there by the set's names (the place's name and the story say that), unless it says so itself (1.357).
    const words = map.words;
    const hasLiquid = map.ground.includes("liquid");
    if (!words) {
      const liquid = hasLiquid ? ", with liquid in it" : "";
      return `A hand-made map${liquid}. The way out is where the party came in.`;
    }
    const counts = new Map<number, number>();
    for (const prop of map.props) if (prop >= 0 && words.props?.[prop]) counts.set(prop, (counts.get(prop) ?? 0) + 1);
    const ground = [words.floor, words.wall].filter(Boolean).join(", ");
    const things = [...counts]
      .sort(([a], [b]) => a - b)
      .map(([prop, n]) => (n > 1 ? `${words.props![prop]} (${n})` : words.props![prop]!));
    const liquid = hasLiquid ? (words.liquid ?? "liquid") : null;
    return `A hand-made map${ground ? ` (${ground})` : ""}${liquid ? `, with ${liquid} in it` : ""}${things.length ? `; in it: ${things.join(", ")}` : ""}. The way out is where the party came in.`;
  }
  const areaNames = stationAreaNames(map);
  const rooms = map.rooms.map((room, index) => {
    const counts = new Map<number, number>();
    let liquid = false;
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        const i = at(map, x, y);
        if (map.ground[i] === "liquid") liquid = true;
        const prop = map.props[i]!;
        if (prop >= 0) counts.set(prop, (counts.get(prop) ?? 0) + 1);
      }
    const name = map.roomNames?.[index] ?? areaNames?.[index];
    const said = (prop: number) => { const own = roomPropWord(name, prop); return own === "a fireplace" && set !== set0 ? "a cold, boarded fireplace" : own ?? set.props[prop]!; };
    const things = [...counts].map(([prop, n]) => (n > 1 ? `${said(prop)} (${n})` : said(prop)));
    if (liquid) things.push(set.liquid);
    return `area ${index + 1}${name ? ` (${name})` : ""}${things.length ? `: ${things.join(", ")}` : ""}`;
  });
  const state = map.variant ? ` ${VARIANT_WORDS[map.variant] ?? ""}`.trimEnd() : "";
  // A planned building's way in is a door from its hall, on the level it is entered from.
  if (map.roomNames)
    return `${set.label} (${set.floor}, ${set.wall}); a hall runs through it with these rooms off it: ${rooms.join("; ")}.${state}`;
  return `${set.label} (${set.floor}, ${set.wall}); ${rooms.join("; ")}. The way out is ${set.props[DUNGEON_EXIT_PROP]} in area 1.${state}`;
}

// Stored on the chat

/** One character per cell: rock, floor, wall, liquid. */
const GROUND_CHARS: Record<DungeonGround, string> = { rock: "r", floor: ".", wall: "#", liquid: "~" };
const GROUND_OF: Record<string, DungeonGround> = { r: "rock", ".": "floor", "#": "wall", "~": "liquid" };
const MAP_MAX_CELLS = 64 * 48;

/** The map a game keeps, as it was made: an update to the generator never changes one in play. */
export const gameDungeonMapSchema = z
  .object({
    /** Changes when the party enters another map, so a walk on the old one is never applied to it. */
    id: z.string().min(1).max(80),
    name: z.string().trim().min(1).max(80),
    /** The world place it is a map of, when it was entered from one (a building in town). */
    place: z.string().min(1).max(160).optional(),
    set: z.string().max(40),
    /** A hand-made map's own image pack, by its id (else the set's). */
    pack: z.string().max(120).optional(),
    /** Made by hand: props drawn only, and the way out is where the party came in. */
    hand: z.literal(true).optional(),
    /** A map made by hand's own words for the Game Master (1.357). */
    words: worldMapWordsSchema.optional(),
    /** How a map made by hand looks in 3D where its set does not say (place-looks.ts). */
    look: z.enum(WORLD_PLACE_LOOKS).optional(),
    /** Where people stand on a map made by hand, by the hour, with their names as
     *  they were when the party went in. */
    spots: z
      .array(
        z
          .object({
            x: z.number().int().min(0).max(63),
            y: z.number().int().min(0).max(47),
            name: z.string().trim().min(1).max(80),
            people: z
              .array(z.object({ id: z.string().min(1).max(32), name: z.string().trim().min(1).max(120) }).strict())
              .max(8),
            from: z.number().int().min(0).max(23).optional(),
            to: z.number().int().min(1).max(24).optional(),
          })
          .strict(),
      )
      .max(160)
      .optional(),
    seed: z.number().int(),
    /** A floor of a place with several (owner 2026-11-13: separate maps per floor): which floor, of how
     *  many, the first floor's seed every floor is made from, and where the way down is (none on the
     *  deepest). On a floor below the first, the way in is the way up. */
    floor: z.number().int().min(1).max(9).optional(),
    floors: z.number().int().min(1).max(9).optional(),
    siteSeed: z.number().int().optional(),
    down: z.object({ x: z.number().int(), y: z.number().int() }).strict().optional(),
    /** A building laid out to a plan (building plans, 2026-11-14): its rooms' names and uses, as `rooms`
     *  are ordered. */
    roomInfo: z
      .array(
        z
          .object({
            name: z.string().trim().min(1).max(60),
            use: z.string().regex(/^[a-z]{1,12}$/u),
            heart: z.literal(true).optional(),
          })
          .strict(),
      )
      .max(40)
      .optional(),
    /** The plan it is a level of, and what the party has done there on every level: which level this is,
     *  each level's name, the rooms seen on each, the locks opened and the traps found and gone. */
    site: z
      .object({
        template: z.string().regex(/^[a-z]{1,12}$/u),
        wealth: z.union([z.literal(1), z.literal(2), z.literal(3)]),
        fate: z
          .string()
          .regex(/^[a-z]{1,12}$/u)
          .optional(),
        terrain: z
          .string()
          .regex(/^[a-z]{1,12}$/u)
          .optional(),
        undead: z.literal(true).optional(),
        style: z.enum(["eastern", "twenties", "modern", "wasteland"]).optional(),
        traps: z.literal(true).optional(),
        level: z.number().int().min(0).max(9),
        levels: z
          .array(z.object({ name: z.string().trim().min(1).max(60), depth: z.number().int().min(-9).max(9) }).strict())
          .min(1)
          .max(10),
        seen: z.record(z.string().regex(/^\d$/u), z.array(z.number().int().min(0).max(39)).max(40)).default({}),
        unlocked: z.array(z.string().max(8)).max(40).default([]),
        trapsFound: z.array(z.string().max(12)).max(80).default([]),
        trapsGone: z.array(z.string().max(12)).max(80).default([]),
      })
      .strict()
      .optional(),
    /** Ways to other levels of a planned building: where, to which level, and what they are. */
    links: z
      .array(
        z
          .object({
            x: z.number().int(),
            y: z.number().int(),
            level: z.number().int().min(0).max(9),
            kind: z.string().regex(/^[a-z]{1,12}$/u),
          })
          .strict(),
      )
      .max(12)
      .optional(),
    /** Locked doors on this level: the room behind each and the room its key is in. */
    locks: z
      .array(
        z
          .object({
            x: z.number().int(),
            y: z.number().int(),
            room: z.number().int().min(0),
            key: z.number().int().min(0),
          })
          .strict(),
      )
      .max(12)
      .optional(),
    /** Traps on this level (only in games whose rules can find them): where, how hard, and whether the
     *  party has found it. One not found is never shown. */
    traps: z
      .array(
        z
          .object({
            x: z.number().int(),
            y: z.number().int(),
            dc: z.number().int().min(1).max(40),
            found: z.literal(true).optional(),
            /** On a map made by hand: which it is, and what it does (made-dungeon.ts). */
            id: z.string().max(4).optional(),
            what: z.string().max(160).optional(),
          })
          .strict(),
      )
      .max(32)
      .optional(),
    /** What the maker of a map made by hand put on it (made-dungeon.ts). */
    doors: z.array(gameDungeonDoorSchema).max(24).optional(),
    chests: z.array(gameDungeonChestSchema).max(24).optional(),
    /** People on a generated floor who are not hostile (dungeon-strangers.ts). */
    strangers: z.array(gameDungeonStrangerSchema).max(4).optional(),
    /** Hidden doors and rooms on a generated floor (dungeon-secrets.ts). */
    secrets: z.array(gameDungeonSecretSchema).max(4).optional(),
    /** Levers, valves and vents on a generated floor (dungeon step 7). */
    fixtures: z.array(gameDungeonFixtureSchema).max(6).optional(),
    /** Dark rooms and rooms of bad air on a generated floor (dungeon step 7). */
    hazards: z.array(gameDungeonHazardSchema).max(6).optional(),
    /** The foes it was drawn with (dungeon-foes.ts); `gameDungeonFoes` says which are left. */
    foes: gameDungeonFoesSchema.optional(),
    // As small as a map made by hand may be (WORLD_MAP_MAX's floor, map editor Phase 3).
    width: z.number().int().min(4).max(64),
    height: z.number().int().min(4).max(48),
    ground: z
      .string()
      .regex(/^[r.#~]+$/u)
      .max(MAP_MAX_CELLS),
    props: z
      .string()
      .regex(/^[-0-7]+$/u)
      .max(MAP_MAX_CELLS),
    rooms: z
      .array(z.object({ x: z.number().int(), y: z.number().int(), w: z.number().int(), h: z.number().int() }).strict())
      .max(40),
    entrance: z.object({ x: z.number().int(), y: z.number().int() }).strict(),
    /** The tunnels under a town (town-sewer.ts): whose they are, and where each ladder comes up in its streets. */
    under: z
      .object({
        settlementId: z.string().min(1).max(16),
        ways: z
          .array(
            z
              .object({
                x: z.number().int(),
                y: z.number().int(),
                c: z.number().int().min(0).max(4096),
                tx: z.number(),
                ty: z.number(),
                near: z.string().max(60),
              })
              .strict(),
          )
          .min(1)
          .max(24),
      })
      .strict()
      .optional(),
    /** The way into where people live down there (below-folk.ts); a hidden one is never shown until it is found. */
    gate: z
      .object({
        x: z.number().int(),
        y: z.number().int(),
        name: z.string().trim().min(1).max(60),
        hidden: z.literal(true).optional(),
      })
      .strict()
      .optional(),
    /** The doors of the old roads that start here (deep-roads.ts); `to` is left out while nobody knows where one goes. */
    roads: z
      .array(
        z
          .object({
            x: z.number().int(),
            y: z.number().int(),
            name: z.string().trim().min(1).max(80),
            to: z.string().trim().min(1).max(80).optional(),
          })
          .strict(),
      )
      .max(8)
      .optional(),
    /** One stretch of such a road (its floor): the places at its west and east end, and how long the whole of it is. */
    road: z
      .object({
        ends: z.tuple([z.string().trim().min(1).max(80), z.string().trim().min(1).max(80)]),
        days: z.number().min(0).max(1000),
      })
      .strict()
      .optional(),
    /** The look of a place underground, and what stands in it (underground-looks.ts). */
    style: z.string().max(40).optional(),
    /** The world's period for a carved place outside the medieval sets (a modern sewer, a 1920s crypt): its words. */
    period: z.enum(["eastern", "twenties", "modern", "wasteland", "cyberpunk", "space"]).optional(),
    /** The world kit's sub-setting (a zombie city, a nuclear winter, a haunted land, the Wild West): the condition its
     *  places are in, drawn over the set and said in its words (owner 2027-01-02). */
    variant: z.enum(WORLD_KIT_VARIANTS).optional(),
    pieces: z
      .array(
        z
          .object({
            name: z.string().regex(/^[a-z_]{1,30}$/u),
            x: z.number().int().min(0).max(63),
            y: z.number().int().min(0).max(47),
            turn: z.number().int().min(0).max(3).optional(),
            state: z.string().max(20).optional(),
          })
          .strict(),
      )
      .max(200)
      .optional(),
    /** People live here: which community, under which settlement. Nothing hunts in it. */
    lived: z
      .object({
        settlementId: z.string().min(1).max(16),
        folk: z.string().min(1).max(24),
        /** A community the story made up: how many live there and who they are (below-folk.ts worldStoryFolk). */
        told: z
          .object({
            name: z.string().min(1).max(80),
            people: z.number().int().min(1).max(100_000),
            who: z.string().max(80).optional(),
          })
          .strict()
          .optional(),
      })
      .strict()
      .optional(),
    /** Where the party stands. */
    at: z.object({ x: z.number().int(), y: z.number().int() }).strict(),
  })
  .strict()
  .refine((map) => map.ground.length === map.width * map.height && map.props.length === map.width * map.height, {
    message: "A map's cells must cover its full width and height",
  })
  .refine(
    (map) =>
      [map.at, map.entrance].every((p) => p.x >= 0 && p.y >= 0 && p.x < map.width && p.y < map.height) &&
      !/[\p{Cc}]/u.test(map.name),
    { message: "A map's party and entrance must be on the map, and its name must be one line" },
  );
export type GameDungeonMap = z.infer<typeof gameDungeonMapSchema>;

/** A walk on the map not yet told to the Game Master: from where to where, and how long it took. */
export const gameDungeonWalkSchema = z
  .object({
    /** Changes with every walk, so a turn clears only the walk it told. */
    id: z.string().min(1).max(80),
    map: z.string().max(80),
    from: z.object({ x: z.number().int(), y: z.number().int() }).strict(),
    to: z.object({ x: z.number().int(), y: z.number().int() }).strict(),
    minutes: z.number().int().min(0).max(600),
    /** Cells walked in all: walked cell by cell with the keys, each alone would round up to a minute (Sonnet army
     *  playtest, 2026-12-26: across a sewer, and the night was gone). */
    cells: z.number().int().min(0).max(100_000).optional(),
    /** On a map made by hand: the place it is the map of, and every cell walked, the last included, for
     *  the story's step events (map events). A generated map's cells are never a story's. */
    place: z.string().min(1).max(160).optional(),
    /** On a planned building (building plans): the locks the walk opened (their rooms' names), and a
     *  hidden trap it set off (its area, 0 the hall, and how hard). */
    unlocked: z.array(z.string().max(60)).max(12).optional(),
    /** The hidden way in it noticed: where it leads. */
    found: z.string().max(60).optional(),
    trap: z
      .object({
        area: z.number().int().min(0).max(40),
        dc: z.number().int().min(1).max(40),
        what: z.string().max(160).optional(),
        /** What it did, where the Engine settled it itself. */
        said: z.string().max(240).optional(),
      })
      .strict()
      .optional(),
    /** On a map made by hand: the doors and chests opened, by id, and each told in a line. */
    opened: z.array(z.string().max(4)).max(60).optional(),
    did: z.array(z.string().max(2000)).max(60).optional(),
    steps: z
      .array(z.object({ x: z.number().int().min(0).max(63), y: z.number().int().min(0).max(47) }).strict())
      .max(2000)
      .optional(),
  })
  .strict();
export type GameDungeonWalk = z.infer<typeof gameDungeonWalkSchema>;

/** The game's map from chat metadata, or null for none (every game before maps, and one that left). */
export function gameDungeonMapFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): GameDungeonMap | null {
  const parsed = gameDungeonMapSchema.safeParse(metadata?.gameDungeonMap);
  return parsed.success ? parsed.data : null;
}

export function gameDungeonWalkFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): GameDungeonWalk | null {
  const parsed = gameDungeonWalkSchema.safeParse(metadata?.gameDungeonWalk);
  return parsed.success ? parsed.data : null;
}

/** A generated map as the game keeps it, the party at its entrance. */
export function gameDungeonMapFromDungeon(map: DungeonMap, name: string, id: string): GameDungeonMap {
  return {
    id,
    name: name.trim().slice(0, 80) || (DUNGEON_SETS.find((set) => set.id === map.set)?.label ?? "Map"),
    set: map.set,
    seed: map.seed,
    width: map.width,
    height: map.height,
    ground: map.ground.map((cell) => GROUND_CHARS[cell]).join(""),
    props: map.props.map((prop) => (prop < 0 ? "-" : String(prop))).join(""),
    rooms: map.rooms.slice(0, 40),
    entrance: map.entrance,
    at: map.entrance,
  };
}

/** The map with the party in this area (1-based), on open floor near its middle; as it stands when it is there already,
 *  or the area is locked or not to be stood in. */
export function gameDungeonMapInArea(map: GameDungeonMap, area: number): GameDungeonMap {
  const room = map.rooms[area - 1];
  if (!room || dungeonAreaAt(map, map.at.x, map.at.y) === area) return map;
  if (map.locks?.some((lock) => lock.room === area - 1)) return map;
  const cells = dungeonFromGameDungeonMap(map);
  const [cx, cy] = [room.x + room.w / 2, room.y + room.h / 2];
  const at = Array.from({ length: room.w * room.h }, (_, n) => ({
    x: room.x + (n % room.w),
    y: room.y + Math.floor(n / room.w),
  }))
    .filter(({ x, y }) => {
      const i = y * map.width + x;
      return cells.ground[i] === "floor" && cells.props[i] === -1 && !cells.blocked?.has(i);
    })
    .sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy))[0];
  return at ? { ...map, at } : map;
}

/** The map with the party in the first of these rooms it has, by what a room is for. */
export function gameDungeonMapInRoom(map: GameDungeonMap, uses: readonly string[]): GameDungeonMap {
  for (const use of uses) {
    const area = (map.roomInfo?.findIndex((info) => info.use === use) ?? -1) + 1;
    if (area) return gameDungeonMapInArea(map, area);
  }
  return map;
}

const plainRoom = (name: string) =>
  name
    .toLowerCase()
    .replace(/^the\s+/u, "")
    .trim();

/** The area a reply says the party went to on the map it is on, or 0: `[map: area="The mess"]` or its number, else a
 *  place it names that is one of the map's rooms (Sonnet bunker playtests, 2026-12-26: the story moved to the mess hall
 *  and the party stood at the airlock). The last one said wins. */
export function readGameDungeonAreaTag(text: string, map: GameDungeonMap): number {
  const named = (name: string) =>
    (map.roomInfo?.findIndex((info) => plainRoom(info.name) === plainRoom(name)) ?? -1) + 1;
  let area = 0;
  for (const [, value] of text.matchAll(/\[map:\s*area\s*=\s*"?([^"\]]{1,60})"?\s*\]/giu)) {
    const said = value!.trim();
    const number = Number(/^(?:area\s*)?(\d{1,2})$/iu.exec(said)?.[1]);
    area = (number ? (map.rooms[number - 1] ? number : 0) : named(said)) || area;
  }
  if (area) return area;
  for (const [, name] of text.matchAll(/\[place:[^\]]*?\bname\s*=\s*"([^"]{1,80})"/giu)) area = named(name!) || area;
  return area;
}

/** A kept map back as cells, for walking and drawing. */
export function dungeonFromGameDungeonMap(map: GameDungeonMap): DungeonMap {
  const blocked = [
    ...gameDungeonThingCells(map),
    ...(map.pieces ?? []).flatMap((piece) => undergroundPieceBlocks(piece, map.width)),
  ];
  return {
    set: map.set,
    seed: map.seed,
    width: map.width,
    height: map.height,
    ground: [...map.ground].map((char) => GROUND_OF[char] ?? "rock"),
    props: [...map.props].map((char) => (char === "-" ? -1 : Number(char))),
    rooms: map.rooms,
    entrance: map.entrance,
    ...(map.hand ? { drawnProps: true as const } : {}),
    ...(map.words ? { words: map.words } : {}),
    ...(map.look ? { look: map.look } : {}),
    ...(map.roomInfo ? { roomNames: map.roomInfo.map((room) => room.name) } : {}),
    // A trap the party has found is walked round, and so is what stands on the floor.
    ...(blocked.length ? { blocked: new Set(blocked) } : {}),
    ...(map.style ? { style: map.style } : {}),
    ...(map.pieces ? { pieces: map.pieces } : {}),
    ...(map.period ? { period: map.period } : {}),
    ...(map.variant ? { variant: map.variant } : {}),
  };
}

const isAt = (map: GameDungeonMap, at: { x: number; y: number } | undefined): boolean =>
  !!at && map.at.x === at.x && map.at.y === at.y;

/** Whether the party stands on the way out: the way-out prop, or (a map made by hand has none) where it
 *  came in. */
export function gameDungeonOnWayOut(map: GameDungeonMap): boolean {
  // A road is left at either end of it: the west end of its first stretch, the east end of its last.
  if (map.road)
    return (map.floor ?? 1) > 1
      ? map.floor === map.floors && isAt(map, map.down)
      : isAt(map, map.entrance) || ((map.floors ?? 1) === 1 && isAt(map, map.down));
  // Below the first floor the way in leads up, never out; the way down is never the way out.
  if ((map.floor ?? 1) > 1 || gameDungeonOnWayDown(map)) return false;
  // A planned building is left only by its door, on the level it is entered from.
  if (map.site && (map.site.levels[map.site.level]?.depth ?? 0) !== 0) return false;
  // Where people live, beside the door is at the door (Sonnet bunker playtest, 2026-12-26: only one cell let them out).
  const reach = map.lived ? 1 : 0;
  if (Math.max(Math.abs(map.at.x - map.entrance.x), Math.abs(map.at.y - map.entrance.y)) <= reach) return true;
  // A map made by hand: its props are drawn only, a way-out prop among them too.
  if (map.hand) return false;
  return map.props[map.at.y * map.width + map.at.x] === String(DUNGEON_EXIT_PROP);
}

/** Whether the party stands on the way down to the next floor. */
export function gameDungeonOnWayDown(map: GameDungeonMap): boolean {
  if (map.road && map.floor === map.floors) return false;
  return isAt(map, map.down);
}

/** The way to another level of a planned building the party stands on, or null. */
export function gameDungeonLinkAt(map: GameDungeonMap): NonNullable<GameDungeonMap["links"]>[number] | null {
  return map.links?.find((link) => link.x === map.at.x && link.y === map.at.y) ?? null;
}

/** Whether the party stands on the way up, on a floor below the first. */
export function gameDungeonOnWayUp(map: GameDungeonMap): boolean {
  return (map.floor ?? 1) > 1 && map.at.x === map.entrance.x && map.at.y === map.entrance.y;
}

/** A floor's own seed, from the first floor's: the first floor keeps it. */
export function dungeonFloorSeed(siteSeed: number, floor: number): number {
  return floor <= 1 ? siteSeed : (Math.imul(siteSeed ^ 0x2545f491, 0x9e3779b1) + floor * 0x6d2b79f5) >>> 0;
}

/**
 * One floor of a place as the game keeps it (owner 2026-11-13: separate maps per floor), the party at its
 * way in. Above the deepest, the way down stands in the area furthest from the way in, on a floor cell
 * against a wall where it can be; the way in of a floor below the first is its way up.
 */
export function gameDungeonMapForFloor(input: {
  setId: string;
  name: string;
  siteSeed: number;
  floor: number;
  floors: number;
  id: string;
  size?: DungeonMapSize;
  /** The world's kit (a station is built to it). */
  variant?: string;
}): GameDungeonMap {
  const floor = Math.max(1, Math.min(input.floors, input.floor));
  const made = generateDungeonMap(input.setId, dungeonFloorSeed(input.siteSeed, floor), input.size ?? "medium", input.variant);
  const kept = gameDungeonMapFromDungeon(made, input.name, input.id);
  if (input.floors <= 1) return kept;
  const floors = { floor, floors: input.floors, siteSeed: input.siteSeed };
  if (floor >= input.floors) return { ...kept, ...floors };
  // Steps from the way in, to find the furthest area and the furthest floor cell in it.
  const steps = new Int32Array(made.width * made.height).fill(-1);
  const start = made.entrance.y * made.width + made.entrance.x;
  steps[start] = 0;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const cell = queue[head]!;
    const x = cell % made.width;
    const y = (cell - x) / made.width;
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      if (!dungeonWalkable(made, x + dx, y + dy)) continue;
      const next = (y + dy) * made.width + x + dx;
      if (steps[next] !== -1) continue;
      steps[next] = steps[cell]! + 1;
      queue.push(next);
    }
  }
  let down: { x: number; y: number } | null = null;
  let best = -1;
  for (let i = 0; i < steps.length; i++) {
    if (steps[i]! <= 0 || made.props[i] !== -1) continue;
    const x = i % made.width;
    const y = (i - x) / made.width;
    // The furthest cell, one against a wall above it first (stairs set into the rock, as the way in is).
    const score = steps[i]! * 2 + (y > 0 && made.ground[(y - 1) * made.width + x] === "wall" ? 1 : 0);
    if (score > best) [down, best] = [{ x, y }, score];
  }
  if (!down) return { ...kept, ...floors };
  const props = [...kept.props];
  props[down.y * kept.width + down.x] = String(DUNGEON_EXIT_PROP);
  return { ...kept, ...floors, props: props.join(""), down };
}

/** A place's hand-made map (map editor Phase 3) as the map a game keeps: its cells, its props by slot
 *  (drawn only), in at its entry. */
export function gameDungeonMapFromPlaceMap(
  map: WorldPlaceMap,
  name: string,
  set: DungeonSet,
  id: string,
  place: string,
  /** A person's name by their id, for the people on the map's spots (one with none is left off). */
  personName: (id: string) => string | undefined = () => undefined,
  /** What became of its doors, traps and chests on an earlier visit. */
  before: MadeDungeonState | null = null,
): GameDungeonMap {
  const spots = (map.spots ?? []).map((spot) => ({
    x: spot.x,
    y: spot.y,
    name: spot.name,
    people: (spot.people ?? []).flatMap((person) => {
      const named = personName(person);
      return named ? [{ id: person, name: named }] : [];
    }),
    ...(spot.from !== undefined ? { from: spot.from } : {}),
    ...(spot.to !== undefined ? { to: spot.to } : {}),
  }));
  // The set its maker drew it in, where it names one of the Engine's own.
  const drawn = DUNGEON_SETS.find((each) => each.id === map.pack) ?? set;
  const look = worldPlaceLook(map);
  const props = Array.from({ length: map.width * map.height }, () => "-");
  for (const prop of map.props ?? []) props[prop.y * map.width + prop.x] = prop.tile.replace(/^dn_prop/u, "");
  return {
    id,
    name: name.trim().slice(0, 80) || set.label,
    place,
    set: drawn.id,
    ...(map.pack ? { pack: map.pack } : {}),
    ...(look ? { look } : {}),
    hand: true,
    ...(map.words ? { words: structuredClone(map.words) } : {}),
    seed: 0,
    width: map.width,
    height: map.height,
    ground: map.ground,
    props: props.join(""),
    rooms: [],
    entrance: map.entry,
    at: map.entry,
    ...(spots.length ? { spots } : {}),
    ...gameDungeonThings(map, before),
    ...(map.foes?.length ? { foes: structuredClone(map.foes) } : {}),
  };
}

/** The spots of a kept map whose people stand there at an hour (all day when a spot names no hours;
 *  hours wrap past midnight), as `worldPlaceMapSpotsAt` reads a map made by hand. */
export function gameDungeonSpotsAt(map: GameDungeonMap, hour: number): NonNullable<GameDungeonMap["spots"]> {
  return (map.spots ?? []).filter((spot) => {
    const [from, to] = [spot.from ?? 0, spot.to ?? 24];
    return from <= to ? hour >= from && hour < to : hour >= from || hour < to;
  });
}

/** The way out in words for leaving by it: "the stairs", "the ladder", "the ladder hatch" (the set's
 *  word for the tile says which way it goes, which leaving does not). */
export function dungeonWayOutWords(set: DungeonSet): string {
  // A trailing " down"/" up" goes without a /\s+(down|up)$/ regex, which stalls on long runs of spaces.
  const exit = set.props[DUNGEON_EXIT_PROP] ?? "way out";
  const way = ["down", "up"].find((word) => exit.endsWith(word));
  const head = way ? exit.slice(0, -way.length) : "";
  const tile = head.trimEnd() !== head ? head.trimEnd() : exit;
  return /^(an?|the) /u.test(tile) ? tile.replace(/^an? /u, "the ") : `the ${tile}`;
}

/** The ways out a set can have, for the label the client shows in the reader's language. */
export const DUNGEON_WAY_OUT_IDS = ["stairs", "ladder", "ladder_hatch", "door", "way_out"] as const;
export type DungeonWayOutId = (typeof DUNGEON_WAY_OUT_IDS)[number];

/** The way out of a set as an id (`dungeonWayOutWords` without its words): "stairs", "ladder",
 *  "ladder_hatch", else "way_out". */
export function dungeonWayOutId(set: DungeonSet | undefined): DungeonWayOutId {
  if (!set) return "way_out";
  const id = dungeonWayOutWords(set).replace(/^the /u, "").replace(/\s+/gu, "_");
  return (DUNGEON_WAY_OUT_IDS as readonly string[]).includes(id) ? (id as DungeonWayOutId) : "way_out";
}

/** Words in a place's name that make it one to go down into (generated maps for
 *  places), and the look each gives. Only these: a "Frozen Flagon" or a "Gem Merchant" stays an inn and
 *  a shop. Station words only in a science fiction setting, and only for a station that is a ruin or a
 *  shelter: a research station or a maglev station in town is a building like any other. */
const PLACE_CORE =
  /\b(caves?|caverns?|grotto|grottoes|mines?|mineshaft|crypts?|tombs?|catacombs?|barrows?|cairns?|kurgans?|necropolis|ossuary|mausoleum|sewers?|cisterns?|tunnels?|undercroft|ruins?|ruined|dungeons?|labyrinth|oubliette|warrens?|lairs?|delve)\b/u;
const SHELTER_CORE = /\b(derelict|bunkers?|hangars?|orbital|space station)\b/u;
/** Of a place to go down into, the look its words give, in the order they are read; else by its kind. */
const PLACE_LOOKS: ReadonlyArray<[RegExp, string]> = [
  [/\b(lava|magma|volcanic|volcano|molten)\b/u, "cave_lava"],
  [/\b(ice|icy|frozen|glacier)\b/u, "cave_ice"],
  [/\b(crystal|crystals|crystalline|geode)\b/u, "cave_crystal"],
  [/\b(crypts?|tombs?|catacombs?|barrows?|cairns?|kurgans?|necropolis|ossuary|mausoleum)\b/u, "dungeon_crypt"],
  [/\b(sewers?|cisterns?|tunnels?|undercroft)\b/u, "dungeon_sewer"],
  [/\b(ruins?|ruined)\b/u, "dungeon_temple"],
  [/\b(dungeons?|labyrinth|oubliette)\b/u, "dungeon_crypt"],
];
const STATION_LOOKS: ReadonlyArray<[RegExp, string]> = [
  [/\b(labs?|laborator\w*)\b/u, "station_lab"],
  [/\b(reactors?|engines?|engineering)\b/u, "station_engine"],
  [/\b(hydroponics?|greenhouse)\b/u, "station_hydro"],
];

/** Buildings laid out to a plan (building plans, 2026-11-14), by the words of their names. */
const BUILDING_LOOKS: ReadonlyArray<[RegExp, string]> = [
  [/\b(temples?|monaster(y|ies)|abbey|church|cathedral|chapel|shrine|priory|convent|sanctum)\b/u, "building_temple"],
  [
    /\b(keeps?|castles?|forts?|fortress|citadel|stronghold|(?:watch|bell|clock)?-?towers?|bastion|gatehouse|guardhouse|blockhouse|garrison|barracks|lighthouse)\b/u,
    "building_keep",
  ],
  [
    /\b(manors?|mansions?|estate|villa|hall|house|lodge|palace|chateau|(?:way|coaching |relay |post )-?(?:stations?|inns?|house)|inns?|taverns?|farm(?:house|stead)?s?|ranch(?:es)?|homesteads?|cottages?|(?:wind|water)?mills?|granary|barns?|tollhouse|wheels?|lofts?|yards?|workshops?|smith(?:y|ies)|forges?|bakery|brewery|tannery|stables?)\b/u,   // (a working building is a house, never a crypt: playtest 2026-12-31, a mill called Split Wheel)
    "building_manor",
  ],
];
/** A house for machines or goods is no manor. (Sonnet Werewolf playtest, 2026-12-28: a pump house's concrete cellar had a
 *  dining hall.) */
const WORKS_HOUSE =
  /\b(?:pump(?:ing)?|power|boiler|engine|ware|switch|signal|slaughter|gas|wheel|winding|furnace|smoke|ice)[- ]?houses?\b/u;
/** Words that make a building one to explore: a house in use is a house, a haunted one is a dungeon. */
const BUILDING_MENACE =
  /\b(ruins?|ruined|abandoned|haunted|cursed|forsaken|burnt|burned|derelict|fallen|lost|dread|deserted|accursed|blighted)\b/u;

/** A building's look by its name, for a game whose art is not science fiction; null for none. */
export function dungeonBuildingSetForName(name: string, family: string | undefined): DungeonSet | null {
  if (family === "scifi") return null;
  const words = name.toLowerCase().replace(WORKS_HOUSE, " ");
  const id = BUILDING_LOOKS.find(([pattern]) => pattern.test(words))?.[1];
  return id ? (DUNGEON_SETS.find((set) => set.id === id) ?? null) : null;
}

/** The look of a map for a place, by its name (and the tags "mine" and "ruin"), or null for a place
 *  that is not one to go down into (a house, an inn, a market). */
export function dungeonSetForPlace(
  place: { name?: string; tags?: readonly string[] },
  family: string | undefined,
): DungeonSet | null {
  const name = (place.name ?? "").toLowerCase();
  const tags = (place.tags ?? []).map((tag) => tag.toLowerCase());
  const byId = (id: string) => DUNGEON_SETS.find((set) => set.id === id)!;
  // A building gone bad (a haunted manor, a ruined keep, an abandoned temple) is explored room by room.
  if (BUILDING_MENACE.test(name)) {
    const building = dungeonBuildingSetForName(name, family);
    if (building) return building;
  }
  // A bunker or a derelict is a station's corridors in any setting; a station only in science fiction.
  if (SHELTER_CORE.test(name) && (family === "scifi" || /\b(derelict|bunkers?)\b/u.test(name)))
    return byId(STATION_LOOKS.find(([pattern]) => pattern.test(name))?.[1] ?? "station_corridor");
  if (PLACE_CORE.test(name)) return byId(PLACE_LOOKS.find(([pattern]) => pattern.test(name))?.[1] ?? "cave_rock");
  if (tags.includes("ruin")) return byId("dungeon_temple");
  if (tags.includes("mine")) return byId("cave_rock");
  // A sub-setting's own kinds of place (owner 2027-01-02): a Wild West silver mine or Boot Hill, a Norse burial mound,
  // a pirate's hidden cove, a desert ruin, a fort.
  for (const tag of tags) { const kind = SUB_PLACE_SETS.find(([pattern]) => pattern.test(tag.replace(/_/gu, " "))); if (kind) return byId(kind[1]); }
  return null;
}

/** Sub-settings' place tags that are places to explore, and the set each is drawn from. */
const SUB_PLACE_SETS: Array<[RegExp, string]> = [
  [/\b(?:silver |gold |copper |coal )?mines?\b|\bdiggings\b/u, "cave_rock"],
  [/\bboot hill\b|\bburial mounds?\b|\bbarrows?\b|\bgraveyards?\b|\bcemeter(?:y|ies)\b|\btombs?\b|\bnecropolis\b/u, "dungeon_crypt"],
  [/\bhidden coves?\b|\bsea caves?\b|\bsmugglers'? caves?\b|\bgrottos?\b/u, "cave_rock"],
  [/\bdesert ruins?\b|\blost city\b|\bsunken temple\b/u, "dungeon_temple"],
  [/\bforts?\b|\bfortress\b|\bstockade\b/u, "building_keep"],
  [/\bcisterns?\b|\bstorm drains?\b|\bsubway\b/u, "dungeon_sewer"],
];

/** The set a map of this kind uses in a setting of this art family: a station for a science fiction
 *  setting, else the kind's first set; a named set wins when it is one. */
export function dungeonSetFor(kind: string | undefined, family: string | undefined, named?: string): DungeonSet {
  const byId = named
    ? DUNGEON_SETS.find((set) => set.id === named || set.label.toLowerCase() === named.toLowerCase())
    : undefined;
  if (byId) return byId;
  const wanted: DungeonKind =
    kind === "cave" || kind === "dungeon" || kind === "station" ? kind : family === "scifi" ? "station" : "dungeon";
  return DUNGEON_SETS.find((set) => set.kind === wanted)!;
}

/** The set a map drawn by hand is shown in: what its name says it is, else plain concrete in a setting of our own time or
 *  after it, and a dungeon's stone elsewhere (Sonnet builder playtest, 2027-01-01: a pumping station after the end of the
 *  world was a crypt with tombs in it). */
export function dungeonSetForHandMap(
  place: { name?: string; tags?: readonly string[] },
  family: string | undefined,
): DungeonSet {
  const concrete = ["modern", "jazz_age", "cyberpunk", "wasteland"].includes(family ?? "");
  return (
    dungeonSetForPlace(place, family) ??
    // (a hideout in a canyon was a marble station hall, Sonnet builder playtest, 2027-01-01)
    (/\b(?:canyon|gulch|gully|gorge|ravine|arroyo|quarry|hollow|cliffs?)\b/iu.test(place.name ?? "")
      ? dungeonSetFor("cave", family, "cave_rock")
      : null) ??
    dungeonBuildingSetForName(place.name ?? "", family) ??
    dungeonSetFor(undefined, family, concrete ? "bunker" : undefined)
  );
}

/** Which of the map's areas a cell is in (1-based), or 0 for a passage between them. */
export function dungeonAreaAt(map: { rooms: readonly DungeonRoom[] }, x: number, y: number): number {
  const index = map.rooms.findIndex((room) => x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h);
  return index + 1;
}

/** How long a walk of `steps` cells takes: a cell is about two metres, a minute some thirty of them. */
export function dungeonWalkMinutes(steps: number): number {
  return Math.max(1, Math.round(steps / 30));
}

/** A planned building's ways between levels, in words. */
const SITE_LINK_WORDS: Record<string, string> = {
  stairs: "the main stairs",
  servants: "the servants' stairs",
  ladder: "a ladder",
  hidden: "a hidden stair",
  hole: "a collapsed floor",
};

/** Whose child somebody on the map is, by an id of `worldChildrenOf` (demographics.ts). */
export const worldChildParentId = (id: string): string | undefined => /^(.+)-k\d+$/u.exec(id)?.[1];

/** The map and where the party stands, for the Game Master. */
export function gameDungeonMapPromptText(map: GameDungeonMap, hour?: number): string {
  const cells = dungeonFromGameDungeonMap(map);
  const area = dungeonAreaAt(map, map.at.x, map.at.y);
  const where = !map.rooms.length
    ? gameDungeonOnWayOut(map)
      ? "by the way out"
      : "inside"
    : area
      ? `in area ${area}`
      : map.roomInfo
        ? "in the hall"
        : "in a passage between areas";
  // Who stands where now, on a map made by hand with spots.
  const here =
    hour === undefined
      ? []
      : gameDungeonSpotsAt(map, hour).flatMap((spot) =>
          spot.people.length
            ? [
                `${spot.name}: ${spot.people.map((person) => `${person.name}${worldChildParentId(person.id) ? " (a child)" : ""}`).join(", ")}`,
              ]
            : [],
        );
  // A place of several floors: which one, and where the ways up and down are.
  const floors =
    map.floors && map.floors > 1
      ? ` This is floor ${map.floor ?? 1} of ${map.floors}${
          map.down
            ? `; the way down is in ${dungeonAreaAt(map, map.down.x, map.down.y) ? `area ${dungeonAreaAt(map, map.down.x, map.down.y)}` : "a passage"}`
            : "; there is no deeper floor"
        }${(map.floor ?? 1) > 1 ? ", and the way the party came in leads back up" : ""}. When the story itself takes the party down or up a floor, write [map: floor="down"] or [map: floor="up"] and the map follows.`
      : "";
  // A planned building: its level, the ways to the others, its locked doors and the traps the party found.
  const site = map.site;
  const planned = site
    ? ` This is the ${site.levels[site.level]?.name ?? "level"} of ${site.levels.length} levels (${site.levels
        .map((level) => level.name)
        .join(", ")}).${
        map.links?.length
          ? ` Ways to other levels: ${map.links
              .map((link) => {
                const area = dungeonAreaAt(map, link.x, link.y);
                const to = site.levels[link.level]?.name ?? "another level";
                return `${SITE_LINK_WORDS[link.kind] ?? "stairs"} to the ${to}${area ? ` in area ${area}` : " in the hall"}`;
              })
              .join("; ")}.`
          : ""
      }${site.levels.length > 1 ? ` When the story itself takes the party to another level, such as captors who lock them in below, write [map: floor="Name of the level"] and the map follows.` : ""}${
        map.locks?.length
          ? ` Locked: ${map.locks.map((lock) => `area ${lock.room + 1}${map.roomInfo?.[lock.room] ? ` (${map.roomInfo[lock.room]!.name})` : ""}, its key in area ${lock.key + 1}`).join("; ")}. The Engine opens a lock when the party walks into its key's area; [map: unlock area=N] opens one the story opens (forced, picked, a key given).`
          : ""
      }${
        map.traps?.some((trap) => trap.found)
          ? ` Traps the party found (shown on the map, walked round): ${map.traps
              .filter((trap) => trap.found)
              .map((trap) => {
                const area = dungeonAreaAt(map, trap.x, trap.y);
                return area ? `area ${area}` : "the hall";
              })
              .join(", ")}.`
          : ""
      }`
    : "";
  const areaName = (n: number) => (n && map.roomInfo?.[n - 1] ? ` (${map.roomInfo[n - 1]!.name})` : "");
  // The tunnels under a town: they follow its streets, and each ladder comes up somewhere else.
  const ladder = map.under?.ways.find((way) => way.x === map.at.x && way.y === map.at.y);
  const byName = [...new Set((map.under?.ways ?? []).flatMap((way) => (way.near ? [way.near] : [])))];
  const under = map.under
    ? ` These tunnels run under the town's own streets, with ${map.under.ways.length} ladder${map.under.ways.length === 1 ? "" : "s"} up into it${byName.length ? `, some near ${byName.slice(0, 6).join(", ")}` : ""}.${
        ladder ? ` The party is at a ladder that comes up ${ladder.near ? `by ${ladder.near}` : "in a street"}.` : ""
      }`
    : "";
  // The way into where people live in the tunnels, and what such a place is.
  const folk = map.gate
    ? map.gate.hidden
      ? ` A hidden door in area ${dungeonAreaAt(map, map.gate.x, map.gate.y)} leads into ${map.gate.name}. The party has not found it: don't tell the player of it unless they look there or are led to it.`
      : ` In area ${dungeonAreaAt(map, map.gate.x, map.gate.y)} is the way into ${map.gate.name}, where people live.`
    : map.lived && map.lived.folk === map.lived.settlementId
      ? " People live here, and nothing hunts in it: a fight happens only if the story starts one. It lies underground, with no sky and no weather. The way out leads up to the open land."
      : map.lived
        ? ` People live here${map.lived.told ? ` (${map.lived.told.people} of them${map.lived.told.who ? `: ${map.lived.told.who}` : ""})` : ""}, and nothing hunts in it: a fight happens only if the story starts one. The way out leads back into the tunnels.`
        : "";
  return `MAP: ${map.name}.${floors}${planned} ${dungeonMapWords(cells)}${under}${folk} The party is ${where}${areaName(area)}${
    gameDungeonOnWayDown(map) ? ", at the way down" : gameDungeonOnWayUp(map) ? ", at the way up" : ""
  }.${map.rooms.length > 1 ? " When your reply takes the party to another area, write [map: area=N] with its number, and the party on the screen goes there." : ""}${here.length ? ` Here now: ${here.join("; ")}.` : ""}`;
}

/** A walk on the map, told to the Game Master on the next turn. */
export function gameDungeonWalkText(map: GameDungeonMap, walk: GameDungeonWalk): string {
  const from = dungeonAreaAt(map, walk.from.x, walk.from.y);
  const to = dungeonAreaAt(map, walk.to.x, walk.to.y);
  const minutes = `${walk.minutes} minute${walk.minutes === 1 ? "" : "s"}`;
  if (!map.rooms.length)
    return `${walk.minutes || walk.cells ? `The party walked across ${map.name} (${minutes}).` : `The party is in ${map.name}.`}${madeDungeonWalkText(walk)}`;
  const where = (area: number) =>
    area
      ? `area ${area}${map.roomInfo?.[area - 1] ? ` (${map.roomInfo[area - 1]!.name})` : ""}`
      : map.roomInfo
        ? "the hall"
        : "a passage";
  const opened = walk.unlocked?.length
    ? ` On the way they found the key that opens ${walk.unlocked.join(" and ")}; the lock is open.`
    : "";
  const trap = walk.trap
    ? ` In ${where(walk.trap.area)} they set off a hidden trap (DC ${walk.trap.dc}): their walk stopped there. ${dungeonTrapSettled(walk.trap.said)}`
    : "";
  return `The party walked from ${where(from)} to ${where(to)} of ${map.name} (${walk.minutes} minute${walk.minutes === 1 ? "" : "s"}).${opened}${trap}${
    walk.found
      ? ` On the way they noticed a hidden door: it is the way into ${walk.found}, and they know of it now.`
      : ""
  }${
    // (Sonnet army playtest, 2026-12-26: a man chased down the grate, made up to explain it, and an open choice made)
    map.under
      ? " The player took the party down there: if the story has no reason for it yet, let somebody wonder or ask. Don't tell of things the party did or decided meanwhile, and leave a choice still open to the player."
      : ""
  }`;
}

/** What a reply's `[map: ...]` tags ask for, in order: a map to go into, or leaving the one the party
 *  is on. `[map_update: ...]` is the node map's own tag and never one of these. */
export type GameDungeonTag =
  | { leave: true }
  /** `people` (and `who`): it is no lair but somebody's home, and that many live there. `foes` and `boss`: who the story
   *  says is in it. */
  | {
      leave?: false;
      reveal?: false;
      kind?: string;
      name: string;
      set?: string;
      people?: number;
      who?: string;
      foes?: string;
      boss?: string;
    }
  /** `[map: reveal name="..."]`: a site the story keeps closed is opened to the party (no map is opened). */
  | { leave?: false; reveal: true; name: string; found?: GameDungeonFound };

/** `[map: found name="..." kind="cave" near="Hollin" way="north" days="1"]`: a dungeon the story tells of, to be put on
 *  the party's map (story-dungeons.ts). One the world has already is only opened to the party. */
export interface GameDungeonFound {
  kind?: string;
  near?: string;
  way?: string;
  days?: number;
  /** A settlement's size, in the setting's own word. */
  size?: string;
}

export function readGameDungeonTags(text: string): GameDungeonTag[] {
  const tags: GameDungeonTag[] = [];
  // Each `[map:` runs to the first "]" after it, found by indexOf: a /\[map:\s*([^\]]*)\]/ regex stalls
  // on a long tag left open (many spaces, or many `[map:`, with no "]" after them).
  const opener = /\[map:/giu;
  for (let open = opener.exec(text); open; open = opener.exec(text)) {
    const close = text.indexOf("]", opener.lastIndex);
    if (close < 0) break;
    const body = text.slice(opener.lastIndex, close).trimStart();
    opener.lastIndex = close + 1;
    if (/^\s*leave\b/iu.test(body) || /\baction\s*=\s*"leave"/iu.test(body)) {
      tags.push({ leave: true });
      continue;
    }
    // One line of plain text: a name goes into the Game Master's prompt.
    const value = (key: string) =>
      body
        .match(new RegExp(`\\b${key}\\s*=\\s*"([^"]{0,80})"`, "iu"))?.[1]
        ?.replace(/[\p{Cc}\s]+/gu, " ")
        .trim();
    const name = value("name");
    if (!name) continue;
    if (/^\s*found\b/iu.test(body)) {
      const days = Number(value("days"));
      const [kind, near, way] = [value("kind")?.toLowerCase(), value("near"), value("way")?.toLowerCase()];
      tags.push({
        reveal: true,
        name,
        found: {
          ...(kind ? { kind } : {}),
          ...(near ? { near } : {}),
          ...(way ? { way } : {}),
          ...(days > 0 ? { days } : {}),
          ...(value("size") ? { size: value("size")! } : {}),
        },
      });
      continue;
    }
    if (/^\s*reveal\b/iu.test(body) || /\baction\s*=\s*"reveal"/iu.test(body)) {
      tags.push({ reveal: true, name });
      continue;
    }
    const people = Number(/\d{1,5}/u.exec(value("people")?.replaceAll(",", "") ?? "")?.[0]);
    const [who, foes, boss] = [value("who"), value("foes"), value("boss")];
    tags.push({
      name,
      kind: value("kind")?.toLowerCase(),
      set: value("set"),
      ...(people > 0 ? { people, ...(who ? { who } : {}) } : {}),
      ...(people > 0 ? {} : { ...(foes ? { foes } : {}), ...(boss ? { boss } : {}) }),
    });
  }
  return tags;
}

/** `[map: floor="down"]` / `[map: floor="up"]`: the story took the party to the next floor down or up (fork,
 *  Codex play 9: the narration went down to the flooded lower level, the map stayed on floor 1). The last one
 *  said wins; null when none. */
export function readGameDungeonFloorTag(text: string): "down" | "up" | null {
  let out: "down" | "up" | null = null;
  for (const match of text.matchAll(/\[map:\s*floor\s*=\s*"?(down|up)"?\s*\]/giu))
    out = match[1]!.toLowerCase() as "down" | "up";
  return out;
}

/** The floor the story moved the party to, laid out from the place's seed as the stairs would: down, at its way
 *  in; up, at the way down of the floor above. Null where the map has no such floor (its first or last, a
 *  planned building's levels, a map not laid out by floors). */
export function gameDungeonStoryFloor(kept: GameDungeonMap, way: "down" | "up", id: string): GameDungeonMap | null {
  if (kept.site || kept.siteSeed === undefined || !kept.floors) return null;
  const floor = kept.floor ?? 1;
  const to = way === "down" ? floor + 1 : floor - 1;
  if (to < 1 || to > kept.floors) return null;
  const next = gameDungeonMapForFloor({
    setId: kept.set,
    name: kept.name,
    siteSeed: kept.siteSeed,
    floor: to,
    floors: kept.floors,
    id,
  });
  return {
    ...(kept.period ? { period: kept.period } : {}),
    ...next,
    ...(kept.place ? { place: kept.place } : {}),
    ...(way === "up" && next.down ? { at: next.down } : {}),
  };
}

/** A seed from a game and a name, so the same place makes the same map when it is gone into again. */
export function gameDungeonSeed(chatId: string, name: string): number {
  let hash = 0x811c9dc5;
  for (const char of `${chatId}|${name.toLowerCase()}`) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193) >>> 0;
  return hash;
}

/** A walk or a leaving not yet told, for the next turn. */
export function gameDungeonToldText(
  map: GameDungeonMap | null,
  walk: GameDungeonWalk | null,
  left: string | null,
): string {
  const lines: string[] = [];
  const here = map && walk?.map === map.id;
  // What it opened on a map it has left since.
  if (walk && !here && (walk.did || walk.place)) lines.push(madeDungeonWalkText(walk).trim());
  if (left) lines.push(`The party has left ${left} by its way out.`);
  if (here) lines.push(gameDungeonWalkText(map, walk!));
  return lines.filter(Boolean).join(" ");
}
