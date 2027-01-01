// Where a new session's party stands until its first reply tells a place.
import { lastGamePlace } from "@marinara-engine/shared";

/** The last place the session before told, as the tag a reply tells it with; undefined where the party was not in a
 *  town's streets, and the map keeps where it is. A session that told none still stands where it began. */
export function sessionBeginsAt(meta: Record<string, unknown>, replies: readonly string[]): string | undefined {
  if (meta.gameWorldView !== "town") return undefined;
  const begun = typeof meta.gameBeginsAt === "string" ? [meta.gameBeginsAt] : [];
  const place = lastGamePlace([...begun, ...replies]);
  if (!place?.name || place.out) return undefined;
  return `[place: name="${place.name}"${place.size ? ` size="${place.size}"` : ""} result="ok"]`;
}
