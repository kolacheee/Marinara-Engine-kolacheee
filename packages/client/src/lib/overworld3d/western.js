// @ts-nocheck
// The Wild West town (kit variant 'western', over the jazz-age family): one dusty main street of false-front stores with
// plank boardwalks and porch roofs, clapboard houses and adobe behind them, homesteads with corrals at the edge, a white
// steepled church, a two-storey saloon with a balcony, a log stockade fort, and a water tower by the square.
// Sizes: a storey is seven texels (as the other town kits); a house lot is about a third to half a unit.
import * as THREE from 'three';
import { box, gable, cyl, spire, TD } from './kit.js';

const SH = 7 / TD;
// weathered paint on clapboard, and the bare boards most fronts never got
const PAINT = ['#d8c8a4', '#c8ac80', '#b89870', '#ece6d4', '#a85a44', '#8aa0a4', '#d4ac74', '#e8dcc0'];
const BARE = '#a89070', ROOF = '#6e5a48', DARK = '#2a2420', SIGN = ['#e0d4b4', '#c8b084', '#3a3a34', '#6a2a22'];
const ADOBE = '#c89a70', ADOBE_D = '#b08460';

/** A porch roof on posts over a plank boardwalk along a front of width w, at the face z. */
function porch(K, F, w, z, h = SH * .9) {
  box(K, F, '#8a7456', w, .02, .1, 0, -.03, z + .05);                  // the boardwalk
  box(K, F, ROOF, w + .02, .012, .11, 0, h, z + .055);                      // the porch roof
  for (const x of [-w / 2 + .01, -w / 6, w / 6, w / 2 - .01]) box(K, F, 'wood', .012, h + .03, .012, x, -.03, z + .1);
  box(K, F, 'wood', w, .01, .008, 0, .07, z + .1);                           // the hitching rail
}

/** A false front: the tall flat board that hides the gable, with a cornice and a painted sign band. */
function falseFront(K, F, w, h, z, R, key) {
  const top = h + .2 + R() * .08;
  box(K, F, key, w + .01, top + .03, .018, 0, -.03, z);
  box(K, F, '#5a4a3a', w + .04, .02, .035, 0, top, z + .008);               // the cornice
  if (R() < .5) box(K, F, 'wood', w * .35, .035, .018, 0, top + .012, z);  // a stepped crest
  const sc = SIGN[Math.floor(R() * SIGN.length)];
  box(K, F, sc, w * .82, .05, .006, 0, h - .06, z + .012);                  // the sign band
  for (let i = 0; i < 5; i++) if (R() < .85) box(K, F, sc === '#3a3a34' || sc === '#6a2a22' ? '#e8dcc0' : DARK, w * .09, .014, .004, -w * .32 + i * w * .16, h - .042, z + .016);   // its letters, as strokes
}

function windows(K, F, w, y, z, n) {
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; box(K, F, '#e8e0cc', .06, .085, .006, x, y, z); box(K, F, '#262a2c', .046, .07, .008, x, y + .008, z); }
}

/** Main street: a false-front store; the street behind: clapboard houses with porches; adobe among them; at the edge a
 *  homestead with its corral. */
