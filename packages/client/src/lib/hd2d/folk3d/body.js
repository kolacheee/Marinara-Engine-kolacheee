// @ts-nocheck
// The body under the clothes. Sleeves, trouser legs and coats are lofted as plain tubes; here everything worn takes on the
// outline of a real arm, leg or trunk (bases/body.js), a loose garment less than a tight one.
import * as THREE from "three";
import { LOD, smooth } from "./anime.js";
import BODY, { SHAPES } from "./bases/body.js";
import PARTS from "./bases/parts.js";

const { abs, atan2, floor, hypot, max, min, PI } = Math,
  ROUND = 36;
/** shape: whose body it is, one of SHAPES; grip: which hands are closed round something, unless the clothes decide. Set while parts are made. */
export const BUILD = { shape: "plain", grip: null };
/** how much further out (or in) the shoulders sit than on the plain figure */
export const SHOULDERS = {
  average: 0.004,
  slim: -0.004,
  muscular: 0.016,
  heavy: 0.02,
  rectangle: -0.007,
  curvy: -0.006,
  pear: -0.01,
  apple: 0.004,
  strong: 0.004,
};
/** the same for the hips */
export const HIPS = {
  slim: -0.002,
  muscular: 0.006,
  heavy: 0.014,
  rectangle: 0.002,
  curvy: 0.008,
  pear: 0.01,
  apple: 0.008,
  strong: 0.004,
};
/** the shapes a man or a woman can have; the first is what they have unless told otherwise */
export const MEN = ["average", "slim", "muscular", "heavy"],
  WOMEN = ["rectangle", "curvy", "pear", "apple", "strong"];
/** whose body somebody has who was only rolled: most are the usual ones. at: 0 to 1; hard: they fight for a living */
export function shapeOf(fem, at, hard = false) {
  const odds = fem
    ? hard
      ? [0.4, 0.15, 0.1, 0.05, 0.3]
      : [0.36, 0.24, 0.2, 0.13, 0.07]
    : hard
      ? [0.4, 0.15, 0.35, 0.1]
      : [0.5, 0.26, 0.1, 0.14];
  let i = 0;
  while (i < odds.length - 1 && at >= odds[i]) at -= odds[i++];
  return (fem ? WOMEN : MEN)[i];
}

