// Company property, stored orders, and the reserves' jobs as the clock passes (game-company-jobs.ts). No XP runs here.
import { shipsFromMetadata } from "./ships/ships.js";
import { gameCampSize } from "./ships/lodgings.js";
import { SHIP_TRADE_GUARDS } from "./ships/trade.js";
import {
  buildingLayoutWords,
  buildingLayoutBeds,
  buildingLayoutComfort,
  buildingLayoutStore,
  buildingLayoutHasSafe,
  buildingLayoutBreak,
  buildingWallsDue,
  type BuildingLayout,
} from "./building-layout.js";
import { companyMenuNews, type CompanyMenu } from "./game-business-menu.js";
import { companySellers, companySupplyDay, type CompanySupplyOrder } from "./game-business-supply.js";
import { companyHerdDay, type CompanyHerd, type CompanyPen } from "./game-livestock.js";
import {
  COMPANY_STANDING_START,
  COMPANY_TRADE_SPECS,
  companyBusinessLine,
  companyTradeReason,
  companyTradeWords,
  type CompanyTrade,
} from "./game-business.js";
import {
  companyBuildingShape,
  companyGrown,
  companyShapeWords,
  companyRoomsGive,
  companyStationRoom,
  type CompanyBuildingShape,
  type CompanyBuildingWork,
  type CompanyBuildingLighting,
  COMPANY_LAMP_FUEL,
  companyBuildingLighting,
  companyLampsPowered,
} from "./game-building-growth.js";
import { gameCompanyColors, gameGearKey, gameMemberGear, type GameGearPart } from "./game-gear-colors.js";
import { recordOrEmpty } from "../utils/json-record.js";
import { worldColorWord } from "./world/group-colors.js";
import { z } from "zod";
import type { WorldHome } from "./world/homes.js";
import {
  WORLD_LAND_TAX_DAYS,
  WORLD_LAND_TAX_GRACE,
  worldHomeAsk,
  worldHomeIsTenancy,
  worldHomeSaid,
  worldHomeStoreKey,
  worldHomeStoresFromMetadata,
} from "./world/homes.js";
import { worldHasMagic, worldKitArtFamily } from "./world/art-family.js";
import type { GameWorld } from "./world/game-world.js";
import { worldGatherHash, type WorldRecipe } from "./world/gather.js";
import { worldSupplyState, worldSupplyTick, type WorldSupply, type WorldSupplyState } from "./world/supplies.js";
import {
  GAME_PARTY_SIZE,
  activeGamePartyCards,
  activeGamePartyIds,
  gameCampRoom,
  gamePartyRoom,
  gameReservesFromMetadata,
  type GameReserve,
} from "./game-companion-roster.js";
import { gameLifeSkillBook, gameLifeSkillPractise } from "./game-life-skills.js";
import {
  gameLoyaltyAfter,
  gameLoyaltyBook,
  gameLoyaltyKept,
  gameLoyaltyMove,
  gameLoyaltyWorked,
} from "./game-loyalty.js";
import {
  gameInventoryBagKey,
  type GameInventoryCoin,
  type GameInventoryStack,
} from "../utils/game-inventory-stacks.js";
import { payGameInventoryCoinsTogether } from "../utils/game-inventory-coins.js";
import {
  COMPANY_FOOD_DAYS,
  COMPANY_GATHER_TOOLS,
  companyJobDay,
  companyJobLine,
  type CompanyJobWorld,
} from "./game-company-jobs.js";
import { awardMarinaraXp, scaleMarinaraXp } from "./marinara-classes.js";
import { marinaraFoeXp } from "./marinara-combat.js";
import { marinaraPartyFighter, readMarinaraCardProgression } from "./marinara-party.js";
import { readMarinaraVitals, restMarinaraVitals } from "./marinara-vitals.js";
import type { WorldMarket } from "./world/market.js";

/** A field is land just outside the settlement, worked for crops (a growing dome in a space setting). */
export const COMPANY_BUILDINGS = ["home", "stall", "storefront", "workshop", "warehouse", "field"] as const;
export type CompanyBuildingKind = (typeof COMPANY_BUILDINGS)[number];
export const COMPANY_STATIONS = [
  "forge",
  "workbench",
  "still",
  "loom",
  "stove",
  "enchanting",
  "tannery",
  "dairy",
  "smokehouse",
] as const;
export type CompanyStation = (typeof COMPANY_STATIONS)[number];
export const COMPANY_CAPACITY: Record<CompanyBuildingKind, number> = {
  home: 60,
  stall: 20,
  storefront: 80,
  workshop: 100,
  warehouse: 240,
  field: 20,
};
/** How many people a place can put up. Beyond the four in the party's camp, everyone needs one (hookup plan, phase 9). */
export const COMPANY_BEDS: Record<CompanyBuildingKind, number> = {
  home: 4,
  stall: 1,
  storefront: 2,
  workshop: 2,
  warehouse: 2,
  field: 2,
};
/** A seller and two guards sleep by their cart. */
const COMPANY_CART_BEDS = 3;
/** The title of a journal event the player is also shown as a notice: someone about to leave, someone starving. */
export const COMPANY_WARNING_TITLE = "Company warning";

/** What a building can grow by, step by step: beds, its store, its defences (locks, then a watch, then walls) and its
 *  comfort (a hearth, a common room, a garden), which the people posted there like the company better for. */
export const COMPANY_GROWTH = ["beds", "store", "defence", "comfort"] as const;
export type CompanyGrowth = (typeof COMPANY_GROWTH)[number];
const isGrowth = (what: string): what is CompanyGrowth => (COMPANY_GROWTH as readonly string[]).includes(what);
/** What can be made better in a building the company owns: a way it grows, or one of its stations. */
export const companyUpgradeSchema = z.union([z.enum(COMPANY_GROWTH), z.enum(COMPANY_STATIONS)]);
export type CompanyUpgrade = z.infer<typeof companyUpgradeSchema>;
/** How often a building can grow in each way; a station is made better once. */
export const COMPANY_UPGRADE_STEPS = 3;
/** Work at a better station goes as if the worker were two levels better, and a fifth quicker. */
export const COMPANY_FINE_STATION = { level: 2, time: 0.8 } as const;
export interface CompanyBuilding extends WorldHome {
  kind: CompanyBuildingKind;
  stations: CompanyStation[];
  shop: boolean;
  market?: boolean;
  rentPerMonth: number;
  nextRentDay: number;
  warnedDay?: number;
  lapsed?: boolean;
  lapseRecorded?: boolean;
  /** What was added to it: steps of two beds, steps of half its store, and the stations made better. */
  upgrades?: Partial<Record<CompanyGrowth, number>> & { fine?: CompanyStation[] };
  /** Land tax on what the party owns (owner 2026-12-22, like Kenshi), set by the server from the world: the settlement
   *  that collects it, a month's tax, the day it next comes due, and what is owed from months that went unpaid. */
  tax?: CompanyLandTax;
  /** Taken by the settlement for unpaid land tax. */
  seized?: boolean;
  /** The business run from it (game-business.ts), its own name, and how the town likes it (0 to 100). */
  trade?: CompanyTrade;
  tradeName?: string;
  standing?: number;
  /** Buys from the town's market what the store runs out of, to keep customers served. */
  buyIn?: boolean;
  /** Its plot, footprint, storeys, basements and added rooms (game-building-growth.ts); absent, as it came. */
  shape?: CompanyBuildingShape;
  /** Building work under way on it. */
  works?: CompanyBuildingWork;
  /** Windows and lamps put in (game-building-growth.ts); absent, what the building came with. */
  lighting?: CompanyBuildingLighting;
  /** Hands hired from the town to serve, paid by the day (game-business.ts COMPANY_HANDS_MAX). */
  hands?: number;
  /** A drink licence bought, where the setting's law asks one. */
  licence?: boolean;
  /** The last day the hired hands' days were settled. */
  handsDay?: number;
  /** Customers served on its last day open: how many the 3D rooms show at the tables. */
  lastServed?: number;
  /** Bath rooms bought for a bathhouse (game-business-baths.ts). */
  baths?: string[];
  /** Each bath's size, by pool (main, second); medium when unset. */
  bathSizes?: Partial<Record<string, string>>;
  /** Who each bath is for once separate baths are built (men, women, mixed). */
  bathFor?: Partial<Record<string, string>>;
  /** What the player changed in the building's rooms in build mode (building-layout.ts). */
  layout?: BuildingLayout;
  /** What those rooms did on its last day open, for the business panel. */
  bathDay?: { scented: number; private: number; sauna: boolean };
  /** Its menu, specials, signature and what its regulars have tired of (game-business-menu.ts). */
  menu?: CompanyMenu;
  /** Ingredients it keeps in stock by buying them each morning (game-business-supply.ts), and the last day bought. */
  orders?: CompanySupplyOrder[];
  suppliedDay?: number;
  /** Sellers that refuse it a new contract until a day, after it broke one. */
  refused?: Record<string, number>;
  /** Its pens, coops and hives by kind, and the animals kept in them (game-livestock.ts), and the last day settled. */
  pens?: Partial<Record<CompanyPen, number>>;
  herds?: CompanyHerd[];
  herdDay?: number;
}
/** Steps of a business's standing the story hears of, going up and going down. */
const COMPANY_STANDING_MARKS: ReadonlyArray<readonly [number, string, string]> = [
  [
    15,
    "is winning its name back in town.",
    "is getting a poor name in town: customers say they were turned away or served badly.",
  ],
  [50, "has regulars now: the same faces come back most days.", "has lost some of its regulars."],
  [
    75,
    "is one of the best-liked houses in town; travellers are sent there by name.",
    "is no longer the talk of the town.",
  ],
];

/** "the" before a building's words, unless they already start with an article or a possessive ("the a cooper's
 *  workshop" read in the journal: Sonnet company playtest, 2026-12-23). */
export const companyThe = (words: string) =>
  /^(?:the|a|an|our|my|your|their|his|her)\s/i.test(words.trim())
    ? words.trim().replace(/^(?:a|an)\s/i, "the ")
    : `the ${words.trim()}`;
export interface CompanyLandTax {
  townId: string;
  townName: string;
  perMonth: number;
  nextDay: number;
  owed?: number;
  missed?: number;
}
/** Whether the company pays land tax on a building: one it owns (a rented one's rent covers it) that a settlement
 *  near enough taxes. */
export const companyTaxed = (b: CompanyBuilding): b is CompanyBuilding & { tax: CompanyLandTax } =>
  !b.lapsed && !worldHomeIsTenancy(b) && !!b.tax;
/** Whether a month's rent is paid for a building: a rented one, or a group's that asks one. */
export const companyRented = (b: Pick<CompanyBuilding, "how" | "rentPerMonth">): boolean =>
  b.how === "rented" || (b.how === "provided" && b.rentPerMonth > 0);
export const companyOrderSchema = z
  .object({
    kind: z.enum(["keep", "sell-over", "protect"]),
    item: z.string().trim().min(1).max(120),
    count: z.number().int().min(0).max(100000),
  })
  .strict();
export type CompanyOrder = z.infer<typeof companyOrderSchema>;
export const companyOrdersSchema = z
  .array(companyOrderSchema)
  .max(100)
  .superRefine((orders, ctx) => {
    const seen = new Set<string>();
    for (const order of orders) {
      const key = `${order.kind}:${order.item.toLowerCase()}`;
      if (seen.has(key)) ctx.addIssue({ code: "custom", message: "Duplicate order" });
      seen.add(key);
    }
  });
export const companyJobSchema = z.discriminatedUnion("kind", [
  z
    .object({
      kind: z.literal("craft"),
      station: z.enum(COMPANY_STATIONS),
      recipe: z.string().min(1).max(120).optional(),
    })
    .strict(),
  // what to gather, among what the land there gives; without one, what is most wanted
  z.object({ kind: z.literal("gather"), item: z.string().min(1).max(120).optional() }).strict(),
  // "repair": work on the company's ships (ships/repair.ts), aboard with the party or where the party has it docked
  ...(["farm", "tend", "sell", "serve", "work", "rest", "guard", "repair"] as const).map((kind) =>
    z.object({ kind: z.literal(kind) }).strict(),
  ),
]);
export type CompanyJob = z.infer<typeof companyJobSchema>;
export interface CompanyMemberState {
  job?: CompanyJob;
  /** Unused: a job's day is settled whole. */
  jobMinutes?: number;
  /** Why the job did nothing last time it was settled, for the Party pane. */
  jobStopped?: string;
  since: number;
  wagePerDay: number;
  wagesOwed?: number;
  hungry?: boolean;
  /** Living on the store's raw crops or fish, with no food and no money to buy it (told once when it starts). */
  eatingRaw?: boolean;
  thirsty?: boolean;
  morale: number;
  supplies?: Record<string, WorldSupplyState>;
  /** Taken in an attack the company lost, and held until freed. */
  captive?: CompanyCaptive;
}
/** Where a reserve taken by thieves or road attackers is held, at a real place on the map, and what the takers ask:
 *  a fight won there or the ransom paid there frees them (owner 2026-12-22: hurt or taken, never killed). */
