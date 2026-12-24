// @ts-nocheck
// Bodies in one piece. A creature's muscles and bones are lumps of a field (sculpt.js); `flesh` lays one unbroken skin over
// all of them, so there are no seams where a leg or a neck begins. Every point of the skin knows how deep it lies in a
// fold (uv.y) and how far its colour has gone over into its second one (uv.x); the shader adds the coat itself.
import * as THREE from 'three';
import { LOD, smooth } from './anime.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** lumps with a ball round each, so far ones cost nothing; put: where the whole shape stands (a matrix without skew) */
export function bodyOf(list, put = null) {
  const parts = list.map((q) => {
    const c = q.at ?? [0, 0, 0], two = !!q.two;
    return { k: q.k, two, cut: q.cut, near: q.near, d: q.d, c, x: two ? Math.abs(c[0]) : c[0], y: c[1], z: c[2], R: q.R ?? 9 };
  });
  const inv = put && new THREE.Matrix4().copy(put).invert().elements;
  const size = put ? new THREE.Vector3().setFromMatrixScale(put).x : 1;
  const joinOf = (parts) => {
  const join = (X, Y, Z) => {
    let d = 9;
    for (let i = 0; i < parts.length; i++) {
      const q = parts[i], x = (q.two ? Math.abs(X) - q.x : X - q.x), y = Y - q.y, z = Z - q.z, k = q.k, room = q.R + k + (q.cut ? Math.max(0, -d) : d);
      if (room < 0 || x * x + y * y + z * z > room * room) continue;
      let e = q.d(X, Y, Z);
      if (q.two) e = Math.min(e, q.d(-X, Y, Z));
      if (q.cut) { const h = Math.max(k - Math.abs(d + e), 0) / k; d = Math.max(d, -e) + h * h * k * 0.25; }
      else { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25; }
    }
    return d;
  };
  // the same shape for whoever only asks within `r` of a place where it is `d` deep: the lumps that can't be felt there are left out
  join.round = (X, Y, Z, d, r) => joinOf(parts.filter((q) => { const [cx, cy, cz] = q.c, ax = q.two ? Math.abs(X) - Math.abs(cx) : X - cx, far = Math.sqrt(ax * ax + (Y - cy) ** 2 + (Z - cz) ** 2) - q.R - r; return q.cut ? far <= q.k + Math.max(0, r - d) : far <= d + r + q.k; }).map((q) => (q.near ? { ...q, d: q.near(X, Y, Z, r) } : q)));
  return join;
  };
  const join = joinOf(parts);
  if (!put) return join;
  return (x, y, z) => join(inv[0] * x + inv[4] * y + inv[8] * z + inv[12], inv[1] * x + inv[5] * y + inv[9] * z + inv[13], inv[2] * x + inv[6] * y + inv[10] * z + inv[14]) * size;
}

/** the same field for many questions close together: each cube of space keeps only the lumps that matter in it */
export function nearby(f, cell) {
  const cubes = new Map(), r = cell * 0.87;
  return (x, y, z) => {
    const i = Math.floor(x / cell), j = Math.floor(y / cell), l = Math.floor(z / cell), key = i + 500 + 1000 * (j + 500 + 1000 * (l + 500));
    let h = cubes.get(key);
    if (!h) { const X = (i + 0.5) * cell, Y = (j + 0.5) * cell, Z = (l + 0.5) * cell; cubes.set(key, (h = f.round(X, Y, Z, f(X, Y, Z), r))); }
    return h(x, y, z);
  };
}

/** two shapes grown together over a distance of k */
export const grown = (a, b, k) => (x, y, z) => { const d = a(x, y, z), e = b(x, y, z), h = Math.max(k - Math.abs(d - e), 0) / k; return Math.min(d, e) - h * h * k * 0.25; };

/** which way is out */
function outward(f, p, e, n) {
  const a = f(p.x + e, p.y - e, p.z - e), b = f(p.x - e, p.y - e, p.z + e), c = f(p.x - e, p.y + e, p.z - e), d = f(p.x + e, p.y + e, p.z + e);
  n.set(a - b - c + d, -a - b + c + d, -a + b - c + d);
  return n.lengthSq() < 1e-14 ? n.set(0, 1, 0) : n.normalize();
}

/** planes across one axis: `step` apart, closer inside the fine stretches [from, to, step] */
function planes(lo, hi, step, fine) {
  const out = [lo];
  while (out.at(-1) < hi) {
    const x = out.at(-1);
    let s = step;
    for (const [a, b, t] of fine) s = Math.min(s, x > a - step && x < b ? t : t + Math.max(0, Math.max(a - step - x, x - b)) * 0.5);
    out.push(x + s);
  }
  return Float64Array.from(out);
}

