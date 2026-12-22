// Finer pieces for the grand models (castles, cathedrals, pagodas, arcologies, stations): turned bodies, pierced walls,
// bars, sweeping roofs. They fill the same buckets as kit.js at the same texel density. On the low detail tier (K.low)
// pieces too small to see at map distance are left out and turned bodies get fewer sides.
import * as THREE from 'three';
import { TD, tsz, box as kitBox, cyl as kitCyl } from './kit.js';
export { THREE, TD, tsz };
export const PI = Math.PI;
const FINE = .06, THIN = .0125;   // world units: smaller pieces and thinner bars than these are ornament
const scaleOf = (F) => Math.hypot(F.m.elements[0], F.m.elements[1], F.m.elements[2]);
const tooFine = (K, F, ...size) => K.low && Math.max(...size) * scaleOf(F) < FINE;
const sides = (K, n) => (K.low ? Math.min(n, 8) : n);
export function box(K, F, key, w, h, d, ...at) { if (!tooFine(K, F, w, h, d)) kitBox(K, F, key, w, h, d, ...at); }
export function cyl(K, F, key, r0, r1, h, x, y, z, segs = 8) { if (!tooFine(K, F, 2 * r0, 2 * r1, h)) kitCyl(K, F, key, r0, r1, h, x, y, z, sides(K, segs)); }

