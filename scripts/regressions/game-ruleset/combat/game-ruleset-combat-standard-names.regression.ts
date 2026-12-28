/**
 * A ruleset's own words for the Engine's standard actions (Capability API 1.916), shown on the menu and told in the log.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetCombatOptions,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import {
  fiveEText,
  getCapabilityPackageInstallIssue,
  manifest,
  parsed,
  refused,
} from "../../fixtures/ruleset-harness.js";

const fiveE = (standardNames?: Record<string, string>) => {
  const doc = JSON.parse(fiveEText);
  if (standardNames) doc.combat.standardNames = standardNames;
  return doc;
};
const definition = parsed(fiveE({ disengage: "Step" }));
const block = (more: Partial<RulesetStatBlock> = {}): RulesetStatBlock => ({
  health: 20,
  defense: 12,
  initiativeModifier: 0,
  actions: [{ id: "hit", name: "Hit", budget: "action", toHit: 3, damage: { count: 1, sides: 6, flat: 0 } }],
  ...more,
});
const state = createRulesetEncounter({
  definition,
  combatants: [
    { id: "walker", name: "Walker", side: "party", block: block({ initiativeModifier: 30 }) },
    { id: "foe", name: "Foe", side: "enemy", block: block() },
  ],
  roller: () => 10,
});
const actorId = state.order[state.turn]!;
const label = (id: string) => rulesetCombatOptions(definition, state, actorId).find((one) => one.id === id)?.label;
assert.equal(label("standard:disengage"), "Step");
assert.equal(label("standard:dodge"), "dodge", "one it has no word for keeps the Engine's");
const done = applyRulesetCombatChoice(
  definition,
  state,
  { actorId, optionId: "standard:disengage", targetIds: [] },
  () => 10,
);
assert.ok("events" in done);
const event = done.events.find((one) => one.type === "standard");
assert.ok(event?.type === "standard" && event.action === "disengage" && event.name === "Step");

refused(fiveE({ split: "Split" }), /has no "split" in combat\.standard/);
const gate = /1\.916/u;
const issue = (minor: number, doc: unknown) =>
  String(getCapabilityPackageInstallIssue(manifest(minor) as never, doc as never));
assert.match(issue(915, fiveE({ disengage: "Step" })), gate);
assert.doesNotMatch(issue(915, fiveE()), gate);
assert.doesNotMatch(issue(916, fiveE({ disengage: "Step" })), gate);

console.log("A ruleset names the standard actions in its own words; gated at 1.916.");
