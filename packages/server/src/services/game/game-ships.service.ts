// The company's ships (shared features/ships/ships.ts): what each is and the shape it is in, naming one, and selling one
// at a port it can reach. Buying is the shop's (a ship is a vehicle for sale, supplies.ts worldVehicleShopGoods); the
// record is made from the bag item it is bought as. No model call.
import {
  SHIP_UPGRADE_IDS,
  SHIP_UPGRADES,
  SHIP_UPGRADE_RESEARCH_AHEAD,
  shipDeck,
  shipTopDeck,
  shipLaidOut,
  shipSlotsFree,
  shipUpgradeBuild,
  shipUpgradeName,
  shipUpgradeResearch,
  shipUpgradesResearched,
  type ShipUpgradeId,
  applyGameInventoryOps,
  gameInventoryNameKey,
  SHIP_REPAIR_MINUTES,
  shipMendsItem,
  shipRepairStint,
  shipRepairWork,
  shipYardRepairDays,
  worldHasMagic,
  normalizeGameInventoryStacks,
  rollDieSecurely,
  SHIP_LINE_INFO,
  shipCalled,
  shipHullClass,
  shipLineOf,
  shipMaxHull,
  shipNameClean,
  shipSellDays,
  shipState,
  shipSystemWords,
  shipsFromMetadata,
  shipsSaved,
  shipsSynced,
  worldHomeSaid,
  type GameShip,
  type GameWorld,
  type ShipLine,
  shipSpaceWeather,
  shipWeatherDown,
  shipWeatherWear,
  shipRooms,
  companyHomeShip,
  gameLoyaltyBook,
  shipAnswer,
  shipCrewMood,
  shipMutinyFromMetadata,
  shipRefusers,
  SHIP_ANSWERS,
  SHIP_LIVES,
  shipLifeFromMetadata,
  shipAboard,
  shipTradeCart,
  companyFromMetadata,
  companyStash,
  SHIP_FURNITURE_FOR_SALE,
  buildingPiecePrice,
  shipBelongingPiece,
  shipFurnitureWhyNot,
  shipFurniturePiece,
  SHIP_CHARACTER_MAX,
  shipCharacterOf,
  shipFigureheadKind,
  shipCrewNeed,
  shipEscortWhyNot,
  shipHandsOn,
  shipHireCost,
  shipHireWhyNot,
  SHIP_HANDS_DAYS,
  shipLogFromMetadata,
  shipLogWith,
  shipCargoTaken,
  shipContractOffers,
  shipContractPay,
  shipContractsFromMetadata,
  shipPassengersAboard,
  shipUpgradeBonus,
  worldRoamGrid,
  type ShipContract,
  SHIP_FLAGS,
  shipNotorietyFromMetadata,
  shipNotorietyOn,
  shipRank,
  shipRoleWords,
  shipWantedBand,
  shipWatchesFromMetadata,
  shipWatchOf,
  SHIP_ANSWER_COST,
  type ShipAnswer,
  shipDeckRoomAt,
  buildingLayoutWith,
  BUILDING_ROOM_KEY,
  BUILDING_ROOM_USES,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gameFightOn, gameRosterPlace } from "./game-roster-place.js";
import { loadGameWorld } from "./game-world.service.js";
import { createOverworld, overworldLabour } from "./overworld.service.js";
import { gameHomeGatherCoins, gameHomeMoney, gameHomePay, gameHomePlayerName } from "./game-homes.service.js";
import {
  commitGameInventoryChange,
  loadGameInventoryItemBook,
  passGameInventoryTime,
} from "./game-inventory.service.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import { updateLatestGameStateWithTrackerLocks } from "./game-chat-records.js";
import { addMinutes, createInitialTime, formatGameTime, gameTimeMinutes, type GameTime } from "./time.service.js";

export const shipActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("rename"), shipId: z.string().min(1).max(120), name: z.string().max(200) }).strict(),
  z.object({ action: z.literal("sell"), shipId: z.string().min(1).max(120) }).strict(),
  // half a day's repair work by a party member (Tinkering), with the materials in the bags
  z
    .object({ action: z.literal("repair"), shipId: z.string().min(1).max(120), by: z.string().max(200).optional() })
    .strict(),
  // a shipyard makes it whole at once, for money, at a port it can sail to
  z.object({ action: z.literal("yard"), shipId: z.string().min(1).max(120) }).strict(),
  // research an upgrade once, at a study desk in a settlement (Research)
  z
    .object({ action: z.literal("research"), upgrade: z.enum(SHIP_UPGRADE_IDS), by: z.string().max(200).optional() })
    .strict(),
  // build a researched upgrade into a ship at a port (Tinkering), with the line's materials
  z
    .object({
      action: z.literal("build"),
      shipId: z.string().min(1).max(120),
      upgrade: z.enum(SHIP_UPGRADE_IDS),
      by: z.string().max(200).optional(),
    })
    .strict(),
  // mutiny and discipline (ships/mutiny.ts): the captain answers the crew aboard
  z.object({ action: z.literal("answer"), answer: z.enum(SHIP_ANSWERS) }).strict(),
  // the flag the company sails under (ships/notoriety.ts)
  z.object({ action: z.literal("flag"), flag: z.enum(SHIP_FLAGS), serves: z.string().max(80).optional() }).strict(),
  // trade runs and passengers (ships/contracts.ts): take a port's contract, deliver one at its port, or drop one
  z.object({ action: z.literal("contract"), id: z.string().min(1).max(200) }).strict(),
  z.object({ action: z.literal("deliver"), id: z.string().min(1).max(200) }).strict(),
  z.object({ action: z.literal("drop"), id: z.string().min(1).max(200) }).strict(),
  // build mode aboard, part two: the furniture below deck moved, taken out or bought (ships/interior.ts)
  z
    .object({
      action: z.literal("furnish"),
      shipId: z.string().min(1).max(120),
      furniture: z
        .array(
          z
            .object({
              x: z.number().int().min(0).max(80),
              y: z.number().int().min(0).max(80),
              kind: z.string().max(40),
            })
            .strict(),
        )
        .max(120),
      bought: z.array(z.enum(SHIP_FURNITURE_FOR_SALE)).max(20).optional(),
    })
    .strict(),
  // the ship as a character (ships/character.ts): its figurehead or AI, and its animal
  z
    .object({
      action: z.literal("character"),
      shipId: z.string().min(1).max(120),
      figurehead: z.string().max(SHIP_CHARACTER_MAX).optional(),
      mascot: z.string().max(SHIP_CHARACTER_MAX).optional(),
    })
    .strict(),
  // the watches the crew stand (ships/watches.ts)
  z.object({ action: z.literal("watches"), count: z.union([z.literal(1), z.literal(2), z.literal(3)]) }).strict(),
  // how much of the game is life at sea (ships/life.ts)
  z.object({ action: z.literal("life"), life: z.enum(SHIP_LIVES) }).strict(),
  // the ship handed to the company's trade in lieu of a cart, and taken back (ships/trade.ts)
  z.object({ action: z.literal("trader"), shipId: z.string().min(1).max(120) }).strict(),
  z.object({ action: z.literal("recall"), shipId: z.string().min(1).max(120) }).strict(),
  // hired sailors signed on at a port for 30 days, and a ship sailing with the party as an escort (ships/crew.ts)
  z
    .object({ action: z.literal("hire"), shipId: z.string().min(1).max(120), count: z.number().int().min(0).max(99) })
    .strict(),
  z.object({ action: z.literal("escort"), shipId: z.string().min(1).max(120), on: z.boolean() }).strict(),
  // build mode (building-layout.ts): what a room aboard is used as and called, keyed "f:room" (0 below, 1 the top deck)
  z
    .object({
      action: z.literal("room"),
      shipId: z.string().min(1).max(120),
      room: z.string().regex(BUILDING_ROOM_KEY),
      use: z.enum(BUILDING_ROOM_USES).nullable().optional(),
      name: z.string().max(200).nullable().optional(),
    })
    .strict(),
]);
export type ShipAction = z.infer<typeof shipActionSchema>;

