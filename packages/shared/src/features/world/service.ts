// In service: a knight sworn to a kingdom, a soldier on an army's pay, a spy for a court, an agent of a firm (the owner,
// 2026-12-26: "Do other scenarios where the user is in service to an organization/kingdom/whatever work similarly?").
// The same bargain as a home a group provides (homes.ts), without the home: orders now and then with a fair deadline,
// patience before anybody is dismissed, pay each week, and a higher rank for good work. Leaving is always free to do.

/** What they pay: a week's wage beside the party's own work, a small allowance, or nothing (an oath, a cause). */
export const WORLD_SERVICE_PAYS = Object.freeze(["wage", "small", "none"] as const);
export type WorldServicePay = (typeof WORLD_SERVICE_PAYS)[number];
/** How a service ends. */
export const WORLD_SERVICE_ENDS = Object.freeze(["left", "dismissed"] as const);

export interface WorldService {
  /** Whom they serve: a group, a realm, a town. */
  group: string;
  /** What as, in a few words: "sworn knight", "scout", "informant". */
  role: string;
  /** What they are asked for. */
  duty?: string;
  pay: WorldServicePay;
  /** What they are called now, and how far up that was when it was given. */
  rank?: string;
  rankAt: number;
  /** The unit of theirs the party's company is, led by the player: "Third Company". */
  unit?: string;
  /** The day it began, the day of their last job, and how many they did. */
  day: number;
  served: number;
  jobs: number;
  /** The day it has, at least, for the job it is on now. */
  ordered?: number;
}

export const WORLD_SERVICE_MAX = 3;
/** Days of quiet after a job, and days each step of their patience lasts. */
export const WORLD_SERVICE_QUIET_DAYS = 8;
export const WORLD_SERVICE_DAYS = 12;
/** Jobs done for each step up. */
const STEPS = [2, 5, 9, 14] as const;
export const WORLD_SERVICE_STEPS = STEPS.length;
export const worldServiceLevel = (jobs: number): number => STEPS.filter((need) => jobs >= need).length;
/** Jobs still to do before the next step up, or undefined at the top. */
export const worldServiceNext = (jobs: number): number | undefined => {
  const next = STEPS.find((need) => jobs < need);
  return next === undefined ? undefined : next - jobs;
};

/** Days a job has at the least from when it last moved on, whatever deadline it was given: the road may be long. */
export const WORLD_ORDERS_DAYS = 21;
/** Whether the party is out on a job for them (Sonnet army playtest, 2026-12-26: sent five weeks away, its pay was
 *  stopped on the road for doing nothing). */
export const worldOrdersRun = (ordered: number | undefined, day: number): boolean =>
  ordered !== undefined && day <= ordered;

// ── Command (the owner, 2026-12-26: "Ranks within an organization … (so the player character as a Captain or such),
// with the company that the player controls functioning/being treated as a unit of sorts?") ──

/** How far up a title is, whatever kind of group gives it: nobody's leader, of a few, an officer, a captain, above. */
const TITLES: ReadonlyArray<readonly [number, RegExp]> = [
  [
    4,
    /\b(?:major|colonel|general|marshal|commander|commandant|admiral|commodore|warlord|legate|superintendent|commissioner|director|grand ?master|guildmaster|high \w+|patriarch|matriarch|sect master)\b/iu,
  ],
  [
    3,
    /\b(?:captain|centurion|chief|skipper|shipmaster|chapter ?master|hall ?master|underboss|boss|elder|abbot|abbess|prior|baron(?:et|ess)?|banneret|foreman general)\b/iu,
  ],
  [
    2,
    /\b(?:lieutenant|inspector|first mate|ensign|officer|warden|steward|capo|deacon|quartermaster|senior \w+|master)\b/iu,
  ],
  [
    1,
    /\b(?:sergeant|sgt|corporal|foreman|forewoman|second mate|boatswain|bosun|decurion|journey(?:man|woman)|overseer|\w* ?leader|lead \w+|headman)\b/iu,
  ],
  [
    0,
    /\b(?:private|recruit|novice|apprentice|initiate|cadet|trainee|probationer|constable|deckhand|soldier|guards?(?:man|woman)?|member|associate|errand \w+)\b/iu,
  ],
];
/** People under somebody of each step, those walking with them included. */
const COMMAND = [0, 4, 9, 16, 23] as const;
/** How many of theirs the party may lead by its rank: by the title's own words, else by how often it rose. */
export function worldServiceCommand(service: Pick<WorldService, "rank" | "role" | "rankAt">): number {
  const step = (words: string | undefined) => TITLES.find(([, title]) => title.test(words ?? ""))?.[0];
  return COMMAND[step(service.rank) ?? (service.rankAt || step(service.role) || 0)]!;
}
/** Days between the people a group sends its unit, and how many it sends at once to one that has nobody. */
export const WORLD_MUSTER_DAYS = 6;
export const WORLD_MUSTER_FIRST = 3;

