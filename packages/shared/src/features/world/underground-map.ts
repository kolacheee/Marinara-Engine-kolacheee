// The map of a place underground where people live: a hall with rooms round it, the pieces of its style set into the
// walls and standing about (underground-looks.ts), and everybody at their work, their table or their bed by the hour.
// One seed gives one place, the same on every visit.
import {
  DUNGEON_SETS,
  carveCorridor,
  finishDungeonMap,
  gameDungeonMapFromDungeon,
  mulberry32,
  type DungeonGround,
  type DungeonRoom,
  type GameDungeonMap,
} from "./dungeon-map.js";
import {
  UNDERGROUND_PIECES,
  UNDERGROUND_STYLES,
  undergroundPieceFits,
  type UndergroundPlacedPiece,
} from "./underground-looks.js";

/** What a room is for; "hall" is the one the others lie round. */
export type UndergroundUse =
  "gate" | "hall" | "inn" | "beds" | "head" | "farm" | "homes" | "shrine" | "work" | "stores";
export interface UndergroundRoom {
  name: string;
  use: UndergroundUse;
  w: readonly [number, number];
  h: readonly [number, number];
}
export interface UndergroundResident {
  id: string;
  name: string;
  /** Where they are by day; at the gate and behind the bar somebody always is. */
  works: UndergroundUse;
  always?: boolean;
}

/** What stands in each kind of room, the first pieces the surest to find a place. */
const FURNISHED: Record<UndergroundUse, readonly string[]> = {
  gate: ["lamp", "barricade"],
  hall: ["tavern", "shop", "stall", "house", "stall", "lampline", "house", "stall", "shop", "clothesline"],
  inn: ["trade_counter", "table", "hearth", "table", "stores"],
  beds: ["beds", "beds", "lamp", "beds", "beds"],
  head: ["house", "table", "lamp"],
  farm: ["farm", "pen", "water_tank", "farm", "farm"],
  homes: ["house", "house", "house_block", "clothesline", "house"],
  shrine: ["shrine", "statue", "lamp"],
  work: ["stores", "lamp", "stores"],
  stores: ["stores", "water_tank", "stores", "lamp"],
};
/** Only where nobody is left alive. */
const OF_THE_DEAD = new Set(["last_supper"]);
/** A bunker's own halls and tables: nobody puts up a market under an air filter. */
const BUNKER_HALL: readonly string[] = [
  "house",
  "serving_hatch",
  "table",
  "shelves",
  "stores",
  "house",
  "trade_counter",
  "lockers",
  "table",
  "farm",
];
/** Where a style's own pieces go: with the head of the place, in the hall, and at work. */
const OWN_ROOMS: readonly UndergroundUse[] = ["head", "hall", "work", "farm", "shrine", "gate"];
/** ...and where one belongs before anywhere else: a throne with the head of the place, an anvil at work. */
const BELONGS: Partial<Record<UndergroundUse, readonly string[]>> = {
  hall: ["great_forge", "great_clock", "fountain", "train_carriage", "bonfire", "egg_nest", "spore_pool", "missile"],
  head: ["throne", "feast_table", "gallery", "vault_door", "control_desk", "monitor_wall", "map_table", "sofa_corner"],
  work: [
    "anvil",
    "slag_furnace",
    "ore_pile",
    "loom",
    "gem_bench",
    "steam_engine",
    "gear_heap",
    "old_machine",
    "hide_frame",
    "fish_rack",
    "drill_rig",
    "specimen_tank",
    "robot_dock",
    "generator",
    "battery_bank",
  ],
  shrine: ["tomb", "niches", "skull_wall", "candle_circle", "moonwell", "painted_wall"],
  beds: ["coffin", "hammocks", "cryo_pod", "clinic_bed"],
  farm: ["grain_store", "root_cellar", "moss_garden", "rot_log", "water_purifier"],
  gate: ["turret", "lockers"],
};

