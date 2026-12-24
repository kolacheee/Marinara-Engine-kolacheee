// @ts-nocheck
// What no zoo has: griffons, owlbears, chimeras, dragons. Bodies and heads are measured outlines like the real animals'
// (form.js, skulls.js); wings, crests, second heads and bunches of tails are laid over them. Loaded before menagerie.js.
import * as THREE from 'three';
import { bodyOf, bone, flesh, hollow, lump, smooth } from './anatomy.js';
import { animal, coated, coatOf, headStand, shag } from './animals.js';
import { LOD, sheet } from './anime.js';
import { WORKSHOP } from './creatures.js';
import { standing } from './fauna.js';
import { TAILOR } from './folk.js';
import { along, FORMS } from './form.js';
import { SHAPES } from './peoples.js';
import { line, SKULLS } from './skulls.js';

const { V, m, lerp } = TAILOR, { pipe, swayed, flip } = SHAPES, { put, tie, both } = WORKSHOP, { abs, cos, hypot, max, min, PI, sin } = Math;
const LOOSE = { kind: 7 }, plain = (slot) => m(slot, 'plain'), mixed = m('skin', 'plain', 'inner'), none = () => 0;
const dice = (i) => { const v = sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };
/** a line through these points, in more and even steps */
export const eased = (pts, n) => new THREE.CatmullRomCurve3(pts.map((q) => V(...q))).getSpacedPoints(n - 1).map((q) => q.toArray());

// ---------------------------------------------------------------- bodies
const leg = (J, r) => [0, 1, 2].map((i) => [J[i], J[i + 1], r[i], r[i + 1], i ? 1 : 0.8]);
const SCALY = {
  trunk: along([[-0.66, 0.84, 0.6, 0.1], [-0.55, 0.96, 0.48, 0.19], [-0.35, 1.0, 0.47, 0.215], [-0.12, 0.98, 0.42, 0.215], [0.1, 1.0, 0.36, 0.24], [0.3, 1.04, 0.35, 0.25], [0.48, 1.04, 0.42, 0.22], [0.6, 0.98, 0.54, 0.15]]),
  neck: [[0.3, 1.04, 0.46, 0.56, 0.2], [0.46, 1.17, 0.7, 0.8, 0.165], [0.56, 1.38, 0.84, 1.08, 0.14], [0.64, 1.6, 0.92, 1.36, 0.125], [0.76, 1.78, 1.0, 1.56, 0.115], [0.88, 1.88, 1.08, 1.68, 0.11]],
  limbs: { fore: leg([[0.2, 0.74, 0.38], [0.29, 0.46, 0.22], [0.28, 0.13, 0.4], [0.29, 0.05, 0.46]], [0.18, 0.12, 0.07, 0.07]), hind: leg([[0.17, 0.7, -0.42], [0.29, 0.44, -0.2], [0.27, 0.19, -0.58], [0.28, 0.05, -0.44]], [0.25, 0.155, 0.075, 0.075]) },
  foreJ: [[0.2, 0.74, 0.38], [0.29, 0.46, 0.22], [0.28, 0.13, 0.4], [0.29, 0.05, 0.46]], hindJ: [[0.17, 0.7, -0.42], [0.29, 0.44, -0.2], [0.27, 0.19, -0.58], [0.28, 0.05, -0.44]],
  more: [], toes: 0.115,
};
Object.assign(FORMS, {
  griffon: { ...FORMS.lion, neck: [[0.16, 1.0, 0.48, 0.57, 0.16], [0.33, 1.1, 0.6, 0.68, 0.155], [0.45, 1.24, 0.7, 0.86, 0.14], [0.51, 1.36, 0.76, 1.02, 0.125]] },
  dragon: SCALY,
  tarrasque: {
    trunk: along([[-0.62, 0.72, 0.5, 0.14], [-0.52, 0.9, 0.36, 0.26], [-0.32, 1.02, 0.31, 0.33], [-0.05, 1.08, 0.28, 0.36], [0.2, 1.08, 0.29, 0.36], [0.4, 1.0, 0.35, 0.31], [0.54, 0.86, 0.46, 0.22]]),
    neck: [[0.3, 1.02, 0.42, 0.42, 0.26], [0.52, 1.06, 0.66, 0.54, 0.22], [0.7, 1.08, 0.82, 0.64, 0.19]],
    limbs: { fore: leg([[0.28, 0.72, 0.34], [0.42, 0.46, 0.24], [0.4, 0.14, 0.36], [0.41, 0.06, 0.44]], [0.21, 0.15, 0.1, 0.1]), hind: leg([[0.24, 0.62, -0.36], [0.38, 0.4, -0.16], [0.36, 0.17, -0.46], [0.37, 0.06, -0.34]], [0.27, 0.19, 0.1, 0.1]) },
    foreJ: [[0.28, 0.72, 0.34], [0.42, 0.46, 0.24], [0.4, 0.14, 0.36], [0.41, 0.06, 0.44]], hindJ: [[0.24, 0.62, -0.36], [0.38, 0.4, -0.16], [0.36, 0.17, -0.46], [0.37, 0.06, -0.34]], more: [], toes: 0.15,
  },
});

