// A tabletop ruleset without coins of its own, played in a setting that has money: the setting's coins, its shop and
// what a day's food costs there become part of the rules the game is played by. A game of Call of Cthulhu in London in
// 1926 pays in shillings and buys an umbrella, and one in Chicago in dollars; before this neither had a shop at all.
// A ruleset with currencies keeps its own (Dungeons & Dragons' gold is no kit's to change), and one that prices its
// goods without saying who sells them gets the setting's places to sell them in (`withSettingMarket`).
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { gameWorldKitFromMetadata, type WorldKit } from "../../schemas/world-kit.schema.js";
import { worldKitItems } from "./kit-items.js";
import { WORLD_SHOP_PAYS } from "./market.js";
import { WORLD_STARTER_KITS } from "./starter-kits.js";
import { worldMealPrice } from "./supplies.js";

/** The catalog the setting's goods are in. No server file holds it: its entries are in the definition itself. */
export const RULESET_SETTING_CATALOG = "setting_goods";

/** Whether something that names its settings belongs in this one. A setting of somebody's own has everything. */
const belongs = (settings: readonly string[] | undefined, kit: string) =>
  !settings || settings.includes(kit) || !WORLD_STARTER_KITS.some((one) => one.id === kit);

/** The ruleset without the creatures of other settings: no robots in a medieval forest. */
function withSettingCreatures(definition: RulesetDefinition, kit: WorldKit): RulesetDefinition {
  const { cya } = definition;
  const fits = (entry: { creature?: { settings?: string[] } }) => belongs(entry.creature?.settings, kit.id);
  const catalogs = definition.catalogs?.some((one) => one.entries?.some((entry) => !fits(entry)))
    ? definition.catalogs.map((one) => (one.entries ? { ...one, entries: one.entries.filter(fits) } : one))
    : definition.catalogs;
  const creatures = cya?.foes.creatures.filter((one) => belongs(one.settings, kit.id));
  // Where a setting would be left with no grade at all, it keeps them all.
  const some = cya?.foes.grades?.filter((one) => belongs(one.settings, kit.id));
  const grades = some?.length ? some : cya?.foes.grades;
  const foes =
    cya && (creatures!.length < cya.foes.creatures.length || (grades?.length ?? 0) < (cya.foes.grades?.length ?? 0))
      ? { grades: grades!, creatures: creatures! }
      : undefined;
  if (!foes && catalogs === definition.catalogs) return definition;
  return { ...definition, ...(catalogs ? { catalogs } : {}), ...(foes ? { cya: { ...cya!, foes } } : {}) };
}

/** Beasts to ride or to carry, which any town's market has, whatever they cost; a war horse is a city's. */
const MARKET_BEAST = /^(?!.*\bwar).*\b(?:horse|pony|mule|donkey|camel|ox)\b/iu;

/** Things no shop has, by the word a ruleset ranks them with. */
const NEVER_SOLD = /unique|artifact|legendary|relic/iu;

// On the market itself: the package can be loaded twice (from its sources and built), each with a list of its own.
const SETTING_MARKET = Symbol.for("marinara.settingMarket");

/** Whether a market is the setting's, put into a ruleset that wrote none: its list says nothing of inns and bakers. */
export const isSettingMarket = (market: object | undefined): boolean => !!market && SETTING_MARKET in market;
const asSettingMarket = <T extends object>(market: T): T =>
  Object.defineProperty({ ...market }, SETTING_MARKET, { value: true });

/** A ruleset with coins and prices and no market of its own: its goods are sold in the setting's places at their list
 *  price, the rarer the bigger the place. Without one there was no shop at all, and a thing a use spends that was paid
 *  for by hand was refused (Sonnet Old-School playtest, 2026-12-26). */
