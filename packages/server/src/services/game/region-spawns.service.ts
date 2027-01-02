// ──────────────────────────────────────────────
// Game: region spawns (Overworld, 2026-11-13)
//
// A Classic (MRPG) game with a world map meets the land's own foes: each stretch of the map has a fixed
// level band and a spawn table (shared world/spawns.ts). A walk on the overworld may meet them on the way,
// rolled by the server and seeded by the walk, and the Game Master tells the meeting; a fight the Game
// Master starts anywhere else draws from the table where the party is, at that land's levels, never the
// party's. Nothing here applies to a game with a ruleset, a Legacy game or a game without a world.
// ──────────────────────────────────────────────
import {
  activeGamePartyCards,
  activeGamePartyIds,
  gameDungeonMapFromMetadata,
  lastGamePlace,
  marinaraBestiaryMenu,
  marinaraGameBestiarySetting,
  marinaraToldMost,
  marinaraEnemyFamily,
  marinaraEnemyName,
  marinaraRandom,
  normalizeGameDifficulty,
  readMarinaraCardProgression,
  worldPlaceByName,
  worldRegionDangerText,
  worldRegionEncounterText,
  worldRegionFoeLines,
  worldRegionSpawnTable,
  worldRoamFoes,
  worldRoamMeet,
  rulesetToldFoes,
  worldRollRegionFoes,
  worldRollRulesetFoes,
  worldRulesetEncounterText,
  worldRulesetFoeNames,
  worldWalkEncounter,
  worldWalkMeet,
  worldWithCalm,
  gameDungeonSitesFromMetadata,
  worldCyaCreatures,
  worldWildCreatures,
  worldWalkSchema,
  worldWithStoryBands,
  type GameWorld,
  type WorldBandGame,
  type MarinaraBestiarySetting,
  type WorldCell,
  type WorldRegionEncounter,
  type WorldSpawnTable,
  type WorldWalk,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type WorldRulesetEncounter,
  type WorldWildCreature,
} from "@marinara-engine/shared";
import { gameDay } from "./dungeon-spawns.service.js";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { loadGameWorld } from "./game-world.service.js";
import { loadRulesetCatalogEntries } from "./ruleset-catalog.service.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";

/** What a game's region spawns need: its world, bestiary setting, difficulty and party. */
export interface RegionSpawnGame {
  game: WorldBandGame;
  setting: MarinaraBestiarySetting;
  difficulty: string;
  partyLevels: number[];
}

const parseMeta = (value: unknown): Record<string, any> | null => {
  if (!value) return null;
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as Record<string, any>;
    } catch {
      return null;
    }
  }
  return value as Record<string, any>;
};

/** A game that meets the land's own foes: Classic (MRPG) classes, no ruleset, a world and a known setting. */
export function regionSpawnGame(
  game: GameWorld | null | undefined,
  chatMeta: Record<string, any> | null | undefined,
  /** The Game Master's replies so far, oldest first: their `[danger:]` tags set bands the story changed. */
  replies: readonly string[] = [],
): RegionSpawnGame | null {
  const setup = chatMeta?.gameSetupConfig as Record<string, unknown> | undefined;
  if (!game || game.edits?.cozy || setup?.marinaraClasses !== true || chatMeta?.gameRuleset) return null;
  // On a dungeon map the site's own foes hold (the dungeon spawns): the region's never apply there.
  if (gameDungeonMapFromMetadata(chatMeta) !== null) return null;
  const setting = marinaraGameBestiarySetting(chatMeta);
  if (!setting) return null;
  const partyLevels = activeGamePartyCards(chatMeta ?? {}).flatMap((card: Record<string, unknown>) => {
    const progression = readMarinaraCardProgression(card.marinara);
    return progression && !progression.fallen ? [progression.level] : [];
  });
  return {
    game: worldWithCalm(worldWithStoryBands(game, replies), gameDungeonSitesFromMetadata(chatMeta), gameDay(chatMeta ?? {})),
    setting,
    difficulty: normalizeGameDifficulty(setup?.difficulty),
    partyLevels,
  };
}

const partyLevelOf = (levels: readonly number[]) =>
  levels.length ? levels.reduce((sum, one) => sum + one, 0) / levels.length : 1;