// ---------------------------------------------------------------- heads
const disc = (x, y) => hypot(x - 0.17, (y - 0.06) * 0.9);
Object.assign(SKULLS, {
  hawk: {
    lumps: [line([[-0.03, 0.12, -0.1, 0.12], [0.08, 0.24, -0.2, 0.19], [0.24, 0.285, -0.235, 0.215], [0.4, 0.262, -0.215, 0.2], [0.52, 0.21, -0.175, 0.162], [0.6, 0.165, -0.13, 0.122], [0.68, 0.15, -0.105, 0.095], [0.79, 0.125, -0.1, 0.075], [0.89, 0.07, -0.13, 0.055], [0.955, -0.01, -0.19, 0.038], [0.99, -0.1, -0.23, 0.02], [1.0, -0.17, -0.235, 0.008]], 0.05, 2.1), bone([0.065, 0.165, 0.66], [0.172, 0.17, 0.4], 0.03, 0.05, 0.03), hollow(lump(0.055, 0.085, 0.71, 0.016, 0.014, 0.026, 0.01), 0.008)],
    hinge: [0, -0.1, 0.42], jaw: [line([[0.42, -0.1, -0.205, 0.14], [0.56, -0.1, -0.185, 0.095], [0.7, -0.105, -0.175, 0.066], [0.82, -0.12, -0.17, 0.042], [0.88, -0.13, -0.16, 0.02]], 0.03, 2.1)],
    lip: [[0.5, -0.075], [0.66, -0.095], [0.8, -0.11], [0.89, -0.15], [0.94, -0.24], [1.05, -0.3]], lipW: 0.008,
    eye: { at: [0.158, 0.09, 0.485], r: 0.05, look: [0.84, 0.03, 0.54], open: [1.0, 0.74], slant: 0.3 }, pale: none, dim: none,
    coat: (x, y, z) => (z + 0.25 * max(0, y - 0.1) > 0.625 ? ['horn', 'dark', 0.85 * smooth(0.78, 0.98, z)] : z > 0.44 && y < 0.1 && abs(y - 0.02 + (z - 0.5) * 0.4) < 0.016 && z > 0.53 ? ['dark', 'dark', 0] : null),
  },
  owl: {
    lumps: [line([[-0.04, 0.2, -0.16, 0.2], [0.08, 0.33, -0.28, 0.33], [0.26, 0.385, -0.34, 0.405], [0.46, 0.37, -0.34, 0.42], [0.62, 0.3, -0.29, 0.37], [0.72, 0.2, -0.22, 0.27], [0.77, 0.08, -0.12, 0.14]], 0.06, 2.1), bone([0, 0.15, 0.755], [0.24, 0.27, 0.62], 0.04, 0.03, 0.06), hollow(lump(0.17, 0.06, 0.79, 0.12, 0.12, 0.05, 0.05), 0.05), bone([0, 0.09, 0.73], [0, 0.0, 0.865], 0.07, 0.058, 0.02), bone([0, 0.0, 0.865], [0, -0.12, 0.9], 0.056, 0.036, 0.02), bone([0, -0.12, 0.9], [0, -0.21, 0.865], 0.034, 0.004, 0.015)],
    eye: { at: [0.172, 0.06, 0.665], r: 0.088, look: [0.2, 0, 0.98], open: [1.0, 0.86], slant: 0.18 },
    ears: { at: [0.24, 0.29, 0.4], tip: [0.42, 0.62, 0.22], w: 0.075, fold: 0.7, point: 1, open: [0.3, 0, 1], pale: 0.4 }, pale: none, dim: none,
    coat: (x, y, z) => { if (x < 0.075 && z > 0.77 + 0.5 * max(0, x - 0.045) && y < 0.12) return ['horn', 'dark', 0.8 * smooth(0, -0.12, y)]; if (z < 0.5) return null; const r = disc(x, y); return r < 0.215 ? ['inner', 'dark', 0.75 * smooth(0.14, 0.1, r) + 0.25 * smooth(0.5, 1, sin(Math.atan2(y - 0.06, x - 0.17) * 26))] : r < 0.25 ? ['fur', 'dark', 0.7] : null; },
  },
  dragon: {
    lumps: [line([[-0.04, 0.12, -0.13, 0.13], [0.06, 0.21, -0.21, 0.2], [0.2, 0.25, -0.24, 0.225], [0.33, 0.235, -0.21, 0.2], [0.45, 0.17, -0.145, 0.15], [0.58, 0.118, -0.115, 0.118], [0.74, 0.095, -0.1, 0.102], [0.87, 0.1, -0.095, 0.1], [0.95, 0.075, -0.09, 0.078], [1.0, 0.0, -0.06, 0.03]], 0.05, 2.5), bone([0.055, 0.155, 0.58], [0.19, 0.215, 0.27], 0.034, 0.06, 0.035), bone([0.15, -0.04, 0.46], [0.22, -0.02, 0.18], 0.04, 0.06, 0.05), lump(0.052, 0.09, 0.89, 0.038, 0.036, 0.055, 0.03), hollow(lump(0.072, 0.095, 0.93, 0.016, 0.014, 0.028, 0.012), 0.01), bone([0, 0.12, 0.52], [0, 0.11, 0.8], 0.026, 0.02, 0.03)],
    hinge: [0, -0.1, 0.22], jaw: [line([[0.2, -0.1, -0.265, 0.17], [0.4, -0.09, -0.215, 0.13], [0.6, -0.08, -0.17, 0.095], [0.8, -0.075, -0.16, 0.084], [0.92, -0.07, -0.165, 0.066], [0.97, -0.08, -0.13, 0.03]], 0.03, 2.4), bone([0, -0.15, 0.9], [0, -0.22, 0.86], 0.03, 0.008, 0.02)],
    lip: [[0.26, -0.05], [0.42, -0.105], [0.6, -0.08], [0.76, -0.095], [0.9, -0.075], [1.05, -0.06]], lipW: 0.008,
    eye: { at: [0.15, 0.115, 0.44], r: 0.042, look: [0.8, 0.12, 0.6], open: [1.0, 0.6], slant: 0.4, pupil: 'slit' },
    teeth: [[0.07, -0.085, 0.9, -0.07, 0.016], [0.082, -0.095, 0.8, -0.05, 0.013], [0.09, -0.095, 0.7, -0.045, 0.012], [0.1, -0.09, 0.6, -0.04, 0.011], [0.055, -0.09, 0.93, 0.06, 0.013, 1], [0.078, -0.1, 0.75, 0.04, 0.011, 1], [0.088, -0.095, 0.65, 0.035, 0.01, 1]],
    horns: [{ pts: [[0.12, 0.2, 0.18], [0.2, 0.3, -0.0], [0.27, 0.35, -0.26], [0.27, 0.45, -0.54], [0.22, 0.62, -0.72]], r: [0.074, 0.064, 0.048, 0.028, 0.003] }, ...[[0.21, 0.02, 0.2, 0.2], [0.2, -0.09, 0.22, 0.24], [0.17, -0.19, 0.24, 0.18]].map(([x, y, z, l]) => ({ pts: [[x - 0.04, y, z], [x + l * 0.35, y, z - l * 0.6], [x + l * 0.5, y + 0.03, z - l * 1.3]], r: [0.036, 0.026, 0.002] })), { pts: [[0.05, 0.12, 0.86], [0.055, 0.17, 0.86], [0.055, 0.215, 0.82]], r: [0.026, 0.018, 0.002] }],
    pale: (x, y, z) => 0.9 * smooth(-0.1, -0.15, y), dim: (x, y, z) => 0.6 * smooth(0.15, 0.22, y) * smooth(0.1, 0.03, x),
  },
});
SKULLS.brute = { ...SKULLS.dragon, horns: [{ pts: [[0.16, 0.16, 0.2], [0.36, 0.22, 0.14], [0.5, 0.2, 0.32], [0.5, 0.26, 0.62]], r: [0.085, 0.075, 0.05, 0.004] }, { pts: [[0, 0.09, 0.86], [0, 0.2, 0.88], [0, 0.33, 0.82]], r: [0.05, 0.034, 0.003], one: 1 }] };

