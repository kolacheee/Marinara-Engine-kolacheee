// @ts-nocheck
// The dragon's kin and what digs: hydra, drake, behir, bulette, grub. Bodies and heads are measured outlines (form.js, skulls.js).
import * as THREE from 'three';
import { bodyOf, bone, flesh, lump, smooth } from './anatomy.js';
import { coated } from './animals.js';
import { LOD } from './anime.js';
import { HEAVY } from './beast-motion.js';
import { WORKSHOP } from './creatures.js';
import { standing } from './fauna.js';
import { TAILOR } from './folk.js';
import { along, FORMS } from './form.js';
import { eased, leather, MIXED, plated, secondHead, spines } from './mixed.js';
import { SHAPES } from './peoples.js';
import { line, SKULLS } from './skulls.js';

const { m, lerp } = TAILOR, { pipe } = SHAPES, { foil, put, tie, quad, quadRig, wing, QUADS, RIGS } = WORKSHOP, { abs, hypot, max, sin } = Math;
const plain = (slot) => m(slot, 'plain'), mixed = m('skin', 'plain', 'inner'), COAT = { kind: 6 }, LOOSE = { kind: 7 }, none = () => 0;
const legs = (F, H, rf, rh) => { const l = (J, r) => [0, 1, 2].map((i) => [J[i], J[i + 1], r[i], r[i + 1], i ? 1 : 0.8]); return { limbs: { fore: l(F, rf), hind: l(H, rh) }, foreJ: F, hindJ: H }; };

Object.assign(SKULLS, {
  bulette: {
    lumps: [line([[-0.45, 0.36, -0.3, 0.36], [-0.1, 0.44, -0.36, 0.43], [0.15, 0.46, -0.37, 0.45], [0.38, 0.4, -0.35, 0.42], [0.58, 0.29, -0.32, 0.35], [0.76, 0.13, -0.3, 0.255], [0.9, -0.05, -0.3, 0.155], [0.98, -0.2, -0.32, 0.07], [1.0, -0.29, -0.34, 0.02]], 0.05, 2.4), bone([0.17, 0.2, 0.68], [0.37, 0.24, 0.32], 0.045, 0.08, 0.05), bone([0, 0.42, 0.3], [0, 0.16, 0.76], 0.05, 0.03, 0.05)],
    hinge: [0, -0.2, 0.2], jaw: [line([[0.1, -0.14, -0.46, 0.38], [0.32, -0.18, -0.46, 0.34], [0.55, -0.22, -0.43, 0.27], [0.74, -0.24, -0.4, 0.19], [0.87, -0.26, -0.37, 0.1]], 0.03, 2.3)],
    lip: [[0.24, -0.1], [0.42, -0.19], [0.62, -0.2], [0.8, -0.23], [0.9, -0.28], [1.05, -0.36]], lipW: 0.012,
    eye: { at: [0.335, 0.1, 0.52], r: 0.045, look: [0.85, 0.05, 0.5], open: [1, 0.62], slant: 0.4, pupil: 'slit' }, pale: (x, y) => 0.8 * smooth(-0.24, -0.3, y), dim: none,
    teeth: [0.88, 0.79, 0.7, 0.61, 0.52, 0.43].flatMap((z) => { const x = lerp(0.09, 0.3, smooth(0.92, 0.42, z)); return [[x, lerp(-0.26, -0.185, smooth(0.9, 0.6, z)), z, -0.085, 0.024], [x + 0.005, lerp(-0.28, -0.21, smooth(0.9, 0.6, z)), z - 0.045, 0.065, 0.021, 1]]; }),
    coat: (x, y, z) => { const seam = abs(abs(y - 0.04 - (z - 0.45) * -0.5) - 0.0); return seam < 0.016 && z > 0.1 && z < 0.5 ? ['dark', 'dark', 0] : z > 0.12 && y > -0.14 ? ['fur', 'skin', 0.35] : null; },
  },
  grub: {
    lumps: [line([[-0.5, 0.36, -0.36, 0.36], [-0.1, 0.42, -0.42, 0.42], [0.15, 0.41, -0.41, 0.41], [0.3, 0.33, -0.34, 0.34], [0.36, 0.3, -0.31, 0.31], [0.5, 0.31, -0.3, 0.32], [0.68, 0.25, -0.26, 0.27], [0.82, 0.13, -0.2, 0.19], [0.88, 0.02, -0.14, 0.1]], 0.04, 2.1), bone([0, 0.24, 0.66], [0, 0.31, 0.44], 0.02, 0.03, 0.03), lump(0, -0.13, 0.84, 0.09, 0.06, 0.07, 0.04)],
    eye: { at: [0.215, 0.03, 0.72], r: 0.036, look: [0.7, 0.1, 0.7], open: [1, 0.95], slant: 0 }, pale: none, dim: none,
    horns: [{ pts: [[0.17, -0.13, 0.74], [0.24, -0.16, 0.9], [0.17, -0.19, 1.04], [0.03, -0.2, 1.08]], r: [0.075, 0.062, 0.036, 0.004], slot: 'horn', jaw: 1 }, { pts: [[0.13, 0.14, 0.78], [0.2, 0.2, 0.9], [0.24, 0.2, 0.98]], r: [0.02, 0.014, 0.004], slot: 'horn' }],
    coat: (x, y, z) => (z > 0.33 ? ['horn', 'dark', 0.35 + 0.4 * smooth(0.05, 0.01, x) * smooth(0.1, 0.2, y)] : null),
  },
});

