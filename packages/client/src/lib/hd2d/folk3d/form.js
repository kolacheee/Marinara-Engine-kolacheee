// @ts-nocheck
// Bodies taken from measured outlines. A trunk, a neck, a leg or a skull is a row of ribs seen from the side: where its upper
// (or front) edge and its lower (or back) edge run, and how wide it is there. So the side view of an animal is its real
// outline, not whatever a few balls happen to add up to. Lengths are in shoulder heights: 1 is the withers above the ground.
import * as THREE from 'three';
import { bone, lump, smooth } from './anatomy.js';

const { abs, max, min, sqrt, sign } = Math, hypot = (a, b, c = 0) => Math.sqrt(a * a + b * b + c * c), V = (x, y, z) => new THREE.Vector3(x, y, z);

/**
 * rows: [z, y of one edge, z, y of the other, half width, wider towards the first edge (+) or the second (-), x of its middle].
 * k: how softly it grows into the rest; full: 2 an ellipse, more is boxier
 */
export function ribs(rows, { k = 0.05, full = 2, fine = 5, side = 0 } = {}) {
  const at = (i, j) => rows[max(0, min(rows.length - 1, i))][j] ?? 0, R = [];
  for (let i = 0; i < rows.length - 1; i++) for (let s = 0; s < fine; s++) {
    const t = s / fine, row = [];
    for (let j = 0; j < 7; j++) { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j), e = b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))), m = j < 4 ? 0 : 0.25 * abs(c - b); row.push(max(min(b, c) - m, min(max(b, c) + m, e))); }
    row.on = [(at(i + 1, 0) + at(i + 1, 2) - at(i, 0) - at(i, 2)) / 2, (at(i + 1, 1) + at(i + 1, 3) - at(i, 1) - at(i, 3)) / 2]; R.push(row);
  }
  R.push(Array.from({ length: 7 }, (_, j) => at(rows.length - 1, j)));
  // which way is on: ahead(i) > 0 means past rib i
  const G = R.map((r, i) => { const dz = r[2] - r[0], dy = r[3] - r[1], l = hypot(dz, dy) || 1e-6, [cz, cy] = (r.on ?? R[i - 1].on), w = sign(cz * dy - cy * dz) || 1; return [r[0], r[1], (dy / l) * w, (-dz / l) * w]; });
  const n = R.length, gx = new Float64Array(n), gy = new Float64Array(n), go = new Float64Array(n); G.forEach((g, i) => { gx[i] = g[2]; gy[i] = g[3]; go[i] = g[0] * g[2] + g[1] * g[3]; });
  const flat = new Float64Array(n * 7); R.forEach((row, i) => { for (let j = 0; j < 7; j++) flat[i * 7 + j] = row[j]; });
  const ahead = (i, Z, Y) => Z * gx[i] + Y * gy[i] - go[i], sx = side || 1;
  const cut = (i, t, over, X, Y, Z) => {
    const A = i * 7, B = min(n - 1, i + 1) * 7, F = flat, u = 1 - t, az = F[A] * u + F[B] * t, ay = F[A + 1] * u + F[B + 1] * t, bz = F[A + 2] * u + F[B + 2] * t, by = F[A + 3] * u + F[B + 3] * t, half = F[A + 4] * u + F[B + 4] * t, lean = F[A + 5] * u + F[B + 5] * t, off = F[A + 6] * u + F[B + 6] * t, h = hypot(bz - az, by - ay) / 2 + 1e-5;
    const v = ((Z - (az + bz) / 2) * (bz - az) + (Y - (ay + by) / 2) * (by - ay)) / (2 * h * h), w = max(0.002, half * (1 - lean * max(-1, min(1, v)))), x = (X - sx * off) / w, m = min(h, w);
    let l, g;
    if (full === 2) { l = sqrt(x * x + v * v); g = hypot(x / w, v / h); } else { const xx = abs(x) ** full, vv = abs(v) ** full; l = (xx + vv) ** (1 / full); g = l > 1e-4 ? hypot((xx / max(1e-5, abs(x))) / w, (vv / max(1e-5, abs(v))) / h) / l ** (full - 2) : 1; }
    const e = l < 0.02 ? -m : max(-m, (l * (l - 1)) / g);
    return over > 0 ? hypot(max(e, 0), over) + min(0, e) * 0.1 : e * 0.94;
  };
  const over = (from, till, first, end) => (X, Y, Z) => {
    let d = 9;
    for (let s = 0; s < from.length; s++) {
      let last = ahead(from[s], Z, Y);
      if (s === 0 && first && last < 0) d = cut(0, 0, -last, X, Y, Z);
      for (let i = from[s] + 1; i <= till[s]; i++) { const a = ahead(i, Z, Y); if (last >= 0 && a < 0) d = min(d, cut(i - 1, last / (last - a), 0, X, Y, Z)); last = a; }
      if (end && s === from.length - 1 && last >= 0) d = min(d, cut(n - 1, 0, last, X, Y, Z));
    }
    return d;
  };
  const whole = over([0], [n - 1], true, true);
  // the same within r of a place: only the stretches between ribs that reach into that ball
  const near = (X, Y, Z, r) => {
    const from = [], till = [], first = ahead(0, Z, Y) < r, end = ahead(n - 1, Z, Y) >= -r;
    if (first) { from.push(0); till.push(0); }
    for (let i = 0; i < n - 1; i++) if (ahead(i, Z, Y) >= -r && ahead(i + 1, Z, Y) < r) { if (till.length && till.at(-1) === i) till[till.length - 1] = i + 1; else { from.push(i); till.push(i + 1); } }
    if (end && till.at(-1) !== n - 1) { from.push(n - 1); till.push(n - 1); }
    return over(from, till, first, end);
  };
  let z0 = 9, z1 = -9, y0 = 9, y1 = -9, wide = 0;
  for (const r of R) { z0 = min(z0, r[0], r[2]); z1 = max(z1, r[0], r[2]); y0 = min(y0, r[1], r[3]); y1 = max(y1, r[1], r[3]); wide = max(wide, abs(r[6]) + r[4]); }
  return { k, two: false, at: [0, (y0 + y1) / 2, (z0 + z1) / 2], R: hypot(wide, (y1 - y0) / 2, (z1 - z0) / 2), d: whole, near };
}

