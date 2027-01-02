// Space weather on a company's starship (the owner 2027-01-02 approved storms that touch the ship, not only people on
// the hull). The weather's effects are world/climate.ts spaceWeatherShipEffects (the space weather thread's numbers);
// this file applies them to ships: systems the weather knocks out while it lasts (they come back by themselves when it
// passes, no repair), and hull worn away hour by hour in a debris shower, armour taking some of it. Only starships, and
// only where the weather is space weather. Pure.
import { spaceWeatherShipEffects } from "../world/climate.js";
import { SHIP_SYSTEMS, shipHullClass, shipMaxHull, type GameShip, type ShipSystem } from "./ships.js";
import { shipUpgradeBonus } from "./upgrades.js";

export type ShipWeatherEffects = ReturnType<typeof spaceWeatherShipEffects>;

/** The space weather where the party is, from chat metadata gameWeather, or null (no weather, or not in space). */
export function shipSpaceWeather(
  meta: Record<string, unknown> | null | undefined,
): { type: string; effects: ShipWeatherEffects } | null {
  const weather = meta?.gameWeather as { type?: unknown; climate?: { zone?: unknown } } | undefined;
  if (!weather || typeof weather.type !== "string" || weather.climate?.zone !== "space") return null;
  const effects = spaceWeatherShipEffects(weather.type);
  const touches =
    effects.systemsDown.length > 0 ||
    effects.hullPerHour > 0 ||
    effects.shieldsPerHour > 0 ||
    effects.hidden ||
    effects.jump !== null ||
    effects.travel !== 1;
  return touches ? { type: weather.type, effects } : null;
}

const isStarship = (ship: Pick<GameShip, "hullClass">) => shipHullClass(ship.hullClass)?.line === "space";

/** The systems the weather has out on this ship while it lasts: what it jams, and the shields while a flare or
 *  radiation drains them as fast as they come up. */
export function shipWeatherDown(ship: Pick<GameShip, "hullClass">, effects: ShipWeatherEffects | null): ShipSystem[] {
  if (!effects || !isStarship(ship)) return [];
  const down = effects.systemsDown.filter((system): system is ShipSystem =>
    (SHIP_SYSTEMS as readonly string[]).includes(system),
  );
  if (effects.shieldsPerHour >= 10 && !down.includes("defence")) down.push("defence");
  return down;
}

/** The ship after `hours` in the weather: hull worn by the debris (a quarter less for each armour upgrade, down to
 *  half), never below 1, for weather wears a ship but does not wreck it. */
export function shipWeatherWear<S extends Pick<GameShip, "hullClass" | "upgrades" | "hull">>(
  ship: S,
  effects: ShipWeatherEffects | null,
  hours: number,
): { ship: S; lost: number } {
  if (!effects || !isStarship(ship) || effects.hullPerHour <= 0 || hours <= 0) return { ship, lost: 0 };
  const cut = Math.max(0.5, 1 - 0.25 * shipUpgradeBonus(ship).armour);
  const lost = Math.min(ship.hull - 1, Math.round((shipMaxHull(ship) * effects.hullPerHour * cut * hours) / 100));
  return lost > 0 ? { ship: { ...ship, hull: ship.hull - lost }, lost } : { ship, lost: 0 };
}
