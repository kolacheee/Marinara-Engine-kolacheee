// @ts-nocheck
// What a place is known by, on the board of a fight (shared tactical-combat/landmarks.ts lays it): the bridge's planks and
// rails, a palisade's stakes, tents, an altar, a mill. Built for this from plain parts, in the frame of a cell: x to the
// right, z toward the camera, y up, one unit a square, and no higher than somebody can be seen behind.
import * as THREE from 'three';
import { flame, M } from '../hd2d/models.js';
import { forge, paint } from '../dungeon3d/forge.js';
import { grey } from '../dungeon3d/props-fine.js';

const PI = Math.PI;
const wood = (k = 0x8a6646) => M('wood', { color: new THREE.Color(k).lerp(new THREE.Color(0xffe8c8), .5).multiplyScalar(1.5).getHex(), rough: .9 }), stone = (k = .7) => M('stone_smooth', { color: grey(k) });
const iron = () => paint(0x3c3a40, .5, .5), cloth = (k) => paint(k, 0, 1), plaster = () => M('plaster_cream', { color: 0xe8dcc4 });

/** Planks laid across the way, a rail along each side of it. `w` runs along the way, `d` across it. */
function bridge(o, r, w, d) {
  const W = forge(o), tones = [0x9a7450, 0x87623f, 0xa67e58].map(wood), dark = wood(0x5e4630), L = w + .5, n = Math.round(L / .17);
  for (const s of [-1, 0, 1]) W.box(dark, L, .12, .14, 0, -.15, s * (d / 2 - .12));
  for (let i = 0; i < n; i++) W.box(tones[Math.floor(r(i) * 3)], L / n - .015, .035, d - .02 + (r(i + 40) - .5) * .1, -L / 2 + (i + .5) * L / n, -.018 + r(i + 80) * .012, 0, 0, .006);
  for (const s of [-1, 1]) { const z = s * (d / 2 - .04), posts = Math.max(2, Math.round(L / .8));
    for (let i = 0; i <= posts; i++) W.box(dark, .08, .5, .08, -L / 2 + .05 + i * (L - .1) / posts, 0, z);
    W.box(wood(0x7a5a3c), L, .05, .07, 0, .44, z).box(wood(0x7a5a3c), L, .035, .04, 0, .24, z); }
  W.done();
}

/** Sharpened stakes side by side, bound by a rail: `along` is whether the wall runs along x. */
function palisade(o, r, along) {
  const W = forge(o), tones = [0x8a6646, 0x755436, 0x9a7450].map(wood), n = 5;
  W.at(0, 0, 0, along ? 0 : [0, PI / 2, 0], () => {
    for (let i = 0; i < n; i++) { const x = -.5 + (i + .5) / n, h = .84 + r(i) * .14, z = (r(i + 9) - .5) * .05, m = tones[Math.floor(r(i + 20) * 3)];
      W.cyl(m, .092, .1, h, x, 0, z, 7).cone(wood(0xc0a078), .092, .16, x, h, z, 7); }
    W.box(wood(0x5e4630), 1.02, .06, .05, 0, .56, .11).box(wood(0x5e4630), 1.02, .06, .05, 0, .22, .11);
  });
  W.done();
}

/** The posts of an open gate, one at each end of the gap. */
function gate(o, r, w, d, walled) {
  const along = w >= d, len = Math.max(w, d), W = forge(o), m = walled ? stone(.6) : wood(0x6a4c32);
  W.at(0, 0, 0, along ? 0 : [0, PI / 2, 0], () => {
    for (const s of [-1, 1]) { const x = s * (len / 2 - .06);
      if (walled) W.box(m, .3, 1.05, .5, x, 0, 0).box(stone(.8), .36, .1, .56, x, 1.05, 0);
      else W.cyl(m, .11, .13, 1.15, x, 0, 0, 8).cone(wood(0xc0a078), .11, .16, x, 1.15, 0, 8);
      // its leaf, swung open against the wall
      W.at(x - s * .08, 0, .1, [0, s * -1.25, 0], () => { for (let i = 0; i < 4; i++) W.box(wood(i % 2 ? 0x8a6646 : 0x7a5a3c), .14, .72, .045, -s * (.1 + i * .15), .04, 0); W.box(iron(), .6, .05, .06, -s * .32, .2, 0).box(iron(), .6, .05, .06, -s * .32, .56, 0); }); }
  });
  W.done();
}

