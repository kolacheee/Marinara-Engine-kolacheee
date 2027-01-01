// @ts-nocheck
// What stands in the planned buildings (manor, keep, temple): the setting's own household furniture (hd2d/interior3d.js)
// cut to one map cell, with doors, hearths, arms racks, strongboxes, book and scroll shelves built here, the ways
// between a building's floors, and the traps the party has found. Same frame as props.js: origin on the floor at the
// middle of the cell, front facing +z, returning { w, d, walk?, light?, chest?, hole?, span? }.
import * as THREE from 'three';
import { plain, M, flame } from '../hd2d/models.js';
import { furniturePiece } from '../hd2d/interior3d.js';
import { kitModels } from '../hd2d/kits.js';
import { forge, paint, lit } from './forge.js';
import { rubbleOf } from './props-fine.js';

const PI = Math.PI;
const wood = (k = 0x8a6440) => M('wood', { color: k, rough: .8 }), iron = () => paint(0x3c3a40, .5, .5), brass = () => paint(0xc09848, .5, .4), black = () => paint(0x18181c, .2, .6);
const S = (look) => look.house || { kind: 'manor', kit: null };
/** What a setting's joinery is made of: frame, leaf, trim, metal, its own light. */
const STUFF = {
  medieval: () => ({ frame: wood(0x7a5638), leaf: wood(0x9c7650), trim: iron(), shelf: wood(0x906640), glow: 0xffb060 }),
  modern: () => ({ frame: paint(0xdedacf, 0, .5), leaf: wood(0x9c7048), trim: paint(0xb8bcc0, .6, .35), shelf: wood(0x8e6440), glow: 0xfff0d0 }),
  cyber: () => ({ frame: paint(0x2c3040, .4, .45), leaf: paint(0x4e556c, .5, .4), trim: paint(0x8a92a8, .6, .35), shelf: paint(0x383d50, .4, .5), glow: 0xff40b8 }),
  space: () => ({ frame: paint(0x7a858f, .5, .4), leaf: paint(0xc8d0d8, .3, .45), trim: paint(0x5a646e, .6, .4), shelf: paint(0xa8b2bc, .4, .45), glow: 0x70d0ff }),
  scrap: () => ({ frame: paint(0x5a4c3c, .1, .9), leaf: paint(0x7a6a58, .4, .75), trim: paint(0x8a5636, .35, .8), shelf: wood(0x72583e), glow: 0xffa850 }),
  eastern: () => ({ frame: paint(0x5a3024, 0, .6), leaf: paint(0x8c3428, 0, .5), trim: brass(), shelf: paint(0x5e3828, 0, .55), glow: 0xffb060 }),
};
const stuff = (h) => STUFF[h.kit || 'medieval']();

/** A door filling an opening one cell wide: `out` lets daylight in round it, `locked` bars it. */
export function houseDoor(g, h, { out = false, locked = false, ajar = false } = {}) {
  const W = forge(g), q = stuff(h), k = h.kit || 'medieval', H = 1.86, keep = h.kind === 'keep', temple = h.kind === 'temple', stone = M('stone_smooth', { color: temple ? new THREE.Color(1.45, 1.55, 1.45) : new THREE.Color(.9, 1.25, 1.6), rough: .9 });
  const jamb = k === 'medieval' && (keep || temple) ? stone : q.frame;
  for (const s of [-1, 1]) { W.box(jamb, .12, H + .04, .26, s * .44); if (jamb === stone) W.box(stone, .17, .14, .32, s * .44).box(stone, .16, .09, .3, s * .44, H - .16); }
  W.box(jamb, 1, .16, .28, 0, H).box(jamb, .9, .03, .22, 0, 0);
  if (temple && k === 'medieval') { W.box(stone, .3, .1, .3, 0, H + .16).ring(paint(0xc09848, .4, .5), .07, .014, 0, H + .21, .16, [0, 0, 0], 12); }
  const leaf = (w, x0, dir) => {   // hung at x0, reaching dir * w
    const X = (u) => x0 + dir * u, c = X(w / 2);
    if (k === 'medieval' && keep || k === 'scrap') { const n = 4; for (let i = 0; i < n; i++) W.box(k === 'scrap' ? (i % 2 ? q.leaf : q.trim) : i % 2 ? q.leaf : wood(0x76563a), w / n - .008, H - .06 - (k === 'scrap' ? (i * 37 % 5) * .02 : 0), .06, X((i + .5) * w / n), .03, 0); for (const y of [.35, 1.35]) { W.box(q.trim, w * .92, .07, .025, c, y, .04); for (let i = 0; i < 4; i++) W.ball(q.trim, .018, X((i + .5) * w / 4), y + .035, .055, undefined, 6); } }
    else if (k === 'cyber' || k === 'space') { W.box(q.leaf, w, H - .04, .08, c, .02, 0); W.box(q.trim, w * .8, .5, .02, c, .18, .045).box(q.trim, w * .8, .5, .02, c, .82, .045); for (let i = 0; i < 3; i++) W.box(q.frame, w * .7, .03, .02, c, .3 + i * .12, .058); if (k === 'space') W.box(lit(0x9ad8f0, .7), w * .4, .24, .02, c, 1.42, .045); else W.box(lit(0x50e0f0, .9), w * .7, .02, .02, c, 1.5, .046); }
    else if (k === 'eastern') { W.box(q.leaf, w, H - .04, .05, c, .02, 0); W.box(paint(0xe8dcc0, 0, .9), w * .78, .92, .012, c, .8, .028); for (let i = 0; i <= 4; i++) W.box(q.leaf, .018, .92, .02, X(w * .11 + i * w * .195), .8, .036); for (let i = 0; i <= 5; i++) W.box(q.leaf, w * .78, .018, .02, c, .8 + i * .18, .036); W.box(q.frame, w * .74, .5, .014, c, .16, .028).ring(q.trim, .045, .01, X(w - .1), .74, .05, [0, 0, 0], 12).ball(q.trim, .02, X(w - .1), .78, .045, undefined, 6); }
    else { W.box(q.leaf, w, H - .04, .06, c, .02, 0); const inset = wood(k === 'modern' ? 0x865c38 : 0x6a4a2e); for (const [y, hh] of [[.16, .5], [.82, .78]]) { W.box(inset, w * .72, hh, .014, c, y, .028); W.box(q.leaf, w * .56, hh - .14, .024, c, y + .07, .03); } if (k === 'modern' && out) W.box(lit(0xcfe4f0, .5), w * .56, .3, .012, c, 1.24, .045); W.ball(brass(), .03, X(w - .09), .82, .06, undefined, 8); }
  };
  const two = temple || k === 'eastern' || k === 'cyber';
  const hang = () => { if (two) { leaf(.375, -.38, 1); leaf(.375, .38, -1); } else leaf(.75, -.38, 1); };
  if (ajar) { if (k === 'cyber' || k === 'space') { W.box(q.leaf, .1, H - .04, .08, -.33, .02).box(q.leaf, .1, H - .04, .08, .33, .02); W.box(lit(q.glow, 1.1), .7, .025, .02, 0, H - .03, .1); } else if (two) { W.at(-.38, 0, .06, [0, -1.4, 0], () => leaf(.36, 0, 1)); W.at(.38, 0, .06, [0, 1.4, 0], () => leaf(.36, 0, -1)); } else W.at(-.38, 0, .06, [0, -1.35, 0], () => leaf(.72, 0, 1)); }
  else hang();
  if (locked) {
    if (k === 'cyber' || k === 'space') { W.box(black(), .14, .2, .04, .44, .95, .14).box(lit(0xff3020, 1.6), .09, .05, .02, .44, 1.07, .165); for (let i = 0; i < 4; i++) W.box(q.trim, .03, .025, .02, .42 + (i % 2) * .045, .98 + (i >> 1) * .04, .165); W.box(lit(0xff3020, 1.2), .5, .025, .02, 0, H + .06, .145); }
    else if (k === 'modern') { W.box(q.trim, .07, .16, .03, .29, .74, .045).box(paint(0xc8a030, .4, .4), .16, .13, .05, .12, 1.0, .06).ring(q.trim, .05, .014, .12, 1.14, .06, [0, 0, 0], 12, PI).box(q.trim, .5, .05, .03, .1, 1.17, .045); }
    else { W.beam(q.frame, [-.46, .98, .1], [.46, .98, .1], .09, .07); for (const s of [-1, 1]) W.box(q.trim, .05, .16, .13, s * .3, .94, .06); W.box(q.trim, .15, .14, .05, 0, .72, .1).ring(q.trim, .05, .014, 0, .87, .1, [0, 0, 0], 12, PI).box(black(), .02, .05, .01, 0, .77, .127); }
  }
  if (out) {
    if (k === 'modern' || k === 'space' || k === 'cyber') W.box(lit(k === 'cyber' ? 0x50f0a0 : 0x40c060, 1.3), .34, .1, .03, 0, H + .03, .15);
    W.box(k === 'eastern' ? paint(0x6a7a4a, 0, 1) : k === 'space' || k === 'cyber' ? q.trim : paint(0x8a6a48, 0, 1), .62, .015, .34, 0, 0, .34);   // a mat
  }
  W.done();
}
/** The slip of daylight a way out lets fall on the floor: brightest at the sill, gone within a pace. */
let sill = null;
function daylight(g) {
  if (!sill) { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), d = x.createImageData(32, 32); for (let y = 0; y < 32; y++) for (let X = 0; X < 32; X++) { const u = Math.abs(X - 15.5) / 16, v = y / 31, a = Math.max(0, 1 - v) ** 1.5 * Math.max(0, 1 - (u / (.55 + v * .45)) ** 3); d.data.set([255, 255, 255, a * 255], (y * 32 + X) * 4); } x.putImageData(d, 0, 0); sill = new THREE.CanvasTexture(c); sill.colorSpace = THREE.SRGBColorSpace; }
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: sill, color: 0xcfe0ff, transparent: true, opacity: .4, depthWrite: false, blending: THREE.AdditiveBlending })); pool.rotation.x = -PI / 2; pool.position.set(0, .03, .16); pool.castShadow = false; g.add(pool);
}

