// Rooms a bathhouse can add (owner 2027-01-02: "Build all four", then a sauna): men's and women's baths kept apart, a
// scented bath, private baths, a second great bath and a sauna. Each is bought once for a building that runs as a
// bathhouse, and each changes its day: more customers, dearer baths, or standing. The numbers are design calls.

/** The bath rooms a bathhouse can have, in the order the business panel lists them. */
export const COMPANY_BATH_ROOMS = ["split", "scented", "private", "second", "sauna"] as const;
export type CompanyBathRoom = (typeof COMPANY_BATH_ROOMS)[number];

/** Where mixed bathing puts people off, separate baths bring many more in; elsewhere a few. */
const MODEST = new Set(["fantasy", "wuxia", "jazz_age"]);

export interface CompanyBathSpec {
  /** Its price in days of food at a rank-0 place (grows a fifth with each rank). */
  days: number;
  /** Customers a day, times this. */
  draw?: number;
  /** Places to bathe it adds (the house's seats). */
  seats?: number;
}

export const COMPANY_BATH_SPECS: Readonly<Record<CompanyBathRoom, CompanyBathSpec>> = Object.freeze({
  split: { days: 25, draw: 1.1 },
  scented: { days: 20 },
  private: { days: 35 },
  second: { days: 45, draw: 1.15, seats: 8 },
  sauna: { days: 30, draw: 1.2 },
});

/** The scented bath: one bather in this many asks for it, pays this many times the bath's price, and uses one scented
 *  good from the store (oils, herbs, salts, soap). */
export const COMPANY_BATH_SCENTED_EVERY = 3;
export const COMPANY_BATH_SCENTED_PRICE = 2.5;
/** Private baths: this many well-off bathers a day at most (more in a bigger town), each paying this many baths. */
export const COMPANY_BATH_PRIVATE_MOST = 2;
export const COMPANY_BATH_PRIVATE_PRICE = 4;
/** Separate baths in a setting that expects them: this many customers more, and standing once when they are built. */
export const COMPANY_BATH_SPLIT_MODEST = 1.25;
export const COMPANY_BATH_SPLIT_STANDING = 3;

/** What a scented bath is made with, by the good's name (lamp and motor oil are not it). */
const SCENTED =
  /\b(?:oils?|perfumes?|scents?|lavender|rose|rosewater|mint|herbs?|balm|salts?|soaps?|incense|petals?|myrrh|sandalwood|jasmine|camphor|eucalyptus)\b/iu;
const NOT_SCENTED = /\b(?:lamp|motor|crude|engine|kerosene|fuel|gun|machine|cooking)\b/iu;
export const companyBathScented = (name: string) => SCENTED.test(name) && !NOT_SCENTED.test(name);
/** What a sauna burns where there is no power. */
const FIREWOOD = /\b(?:firewood|wood|logs?|kindling|charcoal|coal|peat|timber)\b/iu;
export const companyBathFuel = (name: string) => FIREWOOD.test(name);
const POWERED = new Set(["jazz_age", "modern", "scifi"]);
/** A sauna in a powered setting heats by electricity and burns nothing. */
export const companySaunaPowered = (family: string | undefined) => POWERED.has(family ?? "fantasy");

/** Each bath's size (owner 2027-01-02: "Pick a size per bath"). The great bath always stands; the second one once it is
 *  built. A bath is medium until it is rebuilt. */
export const COMPANY_BATH_POOLS = ["main", "second"] as const;
export type CompanyBathPool = (typeof COMPANY_BATH_POOLS)[number];
export const COMPANY_BATH_SIZES = ["small", "medium", "large"] as const;
export type CompanyBathSize = (typeof COMPANY_BATH_SIZES)[number];
export interface CompanyBathSizeSpec {
  /** Price to rebuild the bath to this size, in days of food at a rank-0 place (grows a fifth with each rank). */
  days: number;
  /** Places to bathe it adds or takes away. */
  seats: number;
  /** Customers a day, times this. */
  draw: number;
}
export const COMPANY_BATH_SIZE_SPECS: Readonly<Record<CompanyBathSize, CompanyBathSizeSpec>> = Object.freeze({
  small: { days: 5, seats: -3, draw: 0.95 },
  medium: { days: 15, seats: 0, draw: 1 },
  large: { days: 30, seats: 6, draw: 1.05 },
});
export const companyBathSizeOf = (b: { bathSizes?: Partial<Record<string, string>> }, pool: CompanyBathPool) =>
  ((COMPANY_BATH_SIZES as readonly string[]).includes(b.bathSizes?.[pool] ?? "")
    ? b.bathSizes![pool]
    : "medium") as CompanyBathSize;
export function companyBathSizeAsk(size: CompanyBathSize, rank: number, dayFood: number): number {
  return Math.max(1, Math.round(COMPANY_BATH_SIZE_SPECS[size].days * (1 + 0.2 * Math.max(0, rank)) * dayFood));
}
/** Why a bath can't be rebuilt to this size now, or undefined. */
export function companyBathSizeReason(
  b: {
    trade?: string;
    baths?: readonly string[];
    bathSizes?: Partial<Record<string, string>>;
    how?: string;
    lapsed?: boolean;
  },
  pool: CompanyBathPool,
  size: CompanyBathSize,
): string | undefined {
  if (b.trade !== "bathhouse") return "needs-bathhouse";
  if (b.how === "rented" || b.how === "provided") return "needs-owned";
  if (b.lapsed) return "lapsed";
  if (pool === "second" && !companyBathHasSecond(b)) return "needs-second-bath";
  if (companyBathSizeOf(b, pool) === size) return "same-size";
  return undefined;
}

