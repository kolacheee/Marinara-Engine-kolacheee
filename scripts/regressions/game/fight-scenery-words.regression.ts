import assert from "node:assert/strict";
import { WORLD_DEFAULT_BATTLEFIELDS } from "../../../packages/shared/src/index.js";
import {
  sceneryTold,
  toldFightScene,
  toldAfloat,
  toldFightWeather,
} from "../../../packages/client/src/lib/fight-scenery-words.js";
import { fightPictureAsk } from "../../../packages/client/src/components/game/fight-picture.js";

const scene = (replies: string[], opening: string, inTown = true) =>
  toldFightScene(WORLD_DEFAULT_BATTLEFIELDS, replies, opening, inTown);

// The place the story names is where the fight is, whatever town the walk stopped in.
const road = "A felled pine blocks the way. Two orcs step out. [state: combat]";
assert.equal(scene([`[place: name="Old forest road" result="ok"] ${road}`], road).environment, "forest");
assert.equal(scene([road], "They wait in the cellar. [state: combat]").environment, "dungeon");
assert.equal(scene([road], "They wait. [state: combat]").environment, "city");
assert.equal(scene([road], "They wait. [state: combat]", false).environment, undefined);

// Water, and what is stood on over it.
assert.deepEqual(sceneryTold("city", "A fog-wet dock at night"), { environment: "water", deck: "dock" });
assert.deepEqual(sceneryTold("city", "the warehouse's loading dock"), { environment: "city" });
assert.deepEqual(sceneryTold("forest", "a rope bridge over the gorge"), { environment: "water", deck: "bridge" });
assert.deepEqual(sceneryTold("forest", "the bank under the old bridge"), { environment: "forest" });
assert.deepEqual(sceneryTold("city", "a street along the canal"), { environment: "water" });
assert.deepEqual(sceneryTold("dungeon", "a cellar by the docks"), { environment: "dungeon" });

// The picture is of the place alone: what is told of the fighters stays out of it.
const ask = fightPictureAsk({
  id: "m1",
  place: "Old forest road",
  words: "A felled pine blocks the way. Two orcs step out. Dana draws her sword.",
  kind: "water",
  deck: "bridge",
  people: ["Orc", "Dana Reyes", "Dana"],
});
assert.match(ask.description, /felled pine/u);
assert.doesNotMatch(ask.description, /orcs|Dana/u);
assert.deepEqual(ask.where, {
  place: "Old forest road",
  kind: "water",
  marks: ["bridge"],
  words: "A felled pine blocks the way.",
});
// A fight told on a ship's open deck has the sea round it; rooms below, houses' decks and starships do not.
assert.equal(toldAfloat("plains", "Privateers swarm over the gunwale onto the deck of the Heron's Wake."), true);
assert.equal(toldAfloat("mansion", "The wooden deck of the lake house."), false);
assert.equal(toldAfloat("water", "Below decks the ship groans."), false);
assert.equal(toldAfloat("spaceship", "Boarders on the ship's deck."), false);
// Space weather only reaches whoever is out on the hull.
assert.equal(toldFightWeather({ type: "ion_storm" }, "spaceship", "Out on the hull.")?.exposure, "exposed");
assert.equal(toldFightWeather({ type: "ion_storm" }, "spaceship", "The cargo bay.")?.exposure, "sheltered");
assert.equal(toldFightWeather({ type: "rain" }, "forest", "")?.exposure, "exposed");
