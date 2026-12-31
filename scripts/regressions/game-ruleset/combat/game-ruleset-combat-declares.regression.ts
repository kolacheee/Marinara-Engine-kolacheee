/**
 * Everybody says what they will do before anybody acts (Capability API 1.896, `combat.initiative.declares`).
 *
 *   - Each round is declared from the slowest up, from the menu each will have on their turn, and spends nothing.
 *   - The turns then play out by themselves in initiative order.
 *   - A player whose action became impossible chooses again; a fight on a board plays turn by turn.
 */
import assert from "node:assert/strict";
import {
  createRulesetEncounter,
  rulesetCombatant,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest, parsed } from "../../fixtures/ruleset-harness.js";
import { makeTempStore } from "../../fixtures/temp-store.js";
const store = makeTempStore("combat-declares");
const { createCombatDirector } =
  await import("../../../../packages/server/src/services/game/combat-director.service.js");
const { commandRulesetCombatDirector, directedRulesetView, rulesetDeclareTurns, rulesetDirectorStage, rulesetDrawnAs } =
  await import("../../../../packages/server/src/services/game/ruleset-combat-director.service.js");

try {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.combat.initiative.declares = true;
  const definition = parsed(doc);
  const block = (health: number, initiativeModifier: number): RulesetStatBlock =>
    ({
      health,
      defense: 5,
      initiativeModifier,
      speed: 30,
      actions: [
        { id: "claw", name: "Claw", budget: "action", toHit: 15, damage: { count: 1, sides: 6, flat: 9 }, reach: 1 },
      ],
    }) as unknown as RulesetStatBlock;
  const begin = (foes: number[], grid = false) => {
    const people = [
      { id: "quick", name: "Quick", side: "party" as const, block: block(60, 60) },
      { id: "slow", name: "Slow", side: "party" as const, block: block(60, 20) },
      ...foes.map((health, at) => ({
        id: `foe${at}`,
        name: `Foe ${at}`,
        side: "enemy" as const,
        block: block(health, 40 - at * 60),
      })),
    ];
    const encounter = createRulesetEncounter({ definition, seed: 5, roller: () => 10, combatants: people });
    if (grid) encounter.board = { grid: { width: 8, height: 8, tiles: [] } } as never;
    const unit = (one: (typeof people)[number]) => ({
      id: one.id,
      name: one.name,
      side: one.side === "party" ? "player" : "enemy",
      hp: 60,
      maxHp: 60,
      attack: 8,
      defense: 6,
      speed: 6,
      level: 1,
      skills: [],
    });
    const state = createCombatDirector({
      id: "f",
      anchor: "a",
      style: "ruleset",
      party: people.filter((one) => one.side === "party").map(unit),
      enemies: people.filter((one) => one.side === "enemy").map(unit),
      gm: false,
      difficulty: "normal",
      seed: 5,
    } as never);
    const fight = {
      encounter,
      events: [],
      eventSeq: 0,
      controllers: { quick: "manual", slow: "manual" },
      bosses: [],
      adjustments: [],
    };
    state.rulesetFight = fight as never;
    if (!grid) rulesetDeclareTurns(definition, state, state.rulesetFight!);
    return state;
  };
  type State = ReturnType<typeof begin>;
  const view = (state: State) => directedRulesetView(definition, state)!;
  const send = (state: State, command: Record<string, unknown>) =>
    commandRulesetCombatDirector(definition, state, command as never);
  const claw = (state: State, target: string) =>
    assert.ok(send(state, { type: "ruleset", optionId: "claw", targetIds: [target] }).ok);
  const said = (state: State, type: string) =>
    view(state)
      .events.map((one) => one.event)
      .filter((event) => event.type === type) as Array<Record<string, any>>;
  // What is left of a turn once it has struck is let go, so each says one thing.
  const done = (state: State, id: string) => {
    if (view(state).declaring && view(state).actorId === id)
      assert.ok(send(state, { type: "ruleset", optionId: "end-turn", targetIds: [] }).ok);
  };

  // ── The slowest first, nothing spent, then the turns by themselves ──
  {
    const state = begin([200]);
    assert.equal(view(state).declaring, true);
    assert.equal(view(state).actorId, "slow", "the slowest is asked first");
    assert.equal(rulesetDirectorStage(state), "action");
    claw(state, "foe0");
    done(state, "slow");
    assert.equal(rulesetCombatant(state.rulesetFight!.encounter, "slow")!.budgets.action, 1, "nothing is spent yet");
    assert.equal(view(state).actorId, "quick", "the foe between them has said its own");
    assert.deepEqual(Object.keys(view(state).declared!).sort(), ["foe0", "slow"]);
    assert.equal(said(state, "attack").length, 0);
    claw(state, "foe0");
    done(state, "quick");
    assert.equal(view(state).declaring, undefined);
    assert.equal(rulesetDirectorStage(state), "select", "what was declared plays by itself");
    assert.equal(send(state, { type: "ruleset", optionId: "claw", targetIds: ["foe0"] }).ok, false);
    for (let turn = 0; turn < 3; turn += 1) assert.ok(send(state, { type: "continue" }).ok);
    assert.deepEqual(
      said(state, "attack").map((event) => event.actorId),
      ["quick", "foe0", "slow"],
    );
    assert.equal(view(state).round, 2);
    assert.equal(view(state).declaring, true, "the next round is declared again");
  }

  // ── The target gone before the turn: a player chooses again ──
  {
    const state = begin([5, 200]);
    claw(state, "foe0");
    done(state, "slow");
    claw(state, "foe0");
    done(state, "quick");
    assert.ok(send(state, { type: "continue" }).ok);
    assert.equal(rulesetCombatant(state.rulesetFight!.encounter, "foe0")!.defeated, true);
    for (let turn = 0; turn < 3 && rulesetDirectorStage(state) !== "action"; turn += 1)
      assert.ok(send(state, { type: "continue" }).ok);
    assert.deepEqual(said(state, "declaredLost"), [
      { type: "declaredLost", actorId: "slow", label: "Claw", targetId: "foe0" },
    ]);
    assert.equal(view(state).actorId, "slow");
    assert.equal(view(state).declaring, undefined);
    claw(state, "foe1");
    assert.equal(said(state, "attack").at(-1)!.targetId, "foe1");
  }

  // ── Given up to defend: the action is gone, what was free beside it still happens ──
  {
    const state = begin([200]);
    claw(state, "foe0");
    done(state, "slow");
    claw(state, "foe0");
    done(state, "quick");
    const { encounter, declares } = state.rulesetFight!;
    const slow = rulesetCombatant(encounter, "slow")!;
    slow.actions.push({ ...slow.actions.find((one) => one.id === "claw")!, id: "spark", label: "Spark", free: true });
    declares!.made.slow!.choices.unshift({ actorId: "slow", optionId: "spark", targetIds: ["foe0"] });
    declares!.made.slow!.parts.unshift({ label: "Spark" } as never);
    slow.flags.aborted = encounter.round;
    for (let turn = 0; turn < 3; turn += 1) assert.ok(send(state, { type: "continue" }).ok);
    assert.deepEqual(
      said(state, "attack").flatMap((event) => (event.actorId === "slow" ? [event.optionId] : [])),
      ["spark"],
    );
  }

  // ── A defense declared for the round is up before the turn it was declared for ──
  {
    const state = begin([200]);
    const { encounter } = state.rulesetFight!;
    const slow = () => rulesetCombatant(encounter, "slow")!;
    slow().defends = [{ label: "Dodge", dice: 4 }];
    const dodge = view(state).options!.find((option) => option.kind === "standard" && option.id.endsWith("dodge"))!;
    assert.ok(send(state, { type: "ruleset", optionId: dodge.id, targetIds: [] }).ok);
    done(state, "slow");
    assert.ok(!slow().flags.dodging, "not while the others still speak");
    claw(state, "foe0");
    done(state, "quick");
    assert.equal(slow().flags.dodging, true);
    assert.equal(slow().flags.guarded, 1);
    assert.equal(slow().budgets.action, 1, "paid for on the turn itself");
    assert.ok(!rulesetCombatant(encounter, "quick")!.flags.dodging);
  }

  // ── A creature written as a sheet is drawn as its kind too ──
  {
    const kinds = structuredClone(doc);
    kinds.combat.creatureTypes = {
      default: "human",
      types: [
        { id: "human", label: "Human" },
        { id: "garou", label: "Garou", drawnAs: "Werewolf" },
      ],
    };
    const beast = { ...rulesetCombatant(begin([200]).rulesetFight!.encounter, "foe0")!, sheet: {} } as never as {
      block: { type?: string };
    };
    beast.block = { ...beast.block, type: "garou" };
    assert.equal(rulesetDrawnAs(parsed(kinds), beast as never), "Werewolf");
  }

  // ── A character a condition has taken over is declared for by the Engine ──
  {
    const state = begin([200]);
    delete state.rulesetFight!.declares;
    const slow = rulesetCombatant(state.rulesetFight!.encounter, "slow")!;
    slow.flags.takenOver = true;
    rulesetDeclareTurns(definition, state, state.rulesetFight!);
    assert.equal(view(state).actorId, "quick", "nobody asks the player for her");
    assert.ok(view(state).declared!.slow!.length > 0);
  }

  // ── On a board nobody declares ──
  {
    const state = begin([200], true);
    rulesetDeclareTurns(definition, state, state.rulesetFight!);
    assert.equal(state.rulesetFight!.declares, undefined);
  }

  assert.match(getCapabilityPackageInstallIssue(manifest(895) as never, doc) ?? "", /1\.896 or newer/);
  assert.equal(getCapabilityPackageInstallIssue(manifest(896) as never, doc), null);
  console.log("Declared actions regressions passed.");
} finally {
  await store.remove();
}
