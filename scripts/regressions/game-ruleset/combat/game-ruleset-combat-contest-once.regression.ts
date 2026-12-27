// A contest with `oncePerTarget` (Capability API 1.900) is tried once by each fighter on each target in a fight, won or
// lost: Pathfinder's Demoralize, which three goblins repeated on one hero (Sonnet playtest, 2026-12-27).
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetOptionTargets,
  rulesetSheetBuildSchema,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";

const doc = JSON.parse(fiveEText);
doc.combat.contests.push({
  id: "scare",
  label: "Scare",
  budget: "action",
  attacker: { checks: [doc.combat.checks[0].id] },
  difficulty: 10,
  oncePerTarget: true,
  onWin: { applies: [{ condition: "frightened" }] },
});
const parsed = parseRulesetDefinition(doc);
assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
const definition = parsed.definition;
const build = rulesetSheetBuildSchema.parse({
  abilities: { str: 10, dex: 18, con: 10, int: 10, wis: 10, cha: 10 },
  fields: { level: 1, ac: 12, speed: 30, hp_max: 40 },
});
const block: RulesetStatBlock = {
  health: 30,
  defense: 5,
  initiativeModifier: -20,
  actions: [{ id: "claw", name: "Claw", budget: "action", toHit: 5, damage: { count: 1, sides: 4, flat: 0 } }],
} as RulesetStatBlock;
// It rolls too low to win: the try is spent all the same.
const roller = () => 2;
let state = createRulesetEncounter({
  definition,
  seed: 1,
  roller,
  combatants: [
    { id: "ada", name: "Ada", side: "party", build },
    { id: "one", name: "Goblin", side: "enemy", block },
    { id: "two", name: "Ogre", side: "enemy", block },
  ],
});
const targets = () => {
  const option = rulesetCombatOptions(definition, state, "ada").find((one) => one.id === "contest:scare");
  return option ? rulesetOptionTargets(definition, state, "ada", option).sort() : [];
};
const step = (optionId: string, targetIds: string[] = []) => {
  state = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: state.order[state.turn]!, optionId, targetIds },
    roller,
  ).state;
};
const myTurn = () => {
  for (let guard = 0; guard < 12 && state.order[state.turn] !== "ada"; guard++) step("end-turn");
};
myTurn();
assert.deepEqual(targets(), ["one", "two"]);
step("contest:scare", ["one"]);
assert.equal(rulesetCombatant(state, "ada")!.sheet?.live.usedOn, undefined, "no sheet keeps it after the fight");
step("end-turn");
myTurn();
assert.deepEqual(targets(), ["two"], "only somebody not yet tried is left");

const gate = /oncePerTarget.*1\.900/u;
assert.match(String(getCapabilityPackageInstallIssue(manifest(899) as never, doc)), gate);
assert.doesNotMatch(String(getCapabilityPackageInstallIssue(manifest(900) as never, doc)), gate);
console.log("contest once per target: ok");
