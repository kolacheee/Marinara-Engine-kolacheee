// The smaller landmarks and roadside things, built finer: market stalls and halls, broken towers and walls, mines, culverts,
// inns and teahouses, wrecks, sheds, vehicles, ships, a stadium, the settings' tag landmarks. Each keeps the footprint, the
// facing and the arguments of the simple model it stands in for; pieces.js drops the fine parts on the low detail tier.
import { rng } from './noise.js';
import { THREE, TD, tsz, PI, at, box, cyl, solid, lathe, bar, wall, slab, roof, flag, lump } from './pieces.js';

const DARK = '#0c0a0e', LIT = '#ffd890!e', SNOW = (winter, k) => (winter ? 'roof_snow' : k);
/** A generator of its own for a model's small variations, so they never move what is placed after it. */
export const own = (F, salt = 0) => rng((Math.floor(Math.abs(F.m.elements[12]) * 97) * 7919) ^ (Math.floor(Math.abs(F.m.elements[14]) * 89) * 31) ^ (salt * 101 + 17));
const pick = (r, a) => a[Math.floor(r() * a.length)];

// ---------------------------------------------------------------- shared parts
/** A framed window on a face to +z (ry turns it): dark or lit pane, a cross bar and a sill. */
export function win(K, F, x, y, z, w = .07, h = .09, o = {}) {
  const f = o.ry ? at(F, x, 0, z, 0, o.ry) : at(F, x, 0, z), fr = o.frame || 'beam';
  box(K, f, fr, w + .024, h + .024, .01, 0, y - .012, 0); box(K, f, o.lit ? LIT : '#2c323c', w, h, .014, 0, y, 0);
  box(K, f, fr, .008, h, .018, 0, y, 0); box(K, f, fr, w + .04, .012, .028, 0, y - .02, .006);
}
export function door(K, F, x, y, z, w = .1, h = .17, o = {}) {
  const f = o.ry ? at(F, x, 0, z, 0, o.ry) : at(F, x, 0, z), fr = o.frame || 'beam';
  box(K, f, fr, w + .03, h + .018, .012, 0, y, 0); box(K, f, o.key || 'wood_v', w, h, .018, 0, y, 0); box(K, f, o.step || 'wallstone', w + .06, .02, .06, 0, y - .012, .03);
}
/** A tread wheel lying on its axle (axle along z). */
export function wheel(K, F, x, y, z, r = .035, t = .022, key = '#17171a', segs = 9) {
  const g = new THREE.CylinderGeometry(r, r, t, segs); g.rotateX(PI / 2); g.translate(x, y, z); solid(K, F, key, g);
  if (!K.low) { const c = new THREE.CylinderGeometry(r * .45, r * .45, t + .006, 6); c.rotateX(PI / 2); c.translate(x, y, z); solid(K, F, '#8a8c90', c); }
}
/** A spoked wheel in the x-y plane. */
export function spoked(K, F, x, y, z, r, key, n = 8, t = .014) {
  const g = new THREE.TorusGeometry(r, t, 5, 18); g.translate(x, y, z); solid(K, F, key, g);
  for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; bar(K, F, key, [x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], t * .8); }
}
/** A side profile (x, y points) extruded across z: car bodies, hulls. */
export function profile(K, F, key, pts, w, z = 0) {
  const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }); g.translate(0, 0, z - w / 2); solid(K, F, key, g);
}
/** A wall along x with a round-headed opening, and the ring of cut stones round it. */
export function archWall(K, F, key, w, h, t, r, spring, o = {}) {
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); for (const [x, y] of o.top || [[w / 2, h], [-w / 2, h]]) s.lineTo(x, y); s.closePath();
  const p = new THREE.Path(); p.moveTo(-r, .001); p.lineTo(-r, spring); p.absarc(0, spring, r, PI, 0, true); p.lineTo(r, .001); p.closePath(); s.holes.push(p);
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, -t / 2); solid(K, F, key, g);
  const n = 9; for (let i = 0; i < n; i++) { const a = PI * (i + .5) / n, b = at(F, Math.cos(a) * (r + .025), spring + Math.sin(a) * (r + .025), t / 2, 0, 0, a - PI / 2); box(K, b, i === (n - 1) / 2 ? (o.key2 || 'limestone') : (o.ring || 'limestone#c8c0b0'), PI * (r + .02) / n - .006, .07, .03, 0, -.035, 0); }
  for (const x of [-1, 1]) for (let i = 0; i < Math.round(spring / .07); i++) box(K, F, o.ring || 'limestone#c8c0b0', .05 + (i % 2) * .02, .06, .03, x * (r + .025), i * .07, t / 2);
}
/** A round wall whose top is broken off at the heights given (one per point round the ring), 0 = fallen to its foot. */
function brokenRing(K, F, key, r, t, tops) {
  const n = tops.length, pos = [], P = (i, q, y) => { const a = i / n * 2 * PI; return [Math.sin(a) * q, y, Math.cos(a) * q]; }, Q = (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < n; i++) { const a = tops[i], b = tops[(i + 1) % n]; if (a <= 0 && b <= 0) continue; const o = r + t / 2, k = r - t / 2, y = -.05;
    Q(P(i, o, y), P(i + 1, o, y), P(i + 1, o, b), P(i, o, a)); Q(P(i + 1, k, y), P(i, k, y), P(i, k, a), P(i + 1, k, b)); Q(P(i, o, a), P(i + 1, o, b), P(i + 1, k, b), P(i, k, a)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); solid(K, F, key, g);
}
/** Fallen masonry: cut blocks lying at all angles with smaller stuff between them. */
export function fallen(K, F, key, n, w, d, r, x = 0, z = 0) {
  for (let i = 0; i < n; i++) { const q = at(F, x + (r() - .5) * w, .01, z + (r() - .5) * d, (r() - .5) * .5, r() * 3, (r() - .5) * .5), s = .05 + r() * .06; if (i % 3) box(K, q, key, s * 1.5, s * .8, s, 0, -.01, 0); else lump(K, q, key, 0, 0, 0, s * .8, r, 1.3, .6, 1, 0); }
}
/** Heaped goods: baskets of round things. */
function basket(K, F, x, y, z, r, col, s = .035) { lathe(K, F, 'cloth_linen#a8814e', [[s * .75, 0], [s, s * .8], [s * .9, s * .8]], 7, x, z, 0, y); for (let i = 0; i < 4; i++) { const g = new THREE.IcosahedronGeometry(s * .42, 0); g.translate(x + Math.cos(i * 1.6) * s * .45, y + s * .9, z + Math.sin(i * 1.6) * s * .45); solid(K, F, col, g); } }
/** A small house with framing, windows, a door and a chimney; front to +z. */
function cottage(K, F, w, d, h, o = {}) {
  const r = o.r || own(F, 3), W = o.wall || 'plaster_cream', rk = o.roof || 'roof_thatch', pitch = o.pitch ?? .95, rise = d / 2 * pitch;
  box(K, F, 'rubble', w + .03, .07, d + .03, 0, -.05, 0); box(K, F, W, w, h, d, 0, 0, 0);
  roof(K, F, rk, w, d, h, rise, .055, W, rk === 'roof_snow' ? null : o.ridge || (rk === 'roof_thatch' ? '#8a6c34' : '#5a3a2a'));
  if (!o.plain) for (const s of [1, -1]) { for (const x of [-w / 2 + .012, w / 2 - .012]) box(K, F, 'beam', .028, h, .014, x, 0, s * d / 2); box(K, F, 'beam', w, .024, .014, 0, h - .026, s * d / 2); if (h > .34) box(K, F, 'beam', w, .024, .014, 0, h * .5, s * d / 2); }
  const fl = h > .34 ? 2 : 1, fh = h / fl, n = Math.max(2, Math.round(w / .2)); for (let s = 0; s < fl; s++) for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; if (s === 0 && i === (o.door ?? 0)) { door(K, F, x, .005, d / 2 + .004); continue; } win(K, F, x, s * fh + fh * .36, d / 2 + .005, .065, .08, { lit: (i + s) % 2 === 0 }); }
  if (!K.low) win(K, F, w / 2 + .005, fh * .36, 0, .065, .08, { ry: PI / 2 });
  for (let s = 0; s < fl; s++) for (let i = 0; i < n; i++) if ((i + s) % 2) win(K, F, -w / 2 + (i + .5) * w / n, s * fh + fh * .36, -d / 2 - .005, .065, .08, { ry: PI, lit: s });
  if (o.chimney !== false) { const x = w * .28; box(K, F, 'wallstone', .075, rise * .75 + .1, .075, x, h + rise * .3, -d * .14); box(K, F, 'limestone', .09, .018, .09, x, h + rise * 1.05 + .09, -d * .14); }
}

