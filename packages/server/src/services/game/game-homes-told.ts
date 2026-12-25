// ──────────────────────────────────────────────
// Property bought or rented in the Game Master's telling. The map's Buy button takes the price from the party's
// purses; a `[world: owned=... how="bought"]` tag the story wrote took nothing, so a storefront came free (Sonnet
// village company playtest, 2026-12-23). Here such a purchase is paid as it is told, or refused.
// ──────────────────────────────────────────────
import {
  COMPANY_BUILDINGS,
  companyPropertyAsk,
  createInventoryTagRegex,
  gameInventoryBagKey,
  gameInventoryCoinWorth,
  gameReservesFromMetadata,
  parseInventoryTagBody,
  readWorldLedger,
  readGameInventoryTurn,
  worldHomeSaid,
  worldPresent,
  type CompanyBuildingKind,
  type GameInventoryStack,
  type GameWorld,
  type WorldHome,
  type WorldLedgerEntry,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { readMetadata } from "./game-inventory.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import {
  gameHomeMoney,
  gameHomePayers,
  gameHomeStacks,
  gameHomeWorth,
  type GameHomeMoney,
} from "./game-homes.service.js";

/** How far below the listed price a bargain struck in the story may go. A house without a kind may be any hovel. */
const LEAST_OF_LISTED = { workplace: 0.5, house: 0.25, room: 0.04 };
/** A bed or a room in somebody else's house costs far less than a house (Sonnet space playtest, 2026-12-25: a three-bunk
 *  capsule room at a hostel, 56 credits, was refused against a house's 630 a month). */
const ONE_ROOM =
  /\b(?:rooms?|bunks?|beds?|berths?|capsules?|cots?|pods?|garrets?|attics?|lofts?|cellars?|cubicles?|dormitor(?:y|ies)|bedsits?|lodgings?)\b/iu;

const COMMON_WORDS = new Set(
  `a an the of on in at by near to and with old small large little house home cottage room rooms building shop place
  street lane road square market edge town village city ${COMPANY_BUILDINGS.join(" ")}`.split(/\s+/),
);
const tellingWords = (words: string) =>
  words
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 1 && !COMMON_WORDS.has(word));

/** Whether the party already holds this property: a later telling may word it a little differently, and is not
 *  charged again. */
export function gameHomeHeldBefore(home: WorldHome, before: readonly WorldHome[]): boolean {
  return before.some((held) => {
    if (held.placeId !== home.placeId) return false;
    // buying what was only rented is a purchase
    if (held.how === "rented" && home.how === "bought") return false;
    if (held.words.trim().toLowerCase() === home.words.trim().toLowerCase()) return true;
    if (held.key && home.key) return held.key === home.key;
    if ((held.kind ?? "home") !== (home.kind ?? "home")) return false;
    const mine = tellingWords(home.words);
    const theirs = tellingWords(held.words);
    if (!mine.length || !theirs.length) return true;
    // the same place when the fewer telling words all come again in the other: one shared landmark is not enough
    // (Sonnet story-purchase check, 2026-12-23: "a second market stall ... across from the chandler's front" was taken
    // for "a market stall ... beside the chandler's front" and rented free)
    const [few, many] = mine.length <= theirs.length ? [mine, theirs] : [theirs, mine];
    return few.every((word) => many.includes(word));
  });
}

/** What the reply's own inventory tags pay and earn, in the family's smallest coin. */
function toldCoins(content: string, money: GameHomeMoney): { paid: number; earned: number } {
  const sum = { paid: 0, earned: 0 };
  for (const [, body] of content.matchAll(createInventoryTagRegex())) {
    const tag = parseInventoryTagBody(body ?? "");
    if (tag?.action !== "pay" && tag?.action !== "earn") continue;
    const worth = gameHomeWorth(`${tag.count} ${tag.items[0]}`, money) ?? 0;
    sum[tag.action === "pay" ? "paid" : "earned"] += worth;
  }
  return sum;
}

const RENTING =
  /\b(?:rent(?:s|ed|ing)?|leas(?:e|ed|es|ing)|tenan(?:t|cy)|surety|landlord|landlady|deeds?|(?:by|for) (?:the|a|one) (?:first )?(?:week|month|season)|(?:week|month)(?:['’]s)? (?:up front|paid|in advance|in hand)|(?:the|a|first) (?:week|month)(?:['’]s)? (?:rent|on))\b/iu;