/** an eyelid with an opening in it, slanted; q: an entry `eye` of a head. The ball lies behind it. */
export function lids({ at, r, look, open = [1.0, 0.62], slant = 0.2, fat = 1.18 }) {
  const D = V(...look).normalize(), X = V(0, 1, 0).cross(D).normalize(), Y = D.clone().cross(X), c = Math.cos(slant), s = Math.sin(slant), a = X.clone().multiplyScalar(c).addScaledVector(Y, s), b = Y.clone().multiplyScalar(c).addScaledVector(X, -s), o = V(...at).addScaledVector(D, r * 0.9), w = r * open[0], h = r * open[1], t = r * 0.75;
  const d = (x, y, z) => { const p = x - o.x, q = y - o.y, u = z - o.z, i = (p * a.x + q * a.y + u * a.z) / w, j = (p * b.x + q * b.y + u * b.z) / (h * max(0.5, 1 - 0.45 * i * i)), l = (p * D.x + q * D.y + u * D.z) / t, n = sqrt(i * i + j * j + l * l), g = hypot(i / w, j / h, l / t); return n < 1e-4 ? -h : (n * (n - 1)) / g; };
  return { skin: [{ ...lump(at[0], at[1], at[2], r * fat, r * fat, r * fat, r * 1.1), two: true }, { k: r * 0.2, two: true, at: o.toArray(), R: max(w, h, t) * 1.2, d, cut: 1 }], rim: (x, y, z) => d(abs(x), y, z) };
}

const mirror = (rows, s, shift) => rows.map((r) => { const z = shift(r[1]); return [r[0] + z, r[1], r[2] + z, r[3], r[4], r[5] ?? 0, r[6]]; }), only = (q) => ({ ...q, two: false });
/** the lumps of a leg: rows as above, running down; y the same on both edges */
export const legOf = (F, front, s, stride) => { const rows = front ? F.fore : F.hind, top = rows[0][1], f = stride * s * (front ? 1 : -1); return only(ribs(mirror(rows, s, (y) => f * smooth(top, 0.1, y)), { k: 0.045, side: s })); };
/** a leg that sprawls, told as bones: F.limbs = { fore, hind }, each [from, to, thick there, thick here, how flat] */
export const limbsOf = (F, front, s, stride) => { const L = F.limbs[front ? 'fore' : 'hind'], top = L[0][0][1], f = stride * s * (front ? 1 : -1), at = ([x, y, z]) => [x * s, y, z + f * smooth(top, 0.1, y)]; return L.map(([a, b, r0, r1, flat]) => only(bone(at(a), at(b), r0, r1, 0.05, flat))); };
/** where the joints of a leg are */
export const jointsOf = (F, front, s, stride) => { const J = front ? F.foreJ : F.hindJ, top = J[0][1], f = stride * s * (front ? 1 : -1); return J.map(([x, y, z]) => [x * s, y, z + f * smooth(top, 0.1, y)]); };

