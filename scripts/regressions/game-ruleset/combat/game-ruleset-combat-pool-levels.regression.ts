/**
 * A pool shared out in levels or in targets (`healthPool.of`, `least`, `aloneAbove`), one save for a whole group
 * (`save.together`), a save harder for one target alone (`save.harderAlone`), targets up to a level (`upToLevel`), a buff
 * for those not in melee (`notInMelee`), a line that starts at a point (`area.startsAtPoint`), more with every added die
 * (`scales.flat`) and less damage for every die (`perDie`), Capability API 1.918.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rowsFromCatalogEntry,
  rulesetCombatant,
  rulesetCombatConditions,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  type RulesetCatalogEntry,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, of, parsed } from "../../fixtures/ruleset-harness.js";

const spell = (id: string, mechanics: Record<string, unknown>) => ({
  id: id.toLowerCase(),
  label: id,
  rows: [{ list: "spells", values: { name: id, level: 0, prepared: true } }],
  mechanics: { budget: "action", range: 200, ...mechanics },
});
const puts = (condition: string) => ({
  kind: "debuff",
  targets: "enemy",
  applies: [{ condition, duration: { rounds: 10 } }],
});
const sleeps = puts("unconscious");
const save = { save: "wis_save", onSuccess: "none" };
const doc = JSON.parse(fiveEText) as Record<string, any>;
const spells = [
  spell("Slumber", {
    ...sleeps,
    targetCount: 8,
    healthPool: { dice: "2d8", of: "levels", least: 1, aloneAbove: 4 },
    targetTypes: { is: { upToLevel: 4.5 } },
  }),
  spell("Fright", {
    ...sleeps,
    targetCount: 8,
    healthPool: { dice: "2d6", of: "levels", least: 1 },
    save: { ...save, together: true },
  }),
  spell("Hold", {
    ...sleeps,
    targetCount: 4,
    healthPool: { dice: "1d4", of: "targets", least: 1 },
    save: { ...save, harderAlone: 2 },
  }),
  spell("Darts", {
    kind: "attack",
    targets: "enemy",
    autoHit: true,
    amount: { dice: "1d6", flat: 1 },
    damageType: "fire",
    scales: { from: { field: "level" }, table: [[1, 0], [5, 2]], flat: 1 }, // prettier-ignore
  }),
  spell("Cheer", { kind: "buff", targets: "ally", notInMelee: true, applies: puts("parrying").applies }),
  spell("Stroke", {
    kind: "attack",
    targets: "enemy",
    amount: { dice: "1d6" },
    damageType: "lightning",
    save: { ...save, onSuccess: "half" },
    range: 100,
    area: { shape: "line", size: 20, startsAtPoint: true },
  }),
] as unknown as RulesetCatalogEntry[];
doc.catalogs.push({ id: "spells", label: "Spells", feeds: ["spells"], entries: spells });
doc.combat.conditions.push({
  condition: "deafened",
  modifiers: [{ to: "damage-taken", damageType: "fire", perDie: -1, alsoUnrolled: true }],
});
doc.combat.threat.tiers[0].level = 1;
const definition = parsed(doc);

/** A caster at one end of a hall and creatures of these levels at the other. */
const fight = (levels: number[], faces: (sides: number) => number, near = false, holds: string[] = []) => {
  const foes = levels.map((_, index) => `foe${index}`);
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: faces,
    board: {
      grid: { width: 40, height: 9, tiles: Array.from({ length: 9 }, () => Array(40).fill("plains")) },
      placements: {
        mage: { x: 1, y: 4 },
        ...Object.fromEntries(foes.map((id, index) => [id, near ? { x: 2, y: 4 } : { x: 16 + index, y: 4 }])),
      },
    } as never,
    combatants: [
      {
        id: "mage",
        name: "Mage",
        side: "party",
        build: rulesetSheetBuildSchema.parse({
          fields: { level: 5, ac: 16, speed: 30, hp_max: 40, spellcasting_ability: "wis" },
          lists: { spells: spells.flatMap((entry) => rowsFromCatalogEntry("spells", entry).map((one) => one.row)) },
        }),
        live: {},
        catalogs: { spells },
      },
      ...foes.map((id, index) => ({
        id,
        name: id,
        side: "enemy" as const,
        block: {
          health: 30,
          defense: 5,
          initiativeModifier: 0,
          speed: 30,
          level: levels[index],
          saves: { wis_save: 0 },
          actions: [
            { id: "claw", name: "Claw", budget: "action", toHit: 1, damage: { count: 1, sides: 4, flat: 0 }, reach: 1 },
          ],
        } as never,
      })),
    ],
  });
  state.order = ["mage", ...foes];
  state.turn = 0;
  for (const condition of holds) rulesetCombatant(state, "foe0")!.tracked.push({ condition, rounds: 9 } as never);
  const cast = (name: string, targetIds: string[] = foes, more: Record<string, unknown> = {}) => {
    const optionId = rulesetCombatOptions(definition, state, "mage").find((one) => one.label === name)!.id;
    const step = applyRulesetCombatChoice(
      definition,
      state,
      { actorId: "mage", optionId, targetIds, ...more } as never,
      faces,
    );
    const out = foes.filter((id) =>
      rulesetCombatConditions(definition, rulesetCombatant(step.state, id)!).includes("unconscious"),
    );
    return { ...step, out };
  };
  return { state, cast };
};
const lowSave = (pool: number) => (sides: number) => (sides === 20 ? 5 : pool);