// ---------------------------------------------------------------- medieval
export function medStall(K, f, i) {
  const C = [['cloth_red', 'cloth_linen'], ['cloth_teal', 'cloth_linen'], ['cloth_linen', 'cloth_linen#c89a48']][i % 3], r = rng(i * 31 + 5);
  box(K, f, 'wood', .27, .018, .15, 0, .092, .01); box(K, f, 'board', .25, .085, .012, 0, .005, .075); for (const x of [-.12, .12]) box(K, f, 'wood', .02, .09, .13, x, 0, .01);
  for (const x of [-.13, .13]) { box(K, f, 'wood', .015, .215, .015, x, 0, .09); box(K, f, 'wood', .015, .27, .015, x, 0, -.09); } bar(K, f, 'wood', [-.13, .265, -.09], [.13, .265, -.09], .013);
  for (let k = 0; k < 6; k++) { const x0 = -.16 + k * .0535, x1 = x0 + .0535; slab(K, f, C[k % 2], [x0, .195, .135], [x1, .195, .135], [x1, .275, -.11], [x0, .275, -.11], .008); box(K, f, C[k % 2], .052, .028, .005, (x0 + x1) / 2, .168, .134); }
  const G = [['#c84a30', '#7a9a3a', '#e0a83a'], ['#8a5a34', '#d8c8a0', '#6a7a9a'], ['#d8b060', '#b8602c', '#8a3a5a']][i % 3]; for (let k = 0; k < 3; k++) basket(K, f, -.085 + k * .085, .11, .02, r, G[k], .033);
  box(K, f, 'board', .07, .055, .06, .175, 0, .02, .3); lathe(K, f, 'cloth_linen', [[.03, 0], [.036, .025], [.02, .05], [.012, .055], [.02, .066]], 7, -.175, .03);
}
export function hall(K, F, w, d, winter) {
  const g = .2, u = .24, T = SNOW(winter, 'roof_terra'), n = Math.max(3, Math.round(w / .24)), hd = d / 2;
  box(K, F, 'wallstone', w + .06, .05, d + .06, 0, -.05, 0);
  // an open arcade of stone below, the council chamber in timber and plaster over it
  const holes = Array.from({ length: n }, (_, i) => ({ x: -w / 2 + (i + .5) * w / n, y: .001, w: w / n * .62, h: g * .84 }));
  for (const s of [1, -1]) wall(K, at(F, 0, 0, s * (hd - .02)), 'limestone', [[-w / 2, g], [w / 2, g]], .04, holes); for (const s of [1, -1]) wall(K, at(F, s * (w / 2 - .02), 0, 0, 0, PI / 2), 'limestone', [[-hd, g], [hd, g]], .04, [-1, 1].map((q) => ({ x: q * d * .22, y: .001, w: d * .28, h: g * .84 })));
  box(K, F, '#2a221c', w * .55, g, d * .5, 0, 0, 0); box(K, F, 'limestone#c8c0b0', w + .04, .025, d + .04, 0, g, 0);
  box(K, F, 'plaster_cream', w + .02, u, d + .02, 0, g + .025, 0); const y = g + .025;
  for (const s of [1, -1]) { for (const q of [0, u - .024]) box(K, F, 'beam', w + .035, .024, .014, 0, y + q, s * (hd + .012)); for (let i = 0; i <= n; i++) box(K, F, 'beam', .026, u, .014, -w / 2 + i * w / n, y, s * (hd + .012)); for (let i = 0; i < n; i++) win(K, F, -w / 2 + (i + .5) * w / n, y + .08, s * (hd + .014), .075, .1, { lit: i % 2 === 0, ry: s > 0 ? 0 : PI }); }
  for (const s of [1, -1]) { for (const z of [-hd, 0, hd]) box(K, F, 'beam', .014, u, .026, s * (w / 2 + .012), y, z * .97); win(K, F, s * (w / 2 + .012), y + .08, d * .24, .075, .1, { ry: s * PI / 2 }); }
  const rise = d * .52; roof(K, F, T, w, d, y + u, rise, .06, 'plaster_cream', '#6a3a28');
  // dormers in the front slope, the clock turret astride the ridge
  for (const x of w > .8 ? [-w * .3, w * .3] : []) { const q = at(F, x, y + u + rise * .28, hd * .72, 0, PI / 2); box(K, q, 'plaster_cream', .14, .09, .1, .03, -.03, 0); roof(K, q, T, .16, .1, .06, .055, .02, null, '#6a3a28'); win(K, F, x, y + u + rise * .28 - .012, hd * .72 + .072 - .07, .045, .045, {}); }
  const t = y + u + rise; box(K, F, 'plaster_white', .13, .2, .13, 0, t - .09, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) box(K, F, 'beam', .02, .2, .02, x * .06, t - .09, z * .06);
  for (let s = 0; s < 4; s++) { const q = at(F, 0, 0, 0, 0, s * PI / 2), c = new THREE.CylinderGeometry(.038, .038, .012, 10); c.rotateX(PI / 2); c.translate(0, t + .045, .066); solid(K, q, '#f0e4c0', c); if (!K.low) { bar(K, q, '#2a2420', [0, t + .045, .075], [0, t + .073, .075], .006); bar(K, q, '#2a2420', [0, t + .045, .075], [.02, t + .04, .075], .006); } }
  lathe(K, F, SNOW(winter, 'roof_slate'), [[.12, 0], [.07, .05], [.045, .12], [0, .3]], 4, 0, 0, PI / 4, t + .105); bar(K, F, '#d8b050', [0, t + .39, 0], [0, t + .46, 0], .01);
}
// a tower keep broken open: two thirds of the ring still standing, floor beams in their sockets, its stones on the grass
export function ruinTower(K, f, R) {
  const r = own(f, 1), a0 = R() * 6.28, n = 16, H = .75 + r() * .25, g = at(f, 0, 0, 0, 0, a0), tops = Array.from({ length: n }, (_, i) => { const q = Math.abs(((i + n / 2) % n) - n / 2) / (n / 2); return q < .2 ? .02 + r() * .06 : Math.min(H, .1 + H * (q - .12) * 1.5 + (r() - .5) * .16); });
  brokenRing(K, g, 'towerstone', .29, .1, tops); lathe(K, g, 'wallstone', [[.4, -.06], [.36, .05], [.34, .06]], 16);
  for (let i = 5; i <= 11; i += 2) { const q = at(g, 0, 0, 0, 0, i / n * 2 * PI + PI / n); if (tops[i] > .4) box(K, q, DARK, .03, .1, .02, 0, .26 + (i % 4) * .03, .337); }
  bar(K, g, 'beam#5a4a3c', [-.24, .33, -.02], [.24, .35, -.06], .03); bar(K, g, 'beam#5a4a3c', [-.18, .33, -.14], [.05, .05, .2], .028);
  for (let i = 0; i < 5; i++) lump(K, g, '#4a6a34', Math.sin(i * 1.2 + 2) * .34, .06 + (i % 2) * .14, Math.cos(i * 1.2 + 2) * .34, .06, r, 1, 1.1, 1, 0);
  fallen(K, g, 'towerstone', 13, .5, .55, r, 0, .5); fallen(K, g, 'towerstone', 6, 1.2, 1.2, r);
}
export function ruinHall(K, f, r0) {
  const w = .9 + r0() * .5, d = .6 + r0() * .3, r = own(f, 2), key = 'rubble';
  const jag = (L, lo, hi) => { const n = Math.max(4, Math.round(L / .11)); return Array.from({ length: n + 1 }, (_, i) => [-L / 2 + i * L / n, lo + (hi - lo) * Math.max(.05, Math.sin((i / n) * PI * .9 + .2) * (.6 + r() * .5))]); };
  const hole = (T, x, y, ww, h) => { const top = Math.min(...T.filter(([q]) => Math.abs(q - x) < ww).map((q) => q[1])); return top > y + h + .04 ? [{ x, y, w: ww, h }] : []; };
  const back = jag(w, .2, .62), front = jag(w, .05, .36), side = jag(d, .14, .5), side2 = jag(d, .05, .3);
  wall(K, at(f, 0, 0, -d / 2), key, back, .085, [-w * .28, 0, w * .28].flatMap((x) => hole(back, x, .14, .1, .24)), -.05);
  wall(K, at(f, 0, 0, d / 2), key, front, .085, hole(front, 0, .001, .16, .26), -.05); wall(K, at(f, -w / 2, 0, 0, 0, PI / 2), key, side, .085, hole(side, 0, .12, .1, .22), -.05); wall(K, at(f, w / 2, 0, 0, 0, PI / 2), key, side2, .085, [], -.05);
  // the arcade that carried its roof: one column whole, one snapped, one lying in drums
  const col = (x, z, h) => { box(K, f, 'limestone', .13, .035, .13, x, -.01, z); lathe(K, f, 'limestone', [[.05, .02], [.042, h], [0, h + (h > .4 ? 0 : .02)]], 8, x, z); if (h > .4) box(K, f, 'limestone', .12, .035, .12, x, h, z); };
  col(-w * .22, 0, .46); col(w * .06, 0, .2 + r() * .1); for (let i = 0; i < 3; i++) { const q = at(f, w * .2 + i * .1, .045, .05 + i * .06, 0, .5 + r() * .3, PI / 2); lathe(K, q, 'limestone', [[0, -.04], [.045, -.04], [.045, .04], [0, .04]], 8); }
  fallen(K, f, key, 9, w + .5, d + .5, r); fallen(K, f, key, 6, .3, .3, r, w * .4, d * .4); for (let i = 0; i < 4; i++) lump(K, f, '#4a6a34', (r() - .5) * w, .03, -d / 2 + .07, .055, r, 1.2, 1, .8, 0);
}
export const ruinTowerLocal = (K, f, r) => ruinTower(K, f, r);
// a timbered adit in a rock face, its tramway and tub, spoil heaps, the headframe and winding hut over the shaft
export function mine(K, f, r0, old) {
  const r = own(f, 4), rock = 'towerstone', T = old ? 'beam' : 'iron';
  for (let i = 0; i < 9; i++) { const c = 1 - Math.abs(i - 4) / 4.4; lump(K, f, i % 3 ? rock : 'towerstone#b8b0a4', (i - 4) * .27, .06 + c * .2, -.66 - r() * .16, .27 + c * .14, r, 1.05, 1.15, .9, 1); } for (const s of [-1, 1]) lump(K, f, rock, s * .38, .08, -.36, .2, r, .9, 1.3, .9, 1); lump(K, f, 'towerstone#b8b0a4', 0, .58, -.44, .22, r, 1.8, .6, 1, 1);
  box(K, f, DARK, .32, .4, .3, 0, 0, -.33); for (let k = 0; k < 3; k++) { const z = -.2 + k * .12, h = .42 - k * .005; for (const s of [-1, 1]) bar(K, f, T, [s * .21, -.03, z], [s * .175, h, z], .05); box(K, f, T, .5, .05, .06, 0, h, z); } for (let k = 0; k < 4; k++) box(K, f, 'board', .11, .02, .34, -.18 + k * .12, .465, -.08);
  if (old) { bar(K, f, 'iron', [.24, .4, .05], [.24, .3, .05], .008); box(K, f, '#ffb050!c', .035, .05, .035, .24, .25, .05); }
  for (const s of [-1, 1]) box(K, f, 'iron', .014, .018, 1.7, s * .07, .012, .6); for (let i = 0; i < 11; i++) box(K, f, 'board', .23, .014, .045, 0, 0, -.2 + i * .16);
  const c = at(f, 0, 0, .62), tub = old ? 'wood' : 'corr_rust'; wall(K, at(c, 0, .055, .14), tub, [[-.12, .15], [.12, .15]], .015); wall(K, at(c, 0, .055, -.14), tub, [[-.12, .15], [.12, .15]], .015); for (const s of [-1, 1]) { box(K, c, tub, .015, .15, .28, s * .115, .055, 0); box(K, c, 'iron', .02, .15, .02, s * .115, .055, .06); box(K, c, 'iron', .02, .15, .02, s * .115, .055, -.06); } for (const x of [-.09, .09]) for (const z of [-.08, .08]) { const g = new THREE.CylinderGeometry(.034, .034, .016, 8); g.rotateZ(PI / 2); g.translate(x, .04, z); solid(K, c, 'iron', g); } lump(K, c, 'rubble#a89888', 0, .2, 0, .11, r, .95, .5, 1.1, 1);
  for (let i = 0; i < 3; i++) lump(K, f, i === 1 ? 'rubble#8a7a6c' : 'rubble', .85 + i * .17, 0, .45 + i * .3, .3 - i * .05, r, 1.2, .72, 1.1, 1); fallen(K, f, 'rubble', 7, .9, .9, r, .8, .8);
  const h = at(f, -.85, 0, .3), H = 1.12; for (const x of [-1, 1]) for (const z of [-1, 1]) bar(K, h, T, [x * .24, -.03, z * .2], [x * .07, H, z * .07], .038); for (const [y, s] of [[.32, .18], [.68, .125]]) { for (const z of [-1, 1]) bar(K, h, T, [-s, y, z * s * .85], [s, y, z * s * .85], .026); for (const x of [-1, 1]) bar(K, h, T, [x * s, y, -s * .85], [x * s, y, s * .85], .026); }
  for (const z of [-1, 1]) { bar(K, h, T, [-.2, .05, z * .19], [.12, .68, z * .11], .018); bar(K, h, T, [.2, .05, z * .19], [-.12, .68, z * .11], .018); } box(K, h, T, .2, .035, .2, 0, H, 0); spoked(K, h, 0, H + .14, 0, .13, 'iron', 6, .012); for (const z of [-.05, .05]) bar(K, h, T, [0, H, z], [0, H + .16, z], .02); bar(K, h, 'iron', [.13, H + .14, 0], [.13, .1, 0], .007); bar(K, h, 'iron', [-.1, H + .2, 0], [-.52, .24, 0], .007);
  box(K, h, old ? 'wood' : 'concrete', .38, .07, .38, 0, -.02, 0); box(K, h, DARK, .27, .02, .27, 0, .045, 0);
  const b = at(h, -.6, 0, 0, 0, PI / 2); box(K, b, old ? 'board' : 'corr_grey', .34, .22, .24, 0, -.03, 0); roof(K, b, old ? 'roof_brown' : 'corr_rust', .34, .24, .19, .1, .04, old ? 'board' : 'corr_grey', null); box(K, b, DARK, .1, .12, .01, 0, .03, .124);
}
// a culvert in a banked slope: a brick face with a cut-stone arch, a grate half lifted, its water running out in a channel
export function sewer(K, f, r0, old) {
  const r = own(f, 5), key = old ? 'brick_a' : 'concrete'; for (let i = 0; i < 7; i++) lump(K, f, ['#5a6a3a', '#66763e', '#4e5e34'][i % 3], (i - 3) * .32, .06, -.56 - r() * .1, .36, r, 1.15, 1 - Math.abs(i - 3) * .09, .9, 1);
  archWall(K, at(f, 0, 0, -.2), key, 1.2, .62, .2, .2, .16, old ? {} : { ring: 'concrete_dark', key2: 'concrete_dark' }); box(K, f, 'limestone#c8c0b0', 1.28, .05, .26, 0, .62, -.2); for (const s of [-1, 1]) { box(K, f, key, .16, .72, .26, s * .56, -.03, -.17); box(K, f, 'limestone', .2, .04, .3, s * .56, .69, -.17); slab(K, f, key, [s * .5, -.04, .34], [s * .62, -.04, .34], [s * .62, .42, -.08], [s * .5, .42, -.08], .06); }
  box(K, f, DARK, .5, .42, .06, 0, -.02, -.31);
  for (let i = 0; i < 6; i++) { const x = -.15 + i * .06, h = .16 + Math.sqrt(Math.max(0, .04 - x * x)) - .005; bar(K, f, 'iron', [x, -.02, -.12], [x, h, -.12], .015); } for (const y of [.09, .2]) bar(K, f, 'iron', [-.19, y, -.115], [.19, y, -.115], .014);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) box(K, f, i % 2 ? 'wallstone' : 'stone_block', .09, .05 + (i % 3) * .008, .17, s * (.2 + Math.sin(i) * .02), -.03, .02 + i * .18, s * .06);
  for (let i = 0; i < 6; i++) box(K, f, i % 2 ? '#2e4a44' : '#36564c', .32, .014, .19, Math.sin(i) * .02, .008, -.02 + i * .18); for (let i = 0; i < 3; i++) box(K, f, '#a4c4b4', .05 + r() * .06, .016, .018, (r() - .5) * .2, .009, .05 + i * .3);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const x = (i % 2 ? 1 : -1) * (.36 + r() * .12), z = .1 + i * .24; bar(K, f, '#5a7a34', [x, -.02, z], [x + (r() - .5) * .1, .12 + r() * .08, z + (r() - .5) * .08], .012); }
}
// a road or rail tunnel cut into a hill
export function portal(K, f, r0) {
  const r = own(f, 6); for (let i = 0; i < 7; i++) { const c = 1 - Math.abs(i - 3) / 4; lump(K, f, i % 2 ? '#6e6a50' : '#7a7458', (i - 3) * .3, .08, -.98 + Math.abs(i - 3) * .1, .3 + c * .2, r, 1.1, 1.2, .9, 1); }
  archWall(K, at(f, 0, 0, -.28), 'concrete', 1.24, .74, .16, .28, .16, { ring: 'concrete_dark', key2: '#c8a020', top: [[.62, .5], [.44, .74], [-.44, .74], [-.62, .5]] }); box(K, f, DARK, .62, .5, .05, 0, -.02, -.38); box(K, f, 'concrete_dark', .96, .05, .22, 0, .73, -.27);
  for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) box(K, f, 'concrete', .08, .46 - i * .08, .2, s * .44, -.05, -.1 + i * .2); box(K, f, '#1c1a18', .06, .06, .06, s * .36, .5, -.17); box(K, f, s > 0 ? '#ff4030!c' : '#ffb050!c', .04, .04, .02, s * .36, .51, -.135); }
  for (let i = 0; i < 10; i++) box(K, f, i % 2 ? '#1a1a1a' : '#c8a020', .056, .04, .012, -.25 + i * .056, .47, -.19);
  for (const s of [-1, 1]) box(K, f, 'iron', .016, .022, 1.35, s * .09, .012, .28); for (let i = 0; i < 9; i++) box(K, f, 'board', .28, .016, .05, 0, 0, -.32 + i * .16);
  // a signal at the trackside, a hut, cable drums
  bar(K, f, 'iron', [-.6, -.02, .5], [-.6, .72, .5], .022); box(K, f, '#1a1a1c', .07, .16, .04, -.6, .56, .515); box(K, f, '#ff4030!c', .035, .035, .02, -.6, .66, .535); box(K, f, '#2a5a34', .035, .035, .02, -.6, .59, .535);
  box(K, f, 'corr_grey', .24, .24, .22, .7, -.03, .3); slab(K, f, 'corr_rust', [.55, .19, .44], [.85, .19, .44], [.85, .25, .16], [.55, .25, .16], .015); box(K, f, DARK, .08, .15, .01, .68, 0, .412); for (const [x, z] of [[.62, .62], [.78, .66]]) { const q = at(f, x, .07, z, 0, .4 + x, PI / 2); lathe(K, q, 'board', [[0, -.05], [.075, -.05], [.075, -.035], [.04, -.035], [.04, .035], [.075, .035], [.075, .05], [0, .05]], 9); }
  fallen(K, f, 'concrete', 7, 1.4, .9, r, 0, .5);
}
// a dwarf hold: a great gate cut into a mountain's foot, two stone guardians beside it, a stair up to it
export function hold(K, f, r0) {
  const r = own(f, 11), rock = 'towerstone';
  for (let i = 0; i < 11; i++) { const c = 1 - Math.abs(i - 5) / 5.6; lump(K, f, i % 3 ? rock : 'towerstone#e4dccc', (i - 5) * .29, .1 + c * .55, -.98 - c * .32 - r() * .14, .4 + c * .34, r, 1.05, 1.5, .8, 1); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) lump(K, f, rock, s * (.92 + i * .16), .1, -.62 + i * .28, .3 - i * .06, r, .9, 1.3 - i * .2, .9, 1); lump(K, f, 'towerstone#ece4d8', 0, 1.5, -1.12, .34, r, 1.5, 1.1, .8, 1);
  box(K, f, 'limestone#d4ccbc', 1.5, .1, .5, 0, 0, -.32); for (let i = 0; i < 4; i++) box(K, f, i % 2 ? 'limestone#e4dccc' : 'limestone#d4ccbc', .74 + i * .1, .1 - i * .024, .11, 0, -.01, -.03 + i * .1);
  const g = at(f, 0, .09, -.5); archWall(K, g, 'limestone#ded4c0', 1.16, 1.02, .2, .3, .46, { ring: 'limestone', top: [[.58, .9], [.4, 1.02], [.24, 1.26], [-.24, 1.26], [-.4, 1.02], [-.58, .9]] }); box(K, g, DARK, .66, .8, .04, 0, 0, -.12);
  for (const s of [-1, 1]) { const d = at(g, s * .15, 0, -.06); box(K, d, 'iron', .285, .56, .03, 0, 0, 0); for (const y of [.1, .28, .46]) box(K, d, '#b08a40', .285, .028, .036, 0, y, 0); for (const x of [-.09, .02, .12]) box(K, d, '#b08a40', .016, .5, .034, x, .03, 0); }
  box(K, g, '#ffb050!c', .016, .5, .02, 0, .02, -.045); solid(K, g, '#c8a050', new THREE.TorusGeometry(.075, .018, 6, 14).translate(0, 1.0, .12)); box(K, g, '#c8a050', .03, .16, .03, 0, .98, .12); box(K, g, '#c8a050', .11, .05, .035, 0, 1.08, .12);
  // the guardians: broad, bearded, both hands on the axe set down before them
  for (const s of [-1, 1]) { const q = at(f, s * .66, .08, -.14, 0, -s * .12), S = 'limestone#f0e8d8'; box(K, q, 'limestone#c8c0b0', .3, .12, .28, 0, 0, 0); box(K, q, S, .24, .24, .18, 0, .12, 0); box(K, q, S, .27, .2, .19, 0, .34, 0); for (const e of [-1, 1]) { box(K, q, S, .085, .22, .12, e * .165, .33, .02); lump(K, q, S, e * .14, .55, 0, .075, r, 1.1, .8, 1, 1); }
    box(K, q, S, .15, .15, .14, 0, .55, .01); box(K, q, 'limestone#fff8ec', .13, .2, .05, 0, .42, .095); lathe(K, q, 'limestone#d0c4a8', [[.1, 0], [.095, .07], [.05, .12], [0, .15]], 8, 0, 0, 0, .67); bar(K, q, 'iron', [0, .12, .16], [0, .5, .16], .022); for (const e of [-1, 1]) box(K, q, 'iron', .07, .1, .025, e * .05, .14, .16);
    const b = at(f, s * .42, .08, .22); lathe(K, b, 'limestone#c8c0b0', [[.05, 0], [.03, .05], [.03, .2], [.075, .26], [.07, .29]], 8); box(K, b, '#ff9a40!c', .06, .07, .06, 0, .28, 0, .7); }
  for (let i = 0; i < 5; i++) box(K, f, i % 2 ? 'limestone#d4ccbc' : 'wallstone', .3 + (i % 2) * .06, .016, .16, Math.sin(i) * .02, .002, .44 + i * .19, Math.sin(i * 2) * .06); fallen(K, f, 'towerstone', 7, 1.7, 1.3, r, 0, .7);
}
// a cavern city: a tall split in the rock with cold light in it, slender carved posts and glowing caps along the way in
export function cavern(K, f, r0) {
  const r = own(f, 12), rock = 'towerstone#b4aec8', glow = ['#9a70ff!c', '#50d8d0!c', '#c080ff!c'];
  for (let i = 0; i < 11; i++) { const c = 1 - Math.abs(i - 5) / 5.6; if (i === 5) continue; lump(K, f, i % 3 ? rock : 'towerstone#ccc4dc', (i - 5) * .28, .08 + c * .4, -.86 - c * .3 - r() * .2, .36 + c * .26, r, .9, 1.7, .85, 1); }
  const tri = (w, h, z, key) => { const g = new THREE.ShapeGeometry(new THREE.Shape([[-w, 0], [w, 0], [w * .8, h * .45], [w * .12, h], [-w * .1, h * .97], [-w * .72, h * .5]].map(([x, y]) => new THREE.Vector2(x, y)))); g.translate(0, -.01, z); solid(K, f, key, g); };
  tri(.33, 1.2, -.3, DARK); tri(.23, .95, -.29, '#2c2050'); tri(.14, .7, -.28, '#6a48c0!c'); tri(.07, .46, -.27, '#c8b0ff!c');   // the split, and the city's light deep inside it
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) lump(K, f, i % 2 ? rock : 'towerstone#ccc4dc', s * (.46 - i * .062 + (i === 0 ? .04 : 0)), .1 + i * .23, -.34 - i * .03, .2 - i * .012, r, .8, 1.35, 1, 1);
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const x = s * (.27 + i * .14), z = -.12 + i * .42; lathe(K, f, '#4a4458', [[.05, 0], [.03, .05], [.016, .3], [.012, .52]], 7, x, z); bar(K, f, '#4a4458', [x, .5, z], [x - s * .08, .58, z], .014); box(K, f, glow[0], .035, .06, .035, x - s * .08, .49, z, .7); }
  for (let i = 0; i < 11; i++) { const a = i * 2.4, x = Math.cos(a) * (.62 + r() * .4), z = .05 + Math.sin(a) * .5 + r() * .3, h = .08 + r() * .2; if (Math.abs(x) < .3) continue; bar(K, f, '#c8c0d0', [x, -.02, z], [x + .01, h, z], .02); lathe(K, f, glow[i % 3], [[.055 + h * .16, 0], [.05 + h * .12, .025], [0, .06]], 8, x + .01, z, 0, h); }
  for (let i = 0; i < 6; i++) box(K, f, i % 2 ? '#5a5468' : '#4c465a', .32, .016, .14, Math.sin(i * 1.4) * .03, .002, -.3 + i * .18, Math.sin(i * 3) * .1); fallen(K, f, rock, 6, 1.5, 1.2, r, 0, .7);
}
// the way down: a sunk stair in a paved court, a carved doorway over its head, pillars standing, snapped and fallen
export function stair(K, f, r0, maze) {
  const r = own(f, 7); box(K, f, 'wallstone', 1.2, .055, 1.2, 0, -.05, 0); box(K, f, 'limestone#b8b0a4', 1.02, .05, 1.02, 0, -.025, 0); box(K, f, DARK, .42, .012, .64, 0, .024, -.03);
  for (let i = 0; i < 5; i++) box(K, f, i % 2 ? 'limestone#c8c0b0' : 'limestone#a8a094', .4, .014, .075, 0, .03 - i * .002, .25 - i * .08); for (const s of [-1, 1]) { box(K, f, 'wallstone', .07, .13, .72, s * .25, .02, 0); box(K, f, 'limestone', .1, .03, .76, s * .25, .15, 0); box(K, f, 'limestone', .12, .2, .12, s * .25, .02, .4); lathe(K, f, 'limestone', [[.04, 0], [.055, .03], [.035, .06], [0, .09]], 8, s * .25, .4, 0, .22); }
  const g = at(f, 0, 0, -.42); archWall(K, at(g, 0, .02, 0), 'wallstone', .74, .62, .12, .16, .26, { top: [[.37, .5], [.3, .62], [0, .74], [-.3, .62], [-.37, .5]] }); box(K, g, DARK, .36, .42, .03, 0, .02, -.05); for (const s of [-1, 1]) { box(K, g, 'limestone', .1, .05, .16, s * .32, .02, .02); box(K, g, '#4a6a34', .05, .26 + r() * .1, .02, s * .3, .25, .065); }
  const G = new THREE.CylinderGeometry(.05, .05, .02, 8); G.rotateX(PI / 2); G.translate(0, .63, .065); solid(K, g, '#7ab8c8!c', G);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI + .39, x = Math.sin(a) * .85, z = Math.cos(a) * .85, whole = i % 3 === 0, h = whole ? .62 : .14 + r() * .28; box(K, f, 'limestone', .17, .04, .17, x, -.03, z); lathe(K, f, 'limestone', [[.07, .01], [.062, .04], [.054, h], [whole ? .054 : .02, h + (whole ? 0 : .04)]], 9, x, z); if (whole) { lathe(K, f, 'limestone', [[.054, 0], [.08, .04], [.08, .06]], 9, x, z, 0, h); box(K, f, 'limestone', .17, .035, .17, x, h + .055, z); } }
  { const q = at(f, .55, .06, .78, 0, .7, PI / 2); lathe(K, q, 'limestone', [[0, -.2], [.055, -.2], [.055, .16], [.02, .2]], 9); }
  if (maze) { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (Math.max(Math.abs(i), Math.abs(j)) < 2 || r0() < .35) continue; const v = r0() < .5, h = .18 + r0() * .12, q = at(f, i * .5, 0, j * .5, 0, v ? PI / 2 : 0); wall(K, q, 'wallstone', [[-.26, h * .7], [-.1, h], [.08, h * .85], [.26, h * 1.05]], .1, [], -.05); } }
  else fallen(K, f, 'limestone', 9, 1.9, 1.9, r);
}

