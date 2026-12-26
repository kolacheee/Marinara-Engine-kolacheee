// What a ruleset asks of the world (its `world`, Capability API 1.879), worked out: which hours the clock passed, what
// daylight does, how noticed a secret is, and who sits in a town's hidden court. No system is named here: a vampire's
// Masquerade, a werewolf's Veil and a crew's Heat are the same rules with other words.
import type { RulesetWorld, RulesetWorldHour, RulesetWorldWho } from "../../schemas/ruleset-world.schema.js";
import { RULESET_SECRET_MAX } from "../../schemas/ruleset-world.schema.js";
import type { GameWorld } from "./game-world.js";
import { worldCast } from "./people.js";
import { worldCityQuarters } from "./real-cities.js";
import { worldTownHd2dSpec } from "./town-hd2d.js";
import { worldStream } from "./compile.js";

/** Whether a rule is for this sheet. */
export const worldRuleFor = (who: RulesetWorldWho, fields: Readonly<Record<string, unknown>>): boolean =>
  !who || who.is.includes(String(fields[who.field] ?? ""));

// ── The clock ──

const DAY = 24 * 60;
/** The most of one hour's turns played for one stretch of time: a year away does not play three hundred nights. */
export const WORLD_CLOCK_TURNS_MAX = 14;

export interface WorldSun {
  rise: number;
  set: number;
}
/** Each hour passed after `from` up to and with `to` (minutes of the game's clock), in order. */
export function worldHoursPassed(
  from: number,
  to: number,
  sunOn: (day: number) => WorldSun,
): Array<{ at: RulesetWorldHour; minute: number }> {
  const out: Array<{ at: RulesetWorldHour; minute: number }> = [];
  if (!(to > from)) return out;
  for (let day = Math.max(Math.floor(from / DAY), Math.floor(to / DAY) - 60); day <= Math.floor(to / DAY); day++) {
    const sun = sunOn(day);
    for (const [at, minute] of [
      ["midnight", 0],
      ["sunrise", sun.rise],
      ["noon", 12 * 60],
      ["sunset", sun.set],
    ] as const) {
      const when = day * DAY + minute;
      if (when > from && when <= to) out.push({ at, minute: when });
    }
  }
  return out;
}

export const worldSunUp = (minute: number, sunOn: (day: number) => WorldSun): boolean => {
  const sun = sunOn(Math.floor(minute / DAY));
  const now = minute % DAY;
  return now >= sun.rise && now < sun.set;
};

/** Minutes of daylight in a stretch of the clock. */
export function worldDaylightMinutes(from: number, to: number, sunOn: (day: number) => WorldSun): number {
  let lit = 0;
  for (let day = Math.floor(from / DAY); day <= Math.floor(to / DAY); day++) {
    const sun = sunOn(day);
    lit += Math.max(0, Math.min(to, day * DAY + sun.set) - Math.max(from, day * DAY + sun.rise));
  }
  return lit;
}
/** A journey this long is made with stops for shelter: those the sun harms travel while it is down. */
export const WORLD_SHELTERED_TRIP = 10 * 60;

/** The state a sheet is put in as its pool stands. */
export function worldFeedingState(
  low: NonNullable<NonNullable<RulesetWorld["feeding"]>["low"]>,
  value: number,
): string {
  return [...low.steps].sort((a, b) => a.at - b.at).find((step) => value <= step.at)?.value ?? low.otherwise;
}

// ── A secret the world may notice ──

/** One thing that was seen (`by` over 0) or covered up (under 0) in a town. */
export interface WorldBreach {
  day: number;
  by: number;
  note?: string;
}
/** How far each is seen, as the Game Master says it. */
export const WORLD_BREACHES = Object.freeze({ small: 1, open: 2, grave: 4 } as const);
export type WorldBreachSize = keyof typeof WORLD_BREACHES;
export const WORLD_BREACHES_KEPT = 24;

/** How noticed the secret is in a town today, 0 to RULESET_SECRET_MAX: what was seen, forgotten a step at a time. */
export function worldSecretLevel(breaches: readonly WorldBreach[] | undefined, fades: number, day: number): number {
  let level = 0;
  let last = 0;
  const forgotten = (now: number) => Math.floor(Math.max(0, now - last) / Math.max(1, fades));
  for (const breach of breaches ?? []) {
    level = Math.max(0, level - forgotten(breach.day));
    level = Math.max(0, Math.min(RULESET_SECRET_MAX, level + breach.by));
    last = breach.day;
  }
  return Math.max(0, level - forgotten(day));
}
export const worldSecretStage = (secret: NonNullable<RulesetWorld["secret"]>, level: number) =>
  [...secret.stages].sort((a, b) => b.at - a.at).find((stage) => level >= stage.at);

