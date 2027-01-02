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
  shipLifeFromMetadata,
  shipLifeVoyageFactor,
  voyageLine,
  voyageRoll,
  voyageShipAfter,
  voyageDerelict,
  derelictTrapRoll,
  worldWalkFromMetadata,
  worldWalkIsCamp,
  worldWayVehicle,
  VOYAGE_EVENTS,
  type GameLifeSkill,
  type GameShip,
  type VoyageEffect,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import { parseMeta, updateLatestGameStateWithTrackerLocks } from "./game-chat-records.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { loadGameWorld } from "./game-world.service.js";
import { createOverworld } from "./overworld.service.js";
import { gameHomeGatherCoins, gameHomeMoney, gameHomePay, gameHomePlayerName } from "./game-homes.service.js";
import { commitGameInventoryChange, loadGameInventoryItemBook } from "./game-inventory.service.js";
import { addMinutes, createInitialTime, formatGameTime, type GameTime } from "./time.service.js";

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
  /** Aboard a derelict (voyage.ts voyageDerelict): each room searched, by index, and whether the party left it. */
  derelict?: { searched: Record<number, DerelictSearched>; left?: boolean };
}
export type DerelictSearched =
  | { kind: "loot"; money: number; mends: number }
  | { kind: "trap"; passed: boolean; by: string | null }
  | { kind: "empty" };

/** What the Game Master hears of a derelict searched. */
export function derelictLine(walkId: string, ship: GameShip, searched: Record<number, DerelictSearched>): string {
  const hull = shipHullClass(ship.hullClass)!;
  const wreck = voyageDerelict(walkId, hull.line);
  const label = shipHullClass(wreck.hullClass)?.label.toLowerCase() ?? "ship";
  const done = Object.entries(searched);
  const names = done.map(([room]) => wreck.deck.names[Number(room)]).filter(Boolean);
  const loot = done.filter(([, one]) => one.kind === "loot").map(([room]) => wreck.deck.names[Number(room)]);
  const blown = done.filter(([, one]) => one.kind === "trap" && !one.passed);
  const dodged = done.filter(([, one]) => one.kind === "trap" && one.passed);
  const bits = [
    names.length ? `searched ${names.join(", ")}` : "barely looked around",
    loot.length ? `found things of worth in ${loot.join(", ")}` : "found nothing of worth",
    ...(dodged.length ? [`got past ${dodged.length > 1 ? "dangers" : "a danger"} the wreck still held`] : []),
    ...(blown.length
      ? [
          `set off ${blown.length > 1 ? "dangers" : "a danger"} that shook the ${shipCalled(ship)} alongside and rattled the crew`,
        ]
      : []),
  ];
  return `on the voyage the party went aboard a derelict ${label} and ${bits.join("; ")}. Nobody aboard it was alive.`;
}

