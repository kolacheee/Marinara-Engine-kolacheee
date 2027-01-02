// Inside a ship (the owner 2027-01-01: ships have interiors like buildings, and the company may live aboard): one deck
// below, laid out from the ship's hull class and its berths, in the same shape as a building's rooms drawn by hand
// (world/interior.ts WorldInterior), so the client builds and walks it like any room. The cabins are the rooms the
// beds are kept by (berths.ts shipSleepSpace): the captain's cabin, the officers' cabins and the crew's quarters, with
// as many beds as the ship sleeps; a galley and a hold beside them, and a passage between with the way up on deck.
// Pure: the same ship gives the same deck.
import type { WorldFurniture, WorldInterior, WorldInteriorRoom } from "../world/interior.js";
import { WORLD_FURNITURE } from "../world/furniture.js";
import { buildingRoomKey, type BuildingPiece, type BuildingRoomUse } from "../building-layout.js";
import { SHIP_BELONGING_KINDS, shipBelongings, shipSeeded, type ShipBelonging } from "./belongings.js";
import type { ShipFitting } from "./topdeck.js";
import { shipSleepSpace } from "./berths.js";
import { shipHullClass, type GameShip, type ShipLine } from "./ships.js";

export interface ShipDeck extends WorldInterior {
  /** Each room's name, in the order of `rooms`. */
  names: string[];
  /** Each room's berth room id (berths.ts), in the order of `rooms`; null for a room nobody sleeps in. */
  berths: Array<string | null>;
  /** Timber below deck, or steel (a steamer's, a motor ship's, a starship's). */
  era: "sea" | "engine" | "space";
  /** The crew's belongings about it (belongings.ts): the fit-out's, or, in a room a member styled, theirs. */
  belongings: ShipBelonging[];
  /** What the ship runs on, below deck (the owner 2027-01-02: believable fittings the crew work at): the galley's
   *  stove, the pumps and the magazine, the engine room or the power core, the sick bay. Each a work post. */
  fittings: ShipFitting[];
}

const OLD_LINES: readonly ShipLine[] = ["sail", "longship", "dhow", "eastern"];
const WORDS: Record<
  "sea" | "engine" | "space",
  {
    passage: string;
    galley: string;
    hold: string;
    works: string;
    sick: string;
    mess: string;
    chart: string;
    heads: string;
  }
> = {
  sea: {
    passage: "Lower deck",
    galley: "Galley",
    hold: "Hold",
    works: "Magazine and pumps",
    sick: "Sick bay",
    mess: "Mess",
    chart: "Chart room",
    heads: "Heads",
  },
  engine: {
    passage: "Passage",
    galley: "Galley",
    hold: "Hold",
    works: "Engine room",
    sick: "Sick bay",
    mess: "Mess",
    chart: "Chart room",
    heads: "Washroom",
  },
  space: {
    passage: "Corridor",
    galley: "Galley",
    hold: "Cargo bay",
    works: "Engineering",
    sick: "Medbay",
    mess: "Crew lounge",
    chart: "Briefing room",
    heads: "Washroom",
  },
};

/** The deck below of a company's ship. No two ships are laid out alike: the rooms along the top run in an order of the
 *  ship's own (seeded by its id). A wreck (a derelict, the owner 2027-01-02: "will all derelict ships look the exact
 *  same?") has its furniture and fittings half torn loose, broken wood or scrap where they were, spars fallen across. */
