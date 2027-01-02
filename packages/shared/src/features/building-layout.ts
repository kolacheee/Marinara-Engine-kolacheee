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
  /** Wall paint (a BUILDING_PAINTS name or any "#rrggbb" the player picked) and floor (BUILDING_FLOORS), step 3. */
  paint?: string;
  floor?: string;
  /** The walls' finish (BUILDING_WALL_FINISHES), painted in `paint`'s colour when there is one. */
  wall?: string;
  /** The floor's colour, "#rrggbb", when the player recoloured it (owner 2027-01-02: a palette for walls, floors and furniture). */
  floorTint?: string;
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
  /** How well a bought piece is made: fine or masterwork (absent: plain). */
  made?: string;
  /** Broken by a raid or a forced lock: it gives nothing (no bed, store, lamp, comfort or lock) until mended. */
  broken?: boolean;
  [more: string]: unknown;
}
/** A building's layout record: rooms by `floor:room` (the generated plan's floor and room ids) and, once the player has
 *  moved anything, every floor's pieces as they stand (the generated fit-out copied whole at the first change). */
export interface BuildingLayout {
  rooms?: Record<string, BuildingRoomChoice>;
  floors?: Array<{ f: number; props: BuildingPiece[] }>;
  /** Step 5: inner walls put up (split) and taken down (merge), in the order built, and those the builders are still at. */
  walls?: BuildingWallChange[];
  wallsPending?: Array<BuildingWallChange & { ready: number }>;
  /** Yard pieces on the plot outside (BUILDING_YARD kinds), in the order bought; the town lays them out by the door. */
  yard?: string[];
}
export type BuildingWallChange =
  | { f: number; op: "split"; room: number; axis: "v" | "h"; at: number }
  | { f: number; op: "merge"; a: number; b: number };

/** Most pieces a building keeps, and most sold at one save. */
export const BUILDING_PIECES_MOST = 800;
export const BUILDING_SOLD_MOST = 60;
/** Morale a member loses when a piece they chose is sold (moving it costs nothing: owner 2027-01-02). */
export const BUILDING_FLAIR_SOLD_MORALE = 3;
/** Pieces that are the building's stations: sold only from the company panel, where the station goes with them. */
const STATION_PIECE = /forge|anvil|loom|still|lathe|kiln|tannery|mashtun|workbench|stove|oven|enchant|dairy|smoker|churn|cheesepress|tenter|dyevat/i;
const BED_PIECE = /bed|bunk|pallet|cot\b|hammock|futon|berth|capsule/i;
// (a pool table is furniture, not the bath's pool: playtest 2027-01-02)
const FIXED_PIECE = /^(?:stack|trap|hatch|well|privy|pool(?!table)|bathtub|copper|hearth|fireplace|hoodhearth|stair|lift|door)/i;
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

/** The parts of a piece that take their own color in build mode. */
export const BUILDING_TINT_PARTS = ["frame", "fabric", "fabric2", "trim"] as const;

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
    // a piece's colors by part ({ frame, fabric, fabric2, trim }: "#rrggbb" each)
    else if (k === "tint" && v && typeof v === "object") {
      const t: Record<string, string> = {};
      for (const [ch, hex] of Object.entries(v as Record<string, unknown>)) {
        const c = buildingColour(hex);
        if (BUILDING_TINT_PARTS.includes(ch as (typeof BUILDING_TINT_PARTS)[number]) && c) t[ch] = c;
      }
      if (Object.keys(t).length) out[k] = t;
    }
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
  // a workshop is not a shop ("workshop" holds "shop": live panel check 2027-01-02)
  if (/work|forge|smithy|brew|still|craft|studio|lab/.test(k)) return "workshop";
  if (/shop|goods|store ?front|sales|counter/.test(k)) return "shop";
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
  change: { use?: BuildingRoomUse | null; name?: string | null; paint?: string | null; floor?: string | null; floorTint?: string | null; wall?: string | null },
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
  for (const k of ["paint", "floor", "floorTint", "wall"] as const) {
    const v = change[k];
    if (v === null) delete next[k];
    else if (
      v &&
      (k === "paint"
        ? v in BUILDING_PAINTS || buildingColour(v)
        : k === "floorTint"
          ? buildingColour(v)
          : k === "wall"
            ? (BUILDING_WALL_FINISHES as readonly string[]).includes(v)
            : (BUILDING_FLOORS as readonly string[]).includes(v))
    )
      next[k] = k === "floor" || k === "wall" ? v : (buildingColour(v) ?? v);
  }
  if (Object.keys(next).length) rooms[key] = next;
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

