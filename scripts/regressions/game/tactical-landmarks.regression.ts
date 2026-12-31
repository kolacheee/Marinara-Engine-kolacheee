/**
 * Five of six test fights stood on boards that showed nothing of the described place: no bridge at the bridge, no
 * palisade at the palisade (2026-12-28). A brief can name landmarks now, and a place's own words name them too.
 */
import assert from "node:assert/strict";
import { generateTacticalBattlefieldKeeping } from "../../../packages/shared/src/features/tactical-combat/grid-gen.js";
import {
  TACTICAL_LANDMARKS,
  tacticalLandmarksTold,
  tacticalMarkAt,
} from "../../../packages/shared/src/features/tactical-combat/landmarks.js";
import { deterministicRng } from "../../../packages/shared/src/features/tactical-combat/rng.js";

const board = (brief: object, seed = 7, units = 6) => {
  const made = generateTacticalBattlefieldKeeping(units, () => deterministicRng(seed, 0), "plains", brief);
  assert.ok(made.ok, `a board with ${JSON.stringify(brief)}`);
  return made.grid;
};
/** Whether somebody can walk from the board's west edge to its east edge. */
const crosses = (grid: ReturnType<typeof board>) => {
  const open = (x: number, y: number) =>
    !!grid.tiles[y]?.[x] && !["wall", "mountain", "water"].includes(grid.tiles[y][x]) && !grid.outside?.[y]?.[x];
  const seen = new Set<string>();
  const queue = grid.tiles.flatMap((_row, y) => (open(0, y) ? [[0, y] as const] : []));
  for (const [x, y] of queue) {
    if (x === grid.width - 1) return true;
    for (const [nx, ny] of [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ] as const)
      if (open(nx, ny) && !seen.has(`${nx},${ny}`)) {
        seen.add(`${nx},${ny}`);
        queue.push([nx, ny]);
      }
  }
  return false;
};

for (const landmark of TACTICAL_LANDMARKS)
  for (let seed = 1; seed <= 25; seed++) {
    const grid = board({ landmarks: [landmark], road: true }, seed);
    assert.ok(crosses(grid), `${landmark}, seed ${seed}: both sides can reach each other`);
    if (landmark !== "riverbank")
      assert.ok(Object.keys(grid.marks ?? {}).length > 0, `${landmark}, seed ${seed}: it is on the board`);
  }

const bridge = board({ landmarks: ["bridge"] });
const [x, y] = Object.keys(bridge.marks ?? {})[0]!
  .split(",")
  .map(Number) as [number, number];
assert.equal(tacticalMarkAt(bridge, x, y), "bridge");
assert.ok(
  bridge.tiles.some((row) => row.includes("water")),
  "a bridge spans a river",
);
bridge.tiles[y]![x] = "water";
assert.equal(tacticalMarkAt(bridge, x, y), undefined, "a square whose ground changed is no bridge any more");

assert.deepEqual(tacticalLandmarksTold("Gallows Ford", "a palisade by the old ford"), ["ford", "palisade"]);
assert.deepEqual(tacticalLandmarksTold("A black Ford sedan in a garage"), [], "a car is no river crossing");

process.stdout.write("Tactical landmarks regression passed.\n");
