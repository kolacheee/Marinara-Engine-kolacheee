// ──────────────────────────────────────────────
// Homes the players own (fork), step 2: a house for sale at its door in the 3D town. The Engine prices it
// in the game's own money, takes the price (or a month's rent) out of the party's purses as a payment is
// taken, and writes the home's ledger tag for the next reply to tell, so the Game Master narrates it and
// the ledger stays the one record.
// ──────────────────────────────────────────────
import {
  gameInventoryBagKey,
  gameInventoryCoinRef,
  gameInventoryCoinWorth,
  normalizeGameInventoryStacks,
  payGameInventoryCoinsTogether,
  gatherGameInventoryCoins,
  worldHomeAsk,
  worldHomeEverydayPrice,
  worldRulesetEverydayPrice,
  worldSecondMeals,
  coinsNamed,
  worldHomeSaid,
  worldHomeLine,
  worldHomeTag,
  gameWorldKitFromMetadata,
  worldKitItems,
  worldHomesPendingFromMetadata,
  worldHomesRentDue,
  WORLD_GOOD_COSTS,
  WORLD_HOMES_PENDING_MAX,
  type GameWorld,
  type WorldHome,
  type GameInventoryCoin,
  type GameInventoryStack,
  type WorldHomeHouse,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createCharactersStorage } from "../storage/characters.storage.js";
import { resolveChatUserIdentity } from "../chat-user-identity.js";
import { roomHostIdentity } from "../multiplayer/generation-policy.js";
import { commitGameInventoryChange, loadGameInventoryItemBook, readMetadata } from "./game-inventory.service.js";

export interface GameHomeMoney {
  /** The family prices are paid in, largest coin first; `rare` a coin no price is written in. */
  family: Array<GameInventoryCoin & { rare?: true }>;
  /** The coins change comes back in where they make it. */
  usual?: readonly string[];
  /** An everyday price, in the family's smallest coin. */
  everyday: number;
}

/** The Game Master's market with what the maker of the world says its shops sell and no list of the game's has: a shop
 *  whose own page sold three goods was told as selling nothing (Sonnet builder playtest, 2027-01-01). Their prices are
 *  the shop page's. */
export async function gameMarketWithMakersWares(
  db: DB,
  chatId: string,
  world: GameWorld | null | undefined,
  at: string | undefined,
  told: string | undefined,
): Promise<string | undefined> {
  const key = (name: string) => name.trim().toLowerCase();
  const start = world?.world.places.find((each) => each.id === world.world.startId);
  const here = at ? world?.world.places.find((each) => key(each.name) === key(at)) : start;
  const shops = world?.world.places.filter(
    (each) => each.sells?.length && (each === here || (here?.rank !== undefined && each.parentId === here.id)),
  );
  if (!here || !shops?.length) return told;
  const money = await gameHomeMoney(db, chatId);
  if (!money) return told;
  const book = await loadGameInventoryItemBook(db, { chatId }, "player");
  const known = new Set((book?.entries ?? []).flatMap((each) => (each.entry.item?.cost ? [key(each.name)] : [])));
  const lines = shops.flatMap((shop) => {
    const wares = shop.sells!.filter((good) => !known.has(key(good.name)));
    if (!wares.length) return [];
    const said = wares.map(({ name, cost }) => {
      const price = Math.max(1, Math.round(money.everyday * WORLD_GOOD_COSTS[cost ?? "ordinary"]));
      return `${name.trim()} ${worldHomeSaid(price, money.family)}`;
    });
    return [`- ${shop.name} sells its own goods: ${said.join(", ")}`];
  });
  if (!lines.length) return told;
  lines.push(
    "When a character buys one of a shop's own goods, take that price with the inventory pay tag and add the item with the inventory add tag.",
  );
  const [head, ...rest] = (told ?? `MARKET: ${here.name}.`)
    .replace(/^(MARKET: .*) has no market\./u, "$1.")
    .split("\n");
  return [head, ...lines, ...rest.filter((line) => line !== "- Sold here: nothing")].join("\n");
}

/** The names of the goods a game with no ruleset sells whoever is in the party, or null for a game with one. */
async function plainKitGoods(db: DB, chatId: string): Promise<Set<string> | null> {
  const chat = await createChatsStorage(db).getById(chatId);
  const meta = chat ? readMetadata(chat.metadata) : {};
  if (!chat || meta.gameRuleset != null) return null;
  const names = Object.values(worldKitItems(gameWorldKitFromMetadata(meta))?.entries ?? {}).flatMap((entries) =>
    entries.map((entry) => entry.label.toLowerCase()),
  );
  return names.length ? new Set(names) : null;
}

/** The game's money for a house: its main family of coins (the one most prices are written in) and an
 *  everyday price of it. Null for a game with no coins. */