// ---------------------------------------------------------------- laid over a body
const side = (p, s) => (s > 0 ? ['wingL', 'tipL'] : ['wingR', 'tipR']);
/** one feather from a to b, lying in the plane that `up` stands on */
export const quill = (a, d, l, w, up, curl, tint) => {
  const across = V(0, 0, 0).crossVectors(d, up).normalize(), top = V(0, 0, 0).crossVectors(across, d).normalize(), g = sheet(4, LOD.q > 0.6 ? 9 : 4, (u, v) => {
    const e = (u - 0.5) * 2, k = (v < 0.12 ? 0.35 + v * 5.4 : v > 0.8 ? Math.sqrt(max(0.0004, 1 - ((v - 0.8) / 0.2) ** 2)) : 1) * w * (e < 0 ? 0.8 : 1.05);
    return V(0, 0, 0).copy(a).addScaledVector(d, v * l).addScaledVector(across, e * k + curl * l * v * v).addScaledVector(top, (0.22 * w * (1 - e * e)) - 0.05 * l * v * v).toArray();
  }); const U = g.attributes.uv, t = new Float32Array(U.count); for (let i = 0; i < t.length; i++) t[i] = U.getY(i); return coated(g, (x, y, z, i) => tint(t[i]));
};
/**
 * A wing of feathers: long ones fanned from the hand, shorter ones along the arm, rows of small ones over their roots.
 * S, W, F: shoulder, wrist, the way the hand points. cols: [arm and small feathers, long feathers, their tips]
 */