// ---------- build mode, step 3 (owner 2027-01-02): buying furniture, fine and masterwork pieces, furnishing a room,
// paint and floors. Pieces are named as the 3D plan names them; each setting draws them in its own look.
export const BUILDING_CATALOGUE_GROUPS = ["beds", "seats", "tables", "storage", "light", "comfort", "decor", "kitchen"] as const;
export type BuildingCatalogueGroup = (typeof BUILDING_CATALOGUE_GROUPS)[number];
export interface BuildingCataloguePiece {
  type: string;
  group: BuildingCatalogueGroup;
  w: number;
  h: number;
}
export const BUILDING_CATALOGUE: readonly BuildingCataloguePiece[] = Object.freeze(
  (
    [
      ["pallet", "beds", 1, 2], ["bed", "beds", 1, 2], ["bunk", "beds", 1, 2], ["greatbed", "beds", 2, 2], ["kingbed", "beds", 2, 2], ["cradle", "beds", 1, 1],
      ["stool", "seats", 1, 1], ["chair", "seats", 1, 1], ["settle", "seats", 2, 1], ["form", "seats", 2, 1],
      ["table", "tables", 2, 1], ["longtable", "tables", 3, 1], ["desk", "tables", 1, 1], ["sideboard", "tables", 2, 1], ["counter", "tables", 3, 1],
      ["chest", "storage", 1, 1], ["coffer", "storage", 1, 1], ["cupboard", "storage", 1, 1], ["shelf", "storage", 1, 1], ["dresser", "storage", 2, 1], ["barrel", "storage", 1, 1], ["stillage", "storage", 2, 1], ["crate", "storage", 1, 1], ["clothshelf", "storage", 2, 1],
      ["candlestand", "light", 1, 1], ["brazier", "light", 1, 1],
      ["washstand", "comfort", 1, 1], ["closestool", "comfort", 1, 1], ["washtub", "comfort", 1, 1],
      ["flairrug", "decor", 2, 1], ["flairplant", "decor", 1, 1], ["flairbooks", "decor", 1, 1], ["hanging", "decor", 3, 1], ["stage", "decor", 3, 2],
      ["stove", "kitchen", 2, 1], ["oven", "kitchen", 2, 2],
    ] as Array<[string, BuildingCatalogueGroup, number, number]>
  ).map(([type, group, w, h]) => ({ type, group, w, h })),
);
export const buildingCataloguePiece = (type: string) => BUILDING_CATALOGUE.find((p) => p.type === type);

/** How well a bought piece is made: fine and masterwork need a woodworker of that level posted at the place. */
export const BUILDING_PIECE_QUALITIES = ["plain", "fine", "masterwork"] as const;
export type BuildingPieceQuality = (typeof BUILDING_PIECE_QUALITIES)[number];
export const BUILDING_PIECE_QUALITY_SPECS: Readonly<Record<BuildingPieceQuality, { price: number; woodworking: number }>> =
  Object.freeze({ plain: { price: 1, woodworking: 0 }, fine: { price: 1.6, woodworking: 4 }, masterwork: { price: 2.5, woodworking: 7 } });
/** A new piece's price in the place's money (whole coins), by its size and how well it's made. */
export const buildingPiecePrice = (type: string, w: number, h: number, quality: BuildingPieceQuality, dayFood: number) =>
  Math.max(
    1,
    Math.round(Math.max(buildingPieceDays(type, w, h), BUILDING_STATION_PIECE_DAYS[type] ?? 0) * BUILDING_PIECE_QUALITY_SPECS[quality].price * dayFood),
  );
/** Catalogue pieces that are a building's station once saved, priced as the company prices installing one
 *  (companyStations: 20 days of food for a stove). */
