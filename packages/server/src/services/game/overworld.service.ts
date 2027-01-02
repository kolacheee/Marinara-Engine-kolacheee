import { gameToldRemovals } from "./story-shift.js";
import { gameNoncombatants, gamePartySize, storyPartyNames, storyWorldFacts } from "./experience-companions.service.js";
import { gameMapMetaAfterTravel } from "./map-position.service.js";
import {
  activeGamePartyCards,
  readRulesetBuilderState,
  applyGameInventoryOps,
  gameDungeonMapFromMetadata,
  companyBuildingId,
  companyBuildingsHere,
  companyCartsHere,
  companyConvoy,
  companyFromMetadata,
  companyBusinessHere,
  COMPANY_TRADE_SPECS,
  companyThe,
  companyBuildingLight,
  COMPANY_DIM_WORK,
  COMPANY_LAMP_FUEL,
  type CompanyLight,
  companyStash,
  gameCraftQuality,
  gameStuffGrade,
  gameStuffQuality,
  GAME_STUFF_LEVELS,
  worldGatherNodes,
  worldRichesLine,
  environmentHeldPlaces,
  gameInventoryCoinRef,
  gameInventoryCoinWorth,
  gameLifeSkillBook,
  gameLifeSkillLevel,
  gameLifeSkillPerks,
  gameLifeSkillPractise,
  gameLifeSkillsOf,
  gameLifeSkillWorker,
  GAME_LOYALTY_PACE,
  gameLoyaltyBand,
  gameLoyaltyBook,
  gameLoyaltyOf,
  gameLoyaltyWorked,
  worldHasMagic,
  gameRecipeWork,
  GAME_GATHER_SKILL,
  gameRouteOverworldWalkBodySchema,
  gameStoryFromMetadata,
  lastGamePlace,
  newGameInventoryStackId,
  normalizeGameInventoryStacks,
  readEnvironmentHolds,
  readStoryLedger,
  readToldLedger,
  rollDieSecurely,
  rollRulesetLootTable,
  rulesetCombatRoller,
  storyPartyOf,
  storySeasonAt,
  type StoryScript,
  storyPlaceSeasons,
  storyQuestPlaces,
  storyTownSpots,
  WORLD_TOWN_PAST_MAX,
  WORLD_TOWN_SPOT_MAX,
  storyState,
  WORLD_CAMP_HOURS,
  WORLD_DAYS_PER_CELL,
  WORLD_GATHER_REACH,
  WORLD_GATHER_REGROW_DAYS,
  WORLD_HOME_KEY,
  WORLD_HOME_STORE_MAX,
  WORLD_HOMES_PENDING_MAX,
  worldPlaceNearest,
  worldRoadPoint,
  worldRoadTo,
  worldLandEntered,
  worldLandNamed,
  worldAdrift,
  worldRoamOpen,
  worldSeaSpot,
  worldOutDays,
  worldOutSite,
  worldToldInTown,
  worldBesideOnStarMap,
  worldWildSpot,
  answeredGamePlaces,
  worldNobodyLives,
  worldPlaceReach,
  WORLD_ROAM_MAX_STEPS,
  WORLD_SEEN_RADIUS,
  WORLD_TOWN_HD2D_CELLS_PER_MINUTE,
  WORLD_TOWN_SPOT,
  worldTownRideSchema,
  WORLD_WALK_STEPS_MAX,
  WORLD_WAYSTONE_REACH,
  worldAddedPlace,
  worldBandCells,
  worldCellHabitats,
  worldCellPoints,
  worldEnvironmentHolds,
  worldGatherDifficulty,
  worldGatherHash,
  worldGatherNode,
  worldGatherNodeOn,
  worldDrawnSeason,
  worldGatherRoll,
  worldHomeAsk,
  worldHomeEverydayPrice,
  worldHomeHouseSchema,
  worldHomeHouseWords,
  worldHomeIsTenancy,
  worldHomeSaid,
  worldHomesPendingFromMetadata,
  worldLastListedPlace,
  worldHomeStatusOf,
  worldHomeStoreKey,
  worldHomeStoresFromMetadata,
  worldHomeTag,
  worldInterior,
  worldIsSite,
  worldLinkBy,
  worldMeansWithoutFares,
  worldOverworldSpot,
  worldPlaceByName,
  worldPlaceInForce,
  worldPresent,
  worldRecipes,
  worldRoamEncounter,
  worldRoamSteps,
  worldRulesetGatherTable,
  worldRulesetRecipes,
  worldSeenBits,
  worldSeenMark,
  worldSettlementBands,
  worldSettlementOf,
  worldSightRadius,
  worldSiteLocks,
  worldSites,
  worldKitArtFamily,
  worldKitWords,
  worldIsRoadFood,
  worldSupplies,
  worldSupplyFeeds,
  worldSecondMeals,
  worldSupplyShopGoods,
  worldSupplyFirstFuel,
  worldSupplyStandingVehicles,
  worldSupplyState,
  worldSupplyTick,
  worldTown,
  worldTownChronicle,
  worldTownDoor,
  worldTownHd2d,
  worldTownHd2dBriefSchema,
  worldTownHd2dChronicle,
  worldTownHd2dKeptFromMetadata,
  worldTownDistrictNow,
  worldTownDistricts,
  worldTownDistrictsFromMetadata,
  worldTownHd2dKeptSchema,
  worldTownHd2dKeptWith,
  worldMonuments,
  worldWarTakenHeard,
  worldTownColors,
  worldTownHd2dPlanned,
  worldGroupColors,
  worldTownHd2dSpec,
  worldTownHd2dSpotSchema,
  worldTownHd2dSpotsFromMetadata,
  worldTownHd2dSpotsWith,
  worldTownJobs,
  worldCaravanLine,
  worldCaravans,
  worldCrewBandLine,
  worldCrewDistrictOf,
  worldToldPersonNamed,
  worldCrewBands,
  worldDearthLine,
  worldDearthTimes,
  worldSeasonGoods,
  worldTownDearth,
  worldTownTaste,
  worldWarHeard,
  worldWarKnown,
  type WorldPresent,
  worldTownRecipes,
  worldRecipeNotes,
  worldRecipePlans,
  worldRecipesResearched,
  worldRecipesUnknown,
  worldResearchWork,
  WORLD_RESEARCH_AHEAD,
  marinaraGameItemPlace,
  marinaraItemIdByName,
  marinaraItemPriceInCoin,
  worldShopWorth,
  worldWareDearest,
  worldWareOnShelves,
  worldWareTrade,
  WORLD_GOOD_COSTS,
  type WorldWareTrade,
  worldMarketFromMetadata,
  worldMarketPays,
  worldMarketStock,
  worldMarketAfterSale,
  worldShopOffers,
  WORLD_SHOP_ORDERS_MOST,
  worldOnlineDelivery,
  worldShopOrdersFromMetadata,
  worldShopSoldFromMetadata,
  worldOrderStacks,
  worldSpecialOrder,
  worldTownMinutes,
  worldTownPath,
  worldTownSpotFromMetadata,
  worldTownVisitFromMetadata,
  worldTownWork,
  worldTownBelow,
  worldTownBelowKeptSchema,
  worldTownBelowLine,
  worldDeepRoadsLine,
  worldHiddenHoldBy,
  worldHiddenHoldsLine,
  worldHoldFound,
  WORLD_HOLD_KINDS,
  type WorldStoryDungeon,
  worldStoryDungeonsWith,
  worldBelowFolk,
  worldBelowFolkKnown,
  worldBelowFolkLine,
  worldTownStreetsKept,
  worldTownStreetsKeptWith,
  companyCartAsk,
  companyPropertyAsk,
  companySellPieces,
  COMPANY_BEDS,
  companyBuildingBeds,
  COMPANY_WARNING_TITLE,
  COMPANY_BUILDINGS,
  companyGuardAsk,
  worldTransportFare,
  worldTransportLines,
  worldTransportTrip,
  worldTravelMeans,
  worldTrip,
  worldTripFare,
  worldVehicleShopGoods,
  worldShipMendsGoods,
  shipLineOf,
  shipMeansNames,
  shipSpaceWeather,
  worldMeansInShipWeather,
  worldTripInShipWeather,
  worldTripLensedDays,
  type WorldShipWeather,
  shipsFromMetadata,
  shipsSynced,
  worldToolShopGoods,
  worldInstrumentShopGoods,
  worldLandTax,
  worldLandTaxRate,
  worldWalkFromMetadata,
  worldWalkJoined,
  worldWayNeeds,
  worldWaystone,
  worldWaystonesOpen,
  worldWaystoneStep,
  worldWaystoneWords,
  type GameInventoryStack,
  type GameLifeSkill,
  type GameWorld,
  type GameSetupConfig,
  type WorldActsPending,
  type WorldHomeStores,
  type WorldPoint,
  type WorldSupply,
  type WorldSupplyOccasion,
  type WorldSupplyOutcome,
  type WorldTownVisit,
  type WorldWalk,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { resolveOwnerSpatialProjection } from "../spatial-context/projection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { loyaltyDayPatch } from "./game-loyalty.service.js";
import { gameRosterMemberName, parseGameJsonList } from "./game-roster.service.js";
import { getStoredPartyCharacterIds } from "./game-party-roster.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import {
  gameLivesByNight,
  gameNightSlept,
  gameNightTooSoon,
  gameSunset,
  gameUnderTheSun,
  NIGHT_TOO_SOON,
} from "./game-world-rules.service.js";
import { parseMeta, updateLatestGameStateWithTrackerLocks, type StoredChatRecord } from "./game-chat-records.js";
import { gameEveningMusic, GAME_PLAYER_UNNAMED } from "./game-music.service.js";
import {
  gameHomeGatherCoins,
  gameHomeMoney,
  type GameHomeMoney,
  gameHomePay,
  gameHomePayers,
  gameHomePlayerName,
  gameHomeQuote,
  gameHomeStacks,
  gameHomeWorth,
} from "./game-homes.service.js";
import {
  commitGameInventoryChange,
  loadGameInventoryItemBook,
  passGameInventoryTime,
} from "./game-inventory.service.js";
import { starveGameRulesetParty } from "./game-item-use.service.js";
import { buysNotMade, PROPERTY_TOLD_ONLY, propertyToldOnly } from "./game-homes-told.js";
import { gameRepliesBefore, type GameMarketDearth } from "./game-market.service.js";
import { addEventEntry, createJournal, type Journal } from "./journal.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { partyHeld } from "./party-held.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { restMarinaraVitals } from "./marinara-fight-start.service.js";
import {
  freshMeeting,
  regionSpawnGame,
  regionWalkEncounter,
  regionWalkEncounterText,
  rulesetRoamEncounter,
  rulesetSpawnGame,
  rulesetWalkEncounterText,
} from "./region-spawns.service.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";
import { gamePlayerCardName } from "./skill-check-resolution.service.js";
import { newId } from "../../utils/id-generator.js";
import { addMinutes, createInitialTime, formatGameTime, gameTimeMinutes, type GameTime } from "./time.service.js";
const overworldPointSchema = z.object({ x: z.number().finite(), y: z.number().finite() }).strict();
export const buyHomeSchema = z
  .object({
    how: z.enum(["bought", "rented"]),
    words: z.string().trim().min(3).max(80),
    /** The party members who own it together (homes step 4); the player's character alone without. */
    owners: z.array(z.string().trim().min(1).max(80)).min(1).max(8).optional(),
  })
  .passthrough();
export const endHomeSchema = z
  .object({
    home: z.string().trim().min(1).max(120),
    how: z.enum(["sold", "left"]),
    house: worldHomeHouseSchema.optional(),
    /** Only says what it would sell for; nothing is sold. */
    ask: z.boolean().optional(),
  })
  .strict();
export const storeAtHomeSchema = z
  .object({ home: z.string().trim().min(1).max(120), id: z.string().min(1).max(200), take: z.boolean() })
  .strict();
export const readHomeStoreSchema = z.object({ home: z.string().trim().min(1).max(120) });
export const visitTownSchema = z.object({
  to: z.string().min(1).max(16),
  // room for the words of how the person looks (a walk-up to a townsperson: "a trader, a woman with black hair, in a blue kimono, ...")
  label: z.string().trim().min(1).max(320).optional(),
  walked: z.number().min(0).max(20000).optional(),
  /** The last leg went by train (fork): on top of the walk to the station. */
  rode: worldTownRideSchema.optional(),
  /** A spot the story waits at (`storyTownSpots`) that the party came to, in cells of the whole 3D town. */
  at: z
    .object({
      x: z.number().int().min(0).max(WORLD_TOWN_SPOT_MAX),
      y: z.number().int().min(0).max(WORLD_TOWN_SPOT_MAX),
    })
    .strict()
    .optional(),
});
export const saveTownHd2dSchema = z
  .object({
    spot: worldTownHd2dSpotSchema.optional(),
    brief: worldTownHd2dBriefSchema.optional(),
    kept: worldTownHd2dKeptSchema.optional(),
    /** The town's streets, for the tunnels under it. */
    below: worldTownBelowKeptSchema.optional(),
    /** The party goes to another district of a giant city. */
    district: z
      .object({ settlementId: z.string().min(1).max(16), key: z.string().min(1).max(40) })
      .strict()
      .optional(),
  })
  .strict();