/** A second pool stands once a second great bath or separate baths are built. */
export const companyBathHasSecond = (b: { baths?: readonly string[] }) =>
  !!b.baths?.includes("second") || !!b.baths?.includes("split");
/** Who each bath is for, once separate baths are built (owner 2027-01-02: separate rooms the player assigns). Separate
 *  baths bring their extra customers only when one room is for men and the other for women. */
export const COMPANY_BATH_FOR = ["men", "women", "mixed"] as const;
export type CompanyBathFor = (typeof COMPANY_BATH_FOR)[number];
export function companyBathForOf(
  b: { baths?: readonly string[]; bathFor?: Partial<Record<string, string>> },
  pool: CompanyBathPool,
): CompanyBathFor {
  if (!b.baths?.includes("split")) return "mixed";
  const set = b.bathFor?.[pool];
  return (COMPANY_BATH_FOR as readonly string[]).includes(set ?? "")
    ? (set as CompanyBathFor)
    : pool === "main"
      ? "men"
      : "women";
}
export const companyBathSeparated = (b: { baths?: readonly string[]; bathFor?: Partial<Record<string, string>> }) => {
  const one = companyBathForOf(b, "main"),
    two = companyBathForOf(b, "second");
  return !!b.baths?.includes("split") && one !== "mixed" && two !== "mixed" && one !== two;
};

export const companyBathRoomsOf = (b: { baths?: readonly string[] }): CompanyBathRoom[] =>
  COMPANY_BATH_ROOMS.filter((room) => b.baths?.includes(room));

/** A bath room's price where the building stands. */
export function companyBathAsk(room: CompanyBathRoom, rank: number, dayFood: number): number {
  return Math.max(1, Math.round(COMPANY_BATH_SPECS[room].days * (1 + 0.2 * Math.max(0, rank)) * dayFood));
}

/** Why a bath room can't be built now, or undefined. */
export function companyBathReason(
  b: { trade?: string; baths?: readonly string[]; how?: string; lapsed?: boolean },
  room: CompanyBathRoom,
): string | undefined {
  if (b.trade !== "bathhouse") return "needs-bathhouse";
  if (b.how === "rented" || b.how === "provided") return "needs-owned";
  if (b.lapsed) return "lapsed";
  if (b.baths?.includes(room)) return "upgraded";
  return undefined;
}

/** What the bath rooms do to a day. `fuel`: the store has firewood (or the sauna is electric). */
export function companyBathDay(
  b: {
    baths?: readonly string[];
    bathSizes?: Partial<Record<string, string>>;
    bathFor?: Partial<Record<string, string>>;
  },
  opts: { family?: string; fuel?: boolean },
): { draw: number; seats: number; sauna: boolean } {
  const rooms = companyBathRoomsOf(b);
  let draw = 1;
  let seats = 0;
  const sauna = rooms.includes("sauna") && (companySaunaPowered(opts.family) || !!opts.fuel);
  for (const room of rooms) {
    if (room === "sauna" && !sauna) continue;
    if (room === "split" && !companyBathSeparated(b)) continue;
    const spec = COMPANY_BATH_SPECS[room];
    draw *= room === "split" && MODEST.has(opts.family ?? "fantasy") ? COMPANY_BATH_SPLIT_MODEST : (spec.draw ?? 1);
    seats += spec.seats ?? 0;
  }
  for (const pool of COMPANY_BATH_POOLS) {
    if (pool === "second" && !companyBathHasSecond(b)) continue;
    const size = COMPANY_BATH_SIZE_SPECS[companyBathSizeOf(b, pool)];
    draw *= size.draw;
    seats += size.seats;
  }
  return { draw, seats, sauna };
}

/** The dearer baths of a day, after its customers were served: scented baths (each using one scented good, as many as the
 *  store holds) and private ones. `services`: baths given that day; `worth`: one bath's price. */
export function companyBathExtras(
  b: { baths?: readonly string[] },
  opts: { services: number; worth: number; scentedStock: number; rank: number; roll: number },
): { scented: number; private: number; earned: number } {
  const rooms = companyBathRoomsOf(b);
  const scented = rooms.includes("scented")
    ? Math.min(opts.scentedStock, Math.floor(opts.services / COMPANY_BATH_SCENTED_EVERY))
    : 0;
  const most = COMPANY_BATH_PRIVATE_MOST + Math.floor(Math.max(0, opts.rank) / 2);
  const privately =
    rooms.includes("private") && opts.services > 0 ? Math.min(most, Math.floor(opts.roll * (most + 1))) : 0;
  const earned =
    scented * opts.worth * (COMPANY_BATH_SCENTED_PRICE - 1) + privately * opts.worth * COMPANY_BATH_PRIVATE_PRICE;
  return { scented, private: privately, earned };
}
