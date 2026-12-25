// What lies under a town (the owner, 2026-12-25): tunnels cut from its own streets, a ladder at every manhole, each of
// them up into its own part of the town, the same on every visit; the story's words for them open the same map.
import assert from "node:assert/strict";
import {
  DUNGEON_EXIT_PROP,
  dungeonFromGameDungeonMap,
  dungeonWalkable,
  gameDungeonMapSchema,
  gameDungeonOnWayOut,
  gameTownBelowMap,
  gameTownBelowWayUp,
  worldTownStreetsKept,
  worldTownStreetsKeptWith,
  type WorldTownBelow,
  type WorldTownStreets,
} from "../../../packages/shared/src/index.js";

const W = 44;
const H = 32;
// A main street across, one down through a square, a side street apart from both, and a street aslant.
const cells = Array.from({ length: W * H }, () => ".");
const put = (x: number, y: number, k: string) => (cells[y * W + x] = k);
for (let x = 4; x < 40; x++) for (let y = 15; y < 18; y++) put(x, y, "m");
for (let y = 4; y < 28; y++) for (let x = 20; x < 22; x++) put(x, y, "m");
for (let x = 18; x < 25; x++) for (let y = 13; y < 20; y++) put(x, y, "s");
for (let x = 28; x < 38; x++) put(x, 6, "d");
for (let i = 0; i < 8; i++) put(5 + i, 5 + i, "d");
const streets: WorldTownStreets = {
  w: W,
  h: H,
  k: cells.join(""),
  across: 2,
  ways: [
    { x: 22, y: 20, c: 0, tx: 30.5, ty: 20.5, near: "the market square" },
    { x: 6, y: 16, c: 0, tx: 8.5, ty: 16.5, near: "a gate" },
    { x: 36, y: 6, c: 1, tx: 20.5, ty: 6.5, near: "" },
  ],
};
const below: WorldTownBelow = { settlementId: "s1", name: "Ostrander Sewers", set: "dungeon_sewer", way: "manhole" };
const metadata = {
  gameTownBelow: worldTownStreetsKeptWith([], { settlementId: "s1", streets }),
  gameTownHd2dSpots: [{ settlementId: "s1", c: 1, x: 18, y: 8 }],
};
assert.equal(worldTownStreetsKept(metadata).length, 1);
const down = (way?: number, seed = 5) => gameTownBelowMap({ metadata, below, seed, id: "m", way });

for (let seed = 1; seed <= 40; seed++) {
  const map = gameDungeonMapSchema.parse(down(0, seed));
  const made = dungeonFromGameDungeonMap(map);
  const seen = new Set([made.entrance.y * W + made.entrance.x]);
  for (const cell of seen)
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ] as const) {
      const [x, y] = [(cell % W) + dx, Math.floor(cell / W) + dy];
      if (dungeonWalkable(made, x, y)) seen.add(y * W + x);
    }
  // Every ladder can be walked to from every other, and is a way out.
  assert.equal(made.props.filter((prop) => prop === DUNGEON_EXIT_PROP).length, 3);
  for (const way of map.under!.ways) {
    assert.ok(seen.has(way.y * W + way.x), `seed ${seed}: a ladder nobody can reach`);
    assert.ok(gameDungeonOnWayOut({ ...map, at: { x: way.x, y: way.y } }));
  }
  assert.ok(map.rooms.length >= 4, `seed ${seed}: no chambers beside the tunnels`);
  // The main street is a tunnel the whole of its way (with water down the middle of it).
  for (let x = 5; x < 39; x++)
    assert.ok(
      [15, 16, 17].some((y) => ["floor", "liquid"].includes(made.ground[y * W + x]!)),
      `seed ${seed}: the street at ${x} has no tunnel`,
    );
}

// The manhole taken decides where the party comes out; the halls are the same.
const [first, second] = [down(0), down(1)];
assert.equal(first.ground, second.ground);
assert.equal(first.props, second.props);
assert.deepEqual(first.at, { x: 22, y: 20 });
assert.deepEqual(second.at, { x: 6, y: 16 });
assert.deepEqual(gameTownBelowWayUp(second), { settlementId: "s1", c: 0, x: 8.5, y: 16.5 });
assert.equal(gameTownBelowWayUp({ ...second, at: { x: 7, y: 16 } }), null);
// Opened by the story, it is the way nearest to where the party stood, on whichever map of the town.
assert.deepEqual(down().at, { x: 36, y: 6 });
// A town the party has not seen in 3D still has its sewers, laid out from their name.
assert.equal(gameTownBelowMap({ metadata: {}, below, seed: 5, id: "m" }).name, below.name);
// Its streets stay as they were first seen.
const kept = worldTownStreetsKept(metadata);
assert.equal(worldTownStreetsKeptWith(kept, { settlementId: "s1", streets: { ...streets, across: 9 } }), kept);