export function shipDeck(ship: GameShip, opts: { wreck?: boolean } = {}): ShipDeck {
  const rnd = shipSeeded(`layout:${ship.id}`);
  const hull = shipHullClass(ship.hullClass)!;
  const era = OLD_LINES.includes(hull.line) ? "sea" : hull.line === "space" ? "space" : "engine";
  const words = WORDS[era];
  const space = shipSleepSpace(ship);
  const cabins = space.rooms.filter((room) => room.id !== "crew");
  const crewBeds = space.rooms.find((room) => room.id === "crew")?.beds ?? 0;
  const bunks = Math.ceil(crewBeds / 2);

  // Two rows of rooms either side of the passage: the cabins and the galley above it, the crew's quarters, the way up
  // and the hold below. Each top room is 3 floor rows, each bottom room 5.
  const TOP = 2; // the back wall is two rows deep (world/interior.ts WORLD_INTERIOR_BACK_WALL)
  const PASSAGE = TOP + 4;
  const BOTTOM = PASSAGE + 2;
  const height = BOTTOM + 6;
  const top: Array<{ w: number; name: string; berth: string | null; use: WorldInteriorRoom; beds: number }> = [
    ...cabins.map((room) => ({ w: 3, name: room.label, berth: room.id, use: "sleep" as const, beds: room.beds })),
    // a big ship has a sick bay: the surgeon's cot and chest
    ...(hull.size >= 3 ? [{ w: 3, name: words.sick, berth: null, use: "back" as const, beds: 0 }] : []),
    { w: 4 + Math.floor(hull.size / 2), name: words.galley, berth: null, use: "back", beds: 0 },
    // life aboard (the owner 2027-01-02 asked for a mess and leisure room and agreed the rest): a mess from a middling
    // ship up (with a shrine in its corner on the biggest), a chart room on a big one; the heads go beside the works
    // below, and the hold is the stores. Build mode can give any of them another use
    ...(hull.size >= 2
      ? [{ w: hull.size >= 4 ? 5 : 4, name: words.mess, berth: null, use: "main" as const, beds: 0 }]
      : []),
    ...(hull.size >= 3 ? [{ w: 3, name: words.chart, berth: null, use: "main" as const, beds: 0 }] : []),
  ];
  const headsW = hull.size >= 3 ? 2 : 0;
  for (let i = top.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [top[i], top[j]] = [top[j]!, top[i]!];
  }
  // the works below the waterline: the pumps and the magazine on a wooden ship, the engine room on a steamer or a
  // motor ship, engineering on a starship
  const worksW = 4 + Math.floor(hull.size / 2);
  const crewW = crewBeds ? Math.max(3, Math.ceil(bunks / 2) + 1) : 0;
  const holdW = 3 + hull.size;
  const topW = top.reduce((sum, room) => sum + room.w, 0) + top.length - 1;
  const bottomW = (crewW ? crewW + 1 : 0) + 1 + 1 + holdW + 1 + worksW + (headsW ? headsW + 1 : 0);
  const inner = Math.max(topW, bottomW);
  // the last room of the shorter row takes up the rest
  if (topW < inner) top[top.length - 1]!.w += inner - topW;
  const hold = holdW + (inner - bottomW > 0 ? inner - bottomW : 0);
  const fittings: ShipFitting[] = [];
  const width = inner + 2;

  const ground = Array.from({ length: width * height }, () => "#");
  const at = (x: number, y: number) => y * width + x;
  const floor = (x: number, y: number, w: number, h: number) => {
    for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) ground[at(x + dx, y + dy)] = ".";
  };
  const rooms: ShipDeck["rooms"] = [];
  const names: string[] = [];
  const berths: ShipDeck["berths"] = [];
  const furniture: ShipDeck["furniture"] = [];
  const put = (x: number, y: number, kind: WorldFurniture) => furniture.push({ x, y, kind });

  // the passage, with the way up at the foot of its ladder: the room everything opens onto
  const upX = 1 + (crewW ? crewW + 1 : 0);
  floor(1, PASSAGE, inner, 1);
  floor(upX, BOTTOM - 1, 1, 6);
  ground[at(upX, height - 1)] = "D";
  const passageCells: number[] = [];
  for (let x = 1; x <= inner; x++) passageCells.push(at(x, PASSAGE));
  for (let y = BOTTOM - 1; y < height - 1; y++) passageCells.push(at(upX, y));
  rooms.push({ x: 1, y: PASSAGE, w: inner, h: height - 1 - PASSAGE, use: "main", cells: passageCells });
  names.push(words.passage);
  berths.push(null);

  // the cabins and the galley, above the passage, each with a door onto it
  let x = 1;
  for (const room of top) {
    floor(x, TOP, room.w, 3);
    rooms.push({ x, y: TOP, w: room.w, h: 3, use: room.use });
    names.push(room.name);
    berths.push(room.berth);
    const door = x + 1;
    ground[at(door, PASSAGE - 1)] = "d";
    if (room.name === words.mess) {
      // benches along the back wall and a long table, a shelf of cups and the crew's games
      put(x + 1, TOP, "bench");
      put(x + 2, TOP, "bench");
      put(x + 1, TOP + 1, "longtable");
      put(x + 2, TOP + 1, "longtable");
      put(x + 3, TOP, "shelf");
      put(x + 3, TOP + 1, "chair");
      if (room.w >= 5) {
        // the shrine in the far corner: an altar and its lamp
        put(x + 4, TOP, "altar");
        put(x + 4, TOP + 1, "lamp");
      }
    } else if (room.name === words.chart) {
      put(x, TOP, "bookshelf");
      put(x + 1, TOP, "desk");
      put(x + 1, TOP + 1, "chair");
      put(x + 2, TOP, "drawers");
      fittings.push({ x: x + 2, y: TOP + 1, kind: "charttable", post: "command", face: "s" });
    } else if (room.name === words.sick) {
      // the surgeon's cot (no one's bed: it is not counted among the berths) and chest
      fittings.push({ x, y: TOP, kind: "sickbed", face: "s", long: 2 });
      fittings.push({ x: x + 2, y: TOP, kind: "medchest", post: "medic", face: "s", stand: { x: x + 2, y: TOP + 1 } });
    } else if (room.use === "sleep") {
      // a bed against each side wall, head to the back wall; a lone bed leaves room for a desk and a chair
      put(x, TOP, "bed");
      put(x, TOP + 1, "bed");
      if (room.beds >= 2) {
        put(x + 2, TOP, "bed");
        put(x + 2, TOP + 1, "bed");
      } else {
        put(x + 2, TOP, "desk");
        put(x + 2, TOP + 1, "chair");
      }
    } else {
      // the galley: the ship's stove (an iron range, a galley unit aboard a starship; never a stone hearth), the cook's
      // room before it, shelves against the back wall, a table to eat at
      fittings.push({
        x: x + 2,
        y: TOP,
        kind: "stove",
        post: "cook",
        face: "s",
        long: 2,
        stand: { x: x + 2, y: TOP + 1 },
      });
      if (room.w > 4) put(x + room.w - 1, TOP, "shelf");
      put(x + 2, TOP + 2, "longtable");
      put(x + 3, TOP + 2, "longtable");
      if (room.w > 4) put(x + 4, TOP + 2, "longtable");
      put(x, TOP, "barrel");
    }
    x += room.w + 1;
  }

  // the crew's quarters: bunks along both long walls, the aisle between, the door at the end by the ladder
  if (crewW) {
    floor(1, BOTTOM, crewW, 5);
    rooms.push({ x: 1, y: BOTTOM, w: crewW, h: 5, use: "sleep" });
    names.push(space.rooms.find((room) => room.id === "crew")!.label);
    berths.push("crew");
    ground[at(crewW, BOTTOM - 1)] = "d";
    let left = crewBeds;
    const columns = crewW - 1;
    for (let n = 0; left > 0 && n < columns * 2; n++) {
      const bx = 1 + (n % columns);
      const by = n < columns ? BOTTOM : BOTTOM + 3;
      // a bunk sleeps two; an odd last berth is a single bed
      const kind: WorldFurniture = left >= 2 ? "bed_bunk" : "bed";
      put(bx, by, kind);
      put(bx, by + 1, kind);
      left -= kind === "bed_bunk" ? 2 : 1;
    }
  }

  // the hold: crates and barrels against its walls, an aisle through
  const holdX = upX + 2;
  floor(holdX, BOTTOM, hold, 5);
  rooms.push({ x: holdX, y: BOTTOM, w: hold, h: 5, use: "back" });
  names.push(words.hold);
  berths.push(null);
  ground[at(holdX + 1, BOTTOM - 1)] = "d";
  for (let dx = 2; dx < hold; dx++) {
    put(holdX + dx, BOTTOM, dx % 3 === 0 ? "barrel" : "crate");
    put(holdX + dx, BOTTOM + 4, dx % 3 === 1 ? "barrel" : "crate");
  }

  // the works, past the hold: each fitting against a wall, the way in from the door kept clear
  const wx = holdX + hold + 1;
  const W = worksW;
  const B = BOTTOM;
  floor(wx, B, W, 5);
  rooms.push({ x: wx, y: B, w: W, h: 5, use: "back" });
  names.push(words.works);
  berths.push(null);
  ground[at(wx + 1, B - 1)] = "d";
  const fix = (f: ShipFitting) => fittings.push(f);
  if (era === "sea") {
    fix({ x: wx, y: B + 3, kind: "pump", post: "pumps", face: "e", stand: { x: wx + 1, y: B + 3 } });
    for (const [px, py] of [
      [wx + W - 1, B],
      [wx + W - 1, B + 1],
      [wx + W - 2, B],
    ] as const)
      fix({ x: px, y: py, kind: "powder" });
    fix({ x: wx + W - 1, y: B + 4, kind: "shotrack" });
    fix({ x: wx + W - 3, y: B + 4, kind: "workbench", post: "repair", face: "n", stand: { x: wx + W - 3, y: B + 3 } });
  } else if (era === "engine") {
    const steam = hull.line === "steam";
    fix({
      x: wx + 1,
      y: B + 2,
      kind: steam ? "boiler" : "engine",
      post: "engine",
      face: "s",
      long: 2,
      stand: { x: wx + 1, y: B + 3 },
    });
    if (steam && W >= 5)
      fix({ x: wx + 3, y: B + 2, kind: "engine", post: "engine", face: "s", long: 2, stand: { x: wx + 3, y: B + 3 } });
    for (const py of [B, B + 1]) fix({ x: wx + W - 1, y: py, kind: steam ? "coal" : "fueldrum" });
    fix({ x: wx, y: B + 4, kind: "workbench", post: "repair", face: "n", stand: { x: wx, y: B + 3 } });
    fix({ x: wx + W - 1, y: B + 4, kind: "pump", post: "pumps", face: "n" });
  } else {
    fix({ x: wx + 2, y: B + 2, kind: "core", post: "engine", stand: { x: wx + 1, y: B + 2 } });
    fix({
      x: wx + W - 1,
      y: B + 1,
      kind: "lifesupport",
      post: "lifesupport",
      face: "e",
      stand: { x: wx + W - 2, y: B + 1 },
    });
    fix({ x: wx, y: B + 4, kind: "workbench", post: "repair", face: "n", stand: { x: wx, y: B + 3 } });
  }

  // the heads past the works: two seats and a washstand
  if (headsW) {
    const hx = wx + W + 1;
    floor(hx, B, headsW, 5);
    rooms.push({ x: hx, y: B, w: headsW, h: 5, use: "back" });
    names.push(words.heads);
    berths.push(null);
    ground[at(hx, B - 1)] = "d";
    fix({ x: hx + 1, y: B + 1, kind: "privy", face: "e" });
    fix({ x: hx + 1, y: B + 3, kind: "privy", face: "e" });
    fix({ x: hx, y: B + 4, kind: "washstand", face: "n" });
  }

  // a wreck: things torn loose, broken wood or scrap lying where they stood (over it, the floor can still be walked)
  const wreckage: ShipBelonging[] = [];
  if (opts.wreck) {
    const torn = (f: { x: number; y: number }) => {
      wreckage.push({ x: f.x, y: f.y, kind: "debris", solid: false, turn: Math.floor(rnd() * 4) });
      return false;
    };
    const keptFurniture = furniture.filter((f) => rnd() < 0.55 || torn(f));
    furniture.length = 0;
    furniture.push(...keptFurniture);
    const keptFittings = fittings.filter((f) => f.long || rnd() < 0.5 || torn(f));
    fittings.length = 0;
    fittings.push(...keptFittings);
  }

  const laid: Omit<ShipDeck, "belongings"> = {
    buildingId: `ship:${ship.id}`,
    use: "home",
    width,
    height,
    ground: ground.join(""),
    door: { x: upX, y: height - 1 },
    rooms,
    furniture,
    decor: [],
    rugs: [],
    seats: {},
    names,
    berths,
    era,
    fittings,
  };
  if (!opts.wreck) return { ...laid, belongings: shipBelongings(laid, era) };
  // fallen spars across the floor where nothing stands, a few to each ship (walked over, as the debris is)
  const taken = new Set([...furniture, ...fittings, ...wreckage].map((f) => `${f.x},${f.y}`));
  const open = ground.flatMap((c, i) => (c === "." && !taken.has(`${i % width},${Math.floor(i / width)}`) ? [i] : []));
  for (let n = 0; n < 2 + hull.size && open.length; n++) {
    const i = open.splice(Math.floor(rnd() * open.length), 1)[0]!;
    wreckage.push({
      x: i % width,
      y: Math.floor(i / width),
      kind: n % 2 ? "beam" : "debris",
      solid: false,
      turn: Math.floor(rnd() * 4),
    });
  }
  return { ...laid, belongings: [...shipBelongings(laid, era).filter(() => rnd() < 0.6), ...wreckage] };
}

