/**
 * Which kept battlefield picture stands behind another fight: one of the same place, or of a place much like it, and
 * none where the places only sound alike.
 */
import assert from "node:assert/strict";

import {
  fightPictureTags,
  keptFightPictures,
  matchFightPicture,
  type FightPlace,
} from "../../../packages/server/src/services/game/fight-picture-match.js";

const at = (kind: string, place: string, words: string, marks: string[] = []): FightPlace => ({
  kind,
  place,
  words,
  marks,
});
const picture = (filename: string, where: FightPlace, time: "" | "day" | "night" = "day") => ({
  filename,
  tags: ["generated", "game", ...fightPictureTags(where, "medieval")],
  scene: where.words,
  time,
});

const pines = at("forest", "Thorn Wood", "Tall pines close in over the ferns.");
const ford = at("forest", "Mill Ford", "Pines stand on both banks.", ["ford"]);
const yard = at("city", "Crane Yard", "Rusted cranes lean over stacked freight containers and oil drums.");
const kept = [picture("pines.png", pines), picture("ford.png", ford), picture("yard.png", yard)];

const find = (where: FightPlace, time: "" | "day" | "night" = "day", from = kept, meanings?: never) =>
  matchFightPicture(where, time, from, meanings);

assert.equal(find(at("forest", "Black Wood", "Dark trees all around.")), "pines.png", "one wood is like another");
assert.equal(find(at("forest", "Old Crossing", "Trees and water.", ["ford"])), "ford.png", "with what it is known by");
assert.equal(find(at("forest", "Shrine", "Trees.", ["altar"])), null, "nothing shows an altar");
assert.equal(find(at("city", "Crane Yard", "Night falls.")), "yard.png", "the same place by name");
assert.equal(
  find(at("city", "Crane Yard", "A quiet market square with a dry fountain and striped awnings.")),
  null,
  "one name, two places",
);
assert.equal(find(at("city", "Rose Street", "A narrow lane of timbered shops.")), null, "one street is not another");
assert.equal(
  find(at("city", "Dock Nine", "Freight containers stacked beside rusted cranes and oil drums.")),
  "yard.png",
  "told in the same words",
);
assert.equal(find(at("swamp", "Thorn Wood", "Reeds.")), null, "another battlefield under the same name");

// Between two as good as each other, the one of this hour.
const both = [picture("day.png", pines), picture("night.png", pines, "night")];
assert.equal(find(at("forest", "Black Wood", ""), "night", both), "night.png");
assert.equal(find(at("forest", "Black Wood", ""), "day", both), "day.png");

// By meaning, where an embedding model reads the places.
const lane = at("city", "Rose Street", "A narrow lane of timbered shops.");
const near = (vector: number[]) => ({ wanted: [1, 0], kept: new Map([["yard.png", vector]]), floor: 0.2 });
assert.equal(matchFightPicture(lane, "day", kept, near([0.9, 0.3])), "yard.png");
assert.equal(matchFightPicture(lane, "day", kept, near([0.4, 0.9])), null);

// A picture of another setting's art, or one that was never a battlefield, takes no part.
const library = [...kept, { filename: "inn.png", tags: ["generated", "roleplay", "Rose Street"] }];
assert.equal(keptFightPictures(library, "medieval").length, 3);
assert.equal(keptFightPictures(library, "modern").length, 0);

console.log("Fight pictures are used again for the same and for similar places.");
