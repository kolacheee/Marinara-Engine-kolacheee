/** Which building a turn takes the party to in the 3D town (Sonnet fantasy playtest, 2026-12-24). */
import assert from "node:assert/strict";
import { townDoorNamed, townTold } from "../../../packages/client/src/lib/town-told.js";

const doors = [
  ["b1", "Guildhall"],
  ["b2", "Parish church in Old Ward"],
  ["b3", "Temple in Old Ward"],
  ["b4", "The Gilded Goose"],
] as const;
const at = (reply: string, asked: string) => {
  const told = townTold(reply, asked);
  return [
    told.place ?? null,
    told.toward.map((name) => townDoorNamed(name, doors)).find(Boolean) ?? null,
    told.leaving,
  ];
};
const here = '[place: name="Hollin" size="hamlet" result="ok"]';
assert.deepEqual(at(`Orla looks up. [map_update: new_location="Guildhall" connected_to="Gate"]`, "I wave."), [
  null,
  "b1",
  false,
]);
assert.deepEqual(at(here, "We go to the parish church and look for the priest."), ["Hollin", "b2", true]);
assert.deepEqual(at("Rain.", "We nod to Hesta and leave the bakehouse, out into the rain."), [null, null, true]);
assert.deepEqual(at("Rain.", "Tomorrow we go to the Guildhall."), [null, null, false]);
assert.deepEqual(at("Rain.", 'I say "go to the Guildhall" and sit down.'), [null, null, false]);
assert.deepEqual(at("Rain.", "We make our way back to the church."), [null, "b2", false]);
assert.equal(townDoorNamed("The Lantern Temple", doors), "b3");
assert.equal(townDoorNamed("the Gilded Goose", doors), "b4");
assert.equal(townDoorNamed("Thornwick Hale", doors), undefined);
console.log("town-told: ok");
