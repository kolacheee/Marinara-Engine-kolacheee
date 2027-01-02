import assert from "node:assert/strict";
import { WORLD_ANIMAL_RECIPES, WORLD_RECIPE_BOOK } from "../../../packages/shared/src/features/world/recipe-book.js";
import { WORLD_STARTER_KITS } from "../../../packages/shared/src/features/world/starter-kits.js";
import { worldSupplies } from "../../../packages/shared/src/features/world/supplies.js";
import {
  WORLD_LEGENDARY_FINDS,
  worldGatherYields,
  worldSeasonCrops,
  worldMeals,
} from "../../../packages/shared/src/features/world/gather.js";
import { worldKitArtFamily } from "../../../packages/shared/src/features/world/art-family.js";
import type { GameWorld } from "../../../packages/shared/src/features/world/game-world.js";
import { GAME_LIFE_SKILLS } from "../../../packages/shared/src/features/game-life-skills.ts";
import { COMPANY_ANIMAL_SPECS, companyAnimalsOf } from "../../../packages/shared/src/features/game-livestock.js";
import type { CombatItemEffect } from "../../../packages/shared/src/types/combat-encounter.js";

// What each kind of setting's land yields, read through the gather module (a kit of that family stands in for a game).
const yieldsOf = (family: string) => {
  const kit = WORLD_STARTER_KITS.find((each) => worldKitArtFamily(each) === family);
  assert(kit, `no starter kit for ${family}`);
  const game = { kit } as Pick<GameWorld, "kit"> as GameWorld;
  return [...worldGatherYields(game), ...worldSeasonCrops(game)];
};
const stations = [
  "camp",
  "town",
  "forge",
  "workbench",
  "still",
  "loom",
  "stove",
  "enchanting",
  "tannery",
  "dairy",
  "smokehouse",
];
const types: CombatItemEffect["type"][] = ["heal", "damage", "buff", "debuff", "status", "utility"];
const targets: CombatItemEffect["target"][] = ["self", "ally", "enemy", "any"];
const materialIds = new Set([
  "ingot",
  "planks",
  "cord",
  "cloth",
  "ash-charcoal",
  "ash-steel",
  "herb-twine",
  "herbal-linen",
  "grass-binding",
  "workshop-solder",
  "copper-cooling-coil",
  "salvaged-fasteners",
  "seed-cooking-oil",
  "resin-sealant",
  "alloy-fasteners",
  "cured-leather",
]);
const first = ["remedy", "tonic", "torch", "cook", "ingot", "planks", "kit"];
const text = (v: unknown) => typeof v === "string" && v.trim() === v && v.length > 0 && !v.includes("\n");
const count = (v: unknown) => Number.isSafeInteger(v) && Number(v) > 0;
const familyIds = new Map<string, Set<string>>();
for (const family of ["fantasy", "wuxia", "modern", "jazz_age", "wasteland", "scifi"]) {
  const recipes = WORLD_RECIPE_BOOK[family]!;
  // some forty-five to sixty of the setting's own, and up to thirty more from the company's animals (2027-01-01)
  assert(recipes.length >= 48 && recipes.length <= 95, `${family}: ${recipes.length}`);
  // the legendary finds only a master gatherer turns up (2027-01-01)
  const legends = new Set(Object.values(WORLD_LEGENDARY_FINDS[family] ?? {}));
  // what the land gives, the legends, and what the company's animals give (game-livestock.ts)
  const animals = companyAnimalsOf(family).flatMap((kind) => {
    const spec = COMPANY_ANIMAL_SPECS[kind];
    return [...Object.keys(spec.daily ?? {}), ...Object.keys(spec.seasonal ?? {}), ...Object.keys(spec.butcher ?? {})];
  });
  const available = new Set([...yieldsOf(family).flatMap((each) => [each.item, each.rare]), ...legends, ...animals]);
  const rare = new Set(yieldsOf(family).map((each) => each.rare));
  const made = new Set<string>(),
    ids = new Set<string>(),
    skills = new Set<string>(),
    levels = new Set<number>();
  let enchanted = 0,
    easy = 0,
    newFight = 0;
  const sources = { known: 0, town: 0, ruin: 0 };
  for (const [index, r] of recipes.entries()) {
    const label = `${family}/${r.id}`;
    assert(text(r.id) && /^[a-z][a-z0-9-]*$/.test(r.id) && !ids.has(r.id), label);
    ids.add(r.id);
    assert(stations.includes(r.station) && GAME_LIFE_SKILLS.includes(r.skill!), label);
    assert(
      [
        "cooking",
        "medicine",
        "smithing",
        "woodworking",
        "tinkering",
        "enchanting",
        "leatherworking",
        "tailoring",
      ].includes(r.skill!),
      label,
    );
    assert(Number.isInteger(r.difficulty), label);
    const difficulty = r.difficulty!;
    const source = r.source ?? "known";
    assert(difficulty >= 1 && difficulty <= 10, label);
    assert(Number.isInteger(r.minutes) && r.minutes >= 20 && r.minutes <= 240, label);
    assert(difficulty <= 3 || source !== "known", label);
    if (!WORLD_ANIMAL_RECIPES.has(r.id)) sources[source]++;
    assert(difficulty < 8 || source === "ruin", `${label}: hardest recipes belong in ruins`);
    assert(r.graded === undefined || r.graded === true, label);
    assert(
      !r.graded ||
        (!materialIds.has(r.id) &&
          !/\b(ingot|planks|slats|lumber|boards|panels|thread|cord|cloth|spool)\b/i.test(r.output.item)),
      label,
    );
    assert(Array.isArray(r.inputs) && r.inputs.length > 0, label);
    for (const item of [...r.inputs, r.output])
      assert(item && Object.keys(item).sort().join() === "count,item" && text(item.item) && count(item.count), label);
    assert(new Set(r.inputs.map((i) => i.item)).size === r.inputs.length, label);
    // Unique producers plus strict earlier availability prove the dependency graph is acyclic.
    for (const input of r.inputs) assert(available.has(input.item), `${label}: unavailable ${input.item}`);
    assert(!available.has(r.output.item), `${label}: duplicate output`);
    if (r.skill === "enchanting" || r.station === "enchanting") {
      assert(["fantasy", "wuxia"].includes(family) && r.skill === "enchanting" && r.station === "enchanting", label);
      assert(r.legendary || (r.inputs.some((i) => rare.has(i.item)) && r.inputs.some((i) => made.has(i.item))), label);
      enchanted++;
    }
    if (r.fight) {
      assert(
        types.includes(r.fight.type) &&
          targets.includes(r.fight.target) &&
          typeof r.fight.power === "number" &&
          Number.isFinite(r.fight.power) &&
          r.fight.power >= 0 &&
          r.fight.power <= 1,
        label,
      );
      if (index >= 7) {
        assert(r.fight.power >= 0.1 && r.fight.power <= 0.9, `${label}: new combat power`);
        newFight++;
      }
      assert(r.fight.element === undefined || text(r.fight.element), label);
    }
    if (index < 7) assert(r.id === first[index], label);
    available.add(r.output.item);
    made.add(r.output.item);
    skills.add(r.skill!);
    levels.add(difficulty);
    if (difficulty <= 6) easy++;
  }
  // the harder the remedy, the better it heals
  const heals = recipes.filter((r) => r.fight?.type === "heal" && r.difficulty! >= 4);
  for (const a of heals)
    for (const b of heals)
      assert(a.difficulty! <= b.difficulty! || a.fight!.power > b.fight!.power, `${family}/${a.id}`);
  for (const skill of ["cooking", "medicine", "smithing", "woodworking", "tinkering", "leatherworking", "tailoring"])
    assert(skills.has(skill), `${family}: no ${skill} recipe`);
  for (let level = 1; level <= 10; level++) assert(levels.has(level), `${family}: missing difficulty ${level}`);
  // every crafting skill has a legendary level-10 recipe from the legendary finds, and work hard enough (8) to be
  // learned from on the way to it
  for (const skill of ["cooking", "medicine", "smithing", "woodworking", "tinkering", "leatherworking", "tailoring"]) {
    const legend = recipes.filter((r) => r.skill === skill && r.legendary);
    assert.equal(legend.length, 1, `${family}: one legendary ${skill} recipe`);
    assert(legend[0]!.difficulty === 10 && legend[0]!.source === "ruin", `${family}: legendary ${skill}`);
    assert(
      legend[0]!.inputs.some((i) => legends.has(i.item)),
      `${family}: legendary ${skill} needs a legendary find`,
    );
    assert(
      recipes.some((r) => r.skill === skill && !r.legendary && r.difficulty! >= 8),
      `${family}: ${skill} has no level-8 work before the legendary one`,
    );
  }
  assert(easy > recipes.length / 2);
  assert(enchanted === (["fantasy", "wuxia"].includes(family) ? 6 : 0));
  assert(newFight >= 3 && newFight <= 7, `${family}: expected a few new combat consumables`);
  assert(
    Math.abs(sources.known - 20) <= 2 && Math.abs(sources.town - 17) <= 2 && Math.abs(sources.ruin - 19) <= 2,
    `${family}: source balance`,
  );
  familyIds.set(family, ids);
  console.info(`${family}: ${recipes.length} recipes passed`);
}

