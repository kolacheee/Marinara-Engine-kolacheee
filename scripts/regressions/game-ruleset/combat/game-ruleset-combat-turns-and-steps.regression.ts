/**
 * Turns and steps (Capability API 1.918): a turn put off and taken later (`initiative.delays`), a disengage that is
 * a short walk of its own (`standardEffects.disengage`), every second diagonal costing a cell more
 * (`distance.diagonals`), and strikes at any step and at getting up (`opportunity.also`).
 */
import assert from "node:assert/strict";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rulesetCombatant,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  rulesetWindowOptions,
  RULESET_MOVE_OPTION,
  type RulesetDefinition,
  type RulesetEncounterState,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, of, parsed, refused } from "../../fixtures/ruleset-harness.js";

const document = (edit: (combat: Record<string, any>) => void) => {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  edit(doc.combat);
  return doc;
};
const roll = (sides: number) => (sides === 20 ? 10 : 3);
const hero = (id: string) => ({
  id,
  name: id,
  side: "party" as const,
  build: rulesetSheetBuildSchema.parse({
    abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    fields: { level: 5, ac: 16, speed: 30, hp_max: 40 },
  }),
  live: {},
});
const ogre = {
  id: "ogre",
  name: "Ogre",
  side: "enemy" as const,
  block: {
    health: 100,
    defense: 11,
    initiativeModifier: 0,
    speed: 40,
    actions: [{ id: "club", name: "Club", budget: "action", toHit: 5, damage: { count: 0, sides: 0, flat: 4 } }],
  } as never,
};
const fight = (definition: RulesetDefinition, at: Record<string, { x: number; y: number }>): RulesetEncounterState => {
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: roll,
    board: {
      grid: { width: 14, height: 9, tiles: Array.from({ length: 9 }, () => Array(14).fill("plains")) },
      placements: at,
    } as never,
    combatants: [hero("ann"), hero("bob"), ogre],
  });
  return state;
};
const take = (definition: RulesetDefinition, state: RulesetEncounterState, choice: Record<string, unknown>) =>
  applyRulesetCombatChoice(definition, state, { targetIds: [], ...choice } as never, roll);
const far = { ann: { x: 0, y: 0 }, bob: { x: 0, y: 8 }, ogre: { x: 13, y: 8 } };
const cost = (definition: RulesetDefinition, x: number, y: number, state = fight(definition, far)) => {
  const actor = state.order[state.turn]!;
  const cells = rulesetCombatOptions(definition, state, actor).find((one) => one.id === RULESET_MOVE_OPTION)?.cells;
  return cells?.find((cell) => cell.x === x && cell.y === y)?.cost;
};

// Every second diagonal costs a cell more, the count carries over the turn, and a straight walk is unchanged.
{
  const first = (state: RulesetEncounterState) => {
    state.order = ["ann", "bob", "ogre"];
    state.turn = 0;
    return state;
  };
  const plain = parsed(document(() => {}));
  const dear = parsed(document((combat) => (combat.distance.diagonals = "alternate")));
  const at = (definition: RulesetDefinition, x: number, y: number) =>
    cost(definition, x, y, first(fight(definition, far)));
  assert.deepEqual([at(plain, 2, 2), at(plain, 4, 4)], [2, 4]);
  assert.deepEqual([at(dear, 1, 1), at(dear, 2, 2), at(dear, 3, 3), at(dear, 4, 4), at(dear, 5, 0)], [1, 3, 4, 6, 5]);
  const walked = take(dear, first(fight(dear, far)), {
    actorId: "ann",
    optionId: RULESET_MOVE_OPTION,
    to: { x: 1, y: 1 },
  });
  assert.equal(rulesetCombatant(walked.state, "ann")!.movementLeft, 5);
  assert.equal(cost(dear, 2, 2, walked.state), 2, "the second diagonal of the turn is the dear one");
  const on = take(dear, walked.state, { actorId: "ann", optionId: RULESET_MOVE_OPTION, to: { x: 2, y: 2 } });
  assert.equal(of(on.events, "move")[0]!.cost, 2, "the walk pays what the menu showed");
  assert.equal(rulesetCombatant(on.state, "ann")!.movementLeft, 3);
}