/** The fight a walk meets on the way, or null on a quiet road. Seeded by the walk: told again, it is the same. */
export function regionWalkEncounter(spawns: RegionSpawnGame, walk: WorldWalk): WorldRegionEncounter | null {
  // A roam (free roaming) rolls its own steps as it goes: the foes it met, or none.
  if (walk.met)
    return worldRoamFoes({
      game: spawns.game,
      roamId: walk.met.id,
      at: { x: walk.met.x, y: walk.met.y },
      setting: spawns.setting,
      difficulty: spawns.difficulty,
      partySize: Math.max(1, spawns.partyLevels.length || 1),
    });
  if (walk.at) return null;
  return worldWalkEncounter({
    game: spawns.game,
    walk,
    setting: spawns.setting,
    difficulty: spawns.difficulty,
    partySize: Math.max(1, spawns.partyLevels.length || 1),
  });
}

/** The road's last meetings, as the foes' kinds: kept so the next is with something else (six games read back,
 *  2026-12-25: mire gels three times and boars twice on one journey). */
const ROAD_FOES_KEPT = 6;
const roadFoesBefore = (meta: Record<string, unknown>) =>
  (Array.isArray(meta.gameRoadFoes) ? meta.gameRoadFoes : []).filter(
    (each): each is string => typeof each === "string",
  );

/** An id for a meeting that rolls foes the road has not just brought, where the land has any other; the meeting itself
 *  stays. `foes`: what an id rolls. */
export function freshMeeting(
  meta: Record<string, unknown>,
  id: string,
  foes: (id: string) => WorldRegionEncounter | null,
): { id: string; patch: Record<string, unknown> } {
  const before = roadFoesBefore(meta);
  const kinds = (met: WorldRegionEncounter | null) => [...new Set(met?.foes.map((foe) => foe.familyId) ?? [])];
  let picked = id;
  let found = kinds(foes(id));
  if (!found.length) return { id, patch: {} };
  for (let turn = 1; turn <= 16 && found.some((kind) => before.includes(kind)); turn++) {
    const other = kinds(foes(`${id}~${turn}`));
    if (!other.length || other.some((kind) => before.includes(kind))) continue;
    picked = `${id}~${turn}`;
    found = other;
  }
  return { id: picked, patch: { gameRoadFoes: [...before, ...found].slice(-ROAD_FOES_KEPT) } };
}

/** The walk line's addition: the meeting on the way, for the Game Master to tell. */
export function regionWalkEncounterText(spawns: RegionSpawnGame, walk: WorldWalk): string {
  const met = regionWalkEncounter(spawns, walk);
  return met ? worldRegionEncounterText(spawns.game, spawns.setting, met) : "";
}

/** Where on the map the party is, by the last place the replies named (or where the world starts it). */
export function regionPartyCell(spawns: RegionSpawnGame, replies: readonly string[]): WorldCell {
  const { world } = spawns.game;
  const named = lastGamePlace(replies)?.name;
  const place = worldPlaceByName(world, named) ?? world.places.find((each) => each.id === world.startId);
  return place?.at ?? { x: Math.floor(world.width / 2), y: Math.floor(world.height / 2) };
}

/** The walk a Game Master reply told, from the message's kept extra. */
function toldWalk(extra: unknown): WorldWalk | null {
  const parsed = worldWalkSchema.safeParse(parseMeta(extra)?.worldWalk);
  return parsed.success ? parsed.data : null;
}

/** What a fight's setup draws its foes from: the walk's own meeting when one of the last two Game Master
 *  replies told a walk that met foes not yet fought, else the table where the party is. */
export interface RegionFightPlan {
  table: WorldSpawnTable;
  /** The foes a walk met, when this fight is that meeting. */
  met: WorldRegionEncounter | null;
  /** The walk whose meeting this is, kept so it is fought once. */
  walkId: string | null;
}

export function regionFightPlan(
  spawns: RegionSpawnGame,
  messages: ReadonlyArray<{ role: string; content: string; extra?: unknown }>,
  foughtWalkId: unknown,
): RegionFightPlan {
  const replies = messages.filter((message) => message.role === "assistant");
  for (const reply of replies.slice(-2).reverse()) {
    const walk = toldWalk(reply.extra);
    if (!walk || walk.id === foughtWalkId) continue;
    const met = regionWalkEncounter(spawns, walk);
    if (met) {
      return {
        table: worldRegionSpawnTable(spawns.game, met.at, spawns.setting, spawns.difficulty),
        met,
        walkId: walk.id,
      };
    }
  }
  const at = regionPartyCell(
    spawns,
    replies.map((reply) => reply.content),
  );
  return { table: worldRegionSpawnTable(spawns.game, at, spawns.setting, spawns.difficulty), met: null, walkId: null };
}

