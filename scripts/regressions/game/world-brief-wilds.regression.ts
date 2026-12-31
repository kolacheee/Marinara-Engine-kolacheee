// A wood is no town: ground a brief lists as a settlement but tells of as wild lies beside the town it goes with
// (a cursed wood was a hamlet 44 days from the village at its edge, Sonnet Trophy playtest, 2026-12-27).
import assert from "node:assert/strict";

import {
  WORLD_DAYS_PER_CELL,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldBriefDistances,
} from "../../../packages/shared/src/index.js";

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

// The lore's own place stays as the lore has it.
assert.equal(read([{ name: "Ash Hollow", note: "A cursed wood.", lore: ["entry"] }]).places.length, 1);
// With no town in the list the premise keeps it, and the game starts in a town the world makes.
for (const place of [
  { name: "Ash Hollow", note: "A cursed wood." },
  { name: "The Ruined Chapel", note: "A roofless chapel where the bell still rings.", start: true as const },
]) {
  const alone = read([place]);
  assert.equal(alone.places.length, 0);
  assert.ok(alone.premise.includes(`Near where the party starts: ${place.name} (`));
}
assert.equal(read([{ name: "Saint Oran's Chapel", note: "A village around a chapel." }]).places.length, 1);

// A works named with its town is a part of the land round that town, unless people live in it.
const works = read([
  { name: "Rankin", note: "A mill borough on the river." },
  { name: "TRR Treatment Plant, Rankin", note: "A fenced plant that poisons the water.", start: true },
]);
assert.deepEqual(
  works.places.map((place) => [place.name, place.start]),
  [["Rankin", true]],
);
assert.equal(read([{ name: "The Refinery", note: "Survivors trade behind its walls." }]).places.length, 1);

// A distance the brief tells is how far apart the world lays them: a hamlet "a day's walk from the capital" was 56 days
// off (Trophy Dark playtest N39, 2026-12-31).
const [capital, hamlet] = [kit.sizes.at(-1)!.id, kit.sizes[0]!.id];
assert.deepEqual(
  worldBriefDistances("The village stands a day's walk from the capital.", [
    { name: "Bressic", size: "capital city" },
    { name: "Avriss", size: "hamlet village", start: true },
  ]),
  [{ place: "Avriss", from: "Bressic", days: 1 }],
);
assert.deepEqual(
  worldBriefDistances("The siege of Bressic lasted three days.", [{ name: "Bressic" }, { name: "Avriss" }]),
  [],
);
const told = checkWorldBrief(kit, {
  briefVersion: 1,
  premise: "Avriss stands a day's walk from Bressic, and Morrow Keep lies four days' ride north of Bressic.",
  places: [
    { name: "Bressic", note: "The capital.", layer, size: capital },
    { name: "Avriss", note: "A hamlet under the hills.", layer, size: hamlet, start: true },
    { name: "Morrow Keep", note: "A border fort.", layer },
  ],
});
assert.ok(told.ok, JSON.stringify(told));
const perCell = WORLD_DAYS_PER_CELL[kit.scale];
for (const seed of [1, 2, 3, 4, 5]) {
  const { places } = compileGameWorld({ kit, seed, grounding: "expand", brief: told.brief });
  const at = (name: string) => places.find((place) => place.name === name)!.at;
  const days = (a: string, b: string) => Math.hypot(at(a).x - at(b).x, at(a).y - at(b).y) * perCell;
  assert.ok(days("Avriss", "Bressic") <= 1.4, `seed ${seed}: Avriss ${days("Avriss", "Bressic")} days from Bressic`);
  const keep = days("Morrow Keep", "Bressic");
  assert.ok(keep >= 2 && keep <= 5, `seed ${seed}: Morrow Keep ${keep} days from Bressic`);
}

console.log("world brief wilds: ok");
