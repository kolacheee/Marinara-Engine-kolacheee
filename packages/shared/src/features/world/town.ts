// The town: a settlement laid out as streets, a square and buildings, from the seed. The
// places in it come first (the world's own places inside the settlement and those the story added), then
// its landmark, then the workplaces of the people whose trade fits what the place is known for, then
// homes for everyone. Each person has a home and, by day, a place to be. Lots are claimed nearest the
// crossroads first, as Pixelforge lays its towns out. Pure: the same world gives the same town.
//
// A town can also be laid out by hand, in the world's hand edits: buildings moved between its lots
// (a lot faces a street, its door on it, so a moved building always does too), and its ground painted.
// The hand layout is applied after the town is laid out, so its people and ids hold.
//
// The places the story adds come last of all, each on the next free lot, so a world's snapshot
// keeps each town as laid out with its edits and the story's places are added on top of it, the same
// as when the town is laid out whole.
import { worldHasZombies, worldHeldLine, worldTownHeld, type WorldHeld } from "./held.js";
import { z } from "zod";
import { WORLD_GENERATOR_VERSION, worldPlaceDraw, worldStream, type WorldPlace } from "./compile.js";
import { compileGameWorld } from "./game-world.js";
import {
  WORLD_TOWN_WALKABLE,
  worldPersonByHand,
  type WORLD_TOWN_DOOR_SIDES,
  type WORLD_TOWN_PROPS,
  type WorldEdits,
} from "./edits.js";
import type { GameWorld } from "./game-world.js";
import type { WorldPresent } from "./ledger.js";
import {
  WORLD_PEOPLE_DEFAULTS,
  worldCast,
  worldGroupHouse,
  worldPeopleNow,
  worldPeopleTold,
  type WorldPerson,
} from "./people.js";
import {
  worldBuildingHasRooms,
  worldInteriorEditIssues,
  worldInteriorUse,
  worldNamedPlaceUse,
  worldPlaceIs,
} from "./interior.js";
import type { WorldInteriorUse } from "./furniture.js";
import { worldMapEditIssues, worldSiteEditIssues } from "./place-maps.js";
import { worldBandEditIssues } from "./spawns.js";
import { worldIsSite } from "./sites.js";

export const WORLD_TOWN_KINDS = Object.freeze(["landmark", "place", "work", "home"] as const);
export type WorldTownKind = (typeof WORLD_TOWN_KINDS)[number];

export interface WorldTownBuilding {
  id: string;
  kind: WorldTownKind;
  /** Its lot, in town cells; the roof is the top rows, the front the bottom row. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** The street cell before its door. */
  door: { x: number; y: number };
  /** A world place it is (inside the settlement, or added by the story), and its name. */
  placeId?: string;
  name?: string;
  /** Work: the trade (the kit's word for the role) of the people who work here. */
  role?: string;
  /** What its maker or the world says it is, in a few words ("a lantern shop"), for its trade and its rooms. */
  about?: string;
  /** Its maker listed what it sells. */
  sells?: true;
  /** What it holds captive: a lab's specimens, a pen's beasts, the people held prisoner here (held.ts). */
  held?: WorldHeld[];
  /** Who lives here (a home) or works here (anything else). */
  people: string[];
  /** What its rooms are furnished as, worked out once when the town is laid out (from
   *  its place's tags, its trade and its name); none for a part of town, which has no rooms. A town kept in an older snapshot has none, and it is worked out when asked for. */
  use?: WorldInteriorUse;
  /** What the story says it stands beside (fork, a place's `stands` fact): another building's name or a part
   *  of town. The 3D town gives it the lot nearest that. */
  near?: string;
  /** The door of the 3D town a maker stood it at ("b12", "p40"). */
  door3d?: string;
}

export interface WorldTown {
  settlementId: string;
  width: number;
  height: number;
  /** One character per cell, row by row: "." open ground, "s" street, "q" the square; by hand also o, t,
   *  w, f, p, ~, b, h (WORLD_TOWN_GROUND). */
  ground: string;
  square: { x: number; y: number; w: number; h: number };
  buildings: WorldTownBuilding[];
  /** Each person's home and, if any, workplace, by building id. */
  homeOf: Record<string, string>;
  workOf: Record<string, string>;
  /** Everyone in town: the settlement's people and those of the places inside it. */
  people: WorldPerson[];
  /** Market stalls in the square, by cell. */
  stalls: Array<{ x: number; y: number }>;
  /** Every lot a building can stand on: where a building may be moved by hand. */
  lots: WorldTownLot[];
  /** Decorations laid by hand: a pack's props, drawn only. */
  deco?: Array<{ tile: (typeof WORLD_TOWN_PROPS)[number]; x: number; y: number }>;
  /** Pieces a maker put down in the 3D town. */
  pieces?: NonNullable<WorldTownEdit["pieces"]>;
}

/** A lot: its cells (the roof the top rows, the front the bottom row) and the street cell before its door. */
export interface WorldTownLot {
  x: number;
  y: number;
  w: number;
  h: number;
  door: { x: number; y: number };
}

/** A town laid out by hand. */
export type WorldTownEdit = NonNullable<WorldEdits["towns"]>[number];

/** Town cells across and down by size tier (a hamlet .. a city). */
const SIZES: ReadonlyArray<readonly [number, number]> = [
  [22, 16],
  [30, 20],
  [40, 28],
  [52, 36],
];
const SQUARES: ReadonlyArray<readonly [number, number]> = [
  [3, 3],
  [5, 3],
  [7, 5],
  [9, 7],
];
/** A lot: four wide and three deep facing a street that runs across, the other way facing one down. */
const LOT_ACROSS = { w: 4, h: 3 };
const LOT_DOWN = { w: 3, h: 4 };
/** How many people share a home. */
const PER_HOME = 3;
/** The share of the lots still free that the townsfolk the story never names live on, by size tier. */
const FILL = [0.3, 0.45, 0.6, 0.75];
/** A place known for trade (by the words of its tags) has stalls in its square. */
const TRADE = /market|bazaar|trade|souk|fair|merchant/;

/** The size tier of a settlement, 0 (the smallest on the kit's ladder) to 3 (the biggest). */
export function worldTownTier(game: GameWorld, place: WorldPlace): number {
  const top = Math.max(1, game.kit.sizes.length - 1);
  return Math.min(3, Math.floor(((place.rank ?? 0) * 3) / top));
}

/**
 * The town a settlement is, laid out from the seed and then as the world's hand edits lay it out (unless
 * `byHand` is false); null for a place that is not a settlement. A hand layout that no longer fits is
 * applied as far as it does.
 */
export function worldTown(
  game: GameWorld,
  settlementId: string,
  present?: WorldPresent,
  { byHand = true }: { byHand?: boolean } = {},
): WorldTown | null {
  const stored = byHand ? game.frozen?.towns[settlementId] : undefined;
  const town = stored
    ? { ...structuredClone(stored), people: townPeople(game, settlementId) }
    : byHand
      ? worldTownBase(game, settlementId)
      : (layOutTown(game, settlementId, undefined)?.town ?? null);
  if (!town) return null;
  addStoryPlaces(
    town,
    (present?.places ?? []).filter((place) => place.parentId === settlementId),
  );
  // Where a maker stood the town's buildings and what they put down in it.
  const byMaker = byHand ? game.edits?.towns?.find((each) => each.settlement === settlementId) : undefined;
  for (const stand of byMaker?.stands ?? []) {
    const building = town.buildings.find((each) => each.id === stand.building);
    if (building && stand.near) building.near = stand.near;
    if (building && stand.door) building.door3d = stand.door;
  }
  if (byMaker?.pieces?.length) town.pieces = byMaker.pieces;
  // Where the story put the town's buildings (fork): the last word on each stands.
  for (const stand of (present?.stands ?? []).filter((each) => each.placeId === settlementId)) {
    const building = worldTownBuildingNamed(town, stand.what);
    if (building) {
      building.near = stand.near;
      delete building.door3d;
    }
  }
  // Those who died in play are followed by their successors, in the same homes and work (the chronicle).
  if (present?.deaths?.length) town.people = worldPeopleNow(game, town.people, present);
  // What its buildings hold captive, worked out on every read, so an edited lore reaches a kept town too.
  for (const [id, held] of worldTownHeld(game, town)) {
    const building = town.buildings.find((each) => each.id === id);
    if (building) building.held = held;
  }
  return town;
}

/** What the buildings of the town a place is in hold captive, as lines for the Game Master: none where nothing is held.
 *  Only a town that may hold any is laid out (a zombie world's, or one whose lore keeps a prisoner or specimens). */