/** A stretch of a town's wall: two courses of dressed stone, a walk on top and merlons along its outer side. */
function townWall(o, r, along) {
  const W = forge(o), tones = [.52, .6, .68].map(stone);
  W.at(0, 0, 0, along ? 0 : [0, PI / 2, 0], () => {
    for (let y = 0; y < 4; y++) { const cut = (y % 2 ? .3 : .5) + (r(y) - .5) * .12; W.box(tones[Math.floor(r(y + 5) * 3)], cut - .012, .2, .74, -.5 + cut / 2, y * .21, 0).box(tones[Math.floor(r(y + 9) * 3)], 1 - cut - .012, .2, .74, .5 - (1 - cut) / 2, y * .21, 0); }
    W.box(stone(.44), 1.01, .06, .84, 0, .84, 0);
    for (const x of [-.25, .25]) W.box(tones[1], .27, .2, .16, x, .9, -.33);
  });
  W.done();
}

/** What was at hand, piled across the way: crossed stakes, a board, a barrel. */
function barricade(o, r, along) {
  const W = forge(o), a = wood(0x86643f), b = wood(0x6a4c32);
  W.at(0, 0, 0, along ? 0 : [0, PI / 2, 0], () => {
    W.box(b, 1.04, .1, .1, 0, .3, 0);
    for (const x of [-.36, 0, .36]) for (const s of [-1, 1]) W.beam(a, [x + s * .05, 0, -s * .3], [x - s * .05, .68, s * .26], .065);
    W.box(a, .92, .17, .04, (r(1) - .5) * .1, .1, .2, [.12, 0, (r(2) - .5) * .16]);
    if (r(3) < .6) { const x = r(4) < .5 ? -.28 : .28; W.cyl(wood(0x9a7450), .15, .15, .4, x, 0, -.24, 12).ring(iron(), .155, .012, x, .1, -.24).ring(iron(), .155, .012, x, .3, -.24); }
  });
  W.done();
}

function campfire(o, r) {
  const W = forge(o), rk = stone(.55); let k = 50; const q = () => r(++k);
  for (let i = 0; i < 9; i++) W.rock(rk, .085, Math.cos(i * .7) * .31, .04, Math.sin(i * .7) * .31, q, 1.1, .8, 1, 7, 2);
  for (let i = 0; i < 4; i++) W.rod(wood(0x4a3424), [Math.cos(i * 1.57) * .24, .04, Math.sin(i * 1.57) * .24], [Math.cos(i * 1.57 + 2.8) * .08, .2, Math.sin(i * 1.57 + 2.8) * .08], .035, 6);
  for (const s of [-1, 1]) W.rod(wood(0x5e4630), [s * .4, 0, 0], [s * .36, .6, 0], .02, 5);
  W.rod(wood(0x5e4630), [-.42, .58, 0], [.42, .58, 0], .014, 5).done();
  flame(o, 0, .14, 0, 1);
}

