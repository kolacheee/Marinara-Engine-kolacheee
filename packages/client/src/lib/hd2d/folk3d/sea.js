// @ts-nocheck
// What swims: orca, fish, seahorse, plesiosaur, aboleth. One skin each from measured outlines, fins with rays laid on.
import * as THREE from 'three';
import { lump, bone, hollow, smooth } from './anatomy.js';
import { coated } from './animals.js';
import { LOD, sheet } from './anime.js';
import { WORKSHOP } from './creatures.js';
import { standing } from './fauna.js';
import { TAILOR } from './folk.js';
import { along, FORMS } from './form.js';
import { eased } from './mixed.js';
import { SHAPES } from './peoples.js';
import { line, SKULLS } from './skulls.js';

const { V, m, lerp } = TAILOR, { pipe, swayed } = SHAPES, { foil, put, tie, both, quad, QUADS } = WORKSHOP, { abs, hypot, max, PI, sin } = Math;
const plain = (slot) => m(slot, 'plain'), mixed = m('skin', 'plain', 'inner'), LOOSE = { kind: 7 }, none = () => 0, bare = { limbs: { fore: [], hind: [] }, more: [], toes: 0.05 };
const SWIM = { high: 0.55, bob: 0.04, swim: 0.9 };

Object.assign(SKULLS, {
  orca: {
    lumps: [line([[-0.5, 0.42, -0.4, 0.36], [-0.1, 0.455, -0.445, 0.41], [0.1, 0.43, -0.42, 0.41], [0.32, 0.37, -0.37, 0.36], [0.52, 0.28, -0.31, 0.29], [0.7, 0.18, -0.26, 0.22], [0.85, 0.07, -0.21, 0.145], [0.95, -0.03, -0.17, 0.085], [0.99, -0.08, -0.14, 0.03]], 0.05, 2.1)],
    hinge: [0, -0.16, 0.3], jaw: [line([[0.28, -0.14, -0.37, 0.28], [0.5, -0.15, -0.32, 0.22], [0.7, -0.15, -0.28, 0.16], [0.86, -0.15, -0.235, 0.1], [0.93, -0.14, -0.2, 0.04]], 0.03, 2.1)],
    lip: [[0.4, -0.12], [0.55, -0.155], [0.75, -0.14], [0.9, -0.13], [1.05, -0.12]], lipW: 0.008,
    eye: { at: [0.325, -0.05, 0.4], r: 0.024, look: [0.95, 0, 0.3], open: [1, 0.8], slant: 0 }, pale: none, dim: none,
    teeth: [0.88, 0.8, 0.72, 0.64, 0.56].flatMap((z) => { const x = lerp(0.055, 0.2, smooth(0.95, 0.5, z)); return [[x, -0.135, z, -0.045, 0.014], [x, -0.15, z - 0.04, 0.04, 0.013, 1]]; }),
    coat: (x, y, z) => { if (hypot((z - 0.24) / 0.15, (y - 0.1 + (z - 0.24) * 0.25) / 0.062) < 1 && x > 0.1) return ['inner', 'inner', 0]; return z > 0.1 && y < -0.13 - 0.1 * smooth(0.4, 0.1, z) ? ['inner', 'inner', 0] : null; },
  },
  piranha: {
    lumps: [line([[-0.5, 0.45, -0.46, 0.22], [-0.1, 0.5, -0.52, 0.325], [0.12, 0.47, -0.5, 0.345], [0.32, 0.39, -0.44, 0.315], [0.5, 0.28, -0.37, 0.27], [0.66, 0.17, -0.3, 0.215], [0.8, 0.07, -0.23, 0.16], [0.9, -0.02, -0.17, 0.1], [0.94, -0.06, -0.14, 0.04]], 0.05, 2.1)],
    hinge: [0, -0.15, 0.4], jaw: [line([[0.38, -0.14, -0.41, 0.25], [0.6, -0.12, -0.34, 0.2], [0.8, -0.1, -0.26, 0.15], [0.94, -0.08, -0.17, 0.08]], 0.04, 2.1)],
    lip: [[0.55, -0.17], [0.68, -0.12], [0.85, -0.08], [1.05, -0.07]], lipW: 0.009,
    eye: { at: [0.245, 0.07, 0.42], r: 0.07, look: [0.94, 0.05, 0.3], open: [1.05, 1.05], slant: 0 }, pale: none, dim: none,
    teeth: [0.9, 0.84, 0.78, 0.72, 0.66].flatMap((z) => { const x = lerp(0.05, 0.17, smooth(0.95, 0.66, z)), y = lerp(-0.075, -0.13, smooth(0.86, 0.66, z)); return [[x, y, z, -0.05, 0.018], [x + 0.008, y - 0.01, z - 0.03, 0.06, 0.019, 1]]; }),
    coat: (x, y, z) => { const arc = hypot((z - 0.36) / 0.34, (y + 0.03) / 0.42); return z < 0.36 && abs(arc - 1) < 0.045 ? ['dark', 'skin', 0.35] : null; },
  },
  pipefish: {
    lumps: [line([[-0.08, 0.14, -0.14, 0.13], [0.08, 0.25, -0.2, 0.165], [0.24, 0.26, -0.2, 0.17], [0.36, 0.17, -0.15, 0.135], [0.46, 0.08, -0.115, 0.085], [0.6, 0.045, -0.1, 0.062], [0.78, 0.035, -0.1, 0.06], [0.92, 0.055, -0.12, 0.076], [1.0, 0.03, -0.1, 0.05]], 0.05, 2.1), bone([0.09, 0.2, 0.26], [0.13, 0.3, 0.18], 0.05, 0.012, 0.04), bone([0, 0.24, 0.12], [0, 0.42, 0.04], 0.075, 0.03, 0.05), bone([0, 0.38, 0.06], [0.07, 0.48, 0.0], 0.03, 0.01, 0.03), bone([0, 0.38, 0.06], [0, 0.47, 0.12], 0.03, 0.01, 0.03), hollow(lump(0, -0.02, 1.0, 0.03, 0.035, 0.05, 0.02), 0.02)],
    eye: { at: [0.115, 0.06, 0.28], r: 0.062, look: [0.93, 0.05, 0.35], open: [1.05, 1.05], slant: 0 }, pale: none, dim: none,
    coat: (x, y, z) => (z > 0.45 && sin(z * 38) > 0.55 ? ['fur', 'skin', 0.4] : null),
  },
  elasmo: {
    lumps: [line([[-0.05, 0.14, -0.15, 0.15], [0.1, 0.19, -0.19, 0.2], [0.28, 0.19, -0.2, 0.205], [0.44, 0.15, -0.18, 0.175], [0.62, 0.1, -0.155, 0.135], [0.8, 0.065, -0.14, 0.105], [0.93, 0.03, -0.12, 0.075], [0.99, -0.03, -0.09, 0.03]], 0.05, 2.3), bone([0.07, 0.12, 0.6], [0.14, 0.14, 0.3], 0.03, 0.045, 0.04), hollow(lump(0.05, 0.08, 0.86, 0.014, 0.014, 0.026, 0.01), 0.008)],
    hinge: [0, -0.07, 0.2], jaw: [line([[0.18, -0.07, -0.2, 0.17], [0.4, -0.07, -0.185, 0.14], [0.65, -0.07, -0.16, 0.105], [0.85, -0.07, -0.145, 0.08], [0.95, -0.07, -0.11, 0.035]], 0.03, 2.3)],
    lip: [[0.26, -0.03], [0.42, -0.075], [0.6, -0.055], [0.78, -0.065], [1.05, -0.045]], lipW: 0.008,
    eye: { at: [0.145, 0.075, 0.42], r: 0.038, look: [0.84, 0.2, 0.5], open: [1, 0.72], slant: 0.25, pupil: 'slit' }, pale: (x, y) => 0.9 * smooth(-0.08, -0.13, y), dim: none,
    teeth: [0.92, 0.84, 0.76, 0.68, 0.6, 0.52].flatMap((z) => { const x = lerp(0.05, 0.13, smooth(0.95, 0.5, z)); return [[x, -0.055, z, -0.06, 0.011], [x + 0.004, -0.065, z - 0.035, 0.05, 0.011, 1]]; }),
  },
  aboleth: {
    lumps: [line([[-0.45, 0.33, -0.36, 0.34], [-0.1, 0.375, -0.37, 0.41], [0.1, 0.37, -0.34, 0.42], [0.32, 0.33, -0.31, 0.4], [0.52, 0.25, -0.27, 0.35], [0.7, 0.15, -0.23, 0.29], [0.86, 0.04, -0.19, 0.21], [0.96, -0.05, -0.15, 0.12], [0.99, -0.09, -0.13, 0.04]], 0.06, 2.3), ...[[0.72, 0.13, 0.1], [0.5, 0.25, 0.115], [0.27, 0.34, 0.12]].map(([z, y, r]) => lump(0, y, z, r * 1.5, r * 0.6, r, 0.06)), bone([0.2, -0.09, 0.78], [0.44, -0.2, 0.7], 0.035, 0.008, 0.04), bone([0.26, -0.1, 0.62], [0.52, -0.26, 0.46], 0.035, 0.008, 0.04)],
    hinge: [0, -0.12, 0.3], jaw: [line([[0.28, -0.11, -0.31, 0.34], [0.5, -0.11, -0.28, 0.3], [0.7, -0.12, -0.25, 0.24], [0.85, -0.12, -0.22, 0.17], [0.93, -0.12, -0.18, 0.08]], 0.03, 2.3)],
    lip: [[0.32, -0.06], [0.5, -0.115], [0.7, -0.12], [0.88, -0.11], [1.05, -0.11]], lipW: 0.01,
    eye: { at: [0, 0.2, 0.735], r: 0.001, look: [0, 1, 0.4] }, pale: none, dim: none,
    teeth: [0.9, 0.82, 0.74, 0.66, 0.58, 0.5].flatMap((z) => { const x = lerp(0.08, 0.27, smooth(0.95, 0.5, z)); return [[x, -0.115, z, -0.05, 0.015], [x, -0.13, z - 0.04, 0.045, 0.014, 1]]; }),
  },
});

