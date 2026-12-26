/** What earned points buy on the sheet (Capability API 1.891): prices, steps of a catalog, what a rating teaches. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  applyRulesetSheetOp,
  buyRulesetAdvancement,
  defaultRulesetSheetBuild,
  parseRulesetDefinition,
  rulesetAdvancementOffers,
  type RulesetCatalogEntriesById,
  type RulesetSheetBuild,
} from "../../../packages/shared/src/index.js";
import { parsed } from "../fixtures/ruleset-harness.js";

const source = readFileSync(new URL("../../../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8");
const document = () => {
  const doc = JSON.parse(source);
  for (const key of ["layers", "combat"]) delete doc[key];
  doc.sheet.fields.push(
    { id: "xp", label: "Experience", type: "number", min: 0, max: 10000 },
    { id: "potence", label: "Potence", type: "number", min: 0, max: 3 },
  );
  doc.sheet.live.pools.push(
    { id: "light", label: "Light", max: { const: 5 }, startFrom: { const: 2 }, flips: "dark" },
    { id: "dark", label: "Dark", max: { const: 5 }, startFrom: { const: 1 }, flips: "light" },
  );
  doc.sheet.lists.push({
    id: "learned",
    label: "Learned",
    maxItems: 4,
    columns: [{ id: "name", label: "Name", type: "text", maxLength: 80, required: true }],
  });
  doc.sheet.derived = [
    ...(doc.sheet.derived ?? []),
    {
      id: "strong",
      label: "Strong",
      op: "stepTable",
      from: { field: "potence" },
      table: [
        [0, 0],
        [1, 1],
      ],
    },
  ];
  const entry = (id: string, tier: number, more = {}) => ({
    id,
    label: id,
    filters: { tier },
    rows: [{ list: "learned", values: { name: id } }],
    ...more,
  });
  doc.catalogs = [
    {
      id: "talents",
      label: "Talents",
      feeds: ["learned"],
      filters: [{ id: "tier", label: "Tier", type: "number" }],
      entries: [entry("free", 0), entry("one", 1), entry("two", 1), entry("high", 2)],
    },
    {
      id: "powers",
      label: "Powers",
      feeds: ["learned"],
      filters: [{ id: "tier", label: "Tier", type: "number" }],
      entries: [entry("fist", 1, { offeredWhen: { derived: "strong" } })],
    },
  ];
  doc.sheet.builder = {
    steps: [{ id: "powers", kind: "catalog", label: "Powers", catalog: "powers", takesAll: true }],
  };
  doc.sheet.advancement = {
    fields: ["xp"],
    buys: [
      {
        id: "gifts",
        label: "Gifts",
        with: "xp",
        fields: ["potence"],
        cost: { first: 10, perNow: 7 },
        others: [{ targets: ["potence"], when: { derived: "strong" }, cost: { first: 10, perNow: 5 } }],
      },
      { id: "skills", label: "Skills", with: "xp", skills: true, cost: { flat: 5, perNew: 5 } },
      {
        id: "talents",
        label: "Talents",
        with: "xp",
        catalog: "talents",
        climb: "tier",
        cost: { filter: "tier", perFilter: 5 },
      },
    ],
  };
  return doc;
};
const doc = document();
const definition = parsed(doc);
const catalogs = Object.fromEntries(
  doc.catalogs.map((catalog: { id: string; entries: unknown[] }) => [catalog.id, catalog.entries]),
) as RulesetCatalogEntriesById;
const start = { ...defaultRulesetSheetBuild(definition) };
const at = (xp: number, more: Partial<RulesetSheetBuild> = {}): RulesetSheetBuild => ({
  ...start,
  ...more,
  fields: { ...start.fields, ...more.fields, xp },
});
const offer = (build: RulesetSheetBuild, id: string) =>
  rulesetAdvancementOffers(definition, build, catalogs).find((one) => one.id === id);
const buy = (build: RulesetSheetBuild, group: string, kind: "field" | "skill" | "entry", id: string) =>
  buyRulesetAdvancement(definition, build, { buy: group, kind, id }, catalogs);
const names = (build: RulesetSheetBuild | null) => (build?.lists.learned ?? []).map((row) => row.name);

// a rating: the first point's own price, then by the one held, and what it teaches comes along
const strong = buy(at(12), "gifts", "field", "potence")!;
assert.deepEqual([strong.fields.potence, strong.fields.xp, names(strong)], [1, 2, ["fist"]]);
assert.deepEqual([offer(strong, "potence")?.cost, offer(strong, "potence")?.short], [5, "points"]);
assert.equal(buy(strong, "gifts", "field", "potence"), null, "too few points");
const stronger = buy(at(9, strong), "gifts", "field", "potence")!;
assert.deepEqual([stronger.fields.potence, names(stronger)], [2, ["fist"]], "taught once");
assert.equal(offer(at(99, { fields: { potence: 3 } }), "potence"), undefined, "at its most");

// a skill goes to its next rank
const skill = definition.sheet.skills[0]!.id;
const trained = buy(at(10), "skills", "skill", skill)!;
assert.equal(trained.fields.xp, 0);
assert.notEqual(trained.skills[skill], start.skills[skill]);

// entries: what costs nothing is not for sale, each once, and a tier stands on more of the one below
assert.equal(offer(at(99), "free"), undefined);
assert.equal(offer(at(99), "high")?.short, "climb");
const one = buy(at(99), "talents", "entry", "one")!;
assert.equal(one.fields.xp, 94);
assert.equal(offer(one, "one"), undefined);
assert.equal(offer(one, "high")?.short, "climb");
const two = buy(one, "talents", "entry", "two")!;
const high = buy(two, "talents", "entry", "high")!;
assert.deepEqual([high.fields.xp, names(high)], [79, ["one", "two", "high"]]);
const full = { ...two, lists: { ...two.lists, learned: [...two.lists.learned!, { name: "a" }, { name: "b" }] } };
assert.equal(buy(full, "talents", "entry", "high"), null, "no room on the list, nothing paid");

// a point spent on one side goes over to the other
const flipped = applyRulesetSheetOp(definition, start, {}, { op: "spend", pool: "light", amount: 1 });
assert.ok(flipped.ok && /Dark 2\/5/.test(flipped.now), JSON.stringify(flipped));
assert.deepEqual([flipped.live.pools?.light?.value, flipped.live.pools?.dark?.value], [1, 2]);
const back = applyRulesetSheetOp(definition, start, flipped.live, { op: "spend", pool: "dark", amount: 2 });
assert.ok(back.ok);
assert.deepEqual([back.live.pools?.light?.value, back.live.pools?.dark?.value], [3, 0]);
const loose = document();
loose.sheet.live.pools.at(-1).flips = "missing";
assert.equal(parseRulesetDefinition(loose).ok, false);

// what a file may not say
for (const change of [
  { with: "missing" },
  { fields: ["missing"] },
  { catalog: "missing" },
  { fields: undefined },
  { cost: { filter: "tier" } },
  { when: { derived: "missing" } },
]) {
  const bad = document();
  Object.assign(bad.sheet.advancement.buys[0], change);
  assert.equal(parseRulesetDefinition(bad).ok, false, JSON.stringify(change));
}
console.info("ruleset advancement buys: ok");
