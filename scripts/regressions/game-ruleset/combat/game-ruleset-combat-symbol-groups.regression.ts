/**
 * Ruleset combat: what a `symbol-pool` fight does since Capability API 1.919, on Ember Roads with the guide's narrative
 * dice.
 *
 *   - Creatures of a tier in `groups` attack once a round for all of them, a die upgraded for each other member.
 *   - An upgrade past the last die adds one (`upgradesPast`).
 *   - Spends give another strike or a budget, and a `named` one only goes with an attack that names it.
 *   - A creature loses a pool out of its own `pools`, or out of its health.
 *   - A critical hit kills a creature of a tier in `injuries.fells`; elsewhere `injuryPlus` and `again` add to the throw.
 *   - A condition's change `as` setback or upgraded dice.
 *   - `needsCheck`: healing by the successes of a check, and nothing at all where it fails.
 *   - Every import refusal.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  applyRulesetCombatChoice,
  createRulesetEncounter,
  parseRulesetDefinition,
  rowsFromCatalogEntry,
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
  combat.defense = { const: 1 };
  combat.initiative = { pool: { const: 1 }, upgrades: { const: 1 } };
  document.sheet.live.pools.push({ id: "wind", label: "Wind", max: { const: 6 } });
  const mine = { by: "attacker", symbol: "a", cost: 1, when: "hit" };
  combat.symbols = {
    soak: { all: { const: 0 } },
    guard: { upgrades: { const: 0 } },
    upgradesPast: true,
    creaturePools: ["wind"],
    groups: { tiers: ["stray"], upTo: 3 },
    spends: [
      { id: "crit", label: "Injury", ...mine, cost: 2, max: 2, critical: true, worth: 9 },
      { id: "flurry", label: "Another hit", ...mine, named: true, strikes: true, worth: 5 },
      { id: "daze", label: "Daze", ...mine, named: true, max: 2, pool: { id: "wind", by: -3, on: "target" }, worth: 4 },
      { id: "haste", label: "Haste", ...mine, named: true, gives: { budget: "act", count: 1 }, worth: 6 },
    ],
  };
  combat.injuries = {
    label: "Injury",
    dice: "1d100",
    again: 10,
    fells: ["stray"],
    results: [
      { upTo: 90, label: "Gashed", condition: "wounded" },
      { label: "Dead", dies: true },
    ],
  };
  combat.conditions.find((one: any) => one.condition === "wounded").modifiers = [
    { to: "defense", flat: 2, as: "setback" },
    { to: "defense", flat: 1, as: "upgrade" },
  ];
  const attack = (id: string, more: object) => ({
    id,
    name: id,
    budget: "act",
    toHit: 2,
    reach: 2,
    damage: { flat: 4, type: "crush" },
    ...more,
  });
  const creature = (id: string, tier: string, more: object) => ({
    id,
    label: id,
    summary: "Somebody to fight.",
    creature: {
      health: 40,
      defense: 1,
      initiativeModifier: 1,
      speed: 8,
      abilities: { brawn: 2, wits: 0, heart: 0 },
      tier,
      soak: { all: 1 },
      actions: [
        attack("club", { injuryPlus: 20 }),
        attack("flail", { buys: ["flurry"] }),
        attack("gong", { buys: ["daze"] }),
        attack("knife", { buys: ["haste"] }),
      ],
      ...more,
    },
  });
  const bestiary = document.catalogs.find((catalog: { id: string }) => catalog.id === "road_trouble").entries;
  const other = combat.threat.tiers.find((tier: { id: string }) => tier.id !== "stray").id;
  bestiary.push(
    creature("mob", "stray", {}),
    creature("boss", other, { pools: { wind: 5 } }),
    creature("hand", other, {}),
  );
  document.catalogs
    .find((catalog: { id: string }) => catalog.id === "knacks")
    .entries.push({
      id: "tend",
      label: "Tend",
      rows: [{ list: "knacks", values: { name: "Tend" } }],
      mechanics: {
        kind: "heal",
        targets: "ally",
        budget: "act",
        range: 4,
        amount: { flat: 0 },
        needsCheck: { check: "wits", difficulty: 1, hurt: { half: 1 }, perSuccess: 2 },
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
const tend = (d: Record<string, any>) =>
  d.catalogs.find((catalog: { id: string }) => catalog.id === "knacks").entries.at(-1).mechanics.needsCheck;

refuses((d) => (d.combat.symbols.spends[1].when = "any"), /bought by the attacker on a hit/);
refuses((d) => (d.combat.symbols.spends[3].gives.budget = "breath_none"), /Unknown budget/);
refuses((d) => (d.combat.symbols.spends[3].gives.limit = "wind"), /has no combat\.spendLimits/);
refuses((d) => (d.combat.symbols.creaturePools = ["wind_none"]), /Unknown pool/);
refuses((d) => delete d.combat.injuries.again, /bought at most once/);
refuses((d) => (tend(d).check = "singing"), /Unknown check "singing"/);
refuses((d) => (d.combat.conditions[0].modifiers = [{ to: "checks", flat: 1, as: "upgrade" }]), /"as" says/);

const definition = parsed(doc());
const catalogs = Object.fromEntries((definition.catalogs ?? []).map((one) => [one.id, one.entries ?? []]));
const foe = (id: string, entryId: string, side: "party" | "enemy" = "enemy"): RulesetCombatantInput => ({
  id,
  name: id,
  side,
  creature: { catalogId: "road_trouble", entryId },
});
const resolution = definition.resolution;
assert.ok(resolution.kind === "symbol-pool");
const face = (kind: string, shows: string) => {
  const at = resolution.dice.find((die) => die.id === kind)!.faces.findIndex((one) => one.join("") === shows);
  assert.ok(at >= 0, `${kind} has a face ${shows}`);
  return at + 1;
};
/** Fighters around the first, everybody within reach of each other. */
const fight = (...who: RulesetCombatantInput[]) => {
  const places = [
    [2, 1],
    [3, 1],
    [2, 2],
    [3, 2],
    [2, 0],
  ];
  const state = createRulesetEncounter({
    definition,
    seed: 1,
    roller: () => 1,
    combatants: who,
    bestiary: catalogs,
    board: {
      grid: { width: 9, height: 3, tiles: Array.from({ length: 3 }, () => Array(9).fill("plains")) },
      placements: Object.fromEntries(who.map((one, at) => [one.id, { x: places[at]![0], y: places[at]![1] }])),
    } as never,
  });
  state.order = who.map((one) => one.id);
  state.turn = 0;
  return state;
};
type State = ReturnType<typeof fight>;
const act = (state: State, actorId: string, label: string, targetId: string, faces: number[]) => {
  const option = rulesetCombatOptions(definition, state, actorId).find((one) => one.label === label)!;
  assert.ok(option, `${label} is offered`);
  let index = 0;
  const step = applyRulesetCombatChoice(
    definition,
    state,
    { actorId, optionId: option.id, targetIds: [targetId] },
    (sides) => Math.min(sides, faces[index++] ?? 1),
  );
  assert.ok(!step.events.some((event) => event.type === "refused"), JSON.stringify(step.events));
  return step;
};
const all = <T extends RulesetCombatEvent["type"]>(events: RulesetCombatEvent[], type: T) =>
  events.filter((event) => event.type === type) as Array<Extract<RulesetCombatEvent, { type: T }>>;
