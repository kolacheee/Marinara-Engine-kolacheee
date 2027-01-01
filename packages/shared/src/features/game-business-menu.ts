// A business's menu and its customers' tastes (design "Company business menus and customer tastes", 2027-01-01):
// customers choose from a short menu by what they want today, regulars tire of a dish sold to most of them, a daily
// special draws one more, and a dish sold often at fine quality can become the house's signature.

/** What a customer may want of a dish or a drink. */
export const COMPANY_TASTE_TAGS = Object.freeze([
  "fish",
  "meat",
  "grain",
  "greens",
  "sweet",
  "spicy",
  "dairy",
  "eggs",
  "hot",
  "cold",
  "strong",
  "light",
] as const);
export type CompanyTasteTag = (typeof COMPANY_TASTE_TAGS)[number];

/** The tastes a customer may ask of each thing a business serves: of a meal, a dish's kind; of a drink, its strength
 *  or sweetness. Trades that serve neither keep no menu. */
export const COMPANY_USE_TASTES: Readonly<Partial<Record<string, readonly CompanyTasteTag[]>>> = Object.freeze({
  meal: ["fish", "meat", "grain", "greens", "sweet", "spicy", "dairy", "eggs", "hot", "cold"],
  drink: ["strong", "light", "sweet", "spicy", "hot", "cold"],
});

/** Items on a menu: this many, one more per rank of the place, up to the most; a stall offers the fewest. */
export const COMPANY_MENU_BASE = 3;
export const COMPANY_MENU_MAX = 8;
/** A customer who finds what they want pays this much more. */
export const COMPANY_TASTE_MATCH = 1.25;
/** Today's special sells for this much more. */
export const COMPANY_SPECIAL_MARKUP = 1.15;
/** An item bought by more than this share of a day's customers loses appeal the next day. */
export const COMPANY_BORED_SHARE = 0.6;
/** How much appeal it loses a day, the least it falls to, and how much it gets back a day when rested. */
export const COMPANY_BORED_STEP = 0.05;
export const COMPANY_BORED_FLOOR = 0.8;
export const COMPANY_BORED_REST = 0.1;
/** Fine or better servings sold before a dish may be named the house's signature, and the customers it then draws. */
export const COMPANY_SIGNATURE_SOLD = 50;
/** ...on this many different days: a signature is what the house has served well for three weeks. */
export const COMPANY_SIGNATURE_DAYS = 21;
export const COMPANY_SIGNATURE_DRAW = 1.1;
/** A special that suits the season draws this many more customers. */
export const COMPANY_SPECIAL_DRAW = 1.1;

/** A business's menu as kept on its building. Names are lower case. */
export interface CompanyMenu {
  /** Kept on the menu whatever the store holds (shown sold out when it has none). */
  pinned?: string[];
  /** Today's special. */
  special?: string;
  /** The house's signature dish. */
  signature?: string;
  /** How much regulars still like each item, 1 fresh to COMPANY_BORED_FLOOR. Absent: 1. */
  appeal?: Record<string, number>;
  /** Fine or better pieces sold of each item, toward a signature. */
  fine?: Record<string, number>;
  /** Days on which fine or better pieces of each item were sold. */
  fineDays?: Record<string, number>;
  /** What customers asked for this week and went without, by tag (the panel's hint of what to cook). */
  missed?: Partial<Record<CompanyTasteTag, number>>;
  /** Sold this week, by item (the default menu's pick of what sells). */
  week?: Record<string, number>;
  /** The day the week's counts began. */
  weekFrom?: number;
  /** Last week's sales, by item: what the cooks keep in stock for, while this week's counts are still low. */
  lastWeek?: Record<string, number>;
  /** Customers who came on the last day served, served or not: what the cooks keep in stock for. */
  demand?: number;
  /** What the journal was last told ran out, and the dishes it was told could become the signature. */
  soldOutTold?: string[];
  signatureTold?: string[];
}

/** Who eats in the town: its staple tastes from its land and work, the season, how well off it is, a feast day. */
export interface CompanyDiners {
  staples: CompanyTasteTag[];
  season?: "winter" | "spring" | "summer" | "autumn";
  /** The share of customers who are well off (they want fine goods and pay for them), 0..1. */
  rich?: number;
  feast?: boolean;
}

