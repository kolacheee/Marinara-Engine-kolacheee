// @ts-nocheck
// What a house holds besides its plan's own eight pieces, by the words a map's maker calls a prop: pictures, mirrors,
// clocks, sheeted furniture, and the setting's own wardrobes, desks and beds (hd2d/interior3d.js) cut to one map cell
// (Sonnet builder playtest, 2027-01-02: a manor of 1890 had nothing but tables, beds and bookshelves). Same frame as
// props.js: origin on the floor at the middle of the cell, back to the wall, front facing +z.
import * as THREE from 'three';
import { M } from '../hd2d/models.js';
import { furniturePiece } from '../hd2d/interior3d.js';
import { forge, lit, paint } from './forge.js';

const PI = Math.PI, pick = (r, a) => a[Math.floor(r() * a.length)];
const wood = (k = 0x6a4428) => M('wood', { color: new THREE.Color(k).multiplyScalar(1.55), rough: .7 }), gold = () => paint(0xb8923e, .45, .42), brass = () => paint(0xc09848, .5, .4), steel = () => paint(0x9aa2aa, .7, .35), dark = () => paint(0x1e1a1a, .05, .7);
const glass = () => paint(0xa8c0cc, .55, .12, { emissive: 0x46606c, emissiveIntensity: .35 });

/** [piece, w, d, scale]: a piece of the setting's own furniture, built at w by d and scaled into the cell. */
const piece = (type, w, d, s, o = {}) => (g, r, c) => {
  const p = furniturePiece(c?.look?.house?.kit ?? null, type, w, d, { night: true, forms: false }, r); if (!p) return null;
  p.scale.multiplyScalar(s); g.add(p); return { w: w * s, d: d * s, ...o };
};
const FIRELIT = { light: [0, .9, .1, 2.4, 5, 0xffa860] };