const health = (state: State, id: string) =>
  rulesetCombatHealth(definition, definition.combat!, rulesetCombatant(state, id)!).value;
const [hit, two] = [face("ability", "s"), face("ability", "aa")];

// Three of a kind: the first attacks for all, two dice upgraded, and the others may only move.
const pack = fight(foe("a", "mob"), foe("b", "mob"), foe("c", "mob"), foe("hero", "hand", "party"));
const first = act(pack, "a", "club", "hero", []);
assert.deepEqual(all(first.events, "groupActs"), [{ type: "groupActs", actorId: "a", others: 2 }]);
assert.equal(all(first.events, "attack")[0]!.pool!.upgrades, 2);
const later = structuredClone(first.state);
later.turn = 1;
rulesetCombatant(later, "b")!.budgets.act = 1;
const club = rulesetCombatOptions(definition, later, "b").find((one) => one.label === "club")!;
assert.ok(club.futile && club.afterGroup, "acted for");
later.round += 1;
assert.ok(!rulesetCombatOptions(definition, later, "b").find((one) => one.label === "club")!.afterGroup, "a new round");

// Four upgrades of two dice are two past the last: one die more, upgraded too.
const crowd = parsed(doc((d) => (d.combat.symbols.groups.upTo = 5)));
const five = createRulesetEncounter({
  definition: crowd,
  seed: 1,
  roller: () => 1,
  bestiary: catalogs,
  combatants: [...["a", "b", "c", "d", "e"].map((id) => foe(id, "mob")), foe("hero", "hand", "party")],
});
five.turn = five.order.indexOf("a");
const mass = applyRulesetCombatChoice(crowd, five, { actorId: "a", optionId: "club", targetIds: ["hero"] }, () => 1);
const massed = all(mass.events, "attack")[0]!.pool!;
assert.deepEqual([massed.dice, massed.upgrades], [3, 3]);

