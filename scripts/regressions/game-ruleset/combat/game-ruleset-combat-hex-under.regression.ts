/**
 * Hex boards and attacks rolled at or under skill (Capability API 1.893), the way GURPS fights.
 *
 *   - `combat.distance.hexes`: the board is pointy-top hexes, odd rows pushed half a hex right. Six
 *     neighbours, distances in hexes, a burst of radius 1 is seven hexes, and a walk of one step
 *     reaches six cells, not eight. Everybody stands on one hex.
 *   - `attackRoll.under`: 3d6 at or under the attacker's to-hit number; `critical` or less is a
 *     critical hit and is not defended; `fumble` or more always misses.
 *   - `defend`: the target rolls its number at or under after a hit, and turns the blow aside on a success.
 *   - `armor` comes off harm with a kind, and `wounds` multiplies what got past it, never below 1.
 *   - `damageWords`: "sw+1" in a damage column is the attacker's own dice for the word.
 *   - A contest where both sides roll at or under is won by the bigger margin, never by the bigger roll.
 *   - Cover takes off the attacker's skill, not the target's defense roll, and the menu says what to roll.
 *   - `dying.kind: "steps"`: down at 0 with no turns and no rolls, a roll at or under a number at each further
 *     multiple of the most health below 0, and death at `diesAt` multiples.
 *   - The import refusals and the 1.893 install gate.
 */
import assert from "node:assert/strict";

import {
  advanceRulesetTurn,
  applyRulesetCombatChoice,
  currentRulesetActor,
  createRulesetEncounter,
  hexDistance,
  hexStep,
  parseRulesetDefinition,
  rulesetAreaCells,
  rulesetBoardSteps,
  rulesetCombatant,
  rulesetCombatHealth,
  rulesetCombatOptions,
  rulesetReachableCells,
  rulesetSheetBuildSchema,
  type RulesetCombatEvent,
  type RulesetCombatRoller,
  type RulesetDefinition,
  type RulesetEncounterState,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import type { TacticalGrid } from "../../../../packages/shared/src/features/tactical-combat/types.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest } from "../../fixtures/ruleset-harness.js";

const fiveE = (edit: (doc: Record<string, any>) => void = () => {}): Record<string, any> => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  edit(doc);
  return doc;
};
const parsedOrThrow = (document: unknown, what: string): RulesetDefinition => {
  const parsed = parseRulesetDefinition(document);
  assert.ok(parsed.ok, `${what} must import cleanly: ${parsed.ok ? "" : parsed.issues.join("; ")}`);
  return parsed.definition;
};
const refused = (document: unknown, pattern: RegExp, what: string) => {
  const parsed = parseRulesetDefinition(document);
  assert.equal(parsed.ok, false, `${what}: the file should be refused`);
  if (parsed.ok) return;
  assert.ok(
    parsed.issues.some((issue) => pattern.test(issue)),
    `${what}: expected ${pattern}, got ${parsed.issues.join("; ")}`,
  );
};
/** The faces in the order they are thrown, then 3s. */
const dice = (...faces: number[]): RulesetCombatRoller => {
  const queue = [...faces];
  return () => queue.shift() ?? 3;
};
type EventOf<T extends RulesetCombatEvent["type"]> = Extract<RulesetCombatEvent, { type: T }>;
const eventsOf = <T extends RulesetCombatEvent["type"]>(events: RulesetCombatEvent[], type: T): EventOf<T>[] =>
  events.filter((event): event is EventOf<T> => event.type === type);

const underRoll = {
  dice: { count: 3, sides: 6 },
  naturals: { max: "none", min: "none" },
  critical: "none",
  under: { critical: 4, fumble: 17 },
  defend: { rolls: [{ id: "dodge", label: "Dodge", value: { const: 9 } }] },
  armor: { const: 2 },
  wounds: { slashing: 1.5 },
  damageWords: { sw: { count: { const: 1 }, sides: 6, flat: { abilityMod: "str" } } },
};
const hexDoc = (edit: (doc: Record<string, any>) => void = () => {}) =>
  fiveE((doc) => {
    doc.combat.distance.hexes = true;
    doc.combat.attackRoll = structuredClone(underRoll);
    // What adds to a defense roll: nothing of its own, as in GURPS.
    doc.combat.defense = { const: 0 };
    edit(doc);
  });