const rowsOf = (list) => along(list), slip = (list) => along(list.map(([z, a, b, w]) => [z, a + (b - a) * 0.06, b + (a - b) * 0.06, w * 0.9]));
Object.assign(FORMS, {
  orca: { ...bare, trunk: rowsOf([[-1.45, 0.8, 0.735, 0.02], [-1.25, 0.82, 0.7, 0.034], [-1.0, 0.87, 0.635, 0.062], [-0.7, 0.95, 0.56, 0.125], [-0.4, 1.03, 0.49, 0.2], [-0.05, 1.09, 0.44, 0.255], [0.28, 1.09, 0.43, 0.27], [0.52, 1.05, 0.44, 0.262]]), neck: slip([[0.28, 1.09, 0.43, 0.27], [0.52, 1.05, 0.44, 0.262], [0.68, 1.01, 0.46, 0.25]]) },
  fish: { ...bare, trunk: rowsOf([[-0.86, 0.87, 0.73, 0.018], [-0.68, 0.875, 0.72, 0.034], [-0.48, 0.92, 0.65, 0.07], [-0.22, 1.02, 0.53, 0.115], [0.02, 1.09, 0.46, 0.142], [0.22, 1.08, 0.46, 0.148]]), neck: slip([[0.02, 1.09, 0.46, 0.142], [0.22, 1.08, 0.46, 0.148], [0.32, 1.04, 0.49, 0.143]]) },
  seahorse: { ...bare, trunk: [[-0.2, 0.52, -0.02, 0.5, 0.078, 0, 0], [-0.21, 0.66, 0.05, 0.6, 0.1, 0, 0], [-0.21, 0.82, 0.16, 0.74, 0.13, 0, 0], [-0.17, 0.99, 0.19, 0.92, 0.125, 0, 0], [-0.1, 1.12, 0.17, 1.03, 0.1, 0, 0]], neck: [[-0.17, 0.99, 0.19, 0.92, 0.125], [-0.1, 1.12, 0.17, 1.03, 0.1], [-0.04, 1.25, 0.16, 1.13, 0.082], [0.03, 1.35, 0.19, 1.21, 0.076]] },
  plesiosaur: { ...bare, trunk: rowsOf([[-0.72, 0.86, 0.62, 0.13], [-0.5, 0.95, 0.54, 0.23], [-0.2, 1.03, 0.48, 0.31], [0.1, 1.05, 0.47, 0.33], [0.38, 1.0, 0.51, 0.28], [0.56, 0.95, 0.58, 0.2]]), neck: [[0.38, 1.0, 0.38, 0.51, 0.28], [0.58, 0.96, 0.64, 0.58, 0.18], [0.72, 1.02, 0.84, 0.72, 0.125], [0.84, 1.16, 1.0, 0.95, 0.1], [0.91, 1.36, 1.07, 1.2, 0.086], [0.96, 1.54, 1.11, 1.4, 0.08], [1.03, 1.68, 1.15, 1.53, 0.078]] },
  aboleth: { ...bare, trunk: rowsOf([[-1.0, 0.84, 0.6, 0.1], [-0.7, 0.92, 0.53, 0.16], [-0.35, 1.0, 0.47, 0.225], [0.05, 1.04, 0.44, 0.27], [0.4, 1.02, 0.45, 0.285], [0.6, 0.99, 0.47, 0.29]]), neck: slip([[0.4, 1.02, 0.45, 0.285], [0.6, 0.99, 0.47, 0.29], [0.74, 0.97, 0.49, 0.285]]) },
});

