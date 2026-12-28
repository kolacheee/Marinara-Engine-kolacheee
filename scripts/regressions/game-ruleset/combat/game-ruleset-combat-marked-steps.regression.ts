// Capability API 1.913: later attacks against a target the attacker marked take their own, smaller penalties, and a
// condition may end on a bare roll at its holder's turn end, whoever put it on.
import assert from "node:assert/strict";
import {
  createRulesetEncounter,
  applyRulesetCombatChoice,
  parseRulesetDefinition,
  rulesetCombatant,
  rulesetCombatHealth,
  rulesetMultipleAttack,
  rulesetSheetBuildSchema,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";

const document = (edit: (doc: any) => void = () => {}) => {
  const doc = JSON.parse(fiveEText);
  doc.sheet.live.conditions.push({ id: "prey", label: "Prey" }, { id: "alight", label: "Alight" });
  doc.combat.conditions.push(
    { condition: "prey" },
    {
      condition: "alight",
      harms: { dice: "1d6", type: "fire", at: "turn-end" },
      flatEnds: { difficulty: 15, at: "turn-end" },
    },
  );
  doc.combat.attackRoll.multipleAttack = {
    steps: [-5, -10],
    lighter: { steps: [-4, -8] },
    against: { conditions: ["prey"], when: { field: "level" }, steps: [-3, -6], lighter: [-2, -4] },
  };
  edit(doc);
  return doc;
};
const parsed = parseRulesetDefinition(document());
assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
const definition = parsed.definition;
assert.equal(
  parseRulesetDefinition(document((doc) => (doc.combat.attackRoll.multipleAttack.against.conditions = ["nothing"]))).ok,
  false,
);
assert.match(String(getCapabilityPackageInstallIssue(manifest(912), document())), /1\.913/u);
assert.doesNotMatch(String(getCapabilityPackageInstallIssue(manifest(913), document())), /1\.913/u);

const build = rulesetSheetBuildSchema.parse({
  abilities: { str: 16, dex: 14, con: 12, int: 10, wis: 10, cha: 10 },
  fields: { level: 3, ac: 12, speed: 30, hp_max: 60 },
});
const fight = (face: number) =>
  createRulesetEncounter({
    definition,
    seed: 2,
    roller: () => face,
    combatants: [
      { id: "ada", name: "Ada", side: "party", build },
      {
        id: "foe",
        name: "Ogre",
        side: "enemy",
        block: { health: 60, defense: 10, initiativeModifier: 0, actions: [] } as never,
      },
    ],
  } as never);

// The steps: her own only against what she marked herself.
{
  const state = fight(10);
  const ada = rulesetCombatant(state, "ada")!;
  const foe = rulesetCombatant(state, "foe")!;
  const blow = { id: "blow", kind: "attack", toHit: 7, damage: { count: 1, sides: 6, flat: 0 } } as never;
  const quick = { ...(blow as object), lighter: true } as never;
  const step = (action: never, made: number) =>
    rulesetMultipleAttack(definition.combat!, action, made, ada, foe)?.value ?? 0;
  assert.deepEqual([step(blow, 0), step(blow, 1), step(blow, 2), step(quick, 1)], [0, -5, -10, -4]);
  foe.tracked.push({ condition: "prey", rounds: null, source: "somebody" });
  assert.equal(step(blow, 1), -5, "somebody else's mark is not hers");
  foe.tracked[0]!.source = "ada";
  assert.deepEqual([step(blow, 0), step(blow, 1), step(blow, 2), step(quick, 1), step(quick, 5)], [0, -3, -6, -2, -4]);
}

// The bare roll: harm first, then 15 or more puts the fire out.
for (const [face, out] of [
  [14, false],
  [15, true],
] as const) {
  const state = fight(10);
  state.turn = state.order.indexOf("ada");
  rulesetCombatant(state, "ada")!.tracked.push({ condition: "alight", rounds: null });
  const before = rulesetCombatHealth(definition, definition.combat!, rulesetCombatant(state, "ada")!).value;
  const result = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: "ada", optionId: "end-turn", targetIds: [] },
    (sides) => (sides === 20 ? face : 4),
  );
  const check = result.events.find((event) => event.type === "flatCheck");
  assert.ok(check?.type === "flatCheck");
  assert.deepEqual([check.kept, check.difficulty, check.success], [face, 15, out]);
  const ada = rulesetCombatant(result.state, "ada")!;
  assert.equal(before - rulesetCombatHealth(definition, definition.combat!, ada).value, 4);
  assert.equal(
    ada.tracked.some((one) => one.condition === "alight"),
    !out,
  );
}
console.log("Marked steps and bare rolls: smaller penalties against a mark, and fire that a flat 15 puts out.");
