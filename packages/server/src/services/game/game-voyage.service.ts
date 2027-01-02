// Voyage events (shared ships/voyage.ts): a crossing the party makes in the company's own ship may meet something on
// the way. Looked at once per walk, seeded by it; the player picks what to do, the best hand aboard rolls, the outcome
// is applied here (hull, money, mending material, loyalty, hours) and the Game Master hears it once, with the walk's
// own telling. No model call.
import {
  applyGameInventoryOps,
  companyHomeShip,
  companyLodgings,
  gameLifeSkillBook,
  gameLifeSkillLevel,
  gameLifeSkillsOf,
  gameLoyaltyBook,
  gameLoyaltyMove,
  rollDieSecurely,
  shipCalled,
  shipHullClass,
  shipMaxHull,
  shipMeansNames,
  shipMendsItem,
  shipState,
  shipsFromMetadata,
  shipVoyageEra,
  voyageEffectFor,
  voyageEventFor,
  voyageLine,
  voyageRoll,
  voyageShipAfter,
  worldWalkFromMetadata,
  worldWalkIsCamp,
  worldWayVehicle,
  VOYAGE_EVENTS,
  type GameLifeSkill,
  type VoyageEffect,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { loadGameWorld } from "./game-world.service.js";
import { createOverworld } from "./overworld.service.js";
import { gameHomeGatherCoins, gameHomeMoney, gameHomePay, gameHomePlayerName } from "./game-homes.service.js";
import { commitGameInventoryChange, loadGameInventoryItemBook } from "./game-inventory.service.js";
import { addMinutes, createInitialTime, type GameTime } from "./time.service.js";

/** Kept in the game's metadata as `gameVoyage`: the walk last looked at, what it met, and what came of it. */
export interface GameVoyage {
  walkId: string;
  event: string | null;
  shipId?: string;
  chosen?: string;
  passed?: boolean;
  by?: string | null;
  line?: string;
  closed?: boolean;
}

export const voyageActionSchema = z.discriminatedUnion("action", [
  // look at the walk the party is on: roll what it meets, once
  z.object({ action: z.literal("check") }).strict(),
  z.object({ action: z.literal("choose"), choice: z.string().min(1).max(40) }).strict(),
  // the outcome read: the card closes
  z.object({ action: z.literal("close") }).strict(),
]);
export type VoyageAction = z.infer<typeof voyageActionSchema>;

const held = (meta: Record<string, unknown>): GameVoyage | null => {
  const kept = meta.gameVoyage as GameVoyage | undefined;
  return kept && typeof kept.walkId === "string" ? kept : null;
};

export function createGameVoyage(db: DB) {
  const chats = createChatsStorage(db);

  async function load(chatId: string) {
    const chat = await chats.getById(chatId);
    if (!chat || chat.mode !== "game") return null;
    return { meta: parseMeta(chat.metadata), player: await gameHomePlayerName(db, chatId) };
  }

  /** Who is aboard and the best of them at each skill: the party and the hands in camp. */
  function hands(meta: Record<string, unknown>, player: string | null) {
    const lodging = companyLodgings(meta, player).find((each) => each.id.startsWith("ship:"));
    return lodging?.people ?? [];
  }
  function best(meta: Record<string, unknown>, player: string | null, skill: GameLifeSkill) {
    const book = gameLifeSkillBook(meta);
    let top: { name: string | null; level: number } = { name: null, level: 0 };
    for (const name of hands(meta, player)) {
      const level = gameLifeSkillLevel(gameLifeSkillsOf(book, name)[skill]);
      if (level > top.level || top.name === null) top = { name, level };
    }
    return top;
  }

  async function view(chatId: string) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const { meta, player } = loaded;
    const voyage = held(meta);
    const walk = worldWalkFromMetadata(meta);
    if (!voyage || voyage.closed || !voyage.event || voyage.walkId !== walk?.id) return { voyage: null };
    const kind = VOYAGE_EVENTS.find((each) => each.id === voyage.event);
    const ship = shipsFromMetadata(meta).find((each) => each.id === voyage.shipId);
    if (!kind || !ship) return { voyage: null };
    const line = shipHullClass(ship.hullClass)!.line;
    return {
      voyage: {
        walkId: voyage.walkId,
        event: kind.id,
        era: shipVoyageEra(line),
        ship: shipCalled(ship),
        choices: kind.choices.map((choice) => {
          const by = choice.skill ? best(meta, player, choice.skill) : null;
          return {
            id: choice.id,
            ...(choice.skill ? { skill: choice.skill, by: by?.name ?? null, level: by?.level ?? 0 } : {}),
            ...(choice.skill ? { need: 5 + (choice.difficulty ?? 0) } : {}),
          };
        }),
        ...(voyage.chosen
          ? { chosen: voyage.chosen, passed: voyage.passed ?? true, by: voyage.by ?? null, line: voyage.line ?? "" }
          : {}),
      },
    };
  }

  async function check(chatId: string) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const { meta } = loaded;
    const walk = worldWalkFromMetadata(meta);
    if (!walk || worldWalkIsCamp(walk) || walk.days <= 0) return view(chatId);
    if (held(meta)?.walkId === walk.id) return view(chatId);
    const ship = companyHomeShip(meta);
    const world = await loadGameWorld(db, chatId, meta);
    let event: string | null = null;
    // the setting's ways: the world's kit, or the game's own when no world is built from it
    const kit = world?.kit ?? (meta.gameWorldKit as Parameters<typeof worldWayVehicle>[0] | undefined);
    if (ship && kit?.travel && shipState(ship) !== "crippled") {
      // a crossing the ship made: one of the walk's ways is one the company's ship opens
      const names = shipMeansNames([ship]);
      const sailed = walk.ways.some((way) => worldWayVehicle(kit, way, names));
      if (sailed) event = voyageEventFor(walk.id, walk.days, shipHullClass(ship.hullClass)!.line)?.id ?? null;
    }
    await chats.patchMetadata(chatId, (fresh) => {
      // another look got there first
      if (held(fresh)?.walkId === walk.id) return {};
      return { gameVoyage: { walkId: walk.id, event, ...(ship ? { shipId: ship.id } : {}) } satisfies GameVoyage };
    });
    return view(chatId);
  }

  async function choose(chatId: string, choiceId: string) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const { meta, player } = loaded;
    const voyage = held(meta);
    const walk = worldWalkFromMetadata(meta);
    if (!voyage?.event || voyage.walkId !== walk?.id || voyage.closed)
      return new GameRouteRefusal(409, { error: "Nothing waits on the voyage." });
    if (voyage.chosen) return new GameRouteRefusal(409, { error: "That was already decided." });
    const kind = VOYAGE_EVENTS.find((each) => each.id === voyage.event)!;
    const choice = kind.choices.find((each) => each.id === choiceId);
    const ship = shipsFromMetadata(meta).find((each) => each.id === voyage.shipId);
    if (!choice || !ship) return new GameRouteRefusal(404, { error: "No such choice." });
    const by = choice.skill ? best(meta, player, choice.skill) : null;
    const { passed } = voyageRoll(voyage.walkId, choice, by?.level ?? 0);
    const effect: VoyageEffect = voyageEffectFor(passed ? choice.pass : (choice.fail ?? {}), ship);
    const hull = shipHullClass(ship.hullClass)!;
    const line = voyageLine(kind, choice, passed, hull.line, by?.name ?? null, shipCalled(ship));
    const world = await loadGameWorld(db, chatId, meta);
    const money = await gameHomeMoney(db, chatId);
    const dayFood =
      world && money
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday)
        : null;
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    const companions = hands(meta, player).filter((name) => name.toLowerCase() !== player?.trim().toLowerCase());
    await commitGameInventoryChange(db, chatId, (stacks, current) => {
      let next = stacks;
      const journal: Array<{ item: string; action: "used"; quantity: number }> = [];
      const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
      if (effect.mends) ops.push({ op: "add", name: shipMendsItem(ship), count: effect.mends, log: true });
      if (effect.money && effect.money > 0 && money && dayFood) {
        const smallest = [...money.family].sort((a, b) => a.value - b.value)[0];
        if (smallest)
          ops.push({
            op: "add",
            name: smallest.name,
            count: Math.max(1, Math.round((effect.money * dayFood) / smallest.value)),
            log: true,
          });
      }
      if (ops.length) {
        const added = applyGameInventoryOps(next, ops, undefined, book ?? undefined, rollDieSecurely);
        if (added.results.every((result) => result.ok))
          next = money ? gameHomeGatherCoins(added.stacks, money) : added.stacks;
      }
      if (effect.money && effect.money < 0 && money && dayFood) {
        // what it costs, as far as the purse goes
        const paid = gameHomePay(next, money, Math.round(-effect.money * dayFood));
        if (paid.ok) {
          next = paid.stacks;
          for (const each of paid.paid) journal.push({ item: each.name, action: "used", quantity: each.count });
        }
      }
      let loyalty = gameLoyaltyBook(current);
      if (effect.loyalty) for (const name of companions) loyalty = gameLoyaltyMove(loyalty, name, effect.loyalty).book;
      const ships = shipsFromMetadata(current).map((each) =>
        each.id === ship.id ? voyageShipAfter(each, effect, shipMaxHull(each)) : each,
      );
      const time = (current.gameTime as GameTime | undefined) ?? createInitialTime();
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameShips: ships,
          gameLoyalty: loyalty,
          ...(effect.hours && effect.hours > 0 ? { gameTime: addMinutes(time, effect.hours * 60) } : {}),
          gameVoyage: { ...voyage, chosen: choice.id, passed, by: by?.name ?? null, line } satisfies GameVoyage,
          gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60), notable: true },
        },
      };
    });
    return view(chatId);
  }

  async function act(chatId: string, action: VoyageAction) {
    if (action.action === "check") return check(chatId);
    if (action.action === "choose") return choose(chatId, action.choice);
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    await chats.patchMetadata(chatId, (fresh) => {
      const voyage = held(fresh);
      return voyage ? { gameVoyage: { ...voyage, closed: true } } : {};
    });
    return { voyage: null };
  }

  return { view, act };
}