export const plumed = (S, W, F, { cols = ['skin', 'fur', 'dark'], long = 1 } = {}) => (p) => both((s) => {
  const [a, b, c] = flip([S, W, F], s).map((q) => V(...q)), arm = b.clone().sub(a), hand = c.clone().sub(b), span = (arm.length() + hand.length()) * long, tip = b.clone().addScaledVector(hand, 0.42), out = hand.clone().normalize(), back = V(0.1 * s, -0.62, -0.78).normalize(), up = V(0, 0, 0).crossVectors(back, arm).multiplyScalar(s).normalize(); if (up.y < 0 && abs(up.x) < 0.3) up.negate();
  tie(p, side(p, s), () => {
    const fan = (n, from, to, l0, l1, w, lift, tint, k0 = 0) => { for (let i = 0; i < n; i++) { const t = i / (n - 1), u = lerp(from, to, t), o = u < 1 ? a.clone().addScaledVector(arm, u) : b.clone().lerp(tip, u - 1), k = smooth(0.75, 2.05, u), d = back.clone().lerp(out, k * 0.93).addScaledVector(arm, (1 - k) * -0.12 * (1 - u)).normalize(); o.addScaledVector(up, lift + i * 0.0012).addScaledVector(d, -0.015 * span); put(p, swayed(quill(o, d, span * lerp(l0, l1, smooth(0.9, 1.9, u)) * (1 - 0.1 * smooth(1.8, 2, u)) * (0.96 + 0.08 * dice(i + n + k0)), span * w, up, 0.05 * -s * k, tint), 0.12), mixed, LOOSE); } };
    fan(11, 1.0, 2, 0.4, 0.66, 0.036, 0, (v) => [cols[1], cols[2], 0.9 * smooth(0.5, 0.95, v)]); fan(12, 0.06, 0.98, 0.36, 0.42, 0.04, 0.006, (v) => [cols[1], cols[2], 0.6 * smooth(0.7, 0.95, v)]);
    fan(18, 0.04, 1.9, 0.24, 0.32, 0.034, 0.016, (v) => [cols[0], cols[1], 0.75 * smooth(0.55, 0.9, v)]); fan(20, 0.03, 1.95, 0.15, 0.18, 0.03, 0.026, (v) => [cols[0], cols[1], 0.4 * smooth(0.6, 0.95, v)]); fan(22, 0, 2, 0.08, 0.09, 0.024, 0.034, () => [cols[0], cols[1], 0]);
  });
  tie(p, ['chest', ...side(p, s)], () => { const g = coated(pipe([a.toArray(), a.clone().lerp(b, 0.5).addScaledVector(up, 0.03).toArray(), b.toArray(), tip.toArray()], [span * 0.055, span * 0.04, span * 0.028, 0.01], { n: 26, seg: 10 }), () => [cols[0], cols[1], 0]); put(p, g, mixed, LOOSE); if (LOD.q > 0.35) put(p, shag(null, g, null, { n: 420, l: span * 0.075, w: span * 0.017, lift: 0.16, curl: 0.1, stray: 0.2, where: () => 1, flow: () => [back.x, back.y, back.z], tone: (x, y, z, k) => [cols[0], cols[1], 0.35 * k * k] }), mixed, LOOSE); });
});
/** A wing of skin between long fingers. F: where the fingers end, the last one at the flank */
export const leather = (S, W, F, { cols = ['fur', 'inner', 'skin'], bay = 0.24, stout = 1 } = {}) => (p) => both((s) => tie(p, ['chest', ...side(p, s)], () => {
  const a = V(...S), b = V(...W), span = a.distanceTo(b) + b.distanceTo(V(...F[0])), k = span * 0.05 * stout, bent = (q, t) => b.clone().lerp(V(...q), t).add(V(0, span * 0.045 * sin(t * PI), 0));
  const g = sheet(LOD.q > 0.6 ? 48 : 20, LOD.q > 0.6 ? 10 : 5, (u, v) => { const n = F.length - 1, x = u * n, i = min(n - 1, Math.floor(x)), t = x - i, end = bent(F[i], v).lerp(i + 1 === n ? b.clone().lerp(a, 0.98 * min(1, 1.0)).lerp(V(...F[n]), v) : bent(F[i + 1], v), t), sag = sin(t * PI); end.lerp(b, bay * sag * v * v); end.y -= span * 0.02 * sag * v; end.z -= span * 0.06 * sag * v; return [end.x * s, end.y, end.z]; });
  const U = g.attributes.uv, n = F.length - 1, T = Array.from({ length: U.count }, (_, i) => [U.getX(i) * n % 1, U.getY(i)]);
  put(p, swayed(coated(g, (x, y, z, i) => [cols[0], cols[1], 0.7 * sin(T[i][0] * PI) * smooth(0.1, 0.8, T[i][1])]), 0.1), m('fur', 'membrane', 'inner'), LOOSE);
  const bony = (pts, r, slot = cols[2]) => put(p, pipe(flip(pts.map((q) => (q.toArray ? q.toArray() : q)), s), r, { n: pts.length * 5, seg: 9 }), m(slot, 'plain', slot), LOOSE);
  bony([a, a.clone().lerp(b, 0.45).add(V(0, span * 0.03, -span * 0.02)), b], [k * 1.5, k * 1.05, k * 0.8]); for (const q of F.slice(0, -1)) bony([bent(q, 0), bent(q, 0.35), bent(q, 0.7), bent(q, 1.01)], [k * 0.72, k * 0.5, k * 0.34, 0.003]); bony([b, b.clone().add(V(0.02, span * 0.05, span * 0.02)), b.clone().add(V(0.0, span * 0.09, span * 0.065))], [k * 0.6, k * 0.42, 0.002], 'horn');
}));
/** spines along the back: pts on the skin's ridge, size there */
export const spines = (pts, h, n, slot = 'horn', lean = 0.6) => (p) => {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => V(...q))), R = p.rig, list = ['hips', 'chest', 'neck', 'head', ...(R.tail ?? [])];
  tie(p, list, () => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, q = c.getPointAt(t), T = c.getTangentAt(t), N = V(0, T.z, -T.y).multiplyScalar(T.z < 0 ? -1 : 1), l = h * (0.35 + 0.65 * sin(min(1, t * 1.15 + 0.08) * PI) ** 0.7) * (0.9 + 0.2 * dice(i)), e = (k, b) => [0, q.y + N.y * l * k - T.y * b * l, q.z + N.z * l * k - T.z * b * l]; put(p, pipe([e(-0.2, -0.05 * lean), e(0.45, 0.3 * lean * -Math.sign(T.z) * -Math.sign(T.z)), e(1, 0.9 * lean)], [l * 0.24, l * 0.16, 0.002], { n: 6, seg: 7 }), m(slot, 'plain', slot), LOOSE); } });
};
/** Another head on the same shoulders. o: skull, form (the neck), paint, headAt, headL; X: where all of it goes */
export const secondHead = (o, X, weigh) => (p) => {
  const rig = { ...p.rig, legs: [], tail: [] }, q = new Proxy(p, { get: (t, k) => (k === 'rig' ? rig : typeof t[k] === 'function' ? t[k].bind(t) : t[k]) }), carry = (P) => weigh(P, p.rig.id);
  animal(q, o, { tie: (_, who, fn) => tie(p, carry, fn), put: (_, g, ...rest) => put(p, g.applyMatrix4(X), ...rest) });
};
/** a tail thick with fur, for those that have several; tip: the colour of its end */
export const bushy = (pts, r, l, tint, tied) => (p) => tie(p, tied, () => {
  const g = pipe(pts, r, { n: LOD.q > 0.6 ? 26 : 12, seg: LOD.q > 0.6 ? 14 : 8 }), U = g.attributes.uv, t = Float32Array.from({ length: U.count }, (_, i) => U.getY(i)), P = g.attributes.position, at = new Map(); for (let i = 0; i < P.count; i++) { at.set(P.getX(i) + ':' + P.getY(i) + ':' + P.getZ(i), t[i]); U.setY(i, 1); }
  coated(g, (x, y, z, i) => tint(t[i])); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(P.count), 1)); const c = new THREE.CatmullRomCurve3(pts.map((q) => V(...q)));
  put(p, g, mixed, { kind: 6 }); if (LOD.q > 0.35) for (const [q, kind] of coatOf(g, (x, y, z) => l * smooth(0, 0.25, at.get(x + ':' + y + ':' + z) ?? 0.5), (x, y, z) => c.getTangent(min(1, max(0, at.get(x + ':' + y + ':' + z) ?? 0.5))).toArray())) put(p, q, mixed, { kind });
});
/** the striped cloth a sphinx wears */
export const nemes = (o, cols = ['accent', 'trim']) => (p) => tie(p, ['head', 'neck'], () => {
  const f = bodyOf([lump(0, 0.12, 0.2, 0.41, 0.37, 0.38, 0.06), bone([0.36, 0.0, 0.2], [0.38, -0.72, 0.36], 0.13, 0.17, 0.14, 0.7), bone([0, 0.05, -0.05], [0, -0.6, -0.26], 0.3, 0.24, 0.16), hollow(lump(0, -0.08, 0.68, 0.29, 0.42, 0.36, 0.03), 0.02)]), g = flesh(f, [[-0.62, -1.0, -0.6], [0.62, 0.55, 0.66]], LOD.q > 0.6 ? 0.028 : 0.05);
  coated(g, (x, y, z) => { const band = abs(y - 0.33 - 0.1 * x * x) < 0.05 && z > 0.36; return band ? [cols[1], cols[1], 0] : [cols[0], cols[1], sin((y > 0.05 ? Math.atan2(z - 0.6, y + 0.15) * 0.42 : y - 0.05) * 62) > 0 ? 1 : 0]; }); put(p, g.applyMatrix4(headStand(o)), mixed, { kind: 6 });
});

