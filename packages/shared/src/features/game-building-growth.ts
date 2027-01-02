// Bigger buildings (the owner, 2027-01-01: a business needs more space as it grows; the land it stands on limits how far
// it spreads, but a basement or upper floors can be added). A company building stands on a plot measured in bays (one
// cell of the 3D town). It grows outward a row of bays at a time until it fills the plot's buildable part, then up a
// storey at a time to the setting's limit, and down by basements where the ground allows. Each new bay is given to a
// room when it is built: seats, beds, store, workshop room, or (below ground) a cellar. Numbers are first-pass calls.
import { buildingLayoutLamps, type BuildingLayout } from "./building-layout.js";

type Building = "home" | "stall" | "storefront" | "workshop" | "warehouse" | "field";

export const COMPANY_ROOMS = ["seats", "beds", "store", "workshop", "cellar"] as const;
export type CompanyRoom = (typeof COMPANY_ROOMS)[number];
export const COMPANY_GROWTH_WORKS = ["extend", "floor", "basement", "plot"] as const;
export type CompanyGrowthWork = (typeof COMPANY_GROWTH_WORKS)[number];

/** How a building stands: its plot and footprint in bays, storeys above ground, basements, and its added rooms. */
export interface CompanyBuildingShape {
  plot: { w: number; d: number };
  size: { w: number; d: number };
  storeys: number;
  basements: number;
  /** Bays built since the company took it, by the room they were given to. */
  rooms: Partial<Record<CompanyRoom, number>>;
}
/** Building work under way: what, the room it is for, and the day it is done. */
export interface CompanyBuildingWork {
  work: CompanyGrowthWork;
  room?: CompanyRoom;
  until: number;
}

/** The footprint a building comes with (the same sizes its price is worked out from), and the plot around it. */
const SIZE: Readonly<Record<Building, number>> = {
  home: 3,
  stall: 1,
  storefront: 2,
  workshop: 3,
  warehouse: 5,
  field: 4,
};
export function companyBuildingShape(b: {
  kind: Building;
  shape?: Partial<CompanyBuildingShape>;
}): CompanyBuildingShape {
  const side = SIZE[b.kind];
  return {
    // a yard behind, and room for a row of bays along one side
    plot: b.shape?.plot ?? { w: side + 1, d: side + 2 },
    size: b.shape?.size ?? { w: side, d: side },
    storeys: b.shape?.storeys ?? (b.kind === "stall" || b.kind === "field" ? 0 : 1),
    basements: b.shape?.basements ?? 0,
    rooms: b.shape?.rooms ?? {},
  };
}

/** Storeys a building may rise to, by the setting's family and the settlement's size (0 village, 1 town, 2+ city). */
const STOREYS: Readonly<Record<string, readonly [number, number, number]>> = {
  fantasy: [2, 3, 4],
  wuxia: [2, 2, 3],
  jazz_age: [2, 4, 8],
  modern: [2, 4, 12],
  wasteland: [1, 2, 3],
  scifi: [2, 4, 8],
  // a kit's own words (worldKitWordsFamily): a Viking hall is one storey under its roof
  norse: [1, 1, 2],
  arabian: [2, 3, 4],
  pirate: [2, 3, 3],
  frontier: [2, 2, 3],
  victorian: [2, 4, 6],
  japan: [2, 2, 3],
  // a hanok is one storey round its courtyard
  korea: [1, 1, 2],
};
const BASEMENTS: Readonly<Record<string, number>> = { jazz_age: 2, modern: 2, scifi: 2, victorian: 2, norse: 0 };
export const companyStoreyLimit = (family: string | undefined, rank: number) =>
  (STOREYS[family ?? "fantasy"] ?? STOREYS.fantasy!)[Math.max(0, Math.min(2, rank))]!;
export const companyBasementLimit = (family: string | undefined) => BASEMENTS[family ?? "fantasy"] ?? 1;
/** The plot can be bought along twice: the empty plot next door each time. */
export const COMPANY_PLOT_BUYS = 2;

/** What a piece of work adds: the bays it makes usable. A new storey gives one bay of it to the stairs. */
export function companyGrowthBays(shape: CompanyBuildingShape, work: CompanyGrowthWork): number {
  if (work === "extend") return Math.min(shape.size.w, shape.size.d);
  if (work === "floor") return Math.max(1, shape.size.w * shape.size.d - 1);
  if (work === "basement") return shape.size.w * shape.size.d - 1;
  return 0;
}

