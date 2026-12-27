/**
 * A character out of the player's hands, and what everyone of a kind can do (Capability API 1.898).
 *
 *   - `behavior.takenOver`: the Engine declares and plays a player's character while the condition lasts.
 *   - `combat.abilities[].always`: catalog entries fighters have without a row on their sheets.
 *   - A foe carries the weapon the story gave it.
 */
import assert from "node:assert/strict";
import {
  createRulesetEncounter,
  rulesetArmAsTold,
  rulesetSheetBuildSchema,
  rulesetToldArm,
  type RulesetCombatant,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest, parsed } from "../../fixtures/ruleset-harness.js";

const doc = JSON.parse(fiveEText) as Record<string, any>;
const build = (level: number) =>
  rulesetSheetBuildSchema.parse({
    abilities: { str: 18, dex: 14, con: 16, int: 10, wis: 10, cha: 10 },
    fields: { level, ac: 14, speed: 30, hp_max: 60 },
    lists: {
      attacks: [
        { name: "Baseball bat", ability: "str", proficient: true, bonus: 0, damage: "4d8", damage_type: "bludgeoning" },
        { name: "Pistol", ability: "dex", proficient: true, bonus: 0, damage: "2d6", damage_type: "piercing" },
      ],
    },
  });
const fighter = (definition: ReturnType<typeof parsed>, level = 5): RulesetCombatant =>
  createRulesetEncounter({
    definition,
    seed: 4,
    roller: () => 10,
    combatants: [
      { id: "ada", name: "Ada", side: "party", build: build(level) },
      { id: "foe", name: "Foe", side: "enemy", build: build(level) },
    ],
  }).combatants[0]!;

// ── Entries everyone has, or everyone a value picks out ──
const given = structuredClone(doc);
given.combat.abilities[1].always = [{ entry: "feats/second-effort", who: { field: "level" } }];
const names = (one: RulesetCombatant) => one.actions.map((action) => action.label.toLowerCase());
assert.ok(!names(fighter(parsed(structuredClone(doc)))).some((name) => name.includes("second effort")));
assert.equal(names(fighter(parsed(structuredClone(given)))).filter((name) => name.includes("second effort")).length, 1);
given.combat.abilities[1].always[0].who = { const: 0 };
assert.ok(!names(fighter(parsed(structuredClone(given)))).some((name) => name.includes("second effort")));
assert.match(getCapabilityPackageInstallIssue(manifest(897) as never, given) ?? "", /1\.898 or newer/);
assert.equal(getCapabilityPackageInstallIssue(manifest(898) as never, given), null);
const takes = structuredClone(doc);
takes.combat.conditions.find((one: any) => one.condition === "frightened").behavior = { takenOver: true };
assert.match(getCapabilityPackageInstallIssue(manifest(897) as never, takes) ?? "", /1\.898 or newer/);
assert.equal(getCapabilityPackageInstallIssue(manifest(898) as never, takes), null);

// ── The told weapon ──
const definition = parsed(structuredClone(doc));
const armed = (name: string, blows: string[] = []) => {
  const foe = fighter(definition);
  const told = rulesetToldArm(name, blows);
  if (told) rulesetArmAsTold(definition, foe, told);
  return foe.actions.filter((action) => action.damage && !action.reaction);
};
const labels = (name: string, blows?: string[]) => armed(name, blows).map((action) => action.label);
assert.ok(labels("Bald ghoul").includes("Baseball bat") && labels("Bald ghoul").includes("Pistol"));
assert.ok(labels("Ghoul with a tire iron").includes("Tire iron"));
assert.ok(!labels("Ghoul with a tire iron").includes("Pistol"), "named with one weapon, it carries that one");
assert.ok(labels("Bald ghoul", ["Swings a crowbar"]).includes("Pistol"), "a written blow takes nothing away");
assert.ok(labels("Second gunman").includes("Pistol") && !labels("Second gunman").includes("Baseball bat"));
const torch = armed("Torchman").find((action) => action.label === "Torch")!;
assert.equal(torch.damage!.type, "fire");
assert.equal(torch.damage!.count, 2, "a torch is no club");
console.log("Taken over, always and told weapons regressions passed.");
