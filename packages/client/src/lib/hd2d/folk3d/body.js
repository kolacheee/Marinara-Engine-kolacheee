// @ts-nocheck
// The body under the clothes. Sleeves, trouser legs and coats are lofted as plain tubes; here everything worn takes on the
// outline of a real arm, leg or trunk (bases/body.js), a loose garment less than a tight one.
import * as THREE from 'three';
import { LOD, smooth } from './anime.js';
import BODY from './bases/body.js';
import PARTS from './bases/parts.js';

const { abs, atan2, floor, hypot, max, min, PI } = Math, ROUND = 36;
/** fem: 0 a man's build, 1 a woman's; grip: which hands are closed round something, unless the clothes decide. Set while parts are made. */
export const BUILD = { fem: 0.5, grip: null };

// the plain tubes as cast.js lofts them, from the joint down (arm, leg) or from the hips up: [y, half as wide, front, back]
const TUBES = {
  arm: [[-0.43, 0.02, 0.021], [-0.355, 0.029, 0.031], [-0.27, 0.034, 0.036], [-0.215, 0.0335, 0.0355], [-0.14, 0.037, 0.04], [-0.06, 0.044, 0.046], [0, 0.046, 0.048]],
  leg: [[-0.785, 0.024, 0.025, 0.027], [-0.72, 0.029, 0.028, 0.036], [-0.65, 0.039, 0.036, 0.048], [-0.51, 0.045, 0.043, 0.052], [-0.4, 0.045, 0.049, 0.043], [-0.3, 0.052, 0.056, 0.05], [-0.12, 0.066, 0.07, 0.068], [0.02, 0.068, 0.074, 0.08]],
  trunk: [[-0.1, 0.108, 0.078, 0.088], [-0.02, 0.122, 0.083, 0.092], [0.07, 0.11, 0.078, 0.076], [0.15, 0.1, 0.074, 0.066], [0.26, 0.128, 0.083, 0.076], [0.345, 0.147, 0.08, 0.08], [0.405, 0.142, 0.064, 0.068], [0.437, 0.1, 0.054, 0.056], [0.465, 0.05, 0.044, 0.046]],
};
/** where each part's cuts begin in the file, how many there are, and which of them lies at height y */
const CUTS = {
  arm: { at: 0, n: 19, row: (y) => (y > -0.225 ? y / -0.225 : 1 + (y + 0.225) / -0.195) * 10 - 1 },
  leg: { at: 19, n: 19, row: (y) => (y / -0.385) * 10 - 1 },
  trunk: { at: 38, n: 29, row: (y) => (y + 0.1) / 0.02 },
};
const WHOLE = 67 * ROUND;
let cuts;
const mix = (a, b, t) => a + (b - a) * t;