const ring = (z, k) => abs(sin(z * k)) ** 0.7;
Object.assign(FORMS, {
  hydra: { ...FORMS.dragon, trunk: along([[-0.72, 0.84, 0.58, 0.14], [-0.58, 0.98, 0.42, 0.26], [-0.35, 1.05, 0.37, 0.31], [-0.1, 1.05, 0.34, 0.33], [0.15, 1.06, 0.33, 0.35], [0.36, 1.08, 0.36, 0.34], [0.52, 1.04, 0.45, 0.27], [0.62, 0.96, 0.58, 0.17]]), neck: [[0.28, 1.04, 0.42, 0.56, 0.2], [0.42, 1.14, 0.64, 0.8, 0.16], [0.49, 1.36, 0.76, 1.08, 0.135], [0.53, 1.6, 0.82, 1.38, 0.12], [0.62, 1.8, 0.88, 1.6, 0.112], [0.74, 1.92, 0.96, 1.73, 0.108]] },
  serpent: { trunk: [[0.12, 0.72, 0.3, 0.52, 0.1], [0.2, 0.86, 0.42, 0.62, 0.16], [0.32, 0.98, 0.56, 0.74, 0.15], [0.42, 1.12, 0.69, 0.9, 0.135]].map((r) => [...r, 0, 0]), neck: [[0.42, 1.12, 0.69, 0.9, 0.135], [0.49, 1.32, 0.76, 1.12, 0.122], [0.55, 1.52, 0.81, 1.34, 0.112], [0.64, 1.7, 0.88, 1.52, 0.106], [0.76, 1.8, 0.96, 1.63, 0.103]], more: [], limbs: { fore: [], hind: [] }, toes: 0.05 },
  behir: { ...FORMS.lizard, trunk: along([[-1.5, 0.82, 0.5, 0.16], [-1.25, 0.94, 0.38, 0.25], [-0.9, 1.0, 0.33, 0.29], [-0.45, 1.02, 0.3, 0.31], [0, 1.03, 0.29, 0.32], [0.35, 1.05, 0.31, 0.31], [0.62, 1.05, 0.38, 0.25]]), neck: [[0.42, 1.06, 0.55, 0.4, 0.27], [0.72, 1.2, 0.96, 0.62, 0.2], [0.94, 1.42, 1.22, 0.98, 0.165], [1.14, 1.6, 1.36, 1.24, 0.15]], ...legs([[0.24, 0.65, 0.45], [0.56, 0.52, 0.34], [0.6, 0.15, 0.56], [0.63, 0.06, 0.66]], [[0.24, 0.6, -1.15], [0.58, 0.52, -0.95], [0.6, 0.16, -1.25], [0.64, 0.06, -1.12]], [0.17, 0.11, 0.07, 0.065], [0.2, 0.125, 0.07, 0.065]) },
  bulette: { trunk: along([[-0.86, 0.7, 0.42, 0.14], [-0.7, 0.86, 0.32, 0.26], [-0.42, 1.06, 0.25, 0.4], [-0.1, 1.22, 0.23, 0.48], [0.2, 1.26, 0.25, 0.5], [0.45, 1.18, 0.3, 0.45], [0.6, 1.04, 0.4, 0.36]]), neck: along([[0.3, 1.18, 0.36, 0.44], [0.56, 1.06, 0.4, 0.38], [0.74, 0.98, 0.44, 0.34]]), more: [], toes: 0.17, ...legs([[0.32, 0.72, 0.38], [0.48, 0.44, 0.3], [0.46, 0.15, 0.38], [0.47, 0.07, 0.46]], [[0.27, 0.6, -0.45], [0.42, 0.4, -0.3], [0.4, 0.16, -0.5], [0.41, 0.07, -0.42]], [0.25, 0.19, 0.12, 0.12], [0.26, 0.19, 0.12, 0.12]) },
  grub: { limbs: { fore: [], hind: [] }, more: [], toes: 0.05, trunk: along(Array.from({ length: 29 }, (_, i) => { const z = -1.5 + i * 0.075, t = i / 28, fat = 0.44 * Math.min(1, (0.12 + t * 1.9) ** 0.6) * (0.9 + 0.1 * smooth(0.6, 1, t)), k = 1 - 0.13 * (1 - ring(z, 16)); return [z, fat * 2 * k + 0.02 * k, 0.03 + 0.05 * (1 - k), fat * k * 1.02]; })), neck: along([[0.4, 0.84, 0.08, 0.38], [0.62, 0.84, 0.1, 0.36], [0.76, 0.82, 0.12, 0.34]]) },
});

