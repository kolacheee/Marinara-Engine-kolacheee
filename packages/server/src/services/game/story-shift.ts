import { createInventoryTagRegex, parseInventoryTagBody } from "@marinara-engine/shared";

/** Eight hours, as a shift taken on the map. */
export const STORY_SHIFT_MINUTES = 8 * 60;

const ASKED_WORK =
  /\b(?:(?:work|do|take|find|pull|put in|ask for)\s+(?:\w+\s+){0,4}(?:shifts?|day(?:['’]s)?\s+(?:work|labou?r)|odd jobs?|paid work|day labou?r)|day['’]?s?\s+(?:of\s+)?(?:work|labou?r)|hire\s+(?:myself|ourselves|us|me)\s+out|works?\s+(?:for\s+)?(?:the|a|all)\s+day\b)/i;
const EARNED = /\[inventory:[^\]]*\baction\s*=\s*"(?:add|earn)"/i;

/** The shift told to its end without a word of pay (Sonnet company playtest, 2026-12-23: a whole shift told till evening,
 *  no wage tag, and the clock stood still). */
const WORKED = /\b(?:shift|work(?:ed|ing|s)?|labou?r(?:ed|s|ing)?|haul(?:ed|ing|s)?|toil(?:ed|s)?)\b/i;
const EVENING =
  /\b(?:evening|dusk|sunset|sundown|nightfall|twilight|quitting time|(?:end|close) of (?:the|your|their) (?:day|shift)|day['’]s end|the (?:day|shift) (?:is|was) (?:done|over))\b/i;

/**
 * How long a day's hired work told in the story took, in minutes, when the reply says nothing of the time: the player
 * asked to work and the reply pays somebody (company campaign, 12-23: a shift told in the story left the clock standing,
 * so it could be worked over and over in one morning). 0 for any other turn.
 */
export function storyShiftMinutes(content: string, asked = ""): number {
  // days="0" says no whole day passed, which a shift is not
  for (const [, days] of content.matchAll(/\[world:[^\]]*\bdays\s*=\s*"?([^"\s\]]*)/gi))
    if (Number(days) !== 0) return 0;
  return ASKED_WORK.test(asked) && (EARNED.test(content) || (WORKED.test(content) && EVENING.test(content)))
    ? STORY_SHIFT_MINUTES
    : 0;
}

/** What a reply takes from the party's bags with its own [inventory: action="remove"] or "use" tags. */
export function gameToldRemovals(content: string): Array<{ name: string; count: number }> {
  return [...content.matchAll(createInventoryTagRegex())].flatMap((match) => {
    const tag = parseInventoryTagBody(match[1] ?? "");
    if (tag?.action !== "remove" && tag?.action !== "use") return [];
    return tag.items.map((name) => ({ name, count: tag.count }));
  });
}
