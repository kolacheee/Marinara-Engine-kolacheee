/**
 * Inside buildings.
 *
 *   - Every building in every starter world's towns has rooms that hold together: walls round them, the
 *     way out in the main room's bottom wall, furniture only on the floor and never on a doorway, every
 *     room and everyone's spot reachable from the way in, a bed for each person who lives there and a
 *     spot for each person who works there (up to the most a building seats).
 *   - The same building gives the same rooms, and the rooms are pinned: a change to how they lay out must
 *     bump WORLD_INTERIOR_VERSION (rooms are laid out when asked for, not kept in a world's snapshot).
 *   - A part of town (a quarter, a district, a neighbourhood) has no rooms.
 *   - What a building is furnished as follows its trade, tags and name, across settings.
 *   - A tavern's people keep it in the evening; at dusk the rest of the town is in the square, a tavern
 *     or home; by day and at night nothing changed.
 *   - Rooms made by hand are the building's in the 3D town while they fit it, a place the maker added has rooms,
 *     and the 3D rooms' plan keeps every room, doorway and piece of furniture as they were drawn.
 *   - The rooms come through their route, and a walk's next turn tells the Game Master what is inside, in
 *     the setting's words.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

import {
  WORLD_GENERATOR_VERSION,
  WORLD_INTERIOR_VERSION,
  WORLD_INTERIOR_BACK_WALL,
  WORLD_INTERIOR_DECOR_COUNT,
  WORLD_WALL_FURNITURE,
  WORLD_BED_FURNITURE,
  WORLD_INTERIOR_RUG_SIZES,
  WORLD_STARTER_KITS,
  WORLD_TILE_IDS,
  WORLD_INTERIOR_WALL_LIGHT,
  WORLD_FURNITURE,
  checkWorldBrief,
  compileGameWorld,
  createConnectionSchema,
  layOutInterior,
  parseWorldKit,
  worldBuildingHasRooms,
  worldNamedPlaceUse,
  worldInterior,
  worldInteriorByHand,
  worldInteriorPeopleAt,
  worldInteriorUse,
  worldInteriorWords,
  worldInteriorWallPiece,
  worldBeds,
  worldInteriorSprites,
  worldFurnitureOfTile,
  worldFurnitureInspectWords,
  WORLD_TILE_IDS,
  worldTown,
  worldTownWhere,
  worldEditsEmpty,
  worldEditsVersioned,
  worldEditsSchema,
  worldInteriorEditIssues,
  WORLD_HAND_ROOM_MAX,
  type GameWorld,
  type WorldInterior,
  type WorldTown,
} from "../../packages/shared/src/index.js";
import { startFakeProvider } from "./fixtures/fake-provider.js";
import { makeTempStore } from "./fixtures/temp-store.js";

import { planByHand } from "../../packages/client/src/lib/hd2d/rooms-by-hand.js";

const store = makeTempStore("world-interiors");
const { default: Fastify } = await import("../../packages/server/node_modules/fastify/fastify.js");
const { getDB, closeDB } = await import("../../packages/server/src/db/connection.js");
const { createChatsStorage } = await import("../../packages/server/src/services/storage/chats.storage.js");
const { createConnectionsStorage } = await import("../../packages/server/src/services/storage/connections.storage.js");
const { gameRoutes } = await import("../../packages/server/src/routes/game.routes.js");
const { generateRoutes } = await import("../../packages/server/src/routes/generate.routes.js");

const gameOf = (id: string, seed: number, generatorVersion?: number): GameWorld => {
  const parsed = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === id)!);
  assert.ok(parsed.ok);
  const kit = parsed.kit;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "x",
    peopleNames: kit.cultures.map((culture) => ({
      culture: culture.id,
      given: ["Ama", "Tobin", "Hesk", "Mira", "Oswin", "Bryn", "Calla", "Doran"],
      family: ["Holt", "Drey", "Marrow", "Vane"],
      order: "given-family" as const,
    })),
  });
  assert.ok(checked.ok);
  const inputs = { kit, seed, grounding: "expand" as const, brief: checked.brief, generatorVersion };
  return { ...inputs, world: compileGameWorld(inputs) };
};

/** Checks one building's rooms hold together; returns nothing, throws on the first fault. */
function checkRooms(town: WorldTown, interior: WorldInterior, label: string): void {
  const { width, height, ground } = interior;
  assert.equal(ground.length, width * height, `${label}: the rooms fill the building`);
  const at = (x: number, y: number) => ground[y * width + x];
  for (let x = 0; x < width; x++) {
    assert.ok(at(x, 0) === "#", `${label}: walled along the top`);
    assert.ok(at(x, height - 1) === "#" || at(x, height - 1) === "D", `${label}: walled along the bottom`);
  }
  for (let y = 0; y < height; y++) assert.ok(at(0, y) === "#" && at(width - 1, y) === "#", `${label}: walled sides`);
  assert.equal(at(interior.door.x, interior.door.y), "D", `${label}: the way out is marked`);
  assert.equal(interior.door.y, height - 1, `${label}: the way out is in the bottom wall`);
  assert.equal([...ground].filter((c) => c === "D").length, 1, `${label}: one way out`);
  const main = interior.rooms[0]!;
  assert.equal(main.use, "main");
  assert.ok(interior.door.x >= main.x && interior.door.x < main.x + main.w, `${label}: out of the main room`);
  const pieces = new Map<number, string>();
  for (const piece of interior.furniture) {
    assert.ok(WORLD_FURNITURE.includes(piece.kind), `${label}: a known piece`);
    // On the floor (a hearth, shelves, a bookcase or a lamp on the row before a back wall, drawn back
    // against it).
    assert.equal(at(piece.x, piece.y), ".", `${label}: ${piece.kind} on the floor`);
    const cell = piece.y * width + piece.x;
    assert.ok(!pieces.has(cell), `${label}: two pieces in one place`);
    pieces.set(cell, piece.kind);
  }
  const beds = worldBeds(interior.furniture);
  // Reachable from the step inside the way out, over floor nothing stands on.
  const seen = new Set<number>();
  const queue = [(interior.door.y - 1) * width + interior.door.x];
  assert.ok(!pieces.has(queue[0]!), `${label}: the way in is clear`);
  while (queue.length) {
    const cell = queue.pop()!;
    if (seen.has(cell)) continue;
    seen.add(cell);
    const [x, y] = [cell % width, Math.floor(cell / width)];
    for (const [nx, ny] of [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ] as const) {
      const next = ny * width + nx;
      const c = at(nx, ny);
      if ((c === "." || c === "d") && !pieces.has(next)) queue.push(next);
    }
  }
  const reachable = (x: number, y: number) =>
    seen.has(y * width + x) ||
    [
      [x + 1, y],
      [x - 1, y],
      [x, y + 1],
      [x, y - 1],
    ].some(([nx, ny]) => seen.has(ny! * width + nx!));
  for (const room of interior.rooms) {
    let any = false;
    for (let y = room.y; y < room.y + room.h && !any; y++)
      for (let x = room.x; x < room.x + room.w && !any; x++) any = seen.has(y * width + x);
    assert.ok(any, `${label}: the ${room.use} room is reachable`);
  }
  for (const [id, seat] of Object.entries(interior.seats)) {
    assert.equal(at(seat.x, seat.y), ".", `${label}: ${id}'s spot is on the floor`);
    const on = pieces.get(seat.y * width + seat.x);
    assert.ok(
      on === undefined || WORLD_BED_FURNITURE.includes(on as never),
      `${label}: ${id} stands on nothing but a bed`,
    );
    // A bed is reached at any cell of it.
    const bed = beds.find((each) => each.cells.some((cell) => cell.x === seat.x && cell.y === seat.y));
    assert.ok(
      reachable(seat.x, seat.y) || bed?.cells.some((cell) => reachable(cell.x, cell.y)),
      `${label}: ${id}'s spot is reachable`,
    );
  }
  // Beds whole: a double bed two cells across and two long, a bunk bed two across standing a row deep, two
  // never sharing a spot.
  for (const bed of beds) {
    if (bed.kind === "bed_double") assert.ok(bed.w === 2 && bed.h === 2, `${label}: a whole double bed`);
    if (bed.kind === "bed_bunk") assert.ok(bed.w === 2 && bed.h === 1, `${label}: a whole bunk bed, standing`);
  }
  const spots = Object.values(interior.seats).map((seat) => `${seat.x},${seat.y}`);
  assert.equal(new Set(spots).size, spots.length, `${label}: one person to a spot`);
  // Each resident has a bed and each worker a spot, up to the most a building seats (eight of each).
  const building = town.buildings.find((each) => each.id === interior.buildingId)!;
  const residents = building.people.filter((id) => town.homeOf[id] === building.id).slice(0, 8);
  for (const id of residents) {
    const seat = interior.seats[id];
    assert.ok(seat, `${label}: ${id} has a bed`);
    assert.ok(
      WORLD_BED_FURNITURE.includes(pieces.get(seat.y * width + seat.x) as never),
      `${label}: ${id} sleeps in a bed`,
    );
  }
  const workers = building.people
    .filter((id) => town.workOf[id] === building.id || (town.homeOf[id] !== building.id && building.kind !== "home"))
    .slice(0, 8);
  for (const id of workers) assert.ok(interior.seats[id], `${label}: ${id} has a spot`);
}