/** Why a building can't take this work now, or undefined. `wet`: the ground won't take a basement (marsh, shore). */
export function companyGrowthReason(
  b: {
    kind: Building;
    how: string;
    lapsed?: boolean;
    shape?: Partial<CompanyBuildingShape>;
    works?: CompanyBuildingWork;
  },
  work: CompanyGrowthWork,
  room: CompanyRoom | undefined,
  place: { family?: string; rank: number; wet?: boolean },
): string | undefined {
  if (b.lapsed) return "needs-building";
  // a landlord or the group that provides it allows no building work
  if (b.how === "rented" || b.how === "provided") return "needs-owned";
  if (b.kind === "field") return "station-field";
  if (b.works) return "building-work";
  const shape = companyBuildingShape(b);
  if (work !== "plot" && !room) return "needs-room";
  if (room === "cellar" && work !== "basement") return "cellar-below";
  if (work === "extend") {
    // one bay of the plot's depth stays yard
    const wide = shape.size.w < shape.plot.w;
    const deep = shape.size.d < shape.plot.d - 1;
    return wide || deep ? undefined : "plot-full";
  }
  if (work === "floor")
    return shape.storeys >= companyStoreyLimit(place.family, place.rank) ? "storeys-full" : undefined;
  if (work === "basement") {
    if (place.wet) return "ground-wet";
    return shape.basements >= companyBasementLimit(place.family) ? "basements-full" : undefined;
  }
  return (shape.plot.w - SIZE[b.kind] - 1) / 2 >= COMPANY_PLOT_BUYS ? "plots-full" : undefined;
}

/** What the work costs and how long it takes. `bay`: a bay of the building as the town prices it. Each storey up costs
 *  a quarter more than the last, a basement half again (digging), the next plot two bays' worth of land a bay of depth.
 *  Building stuff from the store (timber, stone, planks) pays for up to two fifths. */
export function companyGrowthAsk(
  b: { kind: Building; shape?: Partial<CompanyBuildingShape> },
  work: CompanyGrowthWork,
  bay: number,
  /** The worth of the building stuff the company has there, in the same money. */
  materials = 0,
  /** The best woodworking level among the company's people there. */
  woodworking = 1,
): { price: number; materials: number; days: number } {
  const shape = companyBuildingShape(b);
  const bays = work === "plot" ? 2 * shape.plot.d : companyGrowthBays(shape, work);
  const factor = work === "floor" ? 1 + 0.25 * shape.storeys : work === "basement" ? 1.5 : work === "plot" ? 0.4 : 1;
  const full = Math.max(1, Math.round(bays * bay * factor));
  const used = work === "plot" ? 0 : Math.min(Math.round(full * 0.4), Math.max(0, Math.round(materials)));
  const days =
    work === "plot" ? 0 : Math.max(1, Math.ceil((bays * (work === "basement" ? 1.5 : 1)) / (1 + woodworking / 5)));
  return { price: full - used, materials: used, days };
}

/** The work done: the building's shape after it. */
export function companyGrown(
  b: { kind: Building; shape?: Partial<CompanyBuildingShape> },
  work: CompanyGrowthWork,
  room?: CompanyRoom,
): CompanyBuildingShape {
  const shape = structuredClone(companyBuildingShape(b));
  const bays = companyGrowthBays(shape, work);
  if (work === "extend") {
    if (shape.size.w < shape.plot.w) shape.size.w += 1;
    else shape.size.d += 1;
  } else if (work === "floor") shape.storeys += 1;
  else if (work === "basement") shape.basements += 1;
  else shape.plot.w += 2;
  if (room && bays) shape.rooms[room] = (shape.rooms[room] ?? 0) + bays;
  return shape;
}

/** What the rooms add: seats (three a bay), beds (one a bay), store (ten a bay, fifteen in a cellar) and stations
 *  (one more for every two workshop bays). */
export function companyRoomsGive(shape: Pick<CompanyBuildingShape, "rooms">) {
  const r = shape.rooms;
  return {
    seats: 3 * (r.seats ?? 0),
    beds: r.beds ?? 0,
    store: 10 * (r.store ?? 0) + 15 * (r.cellar ?? 0),
    stations: Math.floor((r.workshop ?? 0) / 2),
    cellar: r.cellar ?? 0,
  };
}