// ---------------------------------------------------------------- roadside stops (the frame's -z faces the road)
export function inn(K, F, winter, r) {
  const f = at(F, 0, 0, 0, 0, PI), S = (k) => SNOW(winter, k); box(K, f, 'cobble', 1.36, .06, .6, .2, -.03, .5);   // from here on +z faces the road
  cottage(K, f, .74, .42, .44, { roof: S('roof_brown'), door: 1, pitch: 1, r }); { const q = at(f, -.3, 0, -.2, 0, PI / 2); box(K, q, 'plaster_cream', .3, .36, .24, 0, 0, 0); roof(K, q, S('roof_brown'), .3, .24, .36, .13, .04, 'plaster_cream', null); }
  const p = at(f, 0, 0, .23); for (const x of [-.14, .14]) bar(K, p, 'beam', [x, 0, .1], [x, .2, .1], .02); slab(K, p, S('roof_brown'), [-.19, .19, .14], [.19, .19, .14], [.19, .26, -.02], [-.19, .26, -.02], .015);
  const g = at(f, -.5, 0, .72); bar(K, g, 'beam', [0, -.03, 0], [0, .56, 0], .03); bar(K, g, 'beam', [-.02, .52, 0], [.2, .52, 0], .02); bar(K, g, 'beam', [0, .42, 0], [.09, .52, 0], .014); box(K, g, 'wood', .15, .12, .018, .11, .36, 0); box(K, g, 'cloth_red', .11, .08, .024, .11, .38, 0); box(K, g, '#e8c060', .05, .05, .03, .11, .395, 0); for (const x of [.06, .16]) bar(K, g, 'iron', [x, .48, 0], [x, .52, 0], .005);
  // open stable: posts, a hay rack, two stalls with a horse in one
  const s = at(f, .78, 0, -.12); for (const x of [-.22, .02, .24]) for (const z of [-.18, .2]) bar(K, s, 'beam', [x, -.03, z], [x, .27, z], .026); box(K, s, 'board', .48, .22, .02, .01, 0, -.18); roof(K, s, S('roof_thatch'), .48, .4, .26, .17, .06, null, winter ? null : '#8a6c34'); box(K, s, 'board', .02, .13, .3, .02, 0, 0); lump(K, s, '#d8b860', .14, .03, -.06, .09, r, 1.1, .7, 1, 1); horse(K, at(s, -.1, 0, .06, 0, -.25), '#6a4228');
  const w = at(f, -.72, 0, .3); lathe(K, w, 'wallstone', [[.085, -.04], [.085, .1], [.06, .1], [.06, .02]], 10); for (const x of [-.075, .075]) bar(K, w, 'beam', [x, .05, 0], [x, .27, 0], .016); roof(K, w, S('roof_brown'), .2, .16, .26, .07, .02, null, null); bar(K, w, 'beam', [-.075, .2, 0], [.075, .2, 0], .02);
  cart(K, at(f, .28, 0, .55, 0, .35), r); for (const x of [-.3, -.22]) lathe(K, f, 'wood', [[.03, 0], [.038, .035], [.03, .075], [0, .075]], 8, x, .28);
}
function horse(K, f, key) { const g = new THREE.CapsuleGeometry(.042, .1, 2, 7); g.rotateX(PI / 2); g.translate(0, .135, 0); solid(K, f, key, g); bar(K, f, key, [0, .15, .07], [0, .23, .125], .036, .045); bar(K, f, key, [0, .235, .11], [0, .2, .175], .028, .032); bar(K, f, '#2a1c14', [0, .24, .09], [0, .17, .06], .012, .02); for (const x of [-.025, .025]) for (const z of [-.06, .065]) bar(K, f, key, [x, -.01, z], [x, .12, z], .015); bar(K, f, '#2a1c14', [0, .15, -.1], [0, .05, -.12], .014); }
function cart(K, f, r) { box(K, f, 'board', .3, .015, .17, 0, .07, 0); for (const z of [-.085, .085]) box(K, f, 'wood', .3, .045, .012, 0, .08, z); box(K, f, 'wood', .012, .045, .17, -.15, .08, 0); for (const z of [-.1, .1]) spoked(K, f, -.02, .065, z, .06, 'wood', 6, .009); for (const z of [-.05, .05]) bar(K, f, 'wood', [.14, .075, z], [.34, .015, z], .013); for (let i = 0; i < 3; i++) lathe(K, f, i === 1 ? 'wood' : 'cloth_linen', [[.032, 0], [.038, .03], [.02, .06], [0, .065]], 7, -.09 + i * .08, (i % 2 - .5) * .05, 0, .085); }
export function hamlet(K, F, winter, r0) {
  const r = own(F, 9), f = at(F, 0, 0, 0, 0, PI), n = 2 + (r0() < .5 ? 1 : 0); for (let i = 0; i < n; i++) { const b = i % 2, g = at(f, (i - (n - 1) / 2) * .64, 0, -b * .25, 0, (r() - .5) * .35); cottage(K, g, .44, .34, .25, { wall: b ? 'board' : 'plaster_cream', roof: SNOW(winter, b ? 'roof_brown' : 'roof_thatch'), plain: !!b, door: b, r }); }
  // a wattle fence with a gap for the gate, bean rows, a woodpile, hens
  for (let i = 0; i < 10; i++) { if (i === 5) continue; const x = -.82 + i * .18; bar(K, f, 'wood', [x, -.03, .44], [x + (r() - .5) * .02, .12, .44], .018); if (i !== 4 && i < 9) for (const y of [.045, .085]) bar(K, f, 'wood', [x, y, .44], [x + .18, y + (r() - .5) * .015, .44], .012); }
  for (let j = 0; j < 3; j++) { box(K, f, '#5a4028', .3, .014, .05, -.62, -.004, .16 + j * .085); if (!winter) for (let i = 0; i < 5; i++) lump(K, f, '#5e8a38', -.74 + i * .06, .015, .16 + j * .085, .02, r, 1, 1, 1, 0); }
  for (const [x, y] of [[0, 0], [.055, 0], [.11, 0], [.0275, .048], [.0825, .048], [.055, .096]]) { const g = new THREE.CylinderGeometry(.026, .026, .17, 7); g.rotateX(PI / 2); g.translate(.7 + x, .025 + y, .12); solid(K, f, 'bark', g); } for (let i = 0; i < 3; i++) { const q = at(f, .2 + r() * .3, 0, .25 + r() * .12, 0, r() * 6); lump(K, q, i ? '#f0e8d8' : '#a85a30', 0, .025, 0, .018, r, 1.3, 1, .9, 0); box(K, q, '#c83a2a', .008, .012, .008, .02, .04, 0); }
}
const RED = '#8a2e22', REDD = '#5e1e18', TILE = '#3c3e44';
/** A hipped tile roof: eaves flared and lifted at the corners, rolls of tile down the hips, a ridge with curled ends. */
export function eRoof(K, F, key, w, d, y, winter, o = .12) {
  if (d > w * 1.02) { F = at(F, 0, 0, 0, 0, PI / 2); [w, d] = [d, w]; }
  const k = SNOW(winter, key), rise = d * .34, rw = Math.max(.02, (w - d * .55) / 2), W = w / 2 + o + .03, D = d / 2 + o + .03, w2 = w / 2 + .03, d2 = d / 2 + .03, y1 = y + .05, y2 = y1 + rise, lift = Math.min(.05, .012 + o * .3), n = K.low ? 2 : 4;
  const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]], mix = (a, b, t) => a + (b - a) * t, pos = [], uv = [], [tw, th] = tsz(k), S = Math.hypot(o, .07), S2 = S + Math.hypot(d2, rise);
  for (let s = 0; s < 4; s++) { const [ax, az] = C[s], [bx, bz] = C[(s + 1) % 4], L = ax === bx ? D : W, L2 = ax === bx ? d2 : w2, side = ax === bx;
    const E = (t) => [mix(ax, bx, t) * W, y - .02 + Math.abs(2 * t - 1) ** 3 * lift, mix(az, bz, t) * D, (2 * t - 1) * L, 0], M = (t) => [mix(ax, bx, t) * w2, y1, mix(az, bz, t) * d2, (2 * t - 1) * L2, S], T = (t) => [mix(ax, bx, t) * rw, y2, 0, side ? 0 : (2 * t - 1) * rw, S2];
    const tri = (...p) => p.forEach((q) => { pos.push(q[0], q[1], q[2]); uv.push(q[3] * TD / tw, q[4] * TD / th); });
    for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; tri(E(a), E(b), M(b)); tri(E(a), M(b), M(a)); } tri(M(0), M(1), T(1)); if (!side) tri(M(0), T(1), T(0)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); K.push(k, F.apply(g));
  const t = Math.min(.034, .014 + d * .04); box(K, F, TILE, 2 * rw + t, t, t * 1.2, 0, y2 - t * .35, 0); if (K.low) return;
  for (const [sx, sz] of C) { bar(K, F, TILE, [sx * rw, y2, 0], [sx * w2, y1 + .004, sz * d2], t * .7); bar(K, F, TILE, [sx * w2, y1 + .004, sz * d2], [sx * W, y + lift - .016, sz * D], t * .7); }
  const q = Math.min(1.15, .45 + d * 1.1); for (const sx of [-1, 1]) { const f = at(F, sx * (rw + t * .3), y2, 0, 0, sx > 0 ? 0 : PI, 0, q); profile(K, f, TILE, [[-.045, 0], [.018, 0], [.034, .028], [.026, .062], [-.006, .078], [.006, .052], [-.012, .03], [-.045, .026]], .032); }
}
/** The street face of a tea hall: red posts, a lattice front, an open doorway with its curtain, lanterns under the eaves. Front +z. */
function teaFront(K, f, w, d, h, winter, o = {}) {
  box(K, f, 'greybrick', w + .1, .07, d + .1, 0, -.05, 0); box(K, f, 'plaster_white', w - .02, h, d - .02, 0, .02, 0); const n = Math.max(3, Math.round(w / .19)) | 1;
  for (const s of [1, -1]) for (let i = 0; i <= n; i++) cyl(K, f, RED, .015, .015, h, -w / 2 + i * w / n, .02, s * d / 2, 6); for (const s of [1, -1]) box(K, f, RED, w + .02, .024, .02, 0, h - .012, s * d / 2);
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n, c = w / n; if (i === (n - 1) / 2) { box(K, f, DARK, c * .7, h * .74, .012, x, .02, d / 2 - .008); for (const q of [-.17, .17]) box(K, f, '#3a5a8a', c * .3, h * .3, .012, x + q * c, h * .48, d / 2 + .002); continue; }
    box(K, f, REDD, c * .78, h * .28, .014, x, .02, d / 2 - .006); box(K, f, '#e8c890!e', c * .74, h * .44, .012, x, h * .36, d / 2 - .006); for (const q of [-.25, 0, .25]) box(K, f, REDD, .007, h * .44, .018, x + q * c, h * .36, d / 2 - .004); box(K, f, REDD, c * .74, .007, .018, x, h * .57, d / 2 - .004); }
  for (const s of [-1, 1]) win(K, f, s * (w / 2 - .005), h * .4, 0, .09, .1, { lit: 1, ry: s * PI / 2, frame: REDD });
  for (let i = 0; i < n; i += 2) win(K, f, -w / 2 + (i + .5) * w / n, h * .4, -d / 2 + .004, .09, .1, { ry: PI, lit: i % 4 === 0, frame: REDD });
  eRoof(K, f, 'roof_etile', w, d, h + .02, winter, .1); for (const s of [-1, 1]) lantern(K, f, s * w * .34, h - .02, d / 2 + .08);
  if (o.sign) { box(K, f, '#2a1c18', .22, .06, .015, 0, h - .06, d / 2 + .02); box(K, f, '#e8c060!e', .16, .03, .02, 0, h - .045, d / 2 + .021); }
}
export function lantern(K, f, x, y, z, s = 1, key = '#f0501c!c') { bar(K, f, '#2a1c18', [x, y + .02, z], [x, y - .012 * s, z], .006); lathe(K, f, key, [[.012 * s, 0], [.024 * s, .012 * s], [.024 * s, .034 * s], [.012 * s, .046 * s]], 6, x, z, 0, y - .058 * s); box(K, f, '#2a1c18', .02 * s, .006, .02 * s, x, y - .013 * s, z); }
export function parasol(K, f, x, z, a, b, r) { const n = 10; bar(K, f, 'wood', [x, 0, z], [x, .3, z], .014); for (let i = 0; i < n; i++) { const p = i / n * 2 * PI, q = (i + 1) / n * 2 * PI, P = (t) => [x + Math.cos(t) * .16, .265, z + Math.sin(t) * .16], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([x, .335, z, ...P(q), ...P(p), x, .33, z, ...P(p), ...P(q)], 3)); solid(K, f, i % 2 ? a : b, g); }
  cyl(K, f, 'wood', .06, .06, .014, x, .1, z, 8); cyl(K, f, 'wood', .014, .02, .1, x, 0, z, 6); for (let i = 0; i < 3; i++) cyl(K, f, REDD, .024, .024, .05, x + Math.cos(i * 2.1 + .5) * .1, 0, z + Math.sin(i * 2.1 + .5) * .1, 6); lathe(K, f, '#e8e4d8', [[.012, 0], [.018, .012], [.008, .024]], 6, x + .02, z, 0, .114); }