export const roamOverworldSchema = z.object({
  path: z
    .array(overworldPointSchema)
    .min(2)
    .max(WORLD_ROAM_MAX_STEPS + 1),
  /** Walked by the keys: the party stops at nightfall, where the walk stands at that hour. */
  untilNight: z.boolean().optional(),
});
/** The hour a walk by the keys stops for the night. */
const ROAM_NIGHTFALL = 21;
export const actOverworldSchema = z.discriminatedUnion("kind", [
  z
    .object({
      kind: z.literal("gather"),
      target: z.string().regex(/^g\d+$/),
      by: z.string().max(200).optional(),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  z
    .object({
      kind: z.literal("craft"),
      recipe: z.string().max(40),
      by: z.string().max(200).optional(),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  z.object({ kind: z.literal("camp"), rooms: z.boolean().optional(), at: overworldPointSchema.optional() }).strict(),
  // found notes worked out at a study desk, so the whole company can make the recipe (market.ts)
  z
    .object({
      kind: z.literal("research"),
      recipe: z.string().max(40),
      by: z.string().max(200).optional(),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  z
    .object({
      kind: z.literal("buy"),
      item: z.string().min(1).max(120),
      count: z.number().int().min(1).max(500),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  // online (modern and sci-fi settings): ordered at any hour, picked up when it has come
  z
    .object({
      kind: z.literal("order"),
      item: z.string().min(1).max(120),
      count: z.number().int().min(1).max(500),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  z.object({ kind: z.literal("collect"), at: overworldPointSchema.optional() }).strict(),
  z
    .object({
      kind: z.literal("sell"),
      goods: z.string().min(1).max(400),
      count: z.number().int().min(1).max(500),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  z.object({ kind: z.literal("job"), job: z.string().max(120), at: overworldPointSchema.optional() }).strict(),
  z.object({ kind: z.literal("work"), at: overworldPointSchema.optional() }).strict(),
  z
    .object({
      kind: z.literal("hire"),
      line: z.string().regex(/^[\w-]{1,80}$/),
      to: z.string().min(1).max(16),
      at: overworldPointSchema.optional(),
    })
    .strict(),
  z
    .object({
      kind: z.literal("waystone"),
      target: z.string().regex(/^[tw][\w-]{1,40}$/),
      to: z
        .string()
        .regex(/^[tw][\w-]{1,40}$/)
        .optional(),
      at: overworldPointSchema.optional(),
    })
    .strict(),
]);

/** One piece of work by one of the party (life skills, phase 9): who does it, what their skill is worth, and what
 *  they learn from it. A level reached is told to the Game Master and the player. */
export function overworldLabour(
  current: Record<string, unknown>,
  names: readonly string[],
  work: { skill: GameLifeSkill; difficulty: number },
  crew: { player: string | null; magic: boolean },
  asked?: string,
) {
  const book = gameLifeSkillBook(current);
  const who = gameLifeSkillWorker(book, names, work.skill, asked);
  const level = gameLifeSkillLevel(gameLifeSkillsOf(book, who)[work.skill]);
  const perks = gameLifeSkillPerks(level);
  // a companion works at the pace their loyalty gives them, and the day's work sits well or badly with them
  const loyalty = gameLoyaltyBook(current);
  const companion = who.toLowerCase() !== crew.player?.trim().toLowerCase();
  const pace = companion ? GAME_LOYALTY_PACE[gameLoyaltyBand(gameLoyaltyOf(loyalty, who).value)] : 1;
  const day = ((current.gameTime as GameTime | undefined) ?? createInitialTime()).day;
  return {
    who,
    level,
    perks: { ...perks, time: perks.time / pace },
    learn: (minutes: number) => {
      const learnt = gameLifeSkillPractise(book, who, { ...work, minutes, beside: names });
      const up = learnt.level > learnt.before ? { name: who, skill: work.skill, level: learnt.level } : null;
      return {
        up,
        lines: up ? [`${who} got better at ${work.skill} (level ${up.level})`] : [],
        metadata: {
          gameLifeSkills: learnt.book,
          ...(companion
            ? { gameLoyalty: gameLoyaltyWorked(loyalty, who, { task: work.skill, day, magic: crew.magic }) }
            : {}),
        },
      };
    },
  };
}
type OverworldLevelUp = ReturnType<ReturnType<typeof overworldLabour>["learn"]>["up"];

export function worldCollectionsOf(meta: Record<string, unknown>, world: GameWorld) {
  const kept = (meta.gameCollected as Record<string, { kind?: string; count?: number; rare?: boolean }>) ?? {};
  const collection = Object.entries(kept)
    .filter(([, each]) => typeof each?.count === "number" && each.count > 0)
    .map(([item, each]) => ({ kind: String(each.kind ?? ""), item, count: each.count!, rare: !!each.rare }))
    .sort((a, b) => a.kind.localeCompare(b.kind) || Number(a.rare) - Number(b.rare) || a.item.localeCompare(b.item));
  const discovered = ((meta.gameDiscovered as string[] | undefined) ?? [])
    .map((id) => world.world.places.find((each) => each.id === id)?.name)
    .filter((name): name is string => !!name);
  return {
    ...(collection.length ? { collection } : {}),
    ...(discovered.length ? { discovered } : {}),
  };
}
/** What setting out changes for a party that stood inside a dungeon: its map closes and the Game Master is told they
 *  left (playtest, 2026-12-23: a metro ride reached the town, and the screen kept showing the derelict). */
export function overworldLeavesDungeon(meta: Record<string, unknown>): Record<string, unknown> {
  const map = gameDungeonMapFromMetadata(meta);
  return map ? { gameDungeonMap: null, gameDungeonWalk: null, gameDungeonLeft: map.name } : {};
}

/** A rest taken on the map, as its line for the Game Master reads: the clock already moved for it, so a turn that tells
 *  it again (a [mend:] and "a solid stretch of rest") must not move the clock a second time. */
export const OVERWORLD_RESTED = /\(a long rest\)|slept rough/;
/** The minutes those rests took, as their lines say ("rested aboard 8 h"). */
export const overworldRestedMinutes = (lines: readonly string[]): number =>
  lines
    .filter((line) => OVERWORLD_RESTED.test(line))
    .reduce((sum, line) => sum + Number(/(\d+(?:\.\d+)?) h\b/.exec(line)?.[1] ?? 8) * 60, 0);
/** The same for a shift worked on the map. */
export const OVERWORLD_WORKED = /worked \d+ hours in /;

/** The setting whose Classic Marinara items a game's shops sell, in a game that has them. */
export const marinaraShopPlace = (meta: Record<string, unknown>) =>
  meta.gameRuleset == null &&
  (meta.gameSetupConfig as { marinaraClasses?: unknown } | undefined)?.marinaraClasses === true
    ? marinaraGameItemPlace(meta)
    : null;

/** Cells within which the party is beside traders on the road. */
const CARAVAN_REACH = 1.6;

/** Towns that changed hands in a war, once word of it has come. */
function heldTowns(
  world: GameWorld,
  present: WorldPresent | null | undefined,
  here: string | undefined,
): { held?: Record<string, string> } {
  const taken = (present?.wars ?? []).flatMap((war) => war.taken);
  const unknown = new Set(
    (present?.wars ?? []).filter((war) => !worldWarKnown(war)).flatMap((war) => war.taken.map((each) => each.placeId)),
  );
  const heard = Object.entries(present?.held ?? {}).filter(
    ([id]) =>
      !unknown.has(id) && taken.every((each) => each.placeId !== id || worldWarTakenHeard(world, present!, each, here)),
  );
  return heard.length ? { held: Object.fromEntries(heard) } : {};
}

/** A job in a town's public workshop costs a quarter of a day's provisions. */
const WORLD_WORKSHOP_FEE = 0.25;

export function createOverworld(db: DB) {
  const roamFromMetadata = (meta: Record<string, unknown>) => {
    const at = meta.gameWorldAt as { x?: unknown; y?: unknown; near?: unknown; place?: unknown } | null | undefined;
    return at && typeof at.x === "number" && typeof at.y === "number" && typeof at.near === "string"
      ? { x: at.x, y: at.y, near: at.near, place: typeof at.place === "string" ? at.place : null }
      : null;
  };

  const adriftAt = (world: GameWorld, name: string | null | undefined): boolean =>
    world.kit.scale === "sector" && !!name && worldAdrift(name) && !worldPlaceByName(world.world, name);
  const overworldPlace = async (chatId: string, meta: Record<string, unknown>, world: GameWorld) => {
    const replies = await gameRepliesBefore(db, chatId);
    // Homes bought at a door count from the moment they are paid for, before a reply tells them (fork).
    const homesPending = worldHomesPendingFromMetadata(meta);
    const present = worldPresent(
      world,
      homesPending.length ? [...replies.ledger, ...readToldLedger(homesPending.join(""))] : replies.ledger,
    );
    // The sites the story keeps closed until the Game Master opens them (design-game-overworld-sites.md).
    // Reveals from every session (carried ones first), not only this one's.
    const story = gameStoryFromMetadata(meta, world);
    const locks = worldSiteLocks(world, story, replies.all, story ? storyQuestPlaces(story, replies.all) : undefined);
    // The places the story holds at a season whatever the day (1.351).
    const storySeasons = story
      ? storyPlaceSeasons(story, storyState(story, readStoryLedger(replies.all)).seasons, world)
      : {};
    // The Game Master's holds (environment.ts) draw over the story's: a cursed autumn, a city of night.
    const holds = readEnvironmentHolds(replies.all, worldEnvironmentHolds(world));
    const seasons = { ...storySeasons, ...environmentHeldPlaces(holds, world, "season") };
    const lights = environmentHeldPlaces(holds, world, "light");
    const weathers = environmentHeldPlaces(holds, world, "weather");
    const walk = worldWalkFromMetadata(meta);
    const told = lastGamePlace(replies.scoped);
    // Free roaming: the spot in the wild holds until the story names another place than it did when the
    // party roamed (a turn that tells a roam names none).
    const roam = roamFromMetadata(meta);
    // A spot the world does not list ("the Dorneth road") leaves the party by the last place it does, or where it roamed.
    const listed = worldLastListedPlace(world, present, replies.scoped);
    // (or where the reply said it lies outside the town that lists it: Pathfinder playtest N56, 2026-12-31)
    const outAt = !!told?.out && !!roam?.place && roam.place === told.name;
    // (or a made-up stretch of space, which the story's map had put under the colony the ship last left: space weather
    // recheck, 2027-01-02)
    const adrift = adriftAt(world, told?.name);
    const at =
      roam && (outAt || adrift || listed.since.has((roam.place ?? "").toLowerCase())) ? { x: roam.x, y: roam.y } : null;
    // Told as outside the settlement and not on the map: near the town, and in none of its beds.
    const toldAt = told?.out && told.name ? worldPlaceByName(world.world, told.name) : undefined;
    const out =
      !walk &&
      !at &&
      !!told?.out &&
      !!told.name &&
      !(toldAt && (toldAt.rank !== undefined || worldIsSite(world, toldAt.id)));
    if (walk)
      return { here: walk.to, walk, at, out, told, present, placeName: undefined, locks, seasons, lights, weathers };
    const place = worldPlaceInForce(
      world,
      told,
      (await resolveOwnerSpatialProjection(chatId, {}, meta))?.currentLocationId,
    );
    return {
      here:
        at && roam
          ? roam.near
          : (worldOverworldSpot(world, present, place && place !== told ? place.name : listed.name)?.id ?? null),
      at,
      out,
      told,
      walk: null,
      present,
      locks,
      seasons,
      lights,
      weathers,
      placeName: place?.name,
    };
  };

  const townOf = async (chatId: string, meta: Record<string, unknown>, world: GameWorld) => {
    const { here: overworldAt, present, placeName } = await overworldPlace(chatId, meta, world);
    // At a site a few steps out of its settlement, the party is still by that settlement's town.
    const here =
      overworldAt && worldIsSite(world, overworldAt)
        ? (worldSettlementOf(world, overworldAt)?.id ?? null)
        : overworldAt;
    const town = here ? worldTown(world, here, present) : null;
    if (!town) return null;
    const spot = worldTownSpotFromMetadata(meta);
    const named = placeName
      ? (worldPlaceByName(world.world, placeName)?.id ?? worldAddedPlace(world, present, placeName)?.place.id)
      : undefined;
    const at =
      (spot?.settlementId === town.settlementId && worldTownDoor(town, spot.at) ? spot.at : undefined) ??
      town.buildings.find((building) => named && building.placeId === named)?.id ??
      "square";
    const visit = worldTownVisitFromMetadata(meta);
    return { town, at, visit: visit?.settlementId === town.settlementId ? visit : null, pending: visit, present };
  };

  const homeAskSchema = z
    .object({
      key: z.string().regex(WORLD_HOME_KEY),
      house: worldHomeHouseSchema,
      empty: z.boolean().default(false),
    })
    .strict();

  const homeQuote = async (chatId: string, body: unknown) => {
    const asked = homeAskSchema.parse(body);
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) throw Object.assign(new Error("Chat not found"), { statusCode: 404 });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const found = world ? await townOf(chatId, meta, world) : null;
    if (!world || !found) throw Object.assign(new Error("The party is not in a town."), { statusCode: 400 });
    const money = await gameHomeMoney(db, chatId);
    if (!money) throw Object.assign(new Error("This game has no money to buy a house with."), { statusCode: 400 });
    const id = found.town.settlementId;
    const settlement = world.world.places.find((place) => place.id === id);
    const prosperity = found.present.prosperity[id] ?? settlement?.prosperity ?? "modest";
    const pending = worldHomesPendingFromMetadata(meta);
    const owned =
      (found.present.homes ?? []).some((home) => home.placeId === id && home.key === asked.key) ||
      pending.some((tag) => tag.includes(` house="${asked.key}"`));
    const priced = gameHomeQuote(money, asked.house, prosperity, asked.empty, gameHomeStacks(chat.metadata));
    // what owning it costs each month besides: the settlement's land tax (owner 2026-12-22, like Kenshi)
    const tax = settlement
      ? worldLandTax(priced.price, worldLandTaxRate(world.world.seed, { ...settlement, prosperity }))
      : undefined;
    const quote = tax === undefined ? priced : { ...priced, tax, taxSaid: worldHomeSaid(tax, money.family) };
    return { asked, meta, world, found, money, settlement, pending, owned, quote };
  };

  const homeParty = async (chatId: string, meta: Record<string, unknown>) => {
    const player = (await gameHomePlayerName(db, chatId)) ?? "the party";
    const cards = activeGamePartyCards(meta);
    const names = [player];
    for (const card of cards) {
      const name = typeof card?.name === "string" ? card.name.trim() : "";
      if (name && !names.some((each) => each.toLowerCase() === name.toLowerCase())) names.push(name);
    }
    return names.slice(0, 8);
  };

  /** Who can do the party's work: the active members, by name. */
  async function overworldWorkers(chatId: string, meta: Record<string, unknown>): Promise<string[]> {
    const names = await homeParty(chatId, meta);
    return names.length > 1 ? names.filter((name) => name !== "the party") : names;
  }

  async function overworldCraftOrCamp(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body:
      | { kind: "craft"; recipe: string; by?: string; at?: WorldPoint }
      | { kind: "camp"; rooms?: boolean; at?: WorldPoint },
  ) {
    const { here, walk, at: stoodAt, out } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const place = here ? world.world.places.find((each) => each.id === here) : undefined;
    const stood = walk?.at ?? stoodAt ?? place?.at;
    if (!stood)
      return new GameRouteRefusal(400, { error: "Couldn't find the party on the map. Reload the game and try again." });
    // ("Rest at home" was offered beside a clay pit an hour out: Pathfinder playtest N53, 2026-12-31)
    const inTown =
      !out &&
      world.world.places.some(
        (each) =>
          each.rank !== undefined && Math.hypot(each.at.x - stood.x, each.at.y - stood.y) <= worldPlaceReach(each),
      );
    const recipe =
      body.kind === "craft"
        ? (await overworldRecipes(chatId, meta, world)).find((each) => each.id === body.recipe)
        : undefined;
    if (body.kind === "craft" && !recipe) return new GameRouteRefusal(404, { error: "No such recipe." });
    if (recipe && worldRecipesUnknown([recipe], worldRecipesResearched(meta)).length) {
      const carried = normalizeGameInventoryStacks(meta.gameInventory).map((stack) => stack.name);
      return new GameRouteRefusal(409, {
        error: worldRecipePlans([recipe], carried, worldRecipesResearched(meta)).length
          ? `The recipe for ${recipe.output.item} has to be researched at a study desk before anyone can make it.`
          : `The party hasn't found the recipe for ${recipe.output.item} yet.`,
      });
    }
    const station = body.kind === "camp" ? "camp" : recipe!.station;
    if (station !== "camp" && !inTown)
      return new GameRouteRefusal(409, { error: "Crafting this needs a workshop in a settlement." });
    const workshop =
      station !== "camp"
        ? await overworldWorkshop(chatId, meta, world, station, (meta.gameTime as GameTime) ?? createInitialTime())
        : null;
    if (workshop && "own" in workshop && workshop.light === "dark")
      return new GameRouteRefusal(409, {
        error:
          `${companyThe(workshop.own)} is too dark to work in (${workshop.reason ?? "no light"}). Add windows or lamps on the Company page.`.replace(
            /^./,
            (c) => c.toUpperCase(),
          ),
      });
    if (workshop && "public" in workshop && !workshop.open)
      return new GameRouteRefusal(409, {
        error: `The public workshops are closed until ${workshop.opens}:00. Wait for morning, or work in a workshop of your own with lamps.`,
      });
    // (on a star map the party rests aboard wherever it is: there is no wild to camp in)
    // In a settlement the party takes rooms for the night instead (loop panel r3: a party in town at night was stuck):
    // paid in the game's coins, no meeting in the night, no tent or light needed.
    // On a star map the ship is a bed anyway, so the party pays for rooms only when it asks for them.
    const aboard = world.kit.scale === "sector" && !(body.kind === "camp" && body.rooms);
    // Only a night's rest takes rooms: a campfire recipe made in town took the party's coin for rooms and made nothing
    // (gathering test, 2026-12-23). There it is made at a hearth in town.
    const lodging = body.kind === "camp" && inTown && !aboard ? await overworldLodging(chatId, meta, world) : null;
    // Where a settlement has no rooms to let, or the party is at a mine or a ruin beside it, it camps as in the wild.
    // (MRPG playtest N85 and Sonnet Old-School playtest, 2027-01-01: told to camp in the wild, out in the wild)
    if (body.kind === "camp" && inTown && world.kit.scale !== "sector" && !lodging && body.rooms)
      return new GameRouteRefusal(409, { error: "There are no rooms for rent here." });
    // A night that would give nobody anything back is not paid for.
    const nowMinutes = gameTimeMinutes((meta.gameTime as GameTime | undefined) ?? createInitialTime());
    const sinceMidnight = nowMinutes % 1440;
    const byDayNow = sinceMidnight >= 6 * 60 && sinceMidnight < 16 * 60;
    if (lodging?.money && !lodging.home && !(await gameLivesByNight(meta))) {
      // From the afternoon on the rooms are kept to the morning, and its last eight hours are the sleep.
      const wait = sinceMidnight >= 16 * 60 ? Math.max(0, 23 * 60 - sinceMidnight) : 0;
      const hours = await gameNightTooSoon(db, chatId, nowMinutes + wait);
      if (hours > 0)
        return new GameRouteRefusal(409, {
          error: `It is too soon to sleep again: rooms taken now would give nothing back. Try again in ${hours + Math.ceil(wait / 60) === 1 ? "an hour" : `${hours + Math.ceil(wait / 60)} hours`}${byDayNow ? ", or from 16:00 on for the night" : ""}.`,
        });
    }
    const townName = lodging
      ? world.world.places
          .filter((each) => each.rank !== undefined)
          .sort(
            (a, b) => Math.hypot(a.at.x - stood.x, a.at.y - stood.y) - Math.hypot(b.at.x - stood.x, b.at.y - stood.y),
          )[0]?.name
      : undefined;
    let minutes = recipe ? recipe.minutes : WORLD_CAMP_HOURS * 60;
    // A night in the wild may be broken by the land's own foes (the plan's night ambush roll): the same roll
    // as a roam standing in the camp's cell for the hours of the night, seeded by the action count and the spot. Met, the
    // rest stops when they come and the Game Master is asked at once, as a roam's meeting is.
    const campId = `camp-${Number(meta.gameActCount ?? 0)}-${Math.round(stood.x)}-${Math.round(stood.y)}`;
    let ambush: { step: number; of: number; at: WorldPoint } | null = null;
    if (body.kind === "camp" && !lodging) {
      const width = world.world.width;
      const cell = Math.round(stood.y) * width + Math.round(stood.x);
      const perCell = Math.max(1 / 8, WORLD_DAYS_PER_CELL[world.kit.scale] ?? 1 / 4);
      const of = Math.max(1, Math.round(WORLD_CAMP_HOURS / 24 / perCell));
      const cells = Array.from({ length: of }, () => cell);
      // A camp with no light through the night is found more easily (supplies.ts).
      const campSupplies = await overworldSupplyList(chatId, meta, world);
      const campHeld = overworldHeld(normalizeGameInventoryStacks(meta.gameInventory));
      const campLight = campSupplies.filter((supply) => supply.use === "dark");
      const campOdds =
        campLight.length && !campLight.some((supply) => supply.names.some((name) => campHeld(name) > 0)) ? 1.5 : 1;
      const replies = (await gameRepliesBefore(db, chatId)).all;
      const spawns = regionSpawnGame(world, meta, replies);
      const rulesetSpawns = spawns ? null : await rulesetSpawnGame(world, meta, replies);
      const met = spawns
        ? worldRoamEncounter({
            game: spawns.game,
            roamId: campId,
            cells,
            setting: spawns.setting,
            difficulty: spawns.difficulty,
            partySize: Math.max(1, spawns.partyLevels.length || 1),
            odds: campOdds,
          })
        : rulesetSpawns
          ? rulesetRoamEncounter(rulesetSpawns, campId, cells, campOdds)
          : null;
      if (met) {
        ambush = { step: met.step, of, at: { x: cell % width, y: Math.floor(cell / width) } };
        minutes = Math.max(30, Math.round((minutes * (met.step + 0.5)) / of / 30) * 30);
      }
    }
    const rules = await loadGameInventoryItemBook(db, { chatId }, "player");
    // Those the sun harms sleep through the day and are up as it sets. (Sonnet V20 playtest, 2026-12-30: a vampire's rest
    // at home ended at 07:00, in the sunlight.)
    const byNight = !!lodging && (await gameLivesByNight(meta));
    const today = ((meta.gameTime as GameTime | undefined) ?? createInitialTime()).day;
    const dusks = byNight
      ? [await gameSunset(db, chatId, meta, today), await gameSunset(db, chatId, meta, today + 1)]
      : [];
    let refused: string | null = null;
    let line = "";
    let clock: GameTime | null = null;
    let roughNight = false;
    let levelUp: OverworldLevelUp = null;
    let evening: { what: string; name: string; instrument: string } | null = null;
    const workers = recipe ? await overworldWorkers(chatId, meta) : [];
    const crew = { player: await gameHomePlayerName(db, chatId), magic: worldHasMagic(world.kit) };
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const untouched = stacks;
      let next = stacks;
      let journal: ReturnType<typeof applyGameInventoryOps>["journal"] = [];
      let learnt: ReturnType<ReturnType<typeof overworldLabour>["learn"]> | null = null;
      // by day the rooms are a day's rest, not a night's sleep (Sonnet company playtest, 2026-12-23: rooms at 08:46
      // "for the night", waking at 16:49)
      const now = (current.gameTime as GameTime | undefined) ?? createInitialTime();
      const byDay = now.hour >= 6 && now.hour < 16;
      // taken in the late afternoon they are for the evening and the night (1920s playtest, 2026-12-23: rooms at
      // 17:14, awake at 01:14 with every door in town shut)
      if (lodging && now.hour >= 16) minutes = Math.max(minutes, 31 * 60 - (now.hour * 60 + now.minute));
      if (byNight) {
        // Half an hour after sunset; one who lies down soon after it sleeps to the next.
        const at = now.hour * 60 + now.minute;
        minutes = [dusks[0]!, dusks[1]! + 1440].map((dusk) => dusk + 30 - at).find((until) => until >= 120)!;
      }
      const slept = Math.round(minutes / 60);
      if (lodging?.home) {
        line = byNight
          ? `slept through the day at home (${lodging.home}) in ${townName ?? "town"}, ${slept} h (a long rest), up after sunset`
          : byDay
            ? `rested at home (${lodging.home}) in ${townName ?? "town"}, ${slept} h (a long rest)`
            : `slept the night at home (${lodging.home}) in ${townName ?? "town"}, ${slept} h (a long rest)`;
      } else if (lodging?.money) {
        const paid = gameHomePay(stacks, lodging.money, lodging.price);
        // no money for rooms: the night in a doorway, nothing restored, but the morning comes (loop panel r3: a broke
        // party in town at night was stuck, with no camp, no shift and no rooms)
        if (!paid.ok) {
          roughNight = true;
          line = `had no money for rooms and slept rough in ${townName ?? "town"} (nothing restored)`;
        } else {
          next = paid.stacks;
          journal = paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count }));
          line = byNight
            ? `took a room without windows in ${townName ?? "town"} for ${lodging.said} and slept through the day, ${slept} h (a long rest), up after sunset`
            : byDay
              ? `took rooms ${lodging.inn ? `at their own ${lodging.inn}, at cost,` : ""} in ${townName ?? "town"} for ${lodging.said} and rested ${slept} h (a long rest)`
              : `took rooms for the night ${lodging.inn ? `at their own ${lodging.inn}, at cost,` : ""} in ${townName ?? "town"} for ${lodging.said} and slept ${slept} h (a long rest)`;
        }
      } else if (recipe) {
        const labour = overworldLabour(
          current,
          workers,
          gameRecipeWork(recipe),
          crew,
          body.kind === "craft" ? body.by : undefined,
        );
        // a practised hand is quicker, and now and then gets one more out of the same goods; dim light is slower
        const dim = !!workshop && "own" in workshop && workshop.light === "dim";
        minutes = Math.max(1, Math.round(recipe.minutes * labour.perks.time * (dim ? COMPANY_DIM_WORK.time : 1)));
        // the public workshop's fee, paid before the work
        let paidFee = "";
        if (workshop && "public" in workshop && workshop.money && workshop.price > 0) {
          const paid = gameHomePay(stacks, workshop.money, workshop.price);
          if (!paid.ok) {
            refused = `The public workshop asks ${workshop.said} for the use of its ${station === "town" ? "tools" : station}, and the party can't pay it.`;
            return { stacks, journal: [], value: null };
          }
          stacks = paid.stacks;
          paidFee = workshop.said;
        }
        const extra =
          worldGatherHash(world.seed, Number(current.gameActCount ?? 0) + 1, 17) < labour.perks.extra ? 1 : 0;
        const count = recipe.output.count + extra;
        const used = recipe.inputs.map((input) => ({
          op: "take" as const,
          name: input.item,
          count: input.count,
          as: "used" as const,
        }));
        // how good the stuff is, from what taking it would leave
        const stuff = gameStuffGrade(
          stacks,
          applyGameInventoryOps(stacks, used, undefined, rules, rollDieSecurely).stacks,
          recipe.inputs.map((input) => input.item),
        );
        const quality =
          recipe.legendary && labour.level >= 10
            ? ("masterwork" as const)
            : recipe.graded
              ? gameCraftQuality(
                  labour.level + (dim ? COMPANY_DIM_WORK.level : 0) + stuff * GAME_STUFF_LEVELS,
                  gameRecipeWork(recipe).difficulty,
                  worldGatherHash(world.seed, Number(current.gameActCount ?? 0) + 1, 19),
                )
              : gameStuffQuality(stuff);
        const outcome = applyGameInventoryOps(
          stacks,
          [
            ...used,
            {
              op: "add" as const,
              name: recipe.output.item,
              count,
              log: true,
              // a crude piece is nobody's pride, and a material nobody's work: only better pieces carry their maker's name
              ...(quality ? { quality, ...(quality === "crude" || !recipe.graded ? {} : { maker: labour.who }) } : {}),
            },
          ],
          undefined,
          rules,
          rollDieSecurely,
        );
        if (outcome.results.some((result) => !result.ok)) {
          refused = `The party doesn't have enough materials to make ${recipe.output.item}.`;
          return { stacks: untouched, journal: [], value: null };
        }
        next = outcome.stacks;
        journal = outcome.journal;
        learnt = labour.learn(minutes);
        levelUp = learnt.up;
        line = `${labour.who} made ${count} × ${quality ? `${quality} ` : ""}${recipe.output.item} ${station === "camp" ? (world.kit.scale === "sector" ? "aboard" : inTown ? "at a hearth in town" : "at camp") : workshop && "own" in workshop ? `in ${companyThe(workshop.own)}${dim ? " (in dim light)" : ""}` : `in a public workshop${paidFee ? ` for ${paidFee}` : ""}`}`;
      } else if (!lodging)
        line = ambush
          ? `${world.kit.scale === "sector" ? "rested aboard" : "made camp"}, but was set upon in the night after ${Math.round(minutes / 60)} h of rest (no long rest)`
          : world.kit.scale === "sector"
            ? `rested aboard ${WORLD_CAMP_HOURS} h (a long rest)`
            : `made camp and rested ${WORLD_CAMP_HOURS} h (a long rest)`;
      const time = (current.gameTime as GameTime) ?? createInitialTime();
      clock = addMinutes(time, minutes);
      // At home or in camp, whoever has an instrument plays before the others turn in.
      const music =
        body.kind === "camp" && !ambush && !roughNight && (!lodging || lodging.home)
          ? gameEveningMusic(current, next, crew.player || GAME_PLAYER_UNNAMED, time)
          : null;
      evening = music ? { what: music.line, ...music.lead } : null;
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      // Set upon: the party's walk stops at the camp with the meeting on it, the way a roam's does.
      const walkNow = worldWalkFromMetadata(current);
      const metWalk: WorldWalk | null =
        ambush && here
          ? {
              id: campId,
              from: walkNow?.from ?? here,
              to: walkNow?.to ?? here,
              days: walkNow?.days ?? 0,
              ways: walkNow?.ways ?? [],
              at: { x: Math.round(stood.x * 100) / 100, y: Math.round(stood.y * 100) / 100 },
              met: { x: ambush.at.x, y: ambush.at.y, id: campId },
            }
          : null;
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameTime: clock,
          gameActsPending: {
            lines: [...pending.lines, ...(music ? [music.line] : []), line, ...(learnt?.lines ?? [])].slice(-60),
            ...(pending.notable || metWalk ? { notable: true } : {}),
          },
          ...(metWalk ? { gameWorldWalk: metWalk } : {}),
          ...learnt?.metadata,
          ...music?.metadata,
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const time = clock as GameTime | null;
    if (!time) return new GameRouteRefusal(500, { error: "Nothing was done." });
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
    await passGameInventoryTime(db, chatId, minutes);
    // Supplies: food for the hours out, light for the night's dark, a tent for the rest (a craft is short).
    const supplied =
      body.kind === "camp"
        ? await overworldUseSupplies(chatId, meta, world, {
            // Food is used only on days away from a settlement (the owner, 2026-12-18): a week of nights at home in London
            // ate every tin and left the party starving (Sonnet 1920s playtest, 2026-12-26).
            awayMinutes: lodging ? 0 : minutes,
            // light only for the evening before sleep, none aboard a ship (loop panel r2: batteries burned while asleep)
            darkMinutes:
              world.kit.scale === "sector" || lodging
                ? 0
                : Math.min(120, overworldNightMinutes((meta.gameTime as GameTime) ?? createInitialTime(), minutes)),
            rest: !ambush && !lodging, // a bed in town needs no tent
            eats: !!lodging,
            sheltered: world.kit.scale === "sector", // nor does a bunk aboard
            habitatShare: overworldHabitatShare(world, [Math.round(stood.y) * world.world.width + Math.round(stood.x)]),
          })
        : null;
    // Classic wounds carried between fights (owner 12-21) mend with the night: a long rest heals them, a poor
    // one half; a night broken by an ambush, a hungry one or one slept rough heals nothing.
    const mend =
      body.kind === "camp" && !ambush && !roughNight && supplied?.rest !== "none"
        ? supplied?.rest === "half"
          ? "half"
          : "full"
        : null;
    let restored: "full" | "half" | null = null;
    if (mend)
      await createChatsStorage(db).patchMetadata(chatId, (current) => {
        const active = activeGamePartyCards(current);
        const cards = restMarinaraVitals(active, mend);
        restored = cards ? mend : null;
        const changed = new Map(cards?.map((c) => [c.name, c]));
        return cards
          ? {
              gameCharacterCards: (current.gameCharacterCards as Record<string, unknown>[]).map(
                (c) => changed.get(c.name) ?? c,
              ),
            }
          : {};
      });
    // Rooms taken in the afternoon are for the evening too: the sleep is the last hours before the morning.
    const mended = mend
      ? await gameNightSlept(db, chatId, gameTimeMinutes(time) - Math.min(minutes, WORLD_CAMP_HOURS * 60))
      : [];
    const restLine =
      supplied?.rest === "none" && !roughNight
        ? "nothing restored: the party went hungry"
        : supplied?.rest === "half"
          ? "a poor night: only half restored"
          : null;
    // Nobody's own long rest came of it (too soon after the last): it is not called one.
    const none = mended.length > 0 && mended.every((each) => each.endsWith(NIGHT_TOO_SOON));
    const told = none ? line.replace(/ ?\(a long rest\)/u, "") : line;
    return {
      line: restLine ? `${told}; ${restLine}` : told,
      time,
      formatted: formatGameTime(time),
      inventory: committed.stacks,
      met: !!ambush,
      ...(levelUp ? { levelUp: levelUp as OverworldLevelUp } : {}),
      ...(restored ? { restored } : {}),
      ...(mended.length ? { mended } : {}),
      ...(supplied?.hungry ? { hungry: true } : {}),
      ...(evening ? { evening: evening as { what: string; name: string; instrument: string } } : {}),
      ...(roughNight ? { rest: "none" as const } : supplied?.rest ? { rest: supplied.rest } : {}),
      supplies: supplied?.lines ?? [],
    };
  }

  async function overworldWaystone(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body: { target: string; to?: string; at?: { x: number; y: number } },
  ) {
    const stone = worldWaystone(world, body.target);
    if (!stone) return new GameRouteRefusal(404, { error: "There is no waystone there." });
    const { here, walk, at: stoodAt } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const stood = walk?.at ?? stoodAt ?? (here ? world.world.places.find((each) => each.id === here)?.at : undefined);
    if (!stood)
      return new GameRouteRefusal(400, { error: "Couldn't find the party on the map. Reload the game and try again." });
    const stoneTown = stone.town ? world.world.places.find((each) => each.id === stone.town) : undefined;
    const reach = stone.town ? worldPlaceReach(stoneTown ?? {}) : WORLD_WAYSTONE_REACH;
    const near = (p: { x: number; y: number }) => Math.hypot(p.x - stone.at.x, p.y - stone.at.y) <= reach;
    const from = body.at;
    if (!near(stood) && !(from && near(from) && Math.hypot(from.x - stood.x, from.y - stood.y) <= 2))
      return new GameRouteRefusal(409, { error: "The party is too far from the waystone." });
    const words = worldWaystoneWords(world)!;
    const attunedBefore = (meta.gameWaystones as string[] | undefined) ?? [];
    const attuned = stone.known || attunedBefore.includes(stone.id) ? attunedBefore : [...attunedBefore, stone.id];
    const dest = body.to ? worldWaystonesOpen(world, attuned).find((each) => each.id === body.to) : undefined;
    if (body.to && !dest) return new GameRouteRefusal(409, { error: "The party hasn't attuned to that waystone yet." });
    if (dest && dest.id === stone.id) return new GameRouteRefusal(400, { error: "The party is already there." });
    const nearest = (at: { x: number; y: number }) =>
      world.world.places
        .filter((place) => place.rank !== undefined)
        .reduce<{ id: string; d: number } | undefined>((best, place) => {
          const d = Math.hypot(place.at.x - at.x, place.at.y - at.y);
          return !best || d < best.d ? { id: place.id, d } : best;
        }, undefined)?.id;
    // a step costs hours by the distance and a toll (worldWaystoneStep); touching a stone is ten minutes and free
    const money = dest ? await gameHomeMoney(db, chatId) : null;
    const step = dest ? worldWaystoneStep(world, stone.at, dest.at, words.minutes, money?.everyday ?? 0) : null;
    const minutes = step ? step.minutes : 10;
    let walked: WorldWalk | undefined;
    let time: GameTime | undefined;
    if (dest && step) {
      const tollSaid = money && step.toll ? worldHomeSaid(step.toll, money.family) : undefined;
      let refused: string | null = null;
      const committed = await commitGameInventoryChange(db, chatId, (stacks, fresh) => {
        if ((worldWalkFromMetadata(fresh)?.id ?? null) !== (walk?.id ?? null)) {
          refused = "The party has moved in the meantime. Try again.";
          return { stacks, journal: [], value: null };
        }
        let paidStacks = stacks;
        const journal: Array<{ item: string; action: "used" | "acquired"; quantity: number }> = [];
        if (money && step.toll > 0) {
          const paid = gameHomePay(stacks, money, step.toll);
          if (!paid.ok) {
            refused = `The toll is ${tollSaid}; the party cannot pay it.`;
            return { stacks, journal: [], value: null };
          }
          paidStacks = paid.stacks;
          journal.push(
            ...paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
            ...paid.change.map((each) => ({ item: each.name, action: "acquired" as const, quantity: each.count })),
          );
        }
        time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), minutes);
        const kept = (fresh.gameWaystones as string[] | undefined) ?? [];
        const gameWaystones = attuned.length > kept.length ? [...new Set([...kept, ...attuned])].slice(-200) : kept;
        const fromId = walk?.from ?? here ?? nearest(stone.at);
        const toId = dest.town ?? nearest(dest.at);
        if (!fromId || !toId) {
          refused = "Couldn't find the party on the map. Reload the game and try again.";
          return { stacks, journal: [], value: null };
        }
        walked = {
          id: crypto.randomUUID(),
          from: fromId,
          to: toId,
          days: Math.round(((walk?.days ?? 0) + minutes / (24 * 60)) * 100) / 100,
          ways: walk?.ways ?? [],
          ...(dest.town ? {} : { at: dest.at }),
          by: `${words.went} ${stone.name} to ${dest.name}${tollSaid ? ` (toll ${tollSaid})` : ""}`.slice(0, 240),
        };
        const { width, height } = world.world;
        return {
          stacks: paidStacks,
          journal,
          value: null,
          metadata: {
            gameWorldWalk: walked,
            ...overworldLeavesDungeon(fresh),
            gameTime: time,
            gameWorldAt: dest.town ? null : dest.at,
            gameWaystones,
            gameSeen: worldSeenMark(fresh.gameSeen as string | undefined, width, height, [dest.at]),
          },
        };
      });
      if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
      if (refused) return new GameRouteRefusal(409, { error: refused });
    }
    const updated = dest
      ? true
      : await createChatsStorage(db).patchMetadata(chatId, (fresh) => {
          if ((worldWalkFromMetadata(fresh)?.id ?? null) !== (walk?.id ?? null))
            throw Object.assign(new Error("The party has moved in the meantime. Try again."), { statusCode: 409 });
          time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), minutes);
          const pending = (fresh.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
          const kept = (fresh.gameWaystones as string[] | undefined) ?? [];
          const gameWaystones = attuned.length > kept.length ? [...new Set([...kept, ...attuned])].slice(-200) : kept;
          return {
            gameTime: time,
            gameWaystones,
            gameActsPending: {
              lines: [...pending.lines, `touched ${stone.name}: it is on their network now`].slice(-60),
              notable: true,
            },
          };
        });
    if (!updated || !time) return new GameRouteRefusal(404, { error: "Chat not found" });
    // The town the party now stands in: the header kept the one it left until the next turn.
    const arrived = dest?.town ? world.world.places.find((place) => place.id === dest.town)?.name : undefined;
    if (arrived) await placeMapFollows(chatId, arrived, world);
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
      time: formatGameTime(time),
      ...(arrived ? { location: arrived } : {}),
    });
    await passGameInventoryTime(db, chatId, minutes);
    // Supplies: a waystone's step is short, but its time still counts toward the day's food.
    const supplied = await overworldUseSupplies(chatId, meta, world, { awayMinutes: minutes });
    return {
      attuned,
      walk: walked ?? null,
      to: dest?.id ?? null,
      time,
      formatted: formatGameTime(time),
      supplies: supplied?.lines ?? [],
    };
  }

  async function overworldHire(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body: { line: string; to: string },
  ) {
    const line = worldTransportLines(world).find((each) => each.id === body.line);
    if (!line) return new GameRouteRefusal(404, { error: "That line doesn't stop here." });
    const { here, walk, at: stoodAt } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const town = here ? world.world.places.find((each) => each.id === here) : undefined;
    const stood = walk?.at ?? stoodAt ?? town?.at;
    if (!town || !stood || Math.hypot(stood.x - town.at.x, stood.y - town.at.y) > worldPlaceReach(town))
      return new GameRouteRefusal(409, { error: "Book this trip in a town." });
    if (!line.offices.includes(town.id))
      return new GameRouteRefusal(409, { error: `The ${line.word} has no office in ${town.name}.` });
    const route = worldTransportTrip(world, line, town.id, body.to);
    if (!route) return new GameRouteRefusal(409, { error: `The ${line.word} does not go there.` });
    const dest = world.world.places.find((each) => each.id === body.to)!;
    const money = await gameHomeMoney(db, chatId);
    const fare = money ? worldTransportFare(line, route.days, money.everyday) : 0;
    const said = money && fare ? worldHomeSaid(fare, money.family) : undefined;
    const minutes = Math.max(30, Math.round(route.days * 24 * 60));
    let walked: WorldWalk | undefined;
    let clock: GameTime | undefined;
    let refused: string | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      if ((worldWalkFromMetadata(current)?.id ?? null) !== (walk?.id ?? null)) {
        refused = "The party has moved in the meantime. Try again.";
        return { stacks, journal: [], value: null };
      }
      let paidStacks = stacks;
      const journal: Array<{ item: string; action: "used" | "acquired"; quantity: number }> = [];
      if (money && fare > 0) {
        const paid = gameHomePay(stacks, money, fare);
        if (!paid.ok) {
          refused = `The fare is ${said}; the party cannot pay it.`;
          return { stacks, journal: [], value: null };
        }
        paidStacks = paid.stacks;
        journal.push(
          ...paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
          ...paid.change.map((each) => ({ item: each.name, action: "acquired" as const, quantity: each.count })),
        );
      }
      clock = addMinutes((current.gameTime as GameTime) ?? createInitialTime(), minutes);
      walked = {
        id: crypto.randomUUID(),
        from: walk?.from ?? town.id,
        to: dest.id,
        days: Math.round(((walk?.days ?? 0) + route.days) * 100) / 100,
        ways: [...new Set([...(walk?.ways ?? []), ...route.legs.map((leg) => leg.way)])].slice(0, 32),
        by: `took the ${line.word} from ${town.name} to ${dest.name}${said ? ` for ${said}` : ""}`.slice(0, 240),
      };
      const { width, height } = world.world;
      return {
        stacks: paidStacks,
        journal,
        value: null,
        metadata: {
          gameWorldWalk: walked,
          ...overworldLeavesDungeon(current),
          gameTime: clock,
          gameWorldAt: null,
          gameSeen: worldSeenMark(current.gameSeen as string | undefined, width, height, [
            ...worldCellPoints(
              route.legs.flatMap((leg) => leg.path ?? []),
              width,
            ),
            dest.at,
          ]),
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const time = clock as GameTime | undefined;
    if (!walked || !time) return new GameRouteRefusal(500, { error: "Nothing was booked." });
    await placeMapFollows(chatId, dest.name, world);
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
      time: formatGameTime(time),
      location: dest.name,
    });
    await passGameInventoryTime(db, chatId, minutes);
    // Supplies: the days aboard are days away from town; the party eats its own food on the way (the fare is the
    // passage only), harder through deserts and wastelands.
    const supplied = await overworldUseSupplies(chatId, meta, world, {
      awayMinutes: minutes,
      habitatShare: overworldHabitatShare(
        world,
        route.legs.flatMap((leg) => leg.path ?? []),
      ),
    });
    return {
      walk: walked,
      route,
      fare,
      fareSaid: said ?? null,
      time,
      formatted: formatGameTime(time),
      supplies: supplied?.lines ?? [],
    };
  }

  function overworldNightMinutes(start: GameTime, minutes: number) {
    let night = 0;
    const from = gameTimeMinutes(start);
    for (let m = 0; m < minutes; m += 30) {
      const hour = Math.floor(((from + m) % 1440) / 60);
      if (hour >= 21 || hour < 5) night += Math.min(30, minutes - m);
    }
    return night;
  }

  async function overworldSight(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const time = (meta.gameTime as GameTime) ?? createInitialTime();
    const dark = overworldNightMinutes(time, 1) > 0;
    if (!dark) return WORLD_SEEN_RADIUS;
    const supplies = await overworldSupplyList(chatId, meta, world);
    const held = overworldHeld(normalizeGameInventoryStacks(meta.gameInventory));
    const state = worldSupplyState(meta.gameSupplies);
    const light = supplies.filter((supply) => supply.use === "dark");
    const lit =
      !light.length || light.some((supply) => !state.short[supply.id] && supply.names.some((name) => held(name) > 0));
    return worldSightRadius(WORLD_SEEN_RADIUS, true, lit);
  }

  async function overworldSupplyList(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const definition = await overworldRulesetDefinition(meta);
    if (!definition?.items) {
      // Bread the story sold under a name of its own is food for the road too, but never a thing a quest waits for (live
      // playtest, 2027-01-01: two loaves bought for the way were still in the bag after two days on foot).
      const wanted = JSON.stringify(gameStoryFromMetadata(meta, world) ?? "").toLowerCase();
      const held = normalizeGameInventoryStacks(meta.gameInventory)
        .map((stack) => stack.name)
        .filter((name) => worldIsRoadFood(name) && !wanted.includes(name.toLowerCase()));
      return worldSupplies(world, null, undefined, held);
    }
    const book = await loadGameInventoryItemBook(db, { chatId }, "player");
    if (!definition.items.supplies?.length)
      return worldSupplies(
        world,
        null,
        undefined,
        (book?.entries ?? []).filter((entry) => !entry.service).map((entry) => entry.name),
      );
    return worldSupplies(world, definition, (ref) => book?.entries.find((entry) => entry.item === ref)?.name);
  }

  /** What the setting's goods cost, wherever the party stands: the book's own price, else the kit's at the money's
   *  everyday rate. */
  async function overworldPricer(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const money = await gameHomeMoney(db, chatId);
    const book = await loadGameInventoryItemBook(db, { chatId }, "player");
    if (!money || !book) return null;
    const value = new Map(book.coins.map((coin) => [coin.item, coin.coin!.value]));
    const sizes = world.kit.sizes.map((size) => size.id);
    // The setting's own goods, for a ruleset whose book lacks them (loop panel r3: a game on an imported ruleset had
    // no shop and no vehicles): priced in the ruleset's money by what an everyday good costs in each.
    const kitGoods = [
      ...(world.kit.shop ?? []),
      ...worldSupplyShopGoods(world.kit),
      ...worldToolShopGoods(world.kit),
      ...worldInstrumentShopGoods(world.kit),
      ...worldVehicleShopGoods(world.kit),
      ...worldShipMendsGoods(world.kit),
    ].filter((thing) => !thing.service);
    const second = worldSecondMeals(kitGoods.map((thing) => thing.name));
    const kitEveryday = worldHomeEverydayPrice(
      kitGoods.filter((thing) => (thing.from ?? 0) === 0 && !second.has(thing.name)).map((thing) => thing.price),
    );
    const priced = (name: string): { name: string; price: number; rank: number } | null => {
      const found = book.entries.find((one) => one.name.toLowerCase() === name.toLowerCase());
      const cost = found?.entry.item?.cost;
      if (found && cost && !found.entry.item?.service)
        return {
          name: found.name,
          price: Math.max(1, Math.round(cost.amount * (value.get(gameInventoryCoinRef(cost.unit)) ?? 1))),
          rank: sizes.indexOf(String(found.entry.item?.sold?.place ?? "")),
        };
      if (meta.gameRuleset == null || !kitEveryday) return null;
      const thing = kitGoods.find((each) => each.name.toLowerCase() === name.toLowerCase());
      if (!thing) return null;
      return {
        name: thing.name,
        price: Math.max(1, Math.round((thing.price * money.everyday) / kitEveryday)),
        rank: Math.min(thing.from ?? 0, sizes.length - 1),
      };
    };
    return { money, book, priced };
  }

  /** A day's food: the price of the cheapest provisions the smallest place sells, else the money's everyday price. */
  async function overworldProvisionsPrice(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const pricer = await overworldPricer(chatId, meta, world);
    if (!pricer) return undefined;
    const provisions = (await overworldSupplyList(chatId, meta, world)).find((supply) => supply.id === "provisions");
    const found = (provisions?.names ?? [])
      .map((name) => pricer.priced(name))
      .filter((each) => each && each.rank <= 0)
      .map((each) => each!.price);
    return found.length ? Math.min(...found) : pricer.money.everyday;
  }

  /** What a shop would ask for each thing the party carries that has a price, by name. */
  async function overworldLootPrices(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const prices = new Map<string, number>();
    const pricer = await overworldPricer(chatId, meta, world);
    if (!pricer) return prices;
    const place = marinaraShopPlace(meta);
    const coins = new Set(pricer.book.coins.map((coin) => coin.name.toLowerCase()));
    for (const { name } of normalizeGameInventoryStacks(meta.gameInventory)) {
      if (prices.has(name) || coins.has(name.toLowerCase())) continue;
      // a Classic piece of another tier than the shops keep now still has its price
      const id = place ? marinaraItemIdByName(name, place) : undefined;
      const price = pricer.priced(name)?.price ?? (id && place ? marinaraItemPriceInCoin(id, place) : null);
      if (price) prices.set(name, price);
    }
    return prices;
  }

  /** What the shops sell where the party stands. `online`: the goods of the setting's largest places, without the
   *  vehicles, the recipes and the arms, which are bought in person. */
  async function overworldSupplyShop(chatId: string, meta: Record<string, unknown>, world: GameWorld, online = false) {
    const { here, walk, at: stoodAt, present } = await overworldPlace(chatId, meta, world);
    const town = here ? world.world.places.find((each) => each.id === here) : undefined;
    const stood = walk?.at ?? stoodAt ?? town?.at;
    if (!town || town.rank === undefined || !stood || worldNobodyLives(world, town.id)) return null;
    if (Math.hypot(stood.x - town.at.x, stood.y - town.at.y) > worldPlaceReach(town)) return null;
    const pricer = await overworldPricer(chatId, meta, world);
    if (!pricer) return null;
    const { money, priced } = pricer;
    const supplies = await overworldSupplyList(chatId, meta, world);
    const goods: Array<{
      supply: string;
      name: string;
      price: number;
      said: string;
      runsOn?: string;
      trade?: WorldWareTrade;
      /** The places here whose makers listed it; `only`: no other counter has it. */
      at?: string[];
      only?: true;
    }> = [];
    const rank = online ? world.kit.sizes.length : town.rank;
    const owned = normalizeGameInventoryStacks(meta.gameInventory).map((stack) => stack.name);
    for (const supply of supplies)
      for (const name of supply.names) {
        // a vehicle's upkeep only once the party has a vehicle it feeds
        if (supply.per === "vehicle" && !owned.some((each) => worldSupplyFeeds(supply, each))) break;
        const found = priced(name);
        if (!found || found.rank > rank) continue;
        if (goods.some((each) => each.name === found.name)) continue;
        goods.push({
          supply: supply.id,
          name: found.name,
          price: found.price,
          said: worldHomeSaid(found.price, money.family),
        });
      }
    // Vehicles (the owner 2026-12-19): one of each the kit's closed ways needs, in the places big enough to sell
    // it; buying one opens that way. Not offered again once the party owns it.
    // only where it takes the party somewhere (loop panel r3: a sailing boat in a world with no sea lanes): a way it
    // opens is one some trip in this world goes by, or one that flies over anything
    const linked = new Set(world.world.links.map((link) => link.way));
    const flying = new Set(world.kit.travel.filter((way) => way.crosses === "any").map((way) => way.id));
    for (const car of online ? [] : worldVehicleShopGoods(world.kit)) {
      // (no road is laid as a rider's own, and a horse goes faster along every road: a capital sold none, playtest N112)
      if (!car.ways.some((way) => linked.has(way) || flying.has(way) || (way === "horseback" && linked.size > 0)))
        continue;
      const found = priced(car.name);
      if (!found || found.rank > town.rank) continue;
      if (owned.some((each) => each.toLowerCase() === found.name.toLowerCase())) continue;
      if (goods.some((each) => each.name === found.name)) continue;
      const price = found.price;
      const feeds = supplies.find((each) => each.per === "vehicle" && worldSupplyFeeds(each, found.name));
      goods.push({
        supply: "vehicle",
        name: found.name,
        price,
        said: worldHomeSaid(price, money.family),
        ...(feeds ? { runsOn: feeds.names.at(-1)! } : {}),
      });
    }
    // Tools (tools.ts): one for each kind of gathering and for farming, so the company's people can be set to the work.
    for (const tool of worldToolShopGoods(world.kit)) {
      const found = priced(tool.name);
      if (!found || found.rank > rank) continue;
      if (goods.some((each) => each.name === found.name)) continue;
      goods.push({
        supply: "tool",
        name: found.name,
        price: found.price,
        said: worldHomeSaid(found.price, money.family),
      });
    }
    // Instruments (instruments.ts, the owner 2027-01-02): what the setting's musicians play.
    for (const instrument of worldInstrumentShopGoods(world.kit)) {
      const found = priced(instrument.name);
      if (!found || found.rank > rank) continue;
      if (goods.some((each) => each.name === found.name)) continue;
      goods.push({
        supply: "ware",
        trade: "music",
        name: found.name,
        price: found.price,
        said: worldHomeSaid(found.price, money.family),
      });
    }
    // What the setting's ships are repaired with (ships/repair.ts), from a village up.
    for (const mends of online ? [] : worldShipMendsGoods(world.kit)) {
      const found = priced(mends.name);
      if (!found || found.rank > rank) continue;
      if (goods.some((each) => each.name === found.name)) continue;
      goods.push({
        supply: "tool",
        name: found.name,
        price: found.price,
        said: worldHomeSaid(found.price, money.family),
      });
    }
    // Recipes to find (market.ts): the ones this town sells this season, until the party has them.
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const dayFood = goods.find((good) => good.supply === "provisions")?.price ?? money.everyday;
    for (const { recipe, price } of online
      ? []
      : worldTownRecipes(world, town.id, day, await overworldRecipes(chatId, meta, world))) {
      const name = worldRecipeNotes(recipe);
      if (owned.some((each) => each.toLowerCase() === name.toLowerCase())) continue;
      if (worldRecipesResearched(meta).includes(recipe.id)) continue;
      const cost = Math.max(1, Math.round(price * dayFood));
      goods.push({ supply: "recipe", name, price: cost, said: worldHomeSaid(cost, money.family) });
    }
    // What the fields and the water give now, on the food stalls (market.ts).
    for (const { item, worth } of online ? [] : worldSeasonGoods(world, town, day)) {
      if (goods.some((each) => each.name.toLowerCase() === item.toLowerCase())) continue;
      const cost = Math.max(1, Math.round(worth * dayFood));
      const trade = /\b(?:leaf|orchid)$/iu.test(item) ? "sundry" : "meal";
      goods.push({ supply: "ware", trade, name: item, price: cost, said: worldHomeSaid(cost, money.family) });
    }
    // Everything else with a price, by the trade that sells it (shop-wares.ts).
    const same = (name: string) => name.toLowerCase().replace(/s$/u, "");
    const listed = new Set(goods.map((each) => same(each.name)));
    const cars = new Set(worldVehicleShopGoods(world.kit).map((car) => same(car.name)));
    const place = marinaraShopPlace(meta);
    const dearest = worldWareDearest(rank, money.everyday);
    const wares: typeof goods = [];
    for (const { name, entry } of pricer.book.entries) {
      if (listed.has(same(name)) || cars.has(same(name))) continue;
      const found = priced(name);
      if (!found || found.rank > rank || (found.rank < 0 && found.price > dearest)) continue;
      const trade = worldWareTrade(name, String(entry.item?.category ?? ""), place);
      if (!worldWareOnShelves(name, place)) continue;
      if (online && (trade === "arms" || trade === "ride")) continue;
      if (world.edits?.cozy && trade === "arms") continue;
      listed.add(same(name));
      wares.push({
        supply: "ware",
        trade,
        name: found.name,
        price: found.price,
        said: worldHomeSaid(found.price, money.family),
      });
    }
    goods.push(...wares.sort((a, b) => a.trade!.localeCompare(b.trade!) || a.price - b.price));
    // What the maker of the world says its own shops sell (edits.ts `sells`).
    for (const shop of online ? [] : world.world.places.filter((each) => each.parentId === town.id && each.sells))
      for (const { name, cost } of shop.sells!) {
        const known = goods.find((each) => each.name.toLowerCase() === name.trim().toLowerCase());
        if (known) {
          (known.at ??= []).push(shop.id);
          continue;
        }
        const price = cost
          ? Math.max(1, Math.round(money.everyday * WORLD_GOOD_COSTS[cost]))
          : (priced(name)?.price ?? money.everyday);
        goods.push({
          supply: "ware",
          trade: worldWareTrade(name, undefined, place),
          name: name.trim(),
          price,
          said: worldHomeSaid(price, money.family),
          at: [shop.id],
          only: true,
        });
      }
    // A war, a failed harvest or a good year on the shelves (dearth.ts); what comes by parcel is as it always is.
    const dearth = online ? undefined : worldTownDearth(world, present, town.id, day);
    if (dearth)
      for (const good of goods) {
        const times =
          good.supply === "provisions" && !dearth.water
            ? (dearth.times.meal ?? 1)
            : worldDearthTimes(dearth, good.name);
        if (times === 1 || good.supply === "recipe") continue;
        good.price = Math.max(1, Math.round(good.price * times));
        good.said = worldHomeSaid(good.price, money.family);
      }
    // what the party's purses hold, so the card can say a good is out of reach before the party tries
    const purse = pursesWorth(meta, money.family);
    return {
      town,
      money,
      goods,
      /** A day's food at the usual price, which what the party sells is counted in. */
      dayFood,
      dearth,
      purse,
      purseSaid: worldHomeSaid(purse, money.family, true),
    };
  }

  type MoneyFamily = NonNullable<Awaited<ReturnType<typeof gameHomeMoney>>>["family"];
  /** What the party's purses hold together. */
  function pursesWorth(meta: Record<string, unknown>, family: MoneyFamily): number {
    const stacks = normalizeGameInventoryStacks(meta.gameInventory);
    return gameHomePayers(stacks).reduce((sum, holder) => sum + gameInventoryCoinWorth(stacks, holder, family), 0);
  }

  async function partyPurse(chatId: string, meta: Record<string, unknown>) {
    const money = await gameHomeMoney(db, chatId);
    if (!money) return undefined;
    const value = pursesWorth(meta, money.family);
    return { value, said: worldHomeSaid(value, money.family, true) };
  }

  function overworldSupplyChips(
    supplies: Awaited<ReturnType<typeof overworldSupplyList>>,
    meta: Record<string, unknown>,
    members?: number,
  ) {
    const stacks = normalizeGameInventoryStacks(meta.gameInventory);
    const held = overworldHeld(stacks);
    const state = worldSupplyState(meta.gameSupplies);
    return supplies
      .filter((supply) => supply.per !== "vehicle" || stacks.some((stack) => worldSupplyFeeds(supply, stack.name)))
      .map((supply) => ({
        id: supply.id,
        label: supply.label,
        use: supply.use,
        names: supply.names,
        held: supply.names.reduce((sum, name) => sum + held(name), 0),
        short: state.short[supply.id] ?? 0,
        // how many each use takes (a day's food for the whole party), for the map to warn a walk longer than the food
        ...(members ? { perUse: (supply.per === "member" ? Math.max(1, members) : 1) * supply.count } : {}),
      }));
  }

  function overworldHabitatShare(world: GameWorld, cells: readonly number[]) {
    return (habitats: string[] | "all") => {
      if (!cells.length) return 0;
      // a wasteland is harsh all the way out (its ruins and old roads read as urban ground, which halved the cost)
      if (habitats === "all") return 1;
      const width = world.world.width;
      let hits = 0;
      for (const cell of cells) {
        const here = worldCellHabitats(world, { x: cell % width, y: Math.floor(cell / width) });
        if (here.some((one) => habitats.includes(one))) hits++;
      }
      return hits / cells.length;
    };
  }

  async function overworldMembers(chatId: string, meta: Record<string, unknown>): Promise<number> {
    const cards = activeGamePartyCards(meta).length;
    const chat = await createChatsStorage(db).getById(chatId);
    const player = await gamePlayerCardName(db, chatId, meta, chat?.personaId ?? null);
    return Math.max(1, cards + (player ? 0 : 1));
  }

  /** The days a reply told, eaten as the map's days are (Sonnet company playtest, 2026-12-23: two days told in the
   *  story took one day's rations). Days spent in a settlement eat nothing from the bags, as on the map (Sonnet bunker
   *  playtest, 2026-12-26: two weeks at home ate the tins); a trip that ends in one does, and nobody starves by the
   *  telling: what the bags lack was had at a table. `from` is where the party was before the reply. `told` is what the same reply took from the bags itself: the days that food covers are not eaten again. */
  async function overworldEatToldTime(
    chatId: string,
    minutes: number,
    told: ReadonlyArray<{ name: string; count: number }> = [],
    from: { at?: { x: number; y: number } | null; place?: string | null; road?: string } = {},
  ): Promise<void> {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat || minutes <= 0) return;
    const meta = parseMeta(chat.metadata);
    const world = await loadGameWorld(db, chatId, meta);
    if (!world) return;
    const { here, walk, at } = await overworldPlace(chatId, meta, world);
    const stood = walk?.at ?? at ?? world.world.places.find((place) => place.id === here)?.at;
    const settledAt = (spot: { x: number; y: number }) =>
      world.world.places.some(
        (place) =>
          place.rank !== undefined && Math.hypot(place.at.x - spot.x, place.at.y - spot.y) <= worldPlaceReach(place),
      );
    // (on the road by the story's word, before the map has gone along)
    const inTown = !from.road && (!stood || settledAt(stood));
    if (inTown) {
      // (a room or a street the map doesn't know is in the town the party is still in)
      const was = from.at ?? (from.place ? worldPlaceByName(world.world, from.place)?.at : undefined);
      if (!was || !stood || (settledAt(was) && Math.hypot(was.x - stood.x, was.y - stood.y) < 1)) return;
    }
    const members = await overworldMembers(chatId, meta);
    const daily = (await overworldSupplyList(chatId, meta, world)).filter(
      (supply) => supply.use === "day" && supply.count > 0,
    );
    const daysOf = (count: (name: string) => number) =>
      daily.map((supply) =>
        Math.floor(
          supply.names.reduce((sum, name) => sum + count(name), 0) /
            ((supply.per === "member" ? members : 1) * supply.count),
        ),
      );
    const eaten = Math.max(
      0,
      ...daysOf((name) =>
        told.reduce((sum, each) => sum + (each.name.toLowerCase() === name.toLowerCase() ? each.count : 0), 0),
      ),
    );
    let away = Math.max(0, minutes - eaten * 1440);
    if (inTown && away > 0) {
      const days = daysOf(overworldHeld(normalizeGameInventoryStacks(meta.gameInventory)));
      const left = days.length ? Math.min(...days) * 1440 - worldSupplyState(meta.gameSupplies).away : 0;
      away = Math.min(away, Math.max(0, left));
    }
    if (away > 0) await overworldUseSupplies(chatId, meta, world, { awayMinutes: away });
  }

  /** A reply whose own [place:] names a settlement puts the party there on the map too, off the spot in the fields it had
   *  walked to: the map said "2 days of travel" to the town the story stood in (Sonnet screens playtest, 2026-12-24). */
  async function overworldTownTold(
    chatId: string,
    placeName: string,
    size?: string,
    from: {
      /** Every place the reply's own tags name, in order. */
      names?: readonly string[];
      /** The party was down in a dungeon as the turn began: the map had its entrance on the screen. */
      dungeon?: boolean;
    } = {},
  ): Promise<void> {
    const chat = await createChatsStorage(db).getById(chatId);
    const meta = parseMeta(chat?.metadata);
    const risen = !!from.dungeon && meta.gameWorldView === "overworld";
    if ((!meta.gameWorldAt && !risen) || worldWalkFromMetadata(meta)) return;
    const world = await loadGameWorld(db, chatId, meta);
    if (!world) return;
    // (or at a spot of it: "Aldervain Market")
    const listed = worldPlaceByName(world.world, placeName);
    if (listed ? listed.rank === undefined : !worldToldInTown(world, { name: placeName, size })) {
      // Or at one the story was in before it first left the town: "Tin Clinic" again, after the mine outside (Genesys
      // playtest N42, 2026-12-31: a night at the clinic, and the header stayed at the mine).
      if (listed || worldOutSite(placeName)) return;
      // (or at one of a town the same reply came to: home from the chapel to Aldmere and its Blue Heron, and the map
      // stayed on the screen, Pathfinder playtest N102, 2027-01-01)
      const came = from.names?.slice(0, from.names.lastIndexOf(placeName));
      const arrived = came?.some((name) => worldPlaceByName(world.world, name)?.rank !== undefined);
      if (!arrived && risen && !meta.gameWorldAt) return;
      const tags = answeredGamePlaces((await gameRepliesBefore(db, chatId)).scoped).map(({ place }) => place);
      const same = (place: { name?: string }) => place.name?.toLowerCase() === placeName.toLowerCase();
      const first = tags.findIndex(same);
      // (or it left on the map, which keeps the last place the story had told then: Pathfinder playtest N100, 2027-01-01)
      const roamed = (meta.gameWorldAt as { place?: unknown } | null)?.place;
      let run = tags.length;
      while (run > 0 && same(tags[run - 1]!)) run--;
      const leftFrom =
        typeof roamed === "string" && !keptOutSpots(meta).some((spot) => spot.place === roamed)
          ? tags
              .slice(0, run)
              .map(({ name }) => name?.toLowerCase())
              .lastIndexOf(roamed.toLowerCase())
          : -1;
      const byMap = leftFrom >= first && tags.slice(leftFrom + 1, run).some(({ name }) => !!name);
      const left = tags.findIndex((place) => place.out);
      if (!arrived && (first < 0 || (left < first && !byMap) || tags.some((place) => place.out && same(place)))) return;
    }
    // The screen goes in with the story, as it went out with it (Sonnet OSE playtest N47, 2026-12-31: at a stall in the
    // town, with the fields outside it on the screen).
    await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
      gameWorldAt: null,
      ...(fresh.gameWorldView === "overworld" ? { gameWorldView: "town" } : {}),
    }));
  }

  /** A trip the story tells as far as the road ("The road to Mile Forty", three days walked): the map's party goes that
   *  far along it (Sonnet wasteland playtest, 2026-12-23: three days of road told, and the map kept it in town). */
  async function overworldTripTold(
    chatId: string,
    placeName: string,
    days: number,
    /** The road the reply told before a halt on it (worldRoadTold). */
    road = placeName,
    /** Every place the reply's own tags name, in order. */
    names: readonly string[] = [],
    /** The reply put the place on the map as a new one joined to the last (a map_update with connected_to). */
    joined = false,
    /** The player set out of town in this turn (worldSetOut). */
    setOut = false,
    /** The size of settlement the place was told with. */
    size?: string,
    /** The reply says the place lies outside the settlement (`out="yes"`), or the player left by the gate. */
    toldOut = false,
  ): Promise<void> {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return;
    const meta = parseMeta(chat.metadata);
    // no time told: the first turn on the way takes the party half along it, and the next ones leave it there
    if (!(days > 0) && (meta.gameWorldAt as { place?: unknown } | null | undefined)?.place === placeName) return;
    const told = (await gameRepliesBefore(db, chatId)).scoped;
    const world = await loadGameWorld(db, chatId, meta);
    if (!world) return;
    // A spot out in the land the story named before is gone back to, not made again beside whichever town the party is by
    // (Werewolf playtest 2027-01-01: "Gravel Tongue", a caern by Stillson Divide, came up a second time outside Orser Valley).
    const keptSpot = keptOutSpots(meta).find((each) => each.place.toLowerCase() === placeName.trim().toLowerCase());
    if (keptSpot && !worldWalkFromMetadata(meta) && !worldPlaceByName(world.world, placeName)) {
      const here = meta.gameWorldAt as { x?: unknown; y?: unknown } | null | undefined;
      if (here?.x === keptSpot.x && here?.y === keptSpot.y) return;
      if (world.world.places.some((place) => place.id === keptSpot.near)) {
        await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
          gameWorldAt: { x: keptSpot.x, y: keptSpot.y, near: keptSpot.near, place: keptSpot.place },
          gameWorldView: fresh.gameWorldView === "town" ? "overworld" : fresh.gameWorldView,
        }));
        return;
      }
    }
    // In orbit over a world or adrift off it, the ship is at that world on the star map, and out of its streets.
    const beside =
      worldWalkFromMetadata(meta) || worldPlaceByName(world.world, placeName)
        ? undefined
        : worldBesideOnStarMap(world, placeName, days);
    if (beside) {
      const spot = { x: beside.at.x, y: beside.at.y, near: beside.id, place: placeName };
      await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
        gameWorldAt: spot,
        gameOutSpots: keepOutSpot(fresh.gameOutSpots, spot),
        gameWorldView: fresh.gameWorldView === "town" ? "overworld" : fresh.gameWorldView,
      }));
      return;
    }
    const land = worldLandNamed(world, placeName);
    const known = land ? undefined : worldPlaceByName(world.world, placeName);
    if (!land && !known && !toldOut && worldToldInTown(world, { name: placeName, size })) return;
    // (a spot of the town that the reply says lies outside it is gone to as one the map does not list)
    if (known && !(toldOut && known.rank === undefined && !worldIsSite(world, known.id))) {
      // A barrow or a mill the map lists lies outside every town: gone there by the story, the party stands at it, not in
      // the streets or the spot in the fields it left (Sonnet Old-School playtest, 2026-12-27).
      const roamed = meta.gameWorldAt as { near?: unknown } | null | undefined;
      const away = !!roamed && roamed.near !== known.id;
      if (worldIsSite(world, known.id) && !worldWalkFromMetadata(meta) && (away || meta.gameWorldView === "town"))
        await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
          gameWorldAt: fresh.gameWorldAt ? { ...known.at, near: known.id, place: known.name } : null,
          gameWorldView: fresh.gameWorldView === "town" ? "overworld" : fresh.gameWorldView,
        }));
      return;
    }
    const to = land ? undefined : worldRoadTo(world.world, road);
    const { here, walk, at, present } = await overworldPlace(chatId, meta, world);
    if (walk) return;
    // Out at sea, or out on the hull or adrift off the world it is at: the ship is there, and out of the town's streets
    // (playtest N106, 2027-01-02: the station's town stayed on the screen around a spacewalk).
    const left = world.world.places.find((place) => place.id === here);
    const stands = at ?? left?.at;
    const roamedAt = roamFromMetadata(meta);
    const afloat =
      !land && stands
        ? world.kit.scale === "sector"
          ? (toldOut || adriftAt(world, placeName)) && !roamedAt
            ? stands
            : null
          : worldSeaSpot(world, stands, placeName, days, toldOut)
        : null;
    if (afloat && left) {
      // already out there, it stays where it is under the new name
      const spot = {
        ...(roamedAt && !worldRoamOpen(world, roamedAt) ? { x: roamedAt.x, y: roamedAt.y } : afloat),
        near: left.id,
        place: placeName,
      };
      await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
        gameWorldAt: spot,
        gameOutSpots: keepOutSpot(fresh.gameOutSpots, spot),
        gameWorldView: fresh.gameWorldView === "town" ? "overworld" : fresh.gameWorldView,
        ...(typeof fresh.gameSeen === "string"
          ? {
              gameSeen: worldSeenMark(fresh.gameSeen, world.world.width, world.world.height, [spot], WORLD_SEEN_RADIUS),
            }
          : {}),
      }));
      return;
    }
    // Into a land of the world, from wherever the story last was before it named that land.
    const entered = (() => {
      if (!land) return null;
      const roamed = roamFromMetadata(meta);
      if (roamed?.place && roamed.place.toLowerCase() === placeName.toLowerCase()) return null;
      const tag = `name="${placeName.toLowerCase()}"`;
      const before = told.map((text) =>
        text.replace(/\[place:[^\]]*\]/giu, (each) => (each.toLowerCase().includes(tag) ? "" : each)),
      );
      const last = worldOverworldSpot(world, present, worldLastListedPlace(world, present, before).name);
      const from = roamed ?? last?.at;
      return from ? worldLandEntered(world, from, placeName, days) : null;
    })();
    if (land && !entered) return;
    // Out into land the world has no place in: from the settlement only, since whoever is out there already stays put.
    // (a spot kept inside a town's own reach is in that town too: "out" from there left the streets on the screen, Trophy
    // Dark playtest N41, 2026-12-31)
    const outside = toldOut || worldOutSite(placeName);
    const around =
      at && outside
        ? world.world.places.find(
            (place) =>
              place.rank !== undefined && Math.hypot(place.at.x - at.x, place.at.y - at.y) <= worldPlaceReach(place),
          )
        : undefined;
    const stood = !land && !to ? (at ? around : world.world.places.find((place) => place.id === here)) : undefined;
    const wild =
      stood && (outside || !worldAddedPlace(world, present, placeName))
        ? worldWildSpot(world, stood.at, placeName, worldOutDays(days, names), undefined, joined, setOut, toldOut)
        : null;
    if (!to && !wild && !entered) {
      // Out in the land already: the party stays on its spot, and the spot takes the name of where it now is.
      if (at && meta.gameWorldAt && (outside || !worldAddedPlace(world, present, placeName)))
        await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
          ...(outside && fresh.gameWorldView === "town" ? { gameWorldView: "overworld" } : {}),
          gameWorldAt: fresh.gameWorldAt ? { ...(fresh.gameWorldAt as object), place: placeName } : null,
          ...(outside && fresh.gameWorldAt
            ? (() => {
                const here = fresh.gameWorldAt as { x?: unknown; y?: unknown; near?: unknown };
                return typeof here.x === "number" && typeof here.y === "number" && typeof here.near === "string"
                  ? {
                      gameOutSpots: keepOutSpot(fresh.gameOutSpots, {
                        x: here.x,
                        y: here.y,
                        near: here.near,
                        place: placeName,
                      }),
                    }
                  : {};
              })()
            : {}),
        }));
      return;
    }
    // (the town's own streets stay on the screen otherwise, though the story has left them)
    if (meta.gameWorldView === "town")
      await createChatsStorage(db).patchMetadata(chatId, () => ({ gameWorldView: "overworld" }));
    const last = world.world.places.find((place) => place.id === here);
    const settled = world.world.places.filter((place) => place.rank !== undefined);
    const from = last && last.rank === undefined ? worldPlaceNearest(settled, last.at) : last;
    // Between neighbors the map has no cell of road: beside the one it left, still out of its streets (Sonnet D&D
    // playtest, 2026-12-27: "The road to Gallows Ford", ten hours, and the screen stayed in the town).
    const spot =
      entered ??
      wild ??
      (from && to
        ? (worldRoadPoint(world.world, from.id, to.id, days, at) ??
          (at ? null : worldWildSpot(world, from.at, road, days, { place: to, towards: to.at })))
        : null);
    if (!spot) return;
    // a short way out of a town: the party is still near the town it left, not whichever other place lies a cell closer
    const closest = worldPlaceNearest(world.world.places, spot);
    const near =
      wild &&
      stood &&
      closest &&
      Math.hypot(stood.at.x - spot.x, stood.at.y - spot.y) <=
        Math.hypot(closest.at.x - spot.x, closest.at.y - spot.y) + 2
        ? stood
        : closest;
    if (!near) return;
    const { width, height } = world.world;
    await createChatsStorage(db).patchMetadata(chatId, (fresh) => ({
      gameWorldAt: { ...spot, near: near.id, place: placeName },
      gameOutSpots: keepOutSpot(fresh.gameOutSpots, { x: spot.x, y: spot.y, near: near.id, place: placeName }),
      // (a game that keeps no seen land yet shows the party's surroundings by itself)
      ...(typeof fresh.gameSeen === "string"
        ? { gameSeen: worldSeenMark(fresh.gameSeen, width, height, [spot], WORLD_SEEN_RADIUS) }
        : {}),
    }));
  }

  /** A meal the story served a hungry party: the hunger ends, and the next day's food is due a day from now. */
  /** `story`: the reply that told the meal. Food of the party's own that it names and did not take itself is eaten. */
  async function overworldFedByStory(chatId: string, story = ""): Promise<void> {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return;
    const meta = parseMeta(chat.metadata);
    if (!Object.keys(worldSupplyState(meta.gameSupplies).short).length) return;
    const world = await loadGameWorld(db, chatId, meta);
    if (!world) return;
    const supplies = await overworldSupplyList(chatId, meta, world);
    if (!(overworldFoodShort(supplies, worldSupplyState(meta.gameSupplies)) > 0)) return;
    const food = overworldFood(supplies)!;
    const members = await overworldMembers(chatId, meta);
    const told = story.toLowerCase();
    const taken = gameToldRemovals(story).some(({ name }) =>
      food.names.some((each) => each.toLowerCase() === name.toLowerCase()),
    );
    const rules = await loadGameInventoryItemBook(db, { chatId }, "player");
    await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const state = worldSupplyState(current.gameSupplies);
      delete state.short[food.id];
      const held = overworldHeld(stacks);
      let left = taken ? 0 : Math.ceil(members * food.count);
      const ops = food.names.flatMap((name) => {
        const count = told.includes(name.toLowerCase()) ? Math.min(left, held(name)) : 0;
        left -= count;
        return count > 0 ? [{ op: "take" as const, name, count, as: "used" as const }] : [];
      });
      const applied = ops.length
        ? applyGameInventoryOps(stacks, ops, undefined, rules, rollDieSecurely)
        : { stacks, journal: [] as ReturnType<typeof applyGameInventoryOps>["journal"] };
      return {
        stacks: applied.stacks,
        journal: applied.journal,
        value: null,
        metadata: { gameSupplies: { ...state, away: 0 } },
      };
    });
    const back = await starveGameRulesetParty(db, chatId, { fed: true });
    if (back.length)
      await createChatsStorage(db).patchMetadata(chatId, (fresh) => {
        const pending = (fresh.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
        return { gameActsPending: { ...pending, lines: [...pending.lines, ...back].slice(-60) } };
      });
  }

  async function overworldUseSupplies(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    at: Omit<WorldSupplyOccasion, "members" | "vehicles">,
  ): Promise<{ rest?: "half" | "none"; lines: string[]; hungry: boolean } | null> {
    const supplies = await overworldSupplyList(chatId, meta, world);
    if (!supplies.length) return null;
    const members = await overworldMembers(chatId, meta);
    const rules = await loadGameInventoryItemBook(db, { chatId }, "player");
    let outcome: WorldSupplyOutcome | null = null;
    let foodBefore = 0;
    await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const held = overworldHeld(stacks);
      foodBefore = overworldFoodShort(supplies, worldSupplyState(current.gameSupplies));
      outcome = worldSupplyTick(supplies, worldSupplyState(current.gameSupplies), held, {
        ...at,
        members,
        vehicles: stacks.map((stack) => stack.name),
      });
      const ops = [
        ...outcome.add.map((each) => ({ op: "add" as const, name: each.name, count: each.count, log: true })),
        ...outcome.take.map((each) => ({
          op: "take" as const,
          name: each.name,
          count: each.count,
          as: "used" as const,
        })),
      ];
      const applied = ops.length
        ? applyGameInventoryOps(stacks, ops, undefined, rules, rollDieSecurely)
        : { stacks, journal: [] as ReturnType<typeof applyGameInventoryOps>["journal"] };
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      const short = Object.keys(outcome.state.short).length > 0;
      return {
        stacks: applied.stacks,
        journal: applied.journal,
        value: null,
        metadata: {
          gameSupplies: outcome.state,
          ...(outcome.lines.length
            ? {
                gameActsPending: {
                  // a line the Game Master has not read yet is not said again (loop panel r3: 21 of 45 lines were one line)
                  lines: [...pending.lines, ...outcome.lines.filter((line) => !pending.lines.includes(line))].slice(
                    -60,
                  ),
                  ...(pending.notable || short ? { notable: true } : {}),
                },
              }
            : {}),
        },
      };
    });
    const done = outcome as WorldSupplyOutcome | null;
    if (!done) return null;
    // Starving (the owner 2026-12-19): health and a share of its maximum lost for each day without food, the maximum
    // back once fed. On the members' ruleset sheets; the lines join the digest for the Game Master.
    const foodAfter = overworldFoodShort(supplies, (done as WorldSupplyOutcome).state);
    // a ruleset that says what going without food puts on a member (its own condition) keeps to that alone (loop
    // panel r3: the two starvings ran side by side)
    // (a game with no ruleset has only the setting's word for it, and its party still goes hungry: 12-23 campaign)
    const ownStarving =
      meta.gameRuleset != null &&
      supplies.some((each) => each.use === "day" && each.per === "member" && each.out.condition);
    const starved = ownStarving
      ? []
      : foodAfter > foodBefore
        ? await starveGameRulesetParty(db, chatId, { starvedDays: foodAfter, newDays: foodAfter - foodBefore })
        : foodBefore > 0 && foodAfter === 0
          ? await starveGameRulesetParty(db, chatId, { fed: true })
          : [];
    if (starved.length)
      await createChatsStorage(db).patchMetadata(chatId, (fresh) => {
        const pending = (fresh.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
        return {
          gameActsPending: { lines: [...pending.lines, ...starved].slice(-60), notable: true },
          // the player is told as well (Sonnet village playtest, 2026-12-23: a companion went from 27 HP to 1 of 1
          // over the hungry days, and only the Game Master heard why)
          gameJournal: addEventEntry(
            (fresh.gameJournal as Journal | undefined) ?? createJournal(),
            COMPANY_WARNING_TITLE,
            `${starved.join(". ")}.`,
          ),
        };
      });
    return { ...(done.rest ? { rest: done.rest } : {}), lines: [...done.lines, ...starved], hungry: foodAfter > 0 };
  }

  function overworldFood(supplies: readonly WorldSupply[]) {
    return (
      supplies.find((each) => each.id === "provisions") ??
      supplies.find((each) => each.use === "day" && each.per === "member")
    );
  }

  function overworldFoodShort(supplies: readonly WorldSupply[], state: { short: Record<string, number> }) {
    const food = overworldFood(supplies);
    return food ? (state.short[food.id] ?? 0) : 0;
  }

  async function overworldRulesetDefinition(meta: Record<string, unknown>) {
    if (meta.gameRuleset == null) return null;
    const pinned = resolveGameRuleset(meta, await loadRulesetRegistry());
    return pinned?.status === "ok" ? pinned.definition : null;
  }

  async function overworldRecipes(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const definition = await overworldRulesetDefinition(meta);
    if (!definition?.items?.recipes?.length) return worldRecipes(world);
    const book = await loadGameInventoryItemBook(db, { chatId }, "player");
    return (
      worldRulesetRecipes(definition, (ref) => book?.entries.find((entry) => entry.item === ref)?.name) ??
      worldRecipes(world)
    );
  }

  /** What an order pays, in the smallest coin: the goods, and each member's keep out and back (food and light, a little
   *  over: loop panel r3). */
  async function overworldOrderPay(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    everyday: number,
    order: { rate: number; tripDays?: number },
  ) {
    const food = await overworldDayFood(chatId, meta, world, everyday);
    const keep = (order.tripDays ?? 0) * 1.5 * (await overworldMembers(chatId, meta));
    return Math.max(1, Math.round(food * (order.rate + keep)));
  }

  /** What each order posted where the party stands pays, in the setting's coin, by its id. */
  async function overworldOrderPays(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const { here } = await overworldPlace(chatId, meta, world);
    const money = here ? await gameHomeMoney(db, chatId) : null;
    if (!here || !money) return {};
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const special = worldSpecialOrder(world, here, day, await overworldRecipes(chatId, meta, world));
    const pays: Record<string, string> = {};
    for (const order of [...worldTownJobs(world, here, day), ...(special ? [special] : [])])
      pays[order.id] = worldHomeSaid(await overworldOrderPay(chatId, meta, world, money.everyday, order), money.family);
    return pays;
  }

  async function overworldHandIn(chatId: string, meta: Record<string, unknown>, world: GameWorld, jobId: string) {
    const { here, walk, at: stoodAt } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const townId = jobId.split(":")[0] ?? "";
    // a special order for a made thing (market.ts), else one of the week's gathering orders
    const special = worldSpecialOrder(world, townId, day, await overworldRecipes(chatId, meta, world));
    const order = special?.id === jobId ? special : undefined;
    const job = order ? { ...order, tripDays: 0 } : worldTownJobs(world, townId, day).find((each) => each.id === jobId);
    if (!job) return new GameRouteRefusal(404, { error: "That order is no longer posted." });
    const town = world.world.places.find((place) => place.id === job.town)!;
    const stood = walk?.at ?? stoodAt ?? (here ? world.world.places.find((each) => each.id === here)?.at : undefined);
    if (!stood || Math.hypot(stood.x - town.at.x, stood.y - town.at.y) > worldPlaceReach(town))
      return new GameRouteRefusal(409, { error: `Hand in this order at ${town.name}.` });
    const money = await gameHomeMoney(db, chatId);
    const earned = money ? await overworldOrderPay(chatId, meta, world, money.everyday, job) : 0;
    const said = money && earned ? worldHomeSaid(earned, money.family) : undefined;
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    let refused: string | null = null;
    const wanted = `${job.count} × ${order?.quality ? `${order.quality} ` : ""}${job.item}`;
    const line = `filled a ${order ? "special" : "gathering"} order in ${town.name}: ${wanted}${said ? ` for ${said}` : ""}`;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const done = (current.gameJobsDone as string[] | undefined) ?? [];
      if (done.includes(job.id)) {
        refused = "That order is already filled.";
        return { stacks, journal: [], value: null };
      }
      // loop panel r3: a take hands over what there is, so the order checks the whole count is held first
      const lots = order ? worldOrderStacks(stacks, order) : null;
      if (order ? !lots : overworldHeld(stacks)(job.item) < job.count) {
        refused =
          order && !order.quality
            ? `The order needs ${wanted}, and none of it can be crude quality.`
            : `The order needs ${wanted}.`;
        return { stacks, journal: [], value: null };
      }
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = lots
        ? lots.map((lot) => ({ op: "take", name: job.item, count: lot.count, as: "sold", kind: lot.kind }))
        : [{ op: "take", name: job.item, count: job.count, as: "sold" }];
      if (money && earned > 0) {
        let rest = earned;
        for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
          const count = Math.floor(rest / coin.value);
          if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
          rest -= count * coin.value;
        }
      }
      const outcome = applyGameInventoryOps(stacks, ops, undefined, book, rollDieSecurely);
      if (outcome.results.some((result) => !result.ok)) {
        refused = `The order needs ${wanted}.`;
        return { stacks, journal: [], value: null };
      }
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: money ? gameHomeGatherCoins(outcome.stacks, money) : outcome.stacks,
        journal: outcome.journal,
        value: null,
        metadata: {
          gameJobsDone: [...done, job.id].slice(-200),
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: {
            lines: [...pending.lines, line].slice(-60),
            ...(pending.notable ? { notable: true } : {}),
          },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return { line, inventory: committed.stacks };
  }

  async function overworldLodging(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    // A house the party owns or rents in this town is their bed for the night, free (playtest, 2026-12-23: the party
    // was offered rooms at the inn while its own courtyard house stood in the same town). A stall or warehouse is no bed.
    // (nor is their own bed in reach from out in the land)
    const { out, at } = await overworldPlace(chatId, meta, world);
    const near = (each: GameWorld["world"]["places"][number]) =>
      each.rank !== undefined && Math.hypot(each.at.x - at!.x, each.at.y - at!.y) <= worldPlaceReach(each);
    if (out || (at && !world.world.places.some(near))) return null;
    const found = await townOf(chatId, meta, world);
    const owned = (found?.present.homes ?? []).filter((each) => each.placeId === found?.town.settlementId);
    const members = await overworldMembers(chatId, meta);
    // the company's buildings here, with the beds each has grown or bought (a tavern's letting rooms among them)
    const built = companyBuildingsHere(companyFromMetadata(meta), found?.town.settlementId ?? "");
    // (a warehouse's own two are the watchman's: only beds bought or grown there count for the party)
    const beds = (words: string, kind: keyof typeof COMPANY_BEDS) =>
      Math.max(
        COMPANY_BEDS[kind],
        ...built.filter((b) => b.words === words && b.kind === kind).map((b) => companyBuildingBeds(b)),
      ) - (kind === "warehouse" ? COMPANY_BEDS.warehouse : 0);
    const home =
      owned.find((each) => !each.kind || each.kind === "home") ??
      // rooms over a shop or workshop do as well, with beds for everyone (Sonnet village company playtest, 2026-12-23),
      // and so does a warehouse that has grown bedrooms
      owned.find(
        (each) =>
          (each.kind === "storefront" || each.kind === "workshop" || each.kind === "warehouse") &&
          beds(each.words, each.kind) >= members,
      );
    const money = await gameHomeMoney(db, chatId);
    const shop = money ? await overworldSupplyShop(chatId, meta, world) : null;
    if (!money || !shop) return home ? { price: 0, said: "", money: null, home: home.words } : null;
    const food = shop.goods.find((good) => good.supply === "provisions")?.price ?? money.everyday;
    // a house of the company's own that lets rooms: the party sleeps there at cost (plan step 7, 2027-01-01)
    const own = companyBusinessHere(companyFromMetadata(meta), found?.town.settlementId ?? "");
    const inn = own?.trade && COMPANY_TRADE_SPECS[own.trade].rooms ? own.tradeName || companyThe(own.words) : undefined;
    const price = Math.max(1, Math.round(food * (inn ? 0.2 : 0.5) * members));
    return {
      price,
      said: worldHomeSaid(price, money.family),
      money,
      ...(home ? { home: home.words } : {}),
      ...(inn ? { inn } : {}),
    };
  }

  /** Where the party's own bench work is done in a settlement (the owner 2027-01-01): in a workshop of its own there with
   *  the station, at any hour its windows or lamps light it; else in the town's public workshops, open by daylight only,
   *  for a small fee each job. */
  async function overworldWorkshop(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    station: string,
    now: GameTime,
  ): Promise<
    | { own: string; light: CompanyLight; reason?: string }
    | {
        public: true;
        open: boolean;
        opens: number;
        closes: number;
        price: number;
        said: string;
        money: GameHomeMoney | null;
      }
  > {
    const found = await townOf(chatId, meta, world);
    const company = companyFromMetadata(meta);
    const winter = worldDrawnSeason(world, now.day) === "winter";
    const family = worldKitArtFamily(world.kit) ?? "fantasy";
    const placeId = found?.town.settlementId;
    const stash = placeId ? company.stashes[placeId] : undefined;
    const fuel = !!stash?.items.some((item) => !item.holder && COMPANY_LAMP_FUEL.test(item.name));
    const order = { dark: 0, dim: 1, lit: 2 } as const;
    const own = company.buildings
      .filter(
        (b) => b.placeId === placeId && !b.lapsed && !b.seized && (b.stations as readonly string[]).includes(station),
      )
      .map((b) => ({ b, ...companyBuildingLight(b, { hour: now.hour, winter }, { family, fuel }) }))
      .sort((a, b) => order[b.light] - order[a.light])[0];
    if (own) return { own: own.b.words, light: own.light, ...(own.reason ? { reason: own.reason } : {}) };
    const [opens, closes] = winter ? [8, 16] : [6, 20];
    const money = await gameHomeMoney(db, chatId);
    const shop = money ? await overworldSupplyShop(chatId, meta, world) : null;
    const food = shop?.goods.find((good) => good.supply === "provisions")?.price ?? money?.everyday ?? 0;
    const price = money ? Math.max(1, Math.round(food * WORLD_WORKSHOP_FEE)) : 0;
    return {
      public: true,
      open: now.hour >= opens && now.hour < closes,
      opens,
      closes,
      price,
      said: money ? worldHomeSaid(price, money.family) : "",
      money,
    };
  }

  /** What a war or a bad harvest does to the story's own prices in a settlement, or null when nothing. */
  const overworldStoryDearth = async (
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    present: WorldPresent,
    place?: string | null,
  ): Promise<GameMarketDearth | null> => {
    const named = place ? worldPlaceByName(world.world, place)?.id : undefined;
    const town = named ?? (await overworldPlace(chatId, meta, world)).here;
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const dearth = town ? worldTownDearth(world, present, town, day) : undefined;
    const money = dearth ? await gameHomeMoney(db, chatId) : null;
    return dearth && money
      ? { times: (name) => worldDearthTimes(dearth, name), said: (worth) => worldHomeSaid(worth, money.family) }
      : null;
  };
  /** The rooms the town card offers for coin, for the story's own inns to ask the same. `place`: the settlement the reply
   *  itself has come to, which the map doesn't know yet (Sonnet fantasy playtest, 2026-12-25: rooms asked for on the way
   *  back from a cave were 15 copper where the card said 3). */
  const overworldRoomsAsk = async (
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    place?: string | null,
  ) => {
    const town = place ? worldPlaceByName(world.world, place) : undefined;
    let there = meta;
    if (town?.rank !== undefined) {
      const at = await overworldPlace(chatId, meta, world);
      if (!at.walk && at.here !== town.id)
        there = { ...meta, gameWorldAt: { ...town.at, near: town.id, place: at.told?.name ?? null } };
    }
    const rooms = await overworldLodging(chatId, there, world);
    if (!rooms?.money) return null;
    return { price: rooms.price, said: rooms.said, members: await overworldMembers(chatId, meta) };
  };

  async function overworldDayFood(chatId: string, meta: Record<string, unknown>, world: GameWorld, everyday: number) {
    const shop = await overworldSupplyShop(chatId, meta, world);
    return shop?.dayFood ?? everyday;
  }

  const STARTING_PURSE_DAYS = 7;
  const EVERYDAY_BELONGINGS: Record<string, readonly string[]> = {
    modern: ["Phone", "House keys", "Wallet"],
    jazz_age: ["House keys", "Wallet"],
    frontier: ["Pocketknife", "Tobacco pouch"],
    victorian: ["Latchkey", "Purse", "Pocket handkerchief"],
  };

  async function overworldStartingPurse(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const money = await gameHomeMoney(db, chatId);
    const members = await overworldMembers(chatId, meta);
    // Whoever's sheet was made with a kit has their coins with it: a second purse lay on top (Sonnet Old-School playtest,
    // 2026-12-27). A ruleset with no money of its own gives none with its kits, unless the bags show some (Genesys
    // playtest, 2027-01-01: a bounty hunter with a horse to buy and not a cent).
    const stored = normalizeGameInventoryStacks(meta.gameInventory);
    const kitted =
      activeGamePartyCards(meta).some(
        (card) =>
          (readRulesetBuilderState((card as { rulesetSheet?: unknown }).rulesetSheet).startingGear ?? []).length,
      ) &&
      // (asked of the ruleset alone: in a setting it is given that setting's coins, N103, 2027-01-02)
      (!!(await overworldRulesetDefinition({ ...meta, gameWorldKit: null }))?.items?.currencies?.length ||
        (!!money && gameHomePayers(stored).some((holder) => gameInventoryCoinWorth(stored, holder, money.family) > 0)));
    const worth =
      money && !kitted
        ? Math.round((await overworldDayFood(chatId, meta, world, money.everyday)) * STARTING_PURSE_DAYS * members)
        : 0;
    // What anybody has in their pockets (Sonnet vampire playtest, 2026-12-25: tins and batteries, and no phone).
    const belongings = worldKitWords(EVERYDAY_BELONGINGS, world.kit, "") ?? [];
    const [carriers, player] = [await overworldWorkers(chatId, meta), await gameHomePlayerName(db, chatId)];
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      if (current.gamePurseStarted) return { stacks, journal: [], value: null };
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
      if (money && worth > 0) {
        let rest = worth;
        for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
          const count = Math.floor(rest / coin.value);
          if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
          rest -= count * coin.value;
        }
      }
      for (const name of belongings.length ? carriers : [])
        for (const thing of belongings)
          ops.push({ op: "add", name: thing, count: 1, holder: name === player ? "" : name });
      const outcome = ops.length
        ? applyGameInventoryOps(stacks, ops, undefined, book, rollDieSecurely)
        : { stacks, journal: [] as ReturnType<typeof applyGameInventoryOps>["journal"] };
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      const said = money && worth > 0 ? worldHomeSaid(worth, money.family) : undefined;
      return {
        stacks: money ? gameHomeGatherCoins(outcome.stacks, money) : outcome.stacks,
        journal: outcome.journal,
        value: null,
        metadata: {
          gamePurseStarted: true,
          ...(said
            ? { gameActsPending: { ...pending, lines: [...pending.lines, `set out with ${said}`].slice(-60) } }
            : {}),
        },
      };
    });
    return Boolean(committed);
  }

  /** Research (the owner 2027-01-01, as in Kenshi): one of the party works out found notes at a study desk in a
   *  settlement. It takes hours by the recipe's level, the researcher learns Research by it, and from then on the
   *  whole company knows the recipe. Notes more than three levels past the researcher are too advanced yet. */
  async function overworldResearch(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body: { recipe: string; by?: string },
  ) {
    const { here, walk, at: stoodAt, out } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const place = here ? world.world.places.find((each) => each.id === here) : undefined;
    const stood = walk?.at ?? stoodAt ?? place?.at;
    if (!stood)
      return new GameRouteRefusal(400, { error: "Couldn't find the party on the map. Reload the game and try again." });
    const town = out
      ? undefined
      : world.world.places.find(
          (each) =>
            each.rank !== undefined && Math.hypot(each.at.x - stood.x, each.at.y - stood.y) <= worldPlaceReach(each),
        );
    if (!town) return new GameRouteRefusal(409, { error: "Research needs a study desk in a settlement." });
    const recipe = (await overworldRecipes(chatId, meta, world)).find((each) => each.id === body.recipe);
    if (!recipe) return new GameRouteRefusal(404, { error: "No such recipe." });
    const workers = await overworldWorkers(chatId, meta);
    const crew = { player: await gameHomePlayerName(db, chatId), magic: worldHasMagic(world.kit) };
    let refused: string | null = null;
    let line = "";
    let clock: GameTime | null = null;
    let minutes = 0;
    let levelUp: OverworldLevelUp = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const researched = worldRecipesResearched(current);
      if (researched.includes(recipe.id) || !recipe.source) {
        refused = `The company already knows how to make ${recipe.output.item}.`;
        return { stacks, journal: [], value: null };
      }
      if (
        !worldRecipePlans(
          [recipe],
          stacks.map((stack) => stack.name),
          researched,
        ).length
      ) {
        refused = `The party has no notes for ${recipe.output.item} to research.`;
        return { stacks, journal: [], value: null };
      }
      const probe = overworldLabour(current, workers, { skill: "research", difficulty: 1 }, crew, body.by);
      const work = worldResearchWork(recipe, probe.level, probe.perks.time);
      if (work.tooHard) {
        refused = `${probe.who} can't make sense of the notes for ${recipe.output.item} yet: it needs Research level ${work.difficulty - WORLD_RESEARCH_AHEAD}.`;
        return { stacks, journal: [], value: null };
      }
      const labour = overworldLabour(
        current,
        workers,
        { skill: "research", difficulty: work.difficulty },
        crew,
        body.by,
      );
      minutes = work.minutes;
      const learnt = labour.learn(minutes);
      levelUp = learnt.up;
      line = `${labour.who} researched the notes for ${recipe.output.item} at a study desk in ${town.name} (${Math.round((minutes / 60) * 10) / 10} h): the company can now make it`;
      clock = addMinutes((current.gameTime as GameTime) ?? createInitialTime(), minutes);
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks,
        journal: [],
        value: null,
        metadata: {
          gameRecipesResearched: [...researched, recipe.id],
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameTime: clock,
          gameActsPending: {
            lines: [...pending.lines, line, ...learnt.lines].slice(-60),
            ...(pending.notable ? { notable: true } : {}),
          },
          ...learnt.metadata,
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const time = clock as GameTime | null;
    if (!time) return new GameRouteRefusal(500, { error: "Nothing was done." });
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
    await passGameInventoryTime(db, chatId, minutes);
    // worked in a settlement, where the party's own food is not used
    const supplied = await overworldUseSupplies(chatId, meta, world, { awayMinutes: 0 });
    return {
      line,
      recipe: recipe.id,
      ...(levelUp ? { levelUp: levelUp as OverworldLevelUp } : {}),
      time,
      formatted: formatGameTime(time),
      inventory: committed.stacks,
      supplies: supplied?.lines ?? [],
    };
  }

  async function overworldWork(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const { here, walk, at: stoodAt } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const shift = here ? worldTownWork(world, here, day) : null;
    if (!shift) return new GameRouteRefusal(409, { error: "Nobody is hiring here." });
    const town = world.world.places.find((place) => place.id === shift.town)!;
    const stood = walk?.at ?? stoodAt ?? town.at;
    if (Math.hypot(stood.x - town.at.x, stood.y - town.at.y) > worldPlaceReach(town))
      return new GameRouteRefusal(409, { error: `Go to ${town.name} to work this shift.` });
    const clock = (meta.gameTime as GameTime) ?? createInitialTime();
    if (clock.hour < 6 || clock.hour >= 17)
      return new GameRouteRefusal(409, { error: "Nobody takes on hands at this hour; come back in the morning." }); // loop panel r2: a shift across midnight let a second one start at once
    const money = await gameHomeMoney(db, chatId);
    // the whole party works the shift, so each member earns a wage (loop panel r3: one wage fed a party of two and no more)
    const hands = await overworldMembers(chatId, meta);
    const earned = money
      ? Math.max(1, Math.round((await overworldDayFood(chatId, meta, world, money.everyday)) * shift.rate * hands))
      : 0;
    const said = money && earned ? worldHomeSaid(earned, money.family) : undefined;
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    const minutes = shift.hours * 60;
    // a business of the company's own here: the party works the shift there (plan step 7, 2027-01-01): the takings go into
    // its till, the town thinks a little better of it, and whoever works it learns the trade
    const ownHouse = companyBusinessHere(companyFromMetadata(meta), shift.town);
    const ownName = ownHouse ? ownHouse.tradeName || companyThe(ownHouse.words) : "";
    const workers = ownHouse ? await overworldWorkers(chatId, meta) : [];
    const line = ownHouse
      ? `worked ${shift.hours} hours at their own ${ownName} in ${town.name}${said ? `; the takings, ${said}, went into its till` : ""}`
      : `worked ${shift.hours} hours in ${town.name} (${shift.label.toLowerCase()})${said ? ` for ${said}` : ""}`;
    let refused: string | null = null;
    let time: GameTime | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const done = (current.gameJobsDone as string[] | undefined) ?? [];
      if (done.includes(shift.id)) {
        refused = "The party has already worked a shift here today.";
        return { stacks, journal: [], value: null };
      }
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
      let ownMeta: Record<string, unknown> = {};
      if (ownHouse) {
        const company = companyFromMetadata(current);
        const house = companyBusinessHere(company, shift.town);
        if (house) {
          if (earned > 0) companyStash(company, shift.town).money += earned;
          house.standing = Math.min(100, (house.standing ?? 30) + 1);
          let skills = gameLifeSkillBook(current);
          for (const name of workers)
            skills = gameLifeSkillPractise(skills, name, {
              skill: "trading",
              minutes,
              difficulty: Math.min(10, 1 + 2 * (town.rank ?? 0)),
              beside: workers,
            }).book;
          ownMeta = { gameCompany: company, gameLifeSkills: skills };
        }
      }
      if (money && earned > 0 && !ownHouse) {
        let rest = earned;
        for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
          const count = Math.floor(rest / coin.value);
          if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
          rest -= count * coin.value;
        }
      }
      const outcome = ops.length
        ? applyGameInventoryOps(stacks, ops, undefined, book, rollDieSecurely)
        : { stacks, journal: [] as ReturnType<typeof applyGameInventoryOps>["journal"] };
      time = addMinutes((current.gameTime as GameTime) ?? createInitialTime(), minutes);
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: money ? gameHomeGatherCoins(outcome.stacks, money) : outcome.stacks,
        journal: outcome.journal,
        value: null,
        metadata: {
          gameTime: time,
          ...ownMeta,
          gameJobsDone: [...done, shift.id].slice(-200),
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: {
            lines: [...pending.lines, line].slice(-60),
            ...(pending.notable ? { notable: true } : {}),
          },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    if (time)
      await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
        time: formatGameTime(time),
      });
    await passGameInventoryTime(db, chatId, minutes);
    // Supplies: a shift is worked in a settlement, where the party's own food is not used.
    const supplied = await overworldUseSupplies(chatId, meta, world, { awayMinutes: 0 });
    return {
      line,
      inventory: committed.stacks,
      formatted: time ? formatGameTime(time) : undefined,
      supplies: supplied?.lines ?? [],
    };
  }

  async function overworldBuy(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body: { item: string; count: number },
  ) {
    const shop = await overworldSupplyShop(chatId, meta, world);
    if (!shop) return new GameRouteRefusal(409, { error: "Supplies can only be bought in a settlement." });
    const good = shop.goods.find((each) => each.name.toLowerCase() === body.item.toLowerCase());
    if (!good) return new GameRouteRefusal(404, { error: `${shop.town.name} does not sell that.` });
    if (good.supply === "vehicle" || good.supply === "recipe") body = { ...body, count: 1 }; // one at a time
    const owed = good.price * body.count;
    const said = worldHomeSaid(owed, shop.money.family);
    const rules = await loadGameInventoryItemBook(db, { chatId }, "player");
    let refused: string | null = null;
    let line = `bought ${body.count} × ${good.name} in ${shop.town.name} for ${said}`;
    // Bought while short of it (loop panel r2: chips stayed amber after a restock): the shortage ends now, and food
    // is eaten at once, a meal for each member, which is what ends starving.
    const supplies = await overworldSupplyList(chatId, meta, world);
    const supply = supplies.find((each) => each.id === good.supply);
    const food = supply && overworldFoodShort(supplies, { short: { [supply.id]: 1 } }) > 0 ? supply : undefined;
    const members = await overworldMembers(chatId, meta);
    let fed = false;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const paid = gameHomePay(stacks, shop.money, owed);
      if (!paid.ok) {
        refused = `That costs ${said}; the party cannot pay it.`;
        return { stacks, journal: [], value: null };
      }
      const state = worldSupplyState(current.gameSupplies);
      const wasShort = supply ? (state.short[supply.id] ?? 0) > 0 : false;
      const meal = food && wasShort ? Math.min(body.count, food.count * members) : 0;
      // a vehicle comes with its first upkeep in the tank (loop panel r3: a bought car or airplane stood still
      // until fuel was bought, and nothing said so)
      const tank =
        good.supply === "vehicle"
          ? supplies.find((each) => each.per === "vehicle" && worldSupplyFeeds(each, good.name))
          : undefined;
      const added = applyGameInventoryOps(
        paid.stacks,
        [
          { op: "add" as const, name: good.name, count: body.count, log: true },
          ...(tank
            ? [
                {
                  op: "add" as const,
                  name: tank.names.at(-1)!,
                  count: Math.max(1, tank.start || tank.count * 3),
                  log: true,
                },
              ]
            : []),
          ...(meal > 0 ? [{ op: "take" as const, name: good.name, count: meal, as: "used" as const }] : []),
        ],
        undefined,
        rules,
        rollDieSecurely,
      );
      if (wasShort && supply && (!food || meal >= food.count * members)) {
        delete state.short[supply.id];
        fed = Boolean(food);
      }
      if (meal > 0) line += `; the party ate ${meal} at once`;
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: added.stacks,
        journal: [
          ...paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
          ...paid.change.map((each) => ({ item: each.name, action: "acquired" as const, quantity: each.count })),
          ...added.journal,
        ],
        value: null,
        metadata: {
          ...(supply ? { gameSupplies: state } : {}),
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: {
            lines: [...pending.lines, line].slice(-60),
            ...(pending.notable ? { notable: true } : {}),
          },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    if (fed) {
      const back = await starveGameRulesetParty(db, chatId, { fed: true });
      if (back.length) {
        await createChatsStorage(db).patchMetadata(chatId, (fresh) => {
          const pending = (fresh.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
          return { gameActsPending: { lines: [...pending.lines, ...back].slice(-60), notable: true } };
        });
        line = [line, ...back].join("; ");
      }
    }
    return {
      line,
      inventory: committed.stacks,
      formatted: formatGameTime((meta.gameTime as GameTime) ?? createInitialTime()),
    };
  }
  const clockOf = (meta: Record<string, unknown>) =>
    gameTimeMinutes((meta.gameTime as GameTime | undefined) ?? createInitialTime());

  /** Online shopping where the party stands: the whole catalogue at any hour, and the parcels on their way or come.
   *  Null in a setting without it, and away from a settlement. */
  async function overworldOnlineShop(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    // (a world of only its maker's own, such as a ship between the stars, has no deliveries nobody wrote)
    const minutes = world.edits?.onlyMade ? null : worldOnlineDelivery(world.kit);
    const shop = minutes === null ? null : await overworldSupplyShop(chatId, meta, world, true);
    if (minutes === null || !shop) return null;
    // the ride costs what an everyday good does, whatever is in the parcel
    return { ...shop, minutes, fee: Math.max(1, Math.round(shop.money.everyday)) };
  }

  async function overworldOrder(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body: { item: string; count: number },
  ) {
    const shop = await overworldOnlineShop(chatId, meta, world);
    if (!shop) return new GameRouteRefusal(409, { error: "Online ordering isn't available here." });
    const good = shop.goods.find((each) => each.name.toLowerCase() === body.item.toLowerCase());
    if (!good) return new GameRouteRefusal(404, { error: "Nobody sells that online." });
    const owed = good.price * body.count + shop.fee;
    const said = worldHomeSaid(owed, shop.money.family);
    const line = `ordered ${body.count} × ${good.name} online for ${said}, to be picked up in ${shop.town.name} in about ${Math.round(shop.minutes / 60)} h`;
    let refused: string | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const orders = worldShopOrdersFromMetadata(current);
      const paid = gameHomePay(stacks, shop.money, owed);
      if (!paid.ok || orders.length >= WORLD_SHOP_ORDERS_MOST) {
        refused = paid.ok
          ? "Too many parcels are waiting; pick some up first."
          : `That costs ${said} with delivery; the party cannot pay it.`;
        return { stacks, journal: [], value: null };
      }
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: paid.stacks,
        journal: [
          ...paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
          ...paid.change.map((each) => ({ item: each.name, action: "acquired" as const, quantity: each.count })),
        ],
        value: null,
        metadata: {
          gameShopOrders: [
            ...orders,
            {
              id: newId(),
              town: shop.town.id,
              item: good.name,
              count: body.count,
              due: clockOf(current) + shop.minutes,
            },
          ],
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return {
      line,
      inventory: committed.stacks,
      formatted: formatGameTime((meta.gameTime as GameTime) ?? createInitialTime()),
    };
  }

  /** The parcels that have come to the settlement the party is in, all at once. A party short of what is in them has it
   *  from them, as from a shop. */
  async function overworldCollect(chatId: string, meta: Record<string, unknown>, world: GameWorld) {
    const shop = await overworldOnlineShop(chatId, meta, world);
    if (!shop) return new GameRouteRefusal(409, { error: "No parcel is waiting for the party here." });
    const rules = await loadGameInventoryItemBook(db, { chatId }, "player");
    const supplies = await overworldSupplyList(chatId, meta, world);
    const members = await overworldMembers(chatId, meta);
    let line = "";
    let fed = false;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const orders = worldShopOrdersFromMetadata(current);
      const come = orders.filter((order) => order.town === shop.town.id && order.due <= clockOf(current));
      if (!come.length) return { stacks, journal: [], value: null };
      const state = worldSupplyState(current.gameSupplies);
      const meals: Array<{ op: "take"; name: string; count: number; as: "used" }> = [];
      for (const supply of supplies) {
        if (!((state.short[supply.id] ?? 0) > 0)) continue;
        const parcel = come.find((order) =>
          supply.names.some((name) => name.toLowerCase() === order.item.toLowerCase()),
        );
        const isFood = overworldFoodShort(supplies, { short: { [supply.id]: 1 } }) > 0;
        const need = isFood ? supply.count * members : 0;
        if (!parcel || parcel.count < need) continue;
        if (need) meals.push({ op: "take", name: parcel.item, count: need, as: "used" });
        delete state.short[supply.id];
        fed ||= isFood;
      }
      const added = applyGameInventoryOps(
        stacks,
        [...come.map((order) => ({ op: "add" as const, name: order.item, count: order.count, log: true })), ...meals],
        undefined,
        rules,
        rollDieSecurely,
      );
      line = `picked up ${come.map((order) => `${order.count} × ${order.item}`).join(", ")}, ordered online, in ${shop.town.name}`;
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: added.stacks,
        journal: added.journal,
        value: null,
        metadata: {
          gameSupplies: state,
          gameShopOrders: orders.filter((order) => !come.includes(order)),
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (!line) return new GameRouteRefusal(409, { error: "No parcel is waiting for the party here." });
    const back = fed ? await starveGameRulesetParty(db, chatId, { fed: true }) : [];
    if (back.length)
      await createChatsStorage(db).patchMetadata(chatId, (fresh) => {
        const pending = (fresh.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
        return { gameActsPending: { lines: [...pending.lines, ...back].slice(-60), notable: true } };
      });
    return {
      line: [line, ...back].join("; "),
      inventory: committed.stacks,
      formatted: formatGameTime((meta.gameTime as GameTime) ?? createInitialTime()),
    };
  }

  /** The shops' counter where the party stands: what they give for each kind of goods it carries, and how many pieces
   *  they still take today. As many as a shop of the party's own would sell in a day (companySellPieces). */
  async function overworldShopCounter(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    shop?: Awaited<ReturnType<typeof overworldSupplyShop>>,
  ) {
    const open = shop ?? (await overworldSupplyShop(chatId, meta, world));
    if (!open) return null;
    const { town, money } = open;
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const recipes = await overworldRecipes(chatId, meta, world);
    const { dayFood, dearth } = open;
    const names = await overworldWorkers(chatId, meta);
    const worths = worldShopWorth(
      world,
      recipes,
      dayFood,
      await overworldLootPrices(chatId, meta, world),
      normalizeGameInventoryStacks(meta.gameInventory).map((stack) => stack.name),
    );
    // what is dear on the shelves is paid for better over the counter too
    if (dearth) for (const [name, worth] of worths) worths.set(name, worth * worldDearthTimes(dearth, name));
    const taste = worldTownTaste(world, town.id, day, recipes);
    const read = (stacks: readonly GameInventoryStack[], current: Record<string, unknown>) => {
      const trade = Math.max(
        1,
        ...names.map((name) => gameLifeSkillLevel(gameLifeSkillsOf(gameLifeSkillBook(current), name).trading)),
      );
      const sold = worldShopSoldFromMetadata(current)[town.id];
      const left = Math.max(0, companySellPieces(town.rank ?? 0, trade) - (sold?.day === day ? sold.count : 0));
      const market = worldMarketFromMetadata(current);
      const spot = { id: town.id, rank: town.rank ?? 0 };
      return {
        left,
        market,
        offers: worldShopOffers({ stacks, worths, taste, market, town: spot, day, trade, dayFood, left }),
      };
    };
    return { town, money, day, names, read, ...read(normalizeGameInventoryStacks(meta.gameInventory), meta) };
  }

  /** Goods sold over a settlement's counter, at the prices the story and the party's own shops get. */
  async function overworldSell(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    body: { goods: string; count: number },
  ) {
    const counter = await overworldShopCounter(chatId, meta, world);
    if (!counter) return new GameRouteRefusal(409, { error: "Goods can only be sold in a settlement." });
    const { town, money, day, names } = counter;
    const crew = { player: await gameHomePlayerName(db, chatId), magic: worldHasMagic(world.kit) };
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    let refused: string | null = null;
    let line = "";
    let levelUp: OverworldLevelUp = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const no = (why: string) => {
        refused = why;
        return { stacks, journal: [], value: null };
      };
      const now = counter.read(stacks, current);
      const offer = now.offers.find((each) => each.kind === body.goods);
      if (!offer) return no(`The shops in ${town.name} don't buy that item.`);
      if (body.count > offer.held) return no(`The party has only ${offer.held} of those.`);
      if (body.count > now.left)
        return no(
          now.left
            ? `The shops in ${town.name} will buy ${now.left} more pieces today.`
            : `The shops in ${town.name} won't buy anything more from the party today.`,
        );
      const earned = offer.prices[body.count - 1] ?? 0;
      if (earned < 1) return no("So few are not worth a coin; sell more of them together.");
      const label = `${offer.quality ? `${offer.quality} ` : ""}${offer.item}`;
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [
        { op: "take", name: offer.item, count: body.count, as: "sold", kind: offer.kind },
      ];
      let rest = earned;
      for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
        const count = Math.floor(rest / coin.value);
        if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
        rest -= count * coin.value;
      }
      const outcome = applyGameInventoryOps(stacks, ops, undefined, book, rollDieSecurely);
      if (outcome.results.some((result) => !result.ok)) return no(`The ${label} could not be sold.`);
      line = `sold ${body.count} × ${label} in ${town.name} for ${worldHomeSaid(earned, money.family)}`;
      // whoever trades best does the talking and learns by it, a little for each piece; a bigger town is harder
      // dealing, and so is selling fine or masterwork goods (2027-01-01: a modern map's towns alone left trading
      // short of level 10)
      const fineness = offer.quality === "masterwork" ? 4 : offer.quality === "fine" ? 2 : 0;
      const labour = overworldLabour(
        current,
        names,
        { skill: "trading", difficulty: Math.min(10, 1 + 2 * (town.rank ?? 0) + fineness) },
        crew,
      );
      const learnt = labour.learn(body.count * 3);
      levelUp = learnt.up;
      const sold = worldShopSoldFromMetadata(current);
      const today = sold[town.id]?.day === day ? sold[town.id]!.count : 0;
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: gameHomeGatherCoins(outcome.stacks, money),
        journal: outcome.journal,
        value: null,
        metadata: {
          ...learnt.metadata,
          gameMarket: worldMarketAfterSale(now.market, {
            townId: town.id,
            item: offer.item,
            count: body.count,
            day,
            rank: town.rank ?? 0,
          }),
          gameShopSold: { ...sold, [town.id]: { day, count: today + body.count } },
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: {
            lines: [...pending.lines, line, ...learnt.lines].slice(-60),
            ...(pending.notable ? { notable: true } : {}),
          },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return {
      line,
      ...(levelUp ? { levelUp } : {}),
      inventory: committed.stacks,
      formatted: formatGameTime((meta.gameTime as GameTime) ?? createInitialTime()),
    };
  }
  const readTown = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const found = world ? await townOf(chatId, meta, world) : null;
    if (!world || !found) return { town: null };
    const id = found.town.settlementId;
    // a giant city is walked a district at a time: the one the party went to last, else where it is entered
    const districtKey = worldTownDistrictNow(world, id, meta);
    const districts = districtKey ? worldTownDistricts(world, id).list : [];
    // a giant city's groups each hold out in one of its districts (survivors.ts)
    const crewHere = (what: string) =>
      !districtKey ||
      worldCrewDistrictOf(
        what,
        districts.map((each) => each.key),
      ) === districtKey;
    const kept = worldTownHd2dKeptFromMetadata(meta).find(
      (each) => each.settlementId === id && (each.district ?? "") === districtKey,
    );
    const spec = worldTownHd2d(world)
      ? (kept?.spec ?? worldTownHd2dSpec(world, id, undefined, districtKey || undefined))
      : null;
    const settlement = world.world.places.find((place) => place.id === id);
    const prosperity = found.present.prosperity[id] ?? settlement?.prosperity ?? "modest";
    const hd2d = spec
      ? {
          spec,
          kept: !!kept,
          chron: worldTownHd2dChronicle(worldTownChronicle(world, id, found.present), prosperity),
          ...(districtKey ? { district: districtKey, districts } : {}),
          // after the fall: the survivor groups holding this settlement now draw its walled compounds (fork, 2027-01-02)
          ...(found.present.crews?.some((crew) => crew.placeId === id)
            ? {
                crews: found.present.crews
                  .filter((crew) => crew.placeId === id && crewHere(crew.id))
                  .sort((a, b) => b.size - a.size)
                  .map(({ name, temper, size, hold, leader, members, taken, told }) => ({
                    name,
                    temper,
                    size,
                    hold,
                    leader,
                    ...(members?.length ? { members: members.slice(0, 2) } : {}),
                    // the role the lore hints at for each named person ("scientist of Haven"), from people.ts
                    ...(() => {
                      const roles = Object.fromEntries(
                        [leader, ...(members ?? []).slice(0, 2)].flatMap((who) => {
                          const role = who ? worldToldPersonNamed(world, who)?.role : undefined;
                          return who && role ? [[who, role]] : [];
                        }),
                      );
                      return Object.keys(roles).length ? { roles } : {};
                    })(),
                    ...(taken?.length ? { taken } : {}),
                    ...(told ? { told } : {}),
                  })),
              }
            : {}),
          ...(found.present.crewEmpty?.[id]?.some(crewHere)
            ? { emptyHolds: found.present.crewEmpty[id]!.filter(crewHere) }
            : {}),
        }
      : null;
    const homes = (found.present.homes ?? []).filter((home) => home.placeId === id);
    // The company's carts standing here, drawn on the 3D town's square.
    const carts = companyCartsHere(companyFromMetadata(meta), id).filter((cart) => !cart.trip).length;
    // Where the story waits for the party in its streets.
    const story = gameStoryFromMetadata(meta, world);
    const spotsNow = async (story: StoryScript) => {
      const replies = await gameRepliesBefore(db, chatId);
      const state = storyState(story, readStoryLedger(replies.all));
      const present = worldPresent(world, replies.ledger);
      const party = storyPartyOf(
        world,
        story,
        storyPartyNames(meta),
        gamePartySize(meta, await gameNoncombatants(db, chatId, meta)),
        {
          ...storyWorldFacts(meta, present),
          season: storySeasonAt(story, state.seasons, world, id, present.day).season,
        },
      );
      return storyTownSpots(story, world, state, id, party);
    };
    const storySpots = story?.events.some((event) => event.when.on === "step" && event.when.place === id)
      ? await spotsNow(story)
      : [];
    return { town: { ...found.town, at: found.at, visit: found.visit, hd2d, homes, carts, storySpots } };
  };
  const readHomes = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!world) return { homes: [] };
    const { present } = await overworldPlace(chatId, meta, world);
    return {
      homes: (present.homes ?? []).map((home) => ({
        ...home,
        place: world.world.places.find((place) => place.id === home.placeId)?.name ?? "",
      })),
    };
  };
  const readTownInterior = async (chatId: string, building: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const found = world ? await townOf(chatId, meta, world) : null;
    if (!world || !found) return new GameRouteRefusal(400, { error: "The party is not in a town." });
    const interior = worldInterior(world, found.town, building);
    return interior ? { interior } : new GameRouteRefusal(404, { error: "No such building in this town." });
  };
  const askHome = async (chatId: string, rawBody: unknown) => {
    try {
      const { quote, owned, meta } = await homeQuote(chatId, rawBody);
      return { ...quote, owned, party: await homeParty(chatId, meta) };
    } catch (error) {
      const status = (error as { statusCode?: number }).statusCode;
      if (status) return new GameRouteRefusal(status, { error: (error as Error).message });
      throw error;
    }
  };
  const buyHome = async (chatId: string, body: z.infer<typeof buyHomeSchema>) => {
    let read: Awaited<ReturnType<typeof homeQuote>>;
    try {
      const { how: _how, words: _words, owners: _owners, ...ask } = body as Record<string, unknown>;
      read = await homeQuote(chatId, ask);
    } catch (error) {
      const status = (error as { statusCode?: number }).statusCode;
      if (status) return new GameRouteRefusal(status, { error: (error as Error).message });
      throw error;
    }
    const { asked, money, settlement, owned, quote } = read;
    if (owned) return new GameRouteRefusal(409, { error: "The party already has this house." });
    if (!settlement) return new GameRouteRefusal(400, { error: "The party is not in a town." });
    const party = await homeParty(chatId, read.meta);
    const owners = body.owners?.length
      ? party.filter((name) => body.owners!.some((each) => each.toLowerCase() === name.toLowerCase()))
      : [party[0]!];
    if (!owners.length) return new GameRouteRefusal(400, { error: "Nobody in the party has those names." });
    const owner = owners.join(" and ");
    const owed = body.how === "bought" ? quote.price : quote.rent;
    const said = body.how === "bought" ? quote.priceSaid : quote.rentSaid;
    const tag = worldHomeTag({
      words: body.words,
      place: settlement.name,
      owners,
      how: body.how,
      price: said,
      status: worldHomeStatusOf(asked.house.dist),
      key: asked.key,
      // What the house is like reaches the Game Master only with a buy or a rent, never with a visit.
      note: worldHomeHouseWords(asked.house, asked.empty),
    });
    const committed = await commitGameInventoryChange<{ ok: boolean; reason: string }>(
      db,
      chatId,
      (stacks, metadata) => {
        const pending = worldHomesPendingFromMetadata(metadata);
        if (
          pending.some((each) => each.includes(` house="${asked.key}"`)) ||
          pending.length >= WORLD_HOMES_PENDING_MAX
        ) {
          return { stacks, journal: [], value: { ok: false, reason: "pending" } };
        }
        const paid = gameHomePay(stacks, money, owed);
        if (!paid.ok) return { stacks, journal: [], value: { ok: false, reason: paid.reason } };
        return {
          stacks: paid.stacks,
          journal: [
            ...paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
            ...paid.change.map((each) => ({ item: each.name, action: "acquired" as const, quantity: each.count })),
          ],
          events: [
            {
              title: body.how === "bought" ? "Bought a house" : "Rented a house",
              content: `${owner} ${body.how === "bought" ? "bought" : "rents"} ${body.words} in ${settlement.name} for ${said}${body.how === "rented" ? " a month" : ""}.`,
            },
          ],
          metadata: { gameHomesPending: [...pending, tag] },
          value: { ok: true, reason: "" },
        };
      },
    );
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (!committed.value.ok) {
      return new GameRouteRefusal(committed.value.reason === "cannot-afford" ? 402 : 409, {
        error:
          committed.value.reason === "cannot-afford"
            ? `The party cannot afford ${said}.`
            : "Another home is waiting to be told; play a turn first.",
      });
    }
    return { ok: true, how: body.how, said, owner, key: asked.key, tag };
  };
  const endHome = async (chatId: string, body: z.infer<typeof endHomeSchema>) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const found = world ? await townOf(chatId, meta, world) : null;
    if (!world || !found) return new GameRouteRefusal(400, { error: "The party is not in a town." });
    const id = found.town.settlementId;
    const home = (found.present.homes ?? []).find(
      (each) => each.placeId === id && each.words.toLowerCase() === body.home.toLowerCase(),
    );
    const settlement = world.world.places.find((place) => place.id === id);
    if (!home || !settlement) return new GameRouteRefusal(400, { error: "The party has no such home here." });
    if (body.how === "left" && !worldHomeIsTenancy(home))
      return new GameRouteRefusal(400, { error: "Only a rented home can be given up." });
    if (body.how === "sold" && worldHomeIsTenancy(home))
      return new GameRouteRefusal(400, { error: "A rented home is not theirs to sell." });
    let earned = 0;
    let money: Awaited<ReturnType<typeof gameHomeMoney>> = null;
    if (body.how === "sold") {
      money = await gameHomeMoney(db, chatId);
      if (!money) return new GameRouteRefusal(400, { error: "This game has no money to sell a house for." });
      const prosperity = found.present.prosperity[id] ?? settlement.prosperity ?? "modest";
      const worth = body.house
        ? worldHomeAsk(body.house, prosperity, money.everyday).price
        : home.priceWords
          ? (gameHomeWorth(home.priceWords, money) ?? home.price)
          : home.price;
      if (worth === undefined) return new GameRouteRefusal(400, { error: "Ask the Game Master to sell this house." });
      earned = Math.round(worth * 0.8);
    }
    const said = money && earned ? worldHomeSaid(earned, money.family) : undefined;
    if (body.ask) return { ok: true, how: body.how, ...(said ? { said } : {}) };
    const tag = worldHomeTag({
      words: home.words,
      place: settlement.name,
      owners: home.owners,
      how: body.how,
      ...(said ? { price: said } : {}),
      ...(home.key ? { key: home.key } : {}),
    });
    const storeKey = worldHomeStoreKey(home);
    const book = earned > 0 ? await loadGameInventoryItemBook(db, { chatId }, "game-master") : undefined;
    const committed = await commitGameInventoryChange<boolean>(db, chatId, (stacks, metadata) => {
      const pending = worldHomesPendingFromMetadata(metadata);
      if (pending.length >= WORLD_HOMES_PENDING_MAX) return { stacks, journal: [], value: false };
      const stores = worldHomeStoresFromMetadata(metadata);
      let next = [...stacks];
      const journal: Array<{ item: string; action: "acquired"; quantity: number }> = [];
      // With the company's last property here gone, what the place's shared store holds comes along too.
      const company = companyFromMetadata(metadata);
      const stash = company.stashes[id];
      const last =
        !companyCartsHere(company, id).length &&
        !companyBuildingsHere(company, id).some((b) => companyBuildingId(b) !== storeKey);
      const carriedOut = last && stash?.items.length ? stash.items : [];
      if (carriedOut.length) company.stashes[id] = { ...stash!, items: [] };
      for (const kept of [...(stores[storeKey] ?? []), ...carriedOut]) {
        const back = { ...(kept as unknown as GameInventoryStack), id: newGameInventoryStackId(next) };
        delete back.holder;
        next.push(back);
        journal.push({ item: kept.name, action: "acquired", quantity: kept.quantity });
      }
      if (money && earned > 0) {
        let rest = earned;
        const ops = [];
        for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
          const count = Math.floor(rest / coin.value);
          if (count > 0) ops.push({ op: "add" as const, name: coin.name, item: coin.item, count, log: true });
          rest -= count * coin.value;
        }
        const added = applyGameInventoryOps(next, ops, undefined, book);
        if (added.results.some((result) => !result.ok)) return { stacks, journal: [], value: false };
        next = gameHomeGatherCoins(added.stacks, money);
        journal.push(...added.journal.filter((each): each is (typeof journal)[number] => each.action === "acquired"));
      }
      const { [storeKey]: _gone, ...otherStores } = stores;
      return {
        stacks: next,
        journal,
        events: [
          {
            title: body.how === "sold" ? "Sold a house" : "Gave up a rented house",
            content:
              body.how === "sold"
                ? `${home.owners.join(" and ")} sold ${home.words} in ${settlement.name} for ${said}.`
                : `${home.owners.join(" and ")} gave up ${home.words} in ${settlement.name}.`,
          },
        ],
        metadata: {
          gameHomesPending: [...pending, tag],
          gameHomeStores: otherStores,
          ...(carriedOut.length ? { gameCompany: company } : {}),
        },
        value: true,
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (!committed.value)
      return new GameRouteRefusal(409, { error: "Too many home changes are waiting; play a turn first." });
    return { ok: true, how: body.how, ...(said ? { said } : {}) };
  };
  const storeAtHome = async (chatId: string, { home: words, id, take }: z.infer<typeof storeAtHomeSchema>) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const found = world ? await townOf(chatId, meta, world) : null;
    if (!found) return new GameRouteRefusal(400, { error: "The party is not in a town." });
    const home = (found.present.homes ?? []).find(
      (each) => each.placeId === found.town.settlementId && each.words.toLowerCase() === words.toLowerCase(),
    );
    if (!home) return new GameRouteRefusal(400, { error: "The party has no such home here." });
    const key = worldHomeStoreKey(home);
    const committed = await commitGameInventoryChange<{ ok: boolean; reason: string }>(
      db,
      chatId,
      (stacks, metadata) => {
        const stores = worldHomeStoresFromMetadata(metadata);
        const kept = stores[key] ?? [];
        // A home the company knows shares one store with the company's other buildings in the settlement.
        const company = companyFromMetadata(metadata);
        const shared = companyBuildingsHere(company, home.placeId).some((b) => companyBuildingId(b) === key);
        const items = shared ? companyStash(company, home.placeId).items : [];
        if (take) {
          const stack = kept.find((each) => each.id === id) ?? items.find((each) => each.id === id);
          if (!stack) return { stacks, journal: [], value: { ok: false, reason: "missing" } };
          const back = { ...(stack as unknown as GameInventoryStack), id: newGameInventoryStackId(stacks) };
          delete back.holder;
          return {
            stacks: [...stacks, back],
            journal: [{ item: stack.name, action: "acquired" as const, quantity: stack.quantity }],
            metadata: kept.includes(stack as WorldHomeStores[string][number])
              ? { gameHomeStores: { ...stores, [key]: kept.filter((each) => each.id !== id) } }
              : {
                  gameCompany: {
                    ...company,
                    stashes: {
                      ...company.stashes,
                      [home.placeId]: {
                        ...companyStash(company, home.placeId),
                        items: items.filter((each) => each.id !== id),
                      },
                    },
                  },
                },
            value: { ok: true, reason: "" },
          };
        }
        const stack = stacks.find((each) => each.id === id && !each.holder);
        if (!stack) return { stacks, journal: [], value: { ok: false, reason: "missing" } };
        if (stack.equipped || stack.bound) return { stacks, journal: [], value: { ok: false, reason: "worn" } };
        if (shared) {
          const moved = companyConvoy(
            company,
            stacks,
            { placeId: home.placeId, stackId: id, count: stack.quantity, from: {}, to: { stash: true } },
            [undefined],
          );
          if (!moved.ok)
            return {
              stacks,
              journal: [],
              value: { ok: false, reason: moved.reason === "stash-full" ? "full" : moved.reason },
            };
          return {
            stacks: moved.stacks,
            journal: [{ item: stack.name, action: "removed" as const, quantity: stack.quantity }],
            metadata: { gameCompany: moved.company },
            value: { ok: true, reason: "" },
          };
        }
        if (kept.length >= WORLD_HOME_STORE_MAX) return { stacks, journal: [], value: { ok: false, reason: "full" } };
        const left = { ...stack } as GameInventoryStack & Record<string, unknown>;
        return {
          stacks: stacks.filter((each) => each.id !== id),
          journal: [{ item: stack.name, action: "removed" as const, quantity: stack.quantity }],
          metadata: { gameHomeStores: { ...stores, [key]: [...kept, left as WorldHomeStores[string][number]] } },
          value: { ok: true, reason: "" },
        };
      },
    );
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (!committed.value.ok) {
      return new GameRouteRefusal(409, {
        error:
          committed.value.reason === "worn"
            ? "Unequip this item first."
            : committed.value.reason === "full"
              ? "The house has no room for more items."
              : "That item isn't here.",
      });
    }
    return { ok: true };
  };
  const readHomeStore = async (chatId: string, { home: words }: z.infer<typeof readHomeStoreSchema>) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const found = world ? await townOf(chatId, meta, world) : null;
    const home = found?.present.homes?.find(
      (each) => each.placeId === found.town.settlementId && each.words.toLowerCase() === words.toLowerCase(),
    );
    if (!home) return new GameRouteRefusal(400, { error: "The party has no such home here." });
    const carried = gameHomeStacks(chat.metadata)
      .filter((each) => !each.holder && !each.equipped && !each.bound)
      .map((each) => ({ id: each.id, name: each.nickname ?? each.name, quantity: each.quantity }));
    const company = companyFromMetadata(meta);
    const shared = companyBuildingsHere(company, home.placeId).some(
      (b) => companyBuildingId(b) === worldHomeStoreKey(home),
    );
    const kept = [
      ...(worldHomeStoresFromMetadata(meta)[worldHomeStoreKey(home)] ?? []),
      ...(shared ? ((company.stashes[home.placeId]?.items ?? []) as unknown as WorldHomeStores[string]) : []),
    ].map((each) => ({
      id: each.id,
      name: (typeof each.nickname === "string" && each.nickname) || each.name,
      quantity: each.quantity,
    }));
    return { home, kept, carried };
  };
  const visitTown = async (chatId: string, { to, label, walked, rode, at }: z.infer<typeof visitTownSchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const held = await partyHeld(db, chatId);
    if (held) return held;
    const found = world ? await townOf(chatId, meta, world) : null;
    if (!found) return new GameRouteRefusal(400, { error: "The party is not in a town." });
    const spot = to === WORLD_TOWN_SPOT;
    if (spot && !label) return new GameRouteRefusal(400, { error: "A spot needs its words." });
    if (!spot && !worldTownDoor(found.town, to))
      return new GameRouteRefusal(400, { error: "No such place in this town." });
    const door = spot ? undefined : found.town.buildings.find((each) => each.id === to)?.placeId;
    if (world && door && world.edits?.sites?.some((site) => site.place === door && site.lock !== "open")) {
      const { locks } = await overworldPlace(chatId, meta, world);
      if (locks.has(door)) return new GameRouteRefusal(400, { error: "The party cannot enter that place yet." });
    }
    if (to === found.at && walked === undefined)
      return new GameRouteRefusal(400, { error: "The party is already there." });
    const path = walked === undefined ? (worldTownPath(found.town, found.at, to) ?? []) : [];
    const minutes =
      walked === undefined
        ? worldTownMinutes(found.town, found.at, to)
        : Math.max(1, Math.round(walked / WORLD_TOWN_HD2D_CELLS_PER_MINUTE)) + (rode?.minutes ?? 0);
    let visit: WorldTownVisit | undefined;
    let time: GameTime | undefined;
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      // A turn told the visit, another visit landed, or the party walked to another settlement, since the
      // town was read.
      if (
        (worldTownVisitFromMetadata(fresh)?.id ?? null) !== (found.pending?.id ?? null) ||
        (worldWalkFromMetadata(fresh)?.id ?? null) !== (worldWalkFromMetadata(meta)?.id ?? null)
      ) {
        throw Object.assign(new Error("The party has moved in the meantime. Try again."), { statusCode: 409 });
      }
      const past = [
        ...(found.visit?.past ?? []),
        ...(found.visit && ![WORLD_TOWN_SPOT, "square", to].includes(found.visit.to) ? [found.visit.to] : []),
      ].slice(-WORLD_TOWN_PAST_MAX);
      visit = {
        id: crypto.randomUUID(),
        settlementId: found.town.settlementId,
        to,
        minutes: (found.visit?.minutes ?? 0) + minutes,
        // The story's spots the party came to since the last turn told, for its step events.
        steps: [...(found.visit?.steps ?? []), ...(at ? [at] : [])].slice(-WORLD_WALK_STEPS_MAX),
        ...(past.length ? { past } : {}),
        ...(label ? { label } : {}),
        ...(spot && rode ? { rode } : {}),
      };
      time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), minutes);
      return {
        gameTownVisit: visit,
        // A spot is no door of the 2D town: the party is still where it last stood there.
        gameTownSpot: { settlementId: found.town.settlementId, at: spot ? found.at : to },
        gameTime: time,
      };
    });
    if (!updated || !visit || !time) return new GameRouteRefusal(404, { error: "Chat not found" });
    // Walking its streets, the party is in the town, wherever the last turn left it (Sonnet wuxia playtest, 2026-12-23:
    // back from a ruined landing upstream, the header said "Old Ferry Ruins" for a day in Wutong).
    const town = world!.world.places.find((place) => place.id === found.town.settlementId)?.name;
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
      time: formatGameTime(time),
      ...(town ? { location: town } : {}),
    });
    await passGameInventoryTime(db, chatId, minutes);
    const burned = await gameUnderTheSun(db, chatId, minutes);
    return {
      visit,
      at: to,
      path,
      minutes,
      time,
      formatted: formatGameTime(time),
      sun: burned,
    };
  };
  const saveTownHd2d = async (chatId: string, body: z.infer<typeof saveTownHd2dSchema>) => {
    const chats = createChatsStorage(db);
    const updated = await chats.patchMetadata(chatId, (fresh) => ({
      ...(body.spot
        ? { gameTownHd2dSpots: worldTownHd2dSpotsWith(worldTownHd2dSpotsFromMetadata(fresh), body.spot) }
        : {}),
      ...(body.brief ? { gameTownHd2dBrief: body.brief } : {}),
      // The town as first seen: kept once, never replaced.
      ...(body.kept
        ? { gameTownHd2dKept: worldTownHd2dKeptWith(worldTownHd2dKeptFromMetadata(fresh), body.kept) }
        : {}),
      ...(body.below ? { gameTownBelow: worldTownStreetsKeptWith(worldTownStreetsKept(fresh), body.below) } : {}),
      ...(body.district
        ? {
            gameTownDistricts: {
              ...worldTownDistrictsFromMetadata(fresh),
              [body.district.settlementId]: body.district.key,
            },
          }
        : {}),
    }));
    if (!updated) return new GameRouteRefusal(404, { error: "Chat not found" });
    return { ok: true };
  };
  /** What a night's rooms and a day's food cost where the party stands, for the Game Master: the map's own prices, so
   *  the story asks the same (Codex playtest 21: an innkeeper asked 100 for the rooms the map let for 8). */
  const overworldPricesLine = async (chatId: string, meta: Record<string, unknown>, world: GameWorld) => {
    const rooms = await overworldLodging(chatId, meta, world);
    if (!rooms?.money) return "";
    const food = await overworldDayFood(chatId, meta, world, rooms.money.everyday);
    const { here } = await overworldPlace(chatId, meta, world);
    const town = world.world.places.find((place) => place.id === here);
    const near = new Set(
      town
        ? worldGatherNodes(world)
            .filter((node) => Math.hypot(node.at.x - town.at.x, node.at.y - town.at.y) <= 8)
            .map((node) => node.item)
        : [],
    );
    const riches = town ? worldRichesLine(world, town.at, near) : "";
    const land = riches
      ? `The land round ${town!.name}: ${riches}. Keep to this when its mines, woods or fields come up.`
      : "";
    // wages and big buys on the game's own scale too (Sonnet company playtest, 2026-12-23: the story paid 12 copper
    // for a day's work and sold a hand-cart for 14 copper where the company's cart costs 16 gold)
    const said = (price: number) => worldHomeSaid(price, rooms.money!.family);
    const shift = town ? worldTownWork(world, town.id, ((meta.gameTime as GameTime) ?? createInitialTime()).day) : null;
    const wage = Math.max(1, Math.round(food * (shift?.rate ?? 1)));
    const everyday = rooms.money.everyday;
    const prices = `Prices here: a night's plain rooms for the whole party ${rooms.said}; a day's food for one ${said(food)}; a day's hired work (eight hours, once a day) pays one worker about ${said(wage)}; a guard hired for a day ${said(companyGuardAsk(everyday, 1))}; a cart or wagon ${said(companyCartAsk(everyday))}. When the story has them pay, earn or buy any of these, use these prices: whoever names one names exactly this figure. A wage counts only once it is tagged: in the very turn that tells a day's work done, pay it to each worker with an earn tag.`;
    // The story sold a train at three times the taxi's fare (Sonnet modern playtest, 2026-12-25).
    const lines = town ? worldTransportLines(world).filter((line) => line.offices.includes(town.id)) : [];
    const rides = lines.length
      ? `Rides from ${town!.name}, for the whole party: ${lines
          .map((line) => `${line.word} from ${said(worldTransportFare(line, 0, everyday))}`)
          .join(", ")}${lines.some((line) => line.id === "taxi") ? "; the dearer, the faster" : ", more by the day"}.`
      : "";
    // Property on the map's own list: a storefront the story sold came at a tenth of it (same playtest).
    const property = town
      ? `Property in ${town.name}, to buy or by the month: ${COMPANY_BUILDINGS.map((kind) => {
          const ask = companyPropertyAsk(kind, town.rank ?? 0, everyday);
          return `${kind} ${said(ask.price)} or ${said(ask.rent)}`;
        }).join(
          "; ",
        )}. A bargain may take something off, never more than half. The Engine takes the price from the party's purses when the property tag says how="bought" or how="rented" (for a rent, the first month), so add no pay tag for it; a tag refused means the deal did not happen.`
      : "";
    const lastReply = (await gameRepliesBefore(db, chatId)).all.at(-1);
    const untagged = [propertyToldOnly(lastReply) ? PROPERTY_TOLD_ONLY : "", buysNotMade(lastReply)]
      .filter(Boolean)
      .join(" ");
    // What the counters hold, or the story's chemist is out of what the chemist on the map sells (Sonnet modern
    // playtest, 2026-12-24: no painkillers in two shops).
    const shop = town ? await overworldSupplyShop(chatId, meta, world) : null;
    const shelves = (["remedy", "arms", "dress"] as const).flatMap((trade) => {
      const some = (shop?.goods ?? []).filter((good) => good.trade === trade).slice(0, 4);
      return some.length ? [some.map((good) => `${good.name} ${good.said}`).join(", ")] : [];
    });
    const stock = shelves.length
      ? `The shops of ${town!.name} have these in stock, among others: ${shelves.join("; ")}. A shop of that trade in the story has them too, unless the scene gives a reason.`
      : "";
    const orders = worldShopOrdersFromMetadata(meta).filter((order) => !town || order.town === town.id);
    const parcels = orders.length
      ? `Ordered online and paid for, to be picked up at the parcel lockers here: ${orders.map((order) => `${order.count} × ${order.item} (${order.due <= clockOf(meta) ? "ready now" : "still on its way"})`).join(", ")}.`
      : "";
    const below = town ? worldTownBelow(world, town.id) : null;
    const folk = below ? worldBelowFolk(world, below.settlementId) : null;
    return [
      prices,
      below ? worldTownBelowLine(below, town!.name) : "",
      worldDeepRoadsLine(world, town?.id),
      below && folk ? worldBelowFolkLine(folk, below, worldBelowFolkKnown(meta, folk)) : "",
      town ? worldHiddenHoldsLine(world, town.at) : "",
      parcels,
      rides,
      stock,
      property,
      untagged,
      land,
      await overworldMarketLine(chatId, meta, world, food, rooms.money.family),
    ]
      .filter(Boolean)
      .join(" ");
  };
  /** The world's day for the roads: its own count, and what the party has walked since the last reply. */
  const roadDay = (present: WorldPresent, walk: WorldWalk | null | undefined) => present.day + (walk?.days ?? 0);
  /** The traders beside the party on the road (roads.ts), for the Game Master. */
  const overworldRoadLine = async (chatId: string, meta: Record<string, unknown>, world: GameWorld) => {
    const { walk, at, present } = await overworldPlace(chatId, meta, world);
    const stood = walk?.at ?? at;
    if (!stood) return "";
    const day = roadDay(present, walk);
    const beside = worldCaravans(world, present, day)
      .map((each) => ({ each, far: Math.hypot(each.at.x - stood.x, each.at.y - stood.y) }))
      .sort((a, b) => a.far - b.far)[0];
    if (beside && beside.far <= CARAVAN_REACH) return worldCaravanLine(world, beside.each, day);
    // after the fall: a band of survivors on the road (survivors.ts)
    const band = worldCrewBands(world, present, day)
      .map((each) => ({ each, far: Math.hypot(each.at.x - stood.x, each.at.y - stood.y) }))
      .sort((a, b) => a.far - b.far)[0];
    return band && band.far <= CARAVAN_REACH ? worldCrewBandLine(world, band.each, day) : "";
  };
  /** What the settlement wants and has plenty of, and what its shops pay for the goods the party carries, so a sale
   *  told in the story asks the prices the map does (market.ts). */
  const overworldMarketLine = async (
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld,
    food: number,
    family: GameHomeMoney["family"],
  ) => {
    const { here, present } = await overworldPlace(chatId, meta, world);
    const town = world.world.places.find((place) => place.id === here);
    const day = ((meta.gameTime as GameTime) ?? createInitialTime()).day;
    const recipes = await overworldRecipes(chatId, meta, world);
    const taste = town ? worldTownTaste(world, town.id, day, recipes) : null;
    if (!town || !taste) return "";
    const worths = worldShopWorth(
      world,
      recipes,
      food,
      await overworldLootPrices(chatId, meta, world),
      normalizeGameInventoryStacks(meta.gameInventory).map((stack) => stack.name),
    );
    const dearth = worldTownDearth(world, present, town.id, day);
    if (dearth) for (const [name, worth] of worths) worths.set(name, worth * worldDearthTimes(dearth, name));
    const trade = Math.max(
      1,
      ...(await overworldWorkers(chatId, meta)).map((name) =>
        gameLifeSkillLevel(gameLifeSkillsOf(gameLifeSkillBook(meta), name).trading),
      ),
    );
    const market = worldMarketFromMetadata(meta);
    const asked = new Map<string, string>();
    for (const stack of normalizeGameInventoryStacks(meta.gameInventory)) {
      const worth = worths.get(stack.name);
      const label = `${stack.quality ? `${stack.quality} ` : ""}${stack.name}`;
      if (worth === undefined || asked.has(label) || asked.size >= 8) continue;
      const stock = worldMarketStock(market, town.id, stack.name, day, town.rank ?? 0);
      const pays = (count: number) =>
        food * worldMarketPays({ worth, item: stack.name, count, taste, stock, quality: stack.quality, trade });
      // Cheap goods by the ten: one ore at a fifth of a copper was said as a whole copper, and the story sold forty of
      // them at that, five times what the company's own shop got (Sonnet village company playtest, 2026-12-23).
      const lot = pays(1) < 3 ? 10 : 1;
      asked.set(
        label,
        `${lot > 1 ? `${lot} × ` : ""}${label} ${worldHomeSaid(Math.max(1, Math.round(pays(lot))), family)}`,
      );
    }
    return [
      dearth ? worldDearthLine(dearth).replace(/^- /u, "") : "",
      taste.wants.length ? `${town.name} is short of ${taste.wants.join(", ")} and pays well for it.` : "",
      taste.plenty.length ? `It has plenty of ${taste.plenty.join(", ")} and pays little for it.` : "",
      asked.size
        ? `Its shops pay: ${[...asked.values()].join("; ")}. Ask these prices when the party sells, a little less for each more of a kind, and take no more than ${companySellPieces(town.rank ?? 0, trade)} pieces from the party in a day.`
        : "",
    ]
      .filter(Boolean)
      .join(" ");
  };
  /** The days since the last look, for the companions (game-loyalty.ts): hunger wears on them, the unhappy warn and
   *  then leave, and the devoted open up. */
  const overworldCompanionDays = async (chat: NonNullable<StoredChatRecord>, world: GameWorld) => {
    const player = await gameHomePlayerName(db, chat.id);
    const memberIds = new Map<string, string>();
    const listed = parseGameJsonList(chat.characterIds);
    const before = parseMeta(chat.metadata);
    for (const id of getStoredPartyCharacterIds(before, (before.gameSetupConfig ?? {}) as GameSetupConfig, listed)) {
      const name = await gameRosterMemberName(db, before, id);
      if (name) memberIds.set(name.toLowerCase(), id);
    }
    const supplies = await overworldSupplyList(chat.id, before, world);
    await createChatsStorage(db).patchMetadataWithCharacterIds(
      chat.id,
      (current) => {
        const day = ((current.gameTime as GameTime) ?? createInitialTime()).day;
        const hungry = overworldFoodShort(supplies, worldSupplyState(current.gameSupplies)) > 0;
        const patch = loyaltyDayPatch(current, { day, player, hungry, memberIds, characterIds: listed });
        return patch ?? { metadata: {}, characterIds: listed };
      },
      { touchUpdatedAt: false },
    );
  };
  /** The provisions and the purse a party sets out with, given once; the chat's metadata after it. */
  const overworldSetOut = async (chatId: string, before: Record<string, unknown>, world: GameWorld) => {
    let meta = before;
    // Not before the game begins: a map looked at in setup would hand it out ahead of their own kits.
    if (meta.gameSessionStatus === "ready" || meta.gameSessionStatus === "setup") return meta;
    const again = async () => parseMeta((await createChatsStorage(db).getById(chatId))?.metadata);
    const state = worldSupplyState(meta.gameSupplies);
    const unfuelled = async () =>
      worldSupplyFirstFuel(
        await overworldSupplyList(chatId, meta, world),
        state,
        normalizeGameInventoryStacks(meta.gameInventory).map((stack) => stack.name),
      ).length > 0;
    if ((!state.started || (await unfuelled())) && (await overworldUseSupplies(chatId, meta, world, {})))
      meta = await again();
    if (!meta.gamePurseStarted && (await overworldStartingPurse(chatId, meta, world))) meta = await again();
    return meta;
  };
  /** Given before the opening is written, so the Game Master tells the purse the party really has (Sonnet company
   *  playtest, 2026-12-23: it opened on twenty-two silver, and the map then handed out four). */
  const startOverworld = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    const meta = parseMeta(chat?.metadata);
    const world = chat?.mode === "game" ? await loadGameWorld(db, chatId, meta) : null;
    if (world) await overworldSetOut(chatId, meta, world);
  };
  const readOverworld = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    let meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!world) return { overworld: null };
    meta = await overworldSetOut(chat.id, meta, world);
    if (
      meta.gameActiveState !== "combat" &&
      ((meta.gameTime as GameTime) ?? createInitialTime()).day !== meta.gameLoyaltyDay
    ) {
      await overworldCompanionDays(chat, world);
      meta = parseMeta((await createChatsStorage(db).getById(chat.id))?.metadata);
    }
    const { here, walk, at, told, present, locks, seasons, lights, weathers } = await overworldPlace(
      chatId,
      meta,
      world,
    );
    const monuments = present ? Object.keys(worldMonuments(present)) : [];
    const fronts = (worldWarHeard(world, present, here ?? undefined)?.fronts ?? []).map((front) => {
      const colors = worldGroupColors(world, front.by, present);
      return colors ? { ...front, color: colors.main } : front;
    });
    const guards = here ? worldTownColors(world, present, here) : undefined;
    const locked = Object.fromEntries([...locks].filter(([, lock]) => lock === "sealed"));
    const hidden = new Set([...locks].filter(([, lock]) => lock === "hidden").map(([id]) => id));
    const nowMinutes = gameTimeMinutes((meta.gameTime as GameTime) ?? createInitialTime());
    const nodesTaken = Object.entries((meta.gameNodesTaken as Record<string, number> | undefined) ?? {})
      .filter(([, until]) => until > nowMinutes)
      .map(([id]) => id);
    return {
      overworld: {
        here,
        walk,
        nodesTaken,
        jobsDone: ((meta.gameJobsDone as string[] | undefined) ?? []).slice(-50),
        // What the story calls the open land the party stands in, where the map has no name for it.
        ...(at &&
        told?.name &&
        (worldLandNamed(world, told.name) ||
          (!worldPlaceByName(world.world, told.name) &&
            (adriftAt(world, told.name) || worldOutSite(told.name) || !worldAddedPlace(world, present, told.name))))
          ? { spot: told.name }
          : {}),
        // Who can be asked to do the work, with what each has practised (life skills, phase 9).
        workers: (await overworldWorkers(chatId, meta)).map((name) => ({
          name,
          skills: gameLifeSkillsOf(gameLifeSkillBook(meta), name),
        })),
        // Transport lines for hire (fork): the game's everyday price and coins, so the card can quote a fare.
        ...(await (async () => {
          if (!worldTransportLines(world).length) return {};
          const money = await gameHomeMoney(db, chatId);
          if (!money) return {};
          // what the party holds and how many ride, so the card can show a trip's fare before it is walked
          const stacks = normalizeGameInventoryStacks(meta.gameInventory);
          const purse = gameHomePayers(stacks).reduce(
            (sum, holder) => sum + gameInventoryCoinWorth(stacks, holder, money.family),
            0,
          );
          const members = await overworldMembers(chatId, meta);
          return { fares: { everyday: money.everyday, family: money.family, purse, members } };
        })()),
        // A ruleset's own recipes (1.870), in place of the setting's.
        ...(await (async () => {
          const definition = await overworldRulesetDefinition(meta);
          return definition?.items?.recipes?.length ? { recipes: await overworldRecipes(chatId, meta, world) } : {};
        })()),
        // Waystones the party touched (fork, waystones.ts): the stones themselves come from the world.
        waystones: ((meta.gameWaystones as string[] | undefined) ?? []).slice(-200),
        // Fast travel only by what the party can take (fork): the kit's way ids open to it.
        ...(await (async () => {
          const supplies = await overworldSupplyList(chatId, meta, world);
          const means = overworldMeans(world, meta, supplies);
          // Supplies (supplies.ts): what the party holds of each, and which have run short.
          return {
            ...(means ? { means: [...means.ways] } : {}),
            shipWeather: overworldShipWeather(world, meta) ?? undefined,
            // a vehicle's upkeep only for a vehicle the party has
            supplies: overworldSupplyChips(supplies, meta, await overworldMembers(chatId, meta)),
            sight: await overworldSight(chatId, meta, world),
            // Buildings the story placed beside another (ledger "stands", fork): each such town's named buildings, so the
            // map's miniature town is planned with the real building beside its anchor, as the walked town is.
            townPlaced: (() => {
              const out: Record<
                string,
                Array<{ name?: string; role?: string; use?: string; kind?: string; near?: string }>
              > = {};
              for (const placeId of new Set((present?.stands ?? []).map((each) => each.placeId))) {
                const town = worldTown(world, placeId, present);
                if (!town?.buildings.some((each) => each.near)) continue;
                out[placeId] = town.buildings
                  .filter((each) => each.near || each.name)
                  .map((each) => ({
                    ...(each.name ? { name: each.name } : {}),
                    ...(each.role ? { role: each.role } : {}),
                    ...(each.use ? { use: each.use } : {}),
                    ...(each.kind ? { kind: each.kind } : {}),
                    ...(each.near ? { near: each.near } : {}),
                  }));
              }
              return out;
            })(),
            // Supplies for sale where the party stands (none out in the wild).
            ...(await overworldSupplyShop(chatId, meta, world).then(async (shop) => ({
              // What the shops here give for the party's own goods, by the piece (market.ts).
              ...(shop
                ? await overworldShopCounter(chatId, meta, world, shop).then((counter) =>
                    counter ? { shopBuys: { offers: counter.offers, left: counter.left } } : {},
                  )
                : {}),
              supplyShop: shop?.goods ?? [],
              ...(shop?.dearth ? { dearth: shop.dearth.kind } : {}),
              // (the menu's header has it out in the wild too)
              supplyPurse: shop ? { value: shop.purse, said: shop.purseSaid } : await partyPurse(chatId, meta),
              supplyMoney: shop?.money.family,
            }))),
            ...(await overworldOnlineShop(chatId, meta, world).then((shop) =>
              shop
                ? {
                    onlineShop: {
                      goods: shop.goods,
                      fee: { value: shop.fee, said: worldHomeSaid(shop.fee, shop.money.family) },
                      hours: Math.round(shop.minutes / 60),
                      orders: worldShopOrdersFromMetadata(meta).map((order) => ({
                        ...order,
                        ready: order.due <= clockOf(meta),
                        here: order.town === shop.town.id,
                        townName: world.world.places.find((place) => place.id === order.town)?.name ?? "",
                      })),
                    },
                  }
                : {},
            )),
            orderPays: await overworldOrderPays(chatId, meta, world),
            // a night's rooms where the party stands (a town has no wild to camp in)
            ...(await overworldLodging(chatId, meta, world).then((room) =>
              room
                ? {
                    lodging: {
                      price: room.price,
                      said: room.said,
                      ...(room.home ? { home: room.home } : {}),
                      ...("inn" in room && room.inn ? { inn: room.inn } : {}),
                    },
                  }
                : {},
            )),
          };
        })()),
        // Exploration: the land seen, with the party's own surroundings (a game from before it was kept).
        seen: (() => {
          const spot = at ?? (here ? world.world.places.find((each) => each.id === here)?.at : undefined);
          return worldSeenMark(
            meta.gameSeen as string | undefined,
            world.world.width,
            world.world.height,
            spot ? [spot] : [],
            WORLD_SEEN_RADIUS + 1.5,
          );
        })(),
        // Free roaming: where the party stands in the wild (a map point), else it stands at `here`.
        at,
        ruined: present.ruined,
        // The front of a war going on (war.ts), for the map: whose army is before which town.
        ...(fronts.length ? { fronts } : {}),
        ...heldTowns(world, present, here ?? undefined),
        // Traders on the roads the party has seen (roads.ts).
        ...(() => {
          const spot = walk?.at ?? at ?? world.world.places.find((each) => each.id === here)?.at;
          const seen = worldSeenBits(
            worldSeenMark(
              meta.gameSeen as string | undefined,
              world.world.width,
              world.world.height,
              spot ? [spot] : [],
              WORLD_SEEN_RADIUS + 1.5,
            ),
            world.world.width,
            world.world.height,
          );
          const nameOf = (id: string) => world.world.places.find((each) => each.id === id)?.name ?? id;
          const caravans = worldCaravans(world, present, roadDay(present, walk))
            .filter((each) => seen[Math.round(each.at.y) * world.world.width + Math.round(each.at.x)] === 1)
            .map((each) => ({ id: each.id, at: each.at, from: nameOf(each.from), to: nameOf(each.to) }));
          const roadBands = worldCrewBands(world, present, roadDay(present, walk))
            .filter((each) => seen[Math.round(each.at.y) * world.world.width + Math.round(each.at.x)] === 1)
            .map((each) => ({
              id: each.id,
              at: each.at,
              from: nameOf(each.from),
              to: nameOf(each.to),
              name: each.name,
              size: each.size,
              raiders: each.temper === "raiders",
            }));
          return { ...(caravans.length ? { caravans } : {}), ...(roadBands.length ? { roadBands } : {}) };
        })(),
        // Only when the story keeps a site closed: an overworld without any reads as it always did.
        ...(Object.keys(locked).length ? { locked } : {}),
        ...(hidden.size ? { hidden: [...hidden] } : {}),
        // HD-2D towns as first seen (fork): the 3D map draws each settlement from the same plan its town is walked in.
        ...(() => {
          const kept = worldTownHd2dPlanned(world) ? worldTownHd2dKeptFromMetadata(meta) : [];
          return kept.length ? { towns: Object.fromEntries(kept.map((each) => [each.settlementId, each.spec])) } : {};
        })(),
        ...(monuments.length ? { monuments } : {}),
        // What the town's guards wear: the colors of whoever holds it (group-colors.ts).
        ...(guards ? { guards: { town: here, main: guards.main, second: guards.second } } : {}),
        // Only when the story holds a place at a season (1.351).
        ...(Object.keys(seasons).length ? { seasons } : {}),
        // Only when the Game Master holds a place at night, dusk or day (environment.ts).
        ...(Object.keys(lights).length ? { lights } : {}),
        ...(Object.keys(weathers).length ? { weathers } : {}),
        // Region spawns (MRPG games): each settlement's level band and each cell's, for the danger view
        // and its band editor. Bands as set (story, hand or map), before the game's difficulty shifts them.
        ...(await (async () => {
          const spawns = regionSpawnGame(world, meta, (await gameRepliesBefore(db, chat.id)).all);
          return spawns
            ? {
                bands: {
                  settlements: worldSettlementBands(spawns.game),
                  cells: worldBandCells(spawns.game),
                  difficulty: spawns.difficulty,
                },
              }
            : {};
        })()),
      },
    };
  };
  const walkOverworld = async (chatId: string, { to, onFoot }: z.infer<typeof gameRouteOverworldWalkBodySchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!world) return new GameRouteRefusal(400, { error: "This game has no world." });
    const held = await partyHeld(db, chatId);
    if (held) return held;
    const { here, walk, locks } = await overworldPlace(chatId, meta, world);
    if (locks.has(to)) return new GameRouteRefusal(400, { error: "The party cannot enter that place yet." });
    const ownMeans = overworldMeans(world, meta, await overworldSupplyList(chatId, meta, world));
    const means = onFoot ? worldMeansWithoutFares(world.kit, ownMeans) : ownMeans;
    const charted = here
      ? worldTripInShipWeather(world.kit, worldTrip(world, here, to, means), overworldShipWeather(world, meta))
      : null;
    // set out in gravity lensing, the navigation is off and the trip runs longer than charted
    const lost = charted
      ? worldTripLensedDays(
          world.kit,
          charted,
          overworldShipWeather(world, meta),
          `${chatId}:${to}:${JSON.stringify(meta.gameTime ?? "")}`,
        )
      : 0;
    const route = charted && lost ? { ...charted, days: Math.round((charted.days + lost) * 1000) / 1000 } : charted;
    if (!route) {
      const open = here && means ? worldTrip(world, here, to) : null;
      const closed = open && means ? open.legs.find((leg) => !worldLinkBy(leg, means)) : undefined;
      const needs = closed ? worldWayNeeds(world.kit, closed.way) : undefined;
      return new GameRouteRefusal(400, {
        error: needs
          ? `The party cannot get there without ${needs}.`
          : "There is no route to that place from where the party is.",
        ...(needs ? { needs } : {}),
      });
    }
    const fareMoney = await gameHomeMoney(db, chatId);
    const members = await overworldMembers(chatId, meta);
    const tripFare = fareMoney
      ? worldTripFare(world.kit, route.legs, fareMoney.everyday, members)
      : { fare: 0, ways: [] };
    const fare = tripFare.fare;
    if (fare > 0 && fareMoney) {
      const said = worldHomeSaid(fare, fareMoney.family);
      let broke = false;
      const lines = tripFare.ways.join(", ");
      await commitGameInventoryChange(db, chatId, (stacks, current) => {
        const paid = gameHomePay(stacks, fareMoney, fare);
        if (!paid.ok) {
          broke = true;
          return { stacks, journal: [], value: null };
        }
        const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
        return {
          stacks: paid.stacks,
          journal: paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
          value: null,
          metadata: {
            gameActsPending: {
              lines: [...pending.lines, `paid ${said} in fares (${lines})`].slice(-60),
              ...(pending.notable ? { notable: true } : {}),
            },
          },
        };
      });
      if (broke)
        return new GameRouteRefusal(400, { error: `The fare there is ${said}; the party cannot pay it.`, fare: said });
    }
    let walked: WorldWalk | undefined;
    let time: GameTime | undefined;
    const walkSpawns = regionSpawnGame(world, meta, (await gameRepliesBefore(db, chatId)).all);
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      // A turn told the walk, or another walk landed, since the route was read: the party is elsewhere.
      if ((worldWalkFromMetadata(fresh)?.id ?? null) !== (walk?.id ?? null)) {
        throw Object.assign(new Error("The party has moved in the meantime. Try again."), { statusCode: 409 });
      }
      const setOut = crypto.randomUUID();
      const meeting = walkSpawns
        ? freshMeeting(fresh, setOut, (id) => regionWalkEncounter(walkSpawns, worldWalkJoined(walk, route, id)))
        : { id: setOut, patch: {} };
      walked = worldWalkJoined(walk, route, meeting.id);
      if (lost)
        walked = {
          ...walked,
          by: `flew through gravity lensing that threw the navigation off: the trip took ${lost >= 1 ? `${Math.round(lost * 10) / 10} days` : `${Math.max(1, Math.round(lost * 24))} hours`} longer than charted`,
        };
      time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), Math.round(route.days * 24 * 60));
      // Exploration (explore.ts): the land along the way is seen.
      const { width, height } = world.world;
      const dest = world.world.places.find((each) => each.id === to);
      const gameSeen = worldSeenMark(fresh.gameSeen as string | undefined, width, height, [
        ...worldCellPoints(
          route.legs.flatMap((leg) => leg.path ?? []),
          width,
        ),
        ...(dest ? [dest.at] : []),
      ]);
      // fast travel ends at the place: the party no longer stands out in the wild
      return {
        gameWorldWalk: walked,
        ...meeting.patch,
        ...overworldLeavesDungeon(fresh),
        gameTime: time,
        gameWorldAt: null,
        gameSeen,
      };
    });
    if (!updated || !walked || !time) return new GameRouteRefusal(404, { error: "Chat not found" });
    // The header names where the party stands now, not where it was at the last turn.
    const arrived = world.world.places.find((place) => place.id === to)?.name;
    if (arrived) await placeMapFollows(chatId, arrived, world);
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
      time: formatGameTime(time),
      ...(arrived ? { location: arrived } : {}),
    });
    await passGameInventoryTime(db, chatId, Math.round(route.days * 24 * 60));
    const burned = await gameUnderTheSun(db, chatId, Math.round(route.days * 24 * 60));
    const routeCells = route.legs.flatMap((leg) => leg.path ?? []);
    const supplied = await overworldUseSupplies(chatId, meta, world, {
      awayMinutes: Math.round(route.days * 24 * 60),
      habitatShare: overworldHabitatShare(world, routeCells),
      vehicleCells: route.legs.map((leg) => ({
        means: `${leg.way.replace(/[_-]/g, " ")} ${(world.kit.travel.find((way) => way.id === leg.way)?.needs ?? []).join(" ")}`,
        cells: (leg.path ?? []).length,
      })),
    });
    return {
      walk: walked,
      route,
      time,
      formatted: formatGameTime(time),
      supplies: supplied?.lines ?? [],
      sun: burned,
      ...(lost ? { lostDays: lost } : {}),
    };
  };
  /** The place map stands where the party has travelled to, not where it was at the last turn. */
  async function placeMapFollows(chatId: string, place: string, world: GameWorld) {
    const settlements = world.world.places.filter((each) => each.rank !== undefined).map((each) => each.name);
    const id = world.world.places.find((each) => each.rank !== undefined && each.name === place)?.id;
    const within = id
      ? world.world.places.filter((each) => each.parentId === id && each.named).map((each) => each.name)
      : [];
    await createChatsStorage(db).patchMetadata(chatId, (fresh) =>
      gameMapMetaAfterTravel(fresh, place, settlements, within),
    );
  }
  /** The place map after the story itself brought the party into another settlement than the map is of. */
  async function overworldMapArrives(chatId: string, placeName: string, world: GameWorld) {
    const place = worldPlaceByName(world.world, placeName);
    if (place?.rank === undefined) return;
    const chat = await createChatsStorage(db).getById(chatId);
    const shown = (chat && (parseMeta(chat.metadata).gameMap as { name?: string } | null | undefined))?.name;
    // (a map the setup named "Vossington, the capital" is that town's too)
    const settled = world.world.places.some(
      (each) => each.rank !== undefined && shown?.toLowerCase().includes(each.name.toLowerCase()),
    );
    if (settled && shown !== place.name) await placeMapFollows(chatId, place.name, world);
  }
  const readOverworldMeeting = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    const walk = worldWalkFromMetadata(meta);
    if (!world || !walk) return { text: "" };
    const replies = (await gameRepliesBefore(db, chatId)).all;
    const spawns = regionSpawnGame(world, meta, replies);
    if (spawns) return { text: regionWalkEncounterText(spawns, walk) };
    const rulesetSpawns = await rulesetSpawnGame(world, meta, replies);
    return { text: rulesetSpawns ? rulesetWalkEncounterText(rulesetSpawns, walk) : "" };
  };
  const roamOverworld = async (chatId: string, { path, untilNight }: z.infer<typeof roamOverworldSchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!world) return new GameRouteRefusal(400, { error: "This game has no world." });
    const held = await partyHeld(db, chatId);
    if (held) return held;
    const { here, walk, at: stoodAt, told, locks } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const place = here ? world.world.places.find((each) => each.id === here) : undefined;
    const stood = walk?.at ?? stoodAt ?? place?.at;
    if (!stood || !place)
      return new GameRouteRefusal(400, { error: "Couldn't find the party on the map. Reload the game and try again." });
    if (Math.hypot(path[0]!.x - stood.x, path[0]!.y - stood.y) > 3)
      return new GameRouteRefusal(409, { error: "The party has moved in the meantime. Try again." });
    const owned = overworldMeans(world, meta, await overworldSupplyList(chatId, meta, world));
    // A wrecked ship stays where it is: with a hull of 0 it still crossed the stars (playtest N106, 2027-01-02).
    if (world.kit.scale === "sector") {
      const ships = shipsFromMetadata(meta);
      const flies = world.kit.travel.some((way) => way.needs?.length && owned?.ways.has(way.id));
      if (ships.length && !shipMeansNames(ships).length && !flies)
        return new GameRouteRefusal(400, {
          error: "The ship cannot fly until it is repaired. Repair it under Company, or ask for a tow in the story.",
        });
    }
    const pace =
      Math.max(
        1,
        ...world.kit.travel
          .filter(
            (way) =>
              way.needs?.length &&
              (owned ? owned.ways.has(way.id) : false) &&
              (way.crosses === "any" || world.kit.scale === "sector"),
          )
          .map((way) => way.speed ?? 1),
      ) / (overworldShipWeather(world, meta)?.travel ?? 1);
    // The answer to a batch of steps comes after the next is walked, so a key held for two seconds went past the night
    // it should have stopped at (Sonnet fantasy playtest, 2026-12-24): the stop is made here, to the minute.
    const setOut = (meta.gameTime as GameTime | undefined) ?? createInitialTime();
    const toNight = (ROAM_NIGHTFALL * 60 - setOut.hour * 60 - setOut.minute + 1440) % 1440 || 1440;
    const steps = worldRoamSteps(world, path[0]!, path.slice(1), pace, untilNight ? toNight / 1440 : Infinity);
    if ("error" in steps) return new GameRouteRefusal(400, { error: steps.error });
    const roamId = crypto.randomUUID();
    const sight = await overworldSight(chatId, meta, world);
    const replies = (await gameRepliesBefore(db, chatId)).all;
    const spawns = regionSpawnGame(world, meta, replies);
    const rulesetSpawns = spawns ? null : await rulesetSpawnGame(world, meta, replies);
    const met = spawns
      ? worldRoamEncounter({
          game: spawns.game,
          roamId,
          cells: steps.cells,
          setting: spawns.setting,
          difficulty: spawns.difficulty,
          partySize: Math.max(1, spawns.partyLevels.length || 1),
          odds: sight < WORLD_SEEN_RADIUS ? 1.5 : 1,
        })
      : rulesetSpawns
        ? rulesetRoamEncounter(rulesetSpawns, roamId, steps.cells, sight < WORLD_SEEN_RADIUS ? 1.5 : 1)
        : null;
    const meeting =
      met && spawns
        ? freshMeeting(meta, roamId, (id) =>
            regionWalkEncounter(spawns, {
              id: roamId,
              from: place.id,
              to: place.id,
              days: 0,
              ways: [],
              met: { x: met.encounter.at.x, y: met.encounter.at.y, id },
            }),
          )
        : { id: roamId, patch: {} };
    const width = world.world.width;
    const at: WorldPoint = met
      ? { x: steps.cells[met.step]! % width, y: Math.floor(steps.cells[met.step]! / width) }
      : steps.at;
    const days = met && steps.cells.length ? (steps.days * (met.step + 1)) / steps.cells.length : steps.days;
    const shown = new Set(
      worldSites(world)
        .map((each) => each.id)
        .filter((id) => locks.get(id) !== "hidden"),
    );
    const near =
      worldPlaceNearest(
        world.world.places.filter((each) => each === place || each.rank !== undefined || shown.has(each.id)),
        at,
      ) ?? place;
    let roamed: WorldWalk | undefined;
    let time: GameTime | undefined;
    let found: typeof world.world.places = [];
    // A door in a hillside nobody told of (holds.ts), seen by whoever comes near enough.
    const secret = worldHiddenHoldBy(world, [
      ...worldCellPoints(steps.cells.slice(0, met ? met.step + 1 : undefined), width),
      at,
    ]);
    const lastMessage = secret ? (await chats.listMessages(chatId)).at(-1)?.id : undefined;
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      const pending = worldWalkFromMetadata(fresh);
      if ((pending?.id ?? null) !== (walk?.id ?? null)) {
        throw Object.assign(new Error("The party has moved in the meantime. Try again."), { statusCode: 409 });
      }
      roamed = {
        id: roamId,
        from: pending?.from ?? place.id,
        to: near.id,
        days: Math.round(((pending?.days ?? 0) + days) * 10_000) / 10_000,
        ways: pending?.ways ?? [],
        at: { x: Math.round(at.x * 100) / 100, y: Math.round(at.y * 100) / 100 },
        ...(met ? { met: { x: met.encounter.at.x, y: met.encounter.at.y, id: meeting.id } } : {}),
      };
      // a game from before the seen land was kept starts with the party's own surroundings, as the map shows it
      const seenStored =
        (fresh.gameSeen as string | undefined) ??
        worldSeenMark(undefined, width, world.world.height, [stood], WORLD_SEEN_RADIUS + 1.5);
      const seenNow = worldSeenMark(
        seenStored,
        width,
        world.world.height,
        [...worldCellPoints(steps.cells, width), at],
        sight,
      );
      const seenBits = worldSeenBits(seenNow, width, world.world.height);
      const seenBefore = worldSeenBits(seenStored, width, world.world.height);
      const discovered = (fresh.gameDiscovered as string[] | undefined) ?? [];
      found = world.world.places.filter(
        (each) =>
          (each.rank !== undefined || shown.has(each.id)) &&
          !discovered.includes(each.id) &&
          each.id !== place.id &&
          seenBits[Math.round(each.at.y) * width + Math.round(each.at.x)] === 1 &&
          seenBefore[Math.round(each.at.y) * width + Math.round(each.at.x)] !== 1,
      );
      time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), Math.round(days * 24 * 60));
      const lines = [
        ...found.map((each) => `came upon ${each.name}`),
        ...(secret && lastMessage
          ? [
              `noticed ${WORLD_HOLD_KINDS[secret.kind].door}: the way into ${secret.name}, ${WORLD_HOLD_KINDS[secret.kind].words}${secret.sealed ? ", shut fast" : ""}`,
            ]
          : []),
      ];
      return {
        ...(secret && lastMessage
          ? {
              gameWorld: {
                ...(fresh.gameWorld as object),
                dungeons: worldStoryDungeonsWith(
                  (fresh.gameWorld as { dungeons?: WorldStoryDungeon[] } | undefined)?.dungeons ?? [],
                  [
                    {
                      ...worldHoldFound(secret),
                      ...(world.mapId ? { map: world.mapId } : {}),
                      message: lastMessage,
                      chat: chatId,
                    },
                  ],
                ),
              },
            }
          : {}),
        gameWorldWalk: roamed,
        ...meeting.patch,
        ...overworldLeavesDungeon(fresh),
        gameTime: time,
        gameWorldAt: { ...roamed.at!, near: near.id, place: told?.name ?? null },
        gameSeen: seenNow,
        // Discoveries (exploration): a place or a site the story shows, seen for the first time on this roam,
        // goes to the Game Master in the digest, once.
        ...(lines.length
          ? {
              gameDiscovered: [...discovered, ...found.map((each) => each.id)].slice(-400),
              gameActsPending: {
                lines: [
                  ...(((fresh.gameActsPending as WorldActsPending | undefined) ?? { lines: [] }).lines ?? []),
                  ...lines,
                ].slice(-60),
                notable: true,
              },
            }
          : {}),
      };
    });
    if (!updated || !roamed || !time) return new GameRouteRefusal(404, { error: "Chat not found" });
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
    await passGameInventoryTime(db, chatId, Math.round(days * 24 * 60));
    const burned = await gameUnderTheSun(db, chatId, Math.round(days * 24 * 60));
    const roamMinutes = Math.round(days * 24 * 60);
    const supplied = await overworldUseSupplies(chatId, meta, world, {
      awayMinutes: roamMinutes,
      darkMinutes: overworldNightMinutes((meta.gameTime as GameTime) ?? createInitialTime(), roamMinutes),
      habitatShare: overworldHabitatShare(world, steps.cells),
    });
    const after = await chats.getById(chatId);
    const chips = after
      ? overworldSupplyChips(
          await overworldSupplyList(chatId, parseMeta(after.metadata), world),
          parseMeta(after.metadata),
        )
      : undefined;
    return {
      supplies: supplied?.lines ?? [],
      sun: burned,
      ...(chips ? { supplyChips: chips } : {}),
      walk: roamed,
      at: roamed.at,
      met: !!met,
      ...(steps.cut && !met ? { nightfall: true } : {}),
      time,
      formatted: formatGameTime(time),
      discovered: found.map((each) => each.name),
    };
  };
  const actOverworld = async (chatId: string, body: z.infer<typeof actOverworldSchema>) => {
    const from = body.at;
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!world) return new GameRouteRefusal(400, { error: "This game has no world." });
    const held = await partyHeld(db, chatId);
    if (held) return held;
    if (body.kind === "job") return overworldHandIn(chatId, meta, world, body.job);
    if (body.kind === "work") return overworldWork(chatId, meta, world);
    if (body.kind === "waystone") return overworldWaystone(chatId, meta, world, body);
    if (body.kind === "hire") return overworldHire(chatId, meta, world, body);
    if (body.kind === "buy") return overworldBuy(chatId, meta, world, body);
    if (body.kind === "order") return overworldOrder(chatId, meta, world, body);
    if (body.kind === "collect") return overworldCollect(chatId, meta, world);
    if (body.kind === "sell") return overworldSell(chatId, meta, world, body);
    if (body.kind === "research") return overworldResearch(chatId, meta, world, body);
    if (body.kind !== "gather") return overworldCraftOrCamp(chatId, meta, world, body);
    const target = body.target;
    const spot = worldGatherNode(world, target);
    const node = spot && worldGatherNodeOn(world, spot, ((meta.gameTime as GameTime) ?? createInitialTime()).day);
    if (!node) return new GameRouteRefusal(404, { error: "There is nothing to gather there." });
    const { here, walk, at: stoodAt } = await overworldPlace(chatId, meta, world);
    if (walk?.met) return new GameRouteRefusal(409, { error: "The party has met trouble; take a turn first." });
    const place = here ? world.world.places.find((each) => each.id === here) : undefined;
    const stood = walk?.at ?? stoodAt ?? place?.at;
    if (!stood)
      return new GameRouteRefusal(400, { error: "Couldn't find the party on the map. Reload the game and try again." });
    const near = (p: { x: number; y: number }) => Math.hypot(p.x - node.at.x, p.y - node.at.y) <= WORLD_GATHER_REACH;
    if (!near(stood) && !(from && near(from) && Math.hypot(from.x - stood.x, from.y - stood.y) <= 2))
      return new GameRouteRefusal(409, { error: "The party is too far away." });
    const rules = await loadGameInventoryItemBook(db, { chatId }, "player");
    const definition = await overworldRulesetDefinition(meta);
    const rulesetTable = worldRulesetGatherTable(
      definition,
      worldCellHabitats(world, { x: Math.round(node.at.x), y: Math.round(node.at.y) }),
      node.kind,
    );
    let refused: string | null = null;
    let took: (ReturnType<typeof worldGatherRoll> & { by: string }) | null = null;
    let levelUp: OverworldLevelUp = null;
    const workers = await overworldWorkers(chatId, meta);
    const crew = { player: await gameHomePlayerName(db, chatId), magic: worldHasMagic(world.kit) };
    let clock: GameTime | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const time = (current.gameTime as GameTime) ?? createInitialTime();
      const now = gameTimeMinutes(time);
      const taken = { ...((current.gameNodesTaken as Record<string, number> | undefined) ?? {}) };
      if ((taken[node.id] ?? -Infinity) > now) {
        refused = "Already taken; it has not grown back yet.";
        return { stacks, journal: [], value: null };
      }
      const counter = Number(current.gameActCount ?? 0) + 1;
      const labour = overworldLabour(
        current,
        workers,
        { skill: GAME_GATHER_SKILL[node.kind], difficulty: worldGatherDifficulty(world, node) },
        crew,
        body.by,
      );
      let roll = worldGatherRoll(world, node, counter, labour.perks, labour.level);
      let ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [
        {
          op: "add",
          name: roll.item,
          count: roll.count,
          log: true,
          ...(roll.quality ? { quality: roll.quality } : {}),
        },
        ...(roll.found ? [{ op: "add" as const, name: roll.found, count: 1, log: true }] : []),
        ...(roll.legend ? [{ op: "add" as const, name: roll.legend, count: 1, log: true }] : []),
        ...(roll.also ? [{ op: "add" as const, name: roll.also.item, count: roll.also.count, log: true }] : []),
      ];
      const drops =
        definition && rulesetTable && rules
          ? (rollRulesetLootTable(
              definition,
              rules,
              rulesetTable,
              rulesetCombatRoller((world.seed ^ Number(node.id.slice(1))) >>> 0, counter),
            ) ?? [])
          : [];
      if (drops.length) {
        const said = drops.map((drop) => `${drop.count} × ${drop.name}`).join(", ");
        roll = {
          ...roll,
          item: drops[0]!.name,
          count: drops[0]!.count,
          quality: undefined,
          rare: false,
          found: undefined,
          also: undefined,
          legend: undefined,
          line: `gathered ${said}`,
        };
        ops = drops.map((drop) => ({
          op: "add" as const,
          name: drop.name,
          item: drop.item,
          count: drop.count,
          log: true,
        }));
      }
      const outcome = applyGameInventoryOps(stacks, ops, undefined, rules, rollDieSecurely);
      const learnt = labour.learn(roll.minutes);
      const line = `${labour.who} ${roll.line}`;
      took = { ...roll, line, by: labour.who };
      levelUp = learnt.up;
      clock = addMinutes(time, roll.minutes);
      const collected = (current.gameCollected ?? {}) as Record<
        string,
        { kind: string; count: number; rare?: boolean }
      >;
      taken[node.id] = now + WORLD_GATHER_REGROW_DAYS * 24 * 60;
      for (const [id, until] of Object.entries(taken)) if (until <= now) delete taken[id];
      const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
      return {
        stacks: outcome.stacks,
        journal: outcome.journal,
        value: null,
        metadata: {
          gameNodesTaken: taken,
          gameActCount: counter,
          gameCollected: {
            ...collected,
            [roll.item]: { kind: node.kind, count: (collected[roll.item]?.count ?? 0) + roll.count },
            ...(roll.legend
              ? { [roll.legend]: { kind: node.kind, count: (collected[roll.legend]?.count ?? 0) + 1, rare: true } }
              : {}),
            ...(roll.found
              ? { [roll.found]: { kind: node.kind, count: (collected[roll.found]?.count ?? 0) + 1, rare: true } }
              : {}),
            ...(roll.also
              ? {
                  [roll.also.item]: {
                    kind: node.kind,
                    count: (collected[roll.also.item]?.count ?? 0) + roll.also.count,
                  },
                }
              : {}),
          },
          gameTime: clock,
          gameActsPending: {
            lines: [...pending.lines, line, ...learnt.lines].slice(-60),
            notable: !!pending.notable || roll.rare || !!roll.legend,
          },
          ...learnt.metadata,
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const roll = took as (ReturnType<typeof worldGatherRoll> & { by: string }) | null;
    const time = clock as GameTime | null;
    if (!roll || !time) return new GameRouteRefusal(500, { error: "Nothing was taken." });
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
    await passGameInventoryTime(db, chatId, roll.minutes);
    await gameUnderTheSun(db, chatId, roll.minutes);
    return {
      node: node.id,
      item: roll.item,
      count: roll.count,
      rare: roll.rare,
      ...(roll.found ? { found: roll.found } : {}),
      ...(roll.legend ? { legend: roll.legend } : {}),
      ...(roll.also ? { also: roll.also } : {}),
      line: roll.line,
      by: roll.by,
      ...(levelUp ? { levelUp: levelUp as OverworldLevelUp } : {}),
      time,
      formatted: formatGameTime(time),
      inventory: committed.stacks,
    };
  };

  return {
    readTown,
    readHomes,
    readTownInterior,
    askHome,
    buyHome,
    endHome,
    storeAtHome,
    readHomeStore,
    visitTown,
    saveTownHd2d,
    readOverworld,
    startOverworld,
    walkOverworld,
    readOverworldMeeting,
    roamOverworld,
    actOverworld,
    overworldPricesLine,
    overworldRoadLine,
    overworldRoomsAsk,
    overworldPlace,
    townOf,
    overworldUseSupplies,
    overworldFedByStory,
    overworldTownTold,
    overworldTripTold,
    overworldMapArrives,
    overworldEatToldTime,
    overworldProvisionsPrice,
    overworldStoryDearth,
    overworldWorkers,
  };
}

