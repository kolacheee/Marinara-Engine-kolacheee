/**
 * Interiors vary from building to building (fork, 2026-12-30 panels).
 *
 *   - Each building takes a colour palette from a family chosen by what it is (kind, wealth, trade), with its own
 *     picks by seed: two houses of the same family at different seeds or ids do not all share one finish.
 *   - A smith's house, a patrician house, an inn and a guildhall come from different families.
 *   - Every setting kit gets a palette too (wall and floor tints, its own cloth set).
 */
import assert from "node:assert/strict";

const { medievalPalette, kitPalette, familyOf } = await import("../../../packages/client/src/lib/hd2d/palette.js");

const house = (id: number, extra: Record<string, unknown> = {}) => ({
  H: { id },
  Wi: 10,
  Di: 7,
  seed: 3,
  tier: "artisan",
  ...extra,
});
const finish = (p: { wall: number; beam: number; cloth: number[] }) => `${p.wall}/${p.beam}/${p.cloth.join(",")}`;

// the same kind of house, eight ids: several different finishes
const smiths = new Set(Array.from({ length: 8 }, (_, i) => finish(medievalPalette(house(i + 1, { trade: "smith" })))));
assert.ok(smiths.size >= 4, `eight smiths' houses should not share one finish (got ${smiths.size})`);

// a civic building whose id is a word still varies by seed
const halls = new Set(
  [1, 2, 3, 4, 5, 6].map((seed) =>
    finish(medievalPalette({ H: { id: "guild" }, kind: "guildhall", tier: "civic", Wi: 22, Di: 16, seed })),
  ),
);
assert.ok(halls.size >= 3, `a guildhall at six seeds should not share one finish (got ${halls.size})`);

// families follow what the building is
assert.equal(familyOf(house(1, { trade: "smith" })), "smith");
assert.equal(familyOf(house(1, { tier: "patrician" })), "patrician");
assert.equal(familyOf({ H: { id: 1, inn: true }, tier: "merchant" }), "inn");
assert.equal(familyOf({ kind: "guildhall", tier: "civic" }), "civic");
assert.equal(familyOf({ venue: { kind: "magetower" } }), "mage");

// setting kits
for (const kit of ["modern", "cyber", "space", "scrap", "eastern"]) {
  const looks = new Set(Array.from({ length: 8 }, (_, i) => JSON.stringify(kitPalette(kit, house(i + 1)))));
  assert.ok(looks.size >= 3, `${kit}: eight houses should get several palettes (got ${looks.size})`);
}

// inns of every size get a plan: a taproom full of tables, guest chambers upstairs (wide inns once got no plan at all)
const { planInterior } = await import("../../../packages/client/src/lib/hd2d/interior.js");
for (const [W, D, st] of [
  [3, 2, 2],
  [4, 2, 2],
  [4, 3, 3],
  [5, 3, 2],
  [2, 2, 1],
]) {
  for (const seed of [1, 2]) {
    const H = {
      id: 5 + seed,
      W,
      D,
      st,
      dist: "rich",
      doorA: W * 0.75,
      out: { l: true, r: true, b: true },
      timber: true,
      inn: true,
    };
    const pl = planInterior(H, { seed });
    assert.ok(pl.floors.length > 0, `inn ${W}x${D}x${st} seed ${seed} has no plan`);
    const ground = pl.floors.find((F: { f: number }) => F.f === 0);
    assert.ok(
      ground.props.filter((p: { type: string }) => p.type === "table").length >= 2,
      `inn ${W}x${D}x${st}: a taproom has tables`,
    );
    if (st >= 2)
      assert.ok(
        pl.floors.some((F: { rooms: { t: string }[] }) => F.rooms.some((q) => q.t === "guest")),
        `inn ${W}x${D}x${st}: guest chambers upstairs`,
      );
    assert.ok(
      !pl.floors.some((F: { props: { type: string }[] }) => F.props.some((p) => p.type === "bunk")),
      "no bunk beds in a medieval inn",
    );
  }
}

console.log("interior variety: ok");