export const BUILDING_STATION_PIECE_DAYS: Readonly<Record<string, number>> = Object.freeze({ stove: 20 });

/** The first catalogue piece that answers a room's need, for furnishing it. */
export function buildingPieceFor(need: BuildingRoomNeed): BuildingCataloguePiece | undefined {
  return BUILDING_CATALOGUE.find((p) => BUILDING_ROOM_NEEDS_PIECES[need].test(p.type));
}

/** A colour the player picked from the palette, as "#rrggbb" in lower case, or null when it isn't one. */
export function buildingColour(v: unknown): string | null {
  return typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : null;
}

/** Wall paint and floors a room can be given (names the 3D view draws). */
export const BUILDING_PAINTS = Object.freeze({
  limewash: "#ece4d2", ochre: "#d0a050", rose: "#c8847a", sage: "#8aa07a", sky: "#7f9fc0", indigo: "#3e4f7f", oxblood: "#7a2f2f", charcoal: "#44444a",
} as const);
export type BuildingPaint = keyof typeof BUILDING_PAINTS;
/** Finishes for a room's walls (owner 2027-01-02: textured walls beside plain paint); each takes the paint colour. */
export const BUILDING_WALL_FINISHES = ["plaster", "stripes", "pattern", "panelling", "brick", "tiles"] as const;
export type BuildingWallFinish = (typeof BUILDING_WALL_FINISHES)[number];
export const BUILDING_FLOORS = ["boards", "flagstone", "tile", "carpet", "rushes"] as const;
export type BuildingFloor = (typeof BUILDING_FLOORS)[number];
/** Days of food per cell of a room to paint it or lay a floor. */
export const BUILDING_PAINT_DAYS_PER_CELL = 0.04;
export const BUILDING_FLOOR_DAYS_PER_CELL = 0.12;

/** What one room's new look costs at saving: new paint or a new wall finish (or both) is one painting, a new floor is
 *  a floor, and recoloring a floor that stays costs a painting. `was` is how the room stood before. */
export function buildingRoomChangePrice(
  was: { paint?: string | null; floor?: string | null; wall?: string | null; floorTint?: string | null } | undefined,
  r: { cells: number; paint?: string | null; floor?: string | null; wall?: string | null; floorTint?: string | null },
  everyday: number,
): number {
  let cost = 0;
  const painted = r.paint !== undefined && r.paint !== (was?.paint ?? null) ? r.paint : undefined;
  const walled = r.wall !== undefined && r.wall !== (was?.wall ?? null) ? r.wall : undefined;
  if (painted || walled) cost += Math.ceil(r.cells * BUILDING_PAINT_DAYS_PER_CELL * everyday);
  if (r.floor !== undefined && r.floor !== (was?.floor ?? null))
    cost += r.floor ? Math.ceil(r.cells * BUILDING_FLOOR_DAYS_PER_CELL * everyday) : 0;
  else if (r.floorTint !== undefined && r.floorTint !== (was?.floorTint ?? null))
    cost += r.floorTint ? Math.ceil(r.cells * BUILDING_PAINT_DAYS_PER_CELL * everyday) : 0;
  return cost;
}

// ---------- build mode, step 4 (owner 2027-01-02): once the player has arranged a building, the company's rules read
// its pieces: beds are the beds standing in it, storage adds room in the store, candle stands and braziers are lamps,
// well-made and decorated rooms give comfort, and a coffer keeps the coin from thieves.
const SLEEPS: Array<[RegExp, number]> = [[/greatbed|kingbed|bunk/i, 2], [/bed|pallet|cot\b|hammock|futon|berth|capsule/i, 1]];
/** How many a piece sleeps (a cradle sleeps a child, not a member). */
export const buildingPieceSleeps = (type: string) => (/cradle/i.test(type) ? 0 : SLEEPS.find(([re]) => re.test(type))?.[1] ?? 0);
const STORE_PIECE: Array<[RegExp, number]> = [[/clothshelf|dresser|cupboard/i, 12], [/chest|coffer|shelf|barrel|crate|sack|rack|locker|cask/i, 8]];
/** Room a storage piece adds to the store. */
export const buildingPieceStore = (type: string) => STORE_PIECE.find(([re]) => re.test(type))?.[1] ?? 0;
const LAMP_PIECE = /candlestand|brazier|lamp|lantern|sconce|chandelier/i;
const DECOR_PIECE = /^(?:flair\w+|hanging|rug)$/i;