/** Whether a reply had the party pay for a place to live or work and wrote no property tag: told only in words, it is
 *  nobody's in the game (Sonnet fantasy playtest, 2026-12-25: a cooperage paid for twice, and "the company owns nothing
 *  yet"). */
export function propertyToldOnly(reply: string | undefined): boolean {
  if (!reply || /\[world:[^\]]*\bowned\s*=/iu.test(reply)) return false;
  const paid = [...reply.matchAll(createInventoryTagRegex())].some(
    ([whole, body]) => parseInventoryTagBody(body ?? "")?.action === "pay" && !/result\s*=\s*"refused/iu.test(whole),
  );
  return paid && RENTING.test(reply.replace(/\[(?:choices|inventory)[^\]]*\]/giu, " "));
}

/** How many replies back a deal told without its tag still counts as paid. */
const TOLD_ONLY_BACK = 6;
/** The last reply that had the party pay for a place and wrote no tag, while no tag has settled it since: the tag the
 *  Game Master is asked for may come later, or be refused first (Sonnet company playtest, 2026-12-25: a week's room paid
 *  on turn 1, its tag refused on turn 2 and written again on turn 4 with the price taken a second time). */
export function propertyPaidUntagged(replies: readonly string[]): string | undefined {
  for (const reply of replies.slice(-TOLD_ONLY_BACK).reverse()) {
    if (propertyToldOnly(reply)) return reply;
    if (readWorldLedger([reply]).some((entry) => entry.owned)) return undefined;
  }
  return undefined;
}

/** What the Game Master reads the turn after. */
export const PROPERTY_TOLD_ONLY =
  'Your last reply had the party pay for a place to live or work and wrote no property tag, so in the game it is nobody\'s: no door, no stash, no work there. If it is theirs for a week or longer, write the [world: owned="..." place="..." owner="..." how="rented" building="..." price="..."] tag in this reply, its price what a month of it costs: what your last reply already took for it counts, and nothing more is taken now, so write no pay tag for it. If it was only a night or something else, write nothing about it.';

/** The pay tags for an amount, a coin each, largest first. */
function payTags(amount: number, money: GameHomeMoney): string {
  let rest = Math.round(amount);
  return [...money.family]
    .filter((coin) => coin.value > 0)
    .sort((a, b) => b.value - a.value)
    .map((coin) => {
      const count = Math.floor(rest / coin.value);
      rest -= count * coin.value;
      return count ? `[inventory: action="pay" amount="${count} ${coin.name}" who="party"]` : "";
    })
    .join("");
}

/**
 * Settle the property the reply says the party bought or rented (its `[world:]` tags already answered): what the
 * reply's own payments leave open is paid with a pay tag at its end. Property at a fraction of its listed price, or
 * past what the purses hold, is refused in its tag, with the listed price for the Game Master to read.
 */
