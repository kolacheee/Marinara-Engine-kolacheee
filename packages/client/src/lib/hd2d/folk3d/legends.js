// @ts-nocheck
// Creatures of old tales that are like no beast: a walking wall, a burning wheel, a sea monk, a giant of bones, a ring of
// drums, a lump of flesh, a child of the roots; the long dragon of the east; a dog, a fly and a chain that fights by itself.
import * as THREE from 'three';
import { bone, hollow, lump, smooth } from './anatomy.js';
import { coated } from './animals.js';
import { LOD } from './anime.js';
import { addBeasts, CREATURES, WORKSHOP } from './creatures.js';
import { legs, veined } from './bugs.js';
import { FORMS } from './form.js';
import { FADING, HANGING, HEAVY, RAMMING, SAGGING } from './beast-motion.js';
import { KIN, TAILOR } from './folk.js';
import { eyeOn, skin, tapered, teethIn } from './growths.js';
import { chunk, flame, round } from './hulks.js';
import { secondHead } from './mixed.js';
import { SHAPES } from './peoples.js';
import { SKULLS } from './skulls.js';
import { leafy } from './sprigs.js';

const { V, m, lerp } = TAILOR, { pipe, swayed } = SHAPES, { put, tie, quad, QUADS, RIGS, K } = WORKSHOP, { abs, cos, hypot, max, min, PI, sin } = Math;
const plain = (slot) => m(slot, 'plain'), mixed = m('skin', 'plain', 'inner'), COAT = { kind: 6 }, GLOW = { kind: 3 }, TAU = PI * 2, SIDES = [1, -1], WHOLE = ['hips', 'chest', 'head'], fine = () => LOD.q > 0.6;
const dice = (i) => { const v = sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); }, one = (q) => ({ ...q, two: false }), curve = (pts) => new THREE.CatmullRomCurve3(pts.map((q) => V(...q)));
const BODY = { hips: { at: [0, 0, 0], to: [0, 0.2, 0], r: 0.3 }, chest: { at: [0, 0.3, 0], up: 'hips', to: [0, 0.5, 0], r: 0.3 }, head: { at: [0, 0.56, 0], up: 'chest', to: [0, 0.9, 0], r: 0.3 } };
const blob = (h, more = {}, J = BODY) => () => ['blob', h, J, { girth: 0.4, middle: h * 0.45, ...more }], FLOAT = { high: 0.3, bob: 0.06 };
const ball = (at, r, slot, o) => (p) => put(p, new THREE.SphereGeometry(1, 14, 10).scale(...[r].flat().concat([r, r].flat()).slice(0, 3)).translate(...at), plain(slot), o);
const DRAW = {};

// ---------------------------------------------------------------- a wall with a face, that stands in the road
DRAW.wall = (p) => {
  const moss = (x, y, z) => { const k = smooth(0.35, 0.75, sin(x * 7 + y * 3) * sin(y * 9 + z * 5) * 0.5 + 0.3 + 0.35 * smooth(1.1, 1.5, y) + 0.3 * smooth(0.35, 0.1, y)); return k > 0.15 ? ['skin', 'accent', 0.75 * k] : ['skin', 'fur', 0.45 * smooth(0.1, 0.6, sin(x * 19 + z * 7) * sin(y * 15) + 0.3)]; }, stone = (to, at, r, i, o = {}) => tie(p, to, () => put(p, coated(chunk(at, r, i, { cuts: 0, rough: 0.008, ...o }), moss), mixed, COAT));
  stone(WHOLE, [0, 0.86, 0], [0.74, 0.8, 0.27], 7); for (const s of SIDES) { stone('hips', [s * 0.36, 0.13, 0.06], [0.2, 0.17, 0.24], 20 + s, { cuts: 9 }); stone('chest', [s * 0.74, 0.62, 0.1], [0.13, 0.24, 0.14], 30 + s, { cuts: 9, dir: [s * -0.25, 1, 0] }); stone('chest', [s * 0.79, 0.37, 0.18], [0.13, 0.11, 0.14], 40 + s, { cuts: 9 }); stone('head', [s * 0.25, 1.24, 0.235], [0.16, 0.05, 0.06], 50 + s, { cuts: 9, dir: [s * 0.14, 1, 0] }); }
  tie(p, 'head', () => { for (const s of SIDES) { put(p, new THREE.SphereGeometry(1, 18, 12).scale(0.115, 0.075, 0.05).translate(s * 0.25, 1.15, 0.225), plain('dark')); put(p, new THREE.SphereGeometry(1, 14, 10).scale(0.045, 0.04, 0.03).translate(s * 0.235, 1.145, 0.262), plain('glow'), GLOW); } });
  // the wide mouth, and where the plaster has come off
  tie(p, WHOLE, () => { put(p, pipe([[-0.34, 0.8, 0.232], [-0.16, 0.765, 0.246], [0.02, 0.775, 0.248], [0.18, 0.76, 0.246], [0.35, 0.81, 0.23]], [0.006, 0.026, 0.03, 0.026, 0.006], { n: 26, seg: 8, flat: 0.8 }), plain('dark')); for (const [x, y, w, h] of [[-0.46, 0.44, 0.22, 0.09], [-0.3, 0.33, 0.24, 0.09], [-0.52, 0.33, 0.16, 0.09], [0.45, 1.44, 0.24, 0.09], [0.53, 1.33, 0.18, 0.09], [0.2, 0.42, 0.22, 0.09]]) put(p, coated(chunk([x, y, 0.235], [w / 2, h / 2, 0.02], x * 30 + y, { cuts: 0, rough: 0 }), () => ['fur', 'dark', 0.15]), mixed, COAT);
    put(p, pipe([[0.3, 1.62, 0.2], [0.36, 1.45, 0.24], [0.31, 1.33, 0.245]], [0.008, 0.007, 0.002], { n: 8, seg: 5 }), plain('dark')); });
};
RIGS.wall = blob(1.5, { stiff: 1, moves: RAMMING, girth: 0.7 });

// ---------------------------------------------------------------- the wheel of an ox cart, burning, with a man's face at its hub
const face = (p, at, k, { beard = 1, slot = 'inner' } = {}) => {
  const q = (x, y, z) => [at[0] + x * k, at[1] + y * k, at[2] + z * k], r = (v) => v * k;
  skin(p, WHOLE, [lump(...q(0, 0.02, 0), r(0.2), r(0.25), r(0.17), r(0.06)), bone(q(0, -0.1, 0.04), q(0, -0.2, 0.06), r(0.13), r(0.08), r(0.06)), bone(q(0.02, 0.1, 0.165), q(0.13, 0.13, 0.12), r(0.035), r(0.03), r(0.03)), bone(q(0, 0.06, 0.17), q(0, -0.035, 0.215), r(0.026), r(0.042), r(0.025)), lump(...q(0.045, -0.035, 0.18), r(0.028), r(0.024), r(0.03), r(0.02)), lump(...q(0.11, -0.02, 0.11), r(0.06), r(0.045), r(0.06), r(0.04)), bone(q(0, -0.13, 0.155), q(0.06, -0.125, 0.145), r(0.022), r(0.014), r(0.02)), bone(q(0.2, 0.0, 0), q(0.215, 0.06, -0.01), r(0.03), r(0.035), r(0.02)), hollow(lump(...q(0.078, 0.055, 0.17), r(0.05), r(0.032), r(0.05)), r(0.02)), hollow(bone(q(0, -0.1, 0.19), q(0.08, -0.1, 0.16), r(0.012), r(0.008)), r(0.01))], [q(-0.3, -0.36, -0.24), q(0.3, 0.34, 0.3)], r(0.0125), () => [slot, slot, 0]);
  tie(p, WHOLE, () => { for (const s of SIDES) { put(p, new THREE.SphereGeometry(1, 14, 10).scale(r(0.034), r(0.022), r(0.02)).translate(...q(s * 0.078, 0.055, 0.14)), plain('linen')); put(p, new THREE.SphereGeometry(1, 10, 8).scale(r(0.013), r(0.014), r(0.01)).translate(...q(s * 0.074, 0.054, 0.156)), plain('dark')); put(p, pipe([q(s * 0.02, 0.115, 0.205), q(s * 0.08, 0.15, 0.185), q(s * 0.16, 0.19, 0.12)], [r(0.012), r(0.024), r(0.002)], { n: 8, seg: 7 }), plain('horn')); }
    if (beard) { for (let i = 0; i < 15; i++) { const a = (i / 14 - 0.5) * 2.5, x = sin(a) * 0.15, z = cos(a) * 0.1 + 0.05, l = 0.17 + 0.12 * cos(a) + 0.05 * dice(i); put(p, swayed(pipe([q(x, -0.17 + 0.06 * abs(a), z), q(x * 1.15, -0.25, z + 0.035), q(x * 0.8, -0.2 - l, z - 0.01)], [r(0.034), r(0.03), r(0.002)], { n: 9, seg: 6 }), 0.1), m('horn', 'strands', 'horn')); } for (const s of SIDES) put(p, pipe([q(0, -0.07, 0.205), q(s * 0.07, -0.085, 0.19), q(s * 0.14, -0.17, 0.13)], [r(0.012), r(0.02), r(0.002)], { n: 8, seg: 6 }), m('horn', 'strands', 'horn')); } });
};
DRAW.wheel = (p) => {
  const C = [0, 0.66, 0], R = 0.56;
  tie(p, WHOLE, () => {
    const ring = (r, w, d, slot) => put(p, new THREE.LatheGeometry([[r - w, -d], [r - w * 0.6, -d * 1.1], [r + w * 0.6, -d * 1.1], [r + w, -d], [r + w, d], [r + w * 0.6, d * 1.1], [r - w * 0.6, d * 1.1], [r - w, d], [r - w, -d]].map(([a, b]) => new THREE.Vector2(a, b)), fine() ? 56 : 28).rotateX(PI / 2).translate(...C), m(slot, slot === 'wood' ? 'planks' : 'plain', slot));
    ring(R, 0.065, 0.075, 'wood'); ring(R + 0.065, 0.012, 0.082, 'metal'); ring(0.25, 0.03, 0.09, 'wood');
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, d = [sin(a), cos(a)]; put(p, pipe([[C[0] + d[0] * 0.2, C[1] + d[1] * 0.2, 0], [C[0] + d[0] * (R - 0.04), C[1] + d[1] * (R - 0.04), 0]], [0.034, 0.026], { n: 3, seg: 8 }), m('wood', 'plain')); put(p, new THREE.SphereGeometry(0.018, 8, 6).translate(C[0] + sin(a + 0.13) * R, C[1] + cos(a + 0.13) * R, 0.08), plain('metal')); }
    for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU + dice(i) * 0.15, r = R + 0.05, x = sin(a), y = cos(a); flame(p, [C[0] + x * r, C[1] + y * r, (dice(i + 3) - 0.5) * 0.08], 0.2 + 0.2 * dice(i + 1) + 0.1 * max(0, y), 0.07, [x * 0.75, 0, -0.18], i, i % 3 ? m('glow', 'strands', 'fur') : m('fur', 'strands', 'skin')); }
  });
  face(p, [0, 0.67, 0.02], 0.95);
};
RIGS.wheel = blob(1.3, { stiff: 1, moves: RAMMING, girth: 0.6 });

