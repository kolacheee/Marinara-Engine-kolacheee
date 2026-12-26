// A world's places taken away and its start moved by hand, and a world grown again from another seed that keeps
// the settlements picked: the same town, rooms and people in a new land.
import assert from "node:assert/strict";
import {
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  rerollWorld,
  worldCast,
  worldEditIssues,
  worldEditsSchema,
  worldHistory,
  worldOverworld3dData,
  worldPlacesByHand,
  worldSnapshot,
  worldTown,
  worldTownEditIssues,
  worldTownHd2dSpec,
  type GameWorld,
  type WorldEdits,
} from "../../../packages/shared/src/index.js";

const make = (kit: GameWorld["kit"], seed: number, edits?: WorldEdits): GameWorld => {
  const brief = checkWorldBrief(kit, { briefVersion: 1, premise: kit.summary, places: [], placeNames: [], events: [] });
  assert.ok(brief.ok);
  const inputs = { kit, seed, grounding: "expand" as const, brief: brief.brief, ...(edits ? { edits } : {}) };
  return { ...inputs, world: compileGameWorld(inputs) };
};
const towns = (game: GameWorld) => game.world.places.filter((place) => place.rank !== undefined);

let checked = 0;
for (const starter of WORLD_STARTER_KITS) {
  const read = parseWorldKit(starter);
  assert.ok(read.ok);
  const { kit } = read;
  const game = make(kit, 21);
  if (towns(game).length < 4 || checked === 3) continue;
  checked++;
  const start = towns(game).find((place) => place.id === game.world.startId)!;

  // Taken away, with what is inside; the game starts elsewhere.
  const without = worldEditsSchema.parse({ editsVersion: 1, removed: [start.id] });
  assert.deepEqual(worldEditIssues(game, without), []);
  const smaller = make(kit, 21, without);
  assert.ok(!smaller.world.places.some((place) => place.id === start.id || place.parentId === start.id));
  assert.ok(towns(smaller).some((place) => place.id === smaller.world.startId));
  assert.ok(smaller.world.links.every((link) => link.from !== start.id && link.to !== start.id));
  assert.ok(worldHistory(smaller).events.every((event) => !event.places.includes(start.id)));
  worldSnapshot(smaller);
  worldOverworld3dData(smaller);
  const all = towns(game).map((place) => place.id);
  assert.match(worldEditIssues(game, { editsVersion: 1, removed: all }).join(" "), /at least one settlement/);
  assert.match(
    worldEditIssues(game, { editsVersion: 1, removed: [start.id], start: start.id }).join(" "),
    /must start/,
  );
  const other = towns(game).find((place) => place.id !== start.id)!;
  assert.equal(make(kit, 21, { editsVersion: 1, start: other.id }).world.startId, other.id);

  // Grown again: the kept town is the same town.
  const made = make(kit, 21, worldEditsSchema.parse({ editsVersion: 1, places: [{ id: other.id, name: "Keepsake" }] }));
  assert.deepEqual([...worldPlacesByHand(made)], [other.id]);
  let from = made;
  let id = other.id;
  for (const seed of [99, 4242]) {
    const next = rerollWorld(from, seed, [id]);
    assert.ok(!("refused" in next));
    const edits = worldEditsSchema.parse(next.edits);
    const grown = make(kit, seed, edits);
    assert.deepEqual(worldEditIssues(grown, edits), [], `${kit.id} ${seed}`);
    assert.deepEqual(worldTownEditIssues(grown, edits), []);
    id = next.ids[id]!;
    const kept = grown.world.places.find((place) => place.id === id)!;
    assert.equal(kept.name, "Keepsake");
    assert.deepEqual(kept.at, other.at);
    const names = (g: GameWorld, at: string) => worldCast(g, at).map((person) => person.name);
    assert.deepEqual(names(grown, id), names(made, other.id), `${kit.id}: the people keep their names`);
    assert.equal(worldTown(grown, id)!.ground, worldTown(made, other.id)!.ground, `${kit.id}: the town keeps its plan`);
    assert.equal(worldTownHd2dSpec(grown, id)?.seed, worldTownHd2dSpec(made, other.id)?.seed);
    const others = (g: GameWorld, at: string) =>
      towns(g)
        .flatMap((place) => (place.id === at ? [] : [place.name]))
        .sort();
    assert.notDeepEqual(others(grown, id), others(made, other.id), "the rest is new");
    assert.deepEqual([...worldPlacesByHand(grown)], [id], "kept once, offered to be kept again");
    worldSnapshot(grown);
    worldOverworld3dData(grown);
    from = grown;
  }
}
assert.equal(checked, 3);
console.log("world reroll: places taken away, a start picked, and a world grown again round a kept town");
