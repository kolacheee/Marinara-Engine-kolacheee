/**
 * The board's target forecast in a Classic Marinara fight (fork, Codex play 9: a Power Strike listed at 12-15
 * damage forecast "2 at 66%" and hit for 12): the director sends each party unit's basic-attack odds and each
 * damage skill's odds per foe, from the same numbers the hit is rolled with.
 */
import assert from "node:assert/strict";
import { mirrorMarinaraUnits } from "../../../packages/server/src/services/game/marinara-director.service.js";
import {
  awardMarinaraXp,
  createMarinaraProgression,
  marinaraRandom,
} from "../../../packages/shared/src/features/marinara-classes.js";
import {
  buildMarinaraEnemy,
  buildMarinaraPartyFighter,
  marinaraBasicAttack,
  marinaraHitNumbers,
} from "../../../packages/shared/src/features/marinara-combat.js";
import type { Combatant } from "../../../packages/shared/src/types/game.js";

let progression = createMarinaraProgression({ seed: "odds:blade", primary: "blade", temperament: "reckless" });
progression = awardMarinaraXp(progression, 400, marinaraRandom("odds:blade:xp")).progression;
const blade = buildMarinaraPartyFighter({ id: "blade", name: "Blade", progression });
const foe = buildMarinaraEnemy({ id: "foe", name: "Foe", archetype: "guard", level: 3, tier: "standard" });
const state = { fighters: [blade, foe] } as never;
const units = [
  {
    id: "blade",
    name: "Blade",
    side: "player",
    hp: 1,
    maxHp: 1,
    attack: 1,
    defense: 1,
    speed: 1,
    level: 1,
    skills: [],
  },
  { id: "foe", name: "Foe", side: "enemy", hp: 1, maxHp: 1, attack: 1, defense: 1, speed: 1, level: 1, skills: [] },
] as unknown as Combatant[];
mirrorMarinaraUnits(state, units, true);
const odds = units[0]!.marinaraAttackOdds?.foe;
assert.ok(odds, "the party unit carries its attack odds against the foe");
const rolled = marinaraHitNumbers(blade, foe, marinaraBasicAttack(blade), [blade, foe], true);
assert.equal(odds.damage, Math.max(0, Math.round(rolled.damage)), "the attack forecast is the rolled damage");
assert.equal(odds.hitChance, Math.round(rolled.hitChance));
assert.equal(units[1]!.marinaraAttackOdds, undefined, "a foe carries none");
const damaging = (units[0]!.skills ?? []).filter((skill) => skill.estimate?.kind === "damage");
assert.ok(damaging.length > 0, "the blade has a damage skill");
for (const skill of damaging) assert.ok(skill.estimate!.odds?.foe, `${skill.name} carries odds against the foe`);
console.log("marinara-forecast-odds: the board's forecast reads the director's own numbers");
