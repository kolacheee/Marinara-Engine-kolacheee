// @ts-nocheck
// Animals that start from somebody else's model (bases/, with who made it) and are redrawn for this world: its body and
// joints stay, its picture is reduced to our four coat colours, and `style` says how far the shape leaves nature behind.
import * as THREE from 'three';
import { smooth } from './anatomy.js';
import { LOD } from './anime.js';
import { coatOf, headStand, shag } from './animals.js';
import { HORNS } from './fauna.js';
import { SHAPES } from './peoples.js';
import { TAILOR } from './folk.js';

const { V, m, lerp } = TAILOR, { pipe } = SHAPES;
const COAT = { kind: 6 }, LOOSE = { kind: 7 }, EYE = { kind: 5 }, sum = (a) => a.reduce((n, v) => n + v, 0);

/** the file's numbers: places, faces, how much of each colour and of each joint is in every corner */
function opened(B) {
  if (B.open) return B.open;
  const raw = Uint8Array.from(atob(B.data), (c) => c.charCodeAt(0)); let at = 0;
  const take = (Kind, n) => { const a = new Kind(raw.slice(at, at + n * Kind.BYTES_PER_ELEMENT).buffer); at += n * Kind.BYTES_PER_ELEMENT; return a; };
  return (B.open = B.parts.map(({ kind, n, t }) => {
    const P = Float32Array.from(take(Int16Array, n * 3), (v) => v / 8192), I = Array.from(take(Uint16Array, t * 3)), pair = take(Uint8Array, n), over = take(Uint8Array, n), who = take(Uint8Array, n * 3), much = take(Uint8Array, n * 3), J = B.bones.length, A = new Float32Array(n * (4 + J)), w = 4 + J;
    for (let i = 0; i < n; i++) { A[i * w + (pair[i] >> 2)] += 1 - over[i] / 255; A[i * w + (pair[i] & 3)] += over[i] / 255; for (let k = 0; k < 3; k++) A[i * w + 4 + who[i * 3 + k]] += much[i * 3 + k] / 255; }
    return { kind, P, I, A, w, shade: over };
  }));
}

/** which corners each corner is joined to; the ones on an open edge only to their neighbours along it */
function joined(I, n) {
  const E = new Map(), near = Array.from({ length: n }, () => []), rim = Array.from({ length: n }, () => []);
  for (let i = 0; i < I.length; i += 3) for (let k = 0; k < 3; k++) { const a = I[i + k], b = I[i + ((k + 1) % 3)], c = I[i + ((k + 2) % 3)], key = Math.min(a, b) * 65536 + Math.max(a, b); if (E.has(key)) E.get(key).push(c); else E.set(key, [c]); }
  for (const [key, c] of E) { const a = Math.floor(key / 65536), b = key % 65536; near[a].push(b); near[b].push(a); if (c.length !== 2) { rim[a].push(b); rim[b].push(a); } }
  return { E, near, rim };
}

/** every face in four and the whole rounded off (Loop); pin: thin skins keep their edges */
function finer({ P, I, A, w, ...rest }, pin) {
  const n = P.length / 3, { E, near, rim } = joined(I, n), all = n + E.size, Q = new Float32Array(all * 3), B = new Float32Array(all * w), id = new Map(), out = [];
  for (let i = 0; i < n; i++) {
    const L = rim[i].length ? rim[i] : near[i], k = L.length, b = rim[i].length ? (pin ? 0 : 0.25) : k === 3 ? 3 / 16 : 3 / 8;
    for (let c = 0; c < 3; c++) Q[i * 3 + c] = k ? P[i * 3 + c] * (1 - b) + (b / k) * sum(L.map((j) => P[j * 3 + c])) : P[i * 3 + c];
    for (let c = 0; c < w; c++) B[i * w + c] = A[i * w + c];
  }
  let at = n;
  for (const [key, c] of E) { const a = Math.floor(key / 65536), b = key % 65536; for (let k = 0; k < 3; k++) Q[at * 3 + k] = c.length === 2 ? 0.375 * (P[a * 3 + k] + P[b * 3 + k]) + 0.125 * (P[c[0] * 3 + k] + P[c[1] * 3 + k]) : (P[a * 3 + k] + P[b * 3 + k]) / 2; for (let k = 0; k < w; k++) B[at * w + k] = (A[a * w + k] + A[b * w + k]) / 2; id.set(key, at++); }
  const mid = (a, b) => id.get(Math.min(a, b) * 65536 + Math.max(a, b));
  for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i], I[i + 1], I[i + 2]], x = mid(a, b), y = mid(b, c), z = mid(c, a); out.push(a, x, z, x, b, y, z, y, c, x, y, z); }
  return { ...rest, P: Q, I: out, A: B, w };
}