function house(K, F, w, d, storeys, c) {
  const R = c.R, zone = c.zone ?? 1;
  // a frontier town is one street of stores and a thin scatter of houses behind it: most back lots stay open range,
  // with a cactus, a woodpile or a wagon (panel 2027-01-01: a grid of two hundred cottages read as a suburb)
  if (zone > 0 && R() < (zone === 1 ? .4 : .7)) { const k = R();
    if (k < .5) for (let i = 0, n = 1 + Math.floor(R() * 2); i < n; i++) { const x = (R() - .5) * w * .7, z = (R() - .5) * d * .7, h = .1 + R() * .08;
      cyl(K, F, '#5a7a44', .014, .016, h, x, -.03, z, 6); if (R() < .7) { box(K, F, '#5a7a44', .04, .012, .012, x + .02, h * .5, z); box(K, F, '#5a7a44', .012, .05, .012, x + .04, h * .5, z); } }   // saguaro
    else if (k < .75) { box(K, F, '#8a6a48', .12, .05, .06, 0, -.03, 0); for (const x of [-.05, .05]) cyl(K, F, '#3a2a20', .025, .025, .01, x, -.005, .035, 8); box(K, F, '#e4dcc4', .1, .04, .07, 0, .02, 0); }   // a covered wagon
    else box(K, F, 'wood', .1, .04, .05, 0, -.03, 0);   // a woodpile
    return; }
  const apron = Math.min(.12, d * .26), depth = d - apron, H = F.sub(0, 0, -apron / 2), z = depth / 2;
  if (zone === 0) {   // a store on the main street
    const key = R() < .35 ? BARE : PAINT[Math.floor(R() * PAINT.length)], up = storeys >= 2 && R() < .45, h = up ? SH * 2 : SH * 1.2;
    box(K, H, key, w * .96, h, depth, 0, -.03, 0);
    gable(K, H.sub(0, 0, 0, Math.PI / 2), c.winter ? 'roof_snow' : ROOF, depth, w * .96, h - .02, .55, .02, key);
    falseFront(K, H, w * .96, h, z + .01, R, key);
    box(K, H, DARK, w * .2, SH * .75, .008, 0, -.03, z + .02);                              // the door
    for (const sx of [-1, 1]) { box(K, H, '#e8e0cc', w * .26, SH * .55, .006, sx * w * .3, .03, z + .02); box(K, H, '#30383a', w * .22, SH * .48, .008, sx * w * .3, .04, z + .022); }
    if (up) { windows(K, H, w * .8, SH * 1.2, z + .02, 2); if (R() < .4) { box(K, H, '#8a7456', w * .9, .012, .07, 0, SH * 1.05, z + .045); box(K, H, 'wood', w * .9, .04, .006, 0, SH * 1.06, z + .078); } }
    porch(K, H, w * .96, z + .02, SH * .95);
    return;
  }
  if (zone === 2 && R() < .5) {   // a homestead: a small cabin, a corral of rails beside it
    const cw = w * .7, cd = depth * .7, key = R() < .6 ? '#a08060' : BARE;
    box(K, H, key, cw, SH * .9, cd, -w * .12, -.03, 0); gable(K, H.sub(-w * .12, 0, 0), c.winter ? 'roof_snow' : ROOF, cw, cd, SH * .9 - .02, .7, .025, key);
    box(K, H, '#8a7a6a', .04, .12, .04, -w * .12 + cw * .3, SH * .9, -cd * .2);   // the stovepipe's chimney of stones
    box(K, H, DARK, .05, SH * .7, .008, -w * .12, -.03, cd / 2 + .004);
    const rx = w * .38, rw = w * .5, rd = depth * .8;
    for (const [x0, z0, L, rot] of [[rx, -rd / 2, rw, 0], [rx, rd / 2, rw, 0], [rx - rw / 2, 0, rd, 1], [rx + rw / 2, 0, rd, 1]])
      for (const y of [.03, .07]) box(K, H, 'wood', rot ? .008 : L, .008, rot ? L : .008, x0, y, z0);
    for (const [x0, z0] of [[rx - rw / 2, -rd / 2], [rx + rw / 2, -rd / 2], [rx - rw / 2, rd / 2], [rx + rw / 2, rd / 2]]) box(K, H, 'wood', .014, .1, .014, x0, -.03, z0);
    return;
  }
  if (R() < .28) {   // adobe: thick walls, a flat roof with its beams poking through, a parapet
    const h = SH * (storeys >= 2 && R() < .3 ? 1.9 : 1.05);
    box(K, H, ADOBE, w * .9, h, depth, 0, -.03, 0); box(K, H, ADOBE_D, w * .9 + .012, .03, depth + .012, 0, h - .03, 0);
    for (let i = 0; i < 4; i++) box(K, H, '#6a5040', .014, .014, .05, -w * .33 + i * w * .22, h - .06, z + .02);   // vigas
    box(K, H, DARK, w * .18, SH * .72, .008, w * .2, -.03, z + .004); box(K, H, '#262a2c', .05, .06, .008, -w * .2, .06, z + .004);
    return;
  }
  // a clapboard house with a porch
  const key = PAINT[Math.floor(R() * PAINT.length)], two = storeys >= 2 && R() < .5, h = two ? SH * 2 : SH * 1.1, turn = R() < .5;
  box(K, H, key, w * .9, h, depth, 0, -.03, 0);
  gable(K, turn ? H.sub(0, 0, 0, Math.PI / 2) : H, c.winter ? 'roof_snow' : ROOF, turn ? depth : w * .9, turn ? w * .9 : depth, h - .02, .8, .025, key);
  box(K, H, '#8a7a6a', .035, .1, .035, -w * .3, h + .05, -depth * .15);   // the chimney
  box(K, H, DARK, .05, SH * .72, .008, -w * .18, -.03, z + .004); windows(K, H, w * .5, .05, z + .004, 2);
  if (two) windows(K, H, w * .7, SH + .05, z + .004, 2);
  if (R() < .7) porch(K, H, w * .9, z + .004, SH * .85);
}

