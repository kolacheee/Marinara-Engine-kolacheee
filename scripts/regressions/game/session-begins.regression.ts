/**
 * A new session stands where the last one left the party in town, before its first reply tells a place: the last place
 * told, a place carried in where none was, and nowhere by this way when the party is not in the streets.
 */
import assert from "node:assert/strict";
import { answeredGamePlaces, lastGamePlace } from "../../../packages/shared/src/index.js";
import { sessionBeginsAt, sessionPlacesTold } from "../../../packages/server/src/services/game/session-begins.js";
import { townTold } from "../../../packages/client/src/lib/town-told.js";

const town = { gameWorldView: "town" };
const replies = [
  `The store closes. [place: name="Oak General Store" result="ok"]`,
  `Home at last. [place: name="Marrow's Flat" day="new" result="ok"]`,
  `Nothing more tonight. [place: name="The Moon" result="refused" reason="unreadable"]`,
];
const at = sessionBeginsAt(town, replies)!;
assert.deepEqual(lastGamePlace([at]), { name: "Marrow's Flat" }, "the last place told, and no new day of it");
assert.equal(townTold(at, "").place, "Marrow's Flat", "read by the town's screen as a reply is");
assert.equal(sessionBeginsAt({ ...town, gameBeginsAt: at }, ["They talk."]), at, "a session that told none");
assert.equal(sessionBeginsAt({ gameWorldView: "overworld" }, replies), undefined);
assert.equal(sessionBeginsAt(town, [...replies, `[place: name="Mill Road" out="yes" result="ok"]`]), undefined);
assert.equal(sessionBeginsAt(town, []), undefined);
// Every place told goes with the party, for the next session's map: the ones before it first, never a refused one.
const told = sessionPlacesTold({ gamePlacesTold: `[place: name="Gallowdeep" result="ok"]` }, replies)!;
assert.deepEqual(
  answeredGamePlaces([told]).map(({ place }) => place.name),
  ["Gallowdeep", "Oak General Store", "Marrow's Flat"],
);
assert.equal(sessionPlacesTold({}, ["They talk."]), undefined);
console.log("A new session stands where the last one left the party.");