export type WorldServiceState = "busy" | "quiet" | "due" | "warned" | "cut" | "last";
export function worldServiceState(service: Pick<WorldService, "served" | "ordered">, day: number): WorldServiceState {
  if (worldOrdersRun(service.ordered, day)) return "busy";
  const since = day - Math.max(service.served, service.ordered ?? 0) - WORLD_SERVICE_QUIET_DAYS;
  if (since < 0) return "quiet";
  return (["due", "warned", "cut", "last"] as const)[Math.min(3, Math.floor(since / WORLD_SERVICE_DAYS))]!;
}

const same = (a: string, b: string) =>
  a
    .trim()
    .replace(/^the\s+/iu, "")
    .toLowerCase() ===
  b
    .trim()
    .replace(/^the\s+/iu, "")
    .toLowerCase();
/** The service a tag means: by whom it is for, or the only one there is when it names nobody. */
export const worldServiceOf = (services: readonly WorldService[] | undefined, group: string | undefined) =>
  group ? services?.find((each) => same(each.group, group)) : services?.length === 1 ? services[0] : undefined;

/** The services with one change folded in: begun, told again (a new rank, other duties), or ended. */
export function worldServicesWith(
  services: readonly WorldService[],
  change: { service: string; group: string; duty?: string; pay?: string; rank?: string; unit?: string; day: number },
): WorldService[] {
  const before = worldServiceOf(services, change.group);
  const rest = services.filter((each) => each !== before);
  if ((WORLD_SERVICE_ENDS as readonly string[]).includes(change.service)) return rest;
  if (!before && rest.length >= WORLD_SERVICE_MAX) return [...services];
  const pay = WORLD_SERVICE_PAYS.find((each) => each === change.pay) ?? before?.pay ?? "small";
  const rank = change.rank?.trim().slice(0, 60) || before?.rank;
  const raised = !!change.rank && !same(change.rank, before?.rank ?? "");
  const duty = change.duty?.trim().slice(0, 200) || before?.duty;
  const jobs = before?.jobs ?? 0;
  const unit = /^(?:none|no|disbanded)$/iu.test(change.unit?.trim() ?? "")
    ? undefined
    : change.unit?.trim().slice(0, 60) || before?.unit;
  return [
    ...rest,
    {
      group: before?.group ?? change.group,
      role: change.service.trim().slice(0, 80),
      ...(duty ? { duty } : {}),
      pay,
      ...(rank ? { rank } : {}),
      ...(unit ? { unit } : {}),
      rankAt: raised ? worldServiceLevel(jobs) : (before?.rankAt ?? 0),
      day: before?.day ?? change.day,
      served: before?.served ?? change.day,
      jobs,
      ...(before?.ordered !== undefined ? { ordered: before.ordered } : {}),
    },
  ];
}

// ── Pay ──

/** Days between one pay and the next, and the most weeks paid at once. */
export const WORLD_SERVICE_PAY_DAYS = 7;
const PAY_WEEKS_MAX = 8;
/** A week's pay in days of hired work: beside the jobs' own rewards and what the party earns itself. */
const PAY_WORK: Record<WorldServicePay, number> = { wage: 4, small: 1.5, none: 0 };
/** A week's pay when a day's hired work earns `workday`: a quarter more for each step up. */
export const worldServicePay = (service: Pick<WorldService, "pay" | "rankAt">, workday: number): number =>
  PAY_WORK[service.pay] ? Math.max(1, Math.round(PAY_WORK[service.pay] * workday * (1 + 0.25 * service.rankAt))) : 0;
/** The weeks whose pay is due: none while they do nothing for it. `last`: the day they were last paid up to. */
export function worldServiceWeeksDue(service: WorldService, last: number | undefined, day: number): number {
  if (service.pay === "none") return 0;
  const from = Math.max(service.day, last ?? service.day);
  return Math.min(PAY_WEEKS_MAX, Math.max(0, Math.floor((day - from) / WORLD_SERVICE_PAY_DAYS)));
}
export const worldServicePaid = (state: WorldServiceState) => state !== "cut" && state !== "last";

// ── The Game Master ──

