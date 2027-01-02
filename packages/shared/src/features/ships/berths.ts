// Beds and who sleeps where, aboard a ship and in the company's buildings (the owner 2027-01-01: "The player will need
// to ensure that there's enough beds for the company, or risk low morale or people leaving. Hotbeds (shared beds that
// switch users between their shifts) should be viable", "bed assignment", "Company members should also have opinions
// about where they sleep ... If company members dislike each other, they may not want to sleep in the same room. Bed
// quality is something they may care about.").
//
// A lodging is where a group sleeps: the company's ship (the party, its companions and those in camp, who travel
// aboard), or every building the company has at one place (those posted there). Its rooms hold beds of a quality. Each
// person is put in a room; a room with more people than beds shares them as hotbeds, two to a bed on opposite watches.
// Each night moves each companion's loyalty by how they slept. Numbers are mine, not the owner's.
import { gameBondBand, gameBondKey, type GameBondBook } from "../game-bonds.js";
import { isJsonRecord } from "../../utils/json-record.js";
import { shipHullClass, type GameShip } from "./ships.js";
import { shipUpgradeBonus } from "./upgrades.js";

export type SleepQuality = "poor" | "plain" | "fine";
export interface SleepRoom {
  id: string;
  label: string;
  beds: number;
  quality: SleepQuality;
}
export interface SleepSpace {
  id: string;
  label: string;
  rooms: SleepRoom[];
}
/** Where a group sleeps, and who they are. */
export interface Lodging {
  id: string;
  label: string;
  spaces: SleepSpace[];
  people: string[];
}

/** How a person likes to sleep: they don't mind, they'll share with a few, or they want a room of their own. */
export type SleepRoomWish = "any" | "share" | "own";
export interface SleepWish {
  room: SleepRoomWish;
  /** They care how good their bed is. */
  quality: boolean;
}

const keyOf = (name: string) => name.trim().toLowerCase();
function hash(text: string): number {
  let h = 2166136261;
  for (const letter of keyOf(text)) h = Math.imul(h ^ letter.charCodeAt(0), 16777619) >>> 0;
  return h;
}

/** A person's sleeping wishes, the same every time for the same name (like their work tastes, game-loyalty.ts): half
 *  don't mind, three in ten will share a room with a few others, one in five wants a room alone; a third care about
 *  their bed. */
export function sleepWishOf(name: string): SleepWish {
  const h = hash(name);
  const roll = h % 10;
  return { room: roll < 5 ? "any" : roll < 8 ? "share" : "own", quality: (h >>> 8) % 3 === 0 };
}

/** A room holds this many for someone who will share: more and it is crowded. */
const SHARE_MOST = 4;

// ── where the beds are ────────────────────────────────────────────────────────────────────────────────────────────

/** A ship's rooms: the captain's cabin (one fine bed), officers' cabins on bigger hulls, and the crew's quarters with
 *  the rest (hammocks on a sailing ship). Extra berths go to the crew's quarters. */
export function shipSleepSpace(ship: GameShip): SleepSpace {
  const hull = shipHullClass(ship.hullClass)!;
  const beds = hull.beds + shipUpgradeBonus(ship).beds;
  const rooms: SleepRoom[] = [{ id: "captain", label: "Captain's cabin", beds: 1, quality: "fine" }];
  const officers = Math.max(0, Math.min(hull.rooms - 3, hull.size - 1));
  for (let n = 0; n < officers; n++)
    rooms.push({ id: `officers-${n + 1}`, label: `Officers' cabin ${n + 1}`, beds: 2, quality: "plain" });
  const crewBeds = Math.max(0, beds - 1 - 2 * officers);
  const sail = hull.line === "sail" || hull.line === "longship" || hull.line === "dhow" || hull.line === "eastern";
  if (crewBeds) rooms.push({ id: "crew", label: "Crew quarters", beds: crewBeds, quality: sail ? "poor" : "plain" });
  return { id: `ship:${ship.id}`, label: ship.name || ship.item, rooms };
}