for (const [family, ids] of familyIds) {
  for (const [other, otherIds] of familyIds) {
    if (family >= other) continue;
    // the company's animal recipes are the same in every setting that keeps the animals; the rest are each setting's own
    const shared = [...ids].filter((id) => otherIds.has(id) && !WORLD_ANIMAL_RECIPES.has(id));
    assert(shared.length <= 12, `${family}/${other}: share ${shared.length} ids (maximum 12): ${shared.join(", ")}`);
  }
}
console.info("All 15 family pairs share at most 12 ids");

// A new party sets out with the setting's staple food, never with a cook's fine meals.
for (const kit of WORLD_STARTER_KITS) {
  const game = { kit } as unknown as GameWorld;
  const provisions = worldSupplies(game).find((supply) => supply.id === "provisions")!;
  assert(provisions.stock && !worldMeals(game).fine.includes(provisions.stock), kit.id);
}

// A fight's ration (Hard-tack, a Ration Bar) is food too, eaten before a fine meal (Sonnet company playtest,
// 2026-12-23: out of provisions with a Hard-tack in the bag).
for (const kit of WORLD_STARTER_KITS) {
  const game = { kit } as unknown as GameWorld;
  const names = worldSupplies(game).find((supply) => supply.id === "provisions")!.names;
  assert(names.includes("Hard-tack") && names.includes("Ration Bar"), kit.id);
  for (const fine of worldMeals(game).fine) assert(names.indexOf("Hard-tack") < names.indexOf(fine), kit.id);
}
