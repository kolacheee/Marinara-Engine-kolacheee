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

// Members' own rooms (owner 2027-01-02): one sleeper repaints the room and brings two things of theirs; sharers only
// dress their own corner, a rug and one thing each, and nobody repaints; tastes come from the card
{
  const { styleBedrooms, flairOf } = await import("../../../packages/client/src/lib/hd2d/room-flair.js");
  const plan = () => ({
    floors: [
      {
        f: 0,
        rooms: [{ id: 0, t: "chamber", x0: 0, y0: 0, x1: 4, y1: 4 }],
        doors: [{ e: "h,2,5" }],
        props: [{ type: "bed", room: 0, x: 0, y: 0, w: 1, h: 2, rot: 0 }] as Array<Record<string, unknown>>,
      },
    ],
  });
  assert.equal(flairOf("Aldric", "a devout cleric").taste, "faith");
  assert.equal(flairOf("Tomas", "veteran soldier").taste, "arms");
  const alone = plan();
  const solo = styleBedrooms(alone, [[{ name: "Aldric", about: "a devout cleric" }]]);
  assert.deepEqual(
    solo.map((s: { shared: boolean }) => s.shared),
    [false],
  );
  const added = alone.floors[0]!.props.filter((p) => p.flair);
  assert.ok(
    added.some((p) => p.type === "flairpaint"),
    "one sleeper repaints",
  );
  assert.ok(added.some((p) => p.type === "flairicon"));
  assert.ok(alone.floors[0]!.props[0]!.cover !== undefined, "their coverlet on the bed");
  const two = plan();
  styleBedrooms(two, [
    [
      { name: "Mira", about: "a bard" },
      { name: "Tomas", about: "veteran soldier" },
    ],
  ]);
  const shared = two.floors[0]!.props.filter((p) => p.flair);
  assert.ok(!shared.some((p) => p.type === "flairpaint"), "sharers don't repaint");
  assert.deepEqual(
    ["Mira", "Tomas"].map((n) => shared.filter((p) => p.flair === n && p.type === "flairrug").length),
    [1, 1],
  );
  assert.ok(shared.some((p) => p.type === "flairlute") && shared.some((p) => p.type === "flairarms"));
  // the painted dado stops at the doorway (owner 2027-01-02: it ran across the door)
  assert.deepEqual(added.find((p) => p.type === "flairpaint")?.gaps, ["b2"]);
  // the room takes the colours chosen for their clothes, and a keepsake of their own people
  const dwarf = plan();
  styleBedrooms(dwarf, [[{ name: "Aldric", about: "a devout cleric", wears: { colour: "#2f5f8f", accent: "#c89a3a", people: "dwarf" } }]]);
  const held = dwarf.floors[0]!.props.filter((p) => p.flair);
  assert.ok(held.some((p) => ["flairhold", "flairaxes", "flairanvil"].includes(p.type as string)), "a dwarf brings something dwarven");
  assert.equal(held.find((p) => p.type === "flairpaint")?.colour, 0x2f5f8f);
  assert.equal(flairOf("Tomas", "a veteran orc soldier").culture, "trophy");
  // their bed is made as their people make beds (the models thread's household sets)
  assert.equal(dwarf.floors[0]!.props[0]!.people, "dwarf");
  assert.equal(typeof dwarf.floors[0]!.props[0]!.style, "number");
  assert.equal(flairOf("Mira", "a wandering bard").culture, null);
  // build mode: a piece moves only inside its room, off other pieces and off the cells a door needs
  const { whyNot, movePiece } = await import("../../../packages/client/src/lib/hd2d/build-mode.js");
  const room = plan(), F = room.floors[0]!, bed = F.props[0]!;
  F.props.push({ type: "chest", room: 0, x: 4, y: 0, w: 1, h: 1, rot: 0 });
  assert.equal(whyNot(F, bed, 4, 0), "taken");
  assert.equal(whyNot(F, bed, 2, 2), "door", "two cells in front of a door stay clear");
  assert.equal(whyNot(F, bed, 4, 4), "room");
  assert.equal(movePiece(F, bed, 1, 1), null);
  assert.deepEqual([bed.x, bed.y], [1, 1]);
  assert.equal(movePiece(F, bed, 0, 0, true), null, "turned in place");
  assert.deepEqual([bed.w, bed.h, bed.rot], [2, 1, 1]);
  // owner 2027-01-02: in a full room a member moves an old piece out to another room instead of going without, and
  // keeps the chest by their bed
  const tight = {
    floors: [
      {
        f: 0,
        rooms: [
          { id: 0, t: "chamber", x0: 0, y0: 0, x1: 2, y1: 2 },
          { id: 1, t: "hall", x0: 3, y0: 0, x1: 6, y1: 2 },
        ],
        doors: [{ e: "v,3,1" }],
        props: [
          { type: "bed", room: 0, x: 0, y: 1, w: 1, h: 2, rot: 0 },
          { type: "chest", room: 0, x: 1, y: 2, w: 1, h: 1, rot: 0 },
          { type: "cupboard", room: 0, x: 2, y: 2, w: 1, h: 1, rot: 0 },
          { type: "shelf", room: 0, x: 2, y: 0, w: 1, h: 1, rot: 0 },
        ] as Array<Record<string, unknown>>,
      },
    ],
  };
  const [bram] = styleBedrooms(tight, [[{ name: "Bram", about: "", wears: { people: "dwarf" } }]]);
  assert.ok(bram.moved.length > 0 && bram.moved.every((m: { to: number }) => m.to === 1), "old pieces went to the hall");
  assert.equal(tight.floors[0]!.props.find((p) => p.type === "chest")?.room, 0, "the bedside chest stays");
  // real bedrooms come before a pallet in the goods room
  const house = {
    floors: [
      { f: 0, rooms: [{ id: 0, t: "goods", x0: 0, y0: 0, x1: 3, y1: 3 }], doors: [], props: [{ type: "pallet", room: 0, x: 0, y: 0, w: 1, h: 2, rot: 0 }] as Array<Record<string, unknown>> },
      { f: 1, rooms: [{ id: 0, t: "chamber", x0: 0, y0: 0, x1: 3, y1: 3 }], doors: [], props: [{ type: "bed", room: 0, x: 0, y: 0, w: 1, h: 2, rot: 0 }] as Array<Record<string, unknown>> },
    ],
  };
  assert.equal(styleBedrooms(house, [[{ name: "Ada", about: "" }]])[0].floor, 1);
  // step 3: a new piece goes where it first fits; a bedroom wants storage; paint and floor are drawn, never kept
  const { placeNew, roomWants, decorRooms, snapshot } = await import("../../../packages/client/src/lib/hd2d/build-mode.js");
  const shop = plan(), S = shop.floors[0]!, R = S.rooms[0]! as Record<string, unknown> & { id: number; x0: number; y0: number; x1: number; y1: number };
  assert.deepEqual(roomWants(S, R), ["chest"], "a bedroom with a bed wants somewhere to keep things");
  const got = placeNew(S, R, "chest", { fresh: 1 });
  assert.ok(got.piece && !whyNot({ ...S, props: S.props.filter((p) => p !== got.piece) }, got.piece, got.piece.x, got.piece.y));
  assert.deepEqual(roomWants(S, R), []);
  Object.assign(R, { paint: "sage", floor: "boards" });
  decorRooms(shop);
  assert.ok(S.props.some((p) => p.type === "roompaint") && S.props.some((p) => p.type === "roomfloor"));
  assert.ok(!snapshot(shop)[0]!.props.some((p: { type: string }) => /^room/.test(p.type)), "drawn decor isn't saved as pieces");
  const { buildingPiecePrice, buildingLayoutWith } = await import("../../../packages/shared/src/index.js");
  assert.ok(buildingPiecePrice("chair", 1, 1, "masterwork", 10) > buildingPiecePrice("chair", 1, 1, "plain", 10));
  assert.deepEqual(buildingLayoutWith(undefined, "0:1", { paint: "sage", floor: "lava" }).rooms, { "0:1": { paint: "sage" } });
  // palette colours and wall finishes (owner 2027-01-02): a picked colour, a finish and a floor colour are kept, junk isn't
  assert.deepEqual(
    buildingLayoutWith(undefined, "0:1", { paint: "#A0B0C0", wall: "brick", floor: "tile", floorTint: "#112233" }).rooms,
    { "0:1": { paint: "#a0b0c0", wall: "brick", floor: "tile", floorTint: "#112233" } },
  );
  assert.deepEqual(buildingLayoutWith(undefined, "0:1", { paint: "red; x", wall: "gold", floorTint: "blue" }).rooms, {});
  Object.assign(R, { paint: "#3366cc", wall: "stripes", floorTint: "#884422" });
  decorRooms(shop);
  const wallPiece = S.props.find((p) => p.type === "roompaint"), floorPiece = S.props.find((p) => p.type === "roomfloor");
  assert.equal(wallPiece?.colour, 0x3366cc, "a picked wall colour is drawn");
  assert.equal(wallPiece?.finish, "stripes", "the wall finish is drawn");
  assert.equal(floorPiece?.tint, "#884422", "the floor colour is drawn");
  {
    const { buildingPieceClean } = await import("../../../packages/shared/src/index.js");
    const kept = buildingPieceClean({ type: "bed", x: 1, y: 1, w: 2, h: 2, rot: 0, tint: { frame: "#F4EFE4", fabric2: "#c8847a", glow: "#ffffff", fabric: "red" } });
    assert.deepEqual(kept?.tint, { frame: "#f4efe4", fabric2: "#c8847a" }, "a piece's part colors are kept when a layout is saved (playtest 2027-01-02)");
  }
  // step 4: the company's rules read an arranged building's pieces
  const sh = await import("../../../packages/shared/src/index.js");
  const arranged = {
    rooms: { "0:1": { name: "Loft", paint: "sky", floor: "carpet" } },
    floors: [
      {
        f: 0,
        props: [
          { type: "kingbed", x: 0, y: 0, w: 2, h: 2, rot: 0, room: 1, made: "masterwork" },
          { type: "bunk", x: 3, y: 0, w: 1, h: 2, rot: 0, room: 2 },
          { type: "coffer", x: 4, y: 0, w: 1, h: 1, rot: 0, room: 2 },
          { type: "candlestand", x: 5, y: 0, w: 1, h: 1, rot: 0, room: 2 },
          ...["fine", "fine", "masterwork", "masterwork"].map((made, i) => ({ type: "chair", x: i, y: 3, w: 1, h: 1, rot: 0, room: 1, made })),
        ],
      },
    ],
  };
  assert.equal(sh.buildingLayoutBeds(arranged), 4);
  assert.equal(sh.buildingLayoutBeds({}), null, "never arranged: the building's own count stands");
  assert.deepEqual(
    sh.buildingLayoutSleepRooms(arranged)!.map((r) => [r.label, r.beds, r.quality]),
    [["Loft", 2, "fine"], ["Room 2", 2, "plain"]],
  );
  assert.equal(sh.buildingLayoutLamps(arranged), 1);
  assert.equal(sh.buildingLayoutStore(arranged), 8);
  assert.equal(sh.buildingLayoutComfort(arranged), 1);
  assert.ok(sh.buildingLayoutHasSafe(arranged));
  // step 5: a wall splits a room with a door between and the pieces follow their half; taking it down joins them again
  const { applyWalls, splitAt, joinable } = await import("../../../packages/client/src/lib/hd2d/build-mode.js");
  const hall = { floors: [{ f: 0, rooms: [{ id: 0, t: "hall", x0: 0, y0: 0, x1: 9, y1: 6 }], doors: [{ e: "h,5,0", x: 5, y: 0, a: -1, b: 0 }] as Array<Record<string, unknown>>, props: [{ type: "chest", x: 8, y: 3, w: 1, h: 1, rot: 0, room: 0 }] as Array<Record<string, unknown>> }] };
  const cut = splitAt(hall.floors[0]!.rooms[0]!);
  assert.deepEqual(cut, { axis: "v", at: 5 });
  applyWalls(hall, [{ f: 0, op: "split", room: 0, ...cut }]);
  const H = hall.floors[0]!;
  assert.equal(H.rooms.length, 2);
  assert.ok(H.doors.some((d) => d.a === 0 && d.b === 1), "a door between the halves");
  assert.equal(H.props[0]!.room, 1, "the chest is in the new room");
  assert.deepEqual(joinable(H, H.rooms[0]!).map((r: { id: number }) => r.id), [1]);
  applyWalls(hall, [{ f: 0, op: "merge", a: 0, b: 1 }]);
  assert.equal(H.rooms.length, 1);
  assert.equal(H.props[0]!.room, 0);
  const due: Record<string, unknown> = { wallsPending: [{ f: 0, op: "merge", a: 0, b: 1, ready: 5 }, { f: 0, op: "split", room: 0, axis: "v", at: 5, ready: 9 }] };
  assert.ok(!sh.buildingWallsDue(due, 4));
  assert.ok(sh.buildingWallsDue(due, 6));
  assert.equal((due.walls as unknown[]).length, 1);
  assert.equal((due.wallsPending as unknown[]).length, 1);
  // damage and loss: thieves force the coffer first; a broken piece gives nothing until mended (a quarter of its price)
  const hurt = { floors: [{ f: 0, props: [
    { type: "bed", x: 0, y: 0, w: 1, h: 2, rot: 0, room: 0 }, { type: "coffer", x: 2, y: 0, w: 1, h: 1, rot: 0, room: 0 },
    { type: "rug", x: 3, y: 0, w: 2, h: 2, rot: 0, room: 0, walk: 1 }, { type: "hearth", x: 6, y: 0, w: 2, h: 1, rot: 0, room: 0 },
  ] }] };
  assert.deepEqual(sh.buildingLayoutBreak(hurt, 1, () => 0.9, /coffer/), ["coffer"]);
  assert.ok(!sh.buildingLayoutHasSafe(hurt), "a forced coffer keeps nothing");
  assert.deepEqual(sh.buildingLayoutBreak(hurt, 3, () => 0.5), ["bed"], "rugs and fixtures don't break");
  assert.equal(sh.buildingLayoutBeds(hurt), 0);
  assert.equal(sh.buildingLayoutBroken(hurt), 2);
  assert.deepEqual(sh.buildingLayoutBreak({}, 2, () => 0), [], "never arranged: nothing on record to break");
  assert.equal(sh.buildingPieceMendPrice("bed", 1, 2, undefined, 20), Math.round(sh.buildingPiecePrice("bed", 1, 2, "plain", 20) / 4));
  assert.ok(sh.buildingPieceMendPrice("bed", 1, 2, "masterwork", 20) > sh.buildingPieceMendPrice("bed", 1, 2, "plain", 20));
  // live music (owner 2027-01-02): a player in a guest trade's house-sized room, a stage anywhere it stands, none when closed
  assert.equal(sh.companyBusinessMusic({ trade: "tavern", kind: "home" }), "player");
  assert.equal(sh.companyBusinessMusic({ trade: "tavern", kind: "storefront" }), "none", "a small shopfront has no room");
  assert.equal(sh.companyBusinessMusic({ trade: "smithy", kind: "workshop" }), "none");
  const staged = { trade: "food" as const, kind: "stall", layout: { floors: [{ props: [{ type: "stage" }] }] } };
  assert.equal(sh.companyBusinessMusic(staged), "stage");
  assert.equal(sh.companyBusinessMusic(staged, false), "none");
  assert.equal(sh.companyBusinessMusic({ ...staged, layout: { floors: [{ props: [{ type: "stage", broken: true }] }] } }), "none");
  assert.ok(sh.buildingCataloguePiece("stage"));
  // yards: outdoor seats, a woodpile's store and a garden's comfort count even in a building never arranged inside
  const yard = { yard: ["yardtable", "yardbench", "woodpile", "yardgarden", "nonsense"] };
  assert.equal(sh.buildingYardSeats(yard), 6);
  assert.equal(sh.buildingLayoutStore(yard), 8);
  assert.equal(sh.buildingLayoutComfort({ yard: Array(8).fill("yardgarden") }), 1);
  assert.equal(sh.buildingYardPiece("nonsense"), null);
  assert.ok(sh.buildingYardPrice("yardtable", 20) > sh.buildingYardPrice("yardbench", 20));
}
