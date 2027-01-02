// Hired sailors and escort ships (the owner 2027-01-02: "Escort ships and hired sailors"). Numbers are mine, not
// confirmed.
//
// A ship's class says how many hands sail it well (ShipHullClass.crew). Hired sailors sign on at a port for 30 days,
// paid up front; they leave when the time is up unless the party signs them on again at a port. Companions never need
// to be hired: the party and its companions aboard count as crew too.
//
// With at least half its crew aboard, a ship's stations that nobody of the party takes are still served well enough
// (skill 1); short-handed they are served badly (skill -2), as before hired sailors existed. A second ship of the
// company can sail with the party as an escort when it has at least half its crew in hired sailors: in a ship fight it
// fires at the party's target and fixes its own damage, and foes share their fire between the party's ships.
import { shipHullClass, type GameShip } from "./ships.js";

/** How long hired sailors sign on for, in days. */
export const SHIP_HANDS_DAYS = 30;
/** A hired sailor's pay for a day, in days' food: food, grog and a wage (6 silver a month against a 391-gold purse
 *  was too cheap, ship playtest 2027-01-02). */
export const SHIP_HAND_WAGE = 4;
/** The skill of a station nobody of the party takes, with enough hands aboard and without. */
export const SHIP_HANDS_SKILL = { manned: 1, short: -2 } as const;

/** Hired sailors, with the day they leave. */
export interface ShipHands {
  count: number;
  /** The game day they leave unless signed on again. */
  until: number;
}

/** The hired sailors still aboard on `day`. */
export function shipHandsOn(ship: Pick<GameShip, "hands">, day: number): number {
  const hands = ship.hands;
  return hands && hands.until > day ? Math.max(0, Math.floor(hands.count)) : 0;
}

/** How many hands the ship's class sails well with. */
export const shipCrewNeed = (ship: Pick<GameShip, "hullClass">): number => shipHullClass(ship.hullClass)?.crew ?? 1;

/** The crew aboard for a fight: the party and companions aboard plus hired sailors, at most the class's crew, and
 *  never below three quarters of it (the ship's own old hands; fights were balanced on a full crew before hiring). */
export function shipCrewInFight(ship: Pick<GameShip, "hullClass" | "hands">, aboard: number, day: number): number {
  const need = shipCrewNeed(ship);
  return Math.max(Math.ceil(need * 0.75), Math.min(need, aboard + shipHandsOn(ship, day)));
}

/** The skill of a station nobody of the party takes. */
export function shipUnmannedSkill(ship: Pick<GameShip, "hullClass" | "hands">, aboard: number, day: number): number {
  return aboard + shipHandsOn(ship, day) >= Math.ceil(shipCrewNeed(ship) / 2)
    ? SHIP_HANDS_SKILL.manned
    : SHIP_HANDS_SKILL.short;
}

/** What signing on `count` hired sailors for 30 days costs, in days' food. Sailors already aboard sign on again at the
 *  same price, so the party pays for the whole crew it keeps. */
export const shipHireCost = (count: number): number => count * SHIP_HANDS_DAYS * SHIP_HAND_WAGE;

/** Why a ship can't sign on `count` sailors now, or null when it can. */
export function shipHireWhyNot(ship: Pick<GameShip, "hullClass" | "hands">, count: number): string | null {
  const need = shipCrewNeed(ship);
  if (!Number.isInteger(count) || count < 0) return "The number of sailors must be a whole number.";
  if (count > need) return `The ship has room for ${need} hired sailor${need === 1 ? "" : "s"} at most.`;
  return null;
}

/** Why a ship can't sail as an escort on `day`, or null when it can. */
export function shipEscortWhyNot(ship: GameShip, day: number): string | null {
  if (ship.trader) return "This ship is carrying the company's trade. Take the ship back first.";
  if (ship.hull <= 0) return "This ship is dead in the water. Repair it first.";
  const need = Math.ceil(shipCrewNeed(ship) / 2);
  if (shipHandsOn(ship, day) < need)
    return `An escort needs at least ${need} hired sailor${need === 1 ? "" : "s"} to sail it. Hire sailors in a port first.`;
  return null;
}

/** The company's ships that sail with the party as escorts on `day`, leaving out the ship that leads. */
export function shipEscorts(ships: readonly GameShip[], leader: string, day: number): GameShip[] {
  return ships.filter((ship) => ship.escort && ship.id !== leader && !shipEscortWhyNot(ship, day));
}
