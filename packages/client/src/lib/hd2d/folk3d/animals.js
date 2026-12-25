// @ts-nocheck
// Animals with muscles and bones: shoulder blades, thighs, hocks, a real skull. Everything is a lump of one field and gets
// one skin (anatomy.js); the coat is laid over it by the shader (surface.js). Shapes were checked against photographs.
//
// A head is described lying along z from the back of the skull (0) to the tip of the nose (1), y up, with its length as 1.
import * as THREE from 'three';
import { bodyOf, bone, flesh, hollow, lump, smooth, nearby } from './anatomy.js';
import { LOD, sheet } from './anime.js';
import { carriedBy } from './beast-motion.js';
import { SHAPES } from './peoples.js';
import { FORMS, legOf, lids, limbsOf, ribs } from './form.js';
import { SKULLS } from './skulls.js';
import { HORNS } from './fauna.js';
import { TAILOR } from './folk.js';

const { V, m, lerp, SLOT } = TAILOR, { pipe } = SHAPES, PI = Math.PI;
const COAT = { kind: 6 }, LOOSE = { kind: 7 }, EYE = { kind: 5 }, both = [-1, 1], flat = (slot) => m(slot, 'plain');
const mid = (a, b, t) => a.map((x, i) => lerp(x, b[i], t)), off = (a, x, y, z) => [a[0] + x, a[1] + y, a[2] + z];

/** an ear with a back and a hollow, in the head's own measure */
function ear(p, put, q, s) {
  const { at, tip, w, fold, point, open } = q, A = V(at[0] * s, at[1], at[2]), T = V(tip[0] * s, tip[1], tip[2]), along = T.clone().sub(A), O = V(open[0] * s, open[1], open[2]).addScaledVector(along, -V(open[0] * s, open[1], open[2]).dot(along) / along.lengthSq()).normalize(), side = V(0, 0, 0).crossVectors(along, O).normalize();
  const wide = (v) => w * lerp(Math.sqrt(Math.max(0, 1 - (v * 1.45 - 0.45) ** 2)), Math.sin(Math.min(1, v * 1.7 + 0.35) * PI * 0.5) * (1 - v ** 1.7), point) + w * 0.02;
  for (const back of [1, 0]) {
    const g = sheet(12, 12, (u, v) => { const a = (u - 0.5) * PI * (0.75 + fold * 0.6), r = wide(v), c = V(0, 0, 0).copy(A).addScaledVector(along, v - 0.06).addScaledVector(side, Math.sin(a) * r).addScaledVector(O, -Math.cos(a) * r * fold - along.length() * 0.12 * Math.sin(v * PI) + (back ? -0.1 * w * (1 - v ** 3) * Math.cos(a) : 0)); return [c.x, c.y, c.z]; });
    const N = g.attributes.normal, way = Math.sign(N.getX(80) * O.x + N.getY(80) * O.y + N.getZ(80) * O.z) * (back ? -1 : 1); if (way < 0) for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i));
    const U = g.attributes.uv; for (let i = 0; i < U.count; i++) { const e = Math.abs(U.getX(i) - 0.5) * 2, v = U.getY(i); U.setXY(i, back ? 0 : (q.pale ?? 0.95) - 0.6 * smooth(0.72, 1, Math.max(e, v)), back ? 1 : lerp(0.35, 1, Math.max(smooth(0.3, 1, e), smooth(0.1, 0.9, v)))); }
    put(g, m('skin', 'plain', 'inner'), LOOSE);
  }
}

/** something flat and thin on a head, an elephant's ear or a frill: at(u, v) from where it grows to its rim; a skin on both sides */
function leaf(put, q, s) {
  const { at, thick = 0.02, nu = 26, nv = 10, tone = () => 0, slot2 = 'inner' } = q, P = (u, v) => { const a = at(u, v); return V(a[0] * s, a[1], a[2]); }, e = 0.02, N = V(0, 0, 0);
  for (const side of both) {
    const g = sheet(nu, nv, (u, v) => { const c = P(u, v); N.crossVectors(P(u + e, v).sub(P(u - e, v)), P(u, Math.min(1, v + e)).sub(P(u, v - e))).normalize(); return c.addScaledVector(N, side * thick * (1 - v * 0.55) * Math.sqrt(Math.max(0, 1 - v ** 8))).toArray(); });
    const I = g.index.array, n = g.attributes.normal, A = V(0, 0, 0), mid0 = Math.floor(n.count / 2), u0 = (mid0 % (nu + 1)) / nu, v0 = Math.floor(mid0 / (nu + 1)) / nv; N.crossVectors(P(u0 + e, v0).sub(P(u0 - e, v0)), P(u0, v0 + e).sub(P(u0, v0 - e))); A.fromBufferAttribute(n, mid0);
    if (A.dot(N) * side < 0) { for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } }
    const U = g.attributes.uv; for (let i = 0; i < U.count; i++) { const u = U.getX(i), v = U.getY(i); U.setXY(i, tone(u, v, side), lerp(0.6, 1, smooth(0, 0.3, v))); }
    put(g, m('skin', 'plain', slot2), COAT);
  }
}

/** colours a skin by place; at(x, y, z) gives [colour, second colour, how far over into it] */
export function coated(g, at) {
  const P = g.attributes.position, U = g.attributes.uv, A = new Float32Array(P.count), B = new Float32Array(P.count);
  for (let i = 0; i < P.count; i++) { const [a, b, t] = at(P.getX(i), P.getY(i), P.getZ(i), i); A[i] = SLOT[a]; B[i] = SLOT[b]; U.setX(i, t); }
  g.setAttribute('slot', new THREE.BufferAttribute(A, 1)); g.setAttribute('slot2', new THREE.BufferAttribute(B, 1));
  return g;
}

/**
 * Loose fur standing off the skin, so the outline is a coat's and not a balloon's. It grows from the skin's own points and
 * takes its colour and light from them. where(x, y, z): how likely, 0..1; n: how many; l, w: how long and wide;
 * lift: how far it stands off; flow(x, y, z): which way it lies
 */
