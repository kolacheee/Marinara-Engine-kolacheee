// A ship can carry the company's trade in lieu of a cart (the owner 2027-01-02): handed to the trader at a port, it
// stands in the company's carts with a hold and berths by its size, sails only to other ports, and needs beds only for
// those who sail in it. While it sails for the trader the party can't travel in it; taken back where it lies, it is the
// party's again. Pure; numbers are mine, to be tuned in play.
import type { CompanyCart } from "../game-company.js";
import { shipSleepSpace } from "./berths.js";
import { shipHullClass, type GameShip } from "./ships.js";

/** A cart's hold in stacks (game-company.ts COMPANY_CART_CAPACITY): a ship's is two to five carts' by its size. */
const CART_HOLD = 12;

/** The cart entry a ship makes in the company's carts when it is handed to the trader at a port. */
export function shipTradeCart(ship: GameShip, placeId: string): CompanyCart {
  const size = shipHullClass(ship.hullClass)?.size ?? 1;
  const beds = shipSleepSpace(ship).rooms.reduce((sum, room) => sum + room.beds, 0);
  return {
    id: `ship-${ship.id}`,
    words: ship.name || ship.item,
    placeId,
    ship: { id: ship.id, capacity: CART_HOLD * (1 + size), beds: Math.max(1, beds) },
  };
}

/** The guards a ship's own guns and hull are worth against an attack on the way: fewer ships dare it. */
export const SHIP_TRADE_GUARDS = 2;
