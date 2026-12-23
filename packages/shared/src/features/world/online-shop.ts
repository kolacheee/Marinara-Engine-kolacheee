// Shopping round the clock (fork; the owner 2026-12-23: "Modern and sci-fi should be able to have (some) 24-hr and
// online shopping options"). In those settings some shops never shut, and the party orders from the whole catalogue at
// any hour, for a delivery fee: the parcel waits in the settlement it was ordered to. Resolved with no model call.

import { worldKitArtFamily } from "./art-family.js";

type Kit = Parameters<typeof worldKitArtFamily>[0] & { id: string; scale?: string };

/** How long an online order takes to arrive, in minutes: a courier overnight today, a drone within hours in a city of
 *  the future, a cargo run between stations. Null in a setting with no such thing. */
export function worldOnlineDelivery(kit: Kit): number | null {
  const family = worldKitArtFamily(kit);
  if (family === "modern") return 18 * 60;
  if (family !== "scifi") return null;
  return kit.scale === "sector" ? 12 * 60 : 3 * 60;
}

const ALWAYS_OPEN = /\b(convenience|corner shop|24[- ]?h\w*|gas station|petrol station|vending|general store)\b/iu;

/** Whether this shop never shuts: every convenience store of such a setting, and about one in five of the others.
 *  `key`: its door, so the same shop always keeps the same hours. A stall never does. */
export function worldShopNeverShuts(kit: Kit, words: string, key: string): boolean {
  if (worldOnlineDelivery(kit) === null) return false;
  if (ALWAYS_OPEN.test(words)) return true;
  let hash = 2166136261;
  for (const letter of `hours|${key}`) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619) >>> 0;
  return ((hash ^ (hash >>> 15)) >>> 0) % 5 === 0;
}

/** A parcel ordered and paid for, until the party picks it up (game metadata `gameShopOrders`). */
export interface WorldShopOrder {
  id: string;
  /** The settlement it comes to. */
  town: string;
  item: string;
  count: number;
  /** The game's clock when it is there, in minutes. */
  due: number;
}
export const WORLD_SHOP_ORDERS_MOST = 20;

export const worldShopOrdersFromMetadata = (meta: Record<string, unknown> | null | undefined): WorldShopOrder[] =>
  (Array.isArray(meta?.gameShopOrders) ? (meta.gameShopOrders as Array<Partial<WorldShopOrder> | null>) : []).filter(
    (each): each is WorldShopOrder =>
      typeof each?.id === "string" &&
      typeof each.town === "string" &&
      typeof each.item === "string" &&
      typeof each.count === "number" &&
      each.count > 0 &&
      typeof each.due === "number",
  );
