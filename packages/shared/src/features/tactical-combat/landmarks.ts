import type { TacticalGrid, TacticalTerrain } from "./types.js";

/**
 * What a place is known by, put on a fight's board as its own shape: a bridge is a crossing over water, a palisade a wall
 * with a gate in it. Five of six boards in one playtest showed nothing of the place the story described (2026-12-29).
 */
export const TACTICAL_LANDMARKS = [
  "bridge",
  "ford",
  "riverbank",
  "palisade",
  "town-wall",
  "barricade",
  "camp",
  "altar",
  "columns",
  "graves",
  "wagon",
  "mill",
  "house",
  "well",
  "statue",
] as const;
export type TacticalLandmarkKind = (typeof TACTICAL_LANDMARKS)[number];

/** What a landmark's cell is drawn as. Its terrain alone says what may be done there. */
export const TACTICAL_MARKS = [
  "bridge",
  "shallows",
  "palisade",
  "gate",
  "town-wall",
  "barricade",
  "campfire",
  "tent",
  "altar",
  "column",
  "grave",
  "wagon",
  "mill",
  "house",
  "well",
  "statue",
] as const;
export type TacticalMark = (typeof TACTICAL_MARKS)[number];

export const TACTICAL_LANDMARKS_MOST = 3;

const RIVER: ReadonlySet<TacticalLandmarkKind> = new Set(["bridge", "ford"]);
const RAMPART: ReadonlySet<TacticalLandmarkKind> = new Set(["palisade", "town-wall", "barricade"]);

/** The landmarks that fit on one board together: one river, one wall across it, each kind once. */
export function tacticalLandmarksKept(kinds: readonly TacticalLandmarkKind[]): TacticalLandmarkKind[] {
  const kept: TacticalLandmarkKind[] = [];
  for (const kind of kinds) {
    if (kept.length >= TACTICAL_LANDMARKS_MOST || kept.includes(kind)) continue;
    if ([RIVER, RAMPART].some((group) => group.has(kind) && kept.some((one) => group.has(one)))) continue;
    if (kind === "riverbank" && kept.some((one) => RIVER.has(one))) continue;
    kept.push(kind);
  }
  return kept;
}

/** Whether a landmark stands on a way across the board, which is laid as a road. */
export const tacticalLandmarkOnRoad = (kind: TacticalLandmarkKind): boolean => kind === "bridge" || RAMPART.has(kind);

/** Where the story's own words name one. The first that fit are kept, the ones that shape a board most first. */
const TOLD: ReadonlyArray<readonly [TacticalLandmarkKind, RegExp]> = [
  ["bridge", /\b(?:foot|draw|rope)?bridges?\b/iu],
  [
    "ford",
    /\b(?:the|a|river|old|shallow|stony|muddy) ford\b|\b\p{Lu}[\p{L}']+(?: \p{Lu}[\p{L}']+)? Ford\b|\bford(?:ing)? the\b|\bshallows\b/u,
  ],
  ["palisade", /\b(?:palisade|stockade)/iu],
  [
    "town-wall",
    /\b(?:town|city|curtain|fortress|castle|outer) walls?\b|\bramparts?\b|\bbattlements?\b|\bgatehouse\b/iu,
  ],
  ["barricade", /\bbarricade|\broadblocks?\b/iu],
  ["camp", /\b(?:camp|campsite|camps|encampment|tents?|campfires?)\b/iu],
  ["altar", /\baltars?\b|\bshrines?\b|\bsacrificial\b/iu],
  ["mill", /\b(?:water|wind|saw)?mills?\b/iu],
  ["columns", /\btemples?\b|\bcolonnades?\b|\bpillar(?:s|ed)\b|\bcolumns\b|\bcathedral\b/iu],
  ["graves", /\bgrave(?:yard|s|stones?)\b|\bcemetery\b|\bchurchyard\b|\btombstones?\b/iu],
  ["wagon", /\bwagons?\b|\bcaravans?\b|\bcarts?\b/iu],
  ["house", /\bfarm(?:house|stead)?\b|\bcottages?\b|\bhomestead\b|\bcabin\b|\bbarns?\b/iu],
  ["well", /\b(?:stone|old|village|dry|the) well\b/iu],
  ["statue", /\bstatues?\b/iu],
  ["riverbank", /\briver ?banks?\b|\briverside\b|\blakeshore\b|\b(?:along|beside|by) the (?:river|stream|lake)\b/iu],
];
/** A place a ford is a car in. */
const MOTORS = /\b(?:cars?|sedan|truck|engine|parked|garage|driver|motor)\b/iu;