const finned = (tint) => (g) => { const U = g.attributes.uv, t = Array.from({ length: U.count }, (_, i) => [U.getX(i), U.getY(i)]); return coated(g, (x, y, z, i) => tint(...t[i])); };
/** a fin with rays: root and rim are lines of points, n rays; cut: how deep the skin draws in between them */
const rayfin = (root, rim, n = 9, { cols = ['fur', 'skin'], cut = 0.12, wave = 0.012, to = 'hips', sway = 0.12 } = {}) => (p, h = 1) => tie(p, to, () => {
  const A = new THREE.CatmullRomCurve3(root.map((q) => V(...q))), B = new THREE.CatmullRomCurve3(rim.map((q) => V(...q)));
  const g = sheet(LOD.q > 0.6 ? n * 6 : n * 2, LOD.q > 0.6 ? 9 : 4, (u, v) => { const a = A.getPoint(u), b = B.getPoint(u), k = abs(sin(u * n * PI)), q = a.clone().lerp(b, v * (1 - cut * (1 - (1 - k) ** 2) * v)); q.x += wave * sin(u * n * 2 * PI) * v; return [q.x * h, q.y * h, q.z * h]; });
  put(p, swayed(finned((u, v) => [cols[0], cols[1], 0.62 * smooth(0.5, 0.1, abs(sin(u * n * PI)))])(g), sway), mixed, LOOSE);
});
const pair = (root, rim, n, o) => (p, h) => { for (const s of both.sides ?? [1, -1]) rayfin(root.map(([x, y, z]) => [x * s, y, z]), rim.map(([x, y, z]) => [x * s, y, z]), n, o)(p, h); };
/** a smooth paddle: front of the root, back of it, tip */
const paddle = (to, a, b, c, thick, bow, slot = 'skin') => (p, h = 1) => { const up = (q) => q.map((x) => x * h); tie(p, to, () => put(p, foil(up(a), up(b), up(c), thick * h, bow), plain(slot))); };
const paddles = (to, a, b, c, thick, bow, slot) => (p, h) => { for (const s of [1, -1]) paddle(to, ...[a, b, c].map(([x, y, z]) => [x * s, y, z]), thick, bow, slot)(p, h); };