// ---------------------------------------------------------------- a smooth black head and shoulders out of the sea
DRAW.seamonk = (p) => {
  const SEA = [1.0, 0.16];
  skin(p, WHOLE, [lump(0, 1.2, 0.04, 0.42, 0.46, 0.42, 0.1), bone([0, 1.0, 0], [0, 0.5, -0.04], 0.4, 0.52, 0.2, 1.1), bone([0, 0.62, -0.02], [0.46, 0.44, 0.02], 0.3, 0.24, 0.2), bone([0.5, 0.42, 0.05], [0.66, 0.2, 0.3], 0.19, 0.14, 0.1), lump(0, 0.2, 0, 0.62, 0.3, 0.5, 0.2)], [[-0.95, 0.0, -0.66], [0.95, 1.74, 0.66]], 0.021, (x, y) => ['skin', 'fur', 0.8 * smooth(0.55, 0.1, y)]);
  for (const s of SIDES) { skin(p, 'chest', [bone([s * 0.66, 0.2, 0.3], [s * 0.6, 0.15, 0.52], 0.13, 0.11, 0.05), ...[0, 1, 2, 3].map((i) => bone([s * 0.6 + (i - 1.5) * 0.07, 0.17, 0.56], [s * 0.58 + (i - 1.5) * 0.1, 0.1, 0.76], 0.048, 0.022, 0.03))].map(one), [[s > 0 ? 0.3 : -0.95, 0.02, 0.1], [s > 0 ? 0.95 : -0.3, 0.4, 0.86]], 0.016, () => ['skin', 'fur', 0.2]); tie(p, 'head', () => { ball([s * 0.165, 1.26, 0.4], [0.075, 0.095, 0.05], 'glow', GLOW)(p); ball([s * 0.16, 1.255, 0.443], [0.024, 0.032, 0.016], 'dark')(p); }); }
  // the sea it lifts with it
  tie(p, 'hips', () => { for (let k = 0; k < 3; k++) { const n = fine() ? 72 : 36, R = SEA[0] - k * 0.16, g = new THREE.LatheGeometry([[R * 0.55, 0.16 + k * 0.05], [R * 0.8, 0.17 + k * 0.05], [R * 0.93, 0.13 + k * 0.03], [R, 0.02]].map(([a, b]) => new THREE.Vector2(a, b)), n), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getX(i), P.getZ(i)), w = 1 + 0.06 * sin(a * 7 + k * 2); P.setXYZ(i, P.getX(i) * w, P.getY(i) * (1 + 0.5 * sin(a * 9 + k)), P.getZ(i) * w * 0.85); } g.computeVertexNormals(); put(p, swayed(coated(g, (x, y, z) => ['inner', 'linen', 0.75 * smooth(R * 0.86, R * 0.99, hypot(x, z / 0.85))]), 0.15), mixed, COAT); }
    for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.72 + 0.2 * dice(i); ball([sin(a) * r, 0.16 + 0.1 * dice(i + 2), cos(a) * r * 0.85], 0.02 + 0.022 * dice(i + 5), 'linen')(p); } });
};
RIGS.seamonk = blob(1.6, { stiff: 1, roots: 1, moves: SAGGING, girth: 0.6 }, { hips: { at: [0, 0, 0], to: [0, 0.3, 0], r: 0.4 }, chest: { at: [0, 0.45, 0], up: 'hips', to: [0, 0.8, 0], r: 0.4 }, head: { at: [0, 0.95, 0], up: 'chest', to: [0, 1.5, 0], r: 0.4 } });

// ---------------------------------------------------------------- the bones of all the starved, grown into one giant that pulls itself out of the ground
DRAW.bonegiant = (p) => {
  const B = m('skin', 'plain', 'dark'), rod = (a, b, r, j = 1.5) => { const A = V(...a), D = V(...b).sub(A), L = D.length(), q = (t) => A.clone().addScaledVector(D, t).toArray(); put(p, pipe([q(0), q(0.05), q(0.16), q(0.5), q(0.84), q(0.95), q(1)], [r * 0.7, r * j, r, r * 0.86, r, r * j, r * 0.7], { n: 18, seg: 10 }), B); void L; };
  const spine = [[0, 0.08, -0.16], [0, 0.35, -0.2], [0, 0.65, -0.16], [0, 0.95, -0.06], [0, 1.18, 0.06], [0, 1.3, 0.16]], c = curve(spine);
  tie(p, WHOLE, () => { for (let i = 0; i < 15; i++) { const q = c.getPoint(i / 14), r = lerp(0.085, 0.055, i / 14); put(p, new THREE.SphereGeometry(r, 12, 8).scale(1.1, 0.62, 1).translate(q.x, q.y, q.z), B); put(p, pipe([[q.x, q.y, q.z - r * 0.6], [q.x, q.y - 0.02, q.z - r * 2.1]], [0.026, 0.005], { n: 3, seg: 6 }), B); } });
  tie(p, 'chest', () => {
    for (let i = 0; i < 7; i++) { const t = 0.42 + i * 0.066, q = c.getPoint(t), w = 0.37 - 0.02 * abs(i - 2) ** 1.7 * (i > 2 ? 1.3 : 1), d = 0.37 - 0.014 * (i - 2) ** 2, low = i < 2; for (const s of SIDES) put(p, pipe([[s * 0.04, q.y, q.z], [s * w * 0.72, q.y + 0.03, q.z - 0.05], [s * w, q.y - 0.05, q.z + d * 0.42], [s * w * 0.78, q.y - 0.13, q.z + d * 0.9], ...(low ? [[s * w * 0.5, q.y - 0.16, q.z + d * 1.02]] : [[s * 0.04, q.y - 0.1, q.z + d * 1.06]])], [0.028, 0.03, 0.028, 0.024, low ? 0.006 : 0.022], { n: 26, seg: 8, flat: 0.75 }), B); }
    put(p, pipe([[0, 1.07, 0.42], [0, 0.9, 0.42], [0, 0.66, 0.34]], [0.045, 0.04, 0.02], { n: 10, seg: 8, flat: 0.5 }), B);
    for (const s of SIDES) { rod([s * 0.03, 1.1, 0.4], [s * 0.45, 1.19, 0.06], 0.03, 1.3); put(p, pipe([[s * 0.2, 1.1, -0.16], [s * 0.42, 1.16, -0.04], [s * 0.34, 0.82, -0.2]], [0.03, 0.06, 0.012], { n: 12, seg: 8, flat: 0.35 }), B); rod([s * 0.48, 1.14, 0.06], [s * 0.72, 0.68, -0.06], 0.046); rod([s * 0.735, 0.66, -0.06], [s * 0.7, 0.14, 0.42], 0.034); rod([s * 0.7, 0.64, -0.03], [s * 0.64, 0.13, 0.42], 0.026);
      for (let i = 0; i < 5; i++) { const th = i === 4, x = s * (0.67 + (th ? -0.1 : (i - 1.5) * 0.062)), e = [x + s * (th ? -0.07 : (i - 1.5) * 0.05), 0, th ? 0.62 : 0.86 - 0.04 * abs(i - 1)]; rod([s * 0.67, 0.12, 0.44], [x, 0.12, th ? 0.5 : 0.56], 0.02, 1.3); rod([x, 0.12, th ? 0.5 : 0.56], [(x + e[0]) / 2, 0.14, (0.56 + e[2]) / 2], 0.018, 1.4); rod([(x + e[0]) / 2, 0.14, (0.56 + e[2]) / 2], [e[0], 0.02, e[2]], 0.015, 1.3); } }
  });
  // the skull leans forward, its teeth apart
  const H = [0, 1.43, 0.34];
  skin(p, 'head', [lump(H[0], H[1] + 0.06, H[2] - 0.06, 0.2, 0.2, 0.235, 0.05), lump(0, H[1] - 0.05, H[2] + 0.1, 0.145, 0.12, 0.11, 0.05), bone([0.03, H[1] + 0.055, H[2] + 0.18], [0.14, H[1] + 0.05, H[2] + 0.13], 0.032, 0.03, 0.03), bone([0.15, H[1] - 0.05, H[2] + 0.12], [0.185, H[1] - 0.03, H[2] - 0.04], 0.028, 0.022, 0.03), hollow(lump(0.078, H[1] - 0.01, H[2] + 0.2, 0.062, 0.056, 0.08), 0.015), hollow(bone([0.0, H[1] - 0.06, H[2] + 0.22], [0.018, H[1] - 0.105, H[2] + 0.23], 0.012, 0.022), 0.012), hollow(lump(0.2, H[1] + 0.0, H[2] + 0.05, 0.05, 0.06, 0.07), 0.04)], [[-0.27, H[1] - 0.24, H[2] - 0.34], [0.27, H[1] + 0.3, H[2] + 0.28]], 0.0115, (x, y, z) => ['skin', 'dark', hypot(abs(x) - 0.078, y - H[1] + 0.01) < 0.052 && z > H[2] + 0.08 && z < H[2] + 0.175 ? 0.9 : 0.12 * smooth(0.3, 0.7, sin(x * 31) * sin(y * 27 + z * 13))]);
  skin(p, 'head', [bone([0.14, H[1] - 0.1, H[2] - 0.02], [0.13, H[1] - 0.24, H[2] + 0.03], 0.035, 0.035, 0.03), bone([0.13, H[1] - 0.25, H[2] + 0.04], [0.0, H[1] - 0.285, H[2] + 0.2], 0.035, 0.04, 0.03)], [[-0.24, H[1] - 0.38, H[2] - 0.14], [0.24, H[1] + 0.0, H[2] + 0.32]], 0.0125, () => ['skin', 'dark', 0.1]);
  tie(p, 'head', () => { for (const s of SIDES) ball([s * 0.078, H[1] - 0.012, H[2] + 0.125], 0.024, 'glow', GLOW)(p); for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 2, x = a * 0.1, z = H[2] + 0.2 - 0.07 * a * a; for (const [y, d] of [[H[1] - 0.135, -1], [H[1] - 0.235, 1]]) put(p, pipe([[x, y, z - (d > 0 ? 0.015 : 0)], [x, y + d * 0.05, z - (d > 0 ? 0.01 : 0)]], [0.0135, 0.009], { n: 3, seg: 6 }), plain('linen')); } });
  tie(p, 'hips', () => { for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.3 + 0.32 * dice(i); put(p, coated(chunk([sin(a) * r, 0.02, cos(a) * r * 0.8 - 0.1], [0.07 + 0.08 * dice(i + 1), 0.05 + 0.05 * dice(i + 2), 0.07 + 0.06 * dice(i + 3)], i + 500, { cuts: 7, box: 0 }), () => ['fur', 'dark', 0.3]), mixed, COAT); } });
};
RIGS.bonegiant = blob(1.6, { stiff: 1, moves: HEAVY.blob ? HEAVY : RAMMING, girth: 0.6 }, { hips: { at: [0, 0, -0.1], to: [0, 0.3, -0.15], r: 0.3 }, chest: { at: [0, 0.5, -0.14], up: 'hips', to: [0, 1.1, 0.02], r: 0.4 }, head: { at: [0, 1.3, 0.2], up: 'chest', to: [0, 1.5, 0.3], r: 0.25 } });

