// The 3D fight board finds the middle of a cell on a square board and on a hex board. The square case once called
// itself, and every square board in the game fell back to the flat one with a stack overflow.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const scene = readFileSync(new URL("../../../packages/client/src/lib/board3d/scene.js", import.meta.url), "utf8");
const line = (start: string) => {
  const found = scene.split("\n").filter((one) => one.trim().startsWith(start));
  assert.equal(found.length, 1, start);
  return found[0]!;
};
const middle = new Function(
  "HX",
  "W",
  "H",
  "R3",
  `${line("const cx =")}\n${line("const hcx =")}\nreturn (c) => [hcx(c), hcy(c)];`,
) as (hexes: boolean, width: number, height: number, row: number) => (cell: { x: number; y: number }) => number[];

const square = middle(false, 4, 2, 0);
assert.deepEqual(square({ x: 0, y: 0 }), [-1.5, 0.5]);
assert.deepEqual(square({ x: 3, y: 1 }), [1.5, -0.5]);
const row = Math.sqrt(3) / 2;
const hex = middle(true, 4.5, (2 + 1 / 3) * row, row);
assert.equal(hex({ x: 0, y: 1 })[0]! - hex({ x: 0, y: 0 })[0]!, 0.5, "odd rows lie half a hex to the right");
console.log("board3d cell center: ok");