/** The bestiary menu the fight's setup shows: the table's families only, at the band's middle. */
export function regionFightMenu(spawns: RegionSpawnGame, plan: RegionFightPlan) {
  const middle = Math.round((plan.table.band.low + plan.table.band.high) / 2);
  const ids = new Set(plan.table.families.map((entry) => entry.familyId));
  return marinaraBestiaryMenu(spawns.setting, middle).filter((entry) => ids.has(entry.familyId));
}

/** What the fight's setup is told about the land's foes. */
export function regionFightPromptText(spawns: RegionSpawnGame, plan: RegionFightPlan): string {
  const band = plan.table.band;
  if (plan.met) {
    return [
      `This fight is the meeting on the road the story just told. Its enemies are exactly these, in this order, and no others: ${worldRegionFoeLines(spawns.setting, plan.met.foes).join(", ")}.`,
      `Give one enemy entry for each (a group of several is several entries), with its family id from the bestiary list and its tier. Their levels are the land's (${band.low} to ${band.high}); do not change them.`,
    ].join(" ");
  }
  return `Unnamed enemies here are the land's own: pick their families only from the bestiary list (what lives here, at levels ${band.low} to ${band.high}), whatever anyone asked for. A named foe of the story may stand apart.`;
}

/**
 * The setup's enemies as the land makes them. For a walk's meeting, the enemies are the rolled foes, one
 * each, keeping what the model wrote for the one in its place (its looks, its words) and naming any extra.
 * Otherwise each unnamed enemy from the table gets a level inside the band, and one from outside the table
 * fights by its tier at the land's level, at most one above the party's. Named foes and bosses of the story keep the party's measure.
 */
export function regionFightEnemies(
  spawns: RegionSpawnGame,
  plan: RegionFightPlan,
  enemies: ReadonlyArray<Record<string, any>>,
  seed: string,
): Array<Record<string, any>> {
  const band = plan.table.band;
  const random = marinaraRandom(`region-fight:${seed}`);
  // What the land itself sends on the road is as strong as the land. What the story puts there is no further above the
  // party than a creature it may name (two level 23 foes before a crew of level 1, space playtest, 2027-01-01).
  const inBand = (tier: unknown) =>
    Math.min(
      marinaraToldMost(partyLevelOf(spawns.partyLevels), tier),
      band.low + Math.floor(random() * (band.high - band.low + 1)),
    );
  // (live playtest, 2027-01-01: a deserters' lookout in the high mountains stood at level 9 before a hero of level 1)
  const nearParty = Math.max(1, ...spawns.partyLevels) + 1;
  if (plan.met && enemies.length) {
    const counts = new Map<string, number>();
    const names = plan.met.foes.map((foe) => {
      const family = marinaraEnemyFamily(foe.familyId);
      return (family && marinaraEnemyName(family, spawns.setting, foe.level)) ?? foe.familyId;
    });
    for (const name of names) counts.set(name, (counts.get(name) ?? 0) + 1);
    const seen = new Map<string, number>();
    return plan.met.foes.map((foe, index) => {
      const base = enemies[Math.min(index, enemies.length - 1)]!;
      const name = names[index]!;
      const nth = (seen.get(name) ?? 0) + 1;
      seen.set(name, nth);
      const shown = (counts.get(name) ?? 1) > 1 ? `${name} ${String.fromCharCode(64 + nth)}` : name;
      return {
        ...base,
        name: shown,
        family: foe.familyId,
        tier: foe.tier,
        boss: undefined,
        aiHints: { ...(base.aiHints ?? {}), named: false, leader: undefined },
        regionFoe: { familyId: foe.familyId, tier: foe.tier, level: foe.level },
      };
    });
  }
  const table = new Set(plan.table.families.map((entry) => entry.familyId));
  return enemies.map((enemy) => {
    if (enemy.boss || enemy.aiHints?.named === true) return enemy;
    const family = typeof enemy.family === "string" ? enemy.family.trim() : "";
    if (family && table.has(family)) return { ...enemy, regionFoe: { familyId: family, level: inBand(enemy.tier) } };
    // Not something that lives here: it fights as what it is, at the land's level, but never far above the party. The
    // story brought these people in, and the wilds round them make nobody a master.
    const { family: _dropped, ...rest } = enemy;
    return { ...rest, regionFoe: { level: Math.min(inBand(enemy.tier), nearParty) } };
  });
}

