// @ts-nocheck
// Hairstyles taken from real hair models (bases/hair.js), rebuilt as broad painted locks in our own look.
import * as THREE from 'three';
import { LOD, headPt, smooth } from './anime.js';
import DATA from './bases/hair.js';

const ROWS = 9,
  read = new Map(),
  lerp = (a, b, t) => a + (b - a) * t;

/** the locks of a hairstyle: 7 numbers for each of nine places from root to tip */
function locksOf(name) {
  if (typeof name !== 'string') return name;
  if (!read.has(name)) {
    const raw = atob(DATA[name]),
      bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
    read.set(name, new Int16Array(bytes.buffer));
  }
  return read.get(name);
}

const HEART = new THREE.Vector3(0, 0.55, -0.03);
/** how far out from the middle of the head a point lies: 1 = on the skin */
export function outward(p) {
  const d = p.clone().sub(HEART),
    turn = Math.atan2(-d.x, -d.z) / (Math.PI * 2);
  let lo = 0.02,
    hi = 3;
  for (let i = 0; i < 14; i++) {
    const s = (lo + hi) / 2,
      y = HEART.y + d.y * s,
      ring = y < 1 && y > 0.08 ? headPt(turn, y, 0, 0.12) : null;
    if (ring && Math.hypot(d.x * s, d.z * s + HEART.z) < Math.hypot(ring.x, ring.z)) lo = s;
    else hi = s;
  }
  return 1 / lo;
}
/** a point moved straight out or in until it lies `off` above the skin */
export const laid = (p, off) => {
  const d = p.clone().sub(HEART),
    skin = 1 / outward(p);
  return p
    .copy(HEART)
    .addScaledVector(d, skin)
    .addScaledVector(d.normalize(), off);
};
/** where on the head: a = 0 the nose, .25 an ear, .5 the back; side = 1 or -1 */
export const spot = (a, y, side = 1, off = 0) => headPt((((0.5 - a * side) % 1) + 1) % 1, y, off, 0.2);
/** Locks combed over the skull, for hairdoGeo: each one {from, to, w, end, off, rise} runs the short way over the head from
 *  one point to another. w and end = its half width at its root and its tip, off = height above the skin (climb = at its tip), rise = more of it midway. */
export function combed(list) {
  const D = new Int16Array(list.length * ROWS * 7),
    N = new THREE.Vector3(),
    T = new THREE.Vector3();
  list.forEach(({ from, to, via, w, end = w, off = 0.05, climb = off, rise = 0.02, deep = 0 }, k) => {
    const L = Array.from({ length: ROWS }, (_, r) => {
      const t = r / (ROWS - 1),
        p = from.clone().lerp(to, t);
      if (via) p.addScaledVector(via.clone().sub(from.clone().lerp(to, 0.5)), 4 * t * (1 - t));
      return laid(p, lerp(off, climb, t) + rise * 4 * t * (1 - t));
    });
    L.forEach((p, r) => {
      T.copy(L[Math.min(ROWS - 1, r + 1)]).sub(L[Math.max(0, r - 1)]).normalize();
      N.copy(p).sub(HEART).normalize();
      T.cross(N).normalize();
      const wide = lerp(w, end, r / (ROWS - 1));
      D.set(
        [...p.toArray().map((v) => v * 6000), ...T.toArray().map((v) => v * wide * 30000), deep * 1000],
        (k * ROWS + r) * 7,
      );
    });
  });
  return D;
}
/** several sets of locks as one */
export const together = (...sets) => {
  const all = sets.map(locksOf),
    D = new Int16Array(all.reduce((n, a) => n + a.length, 0));
  let at = 0;
  for (const a of all) {
    D.set(a, at);
    at += a.length;
  }
  return D;
};
/** only the locks that keep(root, tip, middle) picks */
export const some = (name, keep) => {
  const D = locksOf(name),
    size = ROWS * 7,
    at = (k, r) => new THREE.Vector3(...[0, 1, 2].map((c) => D[k * size + r * 7 + c] / 6000));
  const picked = Array.from({ length: D.length / size }, (_, k) => k).filter((k) => keep(at(k, 0), at(k, ROWS - 1), at(k, ROWS >> 1)));
  return together(...picked.map((k) => D.subarray(k * size, (k + 1) * size)));
};

