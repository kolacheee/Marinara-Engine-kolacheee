/**
 * A new session stands where the last one left the party in town, before its first reply tells a place: the last place
 * told, a place carried in where none was, and nowhere by this way when the party is not in the streets.
 */
import assert from "node:assert/strict";
import { answeredGamePlaces, lastGamePlace, type RulesetDefinition } from "../../../packages/shared/src/index.js";
import {
  sessionAwardOwed,
  sessionBeginsAt,
  sessionEndsUnpaid,
  sessionPlacesTold,
} from "../../../packages/server/src/services/game/session-begins.js";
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
// A session the player ends from the menu leaves no last word to give its award in: the next one's first replies do.
const bySession = { sheet: { advancement: { text: "Award 10 to 20 XP a session." } } } as unknown as RulesetDefinition;
const byStory = { sheet: { advancement: { text: "Award XP at the end of a story." } } } as unknown as RulesetDefinition;
const award = `They rest. [sheet: who="party" op="advance" field="xp" by="15" result="ok"]`;
const refused = award.replace('result="ok"', 'result="refused"');
assert.equal(sessionEndsUnpaid(bySession, ["They talk.", refused]), true);
assert.equal(sessionEndsUnpaid(bySession, [award]), false);
assert.equal(sessionEndsUnpaid(byStory, ["They talk."]), false);
assert.equal(sessionEndsUnpaid(null, ["They talk."]), false);
assert.equal(sessionAwardOwed({ gameSessionUnpaid: true }, ["They ride on."]), true);
assert.equal(sessionAwardOwed({ gameSessionUnpaid: true }, [award]), false);
assert.equal(sessionAwardOwed({}, []), false);
console.log("A new session stands where the last one left the party.");
