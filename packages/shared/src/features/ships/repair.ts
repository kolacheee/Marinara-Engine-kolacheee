// Repairing a ship (the owner 2027-01-01: "ships of course don't naturally regenerate, and need to be repaired to
// restore whatever durability it lost ... someone in the company should be able to do this"). Repair is work under the
// Tinkering skill, no skill of its own: a party member does a stretch of it from the Ships tab, a reserve does it as a
// company job, or a shipyard does it for money. Each stretch gets a knocked-out system working first, then mends hull,
// and uses the line's repair materials ("Timber and pitch", "Hull plating and spare parts").
import type { GameLifeSkill } from "../game-life-skills.js";
import { SHIP_LINE_INFO, shipHullClass, shipMaxHull, type GameShip, type ShipSystem } from "./ships.js";

/** A stretch of repair work from the Ships tab: half a working day. */
export const SHIP_REPAIR_MINUTES = 4 * 60;
/** Getting one knocked-out system working again takes this long, and one piece of materials. */
export const SHIP_SYSTEM_FIX_MINUTES = 2 * 60;
/** Hull points one piece of repair materials mends. */
export const SHIP_HULL_PER_MATERIAL = 10;

/** The skill and difficulty of work on a ship: tinkering, harder on bigger hulls. */
export function shipRepairWork(ship: Pick<GameShip, "hullClass">): { skill: GameLifeSkill; difficulty: number } {
  return { skill: "tinkering", difficulty: 1 + 2 * (shipHullClass(ship.hullClass)?.size ?? 1) };
}

/** What a ship of this line is mended with. */
export const shipMendsItem = (ship: Pick<GameShip, "hullClass">): string =>
  SHIP_LINE_INFO[shipHullClass(ship.hullClass)?.line ?? "sail"].mends;

/** Hull points an hour of work mends, by the worker's Tinkering level (0 to 10): two at level 0, seven at level 10. */
export const shipRepairPerHour = (level: number): number => 2 + Math.max(0, Math.min(10, level)) * 0.5;

export interface ShipRepairStint {
  ship: GameShip;
  /** Hull points mended. */
  mended: number;
  /** Systems working again. */
  fixed: ShipSystem[];
  /** Pieces of materials used. */
  used: number;
  /** Why nothing (more) came of it. */
  stopped?: "whole" | "materials";
}

/** A stretch of repair work: so many minutes by a worker of this Tinkering level, with `hands` people working together
 *  (each more adds half as much again), with so many pieces of materials to hand. Systems first, then hull. */
export function shipRepairStint(
  ship: GameShip,
  args: { level: number; minutes: number; materials: number; hands?: number },
): ShipRepairStint {
  const out: GameShip = structuredClone(ship);
  const pace = 1 + 0.5 * Math.max(0, (args.hands ?? 1) - 1);
  let minutes = Math.max(0, args.minutes) * pace;
  let materials = Math.max(0, Math.floor(args.materials));
  const fixed: ShipSystem[] = [];
  let used = 0;
  while (out.down?.length && minutes >= SHIP_SYSTEM_FIX_MINUTES && materials > 0) {
    fixed.push(out.down.shift()!);
    minutes -= SHIP_SYSTEM_FIX_MINUTES;
    materials -= 1;
    used += 1;
  }
  if (out.down && !out.down.length) delete out.down;
  const missing = shipMaxHull(out) - out.hull;
  const canMend = Math.floor((minutes / 60) * shipRepairPerHour(args.level));
  const mended = Math.max(0, Math.min(missing, canMend, materials * SHIP_HULL_PER_MATERIAL));
  out.hull += mended;
  used += Math.ceil(mended / SHIP_HULL_PER_MATERIAL);
  const whole = out.hull >= shipMaxHull(out) && !out.down?.length;
  const stopped = whole
    ? ("whole" as const)
    : mended < Math.min(missing, canMend) || (out.down?.length && materials <= 0)
      ? ("materials" as const)
      : undefined;
  return { ship: out, mended, fixed, used, ...(stopped ? { stopped } : {}) };
}

/** What a shipyard asks to make a ship whole at once, in days of one member's food: a fifth of the class's price per
 *  tenth of its hull missing, and three days for each knocked-out system. */
export function shipYardRepairDays(ship: GameShip): number {
  const hull = shipHullClass(ship.hullClass);
  if (!hull) return 0;
  const missing = Math.max(0, shipMaxHull(ship) - ship.hull) / Math.max(1, shipMaxHull(ship));
  return Math.ceil(hull.price * 0.03 * missing * 10) / 10 + 3 * (ship.down?.length ?? 0);
}

/** The repair materials a port's shops sell, one for each line of ships the setting sails: a couple of days' food a
 *  piece, from a village up. */
export function shipMendsShopGoods(
  line: keyof typeof SHIP_LINE_INFO,
  everyday: number,
): Array<{ name: string; price: number; from: number }> {
  return [{ name: SHIP_LINE_INFO[line].mends, price: Math.max(1, Math.round(everyday * 2)), from: 1 }];
}
