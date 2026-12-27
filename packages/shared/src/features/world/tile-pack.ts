// Tile packs: the overworld's and the towns' art as data, a palette and every tile as
// sixteen rows of sixteen characters, one per pixel: a palette index from `0-9a-zA-Z`, or "." for clear.
// The Engine's own drawn packs are drawn in code (scripts/art/build-overworld-tiles.mjs), and its art is
// image packs (scripts/art/pack-builtin-art.mjs); a pack made in Pixelforge, or shared as a file, has the
// same shape. A tile a pack lacks is drawn plain.
//
// An image pack (version 2, Pixelforge's image tiles) draws its tiles from PNG sheets laid out on a grid
// of cells `tileSize` pixels across (48 for the RPG Maker look the art direction chose), each tile a
// rect of whole cells: one cell, or a sprite of several (a house over its lot, a tree two cells high).
// The sheets travel inside the pack as data URLs, so the library, share files and map packs carry an
// image pack as they carry a drawn one.
import { z } from "zod";
import { WORLD_FURNITURE } from "./furniture.js";
import { WORLD_EDGE_BLOCK_ROWS, WORLD_EDGE_TERRAINS, WORLD_MAP_EDGE_TERRAINS } from "./edges.js";
import { WORLD_GROUND_LOOKS, WORLD_SEASONS } from "./overworld.js";
import { WORLD_TOWN_PROPS } from "./edits.js";

/** Pixels across and down a tile. */
export const TILE_PACK_SIZE = 16;
/** The characters a row is written in, a palette index each; "." is a clear pixel. */
export const TILE_PACK_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const TILE_PACK_CLEAR = ".";
/** The most variants a tile has. */
export const TILE_PACK_MAX_VARIANTS = 8;
/** The largest share file the Engine reads: a drawn pack, and an image pack. */
export const TILE_PACK_MAX_BYTES = 1_000_000;
// Doubled 2026-11-07: the built-in packs outgrew 6 MB and 16.7 M pixels once the overworld moved to props
// (buildings, ruins, farmsteads) over plain ground, four seasons each.
export const TILE_PACK_IMAGE_MAX_BYTES = 12_000_000;
/** A whole image pack's file: its sheets, and room for its names and tiles beside them. */
export const TILE_PACK_IMAGE_FILE_MAX_BYTES = TILE_PACK_IMAGE_MAX_BYTES + 300_000;
/** The most pixels an image pack's sheets hold together (what a browser decodes to draw them). */
export const TILE_PACK_IMAGE_MAX_PIXELS = 33_554_432;
/** An image pack's cells, in pixels: the fewest and the most. */
export const TILE_PACK_IMAGE_CELL = [16, 96] as const;
/** An image pack's sheets: how many, how big each is across and down, and the most cells a sprite spans. */
export const TILE_PACK_IMAGE_SHEETS = 16;
export const TILE_PACK_IMAGE_SHEET_PX = 4096;
export const TILE_PACK_IMAGE_SPAN = 8;
/** An edge tile's block runs longer than a sprite: up to 30 cells down, with its slants and curves. */
export const TILE_PACK_EDGE_BLOCK_MAX_ROWS = 30;
/** The most characters an image pack has, and colours a character's recolour region lists. */
export const TILE_PACK_MAX_CHARACTERS = 64;
export const TILE_PACK_RECOLOUR_COLOURS = 8;

const NINE = ["nw", "n", "ne", "w", "c", "e", "sw", "s", "se"] as const;

/** A dungeon set's props: how many, and which one is the way out. */
export const WORLD_DUNGEON_PROP_COUNT = 8;
export const WORLD_DUNGEON_WAY_OUT_PROP = "dn_prop5";
/** Furniture tiles by the way a piece faces and the cells it is laid over (worldInteriorSprites). */
const WORLD_FURNITURE_SPRITES = [
  "in_chair_down",
  "in_chair_left",
  "in_chair_right",
  "in_chair_up",
  "in_bench_h",
  "in_bench_v",
  "in_counter_h",
  "in_counter_v",
  "in_workbench_down",
  "in_workbench_left",
  "in_workbench_right",
  "in_desk_down",
  "in_desk_up",
  "in_desk_left",
  "in_desk_right",
  "in_bed_left",
  "in_bed_right",
  "in_bookshelf_left",
  "in_bookshelf_right",
  "in_table_square",
  "in_longtable_h",
  "in_longtable_v",
  "in_hearth_wide",
] as const;

function dungeonTileIds() {
  return [
    "dn_floor",
    "dn_wall",
    // A wall's face and top, as a room's are (in_wall_face, in_wall_top; worldInteriorWallPiece).
    "dn_wall_face",
    "dn_wall_top",
    // A doorway set into a back wall's face, two cells high (image packs; drawn where a way leads north
    // out of a room through its back wall).
    "dn_door_wall",
    "dn_liquid",
    // A wall's face where a floor lies below it, its top elsewhere and a door standing in a doorway (image
    // packs, 2026-11-16): a pack without them draws every wall cell as dn_wall.
    "dn_wall_face",
    "dn_wall_top",
    "dn_door_wall",
    ...WORLD_MAP_EDGE_TERRAINS.map((terrain) => `edge_${terrain}` as const),
    "dn_prop0",
    "dn_prop1",
    "dn_prop2",
    "dn_prop3",
    "dn_prop4",
    "dn_prop5",
    "dn_prop6",
    "dn_prop7",
  ] as const;
}

/** A wooded look's trees standing on the overworld (image packs; user, 2026-10-11, forest edges like
 *  bushes cut off with no trunks): `treeline_<look>` is a block of eight trees, four cells by two, each a
 *  single tree with its trunk at the bottom. With it, the look's ground is drawn through its fringe where
 *  it meets other ground and trees are planted over it (worldTreelineTrees). */
export const WORLD_TREELINE_LOOKS = Object.freeze([
  "forest",
  "conifer_forest",
  "autumn_forest",
  "jungle",
  "dead_forest",
  "bamboo",
  // Peaks standing over a range's rocky ground (user, 2026-11-07 review: one texture of identical peaks read
  // as wallpaper), planted like trees.
  "mountains",
] as const);

/** Standing sprites over the overworld besides a wood's trees (image packs), each in `piece` order. */
export const WORLD_STANDING_TILE_IDS = Object.freeze([
  "mountain_ridges",
  "mountain_pines",
  "standing_city",
  "standing_industry",
] as const);
/** Looks drawn as props laid over the open ground round them (image packs; the owner, 2026-11-07, of craters
 *  "as like, a prop that goes on top of another tile like flowers are"), by the tile of props each takes: four
 *  of one cell, then four of two by two. */
export const WORLD_PROP_LOOK_TILES = Object.freeze({
  craters: "crater_props",
  ruins: "ruins_props",
  marsh: "marsh_props",
  hills: "hills_props",
  // Dunes keep the desert's own sand under them (WORLD_PROP_KEEPS_GROUND).
  desert: "dune_props",
} as const);
/** Prop looks drawn over their own ground, not the ground round them. */
export const WORLD_PROP_KEEPS_GROUND: readonly string[] = Object.freeze(["desert"]);
export const WORLD_PROP_TILE_IDS = Object.freeze(Object.values(WORLD_PROP_LOOK_TILES));
/** Built-up looks drawn as buildings standing over street ground where a pack has them (the owner,
 *  2026-11-07, of the cyberpunk city: "make buildings as props and use that instead"), like a wood's trees:
 *  `buildings_<look>`, each piece where WORLD_BUILDING_PIECES puts it, over `floor_<look>`. */
export const WORLD_BUILDING_LOOKS = Object.freeze(["city", "slums", "industry", "suburb"] as const);
type Rect = { x: number; y: number; w: number; h: number };
const buildingRow = (count: number, y: number, w: number, h: number): Rect[] =>
  Array.from({ length: count }, (_, i) => ({ x: i * w, y, w, h }));
