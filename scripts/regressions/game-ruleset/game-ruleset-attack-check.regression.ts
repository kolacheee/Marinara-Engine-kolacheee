// An attack rolled in the story is a check named after the weapon: it adds what the sheet adds to hit, as a battle does.
import assert from "node:assert/strict";
import {
  defaultRulesetSheetBuild,
  parseRulesetDefinition,
  rulesetSheetBuildSchema,
} from "../../../packages/shared/src/index.js";
import { fiveEText } from "../fixtures/ruleset-harness.js";

const { buildSkillCheckRulesetContext, rulesetCheckModifierFor } =
  await import("../../../packages/server/src/services/game/skill-check-resolution.service.js");
const { rulesetAttackNamed, rulesetSheetAttacks } =
  await import("../../../packages/server/src/services/game/ruleset-attack-check.service.js");
const { narratedPartyAttacksText } =
  await import("../../../packages/server/src/services/game/narrated-foes.service.js");

const parsed = parseRulesetDefinition(JSON.parse(fiveEText));
assert.ok(parsed.ok);
const { definition } = parsed;
const attack = (name: string, ability: string) => ({
  name,
  ability,
  proficient: true,
  bonus: 0,
  damage: "1d8",
  damage_type: "piercing",
});
const build = rulesetSheetBuildSchema.parse({
  abilities: { str: 10, dex: 16, con: 12, int: 10, wis: 14, cha: 8 },
  fields: { level: 1, ac: 14, speed: 30, hp_max: 12 },
  lists: { attacks: [attack("Longbow", "dex"), attack("Club", "str")] },
});
const ranger = { name: "Tamsin", rulesetSheet: { v: 1, build } };
const blank = { name: "Bram", rulesetSheet: { v: 1, build: defaultRulesetSheetBuild(definition) } };
const context = buildSkillCheckRulesetContext(definition, [ranger, blank], ranger);

const read = rulesetSheetAttacks(definition, { name: "Tamsin", build })!;
assert.equal(read.defense, 14);
const bow = read.attacks.find((one) => one.label === "Longbow")!;
assert.equal(bow.toHit, 5, "Dexterity and proficiency");
for (const asked of ["Longbow", "Longbow attack", "Attack roll with the longbow", "attack"])
  assert.equal(rulesetCheckModifierFor(context, asked), 5, asked);
// An ability named beside the weapon is what the weapon uses already.
assert.equal(rulesetCheckModifierFor(context, "Longbow attack", undefined, "Dexterity"), 5);
assert.equal(rulesetCheckModifierFor(context, "Club", "Tamsin"), 2);
// What the sheet has a name for stays that check.
assert.equal(rulesetCheckModifierFor(context, "Dexterity"), 3);
assert.equal(rulesetAttackNamed("Persuasion", read.attacks), undefined);
assert.equal(rulesetCheckModifierFor(context, "Longbow attack", "A stranger"), 0);

const told = narratedPartyAttacksText({ definition, cards: [{ name: "Tamsin", build }], live: null });
assert.match(told, /Tamsin: defense 14; Longbow \(\+5 to hit, 1d8\+3 piercing damage\)/u);
console.log("attack checks: ok");
process.exit(0);
