// A tabletop ruleset with no coins of its own is played with the money and the shop of the game's setting, and prices
// its own things in days of plain food (Capability API 1.885).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  parseRulesetDefinition,
  rulesetInSetting,
  rulesetItemBook,
  RULESET_SETTING_CATALOG,
  WORLD_STARTER_KITS,
  worldMealPrice,
  type RulesetDefinition,
  type WorldKit,
} from "../../../packages/shared/src/index.js";

const doc = () =>
  JSON.parse(
    readFileSync(new URL("../../../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"),
  ) as Record<string, any>;
const own = parseRulesetDefinition(doc());
assert.ok(own.ok);
const kitOf = (id: string) => {
  const kit = (WORLD_STARTER_KITS as readonly WorldKit[]).find((one) => one.id === id);
  assert.ok(kit, id);
  return kit;
};
const twenties = { gameWorldKit: kitOf("the_1920s") };
// Coins of its own stay: Gravewatch pays in pennies wherever it is played.
assert.equal(rulesetInSetting(own.definition, twenties), own.definition);

const small = doc();
small.items = {
  categories: [{ id: "arm", label: "Arm" }],
  native: false,
};
small.catalogs = [
  {
    id: "arms",
    label: "Arms",
    holds: "items",
    entries: [
      { id: "revolver", label: "Service pistol", item: { category: "arm", worth: 70 } },
      { id: "knife", label: "Boot knife", item: { category: "arm", worth: 9 } },
      { id: "ray", label: "Ray gun", item: { category: "arm", worth: 90, settings: ["space_opera"] } },
      { id: "relic", label: "Bone flute", item: { category: "arm" } },
    ],
  },
];
delete small.startingGear;
delete small.combat;
const parsed = parseRulesetDefinition({
  schemaVersion: small.schemaVersion,
  id: "small",
  version: 1,
  name: "Small",
  coverage: { ...small.coverage, combat: false },
  resolution: small.resolution,
  sheet: { ...small.sheet, builder: undefined },
  rests: [],
  gm: { ...small.gm, sheetSummary: undefined },
  items: small.items,
  catalogs: small.catalogs,
});
assert.ok(parsed.ok, JSON.stringify(parsed).slice(0, 2000));
const bare = parsed.definition;
assert.equal(rulesetInSetting(bare, {}), bare, "no setting, no money");
const entriesOf = (definition: RulesetDefinition) =>
  Object.fromEntries((definition.catalogs ?? []).map((catalog) => [catalog.id, catalog.entries ?? []]));
const costOf = (book: ReturnType<typeof rulesetItemBook>, name: string) => {
  const item = book.entries.find((one) => one.name === name)?.entry.item;
  return item?.cost && `${item.cost.amount} ${item.cost.unit}`;
};

const played = rulesetInSetting(bare, twenties);
assert.equal(rulesetInSetting(bare, structuredClone(twenties)), played, "one object for one setting");
assert.equal(played.items!.native, false, "its own rules on items stay");
assert.deepEqual(played.items!.plainDay, { amount: worldMealPrice(twenties.gameWorldKit), unit: "cent" });
const book = rulesetItemBook(played, entriesOf(played));
assert.ok(book.coins.some((coin) => coin.name === "dollar"));
assert.equal(costOf(book, "Service pistol"), "25 dollar");
assert.equal(costOf(book, "Boot knife"), "3 dollar");
assert.equal(costOf(book, "Bone flute"), undefined, "only found");
const umbrella = book.entries.filter((one) => one.catalogId === RULESET_SETTING_CATALOG);
assert.ok(umbrella.length > 10 && umbrella.every((one) => one.entry.item?.cost));
// The dearer, the bigger the place that has it.
const sold = (name: string) => book.entries.find((one) => one.name === name)?.entry.item?.sold?.place;
assert.equal(sold("Boot knife"), undefined);
assert.equal(sold("Service pistol"), played.items!.market!.places[1]!.id);

// The same file in our own day.
const today = rulesetInSetting(bare, { gameWorldKit: kitOf("modern_day") });
assert.equal(costOf(rulesetItemBook(today, entriesOf(today)), "Service pistol"), "490 dollar");

// A thing of another setting has no price there, and its creatures do not walk there.
assert.equal(costOf(book, "Ray gun"), undefined);
const later = rulesetInSetting(bare, { gameWorldKit: kitOf("space_opera") });
assert.ok(costOf(rulesetItemBook(later, entriesOf(later)), "Ray gun"));
const wild = {
  ...bare,
  cya: {
    foes: {
      grades: [
        { id: "halberdier", settings: ["high_fantasy"] },
        { id: "trooper", settings: ["space_opera"] },
      ],
      creatures: [{ id: "dog" }, { id: "robot", settings: ["space_opera"] }],
    },
  },
} as unknown as RulesetDefinition;
const walk = (kit: string) =>
  rulesetInSetting(wild, { gameWorldKit: kitOf(kit) }).cya!.foes.creatures.map((one) => one.id);
assert.deepEqual([walk("high_fantasy"), walk("space_opera")], [["dog"], ["dog", "robot"]]);
const grades = (kit: string) =>
  rulesetInSetting(wild, { gameWorldKit: kitOf(kit) }).cya!.foes.grades.map((one) => one.id);
assert.deepEqual([grades("high_fantasy"), grades("space_opera")], [["halberdier"], ["trooper"]]);
assert.equal(grades("modern_day").length, 2, "a setting left with nobody keeps them all");

// A bestiary's creatures (board fights) go by the same rule, and the catalog keeps its other entries.
const kennel = {
  ...bare,
  catalogs: [
    {
      id: "beasts",
      holds: "bestiary",
      entries: [
        { id: "dog", label: "Dog", creature: {} },
        { id: "robot", label: "Robot", creature: { settings: ["space_opera"] } },
      ],
    },
  ],
} as unknown as RulesetDefinition;
const beasts = (kit: string) =>
  rulesetInSetting(kennel, { gameWorldKit: kitOf(kit) })
    .catalogs!.filter((one) => one.id === "beasts")
    .flatMap((one) => one.entries.map((each) => each.id));
assert.deepEqual([beasts("high_fantasy"), beasts("space_opera")], [["dog"], ["dog", "robot"]]);

// A price and a worth contradict each other, and a day's food is paid in a coin the ruleset has.
const refused = (change: (doc: Record<string, any>) => void, words: RegExp) => {
  const wrong = doc();
  change(wrong);
  const read = parseRulesetDefinition(wrong);
  assert.ok(!read.ok && words.test(JSON.stringify(read.issues)), JSON.stringify(read).slice(0, 400));
};
refused((one) => {
  one.catalogs.find((each: any) => each.holds === "items").entries[0].item.worth = 3;
}, /not both/u);
refused((one) => {
  one.items.plainDay = { amount: 2, unit: "ducat" };
}, /Unknown currency unit/u);