export const voyageActionSchema = z.discriminatedUnion("action", [
  // look at the walk the party is on: roll what it meets, once
  z.object({ action: z.literal("check") }).strict(),
  z.object({ action: z.literal("choose"), choice: z.string().min(1).max(40) }).strict(),
  // aboard a derelict: a room searched, or off it again
  z.object({ action: z.literal("search"), room: z.number().int().min(0).max(40) }).strict(),
  z.object({ action: z.literal("leave") }).strict(),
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

  /** An outcome applied: money and mending material in the bags, or money out of the purse, loyalty, the ship's hull
   *  and the hours; `line`, when given, goes to the Game Master; `patch` adds to the game's metadata. */
  async function apply(
    chatId: string,
    meta: Record<string, unknown>,
    player: string | null,
    ship: GameShip,
    effect: VoyageEffect,
    line: string | null,
    patch: (current: Record<string, unknown>) => Record<string, unknown>,
  ) {
    const world = await loadGameWorld(db, chatId, meta);
    const money = await gameHomeMoney(db, chatId);
    const dayFood =
      world && money
        ? ((await createOverworld(db).overworldProvisionsPrice(chatId, meta, world)) ?? money.everyday)
        : (money?.everyday ?? null);
    const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
    const companions = hands(meta, player).filter((name) => name.toLowerCase() !== player?.trim().toLowerCase());
    let late: GameTime | null = null;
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
      late = effect.hours && effect.hours > 0 ? addMinutes(time, effect.hours * 60) : null;
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        stacks: next,
        journal,
        value: null,
        metadata: {
          gameShips: ships,
          gameLoyalty: loyalty,
          ...(late ? { gameTime: late } : {}),
          ...patch(current),
          ...(line
            ? { gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60), notable: true } }
            : {}),
        },
      };
    });
    // The header reads the scene's clock: it stood at the arrival's hour on the new day until a reload (playtest N113,
    // 2027-01-02).
    if (late)
      await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { time: formatGameTime(late) });
  }

  /** A room of the derelict searched: what it holds is taken, a danger met by the best hand for it. */
  async function search(chatId: string, room: number) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const { meta, player } = loaded;
    const voyage = held(meta);
    const ship = shipsFromMetadata(meta).find((each) => each.id === voyage?.shipId);
    if (!voyage?.derelict || voyage.derelict.left || !ship)
      return new GameRouteRefusal(409, { error: "The party is not aboard a derelict." });
    if (voyage.derelict.searched[room]) return view(chatId);
    const wreck = voyageDerelict(voyage.walkId, shipHullClass(ship.hullClass)!.line);
    const found = wreck.rooms[room];
    if (!found) return new GameRouteRefusal(404, { error: "No such room." });
    let effect: VoyageEffect = {};
    let kept: DerelictSearched = { kind: "empty" };
    if (found.kind === "loot") {
      effect = { money: found.money, mends: found.mends };
      kept = { kind: "loot", money: found.money ?? 0, mends: found.mends ?? 0 };
    } else if (found.kind === "trap") {
      const by = best(meta, player, found.skill!);
      const { passed } = derelictTrapRoll(voyage.walkId, room, found, by.level);
      // a danger that goes off spooks the crew and jolts the ship moored alongside
      if (!passed) effect = voyageEffectFor({ loyalty: -1, hull: -3 }, ship);
      kept = { kind: "trap", passed, by: by.name };
    }
    await apply(chatId, meta, player, ship, effect, null, (current) => {
      const now = held(current)!;
      return {
        gameVoyage: {
          ...now,
          derelict: { ...now.derelict!, searched: { ...now.derelict!.searched, [room]: kept } },
        } satisfies GameVoyage,
      };
    });
    return view(chatId);
  }

  /** Off the derelict and back aboard: the Game Master hears what the search came to, once. */
  async function leave(chatId: string) {
    const loaded = await load(chatId);
    if (!loaded) return new GameRouteRefusal(404, { error: "Game not found" });
    const voyage = held(loaded.meta);
    const ship = shipsFromMetadata(loaded.meta).find((each) => each.id === voyage?.shipId);
    if (!voyage?.derelict || voyage.derelict.left || !ship)
      return new GameRouteRefusal(409, { error: "The party is not aboard a derelict." });
    const line = derelictLine(voyage.walkId, ship, voyage.derelict.searched);
    await chats.patchMetadata(chatId, (current) => {
      const now = held(current)!;
      const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
      return {
        gameVoyage: { ...now, line, derelict: { ...now.derelict!, left: true } } satisfies GameVoyage,
        gameActsPending: { ...pending, lines: [...pending.lines, line].slice(-60), notable: true },
      };
    });
    return view(chatId);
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
        time: formatGameTime((meta.gameTime as GameTime | undefined) ?? createInitialTime()),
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
          ? {
              chosen: voyage.chosen,
              passed: voyage.passed ?? true,
              by: voyage.by ?? null,
              line: voyage.line ?? "",
              // what it gained or cost, shown with the result (laptop playtest 2027-01-02: results hid their costs)
              effect: (() => {
                const choice = kind.choices.find((each) => each.id === voyage.chosen);
                return (voyage.passed ?? true) ? (choice?.pass ?? {}) : (choice?.fail ?? {});
              })(),
            }
          : {}),
        ...(voyage.derelict
          ? {
              derelict: {
                deck: voyageDerelict(voyage.walkId, line).deck,
                searched: voyage.derelict.searched,
                left: !!voyage.derelict.left,
              },
            }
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
      if (sailed)
        event =
          voyageEventFor(
            walk.id,
            walk.days,
            shipHullClass(ship.hullClass)!.line,
            shipLifeVoyageFactor(shipLifeFromMetadata(meta)),
          )?.id ?? null;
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
      return new GameRouteRefusal(409, { error: "There is no voyage event to answer." });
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
    const board = choice.id === "board";
    await apply(chatId, meta, player, ship, effect, board ? null : line, (current) => ({
      gameVoyage: {
        ...held(current)!,
        chosen: choice.id,
        passed,
        by: by?.name ?? null,
        line: board ? "" : line,
        ...(board ? { derelict: { searched: {} } } : {}),
      } satisfies GameVoyage,
    }));
    return view(chatId);
  }

  async function act(chatId: string, action: VoyageAction) {
    if (action.action === "check") return check(chatId);
    if (action.action === "choose") return choose(chatId, action.choice);
    if (action.action === "search") return search(chatId, action.room);
    if (action.action === "leave") return leave(chatId);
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
