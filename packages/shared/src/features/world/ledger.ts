import { COMPANY_BUILDINGS, COMPANY_STATIONS } from "../game-company.js";
// A world's ledger: what the story does to the world. The Game Master writes a deed or a
// fact as a `[world: ...]` tag in its reply, answered in place against the world and the kinds of change
// it allows. The ledger is those answered tags in the visible replies, oldest first, so a swipe, a
// regeneration, a deleted message, a branch and a checkpoint all take a world change back or keep it,
// exactly as they do the place. Nothing is stored beside the replies. The present world is the compile,
// then the history, then the ledger folded over them; the seed never overwrites what the story did.
// In play the fold also steps the world as the Game Master says time passes, a week at a
// time, with the party where the replies last put it, so its own business goes on around the story.
// ──────────────────────────────────────────────
import {
  WORLD_HOME_ENDS,
  WORLD_HOME_HOWS,
  WORLD_HOME_STATUSES,
  worldHomeLine,
  worldHomeLetFromStart,
  worldHomeOwners,
  worldHomePrice,
  worldHomesInstructions,
  worldHomesWith,
  WORLD_HOME_KEY,
  type WorldHome,
  worldHomeHeldAs,
} from "./homes.js";
import {
  WORLD_BREACHES,
  WORLD_BREACHES_KEPT,
  WORLD_COURT_STANDINGS,
  worldBoonsWith,
  type WorldBoon,
  type WorldBreach,
  type WorldBreachSize,
} from "./world-rules.js";
import {
  WORLD_SERVICE_ENDS,
  WORLD_SERVICE_PAYS,
  worldServiceInstructions,
  WORLD_ORDERS_DAYS,
  worldServiceOf,
  worldServicesWith,
  type WorldService,
} from "./service.js";
import { WORLD_CHANGE_KINDS, type WorldChangeKind } from "../../schemas/world-kit.schema.js";
import { lastGamePlace } from "../../utils/game-place-tag.js";
import { readGmTagAttributes } from "../../utils/skill-check-tag.js";
import type { WorldPlace, WorldProsperity } from "./compile.js";
import {
  WORLD_PLAY_BUILD_UP,
  WORLD_STEP_DAYS,
  stepWorld,
  worldFortuneBand,
  worldSettlementOf,
  worldTravelDays,
  type WorldEngineState,
  type WorldNews,
  type WorldPending,
} from "./engine.js";
import { worldCaravanEnds, worldCaravans } from "./roads.js";
import { worldCrewNamed, worldCrewStood, worldCrewsAtStart, worldCrewTiesAtStart, worldHasCrews } from "./survivors.js";
import { worldFrontEnds, worldWarAtStart, worldWarBegins, worldWarEnds, worldWarNow, worldWarTold } from "./war.js";
import type { GameWorld } from "./game-world.js";
import { worldHistory } from "./history.js";
import { WORLD_DEAR } from "./dearth.js";
import {
  worldDeedTold,
  worldGrudgeNamed,
  worldLegendFolded,
  worldLegendInstructions,
  type WorldGrudge,
  type WorldSaga,
} from "./legend.js";
import { worldPeoples, type WorldPeopleTemper } from "./peoples.js";
import { WORLD_PEOPLE_TEMPERS } from "../../schemas/world-brief.schema.js";
import { WORLD_SUCCESSIONS } from "./chronicle.js";
import { worldCastNow, type WorldDeathInPlay, type WorldPerson } from "./people.js";

/** What the story can do to a world, and the kind of change each one is. */
export const WORLD_DEED_KINDS = Object.freeze({
  help: "fortunes",
  hinder: "fortunes",
  befriend: "rivalry",
  set_against: "rivalry",
  improve: "fortunes",
  damage: "crime",
  ally: "rivalry",
  betray: "rivalry",
  take: "conflict",
  destroy: "conflict",
  crown: "leadership",
  fall: "catastrophe",
} as const satisfies Record<string, WorldChangeKind>);
export type WorldDeed = keyof typeof WORLD_DEED_KINDS;
const DEEDS = Object.keys(WORLD_DEED_KINDS) as WorldDeed[];

export interface WorldLedgerEntry {
  deed?: WorldDeed;
  fact?: "place" | "group" | "people" | "stands";
  /** Where in its town a place stands (fork): beside this other place, building or part of town. */
  near?: string;
  /** A people's temper, when the story says it (generator 9). */
  temper?: string;
  /** The group a deed is done to, or the first of two. */
  group?: string;
  /** The second group of `befriend` and `set_against`. */
  with?: string;
  place?: string;
  /** Who `crown` makes a group's head. */
  who?: string;
  /** A fact's new place or group, and where it is or what kind. */
  name?: string;
  in?: string;
  kind?: string;
  seat?: string;
  note?: string;
  /** Time passing: how many days, 1 to 365. */
  days?: string;
  /** Time passing within a day: how many hours, 1 to 23. The clock takes it; the world's own business does not. */
  hours?: string;
  /** The same in minutes, less than a day: a taxi ride, a wait for a bus. */
  minutes?: string;
  /** Something the Game Master narrates beyond the party, of a kind of change (`kind`). */
  event?: string;
  /** A pending outcome the Game Master holds, and on which ground; or lets go. */
  hold?: string;
  ground?: string;
  release?: string;
  /** Where an answered place tag put the party, read from the replies, never written. */
  at?: string;
  /** A named person who died (the chronicle), and who takes up their work: by name, and how they are kin. */
  died?: string;
  successor?: string;
  relation?: string;
  /** People who came to a place: refugees or settlers, and where from (any words). */
  arrived?: string;
  origin?: string;
  /** A home of the players' characters (homes.ts): the house in words, its owners, how it came to them (or
   *  went), what it cost or its month's rent, and the kind of house it is. */
  building?: string;
  stations?: string;
  shop?: string;
  market?: string;
  owned?: string;
  owner?: string;
  how?: string;
  price?: string;
  status?: string;
  /** What a group expects for a home it provides; without `owned`, what the party did about it: done or refused. */
  duty?: string;
  /** What outsiders saw of a ruleset's secret in a town, and what covered it up (world-rules.ts): how much. */
  breach?: string;
  cover?: string;
  /** How the party stands with a town's hidden court; and a favor owed, owing or paid, with `who` and its size (`kind`). */
  court?: string;
  boon?: string;
  /** An office of the court that somebody (`who`) holds now. */
  office?: string;
  /** With `service`: the unit of theirs the party's company is, or "none". */
  unit?: string;
  /** With `duty="begun"`: the game day the job is to be done by. */
  until?: string;
  /** Whom the party serves (service.ts): as what, or how it ended; with `group`, `duty`, its rank and pay. */
  service?: string;
  rank?: string;
  pay?: string;
  /** The 3D town's house for a home ("p<plot>"), when the Engine wrote the tag at its door. */
  house?: string;
  /** What the party did in a war (war.ts): its id, the side that gained by it and how much, or a peace it made. */
  war?: string;
  side?: string;
  by?: string;
  peace?: string;
  /** The party has come to know of a hidden war (war.ts). */
  known?: string;
  /** What became of traders on the road (roads.ts): the trip's id, and how it ended. */
  /** The world's day by the game's clock as a reply began, written by the Engine: hours add up to days for the world. */
  clock?: string;
  caravan?: string;
  end?: string;
  /** What the party did for a survivor group, or against it (survivors.ts): the group's name, and "with" or "against". */
  crew?: string;
  stood?: string;
  /** What a settlement's shops ask more for, or less, because the story says so (dearth.ts). */
  dear?: string;
  cheap?: string;
  /** What people will tell of the party (legend.ts), how it is told, and how widely (`by`). */
  legend?: string;
  mood?: string;
  /** Somebody who will not forgive the party: over what, a move they made, or `end` when it is settled. */
  grudge?: string;
  over?: string;
  moved?: string;
  /** Only ever the first entry: the living world a session starts from (W11), folded on from. */
  from?: WorldFold;
}

/** The living world as a game's earlier sessions left it: the present, and the settlement
 *  the party was in. A session folds its own turns on from it, so a change to how the world steps never
 *  remakes the weeks earlier sessions played. */
export interface WorldFold {
  present: WorldPresent;
  partyAt?: string;
}

