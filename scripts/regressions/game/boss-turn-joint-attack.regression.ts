/**
 * Bosses that change partway and joint attacks between those who are close (the owner, 2026-12-25): a boss below half
 * its HP shakes off what ails it and fights another way, once; two who are close strike one foe together, once a fight.
 */
import assert from "node:assert/strict";
import {
  createMarinaraDirectorState,
  marinaraAiAction,
  marinaraCombatant,
  marinaraFighter,
  marinaraCombatSkills,
  nextMarinaraTurn,
  performMarinaraAction,
} from "../../../packages/server/src/services/game/marinara-director.service.js";
import { gameBondKey, gameBondsJoint } from "../../../packages/shared/src/features/game-bonds.js";
import {
  awardMarinaraXp,
  createMarinaraProgression,
  marinaraRandom,
  type MarinaraArchetype,
} from "../../../packages/shared/src/features/marinara-classes.js";
import {
  buildMarinaraEnemy,
  buildMarinaraPartyFighter,
  marinaraJoinHands,
  marinaraJointPartner,
  type MarinaraFighter,
} from "../../../packages/shared/src/features/marinara-combat.js";
import type { Combatant } from "../../../packages/shared/src/types/game.js";

const member = (id: string, primary: MarinaraArchetype, xp = 4000) =>
  buildMarinaraPartyFighter({
    id,
    name: id,
    progression: awardMarinaraXp(
      createMarinaraProgression({ seed: `boss:${id}`, primary, temperament: "reckless" }),
      xp,
      marinaraRandom(`boss:${id}:xp`),
    ).progression,
  });
const boss = (archetype: MarinaraArchetype, level = 8) =>
  buildMarinaraEnemy({ id: "boss", name: "Boss", archetype, level, tier: "boss" });
const lines: string[] = [];
const log = (text: string) => void lines.push(text);

// Each kind turns its own way, once, and shakes off what ails it.
for (const [archetype, turn] of [
  ["blade", "quickens"],
  ["guard", "sheds"],
  ["channeler", "gathers"],
  ["marksman", "gathers"],
  ["mender", "shields"],
] as const) {
  const state = createMarinaraDirectorState([member("Ann", "blade"), boss(archetype)], 7);
  const foe = marinaraFighter(state, "boss")!;
  const speed = foe.stats.speed;
  foe.hp = Math.floor(foe.maxHp / 2) + 1;
  foe.statuses = [{ status: "wound", turns: 3 }];
  for (let tries = 0; tries < 40 && !foe.bossTurn; tries++)
    performMarinaraAction(state, "Ann", { type: "attack", targetId: "boss" }, tries, false, log);
  assert.equal(foe.bossTurn, turn, `${archetype} turns`);
  assert.equal(foe.enraged, true);
  assert.equal(foe.statuses.length, 0, "it shakes off what ails it");
  if (turn === "quickens" || turn === "sheds") assert.ok(foe.stats.speed > speed);
  if (turn === "shields") assert.ok(foe.shield > 0);
  if (turn === "gathers")
    assert.ok(foe.enemySkills?.includes(archetype === "marksman" ? "barrage" : "cataclysm"), "a great blow to ready");
}
assert.ok(lines.some((line) => /changes how they fight/u.test(line)));
// An elite does none of it.
{
  const elite = buildMarinaraEnemy({ id: "boss", name: "Elite", archetype: "blade", level: 8, tier: "elite" });
  const state = createMarinaraDirectorState([member("Ann", "blade"), elite], 7);
  marinaraFighter(state, "boss")!.hp = 5;
  performMarinaraAction(state, "Ann", { type: "attack", targetId: "boss" }, 1, false, log);
  assert.equal(marinaraFighter(state, "boss")!.bossTurn, undefined);
}

