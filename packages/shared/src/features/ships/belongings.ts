// The crew's belongings about a deck (the owner 2027-01-02: "the ship looks so empty with only beds"): a chest at the
// foot of each bed, and by the walls the odds and ends of a crew's life, each setting its own, placed by the ship's own
// seed so no two ships are strewn alike. It is only the fit-out a ship comes with: build mode lets company members style
// their rooms (ship.layout), and a room they styled shows their belongings instead of these (interior.ts shipLaidOut).
// Pure: the same deck gives the same belongings.

export type ShipBelongingKind =
  | "chest"
  | "rope"
  | "sack"
  | "bucket"
  | "bottles"
  | "boots"
  | "cask"
  | "dice"
  | "toolbox"
  | "plant"
  | "cable"
  | "tablet"
  | "crate"
  // a wreck's: broken planks or scrap where something was torn loose, a fallen spar or girder lying across the floor
  | "debris"
  | "beam";

/** Every kind of belonging, for telling them among build mode's pieces. */
export const SHIP_BELONGING_KINDS: ReadonlySet<string> = new Set<ShipBelongingKind>([
  "chest",
  "rope",
  "sack",
  "bucket",
  "bottles",
  "boots",
  "cask",
  "dice",
  "toolbox",
  "plant",
  "cable",
  "tablet",
  "crate",
  "debris",
  "beam",
]);

export interface ShipBelonging {
  x: number;
  y: number;
  kind: ShipBelongingKind;
  /** Whether the walk goes round it (a chest, a cask) or over it (a coil of rope, boots). */
  solid: boolean;
  /** Its turn, a quarter of a circle each (0-3), for the client to draw it by. */
  turn: number;
  /** Set on a thing a member put there (build mode's room styling, kept in the ship's layout), not the fit-out. */
  own?: boolean;
}

const ODDS: Record<"sea" | "engine" | "space", ShipBelongingKind[]> = {
  sea: ["rope", "sack", "bucket", "bottles", "boots", "cask", "dice", "rope"],
  engine: ["sack", "toolbox", "bucket", "boots", "bottles", "crate", "dice"],
  space: ["plant", "cable", "tablet", "boots", "crate", "toolbox", "plant"],
};
const ON_DECK: ShipBelongingKind[] = ["rope", "bucket", "cask", "rope"];
const SOLID = new Set<ShipBelongingKind>(["chest", "cask", "dice", "crate"]);

/** A seeded random stream from text (the same text, the same numbers). */
export function shipSeeded(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

interface DeckShape {
  buildingId: string;
  width: number;
  height: number;
  ground: string;
  door: { x: number; y: number };
  rooms: Array<{ x: number; y: number; w: number; h: number; cells?: number[] }>;
  furniture: Array<{ x: number; y: number; kind: string }>;
  fittings?: Array<{ x: number; y: number; long?: number; stand?: { x: number; y: number } }>;
  open?: boolean[];
  raised?: Array<{ stairs: Array<{ x: number; y: number }> }>;
}

/** The room of a deck a cell is in (index into `rooms`), or -1. */
export function deckRoomAt(deck: Pick<DeckShape, "rooms" | "width">, x: number, y: number): number {
  const cell = y * deck.width + x;
  for (let index = deck.rooms.length - 1; index >= 0; index--) {
    const room = deck.rooms[index]!;
    if (
      room.cells ? room.cells.includes(cell) : x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h
    )
      return index;
  }
  return -1;
}

/** The belongings a deck comes with. */
export function shipBelongings(deck: DeckShape, era: "sea" | "engine" | "space"): ShipBelonging[] {
  const rnd = shipSeeded(deck.buildingId);
  const W = deck.width;
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= W || y >= deck.height ? "#" : deck.ground[y * W + x]!);
  const used = new Set<string>();
  for (const f of deck.furniture) used.add(`${f.x},${f.y}`);
  for (const f of deck.fittings ?? []) {
    for (let i = 0; i < (f.long ?? 1); i++) used.add(`${f.x + i},${f.y}`);
    if (f.stand) used.add(`${f.stand.x},${f.stand.y}`);
  }
  // the stairs up to a raised deck, and the deck at either end of them, stay clear
  for (const r of deck.raised ?? [])
    for (const st of r.stairs) for (const dx of [-1, 0, 1]) used.add(`${st.x + dx},${st.y}`);
  const out: ShipBelonging[] = [];
  const place = (x: number, y: number, kind: ShipBelongingKind) => {
    used.add(`${x},${y}`);
    out.push({ x, y, kind, solid: SOLID.has(kind), turn: Math.floor(rnd() * 4) });
  };
  const nearDoor = (x: number, y: number) =>
    [
      [0, -1],
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, 0],
    ].some(([dx, dy]) => "dD".includes(at(x + dx!, y + dy!)));
  // a chest at the foot of each bed that lies head to the wall
  for (const f of deck.furniture)
    if (
      f.kind.startsWith("bed") &&
      at(f.x, f.y - 1) === "#" &&
      deck.furniture.some((o) => o.x === f.x && o.y === f.y + 1 && o.kind === f.kind)
    ) {
      const y = f.y + 2;
      if (
        at(f.x, y) === "." &&
        !used.has(`${f.x},${y}`) &&
        deckRoomAt(deck, f.x, y) === deckRoomAt(deck, f.x, f.y) &&
        !nearDoor(f.x, y)
      )
        place(f.x, y, "chest");
    }
  // odds and ends against the walls, never by a doorway; the passage below and the open deck kept mostly clear
  const odds = ODDS[era];
  for (let y = 1; y < deck.height - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      if (at(x, y) !== "." || used.has(`${x},${y}`) || x === deck.door.x || nearDoor(x, y)) continue;
      const walls = [
        [0, -1],
        [1, 0],
        [-1, 0],
        [0, 1],
      ].filter(([dx, dy]) => at(x + dx!, y + dy!) === "#").length;
      if (!walls) continue;
      const room = deckRoomAt(deck, x, y);
      const open = deck.open?.[room] ?? false;
      const passage = room === 0 && !deck.open;
      if (rnd() > (passage ? 0.08 : open ? 0.12 : 0.3)) continue;
      const list = open ? ON_DECK : odds;
      place(x, y, list[Math.floor(rnd() * list.length)]!);
    }
  return out;
}
