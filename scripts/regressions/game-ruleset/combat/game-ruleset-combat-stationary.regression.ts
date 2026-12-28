/**
 * Spells that don't go with walking in one turn (`stationary` on an ability list, Capability API 1.917): greyed out and
 * refused after a step, and whoever casts one walks no further that turn.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rowsFromCatalogEntry,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  RULESET_MOVE_OPTION,
  type RulesetCatalogEntry,
  type RulesetDefinition,
  type RulesetEncounterState,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest, of, parsed } from "../../fixtures/ruleset-harness.js";

const bolt = {
  id: "bolt",
  label: "Fire Bolt",
  rows: [{ list: "spells", values: { name: "Fire Bolt", level: 0, prepared: true } }],
  mechanics: { kind: "attack", autoHit: true, amount: { flat: 1 }, targets: "enemy", range: 60, budget: "action" },
};
const fiveE = (stationary: boolean) => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.catalogs.push({ id: "spells", label: "Spells", feeds: ["spells"], entries: [bolt] });
  if (stationary) doc.combat.abilities.find((one: any) => one.list === "spells").stationary = true;
  return doc;
};
const roll = (sides: number) => (sides === 20 ? 15 : 3);
const fight = (definition: RulesetDefinition): RulesetEncounterState => {
  const entries = definition.catalogs!.find((catalog) => catalog.id === "spells")!.entries! as RulesetCatalogEntry[];
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: roll,
    board: {
      grid: { width: 14, height: 5, tiles: Array.from({ length: 5 }, () => Array(14).fill("plains")) },
      placements: { mage: { x: 1, y: 2 }, ogre: { x: 11, y: 2 } },
    } as never,
    combatants: [
      {
        id: "mage",
        name: "Mage",
        side: "party",
        build: rulesetSheetBuildSchema.parse({
          abilities: { str: 10, dex: 10, con: 14, int: 10, wis: 18, cha: 10 },
          fields: { level: 5, ac: 16, speed: 30, hp_max: 40, spellcasting_ability: "wis" },
          lists: { spells: entries.flatMap((entry) => rowsFromCatalogEntry("spells", entry).map((one) => one.row)) },
        }),
        live: {},
        catalogs: { spells: entries },
      },
      {
        id: "ogre",
        name: "Ogre",
        side: "enemy",
        block: { health: 200, defense: 11, initiativeModifier: 0, speed: 40, actions: [] } as never,
      },
    ],
  });
  state.order = ["mage", "ogre"];
  state.turn = 0;
  return state;
};
const spell = (definition: RulesetDefinition, state: RulesetEncounterState) =>
  rulesetCombatOptions(definition, state, "mage").find((one) => one.label === "Fire Bolt");
const take = (definition: RulesetDefinition, state: RulesetEncounterState, choice: Record<string, unknown>) =>
  applyRulesetCombatChoice(definition, state, { actorId: "mage", targetIds: [], ...choice } as never, roll);
const step = { optionId: RULESET_MOVE_OPTION, to: { x: 2, y: 2 } };

for (const stationary of [true, false]) {
  const definition = parsed(fiveE(stationary));
  const start = fight(definition);
  const option = spell(definition, start)!;
  assert.equal(option.afterWalk, undefined);

  const walked = take(definition, start, step);
  assert.deepEqual(of(walked.events, "refused"), [], JSON.stringify(walked.events));
  assert.equal(spell(definition, walked.state)?.afterWalk, stationary ? true : undefined);
  const late = take(definition, walked.state, { optionId: option.id, targetIds: ["ogre"] });
  assert.equal(of(late.events, "refused").length, stationary ? 1 : 0);

  const cast = take(definition, start, { optionId: option.id, targetIds: ["ogre"] });
  assert.deepEqual(of(cast.events, "refused"), [], JSON.stringify(cast.events));
  assert.equal(rulesetCombatant(cast.state, "mage")!.movementLeft === 0, stationary);
}

const gate = /1\.917/u;
assert.match(String(getCapabilityPackageInstallIssue(manifest(916) as never, fiveE(true))), gate);
assert.doesNotMatch(String(getCapabilityPackageInstallIssue(manifest(916) as never, fiveE(false))), gate);

console.log("Stationary spells don't go with walking in one turn; gated at 1.917.");