function zoneOf(dist, rank) { return dist < .55 + rank * .45 ? 0 : dist < 1.4 + rank * .7 ? 1 : 2; }
function lot(dist, rank, R) {
  const zone = zoneOf(dist, rank);
  return { zone, w: (zone === 0 ? .36 : .34) + R() * .1, d: .42 + R() * .12, storeys: zone === 2 ? 1 : 1 + (R() < .45 ? 1 : 0),
    gap: zone === 0 ? .008 : zone === 1 ? .08 : .22, back: .03 };
}

/** A water tower on its trestle. */
function waterTower(K, F, winter) {
  for (const x of [-.09, .09]) for (const z of [-.09, .09]) box(K, F, 'wood', .02, .36, .02, x, -.03, z);
  for (const z of [-.09, .09]) { const g = new THREE.BoxGeometry(.012, .3, .012); g.rotateZ(.55); g.translate(0, .15, z); K.push('wood', F.apply(g)); }
  cyl(K, F, '#8a6a4a', .14, .14, .2, 0, .33, 0, 10);
  for (const dy of [.36, .48]) cyl(K, F, 'iron', .143, .143, .012, 0, dy, 0, 10);
  spire(K, F, winter ? 'roof_snow' : ROOF, .16, .09, 0, .53, 0, 10);
}

/** A windmill pump: a tall lattice with a many-bladed wheel and a tail vane, a trough at its foot. */
function windpump(K, F) {
  for (const x of [-.04, .04]) for (const z of [-.04, .04]) { const g = new THREE.BoxGeometry(.008, .6, .008); g.rotateZ(x > 0 ? -.06 : .06); g.rotateX(z > 0 ? .06 : -.06); g.translate(x, .3, z); K.push('iron', F.apply(g)); }
  const W = F.sub(0, .62, .03);
  for (let i = 0; i < 12; i++) { const g = new THREE.BoxGeometry(.012, .1, .003); g.translate(0, .06, 0); g.rotateZ(i / 12 * Math.PI * 2); K.push('#b8b4a8', W.apply(g)); }
  box(K, F, 'iron', .006, .006, .12, 0, .62, -.05); box(K, F, '#b8b4a8', .004, .05, .06, 0, .6, -.11);
  box(K, F, '#6a5a48', .16, .04, .06, .1, -.03, .08);
}

/** The square's middle: the water tower, a windmill pump and a hitching rail round a trough. */
function centre(K, F, winter) {
  waterTower(K, F.sub(-.18, 0, -.1), winter);
  windpump(K, F.sub(.2, 0, .05));
  box(K, F, '#6a5a48', .2, .04, .06, 0, -.03, .22); box(K, F, '#4a6a78', .18, .005, .045, 0, .012, .22);
}

/** The saloon: two storeys of false front, a balcony on posts along the upper floor, swinging doors. */
function hall(K, F, w, d, winter) {
  const h = SH * 2.2, key = '#b89068', z = d / 2;
  box(K, F, key, w, h, d, 0, -.03, 0);
  gable(K, F.sub(0, 0, 0, Math.PI / 2), winter ? 'roof_snow' : ROOF, d, w, h - .02, .5, .02, key);
  const top = h + .16; box(K, F, key, w + .02, top + .03, .02, 0, -.03, z + .01); box(K, F, 'wood', w + .06, .02, .04, 0, top, z + .02);
  box(K, F, 'wood', w * .4, .06, .02, 0, top + .015, z + .01);
  box(K, F, '#6a2a22', w * .8, .07, .008, 0, h - .04, z + .024); for (let i = 0; i < 6; i++) box(K, F, '#e8d8b0', w * .08, .02, .004, -w * .3 + i * w * .12, h - .016, z + .029);
  box(K, F, '#8a7456', w, .014, .12, 0, SH * 1.05, z + .07); box(K, F, 'wood', w, .05, .008, 0, SH * 1.07, z + .128);   // the balcony and its rail
  for (let i = 0; i < 5; i++) box(K, F, 'wood', .014, SH * 1.08, .014, -w / 2 + .02 + i * (w - .04) / 4, -.03, z + .125);
  box(K, F, '#8a7456', w, .02, .14, 0, -.03, z + .07);
  windows(K, F, w * .85, SH * 1.25, z + .012, 4); box(K, F, '#e8c878!e', w * .5, SH * .5, .008, 0, .05, z + .012);   // lamplight through the front
  box(K, F, '#7a5a3a', w * .16, SH * .45, .01, 0, .04, z + .018);   // the batwing doors
}