// Eight levels: four of one level and one of three, a wounded one as much as a whole one; the strongest is left.
assert.deepEqual(fight([3, 1, 1, 3, 1, 1], lowSave(4)).cast("Slumber").out, ["foe0", "foe1", "foe2", "foe4", "foe5"]);
// One of 4+1 Hit Dice falls asleep alone, whatever the dice, and never in a crowd.
assert.deepEqual(fight([4.5], lowSave(1)).cast("Slumber").out, ["foe0"]);
assert.deepEqual(fight([4.5, 1], lowSave(8)).cast("Slumber").out, ["foe1"]);
// Above that it cannot be aimed at them at all.
assert.equal(of(fight([6], lowSave(8)).cast("Slumber").events, "refused").length, 1);

// One save for everybody, and one reached at least.
{
  const thrown: number[] = [];
  const faces = (sides: number) => (thrown.push(sides), sides === 20 ? 5 : 3);
  const start = fight([1, 1, 1], faces);
  thrown.length = 0;
  const step = start.cast("Fright");
  assert.equal(thrown.filter((sides) => sides === 20).length, 1);
  assert.equal(of(step.events, "save").length, 3);
  assert.deepEqual(fight([6], lowSave(1)).cast("Fright").out, ["foe0"]);
}

// As many of a group as the die says; one alone saves against 2 more.
{
  const group = fight([1, 1, 1, 1], lowSave(2)).cast("Hold");
  assert.equal(group.out.length, 2);
  const alone = fight([1], lowSave(2)).cast("Hold");
  assert.equal(of(alone.events, "save")[0]!.difficulty, of(group.events, "save")[0]!.difficulty + 2);
}

// Three darts of 1d6 + 1 each; one less for every die against somebody who resists it.
const harm = (step: { events: never[] | any[] }) => of(step.events, "damage").reduce((sum, one) => sum + one.dealt, 0);
assert.equal(harm(fight([1], lowSave(4)).cast("Darts")), 15);
assert.equal(harm(fight([1], lowSave(4), false, ["deafened"]).cast("Darts")), 12);
assert.equal(harm(fight([1], lowSave(1), false, ["deafened"]).cast("Darts")), 6, "a die never counts for less than 1");

// Nobody is cheered with an opponent beside them.
assert.equal(of(fight([1], lowSave(4)).cast("Cheer", ["mage"]).events, "refused").length, 0);
assert.equal(of(fight([1], lowSave(4), true).cast("Cheer", ["mage"]).events, "refused").length, 1);

// The stroke starts where it is aimed: four spaces from there, and nobody before it.
{
  const step = fight([1, 1, 1, 1, 1, 1], lowSave(4)).cast("Stroke", [], { at: { x: 17, y: 4 } });
  assert.deepEqual(
    of(step.events, "damage").map((one) => one.targetId),
    ["foe1", "foe2", "foe3", "foe4"],
  );
}

console.log("Pools in levels and targets, one save for a group, levels in target tests and lines from a point.");