/** Where each building lies in its block, in cells: small ones a cell, medium one by two, large two by two. */
export const WORLD_BUILDING_PIECES: Readonly<Record<string, readonly Rect[]>> = Object.freeze({
  buildings_city: [...buildingRow(6, 0, 1, 1), ...buildingRow(6, 1, 1, 2), ...buildingRow(4, 3, 2, 2)],
  buildings_slums: [...buildingRow(8, 0, 1, 1), ...buildingRow(4, 1, 2, 2)],
  buildings_industry: [...buildingRow(6, 0, 1, 1), ...buildingRow(4, 1, 2, 2)],
  // Suburbs (the owner, 2026-11-07: "Surely suburbs, at least"): twelve houses, then eight yard props.
  buildings_suburb: [...buildingRow(8, 0, 1, 1), ...buildingRow(4, 1, 1, 1), ...buildingRow(8, 2, 1, 1)],
  // A farm's buildings over its fields (the owner, 2026-11-07): a farmhouse, a barn, a granary or shed, a
  // cart, a pen, a tower or silo, one cell each.
  farmstead_props: buildingRow(6, 0, 1, 1),
  // Orchard rows and vine rows over a field (BRIEF-10), eight each, made to join with their neighbours.
  orchard_props: buildingRow(8, 0, 1, 1),
  vineyard_props: buildingRow(8, 0, 1, 1),
  // Sparse points of interest on open ground (BRIEF-10): a well, a shrine, standing stones, a watchtower.
  landmark_props: buildingRow(8, 0, 1, 1),
});
/** The first yard prop in a building block (a hedge, a shed, a pool), drawn in the gaps between its houses. */
export const WORLD_BUILDING_YARDS: Readonly<Record<string, number>> = Object.freeze({ buildings_suburb: 12 });
export const WORLD_BUILDING_TILE_IDS = Object.freeze([
  ...WORLD_BUILDING_LOOKS.map((look) => `buildings_${look}` as const),
  "farmstead_props" as const,
  "orchard_props" as const,
  "vineyard_props" as const,
  "landmark_props" as const,
]);
const blockOf = (id: string): readonly [number, number] => {
  const pieces = WORLD_BUILDING_PIECES[id]!;
  return [Math.max(...pieces.map((p) => p.x + p.w)), Math.max(...pieces.map((p) => p.y + p.h))];
};

/** A wood's floor under its trees, or the street under a built-up look's buildings, `floor_<look>` (image
 *  packs). */
export const WORLD_FLOOR_TILE_IDS = Object.freeze([
  ...WORLD_TREELINE_LOOKS.filter((look) => look !== "mountains").map((look) => `floor_${look}` as const),
  ...WORLD_BUILDING_LOOKS.map((look) => `floor_${look}` as const),
]);

/** Open ground with small things scattered over it (image packs; user, 2026-11-06, plains "mixed up a bit
 *  with some small details"): `decor_<look>` is up to eight one-cell sprites (a flower clump, a rock, a
 *  bush), each inside its cell, drawn over about one cell in five of the look away from its edges. */
export const WORLD_DECOR_LOOKS = Object.freeze(["grass", "plains"] as const);

/** Every tile the overworld, the towns and the maps of places draw. */
export const WORLD_TILE_IDS = Object.freeze([
  ...WORLD_GROUND_LOOKS,
  "marker0",
  "marker1",
  "marker2",
  "marker3",
  "ruin",
  "party",
  "town_ground",
  "street",
  "square",
  "wall",
  "wall_window",
  "wall_door",
  "stall",
  "well",
  "tree",
  "folk",
  ...NINE.map((at) => `roof_${at}`),
  ...NINE.map((at) => `hall_${at}`),
  // Whole buildings as sprites (image packs): a home, and any other building, drawn over its lot in
  // place of the roofs and fronts above.
  "house",
  "hall",
  // Inside buildings (worldgen W13): the floor, a wall, a doorway, and each piece of furniture. A wall may be
  // drawn as its face (the side seen from the room, a pattern a row to each cell up from the floor), a
  // divider's face between two rooms (a pattern a cell high), and its top (a block of sixteen pieces by
  // which neighbours are walls too), with decorations hung on its face (image packs;
  // worldInteriorWallPiece); `in_wall` stands in without them.
  "in_floor",
  "in_wall",
  "in_wall_face",
  "in_wall_divider",
  "in_wall_top",
  ...Array.from({ length: 8 }, (_, index) => `in_wall_deco${index}` as const),
  "in_door",
  ...WORLD_FURNITURE.map((kind) => `in_${kind}` as const),
  // Furniture facing the way it stands and sized by the cells it is laid over (image packs;
  // worldInteriorSprites); the plain pieces stand in without them.
  ...WORLD_FURNITURE_SPRITES,
  // Rugs larger than a cell (image packs; WORLD_INTERIOR_RUG_SIZES): a runner, a square one, a large one.
  "in_rug_runner",
  "in_rug_square",
  "in_rug_large",
  // Edge tiles (image packs): each variant a block of sixteen pieces, four cells by four, for a terrain
  // that blends into the ground around it.
  ...WORLD_EDGE_TERRAINS.map((terrain) => `edge_${terrain}` as const),
  // Fringes (image packs): for a ground look, the masks through which it spills onto its neighbours, laid out
  // as an edge tile's (sixteen; with slanted corners; with curved runs).
  ...WORLD_GROUND_LOOKS.map((look) => `fringe_${look}` as const),
  // A site on the overworld the party can walk into (a cave, mine or ruin outside any town): its marker, a
  // pack's own (image packs; each variant a kind of site, picked per place).
  "site",
  // Towns laid out freely (image packs): a bridge over water, a hedge or fence, and a
  // pack's eight decorations. Fields draw as the farmland look, paths and water with their edge tiles.
  "bridge",
  "hedge",
  // Joined pieces (image packs): a hedge or fence that meets its neighbours (straight, curved and diagonal),
  // a road over the overworld and a path through town laid the same way (flat, under what stands),
  // and a bridge along the way it spans with railings and ends, slanting or turning a corner
  // (WORLD_TILE_BLOCKS); the plain bridge and hedge stand in without them.
  "hedge_joined",
  "road_joined",
  "path_joined",
  // A city's lanes (the owner, 2026-11-07: "tiny roads centralizing around the city"), laid as a path is.
  "lane_joined",
  "bridge_ns",
  "bridge_ew",
  "bridge_diag",
  "bridge_turn",
  // A road's bridge over a river on the overworld (image packs; user, 2026-11-07: "bridges that go over water
  // instead of path"): one cell a piece, the road running west-east, north-south, north-west to south-east and
  // north-east to south-west (worldRoadBridgePiece).
  "road_bridge",
  // Standing sprites and props over the overworld's ground (image packs; user, 2026-11-07 review): a range's
  // ridges (eight, three cells by two) and foothill pines (eight, one cell), a built-up look's landmarks
  // (eight, one cell by two), and crater scars laid over the ground beside them (four of one cell, four of
  // two by two), shading only, so they take its colour.
  ...WORLD_STANDING_TILE_IDS,
  ...WORLD_PROP_TILE_IDS,
  ...WORLD_BUILDING_TILE_IDS,
  // A wood's floor under its trees (image packs; user, 2026-11-07: the old texture "looks a bit weird
  // underneath the trees"), a texture as the ground's.
  ...WORLD_FLOOR_TILE_IDS,
  ...WORLD_TOWN_PROPS,
  // Trees standing on a wooded look (image packs; WORLD_TREELINE_LOOKS).
  ...WORLD_TREELINE_LOOKS.map((look) => `treeline_${look}` as const),
  // Small things on open ground (image packs; WORLD_DECOR_LOOKS).
  ...WORLD_DECOR_LOOKS.map((look) => `decor_${look}` as const),
  // Maps of places (image packs; map editor Phase 3): a cave, dungeon or station set's floor, wall and liquid,
  // the liquid's edges, and eight props (WORLD_DUNGEON_PROP_COUNT; the sixth, dn_prop5, is the way out). Generic
  // ids, so one map plays with any set's pack.
  ...dungeonTileIds(),
] as const);
export type WorldTileId = (typeof WORLD_TILE_IDS)[number];
/** Ground an image pack may draw as a pattern (ground art in many looks): a variant larger
 *  than one cell is a texture laid over the ground by position (a cell at (x, y) draws the pattern's cell at
 *  (x mod w, y mod h)), so a texture several cells across tiles without a seam or a visible repeat. The first
 *  such variant is the pattern; the others are left aside, since mixing two would show where they meet. */