// ---------------------------------------------------------------- the creatures
const plume = (where, o = {}) => ({ n: 620, l: 0.11, w: 0.024, lift: 0.14, curl: 0.12, stray: 0.22, flow: (x, y, z) => [x * 0.4, -0.75, -1], where, ...o });
/** a scaly hide with a plated belly and a darker back */
export const plated = (low, bands, back = 0.9) => (x, y, z, leg) => {
  const front = z > 0.42 ? smooth(-0.02, 0.05, (z - 0.42) * 1.25 - (y - 0.62) * 0.55 - 0.02 + (y > 1.2 ? (1.2 - y) * -0.12 : 0)) : 0, under = smooth(low + 0.03, low - 0.03, y - (z < -0.6 ? (-0.6 - z) * -0.18 : 0)) * smooth(0.19, 0.14, abs(x)), belly = max(front * smooth(0.13, 0.095, abs(x)), under) * (1 - leg);
  if (belly > 0.02) { const k = sin((z > 0.42 && y > 0.55 ? y * 1.0 - z * 0.25 : z) * bands); return k > 0.8 ? ['inner', 'fur', 0.65 * belly] : ['skin', 'inner', belly]; }
  return ['skin', 'fur', back * max(smooth(0.13, 0.03, abs(x)) * smooth(0.75, 0.95, y) * (1 - leg), 0.45 * smooth(0.45, 0.9, sin(z * 9 + sin(y * 7) * 1.4)) * smooth(0.55, 0.85, y))];
};
export const MIXED = {
  griffon: standing(0.98, { form: 'griffon', skull: 'hawk', len: 0.67, chest: 0.26, waist: 0.21, hip: 0.21, leg: 0.054, stance: 0.11, headL: 0.5, headS: 1.3, headAt: [0, 1.22, 0.58], headRot: [0.2, 0, 0], neckR: 0.16, claws: 0.2, pawK: 1.1, fore: { claws: 1.1, pawK: 1.15 },
    paint: (x, y, z, leg) => { const front = smooth(0.06, 0.2, z + 0.12 * (y - 0.7) + 0.03 * sin(y * 40) + 0.02 * sin(x * 60)); if (leg > 0.3 && z > 0 && y < 0.46) return ['inner', 'horn', smooth(0.44, 0.36, y)]; return front > 0.02 ? ['skin', 'inner', front] : ['skin', 'inner', 0.8 * smooth(0.6, 0.52, y) * smooth(0.12, 0.06, abs(x)) * (1 - leg)]; },
    fur: (x, y, z) => (z > 0.1 || y < 0.06 ? 0 : 0.014), shag: [plume((x, y, z) => smooth(0.05, 0.2, z) * smooth(0.4, 0.55, y), { n: 1150, l: 0.13, w: 0.026 })],
    tail: { pts: [[0, 0.9, -0.44], [0, 0.82, -0.62], [0, 0.62, -0.82], [0, 0.5, -1.02], [0, 0.55, -1.2]], r: [0.034, 0.026, 0.022, 0.02, 0.018] } }),
  hippogriff: { h: 1.36, form: 'horse', skull: 'hawk', len: 0.62, chest: 0.3, waist: 0.28, hip: 0.29, leg: 0.036, stance: 0.1, foot: 'hoof', hoofs: 'dark', headL: 0.52, headS: 1.5, headAt: [0, 1.68, 0.76], headRot: [0.28, 0, 0], neckR: 0.15, stride: 0.05, pace: 1.1, fore: { foot: 'paw', claws: 1.2, pawK: 1.35 },
    paint: (x, y, z, leg) => { if (z < -0.55 && y > 0.5) return ['fur', 'fur', 1]; if (leg > 0.3 && z > 0 && y < 0.72) return ['inner', 'horn', smooth(0.7, 0.56, y)]; const front = smooth(0.1, 0.28, z + 0.1 * (y - 1) + 0.04 * sin(y * 30) + 0.02 * sin(x * 50)); return front > 0.02 ? ['skin', 'inner', front] : ['skin', 'fur', leg * smooth(0.72, 0.46, y)]; },
    tail: { pts: [[0, 1.2, -0.5], [0, 1.14, -0.585], [0, 0.9, -0.62], [0, 0.7, -0.62], [0, 0.5, -0.61]], r: [0.026, 0.034, 0.034, 0.03, 0.01], slot2: 'fur' },
    shag: [plume((x, y, z) => smooth(0.12, 0.28, z) * smooth(0.66, 0.85, y), { n: 1300, l: 0.15, w: 0.03 }), { n: 420, l: 0.5, w: 0.012, slot: 'fur', lift: 0.03, curl: 0.12, stray: 0.1, where: (x, y, z) => smooth(-0.52, -0.56, z) * smooth(0.62, 0.7, y), flow: () => [0, -1, -0.1], hang: 0.85 }] },
  dragon: standing(1.0, { form: 'dragon', skull: 'dragon', len: 0.92, chest: 0.32, waist: 0.24, hip: 0.27, leg: 0.075, stance: 0.28, headL: 0.62, headS: 1.5, headAt: [0, 1.79, 0.98], headRot: [0.2, 0, 0], neckR: 0.13, claws: 1.1, stride: 0.08, dimSlot: 'fur', paint: plated(0.45, 46),
    tail: { pts: eased([[0, 0.76, -0.6], [0.02, 0.62, -0.95], [0.08, 0.36, -1.35], [0.22, 0.2, -1.75], [0.44, 0.12, -2.12], [0.56, 0.1, -2.5], [0.5, 0.13, -2.86]], 9), r: [0.2, 0.17, 0.14, 0.115, 0.095, 0.075, 0.055, 0.036, 0.012] } }),
  tarrasque: standing(1.2, { form: 'tarrasque', skull: 'brute', len: 0.95, chest: 0.4, waist: 0.36, hip: 0.36, leg: 0.11, stance: 0.4, headL: 0.72, headS: 2, headAt: [0, 0.94, 0.72], headRot: [0.1, 0, 0], neckR: 0.22, claws: 1.2, stride: 0.07, dimSlot: 'fur', paint: plated(0.42, 34, 0.7),
    tail: { pts: eased([[0, 0.62, -0.54], [0, 0.5, -0.85], [0.06, 0.32, -1.2], [0.2, 0.18, -1.55], [0.42, 0.13, -1.82]], 6), r: [0.26, 0.21, 0.155, 0.115, 0.08, 0.02] } }),
};
/** a humped shell over the back, set with thorns; h: shoulder height */
export const carapace = (h, slot = 'fur', rim = 'horn') => (p) => tie(p, ['hips', 'chest'], () => {
  const knobs = []; for (let r = 0; r < 5; r++) for (let i = -2; i <= 2; i++) { const z = 0.36 - r * 0.2 + (i % 2 ? 0.1 : 0), a = i * 0.48; knobs.push([sin(a) * 0.43 * cos(z * 1.5 + 0.1), 0.82 + cos(a) * 0.37 * (1 - 0.7 * (z + 0.05) ** 2), z, a]); }
  const f = bodyOf([lump(0, 0.8, -0.06, 0.46, 0.38, 0.66, 0.05), ...knobs.filter((q) => q[0] >= 0).map(([x, y, z]) => lump(x, y, z, 0.105, 0.075, 0.1, 0.045)), { ...lump(0, 0.35, 0, 0.9, 0.36, 1.2), cut: 1, k: 0.04 }]), g = flesh(f, [[-0.62, 0.6, -0.85], [0.62, 1.34, 0.72]], LOD.q > 0.6 ? 0.03 : 0.06).scale(h, h, h);
  coated(g, (x, y, z) => { const near = min(...knobs.map((q) => hypot(x / h - q[0], y / h - q[1], z / h - q[2]))); return y / h < 0.75 ? [rim, slot, 0.4] : [slot, 'dark', 0.75 * smooth(0.075, 0.13, near)]; }); put(p, g, mixed, { kind: 6 });
  for (const [x, y, z, a] of knobs) { const l = 0.2 * (1 - abs(a) * 0.35), n = [sin(a) * 0.9, cos(a), -0.35]; put(p, pipe([[x, y, z], [x + n[0] * l * 0.5, y + n[1] * l * 0.55, z + n[2] * l * 0.3], [x + n[0] * l, y + n[1] * l, z + n[2] * l]].map((q) => q.map((c) => c * h)), [0.062 * h, 0.04 * h, 0.003], { n: 7, seg: 8 }), plain(rim), LOOSE); }
});