const KIND = {}, WY = { claws: 1.1, dimSlot: 'fur' }, over = (...list) => (p, f) => { for (const g of list) g(p, f); };
const beast = (k, ...list) => { KIND[k] = (p) => { const f = quad(p, QUADS[k]); over(...list)(p, f); }; };

// five necks on one body
QUADS.hydra = standing(1.0, { ...WY, form: 'hydra', skull: 'dragon', len: 0.96, chest: 0.36, waist: 0.3, hip: 0.3, leg: 0.085, stance: 0.29, headL: 0.56, headS: 1.35, headAt: [0, 1.83, 0.86], headRot: [0.24, 0, 0], neckR: 0.13, stride: 0.08, moves: HEAVY, paint: plated(0.45, 44),
  tail: { pts: eased([[0, 0.74, -0.66], [0.02, 0.6, -1.0], [0.1, 0.34, -1.42], [0.28, 0.18, -1.82], [0.56, 0.11, -2.15], [0.8, 0.12, -2.4]], 8), r: [0.24, 0.2, 0.165, 0.13, 0.1, 0.072, 0.045, 0.01] } });
const other = (turn, tip, k, down) => { const X = new THREE.Matrix4().makeTranslation(0, down, 0).multiply(new THREE.Matrix4().makeRotationY(turn)).multiply(new THREE.Matrix4().makeRotationZ(tip)).multiply(new THREE.Matrix4().makeScale(k, k, k)); return secondHead({ h: 1, len: 0.3, chest: 0.2, waist: 0.2, hip: 0.2, leg: 0.02, stance: 0.1, form: 'serpent', skull: 'dragon', headL: 0.52, headAt: [0, 1.71, 0.87], headRot: [0.26, 0, 0], neckR: 0.1, dimSlot: 'fur', paint: (x, y, z) => plated(0.1, 44)(x, y - 0.06, z + 0.09, 0) }, X, (P, id) => { const w = smooth(0.8, 1.25, P.y); return w < 0.02 ? [[id.chest, 1]] : [[id.neck, w], [id.chest, 1 - w]]; }); };
beast('hydra', other(0.62, -0.13, 1, 0), other(-0.62, 0.13, 1, 0), other(1.12, -0.3, 0.88, 0.06), other(-1.12, 0.3, 0.88, 0.06), spines([[0, 1.9, 0.72], [0, 1.6, 0.52], [0, 1.24, 0.42], [0, 1.1, 0.2], [0, 1.08, -0.2], [0, 1.0, -0.6], [0.04, 0.74, -1.1], [0.16, 0.42, -1.6]], 0.13, 24));