/** A frame on the wall's face: outer w by h, its foot at y. */
function frameOf(W, m, w, h, y, z, t = .055) {
  for (const s of [-1, 1]) W.box(m, t, h, .05, s * (w - t) / 2, y, z, 0, .012).box(m, w, t, .055, 0, s < 0 ? y : y + h - t, z, 0, .012);
}
/** A picture in a gilt frame: somebody's likeness, or a view of hills under a sky. */
function picture(g, r, c, words) {
  const W = forge(g), z = -.1, land = /\b(?:landscape|seascape|view|map)\b/.test(words), w = land ? .9 : .68, h = land ? .62 : .9, y = land ? 1.05 : .86;
  W.box(dark(), w - .06, h - .06, .02, 0, y + .03, z - .02, 0, .002);
  frameOf(W, gold(), w, h, y, z); frameOf(W, paint(0x7a5a24, .3, .6), w - .1, h - .1, y + .05, z - .006, .018);
  const f = z + .0, at = (m, pw, ph, x, py, k = 0) => W.box(m, pw, ph, .006, x, py, f - .008 + k * .004, 0, .001);
  if (land) {
    at(paint(0x9ab0bc, 0, .9), w - .13, h - .13, 0, y + .065); at(paint(0x6a7c58, 0, .9), w - .13, .2, 0, y + .065, 1); W.box(paint(0x4a3626, 0, .9), .014, .14, .006, -w * .24, y + .12, f - .002, 0, .001).ball(paint(0x3e5234, 0, .9), .07, -w * .24, y + .3, f - .002, [1, 1.15, .08], 10);
    W.ball(paint(0x58704c, 0, .9), .13, w * .12, y + .25, f - .01, [1.5, .6, .05], 10).ball(paint(0xf0dca0, 0, .9), .035, w * .2, y + h - .17, f - .004, [1, 1, .15], 10);
  } else {
    at(paint(pick(r, [0x3a3026, 0x2e3830, 0x3c2a2a]), 0, .9), w - .13, h - .13, 0, y + .065);
    const skin = paint(pick(r, [0xd8b090, 0xc89a78, 0xb08462, 0xe0bc9c]), 0, .9), hair = paint(pick(r, [0x4a3424, 0x8a8078, 0x241c18, 0x7a5030]), 0, .9), coat = paint(pick(r, [0x26304a, 0x5a2226, 0x2e3c2e, 0x1e1c22]), 0, .9), X = 0, Y = y + h * .6;
    W.ball(coat, .19, X, y + .2, f - .002, [1, 1, .07], 14).box(coat, .36, .13, .01, X, y + .066, f - .006, 0, .001).ball(hair, .1, X, Y + .02, f - .003, [1, 1.18, .09], 12).ball(skin, .077, X, Y, f + .004, [.95, 1.2, .1], 12).box(skin, .05, .08, .008, X, Y - .15, f + .004, 0, .002).box(paint(0xe8e2d4, 0, .9), .09, .05, .008, X, Y - .2, f + .01, 0, .002);
    for (const s of [-1, 1]) W.box(dark(), .014, .01, .006, X + s * .027, Y + .01, f + .0125, 0, .001); W.box(paint(0x9a5a4c, 0, .9), .03, .007, .006, X, Y - .046, f + .012, 0, .001);
  }
  W.rod(brass(), [-.12, y + h, z - .01], [0, y + h + .12, z - .02], .004, 4).rod(brass(), [.12, y + h, z - .01], [0, y + h + .12, z - .02], .004, 4); W.done();
  return { w: .7, d: .14, walk: false };
}
/** A tall looking glass on its own feet, tipped back a little. */
function mirror(g) {
  const W = forge(g), m = wood(0x5a3820); for (const s of [-1, 1]) { W.turn(m, [[.03, 0], [.03, .1], [.02, .3], [.028, .7], [.018, 1.2], [.03, 1.42], [.0, 1.5]], s * .36, 0, 0, 8).beam(m, [s * .36, .04, -.2], [s * .36, .04, .2], .05, .05); } W.rod(m, [-.36, .2, 0], [.36, .2, 0], .018, 6);
  W.at(0, .3, 0, [-.1, 0, 0], () => { W.box(m, .6, 1.2, .025, 0, 0, -.015, 0, .004).box(glass(), .5, 1.08, .01, 0, .06, .004, 0, .001); frameOf(W, gold(), .6, 1.2, 0, .008, .05); W.ball(gold(), .05, 0, 1.22, .01, [1.5, 1, .5], 8); });
  W.done(); return { w: .8, d: .42 };
}
/** A case clock as tall as a man, its pendulum behind glass. */
function tallClock(g) {
  const W = forge(g), m = wood(0x5e3a20), d = wood(0x4a2c18); W.box(d, .5, .1, .32).box(m, .44, .36, .28, 0, .1).box(d, .48, .05, .31, 0, .46).box(m, .34, .78, .22, 0, .51).box(d, .46, .05, .3, 0, 1.29).box(m, .44, .42, .27, 0, 1.34).box(d, .5, .05, .31, 0, 1.76);
  W.cyl(m, .17, .17, .25, 0, 1.68, 0, 20, [PI / 2, 0, 0]).ball(brass(), .03, 0, 1.97, 0);
  W.box(dark(), .22, .62, .01, 0, .59, .112, 0, .002).rod(brass(), [0, 1.18, .12], [.03, .8, .12], .007, 5).cyl(brass(), .05, .05, .012, .03, .78, .124, 16, [PI / 2, 0, 0]); for (const s of [-1, 1]) W.cyl(brass(), .022, .022, .16, s * .07, .92, .122, 8);
  W.cyl(paint(0xf0e8d4, 0, .6), .15, .15, .012, 0, 1.55, .14, 24, [PI / 2, 0, 0]).ring(brass(), .155, .014, 0, 1.556, .146, [0, 0, 0], 24);
  for (let i = 0; i < 12; i++) W.box(dark(), .01, .025, .004, Math.sin(i * PI / 6) * .125, 1.544 + Math.cos(i * PI / 6) * .125, .15, [0, 0, -i * PI / 6], .001); W.box(dark(), .014, .1, .004, .02, 1.55, .154, [0, 0, -.5], .001).box(dark(), .012, .075, .004, -.03, 1.53, .156, [0, 0, 1.1], .001); W.done();
  return { w: .5, d: .32 };
}
/** Furniture under a dust sheet: an armchair, a table or a chest gone to soft folds. */
function sheeted(g, r, c, words) {
  const W = forge(g), m = paint(0xd6d2c6, 0, 1), low = /\b(?:table|chest|bed)\b/.test(words) || !/\bchair\b/.test(words) && r() < .4;
  const fold = (rings) => W.loft(m, rings, { up: true, seg: 26, sq: .55 });
  if (low) fold([[0, 0, 0, .47, .34], [0, .06, 0, .45, .32], [0, .4, 0, .42, .29], [0, .62, 0, .405, .275], [0, .67, 0, .37, .25], [0, .68, 0, .02, .02]]);
  else { fold([[0, 0, .03, .4, .36], [0, .06, .03, .37, .34], [0, .36, .03, .34, .31], [0, .47, .03, .31, .29], [0, .5, .03, .02, .02]]); fold([[0, 0, -.2, .36, .12], [0, .6, -.2, .32, .1], [0, .98, -.22, .29, .08], [0, 1.06, -.22, .22, .05], [0, 1.08, -.22, .01, .01]]); for (const s of [-1, 1]) fold([[s * .3, 0, .04, .11, .3], [s * .3, .6, .04, .085, .26], [s * .3, .67, .04, .05, .22], [s * .3, .68, .04, .01, .02]]); }
  const k = paint(0xb8b4a8, 0, 1); for (let i = 0; i < 9; i++) { const a = -1.2 + i * .3 + r() * .1, x = Math.sin(a) * .42, z = (low ? .31 : .33) * Math.cos(a) + .03; W.rod(k, [x * 1.04, .01, z * 1.04], [x * .93, .3 + r() * .12, z * .95], .012, 5, .004); }
  W.done(); return { w: .9, d: .75 };
}
/** A suit of plate on a stand, hands on the grip of a sword. */
function armour(g) {
  const W = forge(g), m = steel(), d = paint(0x5a6068, .6, .5); W.box(wood(0x4a3020), .56, .08, .42);
  for (const s of [-1, 1]) { W.box(m, .11, .07, .24, s * .1, .08, .05, 0, .03).loft(m, [[s * .1, .12, 0, .05, .05], [s * .11, .34, 0, .062, .06], [s * .1, .5, 0, .05, .055], [s * .09, .86, 0, .078, .075]], { up: true, seg: 10 }).ball(d, .055, s * .105, .52, .03, [1, 1, .8], 8);
    W.ball(m, .1, s * .235, 1.36, 0, [1, .85, 1], 10).rod(m, [s * .25, 1.34, 0], [s * .27, 1.1, .06], .05, 8, .042).ball(d, .048, s * .27, 1.09, .06, undefined, 8).rod(m, [s * .27, 1.09, .06], [s * .06, 1.0, .24], .042, 8, .036).ball(m, .045, s * .04, 1.0, .25, undefined, 8); }
  W.loft(m, [[0, .84, 0, .19, .13], [0, .96, 0, .145, .11], [0, 1.16, .01, .19, .14], [0, 1.34, 0, .2, .12], [0, 1.44, 0, .08, .07]], { up: true, seg: 14 }).loft(m, [[0, 1.44, 0, .07, .07], [0, 1.52, .01, .1, .11], [0, 1.64, 0, .1, .11], [0, 1.74, 0, .04, .05]], { up: true, seg: 12 }).box(dark(), .14, .014, .02, 0, 1.6, .1, 0, .002).box(d, .012, .2, .02, 0, 1.52, .108, 0, .003);
  W.beam(m, [0, .1, .27], [0, .92, .26], .04, .014).beam(brass(), [-.12, .94, .26], [.12, .94, .26], .025, .025).rod(wood(0x3a2418), [0, .94, .26], [0, 1.1, .26], .015, 6).ball(brass(), .026, 0, 1.12, .26); W.done(); return { w: .6, d: .5 };
}
/** A globe in its ring on a turned stand. */
function globe(g) {
  const W = forge(g), m = wood(0x5e3a20); for (const a of [.5, 2.6, 4.7]) W.rod(m, [0, .3, 0], [Math.cos(a) * .27, .02, Math.sin(a) * .27], .026, 7, .018); W.turn(m, [[.03, .25], [.05, .3], [.025, .45], [.04, .58], [.02, .64]], 0, 0, 0, 10).ring(m, .29, .024, 0, .88, 0, [PI / 2, 0, 0], 26).ring(brass(), .265, .01, 0, .88, 0, [0, .3, 0], 26);
  W.ball(paint(0x4a7088, 0, .55), .235, 0, .88, 0, undefined, 20); for (const [a, b, q] of [[.4, .3, .1], [1.2, -.2, .12], [2.3, .4, .11], [3.3, -.1, .1], [4.4, .25, .13], [5.5, -.35, .09], [.9, .7, .07]]) W.ball(paint(0xb89a5c, 0, .8), q, Math.cos(a) * Math.cos(b) * .175, .88 + Math.sin(b) * .175, Math.sin(a) * Math.cos(b) * .175, [.72, .72, .72], 9); W.done(); return { w: .6, d: .6 };
}
/** A rug with a border, walked over. */
function rug(g, r) {
  const W = forge(g), [a, b, c] = pick(r, [[0x7a2a2a, 0xc8a060, 0x2e3450], [0x2e4058, 0xc0b090, 0x7a3030], [0x3e5038, 0xc8b078, 0x6a2e26]]).map((k) => paint(k, 0, 1)); W.box(a, .94, .012, .94, 0, 0, 0, 0, .002).box(b, .8, .004, .8, 0, .011, 0, 0, .001).box(c, .72, .004, .72, 0, .014, 0, 0, .001).box(b, .36, .004, .36, 0, .017, 0, [0, PI / 4, 0], .001).box(a, .24, .004, .24, 0, .02, 0, [0, PI / 4, 0], .001);
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) W.box(b, .012, .006, .04, -.44 + i * .0677, 0, s * .485, 0, .001); W.done(); return { w: .94, d: .94, walk: true, square: true };
}
/** A gramophone on a small cabinet, its horn to the room. */
function gramophone(g) {
  const W = forge(g), m = wood(0x6a3e22); for (const a of [-1, 1]) for (const b of [-1, 1]) W.rod(m, [a * .2, 0, b * .17], [a * .18, .6, b * .15], .02, 6, .024); W.box(m, .5, .04, .44, 0, .6).box(m, .36, .16, .34, 0, .64).box(wood(0x4a2a16), .4, .025, .38, 0, .8).cyl(dark(), .15, .15, .012, 0, .828, .02, 22).cyl(paint(0xa83828, 0, .7), .045, .045, .014, 0, .828, .02, 14).rod(brass(), [.2, .72, .05], [.28, .7, .05], .008, 5);
  W.pipe(brass(), [[.1, .86, .06], [0, .9, -.1], [-.02, 1.02, -.16], [0, 1.14, -.08]], .018, 8); W.at(0, 1.14, -.08, [1.05, 0, 0], () => W.turn(paint(0xc09848, .5, .4, { side: THREE.DoubleSide }), [[.02, 0], [.04, .12], [.08, .22], [.15, .3], [.25, .35]], 0, 0, 0, 16)); W.done(); return { w: .5, d: .5 };
}
/** A leafy plant in a pot. */
function plant(g, r) {
  const W = forge(g), pot = paint(pick(r, [0xa85c3c, 0x3c5a78, 0xd8d0c0]), 0, .7); W.turn(pot, [[.0, 0], [.14, 0], [.2, .3], [.215, .31], [.215, .36], [.18, .36], [.17, .32], [0, .32]], 0, 0, 0, 16);
  const a = paint(0x3e6a3a, 0, .85, { side: THREE.DoubleSide }), b = paint(0x568a4a, 0, .85, { side: THREE.DoubleSide });
  for (let i = 0; i < 15; i++) { const t = i * 2.4, q = .12 + (i % 5) * .05, h = .62 + (i % 4) * .17, x = Math.cos(t) * q, z = Math.sin(t) * q; W.rod(a, [x * .2, .32, z * .2], [x, h, z], .01, 5, .006); W.ball(i % 3 ? a : b, .13, x * 1.5, h + .02, z * 1.5, [1, .16, .5], 8, [0, -t, -.55]); } W.done(); return { w: .5, d: .5 };
}
/** A window with its curtains drawn back, pale with the light outside. */
function windowed(g) {
  const W = forge(g), m = paint(0xe0dace, 0, .7), z = -.1, pane = lit(0xa8c4d8, .55), cloth = paint(0x6a2a30, 0, 1); W.box(pane, .62, 1, .012, 0, .78, z - .015, 0, .001); frameOf(W, m, .72, 1.1, .73, z, .06); W.box(m, .03, 1, .03, 0, .78, z, 0, .004).box(m, .62, .03, .03, 0, 1.3, z, 0, .004).box(m, .84, .05, .12, 0, .68, z + .03).rod(brass(), [-.48, 1.92, z + .06], [.48, 1.92, z + .06], .014, 7);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) W.loft(cloth, [[s * (.3 + i * .05), .3, z + .05, .035, .03], [s * (.34 + i * .032), 1.0, z + .05, .026, .028], [s * (.27 + i * .055), 1.9, z + .06, .034, .028]], { up: true, seg: 7 }); W.done(); return { w: .96, d: .16 };
}
/** A board on the wall, chalked over. */
function blackboard(g, r) {
  const W = forge(g), z = -.08, chalk = paint(0xd8dcd4, 0, 1); W.box(paint(0x26382e, 0, .9), .86, .62, .02, 0, .92, z, 0, .002); frameOf(W, wood(0x8a6440), .92, .68, .89, z + .005, .045); W.box(wood(0x8a6440), .86, .02, .07, 0, .88, z + .04).box(chalk, .05, .015, .015, .2, .9, z + .05);
  for (let i = 0; i < 4; i++) { let x = -.36; while (x < .26) { const l = .04 + r() * .1; W.box(chalk, l, .012, .003, x + l / 2, 1.44 - i * .11, z + .012, 0, .0005); x += l + .03; } } W.done(); return { w: .92, d: .2 };
}

