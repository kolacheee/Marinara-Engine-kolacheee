// The built-up land round a real metropolis (a modern map where Tokyo or London fills most of the ground): streets on a
// block grid, painted in the ground like a town's own, and low simple houses, terraces and flats along them. Only where
// the suburb ground runs on for miles; the thin ring round an ordinary town stays lawn and gardens.
import { Frame, box, gable } from './kit.js';
import { LOOKS, C, S } from './worldmap.js';
import { hash2, vnoise, rng, strSeed } from './noise.js';

const LEAST = 48;                          // cells of suburb in one piece before it is a city's own sprawl
const TILE = 20, ALONG = 5, ACROSS = 2;    // a district, and its blocks (both divide it, so districts share their edges)
const ROAD = .17;                          // half a street, as the ground paints it
const WALLS = ['modern_siding_white', 'modern_siding_white', 'modern_siding_blue', 'modern_siding_yellow', 'modern_brick_brown', 'modern_brick_red'];
const OLD_WALLS = ['modern_brick_brown', 'modern_brick_red', 'modern_brick_red', 'modern_siding_white'];

/** The cells of suburb that belong to a piece big enough to be a metropolis's sprawl. */
function sprawlCells(W) {
  const { GW, GH } = W, SUB = LOOKS.indexOf('suburb'), seen = new Uint8Array(GW * GH), out = new Uint8Array(GW * GH);
  let any = false;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    if (seen[y * GW + x] || W.cl(x, y) !== SUB) continue;
    const piece = [[x, y]]; seen[y * GW + x] = 1;
    for (let i = 0; i < piece.length; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = piece[i][0] + dx, ny = piece[i][1] + dy;
      if (nx < 0 || ny < 0 || nx >= GW || ny >= GH || seen[ny * GW + nx] || W.cl(nx, ny) !== SUB) continue;
      seen[ny * GW + nx] = 1; piece.push([nx, ny]);
    }
    if (piece.length >= LEAST) { any = true; for (const [px, py] of piece) out[py * GW + px] = 1; }
  }
  return any ? out : null;
}
const turned = (W, tx, tz) => hash2(tx, tz, W.seed + 401) < .5;
/** How far a point is from the middle of the nearest street of its district. */
function streetAt(W, x, z) {
  const flip = turned(W, Math.floor(x / TILE), Math.floor(z / TILE)), [u, v] = flip ? [z, x] : [x, z];
  return Math.min(Math.abs(u - Math.round(u / ALONG) * ALONG), Math.abs(v - Math.round(v / ACROSS) * ACROSS));
}

/** Marks the streets in the ground; before the woods, which leave them and their gardens clear. */
export function plan(W) {
  W.sprawl = W.data.family === 'modern' ? sprawlCells(W) : null;
  if (!W.sprawl) return;
  for (let j = 0; j < W.NH; j++) for (let i = 0; i < W.NW; i++) {
    const x = (i + .5) / S, z = (j + .5) / S;
    if (!W.sprawl[Math.floor(z / C) * W.GW + Math.floor(x / C)] || W.ownDist(x, z) < .8 || W.isWater(x, z)) continue;
    let d = streetAt(W, x, z);
    if (d < .3 && (W.riverDist(x, z) < .3 || W.isTaken(x, z, .2))) d = .5;
    const k = j * W.NW + i; W.street[k] = Math.min(W.street[k], d);
  }
}

export function build(W, K, free, winter) {
  if (!W.sprawl) return;
  const walls = W.data.kit === 'the_1920s' ? OLD_WALLS : WALLS, snow = (key) => (winter ? 'roof_snow' : key);
  const lots = new Uint8Array(W.UW * W.UH), slots = W.low ? 3 : 5, step = (ALONG - 2 * ROAD) / slots;
  for (let tz = 0; tz * TILE < W.UH; tz++) for (let tx = 0; tx * TILE < W.UW; tx++) {
    const flip = turned(W, tx, tz), r = rng(strSeed(`sub${tx},${tz}`) ^ W.seed);
    for (let v = 0; v < TILE; v += ACROSS) for (let u = 0; u < TILE; u += ALONG) for (const side of [0, 1]) for (let n = 0; n < slots; n++) {
      const [a, b, c, e, f] = [r(), r(), r(), r(), r()];   // drawn first, so what stands on one lot never moves the next
      const along = u + ROAD + (n + .5) * step, deep = .5 + a * .1, across = v + (side ? ACROSS - ROAD - .07 - deep / 2 : ROAD + .07 + deep / 2);
      const x = tx * TILE + (flip ? across : along), z = tz * TILE + (flip ? along : across);
      if (x >= W.UW || z >= W.UH || !W.sprawl[Math.floor(z / C) * W.GW + Math.floor(x / C)]) continue;
      if (b < .08 || !free(x, z, .5) || W.ownDist(x, z) < 1.2) continue;   // an empty lot, a way, a site
      // the front looks at the street: local +z
      const face = flip ? (side ? Math.PI / 2 : -Math.PI / 2) : side ? 0 : Math.PI, F = new Frame(x, W.heightAt(x, z) - .05, z, face);
      // busier quarters rise round their own centres, and toward the city's heart
      const busy = vnoise(x * .09, z * .09, W.seed + 402) + Math.max(0, .24 - W.ownDist(x, z) * .02);
      if (busy > .76) {
        const floors = 3 + Math.floor(c * (busy > .85 ? 6 : 3)), h = floors * .25, w = step * (.72 + e * .2);
        box(K, F, c + e > 1 ? 'modern_facade_concrete' : 'modern_facade_brick', w, h, deep, 0, 0, 0); box(K, F, snow('modern_roof_flat'), w + .03, .03, deep + .03, 0, h, 0);
        if (f < .6) box(K, F, 'concrete', .14, .09, .12, (e - .5) * w * .5, h + .03, 0);
      } else {
        const terrace = busy > .57, w = step * (terrace ? .98 : .58 + e * .2), h = c < (terrace ? .8 : .45) ? .5 : .3, wall = walls[Math.floor(f * walls.length)], body = terrace ? 'modern_facade_brick' : wall;
        box(K, F, body, w, h, deep * .8, 0, 0, 0); gable(K, F, snow(e < .5 ? 'modern_shingles_grey' : 'modern_shingles_brown'), w, deep * .8, h - .02, .75, terrace ? .01 : .05, wall);
        if (!terrace && !W.low) box(K, F, b < .3 ? '#3a2e24!e' : '#3a4a58', w * .6, .08, .01, 0, .12, deep * .4 + .003);
      }
      lots[Math.floor(z) * W.UW + Math.floor(x)] = 1;
    }
  }
  // thousands of lots: what is built after them asks a grid, not the list of every reserved spot
  const reserved = W.isTaken;
  W.isTaken = (x, z, q = 0) => lots[Math.floor(z) * W.UW + Math.floor(x)] === 1 || reserved(x, z, q);
}