/** level rows for a leg: [height, front edge, back edge, half width, x] */
export const down = (rows) => rows.map(([y, a, b, w, x]) => [a, y, b, y, w, 0, x]);
/** upright rows for a trunk: [z, top, bottom, half width, wider above] */
export const along = (rows) => rows.map(([z, a, b, w, g = 0]) => [z, a, z, b, w, g, 0]);

export const FORMS = {
  wolf: {
    trunk: along([[-0.535, 0.76, 0.74, 0.02], [-0.525, 0.86, 0.64, 0.07], [-0.47, 0.925, 0.57, 0.115], [-0.38, 0.955, 0.545, 0.135], [-0.24, 0.965, 0.56, 0.13], [-0.1, 0.965, 0.545, 0.13], [0.05, 0.97, 0.505, 0.145], [0.18, 0.985, 0.475, 0.155], [0.3, 1.0, 0.46, 0.15], [0.42, 0.99, 0.475, 0.135], [0.5, 0.94, 0.52, 0.11], [0.56, 0.84, 0.6, 0.07], [0.58, 0.72, 0.7, 0.02]]),
    neck: [[0.2, 0.985, 0.55, 0.56, 0.135], [0.34, 1.03, 0.62, 0.61, 0.15], [0.47, 1.06, 0.68, 0.69, 0.15], [0.58, 1.07, 0.71, 0.77, 0.135]],
    fore: down([[0.8, 0.47, 0.22, 0.045, 0.1], [0.66, 0.49, 0.24, 0.06, 0.105], [0.55, 0.455, 0.265, 0.06, 0.1], [0.46, 0.425, 0.29, 0.052, 0.095], [0.36, 0.41, 0.3, 0.044, 0.093], [0.26, 0.402, 0.313, 0.037, 0.092], [0.185, 0.403, 0.312, 0.038, 0.092], [0.12, 0.4, 0.322, 0.034, 0.093], [0.06, 0.415, 0.322, 0.04, 0.095], [0.02, 0.45, 0.325, 0.046, 0.096]]),
    hind: down([[0.8, -0.24, -0.5, 0.05, 0.075], [0.68, -0.235, -0.525, 0.068, 0.09], [0.57, -0.25, -0.52, 0.068, 0.1], [0.48, -0.29, -0.505, 0.056, 0.1], [0.4, -0.355, -0.505, 0.043, 0.098], [0.32, -0.42, -0.525, 0.034, 0.096], [0.265, -0.44, -0.55, 0.034, 0.095], [0.2, -0.448, -0.535, 0.032, 0.095], [0.1, -0.44, -0.515, 0.031, 0.096], [0.05, -0.415, -0.51, 0.038, 0.097], [0.02, -0.385, -0.505, 0.043, 0.098]]),
    foreJ: [[0.1, 0.72, 0.4], [0.095, 0.5, 0.34], [0.092, 0.19, 0.355], [0.095, 0.045, 0.375]], hindJ: [[0.08, 0.74, -0.38], [0.1, 0.5, -0.33], [0.095, 0.27, -0.5], [0.097, 0.045, -0.455]],
    more: [bone([0.09, 0.9, 0.24], [0.125, 0.64, 0.44], 0.06, 0.07, 0.04, 0.6)],
    toes: 0.05, girth: 0.22, middle: 0.72,
  },
  bear: {
    trunk: along([[-0.51, 0.6, 0.58, 0.03], [-0.5, 0.72, 0.42, 0.13], [-0.43, 0.8, 0.34, 0.19], [-0.33, 0.87, 0.3, 0.22], [-0.21, 0.935, 0.29, 0.235, -0.08], [-0.07, 0.96, 0.28, 0.24, -0.08], [0.05, 0.945, 0.275, 0.24, -0.06], [0.16, 0.93, 0.28, 0.235, -0.05], [0.28, 0.96, 0.3, 0.22, -0.08], [0.38, 0.995, 0.33, 0.21, -0.15], [0.48, 0.97, 0.38, 0.19, -0.1], [0.57, 0.88, 0.46, 0.15], [0.63, 0.7, 0.62, 0.05]]),
    neck: [[0.38, 0.97, 0.5, 0.36, 0.2], [0.55, 0.9, 0.6, 0.46, 0.19], [0.66, 0.84, 0.68, 0.5, 0.175]],
    fore: down([[0.8, 0.5, 0.18, 0.06, 0.15], [0.62, 0.52, 0.2, 0.085, 0.165], [0.48, 0.5, 0.22, 0.095, 0.17], [0.36, 0.475, 0.235, 0.09, 0.168], [0.25, 0.455, 0.25, 0.08, 0.165], [0.16, 0.44, 0.265, 0.07, 0.163], [0.09, 0.45, 0.27, 0.072, 0.163], [0.03, 0.49, 0.27, 0.078, 0.164]]),
    hind: down([[0.75, -0.16, -0.46, 0.07, 0.13], [0.58, -0.14, -0.5, 0.095, 0.15], [0.44, -0.15, -0.48, 0.095, 0.158], [0.33, -0.19, -0.46, 0.085, 0.158], [0.23, -0.225, -0.45, 0.073, 0.156], [0.15, -0.24, -0.455, 0.065, 0.155], [0.09, -0.22, -0.465, 0.064, 0.156], [0.03, -0.18, -0.465, 0.07, 0.158]]),
    foreJ: [[0.15, 0.62, 0.36], [0.17, 0.42, 0.34], [0.163, 0.15, 0.345], [0.164, 0.06, 0.36]], hindJ: [[0.14, 0.6, -0.31], [0.158, 0.4, -0.26], [0.155, 0.15, -0.38], [0.157, 0.06, -0.38]],
    more: [bone([0.15, 0.82, 0.3], [0.17, 0.5, 0.42], 0.1, 0.11, 0.06, 0.6)],
    toes: 0.068, girth: 0.33, middle: 0.62,
  },
  lion: {
    trunk: along([[-0.475, 0.77, 0.75, 0.02], [-0.46, 0.86, 0.68, 0.08], [-0.4, 0.935, 0.63, 0.125], [-0.31, 0.985, 0.61, 0.145], [-0.2, 1.01, 0.615, 0.14], [-0.08, 1.005, 0.6, 0.135], [0.02, 1.0, 0.52, 0.15], [0.12, 0.995, 0.475, 0.165], [0.24, 1.0, 0.465, 0.165], [0.34, 1.0, 0.475, 0.155], [0.42, 0.97, 0.51, 0.13], [0.49, 0.89, 0.58, 0.09], [0.52, 0.74, 0.72, 0.02]]),
    neck: [[0.18, 0.99, 0.47, 0.57, 0.14], [0.32, 1.01, 0.54, 0.6, 0.15], [0.44, 1.0, 0.58, 0.66, 0.145], [0.53, 0.98, 0.61, 0.7, 0.13]],
    fore: down([[0.82, 0.42, 0.16, 0.045, 0.11], [0.68, 0.44, 0.18, 0.065, 0.12], [0.56, 0.415, 0.2, 0.07, 0.12], [0.45, 0.385, 0.215, 0.064, 0.115], [0.35, 0.365, 0.225, 0.056, 0.112], [0.25, 0.355, 0.235, 0.05, 0.11], [0.16, 0.352, 0.238, 0.05, 0.11], [0.09, 0.365, 0.235, 0.054, 0.11], [0.03, 0.41, 0.232, 0.062, 0.112]]),
    hind: down([[0.84, -0.18, -0.43, 0.055, 0.08], [0.72, -0.165, -0.46, 0.08, 0.1], [0.6, -0.17, -0.455, 0.082, 0.112], [0.5, -0.205, -0.435, 0.068, 0.112], [0.4, -0.26, -0.425, 0.05, 0.11], [0.31, -0.32, -0.435, 0.04, 0.108], [0.235, -0.35, -0.462, 0.04, 0.107], [0.16, -0.345, -0.445, 0.038, 0.107], [0.09, -0.325, -0.425, 0.044, 0.108], [0.03, -0.27, -0.42, 0.055, 0.11]]),
    foreJ: [[0.11, 0.72, 0.33], [0.115, 0.5, 0.28], [0.11, 0.16, 0.295], [0.11, 0.05, 0.31]], hindJ: [[0.09, 0.76, -0.31], [0.112, 0.52, -0.23], [0.107, 0.24, -0.41], [0.108, 0.05, -0.36]],
    more: [bone([0.1, 0.94, 0.16], [0.14, 0.66, 0.38], 0.065, 0.08, 0.04, 0.55), bone([0.11, 0.86, -0.3], [0.13, 0.66, -0.26], 0.08, 0.09, 0.05, 0.6)],
    toes: 0.06, girth: 0.24, middle: 0.74,
  },
  horse: {
    trunk: along([[-0.41, 0.77, 0.75, 0.02], [-0.395, 0.84, 0.68, 0.08], [-0.345, 0.88, 0.62, 0.13], [-0.27, 0.925, 0.59, 0.17], [-0.17, 0.955, 0.585, 0.185], [-0.08, 0.95, 0.57, 0.18], [0.03, 0.935, 0.52, 0.185], [0.12, 0.935, 0.495, 0.19], [0.2, 0.955, 0.49, 0.18, -0.12], [0.27, 0.99, 0.495, 0.165, -0.3], [0.34, 0.97, 0.51, 0.155, -0.25], [0.41, 0.9, 0.54, 0.13, -0.1], [0.47, 0.84, 0.565, 0.115], [0.505, 0.79, 0.6, 0.095], [0.522, 0.76, 0.64, 0.07]]),
    neck: [[0.2, 0.975, 0.54, 0.66, 0.13, -0.3], [0.36, 1.085, 0.555, 0.82, 0.088, -0.3], [0.49, 1.175, 0.61, 0.93, 0.07, -0.2], [0.6, 1.215, 0.675, 1.01, 0.062]],
    fore: down([[0.78, 0.46, 0.22, 0.05, 0.1], [0.68, 0.47, 0.215, 0.06, 0.115], [0.59, 0.42, 0.235, 0.062, 0.115], [0.52, 0.38, 0.258, 0.055, 0.11], [0.45, 0.36, 0.268, 0.046, 0.105], [0.38, 0.35, 0.275, 0.039, 0.102], [0.325, 0.348, 0.278, 0.036, 0.1], [0.28, 0.35, 0.275, 0.037, 0.1], [0.24, 0.338, 0.28, 0.029, 0.1], [0.165, 0.333, 0.283, 0.023, 0.1], [0.095, 0.338, 0.273, 0.029, 0.1], [0.055, 0.352, 0.295, 0.025, 0.1], [0.035, 0.362, 0.295, 0.031, 0.1]]),
    hind: down([[0.82, -0.14, -0.38, 0.06, 0.085], [0.71, -0.115, -0.4, 0.082, 0.1], [0.6, -0.125, -0.385, 0.08, 0.11], [0.52, -0.17, -0.365, 0.066, 0.115], [0.44, -0.225, -0.35, 0.05, 0.11], [0.375, -0.265, -0.355, 0.038, 0.107], [0.325, -0.28, -0.372, 0.037, 0.105], [0.27, -0.29, -0.362, 0.034, 0.105], [0.18, -0.298, -0.35, 0.025, 0.105], [0.1, -0.29, -0.36, 0.03, 0.105], [0.058, -0.272, -0.334, 0.026, 0.105], [0.036, -0.26, -0.33, 0.032, 0.105]]),
    foreJ: [[0.11, 0.7, 0.4], [0.105, 0.54, 0.31], [0.1, 0.29, 0.313], [0.1, 0.05, 0.32]], hindJ: [[0.1, 0.76, -0.26], [0.115, 0.56, -0.18], [0.105, 0.32, -0.33], [0.105, 0.05, -0.305]],
    more: [bone([0.075, 0.86, 0.24], [0.125, 0.67, 0.42], 0.075, 0.075, 0.05, 0.5), bone([0.12, 0.64, 0.4], [0.115, 0.57, 0.28], 0.08, 0.065, 0.03, 0.6), bone([0.045, 0.78, 0.45], [0.05, 0.64, 0.45], 0.06, 0.055, 0.05), bone([0.09, 0.85, -0.18], [0.13, 0.66, -0.2], 0.09, 0.08, 0.05, 0.55)],
    toes: 0.036, girth: 0.24, middle: 0.72,
  },
};

