/**
 * More of a fight rolled at or under skill (Capability API 1.919), the way GURPS fights.
 *
 *   - A step with an action, an attack on the run past it, and getting up for an action.
 *   - Shock, a major wound and its roll, recovery at the end of a turn, and a creature slowed by its wounds.
 *   - Criticals by skill, the tables of critical hits and misses.
 *   - Creature defenses by roll that wear down, one no blow of a kind is answered with, and stepping back.
 *   - Armor divided.
 *   - A way to attack kept to blades, and one kept to what shoots (1.958).
 */
import assert from "node:assert/strict";

import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  rulesetAimModes,
  rulesetCombatant,
  rulesetCombatConditions,
  rulesetCombatHealth,
  rulesetCombatOptions,
  type RulesetCombatEvent,
  type RulesetDefinition,
  type RulesetEncounterState,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";

const doc = JSON.parse(fiveEText) as Record<string, any>;
const combat = doc.combat;
for (const id of ["shock", "reeling", "stunned_hit", "running", "tipped"])
  doc.sheet.live.conditions.push({ id, label: id.replace("_", " ") });
combat.distance.hexes = true;
combat.defense = { const: 0 };
combat.economy.step = { distance: 5, attacking: "running" };
combat.economy.standing = "action";
combat.attackRoll = {
  dice: { count: 3, sides: 6 },
  naturals: { max: "none", min: "none" },
  critical: "none",
  under: { critical: 4, criticalBy: [{ skill: 15, upTo: 5 }], fumble: 17 },
  criticalHits: {
    label: "Critical hit",
    dice: "1d6",
    results: [
      { upTo: 1, label: "Triple harm", times: 3 },
      { label: "No more than that", text: "Only the usual harm." },
    ],
  },
  criticalMisses: {
    label: "Critical miss",
    from: 17,
    dice: "1d6",
    results: [
      { upTo: 1, label: "Loses balance", condition: "tipped", rounds: 1 },
      { label: "Falls over", condition: "prone" },
    ],
  },
  defend: {
    rolls: [
      { id: "dodge", label: "Dodge", value: { const: 9 } },
      { id: "block", label: "Block", value: { const: 9 }, notAgainst: ["gun"] },
    ],
    retreat: { dodge: 3 },
  },
  armor: { const: 0 },
};
combat.wounded = {
  shock: { condition: "shock" },
  major: { over: 0.5, check: { const: 10 }, failed: ["stunned_hit"] },
  slowed: { below: 0.34, rolls: ["dodge"] },
};
combat.conditions.push(
  { condition: "shock", value: { max: 4 }, modifiers: [{ to: "attacks", perValue: -1 }] },
  { condition: "stunned_hit", recovers: { check: { const: 10 }, at: "turn-end" } },
  { condition: "tipped", modifiers: [{ to: "defense", flat: -2 }] },
  { condition: "running", modifiers: [{ to: "attacks", flat: -4, skillMost: 9 }] },
);
const read = parseRulesetDefinition(doc);
assert.ok(read.ok, read.ok ? "" : read.issues.join("; "));
const definition: RulesetDefinition = read.definition;

const blade = (more: object = {}) => ({
  id: "axe",
  name: "Axe",
  budget: "action",
  toHit: 14,
  damage: { count: 0, sides: 0, flat: 6, type: "slashing" },
  reach: 1,
  ...more,
});
const block = (more: object = {}): RulesetStatBlock =>
  ({
    health: 20,
    defense: 0,
    initiativeModifier: 0,
    speed: 30,
    defend: { dodge: 8 },
    actions: [blade()],
    ...more,
  }) as never;
