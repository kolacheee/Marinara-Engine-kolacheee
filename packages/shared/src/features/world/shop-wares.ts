// What the shops sell besides supplies: every priced thing in the game's item book, each by the trade whose counter it
// lies on. Before, a village's shops sold food, rope and tools only, and every blade or salve took a turn with the
// Game Master (Sonnet playtests, 2026-12-24: clothes shops with nothing but a tent, a charm nobody would buy).
import { marinaraItem, marinaraItemIdByName, type MarinaraItemPlace } from "../marinara-items.js";
import { worldInstrumentNamed } from "./instruments.js";
import type { GameWorld } from "./game-world.js";

/** `arms`: weapons, armour, ammunition and what is thrown; `dress`: clothes and shoes; `remedy`: what heals or cures;
 *  `charm`: worn trinkets and implants; `meal`: food and drink; `paper`: writings; `ride`: animals and bicycles to ride;
 *  `music`: instruments; `sundry`: anything else. */
export type WorldWareTrade = "arms" | "dress" | "remedy" | "charm" | "meal" | "paper" | "ride" | "music" | "sundry";

const WORDS: ReadonlyArray<readonly [WorldWareTrade, RegExp]> = [
  ["sundry", /\b(holy water|water filter|gas mask)\b/u],
  ["ride", /\b(\w*horses?|pony|mules?|donkey|camel|bicycle|bike|motorcycle|scooter)\b/u],
  [
    "remedy",
    /\b(potions?|elixirs?|salves?|balms?|poultices?|bandages?|antidotes?|antitoxins?|tonics?|pills?|patch|spray|first-aid|healer'?s?|trauma|medicines?|tablets|painkillers?|aspirin|herbs?)\b/u,
  ],
  [
    "arms",
    /\b(\w*swords?|\w*blades?|dagger|knife|dirk|\w*axe|mace|\w*hammer|maul|flail|club|staff|spear|lance|pike|halberd|glaive|\w*bow|sling|dart|javelin|jian|dao|machete|pistol|revolver|rifle|shotgun|blaster|gun|ammo|ammunition|arrows?|bolts?|bullets?|rounds|shells|grenades?|armou?r|armou?red|mail|chainmail|breastplate|shield|helm\w*|vest|gauntlets?)\b/u,
  ],
  ["paper", /\b(books?|notebook|scrolls?|maps?|charts?|newspaper|tomes?|pages?|litany|data chip)\b/u],
  [
    "dress",
    /\b(robes?|cloaks?|coats?|suits?|dress|clothes|clothing|sandals|shoes|boots|hats?|gloves|jackets?|trousers|umbrella)\b/u,
  ],
  ["charm", /\b(rings?|amulets?|necklaces?|pendants?|charms?|talismans?|rosary|pocket watch|tokens?|emitter)\b/u],
  [
    "meal",
    /\b(bread|cheese|ale|beer|wine|liquor|spirits|whisk(?:e)?y|brandy|gin|rum|sake|cider|mead|baijiu|soda|juice|milk|tea|coffee|cocoa|sandwich|meals?|breakfast|lunch|supper|dinner|buns?|dumplings?|noodles|rice|soup|broth|porridge|congee|pies?|cakes?|pastr(?:y|ies)|sausages?|eggs?|fish|apples?|water|food|canned|tinned|hard-?tack|jerky|snacks?|rations?|ration bar|stew|fruit|meat)\b/u,
  ],
];
const CATEGORIES: ReadonlyArray<readonly [WorldWareTrade, RegExp]> = [
  ["arms", /weapon|\barm\b|\barms\b|armou?r|shield|ammunition|powder/u],
  ["remedy", /potion|tonic|medicine|remed/u],
  ["dress", /cloth|coat|garment/u],
  ["charm", /ring|wondrous|trinket|jewel/u],
  ["paper", /scroll|book|page/u],
  ["meal", /food|drink|provision/u],
];

/** The settings with laws and licences like today's. */
const OPEN_LAW = new Set<string>(["modern", "jazz_age"]);

/** Whether a shop has it out for anyone to buy: today no counter sells grenades or incendiary rounds (Sonnet modern
 *  playtest, 2026-12-24). The Game Master may still have someone who does. */
export function worldWareOnShelves(name: string, place?: MarinaraItemPlace | null): boolean {
  if (!place || !OPEN_LAW.has(place.setting ?? "")) return true;
  const id = marinaraItemIdByName(name, place);
  const effect = id ? marinaraItem(id)?.consumable?.effect : undefined;
  if (effect?.kind === "bomb") return false;
  return effect?.kind !== "ammo" || ["pierce", "slash", "blunt"].includes(effect.type);
}

/** The trade a ware is sold by. `place`: the setting of a game with Classic Marinara items, whose tables know. */
export function worldWareTrade(name: string, category?: string, place?: MarinaraItemPlace | null): WorldWareTrade {
  const id = place ? marinaraItemIdByName(name, place) : undefined;
  const item = id ? marinaraItem(id) : undefined;
  if (item) {
    // leathers and robes hang at the tailor's and the cordwainer's, whose counters stood empty (playtest, 2026-12-24)
    if (item.kind === "armour" && (item.family === "leathers" || item.family === "robes")) return "dress";
    if (item.kind === "weapon" || item.kind === "armour") return "arms";
    if (item.accessory) return /shield|guard|buckler|cover/iu.test(name) ? "arms" : "charm";
    const kind = item.consumable?.effect.kind;
    // rat poison and lighter fluid are bought off a hardware shelf
    if (kind === "coat" && OPEN_LAW.has(place!.setting ?? "")) return "sundry";
    if (kind === "ammo" || kind === "bomb" || kind === "coat" || kind === "escape") return "arms";
    // what gives strength back in a fight is no loaf: Hard-tack lay beside the rations at twenty times their price
    if (kind === "stamina") return "remedy";
    return /\bwater\b/iu.test(name) ? "meal" : "remedy";
  }
  if (worldInstrumentNamed(name)) return "music";
  const lower = name.toLowerCase();
  const said = category?.toLowerCase() ?? "";
  return (
    CATEGORIES.find(([, words]) => words.test(said))?.[0] ??
    WORDS.find(([, words]) => words.test(lower))?.[0] ??
    "sundry"
  );
}

/** The dearest thing a settlement's shops keep when its rules say nothing of where a thing is sold, in everyday prices:
 *  a hamlet has spears and leather, plate mail takes a capital. */
export const worldWareDearest = (rank: number, everyday: number) => everyday * 20 * 10 ** Math.max(0, rank);

/** What there is to buy where the party is, as the Game Master is told it: a shop whose maker wrote its goods sells those
 *  alone, and a cozy world's shops no weapons, poisons or armor (Sonnet builder playtest, 2026-12-31). */
export function worldMarketBook<
  T extends { entries: ReadonlyArray<{ name: string; entry?: { item?: { category?: string } } }> },
>(book: T, world: GameWorld | null | undefined, at: string | undefined, place?: MarinaraItemPlace | null): T {
  const key = (name: string) => name.trim().toLowerCase();
  const sells = at ? world?.world.places.find((each) => key(each.name) === key(at))?.sells : undefined;
  if (!sells?.length && !world?.edits?.cozy) return book;
  const own = sells?.length ? new Set(sells.map((good) => key(good.name))) : null;
  return {
    ...book,
    entries: book.entries.filter(({ name, entry }) =>
      own ? own.has(key(name)) : worldWareTrade(name, String(entry?.item?.category ?? ""), place) !== "arms",
    ),
  };
}
