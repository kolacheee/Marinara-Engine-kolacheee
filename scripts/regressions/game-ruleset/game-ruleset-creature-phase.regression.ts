/**
 * A creature that fights another way once badly hurt (Capability API 1.894).
 *
 *   - `phase`: as its turn starts at half its health or less, once a fight, it is said, and what it puts on is on.
 *   - `inPhase`: actions of before give way to those of after, on the menu and in a sequence.
 *   - Refusals and the install gate.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetCreatureBlock,
  type RulesetEncounterState,
} from "../../../packages/shared/src/index.js";
import {
  fiveEText,
  getCapabilityPackageInstallIssue,
  manifest,
  of,
  parsed,
  refused,
} from "../fixtures/ruleset-harness.js";

const blow = (id: string, inPhase?: boolean) => ({
  id,
  name: id,
  budget: "action",
  toHit: 7,
  damage: { flat: 3 },
  reach: 5,
  ...(inPhase === undefined ? {} : { inPhase }),
});
const phase = { label: "It tears off its chains", applies: [{ condition: "prone", duration: { rounds: 2 } }] };
const fiveE = (over: Record<string, unknown> = {}): Record<string, any> => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.catalogs
    .find((catalog: { holds?: string }) => catalog.holds === "creatures")
    .entries.push({
      id: "ogre-king",
      label: "Ogre King",
      creature: {
        health: 60,
        defense: 9,
        initiativeModifier: 0,
        speed: 30,
        tier: "cr_5",
        phase,
        actions: [
          blow("club", false),
          blow("chain", true),
          blow("bite"),
          { id: "both", name: "both", budget: "action", sequence: [{ action: "chain" }, { action: "bite" }] },
        ],
        ...over,
      },
    });
  return doc;
};
const definition = parsed(fiveE());
const block = rulesetCreatureBlock(
  definition,
  definition.catalogs.flatMap((catalog) => catalog.entries).find((one) => one.id === "ogre-king"),
);
assert.ok(block);
const fight = (health: number) => {
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: () => 10,
    combatants: [
      { id: "imp", name: "Imp", side: "party", block: { ...block, phase: undefined } },
      { id: "king", name: "Ogre King", side: "enemy", block },
    ],
  });
  state.order = ["imp", "king"];
  state.turn = 0;
  rulesetCombatant(state, "king")!.health!.value = health;
  return state;
};
const endTurn = (state: RulesetEncounterState, actorId: string) => {
  const option = rulesetCombatOptions(definition, state, actorId).find((one) => one.kind === "end-turn");
  assert.ok(option, "no end of turn");
  return applyRulesetCombatChoice(definition, state, { actorId, optionId: option.id }, () => 10);
};
const offered = (state: RulesetEncounterState) =>
  rulesetCombatOptions(definition, state, "king")
    .map((one) => one.label)
    .filter((label) => ["club", "chain", "bite", "both"].includes(label))
    .sort();

const hale = endTurn(fight(31), "imp");
assert.deepEqual(of(hale.events, "phase"), []);
assert.deepEqual(offered(hale.state), ["bite", "both", "club"]);

const hurt = endTurn(fight(30), "imp");
assert.deepEqual(
  of(hurt.events, "phase").map((one) => [one.actorId, one.label]),
  [["king", "It tears off its chains"]],
);
assert.deepEqual(offered(hurt.state), ["bite", "both", "chain"]);
assert.ok(rulesetCombatant(hurt.state, "king")!.tracked.some((one) => one.condition === "prone"));

// Healed again, it stays as it is, and nothing is said twice.
rulesetCombatant(hurt.state, "king")!.health!.value = 60;
const later = endTurn(endTurn(hurt.state, "king").state, "imp");
assert.deepEqual(of(later.events, "phase"), []);
assert.deepEqual(offered(later.state), ["bite", "both", "chain"]);

refused(fiveE({ phase: { ...phase, applies: [{ condition: "nope", duration: { rounds: 1 } }] } }), /Unknown condition/);
refused(fiveE({ phase: undefined }), /Only a creature with a phase/);
refused(fiveE({ actions: [blow("chain", true)] }), /nothing to do before its phase/);
{
  const gate =
    'A ruleset with a creature that fights another way once badly hurt ("phase", "inPhase") requires schemaVersion 2 and capabilityApi 1.894 or newer';
  assert.equal(getCapabilityPackageInstallIssue(manifest(893) as never, fiveE()), gate);
  assert.notEqual(getCapabilityPackageInstallIssue(manifest(894) as never, fiveE()), gate);
}
console.log(
  "A creature's phase: begun once at half its health, its actions change over, refused where it cannot work.",
);
