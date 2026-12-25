/** Injuries that last (the owner, 2026-12-25): one who is down when a fight ends may carry one for weeks; it lowers a
 *  stat, a healer halves what is left, a scar stays; the Game Master gives and mends them with a tag. */
import assert from "node:assert/strict";
import {
  createMarinaraDirectorState,
  marinaraFighter,
} from "../../../packages/server/src/services/game/marinara-director.service.js";
import {
  marinaraFightEnd,
  marinaraFightStart,
} from "../../../packages/server/src/services/game/marinara-fight-start.service.js";
import {
  GAME_HURT_CHANCE,
  gameHurts,
  gameHurtsText,
  gameHurtsTold,
  rollGameHurt,
  withGameHurt,
} from "../../../packages/shared/src/features/game-hurts.js";
import { createMarinaraProgression, marinaraRandom } from "../../../packages/shared/src/features/marinara-classes.js";
import { buildMarinaraEnemy } from "../../../packages/shared/src/features/marinara-combat.js";
import type { Combatant } from "../../../packages/shared/src/types/game.js";

const card = {
  name: "Ann Vale",
  marinara: createMarinaraProgression({ seed: "ann", primary: "blade", temperament: "reckless" }),
};

// The Game Master's tag, told twice, hurts once.
const told = gameHurtsTold(
  [card],
  'She falls. [hurt: who="Ann" part="arm" what="a broken wrist" days="20" scar="a crooked wrist"]',
  10,
)!;
assert.deepEqual(gameHurts(told[0], 10).hurts, [
  { part: "arm", what: "a broken wrist", day: 10, until: 30, scar: "a crooked wrist" },
]);
assert.match(gameHurtsText(told, 12), /Ann Vale: a broken wrist \(arm, 18 more days, nobody has seen to it\)/u);
// Care halves what is left, once.
const cared = gameHurtsTold(told, '[hurt: who="Ann Vale" care="yes"]', 12)!;
assert.equal(gameHurts(cared[0], 12).hurts[0]!.until, 21);
assert.equal(gameHurtsTold(cared, '[hurt: who="Ann Vale" care="yes"]', 12), null);
// Healed, the scar stays; an unknown part or name changes nothing.
assert.deepEqual(gameHurts(cared[0], 21), { hurts: [], scars: ["a crooked wrist"] });
assert.equal(gameHurtsTold([card], '[hurt: who="Bo" part="arm"]', 1), null);
assert.equal(gameHurtsTold([card], '[hurt: who="Ann" part="soul"]', 1), null);
// Two at most.
let many: Record<string, unknown> = card;
for (const part of ["arm", "leg", "head"] as const) many = withGameHurt(many, { part, day: 1, until: 15 }, 1);
assert.deepEqual(
  gameHurts(many, 1).hurts.map((hurt) => hurt.part),
  ["arm", "leg"],
);

// The odds of the roll.
const random = marinaraRandom("hurts");
const rolled = Array.from({ length: 4000 }, () => rollGameHurt("normal", 5, random)).filter((hurt) => hurt !== null);
assert.ok(Math.abs(rolled.length / 4000 - GAME_HURT_CHANCE.normal!) < 0.03);
assert.ok(rolled.every((hurt) => hurt.until - 5 >= 7 && hurt.until - 5 <= 21));

// A fight starts with the lowered stat, and one lost can end with an injury on the card.
const unit = {
  id: "ann",
  name: "Ann Vale",
  side: "player",
  hp: 1,
  maxHp: 1,
  level: 1,
  skills: [],
} as unknown as Combatant;
const start = (each: Record<string, unknown>, day: number) =>
  marinaraFightStart({
    gameId: "g",
    cards: [each],
    party: [unit],
    enemies: [],
    difficulty: "normal",
    storyFight: true,
    day,
  }).fighters[0]!;
const whole = start(card, 10).stats.strength;
assert.equal(start(told[0]!, 10).stats.strength, Math.round(whole * 0.85));
assert.equal(start(told[0]!, 30).stats.strength, whole, "healed");
let hurt = 0;
for (let seed = 1; seed <= 60; seed++) {
  const foe = buildMarinaraEnemy({ id: "foe", name: "Foe", archetype: "blade", level: 1, tier: "standard" });
  const state = createMarinaraDirectorState([start(card, 3), foe], seed);
  marinaraFighter(state, "ann")!.hp = 0;
  const end = marinaraFightEnd({
    state,
    outcome: "defeat",
    cards: [card],
    seed,
    permadeath: false,
    hurts: { day: 3, difficulty: "normal" },
  });
  const now = gameHurts(end.cards![0], 3).hurts;
  assert.equal(end.growth.length, now.length, "the end of the fight says so");
  hurt += now.length;
}
assert.ok(hurt > 6 && hurt < 32, `about three in ten (${hurt} of 60)`);
console.log(`lasting-injuries: ${hurt} of 60 lost fights left one`);