export function shag(f, skin, paint, { where, n = 200, l = 0.08, w = 0.014, lift = 0.35, flow = () => [0, -0.6, -1], slot = null, tone = slot && (() => [slot, slot, 0]), curl = 0.3, stray = 0.7, hang = 0, side: over = 0, jit = 0 }, bare = () => 1) {
  const P = skin.attributes.position, N = skin.attributes.normal, S = skin.attributes.slot, S2 = skin.attributes.slot2, U = skin.attributes.uv, pos = [], nor = [], uv = [], a = [], b = [], I = [];
  let seed = 5, tries = 0;
  const dice = () => (seed = (seed * 16807) % 2147483647) / 2147483647, c = V(0, 0, 0), up = V(0, 0, 0), d = V(0, 0, 0), side = V(0, 0, 0), q = V(0, 0, 0), t = V(0, 0, 0);
  for (let k = 0; k < n && tries < n * 60; tries++) {
    const i = Math.floor(dice() * P.count); c.fromBufferAttribute(P, i); const odds = where(c.x, c.y, c.z) * bare(c); if (dice() > odds) continue; k++;
    up.fromBufferAttribute(N, i); d.set(...flow(c.x, c.y, c.z)).addScaledVector(up, -d.dot(up) * (1 - hang)).normalize(); side.crossVectors(up, d).normalize(); d.addScaledVector(side, (dice() - 0.5) * stray + over).normalize();
    const L = l * (0.6 + dice() * 0.8) * (0.55 + 0.45 * odds), W = w * (0.7 + dice() * 0.6), at = pos.length / 3, rows = 4, bend = (dice() - 0.5) * curl;
    if (jit) c.addScaledVector(d, (dice() - 0.5) * jit).addScaledVector(side, (dice() - 0.5) * jit); const hue = tone?.(c.x, c.y, c.z, dice()); c.addScaledVector(up, -w * 0.25);
    for (let r = 0; r <= rows; r++) {
      const v = r / rows, wide = W * (v < 0.3 ? 0.75 + v * 0.8 : 1 - ((v - 0.3) / 0.7) ** 1.6), rise = lift * L * Math.sin(v * PI * 0.62);
      q.copy(c).addScaledVector(d, v * L).addScaledVector(up, rise - L * 0.12 * v * v).addScaledVector(side, bend * L * v * v); q.y -= L * 0.1 * v * v;
      for (const e of [-1, 0, 1]) { t.copy(q).addScaledVector(side, e * wide).addScaledVector(up, e ? 0 : wide * 0.45); pos.push(t.x, t.y, t.z); t.copy(up).addScaledVector(side, e * 0.55).addScaledVector(d, 0.15).normalize(); nor.push(t.x, t.y, t.z); uv.push(hue ? hue[2] : U.getX(i), lerp(U.getY(i) * 0.8, 1, v)); a.push(hue ? SLOT[hue[0]] : S.getX(i)); b.push(hue ? SLOT[hue[1]] : S2.getX(i)); }
      if (r) for (const e of [0, 1]) { const x = at + (r - 1) * 3 + e; I.push(x, x + 4, x + 1, x, x + 3, x + 4); }
    }
  }
  const g = new THREE.BufferGeometry(); for (const [k, v, m3] of [['position', pos, 3], ['normal', nor, 3], ['uv', uv, 2], ['slot', a, 1], ['slot2', b, 1]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, m3)); g.setIndex(I); return g;
}

