/**
 * Dice pools and wounds (Capability API 1.919), on the Gravewatch example: conditions that move what each die has to
 * reach (`dieTargets`) and give successes unrolled (`attackSuccesses`), rows whose blows do more than harm
 * (`attacks[].blows`), a pool thrown for healing (`healRoll`), pools that don't go together in a turn
 * (`spendLimits[].notWith`), marks closed while down (`mends[].whenDown`) and what somebody falls to (`felledBy`).
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  rowsFromCatalogEntry,
  rulesetCombatant,
  rulesetCombatHealth,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  type RulesetCombatEvent,
  type RulesetDefinition,
  rulesetEncounterOutcome,
  type RulesetEncounterState,
} from "../../../../packages/shared/src/index.js";
import { of, parsed } from "../../fixtures/ruleset-harness.js";

const text = readFileSync(
  fileURLToPath(new URL("../../../../docs/examples/rulesets/gravewatch.json", import.meta.url)),
  "utf8",
);
type Doc = Record<string, any>;
const edited = (edit: (doc: Doc) => void) => {
  const doc = JSON.parse(text) as Doc;
  delete doc.combat.initiative.each;
  edit(doc);
  return parsed(doc);
};
/** Every die shows this face. */
const all = (face: number) => () => face;
const fight = (definition: RulesetDefinition, options: { live?: Doc; charms?: string[]; foe?: Doc } = {}) => {
  const catalogs = Object.fromEntries((definition.catalogs ?? []).map((one) => [one.id, one.entries ?? []]));
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: all(2),
    combatants: [
      {
        id: "ada",
        name: "Ada",
        side: "party",
        build: rulesetSheetBuildSchema.parse({
          abilities: { sinew: 3, nerve: 2, warmth: 2 },
          skills: { dig: "rating_1", wrestle: "rating_2", ward: "rating_2" },
          lists: {
            arms: [{ name: "Spade", rating: "sinew", trade: "dig", dice: "2d10", harm: "tearing" }],
            charms: (options.charms ?? []).flatMap((id) =>
              rowsFromCatalogEntry(
                "charms",
                catalogs.charms!.find((entry) => entry.id === id)!,
              ).map((one) => one.row),
            ),
          },
        }),
        live: options.live ?? {},
        catalogs,
      } as never,
      {
        id: "wight",
        name: "Wight",
        side: "enemy",
        block: {
          health: 9,
          defense: 1,
          initiativeModifier: 0,
          actions: [
            {
              id: "claw",
              name: "Claw",
              budget: "act",
              toHit: 4,
              damage: { count: 9, sides: 10, flat: 0, type: "tearing" },
            },
          ],
          ...options.foe,
        } as never,
      },
    ],
  });
  state.order = ["ada", "wight"];
  state.turn = 0;
  return state;
};
const act = (
  definition: RulesetDefinition,
  state: RulesetEncounterState,
  actorId: string,
  label: string,
  targetIds: string[],
  face: number,
) => {
  const option = rulesetCombatOptions(definition, state, actorId).find(
    (one) => one.label === label || one.id === label,
  );
  assert.ok(option, `${actorId} has no "${label}"`);
  return applyRulesetCombatChoice(definition, state, { actorId, optionId: option.id, targetIds }, all(face));
};
const outcome = (events: RulesetCombatEvent[]) => of(events, "attack")[0]?.outcome;
const holds = (state: RulesetEncounterState, id: string, condition: string) =>
  rulesetCombatant(state, id)!.tracked.some((one) => one.condition === condition);
const rule = (doc: Doc, more: Doc) =>
  Object.assign(
    doc.combat.conditions.find((one: Doc) => one.condition === "rattled"),
    { modifiers: undefined, ...more },
  );

// ── What each die has to reach, and a success without a roll ──
{
  const plain = edited(() => {});
  // The checks' seven: a throw of sevens hits, and against somebody behind cover it no longer does.
  assert.notEqual(outcome(act(plain, fight(plain), "ada", "Spade", ["wight"], 7).events), "miss");
  const cover = edited((doc) => rule(doc, { dieTargets: { against: 2 } }));
  const behind = fight(cover);
  rulesetCombatant(behind, "wight")!.tracked.push({ condition: "rattled", rounds: 3 } as never);
  assert.equal(outcome(act(cover, behind, "ada", "Spade", ["wight"], 7).events), "miss");
  // Only against shots, it does nothing to a spade.
  const shots = edited((doc) => rule(doc, { dieTargets: { against: 2, blow: "ranged" } }));
  const near = fight(shots);
  rulesetCombatant(near, "wight")!.tracked.push({ condition: "rattled", rounds: 3 } as never);
  assert.notEqual(outcome(act(shots, near, "ada", "Spade", ["wight"], 7).events), "miss");
  // Dice that all fail still hit with a sure success.
  const sure = edited((doc) => rule(doc, { attackSuccesses: 1 }));
  assert.equal(outcome(act(sure, fight(sure), "ada", "Spade", ["wight"], 3).events), "miss");
  const set = fight(sure);
  rulesetCombatant(set, "ada")!.tracked.push({ condition: "rattled", rounds: 3 } as never);
  assert.notEqual(outcome(act(sure, set, "ada", "Spade", ["wight"], 3).events), "miss");
}