/** The room of a deck a cell is in (index into `rooms`), or -1. */
export function shipDeckRoomAt(deck: Pick<ShipDeck, "rooms" | "width">, x: number, y: number): number {
  const cell = y * deck.width + x;
  // the cabins before the passage: the passage's box takes in the rooms below it
  for (let index = deck.rooms.length - 1; index >= 0; index--) {
    const room = deck.rooms[index]!;
    if (
      room.cells ? room.cells.includes(cell) : x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h
    )
      return index;
  }
  return -1;
}

/** A room's id on a deck: the berth room's id where people sleep in it, else its place in the layout. */
export function shipRoomId(deck: Pick<ShipDeck, "berths">, index: number, prefix = "room"): string {
  return deck.berths?.[index] ?? `${prefix}-${index}`;
}

/** The floor a deck is in build mode's layout record: 0 the deck below, 1 the top deck. */
export const shipDeckFloor = (prefix: string) => (prefix === "top" ? 1 : 0);

/** What a room of the fit-out is used as, in build mode's words (building-layout.ts BUILDING_ROOM_USES). */
function fitOutUse(name: string, use: string | undefined): BuildingRoomUse {
  if (use === "sleep") return "bedroom";
  if (/galley/i.test(name)) return "kitchen";
  if (/mess|lounge/i.test(name)) return "dining";
  if (/hold|cargo/i.test(name)) return "storeroom";
  if (/engine|magazine|engineering|wheelhouse/i.test(name)) return "workshop";
  if (/chart|briefing|bridge/i.test(name)) return "office";
  return "other";
}

