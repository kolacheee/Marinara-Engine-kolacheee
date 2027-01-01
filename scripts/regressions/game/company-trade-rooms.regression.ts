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
  brewery: /mashtun|steamer/,
  smithy: /forge/,
  apothecary: /workbench|counter/,
  outfitter: /cuttingtable|counter|clothesrail/,
  stable: /horsestall|carlift|carfloor/,
  bathhouse: /pool|treadmill/,
  gaming: /roulette|pooltable|arcade|cardtable/,
  escort: /weaponwall|armsrack/,
  enchanter: /workaltar|seance|ripperchair|arcane/,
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
assert.equal(venueOf("Talisman shop", "eastern")?.kind, "enchanter");
assert.equal(venueOf("gym", null)?.kind, "dojo", "a gym in the old days is a hall of arms");
// a bathhouse is one great bath shared by all, not a row of tubs (owner 2027-01-01)
for (const kit of [null, "scrap"]) {
  const bath = planVenue({ ...companyTradeRoom("bathhouse", kit), seed: 5 }, kit);
  const kinds = bath.floors[0].props.map((p: { type: string }) => p.type);
  assert.ok(kinds.includes("pool") && !kinds.includes("bathtub"), kinds.join(" "));
}
// each trade draws three floor plans by seed, and its furniture stands inside its rooms without piling up (business panel r1
// 2027-01-01: seeds 1 and 2 were one building)
type Prop = { type: string; x: number; y: number; w?: number; h?: number; walk?: number };
type Room = { x0: number; y0: number; x1: number; y1: number };
for (const kind of ["gym", "stable", "smithy", "baths", "guardhall", "enchanter", "brewery", "garage"])
  for (const kit of [null, "eastern", "modern", "cyber", "space", "scrap"]) {
    const shapes = new Set<string>();
    for (const seed of [1, 2, 3]) {
      const plan = planVenue({ kind, seed }, kit);
      const floor = plan.floors[0];
      shapes.add(
        floor.rooms
          .map((q: Room) => [q.x0, q.y0, q.x1, q.y1].join(","))
          .sort()
          .join(" "),
      );
      const taken = new Map<string, string>();
      for (const p of floor.props as Prop[]) {
        const w = p.w || 1,
          h = p.h || 1,
          where = `${kind} ${kit ?? "medieval"} seed ${seed}: ${p.type} at ${p.x},${p.y}`;
        assert.ok(
          p.x >= 0 && p.y >= 0 && p.x + w <= plan.Wi && p.y + h <= plan.Di,
          `${where} stands outside the walls`,
        );
        const room = floor.rooms.find(
          (q: Room) => p.x >= q.x0 && p.x + w - 1 <= q.x1 && p.y >= q.y0 && p.y + h - 1 <= q.y1,
        );
        assert.ok(room, `${where} straddles a wall`);
        if (p.walk) continue;
        for (let x = p.x; x < p.x + w; x++)
          for (let y = p.y; y < p.y + h; y++) {
            const had = taken.get(`${x},${y}`);
            assert.ok(!had, `${where} stands on ${had}`);
            taken.set(`${x},${y}`, p.type);
          }
      }
    }
    assert.equal(shapes.size, 3, `${kind} in ${kit ?? "medieval"} draws three floor plans`);
  }
console.log("company trade rooms: ok");

// the 1920s agency keeps no CCTV: a wire room with its switchboard (business panel r2 2027-01-01)
for (const seed of [1, 2, 3]) {
  const kinds = planVenue({ kind: "guardhall", period: "twenties", seed }, "modern").floors[0].props.map(
    (p: Prop) => p.type,
  );
  assert.ok(
    kinds.includes("switchboard") && !kinds.includes("monitorwall") && !kinds.includes("serverrack"),
    kinds.join(" "),
  );
}
