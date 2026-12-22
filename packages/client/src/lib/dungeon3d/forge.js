// @ts-nocheck
// A small workshop for props: shapes are gathered by material and joined into one mesh each, so a prop of a hundred
// parts still draws in a handful of calls. Textures are laid at world scale (32 texels a unit) by the way a face looks,
// and every part is a little darker near the floor.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI, V = (a) => new THREE.Vector3(...a);
const mats = new Map();
/** A plain colour, shared by every prop that uses it. */
export function paint(color, metal = 0, rough = .75, o = {}) {
  const k = [color, metal, rough, JSON.stringify(o)].join();
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, ...o }));
  return mats.get(k);
}
/** A lit colour (lamps, screens, embers). */
export const lit = (color, power = 1.4, o = {}) => paint(color, 0, .4, { emissive: color, emissiveIntensity: power, ...o });
export const seeThrough = (color, opacity, o = {}) => paint(color, 0, .08, { transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, ...o });

/** A box with its edges taken off, so they catch the light. */
function chamfer(w, h, d, c) {
  c = Math.min(c, w * .45, h * .45, d * .45); const x = w / 2, y = h / 2, z = d / 2, pos = [];
  const tri = (a, b, e) => { const n = V(b).sub(V(a)).cross(V(e).sub(V(a))); const out = n.dot(new THREE.Vector3((a[0] + b[0] + e[0]) / w, (a[1] + b[1] + e[1]) / h, (a[2] + b[2] + e[2]) / d)); pos.push(...a, ...(out < 0 ? [...e, ...b] : [...b, ...e])); };
  const quad = (a, b, e, f) => { tri(a, b, e); tri(a, e, f); };
  // corner points: the corner of the face that looks along axis k
  const P = (sx, sy, sz, k) => [sx * (x - (k === 0 ? 0 : c)), sy * (y - (k === 1 ? 0 : c)), sz * (z - (k === 2 ? 0 : c))];
  for (const s of [-1, 1]) {
    quad(P(s, -1, -1, 0), P(s, 1, -1, 0), P(s, 1, 1, 0), P(s, -1, 1, 0));
    quad(P(-1, s, -1, 1), P(1, s, -1, 1), P(1, s, 1, 1), P(-1, s, 1, 1));
    quad(P(-1, -1, s, 2), P(1, -1, s, 2), P(1, 1, s, 2), P(-1, 1, s, 2));
    for (const t of [-1, 1]) {
      quad(P(s, t, -1, 0), P(s, t, 1, 0), P(s, t, 1, 1), P(s, t, -1, 1));
      quad(P(s, -1, t, 0), P(s, 1, t, 0), P(s, 1, t, 2), P(s, -1, t, 2));
      quad(P(-1, s, t, 1), P(1, s, t, 1), P(1, s, t, 2), P(-1, s, t, 2));
      for (const q of [-1, 1]) tri(P(s, t, q, 0), P(s, t, q, 1), P(s, t, q, 2));
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
/** A chiselled rock: a ball with flat faces cut off it. */
export function chiselled(r, sx, sy, sz, rnd, cuts, det) {
  const g = new THREE.IcosahedronGeometry(1, det), p = g.attributes.position, v = new THREE.Vector3(), N = [];
  for (let i = 0; i < cuts; i++) { const a = rnd() * 2 * PI, u = rnd() * 2 - 1, q = Math.sqrt(1 - u * u); N.push([new THREE.Vector3(Math.cos(a) * q, u, Math.sin(a) * q), .58 + rnd() * .3]); }
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); for (const [n, d] of N) { const k = v.dot(n); if (k > d) v.addScaledVector(n, d - k); } p.setXYZ(i, v.x * r * sx, v.y * r * sy, v.z * r * sz); }
  g.computeVertexNormals(); return g;
}
/** A six-sided crystal with an uneven point. */
export function crystalGeo(r, h, rnd, seg = 6) {
  const pos = [], a = [], b = [], ax = (rnd() - .5) * r * .7, az = (rnd() - .5) * r * .7;
  for (let i = 0; i < seg; i++) { const t = i / seg * 2 * PI + (rnd() - .5) * .3, q = r * (.82 + rnd() * .3); a.push([Math.cos(t) * q * .8, 0, Math.sin(t) * q * .8]); b.push([Math.cos(t) * q, h * (.6 + rnd() * .2), Math.sin(t) * q]); }
  for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; pos.push(...a[i], ...b[i], ...b[j], ...a[i], ...b[j], ...a[j], ...b[i], ax, h, az, ...b[j]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
/** A shape skinned over oval rings: [x, y, z, half width, half height] along any path that runs mostly along z (or up). */
function loftGeo(rings, seg, up, sq) {
  const pos = [], ring = rings.map(([x, y, z, a, b]) => Array.from({ length: seg }, (_, i) => { const t = i / seg * 2 * PI, c = Math.cos(t), s = Math.sin(t), f = (v) => Math.sign(v) * Math.pow(Math.abs(v), sq); return up ? [x + f(c) * a, y, z - f(s) * b] : [x + f(c) * a, y + f(s) * b, z]; }));
  const tri = (a, b, c) => pos.push(...a, ...b, ...c);
  for (let k = 0; k + 1 < ring.length; k++) for (let i = 0; i < seg; i++) { const j = (i + 1) % seg, A = ring[k][i], B = ring[k][j], C = ring[k + 1][j], D = ring[k + 1][i]; tri(A, B, C); tri(A, C, D); }
  for (const [k, f] of [[0, 1], [ring.length - 1, 0]]) { const [x, y, z] = rings[k]; for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; f ? tri([x, y, z], ring[k][j], ring[k][i]) : tri([x, y, z], ring[k][i], ring[k][j]); } }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return smooth(g, .55);
}
/** Normals averaged across faces that meet gently, left sharp where they turn hard. */
function smooth(g, lim) {
  const p = g.attributes.position, n = new Float32Array(p.count * 3), F = [], at = new Map(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); const m = b.clone().sub(a).cross(c.clone().sub(a)), area = m.length(); if (area) m.divideScalar(area); F.push([m, area]);
    for (let k = 0; k < 3; k++) { const key = [p.getX(i + k), p.getY(i + k), p.getZ(i + k)].map((v) => Math.round(v * 2e3)).join(); if (!at.has(key)) at.set(key, []); at.get(key).push(i + k); } }
  for (const L of at.values()) for (const i of L) { const me = F[Math.floor(i / 3)][0]; a.set(0, 0, 0); for (const j of L) { const [m, s] = F[Math.floor(j / 3)]; if (m.dot(me) > lim) a.addScaledVector(m, s); } a.normalize(); n[i * 3] = a.x; n[i * 3 + 1] = a.y; n[i * 3 + 2] = a.z; }
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); return g;
}

