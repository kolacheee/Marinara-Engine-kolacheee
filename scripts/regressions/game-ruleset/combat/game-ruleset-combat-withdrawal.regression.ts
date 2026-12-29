/**
 * Moving before the action (`economy.movementFirst`), backing out of melee and still acting (`withdrawal`), shots that
 * need room (`ranged.notWithin`), range steps that stop adding up (`ranged.stepsMost`) and weapons thrown on numbers of
 * their own (`attack.thrown`), Capability API 1.918.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetCombatant,
  rulesetCombatConditions,
  rulesetCombatOptions,
  rulesetOptionTargets,
  rulesetTargetsBeyond,
  rulesetSheetBuildSchema,
  RULESET_MOVE_OPTION,
  type RulesetDefinition,
  type RulesetEncounterState,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest, of, parsed } from "../../fixtures/ruleset-harness.js";

const written = (change: (combat: Record<string, any>) => void) => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  delete doc.combat.opportunity;
  doc.sheet.live.conditions.push({ id: "running", label: "Running" });
  doc.combat.conditions.push({ condition: "running", modifiers: [{ to: "defense", flat: -2 }] });
  change(doc.combat);
  return parsed(doc);
};
const ruled = written((combat) => {
  combat.economy.movementFirst = true;
  combat.withdrawal = { upTo: 0.5, condition: "running" };
  combat.ranged = { long: "normal", adjacentFoe: "normal", step: -1, stepsMost: 2, notWithin: 5 };
});
const plain = written(() => {});

const spear = {
  category: "weapon",
  rarity: "common",
  attack: {
    budget: "action",
    toHit: { sheetBonus: { const: 3 } },
    damage: { dice: "1d6", type: "piercing", sheetBonus: { const: 2 } },
    reach: 5,
    range: { normal: 20, long: 100 },
    thrown: { toHit: { const: 1 } },
  },
};
const bow = {
  category: "weapon",
  rarity: "common",
  attack: { budget: "action", toHit: {}, damage: { dice: "1d6" }, range: { normal: 50, long: 200 } },
};
const roll = (sides: number) => (sides === 20 ? 15 : 3);
const fight = (definition: RulesetDefinition, apart = 1): RulesetEncounterState => {
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: roll,
    board: {
      grid: { width: 40, height: 5, tiles: Array.from({ length: 5 }, () => Array(40).fill("plains")) },
      placements: { hero: { x: 20, y: 2 }, ogre: { x: 20 + apart, y: 2 } },
    } as never,
    combatants: [
      {
        id: "hero",
        name: "Hero",
        side: "party",
        build: rulesetSheetBuildSchema.parse({ fields: { ac: 16, speed: 30, hp_max: 40 } }),
        live: {},
        items: [
          { item: spear, name: "Spear", quantity: 1, worn: true },
          { item: bow, name: "Bow", quantity: 1, worn: true },
        ] as never,
      },
      {
        id: "ogre",
        name: "Ogre",
        side: "enemy",
        block: {
          health: 200,
          defense: 5,
          initiativeModifier: 0,
          speed: 40,
          actions: [
            { id: "claw", name: "Claw", budget: "action", toHit: 1, damage: { count: 1, sides: 4, flat: 0 }, reach: 1 },
          ],
        } as never,
      },
    ],
  });
  state.order = ["hero", "ogre"];
  state.turn = 0;
  return state;
};
const option = (definition: RulesetDefinition, state: RulesetEncounterState, name: string) =>
  rulesetCombatOptions(definition, state, "hero").find((one) => one.id === name || one.label === name);
const aims = (definition: RulesetDefinition, state: RulesetEncounterState, name: string) =>
  rulesetOptionTargets(definition, state, "hero", option(definition, state, name)!);
const cells = (definition: RulesetDefinition, state: RulesetEncounterState) =>
  option(definition, state, RULESET_MOVE_OPTION)?.cells ?? [];
const take = (definition: RulesetDefinition, state: RulesetEncounterState, choice: Record<string, unknown>) => {
  const step = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: "hero", targetIds: [], ...choice } as never,
    roll,
  );
  assert.deepEqual(of(step.events, "refused"), [], JSON.stringify(step.events).slice(0, 300));
  return step;
};
const walk = (x: number) => ({ optionId: RULESET_MOVE_OPTION, to: { x, y: 2 } });

// Fifteen of thirty feet out of melee is a withdrawal; farther is a retreat, and the board says so before the step.
{
  const start = fight(ruled);
  const at = (x: number) => cells(ruled, start).find((cell) => cell.x === x && cell.y === 2);
  assert.equal(at(17)?.retreats, undefined);
  assert.equal(at(16)?.retreats, "Running");

  const back = take(ruled, start, walk(17));
  assert.deepEqual(of(back.events, "retreat"), []);
  assert.deepEqual(aims(ruled, back.state, "Bow"), ["ogre"]);

  const fled = take(ruled, start, walk(14));
  assert.equal(of(fled.events, "retreat").length, 1);
  assert.ok(rulesetCombatConditions(ruled, rulesetCombatant(fled.state, "hero")!).includes("running"));
  assert.ok(
    !rulesetCombatOptions(ruled, fled.state, "hero").some((one) => one.kind === "attack" && !one.disabled),
    "no attack after a retreat",
  );
  // Two steps add up to the same retreat.
  const twice = take(ruled, take(ruled, start, walk(18)).state, walk(16));
  assert.equal(of(twice.events, "retreat").length, 1);
  // Away from anybody, all of it is a plain walk.
  assert.ok(cells(ruled, fight(ruled, 9)).every((cell) => !cell.retreats));
  assert.ok(cells(plain, fight(plain)).every((cell) => !cell.retreats));
}

// Whoever has attacked walks no farther this turn.
for (const definition of [ruled, plain]) {
  const struck = take(definition, fight(definition), {
    optionId: option(definition, fight(definition), "Spear")!.id,
    targetIds: ["ogre"],
  });
  assert.equal(cells(definition, struck.state).length > 0, definition === plain);
}

// Nobody shoots at an opponent beside them, while a spear is thrust instead of thrown.
{
  const near = fight(ruled);
  assert.deepEqual(aims(ruled, near, "Bow"), []);
  assert.equal(rulesetTargetsBeyond(ruled, near, "hero", option(ruled, near, "Bow")!, [])[0]?.why, "too-near");
  assert.deepEqual(aims(ruled, near, "Spear"), ["ogre"]);
  assert.deepEqual(aims(plain, fight(plain), "Bow"), ["ogre"]);
}

// In the hand +3 and 2 more damage; thrown +1 and none; and past the second step the range takes no more off.
const blow = (apart: number) => {
  const state = fight(ruled, apart);
  const step = take(ruled, state, { optionId: option(ruled, state, "Spear")!.id, targetIds: ["ogre"] });
  return [of(step.events, "attack")[0]!.total - 15, of(step.events, "damage")[0]!.dealt];
};
assert.deepEqual(blow(1), [3, 5]);
assert.deepEqual(blow(4), [1, 3]);
assert.deepEqual(blow(6), [0, 3]);
assert.deepEqual(blow(12), [-1, 3]);
assert.deepEqual(blow(19), [-1, 3]);

// An Engine before 1.918 doesn't know the rule, so a package that uses it has to say so.
const withRule = JSON.parse(fiveEText);
withRule.combat.withdrawal = { upTo: 0.5, condition: withRule.sheet.live.conditions[0].id };
const refusedBy = (document: unknown) =>
  String(getCapabilityPackageInstallIssue(manifest(917) as never, document as never));
assert.match(refusedBy(withRule), /1\.918/u);
assert.doesNotMatch(refusedBy(JSON.parse(fiveEText)), /1\.918/u);

console.log("Withdrawals, retreats, movement before the action, shots that need room and thrown weapons.");
