// Where a new session's party stands until its first reply tells a place.
import { createPlaceTagRegex, lastGamePlace, type RulesetDefinition } from "@marinara-engine/shared";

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

/** Whether a session ended before anybody got what its ruleset gives for one: the player ended it from the menu, and the
 *  Game Master had no last word (Genesys playtest N101, 2027-01-01). Only for a ruleset that says it pays by the session. */
export function sessionEndsUnpaid(
  definition: RulesetDefinition | null | undefined,
  replies: readonly string[],
): boolean {
  const text = definition?.sheet.advancement?.text;
  if (!text || !/\b(?:a|each|per|every|good) session/iu.test(text) || replies.length === 0) return false;
  return !awardGiven(replies);
}

const awardGiven = (replies: readonly string[]): boolean =>
  replies.some((reply) =>
    (reply.match(/\[sheet:[^\]]*\]/giu) ?? []).some(
      (tag) =>
        /\bop\s*=\s*"?advance\b/iu.test(tag) && /\bby\s*=/iu.test(tag) && !/\bresult\s*=\s*"?refused/iu.test(tag),
    ),
  );

/** Whether the new session's Game Master still has that award to give: in its first replies, until one of them did. */
export const sessionAwardOwed = (meta: Record<string, unknown>, replies: readonly string[]): boolean =>
  meta.gameSessionUnpaid === true && replies.length <= 3 && !awardGiven(replies);

/** What the Game Master is told about it until the new session's first reply is written. */
export const SESSION_UNPAID_LINE =
  "THE LAST SESSION'S AWARD IS STILL OWED: it ended before anybody got it. Give it in this reply, by what the sheets say about awards, with one sheet tag for everybody, and tell it in half a sentence.";
