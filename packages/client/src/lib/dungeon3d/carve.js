// @ts-nocheck
// Carving for the prop workshop (forge.js): flat shapes standing out of a face, frames round an opening, a people's sign.
import * as THREE from 'three';

const PI = Math.PI;
/** A carved flat shape standing out of a face that looks to +z: points round it, how thick. */
export function slab(W, m, pts, depth, x = 0, y = 0, z = 0, rot, bevel = .012, holes = []) {
  const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([a, b]) => new THREE.Vector2(a, b))));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(.001, depth - bevel * 2), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, bevel); return W.put(g, m, x, y, z, rot);
}
/** round, pointed and square openings: the points of the outline, foot at 0 */
export const outline = {
  round: (w, h, n = 14) => { const r = w / 2, P = [[-r, 0]]; for (let i = 0; i <= n; i++) { const a = PI - i / n * PI; P.push([Math.cos(a) * r, h - r + Math.sin(a) * r]); } P.push([r, 0]); return P; },
  disc: (w, h = w, n = 22) => Array.from({ length: n }, (_, i) => { const a = -i / n * 2 * PI; return [Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2]; }),
  pointed: (w, h, n = 8, belly = .16) => { const r = w / 2, P = [[-r, 0]], y0 = h * .42; for (let i = 0; i <= n; i++) { const t = i / n; P.push([-r * (1 - t ** 1.9) - Math.sin(t * PI) * r * belly, y0 + (h - y0) * t]); } for (let i = n - 1; i >= 0; i--) { const [x, y] = P[1 + i]; P.push([-x, y]); } P.push([r, 0]); return P; },
  heavy: (w, h) => [[-w / 2, 0], [-w / 2, h * .74], [-w * .3, h], [w * .3, h], [w / 2, h * .74], [w / 2, 0]],
  square: (w, h) => [[-w / 2, 0], [-w / 2, h], [w / 2, h], [w / 2, 0]],
  bulkhead: (w, h, c = .16) => [[-w / 2, c], [-w / 2, h - c], [-w / 2 + c, h], [w / 2 - c, h], [w / 2, h - c], [w / 2, c], [w / 2 - c, 0], [-w / 2 + c, 0]],
  crooked: (w, h, r) => [[-w / 2, 0], [-w * (.44 + r() * .1), h * .94], [w * .06, h * (1 + r() * .06)], [w * (.42 + r() * .12), h * .9], [w / 2, 0]],
};
/** an opening of a shape; `rnd` is only for the crooked ones */
export const opening = (shape, w, h, rnd) => (shape === 'crooked' ? outline.crooked(w, h, rnd) : outline[shape](w, h));
export const grown = (P, d) => { const cy = P.reduce((s, p) => s + p[1], 0) / P.length, W2 = Math.max(...P.map((p) => p[0])), H = Math.max(...P.map((p) => p[1])); return P.map(([x, y]) => [x * (W2 + d) / W2, y <= .001 ? y : y > cy ? y + d * Math.min(1, (y - cy) / (H - cy) * 1.4) : y]); };
/** A frame round an opening of that outline, `t` wide. */
export function frame(W, m, P, t, depth, x = 0, y = 0, z = 0, bevel = .012) {
  const O = grown(P, t); return slab(W, m, O, depth, x, y, z, undefined, bevel, [[...P].reverse()]);
}

