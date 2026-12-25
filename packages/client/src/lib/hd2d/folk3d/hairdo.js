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
    // even steps over the skull, or the lock cuts through it where the way turns fast
    const way = Array.from({ length: 41 }, (_, i) => {
        const t = i / 40,
          p = from.clone().lerp(to, t);
        if (via) p.addScaledVector(via.clone().sub(from.clone().lerp(to, 0.5)), 4 * t * (1 - t));
        return p;
      }),
      gone = [0];
    for (let i = 1; i < 41; i++)
      gone.push(gone[i - 1] + way[i].clone().sub(HEART).normalize().distanceTo(way[i - 1].clone().sub(HEART).normalize()));
    const L = Array.from({ length: ROWS }, (_, r) => {
      const t = r / (ROWS - 1),
        d = t * gone[40];
      let i = 1;
      while (i < 40 && gone[i] < d) i++;
      const p = way[i - 1].clone().lerp(way[i], (d - gone[i - 1]) / Math.max(1e-6, gone[i] - gone[i - 1]));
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
/** A style whose locks all grow from the parting. The real ones begin anywhere on the skull; here each runs on up from there,
 *  so nothing ends half way down the head. Short ones that lay between them at the back are left out. */
export function grown(name) {
  const D = locksOf(name),
    size = ROWS * 7,
    out = [],
    long = [],
    at = (k, r) => new THREE.Vector3(D[k * size + r * 7], D[k * size + r * 7 + 1], D[k * size + r * 7 + 2]).divideScalar(6000),
    n = D.length / size,
    ends = Array.from({ length: n }, (_, k) => at(k, ROWS - 1)).filter((p) => p.z < -0.2);
  // how far each stands off the head on the whole: the outer ones stay outside all the way up
  const off = Array.from({ length: n }, (_, k) => {
    const high = [2, 3, 4, 5].map((r) => at(k, r)).filter((p) => p.y > 0.1);
    return high.reduce((sum, p) => sum + p.distanceTo(HEART) * (1 - 1 / outward(p)), 0) / (high.length || 1);
  });
  const order = off.map((_, k) => k).sort((a, b) => off[a] - off[b]),
    lift = off.slice();
  order.forEach((k, i) => (lift[k] = (0.02 * i) / n));
  const hem = ends.map((p) => p.y).sort((a, b) => a - b)[ends.length >> 2] ?? 0;
  for (let k = 0; k < n; k++) {
    const lock = D.slice(k * size, (k + 1) * size),
      root = at(k, 1),
      tip = at(k, ROWS - 1),
      mid = at(k, ROWS >> 1);
    if (tip.z > 0.1 && mid.y > 0.45 && tip.y > 0.2) {
      out.push(lock); // the fringe
      continue;
    }
    if (tip.z < 0 && tip.y > hem + 0.3) continue;
    if ([1, 2, 3, 4].some((r) => at(k, r).y > 0.35 && at(k, r).distanceTo(HEART) * (1 - 1 / outward(at(k, r))) > 0.22)) continue; // a stray
    const side = root.x < 0 ? -1 : 1,
      a = Math.abs(Math.atan2(root.x, root.z)) / Math.PI,
      from = new THREE.Vector3(side * 0.015, 1.03, lerp(0.28, -0.12, smooth(0.05, 0.8, a)));
    laid(from, 0.05);
    if (at(k, 0).y > 0.86 && root.y > 0.8) {
      // it does begin at the top: it only must not sink into the skull on its way
      const above = 0.07 + lift[k];
      for (let r = 0; r < ROWS; r++) {
        const p = at(k, r),
          stands = p.distanceTo(HEART) * (1 - 1 / outward(p));
        if (p.y < 0.2 || stands >= above) continue;
        laid(p, above);
        lock.set([p.x * 6000, p.y * 6000, p.z * 6000], r * 7);
      }
      out.push(lock);
      long.push(lock);
      continue;
    }
    // ...the others come out from under those
    lift[k] += 0.04;
    const high = root.distanceTo(HEART) * (1 - 1 / outward(root)),
      path = [],
      over = 10,
      across = new THREE.Vector3(...[3, 4, 5].map((c) => D[k * size + 14 + c])),
      turned = across.cross(at(k, 3).sub(root)).dot(at(k, 2).sub(HEART)) < 0 ? -1 : 1; // some real ones lie face down
    for (let i = 0; i < over; i++) {
      const t = i / over;
      path.push([laid(from.clone().lerp(root, t), lerp(lift[k], Math.max(lift[k], high), t * t)), 1, lerp(0.55, 1, t)]);
    }
    for (let r = 1; r < ROWS; r++) path.push([at(k, r), r, 1]);
    const far = [0];
    for (let i = 1; i < path.length; i++) far.push(far[i - 1] + path[i][0].distanceTo(path[i - 1][0]));
    const up = Math.max(2, Math.min(5, Math.round((far[over] / far[far.length - 1]) * 18)));
    for (let r = 0; r < ROWS; r++) {
      const d = r <= up ? (far[over] * r) / up : lerp(far[over], far[far.length - 1], (r - up) / (ROWS - 1 - up));
      let i = 1;
      while (i < path.length - 1 && far[i] < d) i++;
      const g = (d - far[i - 1]) / Math.max(1e-5, far[i] - far[i - 1]),
        p = path[i - 1][0].clone().lerp(path[i][0], g),
        row = Math.round(lerp(path[i - 1][1], path[i][1], g)),
        w = lerp(path[i - 1][2], path[i][2], g);
      lock.set([p.x * 6000, p.y * 6000, p.z * 6000], r * 7);
      const wide = [3, 4, 5].map((c) => D[k * size + row * 7 + c]);
      if (r < up) {
        // over the skull it lies flat, across the way it runs
        const next = laid(from.clone().lerp(root, Math.min(1, (r + 1) / up)), 0.05),
          along = next.sub(laid(from.clone().lerp(root, Math.max(0, (r - 1) / up)), 0.05)).normalize(),
          flat = along.cross(p.clone().sub(HEART).normalize()).normalize(),
          long = Math.hypot(...wide) * w;
        lock.set([flat.x * long, flat.y * long, flat.z * long], r * 7 + 3);
      } else
        lock.set(
          wide.map((v) => v * turned),
          r * 7 + 3,
        );
      lock[r * 7 + 6] = D[k * size + row * 7 + 6];
    }
    out.push(lock);
    long.push(lock);
  }
  // where two neighbours part ways, as over the ears, others run between them
  for (const side of [1, -1]) {
    const round = long
      .map((lock) => {
        let best = 0;
        for (let r = 1; r < ROWS; r++) if (Math.abs(lock[r * 7 + 1] / 6000 - 0.55) < Math.abs(lock[best * 7 + 1] / 6000 - 0.55)) best = r;
        return { lock, a: Math.atan2(lock[best * 7] * side, lock[best * 7 + 2]) };
      })
      .filter(({ a }) => a > 0.7)
      .sort((p, q) => p.a - q.a);
    for (let i = 1; i < round.length; i++) {
      const [p, q] = [round[i - 1], round[i]],
        more = Math.min(9, Math.ceil((q.a - p.a) / 0.1) - 1);
      for (let j = 1; j <= more; j++) {
        const near = j / (more + 1),
          // lower down they join the nearer one
          part = (r) => lerp(near, near < 0.5 ? near * 0.3 : 1 - (1 - near) * 0.3, smooth(0.5, 0.15, p.lock[r * 7 + 1] / 6000)),
          lock = p.lock.map((v, c) => lerp(v, q.lock[c], part(Math.floor(c / 7))));
        for (let r = 0; r < ROWS; r++) {
          const o = r * 7,
            spot = new THREE.Vector3(lock[o], lock[o + 1], lock[o + 2]).divideScalar(6000),
            w = Math.hypot(lock[o + 3], lock[o + 4], lock[o + 5]) || 1,
            full = lerp(Math.hypot(...p.lock.slice(o + 3, o + 6)), Math.hypot(...q.lock.slice(o + 3, o + 6)), part(r));
          if (spot.y > 0.1 && outward(spot) * 0.95 < 1) laid(spot, 0.05);
          lock.set([spot.x * 6000, spot.y * 6000, spot.z * 6000, ...[3, 4, 5].map((c) => (lock[o + c] / w) * full), 250], o);
        }
        out.push(lock);
      }
    }
  }
  // on the skull they all lie in one layer, so none is painted as if it lay in another's shade
  for (const lock of out)
    for (let r = 0; r < ROWS; r++) lock[r * 7 + 6] *= 1 - 0.9 * smooth(0, 0.4, lock[r * 7 + 1] / 6000);
  return together(...out);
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
      const w = h.length();
      if (o.snug && m.y > 0.8) {
        // on the crown a lock lies flat, none stands on its edge
        o3.copy(m).sub(HEART).normalize();
        h.addScaledVector(o3, -h.dot(o3) * smooth(0.8, 0.9, m.y));
        if (h.length() < w * 0.3) h.crossVectors(t, o3);
        h.setLength(w);
      }
      const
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
const dice = (i) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5;
  return v - Math.floor(v);
};
/** Short hair as one sculpted sheet, so nothing can cut through anything else. It is combed along paths: way(u) = the points
 *  a hair at u runs through (-1 = one side, 0 = the middle, 1 = the other side), off(u, s) = how far it stands off the skin on
 *  its way (s = 0 the root, 1 the tip). It is furrowed into `clumps` broad locks, each ending in its own point.
 *  free = it leaves the head: way gives the very points, off only moves them out from there.
 *  deep = how deep the furrows are, cut = how far the points reach back, wander = how much the locks bend. */
export function sculpted({ way, off, free, clumps = 15, deep = 0.026, cut = 0.16, wander = 0.03, soft = 0.55, seed = 1, rows = 24 }) {
  const near = LOD.q > 0.6,
    nx = near ? 8 : 4,
    ny = near ? rows : Math.ceil(rows * 0.45);
  // locks of uneven width
  const share = Array.from({ length: clumps }, (_, i) => 0.45 + 1.1 * dice(i + seed * 31)),
    all = share.reduce((a, b) => a + b, 0),
    from = [];
  share.reduce((at, w, i) => ((from[i] = at), at + (2 * w) / all), -1);
  const P = [],
    U = [],
    C = [],
    S = [],
    V = [],
    H = [],
    I = [];
  const wide = clumps * nx + 1,
    paths = Array.from({ length: 65 }, (_, i) => way(i / 32 - 1)),
    n = new THREE.Vector3(),
    out = new THREE.Vector3();
  for (let i = 0; i < wide; i++) {
    const c = Math.min(clumps - 1, Math.floor(i / nx)),
      x = (i - c * nx) / nx, // across its lock
      u = from[c] + (x * 2 * share[c]) / all,
      size = share[c] / 1.55,
      edge = c + (x > 0.5 ? 1 : 0), // some furrows are shallow, so a few broad locks stand out
      cleft = 0.35 + 0.65 * dice(edge * 5 + seed),
      round = Math.sin(Math.PI * Math.min(1, Math.max(0, x))) ** 0.55,
      fine = 0.5 + 0.5 * Math.cos(x * Math.PI * 6 + dice(c + seed) * 6),
      tent = 1 - Math.abs(2 * x - 1) ** 1.5,
      long = 1 - cut * (0.8 * lerp(dice(edge * 9 + seed), dice(c * 3 + seed), tent) + (0.5 + 0.9 * size) * (1 - tent) * cleft);
    for (let j = 0; j <= ny; j++) {
      const s = (j / ny) * long,
        bent = u + wander * Math.sin(s * 4.2 + u * 5 + seed) * smooth(0, 0.35, s) * (1 - u * u),
        side = (Math.max(-1, Math.min(1, bent)) + 1) * 32,
        g = Math.min(63, Math.floor(side)),
        [pts, next] = [paths[g], paths[g + 1]],
        d = s * (pts.length - 1),
        k = Math.min(pts.length - 2, Math.floor(d)),
        q = pts[k].clone().lerp(pts[k + 1], d - k).lerp(out.copy(next[k]).lerp(next[k + 1], d - k), side - g),
        grow = smooth(0, 0.12, s) * (0.35 + 0.65 * smooth(1, 0.8, j / ny)),
        rib = deep * grow * (round - 1) * (0.7 + 0.6 * size) * cleft + deep * 0.22 * grow * (fine - 0.5) + deep * 0.5 * grow * (dice(c * 7 + seed) - 0.5) * round,
        high = off(bent, s) * lerp(1, 0.45, smooth(0.86, 1, j / ny) * smooth(0.5, 0.9, s));
      if (free) {
        const y = q.y,
          axis = out.set(0, Math.min(HEART.y, y), HEART.z);
        n.copy(q).sub(axis).normalize();
        q.addScaledVector(n, high + rib);
        if (y > 0.1 && q.distanceTo(HEART) * (1 - 1 / outward(q)) < 0.05) laid(q, 0.05);
      } else laid(q, Math.max(0.012, high + rib));
      P.push(q);
      H.push(Math.max(0, 1 + (rib / deep) * 0.95));
      const lane = c % 2 ? 1 - x : x;
      U.push((1 + 0.14 + 0.72 * lane) / 4, 0.985 - soft * (j / ny));
      S.push(0.1 * smooth(0.5, 1, s));
    }
  }
  const h = ny + 1;
  for (let i = 0; i < wide - 1; i++)
    for (let j = 0; j < ny; j++) {
      const a = i * h + j,
        b = a + h;
      I.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new THREE.BufferGeometry(),
    A = [];
  P.forEach((q, i) => {
    V.push(q.x, q.y, q.z);
    const j = i % h,
      t = P[i + (j < ny ? 1 : 0)].clone().sub(P[i - (j > 0 ? 1 : 0)]);
    if (t.lengthSq() < 1e-12) t.set(0, -1, 0);
    t.normalize();
    A.push(t.x, t.y, t.z);
    const shade = 0.98 * lerp(0.58, 1.02, Math.min(1, H[i]));
    C.push(shade, shade, shade);
  });
  for (const [key, d, c] of [
    ['position', V, 3],
    ['uv', U, 2],
    ['color', C, 3],
    ['along', A, 3],
    ['sway', S, 1],
  ])
    g.setAttribute(key, new THREE.Float32BufferAttribute(d, c));
  g.setIndex(I);
  g.computeVertexNormals();
  const N = g.attributes.normal;
  P.forEach((q, i) => {
    n.fromBufferAttribute(N, i);
    out.set(q.x, free ? Math.max(0, q.y - HEART.y) : q.y - HEART.y, q.z - HEART.z).normalize();
    if (n.dot(out) < 0) n.negate();
    n.lerp(out, 0.25).normalize();
    N.setXYZ(i, n.x, n.y, n.z);
  });
  return g;
}
/** Hair standing up in a crest from the forehead over the top to the nape: one furrowed fin whose upper edge runs out in
 *  points. high = its height, thick = half its width at the root, clumps = how many points it has. */
export function crest({ high = 0.42, thick = 0.08, clumps = 13, seed = 1 } = {}) {
  const near = LOD.q > 0.6,
    nu = clumps * (near ? 10 : 4),
    nv = near ? 9 : 4,
    share = Array.from({ length: clumps }, (_, i) => 0.6 + 0.8 * dice(i + seed * 17)),
    all = share.reduce((a, b) => a + b, 0),
    from = [];
  share.reduce((at, w, i) => ((from[i] = at), at + w / all), 0);
  const P = [],
    U = [],
    C = [],
    S = [],
    A = [],
    I = [],
    N = [],
    dir = new THREE.Vector3(),
    back = new THREE.Vector3();
  for (const side of [1, -1])
    for (let i = 0; i <= nu; i++) {
      const c = Math.min(clumps - 1, Math.floor((i * clumps) / nu)),
        x = (i * clumps) / nu - c, // along its own point
        u = from[c] + (x * share[c]) / all,
        turn = lerp(0.62, 3.75, u),
        round = Math.sin(Math.PI * x) ** 0.6;
      dir.set(0, Math.sin(turn), Math.cos(turn));
      back.set(0, Math.cos(turn), -Math.sin(turn));
      const root = laid(HEART.clone().add(dir), -0.01),
        rises = smooth(-0.02, 0.2, u) * (1 - 0.5 * smooth(0.4, 0.9, u)) * (1 - 0.6 * smooth(0.88, 1, u)),
        tall = high * (0.35 + 0.65 * rises) * (0.68 + 0.32 * (1 - Math.abs(2 * x - 1) ** 1.2) + 0.14 * (dice(c * 5 + seed) - 0.5));
      for (let j = 0; j <= nv; j++) {
        const s = j / nv,
          fine = 0.05 * Math.cos(x * Math.PI * 6),
          half = thick * smooth(-0.04, 0.12, u) * (1 - 0.55 * smooth(0.6, 1, u)) * (1 - s ** 1.6) * (0.72 + 0.28 * round + fine);
        const p = root.clone().addScaledVector(dir, tall * s).addScaledVector(back, tall * (0.12 * s + 0.4 * s * s));
        p.x = side * half;
        P.push(p.x, p.y, p.z);
        N.push(side * 0.85, dir.y * (0.2 + 0.4 * s), dir.z * (0.2 + 0.4 * s));
        U.push((1 + 0.14 + 0.72 * (c % 2 ? 1 - x : x)) / 4, 0.985 - 0.45 * s);
        const shade = lerp(0.62, 1.04, Math.min(1, 0.25 + 0.75 * round)) * lerp(0.8, 1.05, s);
        C.push(shade, shade, shade);
        A.push(dir.x, dir.y, dir.z);
        S.push(0.05 * s);
      }
    }
  const h = nv + 1;
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const a = (k * (nu + 1) + i) * h + j,
          b = a + h;
        if (k) I.push(a, b, a + 1, b, b + 1, a + 1);
        else I.push(a, a + 1, b, b, a + 1, b + 1);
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
  g.normalizeNormals();
  return g;
}
export const HAIRDOS = Object.keys(DATA);
