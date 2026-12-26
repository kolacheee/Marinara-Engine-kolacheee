/**
 * Where a blow comes from and how far a shot goes (Capability API 1.885), what Pathfinder 2e needs of a board.
 *
 *   - `combat.flanking`: two friends on opposite sides of a foe strike it as if it held the condition, melee only,
 *     and only while both can act. A rider's `targetHas` counts a flank; `oncePer: "hit"` fires every time.
 *   - `combat.ranged.step`: a penalty for each whole step of range past the first.
 *   - `combat.opportunity.when` and a creature's `strikesLeaving`: who may strike at somebody leaving.
 *   - A modifier to defense with `add`: a shield's own bonus off its holder's sheet.
 *   - A rest that gives back a value of the sheet; what the schema refuses; the install gate.
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  applyRulesetSheetOp,
  createRulesetEncounter,
  rulesetCombatant,
  rulesetSheetBuildSchema,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import {
  fiveEText,
  getCapabilityPackageInstallIssue,
  manifest,
  of,
  parsed,
  refused,
} from "../../fixtures/ruleset-harness.js";

const document = (change?: (doc: Record<string, any>) => void): Record<string, any> => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.sheet.live.conditions.push({ id: "off_guard", label: "Off-guard" }, { id: "shield_up", label: "Shield up" });
  doc.combat.conditions.push(
    { condition: "off_guard", modifiers: [{ to: "defense", flat: -2 }] },
    { condition: "shield_up", modifiers: [{ to: "defense", add: { field: "shield_bonus" } }] },
  );
  doc.sheet.fields.push(
    { id: "shield_bonus", label: "Shield bonus", type: "number", min: 0, max: 5, default: 0, section: "combat" },
    { id: "watchful", label: "Strikes leavers", type: "number", min: 0, max: 1, default: 0, section: "combat" },
  );
  doc.combat.flanking = { condition: "off_guard" };
  doc.combat.ranged = { step: -2 };
  doc.combat.opportunity = { budget: "reaction", when: { field: "watchful" } };
  doc.rests.find((rest: { id: string }) => rest.id === "long").restore[0] = {
    pool: "hp",
    by: { value: { field: "level" } },
  };
  change?.(doc);
  return doc;
};
const definition = parsed(document());

const stab = {
  id: "stab",
  name: "Stab",
  budget: "action",
  toHit: 5,
  reach: 5,
  damage: { count: 1, sides: 4, flat: 0 },
};
const shot = {
  id: "shot",
  name: "Shot",
  budget: "action",
  toHit: 5,
  range: { normal: 20, long: 120 },
  damage: { count: 1, sides: 4, flat: 0 },
};
const sneak = {
  id: "sneak",
  label: "Sneak attack",
  on: "hit",
  oncePer: "hit",
  targetHas: ["off_guard"],
  amount: { count: 0, sides: 0, flat: 3 },
};
const block = (extra: Record<string, unknown> = {}): RulesetStatBlock =>
  ({
    health: 60,
    defense: 14,
    initiativeModifier: 0,
    speed: 30,
    size: "medium",
    abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    saves: {},
    actions: [stab, shot],
    ...extra,
  }) as unknown as RulesetStatBlock;
const hero = (fields: Record<string, unknown> = {}) =>
  rulesetSheetBuildSchema.parse({
    abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    fields: { level: 4, ac: 12, speed: 30, hp_max: 40, hit_die: "d10", ...fields },
  });
type One = { side: "party" | "enemy"; at: [number, number]; block?: RulesetStatBlock; build?: ReturnType<typeof hero> };
const fight = (all: Record<string, One>) => {
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: () => 10,
    combatants: Object.entries(all).map(([id, one]) => ({
      id,
      name: id,
      side: one.side,
      ...(one.build ? { build: one.build, live: {}, catalogs: {} } : { block: one.block ?? block() }),
    })) as never,
    board: {
      grid: { width: 20, height: 9, tiles: Array.from({ length: 9 }, () => Array(20).fill("plains")) },
      placements: Object.fromEntries(Object.entries(all).map(([id, one]) => [id, { x: one.at[0], y: one.at[1] }])),
    } as never,
  });
  state.order = Object.keys(all);
  state.turn = 0;
  return state;
};
/** One blow with a fixed die, and what came of it. */
const strike = (state: ReturnType<typeof fight>, actorId: string, optionId: string, targetId: string, die = 7) => {
  const step = applyRulesetCombatChoice(definition, state, { actorId, optionId, targetIds: [targetId] }, (sides) =>
    sides === 20 ? die : 2,
  );
  assert.deepEqual(of(step.events, "refused"), []);
  const [attack] = of(step.events, "attack");
  assert.ok(attack, "a blow was rolled");
  return { attack, dealt: of(step.events, "damage").map((one) => one.dealt), state: step.state };
};

