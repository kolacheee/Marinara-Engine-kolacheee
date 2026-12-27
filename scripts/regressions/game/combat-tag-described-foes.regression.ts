/**
 * A foe described in parentheses in a `[combat:]` tag stays one foe (fork, Codex play 12: "Gutter Mutt
 * (minion, level 6)" became two fighters, "Gutter Mutt (minion" and "level 6)"); the level it says is its level.
 */
import assert from "node:assert/strict";
import { parseGmTags } from "../../../packages/shared/src/utils/game-tag-parser.js";

const tags = parseGmTags(
  '[combat: enemies="Gutter Mutt (minion, level 6), Gutter Mutt (minion, level 6), Rat Boss:4"]',
);
const enemies = tags.combatEncounter?.enemies ?? [];
assert.deepEqual(
  enemies.map((enemy) => [enemy.name, enemy.level]),
  [
    ["Gutter Mutt", 6],
    ["Gutter Mutt", 6],
    ["Rat Boss", 4],
  ],
);
const plain = parseGmTags('[combat: enemies="Goblin, Goblin Shaman:3"]').combatEncounter?.enemies ?? [];
assert.deepEqual(
  plain.map((enemy) => [enemy.name, enemy.level]),
  [
    ["Goblin", 3],
    ["Goblin Shaman", 3],
  ],
);
console.log("combat-tag-described-foes: a described foe is one foe at its said level");

// A turn that names whom the party now fights starts the fight, though it forgot to say so; one of a narrated fight, which
// names them in every reply, does not start it over, and a turn that says another state has it.
assert.equal(parseGmTags("They draw steel.\n[foes: 2 riders; Dalen Rusk]").stateChange, "combat");
assert.equal(parseGmTags("They draw steel.\n[foes: 2 riders]", { lastState: true }).stateChange, null);
assert.equal(parseGmTags("They run.\n[foes: none] [state: exploration]").stateChange, "exploration");
assert.equal(parseGmTags("They run.\n[foes: ]").stateChange, null);