// A critical hit is the end of one of them, and only an injury to somebody bigger, worse by the weapon.
const cut = act(fight(foe("hero", "hand", "party"), foe("a", "mob")), "hero", "club", "a", [hit, two]);
assert.ok(rulesetCombatant(cut.state, "a")!.defeated && all(cut.events, "injury").length === 0);
const deep = act(fight(foe("hero", "hand", "party"), foe("x", "boss")), "hero", "club", "x", [hit, two, 1, 30]);
assert.equal(all(deep.events, "injury")[0]!.total, 50, "30 and the club's 20");
const twice = parsed(doc((d) => (d.combat.symbols.spends[0].cost = 1)));
const grown = applyRulesetCombatChoice(
  twice,
  fight(foe("hero", "hand", "party"), foe("x", "boss")),
  { actorId: "hero", optionId: "club", targetIds: ["x"] },
  (
    (faces: number[]) => (sides: number) =>
      Math.min(sides, faces.shift() ?? 1)
  )([hit, two, 1, 30]),
);
assert.equal(all(grown.events, "injury")[0]!.total, 60, "and 10 for the second critical");

// Another hit for the same harm, bought with the flail alone.
const oneAdvantage = face("ability", "a");
const flail = act(fight(foe("hero", "hand", "party"), foe("x", "boss")), "hero", "flail", "x", [hit, oneAdvantage]);
assert.deepEqual(
  all(flail.events, "damage").map((one) => one.dealt),
  [4, 4],
  "4 and one success, less 1 soak",
);
const plain = act(fight(foe("hero", "hand", "party"), foe("x", "boss")), "hero", "club", "x", [hit, oneAdvantage]);
assert.equal(all(plain.events, "damage").length, 1);
const quick = act(fight(foe("hero", "hand", "party"), foe("x", "boss")), "hero", "knife", "x", [hit, oneAdvantage]);
assert.equal(rulesetCombatant(quick.state, "hero")!.budgets.act, 1, "an action back");

// A leader's own wind, at none of which it falls, and a common hand's health in its place.
const gong = act(fight(foe("hero", "hand", "party"), foe("x", "boss")), "hero", "gong", "x", [hit, oneAdvantage]);
assert.equal(rulesetCombatant(gong.state, "x")!.pools!.wind!.value, 2);
assert.equal(health(gong.state, "x"), 36);
const gonged = act(fight(foe("hero", "hand", "party"), foe("y", "hand")), "hero", "gong", "y", [hit, oneAdvantage]);
assert.equal(health(gonged.state, "y"), 33, "3 more");
const spent = fight(foe("hero", "hand", "party"), foe("x", "boss"));
rulesetCombatant(spent, "x")!.pools!.wind!.value = 3;
assert.ok(rulesetCombatant(act(spent, "hero", "gong", "x", [hit, oneAdvantage]).state, "x")!.defeated, "out of wind");

// A change to defense in dice.
const guarded = fight(foe("hero", "hand", "party"), foe("x", "boss"));
rulesetCombatant(guarded, "x")!.tracked.push({ condition: "wounded", duration: "instant" } as never);
const met = all(act(guarded, "hero", "club", "x", []).events, "attack")[0]!.pool!;
assert.deepEqual([met.difficulty, met.setback, met.difficultyUpgrades], [1, 2, 1]);

