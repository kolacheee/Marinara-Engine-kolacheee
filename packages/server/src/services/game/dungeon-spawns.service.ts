// Dungeon spawns in a game (location spawns, 2026-11-13): the site of the map the party is on, its areas'
// foes now, and what the game keeps of it (its band, set the first time the party went in, and what the
// party cleared). Classic Marinara games fight the Engine's bestiary there; a ruleset game meets its own
// ruleset's creatures (`rulesetDungeon`), in the same areas, cleared and filled again by the same rules.

import { z } from "zod";
import {
  gameWorldKitFromMetadata,
  worldKitArtFamily,
  worldTownTaste,
  dungeonSetForPlace,
  dungeonSiteGoods,
  dungeonHoldersRaid,
  type SiteStyle,
  activeGamePartyCards,
  dungeonAreaFoesNow,
  dungeonFromGameDungeonMap,
  dungeonWalkable,
  dungeonAreaNumberAt,
  dungeonAreas,
  dungeonRosterWords,
  dungeonSiteBand,
  dungeonSiteFate,
  dungeonSiteFor,
  dungeonSiteOrigin,
  gameDungeonMapFromMetadata,
  gameDungeonSiteKey,
  gameDungeonSitesFromMetadata,
  gameDungeonSitesWith,
  dungeonSiteAfterWin,
  marinaraEnemyFamily,
  marinaraEnemyName,
  marinaraGameBestiarySetting,
  normalizeGameDifficulty,
  readMarinaraCardProgression,
  rulesetDungeonCast,
  rulesetSiteLord,
  rulesetSiteTold,
  readGameDungeonTags,
  readToldFoeList,
  readToldFoes,
  toldBeside,
  toldFoeCreature,
  toldFoeSpokenOf,
  dungeonPlaceSaid,
  toldFoeLine,
  toldFoeOne,
  toldFoesAre,
  type WorldPlaceFoes,
  rulesetDungeonFoes,
  rulesetToldFoes,
  worldHistory,
  worldPlaceByName,
  worldRegionBand,
  worldRulesetFoeLines,
  worldRulesetFoeNames,
  worldRulesetToldLines,
  worldWithStoryBands,
  worldSiteAnchor,
  worldCellHabitats,
  dungeonPath,
  gameDungeonFoeGonePatch,
  gameDungeonFoeMoves,
  gameDungeonFoes,
  gameDungeonFoeTagsPatch,
  gameDungeonMet,
  marinaraBestiaryFor,
  marinaraEncounterRating,
  marinaraEncounterThreat,
  marinaraEnemyFamilyByName,
  marinaraEnemySettingCap,
  marinaraDrawnAs,
  MARINARA_BESTIARY_SETTINGS,
  marinaraRandom,
  readGameDungeonFoeTags,
  WORLD_MAP_FOE_SIGHT,
  worldRulesetPack,
  worldWildLevel,
  type DungeonFoeMark,
  type GameDungeonFoe,
  type MarinaraEnemyFamily,
  type DungeonSiteFate,
  type SiteTerrain,
  type DungeonArea,
  type DungeonSite,
  type GameDungeonMap,
  type GameDungeonSiteState,
  type GameWorld,
  type MarinaraBestiarySetting,
  type MarinaraEncounterFoe,
  type ToldFoe,
  type WorldRulesetEncounter,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { gameRulesetBestiary, gameRulesetPartySize } from "./region-spawns.service.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";

export interface DungeonSiteHere {
  key: string;
  map: GameDungeonMap;
  setting: MarinaraBestiarySetting;
  site: DungeonSite;
  areas: DungeonArea[];
  state: GameDungeonSiteState;
  /** Whether `state` is new and not yet kept on the game. */
  fresh: boolean;
  /** The replies it was made from, while it is. */
  replies?: readonly string[];
  /** Who the world's maker says holds it. */
  made?: WorldPlaceFoes;
}

/** The setting whose bestiary a game's dungeons draw from, or null for a game they have none in (a Legacy
 *  game). A ruleset game's site is laid out by it too; `rulesetDungeon` then says which of the ruleset's own
 *  creatures stand there. */
export function dungeonSpawnSetting(
  meta: Record<string, unknown>,
  setup: Record<string, unknown> | null | undefined,
): MarinaraBestiarySetting | null {
  if (setup?.marinaraClasses !== true && !meta.gameRuleset) return null;
  return marinaraGameBestiarySetting({ ...meta, gameSetupConfig: setup });
}

/** The game's day, for cleared areas. */
export function gameDay(meta: Record<string, unknown>): number {
  const day = (meta.gameTime as { day?: unknown } | undefined)?.day;
  return typeof day === "number" && Number.isFinite(day) ? Math.floor(day) : 1;
}

/** The party's average Classic level, or undefined with nobody on a Classic card. */
export function gamePartyLevel(meta: Record<string, unknown>): number | undefined {
  const levels = activeGamePartyCards(meta).flatMap((card: Record<string, unknown>) => {
    const progression = readMarinaraCardProgression(card.marinara);
    return progression && !progression.fallen ? [progression.level] : [];
  });
  return levels.length ? levels.reduce((sum: number, one: number) => sum + one, 0) / levels.length : undefined;
}

/**
 * A new site's state: its band from the land where it lies (the region's band, the game's difficulty
 * shifting it) (the site's own place, else where the party
 * stands on the overworld, else where the game began) and how it fell. Set once and kept: the band never
 * moves after.
 */
export function newDungeonSiteState(
  world: GameWorld | null,
  map: GameDungeonMap,
  partyPlace: string | undefined,
  partyLevel: number | undefined,
  difficulty?: string,
  /** The Game Master's replies so far: their `[danger:]` tags set the bands the story changed. */
  replies: readonly string[] = [],
): GameDungeonSiteState {
  const origin = dungeonSiteOrigin(map.set, map.name);
  const place =
    (map.place ? world?.world.places.find((each) => each.id === map.place) : undefined) ??
    (world ? worldPlaceByName(world.world, map.name) : undefined);
  const at =
    place?.at ??
    (world ? worldPlaceByName(world.world, partyPlace)?.at : undefined) ??
    (world ? world.world.places.find((each) => each.id === world.world.startId)?.at : undefined);
  // With no world to read, the land is where the party first found the place.
  const region =
    world && at
      ? worldRegionBand(worldWithStoryBands(world, replies), at, difficulty)
      : { low: Math.max(1, Math.round(partyLevel ?? 1)), high: Math.max(1, Math.round(partyLevel ?? 1)) + 3 };
  const anchor = world && place ? worldSiteAnchor(world, place) : undefined;
  const fate = world ? dungeonSiteFate(worldHistory(world), map.name, anchor?.id) : undefined;
  // A planned building's floors are its levels' distance from the one it is entered on.
  const floors = map.site
    ? Math.max(
        ...map.site.levels.map(
          (_, i) =>
            1 +
            Math.abs(
              i -
                Math.max(
                  0,
                  map.site!.levels.findIndex((l) => l.depth === 0),
                ),
            ),
        ),
      )
    : (map.floors ?? 1);
  const band = dungeonSiteBand(origin, region, floors);
  // Whom the world's maker put there is who its story sends the party to, so they are a match for it, whatever the land
  // around is like, unless the maker or the story set the land's own levels (live playtest, 2026-12-31: a party of level 1
  // sent to free somebody from foes of level 5 to 11).
  const set =
    world &&
    (world.edits?.bands?.some((each) => each.place === anchor?.id) ||
      worldWithStoryBands(world, replies).storyBands?.has(anchor?.id ?? ""));
  const over = place?.foes && partyLevel !== undefined && !set ? band.low - Math.max(1, Math.round(partyLevel)) : 0;
  return {
    band: over > 0 ? { low: band.low - over, high: band.high - over } : band,
    ...(fate ? { fate } : {}),
    cleared: {},
  };
}

/** The Game Master's replies for the band of a site the party has not been in before (the story's
 *  `[danger:]` changes count, as the region's own spawns read them); none once its band is kept. */
export async function dungeonSiteReplies(db: DB, chatId: string, meta: Record<string, unknown>): Promise<string[]> {
  const map = gameDungeonMapFromMetadata(meta);
  if (!map || gameDungeonSitesFromMetadata(meta)[gameDungeonSiteKey(map)]) return [];
  return (await gameRepliesBefore(db, chatId)).all;
}

/** The site of the map the party is on, with its areas and state; null when there is none to have foes. */
export function dungeonSiteHere(input: {
  meta: Record<string, unknown>;
  setup: Record<string, unknown> | null | undefined;
  world: GameWorld | null;
  partyPlace?: string;
  /** The Game Master's replies so far, for a site's first band (see `dungeonSiteReplies`). */
  replies?: readonly string[];
}): DungeonSiteHere | null {
  const map = gameDungeonMapFromMetadata(input.meta);
  if (!map || map.hand || !map.rooms.length) return null;
  const setting = dungeonSpawnSetting(input.meta, input.setup);
  if (!setting || input.world?.edits?.cozy) return null;
  const key = gameDungeonSiteKey(map);
  const kept = gameDungeonSitesFromMetadata(input.meta)[key];
  const difficulty =
    typeof input.setup?.difficulty === "string" ? normalizeGameDifficulty(input.setup.difficulty) : undefined;
  const state =
    kept ??
    newDungeonSiteState(input.world, map, input.partyPlace, gamePartyLevel(input.meta), difficulty, input.replies);
  // Who the story said holds it, of the Engine's own bestiary (a ruleset's own creatures: `dungeonSiteAsTold`).
  const made = map.place ? input.world?.world.places.find((place) => place.id === map.place)?.foes : undefined;
  if (!kept && !input.meta.gameRuleset) {
    const told = made ? { foes: made.who, boss: made.boss } : dungeonToldTag(input.replies ?? [], map.name);
    const holder =
      toldFamily(told.foes, setting, state.band) ??
      // A band with only a name of its own ("the Cut Strings") is people.
      (made &&
        placedFamily(
          { creature: made.who } as GameDungeonFoe,
          setting,
          Math.round((state.band.low + state.band.high) / 2),
        )?.id);
    if (holder) state.holder = holder;
    const who = made && readToldFoeList(made.who)[0]?.name;
    if (who) state.called = { holder: toldFoeOne(who).slice(0, 80), ...(made.boss ? { lord: made.boss } : {}) };
  }
  const site = dungeonSiteFor({
    setId: map.set,
    name: map.name,
    setting,
    band: state.band,
    ...(state.fate ? { fate: state.fate } : {}),
    seed: map.siteSeed ?? map.seed,
    ...(map.site?.undead ? { undead: true } : {}),
    ...(state.holder && !input.meta.gameRuleset ? { holder: state.holder } : {}),
  });
  if (!site) return null;
  return {
    key,
    map,
    setting,
    site,
    areas: dungeonAreas(map, site, setting),
    state,
    fresh: !kept,
    replies: input.replies,
    ...(made ? { made } : {}),
  };
}

/** Who the story says is in a place: the names of the last `[map: ...]` tag that opened it, else whoever it keeps
 *  speaking of beside the place's name. */
function dungeonToldTag(replies: readonly string[], name: string): { foes?: string; boss?: string } {
  const key = name.trim().toLowerCase();
  const tag = replies
    .flatMap((reply) => (/\[map:/iu.test(reply) ? readGameDungeonTags(reply) : []))
    .flatMap((one) =>
      !one.leave && !one.reveal && one.name.toLowerCase() === key && (one.foes || one.boss) ? [one] : [],
    )
    .at(-1);
  if (tag?.foes) return tag;
  const place = dungeonPlaceSaid(name);
  const spoken = place && toldFoeSpokenOf(replies.map((reply) => toldBeside(reply, place)).join("\n"));
  return { ...(tag?.boss ? { boss: tag.boss } : {}), ...(spoken ? { foes: spoken } : {}) };
}

/** The family the first of the names told is, of those living at the band. */
function toldFamily(
  foes: string | undefined,
  setting: MarinaraBestiarySetting,
  band: GameDungeonSiteState["band"],
): string | undefined {
  if (!foes) return undefined;
  const level = Math.round((band.low + band.high) / 2);
  const living = marinaraBestiaryFor(setting, level).flatMap((family) =>
    family.role === "leader"
      ? []
      : [
          {
            id: family.id,
            label: marinaraEnemyName(family, setting, level) ?? family.id,
            type: `${family.id} ${family.summary}`,
          },
        ],
  );
  for (const { name } of readToldFoeList(foes)) {
    const one = toldFoeCreature(name, living);
    if (one) return one.id;
  }
  return undefined;
}

/** The foes in the area the party stands in now, and which area it is; none in a passage. */
export function dungeonFoesHere(
  here: DungeonSiteHere,
  today: number,
): { area: DungeonArea; foes: MarinaraEncounterFoe[] } | null {
  return dungeonFoesIn(here, dungeonAreaNumberAt(here.map, here.map.at), today);
}

function dungeonFoesIn(here: DungeonSiteHere, number: number, today: number) {
  const area = here.areas.find((each) => each.area === number);
  if (!area) return null;
  const foes = dungeonAreaFoesNow(area, here.site, here.setting, here.state, today);
  return foes.length ? { area, foes } : null;
}

/** Whoever a fight on the map the party is on would be with: the foes that reached the party, else those who hold the
 *  area it stands in, else those placed by hand close by. */
export interface DungeonHeld {
  /** They reached the party on the map: the fight is with them whatever the story says. */
  met?: true;
  /** What the game calls the place. */
  name: string;
  setting: MarinaraBestiarySetting | null;
  foes: MarinaraEncounterFoe[];
  fight: GameDungeonFight;
  /** Whoever holds an area: the site, and which area. */
  area?: { site: DungeonSiteHere; area: DungeonArea };
  /** Placed by a maker or the Game Master. */
  placed?: GameDungeonFoe;
  /** The groups that stand beside it and fight with it: a boss and its helpers are of different kinds, and a group is of
   *  one (Sonnet builder playtest, 2027-01-02: a boss fought alone with its two spirits one step away). */
  with?: GameDungeonFoe[];
}

/** How many cells apart groups placed by hand still fight together. */
const PLACED_TOGETHER = 2;

/** How far a fight started near placed foes, by the Game Master's word alone, still finds them. */
const PLACED_NEAR = 8;

/** The dead who caught the party in a dead city's streets (zombie towns, owner 2027-01-02): how many, and where. */
const townDeadSchema = z.object({ n: z.number().int().min(1).max(6), place: z.string().max(80).optional() });
export function gameTownDeadFrom(meta: Record<string, unknown>): z.infer<typeof townDeadSchema> | null {
  const read = townDeadSchema.safeParse(meta.gameTownDead);
  return read.success ? read.data : null;
}

export function dungeonHeldHere(input: Parameters<typeof dungeonSiteHere>[0]): DungeonHeld | null {
  const map = gameDungeonMapFromMetadata(input.meta);
  // Out in a dead city's streets, not on any map: the fight is with the dead who caught the party there, of the
  // setting's own walking dead, as a foe placed by hand would be.
  const dead = !map ? gameTownDeadFrom(input.meta) : null;
  if (dead) {
    const setting = marinaraGameBestiarySetting({ ...input.meta, gameSetupConfig: input.setup });
    const foe: GameDungeonFoe = { id: "f1", x: 0, y: 0, creature: "walking dead zombie corpse", count: dead.n };
    return {
      name: dead.place ?? "the dead streets",
      setting,
      // under the setting's own name for its dead (a Shambler, a Wandering Shibito), not the words that found them
      foes: setting
        ? placedFoes(foe, setting, Math.max(1, gamePartyLevel(input.meta) ?? 1)).map(({ name: _, ...f }) => f)
        : [],
      fight: { key: "town-dead", area: 0, foe: "f1" },
      placed: foe,
    };
  }
  if (!map) return null;
  const met = gameDungeonMet(input.meta, map);
  const placed = gameDungeonFoes(input.meta, map);
  const today = gameDay(input.meta);
  const byHand = (foe: GameDungeonFoe): DungeonHeld => {
    const setting = marinaraGameBestiarySetting({ ...input.meta, gameSetupConfig: input.setup });
    // (those that walk a round are where they are on it, and come when they see the party)
    const beside = foe.path?.length
      ? []
      : placed.filter((other) => {
          if (other.id === foe.id || other.path?.length) return false;
          const way = dungeonPath(dungeonFromGameDungeonMap(map), foe, other);
          return !!way && way.length <= PLACED_TOGETHER;
        });
    return {
      name: map.name,
      setting,
      foes: setting
        ? [foe, ...beside].flatMap((each) => placedFoes(each, setting, each.level ?? placedLevel(input, map)))
        : [],
      fight: {
        key: gameDungeonSiteKey(map),
        area: 0,
        foe: foe.id,
        ...(beside.length ? { with: beside.map((each) => each.id) } : {}),
      },
      placed: foe,
      ...(beside.length ? { with: beside } : {}),
    };
  };
  const touched = placed.find((foe) => foe.id === met);
  if (touched) return byHand(touched);
  const site = dungeonSiteHere(input);
  const held =
    site &&
    ((met?.startsWith("a") && dungeonFoesIn(site, Number(met.slice(1)), today)) || dungeonFoesHere(site, today));
  if (site && held)
    return {
      name: map.name,
      setting: site.setting,
      foes: held.foes,
      ...(met === `a${held.area.area}` ? { met: true as const } : {}),
      fight: { key: site.key, area: held.area.area },
      area: { site, area: held.area },
    };
  if (!placed.length) return null;
  const cells = dungeonFromGameDungeonMap(map);
  const near = placed
    .flatMap((foe) =>
      [foe, ...(foe.path ?? [])].flatMap((at) => {
        const way = dungeonPath(cells, map.at, at);
        return way && way.length <= PLACED_NEAR ? [{ foe, far: way.length }] : [];
      }),
    )
    .sort((a, b) => a.far - b.far)[0];
  return near ? byHand(near.foe) : null;
}

/**
 * Who the story says a fight on the map is with, where that is somebody else than who holds the spot: the names of the
 * `[foes: ...]` tag of the reply that began it. Empty with nobody named; null where the map's own foes fight (they
 * reached the party, were placed by hand, or are the ones named).
 */
export function dungeonFightAsTold(
  held: DungeonHeld | null,
  reply: string | undefined,
  /** The names a ruleset has for those who hold it. */
  names?: string,
): ToldFoe[] | null {
  const told = readToldFoes(reply ?? "");
  if (!held) return told;
  if (held.met || held.placed) return null;
  const known = names ?? (held.setting ? dungeonRosterWords(held.foes, held.setting) : "");
  if (told.length) return toldFoesAre(told, known) ? null : told;
  // A place the Game Master was never told the holders of: it wrote the scene without knowing them.
  return held.area?.site.fresh ? [] : null;
}

/** What a fight set up from the story's own words is told of who it is with. */
export function toldFightPromptText(told: readonly ToldFoe[], held?: string): string {
  if (told.length)
    return `The story names who this fight is with: ${toldFoeLine(told)}. The enemies are exactly these, in these numbers and under these names, each with the listed creature closest to what the story shows them to be. Add nobody and leave nobody out.`;
  return `The enemies are those the story's last page has the party face, under the names it gives them, each with the listed creature closest to what it shows them to be.${held ? ` Only if it shows nobody: ${held}.` : ""}`;
}

/** Keeps the state of a site a fight begins in, so that winning it can clear the area. (Sonnet D&D playtest,
 *  2026-12-27: fought before the Game Master's next page, it was forgotten, and the dead foe stood there again.) */
export async function keepFoughtDungeonSite(
  db: DB,
  chatId: string,
  held: DungeonHeld | null | undefined,
): Promise<void> {
  const site = held?.area?.site;
  if (!site?.fresh) return;
  await createChatsStorage(db).patchMetadata(
    chatId,
    (stored) => {
      const sites = gameDungeonSitesFromMetadata(stored);
      return { gameDungeonSites: sites[site.key] ? sites : gameDungeonSitesWith(sites, site.key, site.state) };
    },
    { touchUpdatedAt: false },
  );
}

/** The level of a placed foe whose maker names none: the middle of what the land there holds, and no higher than the
 *  party's own (a first fight at level 1 was against two of level 4: Sonnet builder playtest, 2027-01-01). */
function placedLevel(input: Parameters<typeof dungeonSiteHere>[0], map: GameDungeonMap): number {
  const { band } =
    gameDungeonSitesFromMetadata(input.meta)[gameDungeonSiteKey(map)] ??
    newDungeonSiteState(
      input.world,
      map,
      input.partyPlace,
      gamePartyLevel(input.meta),
      typeof input.setup?.difficulty === "string" ? normalizeGameDifficulty(input.setup.difficulty) : undefined,
      input.replies,
    );
  const party = gamePartyLevel(input.meta);
  return Math.max(
    1,
    Math.min(Math.round((band.low + band.high) / 2), party === undefined ? Infinity : Math.round(party)),
  );
}

/** A placed foe as the Engine's own bestiary fights it: the family of that name or id, else one of the setting's own
 *  that lives at its level, under the name it was given. */
function placedFoes(foe: GameDungeonFoe, setting: MarinaraBestiarySetting, level: number): MarinaraEncounterFoe[] {
  const family = placedFamily(foe, setting, level);
  if (!family) return [];
  const known = marinaraEnemyName(family, setting, Math.max(family.levels[0], Math.min(family.levels[1], level)));
  const name = foe.name ?? (known?.toLowerCase() === foe.creature.toLowerCase() ? undefined : foe.creature);
  return Array.from({ length: foe.count ?? 1 }, () => ({
    familyId: family.id,
    tier: foe.tier ?? "standard",
    level,
    placed: foe.level ? ("level" as const) : ("foe" as const),
    ...(name && name !== family.id ? { name } : {}),
  }));
}

/**
 * How hard a maker's enemies are for parties of one to six, by the Engine's own rules: the group as it is placed, against
 * a party of the level the enemies have (a test builder had no way to tell before playing it, 2026-12-31). A creature the
 * Engine doesn't know by name is measured as the closest match a game would use; `exact` says none was guessed.
 */
export function placedFoesDanger(
  setting: MarinaraBestiarySetting,
  foes: readonly Pick<GameDungeonFoe, "creature" | "name" | "count" | "level" | "tier">[],
): {
  level: number;
  exact: boolean;
  /** What each creature the Engine doesn't know by name fights and looks as. */
  closest?: Array<{ creature: string; as: string }>;
  least?: Array<{ creature: string; level: number }>;
  ratings: Array<ReturnType<typeof marinaraEncounterRating>>;
} | null {
  const given = foes.find((foe) => foe.level)?.level;
  const closest: Array<{ creature: string; as: string }> = [];
  const found = foes.flatMap((foe) => {
    const placed = { ...foe, id: "", x: 0, y: 0 } as GameDungeonFoe;
    const family = placedFamily(placed, setting, foe.level ?? given ?? 1);
    if (!family) return [];
    const named = marinaraEnemyFamilyByName(foe.creature, setting);
    if (named?.id !== family.id)
      closest.push({
        creature: foe.creature.trim(),
        as: marinaraEnemyName(family, setting, Math.max(family.levels[0], foe.level ?? given ?? 1)) ?? family.id,
      });
    // With no level given, the first one this creature is met at under that name.
    const bands = family.names[setting] ?? [];
    const band = bands.find((each) => each.name?.toLowerCase() === foe.creature.trim().toLowerCase());
    const from = Math.max(family.levels[0], band?.from ?? family.levels[0]);
    return [{ foe, family, from }];
  });
  if (!found.length) return null;
  const level = given ?? Math.max(...found.map((each) => each.from));
  const group: MarinaraEncounterFoe[] = found.flatMap(({ foe, family }) =>
    Array.from({ length: Math.min(12, foe.count ?? 1) }, () => ({
      familyId: family.id,
      tier: foe.tier ?? ("standard" as const),
      level: Math.max(family.levels[0], Math.min(marinaraEnemySettingCap(family, setting), foe.level ?? level)),
    })),
  );
  const threat = marinaraEncounterThreat(group, level);
  const raised = found.flatMap(({ foe, family }) =>
    foe.level && foe.level < family.levels[0] ? [{ creature: foe.creature.trim(), level: family.levels[0] }] : [],
  );
  return {
    level,
    exact: !closest.length,
    ...(closest.length ? { closest } : {}),
    // Kinds that are never as low as they were set: they fight at their own first level.
    ...(raised.length ? { least: raised } : {}),
    ratings: [1, 2, 3, 4, 5, 6].map((size) => marinaraEncounterRating(threat, { level, size })),
  };
}

/** What a placed foe is of the bestiary. A game whose world has no bestiary of its own (a written setting) goes by
 *  what any setting calls it, so a "Bruiser" there is no wolf (live playtest, 2026-12-31). */
function placedAs(foe: GameDungeonFoe, setting: MarinaraBestiarySetting | null): MarinaraEnemyFamily | undefined {
  if (setting) return placedFamily(foe, setting, foe.level ?? 1);
  const named = MARINARA_BESTIARY_SETTINGS.map((each) => marinaraEnemyFamilyByName(foe.creature, each)).find(Boolean);
  return named ?? placedFamily(foe, "high_fantasy", foe.level ?? 1);
}

/** A snowman is no thief: what is made of snow or ice is the setting's own thing of the cold (Sonnet builder playtest,
 *  2027-01-02). */
const COLD = /\b(?:snow\p{L}*|ice|icy|frost\p{L}*|frozen|yetis?|blizzards?|icicles?|glaci\p{L}+|wendigos?)\b/iu;
function placedFamily(
  foe: GameDungeonFoe,
  setting: MarinaraBestiarySetting,
  level: number,
): MarinaraEnemyFamily | undefined {
  const id = foe.creature.trim().toLowerCase().replace(/\s+/gu, "-");
  const named = marinaraEnemyFamily(id) ?? marinaraEnemyFamilyByName(foe.creature, setting);
  if (named?.names[setting]) return named;
  const living = marinaraBestiaryFor(setting, Math.max(1, Math.min(30, level)));
  const cold = COLD.test(foe.creature) ? marinaraEnemyFamily("rime-spirit") : undefined;
  if (cold?.names[setting]) return cold;
  // One whose own words speak of it (a "sewer rat" among the gnawers), then any person of the setting.
  const said = foe.creature
    .toLowerCase()
    .split(/[^\p{L}]+/u)
    .filter((word) => word.length > 2)
    .map((word) => word.replace(/s$/u, ""));
  const words = (family: MarinaraEnemyFamily) =>
    `${family.summary} ${(family.names[setting] ?? []).map((band) => band.name).join(" ")}`.toLowerCase();
  const like = living.find((family) => said.some((word) => new RegExp(`\\b${word}`, "u").test(words(family))));
  return like ?? living.find((family) => family.kind === "humanoid" && family.tiers.includes("standard")) ?? living[0];
}

/** A placed foe as the game's ruleset has it: the bestiary's creature of that name or id, else one the ruleset puts at
 *  its level, under the name it was given. */
async function rulesetPlacedFoes(
  meta: Record<string, unknown>,
  held: DungeonHeld & { placed: GameDungeonFoe },
): Promise<{ foes: WorldRulesetEncounter["foes"]; creature: string } | null> {
  const bestiary = await gameRulesetBestiary(meta);
  if (!bestiary?.creatures.length) return null;
  const { placed } = held;
  const wanted = placed.creature.trim().toLowerCase();
  const slug = wanted.replace(/\s+/gu, "-");
  const known = bestiary.creatures.find(
    (one) =>
      one.label.toLowerCase() === wanted || one.ref.toLowerCase() === wanted || one.ref.split("/").at(-1) === slug,
  );
  const setup = meta.gameSetupConfig as Record<string, unknown> | undefined;
  const pick =
    known ??
    worldRulesetPack({
      definition: bestiary.definition,
      living: bestiary.creatures.filter((one) => !one.boss || placed.tier === "boss"),
      level: worldWildLevel(bestiary.definition, placed.level ?? held.foes[0]?.level ?? 1),
      difficulty: normalizeGameDifficulty(setup?.difficulty),
      partySize: gameRulesetPartySize(meta),
      random: marinaraRandom(`${held.fight.key}:${placed.id}:${placed.creature}`),
    })?.pick;
  if (!pick) return null;
  const label = placed.name ?? (known ? pick.label : placed.creature);
  return {
    foes: Array.from({ length: placed.count ?? 1 }, () => ({ ref: pick.ref, label, tier: pick.tier })),
    creature: pick.label,
  };
}

/** Every group of foes on the map the party is on, for the map to draw and walk: whoever holds each area, and those
 *  placed by hand. */
export async function dungeonFoeMarks(input: Parameters<typeof dungeonSiteHere>[0]): Promise<DungeonFoeMark[]> {
  const map = gameDungeonMapFromMetadata(input.meta);
  if (!map) return [];
  const { meta } = input;
  const site = dungeonSiteHere(input);
  const today = gameDay(meta);
  const moves = gameDungeonFoeMoves(meta, map);
  const rules = site ? await rulesetDungeon(meta, site) : null;
  const drawn = (foes: WorldRulesetEncounter["foes"]) =>
    foes.map((foe) => ({
      name: foe.called ?? foe.label,
      ...(foe.ref ? { creature: foe.ref.split("/").at(-1)! } : {}),
    }));
  const ours = (foes: readonly MarinaraEncounterFoe[], setting: MarinaraBestiarySetting) =>
    foes.map((foe) => {
      const family = marinaraEnemyFamily(foe.familyId);
      return {
        name: foe.name ?? (family && marinaraEnemyName(family, setting, foe.level)) ?? foe.familyId,
        ...(family?.kind === "humanoid" ? { person: true as const } : {}),
        ...(foe.name ? marinaraDrawnAs(family, setting, foe.level) : {}),
      };
    });
  const areas = (site?.areas ?? []).flatMap((area): DungeonFoeMark[] => {
    const foes = dungeonAreaFoesNow(area, site!.site, site!.setting, site!.state, today);
    if (!foes.length) return [];
    const members = rules ? drawn(rules.foes(area, foes)) : ours(foes, site!.setting);
    if (!members.length) return [];
    const heart = area.role === "heart";
    const moved = moves[`a${area.area}`];
    return [
      {
        id: `a${area.area}`,
        name: membersName(members),
        ...(moved ?? areaRound(site!, area)),
        sight: heart ? 5 : WORLD_MAP_FOE_SIGHT,
        members,
        ...(heart ? { heart: true as const } : {}),
      },
    ];
  });
  const placed = await Promise.all(
    gameDungeonFoes(meta, map).map(async (foe): Promise<DungeonFoeMark> => {
      const setting = marinaraGameBestiarySetting({ ...meta, gameSetupConfig: input.setup });
      const known = meta.gameRuleset
        ? await rulesetPlacedFoes(meta, {
            name: map.name,
            setting,
            foes: [],
            fight: { key: "", area: 0, foe: foe.id },
            placed: foe,
          })
        : null;
      const family = known ? undefined : placedAs(foe, setting);
      const person = family?.kind === "humanoid";
      const kind = foe.name || !setting ? marinaraDrawnAs(family, setting ?? "high_fantasy", foe.level ?? 1) : {};
      const name = foe.name ?? foe.creature;
      const members = known
        ? drawn(known.foes)
        : Array.from({ length: foe.count ?? 1 }, () => ({ name, ...(person ? { person: true as const } : kind) }));
      return {
        id: foe.id,
        name: membersName(members),
        x: foe.x,
        y: foe.y,
        path: foe.path ?? [],
        sight: foe.sight ?? WORLD_MAP_FOE_SIGHT,
        members,
        ...(foe.tier === "boss" ? { heart: true as const } : {}),
      };
    }),
  );
  return [...areas, ...placed];
}

/** "Mire Rat", "3 × Mire Rat", "2 × Mire Rat, Bone Knight". */
const membersName = (members: DungeonFoeMark["members"]) =>
  worldRulesetFoeLines(members.map(({ name }) => ({ ref: "", label: name, tier: "" }))).join(", ");

/** The foes have reached the party: it stands where they touched it, and the fight that starts now is with them. */
export function dungeonMetPatch(
  meta: Record<string, unknown>,
  marks: readonly DungeonFoeMark[],
  touch: { map: string; foe: string; x: number; y: number },
): { patch: Record<string, unknown>; map: GameDungeonMap; name: string } | null {
  const map = gameDungeonMapFromMetadata(meta);
  const mark = marks.find((each) => each.id === touch.foe);
  if (!map || map.id !== touch.map || !mark) return null;
  // Only onto open floor it could have walked to; else it stays where the last walk left it.
  const cells = dungeonFromGameDungeonMap(map);
  const at = dungeonPath(cells, map.at, touch) ? { x: touch.x, y: touch.y } : map.at;
  const now = { ...map, at };
  return { patch: { gameDungeonMap: now, gameDungeonMet: { map: map.id, foe: mark.id } }, map: now, name: mark.name };
}

/** Lays a reply's `[foe: ...]` tags on the map the party is on. */
export async function dungeonFoeTagsPatch(
  meta: Record<string, unknown>,
  reply: string,
  world: GameWorld | null,
): Promise<Record<string, unknown>> {
  const tags = readGameDungeonFoeTags(reply);
  const map = gameDungeonMapFromMetadata(meta);
  if (!tags.length || !map) return {};
  const input = { meta, setup: meta.gameSetupConfig as Record<string, unknown> | undefined, world };
  const patch = gameDungeonFoeTagsPatch(meta, map, tags, await dungeonFoeMarks(input));
  // Whoever held an area and is gone leaves it cleared, as if beaten there.
  let sites = gameDungeonSitesFromMetadata(meta);
  const site = dungeonSiteHere(input);
  for (const tag of tags) {
    const area =
      tag.does === "gone" && tag.id?.startsWith("a") && site?.areas.find((each) => `a${each.area}` === tag.id);
    if (!area || !site) continue;
    const state = sites[site.key] ?? site.state;
    sites = gameDungeonSitesWith(sites, site.key, {
      ...state,
      cleared: { ...state.cleared, [area.key]: gameDay(meta) },
    });
    patch.gameDungeonSites = sites;
  }
  return patch;
}

/** A ruleset game's own creatures in a site: how the holders are called, and who stands in an area. */
export interface RulesetDungeon {
  holder: string;
  /** The Engine runs no fights for the ruleset: the Game Master plays the meetings with its checks. */
  told: boolean;
  foes: (area: DungeonArea, foes: readonly MarinaraEncounterFoe[]) => WorldRulesetEncounter["foes"];
}

/** What the site's creatures are drawn from. */
const rulesetDungeonSource = (
  meta: Record<string, unknown>,
  bestiary: NonNullable<Awaited<ReturnType<typeof gameRulesetBestiary>>>,
) => ({
  definition: bestiary.definition,
  creatures: bestiary.creatures,
  partySize: gameRulesetPartySize(meta),
  difficulty: normalizeGameDifficulty((meta.gameSetupConfig as Record<string, unknown> | undefined)?.difficulty),
});

/** The state of a site the party has just come to, with the creature the story put there as its leader. */
export async function dungeonSiteAsTold(
  meta: Record<string, unknown>,
  here: DungeonSiteHere,
  replies: readonly string[],
): Promise<GameDungeonSiteState> {
  const bestiary = await gameRulesetBestiary(meta);
  if (!bestiary?.creatures.length) return here.state;
  const source = rulesetDungeonSource(meta, bestiary);
  const told = rulesetSiteTold(
    source,
    here.site,
    here.made ? { foes: here.made.who, boss: here.made.boss } : dungeonToldTag(replies, here.map.name),
  );
  const lord =
    told.lord ?? (told.called?.lord ? undefined : rulesetSiteLord(source, here.site, here.map.name, replies));
  return { ...here.state, ...told, ...(lord ? { lord } : {}) };
}

/** The ruleset's own creatures for the site the party is in; null for a game on no ruleset. */
export async function rulesetDungeon(
  meta: Record<string, unknown>,
  here: DungeonSiteHere,
): Promise<RulesetDungeon | null> {
  const bestiary = await gameRulesetBestiary(meta);
  if (!bestiary) return null;
  const source = rulesetDungeonSource(meta, bestiary);
  const seed = here.map.siteSeed ?? here.map.seed;
  if (here.fresh && here.replies) here.state = await dungeonSiteAsTold(meta, here, here.replies);
  const cast = rulesetDungeonCast(source, here.site, seed, here.state);
  if (cast)
    return {
      holder: cast.holder.called ? `${cast.holder.called} (${cast.holder.label})` : cast.holder.label,
      told: false,
      foes: (area, foes) => rulesetDungeonFoes(source, cast, here.site, area, foes, seed),
    };
  const family = marinaraEnemyFamily(here.site.holder);
  return {
    holder: (family && marinaraEnemyName(family, here.setting, here.site.band.low)) ?? here.site.holder,
    told: true,
    foes: (_area, foes) => rulesetToldFoes(here.setting, foes),
  };
}

/** The words the Game Master is told a ruleset's site in (`dungeonSpawnPromptText`'s `cast`). */
export function rulesetDungeonWords(dungeon: RulesetDungeon) {
  return {
    holder: dungeon.holder,
    told: dungeon.told,
    words: (area: DungeonArea, foes: readonly MarinaraEncounterFoe[]) => {
      const here = dungeon.foes(area, foes);
      return (dungeon.told ? worldRulesetToldLines(here) : worldRulesetFoeLines(here)).join(", ");
    },
  };
}

/** The opponents of a ruleset fight that breaks out in a held area, as the fight names them, with the area to
 *  clear when it is won. Null out of a site, in an empty area, and for a ruleset the Engine runs no fights for. */
export async function rulesetDungeonOpponents(
  meta: Record<string, unknown>,
  held: DungeonHeld | null,
): Promise<{ opponents: Array<{ name: string; creature: string }>; fight: GameDungeonFight } | null> {
  if (!held || !meta.gameRuleset) return null;
  if (held.placed) {
    const groups = await Promise.all(
      [held.placed, ...(held.with ?? [])].map((placed) => rulesetPlacedFoes(meta, { ...held, placed })),
    );
    if (!groups[0]) return null;
    const opponents = groups.flatMap((group) =>
      group ? worldRulesetFoeNames(group.foes).map((each) => ({ ...each, creature: group.creature })) : [],
    );
    return { opponents, fight: held.fight };
  }
  const { site, area } = held.area!;
  const dungeon = await rulesetDungeon(meta, site);
  if (!dungeon || dungeon.told) return null;
  const opponents = worldRulesetFoeNames(dungeon.foes(area, held.foes));
  return opponents.length ? { opponents, fight: held.fight } : null;
}

/** `[site: cleared]`: the story settled the area the party stands in, in a game whose fights it tells. */
export function dungeonClearedPatch(meta: Record<string, unknown>): Record<string, unknown> {
  if (!meta.gameRuleset) return {};
  const here = dungeonSiteHere({
    meta,
    setup: meta.gameSetupConfig as Record<string, unknown> | undefined,
    world: null,
  });
  const held = here && !here.fresh ? dungeonFoesHere(here, gameDay(meta)) : null;
  if (!here || !held) return {};
  return {
    gameDungeonSites: gameDungeonSitesWith(
      gameDungeonSitesFromMetadata(meta),
      here.key,
      dungeonSiteAfterWin(here.state, here.site, held.area, gameDay(meta)),
    ),
  };
}

/** The holders of the place the party is on are driven out for good. The guard post it stands in is empty from then on:
 *  squatters had moved into it the same minute and fought a party nobody had told of them (live playtest, 2027-01-02). */
export function dungeonDisplacedPatch(meta: Record<string, unknown>): Record<string, unknown> {
  const map = gameDungeonMapFromMetadata(meta);
  if (!map) return {};
  const sites = gameDungeonSitesFromMetadata(meta);
  const key = gameDungeonSiteKey(map);
  const kept = sites[key];
  if (!kept || kept.displaced) return {};
  const here = dungeonSiteHere({
    meta,
    setup: meta.gameSetupConfig as Record<string, unknown> | undefined,
    world: null,
  });
  const number = here ? dungeonAreaNumberAt(here.map, here.map.at) : 0;
  const area = here?.areas.find((each) => each.area === number && each.role === "guard");
  return {
    gameDungeonSites: gameDungeonSitesWith(sites, key, {
      ...kept,
      displaced: true,
      ...(area ? { cleared: { ...kept.cleared, [area.key]: gameDay(meta) } } : {}),
      // raiders driven out leave the roads round the place calmer for a while (dungeon step 3)
      ...(here && dungeonHoldersRaid(here.site) && kept.calmFrom === undefined ? { calmFrom: gameDay(meta) } : {}),
    }),
  };
}

/** The fight setup's instruction for a fight with the foes of the map: these and no others. */
/** A placed group as the names and the number a fight's setup is held to. */
export const dungeonPlacedTold = (placed: GameDungeonFoe): ToldFoe => ({
  name: placed.name ?? placed.creature,
  count: placed.count ?? 1,
});

export function dungeonFightPromptText(held: DungeonHeld): string {
  const { placed } = held;
  const written = (placed: GameDungeonFoe) =>
    `${placed.count ?? 1}x ${placed.name ? `${placed.name} (each of them: ${placed.creature}, which is their kind and not one more enemy)` : placed.creature}${placed.tier ? ` (${placed.tier})` : ""}${placed.level ? `, level ${placed.level}` : ""}`;
  const who =
    held.setting && held.foes.length
      ? dungeonRosterWords(held.foes, held.setting)
      : placed
        ? [placed, ...(held.with ?? [])].map(written).join(", ")
        : "";
  return `This fight is in ${held.name}, and the place decides who is fighting: ${who}. The enemies are exactly these, each with its family id, tier and level where listed; add none, drop none, and write them as the story sees them.`;
}

/** A fight in a dungeon area, kept on the game from its start to its end: which site and area it was. */
export interface GameDungeonFight {
  key: string;
  area: number;
  /** The foes placed by hand it is with, by their id (then no area is cleared by it). */
  foe?: string;
  /** The other groups placed by hand that fight beside it, by their ids. */
  with?: string[];
}

export function gameDungeonFightFromMetadata(meta: Record<string, unknown>): GameDungeonFight | null {
  const raw = meta.gameDungeonFight as Partial<GameDungeonFight> | null | undefined;
  return raw && typeof raw.key === "string" && typeof raw.area === "number"
    ? {
        key: raw.key,
        area: raw.area,
        ...(typeof raw.foe === "string" ? { foe: raw.foe } : {}),
        ...(Array.isArray(raw.with) ? { with: raw.with.filter((id) => typeof id === "string") } : {}),
      }
    : null;
}

/** The foes placed by hand the fight that ended last was with, for story events waiting for that very fight. */
export function gameDungeonFightOver(meta: Record<string, unknown>): { place: string; thing: string } | null {
  const raw = meta.gameDungeonFightOver as { place?: unknown; thing?: unknown } | null | undefined;
  return typeof raw?.place === "string" && typeof raw.thing === "string"
    ? { place: raw.place, thing: raw.thing }
    : null;
}

/**
 * What a dungeon fight's end changes on the game: won, its area is cleared (and a heart's leader dead, its
 * holders displaced when they scatter); any end forgets the fight. Empty when no dungeon fight was on.
 */
export function dungeonFightEndPatch(
  meta: Record<string, unknown>,
  outcome: string | undefined,
): Record<string, unknown> {
  const fight = gameDungeonFightFromMetadata(meta);
  // A fight away from any dungeon's foes makes the last one with them old news to the story.
  const old = meta.gameDungeonFightOver ? { gameDungeonFightOver: null } : {};
  if (!fight) return { ...old, ...(meta.gameTownDead ? { gameTownDead: null } : {}) };
  const patch: Record<string, unknown> = {
    gameDungeonFight: null,
    gameDungeonMet: null,
    ...(meta.gameTownDead ? { gameTownDead: null } : {}),
    ...(fight.foe ? { gameDungeonFightOver: { place: fight.key, thing: fight.foe } } : old),
  };
  if (outcome !== "victory") return patch;
  if (fight.foe) {
    const map = gameDungeonMapFromMetadata(meta);
    return map && gameDungeonSiteKey(map) === fight.key
      ? {
          ...patch,
          ...[fight.foe, ...(fight.with ?? [])].reduce<Record<string, unknown>>(
            (kept, id) => ({ ...kept, ...gameDungeonFoeGonePatch({ ...meta, ...kept }, map, id) }),
            {},
          ),
        }
      : patch;
  }
  const here = dungeonSiteHere({
    meta,
    setup: meta.gameSetupConfig as Record<string, unknown> | undefined,
    world: null,
  });
  if (!here || here.key !== fight.key || here.fresh) return patch;
  const area = here.areas.find((each) => each.area === fight.area);
  if (!area) return patch;
  patch.gameDungeonSites = gameDungeonSitesWith(
    gameDungeonSitesFromMetadata(meta),
    here.key,
    dungeonSiteAfterWin(here.state, here.site, area, gameDay(meta)),
  );
  return patch;
}

/** Where whoever holds an area stands, and the round they walk in it: the chief keeps to the heart, a guard to its post
 *  and a few steps from it, anybody else goes from end to end of the room. */
function areaRound(here: DungeonSiteHere, area: DungeonArea): { x: number; y: number; path: DungeonFoeMark["path"] } {
  const cells = dungeonFromGameDungeonMap(here.map);
  const room = here.map.rooms[area.area - 1]!;
  // The room's middle, or the walkable cell nearest it; a cell clear of props (an urn, a lamp, the stairs)
  // first, so the figure never stands in one, and never the cell above it, where its head would be.
  // In a planned building a guard stands just inside the room's door nearest the way in, where it would
  // stop whoever comes in (panel 2026-11-16); the chief keeps the middle of the heart.
  const inRoom = (x: number, y: number) => x >= room.x && x < room.x + room.w && y >= room.y && y < room.y + room.h;
  const doors: Array<{ x: number; y: number }> = [];
  if (here.map.roomInfo && area.role === "guard")
    for (let y = room.y; y < room.y + room.h; y++)
      for (let x = room.x; x < room.x + room.w; x++)
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ] as const)
          if (!inRoom(x + dx, y + dy) && dungeonWalkable(cells, x + dx, y + dy)) doors.push({ x, y });
  const way = here.map.entrance;
  const door = doors.sort(
    (p, q) => Math.abs(p.x - way.x) + Math.abs(p.y - way.y) - (Math.abs(q.x - way.x) + Math.abs(q.y - way.y)),
  )[0];
  // Nobody waits on the stairs: a party that has just come in has room to look around it.
  const crowds = (x: number, y: number) => Math.max(0, 5 - Math.abs(x - way.x) - Math.abs(y - way.y));
  const middle = (door && !crowds(door.x, door.y) ? door : undefined) ?? {
    x: room.x + Math.floor(room.w / 2),
    y: room.y + Math.floor(room.h / 2),
  };
  const clear = (x: number, y: number) =>
    cells.props[y * cells.width + x] === -1 && (y === 0 || cells.props[(y - 1) * cells.width + x] === -1);
  const free: Array<{ x: number; y: number }> = [];
  let at = middle;
  let best = Infinity;
  for (let y = room.y; y < room.y + room.h; y++)
    for (let x = room.x; x < room.x + room.w; x++) {
      if (!dungeonWalkable(cells, x, y)) continue;
      if (clear(x, y)) free.push({ x, y });
      const away = Math.abs(x - middle.x) + Math.abs(y - middle.y) + (clear(x, y) ? 0 : 100) + crowds(x, y) * 20;
      if (away < best) [at, best] = [{ x, y }, away];
    }
  if (area.role === "heart") return { ...at, path: [] };
  const far = (cell: { x: number; y: number }) => Math.abs(cell.x - at.x) + Math.abs(cell.y - at.y);
  const reach = area.role === "guard" ? 4 : 12;
  const ends = free
    .filter((cell) => far(cell) >= 2 && far(cell) <= reach && !crowds(cell.x, cell.y))
    .sort((a, b) => far(b) - far(a) || a.y - b.y || a.x - b.x);
  const first = ends[0];
  // The other end: whichever is furthest from the first.
  const other =
    first && area.role !== "guard"
      ? ends.reduce((a, b) =>
          Math.hypot(b.x - first.x, b.y - first.y) > Math.hypot(a.x - first.x, a.y - first.y) ? b : a,
        )
      : undefined;
  const path = [first, other !== first ? other : undefined].flatMap((cell) =>
    cell && (dungeonPath(cells, at, cell)?.length ?? 99) <= reach * 2 ? [cell] : [],
  );
  return { ...at, path };
}

