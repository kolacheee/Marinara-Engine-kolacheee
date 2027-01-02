// A business's suppliers (design "Company business menus and customer tastes", Suppliers and auto-buy, 2027-01-01): for
// each ingredient the player keeps a stock level and a highest price, and each morning the company tops the store up
// from the sellers the player chose, in their order. A contract with one seller for two weeks or more is cheaper.

import type { GameInventoryStack } from "../utils/game-inventory-stacks.js";
import type { CompanyJobPlace } from "./game-company-jobs.js";

/** A town's market asks this much over a good's worth for what its own land gives, and more for goods from elsewhere. */
export const COMPANY_SUPPLY_LOCAL = 1.6;
export const COMPANY_SUPPLY_PLENTY = 1.3;
export const COMPANY_SUPPLY_FARAWAY = 2.2;
/** A farm sells its own goods at the price of plenty, more of them a day than a stall. */
export const COMPANY_SUPPLY_FARM = 1.3;
/** Goods brought from another town of the company's by its cart cost this much more. */
export const COMPANY_SUPPLY_HAUL = 1.25;
/** A contract: at least this many days with one seller, this much off, and the standing lost with the seller for
 *  breaking it early. */
export const COMPANY_CONTRACT_DAYS = 14;
export const COMPANY_CONTRACT_OFF = 0.1;
export const COMPANY_CONTRACT_BROKEN = 20;
/** What a contract brings beside the lower price: a farm keeps its best for a steady buyer, so its goods come fine
 *  (which makes finer dishes, toward the house signature). A market's stock is whatever is on the stall. */
export const COMPANY_CONTRACT_QUALITY: Readonly<Record<CompanySeller["kind"], "fine" | undefined>> = {
  farm: "fine",
  market: undefined,
};

/** One ingredient kept in stock. Item names as the land and recipes give them. */
export interface CompanySupplyOrder {
  item: string;
  /** How many to keep in the store. */
  keep: number;
  /** The most to pay for one, in days of food (the panel shows it in coin). */
  most: number;
  /** Seller ids in the player's order (companySellers): the first with the goods at or under the price is used. */
  sellers: string[];
  /** A contract with one seller, until a day. */
  contract?: { seller: string; until: number };
}

export interface CompanySeller {
  /** `market:<townId>` or `farm:<townId>` */
  id: string;
  kind: "market" | "farm";
  townId: string;
  townName?: string;
  /** Sells in another town of the company's, brought by its cart. */
  haul: boolean;
  /** What it sells: price of one in days of food, and how many it sells a day. */
  goods: Record<string, { price: number; daily: number }>;
}

/** Raw food a business may buy: crops, fish, game and herbs (ores and timber aren't cooked). */
const FOOD_KINDS = new Set(["crop", "fish", "game", "herb"]);

/** Who sells what to a company with places at `places`: each town's market, and a farm in a town whose land is
 *  farmed or grazed. The company's other towns sell to it too when it has a cart to fetch the goods. `worth`: goods'
 *  worth in days of food. */
export function companySellers(args: {
  places: Readonly<Record<string, CompanyJobPlace>>;
  at: string;
  carts: boolean;
  /** Goods from elsewhere that markets of some size also sell, at a higher price (the recipes' inputs). */
  wanted?: readonly string[];
}): CompanySeller[] {
  const out: CompanySeller[] = [];
  const seen = new Set<string>();
  const here = args.places[args.at];
  const towns = [
    ...(here?.townId ? [[args.at, here] as const] : []),
    ...(args.carts ? Object.entries(args.places).filter(([id, p]) => id !== args.at && p.townId) : []),
  ];
  for (const [, place] of towns) {
    const townId = place.townId!;
    if (seen.has(townId)) continue;
    seen.add(townId);
    const haul = townId !== here?.townId;
    const carry = haul ? COMPANY_SUPPLY_HAUL : 1;
    const rank = place.rank ?? 0;
    const land = [...place.gather, ...(place.farm ? [place.farm] : [])].filter((l) => FOOD_KINDS.has(l.kind));
    const market: CompanySeller["goods"] = {};
    const round = (n: number) => Math.round(n * 100) / 100;
    for (const l of land)
      for (const item of [l.item, l.rare]) {
        const worth = place.worth[item];
        if (worth === undefined) continue;
        const plenty = place.taste?.plenty.includes(item);
        market[item] = {
          price: round(worth * (plenty ? COMPANY_SUPPLY_PLENTY : COMPANY_SUPPLY_LOCAL) * carry),
          daily: (item === l.rare ? 3 : 10) * (rank + 1),
        };
      }
    if (rank > 0)
      for (const item of args.wanted ?? []) {
        const worth = place.worth[item];
        if (worth === undefined || market[item]) continue;
        market[item] = { price: round(worth * COMPANY_SUPPLY_FARAWAY * carry), daily: 2 * rank };
      }
    out.push({
      id: `market:${townId}`,
      kind: "market",
      townId,
      ...(place.townName ? { townName: place.townName } : {}),
      haul,
      goods: market,
    });
    const farmed = land.filter((l) => l.kind === "crop" || l.kind === "game");
    if (farmed.length) {
      const goods: CompanySeller["goods"] = {};
      for (const l of farmed) {
        const worth = place.worth[l.item];
        if (worth !== undefined) goods[l.item] = { price: round(worth * COMPANY_SUPPLY_FARM * carry), daily: 20 };
      }
      if (Object.keys(goods).length)
        out.push({
          id: `farm:${townId}`,
          kind: "farm",
          townId,
          ...(place.townName ? { townName: place.townName } : {}),
          haul,
          goods,
        });
    }
  }
  return out;
}

