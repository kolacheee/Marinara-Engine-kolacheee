// ──────────────────────────────────────────────
// Damage the Game Master tells to the company's ship outside a ship fight (shared ships/told.ts), settled as the reply
// is written: the hull and systems change, and a line goes to the journal. A regenerated reply first puts the ships
// back as they were before the reply it replaces, so a retold mine never strikes twice.
// ──────────────────────────────────────────────
import {
  createInventoryTagRegex,
  parseInventoryTagBody,
  shipHullFromName,
  shipLineOf,
  shipOfHullMeter,
  applyGameInventoryOps,
  gameShipFightFromMetadata,
  rollDieSecurely,
  shipHullClass,
  shipMaxHull,
  shipPrizeTold,
  shipAfterToldDamage,
  shipCalled,
  shipsFromMetadata,
  shipToldDamage,
  type GameShip,
  type ShipSystem,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { commitGameInventoryChange, loadGameInventoryItemBook, readMetadata } from "./game-inventory.service.js";

type Before = Record<string, { hull: number; down?: ShipSystem[] }>;

export async function settleShipToldInTurn(db: DB, chatId: string, content: string, retells: string | null) {
  const chats = createChatsStorage(db);
  // only games with a ship are touched
  const meta = readMetadata((await chats.getById(chatId))?.metadata);
  if (!shipsFromMetadata(meta).length) {
    await shipOfTheStory(db, chatId, content, meta);
    return;
  }
  await prizeAfterBoarding(db, chatId, content, meta);
  await chats.patchMetadata(chatId, (current) => {
    let ships = shipsFromMetadata(current);
    if (!ships.length) return {};
    const held = current.gameShipTold as { before?: Before } | undefined;
    // a retelling: the ships as they stood before the reply it replaces
    if (retells && held?.before)
      ships = ships.map((ship) => {
        const was = held.before![ship.id];
        if (!was) return ship;
        const { down: _down, ...rest } = ship;
        return { ...rest, hull: was.hull, ...(was.down?.length ? { down: was.down } : {}) } as GameShip;
      });
    const before: Before = Object.fromEntries(
      ships.map((ship) => [ship.id, { hull: ship.hull, ...(ship.down?.length ? { down: ship.down } : {}) }]),
    );
    const damage = shipToldDamage(content, ships);
    const lines: string[] = [];
    for (const one of damage) {
      const at = ships.findIndex((ship) => ship.id === one.shipId);
      if (at < 0) continue;
      const after = shipAfterToldDamage(ships[at]!, one);
      ships = ships.map((ship, n) => (n === at ? after : ship));
      lines.push(
        one.hit === "wrecked"
          ? `the ${shipCalled(after)} was crippled and goes nowhere until it is repaired`
          : `the ${shipCalled(after)} took ${one.hit} damage (hull ${after.hull})${one.down.length ? `, with its ${one.down.join(", ")} out` : ""}`,
      );
    }
    const changed = JSON.stringify(ships) !== JSON.stringify(shipsFromMetadata(current));
    const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
    return {
      gameShipTold: { before },
      ...(changed ? { gameShips: ships } : {}),
      ...(lines.length ? { gameActsPending: { ...pending, lines: [...pending.lines, ...lines].slice(-60) } } : {}),
    };
  });
}

/** The ship a game's own hull meter is for goes into the bags when the Game Master left it out: without it the party
 *  owned a tug on paper and had no route to anywhere. Once a game, so a ship lost later stays lost. */
async function shipOfTheStory(db: DB, chatId: string, content: string, meta: Record<string, unknown>) {
  if (meta.gameStoryShipGiven || !meta.gameWorldKit || Array.isArray(meta.gameShips)) return;
  const line = shipLineOf(meta.gameWorldKit as Parameters<typeof shipLineOf>[0]);
  const ship = shipOfHullMeter(meta, line);
  if (!ship) return;
  // the reply may put it there itself; its tags are carried out later
  const told = [...content.matchAll(createInventoryTagRegex())].some((match) => {
    const tag = parseInventoryTagBody(match[1] ?? "");
    return tag?.action === "add" && tag.items.some((name) => shipHullFromName(name, line));
  });
  const book = told ? null : await loadGameInventoryItemBook(db, { chatId }, "game-master");
  await commitGameInventoryChange(db, chatId, (stacks, current) => {
    const keep = { stacks, journal: [], value: null, metadata: { gameStoryShipGiven: true } };
    if (told || current.gameStoryShipGiven) return keep;
    const added = applyGameInventoryOps(
      stacks,
      [{ op: "add", name: ship, count: 1, log: true }],
      undefined,
      book ?? undefined,
      rollDieSecurely,
    );
    return added.results.every((result) => result.ok) ? { ...keep, stacks: added.stacks } : keep;
  });
}

/** The ship the party boarded joins the company as a battered prize once the story tells the deck fight won. */
async function prizeAfterBoarding(db: DB, chatId: string, content: string, meta: Record<string, unknown>) {
  const held = gameShipFightFromMetadata(meta);
  const outcome = held?.fight.outcome;
  if (!held || held.prized || outcome?.kind !== "boarding" || outcome.by !== "party") return;
  const foe = held.fight.ships.find((ship) => ship.id === outcome.ship);
  if (!foe || !shipPrizeTold(content, foe.name)) return;
  const hull = shipHullClass(foe.hullClass);
  if (!hull) return;
  const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
  await commitGameInventoryChange(db, chatId, (stacks, current) => {
    const fresh = gameShipFightFromMetadata(current);
    if (!fresh || fresh.prized) return { stacks, journal: [], value: null };
    const added = applyGameInventoryOps(
      stacks,
      [{ op: "add", name: hull.label, count: 1, log: true }],
      undefined,
      book ?? undefined,
      rollDieSecurely,
    );
    if (!added.results.every((result) => result.ok)) return { stacks, journal: [], value: null };
    const prize: GameShip = {
      id: `prize-${held.anchor.slice(-6)}-${foe.id}`,
      item: hull.label,
      name: "",
      hullClass: hull.id,
      hull: Math.max(1, Math.min(foe.hull, Math.round(shipMaxHull({ hullClass: hull.id }) * 0.5))),
      ...(foe.down.length ? { down: [...foe.down] } : {}),
    };
    const pending = (current.gameActsPending as { lines: string[]; notable?: boolean } | undefined) ?? { lines: [] };
    return {
      stacks: added.stacks,
      journal: [],
      value: null,
      metadata: {
        gameShips: [...shipsFromMetadata(current).filter((ship) => ship.id !== prize.id), prize],
        gameShipFight: { ...fresh, prized: true },
        gameActsPending: {
          ...pending,
          lines: [
            ...pending.lines,
            `took the ${foe.name} as a prize after the fight on its deck (a ${hull.label}, battered)`,
          ].slice(-60),
          notable: true,
        },
      },
    };
  });
}