export async function gameHomeMoney(db: DB, chatId: string): Promise<GameHomeMoney | null> {
  const book = await loadGameInventoryItemBook(db, { chatId }, "player");
  if (!book?.coinNamed || !book.coins.length) return null;
  const familyOf = new Map(book.coins.map((coin) => [coin.item, coin.coin!.family]));
  const valueOf = new Map(book.coins.map((coin) => [coin.item, coin.coin!.value]));
  // The setting's own goods set what everything costs. A Classic game's shops also sell gear for the party's classes and
  // levels, and a fighter joining cut every rent and house price by more than half (Sonnet company playtest, 2026-12-23).
  const plain = await plainKitGoods(db, chatId);
  const priced = new Map<string, Array<{ name: string; price: number }>>();
  const second = worldSecondMeals(book.entries.map((one) => one.name));
  for (const one of book.entries) {
    if (second.has(one.name) || (plain && !plain.has(one.name.toLowerCase()))) continue;
    const item = one.entry.item;
    if (!item?.cost || item.service) continue;
    const ref = gameInventoryCoinRef(item.cost.unit);
    const family = familyOf.get(ref);
    if (!family) continue;
    priced.set(family, [
      ...(priced.get(family) ?? []),
      { name: one.name, price: item.cost.amount * (valueOf.get(ref) ?? 1) },
    ]);
  }
  const main = [...priced].sort((a, b) => b[1].length - a[1].length)[0]?.[0] ?? book.coins[0]!.coin!.family;
  const first = book.coins.find((coin) => coin.coin!.family === main)!;
  const named = book.coinNamed(first.entry.id) ?? book.coinNamed(first.name);
  if (!named) return null;
  return {
    family: named.family.map((coin) =>
      named.usual && !named.usual.includes(coin.item) ? { ...coin, rare: true as const } : coin,
    ),
    ...(named.usual ? { usual: named.usual } : {}),
    everyday: plain
      ? worldHomeEverydayPrice((priced.get(main) ?? []).map((good) => good.price))
      : worldRulesetEverydayPrice(priced.get(main) ?? []),
  };
}

/** The bags that pay for a house: the player's first, then each companion's. */
export function gameHomePayers(stacks: readonly GameInventoryStack[]): Array<string | undefined> {
  const others = new Map<string, string>();
  for (const stack of stacks) {
    if (stack.holder && !others.has(gameInventoryBagKey(stack.holder))) {
      others.set(gameInventoryBagKey(stack.holder), stack.holder);
    }
  }
  return [undefined, ...others.values()];
}

/** A house's asking price and rent, said in the game's coins, and what the party's purses hold. */
export function gameHomeQuote(
  money: GameHomeMoney,
  house: WorldHomeHouse,
  prosperity: string | undefined,
  empty: boolean,
  stacks: readonly GameInventoryStack[],
) {
  const ask = worldHomeAsk(house, prosperity, money.everyday, empty);
  const purse = gameHomePayers(stacks).reduce(
    (sum, holder) => sum + gameInventoryCoinWorth(stacks, holder, money.family),
    0,
  );
  return {
    price: ask.price,
    rent: ask.rent,
    priceSaid: worldHomeSaid(ask.price, money.family),
    rentSaid: worldHomeSaid(ask.rent, money.family),
    purse,
    purseSaid: worldHomeSaid(purse, money.family, true),
  };
}

/** Pay `owed` out of the party's purses, as a change to the saved stacks. */
export function gameHomePay(stacks: readonly GameInventoryStack[], money: GameHomeMoney, owed: number) {
  const payers = gameHomePayers(stacks);
  const paid = payGameInventoryCoinsTogether(stacks, payers, money.family, owed, money.usual);
  if (!paid.ok) return paid;
  // Change gathered back into the fewest coins (the owner 2026-12-19: coins merge into bigger ones).
  return { ...paid, stacks: gameHomeGatherCoins(paid.stacks, money, payers) };
}

/** Each of these bags' coins of the game's family gathered into the fewest coins worth the same. */
export function gameHomeGatherCoins(
  stacks: readonly GameInventoryStack[],
  money: GameHomeMoney,
  holders: ReadonlyArray<string | undefined> = [undefined],
) {
  return holders.reduce<GameInventoryStack[]>(
    (next, holder) => gatherGameInventoryCoins(next, holder, money.family, money.usual),
    [...stacks],
  );
}

/** The player's character's name, as a turn reads it. */
export async function gameHomePlayerName(db: DB, chatId: string): Promise<string | null> {
  const host = roomHostIdentity();
  if (host?.name) return host.name;
  const chat = await createChatsStorage(db).getById(chatId);
  if (!chat) return null;
  const identity = await resolveChatUserIdentity(createCharactersStorage(db), {
    personaId: chat.personaId,
    personaCharacterId: chat.personaCharacterId,
    mode: chat.mode,
  });
  if (identity?.name) return identity.name;
  // Without a persona the game screen calls them "Player", and so does their card: nobody else of the party.
  const cards = readMetadata(chat.metadata).gameCharacterCards;
  return Array.isArray(cards) && cards.some((card: { name?: unknown } | null) => card?.name === "Player")
    ? "Player"
    : null;
}