const BOOKS = [0x7a3028, 0x2e4a6a, 0x4a5a34, 0x8a6a30, 0x5a3a56, 0x3a3a44];
/** Shelves against a wall: rows of books, or scrolls in pigeonholes, or data cores. */
function shelves(g, r, h, scrolls) {
  const W = forge(g), q = stuff(h), k = h.kit || 'medieval', w = .92, d = .32, H = 1.62;
  for (const s of [-1, 1]) W.box(q.shelf, .05, H, d, s * (w / 2 - .025)); W.box(q.shelf, w + .05, .05, d + .04, 0, H).box(q.shelf, w, .07, d, 0, 0).box(paint(0x241a14, 0, .95), w - .08, H - .06, .02, 0, .05, -d / 2 + .012);
  const rows = scrolls ? 5 : 4, sh = (H - .1) / rows, tech = k === 'cyber' || k === 'space';
  for (let i = 0; i < rows; i++) { const y = .07 + i * sh; if (i) W.box(q.shelf, w - .08, .035, d - .03, 0, y - .035, 0);
    if (tech) { for (let j = 0; j < 6; j++) { if (r() < .16) continue; const x = -w / 2 + .1 + j * .143; W.box(paint(j % 2 ? 0x2a3040 : 0x6a7484, .3, .5), .11, sh - .11, .22, x, y, 0); W.box(lit([q.glow, 0x60f0b0, 0xffb040][(i + j) % 3], 1), .05, .018, .012, x, y + sh - .2, .115); } continue; }
    if (scrolls) { for (let j = 1; j < 5; j++) W.box(q.shelf, .02, sh - .03, d - .05, -w / 2 + .03 + j * .172, y, 0); for (let j = 0; j < 5; j++) for (let s = 0; s < 3; s++) { if (r() < .24) continue; const x = -w / 2 + .085 + j * .172 + (s - 1) * .046, yy = y + .03 + (s === 1 ? .045 : 0); W.rod(paint(s === 1 ? 0xd8c8a0 : 0xe4d8b8, 0, .95), [x, yy, -.1], [x, yy, .13 + r() * .03], .026, 7); if (r() < .4) W.rod(paint(0x8a3028, 0, .8), [x, yy, .07], [x, yy, .09], .0275, 7); } continue; }
    let x = -w / 2 + .055; while (x < w / 2 - .09) { if (r() < .1) { x += .05 + r() * .08; continue; } const t = .028 + r() * .03, bh = sh * (.56 + r() * .24), lean = r() < .08 ? .22 : 0; W.box(paint(BOOKS[Math.floor(r() * 6)], 0, .85), t, bh, .2 + r() * .03, x + t / 2, y, .02, [0, 0, lean], .004); if (t > .042) W.box(brass(), t * .7, .012, .006, x + t / 2, y + bh * .7, .136); x += t + .004 + lean * .12; } }
  if (!tech && r() < .7) { W.box(paint(BOOKS[1], 0, .85), .2, .035, .15, -.18, H + .05).box(paint(BOOKS[0], 0, .85), .18, .03, .14, -.17, H + .085, 0, [0, .3, 0]); }
  W.done(); return { w, d };
}
/** The fire a room gathers round, set in its chimney breast. */
function hearth(g, r, h) {
  const W = forge(g), k = h.kit || 'medieval', q = stuff(h), w = 1.02, d = .5;
  if (k === 'cyber' || k === 'space') {   // a slab with a strip of gas flame behind glass
    W.box(q.frame, w, 1.5, .3, 0, 0, -.08).box(q.trim, w * .92, .06, .4, 0, .3, 0).box(black(), w * .78, .42, .04, 0, .42, .06).box(q.trim, w * .84, .03, .05, 0, .84, .07); for (let i = 0; i < 9; i++) W.cone(lit(i % 2 ? 0xff9030 : 0xffd070, 1.6), .035, .14 + r() * .16, -.32 + i * .08, .44, .085, 5); W.box(lit(q.glow, 1), w * .6, .02, .02, 0, 1.12, .075).done();
    return { w, d: .46, light: [0, .7, .45, 2.4, 4.5, 0xffa050] };
  }
  if (k === 'scrap') { const ru = paint(0x6e4a34, .4, .75), dk = paint(0x3a332e, .4, .7); W.cyl(ru, .27, .27, .62, 0, .14, 0, 14).cyl(dk, .285, .285, .04, 0, .74, 0, 14).cyl(dk, .285, .285, .03, 0, .3, 0, 14).box(black(), .26, .2, .06, 0, .36, .25).box(h.derelict ? paint(0x2a2420, 0, 1) : lit(0xff7a20, 1.6), .2, .1, .03, 0, .37, .275);   /* (a derelict place's stove is cold: round-13 to 17 panels, lit barrels in empty buildings) */ for (const [x, z] of [[-.17, .15], [.17, .15], [0, -.2]]) W.box(dk, .05, .15, .05, x, 0, z); W.cyl(dk, .07, .07, 1.3, 0, .78, -.08, 9).cyl(ru, .085, .085, .06, 0, 1.3, -.08, 9).box(paint(0x7a7268, 0, .95), .95, .05, .62, 0, 0); for (let i = 0; i < 4; i++) W.rod(wood(0x6a4a30), [.34, .08 + (i >> 1) * .07, -.16 + (i % 2) * .08], [.44, .08 + (i >> 1) * .07, .2 + (i % 2) * .05], .035, 6); W.done(); if (!h.derelict) { const f = new THREE.Group(); g.add(f); flame(f, 0, .36, .29, .5); } return { w: .8, d: .6, ...(h.derelict ? { cold: true } : {}) }; }
  const st = k === 'eastern' ? M('m/pave', { color: 0x9a9a94, rough: .95 }) : k === 'modern' ? paint(0xe6e0d4, 0, .55) : M('stone_block', { color: h.kind === 'keep' ? 0xb0a898 : 0xb8a890, rough: .95 }), brick = M('brick_a', { color: 0xa08070, rough: .95 }), soot = paint(0x17120f, 0, 1);
  W.box(st, .2, 1.02, d, -.41).box(st, .2, 1.02, d, .41).box(st, w, .22, d, 0, 1.0).box(soot, .64, 1.0, .04, 0, 0, -d / 2 + .04).box(brick, .62, .05, d + .16, 0, 0, .08);
  if (k === 'medieval') { W.box(wood(0x5e4029), w + .14, .1, d + .12, 0, 1.2, .03); W.loft(st, [[0, 1.3, -.06, w * .47, .17], [0, 2.28, -.13, w * .3, .1]], { up: true, seg: 4, sq: .01 }); for (const s of [-1, 1]) W.turn(brass(), [[.05, 0], [.018, .025], [.018, .1], [.03, .12]], s * .4, 1.3, .1, 8); }
  else if (k === 'eastern') { W.box(paint(0x5a3024, 0, .6), w + .12, .07, d + .1, 0, 1.2, .02).turn(paint(0x7a9a8c, 0, .35), [[.0, 0], [.05, 0], [.09, .08], [.06, .17], [.035, .2], [.045, .22]], .3, 1.27, .02, 12); }
  else { W.box(paint(0xf0ebdf, 0, .5), w + .14, .06, d + .1, 0, 1.2, .02).box(wood(0x7a5636), .5, .56, .04, 0, 1.36, -.2).box(paint(0x9ab4bc, .3, .2), .42, .48, .02, 0, 1.4, -.175).box(brass(), .16, .15, .07, 0, 1.26, .05); for (const s of [-1, 1]) W.cyl(paint(0xe8e2d2, 0, .7), .018, .018, .14, s * .38, 1.26, .08, 7); }
  for (const s of [-1, 1]) W.rod(iron(), [s * .16, .06, -.12], [s * .16, .1, .18], .014).rod(iron(), [s * .16, .05, .18], [s * .16, .24, .18], .016, 6, .01);
  for (const [x, y, z, a] of [[0, .13, .05, .1], [.02, .13, -.06, -.12], [-.01, .2, 0, .25]]) W.at(x, y, z, [0, a, 0], () => W.rod(wood(0x4a3222), [-.23, 0, 0], [.23, 0, 0], .045, 7));
  W.box(lit(0xff6a18, 1.3), .34, .03, .2, 0, .06, 0).done(); const f = new THREE.Group(); g.add(f); flame(f, -.09, .16, .06, .9); flame(f, .08, .18, 0, 1.15);
  return { w, d };
}
/** Arms on a rack: blades and spears, or a locker of guns, by the setting. */
function arms(g, r, h) {
  const W = forge(g), k = h.kit || 'medieval', q = stuff(h), steel = paint(0xb4b8c0, .55, .35), w = .94;
  if (k === 'medieval' || k === 'eastern') {
    for (const s of [-1, 1]) { W.box(q.frame, .07, 1.3, .07, s * (w / 2 - .035), 0, -.08).box(q.frame, .08, .07, .4, s * (w / 2 - .035), 0, 0); } W.box(q.frame, w, .06, .06, 0, 1.08, -.04).box(q.frame, w, .06, .16, 0, .16, 0).box(q.frame, w, .06, .06, 0, .62, -.04);
    const haft = wood(0x7a5a3a); for (let i = 0; i < 5; i++) { const x = -.34 + i * .17, a = .04, kind = (i + (r() * 2 | 0)) % 3;
      if (kind === 0) { W.rod(haft, [x, .2, .06], [x, 1.55, -.02], .018, 6).cone(steel, .045, .24, x, 1.53, -.02, 4); if (k === 'eastern') W.cone(paint(0xb8382c, 0, .9), .05, .12, x, 1.42, -.02, 8); }
      else if (kind === 1) { if (k === 'eastern') { W.pipe(steel, [[x, .3, .06], [x + .02, .65, .04], [x + .07, 1.0, .02]], .018, 4).rod(haft, [x + .07, 1.0, .02], [x + .08, 1.22, .01], .018, 6).cyl(q.trim, .05, .05, .02, x + .07, .99, .02, 10); } else { W.box(steel, .055, .74, .014, x, .22, .04, [a * -1.2, 0, 0], .004).box(q.trim, .2, .03, .03, x, .97, .005).rod(paint(0x4a2e20, 0, .8), [x, .99, .003], [x, 1.16, -.004], .018, 6).ball(q.trim, .028, x, 1.18, -.005, undefined, 7); } }
      else { W.rod(haft, [x, .2, .06], [x, 1.3, -.01], .02, 6).box(steel, .2, .18, .02, x + .07, 1.12, 0, [0, 0, .1], .006); } }
    W.at(0, .4, .1, [-.12, 0, 0], () => { W.cyl(paint(k === 'eastern' ? 0x8c3428 : 0x3a5070, 0, .7), .21, .21, .03, 0, -.02, 0, 16, [PI / 2, 0, 0]).ring(q.trim, .21, .016, 0, 0, .01, [0, 0, 0], 18).ball(q.trim, .055, 0, 0, .02, [1, 1, .6], 8); });
    W.done(); return { w, d: .42 };
  }
  // a gun locker with its door open: long arms stood in a row, magazines below
  W.box(q.trim, w, 1.5, .05, 0, .04, -.18).box(q.frame, .05, 1.54, .38, -w / 2 + .025).box(q.frame, .05, 1.54, .38, w / 2 - .025).box(q.frame, w, .05, .4, 0, 1.54).box(q.frame, w, .06, .4, 0, 0).box(q.frame, w - .08, .035, .32, 0, .42, 0).box(black(), w - .1, .05, .05, 0, 1.0, -.1);
  const dark = paint(0x23252b, .4, .5), stock = k === 'space' ? paint(0xd0d6dc, .2, .5) : k === 'cyber' ? paint(0x3a4058, .3, .5) : wood(0x7a5232);
  for (let i = 0; i < 4; i++) { const x = -.31 + i * .205; W.rod(dark, [x, .8, .02], [x, 1.38, -.08], .014, 6).box(dark, .035, .28, .08, x, .7, .02, [-.17, 0, 0]).box(stock, .036, .26, .09, x, .46, .06, [-.12, 0, 0]).box(dark, .024, .16, .06, x, .7, .1, [.25, 0, 0]); if (k === 'cyber' || k === 'space') W.box(lit(q.glow, 1.2), .038, .02, .05, x, .92, .02); else if (i % 2) W.rod(dark, [x, 1.0, .0], [x, 1.0, .1], .018, 6); }
  for (let i = 0; i < 5; i++) W.box(i % 2 ? dark : paint(0x5a6242, .1, .7), .13, .12 + (i % 3) * .05, .2, -.34 + i * .165, .06, 0); W.box(paint(0xc8a030, 0, .6), .3, .1, .012, 0, 1.55, .2).done(); return { w, d: .42 };
}
/** A strongbox (a safe where there are safes), or a temple's offering chest with its slot. */
function strongbox(g, r, h, offering) {
  const W = forge(g), k = h.kit || 'medieval', q = stuff(h), gold = brass();
  if (offering) { const m = k === 'medieval' ? wood(0x6e4a2e) : k === 'eastern' ? paint(0x8c3428, 0, .5) : q.leaf; W.box(q.frame, .74, .09, .5).box(m, .68, .44, .44, 0, .09); for (const s of [-1, 1]) { W.box(gold, .04, .46, .46, s * .26, .085); } W.box(gold, .7, .03, .46, 0, .5).box(m, .68, .05, .44, 0, .52).box(black(), .3, .012, .05, 0, .565, .02).box(gold, .36, .008, .1, 0, .562, .02); for (let i = 0; i < 6; i++) W.cyl(gold, .024, .024, .008, -.2 + r() * .4, .571 + (i % 2) * .008, .12 + r() * .06, 9); W.box(gold, .1, .13, .02, 0, .28, .225).box(black(), .02, .045, .01, 0, .32, .238); if (k === 'cyber' || k === 'space') W.box(lit(q.glow, 1.2), .3, .02, .02, 0, .2, .225); W.done(); return { w: .76, d: .52, chest: true }; }
  if (k === 'medieval' || k === 'eastern') { const m = k === 'eastern' ? paint(0x5e3828, 0, .55) : wood(0x5e4530); W.box(m, .72, .42, .46, 0, .05).box(m, .74, .1, .48, 0, .47); for (const x of [-.27, 0, .27]) W.box(q.trim, .06, .54, .49, x, .045).box(q.trim, .06, .02, .5, x, .57); for (const y of [.09, .37]) W.box(q.trim, .75, .05, .485, 0, y); for (const x of [-.27, 0, .27]) for (const y of [.11, .39]) W.ball(gold, .017, x, y + .005, .248, undefined, 6); W.box(gold, .16, .15, .04, 0, .3, .24).box(black(), .02, .05, .01, 0, .34, .262); for (const s of [-1, 1]) W.ring(q.trim, .06, .013, s * .385, .3, 0, [0, PI / 2, 0], 10); W.done(); return { w: .78, d: .52, chest: true }; }
  const body = k === 'space' ? paint(0xa8b2bc, .4, .45) : k === 'scrap' ? paint(0x5a5e50, .3, .8) : paint(0x3e4a44, .4, .5); W.box(body, .66, .74, .54, 0, .05, 0, undefined, .03).box(q.trim, .54, .6, .03, 0, .12, .265).box(body, .5, .56, .03, 0, .14, .28); for (const y of [.24, .54]) W.cyl(q.trim, .025, .025, .12, -.27, y, .29, 8); W.cyl(q.trim, .07, .07, .04, .1, .46, .31, 14, [PI / 2, 0, 0]); for (let i = 0; i < 3; i++) { const a = i * PI * 2 / 3 + .4; W.rod(q.trim, [-.06, .34, .33], [-.06 + Math.cos(a) * .1, .34 + Math.sin(a) * .1, .33], .012); } if (k !== 'scrap' && k !== 'modern') W.box(lit(0xff4030, 1.2), .1, .03, .01, .1, .62, .297); for (const x of [-.24, .24]) W.box(q.trim, .1, .05, .1, x, 0, .18); W.done(); return { w: .68, d: .58, chest: true };
}
/** Fallen plaster, laths and beams (a manor), or masonry in the walls' own stone. */
function rubble(g, r, c, h) {
  const W = forge(g), k = h.kit || 'medieval', stone = k === 'medieval' || k === 'eastern' || k === 'scrap' || k === 'modern';
  const m = h.kind === 'manor' || !stone ? paint({ medieval: 0xc4b48e, modern: 0xc4c0b4, cyber: 0x4a5066, space: 0xb4bcc4, scrap: 0x94866c, eastern: 0xd0c8b4 }[k], 0, .95) : M(h.kind === 'temple' ? 'ashlar' : 'stone_block', { color: h.kind === 'temple' ? 0xd8c8a4 : 0xa49c90, rough: .95 }), m2 = k === 'cyber' || k === 'space' ? stuff(h).trim : h.kind === 'manor' ? M('brick_a', { color: 0xb08a78, rough: .95 }) : m;
  rubbleOf(W, m, r, m2); const q = stuff(h); W.beam(q.frame, [-.36, .06, .2], [.32, .3, -.14], .08).beam(q.frame, [.1, .05, -.3], [.36, .08, .28], .06).done(); return { w: .85, d: .8, walk: true };
}
/** A house's own furniture, cut to the cell by one scale so nothing looks squashed. */
const piece = (type, w, d, s, o) => (g, r, c) => { const h = S(c.look), p = furniturePiece(h.kit, Array.isArray(type) ? type[h.kit || 'medieval'] || type[0] || type.any : typeof type === 'object' ? type[h.kit || 'medieval'] || type.any : type, w, d, o, r); if (!p) return null; p.scale.multiplyScalar(s); g.add(p);
  const fire = p.userData.fire; return { w: w * s, d: d * s, ...(fire ? { light: [0, .9, .1, 2.4, 5, 0xffa860] } : {}) }; };
