// The account of a fight the story after it is written from: what happened, a line a round, and who never had a turn.
import assert from "node:assert/strict";
import { rulesetFightTold, rulesetNeverActed } from "../../../../packages/shared/src/index.js";

const names: Record<string, string> = {
  rowan: "Rowan",
  elin: "Elin",
  leader: "Hobgoblin leader",
  archer: "Goblin archer",
};
const nameOf = (id: string) => names[id];
const damage = (sourceId: string, targetId: string, label: string, dealt: number) => ({
  type: "damage",
  sourceId,
  targetId,
  label,
  dealt,
});
const events = [
  { type: "round", round: 1 },
  { type: "turn", actorId: "elin", round: 1 },
  { type: "attack", actorId: "elin", targetId: "archer", label: "Longbow", outcome: "critical" },
  damage("elin", "archer", "Longbow", 10),
  damage("elin", "archer", "Longbow", 5),
  { type: "defeated", actorId: "archer" },
  { type: "turn", actorId: "rowan", round: 1 },
  { type: "attack", actorId: "rowan", targetId: "leader", label: "Longsword", outcome: "miss" },
  { type: "round", round: 2 },
  damage("rowan", "leader", "Longsword", 9),
  { type: "defeated", actorId: "leader" },
];
assert.deepEqual(rulesetFightTold(events, nameOf), [
  "Round 1: Elin hurt Goblin archer with Longbow (15, a critical hit); Goblin archer was out of the fight; Rowan missed Hobgoblin leader with Longsword.",
  "Round 2: Rowan hurt Hobgoblin leader with Longsword (9); Hobgoblin leader was out of the fight.",
]);
assert.deepEqual(
  rulesetFightTold(
    [
      { type: "morale", actorId: "leader", trigger: "half-down", outcome: "flee" },
      damage("elin", "leader", "Longbow", 8),
      { type: "morale", actorId: "archer", trigger: "half-down", outcome: "held" },
    ],
    nameOf,
  ),
  ["Round 1: Hobgoblin leader lost heart and ran; Elin hurt Hobgoblin leader with Longbow (8)."],
);
assert.deepEqual(rulesetNeverActed(events, ["leader", "archer", "elin"]), ["leader", "archer"]);
assert.deepEqual(rulesetFightTold([{ type: "round", round: 1 }], nameOf), []);
const long = Array.from({ length: 20 }, (_, at) => [
  { type: "round", round: at + 1 },
  ...Array.from({ length: 30 }, (_, n) => damage("rowan", n % 2 ? "leader" : "archer", "Longsword", 1)),
]).flat();
const told = rulesetFightTold(long, nameOf);
assert.equal(told.length, 7, "the end of a long fight, and a line for what came before");
assert.match(told[0]!, /^Rounds 1 to 14, in short: Rowan hurt Goblin archer 210 times \(210 in all\); Rowan hurt /u);
assert.ok(told.every((line) => line.length < 450));
assert.match(told.at(-1)!, /^Round 20: … Rowan hurt /u);
const shifted = [
  { type: "condition", targetId: "elin", condition: "war_form", active: true, reason: "applied" },
  { type: "condition", targetId: "elin", condition: "war_form", active: false, reason: "expired" },
];
assert.deepEqual(rulesetFightTold(shifted, nameOf), [], "without its words a condition goes untold");
assert.deepEqual(
  rulesetFightTold(shifted, nameOf, () => "In war form"),
  ["Round 1: Elin is now: In war form."],
);
assert.deepEqual(
  rulesetFightTold(
    [{ type: "symbol-spend", label: "It costs strength" }, damage("rowan", "archer", "It costs strength", 1)],
    nameOf,
  ),
  ["Round 1: Goblin archer took 1 from It costs strength."],
);
console.log("Fight account regressions passed.");