/** A building's beds, two to a room, plain; a building made comfortable has fine beds. */
export function buildingSleepSpace(building: {
  id: string;
  label: string;
  beds: number;
  comfort: number;
  /** Build mode: an arranged building's rooms with the beds that stand in them. */
  rooms?: SleepRoom[] | null;
}): SleepSpace {
  if (building.rooms)
    return {
      id: `building:${building.id}`,
      label: building.label,
      rooms: building.rooms.map((r) => ({ ...r, quality: building.comfort >= 2 ? "fine" : r.quality })),
    };
  const rooms: SleepRoom[] = [];
  for (let left = building.beds, n = 1; left > 0; left -= 2, n++)
    rooms.push({
      id: `room-${n}`,
      label: `Room ${n}`,
      beds: Math.min(2, left),
      quality: building.comfort >= 2 ? "fine" : "plain",
    });
  return { id: `building:${building.id}`, label: building.label, rooms };
}

// ── who sleeps where ──────────────────────────────────────────────────────────────────────────────────────────────

/** Kept in the game's metadata as `gameBerths`: for each space, each room's sleepers by name. */
export type BerthBook = Record<string, Record<string, string[]>>;

export function berthsFromMetadata(meta: Record<string, unknown> | null | undefined): BerthBook {
  const out: BerthBook = {};
  for (const [space, rooms] of Object.entries(isJsonRecord(meta?.gameBerths) ? meta.gameBerths : {})) {
    if (!isJsonRecord(rooms)) continue;
    out[space] = {};
    for (const [room, names] of Object.entries(rooms))
      if (Array.isArray(names)) out[space]![room] = names.filter((name): name is string => typeof name === "string");
  }
  return out;
}

const rivals = (bonds: GameBondBook, a: string, b: string) => {
  const bond = bonds[gameBondKey(a, b)];
  if (!bond) return false;
  const band = gameBondBand(bond.value);
  return band === "feuding" || band === "odds";
};

/** Where everybody in a lodging sleeps, as kept, with anybody new or moved out settled: a person kept in a room that
 *  is gone, or no longer of the lodging, is dropped; anybody not placed has no room yet. */
export function lodgingBerths(lodging: Lodging, book: BerthBook): Record<string, Record<string, string[]>> {
  const people = new Set(lodging.people.map(keyOf));
  const placed = new Set<string>();
  const out: Record<string, Record<string, string[]>> = {};
  for (const space of lodging.spaces) {
    out[space.id] = {};
    for (const room of space.rooms) {
      const names = (book[space.id]?.[room.id] ?? []).filter((name) => {
        const key = keyOf(name);
        if (!people.has(key) || placed.has(key)) return false;
        placed.add(key);
        return true;
      });
      // a room holds twice its beds at most, as hotbeds
      out[space.id]![room.id] = names.slice(0, room.beds * 2);
      for (const name of names.slice(room.beds * 2)) placed.delete(keyOf(name));
    }
  }
  return out;
}

/** Who in a lodging has no room. */
export function lodgingUnplaced(lodging: Lodging, berths: Record<string, Record<string, string[]>>): string[] {
  const placed = new Set(
    Object.values(berths)
      .flatMap((rooms) => Object.values(rooms))
      .flat()
      .map(keyOf),
  );
  return lodging.people.filter((name) => !placed.has(keyOf(name)));
}

/**
 * Everybody in a lodging given a room: those who want a room alone first, into single rooms, then those who care
 * about their beds into the best rooms, keeping people who can't stand each other apart; anybody left over shares a
 * bed (a hotbed) where that upsets the fewest.
 */