// a broken piece counts for nothing until it is mended (build mode, damage and loss)
const piecesOf = (layout: BuildingLayout | undefined) =>
  layout?.floors?.flatMap((f) => f.props.filter((p) => !p.broken).map((p) => ({ ...p, f: f.f }))) ?? null;
/** The beds the arranged building holds, or null when it has never been arranged (the building's own count stands). */
export function buildingLayoutBeds(layout: BuildingLayout | undefined): number | null {
  const all = piecesOf(layout);
  return all ? all.reduce((n, p) => n + buildingPieceSleeps(p.type), 0) : null;
}
/** Each room with beds in it, with its name (the player's, else "Room n") and how good its beds are: fine when a
 *  fine or masterwork bed stands there. Null when never arranged. */
export function buildingLayoutSleepRooms(
  layout: BuildingLayout | undefined,
): Array<{ id: string; label: string; beds: number; quality: "plain" | "fine" }> | null {
  const all = piecesOf(layout);
  if (!all) return null;
  const rooms = new Map<string, { beds: number; fine: boolean }>();
  for (const p of all) {
    const n = buildingPieceSleeps(p.type);
    if (!n) continue;
    const key = buildingRoomKey(p.f, Number(p.room ?? 0));
    const was = rooms.get(key) ?? { beds: 0, fine: false };
    rooms.set(key, { beds: was.beds + n, fine: was.fine || p.made === "fine" || p.made === "masterwork" });
  }
  return [...rooms.entries()].map(([key, r], i) => ({
    id: key,
    label: layout?.rooms?.[key]?.name ?? `Room ${i + 1}`,
    beds: r.beds,
    quality: r.fine ? "fine" : "plain",
  }));
}
/** Room the arranged building's storage pieces add to the store (0 when never arranged). */
export const buildingLayoutStore = (layout: BuildingLayout | undefined) =>
  (piecesOf(layout) ?? []).reduce((n, p) => n + buildingPieceStore(p.type), 0) + yardOf(layout).reduce((n, y) => n + y.store, 0);
/** Lamps standing in the arranged building (candle stands, braziers), or null when never arranged. */
export function buildingLayoutLamps(layout: BuildingLayout | undefined): number | null {
  const all = piecesOf(layout);
  return all ? all.filter((p) => LAMP_PIECE.test(p.type)).length : null;
}
/** Comfort from how the building is furnished, 0 to 3: well-made pieces, decoration, and rooms painted or floored. */
export function buildingLayoutComfort(layout: BuildingLayout | undefined): number {
  const all = piecesOf(layout) ?? [];
  const score =
    yardOf(layout).reduce((n, y) => n + y.comfort, 0) +
    all.reduce((n, p) => n + (p.made === "masterwork" ? 1 : p.made === "fine" ? 0.5 : DECOR_PIECE.test(p.type) ? 0.25 : 0), 0) +
    Object.values(layout?.rooms ?? {}).reduce((n, r) => n + (r.paint || r.wall ? 0.5 : 0) + (r.floor ? 0.5 : 0), 0);
  return Math.max(0, Math.min(3, Math.floor(score / 4)));
}
/** Whether a coffer stands in the arranged building: thieves get none of the coin kept there. */
export const buildingLayoutHasSafe = (layout: BuildingLayout | undefined) => (piecesOf(layout) ?? []).some((p) => /coffer|safe\b|strongbox/i.test(p.type));