export function worldHeldLinesAt(game: GameWorld, placeId: string | undefined, present?: WorldPresent): string[] {
  const byId = new Map(game.world.places.map((place) => [place.id, place]));
  let settlement = placeId ? byId.get(placeId) : undefined;
  while (settlement && settlement.rank === undefined)
    settlement = settlement.parentId ? byId.get(settlement.parentId) : undefined;
  if (!settlement) return [];
  const told = [...game.brief.groups.flatMap((group) => group.looks ?? []), ...(game.brief.loners ?? [])];
  const may =
    worldHasZombies(game) ||
    told.some((person) => person.held) ||
    game.world.places.some(
      (place) => place.parentId === settlement.id && /specimen|test subject|captive|caged/i.test(place.note ?? ""),
    );
  if (!may) return [];
  const town = worldTown(game, settlement.id, present);
  if (!town) return [];
  const lines = worldHeldLine(
    town,
    new Map(town.buildings.flatMap((building) => (building.held ? [[building.id, building.held] as const] : []))),
  );
  return lines.length
    ? [
        `- Held captive in ${settlement.name}. A prisoner stays where they are kept until the party frees them, and freeing them means getting past their captors. A caged creature stays caged unless the story lets it out:`,
        ...lines,
      ]
    : [];
}

const bareWords = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .replace(/^\s*the\s+/u, "")
    .replace(/\s+/g, " ")
    .trim();

/** The building of a town a story's words name: by its name, else the first whose name, trade or furnishing
 *  holds those words ("the inn", "the smithy"). */
export function worldTownBuildingNamed(town: WorldTown, words: string): WorldTownBuilding | undefined {
  const want = bareWords(words);
  if (!want) return undefined;
  const said = (building: WorldTownBuilding) =>
    ` ${bareWords(`${building.name ?? ""} ${building.role ?? ""} ${building.use ?? ""}`)} `;
  return (
    town.buildings.find((building) => building.name && bareWords(building.name) === want) ??
    town.buildings.find((building) => building.kind !== "home" && said(building).includes(` ${want} `))
  );
}

/** A settlement's town as the world and its edits lay it out, with none of the story's places: what a
 *  world's snapshot keeps. Null for a place that is not a settlement. */
export function worldTownBase(game: GameWorld, settlementId: string): WorldTown | null {
  const entry = game.edits?.towns?.find((each) => each.settlement === settlementId);
  return layOutTown(game, settlementId, entry)?.town ?? null;
}

/** Everyone in a settlement's town: its people and those of the places inside it, the people added by
 *  hand after everyone drawn, so nobody already in town moves house. */
function townPeople(game: GameWorld, settlementId: string): WorldPerson[] {
  // A site's people (out in a cave or a ruin) are not the town's.
  const within = game.world.places.filter((place) => place.parentId === settlementId && !worldIsSite(game, place.id));
  const cast = [settlementId, ...within.map((place) => place.id)].flatMap((id) => worldCast(game, id));
  return [
    ...cast.filter((person) => !worldPersonByHand(person.id)),
    ...cast.filter((person) => worldPersonByHand(person.id)),
  ];
}

/** Whether a lot's door cell is outside it, a cell back from a street or the square (generator 3's lots):
 *  the open ground its path goes on. */
function setBackDoor(town: WorldTown, lot: WorldTownLot): boolean {
  const inside = lot.door.x >= lot.x && lot.door.x < lot.x + lot.w && lot.door.y >= lot.y && lot.door.y < lot.y + lot.h;
  if (inside) return false;
  const { x, y } = lot.door;
  return [
    [x + 1, y],
    [x - 1, y],
    [x, y + 1],
    [x, y - 1],
  ].some(
    ([nx, ny]) =>
      !(nx! >= lot.x && nx! < lot.x + lot.w && ny! >= lot.y && ny! < lot.y + lot.h) &&
      /[sq]/.test(town.ground[ny! * town.width + nx!] ?? ""),
  );
}

/** The places the story added in a town, each on the next free lot, nearest the crossroads first, or
 *  else in the home furthest out that nobody named lives in. */
function addStoryPlaces(town: WorldTown, places: ReadonlyArray<{ id: string; name: string }>): void {
  const overlaps = (a: WorldTownLot, b: WorldTownLot) =>
    a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const free = (lot: WorldTownLot) => {
    for (let yy = lot.y; yy < lot.y + lot.h; yy++)
      for (let xx = lot.x; xx < lot.x + lot.w; xx++) if (town.ground[yy * town.width + xx] !== ".") return false;
    // Its door opens on a street, the square or a path (or the open ground a set-back lot's path goes on),
    // never on ground painted since (a tree, a well).
    const doorCell = town.ground[lot.door.y * town.width + lot.door.x] ?? "";
    if (!/[sqp]/.test(doorCell) && !(doorCell === "." && setBackDoor(town, lot))) return false;
    return !town.buildings.some((building) => overlaps(building, lot));
  };
  // A walk from the square must still reach its door, and every door it reached before (a town laid out by
  // hand can wall a lot off with water or hedges, or route a path over a free lot's open ground).
  const doorsReached = (reach: Set<number>) =>
    town.buildings.filter((building) => reach.has(building.door.y * town.width + building.door.x)).length;
  const reachable = (lot: WorldTownLot, before: Set<number>, doorsBefore: number) => {
    if (!before.has(lot.door.y * town.width + lot.door.x)) return false;
    const after = worldTownReach({ ...town, buildings: [...town.buildings, { ...lot } as WorldTownBuilding] });
    return after.has(lot.door.y * town.width + lot.door.x) && doorsReached(after) >= doorsBefore;
  };
  for (const place of places) {
    const before = worldTownReach(town);
    const doorsBefore = doorsReached(before);
    const lot = town.lots.find((each) => free(each) && reachable(each, before, doorsBefore));
    let building: WorldTownBuilding | undefined;
    if (lot) {
      if (town.ground[lot.door.y * town.width + lot.door.x] === ".") {
        const at = lot.door.y * town.width + lot.door.x;
        town.ground = `${town.ground.slice(0, at)}p${town.ground.slice(at + 1)}`;
      }
      building = {
        id: place.id,
        kind: "place",
        ...lot,
        door: { ...lot.door },
        people: [],
        placeId: place.id,
        name: place.name,
      };
      town.buildings.push(building);
    } else {
      const empty = [...town.buildings].reverse().find((each) => each.kind === "home" && each.people.length === 0);
      if (!empty) break;
      building = Object.assign(empty, { id: place.id, kind: "place" as const, placeId: place.id, name: place.name });
    }
    // A place the story added has only its name to say what it is furnished as.
    const use = worldNamedPlaceUse(place.name);
    if (use) building.use = use;
    else delete building.use;
    for (const person of town.people) if (person.placeId === place.id) building.people.push(person.id);
  }
}

/**
 * Why towns laid out by hand do not fit, or nothing: each against its town as the world with these edits
 * lays it out (the story's places aside); with them, rooms furnished or drawn by hand and maps of places.
 * The edits are a world's whole layer, as a world editor saves it.
 */
export function worldTownEditIssues(game: GameWorld, edits: WorldEdits): string[] {
  // The world these edits make, from its recipe: never a snapshot's people or towns, which are
  // the edits before these.
  const { frozen: _frozen, compiled: _compiled, ...recipe } = game;
  const next: GameWorld = { ...recipe, edits, world: compileGameWorld({ ...recipe, edits }) };
  const issues: string[] = [];
  const seen = new Set<string>();
  for (const entry of edits.towns ?? []) {
    const settlement = next.world.places.find((place) => place.id === entry.settlement);
    if (seen.has(entry.settlement)) issues.push(`The town of "${entry.settlement}" is laid out twice.`);
    seen.add(entry.settlement);
    const laidOut = settlement?.rank === undefined ? null : layOutTown(next, entry.settlement, entry);
    if (!laidOut) {
      issues.push(`No settlement "${entry.settlement}" to lay out.`);
      continue;
    }
    for (const issue of laidOut.issues) issues.push(`${settlement!.name}: ${issue}`);
    const buildings = new Set(laidOut.town.buildings.map((building) => building.id));
    const doors = new Set<string>();
    for (const { building, door } of entry.stands ?? []) {
      if (!buildings.has(building)) issues.push(`${settlement!.name}: no building "${building}" to stand anywhere.`);
      if (door && doors.has(door)) issues.push(`${settlement!.name}: two buildings stand at one door.`);
      if (door) doors.add(door);
    }
  }
  // Buildings furnished by hand, against their rooms in the towns these edits lay out (each town
  // laid out once).
  if (edits.interiors?.length) {
    const towns = new Map<string, WorldTown | null>();
    const townOf = (settlementId: string) => {
      if (!towns.has(settlementId)) towns.set(settlementId, worldTownBase(next, settlementId));
      return towns.get(settlementId)!;
    };
    issues.push(...worldInteriorEditIssues(next, edits, townOf));
  }
  // Maps made by hand for places.
  if (edits.maps?.length) issues.push(...worldMapEditIssues(next, edits));
  // Sites locked or opened by hand.
  if (edits.sites?.length) issues.push(...worldSiteEditIssues(next, edits));
  // Level bands set by hand for settlements' land (region spawns).
  if (edits.bands?.length) issues.push(...worldBandEditIssues(next, edits));
  return [...new Set(issues)].slice(0, 20);
}