// ---------------------------------------------------------------- the thunder god's drums, that beat by themselves
DRAW.drums = (p) => {
  const drum = (at, R, L, dir) => { const z = V(...dir).normalize(), turn = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), z), to = (x, y, d) => V(x, y, d).applyQuaternion(turn).add(V(...at)).toArray(), lay = (g) => g.applyQuaternion(turn).translate(...at); put(p, lay(new THREE.LatheGeometry([[R * 0.9, -L], [R * 1.06, -L * 0.5], [R * 1.12, 0], [R * 1.06, L * 0.5], [R * 0.9, L]].map(([a, b]) => new THREE.Vector2(a, b)), fine() ? 40 : 20).rotateX(PI / 2)), m('wood', 'planks', 'wood')); for (const s of SIDES) { put(p, lay(new THREE.SphereGeometry(1, 30, 12).scale(R * 0.95, R * 0.95, L * 0.1).translate(0, 0, s * L)), plain('linen')); put(p, lay(new THREE.TorusGeometry(R * 0.95, R * 0.06, 8, fine() ? 40 : 20).translate(0, 0, s * L * 0.95)), plain('trim')); } const n = R > 0.2 ? 18 : 10; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; for (const s of SIDES) put(p, new THREE.SphereGeometry(R * 0.055, 7, 5).translate(...to(sin(a) * R * 1.01, cos(a) * R * 1.01, s * L * 0.78)), plain('metal')); }
    // three commas chasing each other, painted on the skin
    for (const s of SIDES) for (let i = 0; i < 3; i++) { const a0 = (i / 3) * TAU, E = [], h = L * 1.0 + R * 0.012; for (let k = 0; k <= 30; k++) { const t = (k / 30) * TAU; E.push(new THREE.Vector2(sin(a0) * R * 0.36 + cos(t) * R * 0.2, cos(a0) * R * 0.36 + sin(t) * R * 0.2)); } const tail = [], out = [], in_ = []; for (let k = 0; k <= 12; k++) { const u = k / 12, a = a0 + u * 1.75, r = R * (0.36 + 0.36 * u), w = R * 0.2 * (1 - u) ** 0.8; out.push(new THREE.Vector2(sin(a) * (r + w), cos(a) * (r + w))); in_.push(new THREE.Vector2(sin(a) * (r - w), cos(a) * (r - w))); } tail.push(...out, ...in_.reverse()); for (const q of [E, tail]) { const g = new THREE.ExtrudeGeometry(new THREE.Shape(q), { depth: R * 0.012, bevelEnabled: false }), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const d = hypot(P.getX(k), P.getY(k)) / (R * 0.95); P.setZ(k, P.getZ(k) + h + L * 0.1 * (Math.sqrt(max(0, 1 - d * d)) - 0)); } if (s < 0) g.rotateY(PI); g.computeVertexNormals(); put(p, lay(g), plain('accent')); } } };
  tie(p, WHOLE, () => {
    drum([0, 0.62, 0], 0.3, 0.2, [0, 0.05, 1]); put(p, new THREE.TorusGeometry(0.58, 0.022, 8, fine() ? 64 : 32, TAU).translate(0, 0.72, -0.16), plain('trim'));
    for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU, x = sin(a) * 0.58, y = 0.72 + cos(a) * 0.58; if (y < 0.3) continue; drum([x, y, -0.14], 0.115, 0.075, [x * 0.3, (y - 0.7) * 0.3, 1]); }
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + 0.4, r = 0.42 + 0.25 * dice(i), q = [sin(a) * r, 0.66 + cos(a) * r, 0.12 - 0.2 * dice(i + 2)], d = [sin(a), cos(a)], pts = [0, 1, 2, 3, 4].map((k) => [q[0] + d[0] * k * 0.06 + (k % 2 ? 0.035 : -0.035) * d[1], q[1] + d[1] * k * 0.06 - (k % 2 ? 0.035 : -0.035) * d[0], q[2]]); for (let k = 0; k < 4; k++) put(p, pipe([pts[k], pts[k + 1]], [0.012 - k * 0.002, 0.01 - k * 0.002], { n: 2, seg: 5 }), plain('glow'), GLOW); }
  });
};
RIGS.drums = blob(1.2, { air: FLOAT, moves: HANGING });

// ---------------------------------------------------------------- a soft lump of flesh with a sleepy face in its folds
DRAW.fleshlump = (p) => {
  const pink = (x, y, z) => ['skin', 'inner', 0.5 * smooth(0.25, 0.75, sin(x * 6 + 1) * sin(y * 7) * 0.5 + 0.5) + 0.25 * smooth(0.3, 0.05, y)], fold = (y, w, d, z = 0.3) => hollow(bone([0, y - d, z + 0.13], [w, y, z - 0.03], 0.014, 0.012), 0.03);
  skin(p, WHOLE, [lump(0, 0.84, 0, 0.33, 0.32, 0.27, 0.1), lump(0, 0.5, 0.02, 0.44, 0.34, 0.34, 0.12), lump(0, 0.27, 0.03, 0.47, 0.24, 0.37, 0.1), lump(0.2, 0.64, 0.17, 0.16, 0.13, 0.13, 0.06), lump(0, 0.36, 0.27, 0.26, 0.14, 0.14, 0.05), lump(0, 0.56, 0.27, 0.11, 0.09, 0.1, 0.05), bone([0, 0.92, 0.24], [0, 0.76, 0.3], 0.05, 0.085, 0.05), lump(0.13, 0.95, 0.19, 0.11, 0.06, 0.08, 0.05), bone([0.36, 0.55, 0.04], [0.52, 0.38, 0.14], 0.12, 0.085, 0.06), lump(0.54, 0.33, 0.17, 0.08, 0.08, 0.08, 0.04), bone([0.2, 0.2, 0.08], [0.23, 0.07, 0.14], 0.17, 0.13, 0.05), lump(0.24, 0.05, 0.22, 0.13, 0.06, 0.15, 0.04), hollow(bone([0.05, 0.865, 0.3], [0.19, 0.85, 0.235], 0.012, 0.012), 0.025), fold(0.66, 0.15, 0.03, 0.27), fold(0.44, 0.34, 0.07, 0.27), fold(0.2, 0.34, 0.05, 0.3)], [[-0.7, -0.02, -0.42], [0.7, 1.2, 0.52]], 0.0165, pink);
  tie(p, WHOLE, () => { for (const s of SIDES) put(p, pipe([[s * 0.055, 0.862, 0.292], [s * 0.12, 0.872, 0.277], [s * 0.185, 0.853, 0.228]], [0.004, 0.014, 0.004], { n: 10, seg: 6 }), plain('dark')); put(p, pipe([[-0.13, 0.655, 0.345], [0, 0.63, 0.385], [0.13, 0.655, 0.345]], [0.003, 0.014, 0.003], { n: 12, seg: 6 }), plain('dark')); });
};
RIGS.fleshlump = blob(1, { moves: SAGGING });