try {
  // ── Rooms made by hand, in the 3D town ──
  for (const kit of WORLD_STARTER_KITS) {
    const game = gameOf(kit.id, 31);
    const settlement = game.world.places.find((place) => place.rank !== undefined)!;
    const layer = game.kit.layers[settlement.depth + 1]?.id ?? settlement.layer;
    const place = { id: "e1", name: "The Gilded Goose Inn", layer, parentId: settlement.id, at: settlement.at };
    const withInn = { ...game, edits: { editsVersion: 3 as const, added: [place] } };
    const added = { ...withInn, world: compileGameWorld(withInn) };
    const inn = worldTown(added, settlement.id)!.buildings.find((each) => each.placeId === place.id);
    if (inn) assert.ok(worldBuildingHasRooms(added, inn), `${kit.id}: a place its maker added has rooms`);
    else assert.notEqual(kit.id, "high_fantasy", "the inn stands in its town");
    const town = worldTown(game, settlement.id)!;
    for (const building of town.buildings) {
      const rooms = worldInterior(game, town, building.id);
      if (!rooms || rooms.width > WORLD_HAND_ROOM_MAX || rooms.height > WORLD_HAND_ROOM_MAX) continue;
      const label = `${kit.id} ${building.id}`;
      assert.equal(worldInteriorByHand(game, town, building.id), null, `${label}: nobody made them by hand`);
      const { width, height, ground, furniture, use } = rooms;
      const entry = { settlement: settlement.id, building: building.id, width, height, use, ground, furniture };
      const byHand = (interior: object): GameWorld => ({
        ...game,
        edits: { editsVersion: 3, interiors: [{ ...entry, ...interior }] } as never,
      });
      const made = worldInteriorByHand(byHand({}), town, building.id);
      assert.equal(made?.ground, ground, `${label}: the rooms as drawn`);
      const stale = byHand({ ground: undefined, width: width + 1, furniture: furniture.slice(1) });
      assert.equal(worldInteriorByHand(stale, town, building.id), null, `${label}: made for other rooms`);
      const [floor] = planByHand(made!).floors as Array<{
        rooms: unknown[];
        doors: Array<{ a: number; b: number }>;
        props: Array<{ w: number; h: number }>;
        rugs: Array<{ w: number; h: number }>;
      }>;
      assert.equal(floor!.rooms.length, made!.rooms.length, `${label}: every room`);
      assert.equal(floor!.doors.length, 1 + [...ground].filter((c) => c === "d").length, `${label}: every doorway`);
      const covered = [...floor!.props, ...floor!.rugs].reduce((sum, piece) => sum + piece.w * piece.h, 0);
      assert.equal(covered, made!.furniture.length, `${label}: every piece of furniture, once`);
    }
  }

  // ── Every building of every starter world, laid out ──
  // The pinned rooms are generator 2's towns (generator 3 only sets their lots back a cell, which moves
  // which building stands where, never how a building's rooms lay out); generator 3's are checked too.
  const pinned = createHash("sha256");
  let buildings = 0;
  let decorations = 0;
  const kinds = new Set<string>();
  const drawnAs = new Set<string>();
  let dividers = 0;
  let desksSeated = 0;
  let lights = 0;
  for (const [kit, version] of WORLD_STARTER_KITS.flatMap((kit) =>
    [2, WORLD_GENERATOR_VERSION].map((version) => [kit, version] as const),
  )) {
    const game = gameOf(kit.id, 31, version);
    for (const settlement of game.world.places.filter((place) => place.rank !== undefined)) {
      const town = worldTown(game, settlement.id)!;
      for (const building of town.buildings) {
        const label = `${kit.id} ${settlement.name} ${building.id}`;
        const interior = layOutInterior(game, town, building);
        assert.deepEqual(layOutInterior(game, town, building), interior, `${label}: the same rooms each time`);
        checkRooms(town, interior, label);
        // (the pin covers the kits it was taken on; a kit added since is checked, not pinned)
        if (version === 2 && !["zombie_outbreak", "nuclear_winter", "drowned_world", "gothic_horror", "small_town_horror", "wild_west", "feudal_japan", "joseon_korea", "derelict_space", "victorian", "norse_saga", "arabian_nights", "pirate_isles"].includes(kit.id)) pinned.update(JSON.stringify(interior));
        // Seen three-quarters on: each room's back wall two cells deep; decorations on a face (a wall with
        // floor below it, or the wall above that), never behind a tall piece standing against it.
        for (const room of interior.rooms)
          for (let x = room.x; x < room.x + room.w; x++)
            for (let dy = 1; dy <= WORLD_INTERIOR_BACK_WALL; dy++)
              assert.equal(interior.ground[(room.y - dy) * interior.width + x], "#", `${label}: a deep back wall`);
        for (const { x, y, pick } of interior.decor) {
          const below = (dy: number) => interior.ground[(y + dy) * interior.width + x];
          assert.ok(pick >= 0 && pick < WORLD_INTERIOR_DECOR_COUNT, label);
          // Only on the upper row of a face, two cells above the floor: never its lower row (floor right
          // below) nor the first floor row.
          assert.ok(below(0) === "#" && below(1) === "#" && below(2) === ".", `${label}: decor high on a face`);
          assert.ok(
            !interior.furniture.some(
              (piece) =>
                piece.x === x && (piece.y === y + 1 || piece.y === y + 2) && WORLD_WALL_FURNITURE.includes(piece.kind),
            ),
            `${label}: no decor above a piece against the wall`,
          );
          decorations++;
        }
        // Each room's back wall (a run of face) shows its wall light (in_wall_deco1), where anything can hang.
        for (let y = 0; y + 2 < interior.height; y++) {
          let start = -1;
          for (let x = 0; x <= interior.width; x++) {
            const face =
              x < interior.width &&
              interior.ground[y * interior.width + x] === "#" &&
              interior.ground[(y + 1) * interior.width + x] === "#" &&
              interior.ground[(y + 2) * interior.width + x] === ".";
            if (face && start < 0) start = x;
            if (!face && start >= 0) {
              const span = (each: { x: number; y: number }) => each.y === y && each.x >= start && each.x < x;
              const hangs = interior.decor.some(span);
              const lit = interior.decor.filter(span).filter((each) => each.pick === WORLD_INTERIOR_WALL_LIGHT);
              assert.equal(
                lit.length,
                hangs ? 1 : 0,
                `${label}: one wall light on the back wall at ${start}..${x - 1}, ${y}`,
              );
              lights++;
              start = -1;
            }
          }
        }
        for (const piece of interior.furniture) kinds.add(`${interior.use}:${piece.kind}`);
        // Drawn as: every piece once, a chair facing the table or desk it is at, back to front.
        const sprites = worldInteriorSprites(interior);
        const kindAt = new Map(interior.furniture.map((piece) => [`${piece.x},${piece.y}`, piece.kind]));
        let covered = 0;
        for (const sprite of sprites) {
          drawnAs.add(sprite.ids[0]!);
          const facing = /^in_chair_(right|left|down|up)$/u.exec(sprite.ids[0]!)?.[1];
          // A desk's own chair, drawn where its worker sits (no piece of furniture of its own).
          const given = facing !== undefined && kindAt.get(`${sprite.x},${sprite.y}`) !== "chair";
          if (!given) covered += sprite.w;
          if (facing && (facing !== "down" || sprite.lift !== 0 || given)) {
            const [dx, dy] = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] }[facing as "right"];
            const at = kindAt.get(`${sprite.x + dx!},${sprite.y + dy!}`)!;
            assert.ok(
              (given ? ["desk"] : ["table", "longtable", "desk", "counter", "workbench"]).includes(at),
              `${label}: a chair faces what it is at`,
            );
            // Tucked half a cell under it.
            if (dx) assert.equal(sprite.shift, dx / 2, `${label}: a chair tucked under the side it faces`);
            else assert.equal(sprite.lift, -dy! / 2, `${label}: a chair tucked under what is before or behind it`);
            if (given) desksSeated++;
          }
        }
        const bedCells = worldBeds(interior.furniture).reduce((n, bed) => n + bed.cells.length - bed.w, 0);
        assert.equal(covered + bedCells, interior.furniture.length, `${label}: every piece drawn once`);
        assert.ok(
          sprites.every((sprite, index) => index === 0 || sprites[index - 1]!.base <= sprite.base),
          `${label}: back to front`,
        );
        // Two rooms side by side: the wall between them a divider seen from the room before it, never
        // part of a back wall.
        for (let y = 0; y < interior.height; y++)
          for (let x = 0; x < interior.width; x++)
            if (interior.ground[y * interior.width + x] === "#") {
              const piece = worldInteriorWallPiece(interior.ground, interior.width, interior.height, x, y);
              if (piece.divider) {
                dividers++;
                assert.equal(piece.face, null, `${label}: a divider has no back wall's face`);
              }
            }
        // Rugs wholly on open floor, none on another; one by the way in.
        const rugged = new Set<number>();
        for (const rug of interior.rugs)
          for (let dy = 0; dy < rug.h; dy++)
            for (let dx = 0; dx < rug.w; dx++) {
              const cell = (rug.y + dy) * interior.width + rug.x + dx;
              assert.equal(interior.ground[cell], ".", `${label}: a rug on the floor`);
              assert.ok(!rugged.has(cell), `${label}: rugs apart`);
              rugged.add(cell);
            }
        assert.ok(
          rugged.has((interior.door.y - 1) * interior.width + interior.door.x),
          `${label}: a rug by the way in`,
        );
        assert.ok(
          interior.rugs.every((rug) => WORLD_INTERIOR_RUG_SIZES.some((size) => size.w === rug.w && size.h === rug.h)),
        );
        assert.ok(!interior.furniture.some((piece) => piece.kind === "rug"), `${label}: rugs are laid as rugs`);
        buildings++;
        // A part of town has none; every other building has these rooms.
        const rooms = worldInterior(game, town, building.id);
        if (worldBuildingHasRooms(game, building)) assert.deepEqual(rooms, interior, label);
        else assert.equal(rooms, null, `${label}: a part of town has no rooms`);
      }
    }
  }
  assert.ok(buildings > 1000, "many buildings checked");
  assert.ok(decorations > buildings, "walls are decorated");
  assert.ok(dividers > buildings / 2, "rooms divided");
  assert.ok(lights > buildings, "rooms lit");
  assert.ok(desksSeated > 10, "desks given chairs");
  // Beds against the walls, as the art stands best (at 48 pixels a cell): a bed or a double bed lying head
  // to the back wall 2 pixels clear of the wall line; a bunk bed standing up against it, its foot 30 pixels
  // below the wall line; a bed lying sideways 2 pixels clear of its side wall.
  {
    const room = (width: number, rows: string[], furniture: Array<{ kind: string; x: number; y: number }>) =>
      worldInteriorSprites({ width, ground: rows.join(""), furniture, rooms: [] } as unknown as Parameters<
        typeof worldInteriorSprites
      >[0]);
    const top = (sprite: { y: number; lift: number }, h: number) => (sprite.y + 1 - sprite.lift) * 48 - h * 48;
    const wallLine = 2 * 48;
    const beds = room(
      8,
      ["########", "########", "#......#", "#......#", "#......#", "########"],
      [
        { kind: "bed", x: 1, y: 2 },
        { kind: "bed", x: 1, y: 3 },
        { kind: "bed_double", x: 3, y: 2 },
        { kind: "bed_double", x: 4, y: 2 },
        { kind: "bed_double", x: 3, y: 3 },
        { kind: "bed_double", x: 4, y: 3 },
        { kind: "bed_bunk", x: 5, y: 2 },
        { kind: "bed_bunk", x: 6, y: 2 },
      ],
    );
    const drawn = (id: string) => beds.find((sprite) => sprite.ids[0] === id)!;
    assert.ok(Math.abs(top(drawn("in_bed"), 2) - (wallLine + 2)) < 1e-9, "a bed 2 px clear of the back wall");
    assert.ok(Math.abs(top(drawn("in_bed_double"), 2) - (wallLine + 2)) < 1e-9, "a double bed 2 px clear");
    const bunk = drawn("in_bed_bunk");
    assert.equal(bunk.w, 2, "a bunk bed two cells across");
    assert.ok(Math.abs((bunk.y + 1 - bunk.lift) * 48 - (wallLine + 30)) < 1e-9, "a bunk bed's foot 30 px below");
    const sideways = room(
      6,
      ["######", "######", "#....#", "#....#", "######"],
      [
        { kind: "bed", x: 1, y: 3 },
        { kind: "bed", x: 2, y: 3 },
      ],
    );
    assert.equal(sideways[0]!.ids[0], "in_bed_left");
    assert.ok(Math.abs(sideways[0]!.shift! * 48 - 2) < 1e-9, "a sideways bed 2 px clear of its side wall");
  }
  // A bookcase against a side wall (laid by hand) faces into the room, in its own cell (its art hugs the wall).
  {
    const shelves = worldInteriorSprites({
      width: 5,
      ground: "#####" + "#...#" + "#...#" + "#####",
      furniture: [
        { kind: "bookshelf", x: 1, y: 2 },
        { kind: "bookshelf", x: 3, y: 2 },
      ],
      rooms: [],
    } as unknown as Parameters<typeof worldInteriorSprites>[0]);
    assert.deepEqual(
      shelves.map((sprite) => [sprite.ids[0], sprite.shift]),
      [
        ["in_bookshelf_right", undefined],
        ["in_bookshelf_left", undefined],
      ],
    );
  }
  for (const id of [
    "in_table_square",
    "in_longtable_h",
    "in_chair_left",
    "in_chair_right",
    "in_hearth_wide",
    "in_bench_h",
    "in_counter_h",
    "in_desk_down",
    "in_workbench_down",
    "in_bed_double",
    "in_bed_bunk",
  ])
    assert.ok(drawnAs.has(id), `drawn somewhere: ${id}`);
  for (const kind of ["home:bed_double", "guard:bed_bunk", "clinic:bed", "study:bookshelf"])
    assert.ok(kinds.has(kind), `laid out somewhere: ${kind}`);
  // Inspecting a piece says the same whichever way it faces or however big it is drawn: each furniture
  // tile a pack may draw is its base piece, in every setting family's words.
  {
    const tiles = WORLD_TILE_IDS.filter((id) => id.startsWith("in_") && worldFurnitureOfTile(id) !== null);
    for (const id of [
      "in_bookshelf_left",
      "in_bookshelf_right",
      "in_desk_up",
      "in_desk_left",
      "in_chair_down",
      "in_bed_left",
      "in_bench_v",
      "in_table_square",
      "in_longtable_h",
      "in_hearth_wide",
      "in_bed_bunk",
    ])
      assert.ok(tiles.includes(id as never), `furniture tile: ${id}`);
    const base: Record<string, string> = {
      in_bookshelf_left: "bookshelf",
      in_bookshelf_right: "bookshelf",
      in_desk_up: "desk",
      in_chair_up: "chair",
      in_bed_right: "bed",
      in_table_square: "table",
      in_longtable_v: "longtable",
      in_hearth_wide: "hearth",
      in_bed_double: "bed_double",
      in_bed_bunk: "bed_bunk",
    };
    for (const [id, kind] of Object.entries(base)) assert.equal(worldFurnitureOfTile(id), kind, id);
    for (const family of [undefined, "wuxia", "modern", "jazz_age", "scifi", "wasteland"])
      for (const id of tiles)
        assert.equal(
          worldFurnitureInspectWords(id, family),
          worldFurnitureInspectWords(worldFurnitureOfTile(id)!, family),
          `${id} inspects as its piece (${family})`,
        );
    assert.equal(worldFurnitureInspectWords("in_bookshelf_left"), worldFurnitureInspectWords("bookshelf"));
    assert.equal(worldFurnitureOfTile("in_wall_deco3"), null, "a wall decoration is no furniture");
    assert.equal(worldFurnitureOfTile("in_wall_face"), null);
  }
  // A tavern that is an inn sleeps travellers: a room to sleep in, with a double bed and bunk beds.
  {
    let checked = false;
    for (const [game, settlement] of WORLD_STARTER_KITS.flatMap((kit) => {
      const game = gameOf(kit.id, 31, WORLD_GENERATOR_VERSION);
      return game.world.places.filter((place) => place.rank !== undefined).map((place) => [game, place] as const);
    })) {
      if (checked) break;
      const town = worldTown(game, settlement.id)!;
      const tavern = town.buildings.find((each) => layOutInterior(game, town, each).use === "tavern");
      if (!tavern) continue;
      const inn = layOutInterior(game, town, { ...tavern, role: "innkeeper", name: "The Harbour Inn" });
      checkRooms(town, inn, "an inn");
      assert.equal(inn.rooms[1]?.use, "sleep", "an inn has a room to sleep in");
      const kindsIn = new Set(worldBeds(inn.furniture).map((bed) => bed.kind));
      assert.ok(kindsIn.has("bed_double") && kindsIn.has("bed_bunk"), "an inn's beds");
      checked = true;
      break;
    }
    assert.ok(checked, "a tavern to make an inn of");
  }
  assert.equal(
    `${WORLD_INTERIOR_VERSION}:${pinned.digest("hex").slice(0, 16)}`,
    "4:d5941e901cd8cb7b",
    "the rooms changed: bump WORLD_INTERIOR_VERSION and pin the new digest",
  );

  // ── Parts of town have no rooms; a story's tavern does ──
  const modern = gameOf("modern_day", 31);
  const city = modern.world.places.find(
    (place) => place.rank !== undefined && worldTown(modern, place.id)!.buildings.some((b) => b.kind === "place"),
  )!;
  const modernTown = worldTown(modern, city.id)!;
  const neighbourhood = modernTown.buildings.find((building) => building.kind === "place")!;
  assert.equal(worldInterior(modern, modernTown, neighbourhood.id), null, "a neighbourhood has no rooms");
  assert.equal(neighbourhood.use, undefined, "and no use, so the evening never takes anyone there");
  const named = (name: string) =>
    worldBuildingHasRooms(modern, {
      id: "x",
      kind: "place",
      x: 0,
      y: 0,
      w: 4,
      h: 3,
      door: { x: 0, y: 0 },
      people: [],
      name,
    });
  assert.equal(named("The Old Quarter"), false, "a story's quarter has no rooms");
  assert.equal(named("The Harbour Inn"), true, "a story's inn has");
  assert.equal(named("Mother Agatha's"), true, "a plain name has");
  // Open ground is no building, whatever building its name has in it.
  assert.equal(named("Pump House Yard"), false, "a yard has no rooms");
  assert.equal(named("Courtyard of the Old Temple"), false, "nor a temple's courtyard");
  assert.equal(named("Garden behind the inn, Old Town"), false, "nor a garden behind an inn");
  assert.equal(named("Tansy Orchard"), false, "nor an orchard");
  assert.equal(named("The Garden Shed"), true, "a shed in a garden has");
  assert.equal(named("Yard Office"), true, "and an office in a yard");
  // A house for machines is a workroom, not a hall.
  assert.equal(worldNamedPlaceUse("Monvale Pump House"), "workshop", "a pump house is a works");
  assert.equal(worldNamedPlaceUse("Old Gas Works"), "workshop", "and a gas works");

  // ── A place's tags decide what it is furnished as, and the evening follows ──
  {
    const parsedCyber = parseWorldKit(WORLD_STARTER_KITS.find((each) => each.id === "cyberpunk")!);
    assert.ok(parsedCyber.ok);
    const briefed = checkWorldBrief(parsedCyber.kit, { briefVersion: 1, premise: "x" });
    assert.ok(briefed.ok);
    const base = { kit: parsedCyber.kit, seed: 5, grounding: "expand" as const, brief: briefed.brief };
    const stack = compileGameWorld(base).places.find((place) => (place.rank ?? 0) >= 2)!;
    // A building with a plain name; only its tag says it is a club.
    const edits = {
      editsVersion: 1 as const,
      added: [
        { id: "e1", name: "The Neon Lotus", layer: "building", parentId: stack.id, at: stack.at, tags: ["club"] },
      ],
    };
    const cyber: GameWorld = { ...base, edits, world: compileGameWorld({ ...base, edits }) };
    const cyberTown = worldTown(cyber, stack.id)!;
    const club = cyberTown.buildings.find((building) => building.placeId === "e1")!;
    assert.equal(worldInteriorUse({ kind: "place", name: club.name }), "hall", "(its name alone says nothing)");
    assert.equal(club.use, "tavern", "its tag makes it a tavern");
    assert.equal(worldInterior(cyber, cyberTown, club.id)!.use, "tavern");
    const keeper = club.people.find((id) => cyberTown.workOf[id] === club.id)!;
    assert.ok(keeper, "(someone keeps it)");
    assert.equal(worldTownWhere(cyberTown, keeper, 19), club.id, "its keepers keep it in the evening");
  }

  // ── Furnished for what it is, across settings ──
  const use = (role: string, tags: string[] = []) => worldInteriorUse({ kind: "work", role }, tags);
  const expected: Array<[string, string]> = [
    ["innkeeper", "tavern"],
    ["teahouse keeper", "tavern"],
    ["bartender", "tavern"],
    ["noodle cook", "tavern"],
    ["capsule hotel clerk", "tavern"],
    ["priest", "worship"],
    ["monk", "worship"],
    ["priest of an order", "worship"],
    ["physician", "clinic"],
    ["herbalist", "clinic"],
    ["ripperdoc", "clinic"],
    ["medic", "clinic"],
    ["constable", "guard"],
    ["security guard", "guard"],
    ["frontier marshal", "guard"],
    ["police officer", "guard"],
    ["scholar", "study"],
    ["researcher", "study"],
    ["librarian", "study"],
    ["smith", "workshop"],
    ["blacksmith", "workshop"],
    ["mechanic", "workshop"],
    ["engineer", "workshop"],
    ["merchant", "shop"],
    ["street vendor", "shop"],
    ["shopkeeper", "shop"],
    ["shop clerk", "shop"],
    ["sect disciple", "training"],
    ["farmer", "store"],
    ["fisher", "store"],
    ["miner", "store"],
    ["scavenger", "store"],
    ["bard", "workroom"],
  ];
  for (const [role, kind] of expected) assert.equal(use(role), kind, `${role} works in a ${kind}`);
  // Accents do not hide a word: a café is a tavern.
  assert.equal(use("café owner"), "tavern");
  assert.equal(worldInteriorUse({ kind: "place", name: "Café Noir" }), "tavern");
  // Whole words only: a barber is no bar, an inner court no inn, the Forgotten no forge.
  assert.equal(use("barber"), "shop");
  assert.equal(use("inner court steward"), "workroom");
  assert.equal(worldInteriorUse({ kind: "place", name: "The Forgotten Hall" }), "hall");
  // Tags speak first: a place tagged an inn is a tavern whatever its name.
  assert.equal(worldInteriorUse({ kind: "place", name: "The Golden Goose Smithy" }, ["inn"]), "tavern");
  assert.equal(worldInteriorUse({ kind: "home" }), "home");
  assert.equal(worldInteriorUse({ kind: "landmark" }), "hall");

  // ── The tiles ──
  for (const id of ["in_floor", "in_wall", "in_door", ...WORLD_FURNITURE.map((kind) => `in_${kind}`)])
    assert.ok((WORLD_TILE_IDS as readonly string[]).includes(id), `${id} is a world tile`);

  // ── The evening ──
  const fantasy = gameOf("wuxia_xianxia", 31);
  let tavernTown: WorldTown | undefined;
  for (const place of fantasy.world.places.filter((each) => each.rank !== undefined)) {
    const town = worldTown(fantasy, place.id)!;
    // The busiest such town, so a dusk crowd big enough to fill the square, the tavern and the homes.
    if (
      town.buildings.some((b) => b.kind !== "home" && worldInteriorUse(b) === "tavern") &&
      (!tavernTown || town.people.length > tavernTown.people.length)
    )
      tavernTown = town;
  }
  assert.ok(tavernTown, "a town with a tavern");
  const tavern = tavernTown.buildings.find((b) => b.kind !== "home" && worldInteriorUse(b) === "tavern")!;
  const keeper = tavern.people.find((id) => tavernTown!.workOf[id] === tavern.id);
  if (keeper) {
    for (const hour of [11, 15, 19, 23])
      assert.equal(worldTownWhere(tavernTown, keeper, hour), tavern.id, `kept at ${hour}`);
    assert.equal(worldTownWhere(tavernTown, keeper, 3), tavernTown.homeOf[keeper] ?? "square", "home after midnight");
  }
  const evening = new Map<string, number>();
  for (const person of tavernTown.people) {
    if (tavernTown.workOf[person.id] === tavern.id) continue;
    // Who works in another tavern keeps a tavern's hours (home until it opens at eleven).
    const work = tavernTown.buildings.find((b) => b.id === tavernTown!.workOf[person.id]);
    if (work && work.kind !== "home" && worldInteriorUse(work) === "tavern") continue;
    const where = worldTownWhere(tavernTown, person.id, 19);
    const kind =
      where === "square"
        ? "square"
        : where === tavern.id
          ? "tavern"
          : where === tavernTown.homeOf[person.id]
            ? "home"
            : "other";
    evening.set(kind, (evening.get(kind) ?? 0) + 1);
    assert.equal(
      worldTownWhere(tavernTown, person.id, 10),
      tavernTown.workOf[person.id] ?? "square",
      "by day unchanged",
    );
    assert.equal(
      worldTownWhere(tavernTown, person.id, 23),
      tavernTown.homeOf[person.id] ?? "square",
      "at night unchanged",
    );
  }
  assert.equal(evening.get("other") ?? 0, 0, "nobody anywhere else at dusk");
  assert.ok(
    (evening.get("square") ?? 0) > 0 && (evening.get("tavern") ?? 0) > 0 && (evening.get("home") ?? 0) > 0,
    "all three at dusk",
  );
  // The tavern's rooms hold its evening crowd's keepers, and its words are the setting's.
  const tavernRooms = worldInterior(fantasy, tavernTown, tavern.id)!;
  if (keeper) assert.ok(worldInteriorPeopleAt(tavernTown, tavernRooms, 19).some((each) => each.person.id === keeper));
  const homeRooms = worldInterior(
    fantasy,
    tavernTown,
    tavernTown.buildings.find((b) => b.kind === "home" && b.people.length)!.id,
  )!;
  assert.match(
    worldInteriorWords(homeRooms, "wuxia"),
    /^Inside, if the party is let in: .*a brazier/u,
    "a wuxia home's brazier",
  );
  assert.match(worldInteriorWords(homeRooms), /a hearth/u);
  const asleep = worldInteriorPeopleAt(tavernTown, homeRooms, 2);
  assert.ok(asleep.length > 0 && asleep.every((each) => each.asleep), "asleep at home at night");
  // Awake at home in the evening: beside their bed, not on it.
  for (const building of tavernTown.buildings.filter((each) => each.kind === "home" && each.people.length)) {
    const homeInside = worldInterior(fantasy, tavernTown, building.id)!;
    for (const { at, asleep: sleeping } of worldInteriorPeopleAt(tavernTown, homeInside, 19)) {
      assert.ok(!sleeping);
      const bed = homeInside.furniture.some((piece) => piece.kind === "bed" && piece.x === at.x && piece.y === at.y);
      const free = homeInside.furniture.filter((piece) => piece.kind === "bed").length < 8;
      if (free) assert.ok(!bed, `${building.id}: awake, beside the bed`);
    }
  }
  // ── Rooms drawn by hand: walls, floor and doorways painted, furniture anywhere ──
  {
    const home = tavernTown.buildings.find(
      (each) => each.kind === "home" && each.people.filter((id) => tavernTown.homeOf[id] === each.id).length >= 2,
    )!;
    const laid = layOutInterior(fantasy, tavernTown, home);
    // Two rooms joined by a doorway; the way out under the front room.
    const drawn = ["#########", "#...#...#", "#...d...#", "#...#...#", "#...#...#", "##D######"].join("");
    const handEdit = (over: Record<string, unknown> = {}) => ({
      settlement: tavernTown.settlementId,
      building: home.id,
      width: 9,
      height: 6,
      use: laid.use,
      ground: drawn,
      furniture: [
        { x: 6, y: 1, kind: "bed" as const },
        { x: 6, y: 4, kind: "bed" as const },
        { x: 1, y: 1, kind: "table" as const },
        { x: 3, y: 3, kind: "hearth" as const },
      ],
      ...over,
    });
    const withRooms = (entry: Record<string, unknown>) => {
      const edits = worldEditsSchema.parse({ editsVersion: 2, interiors: [entry] });
      return { game: { ...fantasy, edits } as GameWorld, edits };
    };
    const { game: handGame, edits: handEdits } = withRooms(handEdit());
    assert.deepEqual(
      worldInteriorEditIssues(handGame, handEdits, () => tavernTown),
      [],
      "drawn rooms pass",
    );
    const rooms = worldInterior(handGame, tavernTown, home.id)!;
    assert.equal(rooms.ground, drawn, "the drawn rooms, in place of the laid-out ones");
    assert.deepEqual(rooms.door, { x: 2, y: 5 });
    assert.deepEqual(
      rooms.rooms.map((room) => room.use),
      ["main", "sleep"],
      "split at the doorway: the front room, and the room with the beds",
    );
    // Everyone who lives there has a place: the beds in turn, the rest on open floor near the way in.
    const residents = home.people.filter((id) => tavernTown.homeOf[id] === home.id).slice(0, 8);
    const seatCells = residents.map((id) => {
      const seat = rooms.seats[id];
      assert.ok(seat, `${id} has a place in the drawn rooms`);
      const c = rooms.ground[seat!.y * 9 + seat!.x];
      assert.ok(c === ".", `${id} stands on the floor`);
      return seat!.y * 9 + seat!.x;
    });
    assert.equal(new Set(seatCells).size, seatCells.length, "no two people on one cell");
    assert.deepEqual(rooms.seats[residents[0]!], { x: 6, y: 1 }, "the first resident in the first bed");
    assert.match(worldInteriorWords(rooms), /a front room with a table and a hearth and a room to sleep in with beds/u);
    // Asleep at night in the drawn rooms' beds.
    assert.ok(worldInteriorPeopleAt(tavernTown, rooms, 2).some((each) => each.asleep));
    // Saved as editsVersion 2 (an older Engine refuses it); without drawn rooms, 1.
    assert.equal(worldEditsVersioned({ editsVersion: 1, interiors: [handEdit()] } as never).editsVersion, 2);
    assert.equal(worldEditsVersioned({ editsVersion: 2, interiors: [] } as never).editsVersion, 1);
    // What is wrong with a drawing, said plainly; a drawing that fails falls back to the laid-out rooms.
    const issuesOf = (over: Record<string, unknown>) => {
      const { game, edits } = withRooms(handEdit(over));
      return { issues: worldInteriorEditIssues(game, edits, () => tavernTown).join(" "), game };
    };
    const swap = (at: number, c: string) => drawn.slice(0, at) + c + drawn.slice(at + 1);
    for (const [over, words, label] of [
      [
        { ground: ["##D######", "#...#...#", "#...d...#", "#...#...#", "#...#...#", "#########"].join("") },
        /way out must be in the bottom wall/u,
        "the way out in the top wall",
      ],
      [{ ground: swap(9 * 3, ".") }, /open at column 1, row 4/u, "an open edge"],
      [{ ground: swap(9 * 1 + 1, "d") }, /doorway at column 2, row 2/u, "a doorway into a wall"],
      [
        { furniture: [{ x: 0, y: 0, kind: "bed" }] },
        /bed at column 1, row 1 is not on the floor/u,
        "furniture on a wall",
      ],
      [{ furniture: [{ x: 2, y: 4, kind: "crate" }] }, /blocks the entrance/u, "furniture in the way in"],
      [{ furniture: [{ x: 4, y: 2, kind: "crate" }] }, /not on the floor/u, "furniture in a doorway"],
      [
        {
          furniture: [
            { x: 5, y: 2, kind: "crate" },
            { x: 6, y: 1, kind: "bed" },
          ],
        },
        /cut off/u,
        "the doorway blocked from inside",
      ],
      [
        { width: WORLD_HAND_ROOM_MAX + 1, ground: "#".repeat((WORLD_HAND_ROOM_MAX + 1) * 6) },
        /at most 32/u,
        "too wide",
      ],
      [{ ground: drawn.slice(0, 50) }, /not 9 by 6/u, "a drawing that does not fill"],
    ] as const) {
      const { issues, game } = issuesOf(over as Record<string, unknown>);
      assert.match(issues, words, label);
      assert.equal(
        worldInterior(game, tavernTown, home.id)!.ground,
        laid.ground,
        `${label}: the laid-out rooms instead`,
      );
    }
    // Drawn for another kind of building (its id came to name another): kept, not applied, not refused.
    const other = issuesOf({ use: laid.use === "home" ? "tavern" : "home" });
    assert.equal(other.issues, "", "drawn for another kind of building: no complaint");
    assert.equal(worldInterior(other.game, tavernTown, home.id)!.ground, laid.ground, "and not applied");
  }
  // The schedule reads each building's own use (from its place's tags too): a building made a tavern
  // keeps its people there in the evening.
  const retagged = structuredClone(tavernTown);
  const workshop = retagged.buildings.find(
    (each) => each.kind === "work" && each.use !== "tavern" && each.people.length,
  );
  if (workshop) {
    workshop.use = "tavern";
    const worker = workshop.people.find((id) => retagged.workOf[id] === workshop.id)!;
    assert.equal(worldTownWhere(retagged, worker, 19), workshop.id, "its use, not its words");
  }

  // ── Through the routes, with a stand-in model ──
  const replies: string[] = [];
  const prompts: string[] = [];
  const standIn = await startFakeProvider((_req, res, raw) => {
    prompts.push(raw);
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: replies.shift() ?? "" } }],
      }),
    );
  });
  const db = await getDB();
  const app = Fastify();
  app.decorate("db", db);
  await app.register(gameRoutes, { prefix: "/api/game" });
  await app.register(generateRoutes, { prefix: "/api/generate" });
  try {
    const game = fantasy;
    const settlement = game.world.places.find((place) => place.id === tavernTown.settlementId)!;
    const connection = await createConnectionsStorage(db).create(
      createConnectionSchema.parse({
        name: "Stand-in",
        provider: "custom",
        baseUrl: `${standIn.origin}/v1`,
        model: "stand-in",
        apiKey: "sk-stand-in",
      }),
    );
    const chats = createChatsStorage(db);
    const chat = await chats.create({ name: "Rooms", mode: "game", characterIds: [], connectionId: connection!.id });
    const chatId = chat.id;
    await chats.patchMetadata(chatId, {
      gameId: `rooms-${chatId}`,
      gameSessionStatus: "active",
      gameIntroPresented: true,
      gameWorldKit: game.kit,
      gameWorld: { seed: game.seed, generatorVersion: WORLD_GENERATOR_VERSION, grounding: "expand", brief: game.brief },
      gameTime: { day: 1, hour: 10, minute: 0 },
    });
    const rooms = (building: string) =>
      app.inject({ method: "GET", url: `/api/game/${chatId}/town/interior?building=${encodeURIComponent(building)}` });
    await chats.createMessage({
      chatId,
      role: "assistant",
      content: `The gate. [place: name="${settlement.name}" result="ok"]`,
    });
    const got = await rooms(tavern.id);
    assert.equal(got.statusCode, 200, got.body);
    assert.deepEqual(got.json().interior, tavernRooms, "the route's rooms are the building's");
    assert.equal((await rooms("nowhere")).statusCode, 404, "no such building");
    assert.equal((await rooms("square")).statusCode, 404, "the square has no rooms");

    // Walk to the tavern: the next turn tells the Game Master what is inside, in the setting's words.
    const walked = await app.inject({
      method: "POST",
      url: `/api/game/${chatId}/town/visit`,
      payload: { to: tavern.id },
    });
    assert.equal(walked.statusCode, 200, walked.body);
    replies.push("Steam and chatter.");
    prompts.length = 0;
    const response = await app.inject({
      method: "POST",
      url: "/api/generate/",
      payload: { chatId, userMessage: "We step in.", streaming: false },
    });
    assert.equal(response.statusCode, 200, response.body);
    const said = prompts.join("\n");
    assert.ok(
      said.includes(JSON.stringify(worldInteriorWords(tavernRooms, "wuxia")).slice(1, -1)),
      "told what is inside",
    );
    assert.match(said, /Engine has already counted that time/);

    // ── Rooms furnished by hand, through the world editor's routes ──
    const editor = (building: string, place = settlement.id) =>
      app.inject({
        method: "GET",
        url: `/api/game/${chatId}/world/interior?settlement=${place}&building=${encodeURIComponent(building)}`,
      });
    const read = await editor(tavern.id);
    assert.equal(read.statusCode, 200, read.body);
    const laid = read.json().interior;
    assert.deepEqual(read.json().edit, null, "nothing furnished by hand yet");
    assert.deepEqual(
      { ...laid, seats: tavernRooms.seats },
      tavernRooms,
      "the editor's rooms are the building's as laid out (with no one placed)",
    );
    assert.ok(read.json().furniture.includes("bed"));
    assert.equal((await editor("nowhere")).statusCode, 404);
    assert.equal((await editor(tavern.id, "zz")).statusCode, 404);
    const save = (interiors: unknown[]) =>
      app.inject({
        method: "PUT",
        url: `/api/game/${chatId}/world/edits`,
        payload: { edits: { editsVersion: 1, interiors } },
      });
    const floor: Array<{ x: number; y: number }> = [];
    for (let y = 0; y < laid.height; y++)
      for (let x = 0; x < laid.width; x++) if (laid.ground[y * laid.width + x] === ".") floor.push({ x, y });
    const entry = { x: laid.door.x, y: laid.door.y - 1 };
    const spot = floor.find(
      (cell) => cell.y === WORLD_INTERIOR_BACK_WALL && (cell.x !== entry.x || cell.y !== entry.y),
    )!;
    const sized = { settlement: settlement.id, building: tavern.id, width: laid.width, height: laid.height };
    // Furnished with a bed in the top row and a table beside it.
    const furniture = [
      { ...spot, kind: "bed" },
      { x: spot.x + 1, y: spot.y, kind: "table" },
    ];
    assert.ok(
      floor.some((cell) => cell.x === spot.x + 1 && cell.y === spot.y),
      "(room for the table)",
    );
    const saved = await save([{ ...sized, furniture }]);
    assert.equal(saved.statusCode, 200, saved.body);
    const meta = JSON.parse((await chats.getById(chatId))!.metadata as string);
    assert.deepEqual(meta.gameWorld.edits.interiors[0].furniture, furniture, "kept with the world's hand edits");
    assert.ok(
      !worldEditsEmpty({ editsVersion: 1, interiors: [{ ...sized, furniture: [] }] }),
      "a layer of rooms is no empty layer",
    );
    // The game's rooms are furnished as laid out by hand; whoever works there stands on open floor.
    const now = await rooms(tavern.id);
    assert.deepEqual(now.json().interior.furniture, furniture);
    for (const [id, seat] of Object.entries(now.json().interior.seats as Record<string, { x: number; y: number }>)) {
      const on = furniture.find((piece) => piece.x === seat.x && piece.y === seat.y);
      assert.ok(!on || on.kind === "bed", `${id} stands on open floor or lies in a bed`);
      assert.equal(laid.ground[seat.y * laid.width + seat.x], ".", `${id} is on the floor`);
    }
    assert.deepEqual((await editor(tavern.id)).json().edit.furniture, furniture, "the editor reads it back");
    // Refused, with the reason: off the floor, in the way in, two in one place, walling off a room, the
    // wrong size, no such building, a part of town, furnished twice.
    const refused = async (interiors: unknown[], pattern: RegExp, label: string) => {
      const answer = await save(interiors);
      assert.equal(answer.statusCode, 400, `${label}: ${answer.body}`);
      assert.match(answer.json().error, pattern, label);
    };
    await refused([{ ...sized, furniture: [{ x: 0, y: 0, kind: "crate" }] }], /not on the floor/, "on a wall");
    // A bookcase stands on the floor before the back wall, never on its face.
    const face = { x: spot.x, y: spot.y - 1 };
    await refused(
      [{ ...sized, furniture: [{ ...face, kind: "bookshelf" }] }],
      /not on the floor/,
      "a bookcase on the face",
    );
    await refused([{ ...sized, furniture: [{ ...entry, kind: "crate" }] }], /blocks the entrance/, "in the way in");
    await refused(
      [
        {
          ...sized,
          furniture: [
            { ...spot, kind: "crate" },
            { ...spot, kind: "barrel" },
          ],
        },
      ],
      /two pieces of furniture are/,
      "two in one place",
    );
    const wall = floor
      .filter((cell) => cell.y === entry.y - 1 && (cell.x !== entry.x || true))
      .map((cell) => ({ ...cell, kind: "crate" }));
    await refused([{ ...sized, furniture: wall }], /cuts off/, "a row of crates across the room");
    // Furnished for rooms of another size, or another kind of building (an id that now names another):
    // kept, never blocking a save, and not applied.
    for (const stale of [
      { ...sized, width: laid.width + 1, furniture: [{ ...spot, kind: "crate" }] },
      { ...sized, use: "worship", furniture: [{ ...spot, kind: "crate" }] },
    ]) {
      const kept = await save([stale]);
      assert.equal(kept.statusCode, 200, kept.body);
      assert.deepEqual((await rooms(tavern.id)).json().interior, tavernRooms, "not applied");
    }
    // Furnished for the rooms as they are: applied.
    assert.equal((await save([{ ...sized, use: laid.use, furniture }])).statusCode, 200);
    assert.deepEqual((await rooms(tavern.id)).json().interior.furniture, furniture);
    await refused([{ ...sized, building: "nowhere", furniture: [] }], /No building "nowhere"/, "no such building");
    await refused(
      [
        { ...sized, furniture },
        { ...sized, furniture: [] },
      ],
      /furnished twice/,
      "furnished twice",
    );
    // Cleared: the rooms are as laid out again.
    assert.equal((await save([])).statusCode, 200);
    assert.deepEqual((await rooms(tavern.id)).json().interior, tavernRooms, "back as laid out");
  } finally {
    await app.close();
    await closeDB();
    await standIn.close();
  }

  console.log("World interiors: every building's rooms hold together, are pinned, and are told to the Game Master.");
} finally {
  await store.remove();
}
