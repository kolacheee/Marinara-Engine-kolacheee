// A wood is no town: ground a brief lists as a settlement but tells of as wild lies beside the town it goes with
// (a cursed wood was a hamlet 44 days from the village at its edge, Sonnet Trophy playtest, 2026-12-27).
import assert from "node:assert/strict";

import { WORLD_STARTER_KITS, checkWorldBrief, parseWorldKit } from "../../packages/shared/src/index.js";

const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "high_fantasy")!);
assert.ok(parsed.ok);
const kit = parsed.kit;
const layer = kit.layers.find((each) => each.settlements)!.id;
const read = (places: { name: string; note: string; start?: true; lore?: string[] }[]) => {
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "The hollow has begun to call people by name.",
    places: places.map((place) => ({ ...place, layer })),
    events: [
      { yearsAgo: 9, kind: "catastrophe", text: "Nine went in.", places: ["Ash Hollow"], groups: [] },
      { yearsAgo: 0, kind: "catastrophe", text: "This spring three more did.", places: ["Ash Hollow"], groups: [] },
    ],
  });
  assert.ok(checked.ok, JSON.stringify(checked));
  return checked.brief;
};

const brief = read([
  { name: "Carrow Mill", note: "A mill village on the river." },
  { name: "Ash Hollow", note: "A cursed, overgrown wood where nobody who went in came out.", start: true },
  { name: "Thornwick", note: "A poor village at the edge of Ash Hollow." },
  { name: "Greywood", note: "A forest town of charcoal burners." },
]);
assert.deepEqual(
  brief.places.map((place) => place.name),
  ["Carrow Mill", "Thornwick", "Greywood"],
);
const thornwick = brief.places.find((place) => place.name === "Thornwick")!;
assert.match(thornwick.note!, /Wild ground beside it: Ash Hollow\.$/);
assert.equal(thornwick.start, true);
// Something of this very year does not lose the whole brief.
assert.deepEqual(
  brief.events.map((event) => event.yearsAgo),
  [9, 1],
);

// The lore's own place stays as the lore has it, and so does a wood with no town in the list.
assert.equal(read([{ name: "Ash Hollow", note: "A cursed wood.", lore: ["entry"] }]).places.length, 1);
assert.equal(read([{ name: "Ash Hollow", note: "A cursed wood." }]).places.length, 1);

console.log("world brief wilds: ok");