const LIST = {}, swimmer = (kind, h, o, over) => { QUADS[kind] = standing(h, { form: kind, skull: kind, legless: 1, leg: 0.05, stance: 0.1, len: 1, chest: 0.3, waist: 0.26, hip: 0.18, stride: 0, neckR: 0.18, headRot: [0, 0, 0], air: SWIM, ...o }); LIST[kind] = (p) => { quad(p, QUADS[kind]); for (const g of over) g(p, h); }; };
const last = (p) => p.rig.tail.at(-1), atTail = (g) => (p, h) => g(last(p))(p, h);

swimmer('whale', 1.0, { form: 'orca', skull: 'orca', headL: 0.66, headS: 1.2, headAt: [0, 0.755, 0.62], air: { ...SWIM, swim: 0.6 }, len: 1.2, back: -1.5,
  paint: (x, y, z) => { const low = 0.565 + 0.12 * smooth(-0.15, -0.6, z) - 0.2 * smooth(-0.75, -0.95, z), flank = z < -0.22 && z > -0.72 && y > 0.56 && y < 0.72 + 0.1 * smooth(-0.3, -0.62, z) - 0.2 * smooth(-0.3, -0.2, z) ? 1 : 0, saddle = hypot((z + 0.34) / 0.2, (y - 0.98) / 0.09) < 1 ? 1 : 0; return y < low || flank ? ['inner', 'inner', 0] : saddle ? ['skin', 'inner', 0.42] : ['skin', 'skin', 0]; },
  tail: { pts: [[0, 0.76, -0.5], [0, 0.76, -0.85], [0, 0.765, -1.18], [0, 0.768, -1.5]], r: [0.05, 0.029, 0.02, 0.012] } },
  [paddle(['hips', 'chest'], [0, 1.03, 0.14], [0, 1.0, -0.24], [0, 1.62, -0.3], 0.03, 0.3), paddles('chest', [0.19, 0.6, 0.42], [0.18, 0.56, 0.18], [0.52, 0.26, -0.02], 0.03, 0.5), atTail((t) => paddles(t, [0.0, 0.77, -1.3], [0.0, 0.77, -1.52], [0.5, 0.79, -1.66], 0.024, 0.32))]);