const fight = (one: object = {}, two: object = {}, apart = 1): RulesetEncounterState => {
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: () => 3,
    combatants: [
      { id: "ann", name: "Ann", side: "party", block: block(one) },
      { id: "bo", name: "Bo", side: "enemy", block: block(two) },
    ],
    board: {
      grid: { width: 14, height: 5, tiles: Array.from({ length: 5 }, () => Array(14).fill("plains")) },
      placements: { ann: { x: 3, y: 2 }, bo: { x: 3 + apart, y: 2 } },
    } as never,
  });
  state.order = ["ann", "bo"];
  state.turn = 0;
  return state;
};
const act = (state: RulesetEncounterState, actorId: string, choice: object, ...faces: number[]) => {
  const step = applyRulesetCombatChoice(
    definition,
    state,
    { actorId, targetIds: [], ...choice } as never,
    () => faces.shift() ?? 3,
  );
  assert.ok(!step.events.some((event) => event.type === "refused"), JSON.stringify(step.events));
  return step;
};
const strike = (state: RulesetEncounterState, faces: number[], more: object = {}) =>
  act(state, "ann", { optionId: "axe", targetIds: ["bo"], ...more }, ...faces);
const all = <T extends RulesetCombatEvent["type"]>(events: RulesetCombatEvent[], type: T) =>
  events.filter((event) => event.type === type) as Array<Extract<RulesetCombatEvent, { type: T }>>;
const lost = (state: RulesetEncounterState, id = "bo") => {
  const { value, max } = rulesetCombatHealth(definition, definition.combat!, rulesetCombatant(state, id)!);
  return max - value;
};
const holds = (state: RulesetEncounterState, id: string) =>
  rulesetCombatConditions(definition, rulesetCombatant(state, id)!);
const NINE = [3, 3, 3];
const FAILS = [5, 5, 5];
const walk = (state: RulesetEncounterState, x: number) =>
  act(state, "ann", { optionId: "move:walk", to: { x, y: 2 } }).state;

