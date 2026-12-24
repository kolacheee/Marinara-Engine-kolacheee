// @ts-nocheck
// The animals drawn from somebody else's model (base.js), and how each is restyled.
import { smooth } from './anatomy.js';
import bat from './bases/bat.js';
import bear from './bases/bear.js';
import mamba from './bases/mamba.js';
import crab from './bases/crab.js';
import doe from './bases/doe.js';
import donkey from './bases/donkey.js';
import dragon from './bases/dragon.js';
import elk from './bases/elk.js';
import hammerhead from './bases/hammerhead.js';
import hippo from './bases/hippo.js';
import hornet from './bases/hornet.js';
import orca from './bases/orca.js';
import rat from './bases/rat.js';
import rex from './bases/rex.js';
import scorpion from './bases/scorpion.js';
import shark from './bases/shark.js';
import spider from './bases/spider.js';

const { max, min, abs, sin, hypot } = Math, near = (x, y, z, X, Y, Z, r, soft = 0.5) => smooth(r, r * soft, Math.hypot(x - X, y - Y, z - Z));
const HOOVED = { foot: 'hoof', len: 0.66, chest: 0.25, waist: 0.22, hip: 0.22, leg: 0.036, stance: 0.09, headS: 1, neckR: 0.13, stride: 0 };
/** how far this world leaves nature behind: every model gets the same */
const STYLE = { head: 1.1, eye: 1.25, ear: 1.12, horn: 1.06, chest: 0.022, waist: 0.022, hoof: 1.11, slim: 0.95, muzzle: 0.95, calm: 2, paint: 0.62, ball: 0.97 };

// markings, laid on by hand in the model's own measure: how much black, second colour and white
const elkCoat = (x, y, z) => {
  const t = (z - 0.7) * 0.82 + (1.1 - y) * 0.57, eye = Math.hypot(x - 0.066, y - 1.074, z - 0.787), wave = 0.018 * Math.sin(y * 21) + 0.01 * Math.sin(y * 47 + 1);
  const neck = smooth(-0.09, 0.08, z - 0.32 + (y - 0.8) * -0.42 + wave) * smooth(0.47, 0.56, y), face = smooth(-0.05, 0.07, t) * smooth(0.9, 0.98, y + (z - 0.7) * 0.35), legs = smooth(0.64, 0.54, y + 0.09 * smooth(0.2, 0, z)), belly = smooth(0.61, 0.52, y) * smooth(0.36, 0.2, abs(z)), rump = smooth(-0.42, -0.47, z) * smooth(0.56, 0.66, y);
  const nose = smooth(0.282, 0.294, t) * smooth(0.895, 0.91, y), lip = smooth(0.2, 0.26, t) * smooth(0.925, 0.895, y) * smooth(0.7, 0.8, y), hoof = smooth(0.06, 0.045, y), throat = smooth(0.34, 0.5, z) * smooth(0.95, 0.75, y) * smooth(0.12, 0.05, x), rim = smooth(0.0235, 0.019, eye), tear = smooth(0.016, 0.004, abs(y - 1.05 + (z - 0.8) * 0.55)) * smooth(0.79, 0.81, z) * smooth(0.87, 0.83, z) * smooth(0.02, 0.045, x);
  const pale = max(rump, 0.8 * lip * (1 - nose), 0.42 * smooth(0.05, 0.028, eye) * (1 - rim), 0.7 * near(x, y, z, 0.1, 0.62, -0.3, 0.09));
  return [max(nose, hoof, 0.35 * throat, rim), max(neck * (1 - face), 0.85 * legs, 0.9 * belly, 0.42 * face * smooth(0.045, 0.012, x) * smooth(0.26, 0.12, t), 0.6 * tear) * (1 - pale) * (1 - max(nose, hoof, rim)), pale];
};
const donkeyCoat = (x, y, z) => {
  const t = (z - 0.577) * 0.77 + (1.05 - y) * 0.64, eye = Math.hypot(x - 0.05, y - 1.006, z - 0.69);
  const muzzle = 0.9 * smooth(0.175, 0.25, t) * smooth(0.6, 0.66, z) * smooth(0.6, 0.7, y), nose = smooth(0.262, 0.292, t) * smooth(0.6, 0.66, z) * smooth(0.6, 0.7, y), rim = smooth(0.0275, 0.0225, eye), ring = 0.46 * smooth(0.052, 0.028, eye), belly = smooth(0.54, 0.44, y + abs(z) * 0.1) * smooth(0.32, 0.18, abs(z - 0.02)), throat = smooth(0.85, 0.76, y - (z - 0.56) * 0.6) * smooth(0.48, 0.56, z), hoof = smooth(0.055, 0.04, y), sock = smooth(0.42, 0.24, y) * 0.5;
  const spine = smooth(0.026, 0.012, x) * smooth(0.8, 0.86, y) * smooth(0.36, 0.3, z), cross = smooth(0.034, 0.012, abs(z - 0.235 - (0.9 - y) * 0.12)) * smooth(0.6, 0.76, y), tips = smooth(1.17, 1.26, y);
  const pale = max(muzzle * (1 - nose), ring * (1 - rim), belly, 0.7 * throat, sock * (1 - hoof));
  return [max(0.8 * nose, hoof, 0.9 * tips, rim), max(0.95 * spine, 0.9 * cross, 0.35 * smooth(0.2, 0.05, t) * smooth(0.6, 0.68, z) * smooth(0.05, 0.02, x)) * (1 - pale), pale];
};

