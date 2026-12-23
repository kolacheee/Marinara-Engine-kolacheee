// A day's hired work told in the story takes its eight hours; a turn that pays for anything else does not.
import assert from "node:assert/strict";
import {
  STORY_SHIFT_MINUTES,
  gameToldRemovals,
  storyHoursMinutes,
  storyShiftMinutes,
} from "../../../packages/server/src/services/game/story-shift.js";

const paid = 'You haul crates till dusk. [inventory: action="add" item="copper" count="5"]';
for (const asked of ["We work a shift at the docks.", "I look for a day's work", "Hire ourselves out", "I do odd jobs"])
  assert.equal(storyShiftMinutes(paid, asked), STORY_SHIFT_MINUTES, asked);
for (const asked of ["I sell the wood.", "Does this lock work?", "I ask how their day was"])
  assert.equal(storyShiftMinutes(paid, asked), 0, asked);
assert.equal(storyShiftMinutes("Nobody is hiring today.", "We work a shift."), 0, "no pay, no shift");
assert.equal(storyShiftMinutes(`${paid}[world: days="1"]`, "We work a shift."), 0, "the reply told its own time");
assert.equal(
  storyShiftMinutes(
    'You work the whole shift. Evening settles over the yard. [world: days="0" result="done"]',
    "a full paid day of work for all three of us",
  ),
  STORY_SHIFT_MINUTES,
  "told to its end with no pay tag, and days=0 says nothing of the hours",
);
assert.equal(storyShiftMinutes("The foreman nods: work starts at the bell.", "We work a shift."), 0, "only offered");
assert.deepEqual(
  gameToldRemovals(
    '[world: days="3"] [inventory: action="remove" item="Trail rations" count="9"] [inventory: action="add" item="Rope" count="1"]',
  ),
  [{ name: "Trail rations", count: 9 }],
);
for (const [told, hours] of [
  ["Six hours pass before the drain stirs.", 6],
  ['[world: hours="3" result="ok"] The street empties. Two hours later a van pulls up.', 3],
  ['"Two hours later he was dead," she says.', 0],
  ['Ten hours later, dawn. [world: days="1"]', 0],
  ["She has worked here for six hours.", 0],
] as const)
  assert.equal(storyHoursMinutes(told), hours * 60, told);
console.log("story-shift: ok");
