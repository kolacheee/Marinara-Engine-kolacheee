/**
 * Saves of a ruleset rolled against the sheet's own number, in a fight on the board (Capability API 1.885): an
 * old-school save of 12 is met by 12 or more on a d20, so in a fight thrown up against 20 it adds 8, and is met as
 * often. A number to stay under, and one of other dice (a percentage), count as likely as they are too.
 */
import assert from "node:assert/strict";
import {
  createRulesetEncounter,
  rulesetCombatant,
  rulesetSheetBuildSchema,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, parsed } from "../../fixtures/ruleset-harness.js";

const document = (against: "at-least" | "at-most") => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  delete doc.layers;
  doc.catalogs = [];
  doc.resolution = {
    kind: "roll-against",
    dice: { count: 1, sides: 20 },
    abilityModifier: { op: "identity" },
    proficiencyTiers: [{ id: "class", label: "Class", multiplier: 1 }],
    difficultyLadder: [{ label: "Standard", dc: 0 }],
    proficiency: { bonus: { const: 100 } },
    against,
    overrides: [
      {
        id: "percent",
        label: "Percentages",
        saves: ["dex_save"],
        set: { dice: { count: 1, sides: 100 }, against: "at-most" },
      },
    ],
  };
  delete doc.sheet.saveTiers;
  doc.sheet.fields.push(
    { id: "death", label: "Death", type: "number", min: 1, max: 20, default: 12, section: "combat" },
    { id: "dodge", label: "Dodge", type: "number", min: 1, max: 100, default: 30, section: "combat" },
  );
  for (const save of doc.sheet.saves) {
    delete save.ability;
    save.cap = { field: save.id === "dex_save" ? "dodge" : "death" };
  }
  return doc;
};
const saves = (against: "at-least" | "at-most") => {
  const definition = parsed(document(against));
  const build = rulesetSheetBuildSchema.parse({
    abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    fields: { level: 1, ac: 12, speed: 30, hp_max: 10, hit_die: "d10" },
    saves: { con_save: "class", dex_save: "class" },
  });
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: () => 10,
    combatants: [
      { id: "ada", name: "Ada", side: "party", build, live: {}, catalogs: {} },
      { id: "bo", name: "Bo", side: "enemy", build, live: {}, catalogs: {} },
    ],
  } as never);
  return rulesetCombatant(state, "ada")!.saves;
};
/** How many faces of a d20 meet a save against 20. */
const met = (adds: number) => Array.from({ length: 20 }, (_, i) => i + 1).filter((die) => die + adds >= 20).length;

const up = saves("at-least");
assert.equal(up.con_save, 8);
assert.equal(met(up.con_save!), 9, "12 to 20, nine faces");
const under = saves("at-most");
assert.equal(met(under.con_save!), 12, "1 to 12, twelve faces");
assert.equal(met(under.dex_save!), 6, "30 in 100 is six faces in twenty");
console.log("Saves rolled against the sheet's own number are met as often in a fight as outside one.");