// Who is close enough.
assert.deepEqual(
  gameBondsJoint({ [gameBondKey("Ann", "Bo")]: { value: 40 }, [gameBondKey("Ann", "Cy")]: { value: 20 } }, [
    "Ann",
    "Bo",
    "Cy",
  ]).map((pair) => [pair.a, pair.b]),
  [["Ann", "Bo"]],
);

// A joint attack: both strike, and neither can again.
{
  const [ann, bo, cy] = [member("Ann", "blade"), member("Bo", "marksman"), member("Cy", "mender")];
  marinaraJoinHands(ann, bo);
  marinaraJoinHands(ann, cy);
  assert.match(ann.skills.find((skill) => skill.id === "joint-attack")!.summary, /with Bo or Cy/u);
  const state = createMarinaraDirectorState([ann, bo, cy, boss("guard", 12)], 3);
  const shown = marinaraCombatSkills(marinaraFighter(state, "Ann")!, state.fighters).find(
    (skill) => skill.id === "joint-attack",
  )!;
  assert.equal(shown.unavailable, undefined);
  lines.length = 0;
  performMarinaraAction(state, "Ann", { type: "skill", skillId: "joint-attack", targetId: "boss" }, 5, false, log);
  assert.equal(lines[0], "Ann and Bo strike together.");
  assert.ok(
    lines.some((line) => /^Ann (hits|misses) Boss/u.test(line)) &&
      lines.some((line) => /^Bo (hits|misses) Boss/u.test(line)),
  );
  assert.equal(marinaraJointPartner(marinaraFighter(state, "Cy")!, state.fighters), undefined, "Ann has had hers");
  const after = (id: string) =>
    marinaraCombatSkills(marinaraFighter(state, id)!, state.fighters).find((skill) => skill.id === "joint-attack")!
      .unavailable;
  assert.equal(after("Ann"), "used");
  assert.equal(after("Bo"), "used");
  assert.equal(after("Cy"), "friend");
}

// Whole fights by the AI: they end, a readied great blow goes off, and friends use what they have.
const tactics = { role: "attacker", adjective: "bold", proficiency: "trained" } as never;
function fight(archetype: MarinaraArchetype, seed: number, close: boolean) {
  const party = [member("Ann", "blade"), member("Bo", "marksman"), member("Cy", "mender"), member("Di", "guard")];
  if (close) marinaraJoinHands(party[0]!, party[1]!);
  const state = createMarinaraDirectorState([...party, boss(archetype, 23)], seed);
  const said: string[] = [];
  let round = 0;
  for (let step = 0; step < 600; step++) {
    const turn = nextMarinaraTurn(state, seed, false, (text) => void said.push(text));
    round = turn.round;
    const actor: MarinaraFighter | undefined = turn.actor;
    if (!actor) break;
    const unit = { ...marinaraCombatant(actor), tactics } as Combatant;
    const action = marinaraAiAction(state, unit, round, "normal", false);
    performMarinaraAction(state, actor.id, action, seed, false, (text) => void said.push(text));
  }
  return { won: !state.fighters.some((one) => one.side === "enemy" && one.hp > 0), round, said: said.join("\n") };
}
let joint = 0;
let great = 0;
for (const archetype of ["blade", "guard", "channeler", "mender"] as const) {
  const runs = Array.from({ length: 3 }, (_, seed) => fight(archetype, seed + 1, true));
  for (const run of runs) {
    assert.ok(run.round < 60, `${archetype} fight ends (round ${run.round})`);
    if (run.said.includes("strike together")) joint++;
    if (run.said.includes("with Cataclysm")) great++;
  }
  console.log(
    `${archetype} boss: won ${runs.filter((run) => run.won).length} of 3, rounds ${runs.map((run) => run.round).join(" ")}`,
  );
}
assert.ok(joint >= 10, `friends strike together (${joint} of 12)`);
assert.ok(great >= 1, `the great blow goes off (${great})`);
console.log(`boss-turn-joint-attack: bosses turn, friends strike together (${joint}), great blows (${great})`);
