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

const HOUR_WORDS = ["an", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const HOURS_TOLD =
  /\b(an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})(?:\s+(?:long|slow|full|more|quiet))?\s+hours?\s+(?:later|pass(?:es|ed)?|go(?:es)? by|went by|slips? (?:by|past)|crawls? (?:by|past)|crept (?:by|past)|drag(?:s|ged)? (?:by|on))\b/gi;

/**
 * The hours a reply says went by, in minutes: its own `[world: hours="N"]`, else what its telling says outside anyone's
 * speech ("Six hours pass"). 0 when it says nothing, or tells whole days (Sonnet modern playtest, 2026-12-23: a stakeout
 * told past 23:30 left the clock at 18:02).
 */
export function storyHoursMinutes(content: string): number {
  for (const [, days] of content.matchAll(/\[world:[^\]]*\bdays\s*=\s*"?([^"\s\]]*)/gi)) if (Number(days) > 0) return 0;
  let hours = 0;
  for (const [tag, told] of content.matchAll(/\[world:[^\]]*\bhours\s*=\s*"?(\d+)[^\]]*\]/gi))
    if (!/result\s*=\s*"refused"/i.test(tag)) hours += Number(told);
  if (!hours) {
    const prose = content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
    for (const [, said] of prose.matchAll(HOURS_TOLD)) {
      const word = said!.toLowerCase();
      hours = Math.max(hours, word === "one" ? 1 : Number(word) || HOUR_WORDS.indexOf(word) + 1);
    }
  }
  return Math.min(23, hours) * 60;
}

/** What a reply takes from the party's bags with its own [inventory: action="remove"] or "use" tags. */
export function gameToldRemovals(content: string): Array<{ name: string; count: number }> {
  return [...content.matchAll(createInventoryTagRegex())].flatMap((match) => {
    const tag = parseInventoryTagBody(match[1] ?? "");
    if (tag?.action !== "remove" && tag?.action !== "use") return [];
    return tag.items.map((name) => ({ name, count: tag.count }));
  });
}