swimmer('fish', 0.95, { skull: 'piranha', len: 0.7, chest: 0.24, waist: 0.22, hip: 0.15, headL: 0.56, headS: 1, back: -0.88, headAt: [0, 0.775, 0.26], air: { ...SWIM, swim: 1.6 },
  paint: (x, y, z) => { const belly = smooth(0.74, 0.6, y + 0.12 * smooth(-0.2, -0.7, z)); return belly > 0.05 ? ['skin', 'inner', belly] : ['skin', 'dark', 0.55 * max(smooth(0.98, 1.05, y), smooth(0.62, 0.8, sin(z * 34 + sin(y * 20))) * smooth(0.8, 0.9, y))]; },
  tail: { pts: [[0, 0.8, -0.35], [0, 0.8, -0.6], [0, 0.8, -0.84]], r: [0.05, 0.028, 0.014] } },
  [rayfin([[0, 1.05, 0.12], [0, 1.03, -0.1], [0, 0.93, -0.36]], [[0, 1.24, 0.02], [0, 1.27, -0.26], [0, 1.02, -0.56]], 11), rayfin([[0, 0.5, -0.12], [0, 0.6, -0.34], [0, 0.66, -0.46]], [[0, 0.36, -0.26], [0, 0.43, -0.5], [0, 0.56, -0.62]], 7), atTail((t) => rayfin([[0, 0.86, -0.78], [0, 0.8, -0.84], [0, 0.74, -0.78]], [[0, 1.16, -1.2], [0, 0.8, -1.04], [0, 0.44, -1.2]], 12, { to: t, sway: 0.2 })), pair([[0.13, 0.66, 0.16], [0.135, 0.6, 0.14], [0.13, 0.55, 0.1]], [[0.33, 0.6, -0.1], [0.32, 0.48, -0.12], [0.25, 0.42, -0.08]], 6, { to: 'chest' }), pair([[0.06, 0.48, 0.02], [0.06, 0.48, -0.08]], [[0.15, 0.33, -0.08], [0.12, 0.36, -0.2]], 4, {})]);