export const WORLD_PATTERN_TILE_IDS: readonly WorldTileId[] = Object.freeze([
  ...WORLD_GROUND_LOOKS,
  ...WORLD_FLOOR_TILE_IDS,
  "town_ground",
  "street",
  "square",
  "in_floor",
  "in_wall",
  "in_wall_face",
  "in_wall_divider",
  "dn_floor",
  "dn_wall",
  "dn_wall_face",
  "dn_liquid",
  "dn_wall_face",
  "dn_wall_top",
]);
/** Tiles only an image pack draws (whole buildings as sprites); a drawn pack's roofs and fronts stand in. */
export const WORLD_IMAGE_ONLY_TILE_IDS: readonly WorldTileId[] = Object.freeze([
  "house",
  "hall",
  ...WORLD_EDGE_TERRAINS.map((terrain) => `edge_${terrain}` as const),
  ...WORLD_GROUND_LOOKS.map((look) => `fringe_${look}` as const),
  "site",
  "bridge",
  "hedge",
  "hedge_joined",
  "road_joined",
  "path_joined",
  "lane_joined",
  "bridge_ns",
  "bridge_ew",
  "bridge_diag",
  "bridge_turn",
  "road_bridge",
  ...WORLD_STANDING_TILE_IDS,
  ...WORLD_PROP_TILE_IDS,
  ...WORLD_BUILDING_TILE_IDS,
  ...WORLD_FLOOR_TILE_IDS,
  "in_wall_face",
  "in_wall_divider",
  "in_wall_top",
  ...Array.from({ length: 8 }, (_, index) => `in_wall_deco${index}` as const),
  "in_rug_runner",
  "in_rug_square",
  "in_rug_large",
  "in_longtable",
  "in_bed_double",
  "in_bed_bunk",
  "in_drawers",
  ...WORLD_FURNITURE_SPRITES,
  ...WORLD_TREELINE_LOOKS.map((look) => `treeline_${look}` as const),
  ...WORLD_DECOR_LOOKS.map((look) => `decor_${look}` as const),
  ...WORLD_TOWN_PROPS,
  ...dungeonTileIds(),
]);
/** Tiles whose every variant is a block of pieces, cells across by down (worldTilePiece says where each piece
 *  lies in it): a hedge's pieces by which neighbours are hedges too (worldHedgePieces), a bridge's end, deck
 *  and end along the way it spans, slanting (`bridge_diag`) or turning a corner (`bridge_turn`)
 *  (worldBridgePieces). */
export const WORLD_TILE_BLOCKS: Readonly<Record<string, readonly [number, number]>> = Object.freeze({
  hedge_joined: [4, 23],
  road_joined: [4, 23],
  path_joined: [4, 23],
  lane_joined: [4, 23],
  bridge_ns: [1, 3],
  bridge_ew: [3, 1],
  bridge_diag: [6, 4],
  bridge_turn: [2, 2],
  road_bridge: [4, 1],
  mountain_ridges: [6, 8],
  mountain_pines: [4, 2],
  standing_city: [4, 4],
  standing_industry: [4, 4],
  ...Object.fromEntries(WORLD_PROP_TILE_IDS.map((id) => [id, [8, 3] as const])),
  ...Object.fromEntries(WORLD_BUILDING_TILE_IDS.map((id) => [id, blockOf(id)])),
  in_wall_top: [4, 4],
  dn_wall_top: [4, 4],
  ...Object.fromEntries(WORLD_TREELINE_LOOKS.map((look) => [`treeline_${look}`, [4, 2] as const])),
  // A range's eight peaks, each two cells by two (worldRangePeaks).
  treeline_mountains: [8, 4],
});
/** Every size a block tile's variant may be, the whole block first: a joined hedge may stop after its
 *  sixteen straight pieces (4 by 4) or its curved corners (4 by 5), and draws straight where it has no more. */
export const WORLD_TILE_BLOCK_SIZES: Readonly<Record<string, ReadonlyArray<readonly [number, number]>>> = Object.freeze(
  {
    hedge_joined: [
      [4, 23],
      [4, 5],
      [4, 4],
    ],
    road_joined: [
      [4, 23],
      [4, 5],
      [4, 4],
    ],
    path_joined: [
      [4, 23],
      [4, 5],
      [4, 4],
    ],
    lane_joined: [
      [4, 23],
      [4, 5],
      [4, 4],
    ],
    bridge_ns: [[1, 3]],
    bridge_ew: [[3, 1]],
    bridge_diag: [[6, 4]],
    bridge_turn: [[2, 2]],
    road_bridge: [[4, 1]],
    mountain_ridges: [[6, 8]],
    mountain_pines: [[4, 2]],
    standing_city: [[4, 4]],
    standing_industry: [[4, 4]],
    ...Object.fromEntries(WORLD_PROP_TILE_IDS.map((id) => [id, [[8, 3] as const]])),
    ...Object.fromEntries(WORLD_BUILDING_TILE_IDS.map((id) => [id, [blockOf(id)]])),
    in_wall_top: [[4, 4]],
    dn_wall_top: [[4, 4]],
    ...Object.fromEntries(WORLD_TREELINE_LOOKS.map((look) => [`treeline_${look}`, [[4, 2] as const]])),
    treeline_mountains: [[8, 4]],
  },
);

/** How far down (in pixels; up when below 0) to draw a sprite `rows` pixels tall so its visible art (the
 *  rows where `opaque`) sits centred top to bottom in it: a wall decoration hung centred on its cell, not
 *  standing on its foot. 0 for a sprite with nothing visible. */
export function worldCentredDrop(rows: number, opaque: (row: number) => boolean): number {
  let top = 0;
  while (top < rows && !opaque(top)) top++;
  if (top === rows) return 0;
  let bottom = rows;
  while (!opaque(bottom - 1)) bottom--;
  return (rows - top - bottom) / 2;
}

/** The trees standing in a cell of a wooded look: a staggered lattice across the map (rows 16 of a 48-pixel
 *  cell's pixels apart, trees 24 apart along a row, every other row shifted 12), each nudged up to 1.5
 *  pixels each way and picking one of the eight trees, kept where its base and the points 6 pixels up and
 *  to each side of it are all on the wooded floor (`onFloor`, at a point across the map in cells: the look
 *  as drawn through its fringe, so the trees follow its curved edge). `x` and `y` are where its trunk
 *  stands, in cells (fractions across the map). */
export function worldTreelineTrees(
  onFloor: (x: number, y: number) => boolean,
  x: number,
  y: number,
): Array<{ x: number; y: number; pick: number }> {
  const trees: Array<{ x: number; y: number; pick: number }> = [];
  const px = 1 / 48;
  for (let row = 0; row < 3; row++)
    for (let column = 0; column < 2; column++) {
      const salt = (row * 2 + column) * 3;
      const shift = (3 * y + row) % 2 === 0 ? 0 : 12;
      const tx = x + (6 + 24 * column + shift + (treeHash(x, y, salt) - 0.5) * 3) * px;
      const ty = y + (8 + 16 * row + (treeHash(x, y, salt + 1) - 0.5) * 3) * px;
      if (!onFloor(tx, ty) || !onFloor(tx - 6 * px, ty - 6 * px) || !onFloor(tx + 6 * px, ty - 6 * px)) continue;
      trees.push({ x: tx, y: ty, pick: Math.floor(treeHash(x, y, salt + 2) * 8) });
    }
  return trees;
}