// ---------------------------------------------------------------- a child of the roots: a root with arms, legs and a face, and a sprig on its head
DRAW.rootling = (p) => {
  const ringed = (x, y, z) => ['skin', 'inner', 0.55 * smooth(0.55, 0.95, sin(y * 46 + sin(x * 9 + z * 7) * 1.2)) + 0.3 * smooth(0.3, 0.05, y)], limb = (pts, a, b) => tapered(pts, (t) => lerp(a, b, t ** 0.8), 10, 0.02);
  const whole = [lump(0, 0.62, 0.0, 0.215, 0.2, 0.19, 0.05), lump(0, 0.36, 0, 0.17, 0.2, 0.15, 0.08), lump(0.13, 0.56, 0.1, 0.06, 0.045, 0.05, 0.04), ...SIDES.flatMap((s) => [...limb([[s * 0.12, 0.43, 0], [s * 0.27, 0.37, 0.04], [s * 0.34, 0.25, 0.12], [s * 0.43, 0.19, 0.15]], 0.055, 0.008), ...limb([[s * 0.31, 0.29, 0.09], [s * 0.3, 0.2, 0.17], [s * 0.34, 0.14, 0.21]], 0.026, 0.005), ...limb([[s * 0.08, 0.24, 0], [s * 0.13, 0.12, 0.03], [s * 0.15, 0.03, 0.08], [s * 0.24, 0.015, 0.16]], 0.085, 0.01), ...limb([[s * 0.14, 0.07, 0.04], [s * 0.1, 0.02, 0.14], [s * 0.08, 0.012, 0.21]], 0.035, 0.006), ...limb([[s * 0.13, 0.09, 0.0], [s * 0.19, 0.025, -0.06], [s * 0.24, 0.01, -0.12]], 0.035, 0.006)]), hollow(lump(0.085, 0.64, 0.19, 0.04, 0.052, 0.05), 0.012), hollow(lump(0, 0.53, 0.19, 0.032, 0.022, 0.05), 0.012)];
  skin(p, WHOLE, whole, [[-0.5, -0.02, -0.24], [0.5, 0.88, 0.28]], 0.0125, ringed);
  tie(p, 'head', () => { for (const s of SIDES) { ball([s * 0.085, 0.64, 0.158], [0.038, 0.05, 0.02], 'dark')(p); ball([s * 0.078, 0.65, 0.178], 0.011, 'glow', GLOW)(p); } ball([0, 0.53, 0.158], [0.03, 0.02, 0.018], 'dark')(p); for (const [x, z, h] of [[0, 0, 0.3], [0.05, -0.03, 0.22], [-0.05, 0.02, 0.24]]) { put(p, swayed(pipe([[x * 0.5, 0.79, z * 0.5], [x, 0.9, z], [x * 2, 0.78 + h, z * 2 - 0.03]], [0.018, 0.012, 0.006], { n: 8, seg: 6 }), 0.1), plain('fur')); leafy(p, put, [[x * 2, 0.8 + h, z * 2 - 0.03]], { n: 12, r: 0.1, l: 0.13, w: 0.42, seed: h * 40, slots: ['fur', 'accent'], sway: 0.2 }); } });
};
RIGS.rootling = blob(0.9, { moves: FADING });

// ---------------------------------------------------------------- a chain that rears up like a snake
DRAW.chain = (p) => {
  const c = curve([[-0.42, 0.05, -0.32], [0.1, 0.05, -0.46], [0.46, 0.05, -0.12], [0.2, 0.05, 0.24], [-0.26, 0.06, 0.16], [-0.3, 0.16, -0.16], [0.02, 0.36, -0.22], [0.14, 0.64, -0.02], [0.0, 0.92, 0.06], [-0.04, 1.08, 0.2]]), n = 25, L = c.getLength() / n, rust = (x, y, z) => ['skin', 'fur', 0.75 * smooth(0.35, 0.8, 0.5 + 0.5 * sin(x * 23 + z * 17) * sin(y * 19 + x * 11))];
  tie(p, WHOLE, () => {
    for (let i = 0; i < n; i++) { const q = c.getPointAt((i + 0.5) / n), T = c.getTangentAt((i + 0.5) / n), up = V(0, 1, 0).addScaledVector(T, -T.y).normalize(), side = T.clone().cross(up), a = i % 2 ? 0.8 : -0.8, X = up.clone().multiplyScalar(cos(a)).addScaledVector(side, sin(a)), pts = Array.from({ length: 13 }, (_, k) => { const b = (k / 12) * TAU; return q.clone().addScaledVector(T, cos(b) * L * 0.72).addScaledVector(X, sin(b) * L * 0.44).toArray(); }); put(p, coated(pipe(pts, pts.map(() => 0.0185), { n: 26, seg: 8 }), rust), mixed, COAT); }
    const e = c.getPointAt(1), at = (x, y, z) => [e.x + x, e.y + y, e.z + z]; put(p, coated(pipe([at(0, 0, -0.03), at(0, 0.06, 0.06), at(0, 0.05, 0.2), at(0, -0.08, 0.27), at(0, -0.2, 0.2), at(0, -0.2, 0.08), at(0, -0.11, 0.05)], [0.02, 0.028, 0.03, 0.03, 0.026, 0.018, 0.002], { n: 30, seg: 9 }), rust), mixed, COAT); put(p, pipe([at(0, -0.16, 0.075), at(0, -0.15, 0.12)], [0.012, 0.001], { n: 3, seg: 6 }), plain('skin'));
  });
};
RIGS.chain = blob(1.1, { moves: RAMMING });

// ---------------------------------------------------------------- a rope that rears up, its end frayed
DRAW.rope = (p) => {
  const pts = [[-0.42, 0.04, -0.32], [0.1, 0.04, -0.46], [0.46, 0.04, -0.12], [0.2, 0.05, 0.24], [-0.26, 0.06, 0.16], [-0.3, 0.14, -0.16], [0.02, 0.34, -0.22], [0.14, 0.64, -0.02], [0.0, 0.92, 0.06], [-0.04, 1.06, 0.24], [0.0, 1.0, 0.42]], c = curve(pts), n = fine() ? 190 : 70;
  tie(p, WHOLE, () => {
    for (let k = 0; k < 3; k++) { const q = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, P = c.getPointAt(t), T = c.getTangentAt(t), U = V(0.31, 0.9, 0.3).addScaledVector(T, -T.dot(V(0.31, 0.9, 0.3))).normalize(), S = T.clone().cross(U), a = t * 62 + (k * TAU) / 3; return P.addScaledVector(U, cos(a) * 0.021).addScaledVector(S, sin(a) * 0.021).toArray(); }); put(p, coated(pipe(q, q.map(() => 0.0235), { n: n * 2, seg: 7 }), () => ['skin', 'fur', 0.12 + k * 0.16]), mixed, COAT); }
    const e = c.getPointAt(1); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.012 + 0.03 * dice(i); put(p, pipe([[e.x, e.y, e.z - 0.02], [e.x + sin(a) * r, e.y + cos(a) * r - 0.01, e.z + 0.06], [e.x + sin(a) * r * 3, e.y + cos(a) * r * 2.6 - 0.05, e.z + 0.12 + 0.03 * dice(i + 3)]], [0.011, 0.009, 0.002], { n: 6, seg: 5 }), plain('fur')); }
  });
};
RIGS.rope = blob(1.1, { moves: RAMMING });

// ---------------------------------------------------------------- a broom that flies by itself
DRAW.broom = (p) => tie(p, WHOLE, () => {
  put(p, pipe([[0, 0.5, 0.72], [0.01, 0.52, 0.3], [0, 0.5, -0.3]], [0.022, 0.024, 0.026], { n: 16, seg: 9 }), m('wood', 'plain'));
  for (let i = 0; i < 64; i++) { const a = i * 2.4, r = 0.05 * Math.sqrt(dice(i)) + 0.01, x = sin(a), y = cos(a), l = 0.5 + 0.1 * dice(i + 7); put(p, pipe([[x * r * 0.7, 0.5 + y * r * 0.7, -0.24], [x * r * 1.2, 0.5 + y * r * 1.2, -0.36], [x * r * 2.5, 0.5 + y * r * 2.5, -0.3 - l * 0.6], [x * r * 2.1, 0.5 + y * r * 2.1 - 0.02, -0.3 - l]], [0.011, 0.012, 0.012, 0.003], { n: 7, seg: 5 }), plain(i % 3 ? 'skin' : 'fur')); }
  for (const z of [-0.34, -0.38, -0.44]) put(p, new THREE.TorusGeometry(z < -0.4 ? 0.078 : 0.064, 0.012, 7, 22).translate(0, 0.5, z), plain('accent'));
});
RIGS.broom = blob(0.9, { air: FLOAT, stiff: 1, moves: RAMMING });

