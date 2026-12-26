// A tabletop ruleset without coins of its own, played in a setting that has money: the setting's coins, its shop and
// what a day's food costs there become part of the rules the game is played by. A game of Call of Cthulhu in London in
// 1926 pays in shillings and buys an umbrella, and one in Chicago in dollars; before this neither had a shop at all.
// A ruleset with currencies keeps its own (Dungeons & Dragons' gold is no kit's to change).
import type { RulesetDefinition } from "../../schemas/ruleset.schema.js";
import { gameWorldKitFromMetadata, type WorldKit } from "../../schemas/world-kit.schema.js";
import { worldKitItems } from "./kit-items.js";
import { worldMealPrice } from "./supplies.js";

/** The catalog the setting's goods are in. No server file holds it: its entries are in the definition itself. */
export const RULESET_SETTING_CATALOG = "setting_goods";

/** The ruleset with the setting's money and goods in it, or the ruleset as it is. */
export function rulesetWithSettingGoods(
  definition: RulesetDefinition,
  kit: WorldKit | null | undefined,
): RulesetDefinition {
  if (!kit || definition.items?.currencies?.length) return definition;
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
      ...(theirs.market ? { market: theirs.market } : {}),
      plainDay: { amount: Math.max(1, Math.round(worldMealPrice(kit) / smallest.value)), unit: smallest.id },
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
  if (metadata?.gameWorldKit == null || definition.items?.currencies?.length) return definition;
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