/** The peaks standing in a cell of a range (its look's `treeline_mountains`, each peak two cells by two): a
 *  sparser staggered lattice than a wood's (48 pixels apart along a row, rows 30 apart, every other row
 *  shifted 24), each nudged up to 4 pixels each way, kept where its foot and the points 14 pixels to each
 *  side and 10 up are on the range's floor. Fields as worldTreelineTrees. */
export function worldRangePeaks(
  onFloor: (x: number, y: number) => boolean,
  x: number,
  y: number,
): Array<{ x: number; y: number; pick: number }> {
  const peaks: Array<{ x: number; y: number; pick: number }> = [];
  const px = 1 / 48;
  // Rows run on across cells: the rows whose line falls in this cell.
  for (let line = Math.ceil((y * 48 - 20) / 30); line * 30 + 20 < (y + 1) * 48; line++) {
    const shift = ((line % 2) + 2) % 2 === 0 ? 0 : 24;
    const ty0 = (line * 30 + 20) * px;
    const salt = line * 7;
    const tx = x + (12 + shift + (treeHash(x, line, salt) - 0.5) * 8) * px;
    const ty = ty0 + (treeHash(x, line, salt + 1) - 0.5) * 8 * px;
    if (!onFloor(tx, ty) || !onFloor(tx - 14 * px, ty) || !onFloor(tx + 14 * px, ty) || !onFloor(tx, ty - 10 * px))
      continue;
    peaks.push({ x: tx, y: ty, pick: Math.floor(treeHash(x, line, salt + 2) * 8) });
  }
  return peaks;
}

/** The ridges standing in a cell of a range (its pack's `mountain_ridges`, each three cells wide and two
 *  tall, a chain of peaks): staggered rows 40 pixels apart, 96 apart along a row (every other row shifted
 *  48), each nudged up to 6 pixels each way, kept where its foot, the points 56 pixels to each side and 20 up
 *  over its shoulders are on the range's floor, so neighbours overlap by a cell and read as one range. Fields
 *  as worldTreelineTrees, the foot in cells. */
export function worldRangeRidges(
  onFloor: (x: number, y: number) => boolean,
  x: number,
  y: number,
): Array<{ x: number; y: number; pick: number }> {
  const ridges: Array<{ x: number; y: number; pick: number }> = [];
  const px = 1 / 48;
  for (let line = Math.ceil((y * 48 - 30) / 40); line * 40 + 30 < (y + 1) * 48; line++) {
    const shift = ((line % 2) + 2) % 2 === 0 ? 0 : 48;
    const salt = line * 11 + 3;
    for (let start = Math.floor((x * 48 - shift) / 96) * 96 + shift; start < (x + 1) * 48; start += 96) {
      if (start < x * 48) continue;
      const tx = (start + (treeHash(start, line, salt) - 0.5) * 12) * px;
      const ty = (line * 40 + 30 + (treeHash(start, line, salt + 1) - 0.5) * 12) * px;
      const fits = [
        [0, 0],
        [-56, 0],
        [56, 0],
        [-28, -20],
        [28, -20],
        [0, -24],
      ].every(([dx, dy]) => onFloor(tx + dx! * px, ty + dy! * px));
      if (fits) ridges.push({ x: tx, y: ty, pick: Math.floor(treeHash(start, line, salt + 2) * 8) });
    }
  }
  return ridges;
}

/** Which `road_bridge` piece carries a road over the cell at (x, y): along its road neighbours, west-east (0),
 *  north-south (1), north-west to south-east (2) or north-east to south-west (3); across the river's run where
 *  the road neighbours say nothing (a lone cell, a turn), else west-east. */
export function worldRoadBridgePiece(
  isRoad: (x: number, y: number) => boolean,
  x: number,
  y: number,
  riverAcross?: "ns" | "ew",
): number {
  const [n, e, s, w] = [isRoad(x, y - 1), isRoad(x + 1, y), isRoad(x, y + 1), isRoad(x - 1, y)];
  if ((w || e) && !(n || s)) return 0;
  if ((n || s) && !(w || e)) return 1;
  if (!(n || e || s || w)) {
    const [nw, se, ne, sw] = [isRoad(x - 1, y - 1), isRoad(x + 1, y + 1), isRoad(x + 1, y - 1), isRoad(x - 1, y + 1)];
    if ((nw || se) && !(ne || sw)) return 2;
    if ((ne || sw) && !(nw || se)) return 3;
  }
  return riverAcross === "ns" ? 0 : riverAcross === "ew" ? 1 : 0;
}

/** A number in [0, 1) for a cell and a salt, the same every time. */
function treeHash(x: number, y: number, salt: number): number {
  let h = Math.imul(x + 0x9e37, 0x85ebca6b) ^ Math.imul(y + 0x7f4a, 0xc2b2ae35) ^ Math.imul(salt + 1, 0x27d4eb2f);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
}

/** Tiles laid out as `hedge_joined` is (worldTilePiece, worldJoinedPieces): a hedge or fence, a road over
 *  the overworld, a path through town. */
export const WORLD_JOINED_TILE_IDS: readonly string[] = Object.freeze([
  "hedge_joined",
  "road_joined",
  "path_joined",
  "lane_joined",
]);

/** `hedge_joined`'s curved corners (row 5), by the straight mask they stand in for: north and east, east and
 *  south, south and west, west and north. */
export const WORLD_HEDGE_CURVES: Readonly<Record<number, number>> = Object.freeze({ 3: 16, 6: 17, 12: 18, 9: 19 });
/** `hedge_joined`'s eighteen diagonal pieces (from row 6, two cells by two each, two to a row), by the
 *  hedge neighbours they join: straight ones north 1, east 2, south 4, west 8, and diagonal ones (counted
 *  only when neither straight cell between is a hedge) north-east 1, south-east 2, south-west 4, north-west 8,
 *  keyed "straight:diagonal". In order: the runs / and \, the four lone ends (toward NE, SE, SW, NW), the
 *  eight turns from straight to diagonal (W+NE, W+SE, E+NW, E+SW, N+SE, N+SW, S+NE, S+NW), and the four
 *  turns from diagonal to diagonal (NE+SE, SE+SW, SW+NW, NW+NE). */
export const WORLD_HEDGE_DIAGONALS: Readonly<Record<string, number>> = Object.freeze(
  Object.fromEntries(
    [
      "0:5",
      "0:10",
      "0:1",
      "0:2",
      "0:4",
      "0:8",
      "8:1",
      "8:2",
      "2:8",
      "2:4",
      "1:2",
      "1:4",
      "4:1",
      "4:8",
      "0:3",
      "0:6",
      "0:12",
      "0:9",
    ].map((key, index) => [key, 20 + index]),
  ),
);

/** Where a block tile's piece lies in its variant, in cells (w by h; a piece wider than a cell is drawn
 *  centred on its cell, spilling past it), or null when a variant of that size lacks it. A `hedge_joined`
 *  is its sixteen straight pieces by mask (rows 1 to 4), its four curved corners (row 5), then its eighteen
 *  diagonal pieces two cells by two (WORLD_HEDGE_DIAGONALS); a `bridge_diag` its six pieces two cells by
 *  two, / then \ (each: the end to the south, the deck, the end to the north); any other block one cell a
 *  piece, read left to right and top to bottom. */