/** The ways of a world its line's ships sail (the ones a ship item opens). */
function shipWaysOf(world: GameWorld, line: ShipLine): Set<string> {
  const means = SHIP_LINE_INFO[line].means;
  return new Set(
    world.kit.travel
      .filter(
        (way) =>
          (way.crosses === "water" || line === "space") &&
          (way.needs ?? []).some((need) => need === means || need === "ship" || need === "starship" || need === "boat"),
      )
      .map((way) => way.id),
  );
}

/** Whether a settlement is a port: a way a ship sails leaves from it. */
export function shipPortAt(world: GameWorld, placeId: string): boolean {
  const ways = shipWaysOf(world, shipLineOf(world.kit));
  return world.world.links.some((link) => (link.from === placeId || link.to === placeId) && ways.has(link.way));
}

/** The other ports a ship sails to from here, with how many days away each is. */
export function shipPortsFrom(world: GameWorld, here: string) {
  const at = world.world.places.find((place) => place.id === here)?.at;
  const perCell = worldRoamGrid(world).perCell;
  return world.world.places
    .filter((place) => place.id !== here && place.at && shipPortAt(world, place.id))
    .map((place) => ({
      id: place.id,
      name: place.name,
      days: at ? Math.max(1, Math.round((Math.hypot(place.at!.x - at.x, place.at!.y - at.y) * perCell) / 2)) : 3,
    }));
}

