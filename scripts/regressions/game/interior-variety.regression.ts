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

console.log("interior variety: ok");