export function worldTilePiece(
  id: string,
  piece: number,
  block: readonly [number, number],
): { x: number; y: number; w: number; h: number } | null {
  const [w, h] = block;
  if (!Number.isInteger(piece) || piece < 0) return null;
  if (WORLD_JOINED_TILE_IDS.includes(id)) {
    if (piece < 20) return piece < 4 * Math.min(h, 5) ? { x: piece % 4, y: Math.floor(piece / 4), w: 1, h: 1 } : null;
    const at = piece - 20;
    return at < 18 && h >= 23 ? { x: (at % 2) * 2, y: 5 + Math.floor(at / 2) * 2, w: 2, h: 2 } : null;
  }
  if (id === "treeline_mountains")
    return piece < 8 && w >= 8 && h >= 4 ? { x: (piece % 4) * 2, y: Math.floor(piece / 4) * 2, w: 2, h: 2 } : null;
  if (id === "mountain_ridges")
    return piece < 8 && w >= 6 && h >= 8 ? { x: (piece % 2) * 3, y: Math.floor(piece / 2) * 2, w: 3, h: 2 } : null;
  if (id === "standing_city" || id === "standing_industry")
    return piece < 8 && w >= 4 && h >= 4 ? { x: piece % 4, y: Math.floor(piece / 4) * 2, w: 1, h: 2 } : null;
  if (WORLD_BUILDING_PIECES[id]) {
    const at = WORLD_BUILDING_PIECES[id]![piece];
    const [bw, bh] = blockOf(id);
    return at && w >= bw && h >= bh ? at : null;
  }
  if ((WORLD_PROP_TILE_IDS as readonly string[]).includes(id)) {
    if (piece < 4) return w >= 4 ? { x: piece, y: 0, w: 1, h: 1 } : null;
    return piece < 8 && w >= 8 && h >= 3 ? { x: (piece - 4) * 2, y: 1, w: 2, h: 2 } : null;
  }
  if (id === "bridge_diag")
    return piece < 6 && w >= 6 && h >= 4 ? { x: (piece % 3) * 2, y: Math.floor(piece / 3) * 2, w: 2, h: 2 } : null;
  return piece < w * h ? { x: piece % w, y: Math.floor(piece / w), w: 1, h: 1 } : null;
}

/** A cell's neighbours of its own kind: straight ones north 1, east 2, south 4, west 8, and diagonal ones
 *  north-east 1, south-east 2, south-west 4, north-west 8, a diagonal one counted only when neither straight
 *  cell between is of the kind (else the two join round that cell). */
function joinMasks(same: (x: number, y: number) => boolean, x: number, y: number) {
  const [n, e, s, w] = [same(x, y - 1), same(x + 1, y), same(x, y + 1), same(x - 1, y)];
  const straight = (n ? 1 : 0) | (e ? 2 : 0) | (s ? 4 : 0) | (w ? 8 : 0);
  const diagonal =
    (!n && !e && same(x + 1, y - 1) ? 1 : 0) |
    (!s && !e && same(x + 1, y + 1) ? 2 : 0) |
    (!s && !w && same(x - 1, y + 1) ? 4 : 0) |
    (!n && !w && same(x - 1, y - 1) ? 8 : 0);
  return { straight, diagonal };
}
const DIAGONAL_BITS = [1, 2, 4, 8] as const;

/** A hedge cell's pieces of `hedge_joined`, drawn in order, one over another (worldTilePiece). Straight
 *  neighbours pick one of sixteen by mask (north 1, east 2, south 4, west 8: 0 a lone post, 5 a run north to
 *  south, 10 east to west, 15 a crossing), a corner drawn curved where the pack has it (WORLD_HEDGE_CURVES);
 *  diagonal ones the diagonal piece for the join (WORLD_HEDGE_DIAGONALS), or for a join it has none for the
 *  straight piece with a lone end toward each diagonal (two opposite ends as a run). `has` says which
 *  pieces the pack has; with none of the diagonals the hedge joins straight only. */
export function worldHedgePieces(
  isHedge: (x: number, y: number) => boolean,
  x: number,
  y: number,
  has: (piece: number) => boolean = () => true,
): number[] {
  return worldJoinedPieces(isHedge, x, y, has);
}

/** A joined tile's pieces for a cell (`hedge_joined`, `road_joined`, `path_joined`, laid out alike), as
 *  worldHedgePieces picks a hedge's: `same` says which cells it joins (a road the road's cells, a path its
 *  own and the streets and square it meets). */
export function worldJoinedPieces(
  same: (x: number, y: number) => boolean,
  x: number,
  y: number,
  has: (piece: number) => boolean = () => true,
): number[] {
  const { straight, diagonal } = joinMasks(same, x, y);
  const plain =
    WORLD_HEDGE_CURVES[straight] !== undefined && has(WORLD_HEDGE_CURVES[straight]!) && !diagonal
      ? WORLD_HEDGE_CURVES[straight]!
      : straight;
  if (!diagonal) return [plain];
  const exact = WORLD_HEDGE_DIAGONALS[`${straight}:${diagonal}`];
  if (exact !== undefined && has(exact)) return [exact];
  const layered: number[] = straight ? [straight] : [];
  let ends = diagonal;
  if (!straight)
    for (const [run, mask] of [
      [20, 5],
      [21, 10],
    ] as const)
      if ((ends & mask) === mask) {
        layered.push(run);
        ends &= ~mask;
      }
  for (const [index, bit] of DIAGONAL_BITS.entries()) if (ends & bit) layered.push(22 + index);
  return layered.every(has) ? layered : [straight];
}

/** A wall cell's pieces inside a building (three-quarters on): `face`, how many cells up from the floor its
 *  face is (0 the cell with floor or a doorway south of it, 1 the wall cell above that; `in_wall_face`'s
 *  rows count up from its bottom row), or null for no face; `divider`, whether it is a divider between two
 *  rooms seen from the room south of it (a wall cell with open floor south of it that is not part of a back
 *  wall: a back wall is a run across, at least two cells deep; a divider's face is `in_wall_divider`);
 *  `top`, its piece of `in_wall_top` by which neighbours are walls too, north 1, east 2, south 4, west 8
 *  (beyond the building counts as wall), drawn where it has no face or the pack's face has no row so high.
 *  `ground` is the rooms' cells ("#" a wall), `width` by `height`. Without `dividers` (a cave's rock), every
 *  wall cell with open floor south of it has a face. */
export function worldInteriorWallPiece(
  ground: string,
  width: number,
  height: number,
  x: number,
  y: number,
  dividers = true,
): { face: number | null; top: number; divider: boolean } {
  const wall = (wx: number, wy: number) =>
    wx < 0 || wy < 0 || wx >= width || wy >= height || ground[wy * width + wx] === "#";
  const open = (wx: number, wy: number) => wx >= 0 && wy >= 0 && wx < width && wy < height && !wall(wx, wy);
  const front = (wx: number, wy: number) => wall(wx, wy) && open(wx, wy + 1);
  // The face of a back wall: a run across (a neighbour's face too), the wall going on above it.
  const backFace = (wx: number, wy: number) =>
    front(wx, wy) && (!dividers || (wall(wx, wy - 1) && (front(wx - 1, wy) || front(wx + 1, wy))));
  const face = backFace(x, y) ? 0 : wall(x, y) && backFace(x, y + 1) ? 1 : null;
  const top = (wall(x, y - 1) ? 1 : 0) | (wall(x + 1, y) ? 2 : 0) | (wall(x, y + 1) ? 4 : 0) | (wall(x - 1, y) ? 8 : 0);
  return { face, top, divider: face === null && front(x, y) };
}

/** What a cave's or dungeon's back wall holds at an open cell (x, y), seen three-quarters on: "door" where the
 *  cell and the one north of it lead up through a back wall (its face beside both, the room south of it; a
 *  doorway set into the wall, `dn_door_wall`, two cells high over them), "stairs" where the back wall's
 *  face rises two cells right behind it (the way out set into it), else null. `ground` is the map's cells
 *  ("#" solid), `width` by `height`. */
