// A gift with `at: "round-end"` (Capability API 1.903) is another turn once everybody has had theirs, not more to spend
// at once: a Werewolf bought three actions with Rage and used them all before anybody else moved.
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, parsed } from "../../fixtures/ruleset-harness.js";

const definition = parsed(JSON.parse(fiveEText));
const build = rulesetSheetBuildSchema.parse({
  abilities: { str: 10, dex: 18, con: 10, int: 10, wis: 10, cha: 10 },
  fields: { level: 1, ac: 12, speed: 30, hp_max: 40 },
});
const block = {
  health: 30,
  defense: 5,
  initiativeModifier: -20,
  actions: [{ id: "claw", name: "Claw", budget: "action", toHit: 5, damage: { count: 1, sides: 4, flat: 0 } }],
} as RulesetStatBlock;
const roller = () => 10;
let state = createRulesetEncounter({
  definition,
  seed: 1,
  roller,
  combatants: [
    { id: "ada", name: "Ada", side: "party", build },
    { id: "foe", name: "Ogre", side: "enemy", block },
  ],
});
rulesetCombatant(state, "ada")!.actions.push({
  id: "again",
  kind: "ability",
  label: "Act again",
  budget: "action",
  free: true,
  targets: { side: "self", count: 0 },
  gives: [{ budget: "action", count: 1, at: "round-end" }],
} as never);
const step = (optionId: string) => {
  const result = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: state.order[state.turn]!, optionId, targetIds: [] },
    roller,
  );
  state = result.state;
  return result.events;
};
assert.deepEqual(state.order, ["ada", "foe"]);
const before = rulesetCombatant(state, "ada")!.budgets.action;
assert.ok(rulesetCombatOptions(definition, state, "ada").some((one) => one.id === "again"));
assert.ok(step("again").some((event) => event.type === "laterTurn"));
assert.equal(rulesetCombatant(state, "ada")!.budgets.action, before, "nothing more to spend in this turn");
assert.deepEqual(state.order, ["ada", "foe", "ada"], "the foe acts before the bought turn");
step("end-turn");
assert.equal(state.order[state.turn], "foe");
step("end-turn");
assert.equal(state.order[state.turn], "ada");
assert.equal(state.round, 1);
for (const budget of definition.combat!.economy.budgets)
  if (budget.per === "turn")
    assert.equal(rulesetCombatant(state, "ada")!.budgets[budget.id], budget.id === "action" ? 1 : 0, budget.id);
step("end-turn");
assert.equal(state.round, 2);
assert.deepEqual(state.order, ["ada", "foe"], "it is gone with the round");

// Everybody's first bought turn, then everybody's second (1.919), and an action given up to defend costs none of them.
const again = rulesetCombatant(state, "ada")!.actions.find((one) => one.id === "again")!;
rulesetCombatant(state, "foe")!.actions.push(structuredClone(again));
step("again");
step("again");
assert.deepEqual(state.order, ["ada", "foe", "ada", "ada"]);
rulesetCombatant(state, "foe")!.flags.aborted = state.round;
step("end-turn");
assert.equal(rulesetCombatant(state, "foe")!.budgets.action, 0, "the action was given up");
step("again");
assert.deepEqual(state.order, ["ada", "foe", "ada", "foe", "ada"]);
step("end-turn");
step("end-turn");
assert.equal(state.order[state.turn], "foe");
assert.equal(rulesetCombatant(state, "foe")!.budgets.action, 1, "a bought turn is still theirs");
console.log("later turn: ok");