const table = (big) => (g, r, c) => { const h = S(c.look), p = furniturePiece(h.kit, 'table', big ? 1.35 : 1.3, 1.05, { forms: false, p: big ? { plain: 1 } : {} }, r); p.scale.multiplyScalar(.8); g.add(p);
  for (const s of [-1, 1]) { const st = furniturePiece(h.kit, big ? 'form' : 'chair', big ? 1.1 : .8, big ? .8 : .8, {}, r); if (!st) continue; st.scale.multiplyScalar(.8); st.position.set(big ? 0 : s * .2, 0, s * .4); st.rotation.y = s > 0 ? PI : 0; g.add(st); }
  return { w: .98, d: .8 }; };
const altar = (g, r, c) => { const h = S(c.look), p = furniturePiece(h.kit, 'altar', 1.3, .8, { night: true }, r); p.scale.multiplyScalar(.8); g.add(p); return { w: .95, d: .62, light: [0, 1.3, .4, 1.8, 3.5, c.look.lamp] }; };
const brazier = (g, r, c) => { const h = S(c.look), p = furniturePiece(h.kit, 'brazier', 1, 1, {}, r); p.scale.multiplyScalar(.85); g.add(p); return { w: .55, d: .55, light: [0, 1.05, 0, 2.8, 5.5, h.kit === 'cyber' ? 0xff80d0 : h.kit === 'space' ? 0xe0f0ff : 0xffa860] }; };
const outDoor = (g, r, c) => { const h = S(c.look), q = new THREE.Group(); q.position.z = -.4; g.add(q); g.userData.cut = q; houseDoor(q, h, { out: true }); daylight(g); return { w: .9, d: .2, walk: true, wall: true, light: [0, 1.3, .2, 1, 3.5, 0xcfdcff] }; };
const lockDoor = (g, r, c) => { houseDoor(g, S(c.look), { locked: true }); return { w: 1, d: .3, span: true }; };
const Rub = (g, r, c) => rubble(g, r, c, S(c.look));
const by = (fn, ...a) => (g, r, c) => fn(g, r, S(c.look), ...a);
/** Slots as the plans number them: 0-4 furniture, 5 the door out, 6 a locked door, 7 rubble. */
export const HOUSE_PROPS = {
  building_manor: [table(false), piece('bed', 1, 2, .62), by(shelves, false), by(hearth), piece('chest', 1.1, .8, .8), outDoor, lockDoor, Rub],
  building_keep: [table(true), piece({ any: 'pallet', modern: 'bunk', cyber: 'bunk', space: 'bunk' }, 1, 2, .62), by(arms), brazier, by(strongbox, false), outDoor, lockDoor, Rub],
  building_temple: [piece('pew', 1.15, .7, .85), altar, by(shelves, true), brazier, by(strongbox, true), outDoor, lockDoor, Rub],
};
for (const [set, i] of [['building_manor', 4]]) { const f = HOUSE_PROPS[set][i]; HOUSE_PROPS[set][i] = (g, r, c) => ({ ...f(g, r, c), chest: true }); }
const NEEDS = { building_manor: ['bed', 'chest', 'table', 'chair'], building_keep: ['bunk', 'table', 'form'], building_temple: ['pew'] };
/** The modelled furniture a set's rooms use in a setting. */
export const houseModels = (set, kit) => (kit ? kitModels(kit).filter((n) => (NEEDS[set] || []).some((t) => n.endsWith('_' + t))) : []);