export function worldBackWallOpening(
  ground: string,
  width: number,
  height: number,
  x: number,
  y: number,
): "door" | "stairs" | null {
  const open = (wx: number, wy: number) =>
    wx >= 0 && wy >= 0 && wx < width && wy < height && ground[wy * width + wx] !== "#";
  const face = (wx: number, wy: number, row: number) =>
    !open(wx, wy) && worldInteriorWallPiece(ground, width, height, wx, wy, false).face === row;
  if (!open(x, y)) return null;
  if (face(x, y - 1, 0) && face(x, y - 2, 1)) return "stairs";
  if (
    open(x, y - 1) &&
    open(x, y + 1) &&
    face(x - 1, y, 0) &&
    face(x + 1, y, 0) &&
    face(x - 1, y - 1, 1) &&
    face(x + 1, y - 1, 1)
  )
    return "door";
  return null;
}

/** A hedge cell's straight piece of `hedge_joined` (worldHedgePieces with only its sixteen straight pieces):
 *  its neighbours that are hedges too, north 1, east 2, south 4, west 8. */
export function worldHedgePiece(isHedge: (x: number, y: number) => boolean, x: number, y: number): number {
  return joinMasks(isHedge, x, y).straight;
}

/** A bridge cell's piece: `bridge_ns` or `bridge_ew` by the way its run goes (a lone cell: the way with land
 *  at both sides, else water at both of the others), and 0 for the end meeting land before it, 2 for the end
 *  meeting land after it, 1 for the deck (a one-cell bridge is all deck). `ground` reads a town's cell
 *  ("b" a bridge, "~" water, undefined off the map). */
export function worldBridgePiece(
  ground: (x: number, y: number) => string | undefined,
  x: number,
  y: number,
): { id: "bridge_ns" | "bridge_ew"; piece: number } {
  const bridge = (dx: number, dy: number) => ground(x + dx, y + dy) === "b";
  const land = (dx: number, dy: number) => {
    const cell = ground(x + dx, y + dy);
    return cell !== undefined && cell !== "b" && cell !== "~";
  };
  const water = (dx: number, dy: number) => ground(x + dx, y + dy) === "~";
  const northSouth =
    bridge(0, -1) || bridge(0, 1)
      ? true
      : bridge(-1, 0) || bridge(1, 0)
        ? false
        : (land(0, -1) && land(0, 1)) || (water(-1, 0) && water(1, 0)) || !(land(-1, 0) && land(1, 0));
  const [before, after] = northSouth ? [bridge(0, -1), bridge(0, 1)] : [bridge(-1, 0), bridge(1, 0)];
  const piece = !before && after ? 0 : before && !after ? 2 : 1;
  return { id: northSouth ? "bridge_ns" : "bridge_ew", piece };
}

/** `bridge_turn`'s quarter curves, by the straight bridge neighbours they join: north and east, east and
 *  south, south and west, west and north. */
const BRIDGE_TURNS: Readonly<Record<number, number>> = { 3: 0, 6: 1, 12: 2, 9: 3 };
/** `bridge_diag`'s end reaching toward each diagonal neighbour (north-east, south-east, south-west,
 *  north-west): the / run's south-west end, the \ run's north-west end, the / run's north-east end, the \
 *  run's south-east end. */
const BRIDGE_DIAG_ENDS = [0, 3, 2, 5] as const;

/** A bridge cell's pieces, drawn in order, one over another (worldTilePiece). Two bridge neighbours round a
 *  corner (north and east, ...) turn it (`bridge_turn`); a diagonal bridge neighbour (counted only when
 *  neither straight cell between is a bridge, so the way crosses that corner) slants it (`bridge_diag`: the
 *  / run 0 its south-west end, 1 its deck, 2 its north-east end; the \ run 3, 4, 5 the same from the
 *  north-west); otherwise the straight piece (worldBridgePiece). A cell joining more ways than one piece
 *  shows draws the straight piece with an end toward each diagonal. `has` says which pieces the pack has;
 *  without them the bridge runs straight. */
export function worldBridgePieces(
  ground: (x: number, y: number) => string | undefined,
  x: number,
  y: number,
  has: (id: string, piece: number) => boolean = () => true,
): Array<{ id: string; piece: number }> {
  const straightPiece = worldBridgePiece(ground, x, y);
  const { straight, diagonal } = joinMasks((bx, by) => ground(bx, by) === "b", x, y);
  const pick = (pieces: Array<{ id: string; piece: number }>) =>
    pieces.every((each) => has(each.id, each.piece)) ? pieces : [straightPiece];
  if (!diagonal) {
    const turn = BRIDGE_TURNS[straight];
    return turn === undefined ? [straightPiece] : pick([{ id: "bridge_turn", piece: turn }]);
  }
  if (!straight) {
    const run =
      diagonal === 1
        ? 0
        : diagonal === 5
          ? 1
          : diagonal === 4
            ? 2
            : diagonal === 2
              ? 3
              : diagonal === 10
                ? 4
                : diagonal === 8
                  ? 5
                  : -1;
    if (run >= 0) return pick([{ id: "bridge_diag", piece: run }]);
  }
  return pick([
    ...(straight ? [straightPiece] : []),
    ...DIAGONAL_BITS.flatMap((bit, index) =>
      diagonal & bit ? [{ id: "bridge_diag", piece: BRIDGE_DIAG_ENDS[index]! }] : [],
    ),
  ]);
}

const colour = z.string().regex(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i, "A colour must be #rrggbb or #rrggbbaa");
const row = z.string().length(TILE_PACK_SIZE);
const variant = z.array(row).length(TILE_PACK_SIZE);

export const tilePackSchema = z
  .object({
    tilePackVersion: z.literal(1),
    /** Stored packs are namespaced (`local/...`); a built-in pack's id is its family's. */
    id: z
      .string()
      .min(1)
      .max(80)
      .regex(/^[a-z0-9][a-z0-9_/-]*$/, "An id must use only lowercase letters, digits, _ - and /"),
    name: z.string().trim().min(1).max(80),
    /** The setting family it is drawn for (fantasy, wuxia ...), or a kit's own. */
    family: z.string().trim().min(1).max(40),
    version: z.number().int().min(1).max(100_000),
    author: z.string().trim().max(80).optional(),
    palette: z.array(colour).min(1).max(TILE_PACK_ALPHABET.length),
    tiles: z.record(z.string().max(40), z.array(variant).min(1).max(TILE_PACK_MAX_VARIANTS)),
  })
  .strict();
export type DrawnTilePack = z.infer<typeof tilePackSchema>;

const PNG_DATA_URL = "data:image/png;base64,";
const sheetId = z
  .string()
  .regex(/^[a-z0-9][a-z0-9_-]{0,39}$/, "A sheet's id must use only lowercase letters, digits, _ and -");
// Sprites span at most TILE_PACK_IMAGE_SPAN cells (checked by id below); edge blocks run longer.
const span = z.number().int().min(1).max(TILE_PACK_EDGE_BLOCK_MAX_ROWS);