// ── A hidden court ──

/** How the party stands with a town's court, as the story said it. */
export const WORLD_COURT_STANDINGS = Object.freeze([
  "presented",
  "welcome",
  "honored",
  "offence",
  "hunted",
  "pardoned",
] as const);
export const WORLD_BOON_SIZES = Object.freeze(["trivial", "minor", "major", "life"] as const);

export interface WorldBoon {
  /** Who owes it, or is owed it. */
  who: string;
  /** Whether the party is owed it, or owes it. */
  owed: boolean;
  size: string;
  note?: string;
  day: number;
}
export const WORLD_BOONS_MAX = 24;
/** The boons with one change folded in: a new one, or one paid (the oldest with that person, the named size first). */
export function worldBoonsWith(
  boons: readonly WorldBoon[],
  change: { boon: string; who: string; size?: string; note?: string; day: number },
): WorldBoon[] {
  const same = (each: WorldBoon) => each.who.toLowerCase() === change.who.toLowerCase();
  if (change.boon === "paid") {
    const paid = boons.find((each) => same(each) && each.size === change.size) ?? boons.find(same);
    return boons.filter((each) => each !== paid);
  }
  return [
    ...boons,
    {
      who: change.who,
      owed: change.boon === "owed",
      size: WORLD_BOON_SIZES.find((size) => size === change.size) ?? "minor",
      ...(change.note ? { note: change.note } : {}),
      day: change.day,
    },
  ].slice(-WORLD_BOONS_MAX);
}

export interface WorldCourt {
  settlementId: string;
  town: string;
  ruler: { name: string; title: string; house?: string };
  offices: Array<{ name: string; title: string; house?: string }>;
  /** The parts of the town and whose each is. */
  districts: Array<{ name: string; house?: string; holder: string }>;
  sanctuary?: { label: string; at: string };
}
/** About how many people live in a settlement: a real city's as counted, else by its size. */
export function worldPeopleOf(game: GameWorld, settlementId: string): number {
  const place = game.world.places.find((each) => each.id === settlementId);
  const spec = place && worldTownHd2dSpec(game, place.id);
  if (!place || !spec) return 0;
  const counted = game.brief.earth?.cities.find((city) => city.name === place.name)?.pop ?? 0;
  return Math.max(counted, spec.cpop || [250, 1500, 3500][spec.rank]!);
}

const PARTS = ["the old town", "the harbour side", "the station quarter", "the hill", "the factory side", "the market"];

/** Who rules a town out of sight, from the world's seed: the same people on every visit. Null for a small town. */
export function worldCourt(
  game: GameWorld,
  settlementId: string | undefined,
  rules: NonNullable<RulesetWorld["court"]>,
): WorldCourt | null {
  const town = game.world.places.find((place) => place.id === settlementId && place.rank !== undefined);
  if (!town || worldPeopleOf(game, town.id) < rules.people) return null;
  const random = worldStream(game.seed, "court", town.id);
  const pick = <T>(list: readonly T[]): T => list[Math.floor(random() * list.length)]!;
  // Its members are drawn as a small place's people of their own, never the town's.
  const id = `c-${town.id}`;
  const place = { ...town, id, name: town.name, rank: 4, tags: [...town.tags] };
  const drawn = { ...game, frozen: undefined, world: { ...game.world, places: [...game.world.places, place] } };
  const cast = worldCast(drawn, id);
  const names = cast.map((person) => person.name);
  if (!names.length) return null;
  const housed = (title: string, index: number) => ({
    name: names[index % names.length]!,
    title,
    ...(rules.houses.length ? { house: pick(rules.houses) } : {}),
  });
  const offices = rules.offices.map((title, index) => housed(title, index + 1));
  const ruler = housed(rules.ruler, 0);
  const quarters = worldCityQuarters(town.name) ?? PARTS;
  const districts = quarters.slice(0, 5).map((name, index) => {
    const lord = index === 0 ? ruler : housed("", rules.offices.length + 1 + index);
    return { name, holder: lord.name, ...(lord.house ? { house: lord.house } : {}) };
  });
  return {
    settlementId: town.id,
    town: town.name,
    ruler,
    offices,
    districts,
    ...(rules.sanctuary ? { sanctuary: { label: rules.sanctuary.label, at: pick(rules.sanctuary.at) } } : {}),
  };
}

// ── The Game Master ──

