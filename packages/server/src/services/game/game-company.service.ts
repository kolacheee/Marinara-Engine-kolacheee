import { z } from "zod";
import {
  COMPANY_GROWTH_WORKS,
  COMPANY_LAMPS_MAX,
  COMPANY_WINDOWS_MAX,
  companyBuildingLighting,
  companyLampsPowered,
  companyGrown,
  gameLifeSkillLevel,
  gameLifeSkillsOf,
  COMPANY_ROOMS,
  companyGrowthAsk,
  companyGrowthReason,
  companyBuildingShape,
  worldCellHabitats,
  COMPANY_STANDING_START,
  COMPANY_HANDS_MAX,
  COMPANY_PENS,
  COMPANY_ANIMALS,
  COMPANY_ANIMAL_SPECS,
  COMPANY_PEN_SPECS,
  companyAnimalsOf,
  companyAnimalPrice,
  companyAnimalRoom,
  companyAnimalPlural,
  companyButcher,
  COMPANY_TRADE_SPECS,
  companyGoodUse,
  COMPANY_MENU_MAX,
  COMPANY_USE_TASTES,
  COMPANY_CONTRACT_DAYS,
  companyContractsBroken,
  companyGoodTags,
  companyMenuSize,
  companyMenuToday,
  companySellers,
  companySignatureReady,
  type CompanySupplyOrder,
  COMPANY_HAND_WAGE,
  COMPANY_LICENCE_DAYS,
  companyDrinkLaw,
  COMPANY_TRADES,
  GAME_COMPANY_NAME_MAX,
  companyGoodUses,
  companyTradeReason,
  companyTradeWords,
  COMPANY_BUILDINGS,
  COMPANY_GROWTH,
  COMPANY_WARNING_TITLE,
  worldKitArtFamily,
  worldKitWordsFamily,
  worldWarFelt,
  type WorldPresent,
  COMPANY_STATIONS,
  WORLD_HOMES_PENDING_MAX,
  companyFromMetadata,
  gameCompanyNameClean,
  gameMemberGearWith,
  gameMemberSongsWith,
  worldServiceOf,
  worldServiceCommand,
  worldServicePaid,
  worldServiceState,
  worldDutyTag,
  worldGroupColors,
  gameCompanyColors,
  gameReserveHere,
  companyAway,
  companyUnitSynced,
  worldServiceTag,
  GAME_GEAR_PARTS,
  companyStash,
  companyBuildingId,
  companyBuildingKept,
  companyMenuStation,
  companyPropertyAsk,
  companyBuildingWords,
  companyThe,
  companyStations,
  companyCanInstall,
  companyConvoy,
  companyCapacity,
  companyBuildingsHere,
  type CompanyUpgrade,
  companyUpgradeSchema,
  companyUpgradeReason,
  companyUpgradeAsk,
  companyUpgrade,
  companyBedsFree,
  companyBeds,
  companyOrdersSchema,
  companyJobSchema,
  companyJobReason,
  companyRecipeStation,
  worldRecipes,
  settleCompany,
  gameReservesFromMetadata,
  activeGamePartyCards,
  worldHomeTag,
  worldHomesPendingFromMetadata,
  readToldLedger,
  worldPresent,
  worldSupplies,
  companyCartAsk,
  companyGuardAsk,
  worldTrip,
  COMPANY_CART_CAPACITY,
  companyPermitAsk,
  COMPANY_PERMIT_DAYS,
  worldGatherNodesOn,
  worldDrawnSeason,
  worldSeasonCrop,
  worldGoodsWorth,
  worldTownTaste,
  worldTownWork,
  worldRecipesResearched,
  worldRecipesUnknown,
  worldMarketFromMetadata,
  companyRented,
  worldHomeIsTenancy,
  worldHomePaysRent,
  worldHomeSaid,
  gameLifeSkillBook,
  normalizeGameInventoryStacks,
  worldHasMagic,
  worldGatherDifficulty,
  worldRichesAt,
  gameLoyaltyBook,
  type CompanyJobPlace,
  type CompanyJobWorld,
  companyGatherable,
  companyJobBlocked,
  worldTools,
  companyCartLoad,
  type GameCompany,
  type CompanyBuilding,
  type GameWorld,
  companyFreeCaptives,
  companyRaidFought,
  companyReserveHurt,
  worldSites,
  worldLandTax,
  WORLD_LAND_TAX_DAYS,
  worldLandTaxRate,
  worldRoamGrid,
  worldTaxingTown,
  type CompanyLandTax,
  COMPANY_BATH_ROOMS,
  COMPANY_BATH_SPLIT_STANDING,
  companyBathAsk,
  buildingLayoutWith,
  buildingPieceClean,
  buildingRoomChangePrice,
  buildingPieceRefund,
  buildingPieceMendPrice,
  buildingYardPiece,
  buildingYardPrice,
  BUILDING_YARD_MOST,
  type BuildingYardPiece,
  buildingLayoutBroken,
  BUILDING_PIECES_MOST,
  BUILDING_SOLD_MOST,
  BUILDING_FLAIR_SOLD_MORALE,
  BUILDING_PIECE_QUALITIES,
  BUILDING_PIECE_QUALITY_SPECS,
  buildingCataloguePiece,
  buildingPiecePrice,
  BUILDING_WALL_SPECS,
  BUILDING_WALLS_MOST,
  type BuildingLayout,
  BUILDING_ROOM_USES,
  BUILDING_ROOM_KEY,
  BUILDING_ROOM_NAME_MOST,
  companyBathSizeAsk,
  companyBathSizeReason,
  companyBathSizeOf,
  companyBathForOf,
  companyBathHasSecond,
  companyBathSeparated,
  COMPANY_BATH_POOLS,
  COMPANY_BATH_SIZES,
  COMPANY_BATH_FOR,
  companyBathReason,
  companyBathFuel,
  companyBathScented,
  companySaunaPowered,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage, withChatMetadataPatchQueue } from "../storage/chats.storage.js";
import { withCombatDirectorLock } from "./combat-director-queue.js";
import { parseMeta } from "./game-chat-records.js";
import { gameFightOn, gameInDungeon, gameRosterPlace } from "./game-roster-place.js";
import { shipCalled, shipsFromMetadata } from "@marinara-engine/shared";
import { gameServiceView } from "./game-service.service.js";
import { gameHomeMoney, gameHomeWorth, type GameHomeMoney } from "./game-homes.service.js";
import { createOverworld } from "./overworld.service.js";
import { applyGameInventoryChangeHeld, loadGameInventoryItemBook } from "./game-inventory.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { loadRulesetRegistry, resolveGameRuleset } from "./ruleset-registry.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { payGameInventoryCoinsTogether } from "@marinara-engine/shared";
import { shipPortsFrom } from "./game-ships.service.js";

const endSchema = z.union([
  z.object({ stash: z.literal(true) }).strict(),
  z.object({ holder: z.string().min(1).optional() }).strict(),
]);
const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i);
export const companyActionSchema = z.discriminatedUnion("action", [
  /** The company's own name; an empty one takes it away. */
  z.object({ action: z.literal("rename"), name: z.string().max(200) }).strict(),
  /** The company's colors, worn by everybody in it; null takes them off. */
  z
    .object({
      action: z.literal("colors"),
      colors: z.object({ main: hexColor, second: hexColor, sash: z.boolean().optional() }).strict().nullable(),
    })
    .strict(),
  /** Leaves the service of a group; the next reply tells of it. */
  z.object({ action: z.literal("resign"), group: z.string().min(1).max(200) }).strict(),
  /** Makes the company a unit of the group the player serves, or renames it; an empty name ends that. */
  z.object({ action: z.literal("unit"), group: z.string().min(1).max(200), name: z.string().max(200) }).strict(),
  /** Members go out on the group's orders without the player. */
  z.object({ action: z.literal("send-orders"), members: z.array(z.string()).min(1).max(8) }).strict(),
  /** The colors of one member's own gear, over the company's. */
  z
    .object({
      action: z.literal("gear"),
      member: z.string().min(1).max(200),
      gear: z
        .object({ colors: z.partialRecord(z.enum(GAME_GEAR_PARTS), hexColor), plain: z.boolean().optional() })
        .strict(),
    })
    .strict(),
  /** The song a member plays (game-music.ts): a file of the songs folder, "none" for made-up tunes, null for any that fits. */
  z
    .object({
      action: z.literal("song"),
      member: z.string().min(1).max(200),
      song: z.string().min(1).max(400).nullable(),
    })
    .strict(),
  z
    .object({ action: z.literal("acquire"), kind: z.enum(COMPANY_BUILDINGS), how: z.enum(["bought", "rented"]) })
    .strict(),
  z.object({ action: z.literal("install"), buildingId: z.string(), station: z.enum(COMPANY_STATIONS) }).strict(),
  z.object({ action: z.literal("upgrade"), buildingId: z.string(), what: companyUpgradeSchema }).strict(),
  z.object({ action: z.literal("shop"), buildingId: z.string(), enabled: z.boolean() }).strict(),
  /** Building work on an owned building: a row of bays, a storey, a basement, or the empty plot next door. */
  z
    .object({
      action: z.literal("grow"),
      buildingId: z.string(),
      work: z.enum(COMPANY_GROWTH_WORKS),
      room: z.enum(COMPANY_ROOMS).optional(),
    })
    .strict(),
  /** Bigger windows (owned buildings) or another lamp, for light at the benches. */
  z.object({ action: z.literal("light"), buildingId: z.string(), what: z.enum(["windows", "lamp"]) }).strict(),
  /** Lets a business buy from the town's market what its store runs out of. */
  z.object({ action: z.literal("buy-in"), buildingId: z.string(), enabled: z.boolean() }).strict(),
  z
    .object({
      action: z.literal("hands"),
      buildingId: z.string(),
      count: z.number().int().min(0).max(COMPANY_HANDS_MAX),
    })
    .strict(),
  z.object({ action: z.literal("licence"), buildingId: z.string() }).strict(),
  /** A bath room for a bathhouse: separate baths, a scented bath, private baths, a second great bath or a sauna. */
  z.object({ action: z.literal("bath"), buildingId: z.string(), room: z.enum(COMPANY_BATH_ROOMS) }).strict(),
  z
    .object({
      action: z.literal("room"),
      buildingId: z.string(),
      room: z.string().regex(BUILDING_ROOM_KEY),
      use: z.enum(BUILDING_ROOM_USES).nullable().optional(),
      name: z
        .string()
        .max(BUILDING_ROOM_NAME_MOST * 2)
        .nullable()
        .optional(),
    })
    .strict(),
  z
    .object({
      action: z.literal("walls"),
      buildingId: z.string(),
      changes: z
        .array(
          z.union([
            z.object({
              f: z.number().int().min(-3).max(12),
              op: z.literal("split"),
              room: z.number().int().min(0).max(200),
              axis: z.enum(["v", "h"]),
              at: z.number().int().min(1).max(120),
            }),
            z.object({
              f: z.number().int().min(-3).max(12),
              op: z.literal("merge"),
              a: z.number().int().min(0).max(200),
              b: z.number().int().min(0).max(200),
            }),
          ]),
        )
        .min(1)
        .max(8),
    })
    .strict(),
  z
    .object({
      action: z.literal("layout"),
      buildingId: z.string(),
      floors: z
        .array(z.object({ f: z.number().int().min(-3).max(12), props: z.array(z.unknown()).max(BUILDING_PIECES_MOST) }))
        .max(16),
      sold: z
        .array(
          z.object({
            type: z.string().max(40),
            w: z.number().int().min(1).max(16),
            h: z.number().int().min(1).max(16),
            flair: z.string().max(200).optional(),
            broken: z.boolean().optional(),
          }),
        )
        .max(BUILDING_SOLD_MOST),
      bought: z
        .array(z.object({ type: z.string().max(40), quality: z.enum(BUILDING_PIECE_QUALITIES) }))
        .max(BUILDING_SOLD_MOST)
        .optional(),
      yard: z.array(z.string().max(24)).max(BUILDING_YARD_MOST).optional(),
      mended: z
        .array(
          z.object({
            type: z.string().max(40),
            w: z.number().int().min(1).max(16),
            h: z.number().int().min(1).max(16),
            made: z.string().max(20).optional(),
          }),
        )
        .max(BUILDING_SOLD_MOST)
        .optional(),
      rooms: z
        .array(
          z.object({
            room: z.string().regex(BUILDING_ROOM_KEY),
            cells: z.number().int().min(1).max(400),
            paint: z.string().max(20).nullable().optional(),
            floor: z.string().max(20).nullable().optional(),
            floorTint: z.string().max(20).nullable().optional(),
            wall: z.string().max(20).nullable().optional(),
          }),
        )
        .max(64)
        .optional(),
    })
    .strict(),
  z
    .object({
      action: z.literal("bathsize"),
      buildingId: z.string(),
      pool: z.enum(COMPANY_BATH_POOLS),
      size: z.enum(COMPANY_BATH_SIZES),
    })
    .strict(),
  z
    .object({
      action: z.literal("bathfor"),
      buildingId: z.string(),
      pool: z.enum(COMPANY_BATH_POOLS),
      for: z.enum(COMPANY_BATH_FOR),
    })
    .strict(),
  /** A business's menu: items kept on it, today's special and the house's signature (lower-case good names). */
  z
    .object({
      action: z.literal("menu"),
      buildingId: z.string(),
      pinned: z.array(z.string().max(80)).max(COMPANY_MENU_MAX),
      special: z.string().max(80).nullable(),
      signature: z.string().max(80).nullable(),
    })
    .strict(),
  /** Builds a pen, coop, byre, hive stand, silk house or culture tank at a building the company owns. */
  z.object({ action: z.literal("pen"), buildingId: z.string(), pen: z.enum(COMPANY_PENS) }).strict(),
  /** Buys animals at the town's market, sells them there, or butchers them for meat, hides and lard. */
  z
    .object({
      action: z.literal("herd"),
      buildingId: z.string(),
      op: z.enum(["buy", "sell", "butcher"]),
      kind: z.enum(COMPANY_ANIMALS),
      count: z.number().int().min(1).max(100),
    })
    .strict(),
  /** A business's standing orders: each ingredient kept in stock, the most paid for one in coin, and its sellers in
   *  order; `contract` signs one with the first seller for two weeks. */
  z
    .object({
      action: z.literal("supply"),
      buildingId: z.string(),
      orders: z
        .array(
          z
            .object({
              item: z.string().min(1).max(80),
              keep: z.number().int().min(0).max(999),
              most: z.number().min(0).max(1e9),
              sellers: z.array(z.string().max(120)).min(1).max(4),
              contract: z.boolean().optional(),
            })
            .strict(),
        )
        .max(24),
    })
    .strict(),
  /** Runs a business from a building (a tavern, a smithy), under a name of the player's; null closes it. */
  z
    .object({
      action: z.literal("trade"),
      buildingId: z.string(),
      trade: z.enum(COMPANY_TRADES).nullable(),
      name: z.string().max(GAME_COMPANY_NAME_MAX).optional(),
    })
    .strict(),
  z
    .object({
      action: z.literal("convoy"),
      placeId: z.string(),
      stackId: z.string(),
      count: z.number().int().positive(),
      from: endSchema,
      to: endSchema,
    })
    .strict(),
  z
    .object({
      action: z.literal("money"),
      placeId: z.string(),
      amount: z.number().int().positive().max(100000000),
      deposit: z.boolean(),
    })
    .strict(),
  z.object({ action: z.literal("orders"), placeId: z.string(), orders: companyOrdersSchema }).strict(),
  z.object({ action: z.literal("job"), memberId: z.string(), job: companyJobSchema }).strict(),
  z.object({ action: z.literal("post"), memberId: z.string(), placeId: z.string() }).strict(),
  z.object({ action: z.literal("cart") }).strict(),
  z
    .object({
      action: z.literal("send-cart"),
      cartId: z.string(),
      to: z.string(),
      members: z.array(z.string()).max(3),
      hired: z.number().int().min(0).max(3),
    })
    .strict(),
  z
    .object({
      action: z.literal("permit"),
      length: z.enum(["day", "week", "season"]),
      // another settlement's, for a cart sent there (default: here)
      townId: z.string().max(80).optional(),
    })
    .strict(),
  z.object({ action: z.literal("ransom"), memberId: z.string() }).strict(),
]);
export type CompanyAction = z.infer<typeof companyActionSchema>;
export const companyNow = (meta: Record<string, unknown>) => {
  const time = meta.gameTime as { day: number; hour: number; minute: number } | undefined;
  return time ? time.day * 1440 + time.hour * 60 + time.minute : 1440;
};
/** What a fight's end does for the company where it was fought: raiders at its doors are beaten or not, and a win frees
 *  its people held there (owner 2026-12-22). */