export function createGameShips(db: DB) {
  const chats = createChatsStorage(db);

  /** The ships in step with the bags, saved when they moved (a ship bought, told or sold since the last look). */
  async function synced(chatId: string, meta: Record<string, unknown>, world: GameWorld | null) {
    const line = shipLineOf(world?.kit);
    const day = Math.floor(((meta.gameTime as GameTime | undefined) ?? createInitialTime()).day ?? 0);
    const saved = shipsSaved(meta);
    const ships = shipsSynced(saved, normalizeGameInventoryStacks(meta.gameInventory), line, day);
    if (JSON.stringify(ships) !== JSON.stringify(saved)) await chats.patchMetadata(chatId, { gameShips: ships });
    return weathered(chatId, meta, ships);
  }

  /** The ships after the space weather they have sat in since the last look (shared ships/space-weather.ts): hull worn
   *  by a debris shower for each hour of it, settled when the company next looks, starts a fight or the weather
   *  changes. The mark is the weather and the game time it was last settled at. */
  async function weathered(chatId: string, meta: Record<string, unknown>, ships: GameShip[]) {
    const weather = shipSpaceWeather(meta);
    const mark = meta.gameShipWeather as { type: string; at: number } | undefined;
    const now = gameTimeMinutes((meta.gameTime as GameTime | undefined) ?? createInitialTime());
    if (!weather) {
      if (mark) await chats.patchMetadata(chatId, { gameShipWeather: null });
      return ships;
    }
    const hours = mark && mark.type === weather.type ? Math.max(0, (now - mark.at) / 60) : 0;
    const worn = ships.map((ship) => shipWeatherWear(ship, weather.effects, hours).ship);
    const changed = worn.some((ship, index) => ship.hull !== ships[index]!.hull);
    if (changed || !mark || mark.type !== weather.type || mark.at !== now)
      await chats.patchMetadata(chatId, {
        gameShipWeather: { type: weather.type, at: now },
        ...(changed ? { gameShips: worn } : {}),
      });
    return worn;
  }

  async function where(chatId: string, meta: Record<string, unknown>, world: GameWorld | null) {
    if (!world) return { port: null as null | { id: string; name: string }, reason: "unavailable" as const };
    if (await gameFightOn(db, chatId, meta)) return { port: null, reason: "combat" as const };
    const place = await gameRosterPlace(db, chatId, meta);
    if (!place.settlement) return { port: null, reason: "elsewhere" as const };
    if (!shipPortAt(world, place.id)) return { port: null, reason: "no-port" as const };
    return { port: { id: place.id, name: place.name }, reason: undefined };
  }

  async function view(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return new GameRouteRefusal(404, { error: "Game not found" });
    const meta = parseMeta(chat.metadata);
    const world = await loadGameWorld(db, chatId, meta);
    const ships = await synced(chatId, meta, world);
    const stacks = normalizeGameInventoryStacks(meta.gameInventory);
    const { port, reason } = await where(chatId, meta, world);
    const researched = shipUpgradesResearched(meta);
    const line = shipLineOf(world?.kit ?? null);
    const money = await gameHomeMoney(db, chatId);
    const dayFood =
      port && world && money
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday)
        : null;
    // the ship that leads (the one a ship fight is fought with) and the party aboard it, for the Sailors block
    const leadId = (
      ships.find((ship) => !ship.trader && !ship.escort && shipState(ship) !== "crippled") ??
      ships.find((ship) => !ship.trader)
    )?.id;
    const partyAboard = crewAboard(meta, await gameHomePlayerName(db, chatId)).length + 1;
    return {
      port,
      ...(reason ? { reason } : {}),
      crewMood: await crewMood(chatId, meta, world, !!port),
      life: shipLifeFromMetadata(meta),
      contracts: await contractsView(chatId, meta, world, ships, port),
      notoriety: (() => {
        const held = shipNotorietyOn(shipNotorietyFromMetadata(meta), dayOf(meta));
        return {
          ...held,
          band: shipWantedBand(held.wanted),
          rank: held.flag === "service" ? shipRank(held) : null,
          navy: shipRoleWords(line, "navy"),
        };
      })(),
      // every upgrade the company can research or has, in the setting's words
      research: SHIP_UPGRADE_IDS.map((id) => ({
        id,
        name: shipUpgradeName(id, line),
        gives: SHIP_UPGRADES[id].gives,
        level: shipUpgradeResearch(id).difficulty,
        known: researched.includes(id),
      })),
      ships: ships.map((ship) => {
        const hull = shipHullClass(ship.hullClass)!;
        const sell = dayFood && money ? Math.max(1, Math.round(shipSellDays(ship) * dayFood)) : null;
        const yardDays = shipYardRepairDays(ship);
        const yard = dayFood && money && yardDays > 0 ? Math.max(1, Math.round(yardDays * dayFood)) : null;
        const mends = shipMendsItem(ship);
        return {
          id: ship.id,
          item: ship.item,
          name: ship.name,
          called: shipCalled(ship),
          // sailing for the company's trade in lieu of a cart (ships/trade.ts): where it lies or is bound
          ...(ship.trader
            ? {
                trader: (() => {
                  const cart = (companyFromMetadata(meta).carts ?? []).find((each) => each.ship?.id === ship.id);
                  const at = world?.world.places.find((place) => place.id === cart?.placeId);
                  return { at: at?.name ?? null, bound: cart?.trip?.toName ?? null };
                })(),
              }
            : {}),
          hullClass: hull.label,
          size: hull.size,
          line: hull.line,
          hull: ship.hull,
          maxHull: shipMaxHull(ship),
          state: shipState(ship),
          down: (ship.down ?? []).map((system) => shipSystemWords(system, hull.line)),
          // what the space weather has out while it lasts (no repair: it comes back when the weather passes)
          weatherDown: shipWeatherDown(ship, shipSpaceWeather(meta)?.effects ?? null).map((system) =>
            shipSystemWords(system, hull.line),
          ),
          ...(shipSpaceWeather(meta) ? { weather: shipSpaceWeather(meta)!.type } : {}),
          mounts: hull.mounts,
          gun: SHIP_LINE_INFO[hull.line].gun,
          crew: hull.crew,
          beds: hull.beds,
          rooms: hull.rooms,
          cargo: hull.cargo,
          slots: hull.slots,
          ...(sell !== null && money ? { sell, sellSaid: worldHomeSaid(sell, money.family) } : {}),
          ...(yard !== null && money ? { yard, yardSaid: worldHomeSaid(yard, money.family) } : {}),
          slotsFree: shipSlotsFree(ship),
          // the deck below and the top deck, walked like a building's rooms (shared ships/interior.ts, topdeck.ts), each
          // room called what the player named it
          deck: shipLaidOut(ship, shipDeck(ship), "room"),
          top: shipLaidOut(ship, shipTopDeck(ship), "top"),
          // every room aboard for build mode's Rooms list: its layout key, the fit-out's name and the player's, its use,
          // and the pieces standing in it
          roomsAboard: [
            { f: 0, deck: shipDeck(ship), prefix: "room" },
            { f: 1, deck: shipTopDeck(ship), prefix: "top" },
          ].map(({ f, deck, prefix }) => ({
            f,
            rooms: shipRooms(ship, deck, prefix).map((room, index) => ({
              key: room.key,
              kind: room.use,
              name: room.fitted,
              label: room.named ? room.name : null,
              use: room.chosen ? room.use : null,
              pieces: [...deck.furniture, ...(deck.fittings ?? [])]
                .filter((piece) => shipDeckRoomAt(deck, piece.x, piece.y) === index)
                .map((piece) => piece.kind),
            })),
          })),
          upgrades: SHIP_UPGRADE_IDS.map((id) => {
            const plan = shipUpgradeBuild(ship, id, researched);
            return {
              id,
              name: shipUpgradeName(id, hull.line),
              gives: SHIP_UPGRADES[id].gives,
              rank: ship.upgrades?.[id] ?? 0,
              max: SHIP_UPGRADES[id].max,
              ...(plan.ok
                ? { materials: plan.materials, hours: Math.round(plan.minutes / 60) }
                : { refused: plan.reason }),
            };
          }),
          character: shipCharacterOf(ship),
          figureheadKind: shipFigureheadKind(hull.line),
          // hired sailors and escort duty (ships/crew.ts)
          crewNeed: shipCrewNeed(ship),
          lead: ship.id === leadId,
          partyAboard: ship.id === leadId ? partyAboard : 0,
          hands: shipHandsOn(ship, dayOf(meta)),
          handsUntil: shipHandsOn(ship, dayOf(meta)) ? (ship.hands?.until ?? null) : null,
          hirePerHand: money && dayFood ? worldHomeSaid(Math.ceil(shipHireCost(1) * dayFood), money.family) : null,
          escort: !!ship.escort,
          escortWhyNot: shipEscortWhyNot(ship, dayOf(meta)),
          log: (shipLogFromMetadata(meta)[ship.id] ?? []).slice(-10),
          mends,
          mendsHeld: stacks
            .filter((stack) => gameInventoryNameKey(stack.name) === gameInventoryNameKey(mends))
            .reduce((sum, stack) => sum + stack.quantity, 0),
        };
      }),
    };
  }

  async function act(chatId: string, action: ShipAction) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return new GameRouteRefusal(404, { error: "Game not found" });
    const meta = parseMeta(chat.metadata);
    const world = await loadGameWorld(db, chatId, meta);
    const ships = await synced(chatId, meta, world);
    if (action.action === "research") return research(chatId, meta, world, action.upgrade, action.by);
    if (action.action === "answer") return answer(chatId, meta, world, action.answer);
    if (action.action === "flag") {
      // changing sides: a crew leaving a service loses its standing; outlaws who turn honest stay wanted a while
      const day = dayOf(meta);
      const was = shipNotorietyOn(shipNotorietyFromMetadata(meta), day);
      const next = {
        ...was,
        flag: action.flag,
        ...(action.flag === "service" ? { serves: action.serves?.trim() || was.serves } : {}),
        standing: action.flag === was.flag ? was.standing : 0,
      };
      if (next.flag !== "service") delete next.serves;
      const pending = (meta.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      const said =
        action.flag === "service"
          ? `entered the service of ${next.serves ?? "the law"}`
          : action.flag === "outlaw"
            ? "raised its own flag as outlaws"
            : "now sails under no flag, as traders";
      await chats.patchMetadata(chatId, {
        gameShipNotoriety: next,
        ...(action.flag !== was.flag
          ? { gameActsPending: { ...pending, lines: [...pending.lines, `the company ${said}`].slice(-60) } }
          : {}),
      });
      return { saved: true, notoriety: next };
    }
    if (action.action === "contract" || action.action === "deliver" || action.action === "drop")
      return contract(chatId, meta, world, ships, action);
    if (action.action === "watches") {
      await chats.patchMetadata(chatId, { gameShipWatches: { count: action.count } });
      return { saved: true, count: action.count };
    }
    if (action.action === "life") {
      await chats.patchMetadata(chatId, { gameShipLife: { life: action.life } });
      return { saved: true, life: action.life };
    }
    const ship = ships.find((each) => each.id === action.shipId);
    if (!ship) return new GameRouteRefusal(404, { error: "The company has no such ship." });
    if (action.action === "trader" || action.action === "recall")
      return trade(chatId, meta, world, ship, action.action);
    if (ship.trader && action.action !== "rename" && action.action !== "character")
      return new GameRouteRefusal(409, {
        error: "This ship is carrying the company's trade. Take the ship back first.",
      });
    if (action.action === "rename") {
      const name = shipNameClean(action.name);
      await chats.patchMetadata(chatId, (current) => ({
        gameShips: shipsFromMetadata(current).map((each) => (each.id === ship.id ? { ...each, name } : each)),
      }));
      return { saved: true, name };
    }
    if (action.action === "furnish") return furnish(chatId, meta, world, ship, action.furniture, action.bought ?? []);
    if (action.action === "hire") return hire(chatId, meta, world, ship, action.count);
    if (action.action === "escort") {
      const why = action.on ? shipEscortWhyNot(ship, dayOf(meta)) : null;
      if (why) return new GameRouteRefusal(409, { error: why });
      const line = action.on
        ? `the ${shipCalled(ship)} now sails with the party as an escort, crewed by hired sailors`
        : `the ${shipCalled(ship)} no longer sails as an escort`;
      await chats.patchMetadata(chatId, (current) => {
        const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? {
          lines: [],
        };
        return {
          gameShips: shipsFromMetadata(current).map((each) =>
            each.id === ship.id ? { ...each, escort: action.on ? true : undefined } : each,
          ),
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) },
        };
      });
      return { saved: true, escort: action.on };
    }
    if (action.action === "character") {
      const character = {
        ...ship.character,
        ...(action.figurehead !== undefined ? { figurehead: action.figurehead.trim() } : {}),
        ...(action.mascot !== undefined ? { mascot: action.mascot.trim() } : {}),
      };
      await chats.patchMetadata(chatId, (current) => ({
        gameShips: shipsFromMetadata(current).map((each) => (each.id === ship.id ? { ...each, character } : each)),
      }));
      return { saved: true, character: shipCharacterOf({ ...ship, character }) };
    }
    if (action.action === "room") {
      let layout = ship.layout;
      await chats.patchMetadata(chatId, (current) => ({
        gameShips: shipsFromMetadata(current).map((each) => {
          if (each.id !== ship.id) return each;
          layout = buildingLayoutWith(each.layout, action.room, { use: action.use, name: action.name });
          return { ...each, layout };
        }),
      }));
      return { saved: true, layout };
    }
    if (action.action === "repair") return repair(chatId, meta, world, ship, action.by);
    const { port, reason } = await where(chatId, meta, world);
    if (action.action === "yard") return yard(chatId, meta, world, ship, port, reason);
    if (action.action === "build") return build(chatId, meta, world, ship, action.upgrade, port, reason, action.by);
    if (!port || !world)
      return new GameRouteRefusal(409, {
        error: reason === "combat" ? "Finish the fight first." : "Sell a ship at a port it can sail to.",
      });
    const money = await gameHomeMoney(db, chatId);
    if (!money) return new GameRouteRefusal(409, { error: "This game has no money to sell a ship for." });
    const dayFood = (await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday;
    const earned = Math.max(1, Math.round(shipSellDays(ship) * dayFood));
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    let refused: string | null = null;
    const line = `sold the ${shipCalled(ship)} in ${port.name} for ${worldHomeSaid(earned, money.family)}`;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [
        { op: "take", name: ship.item, count: 1, as: "sold" },
      ];
      let rest = earned;
      for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
        const count = Math.floor(rest / coin.value);
        if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
        rest -= count * coin.value;
      }
      const outcome = applyGameInventoryOps(stacks, ops, undefined, book ?? undefined, rollDieSecurely);
      if (outcome.results.some((result) => !result.ok)) {
        refused = `The ${shipCalled(ship)} could not be sold.`;
        return { stacks, journal: [], value: null };
      }
      const left: GameShip[] = shipsFromMetadata(current).filter((each) => each.id !== ship.id);
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: gameHomeGatherCoins(outcome.stacks, money),
        journal: outcome.journal,
        value: null,
        metadata: {
          gameShips: left,
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60), notable: true },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return { line, inventory: committed.stacks };
  }

  /** Half a day of repair work on a ship by the party's best hand at Tinkering (or the one asked), with the materials
   *  the bags hold: systems first, then hull. Time passes; the worker learns by it. */
  async function repair(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ship: GameShip,
    by?: string,
  ) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const mends = shipMendsItem(ship);
    const workers = world ? await createOverworld(db).overworldWorkers(chatId, meta) : [];
    if (!workers.length) return new GameRouteRefusal(409, { error: "Nobody in the party can do the work." });
    const crew = { player: await gameHomePlayerName(db, chatId), magic: world ? worldHasMagic(world.kit) : false };
    let refused: string | null = null;
    let line = "";
    let clock: GameTime | null = null;
    let levelUp: { name: string; skill: string; level: number } | null = null;
    const book = await loadGameInventoryItemBook(db, { chatId }, "player");
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const now = shipsFromMetadata(current).find((each) => each.id === ship.id) ?? ship;
      const held = stacks
        .filter((stack) => gameInventoryNameKey(stack.name) === gameInventoryNameKey(mends))
        .reduce((sum, stack) => sum + stack.quantity, 0);
      const labour = overworldLabour(current, workers, shipRepairWork(now), crew, by);
      const minutes = Math.round(SHIP_REPAIR_MINUTES * labour.perks.time);
      const stint = shipRepairStint(now, { level: labour.level, minutes, materials: held });
      if (!stint.mended && !stint.fixed.length) {
        refused =
          stint.stopped === "whole"
            ? `The ${shipCalled(now)} needs no repair.`
            : `Repair needs ${mends}. Buy some in a port first.`;
        return { stacks, journal: [], value: null };
      }
      const outcome = stint.used
        ? applyGameInventoryOps(
            stacks,
            [{ op: "take", name: mends, count: stint.used, as: "used" }],
            undefined,
            book ?? undefined,
            rollDieSecurely,
          )
        : { stacks, journal: [], results: [] };
      if (outcome.results.some((result) => !result.ok)) {
        refused = `Repair needs ${mends}. Buy some in a port first.`;
        return { stacks, journal: [], value: null };
      }
      const hull = shipHullClass(now.hullClass)!;
      const learnt = labour.learn(minutes);
      levelUp = learnt.up;
      line = `${labour.who} worked ${Math.round(minutes / 60)} h on the ${shipCalled(now)}${
        stint.fixed.length
          ? `, got ${stint.fixed.map((each) => shipSystemWords(each, hull.line)).join(" and ")} working again`
          : ""
      }${stint.mended ? `, mended ${stint.mended} hull (now ${stint.ship.hull}/${shipMaxHull(stint.ship)})` : ""}, using ${stint.used} × ${mends}`;
      const time = (current.gameTime as GameTime | undefined) ?? createInitialTime();
      clock = addMinutes(time, minutes);
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: outcome.stacks,
        journal: outcome.journal,
        value: null,
        metadata: {
          ...learnt.metadata,
          gameShips: shipsFromMetadata(current).map((each) => (each.id === now.id ? stint.ship : each)),
          gameTime: clock,
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: { ...pending, lines: [...pending.lines, line, ...learnt.lines].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const time = clock as GameTime | null;
    if (time) {
      await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
      await passGameInventoryTime(db, chatId, SHIP_REPAIR_MINUTES);
    }
    return { line, ...(levelUp ? { levelUp } : {}), inventory: committed.stacks };
  }

  /** Research of an upgrade by the party's best hand at Research (or the one asked), at a study desk in a settlement:
   *  from then on the whole company can build it. Time passes; the researcher learns by it. */
  async function research(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    upgrade: ShipUpgradeId,
    by?: string,
  ) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const place = await gameRosterPlace(db, chatId, meta);
    if (!place.settlement) return new GameRouteRefusal(409, { error: "Research needs a study desk in a settlement." });
    const workers = world ? await createOverworld(db).overworldWorkers(chatId, meta) : [];
    if (!workers.length) return new GameRouteRefusal(409, { error: "Nobody in the party can do the work." });
    const crew = { player: await gameHomePlayerName(db, chatId), magic: world ? worldHasMagic(world.kit) : false };
    const line = shipLineOf(world?.kit ?? null);
    const name = shipUpgradeName(upgrade, line);
    const work = shipUpgradeResearch(upgrade);
    let refused: string | null = null;
    let said = "";
    let clock: GameTime | null = null;
    let minutes = 0;
    let levelUp: { name: string; skill: string; level: number } | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const known = shipUpgradesResearched(current);
      if (known.includes(upgrade)) {
        refused = `The company already knows how to build ${name}.`;
        return { stacks, journal: [], value: null };
      }
      const labour = overworldLabour(current, workers, work, crew, by);
      if (work.difficulty > labour.level + SHIP_UPGRADE_RESEARCH_AHEAD) {
        refused = `${labour.who} can't work out ${name} yet: it needs Research level ${work.difficulty - SHIP_UPGRADE_RESEARCH_AHEAD}.`;
        return { stacks, journal: [], value: null };
      }
      minutes = Math.round(work.minutes * labour.perks.time);
      const learnt = labour.learn(minutes);
      levelUp = learnt.up;
      said = `${labour.who} worked out how to build ${name} for the company's ships at a study desk in ${place.name} (${Math.round((minutes / 60) * 10) / 10} h)`;
      clock = addMinutes((current.gameTime as GameTime | undefined) ?? createInitialTime(), minutes);
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks,
        journal: [],
        value: null,
        metadata: {
          ...learnt.metadata,
          gameShipUpgradesResearched: [...known, upgrade],
          gameTime: clock,
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: { ...pending, lines: [...pending.lines, said, ...learnt.lines].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const time = clock as GameTime | null;
    if (time) {
      await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
      await passGameInventoryTime(db, chatId, minutes);
    }
    return { line: said, ...(levelUp ? { levelUp } : {}) };
  }

  /** Building a researched upgrade into a ship at a port, by the party's best hand at Tinkering (or the one asked),
   *  with the line's materials from the bags. Time passes; the builder learns by it. */
  async function build(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ship: GameShip,
    upgrade: ShipUpgradeId,
    port: { id: string; name: string } | null,
    reason?: string,
    by?: string,
  ) {
    if (!port)
      return new GameRouteRefusal(409, {
        error: reason === "combat" ? "Finish the fight first." : "Upgrades are built at a port the ship can sail to.",
      });
    const workers = world ? await createOverworld(db).overworldWorkers(chatId, meta) : [];
    if (!workers.length) return new GameRouteRefusal(409, { error: "Nobody in the party can do the work." });
    const crew = { player: await gameHomePlayerName(db, chatId), magic: world ? worldHasMagic(world.kit) : false };
    const mends = shipMendsItem(ship);
    const hull = shipHullClass(ship.hullClass)!;
    const name = shipUpgradeName(upgrade, hull.line);
    let refused: string | null = null;
    let said = "";
    let clock: GameTime | null = null;
    let minutes = 0;
    let levelUp: { name: string; skill: string; level: number } | null = null;
    const book = await loadGameInventoryItemBook(db, { chatId }, "player");
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const now = shipsFromMetadata(current).find((each) => each.id === ship.id) ?? ship;
      const plan = shipUpgradeBuild(now, upgrade, shipUpgradesResearched(current));
      if (!plan.ok) {
        refused =
          plan.reason === "not-researched"
            ? `Research ${name} first, at a study desk in a settlement.`
            : plan.reason === "maxed"
              ? `The ${shipCalled(now)} already has all the ${name} it can take.`
              : plan.reason === "no-slot"
                ? `The ${shipCalled(now)} has no room for another upgrade.`
                : `The ${shipCalled(now)} is too small for that.`;
        return { stacks, journal: [], value: null };
      }
      const outcome = applyGameInventoryOps(
        stacks,
        [{ op: "take", name: mends, count: plan.materials, as: "used" }],
        undefined,
        book ?? undefined,
        rollDieSecurely,
      );
      if (outcome.results.some((result) => !result.ok)) {
        refused = `Building ${name} takes ${plan.materials} × ${mends}.`;
        return { stacks, journal: [], value: null };
      }
      const labour = overworldLabour(current, workers, { skill: "tinkering", difficulty: plan.difficulty }, crew, by);
      minutes = Math.round(plan.minutes * labour.perks.time);
      const learnt = labour.learn(minutes);
      levelUp = learnt.up;
      const built: GameShip = { ...now, upgrades: { ...(now.upgrades ?? {}), [upgrade]: plan.rank } };
      // a stronger hull is built whole: the new planking adds to what the ship has now
      if (upgrade === "hull") built.hull = now.hull + (shipMaxHull(built) - shipMaxHull(now));
      said = `${labour.who} built ${name}${plan.rank > 1 ? ` (${plan.rank})` : ""} into the ${shipCalled(now)} in ${port.name} (${Math.round(minutes / 60)} h, ${plan.materials} × ${mends}): ${SHIP_UPGRADES[upgrade].gives}`;
      clock = addMinutes((current.gameTime as GameTime | undefined) ?? createInitialTime(), minutes);
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: outcome.stacks,
        journal: outcome.journal,
        value: null,
        metadata: {
          ...learnt.metadata,
          gameShips: shipsFromMetadata(current).map((each) => (each.id === now.id ? built : each)),
          gameTime: clock,
          gameActCount: Number(current.gameActCount ?? 0) + 1,
          gameActsPending: { ...pending, lines: [...pending.lines, said, ...learnt.lines].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    const time = clock as GameTime | null;
    if (time) {
      await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(time) });
      await passGameInventoryTime(db, chatId, minutes);
    }
    return { line: said, ...(levelUp ? { levelUp } : {}), inventory: committed.stacks };
  }

  /** A shipyard makes the ship whole at once, for money. */
  async function yard(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ship: GameShip,
    port: { id: string; name: string } | null,
    reason?: string,
  ) {
    if (!port || !world)
      return new GameRouteRefusal(409, {
        error: reason === "combat" ? "Finish the fight first." : "Shipyards are in the ports a ship can sail to.",
      });
    const money = await gameHomeMoney(db, chatId);
    if (!money) return new GameRouteRefusal(409, { error: "This game has no money to pay a shipyard with." });
    const days = shipYardRepairDays(ship);
    if (days <= 0) return new GameRouteRefusal(409, { error: `The ${shipCalled(ship)} needs no repair.` });
    const dayFood = (await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday;
    const price = Math.max(1, Math.round(days * dayFood));
    let refused: string | null = null;
    const line = `had the ${shipCalled(ship)} repaired at the shipyard in ${port.name} for ${worldHomeSaid(price, money.family)}`;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const paid = gameHomePay(stacks, money, price);
      if (!paid.ok) {
        refused = `The shipyard asks ${worldHomeSaid(price, money.family)}, and the party can't pay it.`;
        return { stacks, journal: [], value: null };
      }
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: paid.stacks,
        journal: paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
        value: null,
        metadata: {
          gameShips: shipsFromMetadata(current).map((each) => {
            if (each.id !== ship.id) return each;
            const whole: GameShip = { ...each, hull: shipMaxHull(each) };
            delete whole.down;
            return whole;
          }),
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return { line, inventory: committed.stacks };
  }

  /** The furniture below deck as the player arranged it: every piece the ship had or bought now, none new for free. */
  async function furnish(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ship: GameShip,
    furniture: Array<{ x: number; y: number; kind: string }>,
    bought: Array<(typeof SHIP_FURNITURE_FOR_SALE)[number]>,
  ) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const fitted = shipDeck(ship);
    const now = shipLaidOut(ship, fitted, "room");
    const count = (list: readonly { kind: string }[] | readonly string[]) => {
      const out = new Map<string, number>();
      for (const one of list) {
        const kind = typeof one === "string" ? one : one.kind;
        out.set(kind, (out.get(kind) ?? 0) + 1);
      }
      return out;
    };
    const had = count(now.furniture);
    const more = count(bought);
    for (const [kind, n] of count(furniture))
      if (n > (had.get(kind) ?? 0) + (more.get(kind) ?? 0))
        return new GameRouteRefusal(409, { error: `There is no ${kind} to put there. Buy one first.` });
    // only the bought pieces that stand aboard are paid for: one bought and not put down is not bought
    const used = count(furniture);
    bought = bought.filter((kind) => {
      const over = (used.get(kind) ?? 0) - (had.get(kind) ?? 0);
      if (over <= 0) return false;
      used.set(kind, (used.get(kind) ?? 0) - 1);
      return true;
    });
    const why = shipFurnitureWhyNot(fitted, furniture);
    if (why) return new GameRouteRefusal(409, { error: `Can't arrange it like that: ${why}.` });
    let price = 0;
    let money: Awaited<ReturnType<typeof gameHomeMoney>> = null;
    if (bought.length) {
      if (!(await where(chatId, meta, world)).port || !world)
        return new GameRouteRefusal(409, { error: "Furniture can only be bought in a port." });
      money = await gameHomeMoney(db, chatId);
      if (!money) return new GameRouteRefusal(409, { error: "This game has no money to buy furniture with." });
      const dayFood = (await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday;
      price = bought.reduce((sum, kind) => sum + buildingPiecePrice(kind, 1, 1, "plain", dayFood), 0);
    }
    const props = [...furniture.map(shipFurniturePiece), ...now.belongings.map((item) => shipBelongingPiece(item))];
    let refused: string | null = null;
    const line =
      bought.length && money
        ? `bought ${bought.length} piece${bought.length === 1 ? "" : "s"} of furniture for the ${shipCalled(ship)} for ${worldHomeSaid(price, money.family)}`
        : null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      let next = stacks;
      const journal: Array<{ item: string; action: "used"; quantity: number }> = [];
      if (price && money) {
        const paid = gameHomePay(stacks, money, price);
        if (!paid.ok) {
          refused = `The furniture costs ${worldHomeSaid(price, money.family)}, and the party can't pay it.`;
          return { stacks, journal: [], value: null };
        }
        next = paid.stacks;
        for (const each of paid.paid) journal.push({ item: each.name, action: "used", quantity: each.count });
      }
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameShips: shipsFromMetadata(current).map((each) => {
            if (each.id !== ship.id) return each;
            const floors = [...(each.layout?.floors ?? []).filter((floor) => floor.f !== 0), { f: 0, props }];
            return { ...each, layout: { ...(each.layout ?? { rooms: {} }), floors } };
          }),
          ...(line ? { gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) } } : {}),
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return { saved: true, ...(line ? { line } : {}) };
  }

  /** Hired sailors signed on in a port: `count` sailors for the next 30 days, paid now. 0 dismisses them. */
  async function hire(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ship: GameShip,
    count: number,
  ) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const why = shipHireWhyNot(ship, count);
    if (why) return new GameRouteRefusal(409, { error: why });
    const day = dayOf(meta);
    let price = 0;
    let money: Awaited<ReturnType<typeof gameHomeMoney>> = null;
    if (count > 0) {
      if (!(await where(chatId, meta, world)).port || !world)
        return new GameRouteRefusal(409, { error: "Sailors can only be hired in a port. Sail to a port first." });
      money = await gameHomeMoney(db, chatId);
      if (!money) return new GameRouteRefusal(409, { error: "This game has no money to pay sailors with." });
      const dayFood = (await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday;
      price = Math.ceil(shipHireCost(count) * dayFood);
    }
    const line =
      count > 0 && money
        ? `signed on ${count} sailor${count === 1 ? "" : "s"} for the ${shipCalled(ship)} for ${SHIP_HANDS_DAYS} days, paying ${worldHomeSaid(price, money.family)}`
        : `paid off the hired sailors of the ${shipCalled(ship)}`;
    let refused: string | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      let next = stacks;
      const journal: Array<{ item: string; action: "used"; quantity: number }> = [];
      if (price && money) {
        const paid = gameHomePay(stacks, money, price);
        if (!paid.ok) {
          refused = `${count} sailor${count === 1 ? "" : "s"} for ${SHIP_HANDS_DAYS} days cost ${worldHomeSaid(price, money.family)}, and the party can't pay it. Hire fewer sailors.`;
          return { stacks, journal: [], value: null };
        }
        next = paid.stacks;
        for (const each of paid.paid) journal.push({ item: each.name, action: "used", quantity: each.count });
      }
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameShips: shipsFromMetadata(current).map((each) => {
            if (each.id !== ship.id) return each;
            const { hands: _hands, ...rest } = each;
            // an escort without enough sailors stops sailing as one
            const kept = count > 0 ? { ...rest, hands: { count, until: day + SHIP_HANDS_DAYS } } : rest;
            return shipEscortWhyNot(kept, day) ? { ...kept, escort: undefined } : kept;
          }),
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return { saved: true, line };
  }

  const portsFrom = shipPortsFrom;

  /** The ship handed to the company's trade at a port, to sail in lieu of a cart, or taken back where it lies. */
  async function trade(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ship: GameShip,
    what: "trader" | "recall",
  ) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const place = world ? await gameRosterPlace(db, chatId, meta) : null;
    const company = companyFromMetadata(meta);
    const cart = (company.carts ?? []).find((each) => each.ship?.id === ship.id);
    let line: string;
    if (what === "trader") {
      if (ship.trader) return new GameRouteRefusal(409, { error: "This ship already carries the company's trade." });
      const { port } = await where(chatId, meta, world);
      if (!port) return new GameRouteRefusal(409, { error: "A ship can be handed to the trade only in a port." });
      if (shipContractsFromMetadata(meta).length)
        return new GameRouteRefusal(409, { error: "Deliver or drop the contracts aboard first." });
      if (shipState(ship) === "crippled")
        return new GameRouteRefusal(409, { error: "This ship can't sail until it is repaired." });
      company.carts = [
        ...(company.carts ?? []).filter((each) => each.ship?.id !== ship.id),
        shipTradeCart(ship, port.id),
      ];
      line = `handed the ${shipCalled(ship)} to the company's trade in ${port.name}; it carries goods for the company in lieu of a cart`;
    } else {
      if (!ship.trader) return new GameRouteRefusal(409, { error: "This ship already sails with the party." });
      if (cart?.trip)
        return new GameRouteRefusal(409, { error: `This ship is at sea on the way to ${cart.trip.toName}.` });
      if (cart && place?.id !== cart.placeId)
        return new GameRouteRefusal(409, { error: "The party must be where the ship is docked to take it back." });
      company.carts = (company.carts ?? []).filter((each) => each.ship?.id !== ship.id);
      line = `took the ${shipCalled(ship)} back from the company's trade`;
    }
    await chats.patchMetadata(chatId, (current) => {
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      const fresh = companyFromMetadata(current);
      return {
        gameShips: shipsFromMetadata(current).map((each) =>
          each.id === ship.id ? { ...each, trader: what === "trader" ? true : undefined } : each,
        ),
        gameCompany: (() => {
          // the carts as they stand now, with this ship's entry put in or taken out
          const carts = (fresh.carts ?? []).filter((each) => each.ship?.id !== ship.id);
          const mine = (company.carts ?? []).find((each) => each.ship?.id === ship.id);
          const next = { ...fresh, carts: mine ? [...carts, mine] : carts };
          if (mine) companyStash(next, mine.placeId);
          return next;
        })(),
        gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60) },
      };
    });
    return { saved: true, line };
  }

  /** What the company's ship can still take: cargo room and free berths, less what the contracts aboard take. */
  function roomLeft(meta: Record<string, unknown>, ships: readonly GameShip[], crew: number) {
    const ship = companyHomeShip({ ...meta, gameShips: ships });
    if (!ship) return { cargo: 0, berths: 0 };
    const hull = shipHullClass(ship.hullClass)!;
    const bonus = shipUpgradeBonus(ship);
    const held = shipContractsFromMetadata(meta);
    return {
      cargo: Math.max(0, hull.cargo + bonus.cargo - shipCargoTaken(held)),
      berths: Math.max(0, hull.beds + bonus.beds - crew - shipPassengersAboard(held)),
    };
  }

  async function offersHere(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ships: readonly GameShip[],
    port: { id: string; name: string } | null,
  ) {
    const money = await gameHomeMoney(db, chatId);
    if (!port || !world || !money) return [];
    const dayFood = (await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday;
    const crew = crewAboard(meta, await gameHomePlayerName(db, chatId)).length + 1;
    const left = roomLeft(meta, ships, crew);
    const taken = new Set(shipContractsFromMetadata(meta).map((one) => one.id));
    return shipContractOffers({
      here: port,
      ports: portsFrom(world, port.id),
      day: dayOf(meta),
      line: shipLineOf(world.kit),
      cargoRoom: left.cargo,
      berthsFree: left.berths,
      dayFood,
    }).filter((one) => !taken.has(one.id) && (one.kind === "cargo" ? one.size <= left.cargo : one.size <= left.berths));
  }

  async function contractsView(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ships: readonly GameShip[],
    port: { id: string; name: string } | null,
  ) {
    if (!ships.length) return null;
    const money = await gameHomeMoney(db, chatId);
    const said = (pay: number) => (money ? worldHomeSaid(pay, money.family) : String(pay));
    const day = dayOf(meta);
    const shown = ({ trouble: _secret, ...one }: ShipContract) => ({ ...one, paySaid: said(one.pay) });
    return {
      aboard: shipContractsFromMetadata(meta).map((one) => ({
        ...shown(one),
        here: port?.id === one.to,
        late: day > one.due,
        nowSaid: said(shipContractPay(one, day)),
      })),
      offers: (await offersHere(chatId, meta, world, ships, port)).map(shown),
    };
  }

  async function contract(
    chatId: string,
    meta: Record<string, unknown>,
    world: GameWorld | null,
    ships: readonly GameShip[],
    action: { action: "contract" | "deliver" | "drop"; id: string },
  ) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const { port } = await where(chatId, meta, world);
    const held = shipContractsFromMetadata(meta);
    const pending = (meta.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
    const told = (line: string) => ({ ...pending, lines: [...pending.lines, line].slice(-60) });
    const what = (one: ShipContract) =>
      one.kind === "cargo"
        ? `${one.size} loads of ${one.goods ?? "cargo"}`
        : `${one.size} passenger${one.size === 1 ? "" : "s"}`;
    if (action.action === "contract") {
      const offer = (await offersHere(chatId, meta, world, ships, port)).find((one) => one.id === action.id);
      if (!offer) return new GameRouteRefusal(409, { error: "That contract is no longer offered here." });
      const line = `took on ${what(offer)} at ${offer.fromName} for ${offer.toName}, due by day ${offer.due}`;
      await chats.patchMetadata(chatId, { gameShipContracts: [...held, offer], gameActsPending: told(line) });
      return { line };
    }
    const one = held.find((each) => each.id === action.id);
    if (!one) return new GameRouteRefusal(404, { error: "There is no such contract aboard." });
    const rest = held.filter((each) => each.id !== one.id);
    if (action.action === "drop") {
      const line = `broke the contract to carry ${what(one)} to ${one.toName}`;
      await chats.patchMetadata(chatId, { gameShipContracts: rest, gameActsPending: told(line) });
      return { line };
    }
    if (port?.id !== one.to) return new GameRouteRefusal(409, { error: `Deliver this contract at ${one.toName}.` });
    const money = await gameHomeMoney(db, chatId);
    if (!money) return new GameRouteRefusal(409, { error: "This game has no money to be paid in." });
    const earned = shipContractPay(one, dayOf(meta));
    const line = `delivered ${what(one)} to ${one.toName} and was paid ${worldHomeSaid(earned, money.family)}${earned < one.pay ? ", half the price, for being late" : ""}`;
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
      let left = earned;
      for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
        const count = Math.floor(left / coin.value);
        if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
        left -= count * coin.value;
      }
      const outcome = applyGameInventoryOps(stacks, ops, undefined, book ?? undefined, rollDieSecurely);
      const before = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: gameHomeGatherCoins(outcome.stacks, money),
        journal: outcome.journal,
        value: null,
        metadata: {
          gameShipContracts: shipContractsFromMetadata(current).filter((each) => each.id !== one.id),
          ...(companyHomeShip(current)
            ? {
                gameShipLog: shipLogWith(
                  shipLogFromMetadata(current),
                  companyHomeShip(current)!.id,
                  dayOf(current),
                  line.charAt(0).toUpperCase() + line.slice(1),
                ),
              }
            : {}),
          gameActsPending: { ...before, lines: [...before.lines, line].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    return { line, inventory: committed.stacks };
  }

  /** The crew living aboard (everyone in the company not posted to a place), when the company has a ship. */
  // the companions on board (lodgings.ts shipAboard): the party and as many of the camp as the ship sleeps
  const crewAboard = (meta: Record<string, unknown>, player: string | null) =>
    shipAboard(meta, player).filter((name) => name !== player?.trim());
  const dayOf = (meta: Record<string, unknown>) =>
    Math.floor(((meta.gameTime as GameTime | undefined) ?? createInitialTime()).day ?? 0);

  /** The crew's mood for the Ships tab: how they stand, who leads the grumbling, and what the captain can answer. */
  async function crewMood(chatId: string, meta: Record<string, unknown>, world: GameWorld | null, port: boolean) {
    const crew = crewAboard(meta, await gameHomePlayerName(db, chatId));
    if (!crew.length) return null;
    const held = shipMutinyFromMetadata(meta);
    const book = gameLoyaltyBook(meta);
    const mood = shipCrewMood(book, crew);
    const money = await gameHomeMoney(db, chatId);
    const dayFood =
      world && money
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday)
        : null;
    const day = dayOf(meta);
    const watches = shipWatchesFromMetadata(meta);
    return {
      watches: watches.count,
      // who stands which watch, in turn down the crew
      watch: Object.fromEntries(crew.map((name) => [name, shipWatchOf(watches, crew, name)])),
      mood: held.mood,
      mean: mood.mean,
      ringleader: mood.ringleader,
      refusing: [...shipRefusers(meta, book, crew, day)],
      answered: held.answered === day,
      answers: SHIP_ANSWERS.map((id) => {
        const cost = SHIP_ANSWER_COST[id];
        const price = cost.food && dayFood && money ? Math.max(1, Math.round(cost.food * dayFood * crew.length)) : 0;
        return {
          id,
          ...(price && money ? { price: worldHomeSaid(price, money.family) } : {}),
          ...(cost.port && !port ? { refused: "port" as const } : {}),
        };
      }),
    };
  }

  async function answer(chatId: string, meta: Record<string, unknown>, world: GameWorld | null, answered: ShipAnswer) {
    if (await gameFightOn(db, chatId, meta)) return new GameRouteRefusal(409, { error: "Finish the fight first." });
    const player = await gameHomePlayerName(db, chatId);
    const crew = crewAboard(meta, player);
    if (!crew.length) return new GameRouteRefusal(409, { error: "Nobody lives aboard the company's ship." });
    const day = dayOf(meta);
    const held = shipMutinyFromMetadata(meta);
    if (held.answered === day) return new GameRouteRefusal(409, { error: "You have already answered the crew today." });
    const cost = SHIP_ANSWER_COST[answered];
    if (cost.port && !(await where(chatId, meta, world)).port)
      return new GameRouteRefusal(409, { error: "Shore leave needs a port." });
    const money = cost.food ? await gameHomeMoney(db, chatId) : null;
    if (cost.food && !money) return new GameRouteRefusal(409, { error: "This game has no money to pay for that." });
    const dayFood =
      money && world
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday)
        : 0;
    const price = money ? Math.max(1, Math.round(cost.food * dayFood * crew.length)) : 0;
    const roll =
      ([...`${chatId}:${day}`].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7) % 1000) / 1000;
    const navy = /\b(navy|naval|admiralty|patrol|coast ?guard|fleet)\b/i.test(
      JSON.stringify((meta.gameSetupConfig as Record<string, unknown> | undefined) ?? {}),
    );
    const done = shipAnswer(held, gameLoyaltyBook(meta), crew, answered, day, { roll, navy });
    let refused: string | null = null;
    const committed = await commitGameInventoryChange(db, chatId, (stacks, current) => {
      let next = stacks;
      const journal: Array<{ item: string; action: "used"; quantity: number }> = [];
      if (price && money) {
        const paid = gameHomePay(stacks, money, price);
        if (!paid.ok) {
          refused = `That costs ${worldHomeSaid(price, money.family)}, and the party can't pay it.`;
          return { stacks, journal: [], value: null };
        }
        next = paid.stacks;
        for (const each of paid.paid) journal.push({ item: each.name, action: "used", quantity: each.count });
      }
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameLoyalty: done.book,
          gameShipMutiny: done.held,
          ...(companyHomeShip(current) && (answered === "brig" || answered === "punish" || answered === "leave")
            ? {
                gameShipLog: shipLogWith(
                  shipLogFromMetadata(current),
                  companyHomeShip(current)!.id,
                  day,
                  `The captain ${done.line}.`,
                ),
              }
            : {}),
          gameActsPending: { ...pending, lines: [...pending.lines, done.line].slice(-60) },
        },
      };
    });
    if (!committed) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (refused) return new GameRouteRefusal(409, { error: refused });
    return { line: done.line, worked: done.worked, mood: done.held.mood };
  }

  return { view, act };
}
