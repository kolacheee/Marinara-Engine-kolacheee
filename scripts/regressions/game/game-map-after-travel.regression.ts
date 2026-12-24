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
) as Out;
assert.equal(arrived.gameMap.name, "Mile Forty", "a map called after a settlement names the one the party is in");
assert.equal(arrived.gameMaps.length, 1);
assert.equal((gameMapMetaAfterTravel(arrived, "Bentbridge", settlements) as Out).gameMap.name, "Bentbridge");

assert.deepEqual(gameMapMetaAfterTravel({}, "Anywhere"), {}, "a game without a map keeps none");
console.log("The place map follows the party's travels.");