/** A lock across a crypt's passage: a portcullis dropped in its groove, chained and padlocked. */
export function portcullis(g, look) {
  const W = forge(g), ir = paint(0x4a4248, .5, .6), rust = paint(0x6e4632, .4, .8), st = look.trimMat; for (const s of [-1, 1]) W.box(st, .1, 1.9, .26, s * .45).box(st, .16, .14, .32, s * .43); W.box(st, 1, .2, .3, 0, 1.86);
  for (let i = 0; i < 6; i++) { const x = -.35 + i * .14; W.box(ir, .035, 1.76, .035, x, .1).cone(ir, .03, .12, x, .1, 0, 4, [PI, 0, 0]); } for (let i = 0; i < 5; i++) W.box(i % 2 ? rust : ir, .8, .04, .045, 0, .3 + i * .36, 0); for (let i = 0; i < 7; i++) W.ring(rust, .035, .01, -.16 + i * .055, .84 - Math.sin(i / 6 * PI) * .09, .05, [0, i % 2 ? PI / 2 : 0, 0], 8); W.box(rust, .14, .13, .05, .06, .62, .07).box(paint(0x0c0a0c, 0, 1), .02, .05, .01, .06, .66, .098).done(); return { w: 1, d: .3, span: true };
}

/** The way to another floor of a planned building, by the plan's own kinds: the main stairs, the servants' stair, a
 *  ladder, a hidden stair behind a swung bookcase or slab, a floor fallen in. `up`: it climbs. */