/** Skills by which a ruleset finds traps (owner 2026-11-14: traps only where the rules can find them;
 *  SRD has them, MRPG does not). */
const TRAP_SKILL =
  /\b(perception|investigation|investigate|search|searching|notice|spot|spotting|awareness|alertness|detect\w*|traps?)\b/iu;

/** The labels of the game's ruleset skills that find traps; none for a game without a ruleset (MRPG,
 *  Legacy) or one whose rules have no such skill. */
export async function gameTrapSkills(meta: Record<string, unknown>): Promise<string[]> {
  if (meta.gameRuleset == null) return [];
  const pinned = resolveGameRuleset(meta, await loadRulesetRegistry());
  if (pinned.status !== "ok") return [];
  const skills = pinned.definition.sheet?.skills ?? [];
  return skills
    .filter((skill) => TRAP_SKILL.test(skill.label) || TRAP_SKILL.test(skill.id))
    .map((skill) => skill.label);
}

/** What the world says of a building about to be laid out to a plan: how history left it, the land under
 *  it, and whether the game's rules can find traps in it. */
export async function dungeonPlanContext(input: {
  world: GameWorld | null;
  meta: Record<string, unknown>;
  name: string;
  placeId?: string;
}): Promise<{ fate?: DungeonSiteFate; terrain?: SiteTerrain; traps?: boolean; style?: SiteStyle; variant?: string }> {
  const { world } = input;
  const place =
    (input.placeId ? world?.world.places.find((each) => each.id === input.placeId) : undefined) ??
    (world ? worldPlaceByName(world.world, input.name) : undefined);
  const anchor = world && place ? worldSiteAnchor(world, place) : undefined;
  const fate = world ? dungeonSiteFate(worldHistory(world), input.name, anchor?.id) : undefined;
  const habitats = world && place ? worldCellHabitats(world, place.at) : [];
  const terrain: SiteTerrain | undefined = habitats.includes("mountain")
    ? "hill"
    : habitats.includes("coast")
      ? "coast"
      : habitats.includes("swamp")
        ? "wet"
        : habitats.includes("urban")
          ? "city"
          : undefined;
  const traps = (await gameTrapSkills(input.meta)).length > 0;
  // A wuxia world builds its manors, yamens, temples and tombs in the eastern way (dungeon panel 2026-12-31).
  // A 1920s or modern world builds them as precincts, asylums, hotels, parish churches and mausoleums.
  const kit = gameWorldKitFromMetadata(input.meta) ?? undefined;
  const family = worldKitArtFamily(kit);
  // A sci-fi world's stations are built to its own kit (a cyberpunk arcology is not a space-opera ship).
  const variant = family === "scifi" && kit?.id ? kit.id : undefined;
  const style: SiteStyle | null = family === "wuxia" ? "eastern" : family === "jazz_age" ? "twenties" : family === "modern" ? "modern" : family === "wasteland" ? "wasteland" : null;
  return { ...(fate ? { fate } : {}), ...(terrain ? { terrain } : {}), ...(traps ? { traps } : {}), ...(style ? { style } : {}), ...(variant ? { variant } : {}) };
}