export function teaStop(K, F, q, winter) {
  const f = at(F, 0, 0, 0, 0, PI), r = own(F, 11); box(K, f, 'wallstone', 1.24, .06, .66, 0, -.03, .52); teaFront(K, f, .82, .45, .29, winter, { sign: 1 });
  for (const [x, z, a, b] of [[-.4, .48, '#c83a2a', '#b03022'], [0, .66, '#e0b040', '#f0e0b0'], [.4, .48, '#c83a2a', '#b03022']]) parasol(K, f, x, z, a, b, r);
  for (const x of [-.58, .58]) bar(K, f, 'wood', [x, 0, .82], [x, .42, .82], .02); let p = [-.58, .4, .82]; for (let i = 1; i <= 8; i++) { const t = i / 8, n = [-.58 + 1.16 * t, .4 - Math.sin(t * PI) * .06, .82]; bar(K, f, '#2a1c18', p, n, .006); if (i < 8) lantern(K, f, n[0], n[1], .82, .85, i % 2 ? '#ff9a40!c' : '#f0501c!c'); p = n; }
  const b = at(f, -.66, 0, .72); bar(K, b, 'wood', [0, -.03, 0], [0, .95, 0], .024); bar(K, b, 'wood', [0, .9, 0], [.17, .9, 0], .014); box(K, b, 'cloth_red', .14, .44, .012, .09, .45, 0); box(K, b, '#f2e0b0', .075, .3, .018, .09, .52, 0); for (let i = 0; i < 3; i++) box(K, b, '#2a1c18', .04, .045, .022, .09, .55 + i * .09, 0);
  if (q < .6) { const g = at(f, .72, 0, -.08); for (const x of [-.15, .15]) for (const z of [-.15, .15]) cyl(K, g, RED, .016, .016, .36, x, -.03, z, 6); box(K, g, 'board', .4, .025, .4, 0, .13, 0); for (const s of [-1, 1]) { bar(K, g, REDD, [-.19, .21, s * .19], [.19, .21, s * .19], .012); bar(K, g, REDD, [s * .19, .21, -.19], [s * .19, .21, .19], .012); } for (let i = 0; i < 3; i++) box(K, g, 'board', .1, .018, .05, 0, .02 + i * .04, .32 - i * .045); eRoof(K, g, 'roof_etile_dark', .36, .36, .33, winter, .07); }
}
export function teaHouse(K, f, winter) { const g = at(f, 0, 0, 0, 0, PI), r = own(f, 12); teaFront(K, g, .62, .42, .28, winter, { sign: 1 }); parasol(K, g, -.3, .42, '#c83a2a', '#b03022', r); parasol(K, g, .3, .46, '#e0b040', '#f0e0b0', r); }
export function fillingStation(K, F, r0) {
  const f = at(F, 0, 0, 0, 0, PI), r = own(F, 13); box(K, f, 'concrete', 1.34, .05, .98, 0, -.03, .35); for (const x of [-.66, .66]) box(K, f, '#e8e8e4', .015, .054, .95, x, -.03, .35); for (let i = 0; i < 4; i++) box(K, f, '#e8c040', .012, .056, .12, -.45 + i * .3, -.03, .74);
  box(K, f, '#f0efe8', .98, .07, .52, 0, .43, .4); box(K, f, '#d83a2a', 1, .035, .54, 0, .45, .4); box(K, f, '#fff2c8!e', .84, .008, .4, 0, .424, .4); for (const x of [-.36, .36]) for (const z of [.22, .58]) { box(K, f, '#d8d8d4', .036, .42, .036, x, .02, z); box(K, f, '#d83a2a', .042, .05, .042, x, .02, z); }
  for (const x of [-.18, .18]) { box(K, f, 'concrete_dark', .1, .03, .34, x, .02, .4); for (const z of [.5, .3]) { box(K, f, '#f0efe8', .065, .17, .045, x, .05, z); box(K, f, '#d83a2a', .07, .04, .05, x, .2, z); box(K, f, '#202830', .042, .04, .05, x, .145, z); bar(K, f, '#1a1a1c', [x + .036, .17, z], [x + .055, .08, z + .02], .008); } }
  const s = at(f, 0, 0, -.28); box(K, s, '#e4e0d6', .74, .27, .34, 0, -.02, 0); box(K, s, '#8a8e94', .8, .03, .4, 0, .25, 0); box(K, s, '#d83a2a', .8, .035, .012, 0, .215, .19); for (let i = 0; i < 5; i++) { const x = -.28 + i * .14; if (i === 2) { box(K, s, '#2a3440', .11, .19, .012, x, 0, .172); box(K, s, '#d8d8d4', .008, .19, .018, x, 0, .172); } else box(K, s, i === 0 || i === 3 ? '#ffe8a0!e' : '#5a7a88', .115, .12, .012, x, .055, .172); }
  box(K, s, '#f0efe8', .3, .07, .02, 0, .28, .16); box(K, s, '#d83a2a', .24, .035, .026, 0, .297, .16); box(K, s, 'iron', .1, .05, .1, .22, .28, -.05); box(K, s, '#8a8e94', .09, .18, .012, -.2, 0, -.172); for (const x of [.02, .2]) box(K, s, '#5a7a88', .1, .05, .012, x, .13, -.172); box(K, s, '#3a5a44', .1, .1, .08, .3, -.02, -.22); for (let i = 0; i < 2; i++) box(K, s, i ? '#3a6a9a' : '#c83a2a', .05, .12, .045, .33 + i * .001, 0, .2 - i * .001);
  for (let i = 0; i < 4; i++) { const g = new THREE.TorusGeometry(.03, .013, 5, 9); g.rotateX(PI / 2); g.translate(-.34, .01 + i * .024, .24); solid(K, s, '#1c1c1e', g); }
  const p = at(f, -.6, 0, .78); for (const x of [-.07, .07]) box(K, p, '#d8d8d4', .02, .72, .03, x, -.03, 0); box(K, p, '#d83a2a', .22, .13, .04, 0, .67, 0); box(K, p, '#fff2c8!e', .14, .06, .046, 0, .705, 0); for (let i = 0; i < 3; i++) { box(K, p, '#1e2228', .16, .045, .036, 0, .6 - i * .055, 0); box(K, p, '#ffd070!e', .07, .02, .042, .03, .612 - i * .055, 0); }
  car(K, f, .02, .4, PI / 2, Math.floor(r() * 7), .02);
}
export function tradingPost(K, F, r0) {
  const f = at(F, 0, 0, 0, 0, PI), r = own(F, 14); for (let i = 0; i < 6; i++) box(K, f, pick(r, ['corr_rust', 'corr_grey', 'corr_blue', 'board']), .1, .24 + r() * .03, .34, -.25 + i * .1, -.03, -.12); slab(K, f, 'corr_grey', [-.35, .24, .14], [.35, .24, .14], [.35, .32, -.32], [-.35, .32, -.32], .018); for (let i = 0; i < 3; i++) { const g = new THREE.TorusGeometry(.035, .015, 5, 9); g.rotateX(PI / 2); g.translate(-.2 + i * .19, .3, -.1 + (i % 2) * .08); solid(K, f, '#1c1a1a', g); }
  box(K, f, DARK, .28, .11, .02, -.08, .1, .055); box(K, f, 'board', .32, .018, .09, -.08, .085, .1); box(K, f, '#ffb050!e', .2, .012, .02, -.08, .19, .06); slab(K, f, 'cloth_linen#b89a68', [-.27, .18, .26], [.11, .18, .26], [.11, .235, .05], [-.27, .235, .05], .008); for (const x of [-.25, .09]) bar(K, f, 'wood', [x, -.03, .25], [x, .185, .25], .014); door(K, f, .2, 0, .052, .09, .16, { key: 'corr_rust', frame: 'iron' }); for (let i = 0; i < 4; i++) lathe(K, f, ['#7a8a5a', '#a85a30', '#c8b070', '#5a7a8a'][i], [[.014, 0], [.016, .02], [.006, .03]], 6, -.19 + i * .07, .1, 0, .103);
  for (const [i, x] of [-.55, -.38, .2, .38, .56].entries()) lathe(K, f, i % 2 ? 'corr_rust' : 'corr_grey', [[.055, -.03], [.055, .03], [.06, .035], [.055, .04], [.055, .13], [0, .13]], 9, x, .34 + (i % 2) * .05); { const q = at(f, -.1, .02, .42, -.35, .1); wreckDoor(K, q); } 
  const t = at(f, .5, 0, -.2); for (const x of [-.09, .09]) for (const z of [-.09, .09]) bar(K, t, 'iron', [x * 1.25, -.03, z * 1.25], [x, .36, z], .016); bar(K, t, 'iron', [-.11, .05, .11], [.095, .3, .09], .01); lathe(K, t, 'corr_grey', [[0, .36], [.125, .36], [.125, .53], [.02, .58]], 11); lathe(K, t, 'iron', [[.13, .42], [.13, .435]], 11); bar(K, t, 'iron', [0, .36, .12], [0, .12, .14], .012);
  fireDrum(K, at(f, .28, 0, .18), r); bar(K, f, 'wood', [-.38, -.03, -.3], [-.4, .68, -.3], .022); flag(K, f, '#c8b070', -.39, .6, -.3, .2, .12); wreck(K, at(f, -.72, 0, -.02, 0, 1.3), r);
}
function wreckDoor(K, f) { box(K, f, 'corr_blue', .2, .1, .014, 0, 0, 0); box(K, f, 'iron', .2, .012, .016, 0, .165, 0); for (const x of [-.095, .095]) box(K, f, 'iron', .012, .07, .016, x, .1, 0); }
export function fireDrum(K, f, r) { lathe(K, f, 'corr_rust', [[.042, -.03], [.042, .02], [.046, .025], [.042, .03], [.042, .075], [.034, .075], [.034, .05]], 9); for (let i = 0; i < 3; i++) lathe(K, f, ['#ff7a20!c', '#ffb040!c', '#ffe080!c'][i], [[.026 - i * .007, 0], [.02 - i * .005, .03], [0, .06 + i * .022]], 5, (i - 1) * .01, 0, i, .055); }