/** One line for the per-turn context: how dangerous the land round the party is for it. */
export function regionDangerLine(spawns: RegionSpawnGame, at: WorldCell): string {
  return worldRegionDangerText(spawns.game, at, partyLevelOf(spawns.partyLevels), spawns.difficulty);
}

// ── Ruleset games (2026-12-16): the land's own creatures from the ruleset's bestiary ──

/** What a ruleset game's wild encounters need: its world, ruleset, bestiary creatures that roam, difficulty
 *  and party size. */
export interface RulesetSpawnGame {
  game: WorldBandGame;
  definition: RulesetDefinition;
  creatures: WorldWildCreature[];
  difficulty: string;
  partySize: number;
  /** Set for a ruleset the Engine runs no fights for (or with no bestiary to draw from): the setting whose
   *  creatures it meets by name, for the Game Master to play with the ruleset's own checks. */
  told?: MarinaraBestiarySetting;
}

/** The ruleset a game is on with the creatures its own bestiary has, bosses too. Null for a game on none. */
export async function gameRulesetBestiary(
  chatMeta: Record<string, any> | null | undefined,
  /** Those never met by chance too: for foes the story itself puts there. */
  kept = false,
): Promise<{ definition: RulesetDefinition; packageId: string | null; creatures: WorldWildCreature[] } | null> {
  if (!chatMeta?.gameRuleset) return null;
  const resolved = resolveGameRuleset(chatMeta, await loadRulesetRegistry());
  if (resolved.status !== "ok") return null;
  const { definition, packageId } = resolved;
  // A ruleset that fights in Choose Your Action alone has its creatures there (1.882).
  if (!definition.combat?.threat && definition.cya)
    return { definition, packageId, creatures: worldCyaCreatures(definition.cya, true) };
  if (!definition.combat?.threat) return { definition, packageId, creatures: [] };
  const entries: RulesetCatalogEntriesById = {};
  for (const catalog of definition.catalogs ?? []) {
    if (catalog.holds !== "creatures") continue;
    try {
      const read = await loadRulesetCatalogEntries(packageId, definition, catalog);
      if (read.ok) entries[catalog.id] = read.entries;
    } catch (error) {
      logger.warn(error, "[game/region] Could not read bestiary %s of %s", catalog.id, definition.id);
    }
  }
  return { definition, packageId, creatures: worldWildCreatures(entries, true, kept) };
}

/** How many of a ruleset game's party there are to meet anything. */
export const gameRulesetPartySize = (chatMeta: Record<string, any>) =>
  Math.max(1, activeGamePartyCards(chatMeta).length || activeGamePartyIds(chatMeta).length + 1);

/** A ruleset game that meets the land's own creatures: a world and creatures to
 *  meet, its bestiary's or, with none, the setting's by name; never on a dungeon map. Null for every other game. */
export async function rulesetSpawnGame(
  game: GameWorld | null | undefined,
  chatMeta: Record<string, any> | null | undefined,
  replies: readonly string[] = [],
): Promise<RulesetSpawnGame | null> {
  if (!game || game.edits?.cozy || !chatMeta?.gameRuleset || gameDungeonMapFromMetadata(chatMeta) !== null) return null;
  const bestiary = await gameRulesetBestiary(chatMeta);
  if (!bestiary) return null;
  const creatures = bestiary.creatures.filter((one) => !one.boss);
  const told = creatures.length ? null : marinaraGameBestiarySetting(chatMeta);
  if (!creatures.length && !told) return null;
  const setup = chatMeta.gameSetupConfig as Record<string, unknown> | undefined;
  return {
    game: worldWithCalm(worldWithStoryBands(game, replies), gameDungeonSitesFromMetadata(chatMeta), gameDay(chatMeta ?? {})),
    definition: bestiary.definition,
    creatures,
    difficulty: normalizeGameDifficulty(setup?.difficulty),
    partySize: gameRulesetPartySize(chatMeta),
    ...(told ? { told } : {}),
  };
}