// ---------------------------------------------------------------- a great hand of force
DRAW.hand = (p) => {
  const fingers = [[-0.27, 0.86, 0.3, 0.085], [-0.095, 0.93, 0.36, 0.088], [0.085, 0.91, 0.34, 0.085], [0.255, 0.82, 0.26, 0.074]], list = [lump(0, 0.6, 0, 0.34, 0.33, 0.13, 0.08), bone([0, 0.4, 0], [0, 0.1, -0.03], 0.2, 0.16, 0.12), lump(-0.24, 0.5, 0.08, 0.14, 0.2, 0.1, 0.07)];
  for (const [x, y, l, r] of fingers) { const a = [x, y - 0.1, 0.0], b = [x * 1.14, y + l * 0.42, 0.045], c = [x * 1.22, y + l * 0.78, 0.13], d = [x * 1.24, y + l, 0.24]; list.push(bone(a, b, r, r * 0.92, 0.04), bone(b, c, r * 0.92, r * 0.82, 0.02), bone(c, d, r * 0.82, r * 0.62, 0.02)); }
  list.push(bone([-0.26, 0.5, 0.06], [-0.48, 0.66, 0.16], 0.105, 0.09, 0.05), bone([-0.48, 0.66, 0.16], [-0.56, 0.86, 0.24], 0.088, 0.064, 0.02));
  skin(p, WHOLE, list.map(one), [[-0.72, -0.08, -0.26], [0.48, 1.4, 0.42]], 0.0155, (x, y) => ['skin', 'inner', 0.9 * smooth(0.42, 0.02, y) + 0.25 * smooth(0.75, 1.3, y)]);
};
RIGS.hand = blob(1.3, { air: FLOAT, moves: RAMMING });

// ---------------------------------------------------------------- a fly as big as a dog
DRAW.fly = (p) => {
  const hair = (x, y, z) => ['fur', 'dark', 0.5 * smooth(0.4, 0.8, 0.5 + 0.5 * sin(x * 31 + 1.6))], B = (z) => abs(sin((z + 0.1) * 15));
  skin(p, 'hips', [lump(0, 0.56, 0.02, 0.17, 0.155, 0.19, 0.04)], [[-0.24, 0.36, -0.24], [0.24, 0.78, 0.28]], 0.0145, hair, 0); skin(p, 'hips', [lump(0, 0.55, 0.27, 0.13, 0.12, 0.09, 0.03), bone([0, 0.5, 0.3], [0, 0.41, 0.37], 0.05, 0.035, 0.04)], [[-0.2, 0.34, 0.14], [0.2, 0.72, 0.46]], 0.0125, () => ['dark', 'fur', 0.3]);
  skin(p, 'belly', [lump(0, 0.53, -0.3, 0.18, 0.165, 0.27, 0.05), bone([0, 0.5, -0.5], [0, 0.44, -0.6], 0.08, 0.03, 0.05)], [[-0.26, 0.3, -0.68], [0.26, 0.76, 0.0]], 0.0145, (x, y, z) => ['skin', 'dark', B(z) < 0.3 ? 0.8 : 0.1 + 0.5 * smooth(0.06, 0, abs(x))]);
  tie(p, 'hips', () => { for (const s of SIDES) { put(p, new THREE.SphereGeometry(1, 22, 16).scale(0.07, 0.1, 0.08).rotateY(s * 0.5).translate(s * 0.105, 0.58, 0.3), plain('glow')); put(p, pipe([[s * 0.03, 0.62, 0.35], [s * 0.05, 0.6, 0.41], [s * 0.06, 0.56, 0.43]], [0.012, 0.01, 0.003], { n: 6, seg: 6 }), plain('dark')); } });
  tie(p, 'jaw', () => { put(p, pipe([[0, 0.42, 0.36], [0, 0.34, 0.39], [0, 0.28, 0.4]], [0.026, 0.022, 0.03], { n: 7, seg: 8 }), plain('dark')); ball([0, 0.27, 0.405], [0.045, 0.02, 0.035], 'dark')(p); });
  legs(p, { r: 0.7, skip: [3], cols: ['dark', 'fur', 0.3], spiny: 5 }); veined(p, [0.09, 0.66, 0.04], [0.5, 0.86, -0.66], 0.34, {});
};
RIGS.fly = () => { const [a, b, J, x] = RIGS.beetle(); return [a, b, J, { ...x, air: RIGS.moth()[3].air }]; };

// ---------------------------------------------------------------- a dog: the wolf's bones under a short coat, hanging ears and a tail it carries high
SKULLS.dog = { ...SKULLS.wolf, ears: undefined, pale: (x, y, z) => max(0.9 * smooth(0.02, -0.07, y) * smooth(0.3, 0.55, z), 0.8 * smooth(0.05, 0.02, x) * smooth(0.3, 0.5, z)), dim: () => 0, leaves: [{ thick: 0.02, nu: 16, nv: 12, slot2: 'fur', tone: () => 0.75, at: (u, v0) => { const v = max(0, v0), w = 0.15 * (1 - 0.45 * v ** 3) * (v > 0.85 ? Math.sqrt(max(0, 1 - ((v - 0.85) / 0.16) ** 2)) : 1), z = 0.12 + (0.5 - u) * 2 * w * 0.85 + 0.06 * v; return [0.17 + 0.17 * sin(min(1, v * 2.2) * PI * 0.5) + 0.02 * sin(u * PI) - 0.03 * v * v, 0.27 + 0.05 * sin(min(1, v * 2.5) * PI) - 0.42 * v ** 1.3, z]; } }] };
QUADS.dog = { ...QUADS.wolf, skull: 'dog', headL: 0.33, neckR: 0.115, hairline: undefined, paint: (x, y, z, leg) => { const back = smooth(0.62, 0.78, y) * smooth(0.34, 0.2, z), belly = smooth(0.5, 0.4, y) * (1 - leg) * smooth(0.12, 0.05, abs(x)); return back > 0.05 ? ['skin', 'fur', 0.85 * back] : ['skin', 'inner', max(0.55 * belly, 0.6 * leg * smooth(0.16, 0.05, y), 0.5 * smooth(0.28, 0.36, z) * smooth(0.66, 0.5, y))]; }, fur: (x, y, z, hx, hy, hz) => (hz > 0.05 ? 0.005 : y < 0.12 ? 0 : 0.011), tail: { pts: [[0, 0.7, -0.38], [0, 0.72, -0.47], [0, 0.82, -0.56], [0, 0.95, -0.58], [0, 1.03, -0.52]], r: [0.032, 0.03, 0.026, 0.02, 0.006] } };
DRAW.dog = (p) => { quad(p, QUADS.dog); };

