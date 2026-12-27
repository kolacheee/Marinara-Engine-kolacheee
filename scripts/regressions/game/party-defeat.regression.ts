// What a lost fight leads to: a fate that fits who won, another one each time, told to the Game Master alone.
import assert from "node:assert/strict";
import {
  PARTY_DEFEAT_FATES,
  createMarinaraProgression,
  lostFightsIn,
  partyDefeatLine,
  partyHeldBy,
  partyVictor,
  stripGameRewardPromptLine,
} from "../../../packages/shared/src/index.js";
import { wakenMarinaraParty } from "../../../packages/server/src/services/game/marinara-fight-start.service.js";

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
// what the board was made from is the Game Master's too
assert.equal(
  stripGameRewardPromptLine(
    "OUTCOME: VICTORY\nBattlefield: Seed: 12\nEnvironment: forest\nBoard size: small\nAccepted features: none\nResolved terrain: grass 90, wood 12\nLoot: a coin",
  ),
  "OUTCOME: VICTORY\nLoot: a coin",
);
assert.equal(stripGameRewardPromptLine(recap), "OUTCOME: DEFEAT (after 3 rounds)\nParty: Lin (0/30 HP)");
// What a ruleset fight's recap asks of the Game Master is not the player's to read either.
assert.equal(
  stripGameRewardPromptLine(
    [
      "Party on Ember Roads rules: Juno: 8/8 Grit",
      "Taken down by: Ash-hound by Juno",
      "Sheets: the Ember Roads sheets were kept up to date. Do not change those numbers again.",
      "Still affected: Juno (Prone). These stay until you take them off. Decide whether the fiction ends one.",
    ].join("\n"),
  ),
  "Party on Ember Roads rules: Juno: 8/8 Grit\nTaken down by: Ash-hound by Juno\nStill affected: Juno (Prone).",
);
assert.equal(lostFightsIn([recap, "OUTCOME: VICTORY (after 1 round)", `*Beaten.*\n\n[combat_result]\n${recap}`]), 2);

// Tied up is tied up for as long as the replies say so, and no longer.
assert.match(raiders[0]!, /\[held: "/u);
assert.equal(partyHeldBy('You wake bound. [world: hours="6"] [held: "the Lantern knights"]'), "the Lantern knights");
assert.equal(partyHeldBy('[held: by="a locked grate"]'), "a locked grate");
assert.equal(partyHeldBy('The cords fall away. [held: "no"]'), undefined);
assert.equal(partyHeldBy("The cords fall away."), undefined);

// Nobody wakes from a lost fight at nothing; who is better off stays as they are.
{
  const card = (name: string, hpLost: number) => ({
    name,
    marinara: createMarinaraProgression({ seed: name, primary: "blade", temperament: "reckless" }),
    marinaraVitals: { hpLost, mpLost: 2 },
  });
  const woken = wakenMarinaraParty([card("Lin", 999), card("Bo", 1)])!;
  const lost = woken.map((each) => (each.marinaraVitals as { hpLost: number }).hpLost);
  assert.ok(lost[0]! > 1 && lost[0]! < 999, "Lin is up again");
  assert.equal(lost[1], 1);
  assert.equal(wakenMarinaraParty([card("Bo", 1)]), null);
}
console.log("party-defeat: ok");

// A game on a ruleset has no [mend:]: a night's care is the ruleset's own rest.
assert.match(partyDefeatLine({ foes: ["Bandit"], before: 0, seed: "x", rest: "long" }), /op="rest" rest="long"/u);
assert.ok(!partyDefeatLine({ foes: ["Bandit"], before: 0, seed: "x", rest: "long" }).includes("[mend:"));

// What only the Game Master is asked about those who stayed out is no line of the player's Log.
assert.equal(
  stripGameRewardPromptLine(
    "Did not take part: Ilse. The story had them near, but they never joined the fight. Say in a few words where they were or went.",
  ),
  "Did not take part: Ilse.",
);