// ── A flank ──
{
  const scene = (friend: [number, number], extra: Record<string, unknown> = {}) =>
    fight({
      ada: { side: "party", at: [4, 4], block: block({ riders: [sneak] }) },
      foe: { side: "enemy", at: [5, 4] },
      bo: { side: "party", at: friend, block: block(extra) },
    });
  // 7 + 5 = 12 against 14, or 12 flanked.
  const across = strike(scene([6, 4]), "ada", "stab", "foe");
  assert.equal(across.attack.outcome, "hit", "a friend across from it");
  assert.deepEqual(across.dealt, [2, 3], "the flank counts for the rider");
  const beside = strike(scene([5, 5]), "ada", "stab", "foe");
  assert.equal(beside.attack.outcome, "miss", "beside it, but not across");
  const behindUs = strike(scene([3, 4]), "ada", "stab", "foe", 15);
  assert.deepEqual(behindUs.dealt, [2], "a hit with no flank leaves the rider out");
  const corners = fight({
    ada: { side: "party", at: [4, 3] },
    foe: { side: "enemy", at: [5, 4] },
    bo: { side: "party", at: [6, 5] },
  });
  assert.equal(strike(corners, "ada", "stab", "foe").attack.outcome, "hit", "opposite corners flank too");
  assert.equal(strike(scene([6, 4]), "ada", "shot", "foe").attack.defense, 14, "a shot never flanks");
  const stunned = scene([6, 4]);
  rulesetCombatant(stunned, "bo")!.tracked.push({ condition: "stunned", rounds: null } as never);
  assert.equal(strike(stunned, "ada", "stab", "foe").attack.outcome, "miss", "a friend who cannot act does not flank");
  const open = scene([6, 4]);
  const after = strike(open, "ada", "stab", "foe").state;
  assert.equal(rulesetCombatant(after, "foe")!.tracked.length, 0, "nothing is put on whoever is flanked");
}

// ── Steps of range ──
{
  const far = (x: number) => fight({ ada: { side: "party", at: [0, 4] }, foe: { side: "enemy", at: [x, 4] } });
  const near = strike(far(4), "ada", "shot", "foe", 9);
  assert.equal(near.attack.total, 14, "within the first step");
  const second = strike(far(5), "ada", "shot", "foe", 9);
  assert.equal(second.attack.total, 12);
  assert.deepEqual(
    second.attack.bonuses?.map((one) => [one.rangeStep, one.value]),
    [[2, -2]],
  );
  const third = strike(far(12), "ada", "shot", "foe", 9);
  assert.deepEqual(
    third.attack.bonuses?.map((one) => [one.rangeStep, one.value]),
    [[3, -4]],
  );
}

// ── Who strikes at somebody leaving ──
{
  const leaves = (watcher: Pick<One, "block" | "build">) => {
    const state = fight({
      runner: { side: "enemy", at: [5, 4] },
      watcher: { side: "party", at: [4, 4], ...watcher },
    });
    const step = applyRulesetCombatChoice(
      definition,
      state,
      { actorId: "runner", optionId: "move:walk", targetIds: [], to: { x: 9, y: 4 } },
      () => 10,
    );
    assert.deepEqual(of(step.events, "refused"), []);
    return of(step.events, "attack").length + of(step.events, "window").length > 0;
  };
  assert.equal(leaves({ block: block() }), false, "a creature that says nothing lets them go");
  assert.equal(leaves({ block: block({ strikesLeaving: true }) }), true);
}

// ── A shield's own bonus ──
{
  const state = fight({
    foe: { side: "enemy", at: [5, 4] },
    ada: { side: "party", at: [4, 4], build: hero({ shield_bonus: 2 }) },
  });
  rulesetCombatant(state, "ada")!.tracked.push({ condition: "shield_up", rounds: null } as never);
  assert.equal(strike(state, "foe", "stab", "ada").attack.defense, 14, "12 and the shield's 2");
}

// ── A rest worth a value of the sheet ──
{
  const rested = applyRulesetSheetOp(
    definition,
    hero(),
    { pools: { hp: { value: 10 } } },
    { op: "rest", rest: "long" },
    () => 1,
  );
  assert.ok(rested.ok, JSON.stringify(rested));
  assert.equal(rested.live.pools?.hp?.value, 14, "4, the level, on top of 10");
}

// ── Refusals and the install gate ──
refused(
  document((doc) => (doc.combat.flanking = { condition: "nobody" })),
  /flanking.*Unknown condition "nobody"/,
);
refused(
  document((doc) => (doc.combat.opportunity.when = { field: "nothing" })),
  /opportunity/,
);
const plain = JSON.parse(fiveEText) as Record<string, any>;
for (const change of [
  (doc: any) => (doc.combat.opportunity.when = { field: "level" }),
  (doc: any) => (doc.combat.ranged.step = -2),
  (doc: any) => (doc.combat.flanking = { condition: "prone" }),
  (doc: any) => (doc.rests[1].restore[0] = { pool: "hp", by: { value: { field: "level" } } }),
]) {
  const doc = structuredClone(plain);
  change(doc);
  parsed(doc);
  assert.match(getCapabilityPackageInstallIssue(manifest(884) as never, doc) ?? "", /1\.885/);
  assert.equal(getCapabilityPackageInstallIssue(manifest(885) as never, doc), null);
}

console.log("Flanks, steps of range, who strikes at somebody leaving, a shield's bonus and a rest off the sheet hold.");