/** colours run into larger, calmer fields: each corner takes on some of its neighbours' */
function calmer({ I, A, w, P }, times) { const { near } = joined(I, P.length / 3), t = new Float32Array(4); for (let k = 0; k < times; k++) for (let i = 0; i < near.length; i++) { t.fill(0); for (const j of near[i]) for (let c = 0; c < 4; c++) t[c] += A[j * w + c] / near[i].length; for (let c = 0; c < 4; c++) A[i * w + c] = (A[i * w + c] + t[c]) / 2; } }

/**
 * Bends the model towards this world's style. head, eye, ear, horn: how much larger; brow: how far the head's planes are
 * pushed; chest and waist: how much deeper and how much more drawn up; hoof: how much stouter the feet; k: all of it, 0 to 1
 */
export function bent(B, o) {
  const S = { head: 1, eye: 1, ear: 1, horn: 1, chest: 0, waist: 0, hoof: 1, slim: 1, muzzle: 1, ...o.style }, J = B.joints, root = V(...J.head), ears = (J.ears ?? []).map((q) => V(...q)), eyes = B.eyes.map((q) => V(...q.at)), er = B.eyes[0].r, d = V(0, 0, 0), front = J.foreL?.[0][2] ?? J.chest[2], rear = J.hindL?.[0][2] ?? J.hips[2];
  return (p, onHead) => {
    const s = p.x < 0 ? -1 : 1;
    if (onHead > 0) {
      for (const e of eyes) { const r = d.copy(p).sub(e).length() / er; if (r < 3.4) { const k = lerp(S.eye, 1, smooth(1.0, 3.4, r)); p.set(p.x, e.y + d.y * lerp(1, k, 0.8), e.z + d.z * k); } } // wider along the cheek, not further out of it
      for (const e of ears) { d.set(p.x * s, p.y, p.z).sub(e); const out = smooth(0, 0.03, d.length() - 0.01) * (d.y > -0.02 && p.x * s > e.x - 0.01 ? 1 : 0) * smooth(0.02, 0.06, Math.abs(p.x) - e.x * 0.55 + Math.max(0, p.y - e.y)); p.set((e.x + d.x * lerp(1, S.ear, out)) * s, e.y + d.y * lerp(1, S.ear, out), e.z + d.z * lerp(1, S.ear, out)); }
      d.copy(p).sub(root); const far = smooth(0.03, 0.3, d.z); d.z *= lerp(1, S.muzzle, far); p.copy(root).addScaledVector(d, lerp(1, S.head, onHead));
    }
    if (onHead < 1) {
      const body = 1 - onHead, deep = smooth(front - 0.3, front - 0.02, p.z) * smooth(0.45, 0.62, p.y), loin = smooth(rear, rear + 0.16, p.z) * smooth(front - 0.12, front - 0.3, p.z), low = smooth(0.8, 0.6, p.y);
      p.z += S.chest * 0.5 * deep * smooth(front, front + 0.12, p.z) * body; p.y -= S.chest * deep * low * smooth(0.42, 0.52, p.y) * body; p.y += S.waist * loin * low * smooth(0.4, 0.5, p.y) * body; p.x *= lerp(1, S.slim, loin * body);
      if (p.y < 0.12) { const back = p.z < (front + rear) / 2 || !J.foreL, side = s > 0 ? 'L' : 'R', at = J[(back ? 'hind' : 'fore') + side]; if (!at) return p; const c = V(Math.abs(at[3][0]), 0, at[3][2]), t = lerp(1, S.hoof, smooth(0.12, 0.05, p.y)); p.x = s * c.x + (p.x - s * c.x) * t; p.z = c.z + (p.z - c.z) * t; }
    }
    return p;
  };
}

