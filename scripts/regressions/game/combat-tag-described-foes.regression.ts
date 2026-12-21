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