/** a snake's head at the end of a tail; at: where, look: which way it faces */
export const snakehead = (at, look, L, bone0) => (p) => tie(p, bone0, () => {
  const M = new THREE.Matrix4().lookAt(V(...look), V(0, 0, 0), V(0, 1, 0)).scale(V(L, L, L)).setPosition(...at);
  const f = bodyOf([lump(0, 0.02, 0.1, 0.17, 0.13, 0.3, 0.05), lump(0.13, 0.0, 0.1, 0.13, 0.12, 0.2, 0.08), bone([0, 0.0, 0.3], [0, -0.02, 0.66], 0.13, 0.08, 0.08, 1.2), bone([0.1, 0.09, 0.2], [0.09, 0.07, 0.42], 0.05, 0.03, 0.05), hollow(lump(0, -0.05, 0.6, 0.3, 0.012, 0.34), 0.012)]);
  const g = coated(flesh(f, [[-0.34, -0.2, -0.26], [0.34, 0.24, 0.82]], LOD.q > 0.6 ? 0.03 : 0.055), (x, y) => ['accent', 'inner', smooth(-0.03, -0.07, y)]); put(p, g.applyMatrix4(M), mixed, { kind: 6 });
  for (const s of [-1, 1]) { put(p, new THREE.SphereGeometry(0.045, 10, 8).translate(s * 0.13, 0.075, 0.36).applyMatrix4(M), plain('glow'), { kind: 3 }); put(p, new THREE.SphereGeometry(0.026, 8, 6).scale(0.5, 1.3, 1).translate(s * 0.163, 0.078, 0.375).applyMatrix4(M), plain('dark')); }
});
