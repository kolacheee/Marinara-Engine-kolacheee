// Life aboard, step 7.4 (approved by the owner 2027-01-01): watches. The crew aboard stand one, two or three watches
// (shifts) in turn. One watch leaves everyone tired, so they do worse at their stations; with two or three, the crew
// are rested but only the watch on duty is awake at night, so a night attack finds the rest asleep for the first round
// and groggy for the second. Pure; numbers are mine, to be tuned in play.
import { isJsonRecord } from "../../utils/json-record.js";

export type ShipWatchCount = 1 | 2 | 3;
/** Kept in the game's metadata as `gameShipWatches`. */
export interface ShipWatches {
  count: ShipWatchCount;
}

export function shipWatchesFromMetadata(meta: Record<string, unknown>): ShipWatches {
  const raw = meta.gameShipWatches;
  const count = isJsonRecord(raw) ? Number(raw.count) : 2;
  return { count: count === 1 || count === 3 ? count : 2 };
}

/** The night, when only the watch on duty is awake: from 8 in the evening to 6 in the morning. */
export const shipNight = (hour: number) => hour >= 20 || hour < 6;

/** Each of the crew's watch, in turn down the list (the order the company keeps them in). */
export const shipWatchOf = (watches: ShipWatches, crew: readonly string[], name: string) =>
  Math.max(0, crew.indexOf(name)) % watches.count;

/** The watch on duty at an hour of the day: the day split evenly from 6 in the morning. */
export const shipWatchOnDuty = (watches: ShipWatches, hour: number) =>
  Math.floor(((((hour - 6) % 24) + 24) % 24) / (24 / watches.count));

/** A crew member's skill at a station in a ship fight's round, after their watch: tired on a single watch, asleep in
 *  the first round of a night attack (-1: nobody is at that station) and groggy in the second when off duty. */
export function shipWatchSkill(
  skill: number,
  watches: ShipWatches,
  crew: readonly string[],
  name: string,
  at: { hour: number; round: number },
): number {
  if (watches.count === 1) return Math.max(0, skill - 1);
  if (!crew.includes(name) || !shipNight(at.hour)) return skill;
  if (shipWatchOf(watches, crew, name) === shipWatchOnDuty(watches, at.hour)) return skill;
  return at.round <= 1 ? -1 : at.round === 2 ? Math.max(0, skill - 2) : skill;
}

/** The watches for the Game Master. */
export function shipWatchesLine(watches: ShipWatches): string {
  return watches.count === 1
    ? "- The crew stand a single watch: everyone works all day and is tired."
    : `- The crew stand ${watches.count} watches in turn, so at night most of them are asleep below.`;
}
