// In a fight the Game Master tells, the Engine's tactics list what each foe the story named would likely do next.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  defaultRulesetSheetBuild,
  parseRulesetDefinition,
  toldFoeCreature,
  toldFoeStandIns,
  worldWildCreatures,
  type RulesetCatalogEntriesById,
} from "../../../packages/shared/src/index.js";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "narrated-foes-"));
process.env.FILE_STORAGE_DIR = join(process.env.DATA_DIR, "storage");
const { narratedCompanionsText, narratedFightNow, narratedFoesLikely, narratedFoesPromptText, narratedHarmText } =
  await import("../../../packages/server/src/services/game/narrated-foes.service.js");

// The fight that is on, from the replies: its foes as last written, how hurt they are, and none once it is over.
const start = "They charge. [foes: 3 raiders; Vance the Red] [state: combat]";
assert.equal(narratedFightNow(["A calm road. [state: exploration]"]), null);
assert.equal(narratedFightNow(["Steel rings. [state: combat]"]), null, "a fight whose foes nobody named is left be");
const on = narratedFightNow([
  start,
  "One falls. [foes: 2 raiders (hurt); Vance the Red (badly hurt)]",
  "They circle.",
])!;
assert.deepEqual(
  on.foes.map(({ name, count, left }) => [name, count, left]),
  [
    ["raiders", 2, 0.6],
    ["Vance the Red", undefined, 0.25],
  ],
);
assert.equal(on.round, 3);
assert.equal(narratedFightNow([start, "They run. [state: exploration]", "Quiet."]), null);

// Who a name means: no dragon for a red-haired man, and nobody at all for a beast the ruleset does not have.
const kinds = [
  { label: "Young red dragon", type: "dragon" },
  { label: "Street thug", type: "person" },
];
assert.equal(toldFoeCreature("Vance the Red", kinds), undefined);
assert.deepEqual(toldFoeStandIns("Vance the Red", kinds), [kinds[1]]);
assert.deepEqual(toldFoeStandIns("a wolf", kinds), []);
// A Guardian Naga guards nothing of the kind, and a person told by their work alone is a person.
const guards = [
  { label: "Guardian Naga", type: "monstrosity" },
  { label: "Hunter Shark", type: "beast" },
  { label: "Guard", type: "humanoid" },
];
for (const name of ["Serrik Vane", "knife-man", "two gatekeepers", "Red Sash crossbowmen"])
  assert.deepEqual(toldFoeStandIns(name, guards), [guards[2]], name);
assert.equal(toldFoeCreature("the town guard", guards), guards[2]);

const parsed = parseRulesetDefinition(
  JSON.parse(readFileSync(new URL("../../../docs/development/ruleset-5e-2014.example.json", import.meta.url), "utf8")),
);
assert.ok(parsed.ok);
const { definition } = parsed;
const bestiary: RulesetCatalogEntriesById = {};
for (const catalog of definition.catalogs ?? [])
  if (catalog.holds === "creatures")
    bestiary[catalog.id] = (catalog as unknown as { entries: RulesetCatalogEntriesById[string] }).entries;
const creatures = worldWildCreatures(bestiary, true);
const [first, second] = creatures;
const build = defaultRulesetSheetBuild(definition);
const party = {
  definition,
  cards: ["Ada", "Bo"].map((name) => ({ name, build })),
  rawCards: ["Ada", "Bo"].map((name) => ({ name, rulesetSheet: { v: definition.sheet.version, build } })),
  playerName: "Ada",
  live: null,
  partyCatalogs: {},
  bestiary,
  creatures,
  difficulty: "normal",
};
const fight = narratedFightNow([`[foes: ${first!.label}; 2 ${second!.label} (hurt)] [state: combat]`])!;
const likely = narratedFoesLikely(fight, party);
assert.equal(likely.length, 2, "every foe is weighed, not only the one whose turn it is");
for (const foe of likely) {
  assert.ok(foe.moves.length >= 1 && foe.moves.length <= 3);
  assert.match(foe.moves[0]!, /at (?:Ada|Bo)/u);
  // the dice of the move are thrown for the Game Master, one by one for several of a kind
  assert.match(foe.moves[0]!, /\[dice thrown: .*(?:hurt|missed|did not hurt) /u);
}
assert.deepEqual(narratedFoesLikely(fight, party), likely, "asked again, it says the same");
const text = narratedFoesPromptText(likely);
assert.match(text, /LIKELY TO DO NEXT/u);
assert.match(text, /- each of the 2 /u);
assert.equal(narratedFoesPromptText([]), "");
assert.match(narratedHarmText(definition), /op="damage" pool="Hit points" amount="N" from="Enemy: Attack"/iu);
{
  const cards = ["Ada", "Bo"].map((name) => ({ name })) as never;
  assert.match(narratedCompanionsText({ cards, playerName: "Ada" }), /COMPANIONS\. Bo fights beside/u);
  assert.equal(narratedCompanionsText({ cards: [{ name: "Ada" }] as never, playerName: "Ada" }), "");
}
console.log("narrated-foes ok");
process.exit(0);