/** The world as the story has left it. */
export interface WorldPresent extends WorldEngineState {
  /** How each settlement is doing, in the band its fortune is in. */
  prosperity: Record<string, WorldProsperity>;
  /** The party's standing with each group it has dealt with (-100 to 100). */
  standing: Record<string, number>;
  /** Places the story added. */
  places: Array<{ id: string; name: string; parentId: string }>;
  /** Peoples who are not human the story brought in (generator 9): what they are, and the world place
   *  they live by. Missing from a fold made before them. */
  peoples?: Array<{ name: string; kind: string; home: string; temper?: WorldPeopleTemper; note?: string }>;
  /** What the story did at each place, oldest first. */
  done: Record<string, string[]>;
  /** Every deed at a known place in the order it was done, across places. */
  deeds: Array<{ placeId: string; text: string }>;
  /** How many deeds the party has done: with its holdings, how far its word reaches. */
  renown: number;
  /** What the party did that people tell, and who has not forgiven it (legend.ts). Missing from a fold made before them. */
  sagas?: WorldSaga[];
  grudges?: WorldGrudge[];
  /** The places the party took, and for which group. */
  taken: Record<string, string>;
  /** The named people who died in play, in order, and their successors when the story named them; the
   *  settlement they lived in. Missing from a fold made before them. */
  deaths?: Array<WorldDeathInPlay & { placeId: string }>;
  /** People who came to a settlement in play. Missing from a fold made before them. */
  arrivals?: Array<{ placeId: string; origin: string; kind: "refugees" | "settlers"; day: number }>;
  /** The homes the players' characters own or rent. Missing from a fold made before them. */
  homes?: WorldHome[];
  /** Whom the players' characters serve. Missing from a fold made before them. */
  service?: WorldService[];
  /** What a ruleset's world rules keep (world-rules.ts): what was seen in each town, how each town's court stands to the
   *  party, and favors owed. Missing from a fold made before them. */
  breaches?: Record<string, WorldBreach[]>;
  courts?: Record<string, string>;
  /** Who holds which office of a town's court, where the story says so: by town, then by office. */
  offices?: Record<string, Record<string, string>>;
  boons?: WorldBoon[];
  /** Where the story put a town's places (fork): this building of the settlement stands near that one, as
   *  the lore says. Missing from a fold made before them. */
  stands?: Array<{ placeId: string; what: string; near: string }>;
}

/** The two grounds on which the Game Master may hold a pending outcome (worldgen plan section 7). */
export const WORLD_HOLD_REASONS = Object.freeze(["no-sense", "no-agency"] as const);
/** The most days one tag may pass. */
export const WORLD_DAYS_CAP = 365;
const FORTUNE_OF: Record<WorldProsperity, number> = { struggling: 20, modest: 50, thriving: 80 };

// A body never holds "[", so each tag is read in one pass: a tag opener repeated without a "]" cannot
// make every start scan to the end of the reply.
const WORLD_TAG = /\[world:([^[\]]*)\]/gi;
const LEDGER_TAG = /\[(world|place):([^[\]]*)\]/gi;
// A site the Game Master opened (`[map: reveal ...]`, or gone into by name with `[map: name="..."]`) stays
// open in the sessions after. Only site locks read these carried tags: no map opens from them. A band the
// story set (`[danger:]`, region spawns) holds in the sessions after too.
const CARRIED_TAG =
  /\[(?:(?:world|place|story|danger):|map:(?!\s*leave\b)(?![^[\]]*\baction\s*=\s*"leave"))[^[\]]*\]/gi;
const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`);
const clamp = (value: number) => Math.max(-100, Math.min(100, value));

function tagValues(body: string): Map<string, string> {
  return new Map(
    readGmTagAttributes(body).map((attribute) => [
      attribute.key.trim().toLowerCase(),
      attribute.rawValue
        .trim()
        .replace(/^["']|["']$/g, "")
        .replace(/[\s"[\]]+/g, " ")
        .trim()
        // (ended at a word: "Survivors fled south or" is what the Journal would keep of a longer one)
        .replace(/^(?=.{201})(.{1,198})\s.*$/su, "$1…")
        .slice(0, 200),
    ]),
  );
}

function serialize(entry: WorldLedgerEntry, answer: { result: "ok" } | { result: "refused"; reason: string }): string {
  const parts = Object.entries(entry)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key}="${value}"`);
  parts.push(`result="${answer.result}"`);
  if (answer.result === "refused") parts.push(`reason="${answer.reason}"`);
  return `[world: ${parts.join(" ")}]`;
}

/** The world's places and groups as the story has left them, to read a tag's names against. */
function known(game: GameWorld, present: WorldPresent) {
  const places = new Map<string, string>();
  for (const place of game.world.places) {
    // A name a place went by before a hand edit renamed it still reads as that place.
    for (const alias of place.aliases ?? []) places.set(alias.toLowerCase(), place.name);
  }
  for (const place of game.world.places) places.set(place.name.toLowerCase(), place.name);
  for (const place of present.places) places.set(place.name.toLowerCase(), place.name);
  const groups = new Map<string, string>();
  for (const group of game.brief.groups) groups.set(group.name.toLowerCase(), group.name);
  for (const group of present.groups) groups.set(group.name.toLowerCase(), group.name);
  for (const gone of present.gone) groups.delete(gone.toLowerCase());
  return { places, groups };
}

/** A named person of the world's settlements (and the places inside them), alive now, by full name. */
function worldPersonNamedNow(
  game: GameWorld,
  present: WorldPresent,
  name: string,
  near?: string,
): WorldPerson | undefined {
  const key = name.trim().toLowerCase();
  if (!key) return undefined;
  const byId = new Map(game.world.places.map((place) => [place.id, place]));
  // Names repeat across a world: the people of the settlement named (or the one a place is in) first.
  const at = near
    ? worldSettlementOf(game, game.world.places.find((place) => place.name.toLowerCase() === near.toLowerCase())?.id)
    : undefined;
  const order = at
    ? [...game.world.places.filter((place) => place.id === at.id || place.parentId === at.id), ...game.world.places]
    : game.world.places;
  for (const place of order) {
    const settlement = place.rank !== undefined ? place : place.parentId ? byId.get(place.parentId) : undefined;
    if (!settlement || settlement.rank === undefined) continue;
    const found = worldCastNow(game, place.id, present).find(
      (person) => person.named && person.name.toLowerCase() === key,
    );
    if (found) return found;
  }
  return undefined;
}

