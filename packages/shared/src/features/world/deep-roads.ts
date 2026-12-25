// The old roads underground (the owner, 2026-12-25): from one settlement below to the next, and to the cellars of the
// nearest town big enough to have been drained. A way past sieges, borders and weather, and nobody keeps it safe. A road
// is a map of its own in as many stretches as it takes days; the same seed gives the same road, whichever end the party
// comes in by.
import { worldKitArtFamily } from "./art-family.js";
import { worldTownBelow } from "./below.js";
import { WORLD_DAYS_PER_CELL } from "./compile.js";
import {
  DUNGEON_EXIT_PROP,
  dungeonFloorSeed,
  dungeonFromGameDungeonMap,
  dungeonWalkable,
  finishDungeonMap,
  gameDungeonMapFromDungeon,
  mulberry32,
  undergroundPieceBlocks,
  type DungeonGround,
  type DungeonRoom,
  type GameDungeonMap,
} from "./dungeon-map.js";
import type { GameWorld } from "./game-world.js";
import type { WorldHoldKind } from "./hold-kinds.js";
import { worldHoldSet } from "./holds.js";
import type { WorldPoint } from "./roam.js";
import { UNDERGROUND_PIECES, undergroundPieceFits, type UndergroundPlacedPiece } from "./underground-looks.js";

export interface WorldDeepRoadEnd {
  name: string;
  /** The place it comes up in; none while nobody has found it. */
  placeId?: string;
}
export interface WorldDeepRoad {
  /** Known by its name, as the Game Master opens it. */
  name: string;
  words: string;
  style: string;
  /** West and east on its maps. */
  ends: readonly [WorldDeepRoadEnd, WorldDeepRoadEnd];
  days: number;
  /** How many maps it is walked on. */
  stretches: number;
}

/** Who cut a road, and what it is called: dwarves and those who live as deep, and the trains of the old world. */
const ROADS: Partial<Record<WorldHoldKind, { called: string; words: string; style: string }>> = {
  dwarf: {
    called: "Deep Road",
    words: "a paved road the dwarves cut through the rock ages ago",
    style: "road_dwarf",
  },
  drow: { called: "Deep Road", words: "an old dwarf road nobody mends any more", style: "road_dwarf" },
  gnome: { called: "Deep Road", words: "an old dwarf road, its rails still greased by somebody", style: "road_dwarf" },
  goblin: { called: "Deep Road", words: "an old dwarf road, stripped of anything loose", style: "road_dwarf" },
  bunker: { called: "Old Line", words: "a train tunnel from before, dark and half fallen in", style: "human_subway" },
};
/** The longest one, in days on foot. */
const FAR = 10;
/** Nobody walks more maps than this to get anywhere. */
const STRETCHES = 3;

/** Every such road of a world, those to a place nobody has found among them. */
export function worldDeepRoads(game: GameWorld): WorldDeepRoad[] {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  if (!["fantasy", "wasteland"].includes(family)) return [];
  type Node = WorldDeepRoadEnd & { at: WorldPoint; kind?: WorldHoldKind };
  const holds: Node[] = [
    ...game.world.places.flatMap((place) =>
      place.hold && place.rank !== undefined && ROADS[place.hold.kind]
        ? [{ name: place.name, placeId: place.id, at: place.at, kind: place.hold.kind }]
        : [],
    ),
    ...(game.hiddenHolds ?? []).flatMap((hold) =>
      hold.size && ROADS[hold.kind] ? [{ name: hold.name, at: hold.at, kind: hold.kind }] : [],
    ),
  ].sort((a, b) => (a.name < b.name ? -1 : 1));
  const towns: Node[] = game.world.places
    .filter((place) => worldTownBelow(game, place.id))
    .map((place) => ({ name: place.name, placeId: place.id, at: place.at }));
  const out = new Map<string, WorldDeepRoad>();
  for (const hold of holds) {
    const nearest = (nodes: readonly Node[]) =>
      nodes
        .filter((node) => node.name !== hold.name)
        .map((node) => ({ node, far: Math.hypot(node.at.x - hold.at.x, node.at.y - hold.at.y) }))
        .filter(({ far }) => far * WORLD_DAYS_PER_CELL[game.kit.scale] <= FAR)
        .sort((a, b) => a.far - b.far)[0];
    for (const found of [nearest(holds), nearest(towns)]) {
      if (!found) continue;
      const { called, words, style } = ROADS[hold.kind!]!;
      const ends = [hold, found.node].sort((a, b) => (a.name < b.name ? -1 : 1)) as [Node, Node];
      const name = `${ends[0].name}–${ends[1].name} ${called}`.slice(0, 80);
      if (out.has(name)) continue;
      const days = Math.max(0.2, Math.round(found.far * WORLD_DAYS_PER_CELL[game.kit.scale] * 10) / 10);
      out.set(name, {
        name,
        words,
        style,
        ends: ends.map(({ name: end, placeId }) => ({ name: end, ...(placeId ? { placeId } : {}) })) as [
          WorldDeepRoadEnd,
          WorldDeepRoadEnd,
        ],
        days,
        stretches: Math.max(1, Math.min(STRETCHES, Math.round(days))),
      });
    }
  }
  return [...out.values()];
}