/** where a leg's joints are in this model, in shoulder heights */
export const baseJoints = (B, front, s) => B.joints[(front ? 'fore' : 'hind') + (s > 0 ? 'L' : 'R')];

export function based(p, o, { tie, put }) {
  const B = o.base, { h } = o, { rig } = p, form = o.raw ? (q) => q : bent(B, o), v = V(0, 0, 0), S = o.style ?? {}, bones = B.bones.map((q) => rig.id[o.bones?.[q] ?? q] ?? rig.id.hips), H0 = B.bones.indexOf('head'), J0 = B.bones.indexOf('jaw');
  for (const part of opened(B)) {
    let q = { ...part, A: part.A.slice() }; const horn = part.kind === 'horn'; if (!horn && S.calm) calmer(q, S.calm); if (LOD.q > 0.6 && !B.fine) q = finer(q, B.pin); const n = q.P.length / 3, { A, w } = q, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), a = new Float32Array(n), b = new Float32Array(n);
    const root = horn && V(...B.joints.head);
    for (let i = 0; i < n; i++) {
      v.fromArray(q.P, i * 3); if (horn && S.horn !== 1) { const c = V(0.035 * Math.sign(v.x), 1.13, 0.68); v.sub(c).multiplyScalar(S.horn ?? 1).add(c); v.sub(root).multiplyScalar(S.head ?? 1).add(root); } else form(v, H0 < 0 ? 0 : A[i * w + 4 + H0] + A[i * w + 4 + J0]);
      v.multiplyScalar(h).toArray(pos, i * 3);
      if (horn) continue; const own = o.paint && (S.paint ?? 1), x = q.P[i * 3], y = q.P[i * 3 + 1], z = q.P[i * 3 + 2], [dark, fur, pale] = [0, 1, 3].map((c) => A[i * w + c]), mine = own ? o.paint(Math.abs(x), y, z, [dark, fur, pale]) : [0, 0, 0], C = [dark, fur, pale].map((c, k) => lerp(c, mine[k], own || 0)), top = C.indexOf(Math.max(...C)); // always our main colour and one other, so that no line shows where the other changes
      a[i] = TAILOR.SLOT.skin; b[i] = TAILOR.SLOT[['dark', o.second ?? 'fur', 'inner'][top]]; uv[i * 2] = Math.min(1, sum(C)); uv[i * 2 + 1] = 1;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(q.I); g.computeVertexNormals();
    if (!horn) { g.setAttribute('slot', new THREE.BufferAttribute(a, 1)); g.setAttribute('slot2', new THREE.BufferAttribute(b, 1)); }
    const from = p.d.position.length / 3, who = (P, i) => { const k = i - from; const L = []; for (let c = 0; c < B.bones.length; c++) if (A[k * w + 4 + c] > 0.004) L.push([bones[c], A[k * w + 4 + c]]); L.sort((x, y) => y[1] - x[1]); L.length = Math.min(3, L.length); const all = sum(L.map((x) => x[1])); return L.map(([j, x]) => [j, x / all]); };
    tie(p, who, () => put(p, g, horn ? m('horn', 'plain') : m('skin', 'plain', 'inner'), horn ? {} : COAT));
    if (!horn && o.fur && LOD.q > 0.35) { // layers of hair over the skin, tied to the same joints
      const legs = new Float32Array(n), P = g.attributes.position; for (let i = 0; i < n; i++) for (let c = 5; c < B.bones.length; c++) if (!B.bones[c].startsWith('tail')) legs[i] += A[i * w + 4 + c]; g.setAttribute('color', new THREE.BufferAttribute(legs, 1));
      const at = new Map(); for (let i = 0; i < n; i++) at.set(P.getX(i) + ':' + P.getY(i) + ':' + P.getZ(i), i);
      for (const [layer, kind] of coatOf(g, (x, y, z) => { const i = at.get(x + ':' + y + ':' + z); return o.fur(Math.abs(x / h), y / h, z / h, A[i * w + 4 + H0] + A[i * w + 4 + J0]) * h; }, o.flow)) { const R0 = layer.attributes.root, first = p.d.position.length / 3; tie(p, (Q, i) => { const k = i - first; return who(Q, at.get(R0.getX(k) + ':' + R0.getY(k) + ':' + R0.getZ(k)) + from); }, () => put(p, layer, m('skin', 'plain', 'inner'), { kind })); }
    }
    if (!horn && o.shag) { const near = V(0, 0, 0), P = g.attributes.position, owner = (Q) => { let best = 0, d = 9; for (let i = 0; i < n; i += 1) { const e = near.fromBufferAttribute(P, i).distanceToSquared(Q); if (e < d) { d = e; best = i; } } return who(Q, best + from); }; for (const s of o.shag) tie(p, owner, () => put(p, shag(null, g, null, s), m('skin', 'plain', 'inner'), LOOSE)); }
  }
  if (o.beads === 'none') return null;
  if (o.beads) tie(p, o.beads, () => { for (const { at, r } of B.eyes) { const [x, y, z] = at.map((c) => c * h), R0 = r * h; put(p, new THREE.SphereGeometry(R0, 14, 10).translate(x, y, z), m('dark', 'plain')); put(p, new THREE.SphereGeometry(R0 * 0.24, 8, 6).translate(x - Math.sign(x) * R0 * 0.3, y + R0 * 0.5, z + R0 * 0.76), m('linen', 'plain'), { kind: 3 }); } });
  else tie(p, 'head', () => { for (const { at, r } of B.eyes) { const s = Math.sign(at[0]), R0 = r * (S.eye ?? 1) * (S.head ?? 1) * h * (S.ball ?? 1), D = V(0.9 * s, 0.1, 0.36).normalize(), R = V(0, 1, 0).cross(D).normalize(), T = D.clone().cross(R), ball = new THREE.SphereGeometry(R0, 18, 12), P = ball.attributes.position, uv = ball.attributes.uv; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); uv.setXY(i, 0.5 + (v.dot(R) / R0) * 0.36, 0.5 + (v.dot(T) / R0) * 0.36); } ball.setAttribute('color', new THREE.BufferAttribute(new Float32Array(P.count).fill(0), 1)); const c = form(V(...at), 1).multiplyScalar(h).addScaledVector(D, -r * h * ((S.eye ?? 1) - 1) * 0.95); put(p, ball.translate(c.x, c.y, c.z), m('skin', 'plain', 'dark'), EYE); } });
  if (o.horns) tie(p, 'head', () => { const M = headStand(o); for (const q of HORNS[o.horns]) for (const s of q.one ? [1] : [1, -1]) put(p, pipe(q.pts.map(([x, y, z]) => [x * s, y, z]), q.r, { n: Math.max(10, q.pts.length * 2), seg: 9 }).applyMatrix4(M), m(q.slot ?? 'horn', 'plain')); });
  if (o.tail && !o.tail.own) tie(p, ['hips', ...rig.tail], () => { // a tail of ours: a dock with a brush of hair
    const T = pipe(o.tail.pts, o.tail.r, { n: 26, seg: 10, front: [0, 1, 0] }), n = T.attributes.position.count; for (const k of ['slot', 'slot2']) T.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n).fill(TAILOR.SLOT.skin), 1)); for (let i = 0; i < n; i++) T.attributes.uv.setXY(i, 0, 1);
    put(p, T, m('skin', 'plain'), COAT); if (o.tail.brush) put(p, shag(null, T, null, o.tail.brush), m('skin', 'plain', 'inner'), LOOSE);
  });
  return null;
}
