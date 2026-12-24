/** Which building a turn takes the party to in the 3D town (Sonnet fantasy playtest, 2026-12-24). */
import assert from "node:assert/strict";
import { townDoorNamed, townTold } from "../../../packages/client/src/lib/town-told.js";
import { toldDoor } from "../../../packages/client/src/lib/hd2d/town-index.js";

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
const asked = (words: string) => {
  const told = townTold("Rain.", words);
  return [told.toward.at(-1) ?? null, told.inside];
};
assert.deepEqual(asked("We lift her and carry her to the clinic on Clinic Row… I follow them in."), ["clinic", true]);
assert.deepEqual(asked("I walk to the trading post and go inside."), ["trading post", true]);
assert.deepEqual(asked("We go to the council hall and walk inside, quietly."), ["council hall", true]);
assert.deepEqual(asked("I go into the Rag hall."), ["Rag hall", true]);
assert.deepEqual(asked("We head to the gate."), ["gate", false]);
// a building the town has no name for gets a door of its kind, else a house, always the same one
{
  const lots = Array.from({ length: 20 }, (_, n) => ({ key: `p${n}`, plot: n, street: "main", dist: "rich" }));
  const index = { spec: { seed: 1 }, greats: [{ key: "b9", type: "hospital" }], lots } as never;
  assert.equal(toldDoor(index, "clinic", new Set()), "b9");
  const post = toldDoor(index, "trading post", new Set());
  assert.match(post ?? "", /^p/);
  assert.equal(toldDoor(index, "trading post", new Set()), post);
  assert.notEqual(toldDoor(index, "trading post", new Set([post!])), post);
  assert.equal(toldDoor(index, "gate", new Set()), null);
}
assert.equal(townDoorNamed("The Lantern Temple", doors), "b3");
assert.equal(townDoorNamed("the Gilded Goose", doors), "b4");
assert.equal(townDoorNamed("Thornwick Hale", doors), undefined);
console.log("town-told: ok");
