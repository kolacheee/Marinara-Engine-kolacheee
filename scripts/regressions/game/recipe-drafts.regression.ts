import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GAME_LIFE_SKILLS } from "../../../packages/shared/src/features/game-life-skills.ts";
import type { CombatItemEffect } from "../../../packages/shared/src/types/combat-encounter.js";

const base = new URL("../../../packages/shared/src/features/world/", import.meta.url);
// These private tables contain only object/array/string literals. Fail if their format changes.
const source = readFileSync(new URL("gather.ts", base), "utf8");
function table(name: string): Record<string, Record<string, string | string[]>> {
  const body = source.match(new RegExp(`const ${name}[^=]*= (\\{[\\s\\S]*?\\n\\});`))?.[1];
  assert(body, `Missing ${name}`);
  return JSON.parse(body.replace(/(\w+):/g, '\"$1\":').replace(/,\s*([}\]])/g, "$1"));
}
const yields = table("YIELDS"),
  outputs = table("OUTPUTS");
const stations = ["camp", "town", "forge", "workbench", "still", "loom", "stove", "enchanting"];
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
]);
const first = ["remedy", "tonic", "torch", "cook", "ingot", "planks", "kit"];
const text = (v: unknown) => typeof v === "string" && v.trim() === v && v.length > 0 && !v.includes("\n");
const count = (v: unknown) => Number.isSafeInteger(v) && Number(v) > 0;
const familyIds = new Map<string, Set<string>>();
for (const family of ["fantasy", "wuxia", "modern", "jazz_age", "wasteland", "scifi"]) {
  const recipes = JSON.parse(readFileSync(new URL(`recipe-drafts/${family}.json`, base), "utf8"));
  assert(Array.isArray(recipes) && recipes.length >= 35 && recipes.length <= 45);
  const available = new Set(Object.values(yields[family]!).flat());
  const rare = new Set(Object.values(yields[family]!).map((pair) => pair[1]));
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
    assert(r && typeof r === "object" && !Array.isArray(r), label);
    assert(
      Object.keys(r).every((key) =>
        [
          "id",
          "name",
          "station",
          "skill",
          "difficulty",
          "inputs",
          "output",
          "minutes",
          "graded",
          "fight",
          "tool",
          "source",
          "note",
        ].includes(key),
      ),
      label,
    );
    assert(text(r.id) && /^[a-z][a-z0-9-]*$/.test(r.id) && !ids.has(r.id), label);
    ids.add(r.id);
    assert(text(r.name) && stations.includes(r.station) && GAME_LIFE_SKILLS.includes(r.skill), label);
    assert(["cooking", "medicine", "smithing", "woodworking", "tinkering", "enchanting"].includes(r.skill), label);
    assert(Number.isInteger(r.difficulty) && r.difficulty >= 1 && r.difficulty <= 10, label);
    assert(Number.isInteger(r.minutes) && r.minutes >= 20 && r.minutes <= 240, label);
    assert(["known", "town", "ruin"].includes(r.source) && (r.difficulty <= 3 || r.source !== "known"), label);
    sources[r.source as keyof typeof sources]++;
    assert(r.difficulty < 8 || r.source === "ruin", `${label}: hardest recipes belong in ruins`);
    assert(r.graded === undefined || r.graded === true, label);
    assert(
      !r.graded ||
        (!materialIds.has(r.id) &&
          !/\b(ingot|planks|slats|lumber|boards|panels|thread|cord|cloth|spool)\b/i.test(r.output.item)),
      label,
    );
    for (const key of ["tool", "note"]) assert(r[key] === undefined || text(r[key]), label);
    assert(Array.isArray(r.inputs) && r.inputs.length > 0, label);
    for (const item of [...r.inputs, r.output])
      assert(item && Object.keys(item).sort().join() === "count,item" && text(item.item) && count(item.count), label);
    assert(new Set(r.inputs.map((i: { item: string }) => i.item)).size === r.inputs.length, label);
    // Unique producers plus strict earlier availability prove the dependency graph is acyclic.
    for (const input of r.inputs) assert(available.has(input.item), `${label}: unavailable ${input.item}`);
    assert(!available.has(r.output.item), `${label}: duplicate output`);
    if (r.skill === "enchanting" || r.station === "enchanting") {
      assert(["fantasy", "wuxia"].includes(family) && r.skill === "enchanting" && r.station === "enchanting", label);
      assert(
        r.inputs.some((i: { item: string }) => rare.has(i.item)) &&
          r.inputs.some((i: { item: string }) => made.has(i.item)),
        label,
      );
      enchanted++;
    }
    if (r.fight) {
      assert(
        Object.keys(r.fight).every((k) => ["type", "target", "power", "element"].includes(k)),
        label,
      );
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
        assert(r.fight.power >= 0.1 && r.fight.power <= 0.4, `${label}: new combat power`);
        newFight++;
      }
      assert(r.fight.element === undefined || text(r.fight.element), label);
    }
    if (index < 7)
      assert(r.id === first[index] && r.name === outputs[family]![r.id] && r.output.item === r.name, label);
    available.add(r.output.item);
    made.add(r.output.item);
    skills.add(r.skill);
    levels.add(r.difficulty);
    if (r.difficulty <= 6) easy++;
  }
  for (const skill of ["cooking", "medicine", "smithing", "woodworking", "tinkering"]) assert(skills.has(skill));
  for (let level = 1; level <= 10; level++) assert(levels.has(level), `${family}: missing difficulty ${level}`);
  assert(easy > recipes.length / 2);
  assert(enchanted === (["fantasy", "wuxia"].includes(family) ? 5 : 0));
  assert(newFight >= 3 && newFight <= 6, `${family}: expected a few new combat consumables`);
  assert(
    Math.abs(sources.known - 15) <= 2 && Math.abs(sources.town - 15) <= 2 && Math.abs(sources.ruin - 10) <= 2,
    `${family}: source balance`,
  );
  familyIds.set(family, ids);
  console.info(`${family}: ${recipes.length} recipes passed`);
}

for (const [family, ids] of familyIds) {
  for (const [other, otherIds] of familyIds) {
    if (family >= other) continue;
    const shared = [...ids].filter((id) => otherIds.has(id));
    assert(shared.length <= 12, `${family}/${other}: share ${shared.length} ids (maximum 12): ${shared.join(", ")}`);
  }
}
console.info("All 15 family pairs share at most 12 ids");