export function lodgingAutoBerths(
  lodging: Lodging,
  bonds: GameBondBook,
  wishOf: (name: string) => SleepWish = sleepWishOf,
): Record<string, Record<string, string[]>> {
  const rooms = lodging.spaces.flatMap((space) =>
    space.rooms.map((room) => ({ space: space.id, room, in: [] as string[] })),
  );
  const rank: Record<SleepQuality, number> = { fine: 2, plain: 1, poor: 0 };
  const order = [...lodging.people].sort((a, b) => {
    const score = (name: string) => (wishOf(name).room === "own" ? 2 : 0) + (wishOf(name).quality ? 1 : 0);
    return score(b) - score(a) || a.localeCompare(b);
  });
  const cost = (name: string, slot: (typeof rooms)[number]) => {
    const wish = wishOf(name);
    const after = slot.in.length + 1;
    let c = 0;
    if (after > slot.room.beds * 2) return Infinity;
    if (after > slot.room.beds) c += wish.quality ? 3 : 1; // a hotbed
    if (wish.room === "own" && after > 1) c += 4;
    if (wish.room === "share" && after > SHARE_MOST) c += 2;
    c += slot.in.filter((other) => wishOf(other).room === "own").length * 4;
    c += slot.in.filter((other) => rivals(bonds, name, other)).length * 5;
    if (wish.quality) c += 2 - rank[slot.room.quality];
    // fill a room before opening another, so single rooms stay free for those who want them
    if (!slot.in.length && slot.room.beds === 1 && wish.room !== "own") c += 0.5;
    return c;
  };
  for (const name of order) {
    let best: (typeof rooms)[number] | undefined;
    let bestCost = Infinity;
    for (const slot of rooms) {
      const c = cost(name, slot);
      if (c < bestCost) {
        best = slot;
        bestCost = c;
      }
    }
    best?.in.push(name);
  }
  const out: Record<string, Record<string, string[]>> = {};
  for (const space of lodging.spaces) out[space.id] = {};
  for (const slot of rooms) out[slot.space]![slot.room.id] = slot.in;
  return out;
}

export type SleepReason =
  | { code: "hotbed" | "wants-own-room" | "crowded" | "poor-bed" | "fine-bed" | "no-bed" }
  | { code: "rival"; names: string[] };
export interface NightSlept {
  name: string;
  bed: "own" | "hotbed" | "none";
  room?: string;
  quality?: SleepQuality;
  /** Loyalty it moves by, a night. */
  by: number;
  /** What bothered (or pleased) them: a reason the client words, with the people it was about. */
  why: SleepReason[];
}

/** How each person in a lodging slept, and what it does to their loyalty a night. */
export function lodgingNight(
  lodging: Lodging,
  berths: Record<string, Record<string, string[]>>,
  bonds: GameBondBook,
  wishOf: (name: string) => SleepWish = sleepWishOf,
): NightSlept[] {
  const out: NightSlept[] = [];
  for (const space of lodging.spaces)
    for (const room of space.rooms) {
      const names = berths[space.id]?.[room.id] ?? [];
      names.forEach((name, n) => {
        const wish = wishOf(name);
        const why: SleepReason[] = [];
        let by = 0;
        // in a room with more people than beds, the last ones in share beds two to a bed: 2 × (people - beds) of them
        const sharing = names.length > room.beds && n >= 2 * room.beds - names.length;
        if (sharing) {
          why.push({ code: "hotbed" });
          if (wish.quality) by -= 1;
        }
        if (wish.room === "own" && names.length > 1) {
          why.push({ code: "wants-own-room" });
          by -= 2;
        }
        if (wish.room === "share" && names.length > SHARE_MOST) {
          why.push({ code: "crowded" });
          by -= 1;
        }
        const enemies = names.filter((other) => other !== name && rivals(bonds, name, other));
        if (enemies.length) {
          why.push({ code: "rival", names: enemies });
          by -= 2 * enemies.length;
        }
        if (wish.quality && room.quality === "poor") {
          why.push({ code: "poor-bed" });
          by -= 1;
        }
        if (wish.quality && room.quality === "fine") {
          why.push({ code: "fine-bed" });
          by += 1;
        }
        out.push({ name, bed: sharing ? "hotbed" : "own", room: room.label, quality: room.quality, by, why });
      });
    }
  for (const name of lodgingUnplaced(lodging, berths))
    out.push({ name, bed: "none", by: -3, why: [{ code: "no-bed" }] });
  return out;
}

/** How many a ship's lodging can hold, hotbeds and all: twice its beds. */
export function shipLodgingRoom(ship: GameShip): number {
  return 2 * shipSleepSpace(ship).rooms.reduce((sum, room) => sum + room.beds, 0);
}
