// The World tab: the world as the party knows it, for the player. Only what the party
// could know: the news that has reached it, the trouble brewing that it has heard of, its own deeds and
// standing, and the past any local would tell; never the Game Master's own notes (trouble the party has
// not heard of, pending ids, holds). The world's own words are given as the Game Master reads them;
// the bands are for the screen to name in its own language.
import { worldDayPlural, worldLandLines, worldPlaceByName, type GameWorld } from "./game-world.js";
import { worldHistory, worldHistoryLine, worldNotablePast } from "./history.js";
import {
  worldAddedPlace,
  worldBrewingNear,
  worldGroupsUnknown,
  worldNewsHere,
  worldRenown,
  worldRenownBand,
  worldStandingBand,
  type WorldPresent,
  type WorldRenownBand,
  type WorldStandingBand,
} from "./ledger.js";
import type { WorldPlace } from "./compile.js";
import { worldTravelDays } from "./engine.js";
import { worldFaithsAt, worldFolkOf } from "./faiths.js";
import { worldGroupColors } from "./group-colors.js";
import { worldDeedsPast, worldMonuments, worldTalesHere } from "./legend.js";
import { worldWarFronts, worldWarKnown, worldWarNow, worldWarTakenHeard } from "./war.js";

export interface WorldJournal {
  /** The party's place and the places it is in, innermost first. */
  where: string[];
  /** What anybody there would tell a stranger of the settlement: what it is known for, its people, who keeps it. */
  about: string[];
  renown: WorldRenownBand;
  /** The groups the party has dealt with, the strongest feelings first. */
  standing: Array<{ group: string; band: WorldStandingBand; colors?: [string, string] }>;
  /** What the party has done, latest last. */
  deeds: Array<{ place: string; text: string }>;
  /** The news that has reached the party, newest first: how many of the setting's days ago (`day`, `days`:
   *  its own word for one and for several), for the screen to say in its own language. */
  news: Array<{ ago: number; day: string; days: string; text: string; rumour: boolean }>;
  /** Trouble brewing that the party has heard of: who, for how many weeks, and whether it could come to
   *  blows any week now. */
  brewing: Array<{ groups: [string, string]; weeks: number; close: boolean }>;
  /** The war going on or coming, as far as word of it has reached the party (war.ts). */
  war?: WorldWarHeard;
  /** What is told of the party where it is, and whether the tale has grown on its way (legend.ts). */
  tales: Array<{ text: string; grown: boolean }>;
  /** Where a monument to the party stands, and for what. */
  monuments: Array<{ place: string; text: string }>;
  /** Who has not forgiven the party, and what for. */
  grudges: Array<{ who: string; over: string }>;
  /** The past any local would tell, oldest first. */
  past: string[];
  /** The world's story's objectives the player can see, when it has a story. */
  story?: import("./story.js").StoryObjective[];
  /** The story's clocks the player can see (Capability API 1.342). */
  clocks?: import("./story.js").StoryClock[];
  /** The ending the story has had (Capability API 1.343), once it has. */
  ending?: { id: string; title: string; epilogue: string };
  /** The game's Experience track for here (Capability API 1.345): null when none applies. Left out for a
   *  game without Experience music. */
  music?: string | null;
  /** The 3D Overworld's collections (gameplay plan step 5): every kind of thing the party has gathered or caught,
   *  and how many, rare finds marked. Left out before the first. */
  collection?: Array<{ kind: string; item: string; count: number; rare: boolean }>;
  /** Places the party came upon while roaming, first found first. */
  discovered?: string[];
}

export interface WorldWarHeard {
  sides: [string, string];
  cause: string;
  /** Still only coming. */
  brewing: boolean;
  weeks: number;
  /** Who is ahead, when anybody is. */
  ahead?: string;
  taken: Array<{ place: string; by: string; burned: boolean }>;
  /** Whose army is before which settlement, or on its way there. */
  fronts: Array<{ placeId: string; place: string; by: string; siege: boolean; streets?: true; color?: string }>;
}

/** The war as the party knows it where it is: a war is common talk within a week, a siege is known once word has had
 *  time to come from there. */
export function worldWarHeard(game: GameWorld, present: WorldPresent, homeId?: string): WorldWarHeard | undefined {
  const war = worldWarNow(present);
  const week = Math.floor(present.day / 7);
  if (!war || !worldWarKnown(war) || (war.state === "brewing" && week - war.since < 1)) return undefined;
  const travel = homeId ? worldTravelDays(game, homeId) : undefined;
  const nameOf = (id: string) => game.world.places.find((place) => place.id === id)?.name ?? id;
  return {
    sides: war.sides,
    cause: war.cause,
    brewing: war.state === "brewing",
    weeks: Math.max(1, week - war.since),
    ...(war.score ? { ahead: war.sides[war.score > 0 ? 0 : 1] } : {}),
    taken: war.taken
      .filter((each) => worldWarTakenHeard(game, present, each, homeId))
      .map((each) => ({ place: nameOf(each.placeId), by: each.to, burned: !!each.burned })),
    fronts: worldWarFronts(game, present)
      .filter(
        ({ placeId }) =>
          !travel || placeId === homeId || (travel.get(placeId) ?? 14) + (war.front?.since ?? 0) * 7 <= present.day,
      )
      .map(({ placeId, by, stage, streets }) => ({
        placeId,
        place: nameOf(placeId),
        by,
        siege: stage === "siege",
        ...(streets ? { streets } : {}),
      })),
  };
}

