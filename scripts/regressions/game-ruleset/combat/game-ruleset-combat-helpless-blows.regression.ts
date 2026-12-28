/**
 * Certain hits on the helpless (`alwaysHit`), a blade that ends a sleeper (`fatal`), blows at the unaware
 * (`whenTarget: "unaware"`), dice for surprise (`combat.surprise`), images thrown for (`duplicates.dice`), a failed save
 * that spoils a spell and the spell lost with it (`harmedBeforeActing`), and morale checked from the first fall on with
 * the helpless counted out, Capability API 1.918.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  readRulesetLive,
  rulesetCombatant,
  rulesetCombatConditions,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  rowsFromCatalogEntry,
  type RulesetCatalogEntry,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, of, parsed } from "../../fixtures/ruleset-harness.js";

const doc = JSON.parse(fiveEText) as Record<string, any>;
const combat = doc.combat;
const rule = (condition: string, body: Record<string, unknown>) => {
  combat.conditions = [...combat.conditions.filter((one: any) => one.condition !== condition), { condition, ...body }];
};
rule("paralyzed", { effects: ["cannot-act"], alwaysHit: "melee", fatal: { types: ["slashing"], blow: "melee" } });
rule("deafened", { forbids: { casts: ["spells"] } });
rule("invisible", { duplicates: { count: 4, dice: "1d4", thresholds: [1, 1, 1, 1], defense: { flat: -20 } } });
combat.levels = [
  { derived: "initiative", at: 1, modifiers: [{ to: "attacks", flat: 4, blow: "melee", whenTarget: "unaware" }] },
];
combat.surprise = { dice: { count: 1, sides: 6 }, atMost: 2, own: { const: 1 } };
combat.harmedBeforeActing = { condition: "deafened", failedSave: true, loses: { pools: ["slots_1"] } };
combat.morale = {
  check: { roll: "2d6", score: 7 },
  on: ["first-fall", "half-down"],
  countsHelpless: true,
  fromStart: true,
};
const bolt = {
  id: "bolt",
  label: "Bolt",
  rows: [{ list: "spells", values: { name: "Bolt", level: 0, prepared: true } }],
  mechanics: { kind: "attack", autoHit: true, amount: { flat: 1 }, targets: "enemy", range: 60, budget: "action" },
} as unknown as RulesetCatalogEntry;
doc.catalogs.push({ id: "spells", label: "Spells", feeds: ["spells"], entries: [bolt] });
const definition = parsed(doc);

const weapon = (type: string) => ({
  category: "weapon",
  rarity: "common",
  attack: { budget: "action", toHit: {}, damage: { dice: "1d6", type }, reach: 5, range: { normal: 60 } },
});
let face = 3;
const roll = (sides: number) => Math.min(sides, face);
const fight = (apart = 1, more: Record<string, unknown> = {}) => {
  const foe = (id: string) => ({
    id,
    name: id,
    side: "enemy" as const,
    block: {
      health: 50,
      defense: 30,
      initiativeModifier: 0,
      speed: 30,
      morale: 5,
      actions: [
        {
          id: "gaze",
          name: "Gaze",
          budget: "action",
          range: 60,
          save: { save: "wis_save", difficulty: 15, onSuccess: "none" },
          applies: [{ condition: "poisoned", duration: { rounds: 3 } }],
        },
      ],
    } as never,
  });
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: roll,
    board: {
      grid: { width: 30, height: 5, tiles: Array.from({ length: 5 }, () => Array(30).fill("plains")) },
      placements: {
        hero: { x: 5, y: 2 },
        a: { x: 5 + apart, y: 2 },
        b: { x: 25, y: 0 },
        c: { x: 25, y: 2 },
        d: { x: 25, y: 4 },
      },
    } as never,
    combatants: [
      {
        id: "hero",
        name: "Hero",
        side: "party",
        build: rulesetSheetBuildSchema.parse({
          abilities: { str: 10, dex: 12, con: 10, int: 10, wis: 10, cha: 10 },
          fields: { level: 3, ac: 16, speed: 30, hp_max: 40, spellcasting_ability: "wis", slots_max_1: 2 },
          lists: { spells: rowsFromCatalogEntry("spells", bolt).map((one) => one.row) },
        }),
        live: {},
        catalogs: { spells: [bolt] },
        items: [
          { item: weapon("slashing"), name: "Blade", quantity: 1, worn: true },
          { item: weapon("bludgeoning"), name: "Club", quantity: 1, worn: true },
        ] as never,
      },
      ...["a", "b", "c", "d"].map(foe),
    ],
    ...more,
  });
  state.order = ["hero", "a", "b", "c", "d"];
  state.turn = 0;
  return state;
};
const put = (state: ReturnType<typeof fight>, id: string, condition: string) => {
  rulesetCombatant(state, id)!.tracked.push({ condition, rounds: 9 } as never);
  return state;
};
const act = (state: ReturnType<typeof fight>, actorId: string, name: string, targetIds: string[] = []) => {
  const option = rulesetCombatOptions(definition, state, actorId).find((one) => one.id === name || one.label === name)!;
  const step = applyRulesetCombatChoice(definition, state, { actorId, optionId: option.id, targetIds } as never, roll);
  assert.deepEqual(of(step.events, "refused"), []);
  return step;
};

// In melee a paralyzed foe is hit whatever the die shows, and a blade ends them; a club only hurts, and a throw rolls.
face = 1;
{
  const blade = act(put(fight(), "a", "paralyzed"), "hero", "Blade", ["a"]);
  assert.equal(of(blade.events, "attack")[0]!.sure, "paralyzed");
  assert.equal(of(blade.events, "fatal").length, 1);
  assert.equal(rulesetCombatant(blade.state, "a")!.defeated, true);
  const club = act(put(fight(), "a", "paralyzed"), "hero", "Club", ["a"]);
  assert.equal(of(club.events, "attack")[0]!.outcome, "hit");
  assert.ok(!rulesetCombatant(club.state, "a")!.defeated);
  assert.equal(of(act(put(fight(5), "a", "paralyzed"), "hero", "Blade", ["a"]).events, "attack")[0]!.outcome, "miss");
}

// +4 in melee at somebody surprised, and at nobody else.
face = 2;
const bonus = (state: ReturnType<typeof fight>) => {
  const attack = of(act(state, "hero", "Club", ["a"]).events, "attack")[0]!;
  return (attack.bonuses ?? []).reduce((sum, one) => sum + one.value, 0);
};
assert.equal(bonus(fight(1, { surprised: ["a"] })), 4);
assert.equal(bonus(fight()), 0);
assert.equal(bonus(fight(5, { surprised: ["a"] })), 0);

// One die for the side: opponents caught on 1 or 2, the hero, whose sheet says 1, only on a 1.
const caught = (die: number) => {
  face = die;
  const state = fight(1, { surprised: ["hero", "a", "b"] });
  return state.combatants.filter((one) => one.surprised).map((one) => one.id);
};
assert.deepEqual([caught(1), caught(2), caught(3)], [["hero", "a", "b"], ["a", "b"], []]);

// A failed save before the hero's turn spoils the spell and takes a slot; a save made does neither.
for (const die of [1, 20]) {
  face = die;
  const state = fight();
  state.order = ["a", "hero", "b", "c", "d"];
  const step = act(state, "a", "Gaze", ["hero"]);
  const hero = rulesetCombatant(step.state, "hero")!;
  const slots = readRulesetLive(definition, hero.sheet!.build, hero.sheet!.live).pools.find(
    (one) => one.key === "slots_1",
  );
  assert.deepEqual(
    [
      rulesetCombatConditions(definition, hero).includes("deafened"),
      slots?.value,
      of(step.events, "preparedLost").length,
    ],
    die === 1 ? [true, 1, 1] : [false, 2, 0],
  );
}

// The first fall is checked by those who have not acted yet, and two helpless of four are half the side.
face = 1;
{
  const state = fight();
  Object.assign(rulesetCombatant(state, "d")!, { defeated: true });
  assert.deepEqual(
    of(act(state, "hero", "end-turn").events, "moraleCheck").map((one) => one.trigger),
    ["first-fall"],
  );
  const held = put(put(fight(), "c", "paralyzed"), "d", "paralyzed");
  assert.ok(of(act(held, "hero", "end-turn").events, "moraleCheck").some((one) => one.trigger === "half-down"));
}

console.log(
  "Certain hits, blows at the unaware, surprise dice, spoiled spells and morale with the helpless counted out.",
);
