/** Eight hours, as a shift taken on the map. */
export const STORY_SHIFT_MINUTES = 8 * 60;

const ASKED_WORK =
  /\b(?:(?:work|do|take|find|pull|put in|ask for)\s+(?:\w+\s+){0,4}(?:shifts?|day(?:['’]s)?\s+(?:work|labou?r)|odd jobs?|paid work|day labou?r)|day['’]?s?\s+(?:work|labou?r)|hire\s+(?:myself|ourselves|us|me)\s+out|works?\s+(?:for\s+)?(?:the|a|all)\s+day\b)/i;
const EARNED = /\[inventory:[^\]]*\baction\s*=\s*"(?:add|earn)"/i;

/**
 * How long a day's hired work told in the story took, in minutes, when the reply says nothing of the time: the player
 * asked to work and the reply pays somebody (company campaign, 12-23: a shift told in the story left the clock standing,
 * so it could be worked over and over in one morning). 0 for any other turn.
 */
export function storyShiftMinutes(content: string, asked = ""): number {
  if (/\[world:[^\]]*\bdays\s*=/i.test(content)) return 0;
  return ASKED_WORK.test(asked) && EARNED.test(content) ? STORY_SHIFT_MINUTES : 0;
}