/** An enamelled tub on four feet, filled. */
function bathtub(g) {
  const W = forge(g), m = paint(0xe8e6e0, 0, .35, { side: THREE.DoubleSide }), b = brass(); W.loft(m, [[0, .13, 0, .2, .32], [0, .2, 0, .25, .38], [0, .42, 0, .29, .43], [0, .56, 0, .31, .455], [0, .57, 0, .34, .48], [0, .59, 0, .34, .48], [0, .595, 0, .3, .44], [0, .48, 0, .27, .41]], { up: true, seg: 24 }).loft(paint(0x8cb4bc, .1, .15), [[0, .47, 0, .27, .41], [0, .49, 0, .27, .41], [0, .492, 0, .01, .01]], { up: true, seg: 24 });
  for (const s of [-1, 1]) for (const t of [-1, 1]) W.pipe(b, [[s * .17, .2, t * .25], [s * .25, .14, t * .32], [s * .22, .03, t * .33]], .025, 6).ball(b, .04, s * .22, .03, t * .33, [1, .8, 1], 8);
  W.pipe(b, [[0, .1, -.46], [0, .72, -.46], [0, .8, -.42], [0, .76, -.34]], .016, 7); for (const s of [-1, 1]) W.rod(b, [0, .66, -.46], [s * .1, .66, -.46], .012, 6).ball(b, .024, s * .11, .66, -.46, undefined, 8); W.done(); return { w: .68, d: .96 };
}
/** A wardrobe of two panelled doors under a cornice. */
function wardrobe(g, r) {
  const W = forge(g), m = wood(pick(r, [0x6a4428, 0x7a5232, 0x56361f])), d = wood(0x4a2e1a); W.box(d, .86, .08, .46).box(m, .82, 1.56, .42, 0, .08).box(d, .9, .06, .48, 0, 1.64).box(m, .86, .05, .45, 0, 1.7);
  for (const s of [-1, 1]) { W.box(wood(0x80563a), .37, 1.42, .02, s * .195, .15, .212); for (const [y, h] of [[.22, .5], [.8, .7]]) W.box(d, .27, h, .012, s * .195, y, .222).box(m, .22, h - .05, .012, s * .195, y + .025, .23); W.ball(brass(), .018, s * .035, .84, .24, undefined, 8); } W.done(); return { w: .9, d: .48 };
}
/** A chest of drawers, a runner and a jug on it; `low` a sideboard with doors. */
function drawers(g, r, low = false) {
  const W = forge(g), m = wood(pick(r, [0x7a5232, 0x6a4428])), f = wood(0x8a6040), d = wood(0x4a2e1a), w = low ? .96 : .8, h = low ? .68 : .88; for (const a of [-1, 1]) for (const b of [-1, 1]) W.box(d, .06, .1, .06, a * (w / 2 - .05), 0, b * .15); W.box(m, w, h - .1, .4, 0, .1).box(d, w + .06, .04, .45, 0, h);
  const front = (x, y, pw, ph, knobs) => { W.box(f, pw, ph, .022, x, y, .205); for (const k of knobs) W.ball(brass(), .016, x + k, y + ph / 2, .225, undefined, 8); };
  if (low) { for (const x of [-.31, 0, .31]) { front(x, .5, .28, .14, [0]); front(x, .14, .28, .33, [x < 0 ? .1 : -.1]); } } else for (let i = 0; i < 4; i++) front(0, .13 + i * .185, .72, .165, [-.2, .2]);
  W.box(paint(0xe4dcc8, 0, 1), w * .6, .006, .47, 0, h + .04, 0, 0, .001).turn(paint(0xe8e4dc, 0, .4), [[0, 0], [.05, 0], [.075, .07], [.04, .14], [.05, .19], [0, .19]], w * .22, h + .045, 0, 12).cyl(brass(), .05, .06, .02, -w * .25, h + .045, 0, 12).cyl(paint(0xf0e8d0, 0, .8), .016, .016, .13, -w * .25, h + .065, 0, 8); W.done(); return { w: w + .06, d: .45 };
}
/** A candlestick as tall as a man's chest with five arms, lit. */
function candelabrum(g) {
  const W = forge(g), m = gold(); W.turn(m, [[0, 0], [.17, 0], [.16, .03], [.06, .08], [.025, .16], [.03, .5], [.045, .54], [.025, .58], [.022, 1.05], [.045, 1.1], [.03, 1.2], [0, 1.2]], 0, 0, 0, 14);
  const cup = (x, y, z) => { W.cyl(m, .04, .02, .03, x, y, z, 10).cyl(paint(0xf0e8d0, 0, .8), .015, .016, .13, x, y + .03, z, 8).ball(lit(0xffb040, 2.6), .016, x, y + .185, z, [1, 1.9, 1], 8); }; cup(0, 1.2, 0);
  for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .6, x = Math.cos(a) * .2, z = Math.sin(a) * .2; W.pipe(m, [[0, .98, 0], [x * .6, .94, z * .6], [x, 1.02, z], [x, 1.1, z]], .012, 6); cup(x, 1.1, z); } W.done(); return { w: .46, d: .46, light: [0, 1.4, .1, 2, 4, 0xffd08a] };
}
/** A high-backed seat of state on a step. */
function throne(g) {
  const W = forge(g), m = wood(0x5a3820), red = paint(0x8a2228, 0, .9); W.box(paint(0x8a8478, 0, .9), .94, .1, .84, 0, 0, .02).box(m, .62, .36, .5, 0, .1).box(red, .54, .07, .46, 0, .46, .02, 0, .03).box(m, .64, 1.1, .08, 0, .46, -.23).box(red, .46, .72, .03, 0, .6, -.18, 0, .012); frameOf(W, gold(), .54, .8, .56, -.17, .035);
  for (const s of [-1, 1]) { W.box(m, .08, .3, .46, s * .31, .46, 0).box(gold(), .09, .03, .5, s * .31, .76, .01).ball(gold(), .05, s * .31, .8, .24).ball(gold(), .055, s * .29, 1.62, -.23); } W.cone(gold(), .1, .22, 0, 1.56, -.23, 4).ball(gold(), .035, 0, 1.8, -.23); W.done(); return { w: .9, d: .84 };
}
/** A bed with four posts and a tester, its curtains tied back. */
function fourPoster(g, r) {
  const W = forge(g), m = wood(0x5a3820), cloth = paint(pick(r, [0x6a2430, 0x2e4058, 0x3c5038]), 0, 1), linen = paint(0xe8e2d4, 0, 1); W.box(m, .8, .2, .92, 0, .16).box(linen, .76, .12, .88, 0, .34, 0, 0, .04).box(cloth, .79, .1, .6, 0, .385, .15, 0, .03).box(m, .8, .8, .04, 0, .2, -.45); for (const s of [-1, 1]) W.box(linen, .32, .09, .17, s * .18, .45, -.32, [.25, 0, 0], .04);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { W.turn(m, [[.035, 0], [.035, .4], [.022, .5], [.03, .9], [.018, 1.4], [.03, 1.5], [0, 1.5]], a * .4, 0, b * .45, 8); W.loft(cloth, [[a * .39, .4, b * .41, .035, .05], [a * .39, .85, b * .43, .022, .03], [a * .37, 1.48, b * .38, .05, .09]], { up: true, seg: 9 }); }
  W.box(m, .9, .05, 1, 0, 1.5).box(cloth, .88, .13, .98, 0, 1.38, 0, 0, .01).box(paint(0xb8923e, .2, .7), .89, .015, .99, 0, 1.38, 0, 0, .002); W.done(); return { w: .9, d: .98 };
}
/** A piece as houses of the 20th century have it, whatever the setting's own is. */
const modern = (type, w, d, s) => (g, r) => { const p = furniturePiece('modern', type, w, d, { night: true, forms: false }, r); if (!p) return null; p.scale.multiplyScalar(s); g.add(p); return { w: w * s, d: d * s }; };

