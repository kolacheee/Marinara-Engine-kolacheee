// How much of the game is spent at sea is the player's choice (the owner 2027-01-02): ships sail in every setting, and
// a company that only uses its ship to travel or to carry its trade must not be nagged by life aboard. "full" plays it
// all (the crew's mood and mutiny, a voyage event on most crossings); "light" keeps the ship as a way to travel and a
// tool for the business: the crew's mood never turns into mutiny, and voyage events come about an eighth as often.
import { isJsonRecord } from "../../utils/json-record.js";

export const SHIP_LIVES = ["full", "light"] as const;
export type ShipLife = (typeof SHIP_LIVES)[number];

/** Settings where life at sea is the story itself: the full life aboard unless the player picks otherwise. */
const SEAFARING_KITS = new Set(["pirate_isles", "space_opera", "derelict_space", "drowned_world"]);

/** The player's choice, kept in the game's metadata as `gameShipLife`; unset, by the setting. */
export function shipLifeFromMetadata(meta: Record<string, unknown>): ShipLife {
  const raw = meta.gameShipLife;
  if (isJsonRecord(raw) && SHIP_LIVES.includes(raw.life as ShipLife)) return raw.life as ShipLife;
  const kit = meta.gameWorldKit as { id?: unknown } | undefined;
  return typeof kit?.id === "string" && SEAFARING_KITS.has(kit.id) ? "full" : "light";
}

/** How much likelier than a full life's a voyage event is. */
// light: about one long crossing in ten meets something (laptop playtest 2027-01-02: a third still came up on one in four)
export const shipLifeVoyageFactor = (life: ShipLife) => (life === "full" ? 1 : 0.12);