export interface CompanyCaptive {
  placeId: string;
  name: string;
  ransom: number;
  day: number;
}
export interface CompanyStash {
  items: GameInventoryStack[];
  money: number;
  orders: CompanyOrder[];
}
export interface GameCompany {
  buildings: CompanyBuilding[];
  stashes: Record<string, CompanyStash>;
  members: Record<string, CompanyMemberState>;
  supplies: WorldSupply[];
  currency: GameInventoryCoin[];
  usual?: string[];
  /** Carts the company owns, where each stands (owner 2026-12-22: sell from a cart in a settlement's square). */
  carts?: CompanyCart[];
  /** The last whole day thieves were rolled for, so each day is rolled once however often the company settles. */
  watchedDay?: number;
  /** Word from the company's places for the Game Master to bring in as a letter or a rumour. */
  /** `work`: what the places earned, for the Game Master only (one entry, the latest); the rest happened to them. */
  news?: Array<{ day: number; text: string; work?: true }>;
  /** An attack on one of the company's places: who, and the day they come. `heard`: the place's watch gave word of it.
   *  `here`: they are at the doors now, and the party with them. */
  raid?: CompanyRaid;
  /** The day of the last raid, so they come no closer together than COMPANY_RAID_REST. */
  raidedDay?: number;
  unit?: CompanyUnit;
  /** What the last settled days of work brought, for the company's page. */
  lastWork?: { day: number; text: string };
  /** Trading permits by settlement: the last day each is good for, and the settlement's name for the journal. */
  permits?: Record<string, { until: number; name: string; warned?: boolean }>;
}
/** The company as a unit of the group the player serves (world/service.ts). */
export interface CompanyUnit {
  group: string;
  name: string;
  /** Those the group sent, by member id: it feeds them, and they are its own when the service ends. */
  soldiers: string[];
  /** The day it last sent somebody. */
  sentDay?: number;
  /** The group holds back what it gives while the unit does nothing for it. */
  unfed?: true;
  /** Members out on the group's orders without the player, and the day they are back. */
  orders?: { members: string[]; from: number; until: number };
}
/** Whether a member is off on a cart's road or on the unit's orders, not at the post they left. */
export const companyAway = (company: Pick<GameCompany, "carts" | "unit">, id: string): boolean =>
  (company.carts ?? []).some((cart) => cart.trip?.members.includes(id)) || !!company.unit?.orders?.members.includes(id);
/** How often orders carried out without the player go well. */
export const companyOrdersOdds = (people: number): number => Math.min(0.95, 0.6 + 0.1 * people);
/** The company's unit as the service has it now, and who went back to the group with it. */
export function companyUnitSynced(
  unit: CompanyUnit | undefined,
  service: { group: string; unit?: string } | undefined,
  fed: boolean,
): { unit?: CompanyUnit; gone: string[] } {
  if (!service?.unit) return { gone: unit?.soldiers ?? [] };
  const same = unit?.group === service.group ? unit : undefined;
  const { unfed: _unfed, ...kept } = same ?? { soldiers: [] };
  return {
    unit: { ...kept, group: service.group, name: service.unit, ...(fed ? {} : { unfed: true as const }) },
    gone: same ? [] : (unit?.soldiers ?? []),
  };
}
export interface CompanyRaid {
  placeId: string;
  who: string;
  day: number;
  heard?: true;
  here?: true;
}
export interface CompanyCart {
  id: string;
  words: string;
  placeId: string;
  /** A ship carrying the company's trade in lieu of a cart (ships/trade.ts): its hold and berths, by its size. */
  ship?: { id: string; capacity: number; beds: number };
  /** On the road to another settlement, with its goods and who goes with it. */
  trip?: CompanyCartTrip;
}
export interface CompanyCartTrip {
  /** Where it set out from (trips sent before this was kept have only its name). */
  from?: string;
  to: string;
  toName: string;
  fromName: string;
  /** The minute it arrives, on the game clock. */
  arrive: number;
  days: number;
  /** The reserves who go with it: the first sells, the rest guard. */
  members: string[];
  /** Guards hired for the trip, paid up front. */
  hired: number;
  cargo: GameInventoryStack[];
}
/** The chance a cart is set upon on the road, for a trip of these days with these guards (companions and hired
 *  alike), and the chance the guards fight it off. Two or three guards make the road much safer (owner 2026-12-22). */
export function companyCartRisk(days: number, guards: number): { attacked: number; foughtOff: number } {
  return {
    attacked: Math.min(0.9, 0.08 * Math.max(1, days)),
    foughtOff: guards <= 0 ? 0 : Math.min(0.95, 0.45 + 0.2 * (guards - 1)),
  };
}
/** The most coin one break-in takes, in days of food. */
const COMPANY_THEFT_COIN_DAYS = 8;
/** The chance thieves try a company place on a given day, drawn by what it holds (in days of food) and put off by
 *  its guards, and the chance the guards stop them (owner 2026-12-22). */
export function companyTheftRisk(heldDays: number, guards: number): { attempt: number; foughtOff: number } {
  return {
    attempt: Math.min(0.15, Math.max(0, heldDays) / 2000) / (1 + guards),
    foughtOff: guards <= 0 ? 0 : Math.min(0.95, 0.6 + 0.15 * (guards - 1)),
  };
}
/** Days between raids on the company, and how long the watch hears of one before it comes. */
export const COMPANY_RAID_REST = 15;
const COMPANY_RAID_WARNING = 3;
/** How well a place is defended: the steps of its best-defended building. */
export const companyDefence = (company: GameCompany, placeId: string) =>
  Math.max(0, ...companyBuildingsHere(company, placeId).map((b) => b.upgrades?.defence ?? 0));
/** The chance a raid is planned on a place on a given day, drawn by what it holds (in days of food), and the chance the
 *  people there beat it off without the party. */
export function companyRaidRisk(
  heldDays: number,
  guards: number,
  defence: number,
): { planned: number; beaten: number } {
  return {
    planned: Math.min(0.05, Math.max(0, heldDays) / 3000),
    beaten: Math.min(0.95, (guards > 0 ? 0.35 + 0.15 * (guards - 1) : 0) + 0.15 * defence),
  };
}
/** The people of the company who guard a place now. */
function guardsAt(company: GameCompany, reserves: readonly GameReserve[], placeId: string): GameReserve[] {
  return reserves.filter(
    (r) =>
      r.post.kind === "place" &&
      r.post.placeId === placeId &&
      company.members[r.id]?.job?.kind === "guard" &&
      !company.members[r.id]?.captive &&
      !companyReserveHurt(r) &&
      !companyAway(company, r.id),
  );
}
const placeWords = (company: GameCompany, placeId: string) =>
  companyThe(
    companyBuildingsHere(company, placeId)[0]?.words ??
      companyCartsHere(company, placeId)[0]?.words ??
      "company's goods",
  );
/** What raiders carry off: half of the three best things in the store and up to a third of its money, and a step of
 *  the defences they broke. */
function raidersTake(
  company: GameCompany,
  placeId: string,
  valueOf: (stack: GameInventoryStack) => number,
  say: (amount: number) => string,
): string {
  const stash = companyStash(company, placeId);
  const money = Math.floor(stash.money / 3);
  stash.money -= money;
  const best = new Set([...stash.items].sort((a, b) => valueOf(b) - valueOf(a)).slice(0, 3));
  const lost: string[] = [];
  stash.items = stash.items.flatMap((s) => {
    if (!best.has(s)) return [s];
    const n = Math.ceil(s.quantity / 2);
    lost.push(`${n} ${s.name}`);
    return s.quantity > n ? [{ ...s, quantity: s.quantity - n }] : [];
  });
  if (money) lost.push(say(money));
  const broken = companyBuildingsHere(company, placeId).find((b) => (b.upgrades?.defence ?? 0) > 0);
  if (broken) broken.upgrades = { ...broken.upgrades, defence: broken.upgrades!.defence! - 1 };
  return `${lost.length ? `took ${lost.join(", ")}` : "found nothing worth taking"}${broken ? ", and broke part of its defences" : ""}`;
}
/** A fight the party had at its own place while raiders were at the doors decides the raid (combat-director-session.ts). */
export function companyRaidFought(
  meta: Record<string, unknown>,
  placeId: string | undefined,
  won: boolean,
  now: number,
  say: (amount: number) => string = String,
): GameCompany | null {
  const company = companyFromMetadata(meta);
  const raid = company.raid;
  if (!raid?.here || raid.placeId !== placeId) return null;
  const day = Math.floor(now / 1440);
  const words = placeWords(company, raid.placeId);
  const text = won
    ? `The party stood at ${words} and beat off ${raid.who}.`
    : `${raid.who} broke into ${words} past the party: they ${raidersTake(company, raid.placeId, (s) => s.quantity, say)}.`;
  company.news = [...(company.news ?? []), { day, text: text[0]!.toUpperCase() + text.slice(1) }].slice(-8);
  company.raidedDay = day;
  delete company.raid;
  return company;
}
/** The hit points a reserve is down, from their card. */
export function companyReserveHurt(reserve: GameReserve): number {
  return readMarinaraVitals(reserve.card ?? undefined)?.hpLost ?? 0;
}
/** Hurt past half their hit points (or hurt at all, where no fighter's card says how many they have): too badly hurt
 *  to join a fight. Any hurt keeps a reserve from work until mended. */
export function companyLaidUp(reserve: GameReserve): boolean {
  const hurt = companyReserveHurt(reserve);
  if (!hurt) return false;
  const progression = readMarinaraCardProgression(reserve.card?.marinara);
  const most = progression ? marinaraPartyFighter(reserve.id, reserve.name, progression).maxHp : 0;
  return !most || hurt * 2 >= most;
}
/** What the takers ask for one of the company: ten days' food for each level. */
export const companyRansomAsk = (everyday: number, level: number) =>
  Math.max(1, Math.round(everyday * 10 * Math.max(1, level)));
/** A reserve set free: they go back to their post, and their days count from now. */
export function companyFreeCaptives(
  meta: Record<string, unknown>,
  placeId: string | undefined,
  now: number,
  how: "fight" | "ransom",
  only?: string,
): { company: GameCompany; freed: string[] } | null {
  if (!placeId) return null;
  const company = companyFromMetadata(meta);
  const freed: string[] = [];
  const today = Math.floor(now / 1440);
  for (const r of gameReservesFromMetadata(meta)) {
    const member = company.members[r.id];
    if (!member?.captive || member.captive.placeId !== placeId || (only && only !== r.id)) continue;
    const held = member.captive.name;
    delete member.captive;
    member.since = now;
    freed.push(r.name);
    company.news = [
      ...(company.news ?? []),
      {
        day: today,
        text:
          how === "fight"
            ? `${r.name} was freed at ${held} when the party won the fight there.`
            : `${r.name} was let go at ${held} for the ransom.`,
      },
    ].slice(-8);
  }
  return freed.length ? { company, freed } : null;
}
/** What a hired guard asks for a trip: two days' food a day on the road. */
export const companyGuardAsk = (everyday: number, days: number) =>
  Math.max(1, Math.round(everyday * 2 * Math.max(1, days)));
/** What a cart holds, in stacks: less than a stall (owner 2026-12-22). Parked at a place it adds this to the
 *  place's stash, and selling from it needs that settlement's permit. */