const plates = (y, k) => smooth(0.72, 0.95, sin(y * k));
swimmer('seahorse', 1.05, { skull: 'pipefish', len: 0.3, chest: 0.2, waist: 0.15, hip: 0.12, rump: -0.35, headL: 0.44, headS: 0.9, headAt: [0, 1.335, 0.08], headRot: [0.52, 0, 0], neckR: 0.09, grain: 0.75, air: { ...SWIM, high: 0.4, swim: 0.5, sway: 0.4 },
  paint: (x, y, z) => { const ring = plates(y - z * 0.3, 78), front = smooth(0.04, 0.12, z - 0.02) * smooth(0.5, 0.7, y) * smooth(1.2, 1.1, y); return ring > 0.3 ? ['skin', 'fur', ring * 0.5] : ['skin', 'inner', 0.85 * front]; },
  tail: { pts: eased([[0, 0.56, -0.1], [0, 0.38, -0.12], [0, 0.2, -0.07], [0, 0.07, 0.06], [0, 0.1, 0.2], [0, 0.22, 0.24], [0, 0.27, 0.15], [0, 0.21, 0.1]], 10), r: [0.095, 0.08, 0.068, 0.057, 0.048, 0.04, 0.034, 0.03, 0.022, 0.01] } },
  [rayfin([[0, 0.92, -0.18], [0, 0.8, -0.205], [0, 0.68, -0.2]], [[0, 1.02, -0.36], [0, 0.82, -0.42], [0, 0.66, -0.34]], 9, { cols: ['inner', 'fur'] }), pair([[0.085, 1.2, 0.06], [0.09, 1.14, 0.05]], [[0.17, 1.24, -0.04], [0.17, 1.1, -0.05]], 5, { cols: ['inner', 'fur'], to: 'neck' }),
    (p, h) => { for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const y = 0.55 + i * 0.0806, z = lerp(-0.14, -0.1, i / 8), x = [0.06, 0.075, 0.09, 0.1, 0.11, 0.105, 0.09, 0.075, 0.06][i]; tie(p, y > 1.0 ? ['chest', 'neck'] : ['hips', 'chest'], () => put(p, pipe([[s * x, y, z], [s * (x + 0.035), y + 0.012, z - 0.035]].map((q) => q.map((c) => c * h)), [0.02 * h, 0.002], { n: 4, seg: 7 }), plain('fur'), LOOSE)); } for (let i = 0; i < 9; i++) { const y = 0.57 + i * 0.0806, z = [-0.2, -0.21, -0.215, -0.21, -0.2, -0.18, -0.145, -0.1, -0.06][i]; if (y < 0.95 && y > 0.66) continue; tie(p, y > 1.0 ? ['chest', 'neck'] : ['hips', 'chest'], () => put(p, pipe([[0, y, z + 0.02], [0, y + 0.02, z - 0.04]].map((q) => q.map((c) => c * h)), [0.022 * h, 0.002], { n: 4, seg: 7 }), plain('fur'), LOOSE)); } }]);

swimmer('plesiosaur', 1.0, { skull: 'elasmo', len: 1.1, headL: 0.44, headS: 1, headAt: [0, 1.6, 1.09], headRot: [0.16, 0, 0], neckR: 0.1, air: { ...SWIM, high: 0.3, swim: 0.5 }, dimSlot: 'fur',
  paint: (x, y, z) => { const belly = z > 0.6 ? smooth(0.03, -0.03, (y - 0.95) * 0.55 - (z - 0.93) * 0.8 + (y > 1.2 ? (y - 1.2) * 0.2 : 0)) * 0.9 : smooth(0.7, 0.62, y); return belly > 0.05 ? ['skin', 'inner', belly] : ['skin', 'fur', 0.85 * smooth(0.1, 0.7, sin((z < 0.6 ? z : y) * 26 + 1.6 * sin(x * 9))) * smooth(0.78, 0.92, y)]; },
  tail: { pts: eased([[0, 0.76, -0.62], [0, 0.73, -0.95], [0, 0.71, -1.35], [0, 0.74, -1.8]], 6), r: [0.13, 0.105, 0.08, 0.055, 0.032, 0.008] } },
  [paddles('chest', [0.22, 0.66, 0.46], [0.22, 0.62, 0.2], [0.88, 0.4, -0.06], 0.045, 0.4), paddles('hips', [0.2, 0.68, -0.34], [0.19, 0.64, -0.58], [0.74, 0.44, -0.86], 0.04, 0.4)]);