export function siteLink(g, r, look, kind, up) {
  const h = S(look), W = forge(g), q = look.house ? stuff(h) : null, k = look.house ? h.kit || 'medieval' : 'crypt', step = q ? (h.kind === 'manor' && k !== 'cyber' && k !== 'space' ? wood(0x8a6440) : look.trimMat && (k === 'medieval' || k === 'eastern') ? M('stone_block', { color: 0xa8a094, rough: .95 }) : q.leaf) : look.stairMat, rail = q ? q.frame : look.trimMat, pit = !up || kind === 'hidden';
  const shaft = () => { const dark = paint(0x050506, 0, 1), side = look.wallMat; W.box(dark, 1, .02, 1, 0, -1.7); g.add(...[[0, -.49, 1, .02], [0, .49, 1, .02], [-.49, 0, .02, 1], [.49, 0, .02, 1]].map(([x, z, w, d]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.7, d), side); m.position.set(x, -.85, z); return m; })); };
  if (kind === 'hole') {
    const lath = q ? wood(0x7a5a3c) : rail;
    if (up) { rubbleOf(W, paint(0xb8aa8c, 0, .95), r, lath); W.beam(lath, [-.4, .04, .3], [.15, 1.5, -.35], .09).beam(lath, [.38, .04, .2], [.05, 1.15, -.38], .07).beam(lath, [-.1, .05, .4], [.4, .22, .05], .07).done(); g.scale.setScalar(1); beamOfLight(g); return { w: .8, d: .8, walk: true, light: [0, 1.8, 0, 2.4, 4, 0xe0d8c0] }; }
    shaft(); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, L = .12 + r() * .22, x = Math.cos(a) * .5, z = Math.sin(a) * .5, hx = Math.max(-.5, Math.min(.5, x * 1.4)), hz = Math.max(-.5, Math.min(.5, z * 1.4)); W.beam(lath, [hx, -.02, hz], [hx - Math.cos(a) * L, -.05 - r() * .14, hz - Math.sin(a) * L], .1, .035); } W.beam(rail, [-.5, -.12, -.2], [.12, -.5, .1], .09).beam(rail, [.5, -.14, .22], [.02, -.75, -.12], .08).done(); return { w: .95, d: .95, walk: true, hole: true };
  }
  if (kind === 'ladder') { const w = k === 'medieval' || k === 'crypt' ? wood(0x9a7450) : q.trim; const y0 = up ? 0 : -1.5, y1 = up ? 2.3 : .55; if (!up) { shaft(); W.box(rail, 1, .06, .07, 0, 0, -.47).box(rail, 1, .06, .07, 0, 0, .47).box(rail, .07, .06, .9, -.47).box(rail, .07, .06, .9, .47); }
    for (const s of [-1, 1]) W.rod(w, [s * .2, y0, up ? .12 : -.2], [s * .2, y1, -.34], .03, 7); for (let i = 1, n = up ? 8 : 7; i < n; i++) { const t = i / n; W.rod(w, [-.2, y0 + (y1 - y0) * t, (up ? .12 : -.2) + (-.34 - (up ? .12 : -.2)) * t], [.2, y0 + (y1 - y0) * t, (up ? .12 : -.2) + (-.34 - (up ? .12 : -.2)) * t], .022, 6); }
    if (!up) W.at(.48, .04, 0, [0, 0, -1.9], () => W.box(q ? q.leaf : step, .8, .05, .84, -.42, 0, 0)); W.done(); if (up) beamOfLight(g, -.25); return { w: .5, d: .5, walk: true, hole: !up, ...(up ? { light: [0, 2, -.1, 2.4, 4, 0xe0dcc8] } : {}) }; }
  if (kind === 'hidden') { shaft(); for (let i = 0; i < 6; i++) W.box(step, .72, .1, .17, 0, -.14 - i * .2, -.38 + i * .16); W.done(); const s = new THREE.Group(); s.position.set(-.42, 0, -.36); s.rotation.y = -1.15; g.add(s); const b = new THREE.Group(); b.position.set(.42, 0, -.12); s.add(b); if (q) shelves(b, r, h, h.kind === 'temple'); else { const V = forge(b); V.box(look.wallMat, .86, 1.5, .14).box(rail, .5, .08, .06, 0, .9, .09).done(); } return { w: .9, d: .9, walk: true, hole: true }; }
  const w = kind === 'servants' ? .56 : .86, n = 7;
  if (pit) { shaft(); for (let i = 0; i < n; i++) W.box(step, w, .08, .16, 0, -.1 - i * .2, -.42 + i * .13); for (const s of [-1, 1]) { W.box(rail, .06, .62, .06, s * .46, 0, -.45).box(rail, .06, .62, .06, s * .46, 0, .45).beam(rail, [s * .46, .62, -.47], [s * .46, .62, .47], .06, .05); for (let i = 0; i < 4; i++) W.rod(rail, [s * .46, 0, -.27 + i * .18], [s * .46, .6, -.27 + i * .18], .014, 5); } W.beam(rail, [-.48, .62, .46], [.48, .62, .46], .06, .05); for (let i = 0; i < 5; i++) W.rod(rail, [-.3 + i * .15, 0, .46], [-.3 + i * .15, .6, .46], .014, 5); W.done(); return { w: .95, d: .95, walk: true, hole: true }; }
  // climbing away into the wall behind: treads on strings, a rail, the light of the floor above
  for (let i = 0; i < n; i++) W.box(step, w, .06, .16, 0, .14 + i * .22, .42 - i * .13).box(step, w - .04, .2, .025, 0, .0 + i * .22, .49 - i * .13); for (const s of [-1, 1]) { W.beam(rail, [s * w / 2, .1, .5], [s * w / 2, 1.62, -.44], .05, .14); if (kind !== 'servants' || s > 0) { W.box(rail, .06, .75, .06, s * w / 2, 0, .48).ball(q ? q.trim : rail, .045, s * w / 2, .8, .48, undefined, 8).beam(rail, [s * w / 2, .74, .48], [s * w / 2, 2.2, -.44], .05, .05); for (let i = 1; i < 6; i++) W.rod(rail, [s * w / 2, .1 + i * .26, .48 - i * .155], [s * w / 2, .74 + i * .243, .48 - i * .155], .013, 5); } }
  W.done(); return { w, d: .95, walk: true, light: [0, 2.1, -.2, 2, 3.6, 0xf0dcb8] };
}
function beamOfLight(g, z = 0) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.3, .42, 2.4, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: .045, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.position.set(0, 1.2, z); g.add(m); }

