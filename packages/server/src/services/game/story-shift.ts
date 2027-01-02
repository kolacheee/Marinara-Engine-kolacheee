import { createInventoryTagRegex, parseInventoryTagBody, worldIsFood } from "@marinara-engine/shared";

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
  /\b(an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})(?:\s+(?:long|slow|full|more|quiet|solid|good|whole|unbroken))?\s+hours?\s+(?:later|(?:have |had )?pass(?:es|ed)?|(?:have |had )gone by|go(?:es)? by|went by|slips? (?:by|past)|crawls? (?:by|past)|crept (?:by|past)|drag(?:s|ged)? (?:by|on))\b/gi;

/** Hours told with no number: "You watch for hours", "Hours crawl by" (Sonnet cyberpunk playtest, 2026-12-24: a
 *  stakeout of hours left the clock at 23:10). Taken as three. */
const HOURS_UNTOLD =
  /(?:^|[.!?\n]\s*)(?:the )?hours (?:later|pass(?:ed)?|go by|went by|slip(?:ped)? (?:by|past)|crawl(?:ed)? (?:by|past)|crept (?:by|past)|drag(?:ged)? (?:by|on))\b|\byou (?:all |both )?(?:watch|wait|walk|ride|drive|sit|search|work|travel|march|hike|talk|sail|climb|dig|follow|stand)(?: \w+){0,3} for hours\b(?! (?:to|before|if|until) (?:come|you))/i;
const UNTOLD_HOURS = 3;
/** The most hours one reply's tags move the clock by: ten days. */
const TAGGED_HOURS_MOST = 240;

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
  let minutes = 0;
  for (const [tag, told] of content.matchAll(/\[world:[^\]]*\bminutes\s*=\s*"?(\d+)[^\]]*\]/gi))
    if (!/result\s*=\s*"refused"/i.test(tag)) minutes += Number(told);
  const tagged = hours > 0 || minutes > 0;
  if (!tagged) {
    const prose = content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
    for (const [, said] of prose.matchAll(HOURS_TOLD)) {
      const word = said!.toLowerCase();
      hours = Math.max(hours, word === "one" ? 1 : Number(word) || HOUR_WORDS.indexOf(word) + 1);
    }
    if (!hours && HOURS_UNTOLD.test(prose)) hours = UNTOLD_HOURS;
  }
  // Prose is trusted for less than a day; the Game Master's own tags for a whole journey (Sonnet fantasy playtest,
  // 2026-12-24: four tags of forty hours together moved the clock by twenty-three).
  return Math.min(tagged ? TAGGED_HOURS_MOST * 60 : 23 * 60, hours * 60 + minutes);
}

/**
 * The hours a reply tags after the days it passed, in minutes: a night slept, then two hours on the road (Sonnet wuxia
 * playtest, 2026-12-25). Hours tagged before the new day are part of it.
 */
export function storyHoursAfterDays(content: string): number {
  const days = [...content.matchAll(/\[world:[^\]]*\bdays\s*=[^\]]*\]|\[place:[^\]]*\bday\s*=\s*"?new\b[^\]]*\]/gi)].at(
    -1,
  );
  if (!days) return 0;
  const after = content.slice(days.index + days[0].length);
  return /\[world:[^\]]*\b(?:hours|minutes)\s*=/i.test(after) ? storyHoursMinutes(after) : 0;
}

/**
 * The hours a reply tags before the days it passed, when it moves on to another place between them, in minutes: a night
 * and a morning in town, then two days on the road (Sonnet company playtest, 2026-12-25: ten hours and a day's walk came
 * to fifteen hours on the clock). Hours with no place between them and the days are part of those days.
 */
export function storyHoursBeforeDays(content: string): number {
  const days = /\[world:[^\]]*\bdays\s*=[^\]]*\]/i.exec(content);
  const place = days && [...content.slice(0, days.index).matchAll(/\[place:[^\]]*\]/gi)].at(-1);
  if (!place) return 0;
  const before = content.slice(0, place.index);
  return /\[world:[^\]]*\b(?:hours|minutes)\s*=/i.test(before) ? storyHoursMinutes(before) : 0;
}

const NEW_DAY = /\[place:[^\]]*\bday\s*=\s*"?new\b[^\]]*\]/gi;

/**
 * Whether a reply that brings the party somewhere also tells the night after it: a new day begun once it has arrived
 * (Sonnet wuxia playtest, 2026-12-25: half a day's walk, a room at the inn and a night's sleep in one reply, and the
 * clock counted only the walk).
 */
