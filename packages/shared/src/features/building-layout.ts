// Build mode (owner 2027-01-02, design "Build mode: placing furniture and designating rooms"): the player chooses what
// each room of a building the party owns is for and what it is called. The generated floor plan stays the starting
// fit-out; the layout record keeps only what the player changed. Step 1: room uses and names.

/** What a room can be used for, in the order the Rooms list offers them. */
export const BUILDING_ROOM_USES = [
  "living",
  "bedroom",
  "kitchen",
  "dining",
  "shop",
  "workshop",
  "storeroom",
  "office",
  "bath",
  "sauna",
  "stable",
  "chapel",
  "other",
] as const;
export type BuildingRoomUse = (typeof BUILDING_ROOM_USES)[number];

/** What a use needs in the room to work, each as the kinds of piece that do (the 3D plan's piece names). */
export const BUILDING_ROOM_NEEDS_PIECES = {
  bed: /bed|bunk|pallet|cot\b|futon|hammock|capsule|berth/i,
  stove: /hearth|stove|oven|range|zao|fireplace|brazier|cooker|kitchen|copper/i,
  seats: /chair|stool|form|settle|sofa|couch|pew|bench|lounger|booth/i,
  table: /table|desk|counter|board/i,
  counter: /counter|bar\b|till|stallfront|shopfront/i,
  station:
    /forge|anvil|workbench|loom|still|lathe|kiln|tannery|frame|wheel|bench|press|mash|vat|alembic|mortar|easel|cuttingtable|grindstone/i,
  storage: /shelf|shelves|crate|barrel|chest|cupboard|rack|sack|coffer|locker|dresser|cask/i,
  desk: /desk|bureau|counting/i,
  pool: /pool|bathtub|\btub\b|bath/i,
  heater: /stoneheater|sweatbench|heater/i,
  stall: /stall|manger/i,
  altar: /altar|shrine|ancestral/i,
} as const;
export type BuildingRoomNeed = keyof typeof BUILDING_ROOM_NEEDS_PIECES;

export const BUILDING_ROOM_NEEDS: Readonly<Record<BuildingRoomUse, readonly BuildingRoomNeed[]>> = Object.freeze({
  living: [],
  bedroom: ["bed"],
  kitchen: ["stove"],
  dining: ["table", "seats"],
  shop: ["counter"],
  workshop: ["station"],
  storeroom: ["storage"],
  office: ["desk"],
  bath: ["pool"],
  sauna: ["heater"],
  stable: ["stall"],
  chapel: ["altar"],
  other: [],
});

/** The longest name a room may be given. */
export const BUILDING_ROOM_NAME_MOST = 40;

/** What the player changed in one room: its use and its name (either may be unset). */
export interface BuildingRoomChoice {
  use?: BuildingRoomUse;
  name?: string;
}
/** A piece as the 3D plan keeps it: its kind, its cells (x, y from the plan's corner; w, h across them), its turn (0-3),
 *  and whatever else the plan gave it (a coverlet's colour, the member whose thing it is, `walk` for a rug). */
export interface BuildingPiece {
  type: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  room?: number;
  walk?: number;
  /** The member who brought it (room-flair.js): selling it upsets them. */
  flair?: string;
  [more: string]: unknown;
}
/** A building's layout record: rooms by `floor:room` (the generated plan's floor and room ids) and, once the player has
 *  moved anything, every floor's pieces as they stand (the generated fit-out copied whole at the first change). */
export interface BuildingLayout {
  rooms?: Record<string, BuildingRoomChoice>;
  floors?: Array<{ f: number; props: BuildingPiece[] }>;
}

/** Most pieces a building keeps, and most sold at one save. */
export const BUILDING_PIECES_MOST = 800;
export const BUILDING_SOLD_MOST = 60;
/** Morale a member loses when a piece they chose is sold (moving it costs nothing: owner 2027-01-02). */
export const BUILDING_FLAIR_SOLD_MORALE = 3;
/** Pieces that are the building's stations: sold only from the company panel, where the station goes with them. */
const STATION_PIECE = /forge|anvil|loom|still|lathe|kiln|tannery|mashtun|workbench|stove|oven|enchant|dairy|smoker|churn|cheesepress|tenter|dyevat/i;
const BED_PIECE = /bed|bunk|pallet|cot\b|hammock|futon|berth|capsule/i;
const FIXED_PIECE = /^(?:stack|trap|hatch|well|privy|pool|bathtub|copper|hearth|fireplace|hoodhearth|stair|lift|door)/i;
/** Whether build mode can sell a piece (stations, hearths, pools and fixtures stay). */
export const buildingPieceSellable = (type: string) => !STATION_PIECE.test(type) && !FIXED_PIECE.test(type);
/** Whether build mode can move a piece (fixtures built into the house stay where they are). */
export const buildingPieceMovable = (type: string) => !FIXED_PIECE.test(type);
/** What a piece is worth in days of food at a rank-0 place: by its size, beds twice that. Selling returns half. */
export function buildingPieceDays(type: string, w: number, h: number): number {
  const base = Math.max(0.2, Math.max(1, w) * Math.max(1, h) * 0.4);
  return Math.round((BED_PIECE.test(type) ? base * 2 : base) * 100) / 100;
}
export const buildingPieceRefund = (type: string, w: number, h: number, dayFood: number) =>
  buildingPieceSellable(type) ? Math.max(0, Math.round((buildingPieceDays(type, w, h) * dayFood) / 2)) : 0;

