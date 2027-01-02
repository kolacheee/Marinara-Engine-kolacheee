// Life aboard, step 7.6 (approved by the owner 2027-01-01): trade runs and passengers. A port offers a few contracts:
// cargo to carry to another port by a day, and passengers who pay their fare on arrival and now and then bring trouble
// (which the Game Master is told to play out on the way). Delivering on time pays in full, late pays half. Pure; the
// server (game-ships.service.ts) offers, accepts and delivers. Numbers are mine, to be tuned in play.
import { isJsonRecord } from "../../utils/json-record.js";
import type { ShipLine } from "./ships.js";

export type ShipContractKind = "cargo" | "passengers";
export const SHIP_PASSENGER_TROUBLES = ["fugitive", "contraband", "sickness", "noble", "spy"] as const;
export type ShipPassengerTrouble = (typeof SHIP_PASSENGER_TROUBLES)[number];

export interface ShipContract {
  id: string;
  kind: ShipContractKind;
  from: string;
  fromName: string;
  to: string;
  toName: string;
  /** Cargo units, or how many passengers. */
  size: number;
  /** What the cargo is, in the setting's words. */
  goods?: string;
  /** Paid on arrival, in the game's smallest coin. */
  pay: number;
  /** The last game day it pays in full. */
  due: number;
  /** A secret of the passengers, for the Game Master. */
  trouble?: ShipPassengerTrouble;
}

/** Kept in the game's metadata as `gameShipContracts`: the ones accepted and not yet delivered. */
export function shipContractsFromMetadata(meta: Record<string, unknown>): ShipContract[] {
  const raw = meta.gameShipContracts;
  return Array.isArray(raw)
    ? (raw.filter(
        (one) => isJsonRecord(one) && typeof one.id === "string" && typeof one.to === "string",
      ) as unknown as ShipContract[])
    : [];
}

const GOODS: Record<ShipLine, string[]> = {
  sail: ["barrels of rum", "bolts of cloth", "crates of tea", "casks of salt pork", "sacks of sugar"],
  longship: ["furs", "walrus ivory", "barrels of salt fish", "iron bars", "amber"],
  dhow: ["bales of spice", "rolls of silk", "frankincense", "dates", "copper pots"],
  eastern: ["chests of porcelain", "bales of silk", "tea bricks", "lacquerware", "rice"],
  steam: ["crates of machine parts", "coal", "bales of cotton", "cases of rifles", "mail sacks"],
  motor: ["shipping crates", "fuel drums", "medical supplies", "electronics", "frozen fish"],
  scrap: ["salvage", "water drums", "fuel cans", "scrap metal", "seed stock"],
  space: ["ore containers", "medical cargo", "hydroponic stock", "sealed data cores", "machine parts"],
};

const rng = (seed: number) => {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
};
const seedOf = (text: string) => [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);

/** The contracts a port offers on a day: the same all day, new the next. `ports` are the other ports the ship sails to,
 *  with their distance in days; `dayFood` prices the pay. */
export function shipContractOffers(opts: {
  here: { id: string; name: string };
  ports: ReadonlyArray<{ id: string; name: string; days: number }>;
  day: number;
  line: ShipLine;
  cargoRoom: number;
  berthsFree: number;
  dayFood: number;
}): ShipContract[] {
  const others = opts.ports.filter((port) => port.id !== opts.here.id);
  if (!others.length) return [];
  const roll = rng(seedOf(`${opts.here.id}:${opts.day}`));
  const pick = <T>(list: readonly T[]) => list[Math.floor(roll() * list.length)]!;
  const out: ShipContract[] = [];
  for (let n = 0; n < 3; n++) {
    const to = pick(others);
    const days = Math.max(1, Math.round(to.days));
    const passengers = n === 2 && opts.berthsFree > 0;
    const size = passengers
      ? Math.max(1, Math.min(opts.berthsFree, 1 + Math.floor(roll() * 4)))
      : Math.max(1, Math.round(opts.cargoRoom * (0.3 + roll() * 0.5)));
    // a run pays well over what the crew eat on it (laptop playtest 2027-01-02: a cargo run paid less than the trip
    // cost), the more so the more it carries
    const pay = Math.max(1, Math.round(opts.dayFood * days * (passengers ? 2 + size * 2 : 3 + size / 4)));
    out.push({
      id: `c-${opts.here.id}-${opts.day}-${n}`,
      kind: passengers ? "passengers" : "cargo",
      from: opts.here.id,
      fromName: opts.here.name,
      to: to.id,
      toName: to.name,
      size,
      ...(passengers ? {} : { goods: pick(GOODS[opts.line]) }),
      pay,
      due: opts.day + days * 2 + 1,
      ...(passengers && roll() < 0.3 ? { trouble: pick(SHIP_PASSENGER_TROUBLES) } : {}),
    });
  }
  return out;
}

/** The cargo room the contracts on board take. */
export const shipCargoTaken = (held: readonly ShipContract[]) =>
  held.filter((one) => one.kind === "cargo").reduce((sum, one) => sum + one.size, 0);
export const shipPassengersAboard = (held: readonly ShipContract[]) =>
  held.filter((one) => one.kind === "passengers").reduce((sum, one) => sum + one.size, 0);

/** What a contract pays when delivered on a day: in full by its day, half after. */
export const shipContractPay = (contract: ShipContract, day: number) =>
  day <= contract.due ? contract.pay : Math.max(1, Math.round(contract.pay / 2));

const TROUBLE_WORDS: Record<ShipPassengerTrouble, string> = {
  fugitive: "is a fugitive the law is hunting, and a patrol may stop the ship for them",
  contraband: "carries contraband in their luggage, which a search would find",
  sickness: "is carrying a sickness that may spread to the crew",
  noble: "is a demanding noble who expects the captain's own comforts",
  spy: "is a spy working for a rival, and will try to learn the company's business",
};

/** The contracts aboard for the Game Master: where they are bound, and the passengers' secrets to play on the way. */
export function shipContractsLine(held: readonly ShipContract[]): string {
  if (!held.length) return "";
  const parts = held.map((one) =>
    one.kind === "cargo"
      ? `${one.size} loads of ${one.goods ?? "cargo"} for ${one.toName}, due by day ${one.due}`
      : `${one.size} passenger${one.size === 1 ? "" : "s"} bound for ${one.toName}${one.trouble ? ` (secretly, one ${TROUBLE_WORDS[one.trouble]}; reveal it on the voyage, not at once)` : ""}`,
  );
  return `- Aboard under contract: ${parts.join("; ")}. The Engine pays each on arrival.`;
}