// ---------------------------------------------------------------- the long dragon of the rivers and the clouds: a snake's body, a deer's horns, a lion's mane, an eagle's claws
const LONGWAY = [[-0.15, 0.12, -1.25], [0.5, 0.12, -1.05], [0.72, 0.13, -0.45], [0.25, 0.17, -0.02], [-0.42, 0.26, -0.1], [-0.68, 0.46, -0.55], [-0.2, 0.72, -0.85], [0.32, 0.95, -0.55], [0.22, 1.2, -0.08], [0.02, 1.48, 0.12], [0, 1.66, 0.36]], LONGR = [0.01, 0.06, 0.1, 0.125, 0.14, 0.15, 0.155, 0.15, 0.14, 0.125, 0.11];
RIGS.longdragon = () => { const c = curve(LONGWAY), n = 20, J = {}, spine = []; for (let i = 0; i <= n; i++) { const k = 's' + i; spine.push(k); J[k] = { at: c.getPoint(i / n).toArray(), up: i ? 's' + (i - 1) : null }; } J.head = { at: [0, 1.66, 0.36], up: 's' + n }; J.jaw = { at: [0, 1.62, 0.42], up: 'head' }; J.gullet = { at: [0, 1.62, 0.42], up: 'head' }; return ['coil', 1.5, J, { spine, path: LONGWAY, gape: 0.5, girth: 0.15, middle: 0.5 }]; };
DRAW.longdragon = (p) => {
  const { rig } = p, n = rig.spine.length - 1, c = curve(rig.path), T = [], rows = fine() ? 170 : 70, seg = fine() ? 26 : 12, on = (t) => { const k = max(0, min(0.9999, t)) * n, a = Math.floor(k); return [[rig.id[rig.spine[a]], 1 - (k - a)], [rig.id[rig.spine[a + 1]], k - a]]; };
  const down = (t) => { const X = c.getTangent(t), L = V(0, -1, 0).lerp(V(0, 0, 1), smooth(0.78, 0.92, t)); return L.addScaledVector(X, -L.dot(X)).normalize(); }, thick = (t) => { const k = t * (LONGR.length - 1), a = min(LONGR.length - 2, Math.floor(k)); return lerp(LONGR[a], LONGR[a + 1], k - a); };
  const base = p.d.position.length / 3;
  tie(p, (P, i) => on(T[i - base]), () => { const g = pipe(rig.path, LONGR, { n: rows, seg, front: [0, -1, 0] }), U = g.attributes.uv; for (let i = 0; i < U.count; i++) T.push(U.getY(i)); coated(g, (x, y, z, i) => { const t = T[i], q = c.getPoint(t), d = V(x - q.x, y - q.y, z - q.z).normalize(), b = d.dot(down(t)); return b > 0.5 ? ['inner', 'fur', 0.5 * smooth(0.55, 0.95, sin(t * 300))] : ['skin', 'fur', 0.7 * smooth(-0.35, -0.9, b) + 0.2 * smooth(0.2, 0.9, sin(t * 210) * sin(Math.atan2(d.x, d.z) * 8 + t * 105))]; }); put(p, g, mixed, COAT); });
  // the mane along its back, thickest behind the head, and a brush at the tail
  for (let i = 0; i < 46; i++) { const t = 0.02 + (i / 45) * 0.97, q = c.getPoint(t), up = down(t).negate(), X = c.getTangent(t), L = lerp(0.12, 0.2, smooth(0.6, 1, t)) + 0.16 * smooth(0.08, 0.0, t), r = thick(t); tie(p, () => on(t), () => { for (const e of t > 0.8 || t < 0.08 ? [-1, 0, 1] : [0]) { const S = X.clone().cross(up), a = q.clone().addScaledVector(up, r * 0.8).addScaledVector(S, e * r * 0.6), b = a.clone().addScaledVector(up, L * 0.55).addScaledVector(S, e * 0.03).addScaledVector(X, -L * 0.35), d = a.clone().addScaledVector(up, L * 0.6).addScaledVector(X, -L * 1.25).addScaledVector(S, e * 0.05); put(p, swayed(pipe([a.toArray(), b.toArray(), d.toArray()], [0.035, 0.03, 0.001], { n: 8, seg: 6, flat: 0.6 }), 0.12), m('accent', 'strands', 'accent'), { kind: 7 }); } }); }
  // four short legs with an eagle's claws
  for (const t of [0.36, 0.7]) for (const s of SIDES) { const q = c.getPoint(t), X = c.getTangent(t), D = V(0, -1, 0).addScaledVector(X, X.y).normalize(), S = X.clone().cross(D).multiplyScalar(s), r = thick(t), A = q.clone().addScaledVector(S, r * 0.7), K1 = A.clone().addScaledVector(S, 0.17).addScaledVector(D, t < 0.5 ? -0.1 : 0.04).addScaledVector(X, -0.1), W = K1.clone().addScaledVector(S, 0.05).addScaledVector(D, 0.16).addScaledVector(X, 0.12); W.y = max(0.05, W.y); tie(p, () => on(t), () => { put(p, coated(pipe([A.toArray(), A.clone().lerp(K1, 0.5).toArray(), K1.toArray(), W.toArray()], [0.075, 0.07, 0.045, 0.035], { n: 16, seg: 10 }), () => ['skin', 'fur', 0.3]), mixed, COAT); for (let i = 0; i < 4; i++) { const a = i === 3 ? PI : (i - 1) * 0.6, d = X.clone().multiplyScalar(cos(a)).addScaledVector(S, sin(a)), e = W.clone().addScaledVector(d, 0.08); put(p, pipe([W.toArray(), W.clone().addScaledVector(d, 0.05).add(V(0, 0.015, 0)).toArray(), e.toArray()], [0.024, 0.022, 0.017], { n: 6, seg: 7 }), plain('skin')); const f = e.clone().addScaledVector(d, 0.05); f.y = max(0.005, f.y - 0.045); put(p, pipe([e.toArray(), e.clone().addScaledVector(d, 0.035).toArray(), f.toArray()], [0.017, 0.013, 0.001], { n: 6, seg: 6 }), plain('horn')); } put(p, swayed(pipe([K1.toArray(), K1.clone().addScaledVector(X, -0.1).addScaledVector(D, -0.05).toArray(), K1.clone().addScaledVector(X, -0.22).addScaledVector(D, -0.03).toArray()], [0.03, 0.026, 0.001], { n: 8, seg: 6 }), 0.1), m('accent', 'strands', 'accent'), { kind: 7 }); }); }
  const HEAD = [0, 1.7, 0.36];
  secondHead({ h: 1, len: 0.3, chest: 0.2, waist: 0.2, hip: 0.2, leg: 0.02, stance: 0.1, form: 'headonly', skull: 'longwyrm', headL: 0.5, headAt: HEAD, headRot: [0.2, 0, 0], neckR: 0.1, dimSlot: 'fur', paint: () => ['skin', 'fur', 0.2] }, new THREE.Matrix4(), (P, id) => [[id.head, 1]])(p);
  tie(p, 'head', () => {
    for (const s of SIDES) { const h = (pts, r) => put(p, pipe(pts.map(([x, y, z]) => [s * x, HEAD[1] + y, HEAD[2] + z]), r, { n: 16, seg: 8 }), m('horn', 'ridges', 'horn')); h([[0.07, 0.13, 0.06], [0.12, 0.28, -0.04], [0.17, 0.42, -0.2], [0.16, 0.56, -0.28]], [0.028, 0.024, 0.018, 0.002]); h([[0.125, 0.3, -0.05], [0.16, 0.4, 0.03], [0.16, 0.47, 0.05]], [0.018, 0.013, 0.002]); h([[0.165, 0.41, -0.18], [0.23, 0.48, -0.2], [0.26, 0.55, -0.18]], [0.016, 0.012, 0.002]);
      put(p, swayed(pipe([[s * 0.05, HEAD[1] - 0.06, HEAD[2] + 0.44], [s * 0.18, HEAD[1] - 0.02, HEAD[2] + 0.5], [s * 0.3, HEAD[1] - 0.12, HEAD[2] + 0.38], [s * 0.34, HEAD[1] - 0.3, HEAD[2] + 0.36], [s * 0.42, HEAD[1] - 0.4, HEAD[2] + 0.28]], [0.014, 0.013, 0.01, 0.007, 0.001], { n: 28, seg: 6 }), 0.14), plain('accent'), { kind: 7 });
      for (let i = 0; i < 9; i++) { const a = i / 8, y = lerp(0.12, -0.14, a), l = 0.2 + 0.1 * dice(i); put(p, swayed(pipe([[s * 0.1, HEAD[1] + y, HEAD[2] + 0.06], [s * (0.18 + 0.03 * dice(i)), HEAD[1] + y + 0.02, HEAD[2] - 0.06], [s * (0.17 + 0.1 * a), HEAD[1] + y - 0.1 * a, HEAD[2] - 0.06 - l]], [0.035, 0.032, 0.001], { n: 9, seg: 6, flat: 0.6 }), 0.1), m('accent', 'strands', 'accent'), { kind: 7 }); } }
    for (let i = 0; i < 5; i++) put(p, swayed(pipe([[(i - 2) * 0.022, HEAD[1] - 0.17, HEAD[2] + 0.24], [(i - 2) * 0.03, HEAD[1] - 0.25, HEAD[2] + 0.24], [(i - 2) * 0.02, HEAD[1] - 0.36 - 0.04 * dice(i), HEAD[2] + 0.18]], [0.02, 0.02, 0.001], { n: 8, seg: 6 }), 0.1), m('accent', 'strands', 'accent'), { kind: 7 });
  });
};
/** nothing but a knob inside the head: a neck that is already there carries it */
FORMS.headonly = { trunk: [[0.3, 1.64, 0.34, 1.58, 0.05], [0.36, 1.66, 0.38, 1.6, 0.05]].map((r) => [...r, 0, 0]), neck: [[0.3, 1.66, 0.34, 1.58, 0.06], [0.4, 1.7, 0.42, 1.62, 0.07]], more: [], limbs: { fore: [], hind: [] }, toes: 0.05 };
SKULLS.longwyrm = { ...SKULLS.dragon, horns: [] };

// ---------------------------------------------------------------- a centipede: a plate and a pair of legs, and again, and again
const LEGWAY = [[0.34, 0.09, -1.3], [0.12, 0.1, -1.0], [-0.24, 0.11, -0.66], [-0.14, 0.11, -0.28], [0.16, 0.13, 0.02], [0.12, 0.2, 0.32], [0, 0.42, 0.5]];
RIGS.centipede = () => { const c = curve(LEGWAY), n = 18, J = {}, spine = []; for (let i = 0; i <= n; i++) { const k = 's' + i; spine.push(k); J[k] = { at: c.getPoint(i / n).toArray(), up: i ? 's' + (i - 1) : null }; } J.head = { at: [0, 0.42, 0.5], up: 's' + n }; J.jaw = { at: [0, 0.42, 0.54], up: 'head' }; J.gullet = { at: [0, 0.42, 0.54], up: 'head' }; return ['coil', 0.6, J, { spine, path: LEGWAY, gape: 0.4, girth: 0.12, middle: 0.2 }]; };
DRAW.centipede = (p) => {
  const c = curve(LEGWAY), n = 18, { rig } = p, shell = (x, y, z) => ['skin', 'dark', 0.1], at = (i) => c.getPointAt(min(1, max(0, i / n)));
  for (let i = 0; i <= n; i++) {
    const t = i / n, q = at(i), T = c.getTangentAt(min(0.999, t)), S = V(0, 1, 0).cross(T).normalize(), U = T.clone().cross(S).normalize(), w = 0.118 * (0.62 + 0.38 * smooth(0, 0.3, t)) * (t > 0.94 ? 0.9 : 1), M = new THREE.Matrix4().makeBasis(S, U, T).setPosition(q), bone1 = rig.spine[i], g = new THREE.SphereGeometry(1, fine() ? 20 : 10, fine() ? 14 : 7).scale(w, 0.062, 0.062);
    tie(p, bone1, () => {
      put(p, coated(g.applyMatrix4(M), (x, y, z) => { const h = V(x, y, z).sub(q).dot(U); return h < -0.012 ? ['inner', 'dark', 0.15] : ['skin', 'fur', 0.8 * smooth(0.02, 0.05, abs(V(x, y, z).sub(q).dot(T)))]; }), mixed, COAT);
      for (const s of SIDES) { const o = (a, b, d) => q.clone().addScaledVector(S, s * a).addScaledVector(U, b).addScaledVector(T, d), up = smooth(0.14, 0.34, q.y), back = lerp(-0.1, 0.05, t), last = i === 0; if (last) { put(p, pipe([o(0.03, 0, -0.03), o(0.09, 0.03, -0.17), o(0.15, 0.0, -0.32)].map((v) => v.toArray()), [0.02, 0.015, 0.002], { n: 9, seg: 7 }), plain('accent')); continue; } const foot = o(w + 0.2, 0, back + 0.03 * sin(i * 1.9)); foot.y = lerp(0.005, q.y - 0.14, up); put(p, pipe([o(w * 0.8, -0.015, 0).toArray(), o(w + 0.08, 0.05, back * 0.35).toArray(), o(w + 0.16, 0.0, back * 0.8).toArray(), foot.toArray()], [0.021, 0.018, 0.012, 0.002], { n: fine() ? 12 : 6, seg: fine() ? 7 : 5 }), plain('accent')); }
    });
  }
  const H = [0, 0.47, 0.57];
  skin(p, 'head', [lump(H[0], H[1], H[2], 0.105, 0.06, 0.1, 0.03), bone([0.04, H[1] + 0.04, H[2] + 0.02], [0.07, H[1] + 0.03, H[2] + 0.07], 0.03, 0.02, 0.02)], [[-0.17, H[1] - 0.12, H[2] - 0.16], [0.17, H[1] + 0.12, H[2] + 0.17]], 0.0105, () => ['accent', 'skin', 0.35]);
  tie(p, 'head', () => { for (const s of SIDES) { ball([s * 0.075, H[1] + 0.035, H[2] + 0.06], [0.02, 0.018, 0.02], 'glow')(p); put(p, pipe([[s * 0.05, H[1] + 0.02, H[2] + 0.09], [s * 0.17, H[1] + 0.16, H[2] + 0.24], [s * 0.34, H[1] + 0.1, H[2] + 0.42], [s * 0.46, H[1] - 0.04, H[2] + 0.46]], [0.014, 0.012, 0.009, 0.001], { n: 20, seg: 6 }), plain('accent')); } });
  tie(p, 'jaw', () => { for (const s of SIDES) put(p, pipe([[s * 0.07, H[1] - 0.05, H[2] + 0.01], [s * 0.15, H[1] - 0.07, H[2] + 0.09], [s * 0.11, H[1] - 0.08, H[2] + 0.18], [s * 0.02, H[1] - 0.085, H[2] + 0.2]], [0.035, 0.032, 0.022, 0.001], { n: 14, seg: 8 }), plain('dark')); });
};