/** A piece kept as plain data, or null when it isn't one (a save from the client is checked with this). */
export function buildingPieceClean(raw: unknown): BuildingPiece | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const p = raw as Record<string, unknown>;
  const int = (v: unknown, lo: number, hi: number) =>
    typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : null;
  const type = typeof p.type === "string" && /^[a-z][a-z0-9_]{0,39}$/i.test(p.type) ? p.type : null;
  const x = int(p.x, -4, 120), y = int(p.y, -4, 120), w = int(p.w, 1, 16), h = int(p.h, 1, 16), rot = int(p.rot ?? 0, 0, 3);
  if (!type || x === null || y === null || w === null || h === null || rot === null) return null;
  const out: BuildingPiece = { type, x, y, w, h, rot };
  for (const [k, v] of Object.entries(p)) {
    if (k in out || !/^[a-zA-Z][a-zA-Z0-9]{0,23}$/.test(k)) continue;
    if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
    else if (typeof v === "boolean") out[k] = v;
    else if (typeof v === "string" && v.length <= 80) out[k] = v;
    else if (Array.isArray(v) && v.length <= 12 && v.every((e) => typeof e === "string" && e.length <= 40)) out[k] = [...v];
  }
  return out;
}

/** A room's key in the layout record. */
export const buildingRoomKey = (floor: number, room: number) => `${floor}:${room}`;
export const BUILDING_ROOM_KEY = /^-?\d{1,2}:\d{1,3}$/u;

/** The use a generated room starts with, from its kind in the plan ("chamber", "kitchen", "bathA"). */
export function buildingRoomUseOf(kind: string): BuildingRoomUse {
  const k = kind.toLowerCase();
  if (/kitchen|bakehouse|galley|scullery|cook/.test(k)) return "kitchen";
  if (/chamber|bedroom|guest|garret|bunk|dorm|sleep|cabin|berth|quarters/.test(k)) return "bedroom";
  if (/bath|pool|wash/.test(k)) return "bath";
  if (/sweat|sauna|steam/.test(k)) return "sauna";
  if (/stable|stall|byre|barn/.test(k)) return "stable";
  if (/nave|chancel|chapel|shrine|altar|temple/.test(k)) return "chapel";
  if (/shop|goods|store ?front|sales|counter/.test(k)) return "shop";
  if (/work|forge|smithy|brew|still|craft|studio|lab/.test(k)) return "workshop";
  if (/buttery|pantry|cellar|closet|service|store|hold|loft/.test(k)) return "storeroom";
  if (/counting|office|study/.test(k)) return "office";
  if (/room|tap|dining|bar|saloon|mess/.test(k)) return "dining";
  if (/hall|parlour|parlor|living|lounge|entry|changing/.test(k)) return "living";
  return "other";
}

/** What a room's use needs that none of its pieces gives. */
export function buildingRoomMissing(use: BuildingRoomUse, pieces: readonly string[]): BuildingRoomNeed[] {
  return BUILDING_ROOM_NEEDS[use].filter((need) => !pieces.some((p) => BUILDING_ROOM_NEEDS_PIECES[need].test(p)));
}

/** A name as the player typed it, trimmed and cut to length; empty means the generated name again. */
export function buildingRoomName(name: string | undefined): string | undefined {
  const clean = (name ?? "")
    .replace(/[\u0000-\u001f"[\]]/gu, "")
    .replace(/\s+/gu, " ")
    .trim()
    .slice(0, BUILDING_ROOM_NAME_MOST);
  return clean || undefined;
}

/** The layout with one room changed. `use` or `name` left out keeps what was there; null clears it. */
export function buildingLayoutWith(
  layout: BuildingLayout | undefined,
  key: string,
  change: { use?: BuildingRoomUse | null; name?: string | null },
): BuildingLayout {
  const rooms = { ...(layout?.rooms ?? {}) };
  const was = rooms[key] ?? {};
  const next: BuildingRoomChoice = { ...was };
  if (change.use === null) delete next.use;
  else if (change.use) next.use = change.use;
  if (change.name === null) delete next.name;
  else if (change.name !== undefined) {
    const name = buildingRoomName(change.name);
    if (name) next.name = name;
    else delete next.name;
  }
  if (next.use || next.name) rooms[key] = next;
  else delete rooms[key];
  return { ...(layout ?? {}), rooms };
}

/** The rooms the player named, as the Game Master is told of them ("the Blue Room (bedroom)"). */
export function buildingLayoutWords(layout: BuildingLayout | undefined): string {
  return Object.values(layout?.rooms ?? {})
    .filter((r) => r.name)
    .map((r) => `${r.name}${r.use ? ` (${r.use})` : ""}`)
    .join(", ");
}