const TAGS: ReadonlyArray<readonly [CompanyTasteTag, RegExp]> = [
  [
    "fish",
    /\b(fish\w*|eel|trout|salmon|cod|herring|carp|crab|shrimp|prawn|oyster|clam|mussel|sushi|squid|tuna|kipper|roe|anchov\w*|sardine|seafood|chowder)\b/iu,
  ],
  [
    "meat",
    /\b(meat\w*|beef|pork|mutton|lamb|venison|boar|sausage\w*|bacon|ham|jerky|steak|chicken|duck|goose|rabbit|hare|roast|kebab|brisket|rib\w*|pâté|pate|burger\w*|haggis|bratwurst|salami|vat-?meat|skewer\w*)\b/iu,
  ],
  [
    "grain",
    /\b(bread|loaf|loaves|porridge|rice|noodle\w*|bun\w*|dumpling\w*|pie\w*|cake\w*|biscuit\w*|flatbread|pasta|oat\w*|barley|tortilla\w*|pancake\w*|congee|ramen|udon|gruel|hardtack|ration\w*|pizza|sandwich\w*|pastr\w*|protein meal)\b/iu,
  ],
  [
    "greens",
    /\b(veg\w*|salad|cabbage|turnip\w*|bean\w*|pea\w*|greens|herb\w*|mushroom\w*|leek\w*|onion\w*|potato\w*|carrot\w*|kimchi|pickle\w*|lentil\w*|tofu|algae|seaweed|kelp|sauerkraut|root\w*)\b/iu,
  ],
  [
    "sweet",
    /\b(honey\w*|cake\w*|tart\w*|sweet\w*|jam|cand\w*|sugar\w*|fruit\w*|apple\w*|berr\w*|pudding\w*|mead|syrup|chocolate|cocoa|custard|biscuit\w*|pastr\w*|dessert\w*|liqueur)\b/iu,
  ],
  [
    "spicy",
    /\b(spic\w*|pepper\w*|chil+i\w*|curr\w*|mustard|ginger|hot sauce|jerk|szechuan|sichuan|kimchi|wasabi|horseradish|masala)\b/iu,
  ],
  ["dairy", /\b(milk\w*|cheese\w*|butter\w*|cream\w*|yogh?urt|curd\w*|custard|kefir|ghee|paneer)\b/iu],
  ["eggs", /\b(egg\w*|omelet\w*|omelette\w*|quiche|frittata|custard)\b/iu],
  [
    "hot",
    /\b(stew\w*|soup\w*|broth|porridge|roast\w*|hot|tea|coffee|caf|cocoa|mulled|grog|toddy|noodle\w*|congee|ramen|udon|chowder|pie\w*|hotpot|curr\w*|baked|grilled|fried|synth-?caf)\b/iu,
  ],
  [
    "cold",
    /\b(salad|ice\w*|cold|chilled|pickle\w*|sushi|lemonade|juice|sherbet|soda|water|cooler|iced|kvass|cider)\b/iu,
  ],
  [
    "strong",
    /\b(spirit\w*|whisk\w*|brandy|rum|vodka|gin|moonshine|liquor|schnapps|baijiu|absinthe|grog|shochu|soju|tequila|mezcal|bourbon|rotgut|hooch|stout|porter|strong|aquavit)\b/iu,
  ],
  [
    "light",
    /\b(ale|beer|lager|cider|wine|tea|juice|water|soda|lemonade|milk|kvass|small beer|sake|perry|mead|pale|kombucha|sparkling)\b/iu,
  ],
];

/** The tags a good carries, read off its name (and its recipe's inputs, where known). */
export function companyGoodTags(name: string, inputs: readonly string[] = []): CompanyTasteTag[] {
  const words = [name, ...inputs].join(" ");
  return TAGS.filter(([, re]) => re.test(words)).map(([tag]) => tag);
}

/** The staple tastes of a place, from what its land gives and what its people do. */
export function companyStaples(landKinds: readonly string[], words = ""): CompanyTasteTag[] {
  const out = new Set<CompanyTasteTag>();
  if (landKinds.includes("fish") || /\b(port|harbou?r|fish\w*|coast\w*|dock\w*|pier|bay|wharf)\b/iu.test(words))
    out.add("fish");
  if (landKinds.includes("game") || /\b(hunt\w*|ranch\w*|cattle|herd\w*|butcher\w*)\b/iu.test(words)) out.add("meat");
  if (landKinds.includes("crop") || /\b(farm\w*|mill\w*|grain|wheat|rice|field\w*)\b/iu.test(words)) out.add("grain");
  if (/\b(mine|mining|quarry|forge|foundry|smelt\w*|camp|barracks|fort\w*|garrison|works)\b/iu.test(words)) {
    out.add("meat");
    out.add("strong");
  }
  if (/\b(orchard\w*|vineyard\w*|garden\w*|market)\b/iu.test(words)) out.add("greens");
  if (!out.size) out.add("grain");
  return [...out];
}

/** The season pushes what people want: hot and heavy in winter, cold and light in summer. */
const SEASON: Readonly<Record<NonNullable<CompanyDiners["season"]>, CompanyTasteTag[]>> = {
  winter: ["hot", "meat", "strong"],
  spring: ["greens", "eggs", "light"],
  summer: ["cold", "light", "fish"],
  autumn: ["hot", "sweet", "grain"],
};