// a small dragon
const D = MIXED.dragon, small = (Q, k) => { const up = (v) => (Array.isArray(v) ? v.map(up) : v * k), R = { ...Q }; for (const w of ['h', 'len', 'chest', 'waist', 'hip', 'leg', 'stance', 'headS', 'neckR', 'headAt', 'stride']) R[w] = up(Q[w]); R.headL = Q.headL * k * 1.22; R.tail = { ...Q.tail, pts: up(Q.tail.pts), r: up(Q.tail.r) }; R.paint = (x, y, z, l) => Q.paint(x / k, y / k, z / k, l); return R; };
QUADS.drake = { ...small(D, 0.56) }; const DW = [[0.17, 1.0, 0.2], [0.72, 1.62, -0.06], [1.5, 1.15, -0.55]].map((q) => q.map((c) => c * 0.56));
RIGS.drake = () => { const [J, x] = quadRig(QUADS.drake); wing(J, ...DW, 0.08); return ['legs', QUADS.drake.h, J, x]; };
beast('drake', leather(...DW.slice(0, 2), [[1.72, 1.42, -0.46], [1.52, 0.7, -0.84], [1.02, 0.42, -0.98], [0.54, 0.48, -0.9], [0.14, 0.8, -0.42]].map((q) => q.map((c) => c * 0.56))), spines([[0, 1.86, 0.84], [0, 1.6, 0.62], [0, 1.24, 0.4], [0, 1.02, 0.1], [0, 1.0, -0.3], [0, 0.94, -0.64], [0.03, 0.74, -1.0]].map((q) => q.map((c) => c * 0.56)), 0.09, 20));

// long and low, with two more pairs of legs
QUADS.behir = standing(0.56, { ...WY, form: 'behir', skull: 'dragon', len: 1.7, chest: 0.34, waist: 0.34, hip: 0.32, leg: 0.065, stance: 0.6, headL: 0.9, headS: 2, headAt: [0, 1.5, 1.26], headRot: [0.12, 0, 0], neckR: 0.2, stride: 0.14, claws: 0.9,
  paint: (x, y, z, leg) => { const front = z > 0.6 ? smooth(-0.04, 0.05, (z - 0.8) * 0.7 - (y - 0.8) * 0.62) * smooth(0.2, 0.13, abs(x)) : 0, belly = max(front, smooth(0.44, 0.36, y) * smooth(0.24, 0.16, abs(x))) * (1 - leg); if (belly > 0.03) return sin(z * 34 + (z > 0.6 ? y * 20 : 0)) > 0.8 ? ['inner', 'fur', 0.5 * belly] : ['skin', 'inner', belly]; return ['skin', 'fur', 0.9 * max(smooth(0.16, 0.06, abs(x)) * smooth(0.8, 0.95, y), 0.7 * smooth(0.3, 0.8, sin(z * 10 + 0.8 * sin(y * 7))) * (1 - leg))]; },
  tail: { pts: eased([[0, 0.66, -1.42], [0.04, 0.5, -1.9], [0.2, 0.3, -2.4], [0.55, 0.16, -2.8], [1.05, 0.1, -3.0], [1.5, 0.12, -2.95]], 8), r: [0.23, 0.2, 0.165, 0.13, 0.1, 0.07, 0.044, 0.01] } });