// the plain tubes as cast.js lofts them, from the joint down (arm, leg) or from the hips up: [y, half as wide, front, back]
const TUBES = {
  arm: [
    [-0.43, 0.02, 0.021],
    [-0.355, 0.029, 0.031],
    [-0.27, 0.034, 0.036],
    [-0.215, 0.0335, 0.0355],
    [-0.14, 0.037, 0.04],
    [-0.06, 0.044, 0.046],
    [0, 0.046, 0.048],
  ],
  leg: [
    [-0.785, 0.024, 0.025, 0.027],
    [-0.72, 0.029, 0.028, 0.036],
    [-0.65, 0.039, 0.036, 0.048],
    [-0.51, 0.045, 0.043, 0.052],
    [-0.4, 0.045, 0.049, 0.043],
    [-0.3, 0.052, 0.056, 0.05],
    [-0.12, 0.066, 0.07, 0.068],
    [0.02, 0.068, 0.074, 0.08],
  ],
  trunk: [
    [-0.1, 0.108, 0.078, 0.088],
    [-0.02, 0.122, 0.083, 0.092],
    [0.07, 0.11, 0.078, 0.076],
    [0.15, 0.1, 0.074, 0.066],
    [0.26, 0.128, 0.083, 0.076],
    [0.345, 0.147, 0.08, 0.08],
    [0.405, 0.142, 0.064, 0.068],
    [0.437, 0.1, 0.054, 0.056],
    [0.465, 0.05, 0.044, 0.046],
  ],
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
export function skinAt(part, y, a, shape = BUILD.shape) {
  cuts ??= new Int16Array(Uint8Array.from(atob(BODY), (c) => c.charCodeAt(0)).buffer);
  const { at, n, row } = CUTS[part],
    r = max(0, min(n - 1.001, row(y))),
    i = floor(r),
    t = ((((a / (2 * PI)) % 1) + 1) % 1) * ROUND,
    j = floor(t) % ROUND,
    k = (j + 1) % ROUND;
  const o = SHAPES.indexOf(shape) * WHOLE + at * ROUND,
    c = (u, v) => cuts[o + (i + u) * ROUND + v];
  return mix(mix(c(0, j), c(0, k), t - floor(t)), mix(c(1, j), c(1, k), t - floor(t)), r - i) / 1e5;
}
/** how far the plain tube lies from the bone there */
function tubeAt(part, y, a) {
  const R = TUBES[part];
  let i = 0;
  while (i < R.length - 2 && y > R[i + 1][0]) i++;
  const t = max(0, min(1, (y - R[i][0]) / (R[i + 1][0] - R[i][0]))),
    at = (k) => mix(R[i][k] ?? R[i][2], R[i + 1][k] ?? R[i + 1][2], t),
    c = abs(Math.cos(a)),
    s = Math.sin(a),
    n = part === "trunk" ? 2.4 : 2.2;
  return ((c / at(1)) ** n + (abs(s) / at(s > 0 ? 2 : 3)) ** n) ** (-1 / n);
}
/** where the change fades out: at the joint, the wrist and the ankle, and at the shoulders and hem */
const HOLD = {
  arm: (y) => smooth(-0.41, -0.37, y) * smooth(0.0, -0.05, y),
  leg: (y) => smooth(-0.76, -0.69, y),
  trunk: (y) => smooth(-0.34, 0, y) * smooth(0.43, 0.36, y),
};
/** where cloth bunches up: above the belt, in the crook of the elbow and over the wrist, at the groin, the knee and the ankle: [y, how far it reaches, how deep] */
const BUNCH = {
  arm: [
    [-0.21, 0.05, 0.0045],
    [-0.37, 0.035, 0.0025],
    [-0.03, 0.05, 0.002],
  ],
  leg: [
    [-0.05, 0.05, 0.003],
    [-0.385, 0.06, 0.0045],
    [-0.66, 0.06, 0.004],
  ],
  trunk: [
    [0.12, 0.045, 0.004],
    [0.33, 0.05, 0.002],
  ],
};
/** how far a fold stands out (or lies in) there; the folds run round the body at a slant and die away on the far side */
export function bunched(part, y, a) {
  let d = 0;
  for (const [at, wide, deep] of BUNCH[part]) {
    const k = (y - at) / wide;
    if (abs(k) < 2.4)
      d +=
        deep *
        Math.exp(-k * k) *
        Math.sin(y * 118 + Math.sin(a + at * 9) * 1.9 + Math.sin(a * 2 + at * 31) * 0.8) *
        (0.62 + 0.38 * Math.sin(a * 1 - at * 17));
  }
  return d;
}
/** how much further out than the plain tube it may go: hips stay under a skirt, thighs under the hem of a jacket */
const most = (part, y) => (part === "trunk" ? 1.7 : part === "leg" ? mix(1.9, 1.3, smooth(-0.38, -0.1, y)) : 9);
/** v: a corner of something worn, measured from the joint; side: 1 left, -1 right */
export function fitted(v, part, side = 1, cloth = false) {
  worn(v, part, side, cloth);
  // the outside of a shoulder falls away: as high as the inside it was a puffed sleeve
  if (part === "arm") v.y -= (0.012 + 0.5 * max(0, v.x * side + 0.01)) * smooth(-0.13, 0.01, v.y);
  return v;
}
function worn(v, part, side, cloth) {
  if (part === "arm" && v.y > 0) v.y *= 0.6; // shoulders slope
  const hold = HOLD[part](v.y);
  if (hold <= 0) return v;
  const r = hypot(v.x, v.z);
  if (r < 1e-5) return v;
  const a = atan2(v.z, v.x * side),
    was = tubeAt(part, v.y, a),
    is = min(skinAt(part, v.y, a), was * most(part, v.y)),
    loose = smooth(1.75, 1.2, r / was);
  // loose clothes keep their own shape, but clear the body and each other
  const k = r <= was ? is / was : max(r + (is - was) * loose, is + (r - was) * 0.45) / r;
  const f = mix(1, k, hold) + (cloth ? bunched(part, v.y, a) / r : 0);
  v.x *= f;
  v.z *= f;
  return v;
}

/** the bare trunk with its arms was one man's: here it takes on the shape of whoever wears it. arm: how much of the corner is arm, x: how far out the arms hang */
export function reshaped(v, arm, x) {
  if (BUILD.shape === "real") return v;
  const side = v.x < 0 ? -1 : 1,
    out = arm > 0.5,
    at = out ? x * side : 0,
    y = out ? min(0, v.y - 0.405) : v.y,
    part = out ? "arm" : "trunk";
  const dx = v.x - at,
    a = atan2(v.z, dx * side),
    k = skinAt(part, y, a) / max(0.01, skinAt(part, y, a, "real")),
    hold = (out ? smooth(-0.41, -0.37, y) * smooth(0.445, 0.27, v.y) : HOLD.trunk(y)) * smooth(0, 0.35, abs(arm - 0.5));
  const f = mix(1, max(0.75, min(out ? 1.38 : 1.7, k)), hold);
  v.x = at + dx * f;
  v.z *= f;
  return v;
}

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
/** a piece of the real body: 'hand', 'fist' (round a handle), 'ear' or 'trunk' (bare, with its arms); side -1 mirrors it */
export function realPart(name, side = 1) {
  const [corners, tris, limbs] = PARTS[name][LOD.q > 0.6 ? 0 : 1],
    g = new THREE.BufferGeometry();
  const at = Float32Array.from(new Int16Array(bytes(corners).buffer), (x, i) => (x / 5e4) * (i % 3 ? 1 : side)),
    index = new Uint16Array(bytes(tris).buffer);
  if (side < 0) for (let i = 0; i < index.length; i += 3) [index[i], index[i + 1]] = [index[i + 1], index[i]];
  g.setAttribute("position", new THREE.BufferAttribute(at, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array((at.length / 3) * 2).fill(0.5), 2));
  g.setIndex(new THREE.BufferAttribute(index, 1));
  if (limbs) g.setAttribute("limbs", new THREE.BufferAttribute(bytes(limbs), 2));
  g.computeVertexNormals();
  // hollows (between the muscles, the fingers, inside the ear) lie in shade
  const N = g.attributes.normal,
    n = at.length / 3,
    low = new Float32Array(n),
    times = new Float32Array(n),
    shade = new Float32Array(n * 3);
  for (let i = 0; i < index.length; i++) {
    const a = index[i],
      b = index[i % 3 === 2 ? i - 2 : i + 1],
      x = at[b * 3] - at[a * 3],
      y = at[b * 3 + 1] - at[a * 3 + 1],
      z = at[b * 3 + 2] - at[a * 3 + 2],
      d = hypot(x, y, z) || 1;
    low[a] += (x * N.getX(a) + y * N.getY(a) + z * N.getZ(a)) / d;
    times[a]++;
    low[b] -= (x * N.getX(b) + y * N.getY(b) + z * N.getZ(b)) / d;
    times[b]++;
  }
  for (let i = 0; i < n; i++) shade.fill(1 - max(-0.12, min(0.5, (low[i] / (times[i] || 1)) * 1.5)), i * 3, i * 3 + 3);
  g.setAttribute("color", new THREE.BufferAttribute(shade, 3));
  return g;
}