/** What the town wants today, by weight: its staples first, then the season's pull, then a feast's. */
export function companyDinersWants(diners: CompanyDiners): Array<readonly [CompanyTasteTag, number]> {
  const w = new Map<CompanyTasteTag, number>();
  const add = (tag: CompanyTasteTag, n: number) => w.set(tag, (w.get(tag) ?? 0) + n);
  for (const tag of diners.staples) add(tag, 3);
  for (const tag of diners.season ? SEASON[diners.season] : []) add(tag, 2);
  if (diners.feast) {
    add("sweet", 3);
    add("meat", 1);
  }
  // any taste now and then, so a menu of many things is never wasted
  for (const tag of COMPANY_TASTE_TAGS) add(tag, 0.4);
  return [...w];
}

const hash = (seed: number, n: number) => {
  let x = Math.imul(seed ^ Math.imul(n + 1, 2654435761), 2246822519) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 3266489917) >>> 0;
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
};

/** One customer: one or two tags they want, and whether they are well off. Deterministic from the day's seed. */
export function companyCustomer(
  wants: ReadonlyArray<readonly [CompanyTasteTag, number]>,
  rich: number,
  seed: number,
  n: number,
): { tags: CompanyTasteTag[]; rich: boolean } {
  const total = wants.reduce((s, [, w]) => s + w, 0);
  const draw = (r: number) => {
    let at = r * total;
    for (const [tag, w] of wants) if ((at -= w) <= 0) return tag;
    return wants[wants.length - 1]![0];
  };
  const a = draw(hash(seed, n * 3));
  const tags = hash(seed, n * 3 + 1) < 0.5 ? [a, draw(hash(seed, n * 3 + 2))] : [a];
  return { tags: [...new Set(tags)], rich: hash(seed, n * 3 + 7) < rich };
}

/** How many items a business's menu holds. */
export function companyMenuSize(kind: string, rank: number, trade?: string): number {
  if (kind === "stall") return COMPANY_MENU_BASE;
  const most = trade === "bathhouse" || trade === "gaming" ? 4 : COMPANY_MENU_MAX;
  return Math.min(most, COMPANY_MENU_BASE + Math.max(0, rank));
}

/** Today's menu: the pinned items, then what sold best this week, then what the store has most of, each of a use
 *  the trade serves, up to the menu's size. */
