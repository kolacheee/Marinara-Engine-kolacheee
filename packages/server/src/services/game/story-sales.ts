// Goods the story sells fill a town's shelves and count toward what its shops take in a day, as a sale over the counter
// does (overworld.service.ts): before, only the counter and the company's own shops moved a price.
import {
  readResolvedInventoryTags,
  worldGoodsWorth,
  worldMarketAfterSale,
  worldMarketFromMetadata,
  worldPlaceByName,
  worldSettlementOf,
  worldShopSoldFromMetadata,
  type GameWorld,
  type WorldMarket,
  type WorldShopSold,
} from "@marinara-engine/shared";

interface StorySales {
  /** The reply that told them, and the town's shelves and count before it: another telling starts from those. */
  messageId: string;
  town: string;
  shelves: WorldMarket[string] | null;
  sold: WorldShopSold[string] | null;
}

/** The goods a reply sold: sold outright, or taken from the party in a reply that also pays it. */
export function storySoldGoods(
  content: string,
  journal: ReadonlyArray<{ item: string; action: string; quantity: number }>,
): Array<{ item: string; count: number }> {
  const earns = readResolvedInventoryTags(content).some((tag) => tag.ok && tag.action === "earn");
  return journal
    .filter((line) => line.action === "sold" || (earns && (line.action === "removed" || line.action === "lost")))
    .map((line) => ({ item: line.item, count: line.quantity }))
    .filter((line) => line.count > 0);
}

/** The metadata a telling's sales leave. Empty when the reply sold nothing and no earlier telling of it did. */
export function storySalesMetadata(args: {
  metadata: Record<string, unknown>;
  world: GameWorld;
  /** Where the reply leaves the party. */
  placeName: string | undefined;
  day: number;
  messageId: string;
  /** The reply goes on where the message stopped: what the message sold before stays sold. */
  continues?: boolean;
  sold: ReadonlyArray<{ item: string; count: number }>;
}): Record<string, unknown> {
  let market = worldMarketFromMetadata(args.metadata);
  let counts = worldShopSoldFromMetadata(args.metadata);
  const last = args.metadata.gameStorySales as StorySales | null | undefined;
  const again = last?.messageId === args.messageId ? last : null;
  if (again && !args.continues) {
    const { [again.town]: _shelves, ...otherTowns } = market;
    const { [again.town]: _sold, ...otherCounts } = counts;
    market = again.shelves ? { ...otherTowns, [again.town]: again.shelves } : otherTowns;
    counts = again.sold ? { ...otherCounts, [again.town]: again.sold } : otherCounts;
  }
  const place = worldPlaceByName(args.world.world, args.placeName);
  const town = place ? worldSettlementOf(args.world, place.id) : undefined;
  const worths = worldGoodsWorth(args.world);
  const names = new Map([...worths.keys()].map((name) => [name.toLowerCase(), name]));
  const goods = town
    ? args.sold.flatMap(({ item, count }) => {
        const name = names.get(item.toLowerCase());
        return name ? [{ item: name, count }] : [];
      })
    : [];
  if (!goods.length || !town)
    return again && !args.continues ? { gameMarket: market, gameShopSold: counts, gameStorySales: null } : {};
  const before: StorySales =
    again && args.continues && again.town === town.id
      ? again
      : {
          messageId: args.messageId,
          town: town.id,
          shelves: market[town.id] ?? null,
          sold: counts[town.id] ?? null,
        };
  const { day } = args;
  for (const { item, count } of goods)
    market = worldMarketAfterSale(market, { townId: town.id, item, count, day, rank: town.rank ?? 0 });
  const today = counts[town.id]?.day === day ? counts[town.id]!.count : 0;
  counts = { ...counts, [town.id]: { day, count: today + goods.reduce((sum, each) => sum + each.count, 0) } };
  return { gameMarket: market, gameShopSold: counts, gameStorySales: before };
}