export const COMPANY_CART_CAPACITY = 12;
export const COMPANY_PERMIT_DAYS = { day: 1, week: 7, season: 84 } as const;
export type CompanyPermitLength = keyof typeof COMPANY_PERMIT_DAYS;
/** A permit's price: a bigger settlement asks more, and a longer permit is cheaper by the day. */
export function companyPermitAsk(rank: number, everyday: number, length: CompanyPermitLength): number {
  const days = { day: 0.5, week: 3, season: 24 }[length];
  return Math.max(1, Math.round(everyday * (1 + Math.max(0, rank) * 0.5) * days));
}
export const companyCartAsk = (everyday: number) => Math.max(1, Math.round(everyday * 40));
export function companyCartsHere(company: GameCompany, placeId: string) {
  // a cart on the road is not here until it arrives: no beds or store at the place it left (Sonnet company playtest,
  // 2026-12-23: two people were posted into an away cart's beds)
  return (company.carts ?? []).filter((c) => c.placeId === placeId && !c.trip);
}
export function companyPermitValid(company: GameCompany, placeId: string, day: number) {
  return (company.permits?.[placeId]?.until ?? -1) >= day;
}
/** Whether the company can sell at a place: from its own shop, or from a cart there with a good permit. Without a
 *  day, any permit the company holds there counts (the Party pane's choice of jobs). */
export function companySellReason(company: GameCompany, placeId: string, day?: number): string | undefined {
  if (companyHasShop(company, placeId)) return undefined;
  if (!companyCartsHere(company, placeId).length) return "needs-shop";
  const permit = company.permits?.[placeId];
  return permit && (day === undefined || permit.until >= day) ? undefined : "needs-permit";
}
/** The longest name a company can be given. */
export const GAME_COMPANY_NAME_MAX = 48;
/** The name the player gave the company, or "" for none. Kept apart from `gameCompany`, which every day's work rewrites.
 *  On one line and without the marks tags are written in, as the Game Master reads it. */