/** Stations a building has room for before workshop bays: two in a stall or storefront, one more for every three bays
 *  of ground floor beyond. */
export function companyStationRoom(b: { kind: Building; shape?: Partial<CompanyBuildingShape> }): number {
  const shape = companyBuildingShape(b);
  return Math.max(2, 1 + Math.floor((SIZE[b.kind] * SIZE[b.kind]) / 3)) + companyRoomsGive(shape).stations;
}

/** The building in a few words for the Game Master: "two storeys and a cellar, 3 by 4 bays". */
export function companyShapeWords(b: { kind: Building; shape?: Partial<CompanyBuildingShape> }): string {
  const shape = companyBuildingShape(b);
  const storeys = shape.storeys
    ? `${["one", "two", "three", "four", "five"][shape.storeys - 1] ?? shape.storeys} storey${shape.storeys === 1 ? "" : "s"}`
    : "open-fronted";
  const below = shape.basements ? ` and ${shape.basements === 1 ? "a basement" : `${shape.basements} basements`}` : "";
  return `${storeys}${below}, ${shape.size.w} by ${shape.size.d} bays`;
}

/** Light for work at a bench (the owner, 2027-01-01: crafters need light). Windows give daylight, lamps give light at
 *  any hour: oil, candles or tallow where the setting has no power, electric where it does (no fuel). */
export const COMPANY_WINDOWS_MAX = 2;
export const COMPANY_LAMPS_MAX = 3;
const POWERED = new Set(["jazz_age", "modern", "scifi"]);
export const companyLampsPowered = (family: string | undefined) => POWERED.has(family ?? "fantasy");
/** What a lamp burns, as a store holds it. */
export const COMPANY_LAMP_FUEL =
  /\b(?:lamp oil|oil|candles?|tallow|kerosene|paraffin|torch(?:es)?|lantern fuel|fuel)\b/iu;
/** Windows a building comes with: an open stall is all daylight, a warehouse has none to speak of. */
const WINDOWS: Readonly<Record<Building, number>> = {
  home: 1,
  stall: 2,
  storefront: 1,
  workshop: 1,
  warehouse: 0,
  field: 2,
};
export interface CompanyBuildingLighting {
  windows: number;
  lamps: number;
}
export function companyBuildingLighting(b: {
  kind: Building;
  lighting?: Partial<CompanyBuildingLighting>;
  layout?: BuildingLayout;
}) {
  // build mode, step 4: candle stands and braziers standing in an arranged building are its lamps, with any bought
  return { windows: b.lighting?.windows ?? WINDOWS[b.kind], lamps: (b.lighting?.lamps ?? 0) + (buildingLayoutLamps(b.layout) ?? 0) };
}
export type CompanyLight = "dark" | "dim" | "lit";
/** How well a building's benches are lit at an hour: "dark" (no bench work), "dim" (slower, rougher work) or "lit".
 *  `fuel`: the store has something the lamps burn (ignored where lamps are electric). */
export function companyBuildingLight(
  b: { kind: Building; lighting?: Partial<CompanyBuildingLighting> },
  time: { hour: number; overcast?: boolean; winter?: boolean },
  opts: { family?: string; fuel?: boolean } = {},
): { light: CompanyLight; reason?: string } {
  const { windows, lamps } = companyBuildingLighting(b);
  const [dawn, dusk] = time.winter ? [8, 16] : [6, 20];
  const day = time.hour >= dawn && time.hour < dusk;
  const burning = lamps > 0 && (companyLampsPowered(opts.family) || !!opts.fuel) ? lamps : 0;
  const sun: CompanyLight = !day || !windows ? "dark" : windows >= 2 && !time.overcast && !time.winter ? "lit" : "dim";
  const lamp: CompanyLight = burning >= 2 ? "lit" : burning === 1 ? "dim" : "dark";
  const order = { dark: 0, dim: 1, lit: 2 } as const;
  const light = order[sun] >= order[lamp] ? sun : lamp;
  if (light === "lit") return { light };
  const lampWords = lamps && !burning ? "the lamps have nothing to burn" : lamps === 1 ? "only one lamp" : "no lamps";
  const reason = !day
    ? `${lampWords} and it's night`
    : !windows
      ? `${lampWords} and no windows`
      : light === "dim"
        ? `${windows < 2 ? "small windows" : time.winter ? "short winter daylight" : "an overcast sky"} and ${lampWords}`
        : lampWords;
  return { light, reason };
}
