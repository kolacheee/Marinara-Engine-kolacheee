/**
 * Ruleset combat: what a `symbol-pool` attack is thrown against beside its target's defense, and the table a critical
 * hit is thrown on (Capability API 1.885), on Ember Roads with the guide's narrative dice.
 *
 *   - Range bands add difficulty dice to a shot or take them off, and never touch a blow struck up close.
 *   - A guard throws setback dice by the kind of blow and upgrades difficulty dice.
 *   - A weapon's own critical rating is what a critical costs, and its pierce goes through soak.
 *   - A spend moves a live pool.
 *   - A critical is thrown on the table of injuries, each injury held adding to the next throw, and may kill.
 *   - Every import refusal.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  readRulesetLive,
  rulesetCombatant,
  rulesetCombatHealth,
  rulesetCombatOptions,
  rulesetSheetBuildSchema,
  type RulesetCombatEvent,
  type RulesetCombatantInput,
  type RulesetDefinition,
} from "../../../../packages/shared/src/index.js";

const read = (path: string) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), "utf8");
const ember = JSON.parse(read("../../../../docs/examples/rulesets/ember-roads.json"));
const guide = read("../../../../docs/extending/ruleset-checks.md").split("### `symbol-pool`")[1]!;
const example = JSON.parse(`{${guide.split("```json\n")[1]!.split("```")[0]}}`).resolution;

const doc = (edit: (document: Record<string, any>) => void = () => {}) => {
  const document = structuredClone(ember);
  delete document.layers;
  document.resolution = { ...structuredClone(example), proficiencyTiers: ember.resolution.proficiencyTiers };
  const combat = document.combat;
  combat.kind = "symbol-pool";
  delete combat.attackRoll;
  combat.defense = { const: 2 };
  combat.initiative = { pool: { abilityMod: "wits" } };
  document.sheet.live.pools.push({ id: "wind", label: "Wind", max: { const: 6 } });
  combat.symbols = {
    soak: { all: { const: 0 } },
    bands: [
      { upTo: 10, difficulty: -1 },
      { upTo: 30, difficulty: 0 },
      { upTo: 100, difficulty: 2 },
    ],
    guard: { melee: { abilityMod: "wits" }, ranged: { const: 1 } },
    spends: [
      { id: "crit", label: "Injury", by: "attacker", symbol: "a", cost: 5, when: "hit", critical: true, worth: 9 },
      {
        id: "spent",
        label: "Out of breath",
        by: "target",
        symbol: "h",
        cost: 1,
        max: 3,
        pool: { id: "wind", by: -1, on: "attacker" },
      },
    ],
  };
  combat.injuries = {
    label: "Injury",
    dice: "1d100",
    perHeld: 60,
    results: [
      { upTo: 50, label: "Winded", setback: 2 },
      { upTo: 100, label: "Gashed", text: "It will not close by itself.", condition: "wounded" },
      { label: "Dead", dies: true },
    ],
  };
  const attack = (id: string, more: object) => ({
    id,
    name: id,
    budget: "act",
    toHit: 2,
    damage: { dice: "1d4", type: "crush" },
    ...more,
  });
  document.catalogs
    .find((catalog: { id: string }) => catalog.id === "road_trouble")
    .entries.push({
      id: "brute",
      label: "Brute",
      summary: "Big, slow and hard to hurt.",
      creature: {
        health: 40,
        defense: 2,
        initiativeModifier: 1,
        speed: 8,
        abilities: { brawn: 2, wits: 0, heart: 0 },
        tier: "stray",
        soak: { all: 3 },
        guard: { melee: 1, ranged: 2, upgrades: 1 },
        actions: [
          attack("club", { reach: 2 }),
          attack("sling", { range: { normal: 40, long: 200 } }),
          attack("pick", { reach: 2, criticalCost: 2, pierce: 2 }),
        ],
      },
    });
  edit(document);
  return document;
};
const parsed = (document: unknown): RulesetDefinition => {
  const result = parseRulesetDefinition(document);
  assert.ok(result.ok, result.ok ? "" : result.issues.join("; "));
  return result.definition;
};
const refuses = (edit: (document: Record<string, any>) => void, pattern: RegExp) => {
  const result = parseRulesetDefinition(doc(edit));
  assert.ok(
    !result.ok && result.issues.some((issue) => pattern.test(issue)),
    `${pattern}: ${result.ok ? "read" : result.issues.join("; ")}`,
  );
};

refuses((d) => (d.combat.symbols.bands[1].upTo = 5), /Bands reach further one after another/);
refuses((d) => (d.combat.symbols.guard = {}), /guards with something/);
refuses((d) => (d.combat.symbols.spends[1].pool.id = "nerve_none"), /Unknown pool/);
refuses((d) => (d.combat.symbols.coverAs = "setback"), /needs combat\.cover/);
refuses((d) => delete d.combat.injuries.results[1].upTo, /last takes the rest/);
refuses((d) => (d.combat.injuries.results[1].condition = "sulking"), /Unknown condition "sulking"/);
refuses((d) => delete d.combat.symbols.guard, /has no "guard"/);

const definition = parsed(doc());
const catalogs = Object.fromEntries((definition.catalogs ?? []).map((one) => [one.id, one.entries ?? []]));
const brute = (id: string, side: "party" | "enemy"): RulesetCombatantInput => ({
  id,
  name: id,
  side,
  creature: { catalogId: "road_trouble", entryId: "brute" },
});
const ada = {
  id: "ada",
  name: "Ada",
  side: "party",
  build: rulesetSheetBuildSchema.parse({
    abilities: { brawn: 3, wits: 2, heart: 1 },
    lists: { gear: [{ name: "Cleaver", swing: "brawn", damage: "1d6", harm: "cut" }] },
  }),
  live: {},
  catalogs,
} as RulesetCombatantInput;

/** A fight in a row: the first acts, `apart` cells from the second. */
const fight = (first: RulesetCombatantInput, second: RulesetCombatantInput, apart: number) => {
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: () => 1,
    combatants: [first, second],
    bestiary: catalogs,
    board: {
      grid: { width: 60, height: 3, tiles: Array.from({ length: 3 }, () => Array(60).fill("plains")) },
      placements: { [first.id]: { x: 0, y: 1 }, [second.id]: { x: apart, y: 1 } },
    } as never,
  });
  state.turn = state.order.indexOf(first.id);
  return state;
};
/** Every die lands on the face its kind is given; anything else on 1. */
const swing = (state: ReturnType<typeof fight>, actorId: string, label: string, targetId: string, faces: number[]) => {
  const option = rulesetCombatOptions(definition, state, actorId).find((one) => one.label === label)!;
  assert.ok(option, `${label} is offered`);
  let index = 0;
  return applyRulesetCombatChoice(definition, state, { actorId, optionId: option.id, targetIds: [targetId] }, (sides) =>
    Math.min(sides, faces[index++] ?? 1),
  );
};
const one = <T extends RulesetCombatEvent["type"]>(events: RulesetCombatEvent[], type: T) =>
  events.find((event) => event.type === type) as Extract<RulesetCombatEvent, { type: T }> | undefined;