/** Start a prop in group `g`. Call `done()` once every part is laid. Heights are to the underside of a part. */
export function forge(g) {
  const bins = new Map(), e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  let frame = null;
  const W = {
    /** Parts laid inside `fn` take this place and turn. */
    at(x, y, z, rot, fn, s = 1) { const old = frame, m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(e.set(...(rot || [0, 0, 0]))), new THREE.Vector3(s, s, s)); frame = old ? old.clone().multiply(m) : m; fn(); frame = old; return W; },
    put(geo, m, x = 0, y = 0, z = 0, rot, sc) {
      geo = geo.index ? geo.toNonIndexed() : geo; const t = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q.setFromEuler(rot ? e.set(...rot) : e.set(0, 0, 0)), sc ? V(sc) : one); if (frame) t.premultiply(frame);
      const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2), img = m.map, k = img ? (m.userData.span || 1) : 1;
      if (img) for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); const X = p.getX(i) + x * .37, Y = p.getY(i), Z = p.getZ(i) + z * .53; uv[i * 2] = (ax > ay && ax > az ? Z : X) * k; uv[i * 2 + 1] = (ay >= ax && ay >= az ? Z : Y) * k; }
      const o = new THREE.BufferGeometry(); o.setAttribute('position', p.clone()); o.setAttribute('normal', n.clone()); o.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.applyMatrix4(t);
      if (!bins.has(m)) bins.set(m, []); bins.get(m).push(o); return W; },
    box: (m, w, h, d, x = 0, y = 0, z = 0, rot, c = .012) => W.put(Math.min(w, h, d) < .034 ? new THREE.BoxGeometry(w, h, d) : chamfer(w, h, d, c), m, x, y + h / 2, z, rot),
    cyl: (m, rt, rb, h, x = 0, y = 0, z = 0, seg = 12, rot, open) => W.put(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!open), m, x, y + h / 2, z, rot),
    /** A rod between two points. */
    rod(m, a, b, r, seg = 6, r2 = r) { const A = V(a), B = V(b), d = B.clone().sub(A), L = d.length(); const geo = new THREE.CylinderGeometry(r2, r, L, seg); geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return W.put(geo, m, ...A.add(B).multiplyScalar(.5).toArray()); },
    /** A square beam between two points. */
    beam(m, a, b, w, d = w) { const A = V(a), B = V(b), D = B.clone().sub(A), L = D.length(); const geo = chamfer(w, L, d, .01); geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize())); return W.put(geo, m, ...A.add(B).multiplyScalar(.5).toArray()); },
    pipe: (m, pts, r, seg = 6, n = pts.length * 4) => W.put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), n, r, seg), m),
    turn(m, prof, x = 0, y = 0, z = 0, seg = 14, rot, sc) { return W.put(smooth(new THREE.LatheGeometry(prof.map(([a, b]) => new THREE.Vector2(Math.max(a, 1e-4), b)), seg).toNonIndexed(), .6), m, x, y, z, rot, sc); },
    ring: (m, R, r, x = 0, y = 0, z = 0, rot = [PI / 2, 0, 0], seg = 16, arc = 2 * PI, s2 = 6) => W.put(new THREE.TorusGeometry(R, r, s2, seg, arc), m, x, y, z, rot),
    ball: (m, r, x = 0, y = 0, z = 0, sc, seg = 10, rot) => W.put(new THREE.SphereGeometry(r, seg, Math.max(5, seg - 3)), m, x, y, z, rot, sc),
    cone: (m, r, h, x = 0, y = 0, z = 0, seg = 6, rot) => W.put(new THREE.ConeGeometry(r, h, seg), m, x, y + h / 2, z, rot),
    rock: (m, r, x, y, z, rnd, sx = 1, sy = .8, sz = 1, cuts = 11, det = 3) => W.put(chiselled(r, sx, sy, sz, rnd, cuts, det), m, x, y, z, [0, rnd() * 6.28, 0]),
    crystal: (m, r, h, x, y, z, rnd, rot, seg) => W.put(crystalGeo(r, h, rnd, seg), m, x, y, z, rot),
    loft: (m, rings, o = {}) => W.put(loftGeo(rings, o.seg || 12, !!o.up, o.sq || 1), m, o.x || 0, o.y || 0, o.z || 0, o.rot),
    panel: (m, w, h, x, y, z, rot) => W.put(new THREE.PlaneGeometry(w, h), m, x, y, z, rot),
    /** A drip-built spike of stone or ice: rippled, flared at the foot, a touch crooked. */
    spike(m, r, h, x, z, rnd, seg = 9, y = 0, down) { const n = 9, s = rnd() * 9, lean = (rnd() - .5) * .22 * h, R = []; for (let k = 0; k <= n; k++) { const t = k / n, a = r * (Math.pow(1 - t, 1.25) * .86 + .3 * Math.exp(-t * 9)) * (1 + .13 * Math.sin(t * 23 + s)) + .004; R.push([lean * t * t, h * t, .1 * lean * Math.sin(t * 6 + s), a * (1 + .1 * Math.sin(s * 3 + k)), a]); }
      const geo = loftGeo(R, seg, true, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const an = Math.atan2(p.getZ(i), p.getX(i)), f = 1 + .12 * Math.sin(an * 3 + s) * (1 - p.getY(i) / h); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); }
      return W.put(smooth(geo, .5), m, x, y, z, [down ? PI : 0, rnd() * 6.28, 0]); },
    done(shade = true) {
      for (const [m, L] of bins) { const geo = mergeGeometries(L);
        if (shade && !m.transparent && !(m.emissiveIntensity > .8 && m.emissive.getHex())) { const p = geo.attributes.position, n = geo.attributes.normal, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const y = Math.max(0, p.getY(i)); const v = (.66 + .34 * Math.min(1, y / .3)) * (n.getY(i) < -.5 ? .7 : 1); c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = v; } geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
        const o = new THREE.Mesh(geo, geo.attributes.color ? shaded(m) : m); o.castShadow = !m.transparent && !(m.emissiveIntensity > .8 && m.emissive.getHex()); o.receiveShadow = !m.transparent; if (m.transparent) o.renderOrder = 1; g.add(o); }
      bins.clear(); return g; },
  };
  return W;
}
const twins = new WeakMap();
function shaded(m) { if (m.vertexColors) return m; if (!twins.has(m)) { const c = m.clone(); c.vertexColors = true; if (m.onBeforeCompile) { c.onBeforeCompile = m.onBeforeCompile; c.customProgramCacheKey = m.customProgramCacheKey; } twins.set(m, c); } return twins.get(m); }