export function undergroundHomeMap(input: {
  styleId: string;
  name: string;
  id: string;
  seed: number;
  width: number;
  height: number;
  rooms: readonly UndergroundRoom[];
  people: readonly UndergroundResident[];
  /** Their children: about in the hall by day, in bed early. */
  children?: ReadonlyArray<{ id: string; name: string }>;
  /** Up at dusk and in bed by day. */
  nocturnal?: boolean;
}): GameDungeonMap {
  const { width, height, rooms: wanted } = input;
  const style = UNDERGROUND_STYLES.find((each) => each.id === input.styleId) ?? UNDERGROUND_STYLES[0]!;
  const cave = DUNGEON_SETS.find((each) => each.id === style.set)?.kind === "cave";
  const random = mulberry32(input.seed ^ 0x2f6b1d);
  const between = ([low, high]: readonly [number, number]) => low + Math.floor(random() * (high - low + 1));
  const ground: DungeonGround[] = Array.from({ length: width * height }, () => "rock");

  // ── The hall in the middle, the rooms round it ──
  const middleRoom = wanted.find((room) => room.use === "hall")!;
  const hall: DungeonRoom = { w: between(middleRoom.w), h: between(middleRoom.h), x: 0, y: 0 };
  hall.x = Math.floor((width - hall.w) / 2) + between([-2, 2]);
  hall.y = Math.floor((height - hall.h) / 2) + between([-1, 1]);
  const placed: DungeonRoom[] = [hall];
  const clear = (room: DungeonRoom) =>
    placed.every(
      (other) =>
        room.x >= other.x + other.w + 2 ||
        other.x >= room.x + room.w + 2 ||
        room.y >= other.y + other.h + 3 ||
        other.y >= room.y + room.h + 3,
    );
  const infos: Array<{ name: string; use: UndergroundUse }> = [];
  const rooms: DungeonRoom[] = [];
  for (const part of wanted) {
    if (part === middleRoom) {
      rooms.push(hall);
      infos.push({ name: part.name, use: part.use });
      continue;
    }
    let best: DungeonRoom | null = null;
    let near = Infinity;
    for (let tries = 0; tries < 260; tries++) {
      // (after a while a smaller one will do)
      const [w, h] = tries < 200 ? [between(part.w), between(part.h)] : [part.w[0], part.h[0]];
      const room = {
        w,
        h,
        x: 2 + Math.floor(random() * (width - w - 4)),
        y: 3 + Math.floor(random() * (height - h - 5)),
      };
      if (!clear(room)) continue;
      const away =
        Math.max(0, hall.x - room.x - room.w, room.x - hall.x - hall.w) +
        Math.max(0, hall.y - room.y - room.h, room.y - hall.y - hall.h) +
        random() * 3;
      if (away < near) [near, best] = [away, room];
    }
    if (!best) continue;
    placed.push(best);
    rooms.push(best);
    infos.push({ name: part.name, use: part.use });
  }
  const middle = (room: DungeonRoom) => ({ x: room.x + Math.floor(room.w / 2), y: room.y + Math.floor(room.h / 2) });
  for (const room of rooms) {
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        // a cavern's rooms lose their corners
        const corner =
          cave &&
          room.w > 5 &&
          room.h > 4 &&
          (x === room.x || x === room.x + room.w - 1) &&
          (y === room.y || y === room.y + room.h - 1);
        if (!corner) ground[y * width + x] = "floor";
      }
    if (room !== hall) carveCorridor(ground, width, middle(room), middle(hall), false, random);
  }
  const made = finishDungeonMap({ set: style.set, seed: input.seed, width, height, ground, rooms, random });
  const { props } = made;
  // Pools belong to a people of the water; anywhere else they lie where the market should be.
  if (style.motif !== "wave")
    for (let i = 0; i < made.ground.length; i++) if (made.ground[i] === "liquid") made.ground[i] = "floor";

  // ── The pieces ──
  const pieces: UndergroundPlacedPiece[] = [];
  const way = made.entrance.y * width + made.entrance.x;
  /** Cells nothing else may stand on: a piece's own, the way in, and what a front looks out on. */
  const taken = new Set<number>([way]);
  const blocked = new Set<number>();
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= width || y >= height ? "rock" : ground[y * width + x]!);
  const solid = (x: number, y: number) => at(x, y) === "wall" || at(x, y) === "rock";
  const walks = (i: number) =>
    ground[i] === "floor" && !blocked.has(i) && (props[i] === -1 || props[i] === 5 || i === way);
  const joined = () => {
    const seen = new Set([way]);
    for (const i of seen)
      for (const next of [i - 1, i + 1, i - width, i + width]) if (walks(next) && !seen.has(next)) seen.add(next);
    let open = 0;
    for (let i = 0; i < ground.length; i++) if (walks(i)) open++;
    return seen.size === open;
  };
  const put = (room: DungeonRoom, name: string): boolean => {
    const piece = UNDERGROUND_PIECES[name];
    if (!piece || !undergroundPieceFits(name, style.id)) return false;
    const spots: number[] = [];
    const cellsAt = (x: number, y: number) =>
      Array.from({ length: piece.w * piece.d }, (_, n) => (y + Math.floor(n / piece.w)) * width + x + (n % piece.w));
    if (piece.kind === "front" || piece.kind === "wall") {
      const y = room.y - (piece.kind === "front" ? 1 : 0);
      for (let x = room.x; x + piece.w <= room.x + room.w; x++) {
        const fits = Array.from({ length: piece.w }, (_, n) => x + n).every(
          (cx) =>
            solid(cx, room.y - 1) &&
            at(cx, room.y) === "floor" &&
            !taken.has((room.y - 1) * width + cx) &&
            !taken.has(room.y * width + cx) &&
            props[room.y * width + cx] === -1,
        );
        if (fits) spots.push(y * width + x);
      }
    } else if (piece.kind === "block" || piece.kind === "over") {
      for (let y = room.y; y + piece.d <= room.y + room.h; y++)
        for (let x = room.x; x + piece.w <= room.x + room.w; x++)
          if (cellsAt(x, y).every((i) => ground[i] === "floor" && !taken.has(i) && props[i] === -1))
            spots.push(y * width + x);
    }
    // (beds stand in rows along the walls, with a way between them)
    const rows = spots.filter((i) => [room.y, room.y + room.h - piece.d].includes(Math.floor(i / width)));
    const from = name === "beds" && rows.length ? rows : spots;
    for (let tries = 0; tries < (from === rows ? 16 : 8) && from.length; tries++) {
      const [i] = from.splice(Math.floor(random() * from.length), 1) as [number];
      const [x, y] = [i % width, Math.floor(i / width)];
      const cells = cellsAt(x, y);
      if (piece.kind === "block") {
        for (const cell of cells) blocked.add(cell);
        if (!joined()) {
          for (const cell of cells) blocked.delete(cell);
          continue;
        }
      }
      if (piece.kind !== "wall") for (const cell of cells) taken.add(cell);
      if (piece.kind === "front" || piece.kind === "wall")
        for (let n = 0; n < piece.w; n++) taken.add(room.y * width + x + n);
      const state = piece.states?.includes("open") && /^(?:tavern|house)$/u.test(name) ? "open" : undefined;
      pieces.push({ name, x, y, ...(state ? { state } : {}) });
      return true;
    }
    return false;
  };
  // What only this style has first: it is what tells the place from another.
  const own = Object.entries(UNDERGROUND_PIECES)
    .filter(
      ([name, piece]) =>
        piece.styles?.includes(style.id) && !["span", "street"].includes(piece.kind) && !OF_THE_DEAD.has(name),
    )
    .map(([name]) => name)
    .sort(() => random() - 0.5);
  own.slice(0, 9).forEach((name, index) => {
    const first = (Object.keys(BELONGS) as UndergroundUse[]).filter((use) => BELONGS[use]!.includes(name));
    for (let turn = -first.length; turn < OWN_ROOMS.length; turn++) {
      const use = turn < 0 ? first[turn + first.length] : OWN_ROOMS[(index + turn) % OWN_ROOMS.length];
      const room = rooms[infos.findIndex((info) => info.use === use)];
      if (room && put(room, name)) return;
    }
  });
  rooms.forEach((room, index) => {
    // (nobody hangs their washing in a king's hall, and only in the hall of the poor)
    const { use } = infos[index]!;
    const names = (use === "hall" && style.set === "bunker" ? BUNKER_HALL : FURNISHED[use]).filter(
      (name) => name !== "clothesline" || use !== "hall" || style.wealth === "poor",
    );
    const most = Math.max(2, Math.floor((room.w * room.h) / 7));
    names.slice(0, most).forEach((name) => put(room, name));
  });

  // ── The people ──
  const base = gameDungeonMapFromDungeon(made, input.name, input.id);
  const stood = new Set<number>();
  const standIn = (use: UndergroundUse) => {
    let index = infos.findIndex((info) => info.use === use);
    if (index < 0) index = infos.findIndex((info) => info.use === "hall");
    const room = rooms[index]!;
    const free: number[] = [];
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++) {
        const i = y * width + x;
        if (i !== way && walks(i) && props[i] === -1 && !stood.has(i)) free.push(i);
      }
    const apart = free.filter((i) => ![i - 1, i + 1, i - width, i + width].some((next) => stood.has(next)));
    const pool = apart.length ? apart : free;
    const i = pool[Math.floor(random() * pool.length)];
    if (i === undefined) return null;
    stood.add(i);
    return { x: i % width, y: Math.floor(i / width), name: infos[index]!.name };
  };
  const hour = (h: number) => (h + (input.nocturnal ? 12 : 0)) % 24;
  const spots = input.people.flatMap((person) => {
    const people = [{ id: person.id, name: person.name }];
    if (person.always) {
      const spot = standIn(person.works);
      return spot ? [{ ...spot, people }] : [];
    }
    return [
      { spot: standIn(person.works), from: 7, to: 19 },
      { spot: standIn("inn"), from: 19, to: 23 },
      { spot: standIn("beds"), from: 23, to: 7 },
    ].flatMap(({ spot, from, to }) => (spot ? [{ ...spot, people, from: hour(from), to: hour(to) || 24 }] : []));
  });
  const playing = (input.children ?? []).flatMap((child) =>
    [
      { spot: standIn("hall"), from: 7, to: 20 },
      { spot: standIn("beds"), from: 20, to: 7 },
    ].flatMap(({ spot, from, to }) =>
      spot ? [{ ...spot, people: [child], from: hour(from), to: hour(to) || 24 }] : [],
    ),
  );
  return {
    ...base,
    style: style.id,
    ...(pieces.length ? { pieces } : {}),
    roomInfo: infos.map(({ name, use }) => ({ name, use })),
    ...(spots.length ? { spots: [...spots, ...playing].slice(0, 72) } : {}),
  };
}