export const ELK = {
  ...HOOVED, base: elk, h: 1.25, headAt: [0, 1.27, 0.86], style: STYLE, paint: elkCoat,
  tail: { own: 1, pts: [[0, 1.03, -0.59], [0, 0.96, -0.64], [0, 0.9, -0.68]], r: [0.05, 0.04, 0.02] },
  shag: [{ n: 170, l: 0.13, w: 0.022, lift: 0.22, curl: 0.25, stray: 0.4, hang: 0.4, where: (x, y, z) => smooth(0.5, 0.62, z) * smooth(1.2, 1.0, y) * smooth(0.62, 0.72, y) * smooth(0.86, 0.78, z), flow: () => [0, -1, -0.25] }],
};
export const DONKEY = {
  ...HOOVED, base: donkey, h: 1.0, headAt: [0, 1.05, 0.58], style: STYLE, paint: donkeyCoat,
  tail: { pts: [[0, 0.81, -0.37], [0, 0.785, -0.45], [0, 0.66, -0.525], [0, 0.5, -0.525], [0, 0.36, -0.52]], r: [0.03, 0.028, 0.022, 0.018, 0.012], brush: { n: 90, l: 0.17, w: 0.013, slot: 'dark', lift: 0.12, curl: 0.2, stray: 0.25, hang: 0.9, where: (x, y) => smooth(0.6, 0.48, y), flow: () => [0, -1, 0] } },
  shag: [{ n: 420, l: 0.1, w: 0.013, jit: 0.035, slot: 'dark', lift: 0.05, curl: 0.12, stray: 0.25, hang: 0.95, where: (x, y, z) => smooth(0.03, 0.02, abs(x)) * smooth(0.2, 0.26, z) * smooth(0.66, 0.6, z) * smooth(0.84, 0.9, y - (z - 0.25) * 0.55), flow: (x, y, z) => [-x * 6, 1, -0.55] }],
};

export const BEAR = {
  base: bear, h: 1.12, len: 0.74, chest: 0.34, waist: 0.32, hip: 0.32, leg: 0.09, stance: 0.15, headS: 1.15, neckR: 0.22, claws: 0.4, headAt: [0, 0.87, 0.74], style: { ...STYLE, eye: 1.6, ball: 1.05 },
  paint: (x, y, z, T) => (z > 0.62 ? T : [0, min(0.95, 0.3 + 0.6 * smooth(0.62, 0.2, y)), 0]),
  fur: (x, y, z, head) => (head > 0.5 ? (0.01 + 0.03 * smooth(0.82, 0.68, z)) * (1 - near(x, y, z, 0.045, 0.762, 0.86, 0.045)) : y < 0.05 ? 0 : 0.022 + 0.045 * smooth(0.15, 0.55, y)),
};
export const DOE = { ...HOOVED, base: doe, h: 1.0, headAt: [0, 1.12, 0.77], style: { ...STYLE, paint: 0.9 },
  paint: (x, y, z, T) => [T[0] * (y < 0.1 || z > 0.6 ? 1 : 0.1), T[1] * (z > 0.65 ? 0.8 : 0.35) + 0.3 * smooth(0.82, 0.98, y) * smooth(0.5, 0.3, z), T[2]] };
