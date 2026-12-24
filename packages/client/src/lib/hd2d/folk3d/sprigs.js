// @ts-nocheck
// Leaves by the handful: bent blades of two greens set round the points given to them.
import * as THREE from 'three';
import { coated } from './animals.js';
import { LOD } from './anime.js';
import { TAILOR } from './folk.js';
import { SHAPES } from './peoples.js';

const { V, m, lerp } = TAILOR, { swayed } = SHAPES, { cos, PI, sin } = Math, mixed = m('skin', 'plain', 'inner');
const dice = (i) => { const v = sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };
/** one leaf: from its stalk along d, folded at the middle rib, its tip hanging. Rows across: edge, rib, edge */
export const leaf = (at, d, l, w, seed = 0, droop = 0.35, rows = 5, out = null) => {
  const D = V(...d).normalize(), S = V(-D.z, 0.15 * sin(seed * 5), D.x).normalize(), N = S.clone().cross(D).normalize(); if (N.y < 0) N.negate(); const flat = S.clone().cross(D).dot(N) > 0;
  const soft = out ? V(...out).normalize().add(V(0, 0.35, 0)) : V(0, 0, 0), P = [], M = [], U = [], I = [];
  for (let i = 0; i <= rows; i++) { const t = i / rows, k = w * sin(PI * (0.06 + 0.94 * t) ** 0.8) ** 0.9, c = V(...at).addScaledVector(D, l * t).add(V(0, -droop * l * t * t, 0)); for (const e of [-1, 0, 1]) { const q = c.clone().addScaledVector(S, e * k).addScaledVector(N, Math.abs(e) * k * 0.35), n = N.clone().addScaledVector(S, -e * 0.45).addScaledVector(soft, 0.9).normalize(); P.push(q.x, q.y, q.z); M.push(n.x, n.y, n.z); U.push((e + 1) / 2, t); } if (i) for (const e of [0, 1]) { const a = (i - 1) * 3 + e, b = i * 3 + e; if (flat) I.push(a, a + 1, b, a + 1, b + 1, b); else I.push(a, b, a + 1, a + 1, b, b + 1); } }
  return { P, M, U, I };
};
/** many leaves in one piece */
export const leaves = (list) => { const P = [], M = [], U = [], I = [], T = []; for (const [q, tone] of list) { const o = P.length / 3; P.push(...q.P); M.push(...q.M); U.push(...q.U); for (const i of q.I) I.push(i + o); for (let i = 0; i < q.P.length / 3; i++) T.push(tone, q.U[i * 2], q.U[i * 2 + 1]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(M, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return [g, T]; };
/** a cloud of leaves round these points */
export const leafy = (p, put, pts, { n = 60, r = 0.2, l = 0.1, w = 0.4, seed = 0, slots = ['fur', 'accent'], sway = 0.15 } = {}) => {
  const L = [], many = Math.round(n * (LOD.q > 0.6 ? 1 : 0.5)), big = LOD.q > 0.6 ? 1 : 1.35;
  for (let i = 0; i < many; i++) { const c = pts[i % pts.length], y = 1 - ((i + 0.5) / many) * 1.75, a = i * 2.4 + seed, k = Math.max(0, 1 - y * y) ** 0.5, d = [sin(a) * k, y, cos(a) * k], f = r * (0.45 + 0.55 * dice(i + seed)); L.push([leaf([c[0] + d[0] * f, c[1] + d[1] * f * 0.8, c[2] + d[2] * f], [d[0] + (dice(i) - 0.5) * 0.6, d[1] * 0.6 + 0.1, d[2] + (dice(i + 2) - 0.5) * 0.6], l * big * lerp(0.75, 1.25, dice(i + 7)), l * w * big * 0.5, i, 0.4, LOD.q > 0.6 ? 4 : 2, d), dice(i + 3)]); }
  const [g, T] = leaves(L); put(p, swayed(coated(g, (x, y, z, i) => [slots[0], slots[1], 0.75 * T[i * 3] + 0.25 * (Math.abs(T[i * 3 + 1] - 0.5) < 0.1 ? 1 : 0)]), sway), mixed, { kind: 7 });
};