const LAYER = 0.012,
  FLOOR = 0.048;
/** The order hair falls in: of two locks that cross on the head, the one that grows higher up lies on top. First the lower
 *  ones sink under those above them, down to the scalp; where there's no room left, the upper ones rise. */
export function layered(name) {
  const D = locksOf(name).slice(),
    size = ROWS * 7,
    n = D.length / size,
    q = new THREE.Vector3(),
    dir = [],
    skin = [],
    high = [],
    wide = [],
    rank = [];
  for (let k = 0; k < n; k++) {
    let y = 0;
    for (let r = 0; r < ROWS; r++) {
      const o = k * size + r * 7;
      q.set(D[o], D[o + 1], D[o + 2]).divideScalar(6000);
      if (r < 5) y += q.y / 5;
      const s = 1 / outward(q);
      q.sub(HEART);
      const long = q.length();
      dir.push(q.clone().divideScalar(long));
      skin.push(long * s);
      // what hangs free of the head, or below it, stays as it is
      high.push(q.y + HEART.y < 0.2 || long - long * s > 0.26 ? null : long - long * s);
      wide.push(Math.hypot(D[o + 3], D[o + 4], D[o + 5]) / 30000);
    }
    rank.push(y);
  }
  const was = high.slice(),
    under = high.map(() => []),
    over = high.map(() => []);
  for (let a = 0; a < high.length; a++) {
    if (high[a] === null) continue;
    const ka = Math.floor(a / ROWS);
    for (let b = 0; b < high.length; b++) {
      const kb = Math.floor(b / ROWS);
      if (high[b] === null || rank[kb] < rank[ka] + 0.02 || b % ROWS === ROWS - 1) continue;
      const near = (wide[a] + wide[b]) * 0.8 + 0.02;
      if (dir[a].distanceTo(dir[b]) * skin[a] < near) {
        under[a].push(b);
        over[b].push(a);
      }
    }
  }
  const ease = () => {
    const old = high.slice();
    for (let i = 0; i < high.length; i++) {
      const r = i % ROWS,
        a = r ? old[i - 1] : old[i],
        b = r < ROWS - 1 ? old[i + 1] : old[i];
      if (old[i] !== null) high[i] = ((a ?? old[i]) + 2 * old[i] + (b ?? old[i])) / 4;
    }
  };
  const down = rank.map((_, k) => k).sort((a, b) => rank[b] - rank[a]);
  for (const k of down)
    for (let r = 0; r < ROWS; r++) {
      const a = k * ROWS + r;
      for (const b of under[a]) high[a] = Math.max(Math.min(high[a], FLOOR), Math.min(high[a], high[b] - LAYER));
    }
  ease();
  for (const k of down.reverse())
    for (let r = 0; r < ROWS; r++) {
      const a = k * ROWS + r;
      for (const b of under[a]) high[b] = Math.max(high[b], Math.min(high[a] + LAYER, was[b] + 0.02));
    }
  // no lock stands off the ones it lies on, or daylight shows between them
  for (const k of down)
    for (let r = 0; r < ROWS; r++) {
      const a = k * ROWS + r;
      if (high[a] === null) continue;
      let best = FLOOR;
      for (const b of over[a]) best = Math.max(best, high[b]);
      high[a] = Math.min(high[a], best + 0.022);
    }
  ease();
  high.forEach((h, i) => {
    if (h === null) return;
    // further down, where hair hangs free, it keeps its own shape
    const y = HEART.y + dir[i].y * (skin[i] + was[i]);
    q.copy(HEART).addScaledVector(dir[i], skin[i] + lerp(was[i], h, smooth(0.2, 0.5, y) * smooth(0.26, 0.15, was[i])));
    D.set([q.x * 6000, q.y * 6000, q.z * 6000], i * 7);
  });
  return D;
}
/** locks from the whorl down over the sides and the back, just above the hair of a style whose own locks begin lower down */
export function crowned(name, n = 13) {
  const D = locksOf(name),
    tall = (p) => {
      let best = 0.05;
      const q = new THREE.Vector3(),
        d = p.clone().sub(HEART).normalize();
      for (let i = 0; i < D.length; i += 7) {
        q.set(D[i], D[i + 1], D[i + 2]).divideScalar(6000);
        if (q.clone().sub(HEART).normalize().distanceTo(d) < 0.2)
          best = Math.max(best, Math.min(0.15, q.distanceTo(HEART) - q.distanceTo(HEART) / outward(q)));
      }
      return best;
    };
  const list = [];
  for (const side of [1, -1])
    for (let i = 0; i < n; i++) {
      const a = lerp(0.14, 0.49, i / (n - 1)),
        y = 0.34 + 0.3 * ((i * 0.618 + (side > 0 ? 0 : 0.37)) % 1) + (a < 0.24 ? 0.14 : 0),
        to = spot(a, y, side);
      list.push({
        from: new THREE.Vector3(side * 0.02, 1.03, lerp(0.16, -0.12, i / (n - 1))),
        to,
        w: 0.045,
        end: 0.078,
        off: 0.05,
        climb: tall(to) + 0.012,
        rise: 0.03,
        deep: (i % 3) * 0.1,
      });
    }
  return combed(list);
}

