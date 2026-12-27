// Attacks that belong to a condition (`combat.attacks[].during`, Capability API 1.904), and a condition's flat change to
// damage in a pool fight, which is a number of dice: a Werewolf companion clawed in human shape, and one more damage die
// from a Gift was a certain wound. (Sonnet Werewolf playtest, 2026-12-27.)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";

const doc = JSON.parse(
  readFileSync(new URL("../../../../docs/examples/rulesets/gravewatch.json", import.meta.url), "utf8"),
) as Record<string, any>;
delete doc.combat.initiative.each;
doc.sheet.live.conditions = [
  ...(doc.sheet.live.conditions ?? []),
  { id: "wolfshape", label: "Wolf shape" },
  { id: "honed", label: "Honed claws" },
];
doc.combat.conditions = [
  ...(doc.combat.conditions ?? []),
  { condition: "wolfshape", modifiers: [{ to: "speed", flat: 1 }] },
  { condition: "honed", modifiers: [{ to: "damage", flat: 2 }] },
];
const list = doc.combat.attacks[0].list;
doc.sheet.lists
  .find((one: any) => one.id === list)
  .columns.push({ id: "form", label: "Only in", type: "enum", values: ["any", "wolfshape"], default: "any" });
doc.combat.attacks[0].during = { column: "form" };

const parsed = parseRulesetDefinition(doc);
assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
const definition = parsed.definition;
const wrong = structuredClone(doc);
wrong.combat.attacks[0].during = { column: "nothing" };
assert.equal(parseRulesetDefinition(wrong).ok, false, "a column that is not there is refused");

const build = rulesetSheetBuildSchema.parse({
  abilities: { sinew: 3, nerve: 2, warmth: 2 },
  skills: { dig: "rating_1", wrestle: "rating_2", ward: "rating_2" },
  lists: {
    [list]: [
      { name: "Spade", rating: "sinew", trade: "dig", dice: "2d10", harm: "tearing" },
      { name: "Claws", rating: "sinew", trade: "dig", dice: "2d10", harm: "tearing", form: "wolfshape" },
    ],
  },
});
const block = { health: 30, defense: 1, initiativeModifier: 0, actions: [] } as unknown as RulesetStatBlock;
const fight = (conditions: string[]) => {
  let first = true;
  return createRulesetEncounter({
    definition,
    seed: 3,
    roller: () => (first ? ((first = false), 10) : 1),
    combatants: [
      { id: "ada", name: "Ada", side: "party", build, live: { conditions } },
      { id: "foe", name: "Ghoul", side: "enemy", block },
    ],
  });
};
const names = (conditions: string[]) =>
  rulesetCombatOptions(definition, fight(conditions), "ada")
    .filter((one) => one.kind === "attack")
    .map((one) => one.label);
assert.ok(names([]).includes("Spade"));
assert.ok(!names([]).includes("Claws"), "no claws out of the shape");
assert.ok(names(["wolfshape"]).includes("Claws"));

const harm = (conditions: string[]) => {
  const state = fight(conditions);
  const spade = rulesetCombatOptions(definition, state, "ada").find((one) => one.label === "Spade")!;
  // Every die an 8: the attack lands, and each damage die counts one.
  const { events } = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: "ada", optionId: spade.id, targetIds: ["foe"] },
    () => 8,
  );
  const damage = events.find((event) => event.type === "damage");
  assert.ok(damage?.type === "damage");
  return { dice: damage.rolls.length, flat: damage.flat, forecast: spade.forecast?.averageDamage ?? 0 };
};
const plain = harm([]);
const honed = harm(["honed"]);
assert.equal(honed.dice, plain.dice + 2, "two more dice are thrown");
assert.equal(honed.flat, plain.flat, "and nothing is certain");
assert.ok(honed.forecast > plain.forecast && honed.forecast < plain.forecast + 2);
// Changing shape is no longer offered to whoever is in it for long.
{
  const state = fight([]);
  const ada = state.combatants.find((one) => one.id === "ada")!;
  const spade = ada.actions.find((one) => one.label === "Spade")!;
  ada.actions.push({
    id: "shift",
    kind: "ability",
    label: "Shift",
    budget: spade.budget,
    targets: { side: "self", count: 1 },
    applies: [{ condition: "wolfshape", duration: { rounds: 100 } }],
  });
  const offered = () => rulesetCombatOptions(definition, state, "ada").some((one) => one.label === "Shift");
  assert.ok(offered());
  const held = { condition: "wolfshape", rounds: 100, sourceId: "ada" };
  ada.tracked.push(held as never);
  assert.equal(offered(), false);
  held.rounds = 2;
  assert.ok(offered(), "nearly over, it can be put on again");
}
assert.match(getCapabilityPackageInstallIssue(manifest(903) as never, doc) ?? "", /1\.904 or newer/);
assert.equal(getCapabilityPackageInstallIssue(manifest(904) as never, doc), null);
const drawn = structuredClone(doc);
drawn.combat.conditions.find((one: any) => one.condition === "wolfshape").drawnAs = "Werewolf";
assert.ok(parseRulesetDefinition(drawn).ok);
assert.match(getCapabilityPackageInstallIssue(manifest(904) as never, drawn) ?? "", /1\.905 or newer/);
assert.equal(getCapabilityPackageInstallIssue(manifest(905) as never, drawn), null);
const kinds = structuredClone(doc);
kinds.combat.creatureTypes = { default: "human", types: [{ id: "human", label: "Human" }] };
kinds.combat.creatureTypes.types.push({ id: "garou", label: "Garou", drawnAs: "Werewolf" });
assert.match(getCapabilityPackageInstallIssue(manifest(905) as never, kinds) ?? "", /1\.906 or newer/);
assert.equal(getCapabilityPackageInstallIssue(manifest(906) as never, kinds), null);
console.log("form attacks: ok");