export function companyFightEndPatch(meta: Record<string, unknown>, place: string | undefined, won: boolean) {
  const raid = companyRaidFought(meta, place, won, companyNow(meta));
  const now = raid ? { ...meta, gameCompany: raid } : meta;
  const freed = won ? companyFreeCaptives(now, place, companyNow(meta), "fight") : null;
  return freed ? { gameCompany: freed.company } : raid ? { gameCompany: raid } : {};
}
const refused = (reason: string) => new GameRouteRefusal(409, { error: `Company action refused: ${reason}`, reason });
const holdersAt = (meta: Record<string, unknown>, placeId: string) => [
  undefined,
  ...activeGamePartyCards(meta).map((c) => String(c.name)),
  ...gameReservesFromMetadata(meta)
    .filter((r) => r.post.kind === "camp" || r.post.placeId === placeId)
    .map((r) => r.name),
];
const activePayers = (meta: Record<string, unknown>) => [
  undefined,
  ...activeGamePartyCards(meta).map((c) => String(c.name)),
];

/** Read the same ledger as homes; settlement folds legacy home storage into the place stash. */
async function hydrateCompany(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  world: GameWorld,
  money: GameHomeMoney | null,
  elapsed = 0,
) {
  const company = companyFromMetadata(meta);
  const replies = await gameRepliesBefore(db, chatId);
  const present = worldPresent(world, [
    ...replies.ledger,
    ...readToldLedger(worldHomesPendingFromMetadata(meta).join("")),
  ]);
  // Land tax (owner 2026-12-22, like Kenshi): owned land pays the settlement it stands in, or the nearest one within
  // a day's walk.
  const reach = 1 / Math.max(1 / 64, worldRoamGrid(world).perCell);
  const shipNames = shipsFromMetadata(meta)
    .flatMap((ship) => [ship.name, ship.item])
    .map((name) => name.trim().toLowerCase())
    .filter((name) => name.length >= 3);
  const shipNamed = (words: string) =>
    shipNames.some((name) =>
      new RegExp(`(^|[^\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}])`, "iu").test(words),
    );
  const taxOf = (home: (typeof present.homes & object)[number], worth: number, prior?: CompanyLandTax) => {
    if (worldHomeIsTenancy(home) || !money) return undefined;
    // a ship the story calls the company's home is no land: it pays no land tax (playtest 2027-01-02)
    if (shipNamed(home.words)) return undefined;
    const town = worldTaxingTown(world.world.places, home.placeId, reach);
    if (!town) return undefined;
    const first = home.day + WORLD_LAND_TAX_DAYS;
    const sinceDay = Math.floor((companyNow(meta) - elapsed) / 1440);
    const kind = home.kind ?? "home";
    const value = worth > 0 ? worth : companyPropertyAsk(kind, town.rank ?? 0, money.everyday).price;
    return {
      townId: town.id,
      townName: town.name,
      // a home with no price of its own is valued once: its tax stays as first set, not moving with the prices the
      // party has seen since (playtest, 2026-12-23: a courtyard's tax read 1611, then 530, then 403 copper cash)
      perMonth:
        worth <= 0 && prior?.townId === town.id
          ? prior.perMonth
          : worldLandTax(value, worldLandTaxRate(world.world.seed, town)),
      // a home from before taxes were kept owes nothing for the past
      nextDay: prior?.nextDay ?? (first >= sinceDay ? first : sinceDay + WORLD_LAND_TAX_DAYS),
      ...(prior?.owed ? { owed: prior.owed, missed: prior.missed ?? 1 } : {}),
    } satisfies CompanyLandTax;
  };
  company.buildings = (present.homes ?? []).map((home) => {
    const prior = company.buildings.find((b) => companyBuildingId(b) === companyBuildingId(home));
    const told =
      home.priceWords && money ? (gameHomeWorth(home.priceWords, money) ?? home.price ?? 0) : (home.price ?? 0);
    // a flat rented since before the game, whose rent nobody has said, costs what such a one lets for
    const rank = world.world.places.find((place) => place.id === home.placeId)?.rank ?? 0;
    const rent =
      told || !home.since || !money ? told : companyPropertyAsk(home.kind ?? "home", rank, money.everyday).rent;
    const tax = taxOf(home, rent, prior?.tax);
    return {
      ...home,
      kind: home.kind ?? "home",
      stations: home.stations ?? [],
      shop: home.shop ?? false,
      market: home.market ?? /market|merchant/i.test(home.words),
      rentPerMonth: worldHomePaysRent(home) ? rent : 0,
      nextRentDay: prior?.nextRentDay ?? home.day + 30,
      warnedDay: prior?.warnedDay,
      lapsed: prior?.lapsed,
      lapseRecorded: prior?.lapseRecorded,
      ...(prior?.upgrades ? { upgrades: prior.upgrades } : {}),
      // what the company made of the place lives only in its own record, not in the home's tag
      ...(prior ? companyBuildingKept(prior) : {}),
      ...(tax ? { tax } : {}),
      ...(prior?.seized ? { seized: true } : {}),
    } satisfies CompanyBuilding;
  });
  // Keep lapsed records as tombstones so a delayed GM echo cannot renew a failed rental.
  for (const b of companyFromMetadata(meta).buildings.filter((b) => b.lapsed))
    if (!company.buildings.some((n) => companyBuildingId(n) === companyBuildingId(b))) company.buildings.push(b);
  for (const b of company.buildings) companyStash(company, b.placeId);
  const resolved = meta.gameRuleset ? resolveGameRuleset(meta, await loadRulesetRegistry()) : undefined;
  const book = resolved?.status === "ok" ? await loadGameInventoryItemBook(db, { chatId }, "player") : null;
  company.supplies = worldSupplies(
    world,
    resolved?.status === "ok" ? resolved.definition : undefined,
    (ref) => book?.entries.find((e) => e.item === ref)?.name,
    (book?.entries ?? []).filter((e) => !e.service).map((e) => e.name),
  );
  company.currency = money?.family ?? [];
  company.usual = money?.usual ? [...money.usual] : undefined;
  const reserves = gameReservesFromMetadata(meta);
  company.members = Object.fromEntries(
    Object.entries(company.members).filter(([id]) => reserves.some((r) => r.id === id)),
  );
  for (const r of reserves)
    company.members[r.id] ??= { since: Math.max(0, companyNow(meta) - elapsed), wagePerDay: 0, morale: 50 };
  return company;
}
function tagFor(building: CompanyBuilding, place: string, how = building.how as string) {
  return worldHomeTag({
    ...building,
    place,
    how: how as CompanyBuilding["how"],
    price: String(companyRented(building) ? building.rentPerMonth : (building.price ?? 0)),
  });
}
function pendingWith(meta: Record<string, unknown>, tag: string) {
  const pending = worldHomesPendingFromMetadata(meta);
  const owned = tag.match(/owned="[^"]*" place="[^"]*"/)?.[0];
  const next = pending.filter((t) => !owned || !t.includes(owned));
  if (next.length >= WORLD_HOMES_PENDING_MAX) throw refused("ledger-full");
  return [...next, tag];
}

/** The recipes the company knows: those everybody does, and the ones it has researched (market.ts). */
function knownRecipes(world: GameWorld, researched: readonly string[]) {
  // ponytail: the setting's own recipes; a ruleset's recipes (overworldRecipes) are not worked by reserves yet.
  const every = worldRecipes(world);
  const unknown = new Set(worldRecipesUnknown(every, researched).map((r) => r.id));
  return every.filter((r) => !unknown.has(r.id));
}