// ---------------------------------------------------------------- wrecks and sheds
/** A burnt-out car (or bus): a real body line, glassless windows, a sagging bonnet, some wheels gone. */
export function wreck(K, f, r0, bus = false) {
  const base = pick(r0, ['corr_rust', 'corr_blue', 'corr_grey']), gone = [r0() < .7, r0() < .7, r0() < .7, r0() < .7], r = own(f, bus ? 21 : 20);
  const g = at(f, 0, gone.filter(Boolean).length > 2 ? .012 : 0, 0, (r() - .5) * .08, 0, (r() - .5) * .06);
  if (bus) { const L = .92, W = .25; box(K, g, base, L, .1, W, 0, .025, 0); box(K, g, base, L, .035, W, 0, .235, 0); const n = 7; for (const s of [-1, 1]) for (let i = 0; i <= n; i++) box(K, g, base, .025, .12, .018, -L / 2 + .0125 + i * (L - .025) / n, .12, s * (W / 2 - .009)); box(K, g, base, .02, .12, W, -L / 2 + .01, .12, 0); box(K, g, '#141216', L * .86, .06, W * .8, 0, .12, 0); for (let i = 0; i < 6; i++) box(K, g, '#4a3428', .04, .1, W * .7, -.34 + i * .125, .11, 0); box(K, g, 'corr_rust', .16, .012, .11, .2, .27, .02, .4); box(K, g, 'corr_rust', .1, .19, .012, .36, .03, W / 2 + .012, .5);
    for (const [i, [x, s]] of [[-.3, 1], [-.3, -1], [.3, 1], [.3, -1]].entries()) gone[i] ? wheel(K, g, x, .035, s * (W / 2 - .005), .042, .03) : box(K, g, '#0e0e10', .09, .05, .012, x, .02, s * W / 2); return; }
  const W = .19; profile(K, g, base, [[-.2, .03], [.2, .03], [.205, .075], [.19, .092], [.1, .1], [-.13, .1], [-.2, .092]], W);
  box(K, g, base, .13, .014, W * .86, -.03, .163, 0); for (const s of [-1, 1]) { bar(K, g, base, [.085, .098, s * W * .45], [.032, .165, s * W * .42], .014); bar(K, g, base, [-.12, .098, s * W * .45], [-.09, .165, s * W * .42], .014); bar(K, g, base, [-.02, .098, s * W * .46], [-.02, .165, s * W * .43], .012); } box(K, g, '#121014', .19, .03, W * .84, -.02, .1, 0); for (const x of [-.06, .03]) box(K, g, '#3e2e26', .03, .055, W * .7, x, .095, 0);
  const b = at(g, .1, .1, 0, 0, 0, r() < .5 ? .5 : .02); box(K, b, base, .1, .01, W * .92, .05, 0, 0); box(K, g, '#26201e', .08, .016, W * .7, .145, .09, 0);
  for (const s of [-1, 1]) box(K, g, '#d8d0b0', .008, .02, .03, .204, .06, s * W * .32); box(K, g, 'iron', .012, .02, W * .96, .208, .032, 0); if (r() < .5) { const q = at(g, 0, .035, W / 2, 0, -.9); box(K, q, base, .1, .065, .012, -.05, 0, 0); }
  for (const [i, [x, s]] of [[.125, 1], [.125, -1], [-.13, 1], [-.13, -1]].entries()) gone[i] ? wheel(K, g, x, .03, s * W / 2, .034, .024) : box(K, g, '#0e0e10', .07, .04, .01, x, .02, s * W / 2);
}
/** A half-round sheet-iron shed (length along x), ribbed, its gable ends boarded and a door in the front end (+x) or side. */
export function quonset(K, f, key, L, R, squash = 1, y = 0) {
  const n = 10, m = Math.max(3, Math.round(L / .22)), pos = [], P = (i, x) => { const a = i / n * PI; return [x, y + Math.sin(a) * R * squash, Math.cos(a) * R]; };
  for (let i = 0; i < n; i++) { const a = P(i, -L / 2), b = P(i, L / 2), c = P(i + 1, L / 2), d = P(i + 1, -L / 2); pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); solid(K, f, key, g);
  if (!K.low) for (let i = 0; i <= m; i++) { const x = -L / 2 + i * L / m, q = 8; for (let k = 0; k < q; k++) { const a = k / q * PI, b = (k + 1) / q * PI; bar(K, f, i % m ? 'corr_grey#b0b0b0' : 'iron', [x, y + Math.sin(a) * (R + .006) * squash, Math.cos(a) * (R + .006)], [x, y + Math.sin(b) * (R + .006) * squash, Math.cos(b) * (R + .006)], .022, .016); } }
}
const halfDisc = (K, f, key, R, x, squash, y, front) => { const g = new THREE.CircleGeometry(R, 12, 0, PI); g.scale(1, squash, 1); g.rotateY(front ? PI / 2 : -PI / 2); g.translate(x, y, 0); solid(K, f, key, g); };
export function warehouse(K, F, w, d, winter) {
  const f = at(F), y = .16, q = .85, S = winter ? 'roof_snow' : 'corr_grey'; box(K, f, 'concrete', w, y + .05, d, 0, -.05, 0); box(K, f, 'concrete_dark', w + .04, .03, d + .04, 0, -.05, 0); quonset(K, f, S, w, d / 2, q, y); for (const s of [1, -1]) halfDisc(K, f, 'corr_rust', d / 2, s * (w / 2 - .01), q, y, s > 0);
  for (const s of [1, -1]) { for (let i = 0; i < 3; i++) { const x = (i - 1) * w * .3; box(K, f, i === 1 ? DARK : 'corr_rust', w * .18, .15, .014, x, -.04, s * (d / 2 + .004)); box(K, f, '#c8a020', w * .18, .012, .018, x, .11, s * (d / 2 + .004)); if (i === 1) box(K, f, 'corr_blue', w * .09, .15, .016, x + w * .1, -.04, s * (d / 2 + .012)); } }
  box(K, f, DARK, .014, .22, d * .36, w / 2 + .002, -.04, 0); box(K, f, 'corr_blue', .018, .22, d * .19, w / 2 + .01, -.04, d * .2); box(K, f, 'iron', .02, .018, d * .7, w / 2 + .012, .185, .02); box(K, f, '#e0d8c0', .016, .06, .24, w / 2 + .004, .26, 0); for (let i = 0; i < 3; i++) lathe(K, f, 'iron', [[.03, 0], [.03, .04], [.045, .045], [0, .07]], 8, (i - 1) * w * .28, 0, 0, y + d / 2 * q - .005);
  for (let i = 0; i < 3; i++) box(K, f, 'board', .08, .06, .07, w * .32 + i * .001 - .02, -.05 + (i > 1 ? .06 : 0), d / 2 + .06 - (i % 2) * .09 + .02, i * .3);
}
export function hangar(K, f, r0) {
  const r = own(f, 22), g = at(f, 0, 0, -.2, 0, -PI / 2), R = .7, L = 1.8; quonset(K, g, 'corr_grey', L, R, .9, 0); halfDisc(K, g, 'corr_grey', R, -L / 2 + .02, .9, 0, false); halfDisc(K, g, 'concrete_dark', R, L / 2 - .06, .9, 0, true);
  const e = at(f, 0, 0, .66); box(K, e, DARK, .98, .46, .03, 0, 0, 0); box(K, e, '#c8a020', 1.06, .035, .05, 0, .47, .01); for (let i = 0; i < 10; i++) box(K, e, i % 2 ? '#1a1a1a' : '#c8a020', .05, .035, .056, -.475 + i * .105, .47, .01); box(K, e, 'iron', 1.5, .025, .03, 0, .5, .04);
  for (let i = 0; i < 3; i++) box(K, e, i % 2 ? 'corr_rust' : 'corr_grey', .17, .46, .02, -.41 + i * .17 - .16, 0, .035 + i * .008); { const q = at(e, .5, .02, .22, -1.25, .35); box(K, q, 'corr_rust', .34, .46, .02, 0, 0, 0); } box(K, e, '#e0d8c0', .26, .09, .012, 0, .525, .0); box(K, e, '#30343a', .18, .05, .016, 0, .545, .0);
  // inside the dark mouth: the nose of something that never flew again
  { const q = at(f, 0, .22, .66, PI / 2); lathe(K, q, 'corr_blue#c8d0d8', [[.15, -.2], [.15, .02], [.1, .14], [.03, .22], [0, .23]], 9); lathe(K, q, '#20262e', [[.105, .1], [.08, .16]], 9); }
  box(K, f, 'concrete', 1.6, .03, 1.4, 0, -.025, 1.3); for (let i = 0; i < 4; i++) box(K, f, '#d8d0b0', .03, .034, .16, 0, -.025, .85 + i * .3); wreck(K, at(f, -.5, .005, 1.3, 0, .5), r); for (const [x, z] of [[.78, 1.0], [.87, 1.1], [.72, 1.12]]) lathe(K, f, x > .8 ? 'corr_blue' : 'corr_rust', [[.055, 0], [.055, .06], [.06, .065], [.055, .07], [.055, .15], [0, .15]], 9, x, z); box(K, f, 'board', .17, .12, .13, .72, 0, .82, .3);
  bar(K, f, 'iron', [-.86, 0, .8], [-.86, .62, .8], .018); { const q = at(f, -.86, .6, .8, 0, .5, -1.2); lathe(K, q, '#ff7a30', [[.05, 0], [.022, .2]], 7); } box(K, f, '#ff3030!c', .03, .03, .03, -.86, .62, .8); fallen(K, f, 'concrete', 6, 2, .8, r, 0, 1.5);
}
export function billboard(K, f, r0) {
  const p = r0() < .5, o = r0(), r = own(f, 23); for (const x of [-.3, 0, .3]) { box(K, f, 'iron', .03, .98, .03, x, -.03, 0); bar(K, f, 'iron', [x, .5, 0], [x, -.03, -.26], .02); } for (const y of [.62, .8, .96]) box(K, f, 'iron', .82, .02, .02, 0, y, .012);
  const top = [[-.42, .4], [-.3, .42], [-.12, .41], [.1, .42], [.22, .36], [.3, .24], [.42, .27]]; wall(K, at(f, 0, .59, .035), 'board', top, .016);
  // the poster in peeling sheets: a face of colour, a pale band of lettering, one corner hanging loose
  for (let i = 0; i < 5; i++) { if (i === 4) continue; box(K, f, p ? 'cloth_red' : 'cloth_teal', .148, .3 - (i % 2) * .02, .006, -.32 + i * .15, .64, .046); box(K, f, 'cloth_linen', .148, .06, .009, -.32 + i * .15, .66, .046); } { const g = new THREE.CylinderGeometry(.09, .09, .01, 10); g.rotateX(PI / 2); g.translate(-.16 + o * .1, .83, .05); solid(K, f, '#e8c060', g); } { const q = at(f, .33, .74, .06, .7, 0, .3); box(K, q, 'cloth_linen', .15, .16, .005, 0, -.16, 0); }
  box(K, f, 'corr_rust', .88, .015, .09, 0, .57, .08); bar(K, f, 'iron', [-.44, .67, .12], [.3, .67, .12], .01); for (const x of [-.44, -.2, .06]) bar(K, f, 'iron', [x, .58, .12], [x, .67, .12], .01); for (const x of [-.26, .2]) { bar(K, f, 'iron', [x, .58, .1], [x, .54, .2], .01); box(K, f, '#2a2a2e', .07, .03, .04, x, .53, .2); } fallen(K, f, 'rubble', 4, .8, .4, r, 0, .2);
}
// a downed aircraft: the fuselage broken in two at the end of its furrow, one wing stripped off, the tail standing
export function crash(K, f, r0) {
  const key = r0() < .5 ? 'corr_grey' : 'corr_blue', r = own(f, 24), body = (q, z0, z1, rr) => lathe(K, q, key, [[0, z0], [rr * .9, z0], [rr, (z0 + z1) / 2], [rr * .92, z1]], 9);
  const a = at(f, .1, .1, 0, 0, .28, -PI / 2 + .1); lathe(K, a, key, [[.115, -.3], [.125, -.1], [.12, .25], [.085, .42], [.03, .52], [0, .53]], 10); lathe(K, a, DARK, [[0, -.3], [.112, -.3]], 10); for (let i = 0; i < 3; i++) lathe(K, a, 'iron', [[.122, -.33 - i * .05], [.128, -.325 - i * .05]], 10); for (let i = 0; i < 4; i++) box(K, at(a, .115, -.15 + i * .1, .02), '#14181e', .02, .04, .05, 0, 0, 0); box(K, at(a, .09, .36, 0, 0, 0, .3), '#1a2430', .03, .09, .13, 0, -.04, 0);
  slab(K, f, key, [.02, .1, .1], [.26, .1, .1], [.05, .03, .72], [-.06, .03, .7], .022); slab(K, f, key, [-.95, .02, -.62], [-.7, .02, -.72], [-.35, .05, -.25], [-.5, .06, -.2], .022); { const e = at(f, .16, .03, .4, 0, .3, PI / 2); lathe(K, e, 'iron', [[.03, -.12], [.05, -.1], [.055, .08], [.035, .12], [0, .1]], 8); }
  const t = at(f, -.95, .09, .1, 0, -.35, PI / 2 + .12); lathe(K, t, key, [[0, -.02], [.1, -.02], [.075, .26], [.03, .4]], 9); lathe(K, t, DARK, [[0, -.025], [.095, -.025]], 9); const v = at(f, -1.24, .1, -.01, 0, -.35); profile(K, v, 'corr_rust', [[-.08, 0], [.12, 0], [-.02, .3], [-.12, .3]], .02); slab(K, v, key, [-.06, .06, .22], [.03, .06, .22], [.1, .06, -.22], [-.06, .06, -.22], .014);
  for (let i = 0; i < 9; i++) { const x = -.4 - i * .16, w = (1 - i / 14) * .2; lump(K, f, i % 2 ? '#5a4632' : '#4c3a2a', x, -.02, (i % 2 ? 1 : -1) * w, .09, r, 1.4, .6, .9, 0); } fallen(K, f, key, 8, 1.6, 1, r, -.6, 0);
  for (let i = 0; i < 3; i++) lathe(K, f, ['#ff7a20!c', '#ffb040!c', '#ffe080!c'][i], [[.045 - i * .012, 0], [.035 - i * .009, .04], [0, .1 + i * .03]], 5, -.22, .04, i, .02);
}
// ground station: three pressure domes in ribbed panels joined by tubes, an airlock, a dish, a field of panels
export function station(K, f, r0) {
  const r = own(f, 25), W = '#cfd2d4', dome = (x, z, s) => { lathe(K, f, 'concrete', [[s + .05, -.05], [s + .05, .05], [s, .06]], 14, x, z); lathe(K, f, W, [[s, .05], [s * .94, s * .36], [s * .75, s * .68], [s * .42, s * .92], [0, s]], 14, x, z);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI + .22, P = (q, y) => [x + Math.sin(a) * (q + .006), y, z + Math.cos(a) * (q + .006)], pr = [[s, .05], [s * .94, s * .36], [s * .75, s * .68], [s * .42, s * .92]]; for (let k = 0; k < 3; k++) bar(K, f, '#8a9098', P(...pr[k]), P(...pr[k + 1]), .018); if (i % 2 === 0) { const q = at(f, x, 0, z, 0, a + .45); box(K, at(q, 0, s * .34, s * .925, -.35), '#40c8e8!c', s * .3, .035, .02, 0, 0, 0); } }
    lathe(K, f, '#8a9098', [[.05, 0], [.05, .03], [0, .045]], 8, x, z, 0, s - .01); };
  dome(0, 0, .55); dome(-.85, .3, .33); dome(.78, -.4, .37); const tube = (a, b) => { bar(K, f, 'corr_grey', [a[0], .1, a[1]], [b[0], .1, b[1]], .17, .17); const d = [b[0] - a[0], b[1] - a[1]]; for (const t of [.25, .5, .75]) { const q = at(f, a[0] + d[0] * t, 0, a[1] + d[1] * t, 0, -Math.atan2(d[1], d[0])); box(K, q, '#8a9098', .025, .2, .2, 0, 0, 0); } }; tube([-.42, .15], [-.62, .22]); tube([.42, -.2], [.52, -.28]);
  const l = at(f, 0, 0, .58); box(K, l, W, .24, .26, .22, 0, -.02, 0); box(K, l, '#8a9098', .27, .03, .25, 0, .23, 0); box(K, l, '#2a3038', .13, .18, .014, 0, 0, .112); box(K, l, '#ffb050!c', .15, .015, .018, 0, .19, .112); for (let i = 0; i < 6; i++) box(K, l, i % 2 ? '#1a1a1a' : '#c8a020', .04, .012, .1, -.1 + i * .04, -.005, .17);
  const m = at(f, .2, 0, -.72); for (let i = 0; i < 3; i++) { const a = i * 2.094, b = a + 2.094, P = (t, q) => [Math.sin(q) * (.07 - t * .05), t * 1.3, Math.cos(q) * (.07 - t * .05)]; bar(K, m, 'iron', P(0, a), P(1, a), .012); for (let j = 0; j < 6; j++) bar(K, m, 'iron', P(j / 6, j % 2 ? a : b), P((j + 1) / 6, j % 2 ? b : a), .007); } box(K, m, '#ff3030!c', .035, .035, .035, 0, 1.3, 0); { const q = at(m, 0, .92, .05, .95, .3); lathe(K, q, W, [[.02, 0], [.11, .025], [.17, .08], [.16, .082], [.1, .035], [0, .02]], 11); bar(K, q, 'iron', [0, .02, 0], [0, .13, 0], .01); }
  for (let i = 0; i < 4; i++) { const p = at(f, -.72 + i * .4, 0, -1.0); bar(K, p, 'iron', [0, -.03, 0], [0, .13, 0], .02); const q = at(p, 0, .14, 0, .55); box(K, q, '#8a9098', .36, .01, .22, 0, -.006, 0); for (const x of [-.115, 0, .115]) for (const z of [-.052, .052]) box(K, q, '#1e3f78', .105, .012, .094, x, 0, z); }
  for (const [x, z] of [[-.5, .8], [-.4, .84]]) { const q = at(f, x, .05, z, 0, .3, PI / 2); lathe(K, q, x < -.45 ? '#d8803a' : W, [[0, -.09], [.04, -.08], [.048, 0], [.04, .08], [0, .09]], 8); } fallen(K, f, 'rubble', 5, 2, .6, r, 0, .95);
}
// a starship down in its own burn: a turned hull with frames bared where the skin tore, wings, engine bells, a furrow
export function wreckShip(K, f, r0) {
  const r = own(f, 26); { const g = new THREE.CircleGeometry(1.1, 14), p = g.attributes.position; for (let i = 1; i < p.count; i++) { const k = .82 + r() * .32; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 1.4, 0); } p.setXYZ(p.count - 1, p.getX(1), p.getY(1), 0); g.rotateX(-PI / 2); g.translate(0, .03, 0); solid(K, f, '#2e2621', g); }
  for (let i = 0; i < 13; i++) { const a = i / 13 * 2 * PI; lump(K, f, i % 2 ? '#4a3c30' : '#3c3028', Math.cos(a) * 1.02, 0, Math.sin(a) * 1.42, .13, r, 1.3, .6, 1, 0); }
  const h = at(f, 0, .22, 0, PI / 2 + .1, .4), H = 'corr_grey', D = 'concrete_dark'; lathe(K, h, H, [[.3, -1], [.36, -.72], [.36, -.3], [.33, .02]], 12); lathe(K, h, H, [[.28, .44], [.25, .75], [.16, 1.1], [.06, 1.36], [0, 1.42]], 12); for (let i = 0; i < 4; i++) { const g = new THREE.TorusGeometry(.32 - i * .012, .018, 5, 14); g.rotateX(PI / 2); g.translate(0, .08 + i * .1, 0); solid(K, h, 'iron', g); } for (let i = 0; i < 5; i++) { const a = i * 1.257; bar(K, h, 'iron', [Math.sin(a) * .32, 0, Math.cos(a) * .32], [Math.sin(a) * .28, .46, Math.cos(a) * .28], .02); } lathe(K, h, '#0e0d10', [[.24, -.02], [.24, .48]], 8);
  lathe(K, h, '#c85a28', [[.365, -.62], [.365, -.5]], 12); lathe(K, h, D, [[.31, -1.06], [.37, -1.02], [.37, -.86], [.355, -.84]], 12); for (const [x, z] of [[-.14, -.12], [.14, -.12], [0, .13]]) lathe(K, h, 'iron', [[.03, -1.0], [.1, -1.1], [.13, -1.24], [.115, -1.24], [.06, -1.08]], 9, x, z);
  { const c = at(h, 0, .92, -.2, .25); lathe(K, c, '#2a4a5a', [[.09, -.16], [.1, 0], [.06, .14], [0, .18]], 8); } for (const s of [-1, 1]) { slab(K, h, D, [s * .3, -.9, -.02], [s * .3, -.2, -.02], [s * .92, -.72, .08], [s * .92, -.95, .08], .04); slab(K, h, '#c85a28', [s * .84, -.93, .055], [s * .84, -.65, .055], [s * .93, -.72, .072], [s * .93, -.95, .072], .045); } slab(K, h, D, [-.02, -.98, -.34], [.02, -.6, -.34], [.02, -.9, -.72], [-.02, -1.02, -.72], .03);
  for (const [x, y] of [[-.1, .2], [.12, -.1], [0, .3]]) box(K, at(h, x, y, -.2), '#ff6a20!c', .07, .05, .07, 0, 0, 0); for (let i = 0; i < 9; i++) { const q = at(f, (r() - .5) * 2.2, .03, (r() - .5) * 2.6, (r() - .5) * .8, r() * 3, (r() - .5) * .8); box(K, q, i % 2 ? D : H, .1 + r() * .14, .015, .07 + r() * .1, 0, 0, 0); }
}
export function waterTower(K, F, big) {
  const h = big ? 1 : .7, P = (s, z, y) => [s * (.2 - y / h * .05), y, z * (.2 - y / h * .05)]; for (const x of [-1, 1]) for (const z of [-1, 1]) { bar(K, F, 'iron', P(x, z, -.03), P(x, z, h), .028); box(K, F, 'concrete', .07, .04, .07, x * .2, -.04, z * .2); }
  for (const y of [h * .33, h * .66]) for (const s of [-1, 1]) { bar(K, F, 'iron', P(-1, s, y), P(1, s, y), .016); bar(K, F, 'iron', P(s, -1, y), P(s, 1, y), .016); } for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { bar(K, F, 'iron', P(-1, s, k * h * .33), P(1, s, (k + 1) * h * .33), .009); bar(K, F, 'iron', P(1, s, k * h * .33), P(-1, s, (k + 1) * h * .33), .009); }
  lathe(K, F, 'corr_rust', [[0, h - .06], [.14, h - .02], [.245, h + .03]], 13); lathe(K, F, 'corr_grey', [[.245, h + .02], [.245, h + .33]], 13); for (const y of [.07, .28]) lathe(K, F, 'iron', [[.25, h + y], [.25, h + y + .014]], 13); lathe(K, F, 'corr_rust', [[.275, h + .32], [.15, h + .41], [.03, h + .455], [.03, h + .48], [0, h + .49]], 13); lathe(K, F, 'iron', [[.2, h - .005], [.31, h - .005], [.31, h + .006], [.2, h + .006]], 13);
  if (!K.low) { const g = new THREE.TorusGeometry(.31, .005, 4, 14); g.rotateX(PI / 2); g.translate(0, h + .075, 0); solid(K, F, 'iron', g); for (let i = 0; i < 8; i++) { const a = i * .785; bar(K, F, 'iron', [Math.sin(a) * .31, h, Math.cos(a) * .31], [Math.sin(a) * .31, h + .075, Math.cos(a) * .31], .007); } for (const x of [-.03, .03]) bar(K, F, 'iron', [x, -.03, .27], [x, h, .3], .008); for (let i = 0; i < h / .07; i++) bar(K, F, 'iron', [-.03, i * .07, .271 + i * .07 / h * .03], [.03, i * .07, .271 + i * .07 / h * .03], .006); } bar(K, F, 'iron', [0, -.03, 0], [0, h - .04, 0], .03); box(K, F, '#d8d0b0', .2, .1, .01, 0, h + .13, .243);
}

