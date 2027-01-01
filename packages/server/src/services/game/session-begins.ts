// Where a new session's party stands until its first reply tells a place.
import { createPlaceTagRegex, lastGamePlace } from "@marinara-engine/shared";

/** The last place the session before told, as the tag a reply tells it with; undefined where the party was not in a
 *  town's streets, and the map keeps where it is. A session that told none still stands where it began. */
export function sessionBeginsAt(meta: Record<string, unknown>, replies: readonly string[]): string | undefined {
  if (meta.gameWorldView !== "town") return undefined;
  const begun = typeof meta.gameBeginsAt === "string" ? [meta.gameBeginsAt] : [];
  const place = lastGamePlace([...begun, ...replies]);
  if (!place?.name || place.out) return undefined;
  return `[place: name="${place.name}"${place.size ? ` size="${place.size}"` : ""} result="ok"]`;
}

/** How many of a session's places the next one still knows: enough to tell which town's spot a name is. */
const PLACES_KEPT = 40;

/** The places the sessions before told, oldest first, as the tags that told them. Without them a new session knew no
 *  place, and the party on the map fell back to where the world begins (GURPS playtest N99, 2027-01-01). */
export function sessionPlacesTold(meta: Record<string, unknown>, replies: readonly string[]): string | undefined {
  const before = typeof meta.gamePlacesTold === "string" ? [meta.gamePlacesTold] : [];
  const tags = [...before, ...replies]
    .flatMap((text) => text.match(createPlaceTagRegex()) ?? [])
    .filter((tag) => lastGamePlace([tag])?.name);
  return tags.length ? tags.slice(-PLACES_KEPT).join(" ") : undefined;
}
