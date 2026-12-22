// Play22 F14: a trip by the party's own boat names the boat, not the way.
import assert from "node:assert/strict";
import { worldWayVehicle } from "../../../packages/shared/src/index.js";

const kit = {
  travel: [
    { id: "road", label: "road" },
    { id: "sea_lane", label: "sea lane", needs: ["boat", "ship"] },
  ],
};
assert.equal(worldWayVehicle(kit, "sea_lane", ["Rope", "Sailing boat"]), "Sailing boat");
assert.equal(worldWayVehicle(kit, "sea_lane", ["Rope"]), undefined, "nothing held that opens it");
assert.equal(worldWayVehicle(kit, "road", ["Sailing boat"]), undefined, "a way that needs nothing");
assert.equal(worldWayVehicle(kit, "sea_lane", ["Boathook"]), undefined, "whole words only");
console.log("world way vehicle ok");
