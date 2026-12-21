/**
 * A Game Master brief whose features overlap with different terrain (two patches on one side)
 * used to make the tactical engine throw, so the fight's board never came (fork playtest 8,
 * "Battlefield features overlap with different terrain"). The engine now keeps the features
 * that can stand together, the first said first.
 */
import assert from "node:assert/strict";
import {
  generateTacticalBattlefield,
  generateTacticalBattlefieldKeeping,
} from "../../../packages/shared/src/features/tactical-combat/grid-gen.js";
import { deterministicRng } from "../../../packages/shared/src/features/tactical-combat/rng.js";

const brief = {
  features: [
    { terrain: "ruin", placement: "north", shape: "patch" },
    { terrain: "wall", placement: "north", shape: "patch" },
    { terrain: "forest", placement: "south", shape: "patch" },
  ],
};
const strict = generateTacticalBattlefield(6, deterministicRng(7, 0), "wasteland", brief);
assert.equal(strict.ok, false, "the strict generator still refuses the clash");
const kept = generateTacticalBattlefieldKeeping(6, () => deterministicRng(7, 0), "wasteland", brief);
assert.ok(kept.ok, "the keeping generator makes a board");
assert.deepEqual(
  kept.dropped?.map((feature) => feature.terrain),
  ["wall"],
  "only the clashing later feature is left out",
);
const fine = generateTacticalBattlefieldKeeping(6, () => deterministicRng(7, 0), "wasteland", {
  features: [brief.features[0]!],
});
assert.ok(fine.ok && !fine.dropped, "a brief that stands is generated as asked");
console.log("tactical-overlap-keep: a clashing feature is left out, the board is made");