/** What each room of a ship's deck is used as and called: the fit-out's, or what the player designated and named
 *  (ship.layout, keyed like a building's "f:room"). The one place room uses and names are read, so build mode's
 *  designations reach beds, posts and the deck panel alike. `key` is the layout key; `fitted` the fit-out's name. */
export function shipRooms(
  ship: Pick<GameShip, "layout">,
  deck: Pick<ShipDeck, "names" | "rooms"> & { berths?: Array<string | null> },
  prefix = "room",
): Array<{
  id: string;
  key: string;
  use: BuildingRoomUse;
  name: string;
  fitted: string;
  named: boolean;
  chosen: boolean;
}> {
  const f = shipDeckFloor(prefix);
  return deck.rooms.map((room, index) => {
    const key = buildingRoomKey(f, index);
    const set = ship.layout?.rooms?.[key];
    const fitted = deck.names[index] || "";
    return {
      id: shipRoomId({ berths: deck.berths ?? [] }, index, prefix),
      key,
      use: set?.use ?? fitOutUse(fitted, room.use),
      name: set?.name?.trim() || fitted,
      fitted,
      named: !!set?.name,
      chosen: !!set?.use,
    };
  });
}

/** A belonging as build mode keeps a piece (building-layout.ts BuildingPiece), and back. */
/** A piece of furniture aboard as build mode stores it (`fit` tells it from a belonging of the same kind). */
export const shipFurniturePiece = (piece: { x: number; y: number; kind: string }): BuildingPiece => ({
  type: piece.kind,
  x: piece.x,
  y: piece.y,
  w: 1,
  h: 1,
  rot: 0,
  fit: 1,
});
export const shipBelongingPiece = (item: ShipBelonging, room?: number): BuildingPiece => ({
  type: item.kind,
  x: item.x,
  y: item.y,
  w: 1,
  h: 1,
  rot: item.turn,
  ...(room !== undefined && room >= 0 ? { room } : {}),
  ...(item.solid ? {} : { walk: 1 }),
});
export const shipPieceBelonging = (piece: BuildingPiece): ShipBelonging => ({
  x: piece.x,
  y: piece.y,
  kind: piece.type as ShipBelonging["kind"],
  solid: !piece.walk,
  turn: piece.rot,
  own: true,
});