function upgradePrice(
  world: GameWorld,
  placeId: string,
  everyday: number,
  building: Pick<CompanyBuilding, "kind" | "upgrades" | "how" | "rentPerMonth">,
  what: CompanyUpgrade,
) {
  const rank = world.world.places.find((p) => p.id === placeId)?.rank ?? 0;
  return companyUpgradeAsk(building, what, {
    building: companyPropertyAsk(building.kind, rank, everyday).price,
    stations: companyStations(world, everyday),
  });
}

/** What building work on a building here would cost and take, with why it can't be done. */
function growthAt(
  world: GameWorld,
  placeId: string,
  everyday: number,
  building: CompanyBuilding,
  stash: { items: Array<{ name: string; quantity: number; holder?: string | null }> } | undefined,
  woodworking: number,
) {
  const town = world.world.places.find((p) => p.id === placeId);
  const rank = town?.rank ?? 0;
  const habitats = town ? worldCellHabitats(world, town.at) : [];
  const place = {
    family: worldKitWordsFamily(world.kit) ?? "fantasy",
    rank,
    wet: habitats.includes("coast") || habitats.includes("swamp"),
  };
  const shape = companyBuildingShape(building);
  const area = Math.max(1, shape.size.w * shape.size.d);
  // a bay at the building's own price, less the land it stands on
  const bay = (companyPropertyAsk(building.kind, rank, everyday).price / area) * 0.6;
  // timber, stone, planks, bricks and scrap in the store pay for some of it, at their worth
  const worth = Object.fromEntries(worldGoodsWorth(world));
  const stuff = /\b(?:timber|logs?|lumber|planks?|boards?|beams?|stone|bricks?|slate|scrap|steel|concrete|wood)\b/iu;
  const materials = (stash?.items ?? [])
    .filter((s) => !s.holder && stuff.test(s.name))
    .reduce((sum, s) => sum + (worth[s.name] ?? 0) * s.quantity * everyday, 0);
  return COMPANY_GROWTH_WORKS.map((work) => ({
    work,
    ...companyGrowthAsk(building, work, bay, materials, woodworking),
    ...(companyGrowthReason(building, work, work === "plot" ? undefined : "store", place)
      ? { reason: companyGrowthReason(building, work, work === "plot" ? undefined : "store", place) }
      : {}),
  }));
}

/** What bigger windows and another lamp cost in a building, and why either can't be had. */
function lightAt(world: GameWorld, placeId: string, everyday: number, building: CompanyBuilding) {
  const rank = world.world.places.find((p) => p.id === placeId)?.rank ?? 0;
  const { windows, lamps } = companyBuildingLighting(building);
  const powered = companyLampsPowered(worldKitArtFamily(world.kit));
  const owned = building.how !== "rented" && building.how !== "provided";
  return [
    {
      what: "windows" as const,
      price: Math.max(1, Math.round(companyPropertyAsk(building.kind, rank, everyday).price * 0.15)),
      ...(building.kind === "field"
        ? { reason: "station-field" }
        : !owned
          ? { reason: "needs-owned" }
          : windows >= COMPANY_WINDOWS_MAX
            ? { reason: "upgraded" }
            : {}),
    },
    {
      what: "lamp" as const,
      price: Math.max(1, Math.round(everyday * (powered ? 6 : 3))),
      ...(building.kind === "field"
        ? { reason: "station-field" }
        : lamps >= COMPANY_LAMPS_MAX
          ? { reason: "upgraded" }
          : {}),
    },
  ];
}

/** Who would raid the company's place at a settlement: somebody with a grudge, soldiers of a war there, or the
 *  setting's own raiders. */
function companyRaidersNear(
  world: GameWorld,
  present: WorldPresent | undefined,
  placeId: string,
): { raiders: string; peril: number } {
  const grudge = present?.grudges?.filter((each) => !each.settled).at(-1);
  const wartime = present ? worldWarFelt(world, present, placeId) : undefined;
  const family = worldKitArtFamily(world.kit) ?? "";
  if (grudge) return { raiders: `people of ${grudge.who}`, peril: 2.5 };
  if (wartime) return { raiders: "deserters from the war", peril: 2 };
  return {
    raiders:
      {
        modern: "armed robbers",
        jazz_age: "men from a rival mob",
        frontier: "outlaws from the hills",
        victorian: "a gang of roughs",
        wasteland: "raiders",
        scifi: "pirates",
        wuxia: "bandits",
        norse: "raiders from over the sea",
        arabian: "desert bandits",
        pirate: "a rival crew",
      }[worldKitWordsFamily(world.kit) ?? family] ?? "bandits",
    peril: 1,
  };
}

/** What each place where a reserve is posted offers their jobs (game-company-jobs.ts). */
function companyJobWorld(
  meta: Record<string, unknown>,
  world: GameWorld,
  company: GameCompany,
  money: GameHomeMoney | null,
  /** A day's food where the shops sell it (the setting's provisions price); else the money's everyday price. */
  food?: number,
  /** Where the party is, and the world as the story has left it. */
  now?: { partyAt?: string; present?: WorldPresent },
): CompanyJobWorld | undefined {
  if (!money) return undefined;
  const day = Math.floor(companyNow(meta) / 1440);
  const every = worldRecipes(world);
  const recipes = knownRecipes(world, worldRecipesResearched(meta));
  const worth = Object.fromEntries(worldGoodsWorth(world, every));
  const nodes = worldGatherNodesOn(world, day);
  const [crop, rareCrop] = worldSeasonCrop(world, worldDrawnSeason(world, day));
  const places: Record<string, CompanyJobPlace> = {};
  // Where reserves are posted, and every company stash (thieves weigh what it holds).
  const placeIds = [
    ...gameReservesFromMetadata(meta).flatMap((r) => (r.post.kind === "place" ? [r.post.placeId] : [])),
    ...Object.keys(company.stashes),
  ];
  for (const placeId of placeIds) {
    if (places[placeId]) continue;
    const at = world.world.places.find((p) => p.id === placeId);
    if (!at) continue;
    const near = nodes.filter((n) => Math.hypot(n.at.x - at.at.x, n.at.y - at.at.y) <= 8); // a day's walk out and back
    const town = at.rank !== undefined;
    // the land is the place's own, though the walk may cross into the next
    const riches = worldRichesAt(world, at.at);
    const soil = [...riches.values()].find((each) => each.kind === "crop");
    places[at.id] = {
      ...(town ? { townId: at.id, townName: at.name, rank: at.rank } : {}),
      gather: [
        ...new Map(
          near.map((n) => [
            n.item,
            {
              // a season's own crop comes as well as the land's main one
              ...(n.kind === "crop" ? soil : riches.get(n.item)),
              kind: n.kind,
              item: n.item,
              rare: n.rare,
              difficulty: worldGatherDifficulty(world, n),
            },
          ]),
        ).values(),
      ],
      ...(soil ? { farm: { ...soil, item: crop, rare: rareCrop, difficulty: 3 } } : {}),
      recipes,
      worth,
      taste: town ? worldTownTaste(world, at.id, day, every) : null,
      // What the party pays for a day's provisions in the shop (playtest, 2026-12-22: at the everyday price a space
      // worker's ration cost 40 credits while the dock shop sold a Ration Pack for 5).
      dayFood: food ?? money.everyday,
      workRate: worldTownWork(world, at.id, day)?.rate,
      ...companyRaidersNear(world, now?.present, at.id),
    };
  }
  return {
    seed: world.seed,
    places,
    ...(now?.partyAt ? { partyAt: now.partyAt } : {}),
    skills: gameLifeSkillBook(meta),
    loyalty: gameLoyaltyBook(meta),
    magic: worldHasMagic(world.kit),
    market: worldMarketFromMetadata(meta),
    supplies: company.supplies.filter((s) => s.use === "day").flatMap((s) => s.names),
    say: (amount) => worldHomeSaid(amount, money.family),
    uses: companyGoodUses(every),
    family: worldKitWordsFamily(world.kit) ?? "fantasy",
    winter: worldDrawnSeason(world, day + 1) === "winter",
    season: worldDrawnSeason(world, day + 1),
    seasonOf: (d) => worldDrawnSeason(world, d),
    hideout: (near) => {
      const at = near.flatMap((id) => world.world.places.find((p) => p.id === id)?.at ?? []);
      if (!at.length) return undefined;
      const x = at.reduce((sum, a) => sum + a.x, 0) / at.length;
      const y = at.reduce((sum, a) => sum + a.y, 0) / at.length;
      const away = (p: { at: { x: number; y: number } }) => Math.hypot(p.at.x - x, p.at.y - y);
      // the nearest site (a cave, a ruin, a camp), else the nearest settlement that isn't one of these
      const pick = (list: readonly (typeof world.world.places)[number][]) =>
        list.reduce<(typeof list)[number] | undefined>(
          (best, p) => (!best || away(p) < away(best) ? p : best),
          undefined,
        );
      const held =
        pick(worldSites(world)) ?? pick(world.world.places.filter((p) => p.rank !== undefined && !near.includes(p.id)));
      return held ? { id: held.id, name: held.name } : undefined;
    },
  };
}

/** Called by the shared clock hook. Currency, upkeep and journal changes commit together. */
export async function settleGameCompany(db: DB, chatId: string, elapsed = 0) {
  const money = await gameHomeMoney(db, chatId);
  return withChatMetadataPatchQueue(chatId, () =>
    db.transaction(() =>
      applyGameInventoryChangeHeld(db, chatId, async (stacks, meta) => {
        const world = await loadGameWorld(db, chatId, meta);
        if (!world) return { stacks, journal: [], value: null };
        const company = await hydrateCompany(db, chatId, meta, world, money, elapsed);
        const food = await createOverworld(db).overworldProvisionsPrice(chatId, meta, world);
        const { present } = (await presentOf(db, chatId, meta, world))!;
        const service = present.service?.find((each) => each.unit);
        const sworn = !!service && company.unit?.group !== service.group;
        const synced = companyUnitSynced(
          company.unit,
          service,
          !!service && worldServicePaid(worldServiceState(service, present.day)),
        );
        if (synced.unit) company.unit = synced.unit;
        else delete company.unit;
        const stayed = synced.gone.length
          ? gameReservesFromMetadata(meta).filter((reserve) => !synced.gone.includes(reserve.id))
          : undefined;
        const kept = meta.gameCompanyColors as { of?: string } | null | undefined;
        const groupColors = service && worldGroupColors(world, service.group, present);
        const colors =
          kept?.of && kept.of !== service?.group
            ? null
            : sworn && !gameCompanyColors(meta) && groupColors
              ? {
                  main: groupColors.main,
                  second: groupColors.second,
                  ...(groupColors.wear === "mark" ? { sash: true } : {}),
                  of: service.group,
                }
              : undefined;
        const unitTags: string[] = [];
        const left = gameReservesFromMetadata(meta).filter((reserve) => synced.gone.includes(reserve.id));
        for (const id of synced.gone) if (left.some((each) => each.id === id)) delete company.members[id];
        const result = settleCompany(
          { ...meta, gameCompany: company, gameInventory: stacks, ...(stayed ? { gameReserves: stayed } : {}) },
          companyNow(meta),
          companyJobWorld(meta, world, company, money, food, {
            partyAt: (await gameRosterPlace(db, chatId, meta)).id,
            present,
          }),
        );
        // The company as a unit of the group the player serves: named, colored and staffed by it while the service lasts.
        if (result.unitDuty) {
          const { duty, group, note } = result.unitDuty;
          unitTags.push(worldDutyTag(duty, group, note));
        }
        if (left.length)
          result.lines.push(`${left.map((each) => each.name).join(", ")} went back to those who sent them.`);
        const learnt = JSON.stringify(result.skills) !== JSON.stringify(gameLifeSkillBook(meta));
        const felt = JSON.stringify(result.loyalty) !== JSON.stringify(gameLoyaltyBook(meta));
        const marketChanged = JSON.stringify(result.market) !== JSON.stringify(worldMarketFromMetadata(meta));
        let pending = worldHomesPendingFromMetadata(meta);
        for (const b of result.company.buildings.filter((b) => b.lapsed && !b.lapseRecorded)) {
          const name = world.world.places.find((p) => p.id === b.placeId)?.name ?? b.placeId;
          const tag = tagFor(b, name, b.seized ? "lost" : "left");
          // A busy pending ledger must not block upkeep. Retry the lapse tag after the next reply.
          if (
            pending.length < WORLD_HOMES_PENDING_MAX ||
            pending.some((t) => t.includes(`owned="${b.words}" place="${name}"`))
          ) {
            pending = pendingWith({ gameHomesPending: pending }, tag);
            b.lapseRecorded = true;
          }
        }
        for (const tag of unitTags) pending = [...pending, tag];
        const reserves = result.reserves ?? stayed;
        if (
          !unitTags.length &&
          colors === undefined &&
          !result.lines.length &&
          !result.warnings.length &&
          !marketChanged &&
          !learnt &&
          !felt &&
          !reserves &&
          !result.ships &&
          JSON.stringify(result.company) === JSON.stringify(meta.gameCompany) &&
          JSON.stringify(pending) === JSON.stringify(meta.gameHomesPending ?? [])
        )
          return { stacks, journal: [], value: result.company };
        // what the company's day took from or put in the party's bags, in the item log too, so it adds up to the purse
        // (Sonnet company playtest, 2026-12-23: rent paid, and no row for the money leaving)
        const counted = (list: typeof stacks) => {
          const by = new Map<string, number>();
          for (const one of list) by.set(one.name, (by.get(one.name) ?? 0) + one.quantity);
          return by;
        };
        const was = counted(stacks);
        const now = counted(result.inventory);
        const moved = [...new Set([...was.keys(), ...now.keys()])].flatMap((item) => {
          const change = (now.get(item) ?? 0) - (was.get(item) ?? 0);
          return change
            ? [{ item, action: change > 0 ? ("acquired" as const) : ("used" as const), quantity: Math.abs(change) }]
            : [];
        });
        return {
          stacks: JSON.stringify(result.inventory) === JSON.stringify(stacks) ? stacks : result.inventory,
          journal: moved,
          events: [
            ...result.lines.map((content) => ({ title: "Company upkeep", content })),
            ...result.warnings.map((content) => ({ title: COMPANY_WARNING_TITLE, content })),
          ],
          metadata: {
            gameCompany: result.company,
            gameHomesPending: pending,
            gameHomeStores: result.homeStores,
            ...(marketChanged ? { gameMarket: result.market } : {}),
            ...(learnt ? { gameLifeSkills: result.skills } : {}),
            ...(felt ? { gameLoyalty: result.loyalty } : {}),
            ...(reserves ? { gameReserves: reserves } : {}),
            ...(result.ships ? { gameShips: result.ships } : {}),
            ...(colors !== undefined ? { gameCompanyColors: colors } : {}),
          },
          value: result.company,
        };
      }),
    ),
  );
}