// ── What a row's blow does beyond harm ──
{
  const sweeps = edited((doc) => {
    doc.combat.attacks[0].blows = [
      {
        when: { column: "harm", equals: "tearing" },
        onHit: [{ condition: "marked", atLeast: 0, rounds: 2 }],
        targetHolds: { conditions: ["rattled"] },
      },
    ];
  });
  const free = fight(sweeps);
  const spade = rulesetCombatOptions(sweeps, free, "ada").find((one) => one.label === "Spade");
  if (spade) {
    const refused = applyRulesetCombatChoice(
      sweeps,
      free,
      { actorId: "ada", optionId: spade.id, targetIds: ["wight"] },
      all(9),
    );
    assert.equal(of(refused.events, "attack").length, 0, "only at somebody who holds the condition");
  }
  rulesetCombatant(free, "wight")!.tracked.push({ condition: "rattled", rounds: 3 } as never);
  const hit = act(sweeps, free, "ada", "Spade", ["wight"], 9);
  assert.equal(holds(hit.state, "wight", "marked"), true, JSON.stringify(hit.events));
}

// ── A pool thrown for healing ──
{
  const mending = edited((doc) => {
    const charm = doc.catalogs
      .find((one: Doc) => one.id === "charms")
      .entries.find((one: Doc) => one.id === "stern-word");
    charm.mechanics = { kind: "heal", targets: "self", budget: "act", healRoll: { dice: { const: 4 } } };
  });
  const start = fight(mending, {
    live: { wounds: { harm: { marks: ["knock", "knock", "knock"], overflow: 0 } } },
    charms: ["stern-word"],
  });
  const before = rulesetCombatHealth(mending, mending.combat!, rulesetCombatant(start, "ada")!).value;
  const label = mending
    .catalogs!.find((one) => one.id === "charms")!
    .entries!.find((one) => one.id === "stern-word")!.label;
  const healed = (face: number) =>
    rulesetCombatHealth(
      mending,
      mending.combat!,
      rulesetCombatant(act(mending, start, "ada", label, ["ada"], face).state, "ada")!,
    ).value - before;
  assert.equal(healed(8), 1, "four dice, three fewer for being Bleeding: each success closes a level");
  assert.equal(healed(3), 0, "no success, nothing healed");
}

// ── What somebody falls to, by the harm that took the last level ──
for (const kind of ["tear", "knock"]) {
  const falls = edited((doc) => {
    doc.combat.felledBy = [
      { kinds: [kind], dies: true },
      { kinds: ["tear", "knock"], condition: "marked" },
    ];
  });
  const start = fight(falls);
  start.turn = 1;
  const { state, events } = act(falls, start, "wight", "Claw", ["ada"], 9);
  assert.ok(of(events, "damage")[0]!.dealt >= 4, JSON.stringify(events));
  // A tearing blow marks tears: the first rule that fits is the one that counts.
  assert.equal(holds(state, "ada", "marked"), kind === "knock", kind);
}

// ── Mending on the way down ──
{
  const mending = (doc: Doc) => {
    doc.combat.mends = [
      {
        label: "Mend",
        kinds: ["tear"],
        by: { const: 1 },
        whenDown: "turn-start",
        cost: { pool: "resolve", amount: 1 },
      },
    ];
  };
  const mends = edited(mending);
  const start = fight(mends);
  start.turn = 1;
  const down = act(mends, start, "wight", "Claw", ["ada"], 9).state;
  assert.equal(rulesetCombatant(down, "ada")!.defeated, false, "down, and still to mend");
  const after = act(mends, down, "wight", "end-turn", [], 9);
  assert.equal(of(after.events, "mendsDown").length, 1, JSON.stringify(after.events));
  // What the last blow left them in keeps them down: nobody mends themselves out of it.
  const sleeps = edited((doc) => {
    mending(doc);
    doc.combat.felledBy = [{ kinds: ["tear", "knock"], condition: "marked" }];
  });
  const first = fight(sleeps);
  first.turn = 1;
  const felled = act(sleeps, first, "wight", "Claw", ["ada"], 9).state;
  assert.equal(holds(felled, "ada", "marked"), true);
  assert.equal(rulesetCombatant(felled, "ada")!.down, true);
  assert.equal(rulesetEncounterOutcome(felled), "defeat", "nobody is left to get up");
}

console.log("Pool harm: die targets, sure successes, rows that do more, healing thrown and what somebody falls to.");