const rulesetFoesAt = (spawns: RulesetSpawnGame, at: WorldCell, random: () => number): WorldRulesetEncounter | null => {
  const { game, told, difficulty, partySize } = spawns;
  if (told) {
    const met = worldRollRegionFoes({ game, at, setting: told, difficulty, partySize, random });
    return met && { ...met, foes: rulesetToldFoes(told, met.foes) };
  }
  return worldRollRulesetFoes({
    game,
    at,
    definition: spawns.definition,
    creatures: spawns.creatures,
    difficulty,
    partySize,
    random,
  });
};

/** The creatures a roam meets at a cell (seeded by the roam: told again, the same ones). */
export function rulesetRoamFoes(spawns: RulesetSpawnGame, roamId: string, at: WorldCell) {
  return rulesetFoesAt(spawns, at, marinaraRandom(`region-roam-foes:${spawns.game.seed}:${roamId}`));
}

/** Whether a roam's steps meet the land's creatures, and at which step. */
export function rulesetRoamEncounter(
  spawns: RulesetSpawnGame,
  roamId: string,
  cells: readonly number[],
  odds = 1,
): { step: number; encounter: WorldRulesetEncounter } | null {
  const meet = worldRoamMeet({ game: spawns.game, roamId, cells, difficulty: spawns.difficulty, odds });
  const encounter = meet && rulesetRoamFoes(spawns, roamId, meet.at);
  return meet && encounter ? { step: meet.step, encounter } : null;
}

/** The creatures a walk or roam meets on the way, or null: seeded by the walk, so told again, the same. */
export function rulesetWalkEncounter(spawns: RulesetSpawnGame, walk: WorldWalk): WorldRulesetEncounter | null {
  if (walk.met) return rulesetRoamFoes(spawns, walk.met.id, { x: walk.met.x, y: walk.met.y });
  if (walk.at) return null;
  const meet = worldWalkMeet({ game: spawns.game, walk, difficulty: spawns.difficulty });
  return meet ? rulesetFoesAt(spawns, meet.at, meet.random) : null;
}

/** The walk line's addition for a ruleset game: the meeting on the way, for the Game Master to tell. */
export function rulesetWalkEncounterText(spawns: RulesetSpawnGame, walk: WorldWalk): string {
  const met = rulesetWalkEncounter(spawns, walk);
  return met ? worldRulesetEncounterText(spawns.game, met, !!spawns.told) : "";
}

/** The meeting a ruleset fight's setup is, when one of the last two Game Master replies told a walk that met
 *  creatures not yet fought: its creatures, one opponent each, and the walk, kept so it is fought once. */
export function rulesetFightMeeting(
  spawns: RulesetSpawnGame,
  messages: ReadonlyArray<{ role: string; content: string; extra?: unknown }>,
  foughtWalkId: unknown,
): { met: WorldRulesetEncounter; walkId: string } | null {
  const replies = messages.filter((message) => message.role === "assistant");
  for (const reply of replies.slice(-2).reverse()) {
    const walk = toldWalk(reply.extra);
    if (!walk || walk.id === foughtWalkId) continue;
    const met = rulesetWalkEncounter(spawns, walk);
    if (met) return { met, walkId: walk.id };
  }
  return null;
}

/**
 * The creatures a ruleset game's fight must be, when it is the meeting on the way the last reply told and it
 * was not fought yet: named as the fight names them ("Rust Jackal A"), with the walk to mark fought. Read by
 * every way a fight starts (the setup call, and the directed start from the Game Master's own tag).
 */
export async function rulesetWildOpponents(
  db: DB,
  chatId: string,
  chatMeta: Record<string, any> | null | undefined,
  messages: ReadonlyArray<{ role: string; content: string; extra?: unknown }>,
): Promise<{ opponents: Array<{ name: string; creature: string }>; walkId: string; look?: string } | null> {
  const spawns = await rulesetSpawnGame(
    await loadGameWorld(db, chatId, chatMeta),
    chatMeta,
    messages.filter((message) => message.role === "assistant").map((message) => message.content),
  );
  const meeting = spawns && !spawns.told ? rulesetFightMeeting(spawns, messages, chatMeta?.gameRegionWalkFought) : null;
  const opponents = meeting ? worldRulesetFoeNames(meeting.met.foes) : [];
  return meeting && opponents.length ? { opponents, walkId: meeting.walkId, look: meeting.met.look } : null;
}