// ---------------------------------------------------------------- vehicles, ships, a stadium
const CARS = ['b8402e', '3a5a8a', 'd8d4c8', '2a2c30', '8a8c88', '5a7048', 'c8a040'];
export function car(K, F, x, z, ang, seed, y = 0) {
  const f = at(F, x, y, z, 0, ang), c = 'modern_car_paint#' + CARS[seed % CARS.length], W = .088; profile(K, f, c, [[-.1, .018], [.1, .018], [.102, .042], [.094, .052], [.05, .06], [-.075, .062], [-.1, .055]], W);
  profile(K, f, '#28323a', [[-.075, .06], [.05, .058], [.022, .098], [-.056, .098]], W * .86); profile(K, f, c, [[-.056, .096], [.022, .096], [.018, .105], [-.05, .105]], W * .88); if (!K.low) for (const s of [-1, 1]) { box(K, f, c, .007, .04, .003, -.012, .06, s * W * .44); box(K, f, '#fff2c8!e', .005, .012, .016, .1, .036, s * W * .33); box(K, f, '#c83020', .005, .012, .016, -.1, .04, s * W * .33); }
  for (const sx of [-1, 1]) for (const s of [-1, 1]) wheel(K, f, sx * .062, .018, s * W * .48, .019, .012, '#16161a', 7);
}
export function windTurbine(K, f, spin) {
  lathe(K, f, 'concrete', [[.09, -.05], [.09, .03], [.05, .04]], 10); lathe(K, f, '#eceae2', [[.04, .02], [.03, .6], [.02, 1.28]], 10); const n = at(f, 0, 1.31, 0); box(K, n, '#eceae2', .055, .055, .17, 0, -.028, -.01); { const q = at(n, 0, 0, .075, PI / 2); lathe(K, q, '#d8d4c8', [[.032, 0], [.028, .025], [0, .055]], 8); }
  for (let i = 0; i < 3; i++) { const b = at(n, 0, 0, .095, 0, 0, i * 2.094 + spin); slab(K, b, '#f4f2ea', [-.014, .015, .006], [.014, .015, -.006], [.03, .14, -.008], [-.012, .14, .008], .008); slab(K, b, '#f4f2ea', [-.012, .14, .008], [.03, .14, -.008], [.005, .54, 0], [-.005, .54, 0], .006); slab(K, b, '#d84a34', [-.0075, .44, .002], [.0125, .44, -.001], [.0065, .5, 0], [-.006, .5, 0], .0075); } box(K, f, '#5a6470', .03, .07, .01, 0, .0, .041);
}
/** A ship's hull from its deck outline: flared bow, square stern, a boot-topping line. */
function hull(K, f, L, B, H, side, boot) { const D = [[-.5, -.42], [-.46, -.5], [.28, -.5], [.42, -.3], [.52, 0], [.42, .3], [.28, .5], [-.46, .5], [-.5, .42]], ring = (y, k, q) => D.map(([x, z]) => [x * L * (x > .3 ? q : 1), y, z * B * k]), rings = [ring(-.05, .8, .9), ring(.01, .92, .94), ring(H, 1, 1)];
  for (let k = 0; k < 2; k++) { const pos = [], a = rings[k], b = rings[k + 1], n = a.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; pos.push(...a[j], ...a[i], ...b[i], ...a[j], ...b[i], ...b[j]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); solid(K, f, k ? side : boot, g); }
  const s = new THREE.Shape(); rings[2].forEach(([x, , z], i) => (i ? s.lineTo(x, -z) : s.moveTo(x, -z))); const g = new THREE.ShapeGeometry(s); g.rotateX(-PI / 2); g.translate(0, H - .015, 0); return g; }