/** The church: white clapboard, a steep roof, a square tower with a tall steeple over the door. */
function church(K, F, w, d, big, rank, winter) {
  const h = big ? .34 : .28, tw = Math.min(.2, w * .28), roof = winter ? 'roof_snow' : '#6a6258';
  w *= .6; d *= .7; const nave = F.sub(0, 0, -tw * .3);
  box(K, nave, '#e8e4d8', w * .7, h, d * .8, 0, -.03, 0); gable(K, nave.sub(0, 0, 0, Math.PI / 2), roof, d * .8, w * .7, h - .02, 1.1, .02, '#e8e4d8');
  const t = F.sub(0, 0, d * .4 - tw * .3); box(K, t, '#e8e4d8', tw, h + .22, tw, 0, -.03, 0);
  spire(K, t, roof, tw * .7, big ? .45 : .34, 0, h + .19, 0, 4); box(K, t, DARK, tw * .5, SH * .8, .008, 0, -.03, tw / 2 + .004);
  box(K, t, '#d8c890', .01, .06, .01, 0, h + .19 + (big ? .45 : .34), 0); box(K, t, '#d8c890', .035, .01, .01, 0, h + .2 + (big ? .45 : .34) + .02, 0);   // the cross
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) box(K, nave, '#4a5a6a', .006, .1, .04, s * (w * .35 + .004), .08, -d * .25 + i * d * .22);
}

/** The fort: a log stockade square with two corner blockhouses and a gate, a flag over it. */
function castle(K, F, sz, big, rank, winter) {
  const s = sz * (big ? .95 : .8), h = .26, n = Math.round(s / .05);
  for (const [x0, z0, rot] of [[0, -s / 2, 0], [0, s / 2, 0], [-s / 2, 0, 1], [s / 2, 0, 1]]) for (let i = 0; i < n; i++) {
    const t = -s / 2 + (i + .5) * s / n; if (z0 > 0 && !rot && Math.abs(t) < .08) continue;   // the gate gap
    const x = rot ? x0 : t, z = rot ? t : z0; cyl(K, F, 'bark', .022, .022, h + (i % 3) * .01, x, -.03, z, 5); spire(K, F, 'bark', .022, .04, x, h - .03 + (i % 3) * .01, z, 5);
  }
  for (const [x, z] of [[-s / 2, -s / 2], [s / 2, s / 2]]) { box(K, F, '#8a6a48', .16, .3, .16, x, -.03, z); box(K, F, '#8a6a48', .2, .1, .2, x, .27, z); gable(K, F.sub(x, 0, z), winter ? 'roof_snow' : ROOF, .22, .22, .37, .8, .02); }
  box(K, F, '#6a5040', s * .4, .14, s * .22, 0, -.03, -s * .2); gable(K, F.sub(0, 0, -s * .2), winter ? 'roof_snow' : ROOF, s * .4, s * .22, .11, .7, .02);   // the barracks
  cyl(K, F, 'wood', .008, .008, .55, s * .2, -.03, 0, 4); box(K, F, '#a83030', .1, .06, .004, s * .2 + .05, .43, 0);   // the flagpole
}

export const WESTERN = {
  paveCore: false, name: 'western', roofs: () => ROOF, house, hW: [.34, .36, .38, .42, .46], hD: [.42, .44, .46, .48, .5], lot, zoneOf, lamp: null,
  castle, hall, church, centre,
  walls: null, noWalls: true, stalls: false, plaza: 'dirt', windmill: false, watermill: false, lighthouse: false, turbine: null,
  stoneKey: 'wood', millRoof: ROOF,
};
