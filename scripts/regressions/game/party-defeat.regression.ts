// What a lost fight leads to: a fate that fits who won, another one each time, told to the Game Master alone.
import assert from "node:assert/strict";
import {
  PARTY_DEFEAT_FATES,
  lostFightsIn,
  partyDefeatLine,
  partyVictor,
  stripGameRewardPromptLine,
} from "../../../packages/shared/src/index.js";

for (const [foes, victor] of [
  [["Wolf", "Old Grey Wolf"], "beast"],
  [["Granary Rat", "Rat Catcher", "Fat Granary Rat"], "beast"],
  [["City Guard", "Watchman"], "law"],
  [["Road Bandit", "Bandit Archer"], "raider"],
  [["Bone Cultist", "Skeleton"], "uncanny"],
  [["Loader Bot", "Security Drone"], "machine"],
  [["Dou Xianming", "Wei Chengye"], "people"],
  [[], "people"],
] as const)
  assert.equal(partyVictor(foes), victor, foes.join(", "));
assert.equal(
  partyVictor(["Marsh Thing"], () => "instinct"),
  "beast",
  "the bestiary's own mind",
);

// Each loss of one game leads somewhere else, until every fate had its turn.
const raiders = [0, 1, 2, 3, 4, 5].map((before) => partyDefeatLine({ foes: ["Bandit"], before, seed: "chat" }));
assert.equal(new Set(raiders).size, PARTY_DEFEAT_FATES.raider.length);
for (const line of raiders) {
  assert.ok(!line.includes("\n"), "one line");
  assert.match(line, /Nobody of the party dies/u);
}
assert.match(partyDefeatLine({ foes: ["Bandit"], before: 0, seed: "x", permadeath: true }), /one companion may die/u);
assert.match(partyDefeatLine({ foes: ["Knight"], before: 0, seed: "x", yielded: true }), /They are prisoners now/u);

const recap = `OUTCOME: DEFEAT (after 3 rounds)\nParty: Lin (0/30 HP)\n${raiders[0]}`;
assert.equal(stripGameRewardPromptLine(recap), "OUTCOME: DEFEAT (after 3 rounds)\nParty: Lin (0/30 HP)");
assert.equal(lostFightsIn([recap, "OUTCOME: VICTORY (after 1 round)", `*Beaten.*\n\n[combat_result]\n${recap}`]), 2);
console.log("party-defeat: ok");