export const gameCompanyNameClean = (name: unknown): string =>
  typeof name === "string"
    ? [...name.replace(/[[\]"<>{}\s]+/g, " ").trim()].slice(0, GAME_COMPANY_NAME_MAX).join("").trim()
    : "";
export const gameCompanyName = (meta: Record<string, unknown> | null | undefined): string =>
  gameCompanyNameClean(meta?.gameCompanyName);
export function companyFromMetadata(meta: Record<string, unknown>): GameCompany {
  const raw = meta.gameCompany as Partial<GameCompany> | undefined;
  return structuredClone({
    buildings: raw?.buildings ?? [],
    stashes: raw?.stashes ?? {},
    members: raw?.members ?? {},
    supplies: raw?.supplies ?? [],
    currency: raw?.currency ?? [],
    usual: raw?.usual,
    ...(raw?.carts ? { carts: raw.carts } : {}),
    ...(raw?.permits ? { permits: raw.permits } : {}),
    ...(raw?.watchedDay !== undefined ? { watchedDay: raw.watchedDay } : {}),
    ...(raw?.news ? { news: raw.news } : {}),
    ...(raw?.raid ? { raid: raw.raid } : {}),
    ...(raw?.raidedDay !== undefined ? { raidedDay: raw.raidedDay } : {}),
    ...(raw?.lastWork ? { lastWork: raw.lastWork } : {}),
    ...(raw?.unit ? { unit: raw.unit } : {}),
  });
}
export function companyStash(company: GameCompany, placeId: string): CompanyStash {
  return (company.stashes[placeId] ??= { items: [], money: 0, orders: [] });
}
export const companyBuildingId = worldHomeStoreKey;
/** What the company keeps of a building beyond the home record: its business, growth, lights and animals. */
export const COMPANY_BUILDING_KEPT = [
  "trade",
  "baths",
  "bathSizes",
  "bathFor",
  "layout",
  "bathDay",
  "tradeName",
  "standing",
  "buyIn",
  "shape",
  "works",
  "lighting",
  "hands",
  "licence",
  "handsDay",
  "lastServed",
  "menu",
  "orders",
  "suppliedDay",
  "refused",
  "pens",
  "herds",
  "herdDay",
] as const satisfies ReadonlyArray<keyof CompanyBuilding>;
export function companyBuildingKept(b: CompanyBuilding): Partial<CompanyBuilding> {
  const out: Record<string, unknown> = {};
  for (const key of COMPANY_BUILDING_KEPT) if (b[key] !== undefined) out[key] = b[key];
  return out as Partial<CompanyBuilding>;
}
export function companyBuildingsHere(company: GameCompany, placeId: string) {
  return company.buildings.filter((b) => b.placeId === placeId && !b.lapsed);
}
/** The fields the company has by a place (`field` is a kind of building: land just outside a settlement). */
export function companyFieldsHere(company: GameCompany, placeId: string) {
  return companyBuildingsHere(company, placeId).filter((b) => (b.kind as string) === "field").length;
}
export function companyCapacity(company: GameCompany, placeId: string) {
  return (
    companyBuildingsHere(company, placeId).reduce(
      (sum, b) =>
        sum +
        Math.round(COMPANY_CAPACITY[b.kind] * (1 + 0.5 * (b.upgrades?.store ?? 0))) +
        companyRoomsGive(companyBuildingShape(b)).store +
        buildingLayoutStore(b.layout),
      0,
    ) +
    companyCartsHere(company, placeId).reduce((sum, cart) => sum + (cart.ship?.capacity ?? COMPANY_CART_CAPACITY), 0)
  );
}
/** The beds one building holds: its kind's own, the beds bought for it and the bedrooms it has grown. */
export function companyBuildingBeds(b: Pick<CompanyBuilding, "kind" | "upgrades" | "shape" | "layout">): number {
  // build mode, step 4: an arranged building has the beds that stand in it
  return (
    buildingLayoutBeds(b.layout) ??
    COMPANY_BEDS[b.kind] + 2 * (b.upgrades?.beds ?? 0) + companyRoomsGive(companyBuildingShape(b)).beds
  );
}
/** The comfort a building gives: what was bought for it, or how it's furnished, whichever is more. */
export const companyBuildingComfort = (b: Pick<CompanyBuilding, "upgrades" | "layout">) =>
  Math.max(b.upgrades?.comfort ?? 0, buildingLayoutComfort(b.layout));
export function companyBeds(company: GameCompany, placeId: string): number {
  return (
    companyBuildingsHere(company, placeId).reduce((sum, b) => sum + companyBuildingBeds(b), 0) +
    companyCartsHere(company, placeId).reduce((sum, cart) => sum + (cart.ship?.beds ?? COMPANY_CART_BEDS), 0)
  );
}
/** Beds nobody has at a place. When a rental ends its people stay on, but nobody joins them until there is a bed. */
export function companyBedsFree(
  company: GameCompany,
  reserves: readonly Pick<GameReserve, "post">[],
  placeId: string,
): number {
  const taken = reserves.filter((r) => r.post.kind === "place" && r.post.placeId === placeId).length;
  return Math.max(0, companyBeds(company, placeId) - taken);
}
/** Whether somebody new has somewhere to be: the active party, the camp, or a bed where the party stands. */
export function companyRecruitFits(meta: Record<string, unknown>, partyIds: readonly string[], placeId?: string) {
  const reserves = gameReservesFromMetadata(meta);
  return (
    gamePartyRoom(GAME_PARTY_SIZE, partyIds) > 0 ||
    gameCampRoom(reserves, gameCampSize(meta)) > 0 ||
    (!!placeId && companyBedsFree(companyFromMetadata(meta), reserves, placeId) > 0)
  );
}
/** What a better building costs, by what the building itself would: each further step more than the last. A tenant puts a
 *  padlock on a door: two months' rent, not the fifteen an owner's locks and shutters come to (Sonnet company playtest,
 *  2026-12-25). */
export function companyUpgradeAsk(
  building: Pick<CompanyBuilding, "kind" | "upgrades"> & Partial<Pick<CompanyBuilding, "how" | "rentPerMonth">>,
  what: CompanyUpgrade,
  prices: { building: number; stations: ReadonlyArray<{ kind: CompanyStation; price: number }> },
): number {
  if (isGrowth(what) && building.how === "rented" && building.rentPerMonth) return 2 * building.rentPerMonth;
  if (isGrowth(what))
    return Math.max(
      1,
      Math.round(prices.building * (what === "store" ? 0.2 : 0.15) * ((building.upgrades?.[what] ?? 0) + 1)),
    );
  return 3 * (prices.stations.find((each) => each.kind === what)?.price ?? prices.building);
}
/** What a landlord lets a tenant do: a padlock on the door, a hearth to sit by. */
const RENTED_STEPS: Partial<Record<CompanyUpgrade, number>> = { defence: 1, comfort: 1 };
/** Why a building can't be made better this way: a rented one only a little, only so often, only a station it has. */
export function companyUpgradeReason(building: CompanyBuilding | undefined, what: CompanyUpgrade): string | undefined {
  if (!building || building.lapsed) return "needs-building";
  if (
    worldHomeIsTenancy(building) &&
    (isGrowth(what) ? (building.upgrades?.[what] ?? 0) : 0) >= (RENTED_STEPS[what] ?? 0)
  )
    return "needs-owned";
  if (isGrowth(what)) return (building.upgrades?.[what] ?? 0) >= COMPANY_UPGRADE_STEPS ? "upgraded" : undefined;
  if (!building.stations.includes(what)) return `needs-${what}`;
  return building.upgrades?.fine?.includes(what) ? "upgraded" : undefined;
}
export function companyUpgrade(building: CompanyBuilding, what: CompanyUpgrade): void {
  const had = building.upgrades ?? {};
  building.upgrades = isGrowth(what)
    ? { ...had, [what]: (had[what] ?? 0) + 1 }
    : { ...had, fine: [...(had.fine ?? []), what] };
}
/** The business at a place, where one of the company's buildings there runs one. */
export function companyBusinessHere(company: GameCompany, placeId: string): CompanyBuilding | undefined {
  return companyBuildingsHere(company, placeId).find((b) => b.trade && !companyTradeReason(b, b.trade));
}
export function companyHasShop(company: GameCompany, placeId: string) {
  return companyBuildingsHere(company, placeId).some(
    (b) => b.shop && (b.kind === "stall" || b.kind === "storefront" || (b.kind === "home" && b.market)),
  );
}
export function companyRecipeStation(recipe: Pick<WorldRecipe, "id" | "skill" | "station">): CompanyStation {
  const own = COMPANY_STATIONS.find((station) => station === recipe.station);
  if (own) return own;
  if (recipe.skill === "enchanting") return "enchanting";
  if (recipe.skill === "smithing") return "forge";
  if (recipe.skill === "medicine") return "still";
  if (recipe.skill === "cooking") return "stove";
  if (recipe.skill === "leatherworking") return "tannery";
  if (recipe.skill === "tailoring") return "loom";
  return "workbench";
}
export function companyStations(
  game: GameWorld,
  everyday = 1,
): Array<{ kind: CompanyStation; words: string; price: number }> {
  const family = worldKitArtFamily(game.kit) ?? "fantasy";
  const today = family === "modern" || family === "jazz_age";
  // Kit shop words win when the setting already names a station.
  const magic = worldHasMagic(game.kit);
  const words: Record<CompanyStation, string> = {
    forge: family === "scifi" ? "Fabricator" : today ? "Metal shop" : "Forge",
    workbench: "Workbench",
    still: family === "scifi" ? "Chemistry bench" : "Still",
    loom: today ? "Sewing machine" : "Loom",
    stove: "Stove",
    enchanting: "Enchanting table",
    tannery: family === "scifi" ? "Hide processor" : "Tanning rack",
    dairy: family === "scifi" ? "Culture press" : today ? "Dairy room" : "Dairy",
    smokehouse: family === "scifi" ? "Curing chamber" : "Smokehouse",
  };
  return COMPANY_STATIONS.filter((kind) => kind !== "enchanting" || magic).map((kind) => ({
    kind,
    words: game.kit.shop?.find((g) => g.name.toLowerCase() === words[kind].toLowerCase())?.name ?? words[kind],
    price: Math.max(1, Math.round(everyday * (kind === "enchanting" ? 100 : kind === "forge" ? 50 : 20))),
  }));
}
export function companyCanInstall(
  building: CompanyBuilding | undefined,
  station: CompanyStation,
  available: readonly CompanyStation[],
): string | undefined {
  if (!building || building.lapsed) return "needs-building";
  // A field is open ground for crops: a forge or a loom goes under a roof (playtest, 2026-12-22).
  if (building.kind === "field") return "station-field";
  if (!available.includes(station)) return "station-unavailable";
  if (building.stations.includes(station)) return "station-installed";
  // a station takes floor room: more of them need a bigger building or workshop bays (plan, 2027-01-01)
  if (building.stations.length >= companyStationRoom(building)) return "station-room";
  return undefined;
}
export function companyJobReason(
  company: GameCompany,
  placeId: string | undefined,
  job: CompanyJob,
): string | undefined {
  if (job.kind === "craft")
    return placeId && companyBuildingsHere(company, placeId).some((b) => b.stations.includes(job.station))
      ? undefined
      : `needs-${job.station}`;
  if (job.kind === "sell") {
    if (!placeId) return "needs-shop";
    // a seller with nothing in the store would stand at the stall all day (playtest, 2026-12-23)
    return (
      companySellReason(company, placeId) ?? (company.stashes[placeId]?.items.length ? undefined : "nothing-to-sell")
    );
  }
  if (job.kind === "serve") return placeId && companyBusinessHere(company, placeId) ? undefined : "needs-business";
  if (job.kind === "farm") return placeId && companyFieldsHere(company, placeId) ? undefined : "needs-field";
  if (job.kind === "tend")
    return placeId && companyBuildingsHere(company, placeId).some((b) => b.herds?.length) ? undefined : "needs-animals";
  // gathering is done from a post at a place, never from the camp (Sonnet company playtest, 2026-12-23: Gather was
  // offered in the camp and refused with needs-place)
  if ((job.kind === "work" || job.kind === "guard" || job.kind === "gather") && !placeId) return "needs-place";
  return undefined;
}
/** What the company calls a building it takes at a place: on the market street (a station's concourse), or a field on
 *  the edge of town (a growing dome on the edge of the station). */
export function companyBuildingWords(kind: CompanyBuildingKind, kit?: Parameters<typeof worldKitArtFamily>[0]): string {
  const scifi = !!kit && worldKitArtFamily(kit) === "scifi";
  if (kind !== "field") return `${kind} on the ${scifi ? "concourse" : "market street"}`;
  return scifi ? "growing dome on the edge of the station" : "field on the edge of town";
}
export function companyPropertyAsk(kind: CompanyBuildingKind, rank: number, everyday: number, prosperity?: string) {
  // A place to work from rents and sells for half what a house of its worth does. At the full rent a gatherer and a
  // seller in a capital brought home less than two day labourers (60 simulated days), and at the full price the first
  // stall was a year of a company's savings away (a played company of five, both 2026-12-23).
  const size = { home: 3, stall: 1, storefront: 2, workshop: 3, warehouse: 5, field: 4 }[kind];
  const ask = worldHomeAsk(
    { w: size, d: size, st: 1, dist: kind === "workshop" ? "craft" : kind === "field" ? "cottage" : "ware" },
    prosperity,
    everyday * (1 + Math.max(0, rank) * 0.25),
  );
  return kind === "home"
    ? ask
    : { ...ask, price: Math.max(1, Math.round(ask.price / 2)), rent: Math.max(1, Math.round(ask.rent / 2)) };
}

export interface CompanyConvoyMove {
  placeId: string;
  stackId: string;
  count: number;
  from: { stash: true } | { holder?: string };
  to: { stash: true } | { holder?: string };
}
/** The server supplies eligible bag names from the active roster and reserves physically here. */
export function companyConvoy(
  company: GameCompany,
  inventory: GameInventoryStack[],
  move: CompanyConvoyMove,
  holders: readonly (string | undefined)[],
) {
  const fail = (reason: string) => ({ ok: false as const, reason });
  if (!companyCapacity(company, move.placeId)) return fail("needs-building");
  const accessible = (end: CompanyConvoyMove["from"]) =>
    "stash" in end || holders.some((h) => gameInventoryBagKey(h) === gameInventoryBagKey(end.holder));
  if (!accessible(move.from) || !accessible(move.to)) return fail("elsewhere");
  if (JSON.stringify(move.from) === JSON.stringify(move.to)) return fail("same-bag");
  const next = structuredClone(company);
  const stash = companyStash(next, move.placeId);
  const bag = "stash" in move.from ? stash.items : inventory;
  const source = bag.find(
    (s) =>
      s.id === move.stackId &&
      ("stash" in move.from || gameInventoryBagKey(s.holder) === gameInventoryBagKey(move.from.holder)),
  );
  if (!source || !Number.isSafeInteger(move.count) || move.count < 1 || move.count > source.quantity)
    return fail("item");
  // Equipped/bound gear must be put away through the existing equipment flow first.
  if (source.equipped || source.bound) return fail("equipped");
  const rest = bag.flatMap((s) =>
    s !== source ? [s] : s.quantity === move.count ? [] : [{ ...s, quantity: s.quantity - move.count }],
  );
  const ids = new Set([...inventory, ...Object.values(next.stashes).flatMap((s) => s.items)].map((s) => s.id));
  let id = source.id;
  if (move.count !== source.quantity) {
    let n = 1;
    while (ids.has(`${source.id}-convoy-${n}`)) n++;
    id = `${source.id}-convoy-${n}`;
  }
  const moved = { ...source, id, quantity: move.count, holder: "stash" in move.to ? undefined : move.to.holder };
  let stacks = "stash" in move.from ? [...inventory] : rest;
  if ("stash" in move.from) stash.items = rest;
  if ("stash" in move.to) {
    // Into a stack of the same thing already there, so food carried in a few at a time doesn't take a stack each
    // (playtest, 2026-12-22); only a new kind of thing needs a free stack.
    // Only into one that is the same in every way but its count: charges, a load or a nickname stay one item's.
    const plain = ({ id: _id, quantity: _quantity, ...rest }: GameInventoryStack) => JSON.stringify(rest);
    const alike = stash.items.find((s) => plain(s) === plain(moved));
    if (alike) alike.quantity += moved.quantity;
    else if (stash.items.length >= companyCapacity(company, move.placeId)) return fail("stash-full");
    else stash.items.push(moved);
  } else stacks = [...stacks, moved];
  return { ok: true as const, company: next, stacks };
}

/** Pure lazy settlement. `now` is absolute game minutes (day * 1440 + hour * 60 + minute). */
/** Settle rent, upkeep and (given `jobs`, what the server knows of each place) the reserves' working days up to
 *  `now`. Returns the market after any sales a shop made. */
export function settleCompany(meta: Record<string, unknown>, now: number, jobs?: CompanyJobWorld) {
  let market: WorldMarket = jobs?.market ?? {};
  let skills = jobs?.skills ?? gameLifeSkillBook(meta);
  let loyalty = jobs?.loyalty ?? gameLoyaltyBook(meta);
  const worked: Record<
    string,
    {
      name: string;
      job: CompanyJob;
      days: number;
      made: Record<string, number>;
      earned: number;
      stopped?: string;
      before?: string;
      /** A business's days, summed: who came, what else was sold, and what the house is. */
      business?: {
        served: number;
        turnedAway: number;
        overCapacity?: number;
        services: number;
        rooms: number;
        service?: string;
        house: string;
      };
    }
  > = {};
  const company = companyFromMetadata(meta);
  const standingAt = new Map(company.buildings.map((b) => [b, b.standing]));
  let inventory = structuredClone((meta.gameInventory ?? []) as GameInventoryStack[]);
  const lines: string[] = [];
  const ended: CompanyBuilding[] = [];
  if (!Number.isFinite(now) || now < 0)
    return {
      company,
      inventory,
      lines,
      ended,
      homeStores: worldHomeStoresFromMetadata(meta),
      market,
      skills,
      loyalty,
      warnings: [],
    };
  const reserves = gameReservesFromMetadata(meta);
  // the ships repair jobs work on (ships/repair.ts), changed in place by the days' work
  const shipsBefore = JSON.stringify(shipsFromMetadata(meta));
  const ships = shipsFromMetadata(meta);
  if (jobs) jobs = { ...jobs, ships };
  const payers = [
    undefined,
    ...activeGamePartyCards(meta).flatMap((c) => (typeof c.name === "string" ? [c.name] : [])),
  ];
  const homeStores = structuredClone(worldHomeStoresFromMetadata(meta));
  const ids = new Set([...inventory, ...Object.values(company.stashes).flatMap((s) => s.items)].map((s) => s.id));
  for (const building of company.buildings.filter((b) => !b.lapsed)) {
    const key = worldHomeStoreKey(building);
    const held = homeStores[key];
    if (!held?.length) continue;
    const stash = companyStash(company, building.placeId);
    for (const item of held) {
      let id = item.id;
      let serial = 1;
      while (ids.has(id)) id = `${item.id}-home-${serial++}`;
      ids.add(id);
      stash.items.push({ ...item, id, holder: undefined });
    }
    homeStores[key] = [];
    lines.push(`Moved stored goods from ${building.words} into the place's company stash.`);
  }
  let reservesMoved = false;
  // A line the journal shows that is also news the Game Master hears: a robbery, a permit running out, a job stopped.
  const today = Math.floor(now / 1440);
  const tell = (line: string, day = today) => {
    lines.push(line);
    news.push({ day, text: line });
  };
  const news: NonNullable<GameCompany["news"]> = [];
  // Inner walls the builders have finished (build mode, step 5).
  for (const b of company.buildings)
    if (buildingWallsDue(b.layout, today)) tell(`The builders finished the new walls at ${companyThe(b.words)}.`);
  // Building work that is done by now: the new bays are the building's.
  for (const b of company.buildings) {
    if (!b.works || b.works.until > today || b.lapsed) continue;
    b.shape = companyGrown(b, b.works.work, b.works.room);
    const what = { extend: "extension", floor: "new storey", basement: "new basement", plot: "new plot" }[b.works.work];
    delete b.works;
    tell(`The ${what} of ${companyThe(b.words)} is finished.`, today);
  }
  /** News the player is shown as a notice as well. */
  const warnings: string[] = [];
  const warn = (line: string, day: number) => {
    const text = line[0]!.toUpperCase() + line.slice(1);
    warnings.push(text);
    news.push({ day, text });
  };
  // Guards earn combat experience only for an attack actually fought off (owner 2026-12-22): a standard foe's worth
  // each, as in a Classic fight.
  const guardsFoughtOff = (ids: readonly string[], day: number) => {
    for (const id of ids) {
      const r = reserves.find((one) => one.id === id);
      const progression = readMarinaraCardProgression(r?.card?.marinara);
      if (!r || !progression) continue;
      const xp = scaleMarinaraXp({
        base: marinaraFoeXp({ tier: "standard" }),
        level: progression.level,
        foeLevel: progression.level,
        partyAverageLevel: progression.level,
      });
      const awarded = awardMarinaraXp(progression, xp);
      r.card = { ...r.card, marinara: { ...progression, ...awarded.progression } };
      reservesMoved = true;
      tell(
        `${r.name} gained ${xp} XP fending off the attack${awarded.levelUps.length ? ` and reached level ${awarded.progression.level}` : ""}.`,
        day,
      );
    }
  };
  const coin = (amount: number) => jobs?.say?.(amount) ?? String(amount);
  // An attack the company lost: each of its people there is hurt or, now and then, taken and held at a real place
  // nearby; never killed (owner 2026-12-22). Told once, as it happens.
  const harm = (r: GameReserve, rolls: [number, number], near: readonly string[], day: number, attack: string) => {
    const member = (company.members[r.id] ??= { since: now, wagePerDay: 0, morale: 50 });
    const held = rolls[0] < 0.3 ? jobs?.hideout?.(near) : undefined;
    if (held) {
      const level = readMarinaraCardProgression(r.card?.marinara)?.level ?? 1;
      const ransom = companyRansomAsk(jobs?.places[near[near.length - 1]!]?.dayFood ?? 1, level);
      member.captive = { placeId: held.id, name: held.name, ransom, day };
      tell(
        `${r.name} was taken in ${attack} and is held at ${held.name}; the takers ask ${coin(ransom)} to let them go.`,
        day,
      );
      return;
    }
    const progression = readMarinaraCardProgression(r.card?.marinara);
    if (!r.card) return;
    // Someone whose card has no Classic fighter yet (never fought, or another ruleset's game) is hurt as a plain one.
    const most = progression ? marinaraPartyFighter(r.id, r.name, progression).maxHp : 30;
    const vitals = readMarinaraVitals(r.card) ?? { hpLost: 0, mpLost: 0 };
    const hpLost = Math.min(most - 1, vitals.hpLost + Math.ceil(most * (0.3 + 0.4 * rolls[1])));
    if (hpLost <= vitals.hpLost) return;
    r.card = { ...r.card, marinaraVitals: { ...vitals, hpLost } };
    reservesMoved = true;
    tell(`${r.name} was hurt in ${attack} and can't work until mended.`, day);
  };
  // Carts on the road that have arrived: an attack on the way may have been fought off, or cost half the goods.
  for (const cart of company.carts ?? []) {
    const trip = cart.trip;
    if (!trip || trip.arrive > now) continue;
    // a ship's guns and hull count for two guards (ships/trade.ts)
    const guards = Math.max(0, trip.members.length - 1) + trip.hired + (cart.ship ? SHIP_TRADE_GUARDS : 0);
    const risk = companyCartRisk(trip.days, guards);
    const seed = [...cart.id].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, trip.arrive >>> 0);
    const roll = (n: number) => worldGatherHash(seed, n);
    let cargo = trip.cargo;
    const arrived = Math.floor(trip.arrive / 1440);
    if (roll(1) < risk.attacked) {
      if (roll(2) < risk.foughtOff) {
        tell(
          `${cart.words} was set upon ${cart.ship ? "at sea" : "on the road"} to ${trip.toName}; its guards fought the attackers off.`,
          arrived,
        );
        guardsFoughtOff(trip.members.slice(1), arrived);
      } else {
        const kept = Math.floor(cargo.length / 2);
        tell(
          `${cart.words} was robbed ${cart.ship ? "at sea" : "on the road"} to ${trip.toName}${guards ? " despite its guards" : ""}: ${
            cargo.length === 1
              ? "its one load was taken"
              : kept === 0
                ? `all ${cargo.length} of its loads were taken`
                : `${cargo.length - kept} of its ${cargo.length} loads were taken`
          }.`,
          arrived,
        );
        cargo = cargo.slice(0, kept);
        trip.members.forEach((id, n) => {
          const r = reserves.find((one) => one.id === id);
          if (r)
            harm(
              r,
              [roll(10 + 2 * n), roll(11 + 2 * n)],
              [trip.from ?? trip.to, trip.to],
              arrived,
              `the robbery on the road to ${trip.toName}`,
            );
        });
      }
    }
    const stash = companyStash(company, trip.to);
    // two trips can bring parts of one stack, so an id already there gets its own
    for (const load of cargo) {
      let id = load.id;
      for (let n = 2; stash.items.some((s) => s.id === id); n++) id = `${load.id}-${n}`;
      stash.items.push({ ...load, id });
    }
    cart.placeId = trip.to;
    delete cart.trip;
    for (const id of trip.members) {
      const r = reserves.find((one) => one.id === id);
      if (!r) continue;
      r.post = { kind: "place", placeId: trip.to };
      reservesMoved = true;
      if (company.members[id]) company.members[id]!.since = trip.arrive;
    }
    const came = trip.members.filter((id) => !company.members[id]?.captive);
    tell(
      `${cart.words} reached ${trip.toName} from ${trip.fromName}${came.length ? ` with ${came.map((id) => reserves.find((r) => r.id === id)?.name ?? id).join(", ")}` : ""}.`,
      arrived,
    );
  }
  // Members back from the unit's orders: what they did counts for the group, well done or not.
  let unitDuty: { duty: "done" | "failed"; group: string; note: string } | undefined;
  const orders = company.unit?.orders;
  if (company.unit && orders && orders.until <= today) {
    const seed = [...company.unit.name].reduce(
      (h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0,
      orders.until >>> 0,
    );
    const roll = (n: number) => worldGatherHash(seed, n);
    const went = orders.members.flatMap((id) => reserves.find((one) => one.id === id) ?? []);
    const well = roll(1) < companyOrdersOdds(went.length);
    const names = went.map((one) => one.name).join(", ") || "Nobody";
    const { group, name } = company.unit;
    delete company.unit.orders;
    for (const id of orders.members) if (company.members[id]) company.members[id]!.since = orders.until * 1440;
    const hurt = well ? undefined : went[Math.floor(roll(2) * went.length)];
    const note = well
      ? `${names} of ${name} carried out the orders of ${group}`
      : `${names} of ${name} went out on the orders of ${group}, and it went wrong${hurt ? `: ${hurt.name} was hurt` : ""}`;
    tell(`${note}.`, orders.until);
    unitDuty = { duty: well ? "done" : "failed", group, note };
    // hurt, never taken: the others brought them home
    if (hurt) harm(hurt, [1, roll(3)], [], orders.until, "it");
  }
  /** Food and water bought for each place in this stretch, told in one line. */
  const bought: Record<string, number> = {};
  /** Pays out of a place's money, then the purses. Given the place, rent and tax leave its money for the food of the
   *  people posted there (a seller's two weeks) to the last, so a collector doesn't starve them while the party's
   *  purse is full (playtest, 2026-12-22). */
  const pay = (stash: CompanyStash, amount: number, placeId?: string) => {
    const people = placeId ? reserves.filter((r) => r.post.kind === "place" && r.post.placeId === placeId).length : 0;
    const keep = Math.min(stash.money, people * COMPANY_FOOD_DAYS * (jobs?.places[placeId ?? ""]?.dayFood ?? 0));
    const spare = Math.min(stash.money - keep, amount);
    let rest = amount - spare;
    let paid = rest
      ? payGameInventoryCoinsTogether(inventory, payers, company.currency, rest, company.usual)
      : undefined;
    let last = 0;
    if (rest && !paid?.ok) {
      // the purses can't: the food money goes too, and the purses the rest of what they can't
      last = Math.min(keep, rest);
      rest -= last;
      paid = rest ? payGameInventoryCoinsTogether(inventory, payers, company.currency, rest, company.usual) : undefined;
      if (rest && !paid?.ok) return false;
    }
    stash.money -= spare + last;
    if (paid?.ok) inventory = paid.stacks;
    return true;
  };
  // Advance in calendar order so a rental that lapses cannot feed reserves for later days.
  const first = Math.min(
    now,
    ...reserves.map((r) => company.members[r.id]?.since ?? now),
    ...company.buildings.filter((b) => !b.lapsed && companyRented(b)).map((b) => b.nextRentDay * 1440),
    ...company.buildings.filter(companyTaxed).map((b) => b.tax.nextDay * 1440),
  );
  for (let day = Math.floor(first / 1440); day <= Math.floor(now / 1440); day++) {
    for (const b of company.buildings) {
      if (b.lapsed || !companyRented(b) || b.nextRentDay > day) continue;
      const stash = companyStash(company, b.placeId);
      if (pay(stash, b.rentPerMonth, b.placeId)) {
        b.nextRentDay += 30;
        delete b.warnedDay;
        lines.push(`Paid ${coin(b.rentPerMonth)} rent for ${companyThe(b.words)}.`);
      } else if (b.warnedDay === undefined) {
        b.warnedDay = day;
        tell(`Rent unpaid for ${companyThe(b.words)}; the rental ends after one day without payment.`, day);
      } else if (day > b.warnedDay) {
        b.lapsed = true;
        ended.push(b);
        tell(
          `Rental ended: ${companyThe(b.words)}. Stored goods remain held for recovery if property is acquired here again.`,
          day,
        );
      }
    }
    // Land tax: each settlement's collector comes once a month for what the company owns there, told in one line a
    // settlement. Paid from the place's own money first, then the purses; a month unpaid is owed, and at the next
    // one missed the settlement takes the property.
    const collected = new Map<string, { name: string; paid: number; on: string[] }>();
    for (const b of company.buildings.filter(companyTaxed)) {
      if (b.tax.nextDay > day) continue;
      const due = b.tax.perMonth + (b.tax.owed ?? 0);
      b.tax.nextDay += WORLD_LAND_TAX_DAYS;
      if (pay(companyStash(company, b.placeId), due, b.placeId)) {
        const town = collected.get(b.tax.townId) ?? { name: b.tax.townName, paid: 0, on: [] };
        town.paid += due;
        town.on.push(b.words);
        collected.set(b.tax.townId, town);
        delete b.tax.owed;
        delete b.tax.missed;
      } else if ((b.tax.missed ?? 0) < WORLD_LAND_TAX_GRACE) {
        b.tax.owed = due;
        b.tax.missed = (b.tax.missed ?? 0) + 1;
        tell(
          `${b.tax.townName}'s tax collector came for ${coin(due)} land tax on ${companyThe(b.words)} and could not be paid; if next month's goes unpaid too, ${b.tax.townName} takes it.`,
          day,
        );
      } else {
        b.lapsed = true;
        b.seized = true;
        ended.push(b);
        tell(
          `${b.tax.townName} has seized ${companyThe(b.words)} for unpaid land tax. Stored goods remain held for recovery if property is acquired here again.`,
          day,
        );
      }
    }
    const listed = (words: string[]) => {
      const each = words.map(companyThe);
      return each.length < 2 ? each.join("") : `${each.slice(0, -1).join(", ")} and ${each.at(-1)}`;
    };
    for (const town of collected.values())
      lines.push(`Paid ${coin(town.paid)} land tax to ${town.name} for ${listed(town.on)}.`);
    for (const [placeId, permit] of Object.entries(company.permits ?? {})) {
      if (permit.until === day && !permit.warned) {
        permit.warned = true;
        tell(`The trading permit in ${permit.name} runs out at the end of today.`, day);
      } else if (permit.until < day) {
        delete company.permits![placeId];
        tell(
          `The trading permit in ${permit.name} has run out; the cart there can't sell until a new one is bought.`,
          day,
        );
      }
    }
    // A business's standing orders: each morning the store is topped up from the chosen sellers, paid from the place's
    // money (design 2027-01-01). A day already bought for is not bought again.
    for (const b of company.buildings) {
      if (b.lapsed || !b.trade || !b.orders?.length || (b.suppliedDay ?? -1) >= day) continue;
      const place = jobs?.places[b.placeId];
      if (!place?.townId) continue;
      b.suppliedDay = day;
      const stash = companyStash(company, b.placeId);
      const sellers = companySellers({
        places: jobs!.places,
        at: b.placeId,
        carts: (company.carts ?? []).length > 0,
        wanted: b.orders.map((o) => o.item),
      });
      // a contract past its day ends: the journal says so, so the player can sign a new one
      for (const o of b.orders) {
        if (!o.contract || o.contract.until >= day) continue;
        const seller = sellers.find((one) => one.id === o.contract!.seller);
        const who = !seller
          ? "its seller"
          : seller.kind === "farm"
            ? `the farm near ${seller.townName ?? "town"}`
            : `the ${seller.townName ?? "town"} market`;
        tell(
          `The contract for ${o.item} with ${who} has ended for ${b.tradeName || companyThe(b.words)}. Sign a new one under Ingredients to keep the lower price.`,
          day,
        );
        delete o.contract;
      }
      const food = Math.max(1, place.dayFood);
      const got = companySupplyDay({
        orders: b.orders,
        sellers,
        items: stash.items,
        money: stash.money / food,
        coin: food,
        day,
        idFor: (item, seller) => {
          let id = `company-order-${b.placeId}-${day}-${item}-${seller}`;
          for (let n = 2; ids.has(id); n++) id = `company-order-${b.placeId}-${day}-${item}-${seller}-${n}`;
          ids.add(id);
          return id;
        },
      });
      if (got.spent) {
        const cost = Math.ceil(got.spent * food);
        stash.money = Math.max(0, stash.money - cost);
        lines.push(
          `Bought ${got.bought.map((g) => `${g.count} ${g.item}`).join(", ")} for ${companyThe(b.words)} (${coin(cost)}).`,
        );
      }
      for (const miss of got.short.filter((m) => m.why === "money"))
        lines.push(
          `Couldn't buy ${miss.item} for ${companyThe(b.words)}: there isn't enough money in the place's stash.`,
        );
      for (const miss of got.short.filter((m) => m.why === "price"))
        lines.push(
          `Couldn't buy ${miss.item} for ${companyThe(b.words)}: the chosen sellers ask more than the highest price set under Ingredients.`,
        );
    }
    // The animals: fed from the store each day, goods waiting for a keeper, young and wool at a season's turn.
    for (const b of company.buildings) {
      if (b.lapsed || !b.herds?.length || (b.herdDay ?? -1) >= day) continue;
      b.herdDay = day;
      const place = jobs?.places[b.placeId];
      const stash = companyStash(company, b.placeId);
      const season = jobs?.seasonOf?.(day) ?? jobs?.season ?? "spring";
      const herd = companyHerdDay({
        herds: b.herds,
        pens: b.pens,
        items: stash.items,
        crops: new Set(
          [...(place?.gather ?? []), ...(place?.farm ? [place.farm] : [])]
            .filter((l) => l.kind === "crop")
            .flatMap((l) => [l.item.toLowerCase(), l.rare.toLowerCase()]),
        ),
        season,
        turned: !!jobs?.seasonOf && jobs.seasonOf(day - 1) !== season,
        roll: worldGatherHash(jobs?.seed ?? 0, day, b.placeId.length, 41),
        where: companyThe(b.words),
      });
      for (const line of herd.lines) {
        if (/died|sick|starving/.test(line)) tell(line, day);
        else lines.push(line);
      }
      if (!b.herds.length) delete b.herds;
    }
    // Raw food a store may hold: the crops and fish of the land around any of the company's places.
    const rawFood = new Set(
      Object.values(jobs?.places ?? {}).flatMap((p) =>
        [...p.gather, ...(p.farm ? [p.farm] : [])]
          .filter((land) => land.kind === "crop" || land.kind === "fish")
          .flatMap((land) => [land.item.toLowerCase(), land.rare.toLowerCase()]),
      ),
    );
    for (const r of reserves) {
      // ponytail: someone on the road with a cart or out on orders neither eats from nor works at a stash until back.
      if (companyAway(company, r.id)) continue;
      // ponytail: someone held captive neither eats nor works nor mends until freed, and their days start again then.
      if (company.members[r.id]?.captive) continue;
      const member = (company.members[r.id] ??= { since: now, wagePerDay: 0, morale: 50 });
      const until = Math.min(now, (day + 1) * 1440 - 1);
      if (until - member.since < 1440) continue;
      const days = Math.floor((until - member.since) / 1440);
      member.since += days * 1440;
      const place = r.post.kind === "place" ? r.post.placeId : undefined;
      const stash = place ? companyStash(company, place) : { items: [], money: 0, orders: [] };
      const accessible = !!place && companyCapacity(company, place) > 0;
      member.supplies ??= {};
      const before = { hungry: !!member.hungry, thirsty: !!member.thirsty, owed: !!member.wagesOwed };
      // Tick each day supply separately: supplies.ts shares its fractional away counter across supplies.
      // (whom the group sent its unit it feeds itself)
      const fed = !!company.unit && !company.unit.unfed && company.unit.soldiers.includes(r.id);
      if (fed) member.hungry = member.thirsty = member.eatingRaw = false;
      for (const supply of fed ? [] : company.supplies.filter((s) => s.use === "day")) {
        // With the store empty, whoever waits in a town buys the day's food and water from the place's money.
        const town = accessible ? jobs?.places[place!] : undefined;
        if (town) {
          const names = supply.names.map((name) => name.toLowerCase());
          const has = stash.items
            .filter((s) => names.includes(s.name.toLowerCase()))
            .reduce((sum, s) => sum + s.quantity, 0);
          const each = Math.max(1, Math.round(town.dayFood * (supply.id === "water" ? 0.5 : 1)));
          const n = Math.min(Math.max(0, supply.count * days - has), Math.floor(stash.money / each));
          if (n) {
            stash.money -= n * each;
            bought[place!] = (bought[place!] ?? 0) + n * each;
            const item = supply.stock ?? supply.names[0]!;
            const there = stash.items.find((s) => s.name === item && !s.quality);
            if (there) there.quantity += n;
            else {
              const id = `company-${supply.id}-${place}-${day}-${r.id}`;
              stash.items.push({ id, name: item, quantity: n });
            }
          }
        }
        // The last resort before hunger (coordinator 2026-12-22, playtest: workers starved beside 992 barley): with no
        // food and no money for it, they eat the store's raw crops or fish, two for a day's meal. Other goods stay.
        if (accessible && supply.id !== "water") {
          const names = supply.names.map((name) => name.toLowerCase());
          const has = stash.items
            .filter((s) => names.includes(s.name.toLowerCase()))
            .reduce((sum, s) => sum + s.quantity, 0);
          let meals = Math.max(0, supply.count * days - has);
          const ate: string[] = [];
          for (const stack of meals ? stash.items : []) {
            if (!meals || !rawFood.has(stack.name.toLowerCase())) continue;
            const eaten = Math.min(meals, Math.floor(stack.quantity / 2));
            if (!eaten) continue;
            stack.quantity -= eaten * 2;
            meals -= eaten;
            ate.push(stack.name);
            const item = supply.stock ?? supply.names[0]!;
            const there = stash.items.find((s) => s.name === item && !s.quality);
            if (there) there.quantity += eaten;
            else
              stash.items.push({ id: `company-${supply.id}-${place}-${day}-${r.id}-raw`, name: item, quantity: eaten });
          }
          stash.items = stash.items.filter((s) => s.quantity > 0);
          if (ate.length && !member.eatingRaw)
            tell(`${r.name} has no food or money for it, and eats raw ${ate.join(" and ")} from the store.`, day);
          member.eatingRaw = ate.length > 0;
        }
        const held = (name: string) =>
          accessible
            ? stash.items
                .filter((s) => s.name.toLowerCase() === name.toLowerCase())
                .reduce((sum, s) => sum + s.quantity, 0)
            : 0;
        const result = worldSupplyTick(
          [supply],
          { ...worldSupplyState(member.supplies[supply.id]), started: true },
          held,
          { members: 1, awayMinutes: days * 1440 },
        );
        member.supplies[supply.id] = result.state;
        for (const take of result.take) {
          let left = take.count;
          stash.items = stash.items.flatMap((s) => {
            if (s.name.toLowerCase() !== take.name.toLowerCase()) return [s];
            const used = Math.min(left, s.quantity);
            left -= used;
            return used === s.quantity ? [] : [{ ...s, quantity: s.quantity - used }];
          });
        }
        const short = !!result.state.short[supply.id];
        if (supply.id === "water") member.thirsty = short;
        else member.hungry = short;
      }
      const wages = member.wagePerDay * days + (member.wagesOwed ?? 0);
      member.wagesOwed = wages && !pay(stash, wages) ? wages : 0;
      // each hungry day is felt, and once a week whether the wages were paid
      if (member.hungry) loyalty = gameLoyaltyAfter(loyalty, r.name, "hungry").book;
      else if (!member.wagesOwed) loyalty = gameLoyaltyKept(loyalty, r.name);
      if (wages && day % 7 === 0)
        loyalty = gameLoyaltyAfter(loyalty, r.name, member.wagesOwed ? "unpaid" : "paid").book;
      // Told when it changes, not every day it goes on; the overview shows how each of them stands.
      if (!!member.hungry !== before.hungry)
        tell(member.hungry ? `${r.name} has nothing to eat.` : `${r.name} has food again.`, day);
      if (!!member.thirsty !== before.thirsty)
        tell(member.thirsty ? `${r.name} has nothing to drink.` : `${r.name} has water again.`, day);
      if (!!member.wagesOwed !== before.owed)
        tell(
          member.wagesOwed
            ? `${r.name}'s wages went unpaid: ${coin(member.wagesOwed)} owed.`
            : `${r.name} was paid the wages owed.`,
          day,
        );
      // Wounds mend with days in a bed (a building's here, or the camp's): half of what is left each day, every
      // other day while hungry. Any wound keeps them from work.
      const hurt = companyReserveHurt(r);
      if (hurt && (r.post.kind === "camp" || (!!place && companyBeds(company, place) > 0))) {
        let card = r.card!;
        for (let d = days - 1; d >= 0; d--)
          if (!member.hungry || (day - d) % 2 === 0) card = restMarinaraVitals([card], "half")?.[0] ?? card;
        r.card = card;
        reservesMoved = true;
        if (!companyReserveHurt(r)) tell(`${r.name} has mended and can work again.`, day);
      }
      const job = member.job;
      if (hurt && job && job.kind !== "rest") {
        member.jobStopped = "hurt";
        continue;
      }
      if (member.jobStopped === "hurt") delete member.jobStopped;
      // The days' work, after the day's food: a hungry worker still works (loyalty frets about hunger).
      if (jobs && job && job.kind !== "rest" && job.kind !== "guard") {
        const tally = (worked[r.id] ??= {
          name: r.name,
          job,
          days: 0,
          made: {},
          earned: 0,
          before: member.jobStopped,
        });
        for (let d = Math.floor(member.since / 1440) - days; d < Math.floor(member.since / 1440); d++) {
          const one = companyJobDay({
            reserves,
            company,
            reserve: r,
            job,
            inventory,
            world: { ...jobs, skills, loyalty },
            day: d,
            market,
          });
          market = one.market;
          if (one.day.practice) {
            const { skill } = one.day.practice;
            const learnt = gameLifeSkillPractise(skills, r.name, {
              ...one.day.practice,
              reserve: true,
              beside: reserves
                .filter((each) => each.post.kind === "place" && each.post.placeId === place)
                .map((each) => each.name),
            });
            skills = learnt.book;
            if (learnt.level > learnt.before) lines.push(`${r.name} got better at ${skill} (level ${learnt.level}).`);
            loyalty = gameLoyaltyWorked(loyalty, r.name, { task: skill, day: d, magic: jobs.magic });
          }
          tally.days += 1;
          tally.earned += one.day.earned;
          if (one.day.business && place) {
            const house = companyBusinessHere(company, place);
            const b = (tally.business ??= {
              served: 0,
              turnedAway: 0,
              services: 0,
              rooms: 0,
              // an unnamed house is "the tavern", not "Tavern" (business playtest 2027-01-01)
              house:
                house?.tradeName ||
                (house?.trade ? `the ${companyTradeWords(house.trade, jobs.family).toLowerCase()}` : ""),
              ...(house?.trade && COMPANY_TRADE_SPECS[house.trade].service
                ? { service: COMPANY_TRADE_SPECS[house.trade].service!.words }
                : {}),
            });
            if (one.day.business.raid) {
              const taken = Object.entries(one.day.business.raid.seized).map(([item, n]) => `${n} × ${item}`);
              news.push({
                day: d,
                text: `The police raided ${b.house || "the business"}${taken.length ? ` and poured away ${taken.join(", ")}` : ""}; the fine was ${coin(one.day.business.raid.fine)}.`,
              });
            }
            if (one.day.business.rival)
              news.push({
                day: d,
                text: `A rival of ${b.house || "the business"} made trouble for it in town; fewer folk think well of it.`,
              });
            if (house?.menu)
              for (const text of companyMenuNews(b.house || "the business", house.menu, one.day.business))
                news.push({ day: d, text });
            b.served += one.day.business.served;
            b.turnedAway += one.day.business.turnedAway;
            if (one.day.business.overCapacity) b.overCapacity = (b.overCapacity ?? 0) + one.day.business.overCapacity;
            b.services += one.day.business.services;
            b.rooms += one.day.business.rooms;
          }
          for (const [item, n] of Object.entries(one.day.made)) tally.made[item] = (tally.made[item] ?? 0) + n;
          tally.stopped = one.day.stopped;
        }
        // a worker whose tool was stolen stays "tool-stolen" (not a plain "needs tool") until it is replaced
        if (tally.stopped === "needs-tool" && member.jobStopped === "tool-stolen") tally.stopped = "tool-stolen";
        if (tally.stopped && tally.stopped !== member.jobStopped)
          news.push({
            day: Math.floor(member.since / 1440) - 1,
            text: `${r.name} has stopped work (${job.kind}): ${tally.stopped.replace(/-/g, " ")}.`,
          });
        member.jobStopped = tally.stopped;
      }
    }
  }
  // Hired hands keep a business open on the days no member serves there (owner 2027-01-01):
  // fewer served than with a member, since the hands are beginners; their book goes in the log like a member's.
  if (jobs)
    for (const b of company.buildings) {
      if (!b.trade || !b.hands || b.lapsed || b.seized || companyBusinessHere(company, b.placeId) !== b) continue;
      const serving = reserves.some(
        (r) => r.post.kind === "place" && r.post.placeId === b.placeId && company.members[r.id]?.job?.kind === "serve",
      );
      const start = Math.max(b.handsDay ?? today, today - 30);
      b.handsDay = today;
      if (serving) continue;
      const crew: GameReserve = {
        id: `hands:${b.placeId}`,
        name: "The hired hands",
        post: { kind: "place", placeId: b.placeId },
      } as GameReserve;
      let taken = 0,
        served = 0,
        away = 0;
      for (let d = start; d < today; d++) {
        const one = companyJobDay({
          reserves: [...reserves, crew],
          company,
          reserve: crew,
          job: { kind: "serve" },
          inventory,
          world: { ...jobs, skills, loyalty },
          day: d,
          market,
        });
        market = one.market;
        taken += one.day.earned;
        if (one.day.business) {
          served += one.day.business.served;
          away += one.day.business.turnedAway;
          if (one.day.business.raid)
            news.push({
              day: d,
              text: `The police raided ${b.tradeName || companyThe(b.words)}; the fine was ${coin(one.day.business.raid.fine)}.`,
            });
          if (one.day.business.rival)
            news.push({
              day: d,
              text: `A rival of ${b.tradeName || companyThe(b.words)} made trouble for it in town; fewer folk think well of it.`,
            });
          if (b.menu)
            for (const text of companyMenuNews(b.tradeName || companyThe(b.words), b.menu, one.day.business))
              news.push({ day: d, text });
        }
      }
      if (today > start)
        lines.push(
          `At ${b.tradeName || companyThe(b.words)}, the hired hands served ${served} customer${served === 1 ? "" : "s"} and took in ${coin(Math.max(0, taken))} ${today - start === 1 ? "today" : `over ${today - start} days`}${away ? `; ${away} went away unserved` : ""}.`,
        );
    }
  // Thieves, once for each whole day since the last look: drawn by what a place holds, put off by its guards.
  if (company.watchedDay === undefined) company.watchedDay = today - 1;
  const from = company.watchedDay + 1;
  for (let day = company.watchedDay + 1; jobs && day < today; day++) {
    for (const [placeId, stash] of Object.entries(company.stashes)) {
      if (!companyCapacity(company, placeId)) continue;
      const here = jobs.places[placeId] ?? Object.values(jobs.places)[0];
      const worth = here?.worth ?? {};
      const valueOf = (s: GameInventoryStack) => (worth[s.name.toLowerCase()] ?? worth[s.name] ?? 0) * s.quantity;
      const held = stash.items.reduce((sum, s) => sum + valueOf(s), 0) + stash.money / Math.max(1, here?.dayFood ?? 1);
      const guards = guardsAt(company, reserves, placeId);
      const defence = companyDefence(company, placeId);
      const risk = companyTheftRisk(held, guards.length);
      // good locks and walls put thieves off as a guard does
      risk.attempt /= 1 + 0.5 * defence;
      const seed = [...placeId].reduce(
        (h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0,
        (jobs.seed ^ Math.imul(day, 40503)) >>> 0,
      );
      const roll = (n: number) => worldGatherHash(seed, n);
      // Raiders: planned days ahead, and heard of in time where somebody keeps watch.
      const planned = companyRaidRisk(held, guards.length, defence).planned * (here?.peril ?? 1);
      if (
        !company.raid &&
        companyBuildingsHere(company, placeId).length &&
        day - (company.raidedDay ?? -COMPANY_RAID_REST) >= COMPANY_RAID_REST &&
        roll(40) < planned
      ) {
        const heard = guards.length > 0 || defence > 0;
        company.raid = {
          placeId,
          who: here?.raiders ?? "raiders",
          day: day + (heard ? COMPANY_RAID_WARNING : 1),
          ...(heard ? { heard: true as const } : {}),
        };
        if (heard)
          warn(
            `The watch at ${placeWords(company, placeId)} gives word: ${company.raid.who} mean to attack it on day ${company.raid.day}. Be there to defend it, or trust to its walls and guards.`,
            day,
          );
      }
      if (roll(1) >= risk.attempt) continue;
      const words =
        companyBuildingsHere(company, placeId)[0]?.words ??
        companyCartsHere(company, placeId)[0]?.words ??
        "company's goods";
      if (roll(2) < risk.foughtOff) {
        tell(
          `Thieves tried ${companyThe(words)} in the night; ${guards.map((g) => g.name).join(", ")} drove them off.`,
          day,
        );
        guardsFoughtOff(
          guards.map((g) => g.id),
          day,
        );
        continue;
      }
      const best = [...stash.items].sort((a, b) => valueOf(b) - valueOf(a))[0];
      // a handful out of the cash box: a quarter of a full one was two weeks' earnings (2026-12-23)
      // a coffer in an arranged building here keeps the coin from them (build mode, step 4)
      const safe = companyBuildingsHere(company, placeId).some((b) => buildingLayoutHasSafe(b.layout));
      const takenMoney = safe
        ? 0
        : Math.min(Math.floor(stash.money / 4), Math.round(COMPANY_THEFT_COIN_DAYS * Math.max(1, here?.dayFood ?? 1)));
      stash.money -= takenMoney;
      const lost: string[] = [];
      if (best) {
        const n = Math.ceil(best.quantity / 2);
        stash.items = stash.items.flatMap((s) =>
          s !== best ? [s] : s.quantity > n ? [{ ...s, quantity: s.quantity - n }] : [],
        );
        lost.push(`${n} ${best.name}`);
      }
      if (takenMoney) lost.push(jobs.say?.(takenMoney) ?? `${takenMoney} in coin`);
      // the coffer kept the coin, but they forced it: it keeps nothing until it is mended (build mode, damage and loss)
      const forced = safe
        ? companyBuildingsHere(company, placeId).some(
            (b) =>
              buildingLayoutHasSafe(b.layout) &&
              buildingLayoutBreak(b.layout, 1, roll, /coffer|safe\b|strongbox/i).length,
          )
        : false;
      if (forced)
        tell(
          `The thieves forced the coffer at ${companyThe(words)} open; it keeps no coin safe until it is mended.`,
          day,
        );
      if (lost.length)
        tell(
          `Thieves broke into ${companyThe(words)} in the night and took ${lost.join(" and ")}.${
            // a new owner is told how to stop it (business playtest 2027-01-01: two break-ins, no hint)
            guards.length ? "" : " Give someone the Guard job here to drive thieves off."
          }`,
          day,
        );
      // a stolen tool stops whoever is left with no tool for anything the land here gives, and the company is told at
      // once (coordinator 2026-12-23)
      if (best && Object.values(COMPANY_GATHER_TOOLS).some((re) => re.test(best.name))) {
        const idle = reserves.filter((r) => {
          const job = company.members[r.id]?.job?.kind;
          if (r.post.kind !== "place" || r.post.placeId !== placeId || (job !== "gather" && job !== "farm"))
            return false;
          const tools = [
            ...inventory.filter((s) => s.holder && s.holder.toLowerCase() === r.name.toLowerCase()),
            ...stash.items,
          ].map((s) => s.name);
          const lands = job === "farm" ? (here?.farm ? [here.farm] : []) : (here?.gather ?? []);
          return !lands.some((land) => tools.some((t) => COMPANY_GATHER_TOOLS[land.kind].test(t)));
        });
        for (const r of idle) company.members[r.id]!.jobStopped = "tool-stolen";
        if (idle.length)
          tell(
            `With the ${best.name} gone, ${idle.map((r) => r.name).join(" and ")} cannot work until another is bought or brought.`,
            day,
          );
      }
      guards.forEach((g, n) =>
        harm(g, [roll(10 + 2 * n), roll(11 + 2 * n)], [placeId], day, `the break-in at ${companyThe(words)}`),
      );
    }
  }
  company.watchedDay = Math.max(company.watchedDay, today - 1);
  const raid = company.raid;
  if (raid && jobs) {
    const words = placeWords(company, raid.placeId);
    const here = jobs.places[raid.placeId];
    if (!companyBuildingsHere(company, raid.placeId).length) delete company.raid;
    // The party is there, or came home as they did: it is the player's fight, for that day.
    else if (!raid.here && raid.day <= today && jobs.partyAt === raid.placeId) {
      Object.assign(raid, { here: true, day: today });
      warn(`${raid.who} are at the doors of ${words}, and the party is there to meet them.`, today);
    } else if (raid.day < today) {
      const guards = guardsAt(company, reserves, raid.placeId);
      const seed = [...raid.placeId].reduce(
        (h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0,
        (jobs.seed ^ Math.imul(raid.day, 30011)) >>> 0,
      );
      const roll = (n: number) => worldGatherHash(seed, n);
      if (roll(1) < companyRaidRisk(0, guards.length, companyDefence(company, raid.placeId)).beaten) {
        warn(
          `${raid.who} attacked ${words}; ${guards.length ? guards.map((g) => g.name).join(", ") : "its walls"} kept them out.`,
          raid.day,
        );
        guardsFoughtOff(
          guards.map((g) => g.id),
          raid.day,
        );
      } else {
        const worth = here?.worth ?? {};
        const took = raidersTake(
          company,
          raid.placeId,
          (s) => (worth[s.name.toLowerCase()] ?? worth[s.name] ?? 0) * s.quantity,
          coin,
        );
        // they smash furniture on the way (build mode, damage and loss): broken pieces give nothing until mended
        const broke = companyBuildingsHere(company, raid.placeId).flatMap((b) =>
          buildingLayoutBreak(b.layout, 1 + Math.floor(roll(3) * 3), (i) => roll(20 + i)),
        );
        warn(
          `${raid.who} attacked ${words} with the party away: they ${took}.${broke.length ? ` They broke ${broke.length === 1 ? "a piece" : `${broke.length} pieces`} of furniture, which give nothing until mended.` : ""}`,
          raid.day,
        );
        guards.forEach((g, n) =>
          harm(g, [roll(10 + 2 * n), roll(11 + 2 * n)], [raid.placeId], raid.day, `the attack on ${words}`),
        );
      }
      company.raidedDay = raid.day;
      delete company.raid;
    }
  }
  // A business's name in town changes by steps, and the story hears when it does: regulars at 50, a name at 75.
  for (const b of company.buildings) {
    if (!b.trade || b.standing === undefined) continue;
    const was = standingAt.get(b) ?? COMPANY_STANDING_START;
    const house = b.tradeName || `${companyThe(b.words)}`;
    for (const [mark, up, down] of COMPANY_STANDING_MARKS)
      if (was < mark && b.standing >= mark) tell(`${house} ${up}`, today);
      else if (was >= mark && b.standing < mark) tell(`${house} ${down}`, today);
  }
  // Lamps where a crafter works burn a piece of fuel each a day, unless the setting has power.
  if (jobs && !companyLampsPowered(jobs.family))
    for (const b of company.buildings) {
      const { lamps } = companyBuildingLighting(b);
      const stash = company.stashes[b.placeId];
      if (!lamps || b.lapsed || !stash) continue;
      const crafting = reserves.some(
        (r) => r.post.kind === "place" && r.post.placeId === b.placeId && company.members[r.id]?.job?.kind === "craft",
      );
      if (!crafting) continue;
      let burn = lamps * Math.max(0, today - from);
      for (const item of stash.items) {
        if (!burn || item.holder || !COMPANY_LAMP_FUEL.test(item.name)) continue;
        const used = Math.min(burn, item.quantity);
        item.quantity -= used;
        burn -= used;
      }
      stash.items = stash.items.filter((item) => item.quantity > 0);
    }
  // A place with some comfort to it makes those posted there like the company better, a little every week.
  for (const r of reserves) {
    if (r.post.kind !== "place" || company.members[r.id]?.captive) continue;
    const placeId = r.post.placeId;
    const comfort = Math.max(0, ...companyBuildingsHere(company, placeId).map(companyBuildingComfort));
    const weeks = Math.floor(today / 7) - Math.floor(from / 7);
    if (comfort && weeks > 0) loyalty = gameLoyaltyMove(loyalty, r.name, comfort * Math.min(4, weeks)).book;
  }
  // One entry for the whole stretch, however many days passed. A worker still stopped for the same reason is left out.
  const line = (t: (typeof worked)[string], earned: string | null) =>
    t.business && t.business.served
      ? companyBusinessLine(
          `At ${t.business.house || "the company's house"}, ${t.name}`,
          {
            ...t.business,
            sold: Object.fromEntries(Object.entries(t.made).flatMap(([item, n]) => (n < 0 ? [[item, -n]] : []))),
          },
          `${earned ?? coin(0)} ${t.days === 1 ? "today" : `over ${t.days} days`}`,
          t.business.service,
        )
      : companyJobLine(t.name, t.job, t.days, t.made, earned, t.stopped);
  const work = Object.values(worked)
    .filter((t) => t.earned || Object.values(t.made).some(Boolean) || t.stopped !== t.before)
    .map((t) => line(t, t.earned ? coin(t.earned) : null));
  const spent = Object.values(bought).reduce((sum, n) => sum + n, 0);
  // What was sold and earned, so the Game Master can speak of it (Sonnet company playtest, 2026-12-23: a stall sold for
  // days and the story never knew).
  const earned = Object.values(worked)
    .filter((t) => t.earned)
    .map((t) => line(t, coin(t.earned)));
  // Board alone is no news on an ordinary day.
  if (spent && (work.length || today - Math.floor(first / 1440) > 1))
    work.push(`Food and drink for the people waiting cost ${coin(spent)}.`);
  if (work.length) {
    lines.push(work.join(" "));
    company.lastWork = { day: today, text: work.join(" ") };
  }
  // Word kept for the Game Master, each by the day it happened, so a long settle keeps what daily ones would.
  company.news = [
    ...(company.news ?? []).filter((n) => !n.work || !earned.length),
    ...(earned.length ? [{ day: today, text: earned.join(" "), work: true as const }] : []),
    ...news,
  ]
    .filter((n) => n.day >= today - COMPANY_NEWS_DAYS)
    .slice(-8);
  if (!company.news.length) delete company.news;
  return {
    company,
    inventory,
    lines,
    ended,
    homeStores,
    market,
    skills,
    loyalty,
    warnings,
    ...(reservesMoved ? { reserves } : {}),
    ...(unitDuty ? { unitDuty } : {}),
    ...(JSON.stringify(ships) !== shipsBefore ? { ships } : {}),
  };
}

/** How many days word from the company stays with the Game Master. */
export const COMPANY_NEWS_DAYS = 2;

/** The parts of somebody's gear worth a word in the story; the rest is trim. */
const GEAR_SAID: ReadonlyArray<readonly [GameGearPart, string]> = [
  ["top", "top"],
  ["bottom", "trousers or skirt"],
  ["sash", "sash"],
];
/** What the player dressed single members in, over the company's colors (Sonnet bunker playtest, 2026-12-26: a coat the
 *  player had made green was told as red). */
function memberGearLines(meta: Record<string, unknown>): string[] {
  const cards = Array.isArray(meta.gameCharacterCards) ? (meta.gameCharacterCards as Array<{ name?: unknown }>) : [];
  const names = [
    ...cards.flatMap((card) => (typeof card?.name === "string" ? [card.name] : [])),
    ...gameReservesFromMetadata(meta).map((reserve) => reserve.name),
  ];
  const byKey = new Map(names.map((name) => [gameGearKey(name), name]));
  return Object.keys(recordOrEmpty(meta.gameMemberGear)).flatMap((key) => {
    const [name, gear] = [byKey.get(key), gameMemberGear(meta, key)];
    if (!name || !gear) return [];
    const own = GEAR_SAID.flatMap(([part, word]) =>
      gear.colors[part] ? [`a ${worldColorWord(gear.colors[part])} ${word}`] : [],
    );
    if (!own.length && !gear.plain) return [];
    return [
      `${name} wears ${[...own, ...(gear.plain ? ["their own clothes, not the company's colors"] : [])].join(", ")}: the player chose it.`,
    ];
  });
}

export function companyContext(meta: Record<string, unknown>, nameOf: (id: string) => string | undefined): string[] {
  const company = companyFromMetadata(meta);
  const places = [
    ...new Set([
      ...company.buildings.filter((b) => !b.lapsed).map((b) => b.placeId),
      ...(company.carts ?? []).filter((c) => !c.trip).map((c) => c.placeId),
    ]),
  ];
  const time = meta.gameTime as { day?: number } | undefined;
  const today = typeof time?.day === "number" ? time.day : Infinity;
  const news = (company.news ?? []).filter((n) => n.day >= today - COMPANY_NEWS_DAYS || today === Infinity);
  const onRoad = (company.carts ?? []).flatMap((c) =>
    c.trip ? [`${c.words} is on the road from ${c.trip.fromName} to ${c.trip.toName}.`] : [],
  );
  const held = gameReservesFromMetadata(meta).flatMap((r) => {
    const captive = company.members[r.id]?.captive;
    return captive
      ? [
          `${r.name} of the company is held captive at ${captive.name}; a fight the party wins there, or a ransom of ${worldHomeSaid(captive.ransom, company.currency)} paid there, frees them.`,
        ]
      : [];
  });
  const raid = company.raid;
  const raided = raid
    ? raid.here
      ? [
          `NOW: ${raid.who} are attacking ${placeWords(company, raid.placeId)} at ${nameOf(raid.placeId) ?? raid.placeId}, and the party is there. When the player stands against them, start the fight in that reply; the company's people there fight beside them. The Engine counts the raid won or lost by how the fight ends. If the player talks or pays them off, let it be hard and say what it cost.`,
        ]
      : raid.heard
        ? [
            `${raid.who} mean to attack ${placeWords(company, raid.placeId)} at ${nameOf(raid.placeId) ?? raid.placeId} on day ${raid.day}; the company's watch gave word. Do not have them come before that day.`,
          ]
        : []
    : [];
  // A ledger the story keeps beside these drifted from them: a hand-cart nobody owned, three hired hands who were seven
  // people (company campaign, 12-23).
  const reserves = gameReservesFromMetadata(meta).length;
  const carts = (company.carts ?? []).length;
  const count = places.length || onRoad.length || reserves;
  const name = gameCompanyName(meta);
  const { unit } = company;
  const nameOfMember = (id: string) => gameReservesFromMetadata(meta).find((r) => r.id === id)?.name ?? "";
  const colors = gameCompanyColors(meta);
  return [
    ...(name ? [`The party's company is called "${name}"; the player chose the name, so the story uses it.`] : []),
    ...(colors
      ? [
          `The company's colors are ${worldColorWord(colors.main)} and ${worldColorWord(colors.second)}, ${colors.sash ? "worn as a sash" : "worn by its members"}; people who know the company know them by it.`,
        ]
      : []),
    ...memberGearLines(meta),
    ...(unit
      ? [
          `${unit.name}, the company as a unit of ${unit.group}, has ${activeGamePartyIds(meta).length + reserves} people besides the player${
            unit.soldiers.length ? `, ${unit.soldiers.length} of them sent by ${unit.group}` : ""
          }.${
            unit.orders
              ? ` ${unit.orders.members.map(nameOfMember).filter(Boolean).join(", ")} are out on its orders without the player until day ${unit.orders.until}: they are in no scene until then, and the Engine tells how it went.`
              : ""
          }`,
        ]
      : []),
    ...places.map((place) => companyPlaceContext(meta, company, place, nameOf)),
    ...onRoad,
    ...held,
    ...raided,
    ...(news.length
      ? [
          `Word from the company's places, which the party may hear as a letter, a messenger or a rumour when it fits: ${news.map((n) => n.text).join(" ")}`,
        ]
      : []),
    ...(count
      ? [
          `The company besides the active party: ${reserves || "no"} ${reserves === 1 ? "person" : "people"} in reserve, ${carts || "no"} cart${carts === 1 ? "" : "s"}. A widget or a line of the story that counts the company says these numbers. They are not travelling with the party: a scene meets one only where they are posted, and they never fall in beside it or come along on their own.`,
        ]
      : []),
  ];
}
function companyPlaceContext(
  meta: Record<string, unknown>,
  company: GameCompany,
  place: string,
  nameOf: (id: string) => string | undefined,
): string {
  const buildings = companyBuildingsHere(company, place);
  const waiting = gameReservesFromMetadata(meta)
    .filter((r) => r.post.kind === "place" && r.post.placeId === place && !company.members[r.id]?.captive)
    .map((r) => {
      const member = company.members[r.id];
      const job = member?.job?.kind ?? "rest";
      const hurt = companyLaidUp(r) ? ", badly hurt, not fighting" : companyReserveHurt(r) ? ", hurt" : "";
      return `${r.name} (${job}${member?.jobStopped && member.jobStopped !== "hurt" ? `, stopped: ${member.jobStopped.replace(/-/g, " ")}` : ""}${hurt})`;
    });
  // A smith's eight copper lay in the stash and came again into the purse when they told of it (Sonnet company playtest,
  // 2026-12-25).
  const working = gameReservesFromMetadata(meta).some(
    (r) =>
      r.post.kind === "place" &&
      r.post.placeId === place &&
      !["rest", undefined].includes(company.members[r.id]?.job?.kind),
  );
  const carts = companyCartsHere(company, place).filter((c) => !c.trip).length;
  const permit = company.permits?.[place];
  return `Company at ${nameOf(place) ?? place}: ${[...buildings.map((b) => `${b.words} (${b.kind}, ${b.how}, ${companyShapeWords(b)}${b.works ? `, building work until day ${b.works.until}` : ""}${b.trade ? `; runs as a ${companyTradeWords(b.trade).toLowerCase()} business${b.tradeName ? ` called "${b.tradeName}"` : ""}, standing ${Math.round(b.standing ?? 30)} of 100 with the town${b.hands ? `, ${b.hands} hired hand${b.hands === 1 ? "" : "s"} serving` : ""}${b.licence ? ", a drink licence" : ""}` : ""}; stations: ${b.stations.join(", ") || "none"}${buildingLayoutWords(b.layout) ? `; rooms the company named: ${buildingLayoutWords(b.layout)}` : ""}${b.upgrades?.defence ? `; ${["locks and shutters", "a watch post", "walls and a gate"][b.upgrades.defence - 1]}` : ""}${b.how === "provided" ? `; it belongs to ${b.by ?? "a group"}, who provides it` : ""}${companyRented(b) ? `; rent ${worldHomeSaid(b.rentPerMonth, company.currency)} a month, which the Engine takes itself, next on day ${b.nextRentDay}: paid until then, so nobody collects or counts out rent in the story, a landlord asked says it is settled, and you name no other day` : ""}${companyTaxed(b) ? `; land tax ${worldHomeSaid(b.tax.perMonth, company.currency)} a month to ${b.tax.townName}, next on day ${b.tax.nextDay}${b.tax.owed ? `, ${worldHomeSaid(b.tax.owed, company.currency)} unpaid: ${b.tax.townName} takes it if the next goes unpaid too` : ""}` : ""})`), ...(carts ? [`${carts} cart${carts === 1 ? "" : "s"}${permit ? `, trading permit through day ${permit.until}` : ", no trading permit"}`] : [])].join("; ")}; shop: ${companyHasShop(company, place) ? "yes" : "no"}; waiting: ${waiting.join(", ") || "nobody"}${waiting.length ? " (they fight beside the party if a fight breaks out here)" : ""}.${working ? " What those with a job earn and make goes into the stash here as the days pass, and the player takes it out there: when the story speaks of it, give it no earn or add tag." : ""}`;
}

/** Reserves who join a fight breaking out at this place: everyone posted here with a card of their own who isn't
 *  away on the road with a cart, held captive or badly hurt (plan item 8). They fight beside the active party, even past its size. */
export function companyFightersAt(meta: Record<string, unknown>, placeId: string | undefined): GameReserve[] {
  if (!placeId) return [];
  const company = companyFromMetadata(meta);
  return gameReservesFromMetadata(meta).filter(
    (r) =>
      !!r.card &&
      r.post.kind === "place" &&
      r.post.placeId === placeId &&
      !company.members[r.id]?.captive &&
      !companyLaidUp(r) &&
      !companyAway(company, r.id),
  );
}

/** After a fight reserves joined: the cards that came back (XP, wounds, the fallen) go onto those reserves, and the
 *  rest stay the party's. `cards` is what the fight handed back for the party and the reserves together. */
export function companySplitFightCards(
  meta: Record<string, unknown>,
  cards: readonly Record<string, unknown>[],
  reserveIds: readonly string[],
): { gameCharacterCards: Record<string, unknown>[]; gameReserves?: GameReserve[] } {
  const reserves = gameReservesFromMetadata(meta);
  const key = (name: unknown) => (typeof name === "string" ? name.trim().normalize("NFKC").toLowerCase() : "");
  const fought = reserves.filter((r) => reserveIds.includes(r.id) && r.card);
  const theirs = new Map(fought.map((r) => [key(r.card!.name), r]));
  const back = new Map<string, Record<string, unknown>>();
  const party = cards.filter((card) => {
    const r = theirs.get(key(card.name));
    if (r) back.set(r.id, card);
    return !r;
  });
  return {
    gameCharacterCards: party,
    ...(back.size ? { gameReserves: reserves.map((r) => (back.has(r.id) ? { ...r, card: back.get(r.id)! } : r)) } : {}),
  };
}