const quoted = (text: string) => text.replace(/["[\]]/g, "").trim();
export const worldServiceTag = (service: {
  service: string;
  group: string;
  duty?: string;
  pay?: WorldServicePay;
  rank?: string;
  unit?: string;
}): string =>
  `[world: service="${quoted(service.service)}" group="${quoted(service.group)}"${
    service.rank ? ` rank="${quoted(service.rank)}"` : ""
  }${service.unit ? ` unit="${quoted(service.unit)}"` : ""}${service.duty ? ` duty="${quoted(service.duty)}"` : ""}${service.pay ? ` pay="${service.pay}"` : ""}]`;

/** The tag for a job of theirs the company's own people are on, or have done, without the player. */
export const worldDutyTag = (duty: "begun" | "done" | "failed", group: string, note: string, until?: number): string =>
  `[world: duty="${duty}" group="${quoted(group)}"${until ? ` until="${until}"` : ""} note="${quoted(note).slice(0, 160)}"]`;

/** What the unit is to them, and to the player. */
function commandWords(service: WorldService): string {
  const people = worldServiceCommand(service);
  if (service.unit)
    return ` The party's company is a unit of theirs, "${quoted(service.unit)}", with the player at its head${
      service.rank ? ` as ${service.rank}` : ""
    }${people ? `, of up to ${people} people` : ""}. Their orders are for the whole unit and sized for it, given to the player, who decides who goes; the unit's people take theirs from the player. They call it by its name and count what it does as the unit's own. The Engine brings the people they send it when the player asks for one on the Company page, and they pay and feed them: never pay those yourself. When the story itself has somebody of theirs join the unit, that person joins as any other does, with party_change, while there is room.`;
  return people
    ? ` By that rank it may lead up to ${people} of their people. When the story gives it a command of its own, write the service tag again with unit="the unit's name".`
    : "";
}

const STATE_WORDS: Record<WorldServiceState, string> = {
  busy: "The party is out on a job for them now: they give no other orders, nobody chases it, and its pay goes on. When the job is over, close its thread",
  quiet: "It did a job for them not long ago: they give no new orders now",
  due: "It is time for new orders: soon, when it fits the scene, somebody of theirs (in person, by letter, by a call) gives one job of these kinds, the one they need most now, as a [plot:] thread with their name in from= and a fair deadline. The first ones for a newcomer are in the town or a day or two from it, and none is given less time than the days of travel there and back. Give it once; how the party does it is its own affair",
  warned: "The party has let their orders lie: somebody of theirs says so plainly, once, and what would put it right",
  cut: "The party has long done nothing for them: the Engine has stopped the pay, and they say why. Nobody is dismissed yet",
  last: 'The party has done nothing for them for well over a month, and was warned: they set a day, a week or more away, by which it does its part or is dismissed. Only after that day, told in the story, write service="dismissed"',
};
/** What the Game Master is told of whom the party serves. */
export function worldServiceLines(services: readonly WorldService[] | undefined, day: number | undefined): string[] {
  return (services ?? []).map((each) => {
    const state = day === undefined ? "quiet" : worldServiceState(each, day);
    const up = worldServiceLevel(each.jobs) > each.rankAt;
    return `- The party is in service to ${each.group}: ${each.role}${each.rank ? `, rank ${each.rank}` : ""}. ${
      each.pay === "none"
        ? "They pay nothing for it"
        : `The Engine pays its ${each.pay === "wage" ? "wage" : "allowance"} each week, so never pay it yourself (a reward for one job is yours to give)`
    }.${each.duty ? ` They ask for: ${each.duty}.` : ""} ${STATE_WORDS[state]}.${
      state === "quiet"
        ? ""
        : ` When the party has done such a job, however it went, write [world: duty="done" group="${quoted(each.group)}" note="what it did"]; when it flatly refuses, duty="refused".`
    }${
      up
        ? ` It has earned a step up: have somebody of theirs give it in a scene, with a title that fits them and a little more trust or say, and write [world: service="${quoted(each.role)}" group="${quoted(each.group)}" rank="the new title"].`
        : ""
    }${commandWords(each)}`;
  });
}

export function worldServiceInstructions(): string[] {
  return [
    `- When the players' characters enter somebody's service (sworn to a kingdom, enlisted, hired as an agent, an informant for a court, an apprentice of a guild), or the player says they are in it from the start: [world: service="what as, in a few words" group="Whom they serve" rank="their first title, if any" unit="the unit of theirs the player leads, only if they command one" duty="what they are asked for" pay="${WORLD_SERVICE_PAYS.join("|")}"]. pay: wage for hired or enlisted people, small for an allowance, none for an oath or a cause. One job for a client is no service. When the player has them leave it, service="left"; when they are turned out, service="dismissed". Never keep a player in a service they want to leave: it may have a price in the story, never a locked door.`,
  ];
}