const definition = parsedOrThrow(hexDoc(), "the 5e example on hexes, rolled under");

const grid = (width = 12, height = 9): TacticalGrid => ({
  width,
  height,
  tiles: Array.from({ length: height }, () => Array(width).fill("plains")),
});
const foe = (extra: Record<string, unknown> = {}): RulesetStatBlock =>
  ({
    health: 30,
    defense: 0,
    initiativeModifier: 0,
    speed: 5,
    defend: 8,
    soak: { all: 1 },
    actions: [
      {
        id: "axe",
        name: "Axe",
        budget: "action",
        toHit: 11,
        damage: { count: 1, sides: 6, flat: 0, type: "slashing" },
        reach: 5,
      },
    ],
    ...extra,
  }) as unknown as RulesetStatBlock;
const fight = (
  roller: RulesetCombatRoller = dice(),
  first: "hero" | "brute" = "hero",
  rules: RulesetDefinition = definition,
  brute: Record<string, unknown> = {},
  tiles?: TacticalGrid["tiles"],
  /** A second member far off, so the party is not beaten when the hero goes down. */
  friend = false,
): RulesetEncounterState => {
  const state = createRulesetEncounter({
    definition: rules,
    seed: 1,
    roller,
    combatants: [
      {
        id: "hero",
        name: "Hero",
        side: "party",
        build: rulesetSheetBuildSchema.parse({
          abilities: { str: 14, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
          fields: { level: 1, ac: 10, speed: 30, hp_max: 30 },
          lists: {
            attacks: [
              {
                name: "Sword",
                ability: "str",
                proficient: false,
                bonus: 9,
                damage: "sw+1",
                damage_type: "slashing",
                reach: 5,
              },
            ],
          },
        }),
        live: {},
      },
      { id: "brute", name: "Brute", side: "enemy", block: foe(brute) },
      ...(friend ? [{ id: "friend", name: "Friend", side: "party" as const, block: foe() }] : []),
    ],
    board: {
      grid: tiles ? { ...grid(), tiles } : grid(),
      placements: { hero: { x: 4, y: 4 }, brute: { x: 5, y: 4 }, ...(friend ? { friend: { x: 0, y: 0 } } : {}) },
    },
  });
  state.order = first === "hero" ? ["hero", "brute"] : ["brute", "hero"];
  state.turn = 0;
  return state;
};
const strikeIn = (
  rules: RulesetDefinition,
  state: RulesetEncounterState,
  actorId: string,
  targetId: string,
  label: string,
  ...faces: number[]
) => {
  const option = rulesetCombatOptions(rules, state, actorId).find((entry) => entry.label === label);
  assert.ok(option, `${actorId} has no "${label}"`);
  return applyRulesetCombatChoice(
    rules,
    state,
    { actorId, optionId: option.id, targetIds: [targetId] },
    dice(...faces),
  );
};
const strike = (state: RulesetEncounterState, actorId: string, targetId: string, label: string, ...faces: number[]) =>
  strikeIn(definition, state, actorId, targetId, label, ...faces);
const healthOf = (state: RulesetEncounterState, id: string) =>
  rulesetCombatHealth(definition, definition.combat!, rulesetCombatant(state, id)!).value;

// ── The hexes themselves ──
{
  // Odd rows sit half a hex right: (0,0)'s neighbours below are (-1,1) and (0,1), (1,1)'s are (1,2) and (2,2).
  assert.equal(hexDistance({ x: 0, y: 0 }, { x: 0, y: 1 }), 1);
  assert.equal(hexDistance({ x: 0, y: 0 }, { x: 1, y: 1 }), 2);
  assert.equal(hexDistance({ x: 1, y: 1 }, { x: 2, y: 2 }), 1);
  assert.equal(hexDistance({ x: 0, y: 0 }, { x: 3, y: 0 }), 3);
  assert.equal(hexDistance({ x: 2, y: 5 }, { x: 6, y: 1 }), hexDistance({ x: 6, y: 1 }, { x: 2, y: 5 }));
  const board = { ...grid(), hex: true as const };
  for (const y of [2, 3]) {
    const steps = rulesetBoardSteps(board, y);
    assert.equal(steps.length, 6, "six neighbours on a hex board");
    for (const [dx, dy] of steps) assert.equal(hexDistance({ x: 4, y }, { x: 4 + dx, y: y + dy }), 1);
  }
  assert.equal(rulesetBoardSteps(grid(), 3).length, 8, "eight on squares");
  for (let dir = 0; dir < 6; dir += 1) {
    const there = hexStep(4, 3, dir);
    const back = hexStep(there.x, there.y, (dir + 3) % 6);
    assert.deepEqual(back, { x: 4, y: 3 }, `a step and its opposite come back (${dir})`);
  }
  const burst = (size: number) => rulesetAreaCells("burst", size, { x: 5, y: 4 }, { x: 5, y: 4 }, board).length;
  assert.equal(burst(1), 7, "a burst of radius 1 is seven hexes");
  assert.equal(burst(2), 19, "a burst of radius 2 is nineteen hexes");
  assert.equal(rulesetAreaCells("burst", 1, { x: 5, y: 4 }, { x: 5, y: 4 }, grid()).length, 9);
}

// ── Placed on hexes: a walk of one hex reaches six cells ──
{
  const state = fight(dice(), "brute");
  assert.equal(state.board?.grid.hex, true, "the board is a hex board");
  assert.ok(rulesetCombatant(state, "hero")!.hexes, "the hero stands on hexes");
  const walks = rulesetReachableCells(definition, state, "brute").filter((cell) => cell.cost <= 5);
  // The hero stands on one of the six.
  assert.equal(walks.length, 5, `one step from the brute: ${JSON.stringify(walks.map((c) => [c.x, c.y]))}`);
}

// ── Damage in words: "sw+1" is the hero's own swing ──
{
  const hero = rulesetCombatant(fight(), "hero")!;
  const sword = hero.actions.find((action) => action.label === "Sword")!;
  assert.equal(sword.toHit, 11, "Strength 14 and a +9");
  // 1d6, the word's Strength +2, the written +1, and the row's ability +2.
  assert.deepEqual(
    { count: sword.damage!.count, sides: sword.damage!.sides, flat: sword.damage!.flat },
    { count: 1, sides: 6, flat: 5 },
  );
  assert.deepEqual(hero.defends, [{ id: "dodge", label: "Dodge", dice: 9 }]);
  assert.deepEqual(hero.soak, { all: 2 });
}

// ── At or under: a hit, defended or not; a critical; a miss; armor and wounds ──
{
  // 2+3+4 = 9 against 11 hits; Dodge 5+5+5 = 15 against 9 fails; a 6 on the axe, less 2, times 1.5.
  const hit = strike(fight(dice(), "brute"), "brute", "hero", "Axe", 2, 3, 4, 5, 5, 5, 6);
  const attack = eventsOf(hit.events, "attack")[0]!;
  assert.equal(attack.outcome, "hit");
  assert.deepEqual(attack.under, { skill: 11 });
  assert.equal(attack.answer?.label, "Dodge");
  const damage = eventsOf(hit.events, "damage")[0]!;
  assert.deepEqual(damage.armor, { value: 2, through: 4, times: 1.5 });
  assert.equal(damage.dealt, 6);
  assert.equal(healthOf(hit.state, "hero"), 24);

  // Dodge 1+2+3 = 6 against 9: turned aside, nothing dealt.
  const dodged = strike(fight(dice(), "brute"), "brute", "hero", "Axe", 2, 3, 4, 1, 2, 3, 6);
  assert.equal(eventsOf(dodged.events, "attack")[0]!.outcome, "miss");
  assert.equal(eventsOf(dodged.events, "damage").length, 0);
  assert.equal(healthOf(dodged.state, "hero"), 30);

  // A Dodge taken below nothing (an all-out attack) is none: 1+1+1 is not even thrown, and the next die is the damage.
  const open = fight(dice(), "brute");
  const bare = {
    ...open,
    combatants: open.combatants.map((one) =>
      one.id === "hero" ? { ...one, defends: one.defends!.map((own) => ({ ...own, dice: -11 })) } : one,
    ),
  };
  const undefended = strike(bare, "brute", "hero", "Axe", 2, 3, 4, 6);
  assert.equal(eventsOf(undefended.events, "attack")[0]!.outcome, "hit");
  assert.equal(eventsOf(undefended.events, "attack")[0]!.answer, undefined);
  assert.equal(healthOf(undefended.state, "hero"), 24);

  // 1+1+2 = 4 is a critical: no Dodge, and the next die is the damage.
  const critical = strike(fight(dice(), "brute"), "brute", "hero", "Axe", 1, 1, 2, 6);
  const crit = eventsOf(critical.events, "attack")[0]!;
  assert.equal(crit.outcome, "critical");
  assert.equal(crit.answer, undefined, "a critical is not defended");
  assert.equal(healthOf(critical.state, "hero"), 24);

  // 4+4+4 = 12 against 11 misses.
  const missed = strike(fight(dice(), "brute"), "brute", "hero", "Axe", 4, 4, 4);
  assert.equal(eventsOf(missed.events, "attack")[0]!.outcome, "miss");

  // A blow armor stops whole deals nothing, not the 1 a wound would round up to.
  const stopped = strike(fight(dice(), "brute"), "brute", "hero", "Axe", 2, 3, 4, 5, 5, 5, 2);
  assert.equal(healthOf(stopped.state, "hero"), 30);

  // The hero's own swing: 3+3+3 = 9 against 11, the brute's 8 fails on 6+6+1, a 4 + 5 = 9, less 1, times 1.5.
  const swung = strike(fight(), "hero", "brute", "Sword", 3, 3, 3, 6, 6, 1, 4);
  assert.equal(eventsOf(swung.events, "damage")[0]!.dealt, 12);
  assert.equal(healthOf(swung.state, "brute"), 18);
}

// ── A contest of two rolls under: the bigger margin wins ──
{
  const state = fight();
  const option = rulesetCombatOptions(definition, state, "hero").find((entry) => entry.kind === "contest");
  assert.ok(option, "the 5e example has a contest");
  let seen = 0;
  for (const faces of [
    [1, 1, 1, 6, 6, 6],
    [6, 6, 6, 1, 1, 1],
    [3, 3, 3, 3, 3, 3],
    [2, 2, 2, 5, 5, 5],
    [5, 5, 5, 2, 2, 2],
  ]) {
    const step = applyRulesetCombatChoice(
      definition,
      fight(),
      { actorId: "hero", optionId: option.id, targetIds: ["brute"] },
      dice(...faces),
    );
    const contest = eventsOf(step.events, "contest")[0];
    if (!contest || contest.attacker.rolls.length !== 3 || contest.defender.rolls.length !== 3) continue;
    seen += 1;
    assert.equal(contest.under, true);
    const margin = (side: typeof contest.attacker) => side.modifier - (side.total - side.modifier);
    const mine = margin(contest.attacker);
    const theirs = margin(contest.defender);
    assert.equal(contest.winner === "actor", mine >= 0 && mine > theirs, `margins ${mine} and ${theirs}`);
  }
  assert.ok(seen >= 3, "the contests were rolled on three dice a side");
}

// ── Cover takes off the skill, and the menu says what to roll ──
{
  const covered = hexDoc((doc) => (doc.combat.cover = { bonus: 3, threeQuarters: 4 }));
  const rules = parsedOrThrow(covered, "hexes with cover");
  // The brute in a forest: half cover from the ground it stands on.
  const tiles = Array.from({ length: 9 }, (_, y) =>
    Array.from({ length: 12 }, (_, x) => (x === 5 && y === 4 ? "forest" : "plains")),
  ) as TacticalGrid["tiles"];
  const state = fight(dice(), "hero", rules, {}, tiles);
  const sword = rulesetCombatOptions(rules, state, "hero").find((entry) => entry.label === "Sword");
  assert.equal(sword?.forecast?.rollUnder, 8, "skill 11 less 3 for cover");
  assert.equal(sword?.forecast?.rollUnderFrom, 11, "said beside the skill it came from");
  // 3+3+3 = 9 is under 11 but not under 8.
  const step = strikeIn(rules, state, "hero", "brute", "Sword", 3, 3, 3);
  const attack = eventsOf(step.events, "attack")[0]!;
  assert.deepEqual(attack.under, { skill: 8, cover: 3 });
  assert.equal(attack.outcome, "miss");
  // In the open, the skill is the sword's own.
  assert.equal(
    rulesetCombatOptions(definition, fight(), "hero").find((entry) => entry.label === "Sword")?.forecast?.rollUnder,
    11,
  );
}

// ── A defense roll is made at the target's own number, in cover too ──
{
  const rules = parsedOrThrow(
    hexDoc((doc) => (doc.combat.cover = { bonus: 3, threeQuarters: 4 })),
    "hexes with cover",
  );
  const tiles = Array.from({ length: 9 }, (_, y) =>
    Array.from({ length: 12 }, (_, x) => (x === 5 && y === 4 ? "forest" : "plains")),
  ) as TacticalGrid["tiles"];
  const step = strikeIn(rules, fight(dice(), "hero", rules, {}, tiles), "hero", "brute", "Sword", 2, 2, 3, 3, 3, 3);
  const attack = eventsOf(step.events, "attack")[0]!;
  assert.equal(attack.answer?.dice, 8, "cover is taken off the attack and never added to the defense as well");
  assert.equal(attack.outcome, "hit");
}

// ── Fighting on at 0, with a roll each turn (Capability API 1.901) ──
{
  const document = hexDoc((doc) => {
    doc.combat.dying = {
      kind: "steps",
      check: { dice: { count: 3, sides: 6 }, at: { const: 10 }, critical: 4, fumble: 17 },
      diesAt: 5,
      staysUp: true,
    };
  });
  const rules = parsedOrThrow(document, "fighting on at 0");
  const maul = {
    actions: [
      {
        id: "maul",
        name: "Maul",
        budget: "action",
        toHit: 11,
        damage: { count: 1, sides: 6, flat: 40, type: "bludgeoning" },
        reach: 5,
      },
    ],
  };
  const state = fight(dice(), "brute", rules, maul, undefined, true);
  const first = strikeIn(rules, state, "brute", "hero", "Maul", 3, 3, 3, 6, 6, 6, 3);
  const hero = rulesetCombatant(first.state, "hero")!;
  assert.ok(!hero.down && hero.staysUp, "still on their feet");
  assert.equal(healthOf(first.state, "hero"), 1);
  assert.equal(hero.pastZero, 11);
  assert.deepEqual(
    eventsOf(first.events, "staysUp").map((one) => one.result),
    ["begins"],
  );
  // Their turn: 3+3+4 = 10 holds, 4+4+4 = 12 does not.
  const held = advanceRulesetTurn(rules, first.state, dice(3, 3, 4));
  assert.equal(currentRulesetActor(held.state)?.id, "hero");
  assert.deepEqual(eventsOf(held.events, "staysUp")[0]?.roll, { rolls: [3, 3, 4], total: 10, at: 10 });
  const fell = advanceRulesetTurn(rules, first.state, dice(4, 4, 4));
  const down = rulesetCombatant(fell.state, "hero")!;
  assert.ok(down.down && down.stable && !down.defeated && !down.staysUp, "unconscious, not dead");
  assert.equal(down.pastZero, 11);
  assert.equal(healthOf(fell.state, "hero"), 0);
  assert.notEqual(currentRulesetActor(fell.state)?.id, "hero", "the turn goes with them");
  // Hit again on their feet: 11 + 42 past 0 is one step, which is rolled to live, and one less to stay up.
  const next = structuredClone(first.state);
  rulesetCombatant(next, "brute")!.budgets.action = 1;
  const again = strikeIn(rules, next, "brute", "hero", "Maul", 3, 3, 3, 6, 6, 6, 3, 1, 1, 1);
  assert.equal(eventsOf(again.events, "dyingStep")[0]?.result, "lives");
  assert.equal(eventsOf(advanceRulesetTurn(rules, again.state, dice(3, 3, 4)).events, "staysUp")[0]?.roll?.at, 9);
  const killed = strikeIn(rules, next, "brute", "hero", "Maul", 3, 3, 3, 6, 6, 6, 3, 6, 6, 6);
  assert.ok(rulesetCombatant(killed.state, "hero")!.defeated, "a step below 0 can still kill");
  assert.match(getCapabilityPackageInstallIssue(manifest(900), document) ?? "", /1\.901 or newer/u);
  // With a track for what is lost below 0, they still fight on with 1 and not with 0.
  const deep = parsedOrThrow(
    {
      ...document,
      sheet: {
        ...document.sheet,
        live: {
          ...document.sheet.live,
          pools: document.sheet.live.pools.map((pool: { id: string }) =>
            pool.id === document.combat.health.pool ? { ...pool, below: "below_zero" } : pool,
          ),
          tracks: [
            ...(document.sheet.live.tracks ?? []),
            { id: "below_zero", label: "Below 0", min: 0, max: 1000, default: 0 },
          ],
        },
      },
    },
    "fighting on with a track below 0",
  );
  const kept = strikeIn(
    deep,
    fight(dice(), "brute", deep, maul, undefined, true),
    "brute",
    "hero",
    "Maul",
    3,
    3,
    3,
    6,
    6,
    6,
    3,
  );
  assert.equal(healthOf(kept.state, "hero"), 1);
}

// ── Dying by how far below 0 ──
{
  const rules = parsedOrThrow(
    hexDoc((doc) => {
      doc.combat.dying = {
        kind: "steps",
        check: { dice: { count: 3, sides: 6 }, at: { const: 10 }, critical: 4, fumble: 17 },
        diesAt: 5,
      };
    }),
    "dying by steps below 0",
  );
  // A maul of 40 + 1d6, blunt, so no wound multiplier: 43 less 2 armor is 41 on a 3.
  const maul = {
    actions: [
      {
        id: "maul",
        name: "Maul",
        budget: "action",
        toHit: 11,
        damage: { count: 1, sides: 6, flat: 40, type: "bludgeoning" },
        reach: 5,
      },
    ],
  };
  // The hero (30 health) is hit for 41: down at 0, 11 past it, short of one step of 30.
  const first = strikeIn(
    rules,
    fight(dice(), "brute", rules, maul, undefined, true),
    "brute",
    "hero",
    "Maul",
    3,
    3,
    3,
    6,
    6,
    6,
    3,
  );
  const hero = rulesetCombatant(first.state, "hero")!;
  assert.ok(hero.down && hero.dying && hero.stable && !hero.defeated, "down, out and lying still");
  assert.equal(hero.pastZero, 11);
  assert.equal(eventsOf(first.events, "dyingStep").length, 0, "no roll short of a whole step");
  assert.equal(eventsOf(first.events, "down")[0]?.dying, false);
  // No turn of theirs while they lie there: round after round, only the others act.
  let turns = first.state;
  for (let i = 0; i < 4; i++) {
    turns = advanceRulesetTurn(rules, turns, dice()).state;
    assert.notEqual(currentRulesetActor(turns)?.id, "hero", "the downed hero takes no turn");
  }
  // Hit again: 52 past 0 reaches one step (30), and a 1+1+1 lives.
  const again = (state: RulesetEncounterState, ...faces: number[]) => {
    const next = structuredClone(state);
    next.order = ["brute", "hero"];
    next.turn = 0;
    rulesetCombatant(next, "brute")!.budgets.action = 1;
    return strikeIn(rules, next, "brute", "hero", "Maul", 3, 3, 3, 3, ...faces);
  };
  const second = again(first.state, 1, 1, 1);
  const steps = eventsOf(second.events, "dyingStep");
  assert.deepEqual(
    steps.map((one) => [one.step, one.roll?.total, one.result]),
    [[1, 3, "lives"]],
  );
  // Again: 93 past 0 reaches steps 2 and 3; 2+3+4 = 9 lives, 6+6+6 does not.
  const third = again(second.state, 2, 3, 4, 6, 6, 6);
  assert.deepEqual(
    eventsOf(third.events, "dyingStep").map((one) => [one.step, one.roll?.total, one.result]),
    [
      [2, 9, "lives"],
      [3, 18, "dead"],
    ],
  );
  assert.ok(rulesetCombatant(third.state, "hero")!.defeated, "dead");
  // Five steps down is death without a roll.
  const crushing = {
    actions: [
      {
        id: "maul",
        name: "Maul",
        budget: "action",
        toHit: 11,
        damage: { count: 1, sides: 6, flat: 200, type: "bludgeoning" },
        reach: 5,
      },
    ],
  };
  const crushed = strikeIn(
    rules,
    fight(dice(), "brute", rules, crushing, undefined, true),
    "brute",
    "hero",
    "Maul",
    3,
    3,
    3,
    6,
    6,
    6,
    3,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
  );
  const lastStep = eventsOf(crushed.events, "dyingStep").at(-1)!;
  assert.deepEqual([lastStep.step, lastStep.roll, lastStep.result], [5, undefined, "dead"]);
  refused(
    hexDoc(
      (doc) =>
        (doc.combat.dying = {
          kind: "steps",
          check: { dice: { count: 3, sides: 6 }, at: { const: 10 }, fumble: 19 },
          diesAt: 5,
        }),
    ),
    /never 19/,
    "a fumble the dice never reach",
  );
  assert.match(
    getCapabilityPackageInstallIssue(
      manifest(892),
      hexDoc(
        (doc) =>
          (doc.combat.dying = { kind: "steps", check: { dice: { count: 3, sides: 6 }, at: { const: 10 } }, diesAt: 5 }),
      ),
    ) ?? "",
    /capabilityApi 1\.893/,
  );
}

// ── Defenses that wear out until the next turn (Capability API 1.909) ──
{
  const worn = parsedOrThrow(
    hexDoc((doc) => {
      doc.combat.attackRoll.defend.rolls = [
        { id: "dodge", label: "Dodge", value: { const: 6 } },
        { id: "parry", label: "Parry", value: { const: 11 }, again: { less: 4 } },
        { id: "block", label: "Block", value: { const: 10 }, again: { uses: 1 } },
      ];
    }),
    "defenses that wear out",
  );
  let state = fight(dice(), "brute", worn);
  const answers = [11, 10, 7, 6].map((dice) => dice);
  for (const [at, expected] of answers.entries()) {
    state.combatants.find((one) => one.id === "brute")!.budgets = structuredClone(
      fight(dice(), "brute", worn).combatants.find((one) => one.id === "brute")!.budgets,
    );
    // 2+3+4 hits, and 1+1+1 turns it aside.
    const blow = strikeIn(worn, state, "brute", "hero", "Axe", 2, 3, 4, 1, 1, 1);
    const attack = eventsOf(blow.events, "attack")[0]!;
    assert.equal(attack.answer?.dice, expected, `defense ${at + 1}: ${attack.answer?.label}`);
    state = blow.state;
  }
}

// ── What the file may not say ──
{
  refused(
    hexDoc((doc) => (doc.combat.attackRoll.naturals = { max: "hit", min: "none" })),
    /naturals "none"/,
    "a natural hit on a roll under skill",
  );
  refused(
    fiveE((doc) => (doc.combat.attackRoll.defend = underRoll.defend)),
    /at or under skill/,
    "a defense roll without rolls under skill",
  );
  refused(
    hexDoc((doc) => (doc.combat.attackRoll.under = { critical: 10, fumble: 9 })),
    /"fumble" is above "critical"/,
    "a fumble below the critical",
  );
  // A damage column of text is read only where damage may be written in words.
  const textColumn = (doc: Record<string, any>) => {
    const column = doc.sheet.lists
      .find((list: { id: string }) => list.id === "attacks")
      .columns.find((one: { id: string }) => one.id === "damage");
    delete column.example;
    column.type = "text";
    column.maxLength = 40;
  };
  refused(fiveE(textColumn), /Must name a dice column/, "a text damage column without damage words");
  parsedOrThrow(hexDoc(textColumn), "a text damage column with damage words");
}

// ── The install gate ──
{
  const document = hexDoc();
  assert.match(
    getCapabilityPackageInstallIssue(manifest(892), document) ?? "",
    /capabilityApi 1\.893/,
    "1.892 cannot carry hexes or rolls under skill",
  );
  const rollOnly = fiveE((doc) => (doc.combat.attackRoll = structuredClone(underRoll)));
  assert.match(getCapabilityPackageInstallIssue(manifest(892), rollOnly) ?? "", /capabilityApi 1\.893/);
  assert.equal(getCapabilityPackageInstallIssue(manifest(893), document), null);
}

console.log("ruleset combat hex boards and rolls under skill: ok");
