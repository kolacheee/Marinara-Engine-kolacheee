// ──────────────────────────────────────────────
// Homes the players own (fork): a house in a settlement that belongs to one or more of the players'
// characters, bought, rented, given, inherited, or theirs from the start. The Game Master records it in
// the world's ledger ([world: owned=...]); the Engine writes the same tag for a buy at a house's door, so
// the ledger stays the one record. A home is told to the Game Master wherever the party is, and the 3D
// town draws it as lived in (its house found by the words and the owner's standing).
// ──────────────────────────────────────────────

/** How a home comes to its owners. */
export const WORLD_HOME_GAINS = Object.freeze(["start", "bought", "rented", "provided", "given", "inherited"] as const);
/** How a home stops being theirs: sold, given up (a rent), or lost. */
export const WORLD_HOME_ENDS = Object.freeze(["sold", "left", "lost"] as const);
export const WORLD_HOME_HOWS = Object.freeze([...WORLD_HOME_GAINS, ...WORLD_HOME_ENDS] as const);
export type WorldHomeHow = (typeof WORLD_HOME_HOWS)[number];
/** The kind of house it is, by its owners' wealth and standing: a merchant's or a gentleman's, a
 *  craftsman's or a yeoman's, a labourer's cottage or rooms. */
export const WORLD_HOME_STATUSES = Object.freeze(["rich", "common", "poor"] as const);
export type WorldHomeStatus = (typeof WORLD_HOME_STATUSES)[number];

import { z } from "zod";
import { worldOrdersRun } from "./service.js";

export interface WorldHome {
  kind?: "home" | "stall" | "storefront" | "workshop" | "warehouse" | "field";
  stations?: Array<
    "forge" | "workbench" | "still" | "loom" | "stove" | "enchanting" | "tannery" | "dairy" | "smokehouse"
  >;
  shop?: boolean;
  market?: boolean;
  /** The settlement it stands in. */
  placeId: string;
  /** The house in words, as the story names it ("a house on Bell Street"). */
  words: string;
  /** The characters who own (or rent) it. */
  owners: string[];
  how: (typeof WORLD_HOME_GAINS)[number];
  /** What it cost, or for a rented home what it costs a month, in the game's money. */
  price?: number;
  /** The price as the tag said it, coins and all ("61 gold"), when it names them. */
  priceWords?: string;
  status?: WorldHomeStatus;
  /** Lived in from before the game began: a rent with no first month to pay. */
  since?: "start";
  /** A home a group provides: whose it is, what they expect for it, and the day the party last did its part. */
  by?: string;
  duty?: string;
  served?: number;
  /** The day it has, at least, for the job it is on for them now. */
  ordered?: number;
  /** How many jobs it has done for them. */
  jobs?: number;
  /** The game day it became theirs. */
  day: number;
  /** The 3D town's house for it (town-wide key), once the town has found it one. */
  key?: string;
}

/** The owners a tag names: one, or several joined with commas or "and". */
export function worldHomeOwners(text: string | undefined): string[] {
  return (text ?? "")
    .split(/,|\band\b|&/i)
    .map((each) => each.trim())
    .filter(Boolean)
    .slice(0, 8);
}

/** A price as the tag writes it: the first number in it. */
export function worldHomePrice(text: string | undefined): number | undefined {
  const match = /\d+(?:\.\d+)?/.exec(text ?? "");
  const value = match ? Number(match[0]) : NaN;
  return Number.isFinite(value) && value >= 0 ? value : undefined;
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

const COMMON_WORDS = new Set(
  `a an the of on in at by near to and with old small large little house home cottage room rooms building shop place
  street lane road square market edge town village city stall storefront workshop warehouse field`.split(/\s+/),
);
const tellingWords = (words: string) =>
  words
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 1 && !COMMON_WORDS.has(word));

