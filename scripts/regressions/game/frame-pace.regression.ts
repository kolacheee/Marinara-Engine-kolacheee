// A slow machine draws less, step by step, and then leaves frames out; a fast one is never touched.
import assert from "node:assert/strict";
import { framePace } from "../../../packages/client/src/lib/frame-pace.js";

/** Runs a scene for `seconds`, each drawn frame costing what `cost` says for the steps taken so far. */
function run(cost: (step: number) => number, seconds: number, steps = 3) {
  const taken: number[] = [];
  const pace = framePace((step) => {
    taken.push(step);
    return step < steps;
  });
  let now = 0;
  let drawing = 0;
  let drawn = 0;
  while (now < seconds * 1000) {
    if (pace.due(now)) {
      const ms = cost(taken.length);
      drawing += ms;
      drawn++;
      now += ms;
    } else now += 16;
  }
  return { taken, busy: drawing / now, drawn };
}

assert.deepEqual(run(() => 16, 20).taken, [], "a fast machine keeps everything");
assert.deepEqual(run((step) => (step ? 30 : 90), 20).taken, [1], "it stops where the picture is smooth again");
const slow = run((step) => 1200 / (step + 1), 60);
assert.deepEqual(slow.taken, [1, 2, 3]);
assert.ok(slow.busy < 0.75, `half the time is left for the game (${slow.busy})`);
assert.ok(slow.drawn > 60, "and it still moves");
console.log("frame pace: ok");