export const worldDeepRoadsAt = (game: GameWorld, placeId: string | undefined): WorldDeepRoad[] =>
  placeId ? worldDeepRoads(game).filter((road) => road.ends.some((end) => end.placeId === placeId)) : [];
const otherEnd = (road: WorldDeepRoad, placeId: string): WorldDeepRoadEnd =>
  road.ends[0].placeId === placeId ? road.ends[1] : road.ends[0];

/** The road a name of the Game Master's means, of those that start where the party is. */
export function worldDeepRoadNamed(
  game: GameWorld,
  placeId: string | undefined,
  said: string,
): WorldDeepRoad | undefined {
  const words = said.toLowerCase().replace(/[-–—]/gu, "-");
  const here = worldDeepRoadsAt(game, placeId);
  const whole = here.find((road) => road.name.toLowerCase().replace(/[-–—]/gu, "-") === words);
  if (whole || !/\b(?:deep road|old (?:line|road)|under-?road|train tunnels?)\b/u.test(words)) return whole;
  return here.find((road) => words.includes(otherEnd(road, placeId!).name.toLowerCase())) ?? here[0];
}

/** The Game Master's line on the roads that start under a place. */
export function worldDeepRoadsLine(game: GameWorld, placeId: string | undefined): string {
  return worldDeepRoadsAt(game, placeId)
    .map((road) => {
      const end = otherEnd(road, placeId!);
      const where = end.placeId
        ? `to ${end.name}`
        : `to ${end.name}, which nobody here knows of: say only that no one who followed it to its end came back to tell`;
      return `Below here starts the ${road.name}, ${road.words}: ${road.days < 1 ? "less than a day" : `${road.days} days`} on foot ${where}. It passes under sieges, closed gates and borders, and things live along it, so few dare it. The party walks it on its own map; open it by exactly that name: [map: kind="cave" name="${road.name}"], and don't tell the journey yourself.`;
    })
    .join("\n");
}

// ── Its door ──
/** A map with the doors of the roads that start there, each at the back of a room nothing else stands in. */
export function withDeepRoadDoors(map: GameDungeonMap, game: GameWorld, placeId: string): GameDungeonMap {
  const roads = worldDeepRoadsAt(game, placeId);
  if (!roads.length || (map.floor ?? 1) > 1 || map.site) return map;
  const cells = dungeonFromGameDungeonMap(map);
  const solid = (x: number, y: number) =>
    y < 0 || ["rock", "wall"].includes(cells.ground[y * cells.width + x] ?? "rock");
  const fronts = new Set(
    (map.pieces ?? []).flatMap((piece) => {
      const { w = 1, d = 1 } = UNDERGROUND_PIECES[piece.name] ?? {};
      return Array.from({ length: w * d }, (_, n) => (piece.y + Math.floor(n / w)) * map.width + piece.x + (n % w));
    }),
  );
  const spots = map.rooms
    .flatMap((room) => {
      for (let x = room.x + room.w - 1; x >= room.x; x--) {
        const { y } = room;
        const free =
          solid(x, y - 1) &&
          !fronts.has((y - 1) * map.width + x) &&
          cells.props[y * map.width + x] === -1 &&
          dungeonWalkable(cells, x, y) &&
          !(map.gate && map.gate.y === y && Math.abs(map.gate.x - x) < 2) &&
          !(map.spots ?? []).some((spot) => spot.x === x && spot.y === y);
        if (free) return [{ x, y, away: Math.hypot(x - map.entrance.x, y - map.entrance.y) }];
      }
      return [];
    })
    .sort((a, b) => b.away - a.away || a.x - b.x);
  const doors = roads.slice(0, spots.length).map((road, index) => {
    const end = otherEnd(road, placeId);
    return { x: spots[index]!.x, y: spots[index]!.y, name: road.name, ...(end.placeId ? { to: end.name } : {}) };
  });
  if (!doors.length) return map;
  return {
    ...map,
    roads: doors,
    pieces: [
      ...(map.pieces ?? []),
      ...doors.map(({ x, y }) => ({ name: "hidden_door", x, y: y - 1, state: "open" })),
    ].slice(-200),
  };
}
export const gameDungeonRoadAt = (map: GameDungeonMap) =>
  map.roads?.find((door) => door.x === map.at.x && door.y === map.at.y);