// ---------------------------------------------------------------- the body
/** the lumps of a trunk with a ribcage, loins, haunches and a neck */
function trunk(o, y, yb, zf, zb, S) {
  const { chest: C, waist: W, hip: H, slim = 0.72, tuck = 0.5, neckR: n, stance: X, hump = 0 } = o, top = y + C * 0.8, back = yb + H * 0.72, k = C * 0.32, L = o.headL;
  const nape = [0, S[1] + 0.02 * L, S[2] + 0.04 * L], throat = [0, S[1] - 0.12 * L, S[2] + 0.08 * L];
  return [
    // ribs, deepest behind the elbow and drawn up towards the loins
    lump(0, y - C * 0.02, zf - C * 0.55, C * slim * 0.98, C * 0.98, C * 1.25, k), lump(0, y + C * 0.02 + C * tuck * 0.12, zf - C * 1.55, C * slim * 0.98, C * 0.84, C * 1.1, k),
    bone([0, lerp(y, yb, 0.4) + W * tuck * 0.22, zf - C * 1.7], [0, yb + H * 0.08, zb + H * 0.6], W * 0.98, W * 0.8, k, slim * 1.02),
    // the haunches and the back's own line
    lump(0, yb + H * 0.1, zb + H * 0.35, H * slim * 0.92, H * 0.8, H * 1.05, k), bone([0, top - C * 0.16, zf - C * 0.9], [0, back - H * 0.12, zb + H * 0.4], C * 0.2, H * 0.24, k, 1.35),
    bone([0, back - H * 0.2, zb + H * 0.4], [0, yb + H * 0.22, zb - H * 0.42], H * 0.34, H * 0.22, k, 1.1),
    // withers, breast
    lump(0, top - C * 0.14 + hump * C * 0.18, zf - C * 0.52, C * 0.3, C * (0.34 + hump * 0.14), C * 0.75, k), bone([X * 0.42, y - C * 0.05, zf + C * 0.16], [X * 0.4, y - C * 0.62, zf - C * 0.05], C * 0.36, C * 0.26, k * 0.8),
    // neck: a crest above, the windpipe below
    bone([0, y + C * 0.28, zf - C * 0.2], mid(nape, throat, 0.5), n * 1.5, n * 0.86, k, 0.82), bone([0, top - C * 0.22, zf - C * 0.45], nape, n * 0.85, n * 0.55, k * 0.8, 0.9), bone([0, y - C * 0.12, zf + C * 0.2], throat, n * 0.95, n * 0.5, k * 0.7, 0.85),
  ];
}
/** the muscles of one leg; r: how thick its bones are */
function foreleg([a, b, c, d], s, o, y, zf) {
  const { chest: C, leg: r, beef = 1 } = o, x = (q, k = 1) => q[0] * k, fat = r * beef, H = o.h;
  return [
    // shoulder blade, the point of the shoulder, and the muscle behind the upper arm
    bone([x(a, 0.62), y + C * 0.58, zf - C * 0.55], [x(a, 0.98), a[1] - C * 0.12, zf + C * 0.14], C * 0.29, C * 0.27, C * 0.09, 0.66),
    bone([x(a, 0.92), y - C * 0.05, zf - C * 0.42], off(b, 0, C * 0.06, -r * 0.35), C * 0.37, fat * 1.25, C * 0.08, 0.64), bone([x(a), a[1] - C * 0.1, zf + C * 0.1], off(b, 0, 0, r * 0.2), C * 0.27, fat * 1.45, C * 0.08, 0.78),
    // elbow, forearm, wrist, the long bone of the foot
    lump(b[0], b[1] + r * 0.5, b[2] - r * 1.05, r * 0.72, r * 0.95, r * 0.7, r * 0.8), bone(b, mid(b, c, 0.55), fat * 1.5, fat * 1.02, r), bone(off(mid(b, c, 0.12), s * r * 0.15, 0, r * 0.45), off(mid(b, c, 0.6), 0, 0, r * 0.12), fat * 1.12, r * 0.7, r), bone(mid(b, c, 0.5), c, fat * 1.02, r * 0.82, r),
    lump(c[0], c[1], c[2] + r * 0.05, r * 0.9, r * 1.4, r * 0.92, r * 0.9), bone(c, d, r * 0.8, r * 0.8, r * 0.8), bone(off(c, 0, 0, -r * 0.45), off(d, 0, H * 0.02, -r * 0.42), r * 0.36, r * 0.42, r * 0.5),
  ];
}
function hindleg([a, b, c, d], s, o, yb, zb) {
  const { hip: H, leg: r, thigh = 1, beef = 1 } = o, fat = r * thigh * beef, x = a[0];
  return [
    // the thigh, broad and flat, and the hamstrings down its back edge
    bone([x * 0.72, yb + H * 0.18, zb + H * 0.42], off(b, 0, H * 0.12, -r * 0.2), H * 0.56 * thigh, fat * 1.75, H * 0.12, 0.62), bone([x * 0.7, yb + H * 0.12, zb - H * 0.28], off(mid(b, c, 0.18), 0, 0, -r * 1.15), H * 0.42 * thigh, fat * 1.0, H * 0.09, 0.66),
    lump(b[0], b[1] + r * 0.2, b[2] + r * 0.35, r * 1.15, r * 1.35, r * 1.1, r), // the knee
    bone(off(b, 0, -r * 0.3, 0), c, fat * 1.35, r * 0.82, r), bone(off(mid(b, c, 0.1), s * r * 0.1, 0, -r * 0.95), off(c, 0, r * 0.6, -r * 0.75), fat * 1.12, r * 0.4, r * 0.8), // calf and the tendon to the heel
    lump(c[0], c[1] + r * 0.5, c[2] - r * 0.75, r * 0.62, r * 0.8, r * 0.6, r * 0.5), lump(c[0], c[1], c[2], r * 0.88, r * 1.05, r * 0.95, r * 0.6), bone(c, d, r * 0.82, r * 0.76, r * 0.7), bone(off(c, 0, 0, -r * 0.6), off(d, 0, r * 0.2, -r * 0.4), r * 0.42, r * 0.42, r * 0.5),
  ];
}
/** toes in the skin itself, and claws or a hoof set into it */
function foot(p, tie, put, d, r, s, o, bones) {
  const { foot: kind = 'paw', claws = 0, pawK = 1 } = o, R = r * 1.45 * pawK, [x, , z] = d;
  if (kind === 'none') return [];
  if (kind === 'hoof') {
    const w = r * 1.12, split = o.cloven, half = (sx) => { const cx = x + sx * w * 0.5, W = split ? w * 0.53 : w; const g = sheet(20, 6, (u, v) => { const a = u * 2 * PI, k = 1 - v * 0.26, q = v > 0.99 ? 0.6 : 1; return [cx + Math.sin(a) * W * k * q, v * r * 1.35, z + r * (0.35 - v * 0.2) + Math.cos(a) * w * (Math.cos(a) > 0 ? 1.35 : 0.95) * k * q]; }); return g; };
    tie(p, bones[3], () => { for (const sx of split ? both : [0]) put(p, half(sx), flat(o.hoofs ?? 'horn')); });
    return [bone(off(d, 0, r * 0.9, -r * 0.15), [x, r * 1.5, z + r * 0.15], r * 0.9, r * 1.02, r * 0.5)];
  }
  if (kind === 'pad') { // a column with nails set round its front
    tie(p, bones[3], () => { for (const i of [-1, 0, 1]) { const a = i * 0.72 + s * 0.08; put(p, new THREE.SphereGeometry(1, 10, 7).scale(R * 0.22, R * 0.26, R * 0.14).rotateY(a).translate(x + Math.sin(a) * R * 1.04, R * 0.24, z + Math.cos(a) * R * 1.08), flat('horn')); } });
    return [lump(x, R * 0.35, z, R * 1.02, R * 0.5, R * 1.08, r * 0.7)];
  }
  const L = [lump(x, R * 0.52, z + R * 0.15, R * 0.86, R * 0.56, R * 0.95, r * 0.6)];
  for (const i of [-1.5, -0.5, 0.5, 1.5]) {
    const cx = x + i * R * 0.42, out = 1 - Math.abs(i) * 0.14, cz = z + R * (0.85 * out + 0.2);
    L.push(bone([x + i * R * 0.34, R * 0.55, z + R * 0.4], [cx, R * 0.34, cz], R * 0.27, R * 0.25, R * 0.12));
    if (claws) tie(p, bones[3], () => put(p, pipe([[cx, R * 0.4, cz + R * 0.16], [cx, R * 0.38, cz + R * (0.32 + claws * 0.4)], [cx, R * 0.08, cz + R * (0.42 + claws * 0.75)]], [R * 0.11, R * 0.09, R * 0.012], { n: 5, seg: 6 }), flat('horn')));
  }
  return L;
}