/** What a site holds that the land round its nearest settlement lacks (dungeonSiteGoods), and that settlement's name:
 *  opened to that settlement once the site is cleared (dungeon step 3, owner 2027-01-02). */
export function dungeonSiteGoodsFor(world: GameWorld, placeId: string): { town: string; townId: string; items: string[] } | null {
  const place = world.world.places.find((each) => each.id === placeId);
  const town = place && worldSiteAnchor(world, place);
  if (!place || !town || town.rank === undefined) return null;
  const set = dungeonSetForPlace(place, worldKitArtFamily(world.kit))?.id;
  const has = worldTownTaste(world, town.id, 1)?.plenty ?? [];
  const items = dungeonSiteGoods(world, set, has);
  return items.length ? { town: town.name, townId: town.id, items } : null;
}

/** What the cleared sites near a settlement now send it, for its market (worldTownTaste's `opened`). */
export function dungeonTownOpened(world: GameWorld, meta: Record<string, unknown>, townId: string): string[] {
  const sites = gameDungeonSitesFromMetadata(meta);
  return [
    ...new Set(
      Object.entries(sites).flatMap(([key, state]) => {
        if (!state.leaderDead && !state.displaced) return [];
        const goods = dungeonSiteGoodsFor(world, key);
        return goods?.townId === townId ? goods.items : [];
      }),
    ),
  ];
}
