/**
 * A guided-builder step that leaves out what earlier steps picked (Capability API 1.915): a wizard's spellbook, filled a
 * few spells at a time, each step with a higher highest level.
 */
import assert from "node:assert/strict";
import { rulesetBuilderOptions, type RulesetDefinition } from "../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest, parsed, refused } from "../fixtures/ruleset-harness.js";

const fiveE = (except?: string[]): Record<string, any> => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.catalogs.push({
    id: "magic",
    label: "Magic",
    filters: [{ id: "level", label: "Level", type: "number" }],
    feeds: ["spells"],
    entries: [
      ["sleep", "Sleep", 1],
      ["shield", "Shield", 1],
      ["web", "Web", 2],
    ].map(([id, label, level]) => ({
      id,
      label,
      filters: { level },
      rows: [{ list: "spells", values: { name: label, level } }],
    })),
  });
  const step = (id: string, level: number, more = {}) => ({
    id,
    label: id,
    kind: "catalog",
    catalog: "magic",
    min: 0,
    max: 2,
    upTo: { filter: "level", value: { const: level } },
    ...more,
  });
  doc.sheet.builder = { steps: [step("first", 1), step("second", 2, except ? { except } : {})] };
  return doc;
};
const offered = (definition: RulesetDefinition, first: string[]) => {
  const step = definition.sheet.builder!.steps[1]!;
  const catalogs = Object.fromEntries((definition.catalogs ?? []).map((one) => [one.id, one.entries ?? []]));
  const state = { picks: { first } };
  return rulesetBuilderOptions(definition, step as never, state as never, catalogs as never).map((entry) => entry.id);
};

const definition = parsed(fiveE(["first"]));
assert.deepEqual(offered(definition, []), ["sleep", "shield", "web"]);
assert.deepEqual(offered(definition, ["sleep"]), ["shield", "web"]);
assert.deepEqual(offered(parsed(fiveE()), ["sleep"]), ["sleep", "shield", "web"]);
refused(fiveE(["second"]), /No step "second" on the same catalog before this one/);

const gate = /1\.915/u;
assert.match(String(getCapabilityPackageInstallIssue(manifest(914) as never, fiveE(["first"]))), gate);
assert.doesNotMatch(String(getCapabilityPackageInstallIssue(manifest(914) as never, fiveE())), gate);

console.log("A builder step leaves out what earlier steps picked; gated at 1.915.");