// ---------------------------------------------------------------- a ray that flies: one broad wing, a whip of a tail
DRAW.ray = (p) => {
  const edge = (u) => 0.02 + 0.98 * (1 - abs(u)) ** 0.62, w = 0.86, top = (u, v, s) => { const a = (u - 0.5) * 2, x = a * w, chord = 0.52 * edge(a) + 0.02, z0 = 0.3 - 0.42 * abs(a) ** 1.5, z = z0 - v * chord * 1.55, r = smooth(0, 0.18, v) * smooth(1, 0.55, v), thick = 0.115 * (1 - abs(a)) ** 1.5 * r; return [x, 0.55 + 0.24 * abs(a) ** 1.6 - 0.05 * sin(v * PI) * abs(a) + s * thick, z]; };
  for (const s of SIDES) { const q = new THREE.PlaneGeometry(1, 1, fine() ? 56 : 22, fine() ? 22 : 10), P = q.attributes.position, U = q.attributes.uv, I = q.index.array; for (let i = 0; i < P.count; i++) { const e = top(U.getX(i), U.getY(i), s); P.setXYZ(i, ...e); } if (s > 0) for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } q.computeVertexNormals(); const N = q.attributes.normal, mid0 = Math.floor(P.count / 2); if (N.getY(mid0) * s < 0) for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); tie(p, WHOLE, () => put(p, swayed(coated(q, (x, y, z, i) => { const a = abs(U.getX(i) - 0.5) * 2, v = U.getY(i); return s < 0 ? ['inner', 'skin', 0.5 * smooth(0.6, 1, a)] : ['skin', 'accent', max(0.9 * smooth(0.04, 0.015, abs(hypot((a - 0.42) * 1.6, v - 0.45) - 0.14)), 0.8 * smooth(0.93, 1, v), 0.6 * smooth(0.02, 0.0, abs(v - 0.5) - 0.01) * smooth(0.9, 0.5, a) * smooth(0.5, 0.62, a))]; }), 0.1), mixed, { kind: 7 })); }
  tie(p, WHOLE, () => { put(p, pipe([[0, 0.56, -0.42], [0.02, 0.57, -0.8], [0.0, 0.64, -1.15], [-0.04, 0.66, -1.45]], [0.045, 0.026, 0.014, 0.001], { n: 26, seg: 8 }), plain('skin')); for (const s of SIDES) { put(p, pipe([[s * 0.1, 0.55, 0.24], [s * 0.12, 0.54, 0.38], [s * 0.07, 0.52, 0.46]], [0.04, 0.032, 0.008], { n: 10, seg: 8 }), plain('skin')); ball([s * 0.15, 0.615, 0.2], 0.03, 'dark')(p); ball([s * 0.158, 0.628, 0.215], 0.01, 'glow', GLOW)(p); } });
};
RIGS.ray = blob(0.9, { air: { high: 0.5, bob: 0.1 }, moves: HANGING });

// ---------------------------------------------------------------- a carpet that flies, its edges rippling
DRAW.carpet = (p) => {
  const W = 0.46, L = 0.78, at = (u, v) => V((u - 0.5) * 2 * W, 0.5 + 0.045 * sin(v * 9 + u * 1.5) + 0.02 * sin(u * 7) + 0.1 * (v - 0.5) ** 4 * 16 * 0.4, (v - 0.5) * 2 * L);
  const q = new THREE.PlaneGeometry(1, 1, 64, 96);
  for (const s of SIDES) { const g = q.clone(), P = g.attributes.position, U = g.attributes.uv, I = g.index.array; for (let i = 0; i < P.count; i++) { const e = at(U.getX(i), U.getY(i)); P.setXYZ(i, e.x, e.y + s * 0.007, e.z); } if (s > 0) for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.computeVertexNormals(); if (g.attributes.normal.getY(3000) * s < 0) { const N = g.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); }
    tie(p, WHOLE, () => put(p, swayed(coated(g, (x, y, z, i) => { const u = abs(U.getX(i) - 0.5) * 2, v = abs(U.getY(i) - 0.5) * 2, b = max(u * W, W - (1 - v) * L), e = W - b; if (e < 0.03) return ['inner', 'inner', 0]; if (e < 0.05) return ['dark', 'dark', 0]; if (e < 0.11) return [sin(U.getY(i) * 92) * sin(U.getX(i) * 54) > 0 ? 'accent' : 'dark', 'inner', 0]; if (e < 0.13) return ['inner', 'inner', 0]; const d = abs(x) / 0.3 + abs(z) / 0.5; return d < 0.28 ? ['inner', 'inner', 0] : d < 0.5 ? ['accent', 'accent', 0] : d < 0.62 ? ['inner', 'inner', 0] : d < 0.95 ? ['dark', 'dark', 0] : ['skin', 'skin', 0]; }), 0.12), mixed, { kind: 7 })); }
  tie(p, WHOLE, () => { for (const s of SIDES) for (let i = 0; i < 25; i++) { const e = at(i / 24, s > 0 ? 1 : 0); put(p, swayed(pipe([e.toArray(), [e.x, e.y - 0.015, e.z + s * 0.05], [e.x + 0.006 * sin(i), e.y - 0.05, e.z + s * 0.09]], [0.007, 0.009, 0.004], { n: 4, seg: 5 }), 0.2), plain('inner'), { kind: 7 }); } });
};
RIGS.carpet = blob(0.7, { air: FLOAT, moves: HANGING });

// ---------------------------------------------------------------- a village guardian: a post with a fierce face cut into it
DRAW.totem = (p) => {
  const grain = (x, y, z) => ['skin', 'fur', 0.45 * smooth(0.35, 0.9, sin(Math.atan2(x, z) * 17 + sin(y * 5) * 1.5)) + 0.5 * smooth(0.4, 0.05, y)], F = (x, y) => 0.2 * Math.sqrt(max(0, 1 - (x / 0.22) ** 2));
  skin(p, WHOLE, [bone([0, 0.05, 0], [0, 1.5, 0], 0.2, 0.215, 0.04), lump(0, 0.03, 0, 0.27, 0.07, 0.25, 0.05), bone([0, 1.36, 0.17], [0, 1.1, 0.26], 0.05, 0.1, 0.04), lump(0.09, 1.1, 0.22, 0.05, 0.045, 0.05, 0.03), bone([0.02, 1.43, 0.2], [0.19, 1.5, 0.12], 0.045, 0.04, 0.03), lump(0.14, 1.08, 0.13, 0.08, 0.08, 0.08, 0.05), bone([0.02, 0.93, 0.21], [0.15, 0.95, 0.15], 0.032, 0.03, 0.02), bone([0.02, 0.8, 0.215], [0.15, 0.82, 0.15], 0.035, 0.03, 0.02), bone([0.21, 1.2, 0], [0.25, 1.36, 0], 0.045, 0.05, 0.03), ...[0.62, 0.5, 0.38, 0.26].map((y) => hollow(bone([-0.05, y, 0.205], [0.05, y, 0.205], 0.012, 0.012), 0.012))], [[-0.34, -0.04, -0.3], [0.34, 1.74, 0.42]], 0.0155, grain);
  tie(p, WHOLE, () => {
    for (const s of SIDES) { ball([s * 0.1, 1.33, 0.165], [0.068, 0.062, 0.05], 'linen')(p); ball([s * 0.095, 1.325, 0.206], [0.03, 0.032, 0.016], 'dark')(p); put(p, pipe([[s * 0.02, 1.41, 0.235], [s * 0.1, 1.46, 0.215], [s * 0.2, 1.53, 0.12]], [0.014, 0.026, 0.006], { n: 10, seg: 7 }), plain('dark')); put(p, pipe([[s * 0.11, 0.9, 0.2], [s * 0.115, 0.99, 0.225]], [0.024, 0.003], { n: 4, seg: 7 }), plain('linen')); }
    for (let i = -3; i <= 3; i++) put(p, coated(chunk([i * 0.036, 0.872, F(i * 0.036) + 0.012], [0.0165, 0.034, 0.02], i + 70, { cuts: 0, rough: 0 }), () => ['linen', 'fur', 0.1]), mixed, COAT);
    put(p, new THREE.LatheGeometry([[0.235, 0], [0.262, 0.035], [0.25, 0.085], [0.205, 0.1], [0.2, 0.2], [0.15, 0.27], [0, 0.285]].map(([a, b]) => new THREE.Vector2(a, b)), fine() ? 36 : 18).translate(0, 1.52, 0), m('fur', 'plain'));
    put(p, new THREE.TorusGeometry(0.205, 0.014, 7, 30).rotateX(PI / 2).translate(0, 1.64, 0), plain('accent'));
    for (let i = 0; i < 9; i++) { const x = (i - 4) * 0.03; put(p, swayed(pipe([[x, 0.77, F(x) + 0.03], [x * 1.1, 0.68, F(x) + 0.05], [x * 0.7, 0.56 + 0.1 * abs(x) * 8, F(x) + 0.03]], [0.018, 0.016, 0.002], { n: 7, seg: 6 }), 0.05), m('fur', 'strands', 'fur')); }
  });
};
RIGS.totem = blob(1.8, { stiff: 1, moves: RAMMING, girth: 0.5 }, { hips: { at: [0, 0, 0], to: [0, 0.5, 0], r: 0.3 }, chest: { at: [0, 0.6, 0], up: 'hips', to: [0, 1, 0], r: 0.3 }, head: { at: [0, 1.0, 0], up: 'chest', to: [0, 1.5, 0], r: 0.3 } });