beast('behir', spines([[0, 1.62, 1.2], [0, 1.4, 0.92], [0, 1.18, 0.66], [0, 1.05, 0.3], [0, 1.03, -0.3], [0, 1.0, -0.9], [0, 0.88, -1.4], [0.08, 0.6, -2.0]].map((q) => q.map((c) => c * 0.56)), 0.12, 34), (p) => { const h = 0.56; for (const s of [1, -1]) for (const z of [0.02, -0.4, -0.78]) tie(p, z > -0.2 ? ['chest', 'hips'] : 'hips', () => {
  const at = (q) => [q[0] * s, q[1], q[2]], A = [0.2, 0.62, z], B = [0.56, 0.54, z + 0.02], C = [0.6, 0.16, z + (s > 0 ? 0.08 : -0.02)], E = [0.64, 0.07, z + (s > 0 ? 0.18 : 0.08)], R = 0.105, toes = [-1.5, -0.5, 0.5, 1.5].map((i) => [E[0] + i * R * 0.42, E[2] + R * 1.05]);
  const one = (q) => ({ ...q, two: false }), f = bodyOf([bone(at(A), at(B), 0.17, 0.115, 0.05, 0.85), bone(at(B), at(C), 0.115, 0.066, 0.05), bone(at(C), at(E), 0.066, 0.066, 0.05), lump(E[0] * s, 0.055, E[2] + 0.02, R * 0.9, R * 0.55, R, 0.04), ...toes.map(([x, q]) => bone([(E[0] + (x - E[0]) * 0.7) * s, 0.055, E[2] + 0.04], [x * s, 0.036, q], 0.03, 0.026, 0.015))].map(one));
  put(p, coated(flesh(f, [[s > 0 ? 0 : -0.9, -0.01, z - 0.3], [s > 0 ? 0.9 : 0, 0.82, z + 0.42]], LOD.q > 0.6 ? 0.026 : 0.05), (x, y, q) => ['skin', 'fur', 0.4 * smooth(0.6, 0.75, y)]).scale(h, h, h), mixed, COAT);
  for (const [x, q] of toes) put(p, pipe([[x * s, 0.045, q + 0.01], [x * s, 0.045, q + 0.07], [x * s, 0.006, q + 0.11]].map((a) => a.map((c) => c * h)), [0.016 * h, 0.012 * h, 0.001], { n: 5, seg: 6 }), plain('horn')); }); });

// a shell on legs, with a fin on its back
const edge = (z) => { const k = ((z + 2) * 4.4) % 1; return k; };
QUADS.bulette = standing(0.95, { ...WY, form: 'bulette', skull: 'bulette', len: 1.1, chest: 0.46, waist: 0.44, hip: 0.38, leg: 0.12, stance: 0.44, headL: 0.92, headS: 2.1, headAt: [0, 0.78, 0.5], headRot: [0.26, 0, 0], neckR: 0.3, stride: 0.07, claws: 1.3,
  paint: (x, y, z, leg) => { if (leg > 0.45 || y < 0.44) return ['skin', 'inner', 0.8 * smooth(0.44, 0.34, y) * (1 - leg)]; const e = edge(z - 0.12 * abs(x)); return y < 0.6 ? ['skin', 'fur', smooth(0.5, 0.6, y)] : e < 0.09 ? ['dark', 'dark', 0] : ['fur', 'skin', 0.75 * smooth(0.55, 1, e)]; },
  tail: { pts: eased([[0, 0.56, -0.78], [0, 0.46, -1.1], [0, 0.32, -1.45], [0, 0.24, -1.8]], 6), r: [0.22, 0.18, 0.135, 0.095, 0.055, 0.014] } });