/** A hairstyle as one geometry, in head heights. o.tip = where along a lock it begins to narrow, o.point = how slim it ends,
 *  o.arch = how round it is across, o.sway = how much it moves. o.keep(root, tip, middle) picks some of its locks,
 *  o.move(point) shifts them, o.mirror swaps left and right, o.snug = how far above the crown they may stand,
 *  o.all = none left out from afar. name = a style, or locks made by combed(). */
export function hairdoGeo(name, o = {}) {
  const D = locksOf(name),
    near = LOD.q > 0.6,
    size = ROWS * 7,
    place = (k, r) => new THREE.Vector3(D[k * size + r * 7], D[k * size + r * 7 + 1], D[k * size + r * 7 + 2]).divideScalar(6000);
  let kept = Array.from({ length: D.length / size }, (_, k) => k);
  if (o.keep) kept = kept.filter((k) => o.keep(place(k, 0), place(k, ROWS - 1), place(k, ROWS >> 1)));
  // the most seen come first; from afar the rest is left out, but never the fringe
  if (!near && !o.all) kept = kept.filter((k, i) => i < kept.length * 0.55 || (place(k, ROWS - 1).z > 0.12 && place(k, ROWS >> 1).y > 0.45));
  const flip = o.mirror ? -1 : 1,
    rows = near ? (o.rows ?? 12) : o.rows ? 9 : 5,
    nx = near ? 4 : 2,
    wide = near ? 1 : 1.3,
    tip = o.tip ?? 0.6,
    point = o.point ?? 2,
    arch = o.arch ?? 0.34;
  const P = [],
    N = [],
    U = [],
    C = [],
    A = [],
    S = [],
    I = [];
  const at = (k, t, c) => {
    const f = Math.min(ROWS - 1.001, t * (ROWS - 1)),
      i = Math.floor(f),
      g = f - i,
      v = (r) => D[k * size + Math.max(0, Math.min(ROWS - 1, r)) * 7 + c],
      [a, b, d, e] = [v(i - 1), v(i), v(i + 1), v(i + 2)];
    return 0.5 * (2 * b + (d - a) * g + (2 * a - 5 * b + 4 * d - e) * g * g + (3 * b - a - 3 * d + e) * g ** 3);
  };
  const m = new THREE.Vector3(),
    h = new THREE.Vector3(),
    t = new THREE.Vector3(),
    n = new THREE.Vector3(),
    nn = new THREE.Vector3(),
    vol = new THREE.Vector3();
  const o3 = new THREE.Vector3();
  const middle = (k, q, to) => {
    to.set(at(k, q, 0) * flip, at(k, q, 1), at(k, q, 2)).divideScalar(6000);
    if (o.snug && to.y > 0.8 && outward(to) > 1) {
      const high = to.distanceTo(laid(o3.copy(to), 0));
      if (high > o.snug) laid(to, o.snug);
    }
    return o.move ? o.move(to) : to;
  };
  for (const k of kept) {
    const base = P.length / 3,
      lane = (k * 3) % 4,
      tone = 0.94 + ((k * 0.618) % 1) * 0.1,
      cut = 0.94 + ((k * 0.377) % 1) * 0.06;
    let len = 0;
    for (let r = 1; r < ROWS; r++)
      len += Math.hypot(...[0, 1, 2].map((c) => D[k * size + r * 7 + c] - D[k * size + (r - 1) * 7 + c])) / 6000;
    for (let j = 0; j <= rows; j++) {
      const s = j / rows,
        q = s * cut;
      middle(k, q, m);
      h.set(at(k, q, 3) * flip, at(k, q, 4), at(k, q, 5)).divideScalar((30000 / wide) * flip);
      middle(k, Math.min(1, q + 0.04), t)
        .sub(middle(k, Math.max(0, q - 0.04), n))
        .normalize();
      h.addScaledVector(t, -h.dot(t));
      const w = h.length(),
        shape = (0.45 + 0.55 * smooth(0, 0.22, s)) * (s > tip ? Math.max(0.03, 1 - ((s - tip) / (1 - tip)) ** point) : 1),
        deep = at(k, q, 6) / 1000;
      h.normalize();
      n.crossVectors(h, t).normalize();
      vol.set(m.x, m.y > 0.15 ? (m.y - 0.42) * 0.9 : 0, m.z + 0.03).normalize();
      m.addScaledVector(vol, -0.05 * (1 - smooth(0, 0.22, s))); // a lock grows out from under the others
      for (let i = 0; i <= nx; i++) {
        const x = (i / nx) * 2 - 1;
        P.push(
          m.x + h.x * x * w * shape + n.x * (1 - x * x) * w * shape * arch,
          m.y + h.y * x * w * shape + n.y * (1 - x * x) * w * shape * arch,
          m.z + h.z * x * w * shape + n.z * (1 - x * x) * w * shape * arch,
        );
        nn.copy(n).addScaledVector(h, x * 0.8).normalize().lerp(vol, 0.55).normalize();
        N.push(nn.x, nn.y, nn.z);
        U.push((lane + 0.12 + 0.76 * (x * 0.5 + 0.5)) / 4, 0.985 - (o.soft ?? 0.8) * s);
        const c = tone * lerp(1, 0.55, Math.max(0, Math.min(1, deep))) * lerp(0.86, 1, smooth(1, 0.7, Math.abs(x)));
        C.push(c, c, c);
        A.push(t.x, t.y, t.z);
        S.push(Math.max(0, s - 0.2) * len * (m.y < 0.35 ? 1 : 0.35) * (o.sway ?? 1));
      }
    }
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < nx; i++) {
        const a = base + j * (nx + 1) + i,
          b = a + nx + 1;
        I.push(a, b, a + 1, a + 1, b, b + 1);
      }
  }
  const g = new THREE.BufferGeometry();
  for (const [key, d, c] of [
    ['position', P, 3],
    ['normal', N, 3],
    ['uv', U, 2],
    ['color', C, 3],
    ['along', A, 3],
    ['sway', S, 1],
  ])
    g.setAttribute(key, new THREE.Float32BufferAttribute(d, c));
  g.setIndex(I);
  return g;
}
export const HAIRDOS = Object.keys(DATA);
