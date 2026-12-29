/**
 * What a fighter's hands, cover and luck decide (Capability API 1.918): contests that need a free slot (`freeSlot`),
 * bare rolls before anything aimed lands (`flatCheck`, `seesPast`), lesser cover from somebody in the way
 * (`cover.creatures.bonus`) made better (`raisesCover`), entries everybody may use (`combat.everyone`) with a failed
 * attack rolled again for a pool point, and a shield harmed by the blow it stops (`wearsItem`).
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  type RulesetDefinition,
  type RulesetEncounterState,
  type RulesetSheetItem,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, of, parsed, refused } from "../../fixtures/ruleset-harness.js";

const gear = (name: string, category: string, count: number, body: Record<string, unknown> = {}) =>
  ({
    name,
    quantity: 1,
    worn: true,
    item: { category, slots: { hands: count }, ...body },
  }) as unknown as RulesetSheetItem;
const attack = {
  budget: "action",
  toHit: { abilities: ["str"] },
  damage: { dice: "1d8", abilities: ["str"], type: "slashing" },
};
const axe = gear("Axe", "weapon", 1, { attack });
const flail = gear("Flail", "weapon", 1, { attack, tags: ["trip"] });
const shield = gear("Shield", "shield", 1, { stats: { shield_hp: 8 } });

const document = (edit: (doc: Record<string, any>) => void = () => {}) => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.items = {
    categories: [
      { id: "weapon", label: "Weapons" },
      { id: "shield", label: "Shields" },
    ],
    slots: [{ id: "hands", label: "Hands", count: 2 }],
    stats: [{ id: "shield_hp", label: "Shield health", type: "number", min: 0, max: 100, default: 0 }],
  };
  for (const id of ["blocking", "shield_broken", "crouching", "lucky"]) {
    doc.combat.conditions.push({ condition: id });
    doc.sheet.live.conditions.push({ id, label: id });
  }
  edit(doc);
  return doc;
};
const condition = (doc: Record<string, any>, id: string) =>
  doc.combat.conditions.find((one: Record<string, unknown>) => one.condition === id);

let dice: number[] = [];
const roller = (sides: number) => dice.shift() ?? (sides === 20 ? 10 : 3);
const fight = (
  definition: RulesetDefinition,
  items: RulesetSheetItem[],
  held: { hero?: string[]; foe?: string[]; between?: boolean } = {},
): RulesetEncounterState => {
  dice = [];
  const block = (name: string) => ({
    health: 200,
    defense: 12,
    initiativeModifier: -20,
    checks: { might: 0, agility: 0 },
    actions: [
      { id: "claw", name: `${name}'s claw`, budget: "action", toHit: 8, damage: { count: 0, sides: 0, flat: 5 } },
    ],
  });
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller,
    board: {
      grid: { width: 9, height: 3, tiles: Array.from({ length: 3 }, () => Array(9).fill("plains")) },
      placements: {
        hero: { x: 1, y: 1 },
        foe: held.between ? { x: 3, y: 1 } : { x: 2, y: 1 },
        other: { x: 2, y: held.between ? 1 : 0 },
      },
    } as never,
    combatants: [
      {
        id: "hero",
        name: "Hero",
        side: "party",
        build: rulesetSheetBuildSchema.parse({
          abilities: { str: 14, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
          fields: { level: 1, ac: 12, speed: 30, hp_max: 60 },
        }),
        live: {},
        items,
      },
      { id: "foe", name: "Foe", side: "enemy", block: block("Foe") as never },
      { id: "other", name: "Other", side: "enemy", block: block("Other") as never },
    ],
  });
  state.order = ["hero", "foe", "other"];
  state.turn = 0;
  for (const [id, conditions] of [
    ["hero", held.hero ?? []],
    ["foe", held.foe ?? []],
  ] as const) {
    for (const one of conditions) rulesetCombatant(state, id)!.tracked.push({ condition: one, rounds: null } as never);
  }
  return state;
};
const find = (definition: RulesetDefinition, state: RulesetEncounterState, pattern: RegExp, actor = "hero") =>
  rulesetCombatOptions(definition, state, actor).find((one) => pattern.test(one.label))!;
const swing = (
  definition: RulesetDefinition,
  state: RulesetEncounterState,
  rolls: number[],
  actor = "hero",
  at = "foe",
) => {
  const option = find(definition, state, actor === "hero" ? /axe/iu : /claw/iu, actor);
  dice = [...rolls];
  const step = applyRulesetCombatChoice(
    definition,
    state,
    { actorId: actor, optionId: option.id, targetIds: [at] } as never,
    roller,
  );
  assert.deepEqual(of(step.events, "refused"), []);
  return step;
};

// A contest needs a hand with nothing in it, or a weapon made for it.
{
  const definition = parsed(
    document((doc) => {
      doc.combat.contests.find((one: any) => one.id === "grapple").freeSlot = { slot: "hands" };
      doc.combat.contests.find((one: any) => one.id === "shove_prone").freeSlot = {
        slot: "hands",
        orHolding: ["trip"],
      };
    }),
  );
  const open = (items: RulesetSheetItem[], pattern: RegExp) => {
    const state = fight(definition, items);
    const option = find(definition, state, pattern);
    const step = applyRulesetCombatChoice(
      definition,
      state,
      { actorId: "hero", optionId: option.id, targetIds: ["foe"] } as never,
      roller,
    );
    return of(step.events, "refused").length === 0;
  };
  assert.deepEqual([open([axe], /grapple/iu), open([axe, shield], /grapple/iu)], [true, false]);
  assert.deepEqual([open([axe, shield], /prone/iu), open([flail, shield], /prone/iu)], [false, true]);
}

// A bare roll first: failed, nothing lands; met, the attack goes on; and nobody rolls it who sees past it.
{
  const definition = parsed(
    document((doc) => {
      condition(doc, "invisible").flatCheck = { against: 11 };
      condition(doc, "invisible").effects = [];
      condition(doc, "lucky").seesPast = ["invisible"];
    }),
  );
  const lost = swing(definition, fight(definition, [axe], { foe: ["invisible"] }), [10]);
  assert.deepEqual(of(lost.events, "attack"), []);
  assert.equal(of(lost.events, "aimCheck").length, 1);
  assert.equal(rulesetCombatant(lost.state, "hero")!.budgets.action, 0, "the action is spent all the same");
  const met = swing(definition, fight(definition, [axe], { foe: ["invisible"] }), [11, 15]);
  assert.equal(of(met.events, "attack").length, 1);
  const seen = swing(definition, fight(definition, [axe], { foe: ["invisible"], hero: ["lucky"] }), [15]);
  assert.deepEqual(of(seen.events, "aimCheck"), []);
  assert.equal(of(seen.events, "attack").length, 1);
}

// Somebody in the way is worth 1, and 2 to somebody who makes the most of it.
{
  const definition = parsed(
    document((doc) => {
      doc.combat.cover = { bonus: 2, threeQuarters: 4, creatures: { bonus: 1 } };
      condition(doc, "crouching").raisesCover = true;
    }),
  );
  const defense = (held: string[], between: boolean) => {
    const state = fight(definition, [axe], { foe: held, between });
    const bow = rulesetCombatant(state, "hero")!.actions.find((one) => /axe/iu.test(one.label))!;
    bow.range = 10;
    return of(swing(definition, state, [15]).events, "attack")[0]!.defense;
  };
  assert.deepEqual([defense([], true), defense(["crouching"], true), defense(["crouching"], false)], [13, 14, 12]);
}

// Everybody's entry, without a row: a failed attack is rolled again for a point, and only while there is one.
{
  const definition = parsed(
    document((doc) => {
      doc.sheet.live.pools.push({ id: "luck", label: "Luck", max: { field: "level" } });
      doc.catalogs.push({
        id: "moves",
        label: "Moves",
        feeds: ["spells"],
        entries: [
          {
            id: "again",
            label: "Again",
            rows: [{ list: "spells", values: { name: "Again", level: 0 } }],
            mechanics: {
              kind: "utility",
              rescue: { roll: "attacks", by: "reroll" },
              cost: [{ pool: "luck", amount: 1 }],
            },
          },
        ],
      });
      doc.combat.everyone = ["moves/again"];
    }),
  );
  const first = swing(definition, fight(definition, [axe]), [2, 18, 4]);
  assert.equal(of(first.events, "rolledAgain").length, 1);
  assert.equal(of(first.events, "damage").length, 1, "the second roll counts");
  rulesetCombatant(first.state, "hero")!.budgets.action = 1;
  const second = swing(definition, first.state, [2, 18]);
  assert.deepEqual(of(second.events, "rolledAgain"), []);
}

// A shield takes what gets past it, and breaks at half its health.
{
  const definition = parsed(
    document((doc) => {
      condition(doc, "blocking").wearsItem = { category: "shield", health: "shield_hp", breaks: "shield_broken" };
    }),
  );
  const state = fight(definition, [axe, shield], { hero: ["blocking"] });
  state.turn = 1;
  const hit = swing(definition, state, [15], "foe", "hero");
  assert.equal(of(hit.events, "itemHarmed").length, 1);
  assert.ok(rulesetCombatant(hit.state, "hero")!.tracked.some((one) => one.condition === "shield_broken"));
}

refused(
  document((doc) => (doc.combat.contests[0].freeSlot = { slot: "tail" })),
  /Unknown item slot "tail"/u,
);
refused(
  document(
    (doc) => (condition(doc, "blocking").wearsItem = { category: "shield", health: "nope", breaks: "shield_broken" }),
  ),
  /Unknown item stat "nope"/u,
);
refused(
  document((doc) => (condition(doc, "blocking").flatCheck = {})),
  /"own", "against" or both/u,
);

console.log("Free hands, bare rolls, lesser cover, everybody's entries and harmed shields hold.");