/** The furniture the player may buy for a cabin aboard (build mode, part two). */
export const SHIP_FURNITURE_FOR_SALE = [
  "chair",
  "table",
  "shelf",
  "crate",
  "barrel",
  "bench",
  "desk",
  "drawers",
  "rug",
  "plant",
  "lamp",
  "bed_bunk",
] as const;

/** Why furniture can't stand where the player put it, or null when it can: on a floor cell of the deck, one to a cell,
 *  clear of the fittings, and never in a doorway or on the cell before one (so every room can still be walked into). */
export function shipFurnitureWhyNot(
  deck: Pick<ShipDeck, "width" | "height" | "ground" | "fittings">,
  furniture: ReadonlyArray<{ x: number; y: number; kind: string }>,
): string | null {
  const taken = new Set((deck.fittings ?? []).map((f) => `${f.x},${f.y}`));
  const at = (x: number, y: number) =>
    x < 0 || y < 0 || x >= deck.width || y >= deck.height ? "#" : deck.ground[y * deck.width + x];
  for (const piece of furniture) {
    if (!(WORLD_FURNITURE as readonly string[]).includes(piece.kind)) return `${piece.kind} is not furniture`;
    if (at(piece.x, piece.y) !== ".") return `the ${piece.kind} is not on the floor`;
    const key = `${piece.x},${piece.y}`;
    if (taken.has(key)) return "two things stand at one spot";
    taken.add(key);
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const)
      if (/[dD]/.test(at(piece.x + dx, piece.y + dy) ?? "#")) return `the ${piece.kind} blocks a doorway`;
  }
  return null;
}

