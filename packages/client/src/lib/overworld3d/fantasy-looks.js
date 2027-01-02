// @ts-nocheck
// Three looks over the fantasy family (sub-settings plan): Norse (kit variant 'norse'), Arabian ('arabian') and pirate
// ('pirate'). Each is a full town style, like western.js: its own houses by zone, a big building, a hall, a temple, a square.
import * as THREE from 'three';
import { box, gable, hip, cyl, spire, TD, Frame } from './kit.js';

const SH = 7 / TD;
const SNOW = (winter, k) => (winter ? 'roof_snow' : k);
const zoneOf = (dist, rank) => (dist < .55 + rank * .45 ? 0 : dist < 1.4 + rank * .7 ? 1 : 2);
const lotOf = (w0, d0, gaps) => (dist, rank, R) => { const zone = zoneOf(dist, rank);
  return { zone, w: w0[zone] + R() * .1, d: d0[zone] + R() * .1, storeys: zone === 2 ? 1 : 1 + (R() < .4 ? 1 : 0), gap: gaps[zone], back: .03 }; };

// ---------------------------------------------------------------- Norse
const TURF = '#5e7040', TIMBER = '#5a4230', TAR = '#2e2420', STAVE = '#3a2c22';
/** A longhouse: low timber walls bowed along their length, a deep roof of turf or shingle, a smoke hole, a door in the end. */
function longhouse(K, F, w, d, c, big = false) {
  const L = Math.max(w, d), B = Math.min(w, d), RF = d > w ? F.sub(0, 0, 0, Math.PI / 2) : F, h = SH * (big ? 1.1 : .75);
  box(K, RF, TIMBER, L * .94, h, B * .8, 0, -.03, 0);
  const key = c.winter ? 'roof_snow' : big || c.R() < .45 ? '#4a3a2c' : TURF;
  gable(K, RF, key, L * .98, B * .8, h - .02, 1.25, .06, TIMBER);
  if (big) box(K, RF, TAR, .04, .04, .04, 0, h + B * .4 * 1.25 - .01, 0);   // the smoke hole's hood
  box(K, RF, '#2a2018', .008, SH * .6, B * .2, L * .47 + .004, -.03, 0);   // the end door
  if (big) for (let i = 0; i < 6; i++) box(K, RF, TAR, .02, h, .02, -L * .4 + i * L * .16, -.03, B * .41);   // the hall's outer posts
}
function nHouse(K, F, w, d, storeys, c) {
  const zone = c.zone ?? 1, R = c.R;
  // a Norse town is farmsteads and yards, never a packed block: many lots keep only a fenced yard, a hay rick or a shed
  if (R() < (zone === 0 ? .4 : .6)) { for (const [x, z, L, ry] of [[0, -d * .4, w * .8, 0], [0, d * .4, w * .8, 0], [-w * .4, 0, d * .8, Math.PI / 2], [w * .4, 0, d * .8, Math.PI / 2]]) box(K, F, '#6a5240', L, .03, .008, x, -.03, z, ry);
    if (R() < .5) cyl(K, F, '#b09a5a', .06, .02, .14, 0, -.03, 0, 6); else { box(K, F, TIMBER, w * .3, SH * .5, d * .3, 0, -.03, 0); gable(K, F, c.winter ? 'roof_snow' : TURF, w * .3, d * .3, SH * .5 - .02, 1, .03, TIMBER); }
    return; }
  longhouse(K, F.sub((R() - .5) * w * .15, 0, (R() - .5) * d * .15, (R() - .5) * .5), w * .72, d * .62, c);   // each farm on its own line
  if (zone === 2 && c.R() < .5) { for (const [x, z, L, rot] of [[w * .6, -d * .3, d * .6, 1], [w * .6 + w * .4, -d * .3, d * .6, 1]]) box(K, F, TIMBER, .012, .05, L, x, -.03, z);   // a fenced yard and a hay rick
    cyl(K, F, '#b09a5a', .06, .02, .14, w * .8, -.03, d * .2, 6); }
}
/** The stave church: stacked steep roofs with dragon-head gables, a dark tarred body on a raised sill. */
function staveChurch(K, F, w, d, big, rank, winter) {
  const s = big ? .5 : .4, k = SNOW(winter, '#3a2c22');
  box(K, F, STAVE, s, .26, s * .8, 0, -.03, 0); hip(K, F, k, s + .12, s * .8 + .12, .22, .1, .02);
  box(K, F, STAVE, s * .66, .16, s * .56, 0, .3, 0); hip(K, F, k, s * .66 + .1, s * .56 + .1, .44, .1, .02);
  box(K, F, STAVE, s * .3, .14, s * .3, 0, .52, 0); spire(K, F, k, s * .26, .26, 0, .64, 0, 4);
  for (const [x, z] of [[s * .33 + .04, 0], [-s * .33 - .04, 0]]) { const g = new THREE.BoxGeometry(.02, .05, .08); g.rotateZ(x > 0 ? -.5 : .5); g.translate(x, .5, z); K.push(TAR, F.apply(g)); }   // dragon heads
  box(K, F, STAVE, s * .3, .2, .1, 0, -.03, s * .4 + .05); gable(K, F.sub(0, 0, s * .4 + .05), k, s * .34, .12, .16, 1.3, .02);
}
/** The square: a runestone painted red and black, a fire pit ringed with stones. */
function runestone(K, F) {
  const g = new THREE.BoxGeometry(.08, .22, .04); g.translate(0, .08, 0); K.push('#8a8a80', F.apply(g));
  box(K, F, '#a83a2a', .05, .012, .041, 0, .12, 0); box(K, F, '#2a2a2a', .05, .01, .041, 0, .06, 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(K, F, '#7a7a72', .04, .03, .04, .25 + Math.cos(a) * .09, -.03, Math.sin(a) * .09); }
  box(K, F, '#ff8a30!e', .06, .02, .06, .25, -.02, 0);
}
/** The jarl's seat: a great hall inside a ring of palisade with a gate tower. */
function ringfort(K, F, sz, big, rank, winter) {
  const R = sz * .5, n = Math.round(R * 2 * Math.PI / .05);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; if (Math.abs(a - Math.PI / 2) < .18) continue; const x = Math.cos(a) * R, z = Math.sin(a) * R, hgt = .2 + (i % 3) * .01;
    cyl(K, F, 'bark', .02, .02, hgt, x, -.03, z, 5); spire(K, F, 'bark', .02, .04, x, hgt - .03, z, 5); }
  box(K, F, TIMBER, .16, .3, .12, 0, -.03, R); gable(K, F.sub(0, 0, R), SNOW(winter, '#4a3a2c'), .2, .16, .27, 1, .02);
  longhouse(K, F, R * 1.2, R * .55, { R: () => .9, winter }, true);
}
function nHall(K, F, w, d, winter) { longhouse(K, F, w * .95, d * .6, { R: () => .9, winter }, true); }
export const NORSE = {
  name: 'norse', roofs: () => TURF, house: nHouse, hW: [.44, .48, .5, .54, .58], hD: [.3, .32, .34, .36, .38], lot: lotOf([.46, .44, .42], [.3, .3, .28], [.1, .14, .24]), zoneOf, lamp: null,
  castle: ringfort, hall: nHall, church: staveChurch, centre: runestone,
  walls: null, noWalls: true, stalls: false, plaza: 'dirt', windmill: false, watermill: false, lighthouse: false, turbine: null, stoneKey: 'wood', millRoof: TURF,
};