function layOutTown(
  game: GameWorld,
  settlementId: string,
  entry: WorldTownEdit | undefined,
): { town: WorldTown; issues: string[] } | null {
  const { world } = game;
  const settlement = world.places.find((place) => place.id === settlementId);
  if (!settlement || settlement.rank === undefined) return null;
  const tier = worldTownTier(game, settlement);
  // Generator 3: each lot stands a cell back from its street, a path from its door out to it.
  const setBack = (world.generatorVersion ?? WORLD_GENERATOR_VERSION) >= 3 ? 1 : 0;
  const [width, height] = SIZES[tier]!;
  const draw = worldPlaceDraw(game, settlementId);
  const random = worldStream(draw.seed, "town", draw.id);
  const cells = Array.from({ length: width * height }, () => ".");
  const at = (x: number, y: number) => cells[y * width + x];
  const set = (x: number, y: number, c: string) => {
    if (x >= 0 && y >= 0 && x < width && y < height) cells[y * width + x] = c;
  };

  // Streets and the square
  const cx = Math.floor(width / 2) + Math.floor(random() * 3) - 1;
  const cy = Math.floor(height / 2) + Math.floor(random() * 3) - 1;
  const across = [cy, ...(tier >= 2 ? [cy - 9, cy + 9] : [])].filter((y) => y > 2 && y < height - 3);
  const down = [cx, ...(tier >= 2 ? [cx - 12, cx + 12] : [])].filter((x) => x > 2 && x < width - 3);
  for (const y of across) for (let x = 0; x < width; x++) set(x, y, "s");
  for (const x of down) for (let y = 0; y < height; y++) set(x, y, "s");
  const [sw, sh] = SQUARES[tier]!;
  const square = { x: cx - Math.floor(sw / 2), y: cy - Math.floor(sh / 2), w: sw, h: sh };
  for (let y = square.y; y < square.y + sh; y++) for (let x = square.x; x < square.x + sw; x++) set(x, y, "q");

  // Lots facing the streets, nearest the crossroads first
  const taken = new Set<number>();
  const free = (x: number, y: number, w: number, h: number, door?: { x: number; y: number }) => {
    if (x < 1 || y < 1 || x + w > width - 1 || y + h > height - 1) return false;
    for (let yy = y; yy < y + h; yy++)
      for (let xx = x; xx < x + w; xx++) if (at(xx, yy) !== "." || taken.has(yy * width + xx)) return false;
    // A set-back lot's door cell (its path) is open ground no other lot has.
    if (setBack && door && (at(door.x, door.y) !== "." || taken.has(door.y * width + door.x))) return false;
    return true;
  };
  type Lot = { x: number; y: number; w: number; h: number; door: { x: number; y: number } };
  const lots: Lot[] = [];
  for (const y of across) {
    for (let x = 1; x < width - LOT_ACROSS.w; x += LOT_ACROSS.w + 1) {
      // North of the street (door below it) and south of it (door above it).
      lots.push({ x, y: y - LOT_ACROSS.h - setBack, ...LOT_ACROSS, door: { x: x + 1, y: y - setBack } });
      lots.push({ x, y: y + 1 + setBack, ...LOT_ACROSS, door: { x: x + 1, y: y + setBack } });
    }
  }
  for (const x of down) {
    for (let y = 1; y < height - LOT_DOWN.h; y += LOT_DOWN.h + 1) {
      lots.push({ x: x - LOT_DOWN.w - setBack, y, ...LOT_DOWN, door: { x: x - setBack, y: y + 2 } });
      lots.push({ x: x + 1 + setBack, y, ...LOT_DOWN, door: { x: x + setBack, y: y + 2 } });
    }
  }
  const distance = (lot: Lot) => Math.abs(lot.door.x - cx) + Math.abs(lot.door.y - cy) + random() * 0.5;
  const ordered = lots.map((lot) => ({ lot, d: distance(lot) })).sort((a, b) => a.d - b.d);
  const claim = (): Lot | undefined => {
    for (const { lot } of ordered) {
      if (!free(lot.x, lot.y, lot.w, lot.h, lot.door)) continue;
      for (let yy = lot.y; yy < lot.y + lot.h; yy++)
        for (let xx = lot.x; xx < lot.x + lot.w; xx++) taken.add(yy * width + xx);
      // Its path, from the door out to the street.
      if (setBack) {
        taken.add(lot.door.y * width + lot.door.x);
        set(lot.door.x, lot.door.y, "p");
      }
      return lot;
    }
    return undefined;
  };

  // Who is in town
  // A site a few steps out of town (a cave, a ruin) is out on the overworld, never a building here.
  const within = world.places.filter((place) => place.parentId === settlementId && !worldIsSite(game, place.id));
  const inside = within.filter((place) => !place.byHand || place.drawn);
  // Places added by hand go last, so the town never moves; the story's go after them, on top.
  const added = within.filter((place) => place.byHand && !place.drawn);
  const people = townPeople(game, settlementId);
  const buildings: WorldTownBuilding[] = [];
  const homeOf: Record<string, string> = {};
  const workOf: Record<string, string> = {};
  // Ids say what a building is, so they hold as the story goes on: a place's own id, the hall, the n-th
  // workplace, the n-th home.
  const counts = { work: 0, home: 0 };
  const build = (kind: WorldTownKind, extra: Partial<WorldTownBuilding>): WorldTownBuilding | undefined => {
    const lot = claim();
    if (!lot) return undefined;
    const id =
      extra.placeId ?? (kind === "landmark" ? "hall" : kind === "work" ? `w${counts.work++}` : `h${counts.home++}`);
    const building: WorldTownBuilding = { id, kind, ...lot, people: [], ...extra };
    buildings.push(building);
    return building;
  };

  // The places in town first: the world's own (the story's and those added by hand come last, below).
  // Their people work there.
  for (const place of inside) {
    const building = build("place", { placeId: place.id, name: place.name });
    if (!building) break;
    for (const person of people) {
      if (person.placeId !== place.id && person.at !== place.id) continue;
      building.people.push(person.id);
      workOf[person.id] = building.id;
    }
  }
  // The people of a place added by hand work there; its building comes last, below.
  for (const person of people) {
    const where = within.find((place) => place.byHand && (place.id === person.placeId || place.id === person.at));
    if (where) workOf[person.id] = where.id;
  }
  // A church, an inn or a shop the setting names, with the people it names for it: a house of its own, under its name
  // (the owner, 2027-01-02: the pastor of the church, the owner of the tavern).
  const toldAt = new Map<string, ReturnType<typeof worldPeopleTold>>();
  const toldOf = (placeId: string) =>
    toldAt.get(placeId) ?? toldAt.set(placeId, worldPeopleTold(game, placeId)).get(placeId)!;
  for (const group of game.brief.groups) {
    if (!worldGroupHouse(group)) continue;
    const keepers = people.filter(
      (person) =>
        person.group === group.name &&
        !workOf[person.id] &&
        toldOf(person.placeId).some((each) => each.name === person.name && each.group === group.name),
    );
    if (!keepers.length) continue;
    // (what it is, in the kit's word for its kind, furnishes it: a pastor's church is a church, not a workroom)
    const kind = game.kit.groupKinds.find((each) => each.id === group.kind)?.label ?? group.kind;
    const house = build("work", { role: keepers[0]!.role, name: group.name, about: kind });
    if (!house) break;
    for (const person of keepers) {
      house.people.push(person.id);
      workOf[person.id] = house.id;
    }
  }
  // A named person whose trade needs a room of its own gets one where the town has none (the owner, 2027-01-02: a makeshift
  // lab for Haven's Dr. Hong on a campus with no lab): a room of their group's, else of their own, furnished for the trade.
  // (the trade, the room, and the names of a room of that kind the town may have already)
  const rooms: Array<[RegExp, string, RegExp]> = [
    [/^(?:scientist|professor)\b/, "laboratory", /\blab(?:orator(?:y|ies))?s?\b/i],
    [/^(?:medic|nurse|doctor)\b/, "infirmary", /\b(?:infirmar(?:y|ies)|clinics?|hospitals?|med ?bays?)\b/i],
    [/^(?:mechanic|smith)\b/, "workshop", /\b(?:workshops?|garages?|forges?|smith(?:y|ies))\b/i],
    [/^quartermaster\b/, "storeroom", /\b(?:store ?rooms?|armou?r(?:y|ies)|suppl(?:y|ies) (?:room|depot)s?)\b/i],
    [/^radio operator\b/, "radio room", /\bradio\b/i],
    [/^(?:cook|chef)\b/, "mess hall", /\b(?:mess ?halls?|canteens?|cafeterias?|kitchens?|dining halls?)\b/i],
  ];
  for (const person of people) {
    // (a prisoner works no trade: they are kept where they are held)
    if (workOf[person.id] || person.held) continue;
    const told = toldOf(person.placeId).find((each) => each.name === person.name);
    const found = told && rooms.find(([rule]) => rule.test(told.role));
    if (!told || !found) continue;
    const [, room, named] = found;
    // (one the town has already: a place of the world's called so, or the room a fellow member was given)
    const owner = person.group ?? person.name;
    const there =
      buildings.find((each) => each.about === room && each.name?.startsWith(owner)) ??
      buildings.find((each) => each.kind === "place" && named.test(each.name ?? ""));
    const house =
      there ??
      build("work", { role: told.role, name: `${owner}${/s$/i.test(owner) ? "'" : "'s"} ${room}`, about: room });
    if (!house) break;
    house.people.push(person.id);
    workOf[person.id] = house.id;
  }
  // The landmark of a bigger place: where its keepers sit. Members of a group seated here work there.
  if (tier >= 2) {
    const landmark = build("landmark", {});
    if (landmark) {
      for (const person of people) {
        if (!person.group || workOf[person.id] || person.held) continue;
        landmark.people.push(person.id);
        workOf[person.id] = landmark.id;
      }
    }
  }
  // Workplaces for the trades the place is known for.
  const roles = game.kit.people?.roles ?? WORLD_PEOPLE_DEFAULTS.roles;
  const wanted = new Set(settlement.tags);
  for (const role of roles) {
    if (!role.tags?.some((tag) => wanted.has(tag))) continue;
    const workers = people.filter((person) => person.role === role.label && !workOf[person.id]);
    if (workers.length === 0) continue;
    const work = build("work", { role: role.label });
    if (!work) break;
    for (const person of workers) {
      work.people.push(person.id);
      workOf[person.id] = work.id;
    }
  }
  // Homes, a few to each, until the lots run out; then the rest share the homes there are.
  const homes: WorldTownBuilding[] = [];
  // Whoever the world's maker made lives alone or with others of their family name: strangers were told as one household
  // (Sonnet builder playtest, 2027-01-01).
  const households = new Map<string, number>();
  const drawn = people.filter((person) => !person.byHand).length;
  const householdOf = people.map((person, index) => {
    const family = /\s(\S+)$/u.exec(person.name)?.[1] ?? person.id;
    const key = person.byHand ? `made:${family.toLowerCase()}` : `${Math.floor(Math.min(index, drawn) / PER_HOME)}`;
    if (!households.has(key)) households.set(key, households.size);
    return households.get(key)!;
  });
  for (let start = 0; start < households.size; start++) {
    const home = build("home", {});
    if (!home) break;
    homes.push(home);
  }
  people.forEach((person, index) => {
    const home = homes[homes.length ? householdOf[index]! % homes.length : 0];
    if (!home) return;
    home.people.push(person.id);
    homeOf[person.id] = home.id;
  });
  // The townsfolk the story never names: more of the free lots, the bigger the place.
  const open = ordered.filter(({ lot }) => free(lot.x, lot.y, lot.w, lot.h, lot.door)).length;
  for (let left = Math.round(open * FILL[tier]!); left > 0; left--) if (!build("home", {})) break;
  // The places the story added, last, so the town as the world laid it out never moves: each takes the
  // next free lot, or else the home furthest out, one nobody named lives in first.
  for (const place of added) {
    let building = build("place", { placeId: place.id, name: place.name });
    if (!building) {
      const lived = [...buildings].reverse().filter((each) => each.kind === "home");
      // With no homes to give, it stands in place of a part of town the Engine named, whose people join another's (Sonnet
      // builder playtest, 2027-01-01: eight named quarters filled a town, and the quest giver's mill was nowhere).
      const parts = buildings.filter((each) => each.kind === "place" && inside.some(({ id }) => id === each.placeId));
      // (nor is the last home given away: a hospital its maker drew was nowhere in a small town, builder round 14)
      const empty =
        lived.find((each) => each.people.length === 0) ?? (lived.length > 1 ? lived[0] : undefined) ?? parts.at(-1);
      if (!empty) break;
      if (empty.kind === "place") {
        const other = parts.find((each) => each !== empty) ?? buildings.find((each) => each !== empty);
        for (const person of empty.people) if (other) workOf[person] = other.id;
        other?.people.push(...empty.people);
        empty.people = [];
      }
      // In a full town the home furthest out moves in with the others.
      if (empty.people.length) {
        const kin = lived.at(-1)!;
        if (kin === empty) break;
        for (const person of empty.people) homeOf[person] = kin.id;
        kin.people.push(...empty.people);
        empty.people = [];
      }
      building = Object.assign(empty, { id: place.id, kind: "place" as const, placeId: place.id, name: place.name });
    }
    // Its people work in it.
    for (const person of people) {
      if (person.placeId !== place.id && person.at !== place.id) continue;
      building.people.push(person.id);
      workOf[person.id] = building.id;
    }
  }
  // What each building is furnished as, once: the schedule and the rooms both read it.
  for (const building of buildings) {
    const place = building.placeId ? world.places.find((each) => each.id === building.placeId) : undefined;
    if (worldBuildingHasRooms(game, building))
      building.use = worldInteriorUse(building, place?.tags ?? (building.about ? [building.about] : []), place?.note);
    const about = place?.note && worldPlaceIs(place.note);
    if (about) building.about = about;
    if (place?.sells) building.sells = true;
  }
  // Someone whose workplace found no lot is in the square by day.
  for (const [personId, at] of Object.entries(workOf)) {
    if (!buildings.some((building) => building.id === at)) delete workOf[personId];
  }
  // Stalls along the square's edges, for a place known for trade.
  const stalls: WorldTown["stalls"] = [];
  if (settlement.tags.some((tag) => TRADE.test(tag))) {
    for (let x = square.x; x < square.x + square.w; x += 2) {
      stalls.push({ x, y: square.y });
      if (square.h > 2) stalls.push({ x, y: square.y + square.h - 1 });
    }
  }

  // Every lot a building could stand on: in the town and clear of its streets and square.
  const standable = ordered
    .map(({ lot }) => lot)
    .filter((lot) => {
      if (lot.x < 1 || lot.y < 1 || lot.x + lot.w > width - 1 || lot.y + lot.h > height - 1) return false;
      for (let yy = lot.y; yy < lot.y + lot.h; yy++)
        for (let xx = lot.x; xx < lot.x + lot.w; xx++) if (at(xx, yy) !== ".") return false;
      return !setBack || ".p".includes(at(lot.door.x, lot.door.y) ?? "-");
    });
  const deco: NonNullable<WorldTown["deco"]> = [];
  const issues = entry ? layOutByHand(entry, buildings, standable, cells, width, [square, ...stalls], deco) : [];

  return {
    town: {
      settlementId,
      width,
      height,
      ground: cells.join(""),
      square,
      buildings,
      homeOf,
      workOf,
      people,
      stalls,
      lots: standable.map(({ x, y, w, h, door }) => ({ x, y, w, h, door: { ...door } })),
      ...(deco.length ? { deco } : {}),
    },
    issues,
  };
}