export function tacticalLandmarksTold(...texts: ReadonlyArray<string | null | undefined>): TacticalLandmarkKind[] {
  const text = texts.filter(Boolean).join(". ").slice(0, 2000);
  return tacticalLandmarksKept(
    TOLD.filter(([kind, words]) => words.test(text) && !(kind === "ford" && MOTORS.test(text))).map(([kind]) => kind),
  );
}

/** How the board is measured where a landmark is laid. */
export interface TacticalLandmarkGround {
  /** How many times a standard board's size it is. */
  scale: number;
  /** The middle rows, where a road runs or would. */
  way: { y: number; rows: number };
  /** The rows and columns the sides engage in. */
  arena: { x: number; y: number; width: number; height: number };
  /** Whether a cell may be changed: on the map, and nobody lines up there. */
  free: (x: number, y: number) => boolean;
  set: (x: number, y: number, terrain: TacticalTerrain) => void;
  random: () => number;
}

/** Lays the landmarks on a board, marks their cells for the drawing, and gives back the cells nothing may change. */
export function layTacticalLandmarks(
  grid: TacticalGrid,
  asked: readonly TacticalLandmarkKind[],
  ground: TacticalLandmarkGround,
): Set<string> {
  const kept = new Set<string>();
  const marks: Record<string, TacticalMark> = {};
  const { scale, way, arena, random } = ground;
  const key = (x: number, y: number) => `${x},${y}`;
  const onWay = (y: number) => y >= way.y && y < way.y + way.rows;
  const put = (x: number, y: number, terrain: TacticalTerrain, mark?: TacticalMark) => {
    if (!ground.free(x, y) || kept.has(key(x, y))) return false;
    ground.set(x, y, terrain);
    kept.add(key(x, y));
    if (mark) marks[key(x, y)] = mark;
    return true;
  };
  /** A block of cells, laid whole or not at all. */
  const block = (x: number, y: number, width: number, height: number, terrain: TacticalTerrain, mark: TacticalMark) => {
    const cells = Array.from({ length: width * height }, (_, at) => ({
      x: x + (at % width),
      y: y + Math.floor(at / width),
    }));
    // (one cell of room round it, so that two of a kind never read as one)
    const clear = cells.every(
      (cell) => ground.free(cell.x, cell.y) && !onWay(cell.y) && !kept.has(key(cell.x, cell.y)),
    );
    const near = cells.some(({ x: cx, y: cy }) =>
      [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => marks[key(cx + dx, cy + dy)] === mark)),
    );
    if (!clear || near) return false;
    for (const cell of cells) put(cell.x, cell.y, terrain, mark);
    return true;
  };
  const middle = arena.x + Math.floor(arena.width / 2);
  const rows = Array.from({ length: grid.height }, (_, y) => y);
  const river = asked.some((kind) => RIVER.has(kind));
  /** Tries a block at each of these places until one takes it. */
  const somewhere = (
    places: ReadonlyArray<readonly [number, number]>,
    size: readonly [number, number],
    terrain: TacticalTerrain,
    mark: TacticalMark,
  ) => places.some(([x, y]) => block(x, y, size[0], size[1], terrain, mark));
  const north = arena.y + scale - 1;
  const south = arena.y + arena.height - scale;

  // The river runs from north to south through the middle, and is crossed where the road is.
  if (river) {
    const wide = 2 * scale;
    const x0 = middle - scale;
    const ford = asked.includes("ford");
    const reach = ford ? 2 * scale : 0;
    for (const y of rows) {
      const crossed = y >= way.y - reach && y < way.y + way.rows + reach;
      for (let x = x0; x < x0 + wide; x++)
        put(x, y, crossed ? "plains" : "water", crossed ? (ford ? "shallows" : "bridge") : undefined);
      // The banks beside the crossing stay open.
      if (crossed) for (const x of [x0 - 1, x0 + wide]) put(x, y, "plains");
    }
  }
  if (asked.includes("riverbank"))
    for (let y = arena.y; y < arena.y + scale; y++) for (let x = 0; x < grid.width; x++) put(x, y, "water");

  // A wall across the board, east of the middle, with its gate on the road and a breach to each side of it.
  const wall = asked.find((kind) => RAMPART.has(kind));
  if (wall) {
    const x = river ? middle + scale + 1 : middle + Math.max(0, scale - 1);
    const breach = [way.y - 2 * scale, way.y + way.rows + scale];
    for (const y of rows) {
      if (onWay(y)) {
        put(x, y, "plains", wall === "barricade" ? undefined : "gate");
        for (const beside of [x - 1, x + 1]) put(beside, y, "plains");
        continue;
      }
      if (wall === "barricade") {
        if (Math.abs(y - way.y - way.rows / 2 + 0.5) <= way.rows + scale) put(x, y, "ruin", "barricade");
      } else if (breach.some((at) => y >= at && y < at + scale))
        put(x, y, "ruin", wall === "palisade" ? "barricade" : undefined);
      else put(x, y, "wall", wall as TacticalMark);
    }
  }

  const across = [
    middle,
    middle - 2 * scale,
    middle + 2 * scale,
    middle - 3 * scale,
    middle + 3 * scale,
    middle - 1,
    middle + 1,
  ];
  const edges = across.flatMap(
    (x) =>
      [
        [x, north],
        [x, south],
      ] as Array<readonly [number, number]>,
  );
  const inner = across.flatMap(
    (x) =>
      [
        [x, way.y - 2],
        [x, way.y + way.rows + 1],
      ] as Array<readonly [number, number]>,
  );
  if (asked.includes("mill")) {
    // A mill by a river stands at the water, its wheel in it.
    const beside = river ? [[middle + scale, arena.y] as const, [middle - scale - 3, arena.y] as const] : [];
    somewhere([...beside, ...across.map((x) => [x - 1, arena.y] as const)], [3, 2], "wall", "mill");
  }
  if (asked.includes("house"))
    somewhere(
      across.map((x) => [x - 1, arena.y] as const),
      [3, 2],
      "wall",
      "house",
    );
  if (asked.includes("camp")) {
    const fire = [...inner, ...edges].find(([x, y]) => block(x, y, 1, 1, "ruin", "campfire"));
    if (fire) {
      // The tents stand round the fire, two squares off or a little more.
      const round = rows
        .flatMap((y) => Array.from({ length: grid.width }, (_, x) => [x, y] as const))
        .map(([x, y]) => ({ x, y, far: Math.abs(x + 0.5 - fire[0]) + Math.abs(y - fire[1]) }))
        .filter(({ far }) => far >= 2.5)
        .sort((a, b) => a.far - b.far || a.y - b.y || a.x - b.x);
      let pitched = 0;
      for (const { x, y } of round)
        if (pitched < Math.min(5, 2 * scale + 1) && block(x, y, 2, 1, "wall", "tent")) pitched++;
    }
  }
  if (asked.includes("altar")) somewhere([...inner, ...edges], [2, 1], "ruin", "altar");
  if (asked.includes("columns"))
    for (const y of [way.y - 2, way.y + way.rows + 1])
      for (let x = middle - 3 * scale; x <= middle + 3 * scale; x += 2) block(x, y, 1, 1, "wall", "column");
  if (asked.includes("statue")) somewhere([...inner, ...edges], [1, 1], "wall", "statue");
  if (asked.includes("well")) somewhere([...inner, ...edges], [1, 1], "ruin", "well");
  if (asked.includes("wagon")) somewhere([...inner, ...edges], [2, 1], "ruin", "wagon");
  if (asked.includes("graves")) {
    const wanted = 6 * scale * scale;
    let laid = 0;
    for (let tries = 0; tries < wanted * 12 && laid < wanted; tries++)
      if (
        block(
          arena.x + Math.floor(random() * arena.width),
          arena.y + Math.floor(random() * arena.height),
          1,
          1,
          "ruin",
          "grave",
        )
      )
        laid++;
  }
  if (Object.keys(marks).length) grid.marks = marks;
  return kept;
}

const WALLED_MARKS: ReadonlySet<TacticalMark> = new Set([
  "palisade",
  "town-wall",
  "tent",
  "house",
  "mill",
  "column",
  "statue",
]);
const OPEN_MARKS: ReadonlySet<TacticalMark> = new Set(["bridge", "gate", "shallows"]);

/** The landmark a square is part of, as long as its ground is as it was laid: a wall blown down is no palisade. */
export function tacticalMarkAt(
  grid: { tiles: ReadonlyArray<ReadonlyArray<string>>; marks?: Readonly<Record<string, TacticalMark>> },
  x: number,
  y: number,
): TacticalMark | undefined {
  const mark = grid.marks?.[`${x},${y}`];
  if (!mark) return undefined;
  const laid = WALLED_MARKS.has(mark) ? "wall" : OPEN_MARKS.has(mark) ? "plains" : "ruin";
  return grid.tiles[y]?.[x] === laid ? mark : undefined;
}
