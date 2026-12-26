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
// Nothing said of their looks: nothing is made up of what they do, and a later reply that tells it fills it in.
const leon = `The door opens.

[Leon] [main] [neutral]: "Come in."

Leon nods at the chairs.`;
assert.equal(people(leon).Leon, "");
{
  const metadata = storyCastMetadata({ metadata: {}, messageId: "m1", reply: leon, party: [], place: "Ridgemount" });
  const later = storyCastMetadata({
    metadata,
    messageId: "m2",
    reply: `Leon comes round the desk, a tall man with a grey beard and a worn brown coat.

[Leon] [main] [neutral]: "Sit."`,
    party: [],
    place: "Ridgemount",
  }) as { gameNpcs: Array<{ name: string; description: string }>; gameStoryCast: { ids: string[] } };
  assert.equal(later.gameNpcs.length, 1);
  assert.match(later.gameNpcs[0]!.description, /^Leon comes round the desk/u);
  // Where he was last seen follows him, but not a voice on the telephone.
  const seenAt = (reply: string) =>
    (
      storyCastMetadata({ metadata: later, messageId: "m3", reply, party: [], place: "The harbor" }) as {
        gameNpcs?: Array<{ location: string }>;
      }
    ).gameNpcs?.[0]?.location;
  assert.equal(seenAt(`He waits on the quay.\n\n[Leon] [main] [neutral]: "You came."`), "The harbor");
  assert.equal(seenAt(`The phone rings.\n\n[Leon] [main] [neutral]: "You there?"`), undefined);
}
console.log("story-cast-looks: ok");