// ---------------------------------------------------------------- Arabian
const LIME = '#e8dcc4', MUD = '#c8a478', MUD_D = '#b08c62', DOME = '#e8e2d4', GOLDD = '#c8a040', TEAL = '#3a8a8a';
/** A courtyard house: flat-roofed whitewashed or mud-brick cubes, a parapet, a wind tower or roof terrace, small windows. */
function aHouse(K, F, w, d, storeys, c) {
  const R = c.R, key = (c.zone ?? 1) === 2 || R() < .35 ? MUD : LIME, two = storeys >= 2 && R() < .6, h = SH * (two ? 1.8 : 1.05);
  box(K, F, key, w * .9, h, d * .85, 0, -.03, 0);
  box(K, F, key === MUD ? MUD_D : '#d8ccb4', w * .9 + .01, .03, d * .85 + .01, 0, h - .03, 0);   // the parapet
  box(K, F, '#3a2a20', .05, SH * .7, .008, 0, -.03, d * .425 + .004);
  for (const s of [-1, 1]) box(K, F, '#2a2428', .03, .04, .006, s * w * .28, h * .6, d * .425 + .004);
  if (R() < .25) { box(K, F, key, .07, .14, .07, w * .3, h, -d * .2); box(K, F, '#2a2428', .05, .05, .072, w * .3, h + .06, -d * .2); }   // a wind tower
  else if (R() < .3) { for (const x of [-.06, .06]) box(K, F, '#6a4a30', .01, .07, .01, x, h, 0); box(K, F, R() < .5 ? '#a83a30' : '#3a5a8a', .16, .006, .1, 0, h + .07, 0); }   // an awning on the roof terrace
}
function dome(K, F, r, x, y, z, key = DOME) { const g = new THREE.SphereGeometry(r, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(1, 1.15, 1); g.translate(x, y, z); K.push(key, F.apply(g)); spire(K, F, GOLDD, r * .12, r * .4, x, y + r * 1.1, z, 6); }
/** The mosque: a domed prayer hall, a courtyard arcade, and a tall minaret with a balcony. */
function mosque(K, F, w, d, big, rank, winter) {
  const s = big ? .6 : .46;
  box(K, F, LIME, s, .24, s * .8, 0, -.03, -s * .1); dome(K, F, s * .3, 0, .21, -s * .1, big ? TEAL : DOME);
  for (const sx of [-1, 1]) dome(K, F, s * .12, sx * s * .3, .21, -s * .1);
  box(K, F, LIME, s * .3, .2, .02, 0, -.03, s * .3); box(K, F, '#2a2428', s * .14, .14, .022, 0, -.03, s * .3);
  const mx = s * .55, mz = s * .3; cyl(K, F, LIME, .04, .035, big ? .8 : .6, mx, -.03, mz, 8); cyl(K, F, '#d8ccb4', .055, .055, .02, mx, big ? .58 : .44, mz, 8);
  dome(K, F, .035, mx, (big ? .77 : .57), mz);
}
/** The souk's covered hall: a long vaulted row of small domes. */
function souk(K, F, w, d, winter) {
  const L = w * .9, n = Math.max(3, Math.round(L / .16));
  box(K, F, MUD, L, .18, d * .4, 0, -.03, 0); for (let i = 0; i < n; i++) dome(K, F, L / n * .4, -L / 2 + (i + .5) * L / n, .15, 0, MUD_D);
  for (let i = 0; i < n; i++) box(K, F, ['#a83a30', '#3a5a8a', '#c89a40'][i % 3], L / n * .8, .006, .08, -L / 2 + (i + .5) * L / n, .1, d * .2 + .04);
}
/** The palace: a walled compound with corner towers, a great dome, gardens in a cross of water channels. */
function palace(K, F, sz, big, rank, winter) {
  const L = sz * .95, h = .2;
  for (const [x, z, w2, d2] of [[0, -L / 2, L, .06], [0, L / 2, L, .06], [-L / 2, 0, .06, L], [L / 2, 0, .06, L]]) { box(K, F, MUD, w2, h, d2, x, -.03, z);
    for (let i = 0; i < Math.round(Math.max(w2, d2) / .06); i++) { const t = -Math.max(w2, d2) / 2 + .03 + i * .06; box(K, F, MUD_D, .03, .03, .03, w2 > d2 ? x + t : x, h - .03, w2 > d2 ? z : z + t); } }
  for (const [x, z] of [[-L / 2, -L / 2], [L / 2, -L / 2], [-L / 2, L / 2], [L / 2, L / 2]]) { cyl(K, F, MUD, .07, .06, .34, x, -.03, z, 8); dome(K, F, .06, x, .31, z, MUD_D); }
  box(K, F, '#7a9a5a', L * .8, .006, L * .8, 0, -.03, 0); box(K, F, '#3a7a9a', L * .8, .008, .03, 0, -.028, 0); box(K, F, '#3a7a9a', .03, .008, L * .8, 0, -.028, 0);
  box(K, F, LIME, L * .4, .3, L * .3, 0, -.03, -L * .2); dome(K, F, L * .13, 0, .27, -L * .2, big ? GOLDD : TEAL);
  box(K, F, MUD, .14, .26, .08, 0, -.03, L / 2); box(K, F, '#2a2428', .08, .16, .082, 0, -.03, L / 2);
}
/** The square: a fountain under a little dome on columns, palms. */
function aCentre(K, F) {
  cyl(K, F, LIME, .14, .14, .04, 0, -.03, 0, 12); cyl(K, F, '#3a7a9a', .12, .12, .008, 0, .008, 0, 12);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .78; cyl(K, F, LIME, .012, .012, .16, Math.cos(a) * .09, .01, Math.sin(a) * .09, 6); } dome(K, F, .1, 0, .17, 0);
  for (const [x, z] of [[-.3, .1], [.3, -.1]]) { cyl(K, F, 'bark', .014, .02, .3, x, -.03, z, 5); for (let i = 0; i < 6; i++) { const g = new THREE.BoxGeometry(.16, .006, .03); g.translate(.08, 0, 0); g.rotateZ(-.4); g.rotateY(i / 6 * Math.PI * 2); g.translate(x, .27, z); K.push('#4a7a3a', F.apply(g)); } }
}
export const ARABIAN = {
  name: 'arabian', roofs: () => MUD_D, house: aHouse, hW: [.36, .38, .4, .42, .44], hD: [.38, .4, .42, .44, .46], lot: lotOf([.34, .36, .38], [.38, .4, .4], [.006, .04, .16]), zoneOf, lamp: null,
  castle: palace, hall: souk, church: mosque, centre: aCentre,
  walls: null, noWalls: true, stalls: false, plaza: 'dirt', windmill: false, watermill: false, lighthouse: false, turbine: null, stoneKey: 'limestone', millRoof: MUD_D,
};

