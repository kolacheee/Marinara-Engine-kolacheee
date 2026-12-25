/** Which sentence of a reply describes somebody the Game Master made up (Sonnet modern playtest, 2026-12-25). */
import assert from "node:assert/strict";
import { storyCastMetadata } from "../../../packages/server/src/services/game/story-cast.js";

const people = (reply: string) => {
  const patch = storyCastMetadata({
    metadata: {},
    messageId: "m1",
    reply,
    party: ["Dana Reyes", "Priya Nair"],
    place: "Ridgemount",
  });
  return Object.fromEntries(
    ((patch.gameNpcs ?? []) as Array<{ name: string; description: string }>).map((npc) => [npc.name, npc.description]),
  );
};

const lads = people(`Your boots skid on the wet cobbles and you stop.

The tall lad jerks upright, a lanky boy of maybe nineteen with a mop of ginger hair. The short one, round-faced, clutches the keg like a child.

[Rusk] [main] [scared]: "Whoa, whoa! We work here!"

[Pim] [main] [surprised]: "Is this about the keg?"

[Priya Nair] [main] [smirk]: "Dana. Sweetheart."

Rusk lets out a breath he's clearly been holding since you showed up.`);
assert.equal(lads.Rusk, "The tall lad jerks upright, a lanky boy of maybe nineteen with a mop of ginger hair.");
assert.equal(lads.Pim, "The short one, round-faced, clutches the keg like a child.");

const named = people(`Hattie Lowe looks up from the desk, a small woman in a green cardigan with grey braids.

[Hattie Lowe] [main] [neutral]: "Records? Which ones?"`);
assert.match(named["Hattie Lowe"]!, /^Hattie Lowe looks up/u);
// Nothing said of their looks: what names them stands, and never a line of speech.
assert.equal(
  people(`The door opens.

[Leon] [main] [neutral]: "Come in."

Leon nods at the chairs.`).Leon,
  "Leon nods at the chairs.",
);
console.log("story-cast-looks: ok");