/**
 * A town's hand layout applied to it as laid out: each move in turn (a building to a free lot, or the
 * two swapped when another stands on it; a building may move again later), then the buildings placed
 * anywhere free (a placed building's move is dropped), then the painted ground, sparing
 * every building and the cell before its door (which may be paved: street, square or path), the middle of
 * the square (its well, where walks to it end) and the market's stalls, then the decorations. What does not
 * fit is skipped, and said. A layout using placements, ground kinds or decorations must also leave
 * every door reachable from the square. Places count from 1.
 */
function layOutByHand(
  entry: WorldTownEdit,
  buildings: WorldTownBuilding[],
  lots: WorldTownLot[],
  cells: string[],
  width: number,
  [square, ...stalls]: [WorldTown["square"], ...WorldTown["stalls"]],
  deco: NonNullable<WorldTown["deco"]>,
): string[] {
  const issues: string[] = [];
  const height = cells.length / width;
  const overlaps = (a: WorldTownLot, b: WorldTownLot) =>
    a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const where = (x: number, y: number) => `column ${x + 1}, row ${y + 1}`;
  const nameOf = (building: WorldTownBuilding) => building.name ?? building.id;
  const placed = new Set((entry.place ?? []).map((each) => each.building));
  const moved = new Set<WorldTownBuilding>();
  for (const move of entry.moves ?? []) {
    if (placed.has(move.building)) continue;
    const building = buildings.find((each) => each.id === move.building);
    if (!building) {
      issues.push(`no building "${move.building}" in town.`);
      continue;
    }
    const lot = lots.find((each) => each.x === move.x && each.y === move.y && each.w === move.w);
    if (!lot) {
      issues.push(`no lot ${move.w} wide at ${where(move.x, move.y)}.`);
      continue;
    }
    const there = buildings.find((each) => each !== building && overlaps(each, lot));
    if (there && !(there.x === lot.x && there.y === lot.y && there.w === lot.w && there.h === lot.h)) {
      issues.push(`the lot at ${where(lot.x, lot.y)} is partly covered by "${nameOf(there)}".`);
      continue;
    }
    // a building never stands on another's door, nor has its own door under another's roof (lots of different widths overlap)
    const others = buildings.filter((each) => each !== building && each !== there);
    const cell = (x: number, y: number) => ({ x, y, w: 1, h: 1 }) as WorldTownLot;
    if (
      others.some(
        (each) => overlaps(lot, cell(each.door.x, each.door.y)) || overlaps(each, cell(lot.door.x, lot.door.y)),
      )
    ) {
      issues.push(`the lot at ${where(lot.x, lot.y)} would block a door.`);
      continue;
    }
    const from = { x: building.x, y: building.y, w: building.w, h: building.h, door: { ...building.door } };
    Object.assign(building, { x: lot.x, y: lot.y, w: lot.w, h: lot.h, door: { ...lot.door } });
    if (there) Object.assign(there, from);
    moved.add(building);
    if (there) moved.add(there);
  }
  // A lot a cell back from its street (generator 3) gets its path when a building moves onto it: laid once every move is
  // made, so a path never lies where a later move put a roof (one lot's door cell can be inside a wider lot beside it).
  for (const building of moved) {
    const at = building.door.y * width + building.door.x;
    if (cells[at] === ".") cells[at] = "p";
  }
  // Buildings placed anywhere free
  const middle = { x: square.x + Math.floor(square.w / 2), y: square.y + Math.floor(square.h / 2) };
  const isStall = (x: number, y: number) => stalls.some((stall) => stall.x === x && stall.y === y);
  const seenPlace = new Set<string>();
  for (const spot of entry.place ?? []) {
    const building = buildings.find((each) => each.id === spot.building);
    if (!building) {
      issues.push(`no building "${spot.building}" in town (the town has changed since it was placed).`);
      continue;
    }
    if (seenPlace.has(building.id)) {
      issues.push(`"${nameOf(building)}" is placed twice.`);
      continue;
    }
    seenPlace.add(building.id);
    const [w, h] = [building.w, building.h];
    const at = { x: spot.x, y: spot.y, w, h, door: worldTownDoorCell(spot.x, spot.y, w, h, spot.door ?? "s") };
    // A building stands a cell in from the town's edge, on open ground, clear of the square's middle, the
    // stalls, other buildings and every door; its own door opens inside the town, under no building.
    let problem = "";
    if (at.x < 1 || at.y < 1 || at.x + w > width - 1 || at.y + h > height - 1) problem = "it reaches the town's edge";
    for (let yy = at.y; !problem && yy < at.y + h; yy++)
      for (let xx = at.x; !problem && xx < at.x + w; xx++) {
        if (cells[yy * width + xx] !== ".") problem = `it is on the street or square at ${where(xx, yy)}`;
        else if ((xx === middle.x && yy === middle.y) || isStall(xx, yy))
          problem = `it is on the square at ${where(xx, yy)}`;
      }
    const others = buildings.filter((each) => each !== building);
    const under = !problem && others.find((each) => overlaps(each, at));
    if (under) problem = `it overlaps "${nameOf(under)}"`;
    const blocking =
      !problem &&
      others.find(
        (each) => each.door.x >= at.x && each.door.x < at.x + w && each.door.y >= at.y && each.door.y < at.y + h,
      );
    if (blocking) problem = `it blocks the door of "${nameOf(blocking)}"`;
    const doorUnder = !problem && others.find((each) => overlaps(each, { ...at.door, w: 1, h: 1, door: at.door }));
    if (doorUnder) problem = `its door opens into "${nameOf(doorUnder)}"`;
    if (problem) {
      issues.push(`"${nameOf(building)}" can't be placed at ${where(spot.x, spot.y)}: ${problem}.`);
      continue;
    }
    Object.assign(building, at);
  }
  // The painted ground
  const ground = entry.ground;
  if (ground) {
    if (ground.length !== cells.length) {
      issues.push(
        `the painted ground has ${ground.length} cell${ground.length === 1 ? "" : "s"}; the town has ${cells.length}.`,
      );
      return issues;
    }
    const kept = new Set<number>();
    const doors = new Set<number>();
    for (const building of buildings) {
      for (let yy = building.y; yy < building.y + building.h; yy++)
        for (let xx = building.x; xx < building.x + building.w; xx++) kept.add(yy * width + xx);
      doors.add(building.door.y * width + building.door.x);
    }
    kept.add(middle.y * width + middle.x);
    for (const stall of stalls) kept.add(stall.y * width + stall.x);
    for (let cell = 0; cell < cells.length; cell++) {
      const painted = ground[cell]!;
      if (painted === ".") continue;
      // A door's cell may be paved (street, square or path), and nothing else.
      if (kept.has(cell) || (doors.has(cell) && !"sqp".includes(painted))) {
        if (!issues.some((issue) => issue.startsWith("a building, the street before a door")))
          issues.push(
            `a building, the street before a door, the middle of the square or a stall is painted over at ${where(cell % width, Math.floor(cell / width))}.`,
          );
        continue;
      }
      cells[cell] = painted;
    }
    // A bridge crosses water: water on both sides of it, left and right or above and below.
    const water = (x: number, y: number) => x >= 0 && y >= 0 && x < width && y < height && cells[y * width + x] === "~";
    for (let cell = 0; cell < cells.length; cell++) {
      if (cells[cell] !== "b") continue;
      const [x, y] = [cell % width, Math.floor(cell / width)];
      if (!((water(x - 1, y) && water(x + 1, y)) || (water(x, y - 1) && water(x, y + 1))))
        issues.push(`the bridge at ${where(x, y)} crosses no water.`);
    }
  }
  // Decorations, drawn only
  const decoCells = new Set<number>();
  for (const each of entry.deco ?? []) {
    const cell = each.y * width + each.x;
    const onBuilding = buildings.some(
      (building) =>
        (each.x >= building.x &&
          each.x < building.x + building.w &&
          each.y >= building.y &&
          each.y < building.y + building.h) ||
        (building.door.x === each.x && building.door.y === each.y),
    );
    if (each.x >= width || each.y >= height)
      issues.push(`a decoration at ${where(each.x, each.y)} is outside the town.`);
    else if (onBuilding)
      issues.push(`a decoration at ${where(each.x, each.y)} is on a building or in front of its door.`);
    else if (each.x === middle.x && each.y === middle.y) issues.push(`a decoration is on the middle of the square.`);
    else if (isStall(each.x, each.y)) issues.push(`a decoration at ${where(each.x, each.y)} is on a market stall.`);
    else if (decoCells.has(cell)) issues.push(`two decorations share ${where(each.x, each.y)}.`);
    else {
      decoCells.add(cell);
      deco.push({ tile: each.tile, x: each.x, y: each.y });
    }
  }
  // Every door reachable from the square
  const free = entry.place?.length || entry.deco?.length || /[fp~bh]/.test(entry.ground ?? "");
  if (free) {
    const reached = worldTownReach({ width, height, ground: cells.join(""), buildings, stalls, square });
    for (const building of buildings)
      if (!reached.has(building.door.y * width + building.door.x))
        issues.push(`the door of "${nameOf(building)}" can't be reached from the square.`);
  }
  return issues;
}

