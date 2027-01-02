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
/** A building's layout record: rooms by `floor:room` (the generated plan's floor and room ids). */
export interface BuildingLayout {
  rooms?: Record<string, BuildingRoomChoice>;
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