export function companyMenuToday(args: {
  menu: CompanyMenu | undefined;
  /** What the store holds that the trade could serve: name (any case) and pieces. */
  stock: ReadonlyArray<{ name: string; quantity: number; use?: string }>;
  size: number;
}): string[] {
  const menu = args.menu ?? {};
  const out: string[] = [];
  const add = (name: string) => {
    const key = name.toLowerCase();
    if (out.length < args.size && !out.includes(key)) out.push(key);
  };
  for (const name of menu.pinned ?? []) add(name);
  if (menu.signature) add(menu.signature);
  const have = new Map<string, number>();
  for (const s of args.stock)
    if (s.quantity > 0) have.set(s.name.toLowerCase(), (have.get(s.name.toLowerCase()) ?? 0) + s.quantity);
  const week = menu.week ?? {};
  const ranked = [...have]
    .sort((a, b) => (week[b[0]] ?? 0) - (week[a[0]] ?? 0) || b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
  // one of each thing the trade serves first (a tavern's menu always has a meal and a drink), then the rest
  const useOf = new Map(args.stock.map((s) => [s.name.toLowerCase(), s.use]));
  const covered = new Set(out.map((name) => useOf.get(name)));
  for (const name of ranked) {
    const use = useOf.get(name);
    if (!covered.has(use)) {
      covered.add(use);
      add(name);
    }
  }
  for (const name of ranked) add(name);
  return out;
}

/** The day's special when the player set none: the menu item in stock that best fits what the town wants today. */
export function companySpecialToday(
  menu: readonly string[],
  stocked: ReadonlySet<string>,
  diners: CompanyDiners,
  tagsOf: (name: string) => readonly CompanyTasteTag[],
): string | undefined {
  const wants = new Map(companyDinersWants(diners));
  let best: string | undefined;
  let score = 0;
  for (const name of menu) {
    if (!stocked.has(name)) continue;
    const s = tagsOf(name).reduce((sum, tag) => sum + (wants.get(tag) ?? 0), 0);
    if (s > score) {
      score = s;
      best = name;
    }
  }
  return best;
}

/** After a day: regulars tire of what most of them had and warm again to the rest; fine pieces count toward a
 *  signature; the week's sales and missed wants are kept. Changes `menu` in place. */
export function companyMenuAfter(
  menu: CompanyMenu,
  day: number,
  result: {
    served: number;
    customers?: number;
    sold: Record<string, number>;
    fineSold?: Record<string, number>;
    missed?: Partial<Record<CompanyTasteTag, number>>;
  },
  /** How quickly this trade's customers tire: 2 for an eating house, 0.5 for a brewery's buyers. */
  bored = 1,
  /** Items on today's menu. */
  offered: readonly string[] = [],
  /** Pieces one customer takes (a brewery's buyer takes four). */
  each = 1,
): void {
  if (menu.weekFrom === undefined || day - menu.weekFrom >= 7) {
    if (menu.week && Object.keys(menu.week).length) menu.lastWeek = menu.week;
    menu.weekFrom = day;
    menu.week = {};
    menu.missed = {};
  }
  const sold: Record<string, number> = {};
  for (const [name, n] of Object.entries(result.sold)) sold[name.toLowerCase()] = (sold[name.toLowerCase()] ?? 0) + n;
  const appeal = (menu.appeal ??= {});
  for (const name of new Set([...Object.keys(appeal), ...Object.keys(sold), ...offered])) {
    const share = result.served ? (sold[name] ?? 0) / each / result.served : 0;
    const now = appeal[name] ?? 1;
    const step = COMPANY_BORED_STEP * bored * (menu.signature === name ? 0.5 : 1);
    const next =
      share > COMPANY_BORED_SHARE ? Math.max(COMPANY_BORED_FLOOR, now - step) : Math.min(1, now + COMPANY_BORED_REST);
    if (next >= 1) delete appeal[name];
    else appeal[name] = Math.round(next * 1000) / 1000;
  }
  menu.demand = result.customers ?? menu.demand;
  const week = (menu.week ??= {});
  for (const [name, n] of Object.entries(sold)) week[name] = (week[name] ?? 0) + n;
  const fine = (menu.fine ??= {});
  const fineDays = (menu.fineDays ??= {});
  for (const [name, n] of Object.entries(result.fineSold ?? {})) {
    const key = name.toLowerCase();
    fine[key] = (fine[key] ?? 0) + n / each;
    if (n > 0) fineDays[key] = (fineDays[key] ?? 0) + 1;
  }
  const missed = (menu.missed ??= {});
  for (const [tag, n] of Object.entries(result.missed ?? {}) as Array<[CompanyTasteTag, number]>)
    missed[tag] = (missed[tag] ?? 0) + n;
}

/** Whether an item may be named the house's signature. */
export function companySignatureReady(menu: CompanyMenu | undefined, name: string): boolean {
  const key = name.toLowerCase();
  return (menu?.fine?.[key] ?? 0) >= COMPANY_SIGNATURE_SOLD && (menu?.fineDays?.[key] ?? 0) >= COMPANY_SIGNATURE_DAYS;
}

/** A special sells "well" in a day from this many servings: the journal says so. */
export const COMPANY_SPECIAL_NEWS = 8;

/** Journal lines about a business's day with a menu: a dish kept on the menu running out (told again only when what
 *  ran out changes), a special that sold well, and a dish that has sold well enough to become the house's signature
 *  (told once). Keeps what it told on the menu. */
export function companyMenuNews(
  house: string,
  menu: CompanyMenu,
  day: { soldOut?: readonly string[]; special?: string; sold: Readonly<Record<string, number>> },
): string[] {
  const lines: string[] = [];
  const out = [...(day.soldOut ?? [])].sort();
  const told = menu.soldOutTold ?? [];
  if (out.length && out.join("|") !== told.join("|"))
    lines.push(
      `${out.map((n) => n[0]!.toUpperCase() + n.slice(1)).join(" and ")} ran out at ${house}, and the regulars who came for ${out.length === 1 ? "it" : "them"} were let down.`,
    );
  if (out.length) menu.soldOutTold = out;
  else delete menu.soldOutTold;
  if (day.special) {
    const n = Object.entries(day.sold).reduce(
      (sum, [name, count]) => sum + (name.toLowerCase() === day.special ? count : 0),
      0,
    );
    if (n >= COMPANY_SPECIAL_NEWS) lines.push(`Today's special at ${house}, ${day.special}, sold ${n} servings.`);
  }
  for (const name of Object.keys(day.sold).map((n) => n.toLowerCase())) {
    if (menu.signature === name || menu.signatureTold?.includes(name) || !companySignatureReady(menu, name)) continue;
    menu.signatureTold = [...(menu.signatureTold ?? []), name];
    lines.push(
      `${name[0]!.toUpperCase() + name.slice(1)} has sold well enough to become the house signature at ${house}.`,
    );
  }
  return lines;
}