/**
 * One skin over a field. box: [[x, y, z], [x, y, z]]; step: how far apart its points lie;
 * fine: { x, y, z } stretches with their own closer spacing (a head, the feet)
 */
export function flesh(f, box, step, fine = {}, fold = 1) {
  const k = LOD.q < 1 ? Math.max(1, (0.8 / LOD.q) ** 0.9) : 1, closer = (list) => (list ?? []).map(([a, b, s]) => [a, b, s * k]);
  const [X, Y, Z] = ['x', 'y', 'z'].map((a, i) => planes(box[0][i], box[1][i], step * k, closer(fine[a])));
  const nx = X.length, ny = Y.length, nz = Z.length, G = new Float32Array(nx * ny * nz).fill(NaN), B = 4;
  const at = (i, j, l) => i + nx * (j + ny * l);
  const bx = Math.ceil(nx / B), by = Math.ceil(ny / B), local = new Map(), reach = Math.max(0.135 * fold, step * 2.5);
  const middle = (A, i, n) => (A[i] + A[Math.min(A.length - 1, i + n)]) / 2, span = (A, i, n) => A[Math.min(A.length - 1, i + n)] - A[i], C = B * 4;
  // big blocks first, then small ones in those the skin may pass through, then the points of these
  for (let L = 0; L < nz; L += C) for (let J = 0; J < ny; J += C) for (let O = 0; O < nx; O += C) {
    const Mx = middle(X, O, C), My = middle(Y, J, C), Mz = middle(Z, L, C), D = f(Mx, My, Mz), W = Math.hypot(span(X, O, C), span(Y, J, C), span(Z, L, C)), some = Math.abs(D) < 0.75 * W, F = some && f.round ? f.round(Mx, My, Mz, D, W / 2 + reach) : f;
    for (let l = L; l < Math.min(nz, L + C); l += B) for (let j = J; j < Math.min(ny, J + C); j += B) for (let i = O; i < Math.min(nx, O + C); i += B) {
      const a = Math.min(nx - 1, i + B), b = Math.min(ny - 1, j + B), c = Math.min(nz - 1, l + B), mx = middle(X, i, B), my = middle(Y, j, B), mz = middle(Z, l, B);
      const d = some ? F(mx, my, mz) : D, wide = Math.hypot(span(X, i, B), span(Y, j, B), span(Z, l, B)), near = some && Math.abs(d) < 0.75 * wide, h = near && F.round ? F.round(mx, my, mz, d, wide / 2 + reach) : F;
      if (near) local.set(i / B + bx * (j / B + (by * l) / B), h);
      const fill = (i0, j0, l0, i1, j1, l1, far) => {
        for (let n = l0; n <= l1; n++) for (let m = j0; m <= j1; m++) for (let o = i0; o <= i1; o++) {
          const q = at(o, m, n);
          if (!far) { if (!(Math.abs(G[q]) < 5)) G[q] = h(X[o], Y[m], Z[n]); } else if (Number.isNaN(G[q])) G[q] = far;
        }
      };
      if (!near) { fill(i, j, l, a, b, c, d > 0 ? 6 : -6); continue; }
      for (let n = l; n < c; n += 2) for (let m = j; m < b; m += 2) for (let o = i; o < a; o += 2) {
        const e = h(middle(X, o, 2), middle(Y, m, 2), middle(Z, n, 2)), w = Math.hypot(span(X, o, 2), span(Y, m, 2), span(Z, n, 2));
        fill(o, m, n, Math.min(a, o + 2), Math.min(b, m + 2), Math.min(c, n + 2), Math.abs(e) < 0.75 * w ? 0 : e > 0 ? 6 : -6);
      }
    }
  }
  const P = [], id = new Int32Array(nx * ny * nz).fill(-1), I = [], whose = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], g = new Float64Array(8);
  for (let l = 0; l < nz - 1; l++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const q = at(i, j, l);
    let inside = 0;
    for (let c = 0; c < 8; c++) { g[c] = G[q + (c & 1) + ((c >> 1) & 1) * nx + (c >> 2) * nx * ny]; if (g[c] < 0) inside++; }
    if (!inside || inside === 8) continue;
    let x = 0, y = 0, z = 0, n = 0;
    for (const [a, b] of E) if (g[a] < 0 !== g[b] < 0) { const t = g[a] / (g[a] - g[b]), m = (c, s) => ((c >> s) & 1); x += m(a, 0) + (m(b, 0) - m(a, 0)) * t; y += m(a, 1) + (m(b, 1) - m(a, 1)) * t; z += m(a, 2) + (m(b, 2) - m(a, 2)) * t; n++; }
    id[q] = P.length / 3; whose.push(local.get(Math.floor(i / B) + bx * (Math.floor(j / B) + by * Math.floor(l / B))) ?? f);
    P.push(X[i] + (X[i + 1] - X[i]) * (x / n), Y[j] + (Y[j + 1] - Y[j]) * (y / n), Z[l] + (Z[l + 1] - Z[l]) * (z / n));
  }
  // a square of skin across every edge that goes in or out
  const face = (a, b, c, d, turn) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (turn) I.push(a, b, c, a, c, d); else I.push(a, c, b, a, d, c); };
  for (let l = 1; l < nz - 1; l++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const q = at(i, j, l), s = G[q] < 0;
    if (s !== G[q + 1] < 0) face(id[q], id[q - nx], id[q - nx - nx * ny], id[q - nx * ny], s);
    if (s !== G[q + nx] < 0) face(id[q], id[q - nx * ny], id[q - 1 - nx * ny], id[q - 1], s);
    if (s !== G[q + nx * ny] < 0) face(id[q], id[q - 1], id[q - 1 - nx], id[q - nx], s);
  }
  const count = P.length / 3, N = new Float32Array(P.length), U = new Float32Array(count * 2), p = V(0, 0, 0), n = V(0, 0, 0), e = step * 0.3, passes = LOD.q > 0.8 ? 2 : 1, depths = LOD.q > 0.6 ? [0.022, 0.06, 0.13] : [0.035, 0.11], much = LOD.q > 0.6 ? 0.55 : 0.68;
  for (let i = 0; i < count; i++) {
    const f = whose[i];
    p.fromArray(P, i * 3);
    for (let r = 0; r < passes; r++) { outward(f, p, e, n); p.addScaledVector(n, -Math.max(-step, Math.min(step, f(p.x, p.y, p.z)))); }
    if (passes > 1) outward(f, p, e, n);
    // how open it lies: far less room above the skin than there should be means a fold
    let open = 1;
    for (const h of depths) { const r = h * fold, room = f(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r) / r; open *= 1 - much * Math.max(0, Math.min(1, 1 - room)); }
    p.toArray(P, i * 3); n.toArray(N, i * 3); U[i * 2 + 1] = open;
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  o.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  o.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  o.setIndex(I);
  return o;
}