export function settleGameHomesTold(
  content: string,
  args: {
    /** The homes before the Game Master's own tags, those the Engine tells this turn among them. */
    before: readonly WorldHome[];
    /** The homes once every tag of the reply counts. */
    after: readonly WorldHome[];
    money: GameHomeMoney;
    /** The purses the turn began with. */
    stacks: readonly GameInventoryStack[];
    rankOf: (placeId: string) => number;
    /** What the reply before took for it, when it told the deal and wrote no tag. */
    paidBefore?: number;
  },
): string {
  const { money } = args;
  const fresh = args.after.filter(
    (home) => (home.how === "bought" || home.how === "rented") && !gameHomeHeldBefore(home, args.before),
  );
  if (!fresh.length) return content;
  // the property is the company's, paid from every purse: a payment the reply wrote for one bag only is taken from
  // all of them (Sonnet story-purchase check, 2026-12-23: 5 copper of a rent was refused from the player's 2 while a
  // companion held 4, and the rent went a coin short)
  content = content.replace(createInventoryTagRegex(), (whole, body: string) => {
    const tag = parseInventoryTagBody(body ?? "");
    return tag?.action === "pay" && !tag.who && !/\bresult\s*=/i.test(body)
      ? whole.replace(/\]$/, ' who="party"]')
      : whole;
  });
  const told = toldCoins(content, money);
  let purse =
    told.earned +
    (args.paidBefore ?? 0) +
    gameHomePayers(args.stacks).reduce(
      (sum, holder) => sum + gameInventoryCoinWorth(args.stacks, holder, money.family),
      0,
    );
  let paid = told.paid + (args.paidBefore ?? 0);
  let owed = 0;
  let next = content;
  for (const home of fresh) {
    const ask = companyPropertyAsk(
      (home.kind ?? "home") as CompanyBuildingKind,
      args.rankOf(home.placeId),
      money.everyday,
    );
    const listed = home.how === "rented" ? ask.rent : ask.price;
    const said = home.priceWords ? (gameHomeWorth(home.priceWords, money) ?? home.price) : home.price;
    const price = Math.round(said ?? listed);
    const least =
      listed *
      (home.kind && home.kind !== "home"
        ? LEAST_OF_LISTED.workplace
        : home.how === "rented" && ONE_ROOM.test(home.words)
          ? LEAST_OF_LISTED.room
          : LEAST_OF_LISTED.house);
    // A room let by the week is paid for as the story had it, whatever a month of it comes to.
    const settled = home.how === "rented" && (args.paidBefore ?? 0) > 0;
    const reason =
      price < least
        ? `far-below-its-price-of-${worldHomeSaid(listed, money.family)}`
        : price > purse && !settled
          ? `the-party-cannot-pay-${worldHomeSaid(price, money.family)}`
          : null;
    if (reason) {
      next = refuseHome(next, home, reason.replace(/\s+/g, "-"));
      continue;
    }
    const covered = Math.min(paid, price);
    paid -= covered;
    purse -= settled ? covered : price;
    if (!settled) owed += price - covered;
  }
  return owed > 0 ? `${next}\n${payTags(owed, money)}` : next;
}

/** The same for a turn: the game's money and the purses it began with read from the chat. A turn told again begins
 *  with the purses its first telling began with. */
export async function settleGameHomesToldInTurn(
  db: DB,
  chatId: string,
  content: string,
  args: {
    world: GameWorld;
    before: WorldLedgerEntry[];
    after: readonly WorldHome[];
    retells: string | null;
  },
): Promise<string> {
  const before = worldPresent(args.world, args.before).homes ?? [];
  const isNew = (home: WorldHome) =>
    (home.how === "bought" || home.how === "rented") && !gameHomeHeldBefore(home, before);
  if (!args.after.some(isNew)) return content;
  const money = await gameHomeMoney(db, chatId);
  if (!money) return content;
  const meta = readMetadata((await createChatsStorage(db).getById(chatId))?.metadata);
  const deal = propertyPaidUntagged((await gameRepliesBefore(db, chatId, args.retells)).all);
  const turn = args.retells ? readGameInventoryTurn(meta.gameInventoryTurn) : null;
  const reserves = new Set(gameReservesFromMetadata(meta).map((each) => gameInventoryBagKey(each.name)));
  return settleGameHomesTold(content, {
    before,
    after: args.after,
    money,
    paidBefore: deal ? toldCoins(deal, money).paid : 0,
    // a pay tag never reaches a reserve's purse, so what they hold doesn't count
    stacks: (turn?.messageId === args.retells && turn ? turn.before : gameHomeStacks(meta)).filter(
      (stack) => !stack.holder || !reserves.has(gameInventoryBagKey(stack.holder)),
    ),
    rankOf: (placeId) => args.world.world.places.find((place) => place.id === placeId)?.rank ?? 0,
  });
}

/** The home's answered tags turned from ok to refused. */
function refuseHome(content: string, home: WorldHome, reason: string): string {
  return content.replace(/\[world:[^\]]*\]/gi, (tag) => {
    const [entry] = readWorldLedger([tag]);
    return entry?.owned?.trim().toLowerCase() === home.words.trim().toLowerCase()
      ? tag.replace(/ result="ok"/, ` result="refused" reason="${reason}"`)
      : tag;
  });
}