// ---------------------------------------------------------------- pirate (a Caribbean port)
const WASH = ['#e8c878', '#d88a6a', '#8ac0c8', '#e8e0cc', '#a8c88a', '#e0a0a8', '#c8a0d0'], TILE = 'roof_terra', CORAL = '#d8ccb0';
/** Colonial houses: washed plaster in bright colours, terracotta roofs, shutters and balconies on the street; shacks behind. */
function pHouse(K, F, w, d, storeys, c) {
  const R = c.R, zone = c.zone ?? 1;
  if (zone === 2 && R() < .6) {   // a shack of boards and palm thatch
    box(K, F, '#8a6e50', w * .7, SH * .8, d * .6, 0, -.03, 0); gable(K, F, SNOW(c.winter, 'roof_thatch'), w * .7, d * .6, SH * .8 - .02, .9, .05, '#8a6e50');
    box(K, F, '#2a2420', .04, SH * .55, .006, 0, -.03, d * .3 + .003); return; }
  const key = WASH[Math.floor(R() * WASH.length)], two = storeys >= 2 && R() < .55, h = SH * (two ? 1.9 : 1.05);
  box(K, F, key, w * .92, h, d * .85, 0, -.03, 0);
  gable(K, F, SNOW(c.winter, TILE), w * .92, d * .85, h - .02, .5 + R() * .2, .04, key);   // low tiled gables along the street, as in a row of colonial houses
  const sh = R() < .5 ? '#2a6a5a' : '#3a4a8a';
  for (const s of [-1, 0, 1]) { if (!s && !two) continue; box(K, F, sh, .05, SH * .6, .006, s * w * .3, s ? .05 : -.03, d * .425 + .004); }   // shutters and the door
  if (two) { for (const s of [-1, 1]) box(K, F, sh, .05, SH * .6, .006, s * w * .2, SH + .05, d * .425 + .004);
    box(K, F, '#5a4230', w * .8, .012, .06, 0, SH, d * .425 + .03); box(K, F, '#3a2a20', w * .8, .04, .006, 0, SH + .01, d * .425 + .06); }   // a wooden balcony
}
/** The fort: a low star of stone walls on the shore, cannon in the embrasures, a flag, a powder house. */
function fort(K, F, sz, big, rank, winter) {
  const L = sz * .8, h = .16;
  for (const [x, z, w2, d2] of [[0, -L / 2, L, .1], [0, L / 2, L, .1], [-L / 2, 0, .1, L], [L / 2, 0, .1, L]]) box(K, F, CORAL, w2, h, d2, x, -.03, z);
  for (const [x, z] of [[-L / 2, -L / 2], [L / 2, -L / 2], [-L / 2, L / 2], [L / 2, L / 2]]) { const g = new THREE.CylinderGeometry(.14, .16, h + .02, 4); g.rotateY(Math.PI / 4); g.translate(x, (h + .02) / 2 - .03, z); K.push(CORAL, F.apply(g));
    for (const a of [0, Math.PI / 2]) { const c = new THREE.CylinderGeometry(.012, .016, .12, 6); c.rotateZ(Math.PI / 2); c.rotateY(a + (x > 0 ? 0 : Math.PI)); c.translate(x + Math.sign(x) * .1, h + .01, z + Math.sign(z) * .02); K.push('#2a2a2c', F.apply(c)); } }
  box(K, F, CORAL, L * .3, .14, L * .22, -L * .15, -.03, -L * .15); hip(K, F, SNOW(winter, TILE), L * .3, L * .22, .11, .06, .02);
  cyl(K, F, 'wood', .006, .006, .5, L * .2, -.03, L * .1, 4); box(K, F, '#1a1a1a', .1, .06, .004, L * .2 + .05, .4, L * .1); box(K, F, '#e8e8e0', .02, .02, .005, L * .2 + .05, .42, L * .1);   // the black flag
}
/** The church: a whitewashed front with a curved gable and a bell arcade, a nave behind. */
function pChurch(K, F, w, d, big, rank, winter) {
  const W = big ? .4 : .32, D = W * 1.5, h = .28;
  box(K, F, '#ece6d6', W, h, D, 0, -.03, 0); gable(K, F.sub(0, 0, 0, Math.PI / 2), SNOW(winter, TILE), D, W, h - .02, .7, .03, '#ece6d6');
  box(K, F, '#ece6d6', W + .04, h + .14, .04, 0, -.03, D / 2 + .02); cyl(K, F, '#ece6d6', W * .3, W * .3, .04, 0, h + .09, D / 2 + .02, 10);
  for (const s of [-1, 1]) box(K, F, '#2a2a2c', .03, .05, .042, s * .05, h + .02, D / 2 + .02);
  box(K, F, '#5a3a28', .06, .12, .042, 0, -.03, D / 2 + .02);
}
/** The tavern: a long two-storey timber front with a gallery, a sign, barrels at the door. */
function tavern(K, F, w, d, winter) {
  const W = w * .85, D = d * .6, h = SH * 2;
  box(K, F, '#a88a60', W, h, D, 0, -.03, 0); hip(K, F, SNOW(winter, TILE), W, D, h - .02, .14, .05);
  box(K, F, '#5a4230', W, .012, .08, 0, SH, D / 2 + .04); for (let i = 0; i < 5; i++) box(K, F, '#5a4230', .012, SH, .012, -W / 2 + .02 + i * (W - .04) / 4, -.03, D / 2 + .08);
  box(K, F, '#e8c070!e', W * .6, SH * .45, .006, 0, .03, D / 2 + .004); box(K, F, '#3a2a20', .1, .06, .006, W * .3, SH * 1.5, D / 2 + .03);
  for (let i = 0; i < 3; i++) cyl(K, F, '#7a5a3a', .025, .025, .06, -W * .35 + i * .06, -.03, D / 2 + .14, 8);
}
/** The square: a whipping post and a gibbet by the harbour, a pile of cannonballs, a palm. */
function pCentre(K, F) {
  box(K, F, '#5a4230', .03, .24, .03, -.1, -.03, 0); box(K, F, '#5a4230', .12, .02, .02, -.06, .19, 0); box(K, F, '#3a3a3a', .04, .06, .04, -.02, .12, 0);
  for (let i = 0; i < 6; i++) { const g = new THREE.SphereGeometry(.018, 6, 4); g.translate(.15 + (i % 3) * .036 + (i > 2 ? .018 : 0), i > 2 ? .012 : -.012, 0); K.push('#2a2a2c', F.apply(g)); }
  cyl(K, F, 'bark', .014, .02, .32, .3, -.03, .15, 5); for (let i = 0; i < 6; i++) { const g = new THREE.BoxGeometry(.16, .006, .03); g.translate(.08, 0, 0); g.rotateZ(-.4); g.rotateY(i / 6 * Math.PI * 2); g.translate(.3, .29, .15); K.push('#4a7a3a', F.apply(g)); }
}
export const PIRATE = {
  name: 'pirate', roofs: () => TILE, house: pHouse, hW: [.36, .38, .42, .44, .46], hD: [.36, .38, .4, .42, .44], lot: lotOf([.36, .38, .36], [.38, .4, .34], [.01, .06, .2]), zoneOf, lamp: null,
  castle: fort, hall: tavern, church: pChurch, centre: pCentre,
  walls: null, noWalls: true, stalls: false, plaza: 'dirt', windmill: false, watermill: false, lighthouse: true, turbine: null, stoneKey: 'limestone', millRoof: TILE,
};