/** A trap the party has found: the plate that fires it, chalked round, with what waits under or beside it. */
export function foundTrap(g, r) {
  const W = forge(g), st = paint(0x6a645c, .1, .9), ir = paint(0x8a8078, .5, .45), ch = paint(0xf0e8d0, 0, 1); W.box(st, .62, .03, .62, 0, .004).box(paint(0x4a443e, 0, .95), .54, .012, .54, 0, .034);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { W.cyl(paint(0x1a1614, 0, 1), .045, .045, .006, -.17 + x * .17, .046, -.17 + y * .17, 9).cone(ir, .026, .14 + r() * .05, -.17 + x * .17, .048, -.17 + y * .17, 6); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; W.box(ch, .11, .004, .022, Math.cos(a) * .44, .005, Math.sin(a) * .44, [0, -a + PI / 2, 0]); } W.done(false); return { w: .9, d: .9, walk: true };
}

/** A chest of a map made by hand: shut (a padlock on it while it is locked), or its lid thrown back and nothing in it. */
export function madeChest(g, { open = false, locked = false } = {}) {
  const W = forge(g), wd = wood(0x7a5230), dk = wood(0x5c3c24), ir = paint(0x6a6058, .55, .5), w = .74, d = .46, h = .34, t = .05;
  W.box(dk, w, .05, d, 0, 0);
  for (const s of [-1, 1]) { W.box(wd, w, h, t, 0, .03, s * (d - t) / 2).box(wd, t, h, d - t * 2, s * (w - t) / 2, .03, 0); for (const x of [-1, 1]) W.box(ir, .055, h + .02, .055, x * (w / 2 - .01), .02, s * (d / 2 - .01)); }
  for (const x of [-.2, .2]) W.box(ir, .05, h + .01, .015, x, .03, d / 2 + .004);
  // the lid is a half barrel of planks
  const lid = () => { const n = 6, r = d / 2; for (let i = 0; i < n; i++) { const a = PI * (i + .5) / n; W.box(i % 2 ? wd : dk, w, .045, PI * r / n + .012, 0, Math.sin(a) * r * .72, -Math.cos(a) * r, [a - PI / 2, 0, 0]); for (const x of [-.2, .2]) W.box(ir, .055, .05, PI * r / n + .014, x, Math.sin(a) * r * .72 + .004, -Math.cos(a) * r, [a - PI / 2, 0, 0]); } for (const s of [-1, 1]) W.box(dk, .03, r * .6, d * .8, s * (w / 2 - .02), 0, 0); };
  if (open) { W.box(paint(0x14100c, 0, 1), w - .1, .01, d - .1, 0, .06); W.at(0, h + .05, -d / 2, [-1.25, 0, 0], () => W.at(0, 0, d / 2, [0, 0, 0], lid)); }
  else { W.box(paint(0x14100c, 0, 1), w - .04, .02, d - .04, 0, h + .02); W.at(0, h + .04, 0, [0, 0, 0], lid); W.box(paint(0xb08a38, .6, .4), .11, .12, .03, 0, h - .06, d / 2 + .015); if (locked) W.box(ir, .12, .11, .05, 0, h - .17, d / 2 + .03).ring(ir, .04, .013, 0, h - .05, d / 2 + .04, [0, 0, 0], 12, PI); }
  W.done(false); return { w: .8, d: .55 };
}