/** What the story has left of these rules in a town. */
export interface WorldRulesHere {
  day: number;
  /** Minutes of the game's clock now. */
  minute: number;
  sunOn: (day: number) => WorldSun;
  town?: { id: string; name: string };
  breaches?: readonly WorldBreach[];
  court?: WorldCourt | null;
  standing?: string;
  boons?: readonly WorldBoon[];
}
const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(Math.round(minutes % 60)).padStart(2, "0")}`;
const housed = (one: { name: string; house?: string }) => `${one.name}${one.house ? ` (${one.house})` : ""}`;

/** What the Game Master is told of the ruleset's world rules this turn, with the tags that go with them. */
export function worldRulesText(rules: RulesetWorld, here: WorldRulesHere): string {
  const lines: string[] = [];
  const sun = here.sunOn(Math.floor(here.minute / DAY));
  if (rules.clock?.length)
    lines.push(
      `- The Engine keeps the nights and days on the sheets as the clock passes (${rules.clock
        .map((turn) => `${turn.label ?? turn.rest} at ${turn.at}`)
        .join(", ")}): never write those with a sheet command.`,
    );
  if (rules.daylight) {
    const up = worldSunUp(here.minute, here.sunOn);
    lines.push(
      `- ${rules.daylight.label}: the sun ${up ? "is up" : "is down"}; it rises at ${clock(sun.rise)} and sets at ${clock(sun.set)} today. It harms ${
        rules.daylight.who
          ? `those whose ${rules.daylight.who.field} is ${rules.daylight.who.is.join(" or ")}`
          : "everybody"
      } out under it. The Engine harms them on the map; in the story you do, with the sheet command. Let nobody walk out in it unwarned: as dawn nears, say so and offer shelter.${
        rules.daylight.text ? ` ${rules.daylight.text}` : ""
      }`,
    );
  }
  if (rules.feeding)
    lines.push(
      `- ${rules.feeding.label}: the player may do it from the menu, and the Engine rolls it and fills the pool; what came of it is told to you. In the story, roll it and write the sheet command yourself.${
        rules.feeding.text ? ` ${rules.feeding.text}` : ""
      }`,
    );
  if (rules.secret) {
    const { secret } = rules;
    const town = here.town;
    if (town) {
      const level = worldSecretLevel(here.breaches, secret.fades, here.day);
      const stage = worldSecretStage(secret, level);
      const last = here.breaches?.filter((each) => each.note).at(-1)?.note;
      lines.push(
        `- ${secret.label} in ${town.name}: ${level} of ${RULESET_SECRET_MAX}${stage ? `, ${stage.label}. ${stage.text}` : ", nobody suspects a thing."}${
          last && level ? ` Last: ${last}.` : ""
        } Play this in what people say and who turns up; name no number.`,
      );
    }
    lines.push(
      `- When outsiders see what they must not, say it once: [world: breach="${Object.keys(WORLD_BREACHES).join("|")}" place="Town" note="what was seen"]. When it is hushed up (witnesses dealt with, a story planted, a record lost): [world: cover="${Object.keys(WORLD_BREACHES).join("|")}" place="Town" note="how"].${
        secret.text ? ` ${secret.text}` : ""
      }`,
    );
  }
  const { court } = here;
  if (rules.court && court) {
    lines.push(
      `- ${rules.court.label} of ${court.town}: ${court.ruler.title} ${housed(court.ruler)}${court.offices
        .map((one) => `, ${one.title} ${housed(one)}`)
        .join("")}. Whose the districts are: ${court.districts
        .map((part) => `${part.name}, ${housed({ name: part.holder, ...(part.house ? { house: part.house } : {}) })}`)
        .join("; ")}.${
        court.sanctuary ? ` ${court.sanctuary.label}, where no blood is shed: ${court.sanctuary.at}.` : ""
      } These are who they are: never rename them.${rules.court.hidden ? " Nobody outside knows of them." : ""}${
        rules.court.text ? ` ${rules.court.text}` : ""
      }`,
      here.standing
        ? `- How the party stands with them: ${here.standing}.`
        : `- The party has not been before them yet.`,
      `- When that changes: [world: court="${WORLD_COURT_STANDINGS.join("|")}" place="${court.town}" note="why"].`,
    );
  }
  if (rules.court) {
    if (here.boons?.length)
      lines.push(
        `- Favors: ${here.boons
          .map(
            (boon) =>
              `${boon.owed ? `${boon.who} owes the party` : `the party owes ${boon.who}`} a ${boon.size} one${boon.note ? ` (${boon.note})` : ""}`,
          )
          .join("; ")}.`,
      );
    lines.push(
      `- A favor owed to the party, one it owes, or one repaid: [world: boon="owed|owes|paid" who="Name" kind="${WORLD_BOON_SIZES.join("|")}" note="for what"].`,
    );
  }
  return lines.length ? [`<world_rules>`, ...lines, `</world_rules>`].join("\n") : "";
}