/** A deck as the player laid it out (build mode, ship.layout): each room called what they named it, and, once the
 *  player has moved things on this deck (layout.floors for its floor), the belongings as they left them. */
export function shipLaidOut<
  D extends {
    names: string[];
    rooms: ShipDeck["rooms"];
    berths?: Array<string | null>;
    belongings: ShipBelonging[];
    width: number;
  },
>(ship: Pick<GameShip, "layout">, deck: D, prefix = "room"): D {
  const rooms = shipRooms(ship, deck, prefix);
  const floor = ship.layout?.floors?.find((each) => each.f === shipDeckFloor(prefix));
  const belongings = floor
    ? floor.props.filter((piece) => !piece.fit && SHIP_BELONGING_KINDS.has(piece.type)).map(shipPieceBelonging)
    : deck.belongings;
  // furniture the player arranged (shipFurnitureWhyNot), else the fit-out's
  const arranged = floor?.props.filter(
    (piece) => piece.fit && (WORLD_FURNITURE as readonly string[]).includes(piece.type),
  );
  // (a saved floor is the whole arrangement, so a deck the player cleared stays clear)
  const fitOut = (deck as { furniture?: ShipDeck["furniture"] }).furniture;
  const furniture =
    fitOut && arranged
      ? arranged.map((piece) => ({ x: piece.x, y: piece.y, kind: piece.type as WorldFurniture }))
      : fitOut;
  return { ...deck, names: rooms.map((room) => room.name), belongings, ...(furniture ? { furniture } : {}) };
}
