/** Dice and cards at the inn (the owner, 2026-12-25): what dice score, that a game ends and is fair to somebody who
 *  plays it well, and that a lost turn, an ace and an even hand are what they should be. */
import assert from "node:assert/strict";
import {
  playSixDice,
  playTwentyOne,
  sixDiceChoices,
  sixDiceScore,
  startSixDice,
  startTwentyOne,
  tavernGameOver,
  tavernOpen,
  twentyOneCount,
  type SixDiceGame,
  type TavernCard,
} from "../../../packages/shared/src/features/tavern-games.js";
import { marinaraRandom } from "../../../packages/shared/src/features/marinara-classes.js";

for (const [dice, worth] of [
  [[1], 100],
  [[5], 50],
  [[2], 0],
  [[1, 5, 5], 200],
  [[1, 1, 1], 1000],
  [[4, 4, 4], 400],
  [[4, 4, 4, 4], 800],
  [[4, 4, 4, 2], 0],
  [[1, 2, 3, 4, 5], 500],
  [[1, 2, 3, 4, 5, 5], 550],
  [[2, 3, 4, 5, 6], 750],
  [[2, 3, 4, 5, 6, 6], 0],
  [[1, 2, 3, 4, 5, 6], 1500],
  [[], 0],
] as const)
  assert.equal(sixDiceScore(dice), worth, dice.join(" "));
assert.deepEqual(sixDiceChoices([2, 3, 4, 6]), []);

const draw = marinaraRandom("tavern");
const random = (sides: number) => 1 + Math.floor(draw() * sides);

// What doesn't score can't be set aside, and a stop hands the dice over.
const open: SixDiceGame = { kind: "dice", scores: { you: 0, them: 0 }, dice: [1, 2, 2, 3, 4, 6], held: 0 };
assert.equal(playSixDice(open, { keep: [1], then: "stop" }, random), null);
assert.equal(playSixDice(open, { keep: [], then: "stop" }, random), null);
const stopped = playSixDice(open, { keep: [0], then: "stop" }, random)!;
assert.equal(stopped.scores.you, 100);
assert.ok(stopped.theirs?.length, "the other side has had its turn");
// A throw of one die that shows a 2 loses the turn's points.
let first = true;
const lost = playSixDice(
  { ...open, dice: [1, 5, 5, 1, 5, 2], held: 300 },
  { keep: [0, 1, 2, 3, 4], then: "throw" },
  (sides) => {
    if (!first) return random(sides);
    first = false;
    return 2;
  },
)!;
assert.deepEqual(lost.bust, [2]);
assert.equal(lost.scores.you, 0);
// All six set aside: six new ones.
const hot = playSixDice({ ...open, dice: [1, 1, 1, 5, 5, 5] }, { keep: [0, 1, 2, 3, 4, 5], then: "throw" }, () => 1)!;
assert.equal(hot.dice.length, 6);
assert.equal(hot.held, 1500);

const content = [0, 200, 250, 350, 500, 900, 9999];
let won = 0;
const games = 4000;
for (let at = 0; at < games; at++) {
  let game = startSixDice(random);
  for (let moves = 0; !tavernGameOver(game); moves++) {
    assert.ok(moves < 400, "a game ends");
    const choices = sixDiceChoices(game.dice);
    const single = choices.find((each) => each.keep.length === 1);
    const pick = game.dice.length > 3 && choices[0]!.score <= 150 && single ? single : choices[0]!;
    const held = game.held + pick.score;
    const stop = game.scores.you + held >= 2000 || held >= content[game.dice.length - pick.keep.length || 6]!;
    game = playSixDice(game, { keep: pick.keep, then: stop ? "stop" : "throw" }, random)!;
  }
  if (game.won) won++;
}
assert.ok(won / games > 0.46 && won / games < 0.57, `even for somebody who plays as well as they do (${won / games})`);

const card = (rank: number): TavernCard => ({ rank, suit: "clubs" });
assert.equal(twentyOneCount([card(1), card(13)]), 21);
assert.equal(twentyOneCount([card(1), card(1), card(9)]), 21);
assert.equal(twentyOneCount([card(1), card(9), card(8)]), 18);
let hands = 0;
let even = 0;
for (let at = 0; at < 8000; at++) {
  let game = startTwentyOne(random);
  while (!tavernGameOver(game)) game = playTwentyOne(game, twentyOneCount(game.you) < 16 ? "card" : "stop", random)!;
  assert.equal(playTwentyOne(game, "card", random), null, "over is over");
  if (game.won) hands++;
  if (game.even) even++;
}
assert.ok(hands / 8000 > 0.36 && hands / 8000 < 0.47 && even > 0);
assert.ok(tavernOpen(13) && tavernOpen(1) && !tavernOpen(3) && !tavernOpen(9));
console.log(
  `tavern-games: ${((100 * won) / games).toFixed(0)}% of dice games, ${((100 * hands) / 8000).toFixed(0)}% of hands`,
);
