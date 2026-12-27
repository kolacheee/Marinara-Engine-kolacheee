/**
 * Ranges by name and shared initiative slots (Capability API 1.897, `combat.distance.bands`, `combat.initiative.slots`).
 *
 *   - A fight without a board says at which range everybody is, and a move goes from one range to the next.
 *   - What is out of reach at one range is offered at the next. A Tactical board is unchanged.
 *   - Another party member who has not acted may take the turn that has just begun.
 */
import assert from "node:assert/strict";
import {
  defaultRulesetSheetBuild,
  rulesetCombatant,
  rulesetRangeBand,
  type RulesetStatBlock,
} from "../../../../packages/shared/src/index.js";
import { fiveEText, getCapabilityPackageInstallIssue, manifest, parsed } from "../../fixtures/ruleset-harness.js";
import { makeTempStore } from "../../fixtures/temp-store.js";
const store = makeTempStore("combat-ranges");
const { createCombatDirector } =
  await import("../../../../packages/server/src/services/game/combat-director.service.js");
const { commandRulesetCombatDirector, createRulesetFight, directedRulesetView, rulesetDirectorStage } =
  await import("../../../../packages/server/src/services/game/ruleset-combat-director.service.js");

try {
  const doc = JSON.parse(fiveEText) as Record<string, any>;
  doc.combat.distance.bands = [
    { id: "engaged", label: "Engaged", upTo: 5 },
    { id: "near", label: "Near", upTo: 30 },
    { id: "far", label: "Far" },
  ];
  doc.combat.initiative.slots = true;
  const definition = parsed(doc);
  assert.equal(rulesetRangeBand(definition.combat!.distance, 1)?.id, "engaged");
  assert.equal(rulesetRangeBand(definition.combat!.distance, 6)?.id, "near");
  assert.equal(rulesetRangeBand(definition.combat!.distance, 7)?.id, "far");

  const block = (initiativeModifier: number): RulesetStatBlock =>
    ({
      health: 60,
      defense: 5,
      initiativeModifier,
      speed: 30,
      actions: [
        { id: "claw", name: "Claw", budget: "action", toHit: 15, damage: { count: 1, sides: 6, flat: 2 }, reach: 1 },
      ],
    }) as unknown as RulesetStatBlock;
  const unit = (id: string, side: "player" | "enemy") =>
    ({ id, name: id, side, hp: 60, maxHp: 60, attack: 8, defense: 6, speed: 6, level: 3, skills: [] }) as never;
  const begin = (positioned: boolean) => {
    const made = createRulesetFight({
      definition,
      seed: 5,
      party: [
        { id: "ada", name: "Ada" },
        { id: "bo", name: "Bo" },
      ],
      enemies: [{ id: "foe", name: "Foe", creature: "Foe" }],
      positioned,
      cards: ["Ada", "Bo"].map((name) => ({
        name,
        rulesetSheet: { v: 1, build: defaultRulesetSheetBuild(definition) },
      })),
      playerName: null,
      live: null,
      partyCatalogs: {},
      bestiary: {
        beasts: [["foe", -40]].map(([id, modifier]) => ({
          id: id as string,
          label: (id as string).replace(/^./u, (first) => first.toUpperCase()),
          creature: { tier: "cr_1", ...block(modifier as number) },
        })),
      },
    } as never);
    assert.ok(made.ok, made.ok ? "" : made.error);
    const state = createCombatDirector({
      id: "fight",
      anchor: "anchor",
      style: "ruleset",
      party: [unit("ada", "player"), unit("bo", "player")],
      enemies: [unit("foe", "enemy")],
      gm: false,
      difficulty: "normal",
      seed: 5,
    } as never);
    for (const one of state.party) one.controller = "manual";
    state.rulesetFight = made.fight;
    state.stage = rulesetDirectorStage(state);
    return state;
  };

  const state = begin(false);
  const view = () => directedRulesetView(definition, state)!;
  const send = (optionId: string, targetIds: string[] = []) => {
    const done = commandRulesetCombatDirector(definition, state, { type: "ruleset", optionId, targetIds } as never);
    assert.ok(done.ok, done.ok ? "" : done.error);
  };
  assert.equal(view().grid, undefined, "nobody is shown a board");
  const first = view().actorId!;
  const other = first === "ada" ? "bo" : "ada";
  assert.equal(view().ranges?.of.foe, "Far");

  // The turn goes to another of the party, and Ada has hers in the other's place.
  assert.deepEqual(view().slots, [other]);
  send(`slot:${other}`);
  assert.equal(view().actorId, other);
  assert.equal(view().slots?.length ?? 0, 1, "it may be given back while nothing was done with it");
  const move = view().options!.find((one) => one.toRange?.name === "Foe" && one.toRange.label === "Near")!;
  assert.deepEqual(move.toRange, { way: "to", label: "Near", name: "Foe" });
  assert.equal(
    view().options!.some((one) => one.cells),
    false,
    "no square to pick",
  );
  send(move.id);
  assert.equal(view().ranges?.of.foe, "Near");
  assert.equal(view().slots, undefined, "the turn is theirs once they act");
  const said = view().events.find((one) => one.event.type === "move")!.event as { range?: unknown };
  assert.deepEqual(said.range, { targetId: "foe", label: "Near" });
  send(view().options!.find((one) => one.kind === "end-turn")!.id);
  assert.equal(view().actorId, first, "whoever gave it away acts in the other's place");
  assert.equal(view().slots, undefined, "everybody else has acted");
  assert.ok(rulesetCombatant(state.rulesetFight!.encounter, first)!.budgets.action);

  // On a board nothing changes: squares, and no ranges.
  const board = begin(true);
  const shown = directedRulesetView(definition, board)!;
  assert.ok(shown.grid);
  assert.equal(shown.ranges, undefined);

  const issue = (minor: number) => getCapabilityPackageInstallIssue(manifest(minor) as never, doc);
  assert.match(issue(896) ?? "", /capabilityApi 1\.897/);
  assert.doesNotMatch(issue(897) ?? "", /1\.897/);
} finally {
  store.remove();
}