/** The home among these that a telling means: a later one may word it a little differently. */
export function worldHomeHeldAs(
  home: Pick<WorldHome, "placeId" | "words" | "key" | "kind">,
  homes: readonly WorldHome[],
): WorldHome | undefined {
  const here = homes.filter((held) => held.placeId === home.placeId);
  return (
    here.find((held) => same(held.words, home.words)) ??
    here.find((held) => {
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
    })
  );
}

/** The homes with one change folded in: a gain makes (or hands on) the home, an end takes it away. */
export function worldHomesWith(
  homes: WorldHome[],
  change: {
    kind?: WorldHome["kind"];
    stations?: WorldHome["stations"];
    shop?: boolean;
    market?: boolean;
    placeId: string;
    words: string;
    how: WorldHomeHow;
    owners: string[];
    price?: number;
    priceWords?: string;
    status?: WorldHomeStatus;
    since?: "start";
    by?: string;
    duty?: string;
    day: number;
    key?: string;
  },
): WorldHome[] {
  // The same house: by the 3D town's house where both name one, else by its words.
  const isIt = (home: WorldHome) =>
    home.placeId === change.placeId &&
    (home.key && change.key ? home.key === change.key : same(home.words, change.words));
  const rest = homes.filter((home) => !isIt(home));
  if ((WORLD_HOME_ENDS as readonly string[]).includes(change.how)) return rest;
  if (!change.owners.length) return homes;
  const before = homes.find(isIt);
  // A rented place told again as given is still rented: nobody makes a present of it in passing (Sonnet company playtest,
  // 2026-12-25: a workshop won back in a quarrel over its lease was kept as given, with no rent and its own land tax).
  const how = before?.how === "rented" && change.how === "given" ? "rented" : change.how;
  const { by: _by, duty: _duty, served: _served, jobs: _jobs, ordered: _ordered, ...held } = before ?? {};
  return [
    ...rest,
    {
      ...held,
      ...(change.kind ? { kind: change.kind } : {}),
      ...(change.stations ? { stations: change.stations } : {}),
      ...(change.shop !== undefined ? { shop: change.shop } : {}),
      ...(change.market !== undefined ? { market: change.market } : {}),
      placeId: change.placeId,
      // The house keeps the words it was first named by.
      words: before?.words ?? change.words,
      owners: change.owners,
      how: how as WorldHome["how"],
      ...(how === "provided"
        ? {
            by: change.by ?? before?.by ?? "the group",
            ...((change.duty ?? before?.duty) ? { duty: change.duty ?? before?.duty } : {}),
            served: before?.how === "provided" ? (before.served ?? before.day) : change.day,
            ...(before?.how === "provided" && before.jobs ? { jobs: before.jobs } : {}),
            ...(before?.how === "provided" && before.ordered !== undefined ? { ordered: before.ordered } : {}),
          }
        : {}),
      ...(change.price !== undefined
        ? { price: change.price, ...(change.priceWords ? { priceWords: change.priceWords } : {}) }
        : before?.price !== undefined
          ? { price: before.price, ...(before.priceWords ? { priceWords: before.priceWords } : {}) }
          : {}),
      ...(change.status ? { status: change.status } : before?.status ? { status: before.status } : {}),
      ...(change.since ? { since: change.since } : {}),
      // A group's room told again was theirs all along.
      day: how === "provided" && before?.how === "provided" ? before.day : change.day,
      ...(change.key ? { key: change.key } : before?.key ? { key: before.key } : {}),
    },
  ];
}

const HOW_WORDS: Record<WorldHome["how"], string> = {
  start: "has lived in",
  bought: "bought",
  rented: "rents",
  provided: "has the use of",
  given: "was given",
  inherited: "inherited",
};

/** Whether a home a character begins with is rented: its tag or its words say so (Sonnet slice-of-life and supernatural
 *  playtests, 2026-12-25: "a small rented flat" was kept as owned, and taxed). */
