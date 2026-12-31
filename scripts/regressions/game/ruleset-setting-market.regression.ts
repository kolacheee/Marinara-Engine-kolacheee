/**
 * A tabletop ruleset with coins and prices that says nothing of who sells its goods (Sonnet Old-School playtest,
 * 2026-12-26: no shop anywhere, and a flask of oil paid for by hand was refused): the setting's places sell them at
 * their list price, the rarer and the dearer in the bigger places only.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  parseRulesetDefinition,
  rulesetItemBook,
  rulesetMarketPlace,
  rulesetMarketQuoter,
  rulesetWithSettingGoods,
  WORLD_STARTER_KITS,
  type RulesetCatalogEntry,
} from "../../../packages/shared/src/index.js";

const read = JSON.parse(
  readFileSync(new URL("../../../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"),
);
const parsed = parseRulesetDefinition(read);
assert.ok(parsed.ok);
const kit = WORLD_STARTER_KITS.find((one) => one.id === "high_fantasy")!;
assert.equal(rulesetWithSettingGoods(parsed.definition, kit), parsed.definition, "a ruleset's own market stands");

const bare = structuredClone(parsed.definition);
delete bare.items!.market;
const unit = bare.items!.currencies![0]!.units.at(-1)!;
bare.items!.plainDay = { amount: 1, unit: unit.id };
const priced = bare.catalogs!.flatMap((one) =>
  one.holds === "items" ? (one.entries ?? []).filter((entry) => entry.item?.cost && !entry.item.service) : [],
);
const [cheap, dear, rare] = priced as [RulesetCatalogEntry, RulesetCatalogEntry, RulesetCatalogEntry];
const ranks = bare.items!.rarities!;
for (const entry of [cheap, dear]) entry.item!.rarity = ranks[0]!.id;
rare.item!.rarity = ranks.at(-1)!.id;
for (const entry of [cheap, dear, rare]) delete entry.item!.sold;
cheap.item!.cost = { amount: 1, unit: unit.id };
dear.item!.cost = { amount: 500, unit: unit.id };

const sold = rulesetWithSettingGoods(bare, kit);
const market = sold.items!.market!;
assert.ok(market && !bare.items!.market, "the setting's places sell the ruleset's goods");
const book = rulesetItemBook(sold, Object.fromEntries(sold.catalogs!.map((one) => [one.id, one.entries ?? []])), {
  actor: "game-master",
});
const at = (size: string, name: string) => {
  const quote = rulesetMarketQuoter(sold, book, rulesetMarketPlace(market, size)!, () => true).quote({
    item: name,
    count: 1,
    stacks: [],
  });
  return quote.ok ? "sold" : quote.reason;
};
const [least, most] = [market.places[0]!.id, market.places.at(-1)!.id];
assert.equal(at(least, cheap.label), "sold");
assert.equal(at(least, dear.label), "not-here");
assert.equal(at(most, dear.label), "sold");
assert.notEqual(at(least, rare.label), "sold");
// They buy it back too, for less, also where they do not stock it themselves (Pathfinder playtest N34, 2026-12-31).
const back = rulesetMarketQuoter(sold, book, rulesetMarketPlace(market, least)!, () => true).sale({
  item: dear.label,
  count: 1,
  stacks: [],
});
assert.ok(back.ok && back.worth > 0 && market.buyBack! < 1);
console.log("ruleset setting market: ok");