// ---------- step 5 (owner 2027-01-02: walls take building days): inner walls ----------
/** A wall put up or taken down: days of food it costs and the days the builders take. */
export const BUILDING_WALL_SPECS = Object.freeze({ split: { days: 3, building: 2 }, merge: { days: 2, building: 1 } } as const);
export const BUILDING_WALLS_MOST = 40;
/** The walls whose building is done by `today` join the built ones; returns whether any did. */
export function buildingWallsDue(layout: BuildingLayout | undefined, today: number): boolean {
  const due = layout?.wallsPending?.filter((w) => w.ready <= today) ?? [];
  if (!layout || !due.length) return false;
  layout.walls = [...(layout.walls ?? []), ...due.map(({ ready: _ready, ...w }) => w as BuildingWallChange)];
  layout.wallsPending = layout.wallsPending!.filter((w) => w.ready > today);
  if (!layout.wallsPending.length) delete layout.wallsPending;
  return true;
}

// ---------- damage and loss (design "More that build mode covers"): a raid or a forced lock breaks pieces ----------
/** What mending a broken piece costs: a quarter of its price new, at its make. */
export const buildingPieceMendPrice = (type: string, w: number, h: number, made: string | undefined, dayFood: number) =>
  Math.max(1, Math.round(buildingPiecePrice(type, w, h, (BUILDING_PIECE_QUALITIES as readonly string[]).includes(made ?? "") ? (made as BuildingPieceQuality) : "plain", dayFood) / 4));
/** Pieces in an arranged building that can break: furniture the party can move (not fixtures, rugs or drawn decor). */
const breakable = (p: BuildingPiece) => !p.broken && !p.walk && buildingPieceMovable(p.type) && !/^room/.test(p.type);
/** Breaks up to `n` pieces, those matching `first` before the rest, picked by `roll` (0-1 by index); returns their kinds.
 *  A building that was never arranged has no pieces on record and loses none. */
export function buildingLayoutBreak(layout: BuildingLayout | undefined, n: number, roll: (i: number) => number, first?: RegExp): string[] {
  const all = layout?.floors?.flatMap((f) => f.props.filter(breakable)) ?? [];
  const order = [...(first ? all.filter((p) => first.test(p.type)) : []), ...all.filter((p) => !first?.test(p.type)).sort((a, b) => all.indexOf(a) - all.indexOf(b))];
  const out: string[] = [];
  for (let i = 0; i < n && order.length; i++) {
    const k = first && first.test(order[0]!.type) ? 0 : Math.floor(roll(i) * order.length) % order.length;
    const [p] = order.splice(k, 1);
    p!.broken = true;
    out.push(p!.type);
  }
  return out;
}
/** Broken pieces in a layout. */
export const buildingLayoutBroken = (layout: BuildingLayout | undefined) =>
  layout?.floors?.reduce((n, f) => n + f.props.filter((p) => p.broken).length, 0) ?? 0;

// ---------- yards (design "More that build mode covers"): pieces on the plot around the building ----------
/** What can stand in a building's yard: a vegetable garden (comfort), outdoor seats (a beer garden: seats for guests of a
 *  tavern, eating house or gaming house), and a woodpile (room in the store). Cells w x d. */
export const BUILDING_YARD = Object.freeze({
  yardgarden: { w: 3, d: 2, seats: 0, store: 0, comfort: 0.5 },
  yardbench: { w: 2, d: 1, seats: 2, store: 0, comfort: 0 },
  yardtable: { w: 3, d: 2, seats: 4, store: 0, comfort: 0 },
  woodpile: { w: 2, d: 1, seats: 0, store: 8, comfort: 0 },
} as const);
export type BuildingYardPiece = keyof typeof BUILDING_YARD;
export const BUILDING_YARD_MOST = 8;
export const buildingYardPiece = (type: string): BuildingYardPiece | null => (type in BUILDING_YARD ? (type as BuildingYardPiece) : null);
const yardOf = (layout: BuildingLayout | undefined) => (layout?.yard ?? []).flatMap((t) => { const k = buildingYardPiece(t); return k ? [BUILDING_YARD[k]] : []; });
/** Outdoor seats in the yard (they count for a guest trade's customers). */
export const buildingYardSeats = (layout: BuildingLayout | undefined) => yardOf(layout).reduce((n, y) => n + y.seats, 0);
/** What a yard piece costs: priced as a piece of its size. */
export const buildingYardPrice = (type: BuildingYardPiece, dayFood: number) =>
  buildingPiecePrice(type, BUILDING_YARD[type].w, BUILDING_YARD[type].d, "plain", dayFood);