/** A child frame with any rotation and scale. */
export const at = (F, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => {
  const m = F.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s)));
  return { m, apply(g) { g.applyMatrix4(m); return g; } };
};
const pushTris = (K, F, key, pos, uv) => {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals(); K.push(key, F.apply(g));
};
/** Any geometry, flat shaded, with UVs laid on each face in world texels (u level, v up the slope). */
export function solid(K, F, key, geo) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, [tw, th] = tsz(key), uv = new Float32Array(p.count * 2);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), t = new THREE.Vector3(), s = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    n.copy(b).sub(a).cross(s.copy(c).sub(a)).normalize();
    if (Math.abs(n.y) > .98) { t.set(1, 0, 0); s.set(0, 0, -1); } else { t.set(n.z, 0, -n.x).normalize(); s.copy(n).cross(t); }
    [a, b, c].forEach((v, k) => { uv[(i + k) * 2] = v.dot(t) * TD / tw; uv[(i + k) * 2 + 1] = v.dot(s) * TD / th; });
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', p.clone()); o.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.computeVertexNormals(); K.push(key, F.apply(o));
}
/** A turned or many-sided body from a profile of [radius, y]; phase turns it so a flat side can face front. */
export function lathe(K, F, key, prof, segs = 12, x = 0, z = 0, phase = 0, y = 0) {
  if (tooFine(K, F, 2 * Math.max(...prof.map((p) => p[0])), Math.abs(prof.at(-1)[1] - prof[0][1]))) return;
  segs = sides(K, segs); const [tw, th] = tsz(key), pos = [], uv = [], R = Math.max(...prof.map((p) => p[0])), P = (r, yy, i) => { const a = phase + i / segs * 2 * PI; return [x + Math.sin(a) * r, y + yy, z + Math.cos(a) * r]; };
  let v = 0;
  for (let k = 0; k + 1 < prof.length; k++) { const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], v1 = v + Math.hypot(r1 - r0, y1 - y0) * TD / th;
    for (let i = 0; i < segs; i++) { const a = P(r0, y0, i), b = P(r0, y0, i + 1), c = P(r1, y1, i + 1), d = P(r1, y1, i), U = 2 * PI * R * TD / tw / segs, m = (i + .5) * U, w0 = U / 2 * r0 / R, w1 = U / 2 * r1 / R;
      if (r0 > 1e-4) { pos.push(...a, ...b, ...c); uv.push(m - w0, v, m + w0, v, m + w1, v1); }
      if (r1 > 1e-4) { pos.push(...a, ...c, ...d); uv.push(m - w0, v, m + w1, v1, m - w1, v1); } }
    v = v1; }
  pushTris(K, F, key, pos, uv);
}
/** A bar between two points. */
export function bar(K, F, key, a, b, t = .012, t2 = t) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(); if (L < 1e-5 || (K.low && Math.max(t, t2) * scaleOf(F) < THIN)) return;
  const g = new THREE.BoxGeometry(t, L, t2); const [tw, th] = tsz(key), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * t * TD / tw, uv.getY(i) * L * TD / th);
  if (Math.max(t, t2) <= .026) { const i = Array.from(g.index.array); i.splice(12, 12); g.setIndex(i); }   // a thin bar's end caps are never seen
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate(...A.add(B).multiplyScalar(.5).toArray()); K.push(key, F.apply(g));
}
export const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/** A pointed-arch outline (open at the foot). */
export function archPath(o, x, y, w, h) {
  const s = y + Math.max(.01, h - w * .85); o.moveTo(x - w / 2, y); o.lineTo(x - w / 2, s); o.quadraticCurveTo(x - w * .46, y + h - w * .28, x, y + h); o.quadraticCurveTo(x + w * .46, y + h - w * .28, x + w / 2, s); o.lineTo(x + w / 2, y); o.lineTo(x - w / 2, y); return o;
}
/** A wall (along x, face to +z) whose top follows tops [[x, y]...], pierced by real pointed openings {x, y, w, h}. */
export function wall(K, F, key, tops, t, holes = [], y0 = 0) {
  const s = new THREE.Shape(); s.moveTo(tops[0][0], y0); s.lineTo(tops.at(-1)[0], y0); for (const [x, y] of [...tops].reverse()) s.lineTo(x, y); s.closePath();
  for (const h of holes) s.holes.push(archPath(new THREE.Path(), h.x, h.y, h.w, h.h));
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 3 }); g.translate(0, 0, -t / 2); solid(K, F, key, g);
}
/** A flat pointed-arch panel standing just proud of a face (glass, a dark door), and its moulded surround. */
export function lancet(K, F, key, x, y, z, w, h, t = .012) { const g = new THREE.ExtrudeGeometry(archPath(new THREE.Shape(), x, y, w, h), { depth: t, bevelEnabled: false, curveSegments: 3 }); g.translate(0, 0, z); solid(K, F, key, g); }
export function surround(K, F, key, x, y, z, w, h, b = .02, t = .025) { if (K.low) return; const s = archPath(new THREE.Shape(), x, y, w + 2 * b, h + b); s.holes.push(archPath(new THREE.Path(), x, y + .001, w, h)); const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 3 }); g.translate(0, 0, z); solid(K, F, key, g); }
/** A roof plane from its four corners (a, b along the eaves; c, d along the ridge), with thickness. */
export function slab(K, F, key, a, b, c, d, t = .02) {
  const A = [a, b, c, d].map((p) => new THREE.Vector3(...p)), n = A[1].clone().sub(A[0]).cross(A[3].clone().sub(A[0])).normalize().multiplyScalar(t), B = A.map((p) => p.clone().sub(n)), pos = [];
  const q = (p, r, s, u) => { for (const v of [p, r, s, p, s, u]) pos.push(v.x, v.y, v.z); };
  q(A[0], A[1], A[2], A[3]); q(B[1], B[0], B[3], B[2]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q(B[i], B[j], A[j], A[i]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); solid(K, F, key, g);
}
/** Gable roof (ridge along x) with thick eaves, a ridge course and, with ends, the triangles of wall under it. */
export function roof(K, F, key, w, d, y, rise, o = .04, wallKey = null, ridge = '#4a4650') {
  const hd = d / 2, k = rise / hd, e = hd + o, ye = y - o * k, x = w / 2 + (wallKey ? o * .6 : 0);
  slab(K, F, key, [-x, ye, e], [x, ye, e], [x, y + rise, 0], [-x, y + rise, 0]); slab(K, F, key, [x, ye, -e], [-x, ye, -e], [-x, y + rise, 0], [x, y + rise, 0]);
  if (ridge) box(K, F, ridge, 2 * x + .01, .022, .026, 0, y + rise - .006, 0);
  if (wallKey) for (const s of [1, -1]) { const p = [[-hd, y], [hd, y], [0, y + rise]]; wall(K, at(F, s * (w / 2 - .01), 0, 0, 0, PI / 2), wallKey, [[-hd, y], [0, y + rise - .01], [hd, y]], .02, [], y - .01); }
}
/** A flag flying from a pole, with a wave in it. */
export function flag(K, F, key, x, y, z, w = .24, h = .13) {
  const g = new THREE.BoxGeometry(w, h, .006, 6, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5; p.setZ(i, p.getZ(i) + Math.sin(u * 7) * .022 * u); p.setY(i, p.getY(i) * (1 - u * .25) - u * .02); }
  g.translate(x + w / 2, y, z); solid(K, F, key, g);
}
/** Lumpy boulder or bush: an icosahedron pushed about. */
export function lump(K, F, key, x, y, z, s, r, sx = 1, sy = .7, sz = 1, det = 1) {
  if (tooFine(K, F, 2 * s * Math.max(sx, sy, sz))) return;
  const g = new THREE.IcosahedronGeometry(s, det), p = g.attributes.position, seen = new Map(); const ry = r() * 6;
  for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(3)).join(); if (!seen.has(k)) seen.set(k, .8 + r() * .4); const m = seen.get(k); p.setXYZ(i, p.getX(i) * m, p.getY(i) * m, p.getZ(i) * m); }
  g.scale(sx, sy, sz); g.rotateY(ry); g.translate(x, y, z); solid(K, F, key, g);
}