export const imageTilePackSchema = z
  .object({
    tilePackVersion: z.literal(2),
    id: tilePackSchema.shape.id,
    name: tilePackSchema.shape.name,
    family: tilePackSchema.shape.family,
    version: tilePackSchema.shape.version,
    author: tilePackSchema.shape.author,
    tileSize: z
      .number()
      .int()
      .min(TILE_PACK_IMAGE_CELL[0])
      .max(TILE_PACK_IMAGE_CELL[1])
      .refine((size) => size % 16 === 0, "A cell's size must be a multiple of 16 pixels"),
    sheets: z
      .array(
        z
          .object({
            id: sheetId,
            png: z.string().startsWith(PNG_DATA_URL, "A sheet must be a PNG data URL").max(TILE_PACK_IMAGE_MAX_BYTES),
            width: z.number().int().min(1).max(TILE_PACK_IMAGE_SHEET_PX),
            height: z.number().int().min(1).max(TILE_PACK_IMAGE_SHEET_PX),
          })
          .strict(),
      )
      .min(1)
      .max(TILE_PACK_IMAGE_SHEETS),
    tiles: z.record(
      z.string().max(40),
      z
        .array(
          z
            .object({
              sheet: sheetId,
              x: z.number().int().min(0).max(TILE_PACK_IMAGE_SHEET_PX),
              y: z.number().int().min(0).max(TILE_PACK_IMAGE_SHEET_PX),
              w: span.optional(),
              h: span.optional(),
            })
            .strict(),
        )
        .min(1)
        .max(TILE_PACK_MAX_VARIANTS),
    ),
    /** People who walk (Pixelforge characters): each a block of frames on a sheet, RPG Maker's layout. */
    characters: z
      .array(
        z
          .object({
            id: sheetId,
            sheet: sheetId,
            /** The block's top-left cell. */
            x: z.number().int().min(0).max(TILE_PACK_IMAGE_SHEET_PX),
            y: z.number().int().min(0).max(TILE_PACK_IMAGE_SHEET_PX),
            /** One frame's size in cells: one wide and two tall by default (48 x 96 at 48 px cells). */
            w: z.number().int().min(1).max(2).optional(),
            h: z.number().int().min(1).max(3).optional(),
            /** Who may wear it: the party, townsfolk, or both (when left out). */
            for: z
              .array(z.enum(["party", "folk"]))
              .min(1)
              .max(2)
              .optional(),
            /** Which of the sheet's colours are hair, eyes, skin and clothes, for recolouring to each person. */
            recolour: z
              .object(
                Object.fromEntries(
                  ["hair", "eyes", "skin", "clothes"].map((region) => [
                    region,
                    z.array(colour).max(TILE_PACK_RECOLOUR_COLOURS).optional(),
                  ]),
                ) as Record<"hair" | "eyes" | "skin" | "clothes", z.ZodOptional<z.ZodArray<typeof colour>>>,
              )
              .strict()
              .optional(),
          })
          .strict(),
      )
      .max(TILE_PACK_MAX_CHARACTERS)
      .optional(),
  })
  .strict();
export type ImageTilePack = z.infer<typeof imageTilePackSchema>;
export type ImageCharacter = NonNullable<ImageTilePack["characters"]>[number];
/** A character's walking block (RPG Maker's layout): three frames across (step, stand, step) by four rows,
 *  facing down, left, right and up. */
export const CHARACTER_FACINGS = Object.freeze(["down", "left", "right", "up"] as const);
export type CharacterFacing = (typeof CHARACTER_FACINGS)[number];

/** The frame a walk shows at a time: step, stand, step, stand (RPG Maker's 0-1-2-1). */
export const characterFrameAt = (now: number) => [0, 1, 2, 1][Math.floor(now / 180) % 4]!;
/** Which way a move faces, by its larger axis (`was` kept within a few degrees of the diagonal). */
export function characterFacing(dx: number, dy: number, was: CharacterFacing = "down"): CharacterFacing {
  if (dx === 0 && dy === 0) return was;
  const horizontal =
    Math.abs(dx) > Math.abs(dy) * 1.15 || (Math.abs(dy) <= Math.abs(dx) * 1.15 && (was === "left" || was === "right"));
  return horizontal ? (dx < 0 ? "left" : "right") : dy < 0 ? "up" : "down";
}
export type ImageTile = ImageTilePack["tiles"][string][number];

/** A tile pack: drawn (16 px rows on a palette) or made of images. */
export type TilePack = DrawnTilePack | ImageTilePack;

export type TilePackRead = { ok: true; pack: TilePack; notes: string[] } | { ok: false; issues: string[] };

const KNOWN = new Set<string>(WORLD_TILE_IDS);
/** Tiles an image pack may give seasonal variants, as `<id>@<season>` (drawn in that season, the plain id
 *  otherwise): the ground and its fringes, the town's ground and its trees, a forest's trees. */
export const WORLD_SEASONAL_TILE_IDS: readonly WorldTileId[] = Object.freeze([
  ...WORLD_GROUND_LOOKS,
  ...WORLD_GROUND_LOOKS.map((look) => `fringe_${look}` as const),
  "town_ground",
  "tree",
  ...WORLD_TREELINE_LOOKS.map((look) => `treeline_${look}` as const),
  ...WORLD_DECOR_LOOKS.map((look) => `decor_${look}` as const),
  "road_bridge",
  ...WORLD_STANDING_TILE_IDS,
  ...WORLD_FLOOR_TILE_IDS,
  ...WORLD_PROP_TILE_IDS,
  ...WORLD_BUILDING_TILE_IDS,
]);
const IMAGE_KNOWN = new Set<string>([
  ...WORLD_TILE_IDS,
  ...WORLD_SEASONAL_TILE_IDS.flatMap((id) => WORLD_SEASONS.map((season) => `${id}@${season}`)),
]);

let crcTable: Uint32Array | null = null;
function crc32(bytes: Uint8Array, from: number, to: number): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let at = from; at < to; at++) crc = crcTable[(crc ^ bytes[at]!) & 0xff]! ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** A PNG data URL checked whole without decoding its pixels, the same in the browser and the server: the
 *  signature, an IHDR first, every chunk's CRC, an IEND last with nothing after it. Its size, or why not. */
export function pngDataUrlCheck(dataUrl: string): { width: number; height: number } | { issue: string } {
  if (!dataUrl.startsWith(PNG_DATA_URL)) return { issue: "is not a PNG data URL" };
  let bytes: Uint8Array;
  try {
    const text = atob(dataUrl.slice(PNG_DATA_URL.length));
    bytes = new Uint8Array(text.length);
    for (let at = 0; at < text.length; at++) bytes[at] = text.charCodeAt(at);
  } catch {
    return { issue: "is not base64" };
  }
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  if (bytes.length < 8 || signature.some((byte, at) => bytes[at] !== byte)) return { issue: "is not a PNG" };
  const word = (at: number) =>
    ((bytes[at]! << 24) | (bytes[at + 1]! << 16) | (bytes[at + 2]! << 8) | bytes[at + 3]!) >>> 0;
  let at = 8;
  let size: { width: number; height: number } | null = null;
  for (let index = 0; ; index++) {
    if (at + 12 > bytes.length) return { issue: "ends before its last chunk" };
    const length = word(at);
    const type = String.fromCharCode(bytes[at + 4]!, bytes[at + 5]!, bytes[at + 6]!, bytes[at + 7]!);
    const end = at + 8 + length;
    if (end + 4 > bytes.length) return { issue: "ends inside a chunk" };
    if (crc32(bytes, at + 4, end) !== word(end)) return { issue: `has a damaged ${type} chunk` };
    if (index === 0) {
      if (type !== "IHDR" || length !== 13) return { issue: "does not begin with its header" };
      size = { width: word(at + 8), height: word(at + 12) };
    }
    at = end + 4;
    if (type === "IEND") break;
  }
  if (at !== bytes.length) return { issue: "has data after its end" };
  return size!;
}

/** A pack read and checked: its shape, every pixel within its palette (a drawn pack), every sheet a PNG
 *  of its stated size and every tile inside its sheet (an image pack); tiles the Engine does not draw are
 *  left out and noted. An image pack's sheets are checked by their headers here; the server also decodes
 *  them before keeping one. */
