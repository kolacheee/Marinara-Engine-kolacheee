/** The place map stands where the party has travelled to (a metro, a waystone, a walk), a place new to it included. */
import assert from "node:assert/strict";
import { gameMapMetaAfterTravel } from "../../../packages/server/src/services/game/map-position.service.js";

const map = {
  id: "m1",
  type: "node",
  name: "Wards",
  description: "",
  nodes: [
    { id: "dalit", label: "Dalit Gate", emoji: "📍", x: 50, y: 50, discovered: true },
    { id: "wharf", label: "Saltglass Wharf", emoji: "📍", x: 64, y: 50, discovered: false },
  ],
  edges: [{ from: "dalit", to: "wharf" }],
  partyPosition: "dalit",
};
type Out = {
  gameMap: {
    name: string;
    partyPosition: string;
    nodes: Array<{ id: string; label: string; discovered: boolean }>;
    edges: unknown[];
  };
  gameMaps: unknown[];
};
const meta = { gameMap: map, gameMaps: [map], activeGameMapId: "m1" };

const known = gameMapMetaAfterTravel(meta, "Saltglass Wharf") as Out;
assert.equal(known.gameMap.partyPosition, "wharf");
assert.equal(known.gameMap.nodes[1]!.discovered, true);

const fresh = gameMapMetaAfterTravel(meta, "Ravensclinic Way") as Out;
const added = fresh.gameMap.nodes.find((node) => node.label === "Ravensclinic Way");
assert.ok(added, "the place joins the map");
assert.equal(fresh.gameMap.partyPosition, added.id);
assert.equal(fresh.gameMap.edges.length, 2);
assert.equal(fresh.gameMaps.length, 1);

assert.equal(fresh.gameMap.name, "Wards", "a map with a name of its own keeps it");

const town = { ...map, name: "Bentbridge" };
const settlements = ["Bentbridge", "Mile Forty"];
const arrived = gameMapMetaAfterTravel(
  { gameMap: town, gameMaps: [town], activeGameMapId: "m1" },
  "Mile Forty",
  settlements,
  ["The Pump House"],
) as Out;
assert.equal(arrived.gameMap.name, "Mile Forty", "the next settlement is shown on a map of its own");
assert.equal(arrived.gameMaps.length, 2);
assert.deepEqual(
  arrived.gameMap.nodes.map((node) => node.label),
  ["Mile Forty", "The Pump House"],
  "with the places the world names there, and none of the last one's",
);
assert.equal(arrived.gameMap.partyPosition, arrived.gameMap.nodes[0]!.id);
const back = gameMapMetaAfterTravel(arrived, "Bentbridge", settlements) as Out;
assert.equal(back.gameMap.name, "Bentbridge");
assert.equal(back.gameMaps.length, 2);
assert.equal(back.gameMap.nodes.length, 2, "the first town's map is as it was left");

// A map the setup gave a longer name than its settlement's is that settlement's all the same.
const long = { ...map, name: "Bentbridge Habitat" };
const held = { gameMap: long, gameMaps: [long], activeGameMapId: "m1" };
const away = gameMapMetaAfterTravel(held, "Mile Forty", settlements) as Out;
assert.equal(away.gameMap.name, "Mile Forty");
const home = gameMapMetaAfterTravel(away, "Bentbridge", settlements) as Out;
assert.equal(home.gameMap.name, "Bentbridge Habitat");
assert.equal(home.gameMaps.length, 2);
assert.equal(home.gameMap.nodes.length, 2);

assert.deepEqual(gameMapMetaAfterTravel({}, "Anywhere"), {}, "a game without a map keeps none");
console.log("The place map follows the party's travels.");