export const worldHomeLetFromStart = (words: string, price = ""): boolean =>
  /\b(?:rent(?:ed|al|ing|s)?|tenan(?:t|cy)|let|lodgings?|bedsit)\b/iu.test(words) ||
  /\b(?:month|rent|week)/iu.test(price);

/** Somebody else's house the party lives or works in: not theirs to sell, and its land tax not theirs to pay. */
export const worldHomeIsTenancy = (home: Pick<WorldHome, "how">): boolean =>
  home.how === "rented" || home.how === "provided";
/** Whether a month's rent is due for it: always for a rented one, for a group's only when it asks one. */
export const worldHomePaysRent = (home: Pick<WorldHome, "how" | "price">): boolean =>
  home.how === "rented" || (home.how === "provided" && (home.price ?? 0) > 0);

// ── Homes a group provides (the owner, 2026-12-25: survivors with a room in the bunker, who run missions for food and
// supplies now and then and pay no rent) ──

/** Days of quiet after the party did its part, and days it then has before the group minds. */
export const WORLD_DUTY_QUIET_DAYS = 12;
export const WORLD_DUTY_DAYS = 14;
/** How a group sees the party's part: nothing asked, a job due, then a warning, less comfort, and its last word. */
export type WorldDutyState = "busy" | "quiet" | "due" | "warned" | "cut" | "last";
export function worldHomeDuty(
  home: Pick<WorldHome, "how" | "duty" | "served" | "ordered" | "day">,
  day: number,
): WorldDutyState | null {
  if (home.how !== "provided" || !home.duty) return null;
  if (worldOrdersRun(home.ordered, day)) return "busy";
  const since = day - Math.max(home.served ?? home.day, home.ordered ?? 0) - WORLD_DUTY_QUIET_DAYS;
  if (since < 0) return "quiet";
  return (["due", "warned", "cut", "last"] as const)[Math.min(3, Math.floor(since / WORLD_DUTY_DAYS))]!;
}

const DUTY_WORDS: Record<WorldDutyState, string> = {
  busy: "The party is out on a job for them now: they ask nothing else, and nobody chases it. When the job is over, close its thread",
  quiet: "The party did its part not long ago: they ask nothing of it now",
  due: "It is time for the party to do its part: soon, when it fits the scene, have somebody of theirs ask for one job of these kinds, the one they need most now, as a [plot:] thread with their name in from= and a fair deadline, never less than the days of travel there and back. Ask once, and leave the party free to do it its own way",
  warned:
    "The party has done nothing for its keep in a while: somebody of theirs says so plainly, once, and says what would put it right",
  cut: "The party has long done nothing for its keep: they give it less (smaller rations, a worse bunk, the last place in line) and say why. Nobody puts it out yet",
  last: "The party has done nothing for its keep for well over a month, warned twice: they set a day, a week or more away, by which it does its part or gives up the place. Only after that day, told in the story, is it lost",
};
/** A provided home's terms, for the Game Master. */
export function worldHomeTermsLine(
  home: WorldHome,
  day: number | undefined,
  /** The groups the party serves (service.ts): their orders are told there, once. */
  serves: readonly string[] = [],
): string | undefined {
  if (home.how !== "provided") return undefined;
  const by = home.by ?? "the group";
  if (serves.includes(by)) return `- ${home.words} belongs to ${by}, and comes with the party's service to them.`;
  const state = day === undefined ? null : worldHomeDuty(home, day);
  const terms = worldHomePaysRent(home)
    ? "a small rent, which the Engine takes itself"
    : "no rent: nobody ever asks the party for any";
  return `- ${home.words} belongs to ${by}, who provides it for ${terms}.${
    home.duty
      ? ` For it they expect help now and then: ${home.duty}. ${DUTY_WORDS[state ?? "quiet"]}.${
          state && state !== "quiet"
            ? ` When the party has done such a job, however it went, write [world: duty="done" group="${quoted(by)}" note="what it did"]; when it flatly refuses, duty="refused".`
            : ""
        }`
      : " They expect nothing for it."
  }${
    (home.jobs ?? 0) >= 3 && (state === "quiet" || state === "due")
      ? ` The party has done ${home.jobs} jobs for them: they show it as the story goes on, with better quarters, a share of the stores, trust or a say in things.`
      : ""
  }`;
}