/** The cell before a building's door, for a door on its south side (under its second column, as on the
 *  laid-out lots) or on its west or east side (beside its second row from the bottom). */
export function worldTownDoorCell(
  x: number,
  y: number,
  w: number,
  h: number,
  side: (typeof WORLD_TOWN_DOOR_SIDES)[number],
): { x: number; y: number } {
  if (side === "w") return { x: x - 1, y: y + h - 2 };
  if (side === "e") return { x: x + w, y: y + h - 2 };
  return { x: x + Math.min(1, w - 1), y: y + h };
}

/** The cells a walk reaches from the middle of the square, four ways (and corner to corner along a slanting
 *  bridge), over walkable ground (WORLD_TOWN_WALKABLE: open ground, street, square, kept clear, field, path,
 *  bridge), never through a building or a stall; each door's cell counts as reached when a walk gets to it. */
export function worldTownReach(
  town: Pick<WorldTown, "width" | "height" | "ground" | "buildings" | "stalls" | "square">,
): Set<number> {
  const { width, height } = town;
  const blocked = new Set<number>();
  for (const building of town.buildings)
    for (let y = building.y; y < building.y + building.h; y++)
      for (let x = building.x; x < building.x + building.w; x++) blocked.add(y * width + x);
  for (const stall of town.stalls) blocked.add(stall.y * width + stall.x);
  const start = (town.square.y + Math.floor(town.square.h / 2)) * width + town.square.x + Math.floor(town.square.w / 2);
  const reached = new Set<number>([start]);
  const queue = [start];
  while (queue.length) {
    const cell = queue.shift()!;
    const [x, y] = [cell % width, Math.floor(cell / width)];
    // A bridge slanting across the water (its cells meeting at a corner, neither cell between a bridge) is
    // walked corner to corner, as it is drawn.
    const bridgeAt = (bx: number, by: number) =>
      bx >= 0 && by >= 0 && bx < width && by < height && town.ground[by * width + bx] === "b";
    const slants =
      town.ground[cell] === "b"
        ? (
            [
              [1, -1],
              [1, 1],
              [-1, 1],
              [-1, -1],
            ] as const
          )
            .filter(([dx, dy]) => bridgeAt(x + dx, y + dy) && !bridgeAt(x + dx, y) && !bridgeAt(x, y + dy))
            .map(([dx, dy]) => [x + dx, y + dy] as const)
        : [];
    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1], ...slants] as const) {
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const next = ny * width + nx;
      if (reached.has(next) || blocked.has(next) || !WORLD_TOWN_WALKABLE.includes(town.ground[next]!)) continue;
      reached.add(next);
      queue.push(next);
    }
  }
  return reached;
}