export function storyNightAfterArrival(content: string): boolean {
  const night = [...content.matchAll(NEW_DAY)].at(-1);
  if (!night) return false;
  const before = content.slice(0, night.index);
  return /\[place:/i.test(before) && nightSlept(before + content.slice(night.index));
}

/** Whether a reply tells a night slept from the evening on and the party awake in the morning after it. */
export function storyNightWakes(content: string, from: { hour: number }): boolean {
  if (from.hour >= 5 && from.hour < 17) return false;
  const prose = content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
  return nightSlept(content) && /\b(?:mornings?|dawn|daybreak|sunrise|first light)\b/iu.test(prose);
}

const PARTY_SLEEPS = /\b(?:you|everyone|everybody|the party) (?:all )?(?:wakes?|woke|awoke|sleeps?|slept)\b/iu;

/** Midnight passed in the few minutes or hours a reply tells: ten minutes over a wound from 23:51 are a new day and no
 *  night's rest (Pathfinder playtest N53, 2026-12-31). */
const onlyPastMidnight = (content: string) => {
  const day = [...content.matchAll(NEW_DAY)].at(-1);
  if (!day || PARTY_SLEEPS.test(content) || /\[world:[^\]]*\bdays\s*=/iu.test(content)) return false;
  if (/\[world:[^\]]*\b(?:hours|minutes)\s*=/iu.test(content.slice(day.index + day[0].length))) return false;
  const before = [
    ...content.slice(0, day.index).matchAll(/\[world:[^\]]*\b(hours|minutes)\s*=\s*"?(\d+(?:\.\d+)?)/giu),
  ];
  const minutes = before.reduce((sum, [, unit, count]) => sum + Number(count) * (/^h/iu.test(unit!) ? 60 : 1), 0);
  return minutes > 0 && minutes < 240;
};

/** The small hours told in figures after hours on the way ("3:49 in the morning"): the new day began under way, not
 *  with a night's rest (MRPG playtest N50, 2026-12-31: a night's march with a friend carried healed everybody). */
const upInTheNight = (content: string) =>
  /\[world:[^\]]*\bhours\s*=/iu.test(content) &&
  !PARTY_SLEEPS.test(content) &&
  // (or in words, "Two in the morning", or with nobody having slept: playtest N54)
  /\b(?:0?[1-4][:.][0-5]\d(?: ?a\.?m\b| in the morning\b)|0[0-4]:[0-5]\d\b|(?:one|two|three|four|[1-4])(?: o['’]clock)? in the morning\b|(?:neither|nobody|no one|none|never|not|without)\b[^.!?\n]{0,30}\b(?:slept|sleep|sleeping)\b)/iu.test(
    content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " "),
  );

const TENDED =
  /\b(?:med(?:ical)?[ -]?(?:berth|bay|bed|pod)s?|sick ?bay|infirmary|hospital|surgeons?)\b|\b(?:patch|stitch|sew|bandag|dress|tend|treat)(?:s|es|ed|ing)?\b[^.!?\n]{0,30}\b(?:wounds?|cuts?|burns?|gash(?:es)?|ribs|shoulder|arm|leg|side|chest|head|you|him|her|them)\b/iu;
const nightSlept = (content: string) =>
  /\b(?:sle(?:ep|eps|pt)|asleep|wak(?:e|es)|woke|awoke|dreamless|overnight|(?:a|the|that) night(?:'s|’s)? (?:rest|sleep))\b/i.test(
    content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " "),
  );

/**
 * What the nights a reply lets pass mend when it says nothing of wounds: a night slept as a rest does, and so do three
 * days or more gone by; a night or two nobody is said to have slept through, half. Days told in passing used to mend
 * nothing, and a companion began a fight on wounds from a week before (Sonnet company playtest, 2026-12-25).
 */
export function storyNightMends(content: string): "full" | "half" | undefined {
  if (/\[mend:/i.test(content) || upInTheNight(content) || onlyPastMidnight(content)) return undefined;
  const newDay = [...content.matchAll(NEW_DAY)].length > 0;
  const days = [...content.matchAll(/\[world:[^\]]*\bdays\s*=\s*"?(\d+(?:\.\d+)?)/gi)].reduce(
    (sum, [, count]) => sum + Number(count),
    0,
  );
  // (or hours in a sickbay with somebody to see to them: a hero carried out of a lost fight met the next one with 1 HP,
  // space playtest, 2027-01-02)
  if (!newDay && days < 1) return storyHoursMinutes(content) >= 4 * 60 && TENDED.test(content) ? "half" : undefined;
  return days >= 3 || (newDay && nightSlept(content)) ? "full" : "half";
}

/**
 * How far the clock still is from the morning when a reply begins a new day with its place tag and its hours don't
 * reach it (Sonnet company playtest, 2026-12-25: from 15:32, an untold evening, eight hours slept and "a new day", and
 * the clock stood at 23:52). The clock is already past those hours. 0 for a new day begun after midnight, or reached,
 * and for a day begun by a rest on the map (`rested`) unless the evening came after it.
 */
export function storyNewDayLag(
  content: string,
  from: { day: number; hour: number; minute: number },
  clock: { day: number; hour: number; minute: number },
  rested = false,
): number {
  if (from.hour < (rested ? 17 : 5) || ![...content.matchAll(NEW_DAY)].length) return 0;
  // (only ten minutes past midnight, or a night on the road, the clock is right as it is)
  if (clock.day !== from.day && (onlyPastMidnight(content) || upInTheNight(content))) return 0;
  // (nor does a night of hours told that ends before dawn wait for it: eight hours from 20:25 stood at 08:04, Pathfinder
  // playtest N102, 2027-01-01)
  if (clock.day === from.day + 1 && clock.hour >= 4 && storyHoursMinutes(content) >= 6 * 60) return 0;
  const small = clock.day === from.day + 1 && clock.hour < 5 && from.hour >= 12;
  if (clock.day !== from.day && !small) return 0;
  // Arriving deep in the night with nobody asleep, the new day is only its first minutes (Pixelforge game, 2026-12-31:
  // a party that came late at night stood at 07:00).
  if (!PARTY_SLEEPS.test(content) && !nightSlept(content) && storyDayPartLag(content, { hour: 7, minute: 0 }) < 0)
    return small ? 0 : 1440 + 10 - clock.hour * 60 - clock.minute;
  const morning = (small ? 0 : 1440) + 7 * 60 - clock.hour * 60 - clock.minute;
  return morning + storyDayPartLag(content, { hour: 7, minute: 0 }, 0);
}

const DAY_COUNTS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** A trip's length in the player's own words: "walk to Stormhallow, two days on the road". */
const TRIP_ASKED =
  /\b(one|two|three|four|five|six|seven|eight|nine|ten|\d{1,2}) days?(?:['’]s?)? (?:(?:on|down|up|along) the (?:road|trail|river|way|coast|track)|on (?:foot|horseback)|by (?:road|cart|boat|rail|car)|away|off|out|there|(?:walk|ride|drive|sail|travel|journey|march|trip)\b)/giu;
/**
 * What a reply's days and hours come to when they are the trip the player set out on, in minutes: the whole trip, though
 * only some of it was tagged as days (Sonnet company playtest, 2026-12-25: "exactly two days on foot", told as nine hours,
 * a day and fourteen hours, moved the clock by one day). 0 when the tags fall well short of the trip, or it has no length.
 */
export function storyTripMinutes(content: string, asked = ""): number {
  const trips = [...asked.matchAll(TRIP_ASKED)];
  if (trips.length !== 1) return 0;
  const word = trips[0]![1]!.toLowerCase();
  const trip = (Number(word) || DAY_COUNTS.indexOf(word) + 1) * 24;
  let hours = 0;
  for (const [tag] of content.matchAll(/\[world:(?![^\]]*\b(?:dear|cheap|deed|event)\s*=)[^\]]*\]/giu)) {
    if (/result\s*=\s*"refused"/iu.test(tag)) continue;
    hours += 24 * Number(/\bdays\s*=\s*"?(\d+)/iu.exec(tag)?.[1] ?? 0);
    hours += Number(/\bhours\s*=\s*"?(\d+)/iu.exec(tag)?.[1] ?? 0);
  }
  return hours >= trip - 12 && hours <= trip + 12 ? trip * 60 : 0;
}
/**
 * A reply with the days it tags beyond the trip the player set out on taken off, the last ones first (Sonnet company
 * playtest, 2026-12-25: "two days on the road" tagged as two days and then one more on arrival, and the clock three days
 * on). Unchanged where the player named no length, or named two, or the reply tags its days once.
 */
export function storyTripDaysHeld(content: string, asked = ""): string {
  const trips = [...asked.matchAll(TRIP_ASKED)];
  const days = (tag: string) => Number(/\bdays\s*=\s*"?(\d+)/iu.exec(tag)?.[1] ?? 0);
  const tags = [
    ...content.matchAll(/\[world:(?![^\]]*\b(?:dear|cheap|deed|event)\s*=)[^\]]*\bdays\s*=[^\]]*\]/giu),
  ].filter(([tag]) => days(tag) > 0);
  if (trips.length !== 1 || tags.length < 2) return content;
  const word = trips[0]![1]!.toLowerCase();
  let over = tags.reduce((sum, [tag]) => sum + days(tag), 0) - (Number(word) || DAY_COUNTS.indexOf(word) + 1);
  let held = content;
  for (const tag of tags.reverse()) {
    if (over <= 0) break;
    const off = Math.min(over, days(tag[0]));
    over -= off;
    const left = days(tag[0]) - off;
    held =
      held.slice(0, tag.index) +
      (left ? tag[0].replace(/(\bdays\s*=\s*"?)\d+/iu, `$1${left}`) : "") +
      held.slice(tag.index + tag[0].length);
  }
  return held;
}

/** A stretch of time the player lets go by: "the next three weeks go by", "we spend two weeks at work". */
const COUNT = `(a|one|two|three|four|five|six|seven|eight|nine|ten|\\d{1,2})`;
const WAIT_ASKED = new RegExp(
  `\\b(?:(?:the|for the|over the|let the) next ${COUNT} (days?|weeks?|months?)|(?:let|have|spend|wait|skip|pass|rest) (?:for |ahead )?(?:another |the )?${COUNT} (?:more )?(days?|weeks?|months?)|(?:live|work|train|stay|settle in|keep (?:at it|going)|lie low|rest up|lay low|remain)(?: \\w+){0,4} for (?:another |the next )?${COUNT} (days?|weeks?|months?)|${COUNT} (days?|weeks?|months?) (?:pass|go by|slip by|roll by))\\b`,
  "giu",
);
/** A telling that says how far such a stretch got before something broke in on it. */
const STOPPED_SHORT =
  /\b(?:(?:on|by|until|till|before) the (?:\w+[- ])?(?:\w+(?:st|nd|rd|th)|last|second|third) (?:day|night|morning|afternoon|evening|week)|(?:first|second|third|fourth|fifth|sixth|\w+teenth) (?:day|night|morning|afternoon|evening|week)|\w+ (?:days?|weeks?) (?:in|into|later|on|pass|go by|gone)|until|cut short|interrupt\w*|breaks? (?:in|off)|halfway)\b/iu;
/**
 * A reply with the days of a stretch the player asked to pass made whole, when it tags fewer and never says it stopped
 * short (Sonnet vampire playtest, 2026-12-25: "the next three weeks go by", told to their end and tagged as six days).
 */
export function storyWaitDaysWhole(content: string, asked = ""): string {
  const waits = [...asked.matchAll(WAIT_ASKED)];
  if (waits.length !== 1) return content;
  const [count, unit] = waits[0]!.slice(1).flatMap((part) => part?.toLowerCase() ?? []) as [string, string];
  const days =
    (Number(count) || Math.max(1, DAY_COUNTS.indexOf(count) + 1)) *
    (unit.startsWith("week") ? 7 : unit.startsWith("month") ? 30 : 1);
  const tags = [...content.matchAll(/\[world:\s*days\s*=\s*"?(\d+)"?\s*\]/giu)];
  const told = tags.reduce((sum, [, each]) => sum + Number(each), 0);
  if (days > 60 || !told || told >= days || STOPPED_SHORT.test(content.replace(/\[[^\]]*\]/gu, " "))) return content;
  const last = tags.at(-1)!;
  return `${content.slice(0, last.index)}[world: days="${Number(last[1]) + days - told}"]${content.slice(last.index + last[0].length)}`;
}

const TENS = ["twenty", "thirty", "forty", "fifty"];
const SPOKEN_CLOCK = new RegExp(
  `(^|[.!?…\\n]\\s*)(?:it(?:['’]s| is) (?:now |already |nearly |almost |just past |past )?)?(${HOUR_WORDS.join("|").replace("an", "one")})[- ](fifteen|(?:${TENS.join("|")})(?:-five)?)(?=[.,;:!?…]| (?:in the (?:morning|evening|afternoon)|on (?:a|an|the|this|\\w+day)|of a|and|when|as)\\b)`,
  "giu",
);
const ON_THE_HOUR = new RegExp(
  `(^|[.!?…\\n]\\s*)(?:it(?:['’]s| is) (?:now |already |nearly |almost |just past |past )?)?(${HOUR_WORDS.join("|").replace("an", "one")}|\\d{1,2}) o['’]clock\\b`,
  "giu",
);
/** "It has just gone eleven", "gone eleven on the first night of March": an hour, never "gone two days". */
const GONE_HOUR = new RegExp(
  `\\bgone (${HOUR_WORDS.join("|").replace("an", "one")})(?=[.,;:!?…]| (?:on|at|in|and|when|by|o['’]clock)\\b)`,
  "giu",
);
const hourOf = (word: string) =>
  Number(word) || (/^one$/iu.test(word) ? 1 : HOUR_WORDS.indexOf(word.toLowerCase()) + 1);
/** "Six-forty, and the market is still dark" in figures, so it is read as a clock's (Sonnet modern playtest,
 *  2026-12-25: the clock stood at 06:00), and "Six o'clock on the first of March" (supernatural playtest, same day: the
 *  game opened at 22:20). */
const spokenAsFigures = (prose: string) =>
  prose
    // "It's **10:30 at night**" (Pathfinder playtest N59, 2026-12-31: half past ten read as nothing, and the clock at 08:00)
    .replace(/\*+/g, "")
    .replace(
      /\b(\d{1,2}[:.]\d{2}) (?:in the (morning|afternoon|evening)|at (night))\b/giu,
      (said, time: string, part?: string) => {
        const hour = Number.parseInt(time, 10);
        if (hour < 1 || hour > 12) return said;
        const early = part ? part.toLowerCase() === "morning" : hour < 6 || hour === 12;
        return `${time} ${early ? "a" : "p"}m`;
      },
    )
    .replace(SPOKEN_CLOCK, (_, before: string, hour: string, minutes: string) => {
      const [ten, five] = minutes.toLowerCase().split("-");
      const past = ten === "fifteen" ? 15 : (TENS.indexOf(ten!) + 2) * 10 + (five ? 5 : 0);
      return `${before}It is ${hourOf(hour)}:${past}`;
    })
    .replace(GONE_HOUR, (_, hour: string) => `. It is ${hourOf(hour)}:00`)
    .replace(ON_THE_HOUR, (_, before: string, hour: string) => `${before}It is ${hourOf(hour)}:00`);

const CLOCK_TIME = String.raw`(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?`;
/** The narrator telling what the clock says now: "The dashboard clock reads 22:06", "It's 11:30 p.m.". */
const CLOCK_SAYS = new RegExp(
  String.raw`\b(?:(?:clock|phone|watch|display|screen|dashboard|timestamp|chronometer|time)\b[^.!?\n]{0,30}\b(?:reads?|says?|shows?|is|glows?|blinks?|ticks? over to)|it(?:['’]s| is)(?: now| already| nearly| almost| just past| past)?)\s+${CLOCK_TIME}(?![\d%]|\s*(?:minutes?|hours?|dollars?|credits?|degrees?|°|years?|days?|per|of|to|in the|more|blocks?|miles?|km)\b)`,
  "gi",
);

/** A sentence that opens with the hour it happens at: "By 19:40, the hold is ...", "At 07:14, the lander ..." (whole
 *  space game N103, 2027-01-02: the clock stayed at 03:40). */
const CLOCK_STANDS = new RegExp(
  String.raw`(?:^|[.!?*_”"]\s+|\n\s*[*_]*)(?:By|At) (?:exactly |about )?${CLOCK_TIME},`,
  "g",
);

/**
 * How far the clock lags behind the hour a reply tells outside anyone's speech, in minutes, when it says so in figures
 * with the minutes or am/pm (Sonnet modern playtest, 2026-12-24: the story at 22:06 and the clock at 10:02). 0 when it
 * tells none, or an hour the clock has only just passed.
 */
export function storyClockLag(content: string, now: { hour: number; minute: number }, within = 6 * 60): number {
  return storyClockRead(content, now, within) ?? 0;
}

/** Whether the last hour a reply tells in figures is the one the clock already shows, give or take a few minutes. */
export function storyClockStands(content: string, now: { hour: number; minute: number }): boolean {
  const early = (now.hour * 60 + now.minute + 1440 - 15) % 1440;
  const read = storyClockRead(content, { hour: Math.floor(early / 60), minute: early % 60 }, 6 * 60);
  return read !== undefined && read <= 30;
}

/** How far on the hour told is, or undefined where the reply tells none. */
function storyClockRead(content: string, now: { hour: number; minute: number }, within: number): number | undefined {
  // A clock read before the night the reply goes on to tell is not what it says now (Genesys playtest N42, 2026-12-31:
  // "16:20" at the clinic's door, then a night's sleep, and the morning stood at 16:20).
  const night = [...content.matchAll(NEW_DAY)].at(-1);
  const since = night ? content.slice(night.index + night[0].length) : content;
  const prose = spokenAsFigures(
    since
      .replace(/\[[^\]]*\]/g, " ")
      // a scene's own heading: "Day 2 of spring — 06:00"
      .replace(/\bDay \d+\b[^.!?\n]{0,30}?[—–,·-]\s*(?=\d{1,2}:\d{2}\b)/giu, " It is ")
      .replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " "),
  );
  let lag = 0;
  let figures = false;
  for (const [, h, m, half] of [...prose.matchAll(CLOCK_SAYS), ...prose.matchAll(CLOCK_STANDS)].sort(
    (a, b) => a.index - b.index,
  )) {
    if (m === undefined && !half) continue;
    let hour = Number(h);
    if (hour > 23 || Number(m ?? 0) > 59 || (half && (hour < 1 || hour > 12))) continue;
    if (half) hour = (hour % 12) + (/^p/i.test(half) ? 12 : 0);
    const at = (minuteOfDay: number) => (((minuteOfDay - now.hour * 60 - now.minute) % 1440) + 1440) % 1440;
    const told = hour * 60 + Number(m ?? 0);
    // figures up to twelve without am or pm can be either half of the day: only a few hours on is surely meant
    const either = !half && hour >= 1 && hour <= 12;
    figures = true;
    lag = either ? Math.min(at(told), at(told + 720)) : at(told);
    if (either && lag > within) lag = 0;
  }
  if (!lag) {
    // "You wake at eight" with the clock at 7:32 (Sonnet space playtest, 2026-12-25)
    const woke =
      /\b(?:wakes?|woke|gets? up|got up) (?:up )?at (?:just past |around |about )?(\d{1,2}|\p{L}+)(?![\d:.]\d|\p{L})/iu.exec(
        prose,
      )?.[1];
    const hour = woke ? Number(woke) || (/^one$/i.test(woke) ? 1 : HOUR_WORDS.indexOf(woke.toLowerCase()) + 1) : 0;
    const late = hour >= 4 && hour <= 12 ? hour * 60 - now.hour * 60 - now.minute : 0;
    if (late > 0 && late <= 3 * 60) lag = late;
  }
  if (!figures && !lag) return undefined;
  return lag <= 16 * 60 ? lag : 0;
}

/** What a reply takes from the party's bags with its own [inventory: action="remove"] or "use" tags. */
export function gameToldRemovals(content: string): Array<{ name: string; count: number; who?: string }> {
  return [...content.matchAll(createInventoryTagRegex())].flatMap((match) => {
    const tag = parseInventoryTagBody(match[1] ?? "");
    if (tag?.action !== "remove" && tag?.action !== "use") return [];
    return tag.items.map((name) => ({ name, count: tag.count, ...(tag.who ? { who: tag.who } : {}) }));
  });
}

/** Words that say a thing is lost, not eaten. */
const LOST =
  /\b(?:throw(?:s|ing|n)?|threw|toss(?:es|ed|ing)?|dump(?:s|ed|ing)?|jettison\w*|discard\w*|ditch(?:es|ed)?|spoil(?:s|ed|t)?|rott(?:ed|en|ing)|mould\w*|mold(?:y|ed)|contaminat\w*|ruin(?:s|ed)?|stolen|steals?|stole|los(?:es?|t|ing)|burn(?:s|ed|t)?|spill(?:s|ed|t)?|washed|vent(?:s|ed)?|confiscated|destroyed|gives? away|gave away|given away)\b/iu;
const FOOD = /\b(?:food|rations?|provisions|supplies|meals?|ration packs?)\b/iu;

/** Whether what a reply takes from the bags is food told as lost, by it or by the player's line before it: the days told
 *  with it were not eaten from that food (playtests N108 and N109, 2027-01-02: seven packs thrown out, two days told, and
 *  nobody was hungry). */
export function storyFoodLost(said: string, reply: string): boolean {
  const names = gameToldRemovals(reply).map(({ name }) => name.toLowerCase());
  if (!names.length) return false;
  return `${said}\n${reply.replace(/\[[^\]]*\]/gu, " ")}`
    .split(/(?<=[.!?])\s+|\n+/u)
    .some(
      (sentence) =>
        LOST.test(sentence) &&
        !/\b(?:not|never|nothing|without losing|don['’]t|didn['’]t)\b/iu.test(sentence) &&
        (FOOD.test(sentence) || names.some((name) => sentence.toLowerCase().includes(name))),
    );
}

const TAKES =
  "(?:drag|pull|take|rip|tear|tug|yank|wrench|strip|lift|snatch|cut|unbuckle|haul|kick)(?:s|es)?|took|tore|dragg?ed|pulled|yanked|wrenched|stripped|lifted|snatched|pries|pried|tugged|kicked";
/** Told as gone from its bearer: "Your sword belt, shield and pack are gone", "Rough hands drag the shield off your arm". */
const TAKEN_AWAY = new RegExp(
  `\\b(?:is|are|was|were|has been|have been) (?:all |both |now )?(?:gone|taken|confiscated|seized|carried off|stripped (?:from|off))\\b|\\b(?:${TAKES})\\b[^.!?]{0,60}\\b(?:off|from|out of|away)\\b|\\b(?:confiscate|seize|disarm|relieve)[sd]?\\b`,
  "iu",
);
/** The party's own doing, or what has not happened. */
const NOT_TAKEN =
  /^(?:you|we)\b(?! (?:are|were|have been) (?:disarmed|stripped|relieved))|\b(?:sheath|scabbard|if|unless|will|would|could|might|don['’]t|doesn['’]t|not|never|nobody|no one)\b/iu;
const ALL_GEAR = /\b(?:weapons|gear|packs?|bags?|belongings|possessions|equipment|everything you (?:carry|own))\b/iu;

/**
 * What the last reply told as taken from the party while its bags still hold it, as a reminder for the next: in a lost
 * fight the captors carried off sword, shield and pack, and the player kept all 45 things (Sonnet D&D playtest,
 * 2026-12-28). Empty when nothing was taken or the reply took it out itself.
 */
export function storyTakenText(
  reply: string,
  stacks: ReadonlyArray<{ name: string; holder?: string | null }>,
  party: readonly string[] = [],
): string {
  if (gameToldRemovals(reply).length) return "";
  const firsts = party.flatMap((name) => name.trim().split(/\s+/u)[0]?.toLowerCase() || []);
  const told = reply
    .replace(/\[[^\]]*\]/gu, " ")
    .replace(/"[^"]*"|“[^”]*”|«[^»]*»/gu, " ")
    .split(/(?<=[.!?])\s+|\n+/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => TAKEN_AWAY.test(sentence) && !NOT_TAKEN.test(sentence))
    .filter((sentence) => {
      const own = sentence.toLowerCase();
      // (one of the party who takes something is no thief of it)
      if (firsts.some((name) => own.startsWith(name) && !/^['’]/u.test(own.slice(name.length)))) return false;
      return /\b(?:your|you|our|us)\b/u.test(own) || firsts.some((name) => own.includes(name));
    })
    .join(" ")
    .toLowerCase();
  if (!told) return "";
  const words = new Set(told.split(/[^\p{L}]+/u));
  const named = stacks.filter((stack) => {
    const own =
      stack.name
        .toLowerCase()
        .replace(/\([^)]*\)/gu, " ")
        .match(/\p{L}{3,}/gu)
        ?.at(-1) ?? "";
    // "sword" of the story is the longsword of the bags
    return !!own && [...words].some((word) => word === own || (word.length > 4 && own.endsWith(word)));
  });
  const all = ALL_GEAR.test(told);
  if (!named.length && !(all && stacks.length)) return "";
  const list = named
    .slice(0, 10)
    .map((stack) => (stack.holder ? `${stack.name} (${stack.holder})` : stack.name))
    .join(", ");
  return [
    "Your last reply told that somebody took things from the party, but wrote no tag for it, so the party still has them.",
    list ? `Still in the bags: ${list}.` : "",
    all ? "The rest of what they carried was told as taken too." : "",
    'In this reply, write [inventory: action="remove" item="Item" count="1" who="Name"] once for each thing that is really gone. If the party has it back or never lost it, write nothing.',
  ]
    .filter(Boolean)
    .join(" ");
}

const EATERS =
  "you|we|they|everyone|everybody|all (?:three|four|five|six|of (?:you|them|us))|(?:the|your) (?:party|company|crew|group|companions?)|each of (?:you|them|us)|the (?:two|three|four|five|six) of (?:you|them|us)";
const ATE =
  "eat|eats|ate|devours?|devoured|wolf(?:s|ed)? (?:it|them|the \\w+) down|wolf(?:s|ed)? down|(?:finish|clean|empty|scrape|share|tuck into)(?:es|s|ed|d|ied)? (?:(?:the|your|their|a|an|every|hot|last) ){0,3}(?:meals?|food|bowls?|plates?|stew|supper|dinner|breakfast|lunch|bread|soup|porridge)";
const MEAL_TOLD = new RegExp(`\\b(?:${EATERS})\\b[^.!?\\n]{0,40}\\b(?:${ATE})\\b`, "i");
const MEAL_SERVED =
  /\b(?:(?:two|three|four|five|six|a|\d) (?:\w+ ){0,2}(?:bowls?|plates?|helpings?) of (?:[\w-]+ ){0,4}(?:stew|soup|beans?|rice|noodles?|porridge|gruel|broth|chili|food|meat|congee|dumplings?|pottage))\b/i;
/** A hunger told as stilled, and what was shared out between them: "You tear the pack into quarters and pass the
 *  flatbread around the table" (space playtest, 2027-01-02: the party told as eating went on starving). */
const MEAL_SHARED =
  /\bhunger\b[^.!?\n]{0,20}\b(?:loosens?|eases?|eased|fades?|faded|dulls?|dulled|quiets?|recedes?|lets go|is gone|settles?)\b|\b(?:you|we|they)\b[^.!?\n]{0,40}\b(?:splits?|tears?|tore|divides?|divided|shares?|shared|pass(?:es|ed)?)\b[^.!?\n]{0,60}\b(?:rations?|packs?|loaf|bread|flatbread|food|tins?|jerky|strips)\b[^.!?\n]{0,40}\b(?:quarters|halves|thirds|(?:two|three|four|five|six) ways|between (?:you|them|us)|among (?:you|them|us)|a?round)\b/i;
const NO_MEAL =
  /\b(?:not|never|nothing|haven['’]t|hasn['’]t|didn['’]t|don['’]t|can['’]t|cannot|could|would|will|if|before|want|need|hungry enough|afford|smell|steal|imagine|remember)\b/i;

/**
 * Whether a reply feeds the party on the spot: a sentence, outside anyone's speech, in which it eats a meal or is served
 * one (Sonnet wasteland playtest, 2026-12-23: three bowls of stew with bread each, and the party went on starving).
 */
export function storyMealTold(content: string): boolean {
  const prose = content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
  return prose
    .split(/(?<=[.!?])\s+|\n+/)
    .some(
      (sentence) =>
        !NO_MEAL.test(sentence) &&
        (MEAL_TOLD.test(sentence) || MEAL_SERVED.test(sentence) || MEAL_SHARED.test(sentence)),
    );
}

/** The words that put the party far from any port although the map has it at the dock: days told out there are eaten from
 *  the bags ("a week from any station", two days told, and nobody was hungry: space playtest N111, 2027-01-02). */
export function storyFarOut(content: string): string | undefined {
  // (or its own place tag says so: "Open sea, adrift", told two days with no food, pirate playtest N113, 2027-01-02)
  const spot = [...content.matchAll(/\[place:[^\]]*\bname="([^"]*)"/giu)].at(-1)?.[1];
  if (spot && /\b(?:adrift|becalmed|open (?:sea|ocean|water|space)|high seas|mid-?ocean|deep space)\b/iu.test(spot))
    return spot;
  const prose = content.replace(/\[[^\]]*\]/g, " ");
  return /\b(?:hours?|days?|weeks?|months?|far|light-?years?) (?:away )?from (?:any|the nearest|every) (?:\w+ )?(?:station|port|dock|harbou?r|settlement|colony|town|village|land|shore|coast)\b|\b(?:drift(?:s|ing)?|adrift|becalmed)\b[^.!?\n]{0,40}\b(?:in|through|on|upon) (?:the )?(?:deep|open|empty|outer)\b/iu.exec(
    prose,
  )?.[0];
}

/** Whether a reply takes food from the bags because it is eaten: the player used it, or the reply tells a meal ("a fine
 *  breakfast of hard biscuit"). A party that used its rations stayed hungry (Turn-Based playtest N110, 2027-01-02). */
export function ownFoodEaten(content: string, asked: string | null | undefined): boolean {
  const names = gameToldRemovals(content).map(({ name }) => name);
  if (!names.some((name) => worldIsFood(name)) || storyFoodLost(asked ?? "", content)) return false;
  const prose = content.replace(/\[[^\]]*\]/g, " ");
  return (
    /\b(?:use|eat|share|have|open|finish)\b/iu.test(asked ?? "") ||
    /\b(?:breakfast|lunch|dinner|supper|meal|eats?|ate|eaten)\b/iu.test(prose)
  );
}

/** The parts of a day an opening is set in, each with the hour it stands for. */
const DAY_PARTS: ReadonlyArray<readonly [RegExp, number]> = [
  [/\bmidnight\b/i, 0],
  [/\b(?:dawn|daybreak|sunrise|first light|sun (?:is )?(?:comes|coming|rises|rising) ?(?:up)?)\b/i, 6],
  [/\bmorning\b/i, 8],
  [/\b(?:noon|midday)\b/i, 12],
  [/\bafternoon\b/i, 15],
  [
    /\b(?:dusk|sunset|sundown|twilight|nightfall|evening|sun (?:is )?(?:goes|going|went|sets|setting) ?(?:down)?)\b/i,
    19,
  ],
  [/\b(?:to)?night\b/i, 22],
];
/** Another day's or a coming hour: "last night", "by morning", "every evening", "the night shift",
 *  "that's tonight" said in the morning. */
const OTHER_HOUR =
  /\b(?:(?:last|every|each|most|other|one|some|yesterday|tomorrow|by|until|till|before|since|next|good|all)\s+(?:the\s+)?(?:mid)?(?:night|dawn|daybreak|sunrise|morning|noon|midday|afternoon|dusk|sunset|sundown|twilight|nightfall|evening)|(?:that['’]?s|that is|is|for|be|happens?)\s+(?:tonight|this evening)|(?:earlier\s+)?this\s+morning|night\s+(?:before|shift|market|club|watch|school|bus|train)|(?:morning|evening)\s+(?:shift|star|gown|paper|prayers?|bus|train))\b/gi;

/** An hour the telling has come to: "By midday on the fourth day the mine road comes into view" (live playtest, 2027-01-01:
 *  the first light before it was taken for the hour, and the clock went on to the next dawn). */
const BY_THEN =
  /((?:^|[.!?…]["”]?\s+|\n\s*))by\s+((?:the\s+)?(?:dawn|daybreak|sunrise|morning|noon|midday|afternoon|dusk|sunset|sundown|nightfall|evening)\b)(?![^.!?\n]*\b(?:will|would|must|should|shall|has to|have to|needs?|could|might|may|can|tomorrow|['’]ll)\b)/giu;

/** An hour the opening looks ahead to, in the middle of a sentence: "and at midnight the train carries it away" (Sonnet
 *  builder playtest, 2027-01-01: the heist began at its own deadline). */
const AT_A_LATER_HOUR =
  /(?<=[\p{L}\p{N},;:–—-]\s+)at\s+(?:midnight|noon|midday|dawn|daybreak|sunrise|first light|dusk|sunset|sundown|nightfall)\b(?=[^.!?\n]*\b(?:will|leaves?|departs?|sails?|carries|takes|closes?|opens?|ends?|begins?|starts?|arrives?|comes?|goes|is gone|must|has to)\b)/giu;

/** A night told by what lights it, with no word for the hour. (Sonnet Werewolf playtest, 2026-12-27: a full moon over the
 *  scrapyard, near eleven, under a clock at 08:00.) */
const NIGHT_LIGHT =
  /\b(?:moon(?:light|lit)|(?:the|a|full|half|new|crescent|gibbous|swollen|pale) moon\s+(?:is|hangs?|rises?|sits?|rides?|climbs?|shines?|looks?|slides?|lies|stands?|burns?|over|above|low|high|behind)|(?:under|by) (?:the|a) (?:\w+ )?moon|(?:yard|streets?|city|town|village|sky|river|road) (?:is|are|lies?|stands?) (?:already |all )?dark|stars (?:are )?(?:out|overhead|above|wheel)|sodium (?:lamps?|lights?)|street ?(?:lights?|lamps?) (?:buzz|hum|flicker|burn|glow|throw|spill|pool))/iu;

/**
 * The hour the first telling of a game is set at, for a clock nobody has set yet: by a clock it reads out, else by the
 * first part of the day it names (Sonnet cyberpunk playtest, 2026-12-24: the story opened at night in a town at 08:09).
 * Null when it says neither.
 */
export function storyOpeningClock(written: string): { hour: number; minute: number } | null {
  // "a little past eleven" is as good a clock as "eleven o'clock"
  const content = written.replace(
    /\b(?:(?:it is |it['’]s )?(?:a (?:little|bit)|just|shortly|not long|well) (?:past|after|gone)|(?:it is|it['’]s) (?:almost|nearly|close to|going on|past)) (one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)(?=[,.;:!]| and\b)/giu,
    "it is $1 o'clock",
  );
  const prose = content
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ")
    .replace(AT_A_LATER_HOUR, " ")
    .replace(OTHER_HOUR, " ");
  const partIn = (text: string) =>
    DAY_PARTS.flatMap(([words, hour]) => {
      const at = text.search(words);
      return at < 0 ? [] : [{ at, hour }];
    }).sort((a, b) => a.at - b.at)[0];
  // An hour with its half of the day is the hour itself: "At 3:40 in the morning" opened at 08:00 (Sonnet V20
  // playtest, 2026-12-27).
  const HOURS = "one two three four five six seven eight nine ten eleven twelve".split(" ");
  const told =
    /(?<!\b(?:by|until|till|before|since|after|leaves at|opens at|closes at|tomorrow at)\s)\b(\d{1,2})(?:[:.](\d{2}))?\s*(?:o['’]clock\s+)?(a\.?m\b|p\.?m\b|in the (?:morning|afternoon|evening)\b|at night\b)/iu.exec(
      spokenAsFigures(prose).replace(
        new RegExp(`\\b(${HOURS.join("|")})(?=\\s+(?:in the (?:morning|afternoon|evening)|at night)\\b)`, "giu"),
        (word) => String(HOURS.indexOf(word.toLowerCase()) + 1),
      ),
    );
  const [hourTold, minuteTold] = [Number(told?.[1]), Number(told?.[2] ?? 0)];
  if (told && hourTold >= 1 && hourTold <= 12 && minuteTold < 60) {
    const late =
      /^p|afternoon|evening/iu.test(told[3]!) || (/night/iu.test(told[3]!) && hourTold >= 6 && hourTold < 12);
    return { hour: (hourTold % 12) + (late ? 12 : 0), minute: minuteTold };
  }
  // "The sun goes down at 5:32" opened at 08:07 (Sonnet V20 playtest, 2026-12-27).
  const sun =
    /\bsun\s+(?:is\s+)?(goes|going|went|sets|setting|comes|coming|came|rises|rising|rose)\b(?:\s+(?:up|down))?\s+at\s+(\d{1,2})[:.](\d{2})\b/iu.exec(
      prose,
    );
  if (sun && Number(sun[2]) >= 1 && Number(sun[2]) <= 12 && Number(sun[3]) < 60)
    return { hour: (Number(sun[2]) % 12) + (/^(?:go|went|set)/iu.test(sun[1]!) ? 12 : 0), minute: Number(sun[3]) };
  // Told in none of the prose, the scene's own picture says it ("Station Square at dusk"), or a greeting ("Evening,
  // Dana"): the station clock's 5:52 was taken for the morning's (Sonnet modern playtest, 2026-12-25).
  const named =
    partIn(prose) ??
    partIn(content.match(/\[bg:([^\]]*)\]/i)?.[1] ?? "") ??
    partIn(content.match(/["“](?:good )?((?:morning|afternoon|evening)\b[,.!])/i)?.[1] ?? "") ??
    (NIGHT_LIGHT.test(prose) ? { hour: 22 } : undefined);
  // the clock is looked for from a few hours before that part of the day, so "9:40" at night is the evening's
  const from = { hour: ((named?.hour ?? 8) + 19) % 24, minute: 59 };
  let lag = storyClockLag(content, from, 10 * 60);
  // "The 9:40 from the coast" has just come in (Sonnet modern playtest, 2026-12-24)
  const [, h, m] =
    prose.match(/\bthe\s+(\d{1,2})[:.](\d{2})\s+(?:(?:train|bus|coach|ferry|boat|flight)\s+)?from\b/i) ?? [];
  if (!lag && h && Number(h) < 24 && Number(m) < 60) {
    const after = (hour: number) => (hour * 60 + Number(m) - from.hour * 60 - from.minute + 2880) % 1440;
    lag = Number(h) <= 12 ? Math.min(after(Number(h)), after(Number(h) + 12)) : after(Number(h));
  }
  const at = from.hour * 60 + from.minute + lag;
  if (lag > 0) return { hour: Math.floor(at / 60) % 24, minute: at % 60 };
  return named ? { hour: named.hour, minute: 0 } : null;
}

/** A sentence that opens on the new morning ("Dawn comes up grey", "By morning the rain has stopped"). */
const MORNING_COMES =
  /(?:^|[.!?…]["”]?\s+|\n\s*)(?:(?:at|by|then|with|it is|it['’]s)\s+)?(?:the\s+)?(?:(?:next|following|grey|gray|pale|cold|red|early)\s+)?(dawn|daybreak|sunrise|first light|morning)\b(?!['’]s|\s+(?:is|was)\s+(?:still\s+)?(?:\w+\s+)?(?:hours?|far|away|off)|\s+(?:will|would|had|tomorrow))[^.!?\n]*/giu;
/**
 * How far to move an evening's or night's clock on when a reply that told no hours opens a scene on the next morning
 * (wuxia playtest, 2026-12-25: dawn told three times under a clock at 19:00). 0 when it tells none, or goes on to
 * another part of the day.
 */
export function storyMorningLag(content: string, clock: { hour: number; minute: number }): number {
  if (clock.hour >= 4 && clock.hour < 17) return 0;
  const prose = content.replace(/\[[^\]]*\]/g, " ").replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ");
  const come = [...prose.matchAll(MORNING_COMES)].filter(([said]) => !/\b(?:tomorrow|had|would)\b/iu.test(said)).at(-1);
  if (!come) return 0;
  const rest = prose.slice(come.index + come[0].length);
  if (/\b(?:noon|midday|afternoon|dusk|sunset|nightfall|evening|tonight|midnight)\b/iu.test(rest)) return 0;
  const hour = /^morning$/iu.test(come[1]!) ? 7 : 6;
  return (((hour * 60 - clock.hour * 60 - clock.minute) % 1440) + 1440) % 1440;
}

/** A night gone by on the way or behind the party: "in the night it has picked up a second rhythm", "that night you camp",
 *  "he limps the rest of the night" (Sonnet company playtest, 2026-12-25: a morning's and an afternoon's clock were put on
 *  to ten at night by them). */
const NIGHT_PASSED =
  /\b(?:(?:in|through|during|over|after|all through|the rest of|the first|the second|the third|half) (?:the |that |a )?(?:mid)?night|(?:that|a|near) (?:mid)?night)\b/giu;

/** An hour with its half of the day, which is that hour and no other part of it: "Two in the morning". */
const HOUR_OF_DAY =
  /\b(\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)(?:[:.](\d{2}))?(?: o['’]clock)? (?:in the (morning|afternoon|evening)|at (night))\b/giu;

/** An hour with no half of the day: "half past eleven", "a quarter to six", "nine o'clock". */
const CLOCK_SAID =
  /\b(?:(half|(?:a )?quarter|five|ten|twenty) (past|to) (one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})|(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2}) o['’]clock)\b(?! (?:in the|at night|tomorrow))/giu;
const MINUTES_SAID: Record<string, number> = { half: 30, quarter: 15, "a quarter": 15, five: 5, ten: 10, twenty: 20 };

/** The hours a part of the day may be told at, from and to, in the order of DAY_PARTS. */
const PART_HOURS: ReadonlyArray<readonly [number, number]> = [
  [23, 25],
  [5, 8],
  [6, 12],
  [11, 14],
  [12, 18],
  [17, 22],
  [20, 29],
];
/**
 * How far to move the clock, on or back, after a reply that told of days going by, so it stands in the part of the day
 * the telling ends in (Sonnet playtests, 2026-12-24: "the sixth afternoon" under a clock at 20:37). 0 when it already
 * does, when the reply names none, or when that part is too far off to be what was meant.
 */
export function storyDayPartLag(content: string, clock: { hour: number; minute: number }, back = 10 * 60): number {
  const prose = content
    // the scene's picture says when it is as well as the telling does ("the Bridge Gate in afternoon light")
    .replace(/\[bg:([^\]]*)\]/gi, " $1. ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/"[^"]*"|“[^”]*”|«[^»]*»/g, " ")
    .replace(BY_THEN, "$1$2")
    .replace(OTHER_HOUR, " ")
    .replace(NIGHT_PASSED, " ");
  const last = DAY_PARTS.flatMap(([words, hour], part) => {
    const all = [...prose.matchAll(new RegExp(words.source, "gi"))];
    return all.length ? [{ at: all.at(-1)!.index, hour, span: PART_HOURS[part]! }] : [];
  }).sort((a, b) => b.at - a.at)[0];
  const now = clock.hour * 60 + clock.minute;
  // The hour read out after any word for the time of day is when it is, in the half of the day the clock is nearer to (live
  // playtest, 2026-12-31: "It's half past eleven" at the end of a long trip, and the dusk before it set the clock back).
  const said = [...prose.matchAll(CLOCK_SAID)].at(-1);
  if (said && (!last || said.index > last.at)) {
    const word = (said[3] ?? said[4])!.toLowerCase();
    const hour = (Number(word) || HOUR_WORDS.indexOf(word) + 1 || 1) % 12;
    const minutes = said[1] ? MINUTES_SAID[said[1].toLowerCase()]! * (said[2]!.toLowerCase() === "to" ? -1 : 1) : 0;
    const off = ((((hour * 60 + minutes - now) % 720) + 720) % 720) as number;
    const near = off > 360 ? off - 720 : off;
    // Only a little off: the clock knows better than a sign on a wall or a time agreed on.
    return last && Math.abs(near) > 30 && Math.abs(near) <= 120 && (near > 0 || -near <= back) ? near : 0;
  }
  if (!last) return 0;
  // (MRPG playtest N57, 2026-12-31: a night walked through to "Two in the morning" stood at eight)
  const exact = [...prose.matchAll(HOUR_OF_DAY)].at(-1);
  if (exact && last.at >= exact.index && last.at < exact.index + exact[0].length) {
    const word = exact[1]!.toLowerCase();
    const hour = (Number(word) || HOUR_WORDS.indexOf(word) + 1 || 1) % 12;
    const late = !exact[3] || exact[3].toLowerCase() !== "morning";
    const told = (hour + (late && !(exact[4] && hour < 6) ? 12 : 0)) * 60 + Number(exact[2] ?? 0);
    const on = (((told - now) % 1440) + 1440) % 1440;
    if (on <= 6 * 60) return on;
    return 1440 - on <= back && 1440 - on > 30 ? on - 1440 : 0;
  }
  const [from, to] = [last.span[0] * 60, last.span[1] * 60];
  if ((now >= from && now <= to) || (now + 1440 >= from && now + 1440 <= to)) return 0;
  const on = (((last.hour * 60 - now) % 1440) + 1440) % 1440;
  // after a walk on the map (`back` 0) the clock knows better than the telling
  if (on <= (back ? 12 : 6) * 60) return on;
  return 1440 - on <= back ? on - 1440 : 0;
}

/** The hours told that a walk on the map did not take, in minutes: a walk's own time is on the clock already, and the
 *  telling may round it, so only four hours or more beyond it count as hours of their own. */
export function hoursBesideWalk(told: number, walkDays: number): number {
  const more = told - walkDays * 24 * 60;
  return more >= 4 * 60 ? Math.round(more) : 0;
}

/** The minutes a reply tells beside a rest already on the clock. A few are what came after it, as many as were slept are
 *  the rest told again, twice as many came after it too (sixteen hours to the next evening, after eight in a bunk: whole
 *  space game N103, 2027-01-02), and some more than it are the rest and what came after. */
export const toldBesideRest = (told: number, rested: number): number =>
  told < 4 * 60 || told >= 2 * rested ? told : told > rested + 90 ? told - rested : 0;