/** A note the setting's writer kept for the Game Master. */
const FOR_THE_GM = /\b(?:secret(?:ly)?|hidden|in truth|actually|unknown to|nobody knows|no one knows|really)\b/iu;

function worldAbout(game: GameWorld, present: WorldPresent, home: WorldPlace | undefined, secret: Set<string>) {
  if (!home) return [];
  const { world, kit, brief } = game;
  const label = (tag: string) => kit.placeTags.find((each) => each.id === tag)?.label ?? tag;
  const folk = brief && worldFolkOf(world, brief, home);
  const faiths = brief ? worldFaithsAt(world, brief, home).kept.map((faith) => faith.name) : [];
  const keeper = present.keepers[home.id];
  const leader = keeper ? present.leaders[keeper]?.name : undefined;
  const size = kit.sizes.find((each) => each.id === home.size)?.label;
  const seated = (brief?.groups ?? []).filter(
    (group) =>
      group.seat?.toLowerCase() === home.name.toLowerCase() && group.name !== keeper && !secret.has(group.name),
  );
  return [
    ...(size ? [`${size.charAt(0).toUpperCase()}${size.slice(1)}.`] : []),
    ...worldLandLines(world, home).map((line) => line.replace(/^- /u, "")),
    ...(home.note && !FOR_THE_GM.test(home.note) ? [home.note] : []),
    ...(home.tags.length ? [`Known for: ${home.tags.map(label).join(", ")}.`] : []),
    ...(folk ? [`Its people: ${folk.name}.`] : []),
    ...(faiths.length ? [`They keep ${faiths.join(" and ")}.`] : []),
    ...(keeper && !secret.has(keeper) ? [`Controlled by ${keeper}${leader ? `, led by ${leader}` : ""}.`] : []),
    ...(seated.length ? [`Groups based here: ${seated.map((group) => group.name).join(", ")}.`] : []),
  ];
}

/** How many of each the tab shows. */
const DEEDS = 20;
const NEWS = 10;
const PAST = 8;

/** The world as the party knows it, where the party is (`name`: the place last said; none: where the
 *  world starts the party). */
export function worldJournal(game: GameWorld, present: WorldPresent, at: { name?: string }): WorldJournal {
  const { world, kit } = game;
  const byId = new Map(world.places.map((place) => [place.id, place]));
  const named = at.name ? worldPlaceByName(world, at.name) : byId.get(world.startId);
  // A place the story added counts as inside the world place it was added in.
  const added = !named && at.name ? worldAddedPlace(game, present, at.name) : undefined;
  const place = named ?? added?.within;
  const chain: WorldPlace[] = [];
  for (let up = place; up; up = up.parentId ? byId.get(up.parentId) : undefined) chain.push(up);
  const home = chain.find((each) => each.rank !== undefined);
  const nameOf = (id: string) => byId.get(id)?.name ?? present.places.find((each) => each.id === id)?.name ?? undefined;

  const war = worldWarHeard(game, present, home?.id);
  const secret = worldGroupsUnknown(game, present);
  return {
    ...(war ? { war } : {}),
    where: [...(added ? [added.place.name] : at.name && !place ? [at.name] : []), ...chain.map((each) => each.name)],
    about: worldAbout(game, present, home, new Set(secret)),
    renown: worldRenownBand(worldRenown(present)),
    standing: Object.entries(present.standing)
      .filter(([group]) => !present.gone.includes(group))
      .sort(([, a], [, b]) => Math.abs(b) - Math.abs(a))
      .map(([group, value]) => {
        const colors = worldGroupColors(game, group, present);
        return {
          group,
          band: worldStandingBand(value),
          ...(colors ? { colors: [colors.main, colors.second] as [string, string] } : {}),
        };
      }),
    deeds: present.deeds
      .flatMap(({ placeId, text }) => {
        const where = nameOf(placeId);
        return where ? [{ place: where, text }] : [];
      })
      .slice(-DEEDS),
    news: worldNewsHere(game, present, home?.id, NEWS).map(({ news, ago, rumour }) => ({
      ago,
      day: kit.calendar.day,
      days: worldDayPlural(kit.calendar.day),
      text: news.text,
      rumour,
    })),
    brewing: worldBrewingNear(game, present, home?.id)
      .filter((each) => each.heard && !each.pending.groups.some((group) => secret.includes(group)))
      .map(({ pending, weeks, ripe }) => ({
        groups: [pending.groups[0], pending.groups[1]] as [string, string],
        weeks,
        close: ripe,
      })),
    tales: worldTalesHere(game, present, home?.id, 5).map(({ saga, told }) => ({
      text: saga.text,
      grown: told !== "true",
    })),
    monuments: Object.entries(worldMonuments(present)).flatMap(([id, text]) => {
      const where = nameOf(id);
      return where ? [{ place: where, text }] : [];
    }),
    grudges: (present.grudges ?? []).filter((each) => !each.settled).map(({ who, over }) => ({ who, over })),
    past: [
      ...worldNotablePast(worldHistory(game), PAST)
        .map(worldHistoryLine)
        .filter((line) => !secret.some((name) => line.includes(name))),
      ...worldDeedsPast(present).map((saga) => saga.text),
    ],
  };
}
