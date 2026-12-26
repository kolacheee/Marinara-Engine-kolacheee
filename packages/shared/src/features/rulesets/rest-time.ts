// How long a ruleset's rest takes on the game's clock, read off its name: a ruleset says what a rest gives back, never
// how long it is. Nothing for a rest that is no stretch of time ("Start of a session", "Feed to the full").

/** The minutes a rest takes, 0 where its name tells of none. */
export function rulesetRestMinutes(rest: { id: string; label?: string }): number {
  const said = `${rest.id} ${rest.label ?? ""}`
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\u2019/g, "'");
  if (/\b(?:rise|session|story|scene|new day|between|consequence|recovery|score|hunt|moon)\b/.test(said)) return 0;
  const minutes = /\b(\d+|ten) minutes?\b/.exec(said)?.[1];
  if (minutes) return minutes === "ten" ? 10 : Number(minutes);
  if (/\bweek\b/.test(said)) return 7 * 1440;
  if (/\b(?:night|night's|nights|sleep|camp|long|daily|full rest)\b/.test(said)) return 480;
  if (/\b(?:hour|hour's|short)\b/.test(said)) return 60;
  if (/\bday\b|\bday's\b/.test(said)) return 1440;
  return 0;
}