// ---------------------------------------------------------------- a hyena: the wolf's outline, high in the shoulder and low behind, a mane along its back
const sunk = (z) => 1 - 0.17 * smooth(0.32, -0.42, z), squat = (rows, y, z) => rows.map((r) => { const q = [...r]; for (const [a, b] of y.map((i, k) => [i, z[k]])) q[a] *= sunk(r[b]); return q; });
FORMS.hyena = { ...FORMS.wolf, trunk: squat(FORMS.wolf.trunk, [1, 3], [0, 2]), hind: FORMS.wolf.hind.map(([a, y, b, z, ...r]) => [a, y * (1 - 0.17 * smooth(0.1, 0.5, y)), b, z * (1 - 0.17 * smooth(0.1, 0.5, z)), ...r]), hindJ: FORMS.wolf.hindJ.map(([x, y, z]) => [x, y * (1 - 0.17 * smooth(0.1, 0.5, y)), z]) };
SKULLS.hyena = { ...SKULLS.wolf, ears: { at: [0.17, 0.25, 0.14], tip: [0.29, 0.53, 0.12], w: 0.135, fold: 0.5, point: 0.05, open: [0.5, 0.05, 0.88], pale: 0.35 }, pale: () => 0, dim: (x, y, z) => 0.95 * smooth(0.55, 0.72, z) + 0.25 * smooth(0.1, 0.3, y) };
QUADS.hyena = { ...QUADS.wolf, form: 'hyena', skull: 'hyena', headL: 0.37, hairline: undefined, shag: [{ n: 620, l: 0.13, w: 0.011, slot: 'fur', lift: 0.55, curl: 0.15, stray: 0.25, where: (x, y, z) => smooth(0.05, 0.015, abs(x)) * smooth(0.55, 0.66, y) * smooth(0.5, 0.36, z), flow: () => [0, 0.5, -1] }], paint: (x, y, z, leg) => { const band = smooth(0.35, 0.75, sin(z * 34 + y * 5 + 2 * sin(y * 9))) * smooth(0.3, 0.1, z), bar = leg * smooth(0.3, 0.8, sin(y * 52)); return ['skin', 'fur', max(0.9 * max(band * (1 - leg), bar * smooth(0.1, 0.2, y)), 0.7 * smooth(0.15, 0.04, y))]; } };
DRAW.hyena = (p) => { quad(p, QUADS.hyena); };
// a dog of steel
QUADS.steeldog = { ...QUADS.dog, fur: undefined, paint: (x, y, z, leg) => { const seam = max(smooth(0.012, 0.004, abs(z - 0.2)), smooth(0.012, 0.004, abs(z + 0.14)), smooth(0.01, 0.003, abs(y - 0.6)) * (1 - leg), leg * smooth(0.014, 0.005, abs(y - 0.34)), leg * smooth(0.014, 0.005, abs(y - 0.16))); return seam > 0.3 ? ['dark', 'dark', 0] : ['skin', 'fur', 0.75 * smooth(0.64, 0.68, y) * (1 - leg) + 0.6 * leg * smooth(0.18, 0.14, y)]; } };
DRAW.steeldog = (p) => { quad(p, QUADS.steeldog); tie(p, 'jaw', () => 0); };

/** a tengu's: long and straight, in a face as red as it */
KIN.tengunose = (p) => TAILOR.H(p, pipe([[0, 0.42, 0.34], [0, 0.345, 0.46], [0, 0.335, 0.7], [0, 0.345, 0.86]], [0.032, 0.052, 0.042, 0.022], { n: 14, seg: 10 }), m('skin', 'plain'));

addBeasts(DRAW);
const SMALL = { size: 0.001 }, of = (s, more = {}) => ({ skin: s, fur: s, inner: s, dark: 'matte', accent: s, glow: 'matte', horn: 'horn', ...more });
Object.assign(CREATURES, {
  wall: K({ skin: '#a49c8e', fur: '#7e766a', accent: '#66784a', glow: '#f0d070', dark: '#2a2622' }, SMALL, { made: of('stone') }),
  wheel: K({ skin: '#b83a24', fur: '#e8602c', inner: '#a8543e', glow: '#ffc850', wood: '#5a3a28', metal: '#3e3a40', horn: '#2a2226', linen: '#f0e8d0', dark: '#1a1414' }, SMALL, { made: of('matte', { inner: 'hide', wood: 'matte', metal: 'metal', horn: 'matte' }) }),
  seamonk: K({ skin: '#1c2028', fur: '#2e4250', inner: '#3a6a84', linen: '#dcecf0', glow: '#f4f0d8', dark: '#0a0c10' }, SMALL, { made: of('damp') }),
  bonegiant: K({ skin: '#dcd2ba', fur: '#5a4e44', linen: '#eee6d0', glow: '#ff5a3a', dark: '#241c1a' }, SMALL, { made: of('matte', { fur: 'stone' }) }),
  drums: K({ skin: '#8a3428', wood: '#8a3428', trim: '#d0a040', linen: '#ece2c8', metal: '#3c3640', accent: '#26222c', glow: '#ffe870' }, SMALL, { made: of('matte', { trim: 'metal', metal: 'metal' }) }),
  fleshlump: K({ skin: '#d8a890', inner: '#c08474', dark: '#5a2e2c' }, SMALL, { made: of('hide') }),
  rootling: K({ skin: '#d8c08c', inner: '#a8824c', fur: '#4a8a3c', accent: '#8ab84c', glow: '#f8f0c0', dark: '#2e2418' }, SMALL, { made: of('matte') }),
  chain: K({ skin: '#7e8490', fur: '#8a5436' }, SMALL, { made: of('metal') }),
  centipede: K({ skin: '#7a3424', fur: '#4a1e18', inner: '#d08a3c', accent: '#e0a040', glow: '#f0e060', dark: '#2a1612' }, SMALL, { made: of('shell', { accent: 'shell', dark: 'shell' }) }),
  ray: K({ skin: '#4a6a7c', inner: '#dce8ea', accent: '#58d8e0', dark: '#16202a', glow: '#ffffff' }, SMALL, { made: of('damp') }),
  carpet: K({ skin: '#a83440', accent: '#d88a34', inner: '#f0dca8', dark: '#2c3a6c' }, SMALL, { made: of('cloth', { dark: 'cloth' }) }),
  totem: K({ skin: '#9a6e44', fur: '#5e4028', linen: '#e8dcc0', dark: '#2c2428', accent: '#b83a34' }, SMALL, { made: of('bark', { dark: 'matte', accent: 'matte', linen: 'matte' }) }),
  hyena: K({ skin: '#a8916c', fur: '#3c3028', inner: '#c8b48c', dark: '#1e1816' }, { iris: '#6a4a20' }, { made: CREATURES.wolf.made }),
  steeldog: K({ skin: '#aab4c2', fur: '#5a6474', inner: '#8a94a4', dark: '#20242c' }, { iris: '#ff4040' }, { made: of('metal', { dark: 'matte' }) }),
  rope: K({ skin: '#b89a68', fur: '#8a6c44' }, SMALL, { made: of('cloth') }),
  broom: K({ skin: '#c8a45c', fur: '#a07c3c', wood: '#6e4a30', accent: '#8a3434' }, SMALL, { made: of('matte', { wood: 'matte' }) }),
  hand: K({ skin: '#7ab4f0', inner: '#d8f0ff' }, SMALL, { made: of('matte') }),
  fly: K({ skin: '#3c5a50', fur: '#4a4a4e', inner: '#c4d0d0', glow: '#a8302c', dark: '#1e1e22' }, SMALL, { made: of('shell', { fur: 'nap', inner: 'damp', dark: 'shell' }) }),
  dog: K({ skin: '#a87a4c', fur: '#3c302a', inner: '#d8c0a0', dark: '#231c1a' }, { iris: '#6a4424' }, { made: CREATURES.wolf.made }),
  longdragon: K({ skin: '#3f8a78', fur: '#245a58', inner: '#e0cf98', accent: '#d8643a', horn: '#d8c49a', dark: '#1c2a28' }, { pupil: 'slit', iris: '#f0c040' }, { made: { ...CREATURES.dragon.made, accent: 'matte' } }),
});
void teethIn; void eyeOn; void round;