/** A town's taverns, worked out once a town (the schedule asks for every person, every hour). */
const usesOfTown = new WeakMap<WorldTown, { taverns: Set<string>; firstTavern: string | null }>();
function townUses(town: WorldTown) {
  let found = usesOfTown.get(town);
  if (!found) {
    // A building's own use. A town from an older snapshot has none at all, so its trades and names say; in a newer town a building with none is a part of town, never a tavern.
    const legacy = !town.buildings.some((building) => building.use !== undefined);
    const taverns = town.buildings
      .filter(
        (building) => building.kind !== "home" && (legacy ? worldInteriorUse(building) : building.use) === "tavern",
      )
      .map((building) => building.id);
    found = { taverns: new Set(taverns), firstTavern: taverns[0] ?? null };
    usesOfTown.set(town, found);
  }
  return found;
}

/** A steady number for who someone is, so the same person keeps the same habits. */
const habit = (personId: string) => [...personId].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

/** Every seventh day of the game nobody but a tavern's people works. */
export const worldTownRestDay = (day: number | undefined) => day !== undefined && day > 0 && day % 7 === 0;

/** What a person's told day says of their hours (the owner, 2027-01-02: a character's description in the lore should shape
 *  their schedule): read from the habits the setting gives them, and from their told looks where those say it. */
export interface WorldHabits {
  /** They work nights: at work from 20 until 6, asleep until 14. */
  night?: true;
  /** They never leave their post (or live there): found at work at every hour. */
  stays?: true;
  /** Up by 5 (an early riser), or not before 11 (sleeps late); out until 1 (a night owl). */
  early?: true;
  late?: true;
  owl?: true;
  /** Keeps to themselves: meals and evenings at home, never idling on the square. */
  recluse?: true;
  /** Where their mornings (6-7) and evenings go: a building id, or a kind the town resolves. */
  morning?: string;
  evening?: string;
}

const PLACE_WORDS: Array<[RegExp, "tavern" | "worship" | "home" | "square" | "work"]> = [
  [
    /\b(?:taverns?|inns?|bars?|pubs?|saloons?|cantinas?|ale ?houses?|public houses?|taprooms?|drinks?|drinking|drunk(?:ard)?|ale|beer|wine|sake|soju|mead)\b/,
    "tavern",
  ],
  [
    /\b(?:church|temple|chapel|shrine|mosque|cathedral|prays?|praying|prayers?|mass|vespers|vigil|worship)\b/,
    "worship",
  ],
  [/\b(?:home|family|house|hearth|wife|husband|children)\b/, "home"],
  [/\b(?:square|market|plaza|streets?)\b/, "square"],
  [/\b(?:works? late|stays? late|at (?:the|his|her|their) (?:desk|forge|bench|post|shop|counter))\b/, "work"],
];

/** Read a told day into hours. Kinds of place ("tavern", "worship") stay words until the town resolves them; a building the
 *  words name ("drinks at the Rusty Anchor") is found by its name. */
export function worldHabitsOf(
  text: string,
  buildings: ReadonlyArray<{ id: string; name?: string }> = [],
): WorldHabits | undefined {
  const words = text.toLowerCase();
  if (!words.trim()) return undefined;
  const habits: WorldHabits = {};
  if (
    /\b(?:works? (?:the )?nights?|night (?:shift|watch(?:man)?)|graveyard shift|nocturnal|keeps? (?:the )?night)\b/.test(
      words,
    )
  )
    habits.night = true;
  if (
    /\b(?:never|rarely|seldom) (?:leaves?|strays? from|steps? out of)\b|\b(?:usually|always|mostly|often) (?:stuck|kept|confined|stays?) (?:inside|in|at|within)\b|\bnot allowed to leave\b|\b(?:confined to|imprisoned in|held prisoner|kept prisoner)\b|\b(?:lives|sleeps) (?:in|at|above|behind|over) (?:the|his|her|their) (?:back room|church|temple|chapel|shrine|inn|tavern|bar|pub|saloon|shop|store|forge|smithy|workshop|office|station|clinic|lab|infirmary)\b/.test(
      words,
    )
  )
    habits.stays = true;
  if (
    /\b(?:early riser|rises? (?:before|at|with) (?:dawn|first light|the sun)|up (?:before|at|with) (?:dawn|first light|the sun)|wakes? (?:before|at) dawn)\b/.test(
      words,
    )
  )
    habits.early = true;
  if (/\b(?:late riser|sleeps? (?:late|in|till noon|until noon|past noon)|never up before noon)\b/.test(words))
    habits.late = true;
  if (
    /\b(?:night owl|stays? up late|up (?:late|all night)|out (?:late|all night)|till (?:dawn|the small hours)|carous\w*)\b/.test(
      words,
    )
  )
    habits.owl = true;
  if (
    /\b(?:recluse|reclusive|hermit|homebody|shut-in|keeps? to (?:him|her|them)sel(?:f|ves)|stays? (?:at )?home|seldom seen)\b/.test(
      words,
    )
  )
    habits.recluse = true;
  // Each clause says where a time of day goes: "prays at dawn", "every evening at the Goose", "drinks most nights".
  const placeIn = (clause: string) => {
    const named = buildings.find(
      (building) => building.name && clause.includes(building.name.toLowerCase().replace(/^the /, "")),
    );
    return named?.id ?? PLACE_WORDS.find(([rule]) => rule.test(clause))?.[1];
  };
  for (const clause of words.split(/[.;,]|\band\b|\bbut\b/)) {
    if (/\b(?:dawn|mornings?|sunrise|first light|matins|before work|daily|every day)\b/.test(clause)) {
      const at = placeIn(clause);
      if (at && at !== "home") habits.morning ??= at;
    }
    if (
      /\b(?:evenings?|nights?|nightly|dusk|sundown|sunset|after work|after dark|vespers)\b/.test(clause) ||
      /\bdrunk(?:ard)?|heavy drinker|regular at\b/.test(clause)
    ) {
      const at = placeIn(clause);
      if (at) habits.evening ??= at;
    }
  }
  // (a drunk told no hours drinks in the evening; one who stays in spends it at home)
  if (!habits.evening && /\b(?:drunk(?:ard)?|heavy drinker|drinks? (?:heavily|too much|hard))\b/.test(words))
    habits.evening = "tavern";
  if (!habits.evening && habits.recluse) habits.evening = "home";
  return Object.keys(habits).length ? habits : undefined;
}