/** the hairy part of a skin with fewer corners: hair hides its own roots, so its layers can do with a rougher body. Corners that share a cell of a grid become one */
function thinned(g) {
  const { position: P, normal: N, slot: S, slot2: S2 } = g.attributes, I = g.index.array, n = P.count, some = Math.min(200, Math.floor(I.length / 3)), a = V(0, 0, 0), b = V(0, 0, 0);
  let edge = 0;
  for (let i = 0; i < some; i++) { const t = Math.floor((i * I.length) / 3 / some) * 3; edge += a.fromBufferAttribute(P, I[t]).distanceTo(b.fromBufferAttribute(P, I[t + 1])) / some; }
  const near = LOD.q > 0.9, cell = edge * (near ? 1.5 : 2.3), to = new Int32Array(n), at = new Map(), T = [];
  const facing = (i) => (Math.abs(N.getX(i)) > 0.57 ? (N.getX(i) > 0 ? 1 : 2) : 0) + (N.getY(i) > 0.57 ? 3 : N.getY(i) < -0.57 ? 6 : 0);
  for (let i = 0; i < n; i++) {
    const key = [...[P.getX(i), P.getY(i), P.getZ(i)].map((c) => Math.round(c / cell)), S.getX(i), S2.getX(i), near ? facing(i) : 0].join();
    let q = at.get(key);
    if (!q) { q = { id: T.length, n: 0, mid: V(0, 0, 0), own: i, far: 9 }; at.set(key, q); T.push(q); }
    to[i] = q.id; q.n++; q.mid.add(a.fromBufferAttribute(P, i));
  }
  // the corner that stays is the one nearest the middle of its cell
  for (const q of T) q.mid.divideScalar(q.n);
  for (let i = 0; i < n; i++) { const q = T[to[i]], d = a.fromBufferAttribute(P, i).distanceTo(q.mid); if (d < q.far) { q.far = d; q.own = i; } }
  const h = new THREE.BufferGeometry(), J = [];
  for (const name of ['position', 'normal', 'uv', 'color', 'slot', 'slot2']) { const from = g.attributes[name], k = from.itemSize, out = new Float32Array(T.length * k); T.forEach((q, i) => { for (let c = 0; c < k; c++) out[i * k + c] = from.array[q.own * k + c]; }); h.setAttribute(name, new THREE.BufferAttribute(out, k)); }
  for (let i = 0; i < I.length; i += 3) { const x = to[I[i]], y = to[I[i + 1]], z = to[I[i + 2]]; if (x !== y && y !== z && x !== z) J.push(x, y, z); }
  h.setIndex(J);
  return h;
}
/**
 * A coat of hair: the skin again, a few times over, each layer a little further out and further along, and the shader lets
 * through only the hairs that are long enough to reach it. long(x, y, z): how long the hair is there
 */
export function coatOf(skin, long, flow) {
  const g = thinned(skin);
  const P = g.attributes.position, N = g.attributes.normal, n = P.count, L = new Float32Array(n), D = new Float32Array(n * 3), leg = g.attributes.color, d = V(0, 0, 0), u = V(0, 0, 0);
  for (let i = 0; i < n; i++) {
    L[i] = long(P.getX(i), P.getY(i), P.getZ(i)); u.fromBufferAttribute(N, i);
    const a = Math.abs(u.x) ** 4, b = Math.abs(u.y) ** 4, c = Math.abs(u.z) ** 4, k = leg.getX(i), all = a + b + c;
    d.set(0, (a * lerp(-0.5, -1, k) - c) / all, (a * lerp(-0.866, -0.1, k) - b) / all); const w = flow?.(P.getX(i), P.getY(i), P.getZ(i)); if (w) { u.set(...w).normalize(); d.lerp(u, w[3] ?? 1); u.fromBufferAttribute(N, i); } d.addScaledVector(u, -d.dot(u)).normalize().multiplyScalar(w ? 0.92 : 0.8).addScaledVector(u, w ? 0.38 : 0.55); d.toArray(D, i * 3);
  }
  const I = g.index.array, keep = [], id = new Int32Array(n).fill(-1), used = [];
  for (let i = 0; i < I.length; i += 3) if (Math.max(L[I[i]], L[I[i + 1]], L[I[i + 2]]) > 0.004) for (let k = 0; k < 3; k++) { const v = I[i + k]; if (id[v] < 0) { id[v] = used.length; used.push(v); } keep.push(id[v]); }
  const pick = (a, size) => { const out = new Float32Array(used.length * size); used.forEach((v, i) => { for (let k = 0; k < size; k++) out[i * size + k] = a.array[v * size + k]; }); return new THREE.BufferAttribute(out, size); }, layers = [], most = used.reduce((a, v) => Math.max(a, L[v]), 0), many = LOD.q > 0.9 ? (most < 0.024 ? 6 : flow ? 14 : 10) : LOD.q > 0.6 ? (most < 0.024 ? 4 : flow ? 9 : 6) : LOD.q > 0.35 ? (flow ? 5 : 4) : 2;
  const base = Object.fromEntries([['normal', 3], ['uv', 2], ['slot', 1], ['slot2', 1], ['color', 1]].map(([k, s]) => [k, pick(g.attributes[k], s)])), root = pick(P, 3);
  for (let r = 1; r <= many; r++) {
    const t = r / many, q = new THREE.BufferGeometry(), at = new Float32Array(used.length * 3);
    used.forEach((v, i) => { const l = L[v] * t; at[i * 3] = P.getX(v) + D[v * 3] * l; at[i * 3 + 1] = P.getY(v) + (D[v * 3 + 1] - 0.18 * t) * l; at[i * 3 + 2] = P.getZ(v) + D[v * 3 + 2] * l; });
    for (const k in base) q.setAttribute(k, base[k]); q.setAttribute('position', new THREE.BufferAttribute(at, 3)); q.setAttribute('root', root); q.setIndex(keep); layers.push([q, 7 + Math.round(t * 16)]);
  }
  return layers;
}