/** One home in words, for the Game Master. */
export function worldHomeLine(home: WorldHome, money?: string): string {
  const who =
    home.owners.length > 1 ? `${home.owners.slice(0, -1).join(", ")} and ${home.owners.at(-1)}` : home.owners[0];
  const said = home.priceWords ?? `${home.price}${money ? ` ${money}` : ""}`;
  const cost =
    home.price !== undefined
      ? worldHomePaysRent(home)
        ? ` for ${said} a month`
        : home.how === "bought"
          ? ` for ${said}`
          : ""
      : "";
  return `${who} ${HOW_WORDS[home.how]} ${home.words}${cost}${home.how === "provided" && home.by ? `, provided by ${home.by}` : ""}`;
}

/** The party's homes, for the Game Master: those in this settlement, then the rest by settlement name. */
export function worldHomesLines(
  homes: readonly WorldHome[] | undefined,
  here: string | undefined,
  nameOf: (placeId: string) => string | undefined,
  money?: string,
  day?: number,
  serves?: readonly string[],
): string[] {
  if (!homes?.length) return [];
  const local = homes.filter((home) => home.placeId === here);
  const away = homes.filter((home) => home.placeId !== here);
  return [
    ...(local.length
      ? [
          `- Homes the party has here: ${local.map((home) => worldHomeLine(home, money)).join("; ")}. A night's rest at home costs nothing.`,
        ]
      : []),
    ...(away.length
      ? [
          `- The party's homes elsewhere: ${away
            .map((home) => `${worldHomeLine(home, money)} in ${nameOf(home.placeId) ?? "another settlement"}`)
            .join("; ")}.`,
        ]
      : []),
    ...local.flatMap((home) => worldHomeTermsLine(home, day, serves) ?? []),
  ];
}

/** How the Game Master records a home, and when a character starts with one. */
export function worldHomesInstructions(): string[] {
  return [
    `- Owned property tags may also name building="home|stall|storefront|workshop|warehouse|field" (a field is land just outside the settlement, worked for crops), stations="forge,workbench,still,loom,stove,enchanting" (installed kinds only, or "none"), shop="yes|no", and market="yes|no". Rented property counts as owned. Keep these fields when retelling a property tag.`,
    `- A home that belongs to the players' characters: [world: owned="the house in a few words, e.g. a house on Bell Street" place="Settlement" owner="Character name" how="${WORLD_HOME_GAINS.join('" | "')}" price="what it cost, or a month's rent, never a week's" status="${WORLD_HOME_STATUSES.join('" | "')}"]. Several owners: owner="Name, Name". When it stops being theirs: how="sold", how="left" (a rented home given up) or how="lost". Give it in the same reply the money or the keys change hands, for rooms and flats too: without this tag the place is not theirs, whatever the story or a key in their bags says. status is the kind of house it is, by its owners' wealth and standing.`,
    `- At the start of a game (or when a character joins), when it makes sense that a character already has a home, or the player says where they live, record it with how="start": a house that fits their wealth and standing, in the settlement they live in. When they rent it, give price="a month's rent, e.g. 600 dollars a month" with it: the rent is due each month, and a home told without it is owned.`,
    `- A room or house a group gives its own people to live in (a bunker's or a colony's quarters, a guild's dormitory, barracks, a ship's cabin, a company flat, a clan's haven) stays the group's: how="provided" group="who provides it" duty="what they expect for it, e.g. runs for food and supplies, a turn at guard", and price="..." only when they ask a rent too. Use it from the start as well, when the player's character lives with such a group. Never how="given" for it: a given home is the party's own to sell.`,
    // the owner 2027-01-02: a powerful patron may reward a very great deed with property or a ship
    `- A powerful or rich patron (a city's ruler, a noble, a guild master, an admiral, a company's head) may reward a very great deed with property: a house, a workshop or a field, recorded with how="given" and price="what it is worth", or a ship, given by adding it to the bags with an inventory tag that names its kind (for example "Brig" or "Cutter"). Keep such gifts rare and in line with the giver's wealth and the size of the deed. Most rewards are still money, goods and favour.`,
  ];
}

