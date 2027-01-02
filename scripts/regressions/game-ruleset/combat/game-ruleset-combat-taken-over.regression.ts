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
  recoverRulesetAmmo,
  rulesetArmAsTold,
  rulesetDisarmAsTold,
  rulesetRangeAsNamed,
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
const labelsOf = (foe: RulesetCombatant) => foe.actions.map((action) => action.label);
const labels = (name: string, blows?: string[]) => armed(name, blows).map((action) => action.label);
assert.ok(labels("Bald ghoul").includes("Baseball bat") && labels("Bald ghoul").includes("Pistol"));
assert.ok(labels("Ghoul with a tire iron").includes("Tire iron"));
assert.ok(!labels("Ghoul with a tire iron").includes("Pistol"), "named with one weapon, it carries that one");
assert.ok(
  !labels("Bald ghoul", ["Swings a crowbar"]).includes("Pistol"),
  "told with a crowbar and no gun, it has none",
);
assert.ok(labels("Bald ghoul", ["Swings a crowbar", "Draws a pistol"]).includes("Pistol"));
assert.ok(!labels("Hunter (Bat)").includes("Pistol"), "a weapon in brackets is what it carries");
assert.ok(labels("Second gunman").includes("Pistol") && !labels("Second gunman").includes("Baseball bat"));
const torch = armed("Torchman").find((action) => action.label === "Torch")!;
assert.equal(torch.damage!.type, "fire");
assert.equal(torch.damage!.count, 2, "a torch is no club");
// Told with a weapon unlike any the creature has, it gets that weapon beside its own.
// What its bestiary entry throws once is left at home as well, unless the story spoke of it.
for (const [words, kept] of [
  ["", false],
  ["a club and a gas grenade", true],
] as const) {
  const guard = fighter(definition);
  guard.actions.push({
    ...structuredClone(guard.actions.find((action) => action.label === "Baseball bat")!),
    id: "gas",
    label: "Gas grenade",
    uses: { per: "encounter", count: 1 },
  });
  rulesetArmAsTold(definition, guard, rulesetToldArm("Farid Lindgren", ["Club swing"])!, words);
  assert.equal(labelsOf(guard).includes("Gas grenade"), kept);
}
const spines = fighter(definition);
spines.actions = spines.actions.filter((action) => action.label === "Baseball bat");
spines.actions[0]!.label = "Bone spurs";
rulesetArmAsTold(definition, spines, rulesetToldArm("Guard with a pistol")!);
assert.deepEqual(
  spines.actions.map((action) => [action.label, Boolean(action.range), Boolean(action.told)]),
  [
    ["Bone spurs", false, false],
    ["Pistol", true, true],
  ],
);
for (const name of ["Stun baton guard", "Fomor guard (baton)"]) {
  const guard = fighter(definition);
  guard.actions = guard.actions.filter((action) => action.label === "Baseball bat");
  guard.actions[0]!.label = "Bone spurs";
  // (a fist beside them is no reason to keep them)
  guard.actions.push({ ...structuredClone(guard.actions[0]!), id: "fist", label: "Fist", bare: true });
  rulesetArmAsTold(definition, guard, rulesetToldArm(name)!);
  assert.ok(!guard.actions.some((action) => action.label === "Bone spurs"), `${name} swings its baton`);
  assert.equal(guard.actions.length, 2);
}
assert.equal(rulesetToldArm("Pistol guard")?.name, "Pistol");
assert.equal(rulesetToldArm("Iron Guard"), undefined);
assert.equal(rulesetToldArm("Miner with a rusty pick")?.arm, "axe");
assert.equal(rulesetToldArm("Thief", ["Pick a pocket", "Lock pick"]), undefined);
// ── Told as unarmed, it leaves its weapons at home, and keeps them where it has no other blow ──
{
  const thug = fighter(definition);
  thug.actions = thug.actions.filter((action) => action.label === "Baseball bat");
  rulesetDisarmAsTold(thug);
  assert.deepEqual(labelsOf(thug), ["Baseball bat"]);
  thug.actions.push({ ...structuredClone(thug.actions[0]!), id: "fist", label: "Fist", bare: true });
  rulesetDisarmAsTold(thug);
  assert.deepEqual(labelsOf(thug), ["Fist"]);
}
// ── A made-up gun is fired from afar, by its name ──
const shoots = (label: string) => {
  const foe = fighter(definition);
  const blow = foe.actions.find((action) => action.label === "Baseball bat")!;
  blow.label = label;
  delete blow.range;
  blow.reach = 1;
  rulesetRangeAsNamed(definition, {}, foe);
  return blow;
};
assert.ok(shoots("Nail Gun Burst").range && shoots("Nail Gun Burst").reach === undefined);
assert.ok(shoots("Carbine Burst").range!.normal > shoots("Sidearm Fire").range!.normal);
for (const held of ["Rifle butt", "Pistol whip", "Shock Baton", "Cutting Arm"]) assert.ok(!shoots(held).range, held);

// ── A won fight leaves the party time to load again ──
{
  const ada = fighter(definition);
  const gun = ada.actions.find((action) => action.label === "Pistol")!;
  gun.clip = { item: 0, max: 5 };
  ada.actions.push({ id: "reload:0", kind: "reload", label: "Pistol", budget: "action", clip: gun.clip } as never);
  ada.loaded = { 0: 1 };
  const events = recoverRulesetAmmo({ combatants: [ada] } as never);
  assert.equal(ada.loaded[0], 5);
  assert.equal(events[0]?.type, "reload");
  ada.loaded = { 0: 1 };
  recoverRulesetAmmo({ combatants: [{ ...ada, side: "enemy" }] } as never);
  assert.equal(ada.loaded[0], 1);
}
console.log("Taken over, always and told weapons regressions passed.");
