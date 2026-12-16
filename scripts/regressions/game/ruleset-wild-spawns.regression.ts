/**
 * Wild encounters for ruleset games (2026-12-16): a game on a ruleset meets the land at random from the
 * ruleset's own bestiary.
 *
 *   - The land's band (the Engine's 1 to 30) reads on the ruleset's level scale: `wildLevels` (1.863), else
 *     the budget's levels, else 1 to 20.
 *   - With a budget, a meeting is worth no more than the party's budget at that level; it grows with the land.
 *   - Without one, the tiers met climb with the land.
 *   - Habitats (1.863) keep creatures to their lands; `wild: false` and bosses are never met.
 *   - Seeded: the same walk meets the same creatures; the roll on the way and in the wild picks cells the
 *     same way as a Classic game's.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  marinaraRandom,
  parseRulesetDefinition,
  parseWorldKit,
  rulesetFightWorth,
  worldCellHabitats,
  worldRegionBand,
  worldRollRulesetFoes,
  worldWildCreatures,
  worldWildLevel,
  worldWildLevels,
  type GameWorld,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
} from "../../../packages/shared/src/index.js";

const gameOf = (id: string, seed: number): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === id)!);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "x",
    peopleNames: kit.cultures.map((culture) => ({
      culture: culture.id,
      given: ["Ama", "Tobin", "Hesk", "Mira", "Oswin", "Bryn", "Calla", "Doran"],
      family: ["Holt", "Drey", "Marrow", "Vane"],
      order: "given-family" as const,
    })),
  });
  assert.ok(checked.ok);
  const inputs = { kit, seed, grounding: "expand" as const, brief: checked.brief };
  return { ...inputs, world: compileGameWorld(inputs) };
};

const text = readFileSync(
  fileURLToPath(new URL("../../../docs/development/ruleset-5e-2014.example.json", import.meta.url)),
  "utf8",
);
const XP: Record<string, number> = {
  cr_0: 10,
  cr_1_8: 25,
  cr_1_4: 50,
  cr_1_2: 100,
  cr_1: 200,
  cr_2: 450,
  cr_3: 700,
  cr_4: 1100,
  cr_5: 1800,
};
const budget = {
  level: ["level"],
  steps: [
    { id: "low", label: "Low" },
    { id: "moderate", label: "Moderate" },
    { id: "high", label: "High" },
  ],
  byLevel: [
    { level: 1, worth: [50, 75, 100] },
    { level: 2, worth: [100, 150, 200] },
    { level: 3, worth: [150, 225, 400] },
    { level: 4, worth: [250, 375, 500] },
    { level: 5, worth: [500, 750, 1100] },
  ],
};
const parsed = (edit: (doc: Record<string, any>) => void): RulesetDefinition => {
  const one = JSON.parse(text) as Record<string, any>;
  edit(one);
  const result = parseRulesetDefinition(one);
  assert.ok(result.ok, result.ok ? "" : result.issues.join("; "));
  return result.definition;
};
const entriesOf = (definition: RulesetDefinition): RulesetCatalogEntriesById => {
  const out: RulesetCatalogEntriesById = {};
  for (const catalog of definition.catalogs ?? [])
    if (catalog.holds === "creatures") out[catalog.id] = (catalog as any).entries;
  return out;
};

// ── Schema (1.863) ──
const withBudget = parsed((one) => {
  for (const tier of one.combat.threat.tiers) tier.worth = XP[tier.id];
  one.combat.threat.budget = structuredClone(budget);
});
const plain = parsed(() => {});
const tagged = parsed((one) => {
  one.combat.threat.wildLevels = [1, 5];
  const list = one.catalogs.find((c: any) => c.holds === "creatures").entries;
  list.find((e: any) => e.id === "thorn-lurker").creature.habitats = ["forest", "swamp"];
  list.find((e: any) => e.id === "cinder-hound").creature.habitats = ["desert", "mountain"];
  list.find((e: any) => e.id === "toll-sergeant").creature.wild = false;
});
{
  const one = JSON.parse(text);
  one.catalogs.find((c: any) => c.holds === "creatures").entries[0].creature.habitats = ["moon"];
  assert.equal(parseRulesetDefinition(one).ok, false, "an unknown habitat is refused");
  const two = JSON.parse(text);
  two.combat.threat.wildLevels = [9, 2];
  assert.equal(parseRulesetDefinition(two).ok, false, "wildLevels low above high is refused");
}

// ── Level scale ──
assert.deepEqual(worldWildLevels(plain), [1, 20]);
assert.deepEqual(worldWildLevels(withBudget), [1, 5]);
assert.deepEqual(worldWildLevels(tagged), [1, 5]);
assert.equal(worldWildLevel(plain, 1), 1);
assert.equal(worldWildLevel(plain, 30), 20);
assert.ok(worldWildLevel(plain, 15) > 5 && worldWildLevel(plain, 15) < 15);

// ── Who may be met ──
const wild = worldWildCreatures(entriesOf(tagged));
assert.ok(!wild.some((one) => one.label === "Toll Sergeant"), "wild: false is never met");
assert.deepEqual(
  worldWildCreatures(entriesOf(plain)).map((one) => one.label),
  ["Thorn Lurker", "Cinder Hound", "Grave Piper", "Toll Sergeant"],
  "a boss (signature actions) is never met at random",
);

const game = gameOf("high_fantasy", 11);
const { width, height } = game.world;
const cells: Array<{ x: number; y: number }> = [];
for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) cells.push({ x, y });

// Habitats keep creatures to their lands.
let forestSeen = 0;
for (const at of cells) {
  const here = worldCellHabitats(game, at);
  const met = worldRollRulesetFoes({
    game,
    at,
    definition: tagged,
    creatures: wild,
    partySize: 4,
    random: marinaraRandom(`t:${at.x}:${at.y}`),
  });
  if (!met) continue;
  for (const foe of met.foes) {
    if (foe.label === "Thorn Lurker") {
      forestSeen++;
      assert.ok(here.includes("forest") || here.includes("swamp"), `Thorn Lurker met in ${here.join("/")}`);
    }
    if (foe.label === "Cinder Hound")
      assert.ok(here.includes("desert") || here.includes("mountain"), `Cinder Hound met in ${here.join("/")}`);
  }
}
assert.ok(forestSeen > 0, "the forest creature is met somewhere");

// With a budget: never over the party's budget (unless the weakest living thing alone is), and the land's
// harder reaches send more worth.
const creatures = worldWildCreatures(entriesOf(withBudget));
const byBand = new Map<number, number[]>();
for (const at of cells) {
  const met = worldRollRulesetFoes({
    game,
    at,
    definition: withBudget,
    creatures,
    partySize: 4,
    random: marinaraRandom(`b:${at.x}:${at.y}`),
  });
  if (!met) continue;
  const worth = rulesetFightWorth(
    withBudget,
    met.foes.map((foe) => foe.tier),
    4,
  );
  const row = budget.byLevel.reduce((best, one) => (one.level <= met.level ? one : best), budget.byLevel[0]!);
  const allowed = row.worth[1]! * 4;
  const alone = met.foes.length === 1;
  assert.ok(worth <= allowed || alone, `worth ${worth} over ${allowed} at level ${met.level}`);
  const band = worldRegionBand(game, at).low;
  byBand.set(band, [...(byBand.get(band) ?? []), worth]);
}
const avg = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;
const bands = [...byBand.keys()].sort((a, b) => a - b);
assert.ok(bands.length >= 2, "the land has more than one band");
assert.ok(avg(byBand.get(bands.at(-1)!)!) >= avg(byBand.get(bands[0]!)!), "harder land sends at least as much worth");

// Seeded.
{
  const at = cells.find((one) =>
    worldRollRulesetFoes({
      game,
      at: one,
      definition: plain,
      creatures: worldWildCreatures(entriesOf(plain)),
      partySize: 3,
      random: marinaraRandom("s"),
    }),
  )!;
  const roll = () =>
    worldRollRulesetFoes({
      game,
      at,
      definition: plain,
      creatures: worldWildCreatures(entriesOf(plain)),
      partySize: 3,
      random: marinaraRandom("same"),
    });
  assert.deepEqual(roll(), roll());
}

console.log("ruleset wild spawns: ok");
