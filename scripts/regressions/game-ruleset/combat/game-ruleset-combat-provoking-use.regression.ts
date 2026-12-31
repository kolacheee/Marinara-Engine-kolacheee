// Capability API 1.914: a spell or a shot made within reach of somebody who strikes at those leaving it draws their
// strike first, and one it brings down loses what they were doing.
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  rowsFromCatalogEntry,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  rulesetWindowOptions,
  RULESET_PASS_OPTION,
  type RulesetCatalogEntry,
  type RulesetEncounterState,
} from "../../../../packages/shared/src/index.js";
import type { TacticalGrid } from "../../../../packages/shared/src/features/tactical-combat/types.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";

const bolt = {
  id: "bolt",
  label: "Bolt",
  rows: [{ list: "spells", values: { name: "Bolt", level: 1, prepared: true } }],
  mechanics: { kind: "attack", attackRoll: true, range: 120, amount: { flat: 3 }, damageType: "fire" },
} as unknown as RulesetCatalogEntry;
const document = (also: unknown) => {
  const doc = JSON.parse(fiveEText);
  doc.catalogs.push({ id: "spells", label: "Spells", feeds: ["spells"], entries: [bolt] });
  if (also) doc.combat.opportunity.also = also;
  return doc;
};
const parse = (doc: unknown) => {
  const parsed = parseRulesetDefinition(doc);
  assert.ok(parsed.ok, parsed.ok ? "" : parsed.issues.join("; "));
  return parsed.definition;
};
assert.equal(parseRulesetDefinition(document({ catalogs: ["nothing"] })).ok, false);
assert.equal(parseRulesetDefinition(document({})).ok, false);
assert.match(String(getCapabilityPackageInstallIssue(manifest(913), document({ shots: true }))), /1\.914/u);

const build = rulesetSheetBuildSchema.parse({
  abilities: { str: 10, dex: 14, con: 10, int: 10, wis: 16, cha: 10 },
  fields: { level: 5, ac: 12, speed: 30, hp_max: 15, spellcasting_ability: "wis", slots_max_1: 9 },
  lists: { spells: rowsFromCatalogEntry("spells", bolt).map((row) => row.row) },
});
const grid: TacticalGrid = {
  width: 10,
  height: 6,
  tiles: Array.from({ length: 6 }, () => Array(10).fill("plains")),
};
const club = {
  id: "club",
  name: "Club",
  budget: "action",
  toHit: 9,
  damage: { count: 3, sides: 6, flat: 0 },
  reach: 5,
};
const fight = (also: unknown, foeX: number) => {
  const definition = parse(document(also));
  const state = createRulesetEncounter({
    definition,
    seed: 4,
    roller: () => 10,
    board: { grid, placements: { wren: { x: 2, y: 2 }, ogre: { x: foeX, y: 2 } } },
    combatants: [
      { id: "wren", name: "Wren", side: "party", build, catalogs: { spells: [bolt] } },
      {
        id: "ogre",
        name: "Ogre",
        side: "enemy",
        block: { health: 40, defense: 10, initiativeModifier: 0, actions: [club] },
      },
    ],
  } as never) as RulesetEncounterState;
  state.turn = state.order.indexOf("wren");
  const option = rulesetCombatOptions(definition, state, "wren").find((one) => one.label === "Bolt");
  assert.ok(option);
  const cast = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: "wren", optionId: option.id, targetIds: ["ogre"] },
    () => 10,
  );
  assert.equal(cast.refusal, undefined);
  return { definition, option, cast };
};

// Beside the ogre: marked on the menu, asked first, struck first, and then it lands.
for (const face of [1, 6]) {
  const { definition, option, cast } = fight({ catalogs: ["spells"] }, 3);
  assert.deepEqual(option.provokes, ["ogre"]);
  assert.equal(cast.state.window?.trigger.kind, "leaves-reach");
  assert.deepEqual(cast.state.window?.waiting, ["ogre"]);
  const strike = rulesetWindowOptions(definition, cast.state, "ogre").find((one) => one.id !== RULESET_PASS_OPTION);
  assert.ok(strike);
  const struck = applyRulesetCombatChoice(
    definition,
    cast.state,
    { actorId: "ogre", optionId: strike.id, targetIds: [] },
    (sides) => (sides === 20 ? 15 : face),
  );
  const types = struck.events.map((event) => event.type);
  assert.ok(types.includes("opportunity"));
  const hurt = struck.events.some((event) => event.type === "damage" && event.targetId === "ogre");
  assert.equal(struck.state.window, undefined);
  assert.equal(hurt, face === 1, "it lands after the strike, unless its caster is brought down");
}
// Passed over, the spell lands; out of reach, by shots alone in a file that names catalogs, or without the key, nobody is asked.
{
  const { definition, cast } = fight({ catalogs: ["spells"] }, 3);
  const passed = applyRulesetCombatChoice(
    definition,
    cast.state,
    { actorId: "ogre", optionId: RULESET_PASS_OPTION, targetIds: [] },
    () => 10,
  );
  assert.ok(passed.events.some((event) => event.type === "damage" && event.targetId === "ogre"));
}
for (const [also, x] of [
  [{ catalogs: ["spells"] }, 6],
  [undefined, 3],
] as const) {
  const { option, cast } = fight(also, x);
  assert.equal(option.provokes, undefined);
  assert.equal(cast.state.window, undefined);
}
// A shot counts by how it is made.
assert.deepEqual(fight({ shots: true }, 3).option.provokes, ["ogre"]);
console.log("Provoking uses: a spell beside a foe draws a strike first, and one brought down loses it.");