export function cargoShip(K, f0, s = 1) {
  const f = at(f0, 0, 0, 0, 0, 0, 0, s), C = ['modern_container_red', 'modern_container_blue', 'modern_container_green'], L = 1.85, B = .34, H = .14; solid(K, f, '#6a4a3c', hull(K, f, L, B, H, '#2e3a48', '#8a2e24'));
  slab(K, f, '#2e3a48', [.62, H, .13], [.94, H + .03, .01], [.94, H + .06, .01], [.62, H + .03, .13], .012); slab(K, f, '#2e3a48', [.94, H + .03, -.01], [.62, H, -.13], [.62, H + .03, -.13], [.94, H + .06, -.01], .012); bar(K, f, '#e8e4d0', [.76, H, 0], [.76, H + .17, 0], .012); box(K, f, 'iron', .06, .025, .1, .7, H, 0);
  const b = at(f, -.68, H - .01, 0); box(K, b, '#eceae0', .17, .1, .28, 0, 0, 0); box(K, b, '#eceae0', .14, .09, .24, 0, .1, 0); box(K, b, '#eceae0', .11, .05, .36, .015, .19, 0); box(K, b, '#26343e', .114, .022, .34, .017, .205, 0); for (const y of [.05, .135]) for (let i = 0; i < 5; i++) box(K, b, '#26343e', .175 - (y > .1 ? .032 : 0), .018, .024, 0, y, -.1 + i * .05); box(K, b, '#d84a34', .07, .11, .08, -.075, .19, 0); box(K, b, '#1c1c20', .074, .02, .084, -.075, .3, 0); bar(K, b, '#e8e4d0', [.03, .24, 0], [.03, .36, 0], .01); bar(K, b, '#e8e4d0', [.03, .32, -.05], [.03, .32, .05], .008); for (const z of [-.16, .16]) box(K, b, '#f07a2a', .08, .03, .03, -.02, .1, z);
  for (let i = 0; i < 5; i++) { const n = [2, 3, 3, 2, 1][i]; for (let k = 0; k < n; k++) for (const z of [-1, 0, 1]) { if (k === n - 1 && (i + z + 3) % 3 === 0) continue; const g = new THREE.BoxGeometry(.2, .066, .094); g.translate(-.45 + i * .235, H - .01 + k * .068 + .033, z * .1); K.push(C[(i * 2 + k + z + 3) % 3], f.apply(g)); } box(K, f, '#8a8e94', .018, .1, .32, -.335 + i * .235, H - .01, 0); }
}
export function stadium(K, F, sz, big, rank, winter) {
  const r = sz * .48, n = 28, e = .76, S = SNOW(winter, 'concrete'), P = (a, q, y) => [Math.cos(a) * q, y, Math.sin(a) * q * e], ring = (key, q0, y0, q1, y1, out = false) => { const pos = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI, A = P(a, q0, y0), B = P(b, q0, y0), C = P(b, q1, y1), D = P(a, q1, y1); pos.push(...(out ? [A, C, B, A, D, C] : [A, B, C, A, C, D]).flat()); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); solid(K, F, key, g); };
  // the pitch, mown in bands and marked out
  for (let i = 0; i < 8; i++) box(K, F, winter ? (i % 2 ? '#e2e8ec' : '#eaeff2') : i % 2 ? '#4a7e3a' : '#568c42', r * .145, .012, r * .74, (i - 3.5) * r * .145, -.01, 0); const L = r * .56, B = r * .33; for (const s of [-1, 1]) { box(K, F, '#e8e8e0', L * 2, .004, .009, 0, -.02, s * B); box(K, F, '#e8e8e0', .009, .004, B * 2, s * L, -.02, 0); box(K, F, '#e8e8e0', .009, .004, B, s * (L - r * .15), -.02, 0); for (const q of [-1, 1]) box(K, F, '#e8e8e0', r * .15, .004, .009, s * (L - r * .075), -.02, q * B / 2); box(K, F, '#f4f4f0', .01, .05, .1, s * L, -.018, 0); } box(K, F, '#e8e8e0', .009, .004, B * 2, 0, -.02, 0); { const g = new THREE.TorusGeometry(r * .1, .005, 4, 16); g.rotateX(PI / 2); g.translate(0, -.017, 0); solid(K, F, '#e8e8e0', g); }
  // the bowl: a wall, two banks of seats with a gangway between, the outer drum and its ramps, a canopy on arms
  ring('concrete_dark', r * .76, -.04, r * .76, .05); for (let k = 0; k < 4; k++) { const q = r * (.76 + k * .05), y = .05 + k * .032; ring(k % 2 ? '#8a3a34' : '#9c463c', q, y, q + r * .05, y + .03); } ring('concrete', r * .96, .18, r * .99, .18); ring('concrete_dark', r * .99, .18, r * .99, .24); for (let k = 0; k < 3; k++) { const q = r * (.99 + k * .035), y = .24 + k * .04; ring(k % 2 ? '#3a4e7a' : '#465c8c', q, y, q + r * .035, y + .038); }
  ring('concrete', r * 1.095, .36, r * 1.095, -.05); const o = r * 1.1; for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 * PI, q = at(F, Math.cos(a) * o, 0, Math.sin(a) * o * e, 0, -Math.atan2(Math.sin(a) / e, Math.cos(a)) + PI / 2); box(K, q, 'concrete_dark', .022, .42, .05, 0, -.05, .01); if (i % 2) box(K, q, i % 7 === 0 ? '#1c1a1e' : '#3c4a58', r * .15, .1, .01, r * .11, .02, 0); box(K, q, '#8fa4b0', r * .14, .07, .01, r * .11, .19, 0); const c = P(a, r * .93, .47), d = P(a, r * 1.11, .37), w = P(a, r * 1.11, .5); bar(K, F, '#d8d8d4', d, w, .014); bar(K, F, '#d8d8d4', w, c, .01); }
  ring(S + '', r * .9, .455, r * 1.12, .42); ring('concrete#d8d8d4', r * 1.12, .412, r * .9, .447); ring('#e8e8e4', r * .9, .447, r * .9, .462);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const q = at(F, x * r * .98, 0, z * r * .86, 0, Math.atan2(-x, -z)); bar(K, q, 'iron', [-.03, -.05, 0], [-.01, .82, 0], .014); bar(K, q, 'iron', [.03, -.05, 0], [.01, .82, 0], .014); for (let i = 1; i < 6; i++) bar(K, q, 'iron', [-.03 + i * .003, i * .14, 0], [.03 - i * .003, i * .14, 0], .007); box(K, q, '#3a4048', .17, .1, .02, 0, .8, 0); for (let i = 0; i < 8; i++) box(K, q, '#fff8d8!e', .032, .036, .012, -.06 + (i % 4) * .04, .81 + (i > 3 ? .045 : 0), .013); }
  { const q = at(F, 0, 0, -r * .73); box(K, q, '#1c2228', .26, .13, .02, 0, .32, .0); box(K, q, '#ffd070!e', .2, .03, .024, 0, .4, .0); box(K, q, '#80d8ff!e', .08, .05, .024, -.05, .335, .0); box(K, q, '#80d8ff!e', .08, .05, .024, .05, .335, .0); }
}
