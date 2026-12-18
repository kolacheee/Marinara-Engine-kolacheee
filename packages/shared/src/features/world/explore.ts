// ──────────────────────────────────────────────
// Exploration (gameplay plan step 4, first pass): the land the party has seen, kept by the Engine as a bitset
// of map cells (six cells to a character), marked round every cell a walk or a roam passes and round where
// the party stands. The 3D map veils the rest in a light fog (the owner's recommended call: light, not black).
// ──────────────────────────────────────────────
import type { WorldPoint } from "./roam.js";

const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

/** How far round the party it sees, in cells. */
export const WORLD_SEEN_RADIUS = 2.5;

/** The seen cells from their stored form (all unseen when none or of another size). */
export function worldSeenBits(stored: string | null | undefined, width: number, height: number): Uint8Array {
  const bits = new Uint8Array(width * height);
  if (!stored || stored.length !== Math.ceil((width * height) / 6)) return bits;
  for (let i = 0; i < stored.length; i++) {
    const v = ABC.indexOf(stored[i]!);
    for (let b = 0; b < 6; b++) if (v >= 0 && v & (1 << b) && i * 6 + b < bits.length) bits[i * 6 + b] = 1;
  }
  return bits;
}

export function worldSeenString(bits: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bits.length; i += 6) {
    let v = 0;
    for (let b = 0; b < 6; b++) if (bits[i + b]) v |= 1 << b;
    out += ABC[v];
  }
  return out;
}

/** The seen land with the cells round the given points (map cells with fractions) marked. */
export function worldSeenMark(
  stored: string | null | undefined,
  width: number,
  height: number,
  points: readonly WorldPoint[],
  radius = WORLD_SEEN_RADIUS,
): string {
  const bits = worldSeenBits(stored, width, height);
  const r = Math.ceil(radius);
  for (const p of points)
    for (let y = Math.floor(p.y - r); y <= Math.ceil(p.y + r); y++)
      for (let x = Math.floor(p.x - r); x <= Math.ceil(p.x + r); x++)
        if (x >= 0 && y >= 0 && x < width && y < height && Math.hypot(x - p.x, y - p.y) <= radius)
          bits[y * width + x] = 1;
  return worldSeenString(bits);
}

/** Map cells (y * width + x) as points. */
export function worldCellPoints(cells: readonly number[], width: number): WorldPoint[] {
  return cells.map((cell) => ({ x: cell % width, y: Math.floor(cell / width) }));
}