/** A town person's told day, read once a person. */
const habitsOfPerson = new WeakMap<WorldPerson, WorldHabits | null>();
function habitsIn(town: WorldTown, person: WorldPerson | undefined): WorldHabits | undefined {
  if (!person?.habits && !person?.look && !person?.held) return undefined;
  let found = habitsOfPerson.get(person);
  if (found === undefined) {
    // (a prisoner stays where they are held)
    found = worldHabitsOf([person.habits, person.look].filter(Boolean).join(". "), town.buildings) ?? null;
    if (person.held) found = { ...found, stays: true };
    habitsOfPerson.set(person, found);
  }
  return found ?? undefined;
}

/** Where a told day puts someone at an hour, where it says anything for that hour. */
function whereByHabit(town: WorldTown, person: WorldPerson, hour: number, day: number | undefined): string | undefined {
  const habits = habitsIn(town, person);
  if (!habits) return undefined;
  const { taverns, firstTavern } = townUses(town);
  const work = town.workOf[person.id];
  const home = town.homeOf[person.id];
  const resolve = (at: string | undefined) => {
    if (!at) return undefined;
    if (at === "tavern") return firstTavern ?? undefined;
    if (at === "worship") return town.buildings.find((building) => building.use === "worship")?.id;
    if (at === "home") return home;
    if (at === "work") return work;
    return at; // "square", or a building the words named
  };
  if (habits.stays) return work ?? home ?? "square";
  const keeps = work && taverns.has(work);
  if (habits.night) {
    if (hour >= 20 || hour < 6) return work ?? "square";
    if (hour < 14) return home ?? "square";
    return habits.recluse ? (home ?? "square") : (resolve(habits.evening) ?? "square");
  }
  const up = habits.early ? 5 : habits.late ? 11 : 7;
  // (a night owl is out until one; everyone else is home by nine)
  const out = habits.owl ? hour >= 18 || hour < 1 : hour >= 18 && hour < 21;
  // (one who goes out at dawn is up for it)
  if (hour >= 6 && hour < 7 && habits.morning && !habits.late) return resolve(habits.morning) ?? undefined;
  const asleep = !out && (hour >= 21 || hour < up);
  if (asleep) return keeps && hour >= 11 ? work : (home ?? "square");
  if (habits.early && hour < 7) return resolve(habits.morning) ?? work ?? home ?? "square";
  if (keeps) return undefined; // a tavern's people keep it from 11 as anyone's do
  if (out)
    return resolve(habits.evening) ?? (habits.owl && (hour >= 21 || hour < 1) ? (firstTavern ?? "square") : undefined);
  // By day: a recluse works as anyone does, but eats and rests at home, never on the square.
  const working = work && !worldTownRestDay(day) && !(hour >= 12 && hour < 13);
  if (habits.recluse) return working ? work : (home ?? work ?? "square");
  if (habits.late && hour < 12) return work && !worldTownRestDay(day) ? work : (home ?? "square");
  return undefined;
}

/** Where a person is at an hour: at work by day (07-18) but for the midday meal, taken at home, at a
 *  tavern or where they work; at dusk (18-21) in the square, at a tavern or home, a third of the town
 *  each (by who they are, so the same person each evening); home at night. Someone with no workplace
 *  is in the square in the morning and late afternoon and home between. A tavern's people keep it from
 *  11 until midnight. On a rest day (`day`) the others' work waits. A building id, or "square". The 3D
 *  town's crowd keeps the same hours (the client's hd2d/rounds.js). */
export function worldTownWhere(town: WorldTown, personId: string, hour: number, day?: number): string {
  const { taverns, firstTavern } = townUses(town);
  const workId = town.workOf[personId];
  const home = town.homeOf[personId];
  // (a day the setting tells, as the lore's people have, comes first)
  const person = town.people.find((each) => each.id === personId);
  const told = person && !person.byHand ? whereByHabit(town, person, hour, day) : undefined;
  if (told) return told;
  if (workId && taverns.has(workId)) return hour >= 11 ? workId : (home ?? "square");
  // Whoever the world's maker made stands where the town shows them, at any hour: in the place they were given, else at
  // home (Sonnet builder playtest, 2027-01-01: told in the square, they were found in their rooms).
  if (person?.byHand) return workId ?? home ?? "square";
  const third = habit(personId) % 3;
  if (hour >= 7 && hour < 18) {
    const eating = hour >= 12 && hour < 13;
    if (eating && third === 1 && firstTavern) return firstTavern;
    if (eating && third === 2 && home) return home;
    if (workId && !worldTownRestDay(day)) return workId;
    return (eating || (hour >= 13 && hour < 15)) && home ? home : "square";
  }
  if (hour >= 18 && hour < 21) {
    if (third === 1 && firstTavern) return firstTavern;
    if (third === 2 && home) return home;
    return "square";
  }
  return home ?? "square";
}

/** What the Game Master is told of a town's day at this hour: what its people are at, and where the
 *  ones it has names for are, so nobody is found at the forge at midnight. */
export function worldTownHoursText(
  town: WorldTown,
  hour: number,
  day?: number,
  /** Who travels with the party: they are where the party is. */
  party: readonly string[] = [],
): string {
  const along = new Set(party.map((name) => name.trim().toLowerCase()));
  const h = ((hour % 24) + 24) % 24;
  const doing =
    h < 6
      ? "the town sleeps; only a night watch is about"
      : h < 8
        ? "people get up, eat and open up for the day"
        : h >= 12 && h < 13
          ? "people stop for the midday meal"
          : h < 18
            ? worldTownRestDay(day)
              ? "a rest day: most work waits, and people visit, stroll and worship"
              : "people are at their work, and those without are out for their errands"
            : h < 21
              ? "work is over; people are out for the evening, at a tavern or home with their families"
              : "most have gone home; the taverns keep open until midnight";
  const named = town.people
    .filter((person) => person.named && !along.has(person.name.trim().toLowerCase()))
    .slice(0, 12)
    .map((person) => `${person.name}: ${spotWords(town, worldTownWhere(town, person.id, h, day))}`);
  return `At this hour ${doing}.${named.length ? ` Where people are now, unless the story has them elsewhere: ${named.join("; ")}.` : ""}`;
}

// A visit in town, told on the next turn

/** Town cells walked in a game minute. */
export const WORLD_TOWN_CELLS_PER_MINUTE = 4;

/** The most walked cells a walk keeps for the story's step events: the latest, when a turn walks more. */
export const WORLD_WALK_STEPS_MAX = 2000;

/** The furthest cell across or down a 3D town, city maps side by side. */
export const WORLD_TOWN_SPOT_MAX = 4095;

/** The most places a visit remembers on the way. */
export const WORLD_TOWN_PAST_MAX = 8;
export const worldTownVisitSchema = z
  .object({
    id: z.string().min(1).max(64),
    settlementId: z.string().min(1).max(16),
    /** A building's id, or "square". */
    to: z.string().min(1).max(16),
    minutes: z
      .number()
      .int()
      .min(0)
      .max(24 * 60),
    /** The story's spots the walks came to, in cells of the whole 3D town, for its step events. */
    steps: z
      .array(
        z
          .object({
            x: z.number().int().min(0).max(WORLD_TOWN_SPOT_MAX),
            y: z.number().int().min(0).max(WORLD_TOWN_SPOT_MAX),
          })
          .strict(),
      )
      .max(WORLD_WALK_STEPS_MAX)
      .optional(),
    /** The buildings the party went into before this one since the last turn told, in order. */
    past: z.array(z.string().min(1).max(16)).max(WORLD_TOWN_PAST_MAX).optional(),
    /** HD-2D towns (fork): a visit to a building the world never named ("spot"), in the client's words; in a named
     *  building, whom the party went up to there. */
    label: z.string().min(1).max(120).optional(),
    /** The last leg went by the city's elevated railway, from that station to the spot (the label). */
    rode: z.lazy(() => worldTownRideSchema).optional(),
  })
  .strict();
export type WorldTownVisit = z.infer<typeof worldTownVisitSchema>;
/** A ride on a city's elevated railway (fork): its line, the station boarded at, and the minutes waited and ridden. */
export const worldTownRideSchema = z
  .object({
    line: z.string().trim().min(1).max(80),
    from: z.string().trim().min(1).max(80),
    minutes: z.number().int().min(1).max(180),
  })
  .strict();
export type WorldTownRide = z.infer<typeof worldTownRideSchema>;

/** Where in town the party stands: a building's id or "square", in one settlement. */
export const worldTownSpotSchema = z
  .object({ settlementId: z.string().min(1).max(16), at: z.string().min(1).max(16) })
  .strict();
export type WorldTownSpot = z.infer<typeof worldTownSpotSchema>;