/** the height of the closed lips at this place along the head */
const lipAt = (lip, z, x = 0) => { let i = 0; while (i < lip.length - 2 && z > lip[i + 1][0]) i++; const [a, b] = [lip[i], lip[i + 1]]; return lerp(a[1], b[1], Math.max(0, Math.min(1, (z - a[0]) / (b[0] - a[0])))) + (lip.bow ?? 0) * Math.exp(-((x / 0.055) ** 2)) * smooth(0.8, 0.95, z); };
/**
 * Cuts the skin open along the lips. Shut, it is one smooth head with a thin line for a mouth; what lies below the line can
 * go down with the jaw. back: from the body's measure to the head's
 */
function cutLips(g, back, lip) {
  const P = Array.from(g.attributes.position.array), N = Array.from(g.attributes.normal.array), T2 = Array.from(g.attributes.uv.array), I = g.index.array, out = [], S = new Float32Array(P.length / 3), Z = new Float32Array(P.length / 3), q = V(0, 0, 0), from = lip[0][0], down = V(0, 1, 0).transformDirection(back.clone().invert()), made = new Map();
  for (let i = 0; i < S.length; i++) { q.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyMatrix4(back); Z[i] = Math.abs(q.x) < 0.4 && Math.abs(q.y) < 0.46 ? q.z : -9; S[i] = q.y - lipAt(lip, q.z, q.x); if (Math.abs(S[i]) < 1e-5) S[i] = 1e-5; }
  // a new corner on the line between two others, once for the upper lip and once for the lower
  const cut = (a, b, low) => { const key = (a < b ? a + ':' + b : b + ':' + a) + low; if (made.has(key)) return made.get(key); const t = S[a] / (S[a] - S[b]), id = P.length / 3; for (let k = 0; k < 3; k++) { P.push(lerp(P[a * 3 + k], P[b * 3 + k], t) + down.getComponent(k) * (low ? -1e-4 : 1e-4)); N.push(lerp(N[a * 3 + k], N[b * 3 + k], t)); } for (const k of [0, 1]) T2.push(lerp(T2[a * 2 + k], T2[b * 2 + k], t)); made.set(key, id); return id; };
  for (let i = 0; i < I.length; i += 3) {
    const T = [I[i], I[i + 1], I[i + 2]], up = T.filter((v) => S[v] > 0).length;
    if (up === 0 || up === 3 || Math.min(Z[T[0]], Z[T[1]], Z[T[2]]) < from) { out.push(...T); continue; }
    while (up === 1 ? S[T[0]] < 0 : S[T[0]] > 0) T.push(T.shift());
    const [a, b, c] = T, low = up === 1 ? 0 : 1; out.push(a, cut(a, b, low), cut(a, c, low), cut(a, b, 1 - low), b, c, cut(a, b, 1 - low), c, cut(a, c, 1 - low));
  }
  const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); h.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); h.setAttribute('uv', new THREE.Float32BufferAttribute(T2, 2)); h.setIndex(out); return h;
}