export function parseTilePack(input: unknown): TilePackRead {
  let value = input;
  if (typeof input === "string") {
    if (input.length > TILE_PACK_IMAGE_FILE_MAX_BYTES)
      return { ok: false, issues: ["The file is larger than a tile pack can be."] };
    try {
      value = JSON.parse(input);
    } catch {
      return { ok: false, issues: ["The file is not JSON."] };
    }
    if (input.length > TILE_PACK_MAX_BYTES && (value as { tilePackVersion?: unknown } | null)?.tilePackVersion !== 2)
      return { ok: false, issues: ["The file is larger than a tile pack can be."] };
  }
  if ((value as { tilePackVersion?: unknown } | null)?.tilePackVersion === 2) return parseImageTilePack(value);
  const parsed = tilePackSchema.safeParse(value);
  if (!parsed.success) {
    return { ok: false, issues: parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`) };
  }
  const pack = parsed.data;
  const notes: string[] = [];
  const issues: string[] = [];
  const allowed = new Set([TILE_PACK_CLEAR, ...TILE_PACK_ALPHABET.slice(0, pack.palette.length)]);
  const tiles: DrawnTilePack["tiles"] = {};
  for (const [id, variants] of Object.entries(pack.tiles)) {
    if (!KNOWN.has(id)) {
      notes.push(`"${id}" is not a tile the Engine uses, so it was left out.`);
      continue;
    }
    // A whole building is a sprite, which only an image pack has; a drawn pack's roofs and fronts stand in.
    if (WORLD_IMAGE_ONLY_TILE_IDS.includes(id as WorldTileId)) {
      notes.push(`"${id}" can only come from an image pack, so it was left out.`);
      continue;
    }
    variants.forEach((rows, index) => {
      rows.forEach((line, y) => {
        for (const char of line) {
          if (!allowed.has(char)) {
            issues.push(`${id} variant ${index + 1} row ${y + 1}: "${char}" is not in the palette.`);
            return;
          }
        }
      });
    });
    tiles[id] = variants;
  }
  if (issues.length) return { ok: false, issues: issues.slice(0, 20) };
  return { ok: true, pack: { ...pack, tiles }, notes: notes.slice(0, 20) };
}

function parseImageTilePack(value: unknown): TilePackRead {
  const parsed = imageTilePackSchema.safeParse(value);
  if (!parsed.success) {
    return { ok: false, issues: parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`) };
  }
  const pack = parsed.data;
  const notes: string[] = [];
  const issues: string[] = [];
  const sheets = new Map<string, ImageTilePack["sheets"][number]>();
  let bytes = 0;
  let pixels = 0;
  for (const sheet of pack.sheets) {
    if (sheets.has(sheet.id)) issues.push(`Two sheets are called "${sheet.id}".`);
    sheets.set(sheet.id, sheet);
    bytes += sheet.png.length;
    pixels += sheet.width * sheet.height;
    const checked = pngDataUrlCheck(sheet.png);
    if ("issue" in checked) issues.push(`The sheet "${sheet.id}" ${checked.issue}.`);
    else if (checked.width !== sheet.width || checked.height !== sheet.height)
      issues.push(
        `The sheet "${sheet.id}" is ${checked.width} x ${checked.height}, not ${sheet.width} x ${sheet.height}.`,
      );
  }
  if (bytes > TILE_PACK_IMAGE_MAX_BYTES) issues.push("The sheets are larger than a tile pack can be.");
  if (pixels > TILE_PACK_IMAGE_MAX_PIXELS)
    issues.push(`The sheets hold more than ${TILE_PACK_IMAGE_MAX_PIXELS.toLocaleString("en")} pixels together.`);
  const tiles: ImageTilePack["tiles"] = {};
  for (const [id, variants] of Object.entries(pack.tiles)) {
    if (!IMAGE_KNOWN.has(id)) {
      notes.push(`"${id}" is not a tile the Engine uses, so it was left out.`);
      continue;
    }
    variants.forEach((tile, index) => {
      const sheet = sheets.get(tile.sheet);
      if (!sheet) {
        issues.push(`${id} variant ${index + 1}: no sheet "${tile.sheet}".`);
        return;
      }
      const [w, h] = [tile.w ?? 1, tile.h ?? 1];
      if ((tile.x + w) * pack.tileSize > sheet.width || (tile.y + h) * pack.tileSize > sheet.height)
        issues.push(`${id} variant ${index + 1} extends past the edge of the sheet "${sheet.id}".`);
      // An edge tile is a block of sixteen pieces, four cells by four, or longer with its slanted corners (4 by
      // 6) and its curved runs (4 by 30); a sprite spans at most TILE_PACK_IMAGE_SPAN cells each way.
      const sizes = WORLD_TILE_BLOCK_SIZES[id];
      if (sizes) {
        if (!sizes.some(([bw, bh]) => w === bw && h === bh))
          issues.push(
            `${id} variant ${index + 1} is ${w} by ${h} cells; its block is ${sizes.map(([bw, bh]) => `${bw} by ${bh}`).join(" or ")}.`,
          );
      } else if (id.startsWith("edge_") || id.startsWith("fringe_")) {
        if (w !== 4 || !(WORLD_EDGE_BLOCK_ROWS as readonly number[]).includes(h))
          issues.push(
            `${id} variant ${index + 1} is ${w} by ${h} cells; ${id.startsWith("fringe_") ? "a fringe's" : "an edge tile's"} block must be 4 by 4, 4 by 6, or 4 by 30.`,
          );
      } else if (w > TILE_PACK_IMAGE_SPAN || h > TILE_PACK_IMAGE_SPAN)
        issues.push(
          `${id} variant ${index + 1} spans ${w} by ${h} cells; at most ${TILE_PACK_IMAGE_SPAN} cells in each direction.`,
        );
    });
    tiles[id] = variants;
  }
  // The characters' blocks are drawn from one canvas of their own (2048 pixels wide, at most 8192 tall):
  // packs whose blocks could not fit on it are refused here, so none is drawn as the plain fallback.
  const blockPixels = (pack.characters ?? []).reduce(
    (sum, character) => sum + 3 * (character.w ?? 1) * 4 * (character.h ?? 2) * pack.tileSize ** 2,
    0,
  );
  if (blockPixels > 2048 * 6144)
    issues.push("The characters' frames are too large for one pack; use fewer or smaller characters.");
  const characterIds = new Set<string>();
  for (const character of pack.characters ?? []) {
    if (characterIds.has(character.id)) issues.push(`Two characters are called "${character.id}".`);
    characterIds.add(character.id);
    const sheet = sheets.get(character.sheet);
    if (!sheet) {
      issues.push(`The character "${character.id}": no sheet "${character.sheet}".`);
      continue;
    }
    const [w, h] = [character.w ?? 1, character.h ?? 2];
    if ((character.x + 3 * w) * pack.tileSize > sheet.width || (character.y + 4 * h) * pack.tileSize > sheet.height)
      issues.push(`The character "${character.id}" extends past the edge of the sheet "${sheet.id}".`);
    const seen = new Map<string, string>();
    for (const [region, colours] of Object.entries(character.recolour ?? {})) {
      for (const value of colours ?? []) {
        const key = value.slice(0, 7).toLowerCase();
        const other = seen.get(key);
        if (other && other !== region)
          issues.push(`The character "${character.id}" lists ${key} as both ${other} and ${region}.`);
        seen.set(key, region);
      }
    }
  }
  if (issues.length) return { ok: false, issues: issues.slice(0, 20) };
  return { ok: true, pack: { ...pack, tiles }, notes };
}

/** A tile's pixels as RGBA, row by row. */
export function tilePackPixels(pack: DrawnTilePack, rows: readonly string[]): Uint8ClampedArray<ArrayBuffer> {
  const colours = pack.palette.map((value) => {
    const hex = value.slice(1);
    return [0, 2, 4, 6].map((at) => (at < hex.length ? parseInt(hex.slice(at, at + 2), 16) : 255));
  });
  const out = new Uint8ClampedArray(TILE_PACK_SIZE * TILE_PACK_SIZE * 4);
  rows.forEach((line, y) => {
    [...line].forEach((char, x) => {
      if (char === TILE_PACK_CLEAR) return;
      const rgba = colours[TILE_PACK_ALPHABET.indexOf(char)];
      if (rgba) out.set(rgba, (y * TILE_PACK_SIZE + x) * 4);
    });
  });
  return out;
}