/** an egg, a tapering limb and a hollow, each with the ball it fits in; w: how much narrower across than deep */
export const lump = (x, y, z, rx, ry, rz, k = 0.05, turn = 0) => {
  const c = Math.cos(turn), s = Math.sin(turn);
  return { k, two: x !== 0, at: [x, y, z], R: Math.max(rx, ry, rz), d: (X, Y, Z) => { const v = Y - y, w = Z - z, a = (X - x) / rx, b = (c * v - s * w) / ry, q = (s * v + c * w) / rz, l = Math.sqrt(a * a + b * b + q * q), g = Math.sqrt((a / rx) ** 2 + (b / ry) ** 2 + (q / rz) ** 2); return l < 1e-5 ? -Math.min(rx, ry, rz) : (l * (l - 1)) / g; } };
};
export const bone = (a, b, ra, rb, k = 0.05, w = 1) => {
  const [ax, ay, az] = a, bx = (b[0] - ax) / w, by = b[1] - ay, bz = b[2] - az, L = bx * bx + by * by + bz * bz || 1e-9, slim = Math.min(1, w);
  return { k, two: ax !== 0 || b[0] !== 0, at: a.map((v, i) => (v + b[i]) / 2), R: Math.hypot(b[0] - ax, by, bz) / 2 + Math.max(ra, rb) * Math.max(1, w), d: (X, Y, Z) => { const px = (X - ax) / w, py = Y - ay, pz = Z - az, t = Math.max(0, Math.min(1, (px * bx + py * by + pz * bz) / L)), qx = px - bx * t, qy = py - by * t, qz = pz - bz * t; return (Math.sqrt(qx * qx + qy * qy + qz * qz) - (ra + (rb - ra) * t)) * (slim * 0.4 + 0.6); } };
};
export const hollow = (q, k = 0.02) => ({ ...q, k, cut: 1 });
export { smooth };