// ── The road itself ──
const ROOMS = ["the toll hall", "a side cutting", "the old way station", "a store room", "a collapsed branch"];
const WIDTH = 64;
const HEIGHT = 26;

/** One stretch of it, the party at the end it comes in by. */
export function worldDeepRoadMap(input: {
  road: WorldDeepRoad;
  seed: number;
  id: string;
  stretch: number;
  /** Which end of the stretch the party stands at: 0 west, 1 east. */
  at: 0 | 1;
}): GameDungeonMap {
  const { road, stretch } = input;
  const seed = dungeonFloorSeed(input.seed, stretch);
  const random = mulberry32(seed ^ 0x51f3a7);
  const between = (low: number, high: number) => low + Math.floor(random() * (high - low + 1));
  const ground: DungeonGround[] = Array.from({ length: WIDTH * HEIGHT }, () => "rock");
  const open = (x: number, y: number, cell: DungeonGround = "floor") => {
    if (x > 0 && y > 1 && x < WIDTH - 1 && y < HEIGHT - 1) ground[y * WIDTH + x] = cell;
  };
  // The roadway, three wide, bending now and then.
  const lane: number[] = [];
  let row = between(11, 14);
  let bend = between(8, 13);
  for (let x = 2; x < WIDTH - 2; x++) {
    if (--bend <= 0 && x < WIDTH - 9) {
      const to = Math.max(9, Math.min(16, row + (random() < 0.5 ? -1 : 1) * between(1, 3)));
      for (let y = Math.min(row, to); y <= Math.max(row, to) + 2; y++) for (const dx of [0, 1, 2]) open(x + dx, y);
      row = to;
      bend = between(8, 13);
    }
    lane[x] = row;
    for (const dy of [0, 1, 2]) open(x, row + dy);
  }
  // A hall the road runs through, and rooms off it on either side.
  const rooms: DungeonRoom[] = [{ x: 2, y: lane[2]!, w: 5, h: 3 }];
  const hallX = between(26, 32);
  const hall = { x: hallX, y: lane[hallX]! - 2, w: between(8, 11), h: 7 };
  rooms.push(hall);
  for (let y = hall.y; y < hall.y + hall.h; y++) for (let x = hall.x; x < hall.x + hall.w; x++) open(x, y);
  for (const [from, to] of [
    [10, 14],
    [16, 19],
    [43, 46],
    [51, 54],
  ] as const) {
    const [w, h] = [between(5, 7), between(4, 5)];
    const x = between(from, to);
    const up = random() < 0.5;
    const door = x + Math.floor(w / 2);
    const y = up ? lane[door]! - h - 3 : lane[door]! + 6;
    const room = { x, y: Math.max(2, Math.min(HEIGHT - h - 2, y)), w, h };
    if (rooms.some((each) => room.x < each.x + each.w + 1 && each.x < room.x + room.w + 1 && each !== rooms[0]))
      if (rooms.some((each) => room.y < each.y + each.h + 2 && each.y < room.y + room.h + 2)) continue;
    rooms.push(room);
    for (let ry = room.y; ry < room.y + h; ry++) for (let rx = room.x; rx < room.x + w; rx++) open(rx, ry);
    for (let ry = Math.min(room.y, lane[door]!); ry <= Math.max(room.y, lane[door]!); ry++) open(door, ry);
  }
  // An underground river across it, the roadway carried over on a bridge.
  const river = between(37, 40);
  if (random() < 0.7)
    for (let y = 3; y < HEIGHT - 2; y++)
      for (const x of [river, river + 1])
        if (ground[y * WIDTH + x] === "rock" && Math.abs(y - lane[river]! - 1) <= 5) open(x, y, "liquid");
  const ends = [
    { x: 2, y: lane[2]! },
    { x: WIDTH - 3, y: lane[WIDTH - 3]! },
  ] as const;
  rooms.push({ x: WIDTH - 7, y: lane[WIDTH - 3]!, w: 5, h: 3 });
  const made = finishDungeonMap({
    set: worldHoldSet(road.style),
    seed,
    width: WIDTH,
    height: HEIGHT,
    ground,
    rooms,
    random,
    exits: ends,
  });
  // Nothing drawn by the set stands in the roadway.
  for (let x = 2; x < WIDTH - 2; x++)
    for (const dy of [0, 1, 2]) {
      const i = (lane[x]! + dy) * WIDTH + x;
      if (made.props[i] !== DUNGEON_EXIT_PROP) made.props[i] = -1;
    }
  const pieces: UndergroundPlacedPiece[] = [];
  const taken = new Set(ends.map(({ x, y }) => y * WIDTH + x));
  const put = (name: string, x: number, y: number, state?: string) => {
    const piece = UNDERGROUND_PIECES[name];
    if (!piece || !undergroundPieceFits(name, road.style)) return;
    const spot = { name, x, y, ...(state ? { state } : {}) };
    const cells = Array.from(
      { length: piece.w * piece.d },
      (_, n) => (y + Math.floor(n / piece.w)) * WIDTH + x + (n % piece.w),
    );
    if (cells.some((i) => made.ground[i] !== "floor" || made.props[i] !== -1 || taken.has(i))) return;
    if (undergroundPieceBlocks(spot, WIDTH).length && !clear(new Set(undergroundPieceBlocks(spot, WIDTH)))) return;
    for (const i of cells) taken.add(i);
    pieces.push(spot);
  };
  /** Whether every open cell can still be reached with these stood on. */
  const clear = (more: ReadonlySet<number>) => {
    const shut = new Set([...pieces.flatMap((each) => undergroundPieceBlocks(each, WIDTH)), ...more]);
    const walks = (i: number) =>
      made.ground[i] === "floor" && !shut.has(i) && (made.props[i] === -1 || made.props[i] === DUNGEON_EXIT_PROP);
    const seen = new Set([ends[0].y * WIDTH + ends[0].x]);
    for (const i of seen) for (const next of [i - 1, i + 1, i - WIDTH, i + WIDTH]) if (walks(next)) seen.add(next);
    return made.ground.every((_, i) => !walks(i) || seen.has(i));
  };
  // Rails down one side of it, with gaps where they were torn up; carts, fallen rock and what travellers left.
  for (let x = 5; x < WIDTH - 5; x++)
    if (lane[x] === lane[x + 1] && Math.floor(x / 9) % 3 !== 1) put("rails", x, lane[x]! + 2);
  for (const x of [river, river + 1]) for (const dy of [0, 1]) put("bridge", x, lane[river]! + dy, "stone");
  for (const [name, count] of [
    ["mine_cart", 2],
    ["junk_heap", 3],
    ["cave_in", 2],
    ["barricade", 1],
    ["lamp_post", 2],
    ["pillar", 4],
    ["statue", 1],
    ["stores", 2],
  ] as const)
    for (let n = 0; n < count; n++) {
      const room = rooms[1 + Math.floor(random() * (rooms.length - 2))]!;
      put(name, between(room.x, room.x + room.w - 1), between(room.y, room.y + room.h - 1));
    }
  const base = gameDungeonMapFromDungeon(made, road.name, input.id);
  return {
    ...base,
    siteSeed: input.seed,
    floor: stretch,
    floors: road.stretches,
    down: ends[1],
    at: ends[input.at],
    style: road.style,
    road: { ends: [road.ends[0].name, road.ends[1].name], days: road.days },
    roomInfo: rooms.map((_, index) => ({
      name: index === 0 || index === rooms.length - 1 ? "the roadway" : ROOMS[(index - 1) % ROOMS.length]!,
      use: "road",
    })),
    ...(pieces.length ? { pieces: pieces.slice(0, 200) } : {}),
  };
}

/** The end of the whole road the party stands at: 0 or 1; null anywhere else on it. */
export function gameDungeonRoadEnd(map: GameDungeonMap): 0 | 1 | null {
  if (!map.road) return null;
  const on = (at: WorldPoint | undefined) => !!at && at.x === map.at.x && at.y === map.at.y;
  if (on(map.entrance) && (map.floor ?? 1) === 1) return 0;
  return on(map.down) && (map.floor ?? 1) === (map.floors ?? 1) ? 1 : null;
}