// A feint of the blade is not offered with a bow (Sonnet GURPS playtest, 2027-01-01).
{
  const aims = [
    { id: "feint", label: "Feint", toHit: -4, defense: -2, blows: "melee" as const },
    { id: "neck", label: "At the neck", toHit: -5 },
    { id: "steady", label: "Steady", toHit: 1, blows: "ranged" as const },
  ];
  const aimed = structuredClone(doc);
  aimed.combat.attackRoll.aims = aims;
  const parsed = parseRulesetDefinition(aimed);
  assert.ok(parsed.ok);
  const offered = (shoots: boolean) =>
    rulesetAimModes(parsed.definition.combat!, "piercing", shoots).map((mode) => mode.label);
  assert.deepEqual(offered(false), ["Feint", "At the neck"]);
  assert.deepEqual(offered(true), ["At the neck", "Steady"]);
  const issue = (minor: number) =>
    getCapabilityPackageInstallIssue(manifest(minor) as never, parsed.definition as never, undefined as never) ?? "";
  assert.match(issue(957), /1\.958/u);
  assert.doesNotMatch(issue(958), /1\.958/u);
}
// A step leaves the attack as it is; two make it a blow on the run, at 9 at most.
{
  const near = strike(walk(fight({}, {}, 2), 4), [...NINE, ...FAILS]);
  assert.ok(!holds(near.state, "ann").includes("running"));
  const far = strike(walk(fight({}, {}, 4), 6), [3, 3, 4]);
  assert.equal(all(far.events, "attack")[0]!.outcome, "miss", "a 10 against 9");
}
// Getting up takes the action.
{
  const state = fight({}, {}, 4);
  rulesetCombatant(state, "ann")!.tracked.push({ condition: "prone", duration: "instant" } as never);
  const up = rulesetCombatOptions(definition, state, "ann").find((one) => one.label === "Stand up")!;
  assert.ok(up, "getting up is offered");
  const stood = act(state, "ann", { optionId: up.id });
  assert.equal(rulesetCombatant(stood.state, "ann")!.budgets.action, 0);
  assert.ok(!holds(stood.state, "ann").includes("prone"));
}
// Shock by the harm, a major wound past half, and no roll for a lighter one.
{
  const light = strike(fight(), [...NINE, ...FAILS]);
  assert.equal(lost(light.state), 6);
  assert.ok(holds(light.state, "bo").includes("shock") && all(light.events, "majorWound").length === 0);
  const heavy = strike(fight({ actions: [blade({ damage: { count: 0, sides: 0, flat: 11, type: "slashing" } })] }), [
    ...NINE,
    ...FAILS,
    ...FAILS,
  ]);
  assert.equal(all(heavy.events, "majorWound").length, 1);
  assert.ok(holds(heavy.state, "bo").includes("stunned_hit"));
  // It shakes that off with a 9 at the end of its turn.
  const next = structuredClone(heavy.state);
  next.turn = 1;
  const over = act(next, "bo", { optionId: "end-turn" }, ...NINE);
  assert.equal(all(over.events, "recovers")[0]?.success, true);
  assert.ok(!holds(over.state, "bo").includes("stunned_hit"));
}
// A 5 is a critical hit for skill 15 and not for 14; the table's first row is three times the harm.
{
  const skilled = strike(fight({ actions: [blade({ toHit: 15 })] }, { health: 60 }), [1, 2, 2, 1]);
  assert.equal(all(skilled.events, "attack")[0]!.outcome, "critical");
  assert.equal(lost(skilled.state), 18);
  assert.equal(all(strike(fight(), [1, 2, 2, ...FAILS]).events, "attack")[0]!.outcome, "hit");
  const fumbled = strike(fight(), [6, 6, 6]);
  assert.equal(all(fumbled.events, "criticalTable").length, 1);
  assert.ok(holds(fumbled.state, "ann").includes("prone"));
  // A round of it is a round after this turn, not what is left of it.
  let tipped = strike(fight(), [6, 6, 6, 1]).state;
  for (const who of ["ann", "bo"]) {
    tipped = act(tipped, who, { optionId: "end-turn" }).state;
    assert.ok(holds(tipped, "ann").includes("tipped"), `after ${who}'s turn`);
  }
  assert.ok(!holds(act(tipped, "ann", { optionId: "end-turn" }).state, "ann").includes("tipped"));
}
// A creature's dodge turns a blow aside, stepping back adds to it, and one badly hurt has half of it.
{
  const dodged = strike(fight(), [...NINE, 2, 3, 3]);
  assert.equal(all(dodged.events, "attack")[0]!.outcome, "miss");
  assert.equal(all(dodged.events, "steppedBack").length, 0, "an 8 needs no step");
  const stepped = strike(fight(), [...NINE, 3, 3, 4]);
  assert.equal(all(stepped.events, "attack")[0]!.outcome, "miss", "a 10 against 8 and 3");
  assert.equal(all(stepped.events, "steppedBack").length, 1);
  const hurt = fight({}, {});
  rulesetCombatant(hurt, "bo")!.health = { ...rulesetCombatant(hurt, "bo")!.health!, value: 5 };
  assert.equal(all(strike(hurt, [...NINE, 2, 3, 3]).events, "attack")[0]!.outcome, "hit", "an 8 against 4 and 3");
}
// Nobody blocks a bullet.
{
  const answered = (qualities: string[]) => {
    const damage = { count: 0, sides: 0, flat: 2, type: "piercing", qualities };
    const state = fight({ actions: [blade({ damage })] }, { defend: { block: 12 } });
    return all(strike(state, [...NINE, ...NINE]).events, "attack")[0]!.outcome;
  };
  assert.deepEqual([answered([]), answered(["gun"])], ["miss", "hit"]);
}
// Armor is divided before it takes anything off.
{
  const dealt = (armorDivisor?: number) =>
    lost(
      strike(fight({ actions: [blade(armorDivisor ? { armorDivisor } : {})] }, { soak: { all: 4 } }), [
        ...NINE,
        ...FAILS,
      ]).state,
    );
  assert.deepEqual([dealt(), dealt(2)], [2, 4]);
}

// An Engine before 1.919 doesn't know these rules, so a package that uses them has to say so.
const refusedBy = (document: unknown) =>
  String(getCapabilityPackageInstallIssue(manifest(918) as never, document as never));
assert.match(refusedBy(doc), /1\.919/u);
assert.doesNotMatch(refusedBy(JSON.parse(fiveEText)), /1\.919/u);
for (const change of [
  (one: Record<string, any>) => (one.surprise = "none"),
  (one: Record<string, any>) => (one.economy.standing = "action"),
]) {
  const small = JSON.parse(fiveEText);
  change(small.combat);
  assert.match(refusedBy(small), /1\.919/u);
}

console.log("Fights rolled under a skill count steps, wounds, criticals and creature defenses.");
