// What a Pathfinder playtest found (2026-12-26): the time a sheet's rest takes, the gear picked while the sheet is
// made, sums told in everyday coins, the ruleset's own tent at camp, and the party back at a spot told before.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  checkWorldBrief,
  compileGameWorld,
  createRulesetSheetEnvelope,
  parseRulesetDefinition,
  parseWorldKit,
  readRulesetBuilderState,
  resolveRulesetStartingGear,
  rulesetItemBook,
  rulesetRestMinutes,
  rulesetStartingGearFirstPicks,
  worldHomeSaid,
  worldLastListedPlace,
  worldPresent,
  worldSupplies,
  WORLD_STARTER_KITS,
  type GameWorld,
} from "../../../packages/shared/src/index.js";

const rest = (id: string, label: string) => rulesetRestMinutes({ id, label });
assert.equal(rest("short", "Short rest"), 60);
assert.equal(rest("long", "Long rest"), 480);
assert.equal(rest("daily", "A night’s rest and daily preparations"), 480);
assert.equal(rest("treat", "Ten minutes to refocus"), 10);
assert.equal(rest("refocus", "Refocus (10 minutes, one Focus Point)"), 10);
assert.equal(rest("rest_day", "A whole day of rest"), 1440);
assert.equal(rest("week", "A week in care"), 10080);
for (const [id, label] of [
  ["session", "Start of a session"],
  ["rise", "Rise for the night"],
  ["feed", "Feed to the full"],
  ["new_day", "A new day (the count of Sanity begins again)"],
])
  assert.equal(rest(id!, label!), 0, label);

const coins = [
  { name: "platinum pieces", one: "platinum piece", value: 1000, rare: true },
  { name: "gold pieces", one: "gold piece", value: 100 },
  { name: "silver pieces", value: 10 },
  { name: "copper pieces", value: 1 },
];
assert.equal(worldHomeSaid(1160, coins, true), "11 gold pieces 6 silver pieces");
assert.equal(worldHomeSaid(2000, coins.slice(0, 1)), "2 platinum pieces", "the only coin there is");

const doc = JSON.parse(
  readFileSync(new URL("../../../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"),
);
doc.items.startingGear = [
  {
    id: "kit",
    label: "Kit",
    lines: [{ oneOf: ["outfitter/hand-axe", "outfitter/boar-spear"] }],
    choices: [
      {
        label: "A weapon",
        options: [
          { label: "A spear", lines: [{ item: "outfitter/boar-spear" }], offeredWhen: { const: 0 } },
          { label: "A bow", lines: [{ item: "outfitter/hunting-bow" }] },
        ],
      },
    ],
  },
];
const parsed = parseRulesetDefinition(doc);
assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
const { definition } = parsed;
const entries = Object.fromEntries((definition.catalogs ?? []).map((each) => [each.id, each.entries ?? []]));
const book = rulesetItemBook(definition, entries);
const envelope = createRulesetSheetEnvelope(definition);
const first = rulesetStartingGearFirstPicks(definition, definition.items!.startingGear![0]!, book, envelope.build);
assert.deepEqual(first, { gear: "kit", choices: [1], picks: { "0": "outfitter/hand-axe" } });
const kept = readRulesetBuilderState({ ...envelope, builder: { startingGear: [first] } }).startingGear;
assert.deepEqual(kept, [first], "kept with the sheet");
const taken = resolveRulesetStartingGear(definition, book, kept![0]!, undefined, undefined, { build: envelope.build });
assert.ok(taken.ok && taken.adds.length === 2, "the first of everything can be taken as it stands");

const kitParsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(kitParsed.ok);
const { kit } = kitParsed;
const checked = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "x",
  peopleNames: kit.cultures.map((culture) => ({
    culture: culture.id,
    given: ["Ama", "Tobin", "Hesk", "Mira", "Oswin", "Bryn", "Calla", "Doran"],
    family: ["Holt", "Drey", "Marrow", "Vane"],
    order: "given-family" as const,
  })),
});
assert.ok(checked.ok);
const inputs = { kit, seed: 5, grounding: "expand" as const, brief: checked.brief };
const game: GameWorld = { ...inputs, world: compileGameWorld(inputs) };
const names = (id: string) =>
  worldSupplies(game, null, undefined, ["Tent", "Rations", "Plate armor"]).find((each) => each.id === id)!.names;
assert.ok(names("tent").includes("Tent"));
assert.ok(names("provisions").includes("Rations"));
assert.ok(!names("tent").includes("Plate armor"));

const told = (name: string) => `[place: name="${name}" result="ok"]`;
const present = worldPresent(game, []);
const home = [told("Moot Green"), told("The Ford"), told("Drovers Road")];
assert.ok(worldLastListedPlace(game, present, home).since.has("drovers road"));
assert.deepEqual([...worldLastListedPlace(game, present, [...home, told("The Ford")]).since], ["the ford"]);
assert.ok(
  worldLastListedPlace(game, present, [...home, told("A New Barn")]).since.has("drovers road"),
  "a spot never told before may be out there",
);
console.log("Sheets made at setup: rests, gear, coins, supplies and the way back passed.");
