// The company's ships (shared features/ships/ships.ts): what each is and the shape it is in, naming one, and selling one
// at a port it can reach. Buying is the shop's (a ship is a vehicle for sale, supplies.ts worldVehicleShopGoods); the
// record is made from the bag item it is bought as. No model call.
import {
  applyGameInventoryOps,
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
  shipsSynced,
  worldHomeSaid,
  type GameShip,
  type GameWorld,
  type ShipLine,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { gameHomeGatherCoins, gameHomeMoney } from "./game-homes.service.js";
import { commitGameInventoryChange, loadGameInventoryItemBook } from "./game-inventory.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { gameFightOn, gameRosterPlace } from "./game-roster-place.js";
import { loadGameWorld } from "./game-world.service.js";
import { createOverworld } from "./overworld.service.js";
import { createInitialTime, type GameTime } from "./time.service.js";

export const shipActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("rename"), shipId: z.string().min(1).max(120), name: z.string().max(200) }).strict(),
  z.object({ action: z.literal("sell"), shipId: z.string().min(1).max(120) }).strict(),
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

export function createGameShips(db: DB) {
  const chats = createChatsStorage(db);

  /** The ships in step with the bags, saved when they moved (a ship bought, told or sold since the last look). */
  async function synced(chatId: string, meta: Record<string, unknown>, world: GameWorld | null) {
    const line = shipLineOf(world?.kit);
    const day = Math.floor(((meta.gameTime as GameTime | undefined) ?? createInitialTime()).day ?? 0);
    const saved = shipsFromMetadata(meta);
    const ships = shipsSynced(saved, normalizeGameInventoryStacks(meta.gameInventory), line, day);
    if (JSON.stringify(ships) !== JSON.stringify(saved)) await chats.patchMetadata(chatId, { gameShips: ships });
    return ships;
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
    const { port, reason } = await where(chatId, meta, world);
    const money = await gameHomeMoney(db, chatId);
    const dayFood =
      port && world && money
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday)
        : null;
    return {
      port,
      ...(reason ? { reason } : {}),
      ships: ships.map((ship) => {
        const hull = shipHullClass(ship.hullClass)!;
        const sell = dayFood && money ? Math.max(1, Math.round(shipSellDays(ship) * dayFood)) : null;
        return {
          id: ship.id,
          item: ship.item,
          name: ship.name,
          called: shipCalled(ship),
          hullClass: hull.label,
          size: hull.size,
          line: hull.line,
          hull: ship.hull,
          maxHull: shipMaxHull(ship),
          state: shipState(ship),
          down: (ship.down ?? []).map((system) => shipSystemWords(system, hull.line)),
          mounts: hull.mounts,
          gun: SHIP_LINE_INFO[hull.line].gun,
          crew: hull.crew,
          beds: hull.beds,
          rooms: hull.rooms,
          cargo: hull.cargo,
          slots: hull.slots,
          ...(sell !== null && money ? { sell, sellSaid: worldHomeSaid(sell, money.family) } : {}),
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
    const ship = ships.find((each) => each.id === action.shipId);
    if (!ship) return new GameRouteRefusal(404, { error: "The company has no such ship." });
    if (action.action === "rename") {
      const name = shipNameClean(action.name);
      await chats.patchMetadata(chatId, (current) => ({
        gameShips: shipsFromMetadata(current).map((each) => (each.id === ship.id ? { ...each, name } : each)),
      }));
      return { saved: true, name };
    }
    const { port, reason } = await where(chatId, meta, world);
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

  return { view, act };
}