/** how far the skin lies from the bone at height y in direction a (0 outward, a quarter turn = forward) */
export function skinAt(part, y, a) {
  cuts ??= new Int16Array(Uint8Array.from(atob(BODY), (c) => c.charCodeAt(0)).buffer);
  const { at, n, row } = CUTS[part], r = max(0, min(n - 1.001, row(y))), i = floor(r), t = (((a / (2 * PI)) % 1) + 1) % 1 * ROUND, j = floor(t) % ROUND, k = (j + 1) % ROUND;
  const one = (sex) => { const o = sex * WHOLE + at * ROUND, c = (u, v) => cuts[o + (i + u) * ROUND + v]; return mix(mix(c(0, j), c(0, k), t - floor(t)), mix(c(1, j), c(1, k), t - floor(t)), r - i) / 1e5; };
  return mix(one(1), one(0), BUILD.fem);
}
/** how far the plain tube lies from the bone there */
function tubeAt(part, y, a) {
  const R = TUBES[part]; let i = 0; while (i < R.length - 2 && y > R[i + 1][0]) i++;
  const t = max(0, min(1, (y - R[i][0]) / (R[i + 1][0] - R[i][0]))), at = (k) => mix(R[i][k] ?? R[i][2], R[i + 1][k] ?? R[i + 1][2], t), c = abs(Math.cos(a)), s = Math.sin(a), n = part === 'trunk' ? 2.4 : 2.2;
  return ((c / at(1)) ** n + (abs(s) / at(s > 0 ? 2 : 3)) ** n) ** (-1 / n);
}
/** where the change fades out: at the joint, the wrist and the ankle, and at the shoulders and hem */
const HOLD = { arm: (y) => smooth(-0.41, -0.37, y) * smooth(0.0, -0.05, y), leg: (y) => smooth(-0.76, -0.69, y) * smooth(-0.02, -0.12, y), trunk: (y) => smooth(-0.34, 0, y) * smooth(0.43, 0.36, y) };
/** where cloth bunches up: above the belt, in the crook of the elbow and over the wrist, at the groin, the knee and the ankle: [y, how far it reaches, how deep] */
const BUNCH = { arm: [[-0.21, 0.05, 0.0045], [-0.37, 0.035, 0.0025], [-0.03, 0.05, 0.002]], leg: [[-0.05, 0.05, 0.003], [-0.385, 0.06, 0.0045], [-0.66, 0.06, 0.004]], trunk: [[0.12, 0.045, 0.004], [0.33, 0.05, 0.002]] };
/** how far a fold stands out (or lies in) there; the folds run round the body at a slant and die away on the far side */
export function bunched(part, y, a) {
  let d = 0;
  for (const [at, wide, deep] of BUNCH[part]) { const k = (y - at) / wide; if (abs(k) < 2.4) d += deep * Math.exp(-k * k) * Math.sin(y * 118 + Math.sin(a + at * 9) * 1.9 + Math.sin(a * 2 + at * 31) * 0.8) * (0.62 + 0.38 * Math.sin(a * 1 - at * 17)); }
  return d;
}
/** how much further out than the plain tube it may go: hips stay under a skirt, thighs under the hem of a jacket */
const most = (part, y) => (part === 'trunk' ? 1.24 : part === 'leg' ? mix(1.17, 0.98, smooth(-0.38, -0.1, y)) : 9);
/** v: a corner of something worn, measured from the joint; side: 1 left, -1 right */
export function fitted(v, part, side = 1, cloth = false) {
  if (part === 'arm' && v.y > 0) v.y *= 0.6; // shoulders slope
  const hold = HOLD[part](v.y); if (hold <= 0) return v;
  const r = hypot(v.x, v.z); if (r < 1e-5) return v;
  const a = atan2(v.z, v.x * side), was = tubeAt(part, v.y, a), is = min(skinAt(part, v.y, a), was * most(part, v.y)), loose = smooth(1.75, 1.2, r / was);
  const k = r <= was ? is / was : 1 + ((is - was) * loose) / r;
  const f = mix(1, k, hold) + (cloth ? bunched(part, v.y, a) / r : 0); v.x *= f; v.z *= f; return v;
}

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
/** a piece of the real body: 'hand', 'fist' (round a handle), 'ear' or 'trunk' (bare, with its arms); side -1 mirrors it */
export function realPart(name, side = 1) {
  const [corners, tris, limbs] = PARTS[name][LOD.q > 0.6 ? 0 : 1], g = new THREE.BufferGeometry();
  const at = Float32Array.from(new Int16Array(bytes(corners).buffer), (x, i) => (x / 5e4) * (i % 3 ? 1 : side)), index = new Uint16Array(bytes(tris).buffer);
  if (side < 0) for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
  g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((at.length / 3) * 2).fill(0.5), 2));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  if (limbs) g.setAttribute('limbs', new THREE.BufferAttribute(bytes(limbs), 2));
  g.computeVertexNormals();
  // hollows (between the muscles, the fingers, inside the ear) lie in shade
  const N = g.attributes.normal, n = at.length / 3, low = new Float32Array(n), times = new Float32Array(n), shade = new Float32Array(n * 3);
  for (let i = 0; i < index.length; i++) {
    const a = index[i], b = index[i % 3 === 2 ? i - 2 : i + 1], x = at[b * 3] - at[a * 3], y = at[b * 3 + 1] - at[a * 3 + 1], z = at[b * 3 + 2] - at[a * 3 + 2], d = hypot(x, y, z) || 1;
    low[a] += (x * N.getX(a) + y * N.getY(a) + z * N.getZ(a)) / d; times[a]++;
    low[b] -= (x * N.getX(b) + y * N.getY(b) + z * N.getZ(b)) / d; times[b]++;
  }
  for (let i = 0; i < n; i++) shade.fill(1 - max(-0.12, min(0.5, (low[i] / (times[i] || 1)) * 1.5)), i * 3, i * 3 + 3);
  g.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  return g;
}