/** [the words, the model], ahead of the plainer things in prop-words.js. */
export const HOME = [
  [/\b(?:dust ?sheets?|sheeted|sheet-covered|covered furniture)\b|\bunder (?:a |white )?(?:dust )?sheets?\b/, sheeted],
  [/\b(?:portraits?|paintings?|picture|landscape|seascape|likeness)\b/, picture],
  [/\b(?:mirror|looking[- ]glass)\b/, mirror],
  [/\b(?:clock|longcase)\b/, tallClock],
  [/\b(?:suit|stand) of armou?r\b|\barmou?r stand\b/, armour],
  [/\bglobe\b/, globe],
  [/\b(?:rug|carpet)\b/, rug],
  [/\b(?:gramophone|phonograph|record player)\b/, gramophone],
  [/\b(?:potted|house) ?(?:plant|palm|fern)\b|\baspidistra\b|\bfern\b/, plant],
  [/\bwindow\b/, windowed],
  [/\b(?:black|chalk)board\b/, blackboard],
  [/\bpiano\b|\bharpsichord\b/, modern('piano', 2, 1, .62)],
  [/\btelescope\b/, piece('telescope', 1, 1, .8)],
  [/\blockers?\b/, piece('lockers', 1.6, .8, .6)],
  [/\bwardrobe\b|\bcloset\b|\barmoire\b|\b(?:china|curio|medicine|liquor|display|linen) cabinet\b|\bcupboard\b/, wardrobe],
  [/\b(?:fridge|refrigerator)\b/, modern('cupboard', 1, .8, .9)],
  [/\b(?:television|tv)\b/, modern('sideboard', 1.6, .8, .6)],
  [/\bkitchen (?:counter|unit|sink)\b|\bsink\b/, modern('dresser', 1.6, .8, .6)],
  [/\bdresser\b|\bchest of drawers\b/, (g, r) => drawers(g, r)],
  [/\bsideboard\b/, (g, r) => drawers(g, r, true)],
  [/\bwash ?stand\b/, piece('washstand', 1, .8, .85)],
  [/\bbath ?tub\b|\bbath\b/, bathtub],
  [/\bcradle\b|\bcrib\b/, piece('cradle', 1, 1, .8)],
  [/\bfour[- ]poster\b|\bcanopy bed\b/, fourPoster],
  [/\b(?:book ?shel(?:f|ves)|book ?case)\b/, piece('shelf', 1, .8, .9)],
  [/\b(?:writing |school |front )?desks?\b(?<!reading desk)/, piece('desk', 1, 1, .85)],
  [/\bstove\b|\bkitchen range\b|\boven\b/, piece('oven', 1.4, 1.4, .62, FIRELIT)],
  [/\bfireplace\b|\bhearth\b|\bmantel(?:piece)?\b/, piece('fireplace', 1.6, .8, .62, FIRELIT)],
  [/\bcandelabr(?:a|um)\b|\bcandle ?stand\b|\bcandlestick\b/, candelabrum],
  [/\bloom\b/, piece('loom', 1.4, 1.4, .62)],
  [/\banvil\b/, piece('anvil', 1, 1, .85)],
  [/\bstocks\b|\bpillory\b/, piece('stocks', 1.6, .8, .6)],
  [/\bthrone\b/, throne],
  [/\bstool\b/, piece('stool', .8, .8, .85)],
];
/** Plain seats and beds, after the padded ones. */
export const HOME_PLAIN = [[/\bchairs?\b/, piece('chair', .8, .8, .85)]];
