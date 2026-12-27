// Hex boards (Capability API 1.893): the same row-major tiles as a square board, read as pointy-top
// hexes with every odd row shifted half a cell to the right ("odd-r" offset). A cell keeps its x and y,
// so every grid, tile array, wall and ground map stays as it is; only which cells are neighbours, how
// far apart two cells are and where a cell's middle lies change.
//
// Distances are counted in hexes: six neighbours, each one step away.

import type { TacticalCoord, TacticalGrid } from "./types.js";

/** Whether a board is laid out in hexes. */
export function isHexGrid(grid: Pick<TacticalGrid, "hex"> | undefined | null): boolean {
  return grid?.hex === true;
}

const odd = (y: number) => ((y % 2) + 2) % 2 === 1;

/** The six neighbours of a hex, as offsets, for an even row and for an odd one; the same compass
 *  order (east, then round clockwise as the screen is drawn) so a direction index means one way. */
const EVEN_ROW: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
];
const ODD_ROW: ReadonlyArray<readonly [number, number]> = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 0],
  [0, -1],
  [1, -1],
];

/** The offsets to the six neighbours of a hex in row `y`. */
export function hexSteps(y: number): ReadonlyArray<readonly [number, number]> {
  return odd(y) ? ODD_ROW : EVEN_ROW;
}

/** The hex one step from (x, y) in direction `direction` (0 to 5, east and round clockwise). */
export function hexStep(x: number, y: number, direction: number): TacticalCoord {
  const [dx, dy] = hexSteps(y)[((direction % 6) + 6) % 6]!;
  return { x: x + dx, y: y + dy };
}

function toAxial(cell: TacticalCoord): { q: number; r: number } {
  return { q: cell.x - (cell.y - (odd(cell.y) ? 1 : 0)) / 2, r: cell.y };
}

function fromAxial(q: number, r: number): TacticalCoord {
  return { x: q + (r - (odd(r) ? 1 : 0)) / 2, y: r };
}

/** How many hex steps apart two cells are. */
export function hexDistance(a: TacticalCoord, b: TacticalCoord): number {
  const from = toAxial(a);
  const to = toAxial(b);
  const dq = to.q - from.q;
  const dr = to.r - from.r;
  return (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;
}

const ROW = Math.sqrt(3) / 2;

/** Where a hex's middle lies on the flat, in cell widths: odd rows half a cell to the right, and rows
 *  closer together than they are wide, as hexes sit. Angles and straight runs are measured here. */
export function hexCentre(cell: TacticalCoord): { x: number; y: number } {
  return { x: cell.x + (odd(cell.y) ? 0.5 : 0), y: cell.y * ROW };
}

/** The hex a point on the flat (in `hexCentre`'s units) falls in. */
export function hexAtPoint(px: number, py: number): TacticalCoord {
  // To fractional axial, then cube-rounded.
  const r = py / ROW;
  const q = px - r / 2;
  let rx = Math.round(q);
  let rz = Math.round(r);
  const ry = Math.round(-q - r);
  const dx = Math.abs(rx - q);
  const dz = Math.abs(rz - r);
  const dy = Math.abs(ry + q + r);
  if (dx > dy && dx > dz) rx = -ry - rz;
  else if (dz > dy) rz = -rx - ry;
  return fromAxial(rx, rz);
}

/** The hexes of the straight run from one hex to another, both ends included, one per step. Nudged a
 *  hair off the exact middle so a run along the seam between two hexes picks the same side each way
 *  it is drawn (the line from b to a is the line from a to b, reversed). */
export function hexLine(a: TacticalCoord, b: TacticalCoord): TacticalCoord[] {
  const steps = hexDistance(a, b);
  if (steps === 0) return [{ x: a.x, y: a.y }];
  const forward = a.y < b.y || (a.y === b.y && a.x <= b.x);
  const [start, end] = forward ? [a, b] : [b, a];
  const from = hexCentre(start);
  const to = hexCentre(end);
  const cells: TacticalCoord[] = [];
  for (let step = 0; step <= steps; step++) {
    const t = step / steps;
    cells.push(hexAtPoint(from.x + (to.x - from.x) * t + 1e-6, from.y + (to.y - from.y) * t + 2e-6));
  }
  return forward ? cells : cells.reverse();
}

/** The direction (0 to 5) from one hex nearest to the way toward another, or -1 for the same hex. */
export function hexDirectionToward(from: TacticalCoord, to: TacticalCoord): number {
  if (from.x === to.x && from.y === to.y) return -1;
  const a = hexCentre(from);
  const b = hexCentre(to);
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  return ((Math.round(angle / (Math.PI / 3)) % 6) + 6) % 6;
}