/** A ridge tent, its open end towards the camera: from above, a slope alone is only a sheet on the grass. */
function tent(o, r, w, d) {
  const L = d - .1, B = Math.min(w * .42, .78), H = .8, hue = [0xc8b48c, 0xb09a70, 0x9aa080, 0xb8866a][Math.floor(r(1) * 4)], W = forge(o), m = cloth(hue), under = cloth(new THREE.Color(hue).multiplyScalar(.55).getHex());
  W.at(0, 0, 0, [0, -PI / 2, 0], () => {
    const slope = Math.hypot(B, H), a = Math.atan2(H, B);
    for (const s of [-1, 1]) W.box(m, L, .025, slope + .04, 0, H / 2, s * B / 2, [s * a, 0, 0], .008);
    for (const s of [-1, 1]) { const g = new THREE.BufferGeometry(), x = s * (L / 2 - .05);
      g.setAttribute('position', new THREE.Float32BufferAttribute([[x, 0, B], [x, 0, -B], [x, H - .02, 0]].flat(), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([s, 0, 0, s, 0, 0, s, 0, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.setIndex(s > 0 ? [0, 1, 2] : [0, 2, 1]); W.put(g, s > 0 ? under : m); }
    W.rod(wood(), [-L / 2 - .1, H + .02, 0], [L / 2 + .1, H + .02, 0], .018, 5);
    for (const s of [-1, 1]) { W.rod(wood(), [s * L / 2, 0, 0], [s * L / 2, H + .1, 0], .02, 5); W.beam(cloth(0x8a7a5a), [s * L / 2, H, 0], [s * (L / 2 + .13), 0, .1], .008); }
    // the flap thrown back from the door
    W.box(m, .02, .5, .16, L / 2 + .02, .02, B * .62, [.5, 0, 0], .004);
  });
  W.done();
}

function altar(o, r, w, d) {
  const along = w >= d, L = Math.max(w, d), W = forge(o), a = stone(.62), b = stone(.8);
  W.at(0, 0, 0, along ? 0 : [0, PI / 2, 0], () => {
    W.box(stone(.46), L - .08, .1, .9, 0, 0, 0, 0, .02).box(a, L - .5, .38, .5, 0, .1, 0, 0, .03).box(b, L - .28, .1, .66, 0, .48, 0, 0, .025);
    W.box(cloth(0x8a2430), .56, .012, .68, 0, .585, 0, 0, .003).box(cloth(0x8a2430), .56, .3, .012, 0, .28, .345, 0, .003).box(paint(0xc8a040, .8, .3), .56, .02, .014, 0, .3, .35, 0, .003);
    W.turn(paint(0xc8a040, .8, .3), [[0, 0], [.07, 0], [.03, .04], [.03, .09], [.09, .15], [.1, .2], [.08, .2], [0, .13]], 0, .59, 0, 12);
    for (const s of [-1, 1]) W.cyl(paint(0xefe6d0, 0, .6), .035, .04, .16, s * (L / 2 - .34), .58, .08, 8);
  });
  W.done();
  for (const s of [-1, 1]) { const t = s * (L / 2 - .34); flame(o, along ? t : .08, .74, along ? .08 : -t, .28); }
}

/** A column of a temple, some of them broken off. */
function column(o, r) {
  const W = forge(o), m = stone(.76), h = r(1) < .3 ? .45 + r(2) * .25 : .92;
  W.box(stone(.6), .7, .08, .7, 0, 0, 0, 0, .015).turn(m, [[0, .08], [.31, .08], [.32, .13], [.26, .17], [.235, .2], [.215, h], [0, h]], 0, 0, 0, 14);
  for (let i = 0; i < 9; i++) { const t = i * PI * 2 / 9; W.box(stone(.62), .03, h - .26, .02, Math.cos(t) * .226, .21, Math.sin(t) * .226, [0, PI / 2 - t, 0], .004); }
  if (h > .8) W.box(stone(.84), .56, .07, .56, 0, h + .05, 0, 0, .015).turn(m, [[0, 0], [.215, 0], [.29, .06], [0, .06]], 0, h, 0, 14);
  else { let k = 60; const q = () => r(++k); W.rock(m, .13, .34, .08, .26, q, 1.2, .8, 1, 8, 2).rock(m, .08, -.34, .05, .3, q, 1, .8, 1, 7, 2); }
  W.done();
}

function grave(o, r) {
  const W = forge(o), m = stone([.5, .6, .7][Math.floor(r(1) * 3)]), tilt = [(r(2) - .5) * .16, (r(3) - .5) * .3, (r(4) - .5) * .2];
  W.at(0, 0, -.2, tilt, () => { if (r(5) < .3) W.box(m, .1, .62, .1, 0, 0, 0).box(m, .4, .1, .1, 0, .38, 0); else W.box(m, .42, .4, .12, 0, 0, 0).cyl(m, .21, .21, .12, 0, .34, 0, 16, [PI / 2, 0, 0]); });
  W.ball(paint(0x5a4a38, 0, 1), .3, 0, 0, .16, [.8, .32, 1.05], 10).done();
}

function wagon(o, r, w, d) {
  const along = w >= d, W = forge(o), a = wood(0x8a6646), b = wood(0x6a4c32);
  W.at(0, 0, 0, along ? 0 : [0, PI / 2, 0], () => {
    W.box(a, 1.36, .06, .62, -.12, .32, 0); for (const s of [-1, 1]) { for (const y of [.4, .52]) W.box(a, 1.36, .1, .035, -.12, y, s * .3); for (const x of [-.74, -.12, .5]) W.box(b, .05, .3, .05, x, .36, s * .33); }
    W.box(a, .035, .24, .6, -.78, .38, 0);
    for (const x of [-.52, .3]) for (const s of [-1, 1]) { W.ring(b, .24, .028, x, .26, s * .4, [0, 0, 0], 18).cyl(iron(), .05, .05, .08, x, .22, s * .4, 8, [PI / 2, 0, 0]); for (let i = 0; i < 4; i++) W.box(b, .46, .028, .024, x, .246, s * .4, [0, 0, i * PI / 4], .004); }
    for (const s of [-1, 1]) W.beam(b, [.52, .34, s * .22], [.95, .12, s * .2], .045);
    W.box(cloth(0xb8a47c), .4, .24, .36, -.42, .38, .04, [0, .2, 0], .07).cyl(wood(0x9a7450), .13, .13, .34, .12, .38, -.08, 12).box(a, .3, .24, .3, .14, .38, .16, [0, -.2, 0]);
  });
  W.done();
}

/** Walls, a pitched roof and a door towards the camera; a mill has its wheel in the water beside it, or sails. */
function house(o, r, w, d, mill) {
  const W = forge(o), wall = mill ? stone(.66) : plaster(), beam = wood(0x5a4230), roof = paint(mill ? 0x6a4a3a : 0x8a5a3a, 0, .95), h = .62, up = .5, L = w - .1, B = d - .1, along = w >= d;
  W.box(stone(.45), L + .04, .1, B + .04, 0, 0, 0).box(wall, L, h, B, 0, .08, 0);
  for (const x of [-1, 1]) for (const z of [-1, 1]) W.box(beam, .08, h + .02, .08, x * (L / 2 - .03), .08, z * (B / 2 - .03));
  W.box(beam, L + .02, .07, B + .02, 0, h + .04, 0);
  W.at(0, h + .1, 0, along ? 0 : [0, PI / 2, 0], () => { const l = along ? L : B, b = along ? B : L, half = b / 2 + .12, a = Math.atan2(up, half), s = Math.hypot(half, up);
    for (const k of [-1, 1]) for (let i = 0; i < 4; i++) W.box(roof, l + .24, .05, s / 4 + .04, 0, up * (1 - (i + .5) / 4) - .03, k * half * (i + .5) / 4, [k * a, 0, 0], .012);
    for (const k of [-1, 1]) { const g = new THREE.BufferGeometry(), x = k * l / 2; g.setAttribute('position', new THREE.Float32BufferAttribute([x, 0, b / 2, x, 0, -b / 2, x, up, 0], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([k, 0, 0, k, 0, 0, k, 0, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.setIndex(k > 0 ? [0, 1, 2] : [0, 2, 1]); W.put(g, wall); } });
  W.box(wood(0x6a4c32), .34, .5, .05, 0, .08, B / 2 + .01).box(beam, .42, .05, .07, 0, .58, B / 2 + .01);
  for (const s of [-1, 1]) W.box(paint(0x2a2620, 0, .4), .24, .22, .03, s * L * .32, .3, B / 2 + .01).box(beam, .3, .035, .06, s * L * .32, .27, B / 2 + .02).box(beam, .035, .22, .045, s * L * .32, .3, B / 2 + .02);
  if (mill) { const x = mill.wet ? mill.side * (L / 2 + .3) : 0, m = wood(0x6a4c32);
    if (mill.wet) W.at(x, .5, B / 2 - .5, [0, PI / 2, 0], () => { for (const z of [-.13, .13]) W.ring(m, .58, .04, 0, 0, z, [0, 0, 0], 20); for (let i = 0; i < 10; i++) { const a = i * PI / 5; W.box(m, .17, .03, .32, Math.cos(a) * .58, Math.sin(a) * .58 - .0125, 0, [0, 0, a], .004); if (i < 5) W.box(m, 1.16, .035, .03, 0, -.0175, .1, [0, 0, a], .004); } W.cyl(iron(), .05, .05, .34, 0, -.17, 0, 8, [PI / 2, 0, 0]); });
    else W.at(0, h + .3, B / 2 + .16, [0, 0, .4], () => { for (let i = 0; i < 4; i++) W.at(0, 0, 0, [0, 0, i * PI / 2], () => W.box(m, .05, .78, .04, 0, 0, 0).box(cloth(0xd8ccb0), .2, .56, .015, .12, .18, .01, 0, .003)); W.cyl(iron(), .06, .06, .16, 0, -.08, -.04, 8, [PI / 2, 0, 0]); }); }
  W.done();
}

function well(o, r) {
  const W = forge(o), n = 11; for (let y = 0; y < 3; y++) for (let i = 0; i < n; i++) { const a = (i + (y % 2) / 2) * PI * 2 / n; W.box(stone(.5 + r(i + y * 12) * .22), .2, .13, .13, Math.cos(a) * .32, y * .135, Math.sin(a) * .32, [0, PI / 2 - a, 0], .02); }
  W.cyl(paint(0x101820, 0, .2), .27, .27, .02, 0, .2, 0, 16); for (const s of [-1, 1]) W.box(wood(0x6a4c32), .07, .9, .07, s * .36, 0, 0);
  W.rod(wood(0x7a5a3c), [-.4, .68, 0], [.4, .68, 0], .035, 7).rod(cloth(0xb8a47c), [.05, .68, 0], [.05, .42, 0], .01, 4).cyl(wood(0x8a6646), .07, .06, .12, .05, .31, 0, 9);
  for (const s of [-1, 1]) W.box(wood(0x8a5a3a), .96, .035, .34, 0, .93, s * .13, [s * .6, 0, 0], .008); W.done();
}

function statue(o, r) {
  const W = forge(o), m = stone(.74), b = stone(.52);
  W.box(b, .74, .1, .74, 0, 0, 0, 0, .02).box(stone(.6), .58, .24, .58, 0, .1, 0, 0, .02);
  // a robed figure leaning on a sword
  W.turn(m, [[0, 0], [.2, 0], [.17, .12], [.13, .3], [.16, .44], [.1, .5], [0, .5]], 0, .34, 0, 14, 0, [1, 1, .8]).ball(m, .08, 0, .92, 0, [1, 1.15, 1], 10);
  for (const s of [-1, 1]) W.beam(m, [s * .14, .78, 0], [s * .03, .62, .16], .06); W.box(stone(.86), .035, .34, .02, 0, .34, .17).box(stone(.86), .15, .03, .03, 0, .64, .17).done();
}

const SINGLE = { palisade, 'town-wall': townWall, barricade, column, grave, well, statue, campfire };
const WHOLE = { tent, altar, wagon, house, mill: house, bridge, gate };
/** Whether a cell is part of a landmark (tacticalMarkAt has left out what no longer stands). */
export const markStands = (c) => !!c?.mark && !c.outside;

/**
 * Draws the landmarks of a board and gives back the cells they took, by "x,y". `C` reads a cell, `stand` puts a model on
 * one (or between several), `hash` is the board's own noise and `lit` is told of a fire.
 */
export function drawLandmarks({ cells, C, stand, hash, lit }) {
  const took = new Set(), key = (c) => c.x + ',' + c.y;
  const same = (c, x, y) => { const n = C(x, y); return !!n && n.mark === c.mark && markStands(n); };
  for (const c of cells) {
    if (!markStands(c) || took.has(key(c))) continue;
    const r = (k) => hash(c.x, c.y, 1300 + k);
    if (c.mark === 'shallows') { took.add(key(c)); const o = new THREE.Group(), W = forge(o); let n = 20; const q = () => r(++n); for (let i = 0; i < 3; i++) W.rock(stone(.5 + r(i) * .25), .07 + r(i + 3) * .07, (r(i + 6) - .5) * .8, .02, (r(i + 9) - .5) * .8, q, 1.3, .6, 1, 8, 2); W.done(); stand(o, c); continue; }
    if (SINGLE[c.mark]) { took.add(key(c));
      // a wall runs on to its like, or to its gate or breach
      const goes = (x, y) => { const n = C(x, y); return !!n && (n.mark === c.mark || ['gate', 'palisade', 'town-wall', 'barricade'].includes(n.mark) || (n.terrain === 'ruin' && !n.mark)); };
      const up = Number(goes(c.x, c.y - 1)) + Number(goes(c.x, c.y + 1)), over = Number(goes(c.x - 1, c.y)) + Number(goes(c.x + 1, c.y));
      const o = new THREE.Group(); SINGLE[c.mark](o, r, over > up); const p = stand(o, c); if (c.mark === 'campfire') lit?.(p, o); continue; }
    // everything of it that hangs together is one thing
    const all = [c], seen = new Set([key(c)]);
    for (const one of all) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = one.x + dx + ',' + (one.y + dy); if (!seen.has(k) && same(c, one.x + dx, one.y + dy)) { seen.add(k); all.push(C(one.x + dx, one.y + dy)); } }
    for (const k of seen) took.add(k);
    const xs = all.map((one) => one.x), ys = all.map((one) => one.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0 + 1, d = y1 - y0 + 1;
    const mid = { ...c, x: (x0 + x1) / 2, y: (y0 + y1) / 2 }, o = new THREE.Group(), wet = (x, y) => C(x, y)?.terrain === 'water';
    if (c.mark === 'bridge') { const across = wet(x0, y0 - 1) || wet(x0, y1 + 1); const inner = new THREE.Group(); bridge(inner, r, across ? w : d, across ? d : w); if (!across) inner.rotation.y = PI / 2; o.add(inner); }
    else if (c.mark === 'mill') { const row = Math.round((y0 + y1) / 2), west = wet(x0 - 1, row), east = wet(x1 + 1, row); house(o, r, w, d, { wet: west || east, side: west ? -1 : 1 }); }
    else if (c.mark === 'gate') { const beside = [C(x0, y0 - 1), C(x0 - 1, y0)].find((n) => n?.terrain === 'wall'); gate(o, r, w, d, beside?.mark === 'town-wall'); }
    else WHOLE[c.mark](o, r, w, d);
    const p = stand(o, mid); if (c.mark === 'altar') lit?.(p, o);
  }
  return took;
}