// Healing that waits on a check: two for each success, a die harder for somebody badly hurt, and nothing on a failure.
const entry = catalogs.knacks!.find((one) => one.id === "tend")!;
const healer = {
  id: "ada",
  name: "Ada",
  side: "party",
  build: rulesetSheetBuildSchema.parse({
    abilities: { brawn: 1, wits: 2, heart: 1 },
    lists: { knacks: rowsFromCatalogEntry("knacks", entry).map((one) => one.row) },
  }),
  live: {},
  catalogs,
} as RulesetCombatantInput;
const ward = (hurt: number) => {
  const state = fight(healer, foe("hero", "hand", "party"), foe("x", "boss"));
  const one = rulesetCombatant(state, "hero")!;
  one.health = { ...one.health, value: hurt } as typeof one.health;
  return state;
};
const tended = act(ward(30), "ada", "Tend", "hero", [face("ability", "ss")]);
const check = all(tended.events, "actionCheck")[0]!;
assert.deepEqual([check.success, check.successes, check.pool.difficulty], [true, 2, 1]);
assert.equal(health(tended.state, "hero"), 34);
const failed = act(ward(10), "ada", "Tend", "hero", []);
assert.deepEqual([all(failed.events, "actionCheck")[0]!.success, all(failed.events, "heal").length], [false, 0]);
assert.equal(all(failed.events, "actionCheck")[0]!.pool.difficulty, 2);
const offered = rulesetCombatOptions(definition, ward(30), "ada").find((one) => one.label === "Tend")!;
assert.ok((offered.forecast?.averageDamage ?? 0) > 0.5, "worth something");

// One of the kind with another weapon fights alone.
const odd = fight(foe("a", "mob"), foe("b", "mob"), foe("c", "mob"), foe("hero", "hand", "party"));
rulesetCombatant(odd, "b")!.actions.find((one) => one.label === "club")!.label = "Nail gun";
assert.deepEqual(all(act(odd, "a", "club", "hero", []).events, "groupActs"), [
  { type: "groupActs", actorId: "a", others: 1 },
]);

// An injury (1.922) is written down on its victim's sheet, and one suffered with none left replaces the healed ones.
const noted = (document: Record<string, any>) => {
  (document.sheet.live.tracks ??= []).push({ id: "hurts", label: "Hurts", min: 0, max: 9, default: 0 });
  (document.sheet.live.text ??= []).push({ id: "hurt_notes", label: "What hurts", maxLength: 40 });
  document.combat.injuries.track = "hurts";
  document.combat.injuries.note = "hurt_notes";
  document.combat.injuries.results[0].text = "It bleeds.";
};
const writing = parsed(doc(noted));
const wound = (from: State) =>
  applyRulesetCombatChoice(
    writing,
    { ...from, turn: 0 },
    { actorId: "x", optionId: "club", targetIds: ["ada"] },
    (
      (faces: number[]) => (sides: number) =>
        Math.min(sides, faces.shift() ?? 1)
    )([hit, two, 1, 1]),
  ).state;
const bleeding = createRulesetEncounter({
  definition: writing,
  seed: 1,
  roller: () => 1,
  bestiary: catalogs,
  combatants: [foe("x", "boss"), healer],
});
bleeding.order = ["x", "ada"];
bleeding.turn = 0;
const written = (state: State) => rulesetCombatant(state, "ada")!.sheet!.live.text?.hurt_notes;
const once = wound(bleeding);
assert.equal(written(once), "Gashed: It bleeds.");
rulesetCombatant(once, "x")!.budgets.act = 1;
const again = wound(once);
assert.equal(written(again), "Gashed: It bleeds.\nGashed: It bleeds.");
// Healed, and hurt anew in the same fight.
const healed = structuredClone(once);
rulesetCombatant(healed, "x")!.budgets.act = 1;
rulesetCombatant(healed, "ada")!.sheet!.live.tracks!.hurts = 0;
rulesetCombatant(healed, "ada")!.sheet!.live.text!.hurt_notes = "An old scar.";
assert.equal(written(wound(healed)), "Gashed: It bleeds.");
refuses((d) => (noted(d), (d.combat.injuries.note = "nowhere")), /not a live text field/);
refuses((d) => (noted(d), delete d.combat.injuries.track), /where a track counts them/);

console.log("Symbol fights count groups, further hits, creatures' strain and stances in dice.");