/** How many of a thing the party's stacks hold, by its name or nickname. */
function overworldHeld(stacks: readonly GameInventoryStack[]) {
  return (name: string) => {
    const want = name.toLowerCase();
    return stacks
      .filter((stack) => stack.name.toLowerCase() === want || stack.nickname?.toLowerCase() === want)
      .reduce((sum, stack) => sum + (stack.quantity ?? 1), 0);
  };
}

/** The ways the party can travel with what is in its bags. */
export function overworldMeans(world: GameWorld, meta: Record<string, unknown>, supplies?: readonly WorldSupply[]) {
  const stacks = normalizeGameInventoryStacks(meta.gameInventory);
  const names = stacks.flatMap((stack) => (stack.nickname ? [stack.name, stack.nickname] : [stack.name]));
  // A ship opens the ways its kind of ship does, by its condition (ships.ts): a brig sails the sea lanes a "ship"
  // opens, a ship that only limps keeps to the short runs, a crippled one goes nowhere.
  const ships = shipsSynced(shipsFromMetadata(meta), stacks, shipLineOf(world.kit));
  const shipItems = new Set(ships.map((ship) => ship.item.toLowerCase()));
  names.splice(
    0,
    names.length,
    ...names.filter((name) => !shipItems.has(name.toLowerCase())),
    ...shipMeansNames(ships),
  );
  // A vehicle with no fodder, fuel or charge left stands (supplies.ts): it opens no way.
  const standing = worldSupplyStandingVehicles(supplies ?? worldSupplies(world), overworldHeld(stacks), names);
  return worldMeansInShipWeather(
    worldTravelMeans(
      world.kit,
      names.filter((name) => !standing.has(name)),
    ),
    overworldShipWeather(world, meta),
  );
}