swimmer('aboleth', 1.0, { len: 1.3, headL: 0.66, headS: 1.4, headAt: [0, 0.75, 0.66], headRot: [0.04, 0, 0], neckR: 0.24, dimSlot: 'fur', air: { ...SWIM, high: 0.4, swim: 0.5 },
  paint: (x, y, z) => { const belly = smooth(0.64, 0.56, y); return belly > 0.05 ? ['skin', 'inner', belly] : ['skin', 'fur', 0.8 * max(smooth(0.94, 1.02, y), smooth(0.45, 0.85, sin(z * 15 + 2 * sin(y * 11)) * sin(y * 19 + z * 6)))]; },
  tail: { pts: eased([[0, 0.72, -0.9], [0, 0.71, -1.25], [0, 0.7, -1.65], [0, 0.72, -2.05]], 6), r: [0.12, 0.1, 0.078, 0.056, 0.036, 0.012] } },
  [rayfin([[0, 1.0, 0.1], [0, 1.0, -0.3], [0, 0.86, -0.9]], [[0, 1.2, -0.08], [0, 1.26, -0.5], [0, 0.98, -1.1]], 12, { cols: ['fur', 'dark'] }), atTail((t) => rayfin([[0, 0.76, -1.5], [0, 0.735, -1.8], [0, 0.72, -2.06], [0, 0.71, -1.8], [0, 0.68, -1.5]], [[0, 0.95, -1.7], [0, 1.02, -2.1], [0, 0.72, -2.4], [0, 0.44, -2.1], [0, 0.5, -1.7]], 14, { cols: ['fur', 'dark'], to: t, sway: 0.2 })),
    (p, h) => { // three red eyes one above another, and four long arms
      for (const [z, y, r] of [[0.735, 0.17, 0.062], [0.515, 0.285, 0.07], [0.285, 0.375, 0.074]]) { const H = QUADS.aboleth, L = H.headL, at = [0, H.headAt[1] + y * L - 0.04 * z * L, H.headAt[2] + z * L]; tie(p, 'head', () => { put(p, new THREE.SphereGeometry(r * L, 18, 12).scale(1.55, 0.72, 1).rotateX(0.5).translate(...at), plain('glow'), { kind: 3 }); put(p, new THREE.SphereGeometry(r * L * 0.92, 12, 8).scale(0.24, 0.8, 0.9).rotateX(0.5).translate(at[0], at[1] + r * L * 0.12, at[2] + r * L * 0.12), plain('dark')); }); }
      for (const s of [1, -1]) for (const [z, k] of [[0.36, 1], [0.08, 0.86]]) tie(p, 'chest', () => { const pts = eased([[0.22, 0.6, z], [0.46, 0.5, z + 0.06], [0.64, 0.34, z + 0.26], [0.7, 0.36, z + 0.56 * k], [0.6, 0.5, z + 0.8 * k], [0.5, 0.44, z + 0.98 * k]], 10).map(([x, y, q]) => [x * s * h, y * h, q * h]), g = pipe(pts, [0.075, 0.066, 0.058, 0.052, 0.046, 0.04, 0.034, 0.028, 0.02, 0.004].map((r) => r * h), { n: 40, seg: 12 }), U = g.attributes.uv, t = Array.from({ length: U.count }, (_, i) => U.getY(i)); put(p, swayed(coated(g, (x, y, q, i) => ['skin', 'fur', 0.75 * smooth(0.3, 0.9, sin(t[i] * 60)) + 0.25 * t[i]]), 0.15), mixed, LOOSE); });
    }]);

export const SEA = LIST;
/** wet skin all over */
export const WET = { made: { skin: 'damp', inner: 'damp', fur: 'damp', dark: 'damp', horn: 'horn', glow: 'damp' } };