// Disengaging as a short walk of its own: one cell, no strike, no more.
{
  const definition = parsed(document((combat) => (combat.standardEffects.disengage = { distance: 5 })));
  const state = fight(definition, { ann: { x: 5, y: 5 }, bob: { x: 0, y: 8 }, ogre: { x: 6, y: 5 } });
  state.order = ["ann", "bob", "ogre"];
  state.turn = 0;
  const stepped = take(definition, state, { actorId: "ann", optionId: "standard:disengage" });
  assert.deepEqual(of(stepped.events, "refused"), []);
  const cells = rulesetCombatOptions(definition, stepped.state, "ann").find(
    (one) => one.id === RULESET_MOVE_OPTION,
  )!.cells!;
  const quiet = cells.filter(
    (cell) => !cell.provokes?.length && Math.max(Math.abs(cell.x - 5), Math.abs(cell.y - 5)) === 1,
  );
  assert.ok(quiet.length > 0);
  const walked = take(definition, stepped.state, { actorId: "ann", optionId: RULESET_MOVE_OPTION, to: { x: 4, y: 5 } });
  assert.equal(walked.state.window, undefined, "nobody strikes at a step");
}

// A turn put off: the next one acts, and the one who waited is asked as that turn ends.
{
  const definition = parsed(document((combat) => (combat.initiative.delays = true)));
  const state = fight(definition, far);
  const [one, two] = state.order as [string, string];
  assert.equal(state.turn, 0);
  if (one !== "ogre") {
    const delay = rulesetCombatOptions(definition, state, one).find((option) => /delay/iu.test(option.id));
    assert.ok(delay, "a turn just begun may be put off");
    const waits = take(definition, state, { actorId: one, optionId: delay!.id });
    assert.equal(of(waits.events, "delayed").length, 1);
    assert.equal(waits.state.order[waits.state.turn], two);
    const ended = take(definition, waits.state, { actorId: two, optionId: "end-turn" });
    assert.deepEqual(ended.state.window?.waiting, [one]);
    const act = rulesetWindowOptions(definition, ended.state, one)[0]!;
    const back = take(definition, ended.state, { actorId: one, optionId: act.id, window: ended.state.window!.id });
    assert.equal(back.state.order[back.state.turn], one);
    assert.equal(back.state.order[back.state.turn - 1], two, "their place moves behind the turn that ended");
    assert.equal(of(back.events, "delayOver").length, 1);
  } else assert.fail("a hero goes first with these rolls");
  const plain = parsed(document(() => {}));
  const without = fight(plain, far);
  assert.equal(
    rulesetCombatOptions(plain, without, without.order[0]!).some((option) => /delay/iu.test(option.id)),
    false,
  );
}

// Any step within reach draws a strike, and so does getting up.
for (const also of [undefined, { moves: true, stands: true }]) {
  const definition = parsed(
    document((combat) => (combat.opportunity = { ...combat.opportunity, ...(also ? { also } : {}) })),
  );
  const begin = () => {
    const state = fight(definition, { ann: { x: 5, y: 5 }, bob: { x: 0, y: 8 }, ogre: { x: 6, y: 5 } });
    state.order = ["ann", "bob", "ogre"];
    state.turn = 0;
    return state;
  };
  const along = take(definition, begin(), { actorId: "ann", optionId: RULESET_MOVE_OPTION, to: { x: 5, y: 4 } });
  assert.equal(!!along.state.window, !!also, "a step that stays within reach");
  const fallen = begin();
  rulesetCombatant(fallen, "ann")!.tracked.push({ condition: "prone", rounds: null } as never);
  const up = rulesetCombatOptions(definition, fallen, "ann").find((one) => /stand/iu.test(one.id));
  assert.ok(up, "somebody prone may get up");
  const rising = take(definition, fallen, { actorId: "ann", optionId: up!.id });
  assert.equal(!!rising.state.window, !!also, "getting up within reach");
}

refused(
  document((combat) => (combat.opportunity = { ...combat.opportunity, also: {} })),
  /what draws a strike/u,
);
refused(
  document((combat) => {
    combat.standard = combat.standard.filter((one: string) => one !== "disengage");
    combat.standardEffects.disengage = { distance: 5 };
  }),
  /no disengage/u,
);

console.log("Turns put off, short steps, dear diagonals and strikes at any step and at getting up hold.");