function withSettingMarket(definition: RulesetDefinition, kit: WorldKit): RulesetDefinition {
  const { items } = definition;
  const places = worldKitItems(kit)?.definition.items?.market?.places;
  if (!items?.currencies?.length || items.market || !places?.length) return definition;
  const priced = definition.catalogs?.some(
    (one) =>
      one.holds === "items" &&
      (!one.entries || one.entries.some((entry) => entry.item?.cost || (items.plainDay && entry.item?.worth))),
  );
  if (!priced) return definition;
  const last = places.length - 1;
  const never = (items.rarities ?? []).filter((one) => NEVER_SOLD.test(`${one.id} ${one.label}`));
  const sold = (items.rarities ?? []).flatMap((one, index) =>
    index < 1 || never.includes(one)
      ? []
      : [{ filter: { rarity: one.id }, place: places[Math.max(0, index < 2 ? last - 1 : last)]!.id }],
  );
  // What costs a season's food is on no hamlet's shelf.
  const units = items.currencies.flatMap((family) => family.units);
  const coin = (id: string | undefined) => units.find((unit) => unit.id === id)?.value ?? 0;
  const day = (items.plainDay?.amount ?? 0) * coin(items.plainDay?.unit);
  const catalogs =
    day > 0
      ? definition.catalogs?.map((one) =>
          one.holds !== "items" || !one.entries
            ? one
            : {
                ...one,
                entries: one.entries.map((entry) => {
                  const { item } = entry;
                  const days = item?.cost ? (item.cost.amount * coin(item.cost.unit)) / day : 0;
                  const dear = days >= 150 ? last - 1 : days >= 40 ? 1 : 0;
                  // (a town of the start sold no horse: Old-School playtest N108, 2027-01-02)
                  const rank = MARKET_BEAST.test(entry.label) ? Math.min(dear, 2) : dear;
                  return !item || item.sold || item.rarity !== items.rarities?.[0]?.id || rank < 1 || rank > last
                    ? entry
                    : { ...entry, item: { ...item, sold: { place: places[rank]!.id } } };
                }),
              },
        )
      : definition.catalogs;
  const market: NonNullable<NonNullable<RulesetDefinition["items"]>["market"]> = {
    prices: [
      { id: "cheap", label: "cheap", times: 0.75 },
      { id: "fair", label: "fair", times: 1, default: true },
      { id: "dear", label: "dear", times: 1.5 },
    ],
    places,
    // The story's shops buy what the map's do: every sale was refused, and the story counted out the coins all the
    // same (Pathfinder playtest N34, 2026-12-31).
    buyBack: WORLD_SHOP_PAYS,
    ...(sold.length ? { sold } : {}),
    ...(never.length ? { unsold: never.map((one) => ({ rarity: one.id })) } : {}),
  };
  return { ...definition, ...(catalogs ? { catalogs } : {}), items: { ...items, market: asSettingMarket(market) } };
}

/** The ruleset with the setting's money and goods in it, or the ruleset as it is. */
export function rulesetWithSettingGoods(
  ruleset: RulesetDefinition,
  kit: WorldKit | null | undefined,
): RulesetDefinition {
  if (!kit) return ruleset;
  const definition = withSettingCreatures(ruleset, kit);
  if (definition.items?.currencies?.length) return withSettingMarket(definition, kit);
  const goods = worldKitItems(kit);
  const theirs = goods?.definition.items;
  const units = theirs?.currencies?.[0]?.units;
  if (!goods || !theirs || !units?.length) return definition;
  const { items } = definition;
  const smallest = units.reduce((least, unit) => (unit.value < least.value ? unit : least));
  const had = new Set(items?.categories.map((one) => one.id));
  return {
    ...definition,
    items: {
      ...(items ?? theirs),
      categories: [...(items?.categories ?? []), ...theirs.categories.filter((one) => !had.has(one.id))],
      currencies: theirs.currencies,
      ...(theirs.market ? { market: asSettingMarket(theirs.market) } : {}),
      plainDay: { amount: Math.max(1, Math.round(worldMealPrice(kit) / smallest.value)), unit: smallest.id },
      ...(WORLD_STARTER_KITS.some((one) => one.id === kit.id) ? { setting: kit.id } : {}),
    },
    catalogs: [
      ...(definition.catalogs ?? []),
      {
        id: RULESET_SETTING_CATALOG,
        label: kit.label,
        holds: "items",
        entries: Object.values(goods.entries).flat(),
      } as NonNullable<RulesetDefinition["catalogs"]>[number],
    ],
  };
}

const kept = new WeakMap<RulesetDefinition, Map<string, RulesetDefinition>>();
const KEPT_MAX = 8;

/** The same for a game, by its metadata: one object for one setting, so what is kept by a definition stays kept. */
export function rulesetInSetting(
  definition: RulesetDefinition,
  metadata: Record<string, unknown> | null | undefined,
): RulesetDefinition {
  if (metadata?.gameWorldKit == null) return definition;
  const key = JSON.stringify(metadata.gameWorldKit);
  let settings = kept.get(definition);
  if (!settings) kept.set(definition, (settings = new Map()));
  let found = settings.get(key);
  if (!found) {
    found = rulesetWithSettingGoods(definition, gameWorldKitFromMetadata(metadata));
    if (settings.size >= KEPT_MAX) settings.delete(settings.keys().next().value!);
    settings.set(key, found);
  }
  return found;
}
