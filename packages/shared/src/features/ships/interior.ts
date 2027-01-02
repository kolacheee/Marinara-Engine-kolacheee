// Inside a ship (the owner 2027-01-01: ships have interiors like buildings, and the company may live aboard): one deck
// below, laid out from the ship's hull class and its berths, in the same shape as a building's rooms drawn by hand
// (world/interior.ts WorldInterior), so the client builds and walks it like any room. The cabins are the rooms the
// beds are kept by (berths.ts shipSleepSpace): the captain's cabin, the officers' cabins and the crew's quarters, with
// as many beds as the ship sleeps; a galley and a hold beside them, and a passage between with the way up on deck.
// Pure: the same ship gives the same deck.
import type { WorldFurniture, WorldInterior, WorldInteriorRoom } from "../world/interior.js";
import { shipBelongings, type ShipBelonging } from "./belongings.js";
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
}

const OLD_LINES: readonly ShipLine[] = ["sail", "longship", "dhow", "eastern"];
const WORDS: Record<"sea" | "engine" | "space", { passage: string; galley: string; hold: string }> = {
  sea: { passage: "Lower deck", galley: "Galley", hold: "Hold" },
  engine: { passage: "Passage", galley: "Galley", hold: "Hold" },
  space: { passage: "Corridor", galley: "Galley", hold: "Cargo bay" },
};

/** The deck below of a company's ship. */
export function shipDeck(ship: GameShip): ShipDeck {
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
    { w: 4 + Math.floor(hull.size / 2), name: words.galley, berth: null, use: "back", beds: 0 },
  ];
  const crewW = crewBeds ? Math.max(3, Math.ceil(bunks / 2) + 1) : 0;
  const holdW = 3 + hull.size;
  const topW = top.reduce((sum, room) => sum + room.w, 0) + top.length - 1;
  const bottomW = (crewW ? crewW + 1 : 0) + 1 + 1 + holdW;
  const inner = Math.max(topW, bottomW);
  // the last room of the shorter row takes up the rest
  if (topW < inner) top[top.length - 1]!.w += inner - topW;
  const hold = holdW + (inner - bottomW > 0 ? inner - bottomW : 0);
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
    if (room.use === "sleep") {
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
      // the galley: its stove (a hearth on old ships) and shelves against the back wall, a table to eat at
      const cook: WorldFurniture = era === "sea" ? "hearth" : "counter";
      put(x + 2, TOP, cook);
      put(x + 3, TOP, cook);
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
  };
  return { ...laid, belongings: shipBelongings(laid, era) };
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

/** A room's id on a deck: the berth room's id where people sleep in it, else its place in the layout. Build mode's
 *  layout record keys room uses and names by it. */
export function shipRoomId(deck: Pick<ShipDeck, "berths">, index: number, prefix = "room"): string {
  return deck.berths?.[index] ?? `${prefix}-${index}`;
}

/** What each room of a ship's deck is used as and called: the fit-out's, or what the player designated and named
 *  (ship.layout). The one place room uses and names are read, so build mode's designations reach beds, posts and the
 *  deck panel alike. */
export function shipRooms(
  ship: Pick<GameShip, "layout">,
  deck: Pick<ShipDeck, "names" | "rooms"> & { berths?: Array<string | null> },
  prefix = "room",
): Array<{ id: string; use: string; name: string }> {
  const own = new Map((ship.layout?.rooms ?? []).map((room) => [room.id, room]));
  return deck.rooms.map((room, index) => {
    const id = shipRoomId({ berths: deck.berths ?? [] }, index, prefix);
    const set = own.get(id);
    return { id, use: set?.use ?? room.use ?? "main", name: set?.name?.trim() || deck.names[index] || "" };
  });
}

/** A deck as the player laid it out (build mode, ship.layout): each room called what they named it, and in each room
 *  a member styled, their belongings in place of the fit-out's. */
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
  const styled = new Set((ship.layout?.rooms ?? []).filter((room) => room.belongings).map((room) => room.id));
  if (!styled.size) return { ...deck, names: rooms.map((room) => room.name) };
  const own = (ship.layout?.rooms ?? []).flatMap((room) =>
    styled.has(room.id) ? (room.belongings ?? []).map((item) => ({ ...item, own: true })) : [],
  );
  const kept = deck.belongings.filter((item) => {
    const index = shipDeckRoomAt(deck, item.x, item.y);
    return index < 0 || !styled.has(rooms[index]!.id);
  });
  return { ...deck, names: rooms.map((room) => room.name), belongings: [...kept, ...own] };
}