beast('bulette', (p) => { const h = 0.95, up = (q) => q.map((c) => c * h); tie(p, ['hips', 'chest'], () => {
  // four plates that lie over one another, and the crest
  for (const [i, [z0, z1, top0, top1, w0, w1]] of [[0.62, 0.24, 1.07, 1.3, 0.42, 0.535], [0.32, -0.08, 1.27, 1.27, 0.53, 0.52], [0.0, -0.4, 1.27, 1.12, 0.52, 0.45], [-0.32, -0.68, 1.16, 0.94, 0.47, 0.34]].entries()) { const n = LOD.q > 0.6 ? 40 : 18, g = new THREE.BufferGeometry(), P = [], U = [], I = [], rows = 8; for (let r = 0; r <= rows; r++) for (let u = 0; u <= n; u++) { const t = r / rows, a = (u / n - 0.5) * 2 * 1.75, bulge = 0.022 * sin(t * Math.PI) + 0.045 * t, w = lerp(w0, w1, t) + bulge, c = 0.62, H = lerp(top0, top1, t) - c + bulge, z = lerp(z0, z1, t) - 0.05 * t * Math.cos(a * 0.9), k = r === rows ? 0.965 : 1, j = 1 + 0.012 * sin(u * 1.7 + i * 3) * t; P.push(sin(a) * w * k * j, c + Math.cos(a) * H * k * j - (abs(a) > 1.45 ? 0.03 : 0), z); U.push(0.9 * smooth(0.72, 1, t) + 0.35 * abs(sin(u * 0.9 + i)), 1 - 0.55 * smooth(0.12, 0, t)); } for (let r = 0; r < rows; r++) for (let u = 0; u < n; u++) { const q = r * (n + 1) + u; I.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const T = Array.from({ length: g.attributes.uv.count }, (_, q) => g.attributes.uv.getX(q)); put(p, coated(g.scale(h, h, h), (x, y, z, q) => ['fur', 'skin', T[q]]), mixed, COAT); }
  put(p, foil(up([0, 1.24, 0.26]), up([0, 1.18, -0.22]), up([0, 1.72, -0.34]), 0.045, 0.3), plain('fur')); }); });

// a fat grub in rings
QUADS.larva = standing(0.62, { form: 'grub', skull: 'grub', legless: 1, leg: 0.05, stance: 0.1, len: 1.4, back: -1.52 * 0.62, chest: 0.4, waist: 0.4, hip: 0.3, headL: 0.82, headS: 1.4, headAt: [0, 0.46, 0.62], headRot: [0.1, 0, 0], neckR: 0.3, stride: 0, air: { high: 0, bob: 0, swim: 0.5, sway: 0.7 },
  paint: (x, y, z) => { const r = ring(z, 16); return r < 0.42 ? ['skin', 'dark', 0.75 * smooth(0.42, 0.1, r)] : hypot(y - 0.42, 0) < 0.035 && r > 0.93 ? ['dark', 'dark', 0] : ['skin', 'inner', 0.85 * smooth(0.36, 0.2, y)]; },
  tail: { pts: [[0, 0.36, -0.55], [0, 0.3, -0.85], [0, 0.24, -1.15], [0, 0.18, -1.45]], r: [0.05, 0.03, 0.02, 0.01] } });
beast('larva', (p) => { const h = 0.62; for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const z = 0.5 - i * 0.196, x = 0.24 - 0.02 * i, r = 0.05; tie(p, z > 0 ? 'chest' : 'hips', () => put(p, coated(pipe([[s * x, 0.14, z], [s * (x + 0.07), 0.06, z + 0.02], [s * (x + 0.07), 0.0, z + 0.03]].map((q) => q.map((c) => c * h)), [r * h * 1.3, r * h, r * h * 0.6], { n: 6, seg: 9 }), () => ['skin', 'dark', 0.3]), mixed, LOOSE)); } });

export const WYRMS = KIND;
export const SCALED = { made: { skin: 'scales', fur: 'scales', inner: 'scales', dark: 'nap', horn: 'horn' } };