// ---------------------------------------------------------------- ships at anchor off the ports (decor.js calls style.ship)
/** a pointed hull, as styles.js hullGeo draws the junk's */
function hull(len, beam, depth, sweep = 0) {
  const sh = new THREE.Shape(); sh.moveTo(-len / 2, 0); sh.quadraticCurveTo(-len * .3, -beam * .55, 0, -beam * .5); sh.quadraticCurveTo(len * .3, -beam * .55, len / 2, 0);
  sh.quadraticCurveTo(len * .3, beam * .55, 0, beam * .5); sh.quadraticCurveTo(-len * .3, beam * .55, -len / 2, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, depth, 0);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); if (p.getY(i) < depth / 2) { p.setX(i, x * .85); p.setZ(i, p.getZ(i) * .5); } else p.setY(i, p.getY(i) + sweep * (2 * x / len) ** 2); }
  g.computeVertexNormals(); return g;
}
/** A longship: a long low hull rising to a curled prow and stern, a row of painted shields, one striped square sail. */
function longship(K, x, z, ang, s = 1) {
  const F = new Frame(x, -.05, z, -ang), len = 1.3 * s, beam = .26 * s;
  K.push('#4a3626', F.apply(hull(len, beam, .09 * s, .07 * s)));
  for (const e of [-1, 1]) { const g = new THREE.TorusGeometry(.05 * s, .012 * s, 4, 8, Math.PI * 1.3); g.rotateY(e > 0 ? 0 : Math.PI); g.translate(e * len * .5, .2 * s, 0); K.push('#4a3626', F.apply(g)); }   // the curled prow and stern
  for (let i = 0; i < 7; i++) for (const sd of [-1, 1]) { const g = new THREE.CylinderGeometry(.028 * s, .028 * s, .006, 8); g.rotateX(Math.PI / 2); g.translate(-len * .3 + i * len * .1, .1 * s, sd * beam * .34); K.push(['#a83a2a', '#e8d8a8', '#2a4a6a'][(i + (sd > 0 ? 1 : 0)) % 3], F.apply(g)); }
  cyl(K, F, '#3a2a1e', .008, .006, .5 * s, 0, .09 * s, 0, 4);
  for (let k = 0; k < 4; k++) box(K, F, k % 2 ? '#e8e0c8' : '#a83a2a', .012, .09 * s, .36 * s, 0, .2 * s + k * .09 * s, 0);   // the striped sail, across the ship
}
/** A galleon: a deep hull with a high sterncastle, three masts of square sails, gun ports, a flag at the main. */
function galleon(K, x, z, ang, s = 1) {
  const F = new Frame(x, -.06, z, -ang), len = 1.4 * s, beam = .4 * s;
  K.push('#4a3424', F.apply(hull(len, beam, .2 * s, .05 * s)));
  box(K, F, '#3a2a1e', len * .26, .12 * s, beam * .7, -len * .34, .2 * s, 0); box(K, F, '#c8a040', len * .26, .012, beam * .72, -len * .34, .32 * s, 0);   // the sterncastle, gilt at its rail
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) box(K, F, '#1a1410', .04 * s, .03 * s, .004, -len * .22 + i * len * .1, .12 * s, sd * beam * .36);   // gun ports
  for (const [mx, h] of [[-len * .2, .7], [len * .05, .85], [len * .28, .6]]) { cyl(K, F, '#3a2a1e', .01, .008, h * s, mx, .2 * s, 0, 4);
    for (const [y, w] of [[.42, .34], [.7, .26]]) if (y < h) box(K, F, '#ece4d0', .01, .18 * s * (h > .7 ? 1 : .85), w * s, mx + .01, .2 * s + y * s * .85 - .12 * s, 0); }
  box(K, F, '#1a1a1a', .004, .06 * s, .1 * s, len * .05, 1.05 * s, .05 * s);   // the black flag
}
/** A dhow: a slim hull with a raked prow, one great triangular lateen sail on a long slanting yard. */
function dhow(K, x, z, ang, s = 1) {
  const F = new Frame(x, -.05, z, -ang), len = 1.1 * s, beam = .3 * s;
  K.push('#6a4a30', F.apply(hull(len, beam, .12 * s, .06 * s)));
  cyl(K, F, '#3a2a1e', .008, .006, .5 * s, len * .08, .12 * s, 0, 4);
  const sh = new THREE.Shape(); sh.moveTo(-len * .4, .2 * s); sh.lineTo(len * .45, .85 * s); sh.lineTo(len * .1, .16 * s); sh.lineTo(-len * .4, .2 * s);
  const g = new THREE.ShapeGeometry(sh); g.translate(0, 0, .01); K.push('#ece2c8', F.apply(g));
  const g2 = g.clone(); g2.rotateY(Math.PI); g2.scale(-1, 1, 1); K.push('#ece2c8', F.apply(g2));
}
NORSE.ship = longship; ARABIAN.ship = dhow; PIRATE.ship = galleon;