/** `[grudge="Lu Kaifeng" over="..."]` for `[world: grudge="..." over="..."]` (wuxia playtest, 2026-12-25). */
export const worldTagsWhole = (content: string) =>
  content.replace(
    /\[(?:world\s+)?(?=(?:deed|fact|event|legend|grudge|war|caravan|crew|duty|service|breach|cover|court|office|boon|hold|release|ground)\s*=\s*")/giu,
    "[world: ",
  );

/**
 * Every world tag in a reply, answered in place: a deed of a kind the world allows, on places and
 * groups it has, is ok (with their names as the world spells them); anything else is refused with the
 * reason. Facts and deeds earlier in the same reply count for the ones after them.
 */
export function applyWorldTags(content: string, game: GameWorld, before: WorldLedgerEntry[]): string {
  const ledger = [...before];
  return worldTagsWhole(content).replace(WORLD_TAG, (_whole, body: string) => {
    const values = tagValues(body);
    const present = worldPresent(game, ledger);
    const { places, groups } = known(game, present);
    const entry: WorldLedgerEntry = {};
    for (const key of [
      "deed",
      "fact",
      "event",
      "days",
      "hours",
      "minutes",
      "hold",
      "release",
      "ground",
      "name",
      "in",
      "kind",
      "group",
      "with",
      "place",
      "who",
      "seat",
      "note",
      "temper",
      "died",
      "successor",
      "relation",
      "arrived",
      "origin",
      "building",
      "stations",
      "shop",
      "market",
      "owned",
      "owner",
      "how",
      "price",
      "status",
      "duty",
      "until",
      "service",
      "rank",
      "unit",
      "breach",
      "cover",
      "court",
      "office",
      "boon",
      "pay",
      "house",
      "near",
      "war",
      "side",
      "by",
      "peace",
      "clock",
      "caravan",
      "end",
      "crew",
      "stood",
      "dear",
      "cheap",
      "legend",
      "mood",
      "known",
      "grudge",
      "over",
      "moved",
    ] as const) {
      const value = values.get(key);
      if (value) (entry as Record<string, string>)[key] = value;
    }
    const refuse = (reason: string) => serialize(entry, { result: "refused", reason });
    const placeName = (value: string | undefined) => (value ? places.get(value.toLowerCase()) : undefined);
    const groupName = (value: string | undefined) => (value ? groups.get(value.toLowerCase()) : undefined);

    // The party's part in a war: one going on, and one of its sides.
    if (entry.war !== undefined) {
      const war = worldWarNow(present);
      // A maker's story starts one (`war="new" side= with= over=`), or ends whichever is on (`war="now" peace=`).
      if (entry.war === "new") {
        if (war?.state === "open") return refuse("at-war");
        if (!entry.side || !entry.with || entry.side.toLowerCase() === entry.with.toLowerCase())
          return refuse("unknown-side");
        ledger.push(entry);
        return serialize(entry, { result: "ok" });
      }
      if (!war || (war.id !== entry.war.toLowerCase() && !(entry.war === "now" && entry.peace)))
        return refuse("unknown-war");
      entry.war = war.id;
      if (entry.peace === undefined && !(entry.known !== undefined && entry.side === undefined)) {
        const side = war.sides.find((each) => each.toLowerCase() === entry.side?.toLowerCase());
        if (!side) return refuse("unknown-side");
        entry.side = side;
        entry.by = entry.by === "2" ? "2" : "1";
      }
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.clock !== undefined) {
      if (!/^\d{1,6}$/u.test(entry.clock)) return refuse("unreadable");
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.dear !== undefined || entry.cheap !== undefined) {
      const what = (entry.dear ?? entry.cheap)!.toLowerCase();
      if (entry.dear !== undefined ? !(what in WORLD_DEAR) : what !== "food") return refuse("unreadable");
      if (entry.dear !== undefined) entry.dear = what;
      else entry.cheap = what;
      const place = placeName(entry.place);
      if (entry.place && !place) return refuse("unknown-place");
      if (place) entry.place = place;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.legend !== undefined || entry.grudge !== undefined) {
      if (entry.place) {
        const place = placeName(entry.place);
        if (place) entry.place = place;
        else delete entry.place;
      }
      if (entry.grudge !== undefined) {
        const known = worldGrudgeNamed(present, entry.grudge);
        entry.grudge = known?.who ?? groupName(entry.grudge) ?? entry.grudge;
        if (known ? !entry.over && !entry.moved && !entry.end : !entry.over) return refuse("unreadable");
      }
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // What the party did for a survivor group, or against it.
    if (entry.crew !== undefined) {
      if (entry.stood !== "with" && entry.stood !== "against") return refuse("unreadable");
      const crew = worldCrewNamed(present.crews, entry.crew);
      if (!crew) return refuse("unknown-group");
      entry.crew = crew.name;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // Traders the party met on the road: still under way, robbed or seen through.
    if (entry.caravan !== undefined) {
      if (entry.end !== "lost" && entry.end !== "safe") return refuse("unreadable");
      const on = [0, 0.25, 0.5, 0.75].flatMap((part) => worldCaravans(game, present, present.day + part));
      if (!on.some((each) => each.id === entry.caravan)) return refuse("unknown-caravan");
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // A named person dies (the chronicle): someone of the world, alive now; their successor as named.
    if (entry.died !== undefined) {
      const person = worldPersonNamedNow(game, present, entry.died, entry.place);
      if (!person) return refuse("unknown-person");
      entry.died = person.name;
      if (entry.relation && !WORLD_SUCCESSIONS.some((each) => each === entry.relation)) delete entry.relation;
      if (entry.successor !== undefined && !entry.successor.trim()) delete entry.successor;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // A home of the players' characters: in a settlement of the world, by a way the world knows.
    if (entry.owned !== undefined) {
      if (!entry.owned.trim() || !WORLD_HOME_HOWS.some((how) => how === entry.how)) return refuse("unreadable");
      // Its first words are its name on every screen: "the Corder wheelwright's shop on Shut Row, yard, covered saw pit
      // and loft" (Sonnet company playtest, 2026-12-25).
      if (entry.owned.length > 40) entry.owned = entry.owned.split(/[,;(]/u)[0]!.trim() || entry.owned;
      const place = placeName(entry.place);
      if (!place) return refuse("unknown-place");
      entry.place = place;
      const ends = WORLD_HOME_ENDS.some((how) => how === entry.how);
      if (!ends && !worldHomeOwners(entry.owner).length) return refuse("unreadable");
      if (entry.status && !WORLD_HOME_STATUSES.some((status) => status === entry.status)) delete entry.status;
      if (entry.price !== undefined && worldHomePrice(entry.price) === undefined) delete entry.price;
      if (entry.house !== undefined && !WORLD_HOME_KEY.test(entry.house)) delete entry.house;
      // A home told with the group whose it is, is one the group provides.
      if (entry.group !== undefined) {
        entry.group = groupName(entry.group) ?? entry.group;
        if (entry.how === "given" || entry.how === "start") entry.how = "provided";
      }
      if (entry.building && !COMPANY_BUILDINGS.some((k) => k === entry.building)) return refuse("unreadable");
      if (
        entry.stations &&
        entry.stations !== "none" &&
        entry.stations.split(",").some((k) => !COMPANY_STATIONS.some((s) => s === k))
      )
        return refuse("unreadable");
      // Told again in other words, it is the same place (Sonnet company playtest, 2026-12-25: one workshop stood twice in
      // the books, at twice the rent). Given up or sold without its kind, it is the one those words fit.
      if (!entry.house) {
        const at = worldSettlementOf(game, game.world.places.find((each) => each.name === place)?.id)?.id;
        const homes = present.homes ?? [];
        const kinds = entry.building || !ends ? [entry.building] : [...new Set(homes.map((home) => home.kind))];
        const held = kinds
          .map(
            (kind) =>
              at && worldHomeHeldAs({ placeId: at, words: entry.owned!, kind: kind as WorldHome["kind"] }, homes),
          )
          .find(Boolean);
        if (held) entry.owned = held.words;
      }
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // The party enters somebody's service, rises in it or leaves it: a group, a realm or a town.
    if (entry.service !== undefined) {
      const ends = WORLD_SERVICE_ENDS.some((how) => how === entry.service);
      const held = worldServiceOf(present.service, entry.group);
      if (!entry.service.trim() || (!ends && !entry.group?.trim())) return refuse("unreadable");
      if (ends && !held) return refuse("unknown-group");
      entry.group = held?.group ?? groupName(entry.group) ?? placeName(entry.group) ?? entry.group!.trim();
      if (entry.pay && !WORLD_SERVICE_PAYS.some((pay) => pay === entry.pay)) delete entry.pay;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // The party did its part for a home a group provides or for whom it serves, or would not.
    if (entry.duty !== undefined) {
      // (`begun` and `failed` are the Engine's own, from the quest the job is: story-powers.ts)
      if (!["done", "refused", "begun", "failed"].includes(entry.duty)) return refuse("unreadable");
      const homes = (present.homes ?? []).filter((home) => home.how === "provided");
      const by = entry.group?.toLowerCase();
      const home =
        homes.find((each) => each.by?.toLowerCase() === by) ?? (homes.length === 1 && !by ? homes[0] : undefined);
      const serves = worldServiceOf(present.service, entry.group);
      const whose = serves?.group ?? home?.by;
      if (!whose) return refuse("unknown-group");
      entry.group = whose;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // A ruleset's secret seen in a town, or covered up; its hidden court; a favor (world-rules.ts).
    if (entry.breach !== undefined || entry.cover !== undefined || entry.court !== undefined) {
      const size = entry.breach ?? entry.cover;
      if (size !== undefined && !Object.hasOwn(WORLD_BREACHES, size)) return refuse("unreadable");
      if (entry.court !== undefined && !WORLD_COURT_STANDINGS.some((each) => each === entry.court))
        return refuse("unreadable");
      const place = placeName(entry.place);
      if (!place) return refuse("unknown-place");
      entry.place = place;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.office !== undefined) {
      const place = placeName(entry.place);
      if (!entry.who?.trim() || entry.office.length > 60) return refuse("unreadable");
      if (!place) return refuse("unknown-place");
      entry.place = place;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.boon !== undefined) {
      if (!["owed", "owes", "paid"].includes(entry.boon) || !entry.who?.trim()) return refuse("unreadable");
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // People come to a place: refugees or settlers, from anywhere the story says.
    if (entry.arrived !== undefined) {
      if (entry.arrived !== "refugees" && entry.arrived !== "settlers") return refuse("unreadable");
      if (!entry.origin?.trim()) return refuse("unreadable");
      const place = placeName(entry.place);
      if (!place) return refuse("unknown-place");
      entry.place = place;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // A people the story brings in: a name no people of the world has, what they are, and where they live.
    if (entry.fact === "people") {
      if (!entry.name || !entry.kind) return refuse("unreadable");
      const own = worldPeoples(game.kit, game.world, game.brief.peoples).map((people) => people.name);
      const all = [
        ...own,
        ...game.brief.peoples.map((people) => people.name),
        ...(present.peoples ?? []).map((people) => people.name),
      ];
      const bare = (name: string) => name.toLowerCase().replace(/^the /, "");
      if (all.some((name) => bare(name) === bare(entry.name!))) return refuse("exists");
      const inside = placeName(entry.in);
      if (!inside) return refuse("unknown-place");
      entry.in = inside;
      if (entry.temper && !WORLD_PEOPLE_TEMPERS.some((temper) => temper === entry.temper)) delete entry.temper;
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // Where a building of a town stands, as the lore says (fork): beside another place or part of town.
    if (entry.fact === "stands") {
      if (!entry.name?.trim() || !entry.near?.trim()) return refuse("unreadable");
      const inside = placeName(entry.in);
      if (!inside) return refuse("unknown-place");
      entry.in = inside;
      entry.name = entry.name.trim().slice(0, 80);
      entry.near = entry.near.trim().slice(0, 80);
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.near !== undefined) entry.near = entry.near.trim().slice(0, 80) || undefined;
    if (entry.near === undefined) delete entry.near;
    if (entry.fact === "place" || entry.fact === "group") {
      if (!entry.name) return refuse("unreadable");
      if (entry.fact === "place") {
        if (places.has(entry.name.toLowerCase())) return refuse("exists");
        const inside = placeName(entry.in);
        if (!inside) return refuse("unknown-place");
        entry.in = inside;
      } else {
        if (groups.has(entry.name.toLowerCase())) return refuse("exists");
        if (!game.kit.groupKinds.some((kind) => kind.id === entry.kind)) return refuse("unknown-kind");
        if (entry.seat) {
          const seat = placeName(entry.seat);
          if (!seat) return refuse("unknown-place");
          entry.seat = seat;
        }
      }
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }

    // Time passing: the world steps as the fold reads it.
    if (entry.days !== undefined && !entry.deed) {
      const days = Number(entry.days);
      if (!Number.isInteger(days) || days < 1) return refuse("unreadable");
      entry.days = String(Math.min(WORLD_DAYS_CAP, days));
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.hours !== undefined && !entry.deed) {
      const hours = Math.round(Number(entry.hours));
      if (!Number.isFinite(hours) || hours < 1) return refuse("unreadable");
      entry.hours = String(Math.min(23, hours));
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    if (entry.minutes !== undefined && !entry.deed) {
      const minutes = Math.round(Number(entry.minutes));
      if (!Number.isFinite(minutes) || minutes < 1) return refuse("unreadable");
      entry.minutes = String(Math.min(1439, minutes));
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // A hold on a pending outcome, on one of the two grounds, or letting it go.
    if (entry.hold !== undefined || entry.release !== undefined) {
      const id = (entry.hold ?? entry.release)!.toLowerCase();
      const pending = present.pending.find((each) => each.id === id);
      if (!pending) return refuse("unknown-pending");
      if (entry.hold !== undefined) {
        if (!WORLD_HOLD_REASONS.some((ground) => ground === entry.ground)) return refuse("unreadable");
        if (pending.held) return refuse("held");
        entry.hold = id;
      } else {
        if (!pending.held) return refuse("not-held");
        entry.release = id;
      }
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }
    // Something narrated beyond the party, of a kind the world has.
    if (entry.event !== undefined && !entry.deed) {
      const kind = WORLD_CHANGE_KINDS.find((each) => each === entry.kind);
      if (!kind) return refuse("unknown-kind");
      if (!game.kit.change.kinds[kind].on) return refuse("kind-off");
      if (entry.place) {
        const place = placeName(entry.place);
        // News of a spot only the story knows is still news: the spot stays in its words (playtest N108, 2027-01-02: a
        // theft on "The road to Felloran" was refused, and the story had told it).
        if (!place && !entry.event.toLowerCase().includes(entry.place.toLowerCase()))
          entry.event = `${entry.event.replace(/[.\s]+$/u, "")} (${entry.place}).`;
        entry.place = place;
      }
      if (entry.group) {
        const group = groupName(entry.group);
        if (!group) return refuse("unknown-group");
        entry.group = group;
      }
      ledger.push(entry);
      return serialize(entry, { result: "ok" });
    }

    const deed = DEEDS.find((each) => each === entry.deed);
    if (!deed) return refuse("unreadable");
    if (!game.kit.change.kinds[WORLD_DEED_KINDS[deed]].on) return refuse("kind-off");
    const needsGroup = ["help", "hinder", "befriend", "set_against", "ally", "betray", "take", "destroy", "crown"];
    const needsPlace = ["improve", "damage", "take", "fall"];
    if (needsGroup.includes(deed)) {
      const group = groupName(entry.group);
      if (!group) return refuse("unknown-group");
      entry.group = group;
    }
    if (deed === "befriend" || deed === "set_against") {
      const other = groupName(entry.with);
      if (!other || other === entry.group) return refuse("unknown-group");
      entry.with = other;
    }
    if (needsPlace.includes(deed)) {
      const place = placeName(entry.place);
      if (!place) return refuse("unknown-place");
      entry.place = place;
    }
    if (deed === "crown" && !entry.who) return refuse("unreadable");
    ledger.push(entry);
    return serialize(entry, { result: "ok" });
  });
}

/** The ledger: every world tag answered ok in these replies, oldest first, and where each answered place
 *  tag put the party between them. */
export function readWorldLedger(replies: readonly string[]): WorldLedgerEntry[] {
  const entries: WorldLedgerEntry[] = [];
  for (const reply of replies) {
    for (const match of reply.matchAll(LEDGER_TAG)) {
      if (match[1]!.toLowerCase() === "place") {
        const place = lastGamePlace([match[0]]);
        if (place?.name) entries.push({ at: place.name });
        continue;
      }
      const values = tagValues(match[2] ?? "");
      if (values.get("result") !== "ok") continue;
      values.delete("result");
      entries.push(Object.fromEntries(values) as WorldLedgerEntry);
    }
  }
  return entries;
}

/** What a game's earlier sessions carry into the next (each session is its own chat): every ledger tag
 *  of their Game Master's replies, in order, and how many replies there were. */
export interface WorldLedgerCarry {
  replies: number;
  tags: string;
  /** The tags of the session's last reply with anything in it: what the Game Master tripped there in a
   *  story arrives at the start of the next session's first reply. */
  last?: string;
}

/** A session's carry as stored in its metadata, or null. */
export function worldLedgerCarry(value: unknown): WorldLedgerCarry | null {
  if (!value || typeof value !== "object") return null;
  const { replies, tags, last } = value as Record<string, unknown>;
  return typeof tags === "string" && typeof replies === "number" && Number.isInteger(replies) && replies >= 0
    ? { replies, tags, ...(typeof last === "string" && last ? { last } : {}) }
    : null;
}

/** The carry into the next session: what this one carried in, then its own Game Master's replies. */
export function carryWorldLedger(carried: WorldLedgerCarry | null, replies: readonly string[]): WorldLedgerCarry {
  // The world's tags, and the story's, which fold the same way, and the sites opened.
  const tags = replies.flatMap((reply) => [...reply.matchAll(CARRIED_TAG)].map((match) => match[0]));
  const lastReply = [...replies].reverse().find((reply) => reply.trim());
  const last = lastReply ? [...lastReply.matchAll(CARRIED_TAG)].map((match) => match[0]).join("") : carried?.last;
  return {
    replies: (carried?.replies ?? 0) + replies.length,
    tags: [carried?.tags ?? "", ...tags].filter(Boolean).join("\n"),
    ...(last ? { last } : {}),
  };
}

/** The ledger entries of the Engine's own walk and visit tags, which go before a reply
 *  unanswered and are answered with it: read as they will be, for what this turn already knows. */
export function readToldLedger(tags: string): WorldLedgerEntry[] {
  return readWorldLedger([tags.replace(/\]/g, ' result="ok"]')]);
}

// A few folds of each world, by their ledger, as the history keeps its runs: a turn folds the same replies
// once for the prompt and again for each tag a reply writes. Keyed by the world itself, never its recipe:
// a world read from its snapshot and one made now from the same recipe may differ.
const presentCache = new WeakMap<object, Map<string, WorldPresent>>();
const PRESENT_CACHE_SIZE = 16;

/** The world as the history left it, with the ledger folded over it, stepping as time passes. */
export function worldPresent(game: GameWorld, ledger: readonly WorldLedgerEntry[]): WorldPresent {
  const key = JSON.stringify(ledger);
  const folds = presentCache.get(game.world) ?? new Map<string, WorldPresent>();
  presentCache.set(game.world, folds);
  const hit = folds.get(key);
  if (hit) return structuredClone(hit);
  const { present } = foldPresent(game, ledger);
  folds.set(key, present);
  if (folds.size > PRESENT_CACHE_SIZE) folds.delete(folds.keys().next().value!);
  return structuredClone(present);
}

/** The living world after a ledger, to start the next session from. */
export function worldFold(game: GameWorld, ledger: readonly WorldLedgerEntry[]): WorldFold {
  const { present, partyAt } = foldPresent(game, ledger);
  return { present, ...(partyAt ? { partyAt } : {}) };
}

function foldPresent(
  game: GameWorld,
  ledger: readonly WorldLedgerEntry[],
): { present: WorldPresent; partyAt?: string } {
  const history = worldHistory(game);
  const byName = new Map([
    ...game.world.places.flatMap((place) =>
      (place.aliases ?? []).map((alias) => [alias.toLowerCase(), place] as const),
    ),
    ...game.world.places.map((place) => [place.name.toLowerCase(), place] as const),
  ]);
  // The living world an earlier session left is the first map's: another map starts from its own.
  const carried = ledger[0]?.from !== undefined;
  const from = game.mapId ? undefined : ledger[0]?.from;
  const present: WorldPresent = from
    ? structuredClone(from.present)
    : {
        day: 0,
        fortune: Object.fromEntries(
          game.world.places
            .filter((place) => place.prosperity)
            .map((place) => [place.id, FORTUNE_OF[place.prosperity!]]),
        ),
        prosperity: {},
        ruined: game.world.places.filter((place) => place.abandoned).map((place) => place.id),
        keepers: { ...history.keepers },
        leaders: { ...history.leaders },
        relations: { ...history.relations },
        standing: {},
        gone: [],
        places: [],
        peoples: [],
        groups: [],
        done: {},
        deeds: [],
        news: [],
        pending: [],
        raised: 0,
        renown: 0,
        taken: {},
      };
  if (!from && !game.mapId) worldWarAtStart(game, present);
  if (!from && !game.mapId && worldHasCrews(game)) {
    present.crews = worldCrewsAtStart(game);
    const ties = worldCrewTiesAtStart(game, present.crews);
    if (Object.keys(ties).length) present.crewTies = ties;
  }
  const placeId = (name: string | undefined) => {
    if (!name) return undefined;
    return (
      byName.get(name.toLowerCase())?.id ??
      present.places.find((place) => place.name.toLowerCase() === name.toLowerCase())?.id
    );
  };
  // The world place a name is, or the one an added place is within.
  const worldPlaceId = (name: string | undefined) => {
    const id = placeId(name);
    return present.places.find((place) => place.id === id)?.parentId ?? id;
  };
  const record = (name: string | undefined, line: string) => {
    const id = placeId(name);
    if (!id) return;
    present.done[id] = [...(present.done[id] ?? []), line];
    present.deeds.push({ placeId: id, text: line });
  };
  const shift = (id: string, by: number) => {
    present.fortune[id] = Math.max(0, Math.min(100, (present.fortune[id] ?? 50) + by));
  };
  // Where the party is, for the scene-first rule: the settlement the replies last put it in.
  let partyAt = from ? from.partyAt : worldSettlementOf(game, game.world.startId)?.id;
  for (const entry of carried ? ledger.slice(1) : ledger) {
    if (entry.at !== undefined) {
      partyAt = worldSettlementOf(game, worldPlaceId(entry.at))?.id;
      continue;
    }
    if (entry.dear !== undefined || entry.cheap !== undefined) {
      const at = worldSettlementOf(game, worldPlaceId(entry.place))?.id ?? partyAt;
      const kind = entry.cheap !== undefined ? ("plenty" as const) : WORLD_DEAR[entry.dear as keyof typeof WORLD_DEAR];
      const days = Math.max(7, Math.min(60, Math.floor(Number(entry.days)) || 28));
      if (at && kind) (present.short ??= {})[at] = { kind, until: present.day + days };
      continue;
    }
    if ((entry.days !== undefined && !entry.deed) || entry.clock !== undefined) {
      // The world only ever catches up with the game's clock.
      const told = entry.clock !== undefined ? Number(entry.clock) - present.day : Math.floor(Number(entry.days));
      const to = present.day + Math.min(WORLD_DAYS_CAP, Math.max(0, told || 0));
      for (let step = Math.floor(present.day / WORLD_STEP_DAYS) + 1; step <= Math.floor(to / WORLD_STEP_DAYS); step++) {
        stepWorld(game, present, step, partyAt);
      }
      present.day = to;
      continue;
    }
    if (entry.hold !== undefined || entry.release !== undefined) {
      const pending = present.pending.find((each) => each.id === (entry.hold ?? entry.release));
      const ground = WORLD_HOLD_REASONS.find((each) => each === entry.ground);
      if (pending && entry.hold !== undefined && ground) pending.held = ground;
      if (pending && entry.release !== undefined) delete pending.held;
      continue;
    }
    if (entry.event !== undefined && !entry.deed) {
      const kind = WORLD_CHANGE_KINDS.find((each) => each === entry.kind);
      if (!kind) continue;
      const seat = entry.group
        ? (game.brief.groups.find((group) => group.name === entry.group)?.seat ??
          present.groups.find((group) => group.name === entry.group)?.seat)
        : undefined;
      const at = worldSettlementOf(game, worldPlaceId(entry.place ?? seat))?.id;
      // Severe events move the place they happened in, as the engine's own would.
      const toll = { crime: -8, conflict: -25, catastrophe: -40 } as Partial<Record<WorldChangeKind, number>>;
      const inWar = !!at && kind === "conflict" && worldWarTold(game, present, at, entry.event, present.day);
      if (at && toll[kind] && !inWar) shift(at, toll[kind]!);
      present.news.push({
        day: present.day,
        kind,
        text: entry.event,
        ...(at ? { placeId: at } : {}),
        ...(kind === "conflict" || kind === "catastrophe" ? { severe: true as const } : {}),
      });
      continue;
    }
    if (entry.died !== undefined) {
      const person = worldPersonNamedNow(game, present, entry.died, entry.place);
      const home = person ? worldSettlementOf(game, person.placeId)?.id : undefined;
      if (!person || !home) continue;
      const relation = WORLD_SUCCESSIONS.find((each) => each === entry.relation);
      (present.deaths ??= []).push({
        personId: person.id,
        placeId: home,
        day: present.day,
        ...(entry.note ? { note: entry.note } : {}),
        ...(entry.successor ? { successor: entry.successor } : {}),
        ...(relation ? { relation } : {}),
      });
      present.done[home] = [
        ...(present.done[home] ?? []),
        `${person.name} died${entry.note ? ` (${entry.note})` : ""}.`,
      ];
      continue;
    }
    if (entry.owned !== undefined) {
      const at = worldSettlementOf(game, worldPlaceId(entry.place))?.id;
      const how = WORLD_HOME_HOWS.find((each) => each === entry.how);
      if (!at || !how || !entry.owned.trim()) continue;
      const owners = worldHomeOwners(entry.owner);
      const status = WORLD_HOME_STATUSES.find((each) => each === entry.status);
      const price = worldHomePrice(entry.price);
      // The same house: by the 3D town's house where the tag names one, else by its words.
      const houseKey = entry.house && WORLD_HOME_KEY.test(entry.house) ? entry.house : undefined;
      const isIt = (home: WorldHome) =>
        home.placeId === at &&
        (houseKey && home.key ? home.key === houseKey : home.words.toLowerCase() === entry.owned!.trim().toLowerCase());
      const was = (present.homes ?? []).find(isIt);
      const letFromStart = how === "start" && worldHomeLetFromStart(entry.owned, entry.price);
      present.homes = worldHomesWith(present.homes ?? [], {
        placeId: at,
        words: entry.owned.trim(),
        kind: COMPANY_BUILDINGS.find((k) => k === entry.building),
        ...(entry.stations ? { stations: COMPANY_STATIONS.filter((k) => entry.stations!.split(",").includes(k)) } : {}),
        ...(entry.shop ? { shop: entry.shop === "yes" } : {}),
        ...(entry.market ? { market: entry.market === "yes" } : {}),
        how: letFromStart ? "rented" : how,
        owners,
        ...(letFromStart ? { since: "start" as const } : {}),
        day: present.day,
        ...(price !== undefined ? { price } : {}),
        ...(price !== undefined && /[^\d\s.,]/.test(entry.price ?? "")
          ? { priceWords: entry.price!.replace(/\s*(?:a|per|each|every|\/)\s*month\b.*$/iu, "").trim() }
          : {}),
        ...(status ? { status } : {}),
        ...(houseKey ? { key: houseKey } : {}),
        ...(entry.group ? { by: entry.group } : {}),
        ...(entry.duty ? { duty: entry.duty } : {}),
      });
      // A home bought, rented, sold or lost in play is something the party did here; one held from the start is not.
      if (how !== "start") {
        const home = present.homes.find(isIt);
        const line = home
          ? `${worldHomeLine(home)}.`
          : was
            ? `${was.owners.join(" and ")} ${how === "sold" ? "sold" : how === "left" ? "gave up" : "lost"} ${was.words}${how === "sold" && entry.price ? ` for ${entry.price}` : ""}.`
            : undefined;
        if (line) present.done[at] = [...(present.done[at] ?? []), line];
      }
      continue;
    }
    if (entry.service !== undefined) {
      if (!entry.group) continue;
      const was = worldServiceOf(present.service, entry.group);
      const ends = WORLD_SERVICE_ENDS.some((how) => how === entry.service);
      present.service = worldServicesWith(present.service ?? [], {
        service: entry.service,
        group: entry.group,
        duty: entry.duty,
        pay: entry.pay,
        rank: entry.rank,
        unit: entry.unit,
        day: present.day,
      });
      // Turned out is worse than leaving; leaving after honest work costs nothing.
      const lost = !ends || !was ? 0 : entry.service === "dismissed" ? 15 : was.jobs ? 0 : 5;
      if (lost) present.standing[was!.group] = clamp((present.standing[was!.group] ?? 0) - lost);
      if (partyAt && (ends || !was || (entry.rank && entry.rank !== was.rank)))
        present.done[partyAt] = [
          ...(present.done[partyAt] ?? []),
          ends
            ? `The party ${entry.service === "left" ? "left" : "was dismissed from"} the service of ${was?.group ?? entry.group}.`
            : was
              ? `${entry.group} raised the party's rank to ${entry.rank}.`
              : `The party entered the service of ${entry.group} (${entry.service}).`,
        ];
      continue;
    }
    if (entry.duty !== undefined) {
      const done = entry.duty === "done";
      const serves = worldServiceOf(present.service, entry.group);
      const homes = (present.homes ?? []).filter((home) => home.how === "provided" && home.by === entry.group);
      if (entry.duty === "begun" || entry.duty === "failed") {
        // out on it, nobody asks where the party's work is; one that came to nothing was still an answer to the order
        const now =
          entry.duty === "begun"
            ? { ordered: Math.max(Number(entry.until) || 0, present.day + WORLD_ORDERS_DAYS) }
            : { ordered: undefined, served: present.day };
        if (serves) present.service = present.service!.map((each) => (each === serves ? { ...each, ...now } : each));
        for (const home of homes) Object.assign(home, now);
        // an order that came to nothing is remembered, less than one refused
        if (entry.duty === "failed" && entry.group && (serves || homes.length))
          present.standing[entry.group] = clamp((present.standing[entry.group] ?? 0) - 4);
        continue;
      }
      if (serves)
        present.service = present.service!.map((each) =>
          each === serves
            ? { ...each, ordered: undefined, ...(done ? { served: present.day, jobs: each.jobs + 1 } : {}) }
            : each,
        );
      for (const home of homes) home.ordered = undefined;
      if (done)
        for (const home of homes) {
          home.served = present.day;
          home.jobs = (home.jobs ?? 0) + 1;
        }
      if ((homes.length || serves) && entry.group) {
        present.standing[entry.group] = clamp((present.standing[entry.group] ?? 0) + (done ? 8 : -8));
        const at = homes[0]?.placeId ?? partyAt;
        if (entry.note && done && at)
          present.done[at] = [
            ...(present.done[at] ?? []),
            `For ${entry.group}, the party did its part: ${entry.note}.`,
          ];
      }
      continue;
    }
    if (entry.legend !== undefined || entry.grudge !== undefined) {
      worldLegendFolded(present, entry, worldSettlementOf(game, worldPlaceId(entry.place))?.id ?? partyAt);
      continue;
    }
    if (entry.breach !== undefined || entry.cover !== undefined) {
      const at = worldSettlementOf(game, worldPlaceId(entry.place))?.id;
      const size = WORLD_BREACHES[(entry.breach ?? entry.cover) as WorldBreachSize];
      if (!at || !size) continue;
      const kept = (present.breaches ??= {});
      kept[at] = [
        ...(kept[at] ?? []),
        {
          day: present.day,
          by: entry.breach !== undefined ? size : -size,
          ...(entry.note ? { note: entry.note } : {}),
        },
      ].slice(-WORLD_BREACHES_KEPT);
      continue;
    }
    if (entry.court !== undefined) {
      const at = worldSettlementOf(game, worldPlaceId(entry.place))?.id;
      if (at) (present.courts ??= {})[at] = `${entry.court}${entry.note ? ` (${entry.note})` : ""}`;
      continue;
    }
    if (entry.office !== undefined) {
      const at = worldSettlementOf(game, worldPlaceId(entry.place))?.id;
      if (at && entry.who) ((present.offices ??= {})[at] ??= {})[entry.office] = entry.who;
      continue;
    }
    if (entry.boon !== undefined) {
      if (entry.who)
        present.boons = worldBoonsWith(present.boons ?? [], {
          boon: entry.boon,
          who: entry.who,
          ...(entry.kind ? { size: entry.kind } : {}),
          ...(entry.note ? { note: entry.note } : {}),
          day: present.day,
        });
      continue;
    }
    if (entry.arrived !== undefined) {
      const at = worldSettlementOf(game, worldPlaceId(entry.place))?.id;
      if (!at || !entry.origin || (entry.arrived !== "refugees" && entry.arrived !== "settlers")) continue;
      (present.arrivals ??= []).push({ placeId: at, origin: entry.origin, kind: entry.arrived, day: present.day });
      continue;
    }
    if (entry.war !== undefined) {
      if (entry.war === "new") {
        worldWarBegins(game, present, [entry.side ?? "", entry.with ?? ""], entry.over, present.day);
        continue;
      }
      const war = worldWarNow(present);
      if (!war || war.id !== entry.war) continue;
      // whoever takes a hand in a hidden war knows of it
      war.known = true;
      if (entry.known !== undefined && entry.side === undefined && entry.peace === undefined) continue;
      const step = Math.floor(present.day / WORLD_STEP_DAYS);
      if (entry.peace !== undefined) {
        worldWarEnds(present, war, step, present.day, true);
        present.renown += 2;
        for (const side of war.sides) present.standing[side] = clamp((present.standing[side] ?? 0) + 25);
        continue;
      }
      const side = war.sides.indexOf(entry.side ?? "");
      if (side < 0 || war.state !== "open") continue;
      const much = entry.by === "2" ? 2 : 1;
      present.renown += 1;
      present.standing[war.sides[side]!] = clamp((present.standing[war.sides[side]!] ?? 0) + 15 * much);
      present.standing[war.sides[1 - side]!] = clamp((present.standing[war.sides[1 - side]!] ?? 0) - 15 * much);
      const front = war.front;
      if (!front) continue;
      record(
        game.world.places.find((place) => place.id === front.placeId)?.name,
        `In the war, the party helped ${war.sides[side]!}${entry.note ? ` (${entry.note})` : ""}.`,
      );
      front.help += side === front.by ? -much : much;
      // what decides the fight for the town it is in is decided there and then
      if (much === 2 && front.stage === "siege" && front.placeId === partyAt)
        worldFrontEnds(game, present, war, side === front.by, present.day);
      continue;
    }
    if (entry.crew !== undefined) {
      if (entry.stood !== "with" && entry.stood !== "against") continue;
      const crew = worldCrewStood(present, entry.crew, entry.stood);
      if (crew) record(game.world.places.find((place) => place.id === crew.placeId)?.name, `The party ${entry.stood === "with" ? "stood by" : "turned on"} ${crew.name}${entry.note ? ` (${entry.note})` : ""}.`);
      continue;
    }
    if (entry.caravan !== undefined) {
      const caravan = [0, 0.25, 0.5, 0.75]
        .flatMap((part) => worldCaravans(game, present, present.day + part))
        .find((each) => each.id === entry.caravan);
      if (!caravan || (entry.end !== "lost" && entry.end !== "safe")) continue;
      worldCaravanEnds(present, caravan, entry.end);
      const nameOf = (id: string) => game.world.places.find((place) => place.id === id)?.name;
      if (entry.end === "safe") present.renown += 1;
      record(
        nameOf(caravan.to),
        `The traders from ${nameOf(caravan.from)} the party met on the road ${entry.end === "safe" ? "came in safely" : "lost all they carried"}${entry.note ? ` (${entry.note})` : ""}.`,
      );
      continue;
    }
    const note = entry.note ? ` (${entry.note})` : "";
    if (entry.fact === "place" && entry.name && entry.in) {
      // Inside a place the story added, it is within that place's own world place.
      const key = entry.in.toLowerCase();
      const parentId =
        byName.get(key)?.id ?? present.places.find((place) => place.name.toLowerCase() === key)?.parentId;
      if (parentId) present.places.push({ id: `x${present.places.length + 1}`, name: entry.name, parentId });
      if (parentId && entry.near) {
        const town = worldSettlementOf(game, parentId)?.id ?? parentId;
        (present.stands ??= []).push({ placeId: town, what: entry.name, near: entry.near });
      }
      continue;
    }
    if (entry.fact === "stands" && entry.name && entry.in && entry.near) {
      const at = worldPlaceId(entry.in);
      const town = at ? (worldSettlementOf(game, at)?.id ?? at) : undefined;
      if (town) (present.stands ??= []).push({ placeId: town, what: entry.name, near: entry.near });
      continue;
    }
    if (entry.fact === "people" && entry.name && entry.kind && entry.in) {
      // They live by the world place they were brought in at, or the one an added place is within.
      const home = game.world.places.find((place) => place.id === worldPlaceId(entry.in))?.name;
      const temper = WORLD_PEOPLE_TEMPERS.find((each) => each === entry.temper);
      if (home)
        (present.peoples ??= []).push({
          name: entry.name,
          kind: entry.kind,
          home,
          ...(temper ? { temper } : {}),
          ...(entry.note ? { note: entry.note } : {}),
        });
      continue;
    }
    if (entry.fact === "group" && entry.name && entry.kind) {
      present.groups.push({ name: entry.name, kind: entry.kind, ...(entry.seat ? { seat: entry.seat } : {}) });
      // A group the story brings back under a gone group's name is a group again.
      present.gone = present.gone.filter((gone) => gone.toLowerCase() !== entry.name!.toLowerCase());
      continue;
    }
    if (!entry.deed) continue;
    // The party's word reaches as far as its renown: half as far as a stranger's at first, twice as
    // far once it has done twenty deeds.
    const reach = 0.5 + 1.5 * Math.min(1, worldRenown(present) / 20);
    const push = (amount: number) => Math.round(amount * reach);
    present.renown += 1;
    const group = entry.group ?? "";
    const id = placeId(entry.place);
    switch (entry.deed) {
      case "help":
      case "hinder":
        present.standing[group] = clamp((present.standing[group] ?? 0) + push(entry.deed === "help" ? 15 : -15));
        break;
      case "ally":
      case "betray":
        present.standing[group] = clamp((present.standing[group] ?? 0) + push(entry.deed === "ally" ? 50 : -50));
        break;
      case "befriend":
      case "set_against": {
        const key = pairKey(group, entry.with ?? "");
        present.relations[key] = clamp((present.relations[key] ?? 0) + push(entry.deed === "befriend" ? 25 : -25));
        break;
      }
      case "improve":
      case "damage":
        if (id) shift(id, entry.deed === "improve" ? 30 : -30);
        record(entry.place, `${entry.deed === "improve" ? "The party improved it" : "The party damaged it"}${note}.`);
        break;
      case "take":
        if (id) present.keepers[id] = group;
        if (id) present.taken[id] = group;
        record(entry.place, `${group} took it${note}.`);
        break;
      case "destroy":
        present.gone.push(group);
        for (const [place, keeper] of Object.entries(present.keepers))
          if (keeper === group) delete present.keepers[place];
        present.pending = present.pending.filter((pending) => !pending.groups.includes(group));
        break;
      case "crown":
        present.leaders[group] = { name: entry.who ?? "", sinceYearsAgo: 0 };
        break;
      case "fall":
        if (id && !present.ruined.includes(id)) present.ruined.push(id);
        record(entry.place, `It fell to ruin${note}.`);
        break;
    }
    const where = worldSettlementOf(game, worldPlaceId(entry.place))?.id ?? partyAt;
    const told = worldDeedTold(present, entry, where);
    // What the party did for or to a group is listed with its deeds too (Sonnet vampire playtest, 2026-12-25: "Nothing
    // yet" under what it had done, after a pack was helped); one done to a place is already.
    if (told && where && entry.group && entry.deed !== "take") present.deeds.push({ placeId: where, text: told });
  }
  present.prosperity = Object.fromEntries(
    Object.entries(present.fortune).map(([id, fortune]) => [id, worldFortuneBand(fortune)]),
  );
  return { present, partyAt };
}

/** A place the story added, by name, as the place tag reads it. */
export function worldAddedPlace(
  game: GameWorld,
  present: WorldPresent,
  name: string,
): { place: { id: string; name: string }; within: WorldPlace } | undefined {
  const added = present.places.find((place) => place.name.toLowerCase() === name.trim().toLowerCase());
  const within = added ? game.world.places.find((place) => place.id === added.parentId) : undefined;
  return added && within ? { place: added, within } : undefined;
}

/** How the Game Master records what the story does to the world, for the deeds this world allows. */
export function worldLedgerInstructions(game: GameWorld): string {
  const on = (deed: WorldDeed) => game.kit.change.kinds[WORLD_DEED_KINDS[deed]].on;
  const list = (deeds: WorldDeed[]) => deeds.filter(on).join(", ");
  const toGroup = list(["help", "hinder", "ally", "betray", "destroy"]);
  const toTwo = list(["befriend", "set_against"]);
  const toPlace = list(["improve", "damage", "fall"]);
  const kindsOn = WORLD_CHANGE_KINDS.filter((kind) => game.kit.change.kinds[kind].on);
  const rides = [...new Set(game.kit.travel.flatMap((way) => way.needs?.slice(0, 1) ?? []))];
  return [
    `When the party changes the world, record the change in your reply so the world remembers it. You can add note="what happened" to any of these tags. A deed is what the party itself did: what others do (a mob's fire, a lord's raid) is an event, never a deed, even when the party was there or tried to stop it:`,
    ...(toGroup ? [`- To a group: [world: deed="..." group="Name"] for ${toGroup}.`] : []),
    ...(on("crown") ? [`- A group gets a new leader: [world: deed="crown" group="Name" who="Their name"].`] : []),
    ...(toTwo ? [`- Between two groups: [world: deed="..." group="Name" with="Other"] for ${toTwo}.`] : []),
    ...(toPlace ? [`- To a place: [world: deed="..." place="Name"] for ${toPlace}.`] : []),
    ...(on("take") ? [`- A group takes over a place: [world: deed="take" place="Name" group="Name"].`] : []),
    `- Where a building of a town stands, when the lore or the story says (the inn beside the church, the smithy by the gate): [world: fact="stands" name="The building" in="The town" near="What it is beside"], or near="..." on a new place's tag. near is another place or building, or a part of town (the square, the market, the gate, the harbour).`,
    `- A place or group that the story introduces: [world: fact="place" name="Name" in="Where it is"] or [world: fact="group" name="Name" kind="${game.kit.groupKinds[0]!.id}" seat="Where"], kind one of ${game.kit.groupKinds.map((kind) => kind.id).join(", ")}.`,
    ...(game.world.generatorVersion >= 9
      ? [
          `- A people who are not human the story brings in, new to this world: [world: fact="people" name="Name" kind="what they are, in a few words" in="Where they live" temper="${WORLD_PEOPLE_TEMPERS.join('" | "')}" note="anything else"]. Their ways and past are made for them, and told to you from then on.`,
        ]
      : []),
    `- A named person of this world dies: [world: died="Their full name" place="Where they lived" note="how"]. Someone steps into their work and house; name them with successor="Full name" relation="${WORLD_SUCCESSIONS.join('" | "')}", or leave it and the world names them.`,
    `- People come to a settlement: [world: arrived="refugees" origin="where they came from" place="Name"], or arrived="settlers".`,
    ...worldHomesInstructions(),
    ...worldServiceInstructions(),
    `- When food, water, remedies or arms are short or dear in a settlement (hoarding, a blocked road, a sickness, a drought, rationing), also when the story begins that way, say it once and the shops follow: [world: dear="food|water|remedies|arms" place="Name" days="28"]; when food is plentiful, [world: cheap="food" place="Name" days="28"] (days there is how long it lasts, and passes no time). Never name a price in the story that the shops do not ask.`,
    ...worldLegendInstructions(),
    `- When time passes in the story (a journey, a night's rest, a wait), say how long: [world: days="N"], or [world: hours="N"] when it is less than a day (an evening's watch, a long drive), or [world: minutes="N"] for a ride across town, a short wait or a talk. The clock moves only by these: start from the Time you are given, and when the story reaches a later hour, tag the time that took. When the player lets a stretch of time go by (three weeks of work) and something breaks in on it, say in the story how far it got ("on the fourth day"), tag only the days that passed, and let them go on with the rest or not. A deadline ends on a day: name it when you set it ("by the evening of day 4"), hold it against the day in Time, and once it has passed, tell what came of it. The world goes on with its own business a week at a time, and its news reaches the party as it travels.`,
    `- Food or goods the party is paid or given to carry away go into its bags with an [inventory: action="add" ...] tag: told only in words, the party never has them. A meal eaten on the spot needs no tag; say plainly that they eat.`,
    // (a courier of the stars who began without a ship, and no way to earn one: space playtest, 2027-01-01)
    ...(rides.length
      ? [
          `- Some roads here are open only to whoever has their own ${rides.join(", ")} or the like in their bags. When somebody of the party owns one by their trade or story (a courier's own ship), put it there in your first reply, by a name that says what it is: [inventory: action="add" item="Courier ship" count="1" who="Name"]. One they only hope for, hire or borrow is not theirs.`,
        ]
      : []),
    ...(kindsOn.length
      ? [
          `- An event you narrate that the party does not cause: [world: event="what happened" kind="..." place="Name"], kind one of ${kindsOn.join(", ")}.`,
        ]
      : []),
    ...(game.kit.change.kinds.conflict.on
      ? [
          `- You may hold back a war that is brewing in the world (shown with its id) only when the war makes no sense for this world, or would wreck the game with no real chance for the party to stop it: [world: hold="p1" ground="no-sense"] or ground="no-agency". [world: release="p1"] lets a held war go ahead.`,
        ]
      : []),
  ].join("\n");
}

/** How widely the party is known, as bands the screen names in its own language. */
export const WORLD_RENOWN_BANDS = Object.freeze(["famous", "regional", "local", "unknown"] as const);
export type WorldRenownBand = (typeof WORLD_RENOWN_BANDS)[number];
const RENOWN_WORDS: Array<[number, WorldRenownBand, string]> = [
  [20, "famous", "famous"],
  [8, "regional", "known in the region"],
  [3, "local", "known locally"],
  [0, "unknown", "unknown"],
];

/** How widely the party is known: its deeds, and three for each place it took for a group that still
 *  keeps it and trusts the party (its holdings). */
export function worldRenown(present: WorldPresent): number {
  const holdings = Object.entries(present.taken).filter(
    ([id, group]) => present.keepers[id] === group && (present.standing[group] ?? 0) >= 50,
  ).length;
  return present.renown + 3 * holdings;
}

/** How widely the party is known, in words. */
export function worldRenownWord(renown: number): string {
  return RENOWN_WORDS.find(([floor]) => renown >= floor)![2];
}

/** How widely the party is known, as a band. */
export function worldRenownBand(renown: number): WorldRenownBand {
  return RENOWN_WORDS.find(([floor]) => renown >= floor)![1];
}

/** News from further than this many days away is still only a rumour when it arrives. */
const RUMOUR_DAYS = 10;

/** The news that has reached a settlement by now, newest first, with how many days ago it happened
 *  and whether it is still only a rumour. News from a place no way reaches never arrives. */
export function worldNewsHere(
  game: GameWorld,
  present: WorldPresent,
  homeId: string | undefined,
  limit = 5,
): Array<{ news: WorldNews; ago: number; rumour: boolean }> {
  const travel = homeId ? worldTravelDays(game, homeId) : undefined;
  const secret = worldGroupsUnknown(game, present);
  const heard = present.news.flatMap((news) => {
    if (secret.some((name) => news.text.includes(name))) return [];
    if (news.hiddenWar && !present.wars?.some((war) => war.id === news.hiddenWar && war.known)) return [];
    const way = news.placeId === undefined || news.placeId === homeId ? 0 : travel?.get(news.placeId);
    if (way === undefined || news.day + way > present.day) return [];
    return [{ news, ago: present.day - news.day, rumour: way > RUMOUR_DAYS }];
  });
  return heard.slice(-limit).reverse();
}

/** The outcomes the world has pending near a settlement, or that word of has reached it: each with how
 *  many weeks it has brewed, whether it could happen any week now, whether it is here, and whether the
 *  party has heard of it. */
export function worldBrewingNear(
  game: GameWorld,
  present: WorldPresent,
  homeId: string | undefined,
): Array<{ pending: WorldPending; weeks: number; ripe: boolean; here: boolean; heard: boolean }> {
  const travel = homeId ? worldTravelDays(game, homeId) : undefined;
  const step = Math.floor(present.day / WORLD_STEP_DAYS);
  return present.pending.flatMap((pending) => {
    const kept = Object.entries(present.keepers)
      .filter(([, keeper]) => pending.groups.includes(keeper))
      .map(([id]) => id);
    const here = homeId !== undefined && kept.includes(homeId);
    const near = here || kept.some((id) => (travel?.get(id) ?? Infinity) <= RUMOUR_DAYS);
    const warning = present.news.find((news) => news.pending === pending.id);
    const way = !warning?.placeId || warning.placeId === homeId ? 0 : travel?.get(warning.placeId);
    const heard = warning !== undefined && way !== undefined && warning.day + way <= present.day;
    if (!near && !heard) return [];
    const weeks = step - pending.sinceStep;
    return [{ pending, weeks, ripe: weeks >= WORLD_PLAY_BUILD_UP, here, heard }];
  });
}

/** The groups ordinary people don't know of that the party hasn't dealt with either. */
export const worldGroupsUnknown = (game: GameWorld, present: WorldPresent): string[] =>
  game.brief.groups.flatMap(({ name, hidden }) =>
    hidden &&
    present.standing[name] === undefined &&
    !present.wars?.some((war) => war.known && war.sides.includes(name))
      ? [name]
      : [],
  );

/** The party's standing with a group, as bands the screen names in its own language. */
export const WORLD_STANDING_BANDS = Object.freeze([
  "trusted",
  "good",
  "warm",
  "neither",
  "cool",
  "bad",
  "enemies",
] as const);
export type WorldStandingBand = (typeof WORLD_STANDING_BANDS)[number];
const STANDING_WORDS: Array<[number, WorldStandingBand, string]> = [
  [50, "trusted", "trusted"],
  [15, "good", "on good terms"],
  [5, "warm", "well thought of"],
  [-4, "neither", "neither"],
  [-14, "cool", "not much liked"],
  [-49, "bad", "on bad terms"],
  [-100, "enemies", "enemies"],
];

/** The party's standing with a group, in words. */
export function worldStandingWord(standing: number): string {
  return STANDING_WORDS.find(([floor]) => standing >= floor)![2];
}

/** The party's standing with a group, as a band. */
export function worldStandingBand(standing: number): WorldStandingBand {
  return STANDING_WORDS.find(([floor]) => standing >= floor)![1];
}

/** What the story has changed across the world since play began, for the per-turn reminder. */
export function worldChangesLines(game: GameWorld, present: WorldPresent): string[] {
  const history = worldHistory(game);
  const nameOf = (id: string) =>
    game.world.places.find((place) => place.id === id)?.name ?? present.places.find((place) => place.id === id)?.name;
  const changes = [
    ...Object.entries(present.leaders)
      .filter(([group, leader]) => !present.gone.includes(group) && history.leaders[group]?.name !== leader.name)
      .map(([group, leader]) => `${group} is now led by ${leader.name}.`),
    ...present.gone.map((group) => `${group} is gone.`),
    ...(present.wars ?? [])
      .filter((war) => war.state === "over")
      .slice(-2)
      .map((war) =>
        war.won
          ? `${war.won} won the war against ${war.sides.find((side) => side !== war.won)!}.`
          : `${war.sides.join(" and ")} made peace.`,
      ),
    ...Object.entries(present.held ?? {}).flatMap(([id, holder]) =>
      nameOf(id) && !present.ruined.includes(id) ? [`${nameOf(id)} is held by ${holder} since the war.`] : [],
    ),
    ...present.ruined.flatMap((id) => (nameOf(id) ? [`${nameOf(id)} lies in ruins.`] : [])),
    ...present.groups
      .filter((group) => !present.gone.includes(group.name))
      .map((group) => {
        const kind = game.kit.groupKinds.find((each) => each.id === group.kind)?.label ?? group.kind;
        return `${group.name} (${kind}${group.seat ? `, at ${group.seat}` : ""}) now exists.`;
      }),
  ];
  const standing = Object.entries(present.standing)
    .filter(([group, value]) => !present.gone.includes(group) && worldStandingWord(value) !== "neither")
    .sort(([, a], [, b]) => Math.abs(b) - Math.abs(a))
    .slice(0, 8);
  return [
    ...(worldRenown(present) >= 3 ? [`- The party is ${worldRenownWord(worldRenown(present))}.`] : []),
    ...(changes.length ? [`- Since play began: ${changes.join(" ")}`] : []),
    ...(standing.length
      ? [
          `- The party's standing: ${standing.map(([group, value]) => `${group} (${worldStandingWord(value)})`).join(", ")}.`,
        ]
      : []),
  ];
}

/** The days a reply's own tags say went by. The days of a shortage are how long it lasts, not time that passed
 *  (Sonnet modern day playtest, 2026-12-25: water rationed for 28 days moved the calendar 28 days). */
export function worldDaysTold(reply: string): number {
  return readWorldLedger([reply]).reduce(
    (sum, entry) =>
      entry.dear !== undefined || entry.cheap !== undefined || entry.deed ? sum : sum + (Number(entry.days) || 0),
    0,
  );
}