export interface CompanySupplyDay {
  bought: Array<{ item: string; seller: string; count: number; cost: number }>;
  /** Money spent, in days of food. */
  spent: number;
  /** Orders not met today, and why. */
  short: Array<{ item: string; why: "money" | "price" | "none" }>;
}

/** The morning's buying for one business: each order is topped up to its level from the first seller that has the
 *  goods at or under its price (a contract's seller first, at its discount), as far as `money` (days of food) goes.
 *  Goods the store already holds, home-grown or bought, count toward the level. Changes `items` in place. */
export function companySupplyDay(args: {
  orders: readonly CompanySupplyOrder[];
  sellers: readonly CompanySeller[];
  items: GameInventoryStack[];
  money: number;
  day: number;
  /** An id for new stacks. */
  idFor: (item: string, seller: string) => string;
  /** The smallest coins in a day of food, to compare prices as the panel shows them. */
  coin?: number;
}): CompanySupplyDay {
  const out: CompanySupplyDay = { bought: [], spent: 0, short: [] };
  let purse = args.money;
  const sold = new Map<string, number>();
  for (const order of args.orders) {
    const held = args.items
      .filter((s) => !s.holder && s.name.toLowerCase() === order.item.toLowerCase())
      .reduce((sum, s) => sum + s.quantity, 0);
    let need = Math.max(0, Math.floor(order.keep) - held);
    if (!need) continue;
    const contract = order.contract && order.contract.until >= args.day ? order.contract.seller : undefined;
    const ids = contract ? [contract, ...order.sellers.filter((id) => id !== contract)] : order.sellers;
    let why: CompanySupplyDay["short"][number]["why"] = "none";
    for (const id of ids) {
      if (!need) break;
      const seller = args.sellers.find((s) => s.id === id);
      const goods = seller?.goods[order.item];
      if (!seller || !goods) continue;
      const price = goods.price * (id === contract ? 1 - COMPANY_CONTRACT_OFF : 1);
      // the panel shows prices rounded to the coin, so a highest price set to the shown price buys (business playtest
      // 2027-01-01: strawberries shown at 3 copper cost 3.2 and were never bought)
      const coin = args.coin ?? 0;
      if (coin > 0 ? Math.round(price * coin) > Math.round(order.most * coin) : price > order.most) {
        why = "price";
        continue;
      }
      const key = `${id}\u0000${order.item}`;
      const left = goods.daily - (sold.get(key) ?? 0);
      const count = Math.min(need, left, Math.floor(purse / price + 1e-9));
      if (count <= 0) {
        if (left > 0) why = "money";
        continue;
      }
      const cost = Math.round(count * price * 100) / 100;
      purse -= cost;
      out.spent += cost;
      need -= count;
      sold.set(key, (sold.get(key) ?? 0) + count);
      out.bought.push({ item: order.item, seller: id, count, cost });
      if (need && count < left) why = "money";
      const quality = id === contract ? COMPANY_CONTRACT_QUALITY[seller.kind] : undefined;
      const there = args.items.find((s) => !s.holder && s.quality === quality && s.name === order.item);
      if (there) there.quantity += count;
      else
        args.items.push({
          id: args.idFor(order.item, id),
          name: order.item,
          quantity: count,
          ...(quality ? { quality } : {}),
        });
    }
    if (need) out.short.push({ item: order.item, why });
  }
  out.spent = Math.round(out.spent * 100) / 100;
  return out;
}

/** The orders after the player changes them: a contract dropped or moved to another seller before its day is broken,
 *  which costs standing with that seller. Returns the sellers whose contracts were broken. */
export function companyContractsBroken(
  before: readonly CompanySupplyOrder[],
  after: readonly CompanySupplyOrder[],
  day: number,
): string[] {
  const broken: string[] = [];
  for (const old of before) {
    if (!old.contract || old.contract.until < day) continue;
    const now = after.find((o) => o.item === old.item);
    if (!now?.contract || now.contract.seller !== old.contract.seller || now.contract.until < old.contract.until)
      broken.push(old.contract.seller);
  }
  return broken;
}
