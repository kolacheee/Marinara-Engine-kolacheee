// Life aboard, step 7.7 (approved by the owner 2027-01-01): chases before the guns come out. Before the first round of
// a ship fight the captain chooses to run, to close in, or to stand and fight. Helm, speed and weather settle it: a
// clean run ends the fight before a shot is fired, closing in starts it nearer, and a failed run still opens the range.
// Pure; numbers are mine, to be tuned in play.
import { shipHullClass, type ShipLine } from "./ships.js";
import type { ShipFight, ShipFighter, ShipRange } from "./fight.js";

export const SHIP_CHASE_CHOICES = ["run", "close", "stand"] as const;
export type ShipChaseChoice = (typeof SHIP_CHASE_CHOICES)[number];

/** What the weather does to a chase: fog, rain and storms hide a runner; a calm leaves a sailing ship slow. */
export function shipChaseWeather(weather: string | null | undefined, line: ShipLine): { hide: number; speed: number } {
  const type = (weather ?? "").toLowerCase();
  const hide = /fog|mist|storm|rain|squall|blizzard|snow|nebula|ion|debris/.test(type) ? 2 : 0;
  const wind = line === "sail" || line === "longship" || line === "dhow" || line === "eastern";
  const speed = wind && /calm|clear|heat/.test(type) ? -1 : wind && /wind|gale|storm/.test(type) ? 1 : 0;
  return { hide, speed };
}

const speed = (ship: ShipFighter) =>
  ship.down.includes("drive") ? 0 : (shipHullClass(ship.hullClass)?.speed ?? 4) + (ship.bonus?.speed ?? 0);

/** The chase's odds of going the captain's way: the party ship's speed and helm against the fastest foe's. */
export function shipChaseChance(
  fight: ShipFight,
  helm: number,
  weather: { hide: number; speed: number },
  choice: ShipChaseChoice,
): number {
  const party = fight.ships.find((ship) => ship.side === "party" && !ship.escort)!;
  const fastest = Math.max(0, ...fight.ships.filter((ship) => ship.side === "foe").map(speed));
  const edge = speed(party) + weather.speed + helm / 2 - fastest;
  const hide = choice === "run" ? weather.hide : 0;
  return Math.max(0.05, Math.min(0.95, 0.45 + edge * 0.08 + hide * 0.1));
}

/** The chase played out: the fight as it starts, and what happened, for the log. `roll` is 0 to 1. */
export function shipChase(
  fight: ShipFight,
  choice: ShipChaseChoice,
  opts: { helm: number; weather: { hide: number; speed: number }; roll: number },
): { fight: ShipFight; result: "escaped" | "caught" | "closed" | "held-off" | "stood" } {
  if (choice === "stand" || fight.round > 0 || fight.outcome) return { fight, result: "stood" };
  const won = opts.roll < shipChaseChance(fight, opts.helm, opts.weather, choice);
  const next: ShipFight = { ...fight, ships: fight.ships.map((ship) => ({ ...ship })) };
  const set = (range: ShipRange) => {
    for (const ship of next.ships) if (ship.side === "foe") ship.range = range;
  };
  if (choice === "run") {
    if (won) {
      next.outcome = { kind: "escaped" };
      return { fight: next, result: "escaped" };
    }
    return { fight: next, result: "caught" };
  }
  // closing in: won, the party picks the range; lost, the foes keep their distance a little longer
  set(won ? "close" : "medium");
  return { fight: next, result: won ? "closed" : "held-off" };
}
