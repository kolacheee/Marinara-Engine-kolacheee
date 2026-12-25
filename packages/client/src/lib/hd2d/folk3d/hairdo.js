// @ts-nocheck
// Hairstyles taken from real hair models (bases/hair.js), rebuilt as broad painted locks in our own look.
import * as THREE from 'three';
import { LOD, smooth } from './anime.js';
import DATA from './bases/hair.js';

const ROWS = 9,
  read = new Map(),
  lerp = (a, b, t) => a + (b - a) * t;

/** the locks of a hairstyle: 7 numbers for each of nine places from root to tip */
function locksOf(name) {
  if (!read.has(name)) {
    const raw = atob(DATA[name]),
      bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
    read.set(name, new Int16Array(bytes.buffer));
  }
  return read.get(name);
}

/** A hairstyle as one geometry, in head heights. o.tip = where along a lock it begins to narrow, o.point = how slim it ends,
 *  o.arch = how round it is across, o.sway = how much it moves. o.keep(root, tip, middle) picks some of its locks,
 *  o.move(point) shifts them, o.mirror swaps left and right. */
export function hairdoGeo(name, o = {}) {
  const D = locksOf(name),
    near = LOD.q > 0.6,
    size = ROWS * 7,
    place = (k, r) => new THREE.Vector3(D[k * size + r * 7], D[k * size + r * 7 + 1], D[k * size + r * 7 + 2]).divideScalar(6000);
  let kept = Array.from({ length: D.length / size }, (_, k) => k);
  if (o.keep) kept = kept.filter((k) => o.keep(place(k, 0), place(k, ROWS - 1), place(k, ROWS >> 1)));
  // the most seen come first; from afar the rest is left out, but never the fringe
  if (!near) kept = kept.filter((k, i) => i < kept.length * 0.55 || (place(k, ROWS - 1).z > 0.12 && place(k, ROWS >> 1).y > 0.45));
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
  const middle = (k, q, to) => {
    to.set(at(k, q, 0) * flip, at(k, q, 1), at(k, q, 2)).divideScalar(6000);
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