const thrown = (label: string, apart: number, target: RulesetCombatantInput = brute("foe", "enemy")) =>
  one(
    swing(fight(brute("me", target.side === "enemy" ? "party" : "enemy"), target, apart), "me", label, target.id, [])
      .events,
    "attack",
  )!.pool!;

// Bands and guards: a cell is two paces.
const club = thrown("club", 1);
assert.equal(club.difficulty, 2, "a blow struck up close is in no band");
assert.equal(club.setback, 1, "the guard against a blow from up close");
assert.equal(club.difficultyUpgrades, 1);
assert.deepEqual([thrown("sling", 4).difficulty, thrown("sling", 4).setback], [1, 2], "near: a die less");
assert.equal(thrown("sling", 10).difficulty, 2);
assert.equal(thrown("sling", 30).difficulty, 4, "far: two more");
assert.equal(thrown("sling", 55).difficulty, 4, "past the last band the last holds");
const atAda = thrown("club", 1, ada);
assert.deepEqual([atAda.setback, atAda.difficultyUpgrades], [2, undefined], "a sheet's guard is read off it");

// The die that shows two advantages, or a success, by the ruleset's own faces.
const faces = (kind: string) => {
  const resolution = definition.resolution;
  assert.ok(resolution.kind === "symbol-pool");
  return resolution.dice.find((die) => die.id === kind)!.faces.map((face) => face.join(""));
};
const own = (definition.resolution as any).pool.die as string;
const face = (kind: string, shows: string) => {
  const at = faces(kind).indexOf(shows);
  assert.ok(at >= 0, `${kind} has a face ${shows}: ${faces(kind).join("|")}`);
  return at + 1;
};
const success = face(own, "s");
const twoAdvantages = face(own, "aa");

// A critical at the weapon's own rating: two advantages are enough with the pick and too few with the club.
// Order: two own dice, the upgraded and the plain difficulty die, one setback die, the injury, the harm.
const blank = [1, 1, 1];
const withClub = swing(fight(brute("me", "party"), brute("foe", "enemy"), 1), "me", "club", "foe", [
  success,
  twoAdvantages,
  ...blank,
  4,
]);
assert.ok(!one(withClub.events, "injury"), "five advantages for a club");
assert.equal(one(withClub.events, "damage")?.amount, 2, "1d4 at 4, one success, soak 3");
const withPick = swing(fight(brute("me", "party"), brute("foe", "enemy"), 1), "me", "pick", "foe", [
  success,
  twoAdvantages,
  ...blank,
  4,
  70,
]);
assert.equal(one(withPick.events, "damage")?.amount, 4, "two of the soak gone through");
const injury = one(withPick.events, "injury");
assert.deepEqual([injury?.total, injury?.label], [70, "Gashed"]);
assert.ok(rulesetCombatant(withPick.state, "foe")!.tracked.some((entry) => entry.condition === "wounded"));

// The next one adds sixty for the injury already held, and kills.
const again = structuredClone(withPick.state);
again.turn = again.order.indexOf("me");
for (const budget of definition.combat!.economy.budgets) rulesetCombatant(again, "me")!.budgets[budget.id] = 1;
// Gashed, it is easier to hit by a die.
const second = swing(again, "me", "pick", "foe", [success, twoAdvantages, 1, 1, 1, 70]);
assert.equal(one(second.events, "injury")?.total, 130);
assert.ok(rulesetCombatant(second.state, "foe")!.defeated, "dead");

// What the target's side buys takes points off the attacker's own pool, and only as many as it has.
const weary = fight(ada, brute("foe", "enemy"), 1);
const threat = face("difficulty", "hh");
const winded = swing(weary, "ada", "Cleaver", "foe", [1, 1, 1, 1, threat]);
const wind = (state: typeof weary) => {
  const sheet = rulesetCombatant(state, "ada")!.sheet!;
  return readRulesetLive(definition, sheet.build, sheet.live).pools.find((pool) => pool.key === "wind")!.value;
};
assert.equal(wind(weary) - wind(winded.state), 2, JSON.stringify(one(winded.events, "attack")));
assert.equal(rulesetCombatHealth(definition, definition.combat!, rulesetCombatant(winded.state, "foe")!).value, 40);

console.log("Symbol attacks meet range, guards and soak, and criticals are thrown on the ruleset's table.");