export function worldTownVisitFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
): WorldTownVisit | null {
  const parsed = worldTownVisitSchema.safeParse(metadata?.gameTownVisit);
  return parsed.success ? parsed.data : null;
}
export function worldTownSpotFromMetadata(metadata: Record<string, unknown> | null | undefined): WorldTownSpot | null {
  const parsed = worldTownSpotSchema.safeParse(metadata?.gameTownSpot);
  return parsed.success ? parsed.data : null;
}

/** The street cell a spot is entered from: a building's door, or the middle of the square. */
export function worldTownDoor(town: WorldTown, at: string): { x: number; y: number } | null {
  if (at === "square") {
    return { x: town.square.x + Math.floor(town.square.w / 2), y: town.square.y + Math.floor(town.square.h / 2) };
  }
  return town.buildings.find((building) => building.id === at)?.door ?? null;
}

/** Ground a walk across town takes first: streets, the square, ground kept clear, and paths and bridges. */
const TOWN_WALK_FIRST = new Set(["s", "q", "o", "p", "b"]);
/** Ground walked only when there is no way on the first: the rest of what the hand layout's checks call
 *  walkable (`WORLD_TOWN_WALKABLE`: open ground and fields too). Trees, wells, water, hedges and anything
 *  unknown block. */
const TOWN_WALK_ANY = new Set(WORLD_TOWN_WALKABLE);

/** The cells a building stands on, which no walk crosses. (A stall is walked past: one can stand on
 *  the mouth of a street leaving the square.) */
const standingOfTown = new WeakMap<WorldTown, Set<number>>();
function townStanding(town: WorldTown): Set<number> {
  let found = standingOfTown.get(town);
  if (!found) {
    found = new Set<number>();
    for (const building of town.buildings)
      for (let y = building.y; y < building.y + building.h; y++)
        for (let x = building.x; x < building.x + building.w; x++) found.add(y * town.width + x);
    standingOfTown.set(town, found);
  }
  return found;
}

function townPathOn(
  town: WorldTown,
  start: { x: number; y: number },
  goal: { x: number; y: number },
  walkable: (ground: string) => boolean,
): Array<{ x: number; y: number }> | null {
  const { width, height } = town;
  const standing = townStanding(town);
  const [from, to] = [start.y * width + start.x, goal.y * width + goal.x];
  // The two ends are walked whatever is painted there: a door, the square's middle.
  const open = (cell: number) => cell === to || (!standing.has(cell) && walkable(town.ground[cell] ?? ""));
  const prev = new Map<number, number>([[from, from]]);
  const queue = [from];
  for (let head = 0; head < queue.length; head++) {
    const cell = queue[head]!;
    if (cell === to) break;
    const [x, y] = [cell % width, Math.floor(cell / width)];
    // A bridge slanting across the water (its cells meeting at a corner, neither cell between a bridge) is
    // walked corner to corner, as it is drawn.
    const bridgeAt = (bx: number, by: number) =>
      bx >= 0 && by >= 0 && bx < width && by < height && town.ground[by * width + bx] === "b";
    const slants =
      town.ground[cell] === "b"
        ? (
            [
              [1, -1],
              [1, 1],
              [-1, 1],
              [-1, -1],
            ] as const
          )
            .filter(([dx, dy]) => bridgeAt(x + dx, y + dy) && !bridgeAt(x + dx, y) && !bridgeAt(x, y + dy))
            .map(([dx, dy]) => [x + dx, y + dy] as const)
        : [];
    for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1], ...slants] as const) {
      if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
      const next = ny * width + nx;
      if (prev.has(next) || !open(next)) continue;
      prev.set(next, cell);
      queue.push(next);
    }
  }
  if (!prev.has(to)) return null;
  const path: Array<{ x: number; y: number }> = [];
  for (let cell = to; cell !== from; cell = prev.get(cell)!)
    path.unshift({ x: cell % width, y: Math.floor(cell / width) });
  return path;
}

/** The way a walk across town takes, from one spot's door to another's, as the cells after the start: the shortest four-way way on streets, the square and paths, else across open
 *  ground too, never through a building, a tree, a well, water or a hedge. With no way at all (a
 *  hand layout boxed a door in) the old way: along the street the party is on, then the one it turns
 *  into. Null for a spot not in the town; empty when the two are the same. */
export function worldTownPath(town: WorldTown, from: string, to: string): Array<{ x: number; y: number }> | null {
  const [a, b] = [worldTownDoor(town, from), worldTownDoor(town, to)];
  if (!a || !b) return null;
  if (a.x === b.x && a.y === b.y) return [];
  const found =
    townPathOn(town, a, b, (ground) => TOWN_WALK_FIRST.has(ground)) ??
    townPathOn(town, a, b, (ground) => TOWN_WALK_ANY.has(ground));
  if (found) return found;
  const path: Array<{ x: number; y: number }> = [];
  for (let x = a.x; x !== b.x;) path.push({ x: (x += Math.sign(b.x - a.x)), y: a.y });
  for (let y = a.y; y !== b.y;) path.push({ x: b.x, y: (y += Math.sign(b.y - a.y)) });
  return path;
}

/** The minutes a walk across town takes, from one spot to another (at least one): its way's cells. */
export function worldTownMinutes(town: WorldTown, from: string, to: string): number {
  const path = worldTownPath(town, from, to);
  if (!path) return 1;
  return Math.max(1, Math.round(path.length / WORLD_TOWN_CELLS_PER_MINUTE));
}

/** The people at a spot at an hour. */
export function worldTownPeopleAt(town: WorldTown, at: string, hour: number, day?: number): WorldPerson[] {
  return town.people.filter((person) => worldTownWhere(town, person.id, hour, day) === at);
}

/** HD-2D towns (fork): a visit to a building the world never named, told by the client's words. */
export const WORLD_TOWN_SPOT = "spot";
/** HD-2D town cells walked in a game minute (a 3D town cell is smaller than a 2D town's). */
export const WORLD_TOWN_HD2D_CELLS_PER_MINUTE = 16;

/** What the Game Master is told of a spot in words: a named place, a trade's workplace, the seat of
 *  the place's keepers, a home (and whose), or the square. */
function spotWords(town: WorldTown, at: string): string {
  if (at === "square") return "the square";
  const building = town.buildings.find((each) => each.id === at);
  if (!building) return "the square";
  if (building.name) return building.name;
  if (building.kind === "landmark") return "the hall of the group that controls this place";
  if (building.kind === "work") return `the ${building.role ?? "workshop"}'s workplace`;
  const residents = building.people
    .map((id) => town.people.find((person) => person.id === id))
    .filter((person): person is WorldPerson => Boolean(person?.named));
  const names = residents.map((person) => person.name);
  const last = names.pop();
  return last ? `the home of ${names.length ? `${names.join(", ")} and ${last}` : last}` : "a home";
}

/** What the Game Master is told of the visit its turn tells, with what is inside (in words, from
 *  `worldInteriorWords`) and who is there at the hour. */
export function worldTownVisitText(
  game: GameWorld,
  town: WorldTown,
  visit: WorldTownVisit,
  hour: number,
  inside?: string,
  day?: number,
): string {
  const settlement = game.world.places.find((place) => place.id === town.settlementId);
  const there = worldTownPeopleAt(town, visit.to, hour, day)
    .filter((person) => person.named)
    .slice(0, 6)
    .map((person) => `${person.name} (${person.role})`);
  const to = visit.to === WORLD_TOWN_SPOT && visit.label ? visit.label : spotWords(town, visit.to);
  const went = visit.rode
    ? `taken the ${visit.rode.line} from ${visit.rode.from} to ${to} (about ${visit.rode.minutes} minutes waiting and riding; if the line charges a fare, the party pays it)`
    : `walked to ${to}${visit.to !== WORLD_TOWN_SPOT && visit.label ? `, and up to ${visit.label}` : ""}`;
  // Gone into and left again without a word from the story: it is told too, or what waited there is lost.
  const past = (visit.past ?? []).filter((at) => at !== visit.to).map((at) => spotWords(town, at));
  return `In ${settlement?.name ?? "town"}, the party has ${past.length ? `looked in at ${past.join(", then ")}, then ` : ""}${went}.${
    inside ? ` ${inside}` : ""
  }${there.length ? ` There now: ${there.join(", ")}.` : ""} The Engine has already counted that time. Describe what the party finds there.`;
}

/** The place tag a visit to a named place carries, so the place in force is that place. */
export function worldTownVisitTags(town: WorldTown, visit: WorldTownVisit): string {
  const named = [...(visit.past ?? []), visit.to].flatMap((at) => {
    const building = town.buildings.find((each) => each.id === at);
    return building?.placeId && building.name ? [building.name] : [];
  });
  return named.map((name) => `[place: name="${name}"]`).join("");
}