export const STAG = { ...DOE, horns: 'stag', headAt: [0, 1.135, 0.73], headRot: [0.3, 0, 0], headL: 0.34 };
export const HIPPO = {
  base: hippo, h: 1.12, len: 0.9, chest: 0.42, waist: 0.42, hip: 0.4, leg: 0.12, stance: 0.13, headS: 1.9, neckR: 0.3, headAt: [0, 0.63, 0.63], style: { ...STYLE, head: 1.04, waist: 0, chest: 0, eye: 1.35 },
  paint: (x, y, z) => { const eye = near(x, y, z, 0.13, 0.568, 0.75, 0.06), low = 0.8 * smooth(0.42, 0.24, y + 0.1 * smooth(0.5, 0.7, z)) * smooth(0.12, 0.2, y), cheek = 0.75 * smooth(0.56, 0.72, z) * smooth(0.5, 0.36, y); return [0, 0.6 * smooth(0.72, 0.96, y), max(0.7 * eye, low, cheek, 0.7 * near(x, y, z, 0.18, 0.7, 0.67, 0.06))]; },
};
export const RAT = {
  base: rat, h: 0.5, len: 0.8, chest: 0.3, waist: 0.3, hip: 0.32, leg: 0.045, stance: 0.2, headS: 0.8, neckR: 0.2, headAt: [0, 0.34, 0.76], style: { ...STYLE, chest: 0, waist: 0, hoof: 1, muzzle: 1, head: 1.08, eye: 1.05 },
  fur: (x, y, z, head) => (y < 0.16 || z < 0.12 || z > 1.9 || (y > 0.8 && z > 1.4) ? 0 : (0.02 + 0.03 * smooth(1.6, 0.9, z)) * (1 - near(x, y, z, 0.106, 0.76, 1.82, 0.1))),
  paint: (x, y, z) => { const paw = smooth(0.13, 0.09, y), tail = smooth(0.12, 0.04, z), ear = smooth(0.8, 0.86, y) * smooth(1.42, 1.46, z) * smooth(1.72, 1.68, z) * smooth(0.06, 0.1, x), nose = smooth(2.0, 2.03, z), belly = 0.7 * smooth(0.34, 0.24, y) * smooth(0.25, 0.15, x); return [0, 0.3 * smooth(0.5, 0.85, y) * smooth(1.7, 1.3, z) * (1 - ear) * (1 - nose), max(paw, tail, 0.9 * ear, nose, belly)]; },
};
export const REX = {
  base: rex, h: 1.95, two: 0.001, len: 0.85, chest: 0.33, waist: 0.31, hip: 0.33, leg: 0.1, stance: 0.2, headS: 2, neckR: 0.22, headAt: [0, 1.7, 2.1], style: { ...STYLE, chest: 0.01, waist: 0, slim: 1, hoof: 1.05, eye: 1.9, ball: 1.12, horn: 1 },
  paint: (x, y, z) => { const low = 0.56 + 0.13 * smooth(0.1, -0.5, z) + 0.06 * smooth(0.75, 1.0, z), belly = 0.85 * smooth(low + 0.05, low - 0.03, y) * smooth(0.36, 0.44, y) * smooth(0.15, 0.09, x), mouth = smooth(1.14, 1.17, z) * smooth(1.4, 1.37, z) * smooth(0.755, 0.735, y) * smooth(0.055, 0.045, x) * smooth(0.64, 0.66, y); return [mouth, 0.85 * smooth(0.25, 0.75, sin(z * 24 + sin(y * 14) * 0.8)) * smooth(low + 0.06, low + 0.2, y) * (1 - smooth(1.0, 1.15, z) * 0.6), belly]; },
};
export const SHARK = {
  base: shark, h: 0.72, legless: 1, len: 0.6, chest: 0.24, waist: 0.2, hip: 0.15, headS: 1.1, neckR: 0.15, headAt: [0, 0.88, 0.9], style: { ...STYLE, head: 1.03, muzzle: 1, chest: 0, waist: 0, slim: 1, hoof: 1, eye: 1.5, horn: 1 }, air: { high: 0.3, bob: 0.04, swim: 0.9 }, stride: 0.1,
  paint: (x, y, z) => { const line = 0.8 + (z > 1 ? 0.25 + (z - 1) * 0.04 : z > 0.2 ? 0.25 : 0.25 - (z - 0.2) * 0.14); return [0, 0.35 * smooth(line + 0.12, line + 0.4, y), smooth(line + 0.02, line - 0.02, y) * smooth(0.32, 0.26, x) * smooth(-0.98, -0.9, z)]; },
};
/** the hammerhead's own colours: grey over white, dark at the fin tips */
export const HAMMERHEAD = {
  ...SHARK, base: hammerhead, headAt: [0, 0.88, 0.85], style: { ...SHARK.style, head: 1, eye: 1.25, calm: 0, paint: 1 },
  paint: (x, y, z, [tips, , pale]) => [0.8 * tips, 0.4 * smooth(1.28, 1.5, y) * (1 - pale), pale],
};
/** An orca beats its flukes up and down (air.up). */
export const ORCA = {
  ...SHARK, base: orca, h: 1, len: 0.9, headAt: [0, 0.78, 0.95], style: { ...SHARK.style, head: 1, eye: 1.3, calm: 0, paint: 1 }, air: { high: 0.55, bob: 0.04, swim: 0.6, up: 1 },
  // eye patch, chin and throat, the narrow belly with its lobe up the flank, and the grey saddle behind the fin
  paint: (x, y, z, [mouth, , pale]) => {
    const soft = (d, w = 0.03) => smooth(w, -w, d), oval = (Z, Y, a, b, tilt = 0) => (Math.hypot((z - Z) / a, (y - Y - tilt * (z - Z)) / b) - 1) * b, chin = max(y - (0.775 + (1.22 - z) * 0.1), 0.72 - z + 0.35 * max(0, y - 0.6)), belly = max(x - 0.1 + 0.05 * abs(z - 0.2), y - 0.66, -1.0 - z), lobe = max(oval(-0.36, 0.645, 0.36, 0.085, 0.28), 0.06 - x);
    const white = max(soft(oval(0.895, 0.873, 0.135, 0.042, 0.1), 0.02), soft(chin), soft(belly), soft(lobe), z < -1.05 ? pale : 0) * (1 - mouth), saddle = soft(max(oval(-0.12, 1.02, 0.2, 0.16, -0.45), oval(0.02, 1.02, 0.2, 0.2) * -1 - 0.09), 0.035) * smooth(0.8, 0.95, y) * (1 - white);
    return [mouth, saddle, white];
  },
};
/** where a base's wings leave the body, bend and end, in metres */
export const wingsOf = (Q) => Q.base.joints.wing.map((q) => q.map((c) => c * Q.h));
export const DRAGON = {
  base: dragon, h: 1.2, len: 0.92, chest: 0.36, waist: 0.3, hip: 0.3, leg: 0.1, stance: 0.33, headS: 1.6, neckR: 0.18, claws: 1, headAt: [0, 1.6, 1.3], stride: 0.08, style: { ...STYLE, chest: 0.01, waist: 0, slim: 1, hoof: 1.08, eye: 1.2, ball: 1, head: 1.12, muzzle: 0.97, calm: 0, paint: 1 },
  paint: (x, y, z, [deep, web, bone]) => { const belly = 0.9 * smooth(0.17, 0.1, x) * smooth(0.36, 0.44, y) * (z > 0.45 ? smooth(-0.03, 0.05, (z - 0.52) * 0.78 - (y - 0.62) * 0.4) * smooth(1.26, 1.16, y) : smooth(0.56, 0.5, y) * smooth(-0.5, -0.35, z)), back = 0.75 * smooth(0.2, 0.05, x) * smooth(0.86, 1.0, y + max(0, -0.3 - z) * 0.42) * (1 - smooth(0.9, 1.1, z)); return [0.42 * deep * (1 - web) * (1 - smooth(0.24, 0.18, x) * smooth(0.4, 0.5, z) * smooth(1.05, 0.98, z)), max(web, back * (1 - bone)), max(bone, belly * (1 - web))]; },
};
/** the same animal at another height at the shoulder */
export const resized = (Q, h, style = {}) => { const k = h / Q.h, up = (v) => (Array.isArray(v) ? v.map(up) : v * k), R = { ...Q, style: { ...Q.style, ...style } }; for (const w of ['h', 'len', 'chest', 'waist', 'hip', 'leg', 'stance', 'headS', 'neckR', 'headAt', 'stride']) R[w] = up(Q[w]); return R; };
/** a snake's head, at the end of the coiled body in shades.js */
export const MAMBA = { base: mamba, h: 1, raw: 1, beads: 'none', paint: (x, y, z, T) => T, style: { ...STYLE, calm: 0, paint: 1 } };
const LEGGED = { h: 1, raw: 1, beads: 'none', paint: (x, y, z, T) => T, style: { ...STYLE, calm: 0, paint: 1 } };
/** a tarantula, bristly all over but for its feet; its second colour is the accent */
const KNEES = Object.entries(spider.joints.legs).filter(([k]) => k[0] === 'L').map(([, at]) => at);
/** how far along a leg a point lies: 1 at the knee, 2 at the foot; 0 off the legs */
const along = (x, y, z) => { let best = 0.13, t = 0; for (const [a, b, c] of KNEES) for (const [p, q, from] of [[a, b, 0], [b, c, 1]]) { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], k = min(1, max(0, ((x - p[0]) * d[0] + (y - p[1]) * d[1] + (z - p[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2))), far = hypot(x - p[0] - d[0] * k, y - p[1] - d[1] * k, z - p[2] - d[2] * k); if (far < best) { best = far; t = from + k; } } return t; };
const tarantula = (x, y, z, [dark]) => {
  const t = along(x, y, z), leg = smooth(0.2, 0.5, t), knee = smooth(0.7, 0.86, t) * smooth(1.2, 1.08, t), shin = 0.8 * smooth(1.38, 1.47, t) * smooth(1.62, 1.53, t), back = (1 - leg) * smooth(-0.2, -0.12, z), shield = hypot(x / 0.25, (z - 0.14) / 0.3), rim = back * smooth(0.42, 0.48, y) * (0.3 + 0.6 * smooth(0.55, 0.8, shield)), streak = back * 0.6 * smooth(0.5, 0.8, sin(Math.atan2(x, z - 0.12) * 9)) * smooth(0.2, 0.4, shield);
  return [max(0.55 * smooth(1.78, 1.88, t), 0.3 * dark * back, 0.35 * (1 - leg) * smooth(-0.3, -0.45, z)), max(leg * max(knee, shin), rim * (1 - streak)), 0];
};
export const SPIDER = { ...LEGGED, base: spider, paint: tarantula, second: 'accent', fur: (x, y, z) => (z < -0.3 && x < 0.45 ? 0.03 : y < 0.1 ? 0 : 0.016) };
export const SCORPION = { ...LEGGED, base: scorpion };
export const HORNET = { ...LEGGED, base: hornet };
export const CRAB = { base: crab, h: 1, raw: 1, beads: 'hips', paint: (x, y, z, T) => T, style: { ...STYLE, calm: 0, paint: 1 } };
export const BAT = {
  base: bat, h: 0.86, two: 0.001, len: 0.5, chest: 0.24, waist: 0.2, hip: 0.18, leg: 0.03, stance: 0.12, headS: 0.8, neckR: 0.13, headAt: [0, 0.95, 0.4], stride: 0, style: { ...STYLE, chest: 0, waist: 0, slim: 1, hoof: 1, head: 1.2, ear: 1.25, eye: 1.25, calm: 1, paint: 1 },
  paint: (x, y, z, T) => T,
  fur: (x, y, z, head) => (head > 0.5 ? 0.012 * smooth(0.42, 0.34, z) * smooth(1.2, 1.12, y) : y < 0.36 || x > 0.3 ? 0 : 0.026 * smooth(0.36, 0.5, y) * smooth(0.3, 0.2, x)),
  shag: [{ n: 620, l: 0.08, w: 0.007, lift: 0.3, curl: 0.3, stray: 0.5, where: (x, y, z) => smooth(0.5, 0.64, y) * smooth(0.98, 0.9, y) * smooth(0.02, 0.1, z) * smooth(0.34, 0.3, z) * smooth(0.22, 0.16, abs(x)), flow: (x) => [x * 2, -1, 0.1] }],
};