// ── For sale at the door (homes step 2) ──

/** The 3D town's house as its door tells it: the footprint in cells, its storeys, and its district's kind. */
export const worldHomeHouseSchema = z
  .object({
    w: z.number().int().min(1).max(12),
    d: z.number().int().min(1).max(12),
    st: z.number().int().min(1).max(5),
    dist: z.enum(["rich", "ware", "common", "craft", "poor", "cottage"]),
  })
  .strict();
export type WorldHomeHouse = z.infer<typeof worldHomeHouseSchema>;

const STOREYS = ["one storey", "two storeys", "three storeys", "four storeys", "five storeys"];
const DIST_WORDS: Record<WorldHomeHouse["dist"], string> = {
  rich: "a wealthy street",
  ware: "a merchants' street",
  common: "an ordinary street",
  craft: "a craftsmen's street",
  poor: "a poor street",
  cottage: "a cottage on the edge of town",
};
/** The house in words for the Game Master, told only once it is bought or rented. */
export function worldHomeHouseWords(house: WorldHomeHouse, empty: boolean): string {
  return `${STOREYS[house.st - 1] ?? `${house.st} storeys`}, ${house.w} by ${house.d} bays, ${DIST_WORDS[house.dist]}${empty ? ", left empty for a while" : ""}`;
}

/** A 3D town house's key: "p<plot>" (a house), as the scene names it. */
/** A 3D town's house: its plot, and in a giant city the district it is in ("p12d3"). */
export const WORLD_HOME_KEY = /^p\d{1,6}(?:d\d{1,2})?$/;

/** The kind of house a district's house is, by its owners' wealth and standing. */
export function worldHomeStatusOf(dist: WorldHomeHouse["dist"]): WorldHomeStatus {
  return dist === "rich" || dist === "ware" ? "rich" : dist === "poor" || dist === "cottage" ? "poor" : "common";
}

/**
 * An everyday price in the game's money (its smallest coin): the middle of the cheapest third of what
 * a market sells, a meal or a mug of ale. A day's labour is about ten of it, the yardstick a house is
 * priced by (a craftsman's town house of the 1400s cost some two years of a labourer's wages).
 */
export function worldHomeEverydayPrice(prices: readonly number[]): number {
  const cheap = [...prices].filter((each) => Number.isFinite(each) && each > 0).sort((a, b) => a - b);
  if (!cheap.length) return 1;
  const third = cheap.slice(0, Math.max(1, Math.ceil(cheap.length / 3)));
  return Math.max(1, third[Math.floor((third.length - 1) / 2)]!);
}

