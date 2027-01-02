// Ship upgrades (the owner 2027-01-01: "ships will need to be upgradeable ... researchable and buildable, but I think
// work fine just under the normal Research and Tinkering skills"). An upgrade is researched once by a party member at a
// study desk (Research), and from then on the company can build it into any of its ships at a port (Tinkering), with
// the line's materials. Each rank of an upgrade takes one of the ship's slots. Numbers are mine, not the owner's.
import type { GameLifeSkill } from "../game-life-skills.js";
import { SHIP_LINE_INFO, shipHullClass, type GameShip, type ShipLine } from "./ships.js";

export const SHIP_UPGRADE_IDS = ["hull", "armour", "guns", "drive", "sensors", "berths", "cargo", "hidden"] as const;
export type ShipUpgradeId = (typeof SHIP_UPGRADE_IDS)[number];

export interface ShipUpgrade {
  id: ShipUpgradeId;
  /** How many times it can be built into one ship. */
  max: number;
  /** Research level it needs, for its first rank (each rank after needs one more). */
  level: number;
  /** Hours of work to build one rank, before the builder's pace. */
  hours: number;
  /** Pieces of the line's materials one rank takes, times the hull's size. */
  materials: number;
  /** What a rank gives, in plain words for the player and the Game Master. */
  gives: string;
}

export const SHIP_UPGRADES: Readonly<Record<ShipUpgradeId, ShipUpgrade>> = Object.freeze({
  hull: { id: "hull", max: 3, level: 1, hours: 6, materials: 3, gives: "+15% hull" },
  armour: { id: "armour", max: 2, level: 3, hours: 8, materials: 4, gives: "+1 armour against every hit" },
  guns: { id: "guns", max: 2, level: 2, hours: 6, materials: 3, gives: "+1 gun" },
  drive: { id: "drive", max: 2, level: 2, hours: 6, materials: 2, gives: "+1 speed" },
  sensors: { id: "sensors", max: 2, level: 1, hours: 4, materials: 1, gives: "guns hit more often" },
  berths: { id: "berths", max: 3, level: 0, hours: 4, materials: 2, gives: "more beds aboard" },
  cargo: { id: "cargo", max: 3, level: 0, hours: 4, materials: 2, gives: "+25% cargo" },
  // smuggling (life aboard 7.5): customs and patrol searches miss what is stowed in them
  hidden: { id: "hidden", max: 1, level: 2, hours: 6, materials: 2, gives: "hidden compartments that searches miss" },
});

/** An upgrade's name in a line's own words ("Extra cannon", "Shield generator"). */
export function shipUpgradeName(id: ShipUpgradeId, line: ShipLine): string {
  const info = SHIP_LINE_INFO[line];
  const space = line === "space";
  const modern = line === "steam" || line === "motor" || line === "scrap" || space;
  const names: Record<ShipUpgradeId, string> = {
    hull: space ? "Reinforced hull frames" : modern ? "Reinforced hull" : "Doubled planking",
    armour: space ? "Armour plating" : modern ? "Armour plate" : "Iron-bound sides",
    guns: `Extra ${info.gun.replace(/s$/, "")}`,
    drive: space ? "Tuned drive" : modern ? "Better engines" : "Better rigging",
    sensors: space ? "Sensor suite" : modern ? "Rangefinder" : "Crow's nest and spyglass",
    berths: space ? "Bunk module" : "Extra berths",
    cargo: space ? "Cargo pods" : "Bigger hold",
    hidden: space ? "Shielded smuggling compartments" : "Hidden compartments",
  };
  return names[id];
}

/** The ids of the upgrades the company has researched (game metadata `gameShipUpgradesResearched`). */
export function shipUpgradesResearched(meta: Record<string, unknown> | null | undefined): ShipUpgradeId[] {
  const raw = meta?.gameShipUpgradesResearched;
  return Array.isArray(raw)
    ? raw.filter((id): id is ShipUpgradeId => (SHIP_UPGRADE_IDS as readonly string[]).includes(id as string))
    : [];
}

/** Slots a ship has left. */
export function shipSlotsFree(ship: Pick<GameShip, "hullClass" | "upgrades">): number {
  const used = Object.values(ship.upgrades ?? {}).reduce((sum, n) => sum + (n ?? 0), 0);
  return Math.max(0, (shipHullClass(ship.hullClass)?.slots ?? 0) - used);
}

/** Research of an upgrade: Research skill, at the upgrade's level; two hours a level, at least an hour. */
export function shipUpgradeResearch(id: ShipUpgradeId): { skill: GameLifeSkill; difficulty: number; minutes: number } {
  const upgrade = SHIP_UPGRADES[id];
  return { skill: "research", difficulty: upgrade.level, minutes: Math.max(60, upgrade.level * 120) };
}

/** Research more than this many levels past the researcher is too advanced yet. */
export const SHIP_UPGRADE_RESEARCH_AHEAD = 2;

export type ShipUpgradeRefusal = "not-researched" | "maxed" | "no-slot" | "too-small";

/** Whether a rank of an upgrade can go into a ship, and what building it takes. */
export function shipUpgradeBuild(
  ship: Pick<GameShip, "hullClass" | "upgrades">,
  id: ShipUpgradeId,
  researched: readonly ShipUpgradeId[],
):
  | { ok: true; rank: number; minutes: number; materials: number; difficulty: number }
  | { ok: false; reason: ShipUpgradeRefusal } {
  const upgrade = SHIP_UPGRADES[id];
  const hull = shipHullClass(ship.hullClass);
  if (!hull) return { ok: false, reason: "too-small" };
  const rank = (ship.upgrades?.[id] ?? 0) + 1;
  if (!researched.includes(id)) return { ok: false, reason: "not-researched" };
  if (rank > upgrade.max) return { ok: false, reason: "maxed" };
  // a shuttle or a skiff has no room for a second gun deck
  if (id === "guns" && rank > hull.size) return { ok: false, reason: "too-small" };
  if (shipSlotsFree(ship) < 1) return { ok: false, reason: "no-slot" };
  return {
    ok: true,
    rank,
    minutes: upgrade.hours * 60 * hull.size,
    materials: upgrade.materials * hull.size,
    difficulty: upgrade.level + rank - 1 + hull.size,
  };
}

/** What a ship's upgrades add to its class, for fights, beds and cargo. */
export function shipUpgradeBonus(ship: Pick<GameShip, "hullClass" | "upgrades">) {
  const hull = shipHullClass(ship.hullClass);
  const rank = (id: ShipUpgradeId) => ship.upgrades?.[id] ?? 0;
  return {
    armour: rank("armour"),
    mounts: rank("guns"),
    speed: rank("drive"),
    aim: rank("sensors") * 0.05,
    beds: rank("berths") * Math.max(1, Math.round((hull?.beds ?? 2) / 3)),
    cargo: Math.round((hull?.cargo ?? 0) * 0.25 * rank("cargo")),
  };
}

/** The upgrades built into a ship, in words for the Game Master ("Extra cannon ×2, Crow's nest and spyglass"). */
export function shipUpgradeWords(ship: Pick<GameShip, "hullClass" | "upgrades">): string {
  const line = shipHullClass(ship.hullClass)?.line ?? "sail";
  return SHIP_UPGRADE_IDS.filter((id) => (ship.upgrades?.[id] ?? 0) > 0)
    .map((id) => `${shipUpgradeName(id, line)}${(ship.upgrades![id] ?? 0) > 1 ? ` ×${ship.upgrades![id]}` : ""}`)
    .join(", ");
}
