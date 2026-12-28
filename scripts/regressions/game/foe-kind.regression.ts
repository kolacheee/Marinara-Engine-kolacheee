// The Game Master marks each foe a person or a creature when it sets up a fight (Codex playtests kept finding foe
// names the board's word lists missed: "Foreman Gutch", "The Landlord"). The setup asks for it, the blueprint keeps
// it, and it reaches the board's units, where it decides how the foe is drawn.
import assert from "node:assert/strict";
import { createTacticalCombat, type Combatant } from "../../../packages/shared/src/index.js";

const { encounterBlueprintSchema } =
  await import("../../../packages/server/src/services/game/combat-encounter-blueprint.js");
const { buildInitPrompt } = await import("../../../packages/server/src/services/game/combat-encounter-prompts.js");

const prompt = buildInitPrompt("Ada", "", "", [], "", "", true, undefined, null, { guess: true, ruleset: [] })
  .map((message) => message.content)
  .join("\n");
assert.match(prompt, /"is": "person\|creature"/);
assert.match(prompt, /- is: always, for every enemy: "person" for a human/);

const blueprint = encounterBlueprintSchema.parse({
  party: [{ name: "Ada", hp: 10, maxHp: 10 }],
  enemies: [
    { name: "Foreman Gutch", hp: 10, maxHp: 10, is: "person" },
    { name: "The Landlord", hp: 10, maxHp: 10, is: "creature" },
    { name: "Shade", hp: 10, maxHp: 10, is: "ghostly" },
  ],
  environment: "a yard",
});
assert.deepEqual(
  blueprint.enemies.map((enemy: { is?: string }) => enemy.is),
  ["person", "creature", undefined],
  "a mark it can't read is left out, never the foe",
);

const fighter = (id: string, side: "player" | "enemy", foeKind?: "person" | "creature"): Combatant => ({
  id,
  name: id,
  hp: 10,
  maxHp: 10,
  attack: 5,
  defense: 3,
  speed: 5,
  level: 1,
  side,
  ...(foeKind ? { foeKind } : {}),
});
const state = createTacticalCombat(
  [fighter("ada", "player")],
  [fighter("gutch", "enemy", "person"), fighter("landlord", "enemy", "creature"), fighter("rat", "enemy")],
  { seed: 3, difficulty: "normal" },
);
assert.deepEqual(Object.fromEntries(state.units.map((unit) => [unit.id, unit.foeKind ?? null])), {
  ada: null,
  gutch: "person",
  landlord: "creature",
  rat: null,
});
// a "ghoul" told as a man is a living servant, whichever page of the bestiary is nearest; one told as a creature is a corpse
{
  const { rolesFor } = await import("../../../packages/client/src/lib/board3d/casting.js");
  const drawn = (said: string) =>
    rolesFor({ id: "f1", name: "Pistol ghoul", creature: "ghoul", kit: "modern_day", pictureless: true, said }) as {
      race?: string;
    };
  assert.equal(drawn("thin twitchy man, 20s, work jacket, pistol").race, undefined);
  assert.equal(drawn("creature on all fours, grey-green drowned skin").race, "revenant");
  assert.equal(drawn("rotting man in rags").race, "revenant");
}
console.log("foe-kind: ok");