/** A day's food as a ruleset's own price list writes it. */
const DAY_FOOD = /^(?:(?:trail |iron |standard |field |day's )?rations?|(?:plain |cheap |simple )?meals?)\b/iu;

/**
 * An everyday price where a ruleset sells its own goods. Its list is swords and potions, so the middle of its cheapest
 * third is a hundred meals (Sonnet D&D playtest, 2026-12-26: 1,400 gold to set out with and an inn at sixteen
 * platinum). Half a day's food where it has one, and never more than the list's own middle.
 */
export function worldRulesetEverydayPrice(goods: ReadonlyArray<{ name: string; price: number }>): number {
  const everyday = worldHomeEverydayPrice(goods.map((one) => one.price));
  const food = goods.flatMap((one) => (one.price > 0 && DAY_FOOD.test(one.name.trim()) ? [one.price] : []));
  return food.length ? Math.max(1, Math.min(everyday, Math.round(Math.min(...food) / 2))) : everyday;
}

const DIST_TIMES: Record<WorldHomeHouse["dist"], number> = {
  rich: 1.7,
  ware: 1.4,
  common: 1,
  craft: 1,
  poor: 0.65,
  cottage: 0.55,
};
const PROSPERITY_TIMES: Record<string, number> = { thriving: 1.25, modest: 1, struggling: 0.7 };
/** Days of a labourer's wage one cell of floor is worth, on each storey. */
const DAYS_PER_CELL = 25;
/** A month's rent is about a hundredth of the price. */
export const WORLD_HOME_RENT_SHARE = 0.01;

/** A round price: two figures, so 6,134 is 6,100 and 87 is 87. */
function roundPrice(value: number): number {
  if (value < 100) return Math.max(1, Math.round(value));
  const step = 10 ** (Math.floor(Math.log10(value)) - 1);
  return Math.round(value / step) * step;
}

/**
 * What a house costs to buy, and a month's rent, in the game's smallest coin: by its floor (cells on
 * each storey), its district, how the town is doing now, and an everyday price of the game's money. A
 * house left empty by the town's past sells for less: it needs work.
 */
export function worldHomeAsk(
  house: WorldHomeHouse,
  prosperity: string | undefined,
  everyday: number,
  empty = false,
): { price: number; rent: number } {
  const floor = house.w * house.d * Math.min(house.st, 4);
  const wage = Math.max(1, everyday) * 10;
  const raw =
    floor *
    DAYS_PER_CELL *
    wage *
    DIST_TIMES[house.dist] *
    (PROSPERITY_TIMES[prosperity ?? ""] ?? 1) *
    (empty ? 0.85 : 1);
  const price = roundPrice(raw);
  return { price, rent: roundPrice(Math.max(1, price * WORLD_HOME_RENT_SHARE)) };
}

/** A coin's name for more than one of it: "20 dollars", "3 taels of silver". A metal or a scrip counts as it is
 *  ("5 gold"), and so does a currency this doesn't know. */
export function coinsNamed(name: string): string {
  return name
    .replace(
      /^(.*?\b)?(dollar|cent|credit|coin|crown|pound|euro|franc|ruble|token|tael|ducat|florin|shilling|mark|centime|rupee|anna|peso|centavo|guilder|escudo|piastre|kopek|button|acorn|bead|shell|cap|chip|bit|feather|pearl|seed|piece|note|bill|pin|ring|disc|gem|scale|nut|stamp|plate|crystal|thaler|denier|obol|sovereign|farthing|nickel|dime|quarter)(?= of |$)/iu,
      "$&s",
    )
    .replace(/\bpenny$/iu, "pence");
}

/** An amount of the smallest coin said in a family's coins, largest first ("61 gold", "6 gold 5 silver"). */
export function worldHomeSaid(
  amount: number,
  /** A `rare` coin is one no price is written in: 10 gold pieces are not told as one platinum piece. */
  family: ReadonlyArray<{ name: string; value: number; one?: string; rare?: boolean }>,
  /** To the last coin, for a purse: a price is said in its two largest coins. */
  all = false,
): string {
  const real = [...family].filter((coin) => coin.value > 0).sort((a, b) => b.value - a.value);
  const usual = real.filter((coin) => !coin.rare);
  const coins = usual.at(-1)?.value === real.at(-1)?.value ? usual : real;
  if (!coins.length) return String(amount);
  let rest = Math.round(amount);
  const parts: string[] = [];
  for (const coin of coins) {
    const count = Math.floor(rest / coin.value);
    if (count > 0) parts.push(`${count} ${count === 1 ? (coin.one ?? coin.name) : coinsNamed(coin.name)}`);
    rest -= count * coin.value;
    if (!all && parts.length === 2) break;
  }
  return parts.join(" ") || `0 ${coinsNamed(coins.at(-1)!.name)}`;
}

const quoted = (text: string) => text.replace(/["\[\]]/g, "").trim();

/** The tag the Engine writes for a home bought or rented at its door, told with the next reply. */
export function worldHomeTag(home: {
  kind?: WorldHome["kind"];
  stations?: WorldHome["stations"];
  shop?: boolean;
  market?: boolean;
  words: string;
  place: string;
  owners: readonly string[];
  how: WorldHomeHow;
  /** The price as said, coins and all ("61 gold"). */
  price?: string;
  status?: WorldHomeStatus;
  key?: string;
  by?: string;
  duty?: string;
  /** The house for the Game Master, in a few words ("two storeys, 3 by 4 bays, a merchants' street"). */
  note?: string;
}): string {
  return `[world: owned="${quoted(home.words)}" place="${quoted(home.place)}" owner="${home.owners
    .map(quoted)
    .join(
      ", ",
    )}" how="${home.how}"${home.price ? ` price="${quoted(home.price)}"` : ""}${home.status ? ` status="${home.status}"` : ""}${
    home.key ? ` house="${home.key}"` : ""
  }${home.how === "provided" && home.by ? ` group="${quoted(home.by)}"` : ""}${home.how === "provided" && home.duty ? ` duty="${quoted(home.duty)}"` : ""}${home.kind ? ` building="${home.kind}"` : ""}${home.stations ? ` stations="${home.stations.join(",") || "none"}"` : ""}${home.shop !== undefined ? ` shop="${home.shop ? "yes" : "no"}"` : ""}${home.market !== undefined ? ` market="${home.market ? "yes" : "no"}"` : ""}${home.note ? ` note="${quoted(home.note)}"` : ""}]`;
}

/** The home tags the Engine has written and the next reply tells, kept on the game. */
export const WORLD_HOMES_PENDING_MAX = 8;
export function worldHomesPendingFromMetadata(metadata: Record<string, unknown>): string[] {
  const raw = metadata.gameHomesPending;
  return Array.isArray(raw)
    ? raw
        .filter(
          (each): each is string =>
            typeof each === "string" && /^\[world: (?:(?:owned|service|duty|breach)=|deed="help" )/u.test(each),
        )
        // (what the clock adds, the end of a unit's orders, may go past what the player's own changes stop at)
        .slice(0, WORLD_HOMES_PENDING_MAX + 2)
    : [];
}

// ── Storage at home (homes step 3): what the party leaves in a home stays there ──

/** The stacks left at each home, by `worldHomeStoreKey`, kept on the game (`gameHomeStores`). */
export type WorldHomeStores = Record<
  string,
  Array<{ id: string; name: string; quantity: number } & Record<string, unknown>>
>;
export const WORLD_HOME_STORE_MAX = 60;
export function worldHomeStoreKey(home: { placeId: string; words: string }): string {
  return `${home.placeId}:${home.words.trim().toLowerCase()}`;
}
export function worldHomeStoresFromMetadata(metadata: Record<string, unknown>): WorldHomeStores {
  const raw = metadata.gameHomeStores;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: WorldHomeStores = {};
  for (const [key, list] of Object.entries(raw as Record<string, unknown>)) {
    if (!Array.isArray(list)) continue;
    out[key] = list.filter(
      (each): each is WorldHomeStores[string][number] =>
        !!each &&
        typeof each === "object" &&
        typeof (each as { id?: unknown }).id === "string" &&
        typeof (each as { name?: unknown }).name === "string" &&
        Number.isInteger((each as { quantity?: unknown }).quantity) &&
        (each as { quantity: number }).quantity > 0,
    );
  }
  return out;
}

/** What is kept at the party's homes, for the Game Master: one line, or none. */
export function worldHomeStoresLine(
  homes: readonly WorldHome[] | undefined,
  stores: WorldHomeStores,
  nameOf: (placeId: string) => string | undefined,
): string | undefined {
  const parts = (homes ?? []).flatMap((home) => {
    const kept = stores[worldHomeStoreKey(home)] ?? [];
    if (!kept.length) return [];
    const things = kept.map((each) => `${each.quantity > 1 ? `${each.quantity} ` : ""}${each.name}`).join(", ");
    return [`${home.words} (${nameOf(home.placeId) ?? "another settlement"}): ${things}`];
  });
  return parts.length
    ? `- Kept at the party's homes (only to be used or taken there): ${parts.join("; ")}.`
    : undefined;
}

// ── Rent due (homes step 4): a rented home's rent comes due each month of game days ──

/** Days in a month of rent. */
export const WORLD_HOME_RENT_DAYS = 30;
/** The rented homes whose next month's rent is due by `day`: the home and the months owed. */
export function worldHomesRentDue(
  homes: readonly WorldHome[] | undefined,
  day: number,
): Array<{ home: WorldHome; months: number }> {
  return (homes ?? []).flatMap((home) => {
    if (!worldHomePaysRent(home) || home.price === undefined) return [];
    const months = Math.floor((day - home.day) / WORLD_HOME_RENT_DAYS);
    return months >= 1 ? [{ home, months }] : [];
  });
}

// ── Land tax (owner 2026-12-22, like Kenshi): land the party owns in or near a settlement is taxed by it ──

/** Days between one land tax and the next. */
export const WORLD_LAND_TAX_DAYS = 30;
/** Months of tax that can go unpaid: at the next one missed, the settlement takes the property. */
export const WORLD_LAND_TAX_GRACE = 1;
const TAX_PROSPERITY: Record<string, number> = { thriving: 1.2, modest: 1, struggling: 0.85 };

/** The share of what owned land is worth that a settlement takes each month: more in a big or thriving place, and a
 *  little of each settlement's own (seeded). Always a small part of what the same building rents for (a tenth to
 *  three tenths of `WORLD_HOME_RENT_SHARE`), so owning stays cheaper than renting: at nearly the rent, bought land
 *  never paid for itself (playtest, 2026-12-22: a capital home's tax was 18 gold a month against 25 gold of rent). */
export function worldLandTaxRate(
  seed: number,
  town: { id: string; rank?: number; prosperity?: string | null },
): number {
  let h = 2166136261 ^ (seed >>> 0);
  for (const c of `tax|${town.id}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
  const own = 0.85 + (((h ^ (h >>> 15)) >>> 0) / 4294967296) * 0.3;
  const size = WORLD_HOME_RENT_SHARE * (0.1 + 0.03 * Math.min(4, Math.max(0, town.rank ?? 0)));
  const rate = size * (TAX_PROSPERITY[town.prosperity ?? ""] ?? 1) * own;
  const [low, high] = [WORLD_HOME_RENT_SHARE * 0.08, WORLD_HOME_RENT_SHARE * 0.3];
  return Math.round(Math.min(high, Math.max(low, rate)) * 100000) / 100000;
}

/** The settlement that taxes land at a place: the place itself when it is one, else the nearest settlement within
 *  `reach` cells (a day's walk); out past that, nobody collects. */
export function worldTaxingTown<P extends { id: string; at: { x: number; y: number }; rank?: number }>(
  places: readonly P[],
  placeId: string,
  reach: number,
): P | undefined {
  const at = places.find((p) => p.id === placeId);
  if (!at) return undefined;
  if (at.rank !== undefined) return at;
  let best: P | undefined;
  let far = reach;
  for (const p of places) {
    if (p.rank === undefined) continue;
    const d = Math.hypot(p.at.x - at.at.x, p.at.y - at.at.y);
    if (d <= far) [best, far] = [p, d];
  }
  return best;
}

/** A month's land tax on property worth `worth`, in the smallest coin. */
export function worldLandTax(worth: number, rate: number): number {
  return Math.max(1, Math.round(Math.max(0, worth) * rate));
}