/** Wall lamps of the settings that have power, and what hangs on a planned building's walls. Faces +z. */
export function houseLamp(g, kind, color, off = false) {
  const W = forge(g), glow = off ? () => paint(0x8a8678, .2, .5) : lit;   // a dead lamp: its shade or tube unlit (round-4 panel)
  if (kind === 'lamp') { W.cyl(brass(), .05, .05, .02, 0, 1.66, .01, 10, [PI / 2, 0, 0]).pipe(brass(), [[0, 1.67, .02], [0, 1.62, .1], [0, 1.7, .15]], .01).cyl(glow(0xffe8b8, 1.1), .06, .1, .15, 0, 1.7, .15, 12); }
  else if (kind === 'neon') { W.box(paint(0x1c1e28, .3, .5), .62, .12, .05, 0, 1.76, .025).box(glow(color, 1.5), .54, .04, .03, 0, 1.8, .06).box(glow(0x50e0f0, 1.2), .04, .6, .02, .4, 1.3, .02); }
  else { W.box(paint(0x9aa4ae, .4, .45), .56, .16, .04, 0, 1.76, .02).box(glow(0xe8f4ff, 1.1), .5, .1, .02, 0, 1.79, .045); }
  W.done(false);
}
export function houseWallItem(g, h, pick, r) {
  const W = forge(g), k = h.kit || 'medieval', q = stuff(h), cloth = (c) => paint(c, 0, .95);
  if (h.kind === 'manor') {
    if (k === 'cyber' || k === 'space') { W.box(q.frame, .7, .42, .04, 0, 1.24, .02).box(lit(pick < .5 ? 0x305878 : 0x5a2a5a, .8), .64, .36, .012, 0, 1.27, .045); for (let i = 0; i < 6; i++) W.box(lit(i % 2 ? q.glow : 0x60f0d0, 1.1), .06, .05 + r() * .2, .008, -.25 + i * .1, 1.31, .055); }
    else if (k === 'eastern') { W.rod(q.frame, [-.2, 1.96, .04], [.2, 1.96, .04], .018).box(paint(0xe8dfc6, 0, .95), .32, .9, .01, 0, 1.06, .03).rod(q.frame, [-.2, 1.05, .04], [.2, 1.05, .04], .022).box(paint(0x4a6a5a, 0, .9), .26, .02, .006, 0, 1.3, .038); for (let i = 0; i < 4; i++) W.cone(paint(i % 2 ? 0x5a7a70 : 0x7a948a, 0, 1), .05 + i * .008, .16 + r() * .16, -.09 + i * .06, 1.32, .036, 4, [0, 0, 0]); W.ball(paint(0xb8382c, 0, .8), .025, .08, 1.74, .036, [1, 1, .2], 8); }
    else { const w = .46 + pick * .2, ht = .5 + r() * .12, y = 1.16; W.box(k === 'scrap' ? wood(0x5e4632) : brass(), w, ht, .04, 0, y, .02).box(paint([0x4a5a6a, 0x6a5a40, 0x3e4a38][Math.floor(r() * 3)], 0, .9), w - .1, ht - .1, .012, 0, y + .05, .04).box(paint(0x6a7a4a, 0, .95), w - .1, (ht - .1) * .4, .006, 0, y + .05, .048); if (r() < .5) W.ball(paint(0xe0c090, 0, .9), .05, .05, y + ht * .62, .048, [1, 1.2, .2], 9).box(paint(0x7a3028, 0, .95), .16, .14, .008, .05, y + ht * .3, .05); else W.cone(paint(0x7a8a9a, 0, .95), .12, .16, -.08, y + ht * .42, .05, 4).ball(paint(0xf0e0a0, 0, .9), .03, .12, y + ht * .75, .05, [1, 1, .2], 8); }
  } else if (h.kind === 'keep') {
    if (k === 'eastern') { if (pick < .55) { const c = cloth(r() < .6 ? 0x8a2018 : 0x1e2a3a); W.rod(q.frame, [-.2, 2.04, .05], [.2, 2.04, .05], .016).box(c, .3, 1.3, .012, 0, 1.3, .04).box(paint(0xd8b050, .2, .6), .3, .025, .02, 0, .66, .042); for (let i = 0; i < 3; i++) W.box(paint(0xe8c860, 0, .9), .12, .12, .006, 0, 1.7 - i * .3, .048); } else { const pole = paint(0x5a3a22, 0, .8), blade = paint(0xb4b8c0, .55, .35); for (const s of [-1, 1]) W.at(0, 1.3, .06, [0, 0, s * .32], () => W.box(pole, .035, 1.7, .035, 0, 0, 0).box(blade, .07, .3, .012, .03, .95, 0).ball(paint(0xa82418, 0, .9), .05, 0, .74, 0, [1, .6, 1], 8)); } }
    else if (k === 'medieval') { if (pick < .55) { const c = cloth(r() < .5 ? 0x7a2824 : 0x2c4668); W.rod(q.trim, [-.28, 1.98, .05], [.28, 1.98, .05], .015).box(c, .46, .9, .015, 0, 1.08, .04).cone(c, .23, .2, 0, .9, .04, 4, [PI, PI / 4, 0]).box(paint(0xd0a850, .2, .6), .46, .03, .02, 0, 1.86, .042).ring(paint(0xd0a850, .2, .6), .1, .02, 0, 1.45, .05, [0, 0, 0], 14); } else { for (const s of [-1, 1]) W.at(0, 1.45, .05, [0, 0, s * .75], () => W.box(paint(0xb4b8c0, .55, .35), .045, .8, .012, 0, -.3, 0, undefined, .004).box(brass(), .18, .03, .025, 0, -.32, 0)); W.cyl(cloth(0x3a5070), .2, .2, .04, 0, 1.43, .07, 16, [PI / 2, 0, 0]).ring(iron(), .2, .02, 0, 1.45, .09, [0, 0, 0], 18).ball(iron(), .05, 0, 1.45, .1, undefined, 8); } }
    else { W.box(paint(0xb89a6a, 0, .95), .7, .46, .03, 0, 1.24, .015); for (let i = 0; i < 6; i++) W.box(paint([0xe8e4d8, 0xd8d0a8, 0xc0d0dc][i % 3], 0, .95), .13, .15, .006, -.23 + (i % 3) * .22, 1.29 + (i > 2 ? .2 : 0), .034, [0, 0, (r() - .5) * .2]); W.box(paint(0xc02820, 0, .7), .02, .02, .012, -.2, 1.42, .04); }
  } else {
    if (k === 'medieval' || k === 'modern') { W.box(paint(0x6a5a40, 0, .9), .4, 1.0, .03, 0, .95, .01).cyl(paint(0x6a5a40, 0, .9), .2, .2, .03, 0, 1.94, .01, 16, [PI / 2, 0, 0]); for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) W.box(lit([0xb04038, 0x3a62a0, 0xd0a040, 0x3a8a5a, 0x7a4a9a][(y * 2 + x + Math.floor(pick * 5)) % 5], .55), .15, .17, .012, -.085 + x * .17, 1.0 + y * .19, .03); W.box(paint(0x2a2622, .2, .7), .012, 1.0, .02, 0, .96, .036); }
    else if (k === 'eastern') { const c = cloth(0xb08a30); W.rod(q.frame, [-.24, 2.02, .06], [.24, 2.02, .06], .018).box(c, .34, 1.15, .012, 0, .85, .05); for (let i = 0; i < 4; i++) W.box(cloth(0x7a2418), .12, .12, .008, 0, 1.08 + i * .22, .06).box(c, .05, .05, .01, 0, 1.115 + i * .22, .063); }
    else { W.ring(k === 'scrap' ? paint(0x9a6a3a, .4, .7) : brass(), .24, .028, 0, 1.45, .05, [0, 0, 0], 20); for (let i = 0; i < 8; i++) { const a = i * PI / 4; W.rod(k === 'scrap' ? paint(0x8a5636, .35, .8) : lit(q.glow, .9), [Math.cos(a) * .1, 1.45 + Math.sin(a) * .1, .05], [Math.cos(a) * .34, 1.45 + Math.sin(a) * .34, .05], .016, 5); } W.ball(lit(q.glow, .9), .07, 0, 1.45, .06, [1, 1, .5], 10); }
  }
  W.done(false);
}
/** A rug for the middle of a manor's room, w x d cells. */
export function houseRug(h, w, d, pick) {
  const g = new THREE.Group(), W = forge(g), c = [[0x7a2c28, 0xc8a058, 0x2e3a5a], [0x2e4a5e, 0xc8b078, 0x7a3a2a], [0x4a5a38, 0xd0b880, 0x6a2c24]][Math.floor(pick * 3) % 3], p = (x) => paint(x, 0, 1); const [a, b, e] = h.kit === 'space' ? [0x3a5a78, 0xc0ccd4, 0x2a4058] : h.kit === 'cyber' ? [0x4a2a58, 0xb04a98, 0x2a2c48] : h.kit === 'scrap' ? [0x6a5440, 0x8a7a5a, 0x54402e] : c;
  W.box(p(a), w, .008, d, 0, .002).box(p(b), w - .16, .004, d - .16, 0, .008).box(p(e), w - .26, .004, d - .26, 0, .011).box(p(a), w - .5, .004, d - .5, 0, .0135); if (h.kit === 'eastern') { const m = Math.min(w, d) * .28; W.cyl(p(b), m, m, .004, 0, .017, 0, 24).cyl(p(e), m * .62, m * .62, .004, 0, .0195, 0, 24).cyl(p(b), m * .25, m * .25, .004, 0, .022, 0, 16); for (const sx of [-1, 1]) for (const sz of [-1, 1]) W.box(p(b), .2, .003, .2, sx * (w / 2 - .4), .017, sz * (d / 2 - .4)); }   /* a Chinese rug: a round medallion and corner spandrels, no diamond row or fringe (eastern panels: banned kit) */
  else { const n = Math.max(1, Math.round(w / .8)); for (let i = 0; i < n; i++) W.box(p(b), .26, .003, .26, (i - (n - 1) / 2) * .7, .017, 0, [0, PI / 4, 0]).box(p(e), .14, .003, .14, (i - (n - 1) / 2) * .7, .0195, 0, [0, PI / 4, 0]); for (const s of [-1, 1]) for (let i = 0; i < d / .09; i++) W.box(p(b), .06, .004, .03, s * (w / 2 + .03), .002, -d / 2 + .045 + i * .09); } W.done(false); g.traverse((o) => { if (o.isMesh) o.castShadow = false; }); return g;
}
