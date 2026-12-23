// @ts-nocheck
// Sculpting in soft clay: a shape is a list of lumps that melt into each other, and a skin is laid over them.
// Used for heads no human face would do for (peoples.js). Lumps and carvings are measured in the shape's own units.
import * as THREE from 'three';
import { sheet } from './anime.js';

/** an egg: middle, half its size each way; k: how softly it melts into what came before; mirrored to both sides when x isn't 0 */
export const egg = (x, y, z, rx, ry, rz, k = .08) => ({ k, two: x !== 0, d: (X, Y, Z) => { const a = (X - x) / rx, b = (Y - y) / ry, c = (Z - z) / rz, l = Math.sqrt(a * a + b * b + c * c), g = Math.sqrt((a / rx) ** 2 + (b / ry) ** 2 + (c / rz) ** 2); return l < 1e-5 ? -Math.min(rx, ry, rz) : l * (l - 1) / g; } });
/** a tapering limb from a (radius ra) to b (rb); wide: how much broader than high; both ends rounded */
export const limb = (a, b, ra, rb, k = .08, wide = 1) => { const [ax, ay, az] = a, bx = b[0] - ax, by = b[1] - ay, bz = b[2] - az, L = (bx * bx) / (wide * wide) + by * by + bz * bz; return { k, two: ax !== 0 || b[0] !== 0, d: (X, Y, Z) => { const px = (X - ax) / wide, py = Y - ay, pz = Z - az, t = Math.max(0, Math.min(1, (px * bx / wide + py * by + pz * bz) / L)), qx = px - bx / wide * t, qy = py - by * t, qz = pz - bz * t; return Math.sqrt(qx * qx + qy * qy + qz * qz) - (ra + (rb - ra) * t); } }; };
/** takes a lump away instead of adding it */
export const carve = (lump, k = .03) => ({ ...lump, k, cut: 1 });
export function clay(list) { return (x, y, z) => { let d = 9; for (const q of list) { let e = q.d(x, y, z); if (q.two) { const f = q.d(-x, y, z); e = Math.min(e, f); } if (q.cut) { const h = Math.max(q.k - Math.abs(d + e), 0) / q.k; d = Math.max(d, -e) + h * h * q.k * .25; } else { const h = Math.max(q.k - Math.abs(d - e), 0) / q.k; d = Math.min(d, e) - h * h * q.k * .25; } } return d; }; }
export const slope = (f, x, y, z, e = .004) => { const n = new THREE.Vector3(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)); return n.lengthSq() < 1e-12 ? n.set(0, 1, 0) : n.normalize(); };
/** the outermost skin met on the way in from far along (dx, dy, dz) towards the middle */
export function meet(f, mid, dx, dy, dz, far = 1.6) { let r = far; for (let i = 0; i < 70; i++) { const d = f(mid[0] + dx * r, mid[1] + dy * r, mid[2] + dz * r); if (d < .0008) break; r -= d * .85; if (r < .01) return [mid[0], mid[1], mid[2]]; } return [mid[0] + dx * r, mid[1] + dy * r, mid[2] + dz * r]; }
/** Skin over the whole shape, finest towards +z. Every point of it must be seen from mid. */
export function skinOver(f, mid, { nu = 96, nv = 66, front = .5 } = {}) { const g = sheet(nu, nv, (u, v) => { const a = (u + front * Math.sin(u * 2 * Math.PI) / (2 * Math.PI)) * 2 * Math.PI, w = v + .25 * Math.sin(v * 2 * Math.PI) / (2 * Math.PI), b = (w - .5) * Math.PI, c = Math.cos(b); return meet(f, mid, -Math.sin(a) * c, Math.sin(b), -Math.cos(a) * c); }), P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) { const n = slope(f, P.getX(i), P.getY(i), P.getZ(i), .012); N.setXYZ(i, n.x, n.y, n.z); } return g; }
/** the nearest point of the skin, lifted by h */
export function onSkin(f, x, y, z, h = 0) { for (let i = 0; i < 12; i++) { const d = f(x, y, z), n = slope(f, x, y, z); x -= n.x * d; y -= n.y * d; z -= n.z * d; } const n = slope(f, x, y, z); return [x + n.x * h, y + n.y * h, z + n.z * h]; }
