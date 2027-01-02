// ──────────────────────────────────────────────
// Damage the Game Master tells to the company's ship outside a ship fight (shared ships/told.ts), settled as the reply
// is written: the hull and systems change, and a line goes to the journal. A regenerated reply first puts the ships
// back as they were before the reply it replaces, so a retold mine never strikes twice.
// ──────────────────────────────────────────────
import {
  shipAfterToldDamage,
  shipCalled,
  shipsFromMetadata,
  shipToldDamage,
  type GameShip,
  type ShipSystem,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { readMetadata } from "./game-inventory.service.js";

type Before = Record<string, { hull: number; down?: ShipSystem[] }>;

export async function settleShipToldInTurn(db: DB, chatId: string, content: string, retells: string | null) {
  const chats = createChatsStorage(db);
  // only games with a ship are touched
  if (!shipsFromMetadata(readMetadata((await chats.getById(chatId))?.metadata)).length) return;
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