/** The world as the story has left it, with what the Engine has still to tell. */
export async function presentOf(db: DB, chatId: string, meta: Record<string, unknown>, known?: GameWorld) {
  const world = known ?? (await loadGameWorld(db, chatId, meta));
  if (!world) return null;
  const { ledger } = await gameRepliesBefore(db, chatId);
  // Days rested through between two replies have passed too: the ledger only hears of them with the next reply.
  const day0 = meta.gameWorldDay0;
  const today = Math.floor(companyNow(meta) / 1440);
  const clock = typeof day0 === "number" && meta.gameTime ? `[world: clock="${today - day0}"]` : "";
  const present = worldPresent(world, [
    ...ledger,
    ...readToldLedger(worldHomesPendingFromMetadata(meta).join("") + clock),
  ]);
  return { world, present };
}

export function createGameCompany(db: DB) {
  const chats = createChatsStorage(db);
  async function context(chatId: string, meta: Record<string, unknown>) {
    const place = await gameRosterPlace(db, chatId, meta);
    const reason = (await gameFightOn(db, chatId, meta))
      ? "combat"
      : gameInDungeon(meta)
        ? "dungeon"
        : !place.settlement
          ? "elsewhere"
          : undefined;
    return { place, reason };
  }
  async function view(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return new GameRouteRefusal(404, { error: "Game not found" });
    await settleGameCompany(db, chatId);
    const meta = parseMeta((await chats.getById(chatId))!.metadata);
    const { place, reason } = await context(chatId, meta);
    const money = await gameHomeMoney(db, chatId);
    const company = companyFromMetadata(meta);
    const town = place.world?.world.places.find((p) => p.id === place.id);
    // Why each job would stop today, said as soon as it is set, not only after a day of it has passed (playtest,
    // 2026-12-22: a farmer posted without a hoe within reach lost three days before the pane said so). Not saved: the
    // day's settling still decides, and tells the news when it changes.
    const jobs = place.world
      ? companyJobWorld(
          meta,
          place.world,
          company,
          money,
          await createOverworld(db).overworldProvisionsPrice(chatId, meta, place.world),
        )
      : undefined;
    if (jobs)
      for (const r of gameReservesFromMetadata(meta)) {
        const member = company.members[r.id];
        if (!member || member.jobStopped === "hurt") continue;
        const now = companyJobBlocked(
          company,
          r,
          member.job,
          r.post.kind === "place" ? jobs.places[r.post.placeId] : undefined,
          normalizeGameInventoryStacks(meta.gameInventory),
          Math.floor(companyNow(meta) / 1440),
          jobs,
        );
        // a stolen tool keeps saying so until another is there
        if (now === "needs-tool" && member.jobStopped === "tool-stolen") continue;
        if (now) member.jobStopped = now;
        else delete member.jobStopped;
      }
    // Whether each member could gather where they are posted, said before the job is set (playtest, 2026-12-23: a
    // gatherer set to work with no tool learnt so only a day later), with the setting's own tools for what the land there
    // gives, so the pane can say which to buy.
    const tools = place.world ? worldTools(place.world.kit) : undefined;
    const gather = Object.fromEntries(
      gameReservesFromMetadata(meta).flatMap((r) => {
        const here = jobs && r.post.kind === "place" ? jobs.places[r.post.placeId] : undefined;
        if (!here || !tools || r.post.kind !== "place") return [];
        const reason = companyJobBlocked(
          company,
          r,
          { kind: "gather" },
          here,
          normalizeGameInventoryStacks(meta.gameInventory),
        );
        const stash = company.stashes[r.post.placeId] ?? { items: [], money: 0, orders: [] };
        const items = companyGatherable(r, here, stash, normalizeGameInventoryStacks(meta.gameInventory)).map(
          (g) => g.item,
        );
        return [
          [r.id, { reason, tools: [...new Set(here.gather.map((g) => tools[g.kind]))], items: [...new Set(items)] }],
        ];
      }),
    );
    const lived = await presentOf(db, chatId, meta);
    const { storyPlotOf } = await import("./company-talk.service.js");
    const threads = lived?.present.service?.length
      ? storyPlotOf(meta, (await gameRepliesBefore(db, chatId)).all).threads
      : [];
    return {
      company,
      service: await gameServiceView(db, chatId, meta, lived?.world ?? null, lived?.present ?? null, threads),
      // how many ships the company owns, for the repair job (ships.ts)
      ships: shipsFromMetadata(meta).length,
      // their names, so the Overview shows what the company owns at sea too
      shipNames: shipsFromMetadata(meta).map(shipCalled),
      reason,
      gather,
      placeId: place.id,
      placeName: place.name,
      heldHere: (meta.gameDungeonMap as { place?: string } | undefined)?.place ?? place.id,
      reserves: gameReservesFromMetadata(meta),
      placeNames: Object.fromEntries(place.world?.world.places.map((p) => [p.id, p.name]) ?? []),
      inventory: meta.gameInventory ?? [],
      holders: holdersAt(meta, place.id),
      offers:
        town && money
          ? COMPANY_BUILDINGS.map((kind) => {
              const ask = companyPropertyAsk(kind, town.rank ?? 0, money.everyday);
              // what owning it costs each month besides (owner 2026-12-22, like Kenshi)
              return {
                kind,
                words: companyBuildingWords(kind, place.world!.kit),
                ...ask,
                tax: worldLandTax(ask.price, worldLandTaxRate(place.world!.world.seed, town)),
              };
            })
          : [],
      stations: place.world && money ? companyStations(place.world, money.everyday) : [],
      cart: town && money ? companyCartAsk(money.everyday) : null,
      permits:
        town && money
          ? (["day", "week", "season"] as const).map((length) => ({
              length,
              price: companyPermitAsk(town.rank ?? 0, money.everyday, length),
            }))
          : [],
      day: Math.floor(companyNow(meta) / 1440),
      // where a ship sailing for the trade can go from here: the other ports, by sea (ships/trade.ts)
      seaDestinations:
        town && place.world && (company.carts ?? []).some((c) => c.ship && c.placeId === town.id)
          ? shipPortsFrom(place.world, town.id)
              .map((p) => ({ ...p, permitUntil: company.permits?.[p.id]?.until ?? null }))
              .sort((a, b) => a.days - b.days)
              .slice(0, 8)
          : [],
      destinations:
        town && place.world
          ? place.world.world.places
              .filter((p) => p.rank !== undefined && p.id !== town.id)
              .flatMap((p) => {
                const route = worldTrip(place.world!, town.id, p.id);
                if (!route) return [];
                // What it pays well for and has plenty of now: carts buy cheap in one town and sell in another.
                const taste = worldTownTaste(
                  place.world!,
                  p.id,
                  Math.floor(companyNow(meta) / 1440),
                  worldRecipes(place.world!),
                );
                return [
                  {
                    id: p.id,
                    name: p.name,
                    days: Math.max(1, Math.ceil(route.days)),
                    wants: taste?.wants.slice(0, 4) ?? [],
                    plenty: taste?.plenty.slice(0, 4) ?? [],
                    // its own permit, which a cart sent there needs to sell (bought with action "permit", townId)
                    permits: money
                      ? (["day", "week", "season"] as const).map((length) => ({
                          length,
                          price: companyPermitAsk(p.rank ?? 0, money.everyday, length),
                        }))
                      : [],
                    permitUntil: company.permits?.[p.id]?.until ?? null,
                  },
                ];
              })
              .sort((a, b) => a.days - b.days)
              .slice(0, 8)
          : [],
      beds: {
        all: companyBeds(company, place.id),
        free: companyBedsFree(company, gameReservesFromMetadata(meta), place.id),
      },
      // what each building here the company owns can still be given, with its price
      upgrades:
        place.world && money
          ? companyBuildingsHere(company, place.id).flatMap((b) =>
              ([...COMPANY_GROWTH, ...b.stations] as const)
                .filter((what) => !companyUpgradeReason(b, what))
                .map((what) => ({
                  buildingId: companyBuildingId(b),
                  what,
                  price: upgradePrice(place.world!, place.id, money.everyday, b, what),
                })),
            )
          : [],
      // building work each building here could take, with its price and days
      growth:
        place.world && money
          ? companyBuildingsHere(company, place.id).map((b) => ({
              buildingId: companyBuildingId(b),
              shape: companyBuildingShape(b),
              ...(b.works ? { works: b.works } : {}),
              options: growthAt(place.world!, place.id, money.everyday, b, company.stashes[place.id], 1),
              lighting: companyBuildingLighting(b),
              lights: lightAt(place.world!, place.id, money.everyday, b),
              powered: companyLampsPowered(worldKitArtFamily(place.world!.kit)),
            }))
          : [],
      // what hired hands cost a day each, and the law on drink here (a licence's price where there is one)
      ...(money
        ? {
            hire: {
              wage: Math.round(COMPANY_HAND_WAGE * money.everyday),
              max: COMPANY_HANDS_MAX,
              drink: companyDrinkLaw(place.world ? worldKitWordsFamily(place.world.kit) : undefined),
              licence: Math.round(COMPANY_LICENCE_DAYS * money.everyday),
            },
            // build mode: a day's food here (furniture, paint and floors are priced from it) and the best woodworker
            // posted here (fine pieces need 4, masterwork 7)
            furnish: {
              dayFood: money.everyday,
              woodworking: Math.max(
                0,
                ...gameReservesFromMetadata(meta)
                  .filter((r) => r.post.kind === "place" && r.post.placeId === place.id)
                  .map((r) => gameLifeSkillLevel(gameLifeSkillsOf(gameLifeSkillBook(meta), r.name).woodworking)),
              ),
            },
          }
        : {}),
      // each bathhouse's bath rooms: what each costs and why it can't be built yet, and what the store holds for them
      baths:
        place.world && money
          ? companyBuildingsHere(company, place.id)
              .filter((b) => b.trade === "bathhouse")
              .map((b) => {
                const rank = place.world!.world.places.find((p) => p.id === place.id)?.rank ?? 0;
                const items = (company.stashes[place.id]?.items ?? []).filter((s) => !s.holder && s.quantity > 0);
                return {
                  buildingId: companyBuildingId(b),
                  rooms: COMPANY_BATH_ROOMS.map((room) => ({
                    room,
                    price: companyBathAsk(room, rank, money.everyday),
                    built: !!b.baths?.includes(room),
                    ...(companyBathReason(b, room) && !b.baths?.includes(room)
                      ? { reason: companyBathReason(b, room) }
                      : {}),
                  })),
                  // each pool: its size and the price of each other size, and who it is for once the baths are separate
                  pools: COMPANY_BATH_POOLS.filter((pool) => pool === "main" || companyBathHasSecond(b)).map(
                    (pool) => ({
                      pool,
                      size: companyBathSizeOf(b, pool),
                      for: companyBathForOf(b, pool),
                      sizes: COMPANY_BATH_SIZES.map((size) => ({
                        size,
                        price: companyBathSizeAsk(size, rank, money.everyday),
                        ...(companyBathSizeReason(b, pool, size)
                          ? { reason: companyBathSizeReason(b, pool, size) }
                          : {}),
                      })),
                    }),
                  ),
                  separate: !!b.baths?.includes("split"),
                  separated: companyBathSeparated(b),
                  firewood: items.filter((s) => companyBathFuel(s.name)).reduce((n, s) => n + s.quantity, 0),
                  scents: items.filter((s) => companyBathScented(s.name)).reduce((n, s) => n + s.quantity, 0),
                  powered: companySaunaPowered(worldKitArtFamily(place.world!.kit)),
                  ...(b.bathDay ? { lastDay: b.bathDay } : {}),
                };
              })
          : [],
      // the businesses a building here can run, in the setting's words, and why one can't yet
      trades: companyBuildingsHere(company, place.id).flatMap((b) =>
        COMPANY_TRADES.map((trade) => ({
          buildingId: companyBuildingId(b),
          trade,
          words: companyTradeWords(trade, place.world ? worldKitWordsFamily(place.world.kit) : undefined),
          ...(companyTradeReason(b, trade) ? { reason: companyTradeReason(b, trade) } : {}),
        })),
      ),
      // each business's menu today and the week behind it, and who sells it ingredients (prices in coin)
      businesses:
        jobs && money
          ? companyBuildingsHere(company, place.id)
              .filter((b) => b.trade)
              .map((b) => {
                const spec = COMPANY_TRADE_SPECS[b.trade!];
                const stash = company.stashes[place.id] ?? { items: [], money: 0, orders: [] };
                const servable = stash.items.filter(
                  (s) => !s.holder && spec.serves.some((use) => companyGoodUse(s.name, jobs.uses) === use),
                );
                const menued = spec.serves.some((use) => COMPANY_USE_TASTES[use]);
                const menu = b.menu ?? {};
                const at = jobs.places[place.id];
                const food = Math.max(1, at?.dayFood ?? money.everyday);
                const sellers = companySellers({
                  places: jobs.places,
                  at: place.id,
                  carts: (company.carts ?? []).length > 0,
                  wanted: (b.orders ?? []).map((o) => o.item),
                });
                const today = companyMenuToday({
                  menu,
                  stock: servable.map((s) => ({
                    name: s.name,
                    quantity: s.quantity,
                    use: companyGoodUse(s.name, jobs.uses),
                  })),
                  size: companyMenuSize(b.kind, at?.rank ?? 0, b.trade),
                });
                const day = Math.floor(companyNow(meta) / 1440);
                return {
                  buildingId: companyBuildingId(b),
                  menued,
                  menu: menued
                    ? {
                        today: today.map((name) => ({
                          name,
                          stock: servable
                            .filter((s) => s.name.toLowerCase() === name)
                            .reduce((sum, s) => sum + s.quantity, 0),
                          tags: companyGoodTags(name),
                          appeal: menu.appeal?.[name] ?? 1,
                          week: menu.week?.[name] ?? 0,
                          ready: companySignatureReady(menu, name),
                        })),
                        pinned: menu.pinned ?? [],
                        special: menu.special ?? null,
                        signature: menu.signature ?? null,
                        missed: menu.missed ?? {},
                      }
                    : null,
                  orders: (b.orders ?? []).map((o) => ({
                    ...o,
                    most: Math.round(o.most * food),
                    ...(o.contract && o.contract.until < day ? { contract: undefined } : {}),
                  })),
                  sellers: sellers.map((one) => ({
                    id: one.id,
                    kind: one.kind,
                    townName: one.townName ?? null,
                    haul: one.haul,
                    refused: (b.refused?.[one.id] ?? -1) >= day,
                    goods: Object.entries(one.goods).map(([item, g]) => ({
                      item,
                      price: Math.max(1, Math.round(g.price * food)),
                      daily: g.daily,
                    })),
                  })),
                };
              })
          : [],
      // the animals each building here keeps, the pens it could build, and what the market sells (prices in coin)
      livestock:
        place.world && money
          ? (() => {
              const family = worldKitArtFamily(place.world!.kit);
              const at = jobs?.places[place.id];
              const pasture =
                !!at &&
                [...at.gather, ...(at.farm ? [at.farm] : [])].some((l) => l.kind === "crop" || l.kind === "game");
              const kinds = companyAnimalsOf(family);
              return {
                market: town
                  ? kinds.map((kind) => ({
                      kind,
                      pen: COMPANY_ANIMAL_SPECS[kind].pen,
                      price: Math.max(1, Math.round(companyAnimalPrice(kind, pasture) * money.everyday)),
                      butcher: COMPANY_ANIMAL_SPECS[kind].butcher ?? null,
                    }))
                  : [],
                pens: [...new Set(kinds.map((k) => COMPANY_ANIMAL_SPECS[k].pen))].map((pen) => ({
                  pen,
                  holds: COMPANY_PEN_SPECS[pen].holds,
                  price: Math.round(COMPANY_PEN_SPECS[pen].price * money.everyday),
                })),
                buildings: companyBuildingsHere(company, place.id).map((b) => ({
                  buildingId: companyBuildingId(b),
                  owned: !worldHomeIsTenancy(b),
                  pens: b.pens ?? {},
                  herds: (b.herds ?? []).map((h) => ({
                    ...h,
                    room: companyAnimalRoom(b.pens, b.herds, h.kind),
                  })),
                })),
              };
            })()
          : null,
      guard: money ? companyGuardAsk(money.everyday, 1) : null,
      recipes: place.world
        ? knownRecipes(place.world, worldRecipesResearched(meta)).map((r) => ({
            id: r.id,
            name: r.output.item,
            station: companyRecipeStation(r),
          }))
        : [],
    };
  }
  async function act(chatId: string, action: CompanyAction) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return new GameRouteRefusal(404, { error: "Game not found" });
    // A name can be changed anywhere and at any time: on the road, in a fight, with no world.
    if (action.action === "rename") {
      const name = gameCompanyNameClean(action.name);
      await chats.patchMetadata(chatId, { gameCompanyName: name || null });
      return { saved: true };
    }
    // So can its colors, and those of a member's gear.
    if (action.action === "colors") {
      await chats.patchMetadata(chatId, { gameCompanyColors: action.colors });
      return { saved: true };
    }
    if (action.action === "gear") {
      await chats.patchMetadata(chatId, (meta) => ({
        gameMemberGear: gameMemberGearWith(meta, action.member, action.gear),
      }));
      return { saved: true };
    }
    if (action.action === "song") {
      await chats.patchMetadata(chatId, (meta) => ({
        gameMemberSongs: gameMemberSongsWith(meta, action.member, action.song),
      }));
      return { saved: true };
    }
    if (action.action === "resign") {
      const serves = (await presentOf(db, chatId, parseMeta(chat.metadata)))?.present.service ?? [];
      const service = worldServiceOf(serves, action.group);
      if (!service) throw refused("not-in-service");
      const tag = worldServiceTag({ service: "left", group: service.group });
      await chats.patchMetadata(chatId, (meta) => {
        const pending = worldHomesPendingFromMetadata(meta);
        if (pending.includes(tag)) return {};
        if (pending.length >= WORLD_HOMES_PENDING_MAX) throw refused("ledger-full");
        return { gameHomesPending: [...pending, tag] };
      });
      return { saved: true };
    }
    if (action.action === "unit") {
      const serves = (await presentOf(db, chatId, parseMeta(chat.metadata)))?.present.service ?? [];
      const service = worldServiceOf(serves, action.group);
      if (!service) throw refused("not-in-service");
      const name = gameCompanyNameClean(action.name);
      if (name && !worldServiceCommand(service)) throw refused("no-command");
      // one company is one group's unit
      if (name && serves.some((each) => each.unit && each !== service)) throw refused("other-unit");
      const held = companyFromMetadata(parseMeta(chat.metadata)).unit;
      if (!name && held?.orders) throw refused("orders-out");
      const tag = worldServiceTag({ service: service.role, group: service.group, unit: name || "none" });
      await chats.patchMetadata(chatId, (meta) => {
        const pending = worldHomesPendingFromMetadata(meta);
        if (pending.length >= WORLD_HOMES_PENDING_MAX) throw refused("ledger-full");
        return { gameHomesPending: [...pending, tag] };
      });
      await settleGameCompany(db, chatId);
      return { saved: true };
    }
    await settleGameCompany(db, chatId);
    if (action.action === "send-orders") {
      const meta = parseMeta((await chats.getById(chatId))!.metadata);
      const { place, reason } = await context(chatId, meta);
      if (reason) throw refused(reason);
      const present = (await presentOf(db, chatId, meta))?.present;
      const service = present?.service?.find((each) => each.unit);
      const company = companyFromMetadata(meta);
      if (!service || !present || !company.unit) throw refused("not-in-service");
      if (company.unit.orders) throw refused("orders-out");
      const state = worldServiceState(service, present.day);
      if (state === "quiet" || state === "busy") throw refused("no-orders");
      const people = gameReservesFromMetadata(meta).filter((reserve) => action.members.includes(reserve.id));
      if (
        people.length !== new Set(action.members).size ||
        people.some(
          (each) =>
            companyAway(company, each.id) ||
            company.members[each.id]?.captive ||
            companyReserveHurt(each) ||
            !gameReserveHere(each, place.id),
        )
      )
        throw refused("not-ready");
      const day = Math.floor(companyNow(meta) / 1440);
      const until = day + 3 + (day % 3);
      const names = people.map((each) => each.name).join(", ");
      const tag = worldDutyTag(
        "begun",
        service.group,
        `${names} of ${service.unit} set out on their orders`,
        present.day + until - day,
      );
      await chats.patchMetadata(chatId, (fresh) => {
        const now = companyFromMetadata(fresh);
        const pending = worldHomesPendingFromMetadata(fresh);
        if (!now.unit || now.unit.orders) throw refused("orders-out");
        if (pending.length >= WORLD_HOMES_PENDING_MAX) throw refused("ledger-full");
        now.unit.orders = { members: people.map((each) => each.id), from: day, until };
        return { gameCompany: now, gameHomesPending: [...pending, tag] };
      });
      return { saved: true };
    }
    const money = await gameHomeMoney(db, chatId);
    try {
      const result = await withChatMetadataPatchQueue(chatId, () =>
        db.transaction(() =>
          applyGameInventoryChangeHeld(db, chatId, async (stacks, meta) => {
            const { place, reason } = await context(chatId, meta);
            // a ransom is paid where the captive is held, out of town as often as not
            if (reason && !(action.action === "ransom" && reason !== "combat")) throw refused(reason);
            if (!place.world || !money) throw refused("unavailable");
            let company = await hydrateCompany(db, chatId, meta, place.world, money);
            const now = companyNow(meta);
            let inventory = stacks;
            let pending = worldHomesPendingFromMetadata(meta);
            let reserves = gameReservesFromMetadata(meta);
            let line = "";
            // The coins paid and the change, for the journal's item log, as a hire writes them (playtest,
            // 2026-12-23: a stall's 160 copper rent was missing from the log).
            const coins: Array<{ item: string; action: "used" | "acquired"; quantity: number }> = [];
            const pay = (cost: number) => {
              const paid = payGameInventoryCoinsTogether(
                inventory,
                activePayers(meta),
                money.family,
                cost,
                money.usual,
              );
              if (!paid.ok) throw refused("money");
              inventory = paid.stacks;
              coins.push(
                ...paid.paid.map((p) => ({ item: p.name, action: "used" as const, quantity: p.count })),
                ...paid.change.map((p) => ({ item: p.name, action: "acquired" as const, quantity: p.count })),
              );
            };
            const building =
              "buildingId" in action
                ? company.buildings.find(
                    (b) => companyBuildingId(b) === action.buildingId && b.placeId === place.id && !b.lapsed,
                  )
                : undefined;
            if ("placeId" in action && action.placeId !== place.id) throw refused("elsewhere");
            if (action.action === "acquire") {
              const words = companyBuildingWords(action.kind, place.world.kit);
              if (company.buildings.some((b) => b.placeId === place.id && b.words === words && !b.lapsed))
                throw refused("already-owned");
              const town = place.world.world.places.find((p) => p.id === place.id)!;
              const quote = companyPropertyAsk(action.kind, town.rank ?? 0, money.everyday);
              pay(action.how === "bought" ? quote.price : quote.rent);
              const b: CompanyBuilding = {
                placeId: place.id,
                words,
                owners: ["Party"],
                how: action.how,
                price: action.how === "rented" ? quote.rent : quote.price,
                kind: action.kind,
                stations: [],
                shop: action.kind === "stall" || action.kind === "storefront",
                market: true,
                day: Math.floor(now / 1440),
                rentPerMonth: action.how === "rented" ? quote.rent : 0,
                nextRentDay: Math.floor(now / 1440) + 30,
              };
              company.buildings = [
                ...company.buildings.filter((old) => companyBuildingId(old) !== companyBuildingId(b)),
                b,
              ];
              companyStash(company, place.id);
              pending = pendingWith(meta, tagFor(b, place.name));
              line = `${action.how === "bought" ? "Bought" : "Rented"} a ${words} in ${place.name} for ${worldHomeSaid(action.how === "bought" ? quote.price : quote.rent, money.family)}${action.how === "bought" ? "" : " a month"}.`;
            } else if (action.action === "install") {
              const offers = companyStations(place.world, money.everyday);
              const why = companyCanInstall(
                building,
                action.station,
                offers.map((o) => o.kind),
              );
              if (why || !building) throw refused(why ?? "needs-building");
              const offer = offers.find((o) => o.kind === action.station)!;
              pay(offer.price);
              building.stations.push(action.station);
              pending = pendingWith(meta, tagFor(building, place.name));
              line = `Installed ${/^[aeiou]/i.test(offer.words) ? "an" : "a"} ${offer.words.toLowerCase()} in ${companyThe(building.words)} for ${worldHomeSaid(offer.price, money.family)}.`;
            } else if (action.action === "upgrade") {
              const why = companyUpgradeReason(building, action.what);
              if (why || !building) throw refused(why ?? "needs-building");
              const price = upgradePrice(place.world, place.id, money.everyday, building, action.what);
              pay(price);
              companyUpgrade(building, action.what);
              const got =
                action.what === "beds"
                  ? "more beds"
                  : action.what === "store"
                    ? "a bigger store"
                    : action.what === "defence"
                      ? ["locks and shutters", "a watch post", "walls and a gate"][
                          (building.upgrades?.defence ?? 1) - 1
                        ]
                      : action.what === "comfort"
                        ? ["a warm hearth", "a common room", "a garden"][(building.upgrades?.comfort ?? 1) - 1]
                        : `a better ${action.what}`;
              line = `The ${building.words} in ${place.name} got ${got} for ${worldHomeSaid(price, money.family)}.`;
            } else if (action.action === "shop") {
              if (
                !building ||
                !(
                  building.kind === "stall" ||
                  building.kind === "storefront" ||
                  (building.kind === "home" && building.market)
                )
              )
                throw refused("needs-shop");
              building.shop = action.enabled;
              pending = pendingWith(meta, tagFor(building, place.name));
              line = `The shop in the ${building.words} ${action.enabled ? "opened" : "closed"}.`;
            } else if (action.action === "grow") {
              if (!building) throw refused("needs-building");
              const wood = Math.max(
                1,
                ...gameReservesFromMetadata(meta)
                  .filter((r) => r.post.kind === "place" && r.post.placeId === place.id)
                  .map((r) => gameLifeSkillLevel(gameLifeSkillsOf(gameLifeSkillBook(meta), r.name).woodworking)),
              );
              const option = growthAt(
                place.world,
                place.id,
                money.everyday,
                building,
                company.stashes[place.id],
                wood,
              ).find((each) => each.work === action.work)!;
              const town = place.world.world.places.find((p) => p.id === place.id);
              const habitats = town ? worldCellHabitats(place.world, town.at) : [];
              const why = companyGrowthReason(building, action.work, action.room, {
                family: worldKitWordsFamily(place.world.kit) ?? "fantasy",
                rank: town?.rank ?? 0,
                wet: habitats.includes("coast") || habitats.includes("swamp"),
              });
              if (why) throw refused(why);
              pay(option.price);
              // the building stuff used comes out of the store, the dearest pieces last
              let owed = option.materials;
              const stash = company.stashes[place.id];
              if (stash && owed > 0) {
                const worth = Object.fromEntries(worldGoodsWorth(place.world));
                const stuff =
                  /\b(?:timber|logs?|lumber|planks?|boards?|beams?|stone|bricks?|slate|scrap|steel|concrete|wood)\b/iu;
                for (const item of stash.items) {
                  if (owed <= 0 || item.holder || !stuff.test(item.name)) continue;
                  const each = (worth[item.name] ?? 0) * money.everyday;
                  if (each <= 0) continue;
                  const used = Math.min(item.quantity, Math.ceil(owed / each));
                  item.quantity -= used;
                  owed -= used * each;
                }
                stash.items = stash.items.filter((item) => item.quantity > 0);
              }
              const today = Math.floor(now / 1440);
              if (option.days)
                building.works = {
                  work: action.work,
                  ...(action.room ? { room: action.room } : {}),
                  until: today + option.days,
                };
              else building.shape = companyGrown(building, action.work, action.room);
              const what = {
                extend: "an extension",
                floor: "a new storey",
                basement: "a basement",
                plot: "the empty plot next door",
              }[action.work];
              line = option.days
                ? `Builders started on ${what} for ${companyThe(building.words)} in ${place.name}, for ${worldHomeSaid(option.price, money.family)}${option.materials ? ` and building stuff from the store` : ""}; it is done on day ${today + option.days}.`
                : `Bought ${what} to ${companyThe(building.words)} in ${place.name} for ${worldHomeSaid(option.price, money.family)}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "light") {
              if (!building) throw refused("needs-building");
              const option = lightAt(place.world, place.id, money.everyday, building).find(
                (o) => o.what === action.what,
              )!;
              if (option.reason) throw refused(option.reason);
              pay(option.price);
              const had = companyBuildingLighting(building);
              building.lighting =
                action.what === "windows" ? { ...had, windows: had.windows + 1 } : { ...had, lamps: had.lamps + 1 };
              const powered = companyLampsPowered(worldKitArtFamily(place.world.kit));
              line =
                action.what === "windows"
                  ? `Put bigger windows into ${companyThe(building.words)} in ${place.name} for ${worldHomeSaid(option.price, money.family)}.`
                  : `Hung ${powered ? "an electric lamp" : "a lamp"} in ${companyThe(building.words)} in ${place.name} for ${worldHomeSaid(option.price, money.family)}${powered ? "" : "; it burns oil or candles from the store"}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "buy-in") {
              if (!building?.trade) throw refused("needs-business");
              if (action.enabled) building.buyIn = true;
              else delete building.buyIn;
              line = action.enabled
                ? `${building.tradeName || companyThe(building.words)} buys from the market in ${place.name} what its store runs out of.`
                : `${building.tradeName || companyThe(building.words)} serves only what its store holds.`;
            } else if (action.action === "pen") {
              if (!building) throw refused("needs-building");
              if (worldHomeIsTenancy(building)) throw refused("needs-owned");
              if (
                !companyAnimalsOf(worldKitArtFamily(place.world.kit)).some(
                  (k) => COMPANY_ANIMAL_SPECS[k].pen === action.pen,
                )
              )
                throw refused("no-such-pen");
              const price = Math.round(COMPANY_PEN_SPECS[action.pen].price * money.everyday);
              pay(price);
              building.pens = { ...building.pens, [action.pen]: (building.pens?.[action.pen] ?? 0) + 1 };
              line = `Built a ${action.pen} at ${companyThe(building.words)} in ${place.name} for ${worldHomeSaid(price, money.family)}; it holds ${COMPANY_PEN_SPECS[action.pen].holds}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "herd") {
              if (!building) throw refused("needs-building");
              const kind = action.kind;
              if (!companyAnimalsOf(worldKitArtFamily(place.world.kit)).includes(kind)) throw refused("no-such-animal");
              const town = place.world.world.places.find((p) => p.id === place.id);
              const pasture = (companyJobWorld(meta, place.world, company, money)?.places[place.id]?.gather ?? []).some(
                (l) => l.kind === "crop" || l.kind === "game",
              );
              const each = Math.max(1, Math.round(companyAnimalPrice(kind, pasture) * money.everyday));
              const herds = (building.herds ??= []);
              const herd = herds.find((h) => h.kind === kind);
              const many = action.count === 1 ? kind : companyAnimalPlural(kind);
              if (action.op === "buy") {
                if (town?.rank === undefined) throw refused("needs-town");
                if (companyAnimalRoom(building.pens, herds, kind) < action.count) throw refused("needs-pen");
                pay(each * action.count);
                // animals bought today give nothing until tomorrow's round
                if (!herds.length) building.herdDay = Math.floor(companyNow(meta) / 1440);
                if (herd) herd.count += action.count;
                else herds.push({ kind, count: action.count });
                line = `Bought ${action.count} ${many} for ${companyThe(building.words)} in ${place.name} for ${worldHomeSaid(each * action.count, money.family)}.`;
              } else {
                if (!herd || herd.count < action.count) throw refused("not-enough-animals");
                herd.count -= action.count;
                if (!herd.count) herds.splice(herds.indexOf(herd), 1);
                const stash = companyStash(company, place.id);
                if (action.op === "sell") {
                  if (town?.rank === undefined) throw refused("needs-town");
                  const got = Math.floor(each * action.count * 0.6);
                  stash.money += got;
                  line = `Sold ${action.count} ${many} at the market in ${place.name} for ${worldHomeSaid(got, money.family)}.`;
                } else {
                  const goods = companyButcher(kind, action.count);
                  if (!Object.keys(goods).length) throw refused("cannot-butcher");
                  for (const [good, n] of Object.entries(goods)) {
                    const there = stash.items.find((s) => s.name === good && !s.quality && !s.holder);
                    if (there) there.quantity += n;
                    else
                      stash.items.push({
                        id: `butcher-${place.id}-${good}-${Date.now().toString(36)}`,
                        name: good,
                        quantity: n,
                      });
                  }
                  line = `Butchered ${action.count} ${many} at ${companyThe(building.words)}: ${Object.entries(goods)
                    .map(([good, n]) => `${n} ${good}`)
                    .join(", ")} went into the store.`;
                }
              }
              if (!herds.length) delete building.herds;
            } else if (action.action === "menu") {
              if (!building?.trade) throw refused("needs-business");
              const clean = (name: string | null) => name?.trim().toLowerCase() || undefined;
              const menu = (building.menu ??= {});
              const pinned = [...new Set(action.pinned.map(clean).filter((n): n is string => !!n))];
              if (pinned.length) menu.pinned = pinned;
              else delete menu.pinned;
              const special = clean(action.special);
              if (special) menu.special = special;
              else delete menu.special;
              const signature = clean(action.signature);
              if (signature && signature !== menu.signature && !companySignatureReady(menu, signature))
                throw refused("signature-not-ready");
              if (signature) menu.signature = signature;
              else delete menu.signature;
              const house = building.tradeName || companyThe(building.words);
              line = signature
                ? `${house} in ${place.name} is known for its ${signature}.`
                : `Changed the menu of ${house} in ${place.name}.`;
              if (signature) pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "supply") {
              if (!building?.trade) throw refused("needs-business");
              const today = Math.floor(now / 1440);
              const food = Math.max(1, money.everyday);
              const before = building.orders ?? [];
              // one row per ingredient: a second row for the same one adds its sellers to the first (business playtest)
              const rows: typeof action.orders = [];
              for (const o of action.orders) {
                const same = rows.find((r) => r.item.toLowerCase() === o.item.toLowerCase());
                if (!same) rows.push({ ...o, sellers: [...o.sellers] });
                else
                  for (const id of o.sellers)
                    if (!same.sellers.includes(id) && same.sellers.length < 4) same.sellers.push(id);
              }
              const after: CompanySupplyOrder[] = rows.map((o) => {
                const had = before.find((b) => b.item === o.item);
                const seller = o.sellers[0]!;
                const kept = had?.contract && had.contract.seller === seller && had.contract.until >= today;
                if (o.contract && !kept && (building.refused?.[seller] ?? -1) >= today)
                  throw refused("contract-refused");
                return {
                  item: o.item,
                  keep: o.keep,
                  most: o.most / food,
                  sellers: o.sellers,
                  ...(o.contract
                    ? { contract: kept ? had!.contract! : { seller, until: today + COMPANY_CONTRACT_DAYS } }
                    : {}),
                };
              });
              const broken = companyContractsBroken(before, after, today);
              for (const seller of broken) (building.refused ??= {})[seller] = today + 30;
              if (after.length) building.orders = after;
              else delete building.orders;
              const house = building.tradeName || companyThe(building.words);
              line = after.length
                ? `${house} in ${place.name} keeps ${after.map((o) => `${o.keep} ${o.item}`).join(", ")} in stock, bought each morning.`
                : `${house} in ${place.name} no longer buys ingredients.`;
              if (broken.length)
                line += ` Breaking ${broken.length === 1 ? "a contract" : "contracts"} early means ${broken.length === 1 ? "that seller refuses" : "those sellers refuse"} new contracts for 30 days.`;
            } else if (action.action === "hands") {
              if (!building?.trade) throw refused("needs-business");
              if (action.count) building.hands = action.count;
              else delete building.hands;
              const house = building.tradeName || companyThe(building.words);
              line = action.count
                ? `${house} in ${place.name} has ${action.count} hired hand${action.count === 1 ? "" : "s"}, paid ${worldHomeSaid(Math.round(action.count * COMPANY_HAND_WAGE * money.everyday), money.family)} a day.`
                : `${house} in ${place.name} let its hired hands go.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "bath") {
              if (!building) throw refused("needs-building");
              const why = companyBathReason(building, action.room);
              if (why) throw refused(why);
              const rank = place.world.world.places.find((p) => p.id === place.id)?.rank ?? 0;
              const price = companyBathAsk(action.room, rank, money.everyday);
              pay(price);
              building.baths = [...(building.baths ?? []), action.room];
              if (action.room === "split")
                building.standing = Math.min(
                  100,
                  (building.standing ?? COMPANY_STANDING_START) + COMPANY_BATH_SPLIT_STANDING,
                );
              const said = {
                split: "separate men's and women's baths",
                scented: "a scented bath",
                private: "private baths",
                second: "a second great bath",
                sauna: "a sauna",
              }[action.room];
              line = `Built ${said} at ${building.tradeName || companyThe(building.words)} in ${place.name} for ${worldHomeSaid(price, money.family)}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "room") {
              // build mode: a room's use and name (any building the party has, rented ones too: furniture and names
              // are the tenant's; walls are not touched here)
              if (!building || building.lapsed) throw refused("needs-building");
              building.layout = buildingLayoutWith(building.layout, action.room, {
                ...(action.use !== undefined ? { use: action.use } : {}),
                ...(action.name !== undefined ? { name: action.name } : {}),
              });
              const chosen = building.layout.rooms?.[action.room];
              line = chosen?.name
                ? `A room at ${building.tradeName || companyThe(building.words)} in ${place.name} is now called "${chosen.name}"${chosen.use ? ` and used as a ${chosen.use}` : ""}.`
                : `A room at ${building.tradeName || companyThe(building.words)} in ${place.name} is now used as a ${chosen?.use ?? "room"}.`;
            } else if (action.action === "walls") {
              // build mode, step 5: inner walls go up or come down after the builders' days (owner 2027-01-02)
              if (!building || building.lapsed) throw refused("needs-building");
              const layout: BuildingLayout = { ...(building.layout ?? {}) };
              if (
                (layout.walls?.length ?? 0) + (layout.wallsPending?.length ?? 0) + action.changes.length >
                BUILDING_WALLS_MOST
              )
                throw refused("too-many-walls");
              // ponytail: the rooms are the client's plan (the server has none); a change that no longer fits is skipped on entry
              let cost = 0;
              let ready = Math.max(Math.floor(now / 1440), ...(layout.wallsPending ?? []).map((w) => w.ready));
              const pending = [...(layout.wallsPending ?? [])];
              for (const ch of action.changes) {
                const spec = BUILDING_WALL_SPECS[ch.op];
                cost += Math.ceil(spec.days * money.everyday);
                ready += spec.building;
                pending.push({ ...ch, ready });
              }
              pay(cost);
              building.layout = { ...layout, wallsPending: pending };
              line = `Builders started on ${action.changes.length} wall${action.changes.length === 1 ? "" : "s"} at ${building.tradeName || companyThe(building.words)} in ${place.name} for ${worldHomeSaid(cost, money.family)}; done in ${ready - Math.floor(now / 1440)} days.`;
            } else if (action.action === "layout") {
              // build mode: the pieces of every floor as the player left them, and what they sold (half its worth, into
              // the stash here); a piece a member chose, sold, costs that member a little morale (moving it costs nothing)
              if (!building || building.lapsed) throw refused("needs-building");
              const floors = action.floors.map((floor) => ({
                f: floor.f,
                props: floor.props.map(buildingPieceClean).filter((p): p is NonNullable<typeof p> => !!p),
              }));
              if (floors.reduce((n, floor) => n + floor.props.length, 0) > BUILDING_PIECES_MOST)
                throw refused("too-many-pieces");
              // ponytail: the first save's fit-out is drawn by the client, so the server can't check what was sold
              // against it; later saves can (pieces kept before, less those now). Ceiling: a cheat at the first save.
              const before = building.layout?.floors?.reduce((n, floor) => n + floor.props.length, 0);
              const after = floors.reduce((n, floor) => n + floor.props.length, 0);
              const sold = before === undefined ? action.sold : action.sold.slice(0, Math.max(0, before - after));
              const refund = sold.reduce(
                (n, p) => n + (p.broken ? 0 : buildingPieceRefund(p.type, p.w, p.h, money.everyday)),
                0,
              ); // a broken piece sells for nothing
              // step 3: new pieces (fine and masterwork need a woodworker that good posted here), paint and floors
              const wood = Math.max(
                0,
                ...reserves
                  .filter((r) => r.post.kind === "place" && r.post.placeId === place.id)
                  .map((r) => gameLifeSkillLevel(gameLifeSkillsOf(gameLifeSkillBook(meta), r.name).woodworking)),
              );
              let cost = 0;
              for (const b of action.bought ?? []) {
                const piece = buildingCataloguePiece(b.type);
                if (!piece) throw refused("unknown-piece");
                if (wood < BUILDING_PIECE_QUALITY_SPECS[b.quality].woodworking) throw refused("needs-woodworker");
                cost += buildingPiecePrice(piece.type, piece.w, piece.h, b.quality, money.everyday);
              }
              // a stove bought in build mode is the building's cooking station, priced as one (playtest 2027-01-02: a
              // stove placed there didn't count for a tavern or a food place)
              if (
                (action.bought ?? []).some((b) => b.type === "stove") &&
                !companyCanInstall(building, "stove", companyStations(place.world, money.everyday).map((o) => o.kind))
              )
                building.stations.push("stove");
              // damage and loss: a broken piece is mended for a quarter of its price; the save can't mend more than it pays for
              const mended = action.mended ?? [];
              if (
                buildingLayoutBroken({ floors }) <
                buildingLayoutBroken(building.layout) - mended.length - sold.length
              )
                throw refused("unpaid-mending");
              for (const m of mended) cost += buildingPieceMendPrice(m.type, m.w, m.h, m.made, money.everyday);
              // yards: pieces added are paid for, pieces taken away give half back (into the stash, with the furniture)
              let yardBack = 0;
              if (action.yard) {
                const kinds = action.yard.map((k) => buildingYardPiece(k));
                if (kinds.some((k) => !k)) throw refused("unknown-piece");
                const left = [...(building.layout?.yard ?? [])];
                for (const k of kinds as BuildingYardPiece[]) {
                  const i = left.indexOf(k);
                  if (i >= 0) left.splice(i, 1);
                  else cost += buildingYardPrice(k, money.everyday);
                }
                for (const k of left) {
                  const y = buildingYardPiece(k);
                  if (y) yardBack += Math.round(buildingYardPrice(y, money.everyday) / 2);
                }
              }

              let layout: BuildingLayout = { ...(building.layout ?? {}), floors };
              for (const r of action.rooms ?? []) {
                const was = layout.rooms?.[r.room];
                // ponytail: the room's size comes from the client's plan (the server has no plan); capped at 400 cells
                cost += buildingRoomChangePrice(was, r, money.everyday);
                layout = buildingLayoutWith(layout, r.room, {
                  paint: r.paint,
                  floor: r.floor,
                  floorTint: r.floorTint,
                  wall: r.wall,
                });
              }
              if (cost) pay(cost);
              if (action.yard) layout = { ...layout, yard: [...action.yard] };
              building.layout = layout;
              if (yardBack) companyStash(company, place.id).money += yardBack;
              if (refund) companyStash(company, place.id).money += refund;
              for (const p of sold) {
                if (!p.flair) continue;
                const r = reserves.find((each) => each.name.toLowerCase() === p.flair!.toLowerCase());
                const m = r && company.members[r.id];
                if (m) m.morale = Math.max(0, (m.morale ?? 50) - BUILDING_FLAIR_SOLD_MORALE);
              }
              const bought = action.bought?.length ?? 0;
              line =
                mended.length && !bought
                  ? `Mended ${mended.length} piece${mended.length === 1 ? "" : "s"} of furniture at ${building.tradeName || companyThe(building.words)} in ${place.name} for ${worldHomeSaid(cost, money.family)}.`
                  : bought
                    ? `Furnished ${building.tradeName || companyThe(building.words)} in ${place.name}: ${bought} new piece${bought === 1 ? "" : "s"} for ${worldHomeSaid(cost, money.family)}${sold.length ? `, ${sold.length} sold` : ""}.`
                    : cost
                      ? `Redecorated ${building.tradeName || companyThe(building.words)} in ${place.name} for ${worldHomeSaid(cost, money.family)}.`
                      : sold.length
                        ? `Rearranged ${building.tradeName || companyThe(building.words)} in ${place.name} and sold ${sold.length} piece${sold.length === 1 ? "" : "s"} of furniture for ${worldHomeSaid(refund, money.family)}, kept in the store there.`
                        : `Rearranged the furniture at ${building.tradeName || companyThe(building.words)} in ${place.name}.`;
            } else if (action.action === "bathsize") {
              if (!building) throw refused("needs-building");
              const why = companyBathSizeReason(building, action.pool, action.size);
              if (why) throw refused(why);
              const rank = place.world.world.places.find((p) => p.id === place.id)?.rank ?? 0;
              const price = companyBathSizeAsk(action.size, rank, money.everyday);
              pay(price);
              building.bathSizes = { ...(building.bathSizes ?? {}), [action.pool]: action.size };
              line = `Rebuilt the ${action.pool === "main" ? "first" : "second"} bath at ${building.tradeName || companyThe(building.words)} in ${place.name} as a ${action.size} bath for ${worldHomeSaid(price, money.family)}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "bathfor") {
              if (!building) throw refused("needs-building");
              if (building.trade !== "bathhouse") throw refused("needs-bathhouse");
              if (!building.baths?.includes("split")) throw refused("needs-separate-baths");
              building.bathFor = { ...(building.bathFor ?? {}), [action.pool]: action.for };
              const who = { men: "men", women: "women", mixed: "everyone" }[action.for];
              line = `The ${action.pool === "main" ? "first" : "second"} bath at ${building.tradeName || companyThe(building.words)} in ${place.name} is now for ${who}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "licence") {
              if (!building?.trade) throw refused("needs-business");
              if (companyDrinkLaw(worldKitWordsFamily(place.world.kit)) !== "licence") throw refused("no-licence-here");
              if (building.licence) throw refused("has-licence");
              const price = Math.round(COMPANY_LICENCE_DAYS * money.everyday);
              pay(price);
              building.licence = true;
              line = `Bought a drink licence for ${building.tradeName || companyThe(building.words)} in ${place.name} for ${worldHomeSaid(price, money.family)}.`;
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "trade") {
              if (!building) throw refused("needs-building");
              // a new trade (or closing one) refits the rooms: pieces, room names and inner walls laid out for the old
              // rooms don't fit the new ones, so they start over from the fit-out (the yard stays). The panel warns first.
              if ((building.trade ?? null) !== action.trade && building.layout) {
                // walls the builders are still paid to put up would land in the wrong rooms: wait for them
                if (building.layout.wallsPending?.length) throw refused("walls-building");
                const { floors: _f, rooms: _r, walls: _w, wallsPending: _p, ...kept } = building.layout;
                building.layout = kept;
              }
              if (action.trade === null) {
                const was = building.tradeName || (building.trade ? companyTradeWords(building.trade) : "");
                delete building.trade;
                delete building.tradeName;
                line = `${was || "The business"} in ${companyThe(building.words)} closed.`;
              } else {
                const why = companyTradeReason(building, action.trade);
                if (why) throw refused(why);
                const changed = building.trade !== action.trade;
                building.trade = action.trade;
                const name = gameCompanyNameClean(action.name ?? "");
                if (name) building.tradeName = name;
                else delete building.tradeName;
                // a new trade starts over in the town's eyes
                if (changed || building.standing === undefined) building.standing = COMPANY_STANDING_START;
                const words = companyTradeWords(action.trade, worldKitWordsFamily(place.world.kit));
                line = `${companyThe(building.words).replace(/^the/, "The")} in ${place.name} now runs as a ${words.toLowerCase()}${name ? ` called "${name}"` : ""}.`;
              }
              pending = pendingWith(meta, tagFor(building, place.name));
            } else if (action.action === "convoy") {
              const moved = companyConvoy(company, inventory, action, holdersAt(meta, place.id));
              if (!moved.ok) throw refused(moved.reason);
              company = moved.company;
              inventory = moved.stacks;
              line = `Moved ${action.count} item${action.count === 1 ? "" : "s"} between the party and the store in ${place.name}.`;
            } else if (action.action === "money") {
              if (!companyCapacity(company, place.id)) throw refused("needs-building");
              const stash = companyStash(company, place.id);
              if (action.deposit) {
                pay(action.amount);
                stash.money += action.amount;
              } else {
                if (stash.money < action.amount) throw refused("money");
                const coin = [...money.family].sort((a, b) => a.value - b.value)[0]!;
                if (action.amount % coin.value) throw refused("money");
                stash.money -= action.amount;
                inventory = [
                  ...inventory,
                  {
                    id: `company-money-${crypto.randomUUID()}`,
                    name: coin.name,
                    item: coin.item,
                    quantity: action.amount / coin.value,
                  },
                ];
                coins.push({ item: coin.name, action: "acquired", quantity: action.amount / coin.value });
              }
              line = `${action.deposit ? "Deposited" : "Withdrew"} ${worldHomeSaid(action.amount, money.family)} in ${place.name}.`;
            } else if (action.action === "cart") {
              const price = companyCartAsk(money.everyday);
              pay(price);
              const n = (company.carts ?? []).length + 1;
              company.carts = [
                ...(company.carts ?? []),
                { id: `cart-${Math.floor(now / 1440)}-${n}`, words: `Cart ${n}`, placeId: place.id },
              ];
              companyStash(company, place.id);
              line = `Bought a cart in ${place.name} for ${worldHomeSaid(price, money.family)}.`;
            } else if (action.action === "send-cart") {
              const cart = (company.carts ?? []).find((c) => c.id === action.cartId);
              if (!cart || cart.placeId !== place.id || cart.trip) throw refused("cart");
              const dest = place.world.world.places.find((p) => p.id === action.to);
              if (!dest || dest.rank === undefined || dest.id === place.id) throw refused("destination");
              // a ship sailing for the trade goes by sea, port to port (ships/trade.ts)
              const sea = cart.ship ? shipPortsFrom(place.world, place.id).find((p) => p.id === dest.id) : null;
              if (cart.ship && !sea) throw refused("no-route");
              const route = cart.ship ? null : worldTrip(place.world, place.id, dest.id);
              if (!cart.ship && !route) throw refused("no-route");
              const days = Math.max(1, Math.ceil(sea?.days ?? route!.days));
              const going = action.members.map((id) => reserves.find((r) => r.id === id));
              if (
                going.some(
                  (r) =>
                    !r ||
                    r.post.kind !== "place" ||
                    r.post.placeId !== place.id ||
                    company.members[r.id]?.captive ||
                    companyReserveHurt(r),
                )
              )
                throw refused("member");
              if (action.hired) pay(companyGuardAsk(money.everyday, days) * action.hired);
              const stash = companyStash(company, place.id);
              const jobs = companyJobWorld(meta, place.world, company, money);
              const { cargo, left } = companyCartLoad({
                company,
                placeId: place.id,
                staying: reserves.filter((r) => !action.members.includes(r.id)),
                food: company.supplies.filter((s) => s.use === "day").flatMap((s) => s.names),
                capacity: cart.ship?.capacity ?? COMPANY_CART_CAPACITY,
                place: jobs?.places[place.id],
              });
              stash.items = left;
              cart.trip = {
                from: place.id,
                to: dest.id,
                toName: dest.name,
                fromName: place.name,
                arrive: now + days * 1440,
                days,
                members: action.members,
                hired: action.hired,
                cargo,
              };
              const names = going.map((r) => r!.name);
              line = `${cart.words} set out from ${place.name} for ${dest.name} (${days} day${days === 1 ? "" : "s"}) with ${cargo.length} load${cargo.length === 1 ? "" : "s"}${names.length ? `, ${names.join(", ")}` : ""}${action.hired ? ` and ${action.hired} hired guard${action.hired === 1 ? "" : "s"}` : ""}.`;
            } else if (action.action === "permit") {
              // Here, or where one of the company's carts is or is going: "a cart seller sent to other settlements sells
              // there, with a permit for each" (PLAN-roster), bought ahead without the party walking there first.
              const townId = action.townId ?? place.id;
              // or where a cart that stands here could be sent next: its permit is best bought before it leaves.
              const carted = (company.carts ?? []).some(
                (c) => c.placeId === townId || c.trip?.to === townId || (!c.trip && c.placeId === place.id),
              );
              if (townId !== place.id && !carted) throw refused("no-cart-there");
              const town = place.world.world.places.find((p) => p.id === townId && p.rank !== undefined);
              if (!town) throw refused("destination");
              const price = companyPermitAsk(town.rank ?? 0, money.everyday, action.length);
              pay(price);
              const today = Math.floor(now / 1440);
              const held = company.permits?.[town.id]?.until ?? today - 1;
              // a new permit runs on from the end of one still good, so buying early loses nothing
              company.permits = {
                ...(company.permits ?? {}),
                [town.id]: { until: Math.max(held, today - 1) + COMPANY_PERMIT_DAYS[action.length], name: town.name },
              };
              line = `Bought a trading permit in ${town.name} for ${worldHomeSaid(price, money.family)}, good through day ${company.permits[town.id]!.until}.`;
            } else if (action.action === "ransom") {
              const reserve = reserves.find((r) => r.id === action.memberId);
              const captive = reserve && company.members[reserve.id]?.captive;
              if (!reserve || !captive) throw refused("member");
              const here = (meta.gameDungeonMap as { place?: string } | undefined)?.place ?? place.id;
              if (captive.placeId !== here) throw refused("elsewhere");
              pay(captive.ransom);
              company = companyFreeCaptives(
                { ...meta, gameCompany: company },
                here,
                now,
                "ransom",
                reserve.id,
              )!.company;
              line = `Paid ${worldHomeSaid(captive.ransom, money.family)} to free ${reserve.name} at ${captive.name}.`;
            } else if (action.action === "orders") {
              if (!companyCapacity(company, place.id)) throw refused("needs-building");
              companyStash(company, place.id).orders = action.orders;
              line = `Standing orders updated at ${place.name}.`;
            } else {
              const reserve = reserves.find((r) => r.id === action.memberId);
              if (!reserve) throw refused("member");
              const member = company.members[reserve.id]!;
              if (action.action === "post") {
                if (!companyCapacity(company, place.id)) throw refused("needs-building");
                if (reserve.post.kind === "place" && reserve.post.placeId !== place.id) throw refused("elsewhere");
                if (reserve.post.kind === "camp" && !companyBedsFree(company, reserves, place.id))
                  throw refused("no-bed");
                reserve.post = { kind: "place", placeId: place.id };
                member.since = now;
                line = `${reserve.name} waits at ${place.name}.`;
              } else {
                const why = companyJobReason(
                  company,
                  reserve.post.kind === "place" ? reserve.post.placeId : undefined,
                  action.job,
                );
                if (why) throw refused(why);
                const job = action.job;
                if (job.kind === "gather") {
                  const jobs = companyJobWorld(meta, place.world, company, money);
                  const here = reserve.post.kind === "place" ? jobs?.places[reserve.post.placeId] : undefined;
                  const blocked = companyJobBlocked(company, reserve, job, here, inventory);
                  if (blocked) throw refused(blocked);
                  // an item the land here doesn't give would be passed over for another without a word
                  const { item } = job;
                  if (item && !here?.gather.some((g) => g.item.toLowerCase() === item.toLowerCase()))
                    throw refused("nothing-near");
                }
                if (
                  job.kind === "craft" &&
                  (!job.recipe
                    ? // no recipe: the cook follows the menu of a business here that uses this station
                      !companyMenuStation(
                        company.buildings,
                        reserve.post.kind === "place" ? reserve.post.placeId : undefined,
                        job.station,
                      )
                    : !knownRecipes(place.world, worldRecipesResearched(meta)).some(
                        (r) => r.id === job.recipe && companyRecipeStation(r) === job.station,
                      ))
                )
                  throw refused("recipe");
                member.job = action.job;
                member.jobMinutes = 0;
                line = `${reserve.name} will ${action.job.kind} at ${place.name} from now on.`;
              }
            }
            return {
              stacks: inventory,
              journal: coins,
              events: [{ title: "Company", content: line }],
              metadata: { gameCompany: company, gameHomesPending: pending, gameReserves: reserves },
              value: true,
            };
          }),
        ),
      );
      return { saved: result?.value === true };
    } catch (error) {
      if (error instanceof GameRouteRefusal) return error;
      throw error;
    }
  }
  return {
    view,
    act: (chatId: string, action: CompanyAction) => withCombatDirectorLock(chatId, () => act(chatId, action)),
  };
}
