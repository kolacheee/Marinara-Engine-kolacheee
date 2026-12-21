/**
 * The story takes the party down a floor (fork, Codex play 9: the narration went to the flooded lower level,
 * the map stayed on floor 1): `[map: floor="down"]` lays out the next floor as the stairs would, at its way
 * in; up comes out at the way down of the floor above; none past the first or last floor.
 */
import assert from "node:assert/strict";
import {
  gameDungeonMapForFloor,
  gameDungeonStoryFloor,
  readGameDungeonFloorTag,
  readGameDungeonTags,
} from "../../../packages/shared/src/features/world/dungeon-map.js";

assert.equal(readGameDungeonFloorTag('They wade down. [map: floor="down"]'), "down");
assert.equal(readGameDungeonFloorTag('[map: floor=up] and then [map: floor="down"]'), "down", "the last said wins");
assert.equal(readGameDungeonFloorTag("[map: leave]"), null);
assert.deepEqual(readGameDungeonTags('[map: floor="down"]'), [], "never read as a map to go into");

const first = {
  ...gameDungeonMapForFloor({ setId: "dungeon_sewer", name: "J-7", siteSeed: 77, floor: 1, floors: 3, id: "a" }),
  place: "p1",
};
const down = gameDungeonStoryFloor(first, "down", "b");
assert.ok(down, "floor 1 of 3 has a floor below");
assert.equal(down.floor, 2);
assert.equal(down.place, "p1", "still the same place");
const up = gameDungeonStoryFloor(down, "up", "c");
assert.equal(up?.floor, 1);
assert.deepEqual(up?.at, up?.down, "up comes out at the way down");
assert.equal(gameDungeonStoryFloor(first, "up", "d"), null, "nothing above the first floor");
const last = gameDungeonMapForFloor({
  setId: "dungeon_sewer",
  name: "J-7",
  siteSeed: 77,
  floor: 3,
  floors: 3,
  id: "e",
});
assert.equal(gameDungeonStoryFloor(last, "down", "f"), null, "nothing below the last floor");
console.log("dungeon-story-floor: the map follows the story down and up");
