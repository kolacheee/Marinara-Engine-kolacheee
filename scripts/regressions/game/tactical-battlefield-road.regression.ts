// A fight on a road: the way runs open from one side to the other, whatever the seed, and only what the brief names
// stands on it.
import assert from "node:assert/strict";
import {
  deterministicRng,
  generateTacticalBattlefield,
  validateTacticalBattlefieldBrief,
} from "../../../packages/shared/src/index.js";

for (const environment of [undefined, "forest", "plains", "city", "desert"] as const)
  for (let seed = 1; seed <= 30; seed++) {
    const made = generateTacticalBattlefield(8, deterministicRng(seed, 0), environment, { road: true, outline: "box" });
    assert.ok(made.ok);
    const { grid } = made;
    assert.ok(grid.road && grid.road.rows >= 2);
    for (let y = grid.road.y; y < grid.road.y + grid.road.rows; y++)
      assert.ok(
        grid.tiles[y]!.every((terrain) => terrain === "plains"),
        `${environment} ${seed}: open from side to side`,
      );
    assert.ok(!grid.tiles.flat().includes("wall"), "a hedge beside it can be seen over");
  }

// What the brief puts across it stands: a barricade.
const blocked = generateTacticalBattlefield(8, deterministicRng(3, 0), "plains", {
  road: true,
  features: [{ terrain: "ruin", placement: "center", shape: "patch" }],
});
assert.ok(blocked.ok && blocked.grid.tiles[blocked.grid.road!.y + 1]!.includes("ruin"));

// Without one, a board is as it always was.
const plain = generateTacticalBattlefield(8, deterministicRng(3, 0), "plains", { road: false });
assert.ok(plain.ok && !plain.grid.road);
assert.deepEqual(
  plain.grid,
  (generateTacticalBattlefield(8, deterministicRng(3, 0), "plains", {}) as typeof plain).grid,
);
assert.equal(validateTacticalBattlefieldBrief({ road: "yes" }).ok, false);

console.log("tactical battlefield road: ok");