/** The sign of a people, about `s` across, standing out of a face at z. */
export function motif(W, m, kind, x, y, z, s = .3) {
  const o = (a, b) => [x + a * s, y + b * s, z], r = .045 * s + .003, rod = (a, b, q = r) => W.rod(m, o(...a), o(...b), q, 5);
  switch (kind) {
    case 'hammer': rod([0, -.5], [0, .3]); W.box(m, .62 * s, .26 * s, .07 * s + .01, x, y + .16 * s, z); break;
    case 'pick': rod([0, -.5], [0, .42]); W.pipe(m, [o(-.5, .12), o(-.25, .34), o(0, .42), o(.25, .34), o(.5, .12)], r * 1.3, 5); break;
    case 'axe': rod([0, -.5], [0, .5]); for (const q of [-1, 1]) slab(W, m, [[0, .02], [q * .4, -.12], [q * .46, .2], [q * .4, .5], [0, .34]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'crown': slab(W, m, [[-.45, -.3], [-.5, .3], [-.24, .02], [0, .45], [.24, .02], [.5, .3], [.45, -.3]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'wolf': slab(W, m, [[-.36, .5], [-.14, .24], [.14, .24], [.36, .5], [.4, .06], [.16, -.3], [0, -.5], [-.16, -.3], [-.4, .06]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'spider': W.ball(m, .15 * s, ...o(0, -.08), [1, 1.25, .5], 9).ball(m, .09 * s, ...o(0, .17), [1, 1, .6], 8); for (const q of [-1, 1]) for (const [a, b, c, d] of [[.34, .42, .3, .62], [.44, .18, .56, .3], [.44, -.12, .56, -.32], [.32, -.3, .34, -.62]]) W.pipe(m, [o(0, .08), o(q * a, b), o(q * c, d)], r * .7, 4, 6); break;
    case 'wave': for (const q of [-.22, .06, .34]) W.pipe(m, [-.5, -.25, 0, .25, .5].map((a, i) => o(a, q - .1 + (i % 2) * .16)), r, 4); break;
    case 'cap': W.turn(m, [[.5, 0], [.44, .2], [.26, .36], [0, .42]].map(([a, b]) => [a * s, b * s]), x, y, z, 12, undefined, [1, 1, .3]); rod([0, -.5], [0, .02], r * 2); break;
    case 'moon': W.ring(m, .4 * s, .06 * s, x, y, z, [0, 0, .9], 16, PI * 1.35); W.ball(m, .07 * s, ...o(.12, .05), undefined, 7); break;
    case 'gem': W.put(new THREE.OctahedronGeometry(.42 * s), m, x, y, z, [0, 0, 0], [.75, 1, .4]); break;
    case 'gear': W.ring(m, .3 * s, .07 * s, x, y, z, [0, 0, 0], 18); for (let i = 0; i < 8; i++) { const a = i * PI / 4; W.box(m, .14 * s, .16 * s, .06 * s + .008, x + Math.cos(a) * .42 * s, y + Math.sin(a) * .42 * s - .08 * s, z, [0, 0, a]); } break;
    case 'tooth': for (const q of [-.34, 0, .34]) W.cone(m, .13 * s, .7 * s, x + q * s, y - .4 * s, z, 6, [PI, 0, 0]); break;
    case 'dragon': W.pipe(m, [o(-.4, -.5), o(.2, -.36), o(.24, -.06), o(-.2, .1), o(-.05, .4), o(.3, .42)], r * 1.8, 6); W.cone(m, .1 * s, .3 * s, x + .36 * s, y + .3 * s, z, 5, [0, 0, -1.5]); for (const q of [-1, 1]) W.pipe(m, [o(0, 0), o(q * .5, .3), o(q * .55, -.1)], r, 4); break;
    case 'cheese': slab(W, m, [[-.5, -.25], [.5, -.25], [.5, .1], [-.5, .36]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'root': for (const [a, b] of [[-.4, -.5], [-.14, -.55], [.16, -.5], [.42, -.42]]) W.pipe(m, [o(0, .5), o(a * .3, .1), o(a, b)], r, 5); break;
    case 'hand': W.box(m, .3 * s, .34 * s, .03, x, y - .4 * s, z); for (let i = 0; i < 4; i++) rod([-.12 + i * .08, -.1], [-.18 + i * .12, .4 - Math.abs(i - 1.5) * .06], r); rod([.12, -.24], [.34, .02]); break;
    case 'lamp': W.box(m, .3 * s, .4 * s, .05, x, y - .1 * s, z).cone(m, .24 * s, .2 * s, x, y + .3 * s, z, 4); break;
    case 'arrow': slab(W, m, [[-.5, -.12], [.06, -.12], [.06, -.36], [.5, 0], [.06, .36], [.06, .12], [-.5, .12]].map(([a, b]) => [a * s, b * s]).reverse(), .012, x, y, z - .006, undefined, 0); break;
    case 'star': slab(W, m, Array.from({ length: 10 }, (_, i) => { const a = PI / 2 - i * PI / 5, q = (i % 2 ? .2 : .5) * s; return [Math.cos(a) * q, Math.sin(a) * q]; }), .02, x, y, z - .01, undefined, 0); break;
    case 'rose': W.ring(m, .3 * s, .05 * s, x, y, z, [0, 0, 0], 16); for (let i = 0; i < 6; i++) { const a = i * PI / 3; W.ring(m, .15 * s, .035 * s, x + Math.cos(a) * .22 * s, y + Math.sin(a) * .22 * s, z, [0, 0, 0], 10); } break;
    case 'eye': W.pipe(m, [o(-.5, 0), o(-.2, .24), o(.2, .24), o(.5, 0)], r, 5).pipe(m, [o(-.5, 0), o(-.2, -.24), o(.2, -.24), o(.5, 0)], r, 5).ball(m, .13 * s, x, y, z, [1, 1, .5], 9); break;
    case 'skull': W.ball(m, .32 * s, ...o(0, .1), [1, 1, .7], 11).box(m, .3 * s, .24 * s, .16 * s, x, y - .36 * s, z + .04 * s); break;
    case 'key': W.ring(m, .17 * s, r, x, y + .3 * s, z, [0, 0, 0], 12); rod([0, .13], [0, -.5]); rod([0, -.46], [.2, -.46]); rod([0, -.3], [.16, -.3]); break;
    case 'sun': W.ball(m, .2 * s, x, y, z, [1, 1, .3], 12); for (let i = 0; i < 8; i++) { const a = i * PI / 4; rod([Math.cos(a) * .28, Math.sin(a) * .28], [Math.cos(a) * .5, Math.sin(a) * .5]); } break;
    case 'atom': for (const a of [0, 1.05, 2.1]) W.put(new THREE.TorusGeometry(.42 * s, r * .8, 5, 22), m, x, y, z, [0, 0, a], [1, .36, 1]); W.ball(m, .09 * s, x, y, z, undefined, 8); break;
    case 'planet': W.ball(m, .28 * s, x, y, z, [1, 1, .4], 12).put(new THREE.TorusGeometry(.48 * s, r, 5, 24), m, x, y, z, [0, 0, .4], [1, .26, 1]); break;
    case 'laurel': for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const a = -PI / 2 + q * (.35 + i * .42); W.ball(m, .09 * s, x + Math.cos(a) * .4 * s, y + Math.sin(a) * .4 * s, z, [.6, 1.4, .4], 6, [0, 0, a]); } break;
    default: W.ring(m, .35 * s, r, x, y, z, [0, 0, 0], 16);
  }
}