/** What the space weather around the party does to a starship's trips (ships/space-weather.ts), if anything. */
function overworldShipWeather(world: GameWorld, meta: Record<string, unknown>): WorldShipWeather | null {
  const weather = world.kit.scale === "sector" ? shipSpaceWeather(meta) : null;
  if (!weather) return null;
  const jump = weather.effects.jump === "blocked";
  const travel = weather.effects.travel;
  return jump || travel > 1
    ? { type: weather.type, ...(jump ? { jump } : {}), ...(travel > 1 ? { travel } : {}) }
    : null;
}

/** A spot out in the land the story put a name on: where it lies and the place it lies by. */
type KeptOutSpot = { x: number; y: number; near: string; place: string };

/** The named spots out in the land this game has been to, newest last (the metadata keeps at most forty). */
function keptOutSpots(meta: Record<string, unknown>): KeptOutSpot[] {
  const list = meta.gameOutSpots;
  if (!Array.isArray(list)) return [];
  return list.filter(
    (each): each is KeptOutSpot =>
      !!each &&
      typeof each === "object" &&
      typeof (each as KeptOutSpot).x === "number" &&
      typeof (each as KeptOutSpot).y === "number" &&
      typeof (each as KeptOutSpot).near === "string" &&
      typeof (each as KeptOutSpot).place === "string",
  );
}

/** The list with this spot in it, one entry per name (a name put on a new spot moves there). */
function keepOutSpot(list: unknown, spot: KeptOutSpot): KeptOutSpot[] {
  const name = spot.place.trim().toLowerCase();
  const rest = keptOutSpots({ gameOutSpots: list }).filter((each) => each.place.trim().toLowerCase() !== name);
  return [...rest, spot].slice(-40);
}