/** a neck runs on into the skull and ends there, small, so no rim of it shows behind the cheeks */
const rounded = (N) => { const a = N.at(-2), b = N.at(-1), c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], d = [c[0] - (a[0] + a[2]) / 2, c[1] - (a[1] + a[3]) / 2], l = Math.hypot(...d) || 1, to = (k, s) => [0, 2].flatMap((i) => [c[0] + (d[0] / l) * k + (b[i] - c[0]) * s, c[1] + (d[1] / l) * k + (b[i + 1] - c[1]) * s]); return [...N, [...to(0.05, 0.8), b[4] * 0.8], [...to(0.09, 0.4), b[4] * 0.4]]; };
/** where the head stands: its own measure to the body's */
export const headStand = ({ headAt, headRot = [0.2, 0, 0], headL: L }) => new THREE.Matrix4().compose(V(...headAt), new THREE.Quaternion().setFromEuler(new THREE.Euler(...headRot)), V(L, L, L));
const scaled = (d, h) => (X, Y, Z) => d(X / h, Y / h, Z / h) * h;
/** the whole animal; o as for quad() in creatures.js, with skull: which head */
export function animal(p, o, { tie, put }) {
  const { rig } = p, { h, len, chest, hip, leg } = o, Q = SKULLS[o.skull], tint = o.dimSlot ?? Q.dimSlot, zf = len * 0.5, zb = -len * 0.5, y = h - chest * 0.55, yb = y + (o.rump ?? 0), L = o.headL, S = o.headAt, size = h / 0.85, only = (list) => list.map((q) => ({ ...q, two: false }));
  const M = headStand(o), back = M.clone().invert(), v = V(0, 0, 0);
  const e = back.elements.slice(), turned = (d) => (X, Y, Z) => d(e[0] * X + e[4] * Y + e[8] * Z + e[12], e[1] * X + e[5] * Y + e[9] * Z + e[13], e[2] * X + e[6] * Y + e[10] * Z + e[14]) * L;
  const placed = (q) => ({ ...q, at: v.set(...q.at).applyMatrix4(M).toArray(), R: q.R * L * 1.1, k: q.k * L, d: turned(q.d), near: q.near && ((X, Y, Z, r) => { const c = v.set(X, Y, Z).applyMatrix4(back); return turned(q.near(c.x, c.y, c.z, r / L)); }) });
  // a measured body is written in shoulder heights
  const F = FORMS[o.form], sized = (q) => ({ ...q, at: q.at.map((c) => c * h), R: q.R * h, k: q.k * h, d: scaled(q.d, h), near: q.near && ((X, Y, Z, r) => scaled(q.near(X / h, Y / h, Z / h, r / h), h)) }), lid = Q.eye.open && lids(Q.eye);
  const core = [...(F ? [ribs(F.trunk, { k: 0.05 }), ribs(rounded(F.neck), { k: 0.09 }), ...F.more].map(sized) : trunk({ ...o }, y, yb, zf, zb, S)), ...(o.more ?? []), ...[...Q.lumps, ...(Q.lip ? Q.jaw : []), ...(lid ? lid.skin : [])].map(placed)], limbs = [];
  if (o.tail && o.tail.r[1] > 0.03) { const T = o.tail; T.pts.slice(0, -1).forEach((a, i) => core.push({ ...bone(a, T.pts[i + 1], T.r[i], T.r[i + 1], 0.03 * size), two: false })); }
  for (const { bones, pts, front, s } of rig.legs) limbs.push(...only([...(F ? (F.limbs ? limbsOf(F, front, s, o.stride ?? 0.07) : [legOf(F, front, s, o.stride ?? 0.07)]).map(sized) : front ? foreleg(pts, s, o, y, zf) : hindleg(pts, s, o, yb, zb)), ...foot(p, tie, put, F ? [pts[3][0], pts[3][1], pts[3][2]] : pts[3], F ? F.toes * h * 0.7 : leg, s, front && o.fore ? { ...o, ...o.fore } : o, bones)]));
  const body = nearby(bodyOf(core), 0.16 * size), f = bodyOf([...core, ...limbs]);

  // the skin
  const wide = 0.09 * size + Math.max(chest * 0.95, o.stance + leg * 3.2, L * 0.45, ...(o.tail && o.tail.r[1] > 0.03 ? o.tail.pts.map((q, i) => Math.abs(q[0]) + o.tail.r[i] + 0.03 * size) : [])), low = -0.02, high = Math.max(h + chest * 0.6, S[1] + L * 0.4, ...(o.tail && o.tail.r[1] > 0.03 ? o.tail.pts.map((q, i) => q[1] + o.tail.r[i] + 0.03 * size) : [])), nose = v.set(0, 0, 1).applyMatrix4(M).z, tailEnd = Math.min(o.back ?? 0, zb - hip * 1.2, ...(o.tail && o.tail.r[1] > 0.03 ? o.tail.pts.map((q) => q[2] - 0.08 * size) : [])), step = 0.0165 * size * (o.grain ?? 1);
  const eyeAt = lid && v.set(...Q.eye.at).applyMatrix4(M).clone(), er = lid && Q.eye.r * L; let g = flesh(f, [[-wide, low, tailEnd], [wide, high, nose + L * 0.12]], step, { x: [[-L * 0.17, L * 0.17, L * 0.026], ...(lid ? both.map((s) => [s * eyeAt.x - er * 1.4, s * eyeAt.x + er * 1.4, er * 0.3]) : [])], y: [...(lid ? [[eyeAt.y - er * 1.3, eyeAt.y + er * 1.3, er * 0.24]] : []), [S[1] - L * 0.42, S[1] + L * 0.2, L * 0.03], [0, leg * 1.9, leg * 0.2]], z: [...(lid ? [[eyeAt.z - er * 0.6, eyeAt.z + er * 1.4, er * 0.3]] : []), [S[2] + L * 0.25, nose + L * 0.1, L * 0.03]] }, size);

  if (Q.lip) g = cutLips(g, back, Q.lip);

  // which joints carry it
  const legs = rig.legs.map((q) => ({ ...q, A: q.pts.map((a) => V(...a)) })), near = V(0, 0, 0), ab = V(0, 0, 0), at3 = V(0, 0, 0);
  const reach = (q, P) => { let d = 9; for (let i = 0; i < 3; i++) { ab.copy(q.A[i + 1]).sub(q.A[i]); const t = Math.max(0, Math.min(1, near.copy(P).sub(q.A[i]).dot(ab) / ab.lengthSq())); d = Math.min(d, near.copy(q.A[i]).addScaledVector(ab, t).distanceTo(P) - lerp(q.r[i], q.r[i + 1], t)); } return d; };
  // how far from the tail: its hair hangs beside the legs without belonging to them
  const ends = rig.tail.map((k) => [V(...rig.J[k].at.toArray()), V(...rig.J[k].to.toArray())]), tailward = (P) => { let d = 9; for (const [a, b] of ends) { ab.copy(b).sub(a); const t = Math.max(0, Math.min(1, near.copy(P).sub(a).dot(ab) / (ab.lengthSq() || 1))); d = Math.min(d, near.copy(a).addScaledVector(ab, t).distanceTo(P)); } return d - (o.tail?.r[1] ?? 0); };
  const spine = ['hips', 'chest', 'neck', 'head', ...rig.tail], into = chest * 0.4;
  const carried = (P) => {
    const H = v.copy(P).applyMatrix4(back), onHead = Q.trunk && H.z > 0.5 && H.y < 0 ? 1 : smooth(-0.05, 0.22, H.z + 0.25 * H.y) * smooth(0.6, 0.35, Math.abs(H.y)) * smooth(0.6, 0.4, Math.abs(H.x));
    let W = carriedBy(rig, spine, P, 4); const s = Q.lip ? H.y - lipAt(Q.lip, H.z, H.x) : 1, zc = Q.lip?.[0][0], drop = s > 0 ? 0 : Math.max(smooth(zc, zc + 0.14, H.z), smooth(0, -0.12, s) * smooth(Q.hinge[2] - 0.05, zc, H.z)) * smooth(-0.54, -0.42, H.y); if (onHead > 0) W = [...W.map(([i, w]) => [i, w * (1 - onHead)]), [rig.id.head, onHead * (1 - drop)], [rig.id.jaw, onHead * drop]];
    if (onHead < 0.99) { let best = null, d = 9; for (const q of legs) { const r = reach(q, P); if (Math.sign(P.x || 1) === q.s && r < d) { d = r; best = q; } } const w = best ? smooth(-0.03 * size, 0.03 * size, tailward(P) - d) * smooth(-into * 0.55, into * 0.75, body(P.x, P.y, P.z) - d) * smooth(best.A[0].y + chest * 0.75, best.A[0].y - chest * 0.25, P.y) : 0; if (w > 0) W = [...W.map(([i, k]) => [i, k * (1 - w)]), ...carriedBy(rig, best.bones, P, o.stub ? 2.2 : 5).map(([i, k]) => [i, k * w])]; }
    const sum = new Map(); for (const [i, w] of W) sum.set(i, (sum.get(i) ?? 0) + w); const top = [...sum].sort((a, b) => b[1] - a[1]).slice(0, 3), all = top.reduce((n, q) => n + q[1], 0) || 1; return top.map(([i, w]) => [i, w / all]);
  };

  // the coat: dark back, pale belly and muzzle, whatever the animal adds
  const E = V(...Q.eye.at), paint = o.paint ?? (() => ['skin', 'inner', 0]);
  const U = g.attributes.uv, N = g.attributes.normal, legness = new Float32Array(U.count), PP = g.attributes.position;
  for (let i = 0; i < U.count; i++) { at3.fromBufferAttribute(PP, i); let d = 9; for (const q of legs) if (Math.sign(at3.x || 1) === q.s) d = Math.min(d, reach(q, at3)); legness[i] = smooth(-into * 0.2, into * 0.6, body(at3.x, at3.y, at3.z) - d); }
  g.setAttribute('color', new THREE.BufferAttribute(legness, 1));
  coated(g, (x, Y, z, i) => {
    const H = v.set(x, Y, z).applyMatrix4(back), hx = Math.abs(H.x);
    if (H.z > 0.02 && H.z < 1.1 && H.y > -0.42 && H.y < 0.5) {
      if (Q.lip) { const line = Math.abs(H.y - lipAt(Q.lip, H.z, H.x)); if (H.z > Q.lip[0][0] - 0.02 && line < (Q.lipW ?? 0.012)) return ['dark', 'dark', 0]; if (Q.cleft && hx < 0.007 && H.z > 0.9 && H.y > lipAt(Q.lip, H.z) && H.y < (Q.nose?.at[1] ?? 0.03)) return ['dark', 'dark', 0]; } else if (Q.jaw && H.z > (Q.mouth ?? 0.42) && N.getY(i) < -0.72 && hx < (Q.mouthW ?? 0.06) && H.y < -0.02) return ['dark', 'accent', 0.2];
      if (lid) { const rim = lid.rim(hx, H.y, H.z); if (rim < Q.eye.r * 0.22) return ['dark', 'dark', 0]; } else if (Math.hypot(hx - E.x, H.y - E.y, H.z - E.z) < Q.eye.r * 1.55) return ['dark', 'dark', 0];
      const own = Q.coat?.(hx, H.y, H.z); if (own) return own;
      const pale = Q.pale(hx, H.y, H.z), dim = Q.dim(hx, H.y, H.z); if (Q.bare && pale > 0.5) return dim > 0.5 ? ['dark', 'dark', 0] : ['inner', 'skin', 0.25 * (1 - pale)]; const base = o.hairline && H.z > o.hairline - 0.12 ? ['skin', o.face ?? 'skin', o.face ? 0.8 * smooth(-0.1, 0.1, H.y) : 0] : paint(x, Y, z, legness[i]), into = smooth(-0.05, 0.3, H.z) * (Q.lip ? smooth(-0.44, -0.36, H.y) : 1); if ((tint) && Q.lip && base[0] === 'skin') { const t = lerp(base[1] === 'inner' ? -base[2] : base[1] === tint ? base[2] : 0, dim - pale, into); return ['skin', t < 0 ? 'inner' : tint, Math.min(1, Math.abs(t))]; } if (pale > (o.face ? 0.4 : 0.02) && H.z > 0.1) return [base[2] > 0.95 ? base[1] : base[0], 'inner', Math.min(1, pale)]; if (tint && base[0] === 'skin' && (base[1] === tint || base[2] < 0.02)) return ['skin', tint, lerp(base[2], Math.min(1, dim), into)]; if (dim > 0.02) return ['skin', tint ?? 'fur', Math.min(1, dim)];
      if (o.hairline && H.z > o.hairline - 0.12) return base;
    }
    return paint(x, Y, z, legness[i]);
  });
  const line = o.hairline ?? 0.12, faceless = (P) => { const H = v.copy(P).applyMatrix4(back); return H.z > line + Math.max(0, -H.y - 0.12) * 1.2 && H.z < 1.2 && Math.abs(H.y) < 0.4 ? 0 : 1; };
  tie(p, carried, () => { put(p, g, m('skin', 'plain', 'inner'), COAT); if (o.fur) for (const [q, kind] of coatOf(g, (x, Y, z) => { const H = v.set(x, Y, z).applyMatrix4(back); const at = Q.lip && H.z > Q.lip[0][0] - 0.05 ? smooth(0, 0.06, Math.abs(H.y - lipAt(Q.lip, H.z, H.x))) : 1; return o.fur(x / h, Y / h, z / h, H.x, H.y, H.z) * h * at; }, o.flow)) put(p, q, m('skin', 'plain', 'inner'), { kind }); });
  for (const q of o.shag ?? []) tie(p, q.tail ? ['hips', ...rig.tail] : carried, () => put(p, shag(f, g, paint, q, faceless), m('skin', 'plain', 'inner'), LOOSE));

  // what the head has besides its skin
  const onHead = (geo, mt, kind) => put(p, geo.applyMatrix4(M), mt, kind);
  if (Q.lip) for (const low of [0, 1]) tie(p, low ? 'jaw' : 'head', () => { // the roof of the mouth, its floor and the tongue
    const a = Q.lip[0][0] - 0.02, n = 14; let end = 1.02; for (; end > a; end -= 0.01) { v.set(0, lipAt(Q.lip, end), end).applyMatrix4(M); if (f(v.x, v.y, v.z) < 0) break; } end -= 0.05;
    const wide = Array.from({ length: n + 1 }, (_, i) => { const z = lerp(a, end, i / n); let x = 0; for (; x < 0.4; x += 0.006) { v.set(x, lipAt(Q.lip, z), z).applyMatrix4(M); if (f(v.x, v.y, v.z) > 0) break; } return Math.max(0, x - 0.026); });
    const s = sheet(8, n, (u, t) => { const i = Math.min(n - 1, Math.floor(t * n)), k = t * n - i, w = lerp(wide[i], wide[i + 1], k), x = (u - 0.5) * 2, z = lerp(a, end, t), shut = w > 0.002 ? 1 : 0, bow = (1 - x * x) * Math.min(0.03, w * 0.4) * shut; return [x * w, lipAt(Q.lip, z, x * w) + (low ? -0.004 - bow * 0.5 : 0.004 + bow), z]; });
    coated(s, (x, y, z) => ['dark', 'accent', low && Math.abs(x) < 0.05 && z < 0.9 ? 1 : 0.35]); onHead(s, m('dark', 'plain', 'accent'), LOOSE);
  });
  else if (Q.jaw) tie(p, 'jaw', () => {
    const j = flesh(bodyOf(Q.jaw), [[-0.2, -0.36, 0.1], [0.2, 0.03, 1.02]], 0.021, {}, 0.6), n = j.attributes.normal; coated(j, (x, Y, z, i) => (n.getY(i) > 0.6 && z > (Q.mouth ?? 0.4) - 0.04 && Math.abs(x) < (Q.mouthW ?? 0.06) ? ['dark', 'accent', n.getY(i) > 0.8 && Math.abs(x) < 0.03 ? 1 : 0] : ['skin', Q.pale(0, -0.1, z) > 0.05 ? 'inner' : tint ?? 'fur', Math.max(Q.pale(Math.abs(x), Y, z), Q.dim(Math.abs(x), Y, z))]));
    onHead(j, m('skin', 'plain', 'inner'), COAT);
  });
  for (const q of [...(Q.horns ?? []), ...(HORNS[o.horns] ?? [])]) tie(p, q.jaw ? 'jaw' : 'head', () => { for (const s of q.one ? [1] : both) onHead(pipe(q.pts.map(([x, y, z]) => [x * s, y, z]), q.r, { n: Math.max(10, q.pts.length * 2), seg: 9 }), flat(q.slot ?? 'horn')); });
  for (const [x, Y, z, l, r, jaw] of Q.teeth ?? []) tie(p, jaw ? 'jaw' : 'head', () => { for (const s of both) onHead(pipe([[x * s, Y - l * 0.3, z], [x * s, Y + l * 0.5, z + 0.004], [x * s, Y + l, z - 0.012]], [r, r * 0.8, 0.001], { n: 4, seg: 6 }), flat('linen')); });
  tie(p, 'head', () => {
    for (const s of both) {
      const { at, r, look, pupil } = Q.eye, D = V(look[0] * s, look[1], look[2]).normalize(), R = V(0, 1, 0).cross(D).normalize(), T = D.clone().cross(R), ball = new THREE.SphereGeometry(r, 18, 12), P = ball.attributes.position, uv = ball.attributes.uv, tone = new Float32Array(P.count).fill(pupil === 'bar' ? 1 : pupil === 'slit' ? 0.5 : 0);
      for (let i = 0; i < P.count; i++) { const q = V(P.getX(i), P.getY(i), P.getZ(i)); uv.setXY(i, 0.5 + q.dot(R) / r / 2, 0.5 + q.dot(T) / r / 2); }
      ball.setAttribute('color', new THREE.BufferAttribute(tone, 1)); onHead(ball.translate(at[0] * s, at[1], at[2]), m('skin', 'plain', 'dark'), EYE);
      for (const q of Q.leaves ?? []) if (!q.one || s > 0) leaf(onHead, q, s);
      if (Q.ears && !o.noEars) ear(p, onHead, { ...Q.ears, ...o.ears }, s);
    }
    if (Q.nose) { const { at, r, slot = 'dark' } = Q.nose, n = bodyOf([lump(0, 0, 0, ...r, 0.01), hollow(lump(r[0] * 0.5, -r[1] * 0.05, r[2] * 0.85, r[0] * 0.24, r[1] * 0.28, r[2] * 0.36), 0.006), hollow(lump(0, -r[1] * 0.6, r[2] * 0.95, r[0] * 0.06, r[1] * 0.6, r[2] * 0.3), 0.004)]), j = flesh(n, [r.map((q) => -q * 1.3), r.map((q) => q * 1.3)], Math.min(...r) * 0.28, {}, 0.12); coated(j, () => [slot, slot, 0]); onHead(j.translate(...at), m(slot, 'plain', 'dark'), COAT); }
  });
  if (o.tail && o.tail.r[1] <= 0.03) tie(p, ['hips', ...rig.tail], () => { const T = pipe(o.tail.pts, o.tail.r, { n: 26, seg: 10, front: [0, 1, 0] }), UV = T.attributes.uv; const ends = Array.from({ length: UV.count }, (_, i) => UV.getY(i)); for (let i = 0; i < UV.count; i++) UV.setY(i, 1); put(p, coated(T, (x, Y, z, i) => ['skin', o.tail.slot2 ?? 'fur', o.tail.slot2 ? smooth(0.72, 0.82, ends[i]) : 0]), m('skin', 'plain'), COAT); });
  return Object.assign(f, { head: M, body });
}
