// A character's card says what their sheet says they are, and a fight in a game without permanent death leaves nobody of
// the party dying, however it ended (Sonnet Old-School playtest, 2026-12-27).
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  defaultRulesetSheetBuild,
  parseRulesetDefinition,
  rulesetCardClass,
  type RulesetEncounterSummary,
} from "../../../packages/shared/src/index.js";
import { rulesetCombatRecapLines } from "../../../packages/client/src/lib/ruleset-combat-bridge.js";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "fight-spares-"));
process.env.FILE_STORAGE_DIR = join(process.env.DATA_DIR, "storage");
const { rulesetFightSpares } =
  await import("../../../packages/server/src/services/game/ruleset-combat-director.service.js");

const parsed = parseRulesetDefinition(
  JSON.parse(readFileSync(new URL("../../../docs/development/ruleset-5e-2014.example.json", import.meta.url), "utf8")),
);
assert.ok(parsed.ok);
const { definition } = parsed;
const build = defaultRulesetSheetBuild(definition);
const sheet = (fields: Record<string, unknown>) => ({
  v: definition.sheet.version,
  build: { ...build, fields: { ...build.fields, ...fields } },
});
const calling = definition.sheet.fields.find((one) => /^class$/iu.test(one.id));
if (calling) assert.deepEqual(rulesetCardClass(definition, sheet({ [calling.id]: "Cleric" })), { class: "Cleric" });
assert.deepEqual(rulesetCardClass(definition, undefined), {}, "with no sheet the card keeps its own");

const fight = (outcome: string | undefined, deadly?: true) =>
  rulesetFightSpares({ outcome, rulesetFight: { deadly } } as never);
assert.deepEqual(
  [fight("flee"), fight("defeat"), fight("victory"), fight(undefined), fight("flee", true)],
  [true, true, true, false, false],
);

const member = { temp: 0, down: false, dying: false, stable: false, conditions: [], maxHealth: 6 };
const lines = (outcome: RulesetEncounterSummary["outcome"]) =>
  rulesetCombatRecapLines(definition, {
    outcome,
    rounds: 2,
    party: [
      { ...member, id: "a", name: "Garrick", health: 3, pools: [{ label: "Rage", value: 2, max: 5 }] },
      { ...member, id: "b", name: "Elowen", health: 1, spared: true },
    ],
    enemies: [],
  } as unknown as RulesetEncounterSummary).join("\n");
assert.match(lines("fled"), /Nobody of the party died\. Elowen went down and may have been left behind/u);
assert.match(lines("victory"), /Elowen went down and came round/u);
assert.match(lines("victory"), /Garrick: 3\/6 [^;]*\(2 of 5 Rage left\)/u, "what is left to spend is told");
assert.match(lines("defeat"), /still has all its items and money/u);
assert.doesNotMatch(lines("victory"), /Belongings/u);
console.log("ruleset-fight-spares ok");
process.exit(0);