export function gameHomeStacks(metadata: unknown): GameInventoryStack[] {
  return normalizeGameInventoryStacks(readMetadata(metadata).gameInventory);
}

/**
 * Rent due (homes step 4): each rented home whose month is up is paid out of the party's purses, as many
 * months as are owed, and its tag written again for the reply to tell (the month starts anew). A rent the
 * purses cannot meet is left owed, for the Game Master to deal with. Returns the tags now waiting to be
 * told (those already waiting first) and the rents left owed, in words.
 */
export async function collectGameHomeRent(
  db: DB,
  chatId: string,
  homes: readonly WorldHome[],
  day: number,
  placeName: (placeId: string) => string | undefined,
): Promise<{ owed: string[] }> {
  const { settleGameCompany } = await import("./game-company.service.js");
  await settleGameCompany(db, chatId);
  const fresh = readMetadata((await createChatsStorage(db).getById(chatId))?.metadata);
  const managed = (fresh.gameCompany as { buildings?: WorldHome[] } | undefined)?.buildings ?? [];
  const due = worldHomesRentDue(
    homes.filter((home) => !managed.some((b) => b.placeId === home.placeId && b.words === home.words)),
    day,
  );
  if (!due.length) return { owed: [] };
  const money = await gameHomeMoney(db, chatId);
  if (!money) return { owed: [] };
  const owed: string[] = [];
  for (const { home, months } of due) {
    const place = placeName(home.placeId);
    if (!place || home.price === undefined) continue;
    // The rent as the tag said it, in the family's smallest coin when it said only a number.
    const monthly = home.priceWords ? (gameHomeWorth(home.priceWords, money) ?? home.price) : home.price;
    const total = monthly * months;
    const said = worldHomeSaid(total, money.family);
    const tag = worldHomeTag({
      words: home.words,
      place,
      owners: home.owners,
      how: "rented",
      price: home.priceWords ?? worldHomeSaid(monthly, money.family),
      ...(home.status ? { status: home.status } : {}),
      ...(home.key ? { key: home.key } : {}),
      note: `rent paid for ${months === 1 ? "another month" : `${months} months`}: ${said}`,
    });
    const committed = await commitGameInventoryChange<boolean>(db, chatId, (stacks, metadata) => {
      const pending = worldHomesPendingFromMetadata(metadata);
      if (pending.length >= WORLD_HOMES_PENDING_MAX) return { stacks, journal: [], value: false };
      const paid = gameHomePay(stacks, money, total);
      if (!paid.ok) return { stacks, journal: [], value: false };
      return {
        stacks: paid.stacks,
        journal: [
          ...paid.paid.map((each) => ({ item: each.name, action: "used" as const, quantity: each.count })),
          ...paid.change.map((each) => ({ item: each.name, action: "acquired" as const, quantity: each.count })),
        ],
        events: [{ title: "Rent paid", content: `Rent for ${home.words} in ${place}: ${said}.` }],
        metadata: { gameHomesPending: [...pending, tag] },
        value: true,
      };
    });
    if (!committed?.value)
      owed.push(`${worldHomeLine(home)} in ${place}: ${said} is owed and the party's purses cannot pay it`);
  }
  return { owed };
}

/** A price said in a family's coins ("2 silver 3 copper") as its worth in the smallest coin. */
export function gameHomeWorth(words: string, money: GameHomeMoney): number | undefined {
  // each number is followed by its coin's name, and perhaps by more words ("6 copper a month", "1 gold and 4 silver"):
  // the longest coin name the text after the number starts with (Sonnet village playtest, 2026-12-23: "1 silver 6
  // copper a month" was read as 1 copper)
  const names = money.family
    .flatMap((coin) =>
      // "110 dollars" too: read as 110 of the smallest coin, a fair rent was refused as far below its price (Sonnet
      // modern day playtest, 2026-12-25)
      [coin.name, coin.one, coinsNamed(coin.name)]
        .filter((n): n is string => !!n)
        .map((n) => [n.toLowerCase(), coin.value] as const),
    )
    .sort((a, b) => b[0].length - a[0].length);
  let worth = 0;
  let found = false;
  for (const match of words.toLowerCase().matchAll(/(\d[\d,]*)\s+/g)) {
    const rest = words.toLowerCase().slice(match.index! + match[0].length);
    const coin = names.find(([name]) => rest.startsWith(name) && !/^[a-z]/.test(rest.slice(name.length)));
    if (!coin) return undefined;
    worth += Number(match[1]!.replaceAll(",", "")) * coin[1];
    found = true;
  }
  return found ? worth : undefined;
}
