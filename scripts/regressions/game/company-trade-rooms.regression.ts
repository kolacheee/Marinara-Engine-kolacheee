/**
 * Every company trade has a room in every setting (fork, business plan asset step 2027-01-01).
 *
 *   - companyTradeRoom answers each of COMPANY_TRADES in each interior kit (medieval, eastern, modern, the 1920s over it,
 *     cyber, space, scrap) with a venue plan or a town planner that builds.
 *   - Each room holds its trade's own gear: a gym its running machines and squat rack, a stable its stalls, a smithy its
 *     forge, a hired swords' hall its weapons, an enchanter its bench, a brewery its mash tun, a taproom its counter.
 *   - The company's own names lead there: "Gym and spa" is a gym in a modern town, "Livery stable" a stable.
 */
import assert from "node:assert/strict";

const { COMPANY_TRADES } = await import("../../../packages/shared/src/features/game-business.ts");
const { companyTradeRoom, planVenue, venueOf } = await import("../../../packages/client/src/lib/hd2d/venues.js");
const { PLANNERS } = await import("../../../packages/client/src/lib/hd2d/buildings.js");

const KITS: [string | null, string | null][] = [
  [null, null],
  ["eastern", null],
  ["modern", null],
  ["modern", "twenties"],
  ["cyber", null],
  ["space", null],
  ["scrap", null],
];
const GEAR: Record<string, RegExp> = {
  tavern: /counter|bartop/,
  food: /coffeebar|counter|stove|hearth/,
  brewery: /mashtun/,
  smithy: /forge/,
  apothecary: /workbench|counter/,
  outfitter: /cuttingtable|counter|clothesrail/,
  stable: /horsestall|carlift|carfloor/,
  bathhouse: /pool|treadmill/,
  gaming: /roulette|pooltable|arcade|cardtable/,
  escort: /weaponwall|armsrack/,
  enchanter: /enchantbench/,
};
for (const trade of COMPANY_TRADES) {
  for (const [kit, period] of KITS) {
    const v = companyTradeRoom(trade, kit, period);
    assert.ok(v, `${trade} in ${kit ?? "medieval"}${period ? " 1920s" : ""} has a room`);
    const plan = v.planner ? PLANNERS[v.planner]({ kit, seed: 3 }) : planVenue({ ...v, seed: 3 }, kit);
    const kinds = plan.floors.flatMap((floor: { props: { type: string }[] }) => floor.props.map((prop) => prop.type));
    assert.ok(
      kinds.some((kind: string) => GEAR[trade]!.test(kind)),
      `${trade} in ${kit ?? "medieval"}${period ? " 1920s" : ""} holds its gear: ${[...new Set(kinds)].join(" ")}`,
    );
  }
}
const gym = planVenue({ ...venueOf("Gym and spa", "modern"), seed: 2 }, "modern");
assert.equal(gym.venue, "gym");
for (const piece of ["treadmill", "squatrack", "dumbbells", "lockers"])
  assert.ok(
    gym.floors[0].props.some((p: { type: string }) => p.type === piece),
    piece,
  );
assert.equal(venueOf("Livery stable", null)?.kind, "stable");
assert.equal(venueOf("Sellsword hall", null)?.kind, "guardhall");
assert.equal(venueOf("Security firm", "modern")?.kind, "guardhall");
assert.equal(venueOf("Machine shop", "modern")?.kind, "smithy");
assert.equal(venueOf("Talisman shop", "eastern")?.trade, "enchanter");
assert.equal(venueOf("gym", null)?.kind, "dojo", "a gym in the old days is a hall of arms");
// a bathhouse is one great bath shared by all, not a row of tubs (owner 2027-01-01)
for (const kit of [null, "scrap"]) {
  const bath = planVenue({ ...companyTradeRoom("bathhouse", kit), seed: 5 }, kit);
  const kinds = bath.floors[0].props.map((p: { type: string }) => p.type);
  assert.ok(kinds.includes("pool") && !kinds.includes("bathtub"), kinds.join(" "));
}
console.log("company trade rooms: ok");
