// Jazz-age town: brownstone rows, brick shops, slate cottages, a deco picture house,
// a warehouse with a water tank and chimney, and a tram stop. All faces are script-drawn.
import * as THREE from 'three';
import { box, gable, hip, cyl, spire, TD } from './kit.js';

const SH = 7 / TD;
const STONE = '#c4b494', IVORY = '#e3cf9f', GOLD = '#d1ad65', IRON = '#303441';
const GLASS = '#3c5961';

// Non-square facade/band UVs stay local to this kit. No global TSIZE changes:
// a storey is seven texels, and a sash pane is 2x3, including its crossbar.
function faceBox(K, F, key, w, h, d, x, y, z, th = 28) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const spans = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const k = f * 4 + i;
    uv.setXY(k, uv.getX(k) * spans[f][0] * TD / 32, uv.getY(k) * spans[f][1] * TD / th);
  }
  g.translate(x, y + h / 2, z); K.push(key, F.apply(g));
}

function cornice(K, F, w, d, y) {
  // The four-pixel moulding is fitted once vertically to the narrow projecting band.
  faceBox(K, F, 'twenties_cornice', w + .025, .045, d + .025, 0, y, 0, .045 * TD);
}

function flatRoof(K, F, w, d, y, winter) {
  box(K, F, winter ? 'roof_snow' : 'twenties_roof_tar', w, .025, d, 0, y, 0);
  for (const [x, z, ww, dd] of [[0, -d / 2, w, .018], [0, d / 2, w, .018], [-w / 2, 0, .018, d], [w / 2, 0, .018, d]])
    box(K, F, STONE, ww, .045, dd, x, y, z);
  cornice(K, F, w, d, y - .035);
}

function lamp(K, F) {
  cyl(K, F, IRON, .024, .018, .045, 0, -.025, 0, 6);
  cyl(K, F, IRON, .012, .008, .27, 0, .02, 0, 6);
  box(K, F, GOLD, .026, .012, .026, 0, .265, 0);
  box(K, F, '#d1ad65!e', .036, .055, .036, 0, .285, 0);
  for (const x of [-.02, .02]) for (const z of [-.02, .02])
    box(K, F, IRON, .007, .06, .007, x, .282, z);
  spire(K, F, IRON, .04, .035, 0, .34, 0, 4);
  cyl(K, F, IRON, .006, .006, .02, 0, .375, 0, 4);
}

function shop(K, F, w, d, winter) {
  faceBox(K, F, 'twenties_shopfront', w, SH, .01, 0, -.025, d / 2 + .004, 7);
  // A real projecting striped canopy, kept inside the lot's front setback.
  const a = F.sub(0, SH - .075, d / 2 + .035);
  box(K, a, winter ? 'roof_snow' : 'twenties_awning', w, .023, .075, 0, 0, 0);
  box(K, a, '#3e5750', w, .026, .012, 0, -.018, .037);
}

function house(K, F, w, d, storeys, c) {
  const R = c.R, small = c.zone === 2, shopfront = !small && R() < .65;
  const brown = small || R() < .6, key = brown ? 'twenties_facade_brownstone' : 'twenties_facade_brick';
  // Leave a pavement/stoop within the allocated lot, including tiny plan-derived lots.
  const apron = Math.min(.09, d * .25), depth = d - apron, H = F.sub(0, 0, -apron / 2);
  const district = c.mass?.district;
  const floors = Math.max(1, Math.min(small ? 2 : 4, storeys + (district === 2 ? 1 : district === 0 ? -1 : 0))), h = floors * SH;
  box(K, F, STONE, w, .025, d, 0, -.05, 0);
  faceBox(K, H, key, w, h, depth, 0, -.025, 0);
  if (shopfront) shop(K, H, w, depth, c.winter);
  else {
    const dw = Math.min(.075, w * .32), dx = w * .23;
    box(K, H, STONE, dw + .025, .17, .012, dx, -.025, depth / 2 + .004);
    box(K, H, '#493b39', dw, .145, .015, dx, -.025, depth / 2 + .009);
    box(K, H, GOLD, .008, .008, .017, dx + dw * .25, .045, depth / 2 + .01);
    for (let i = 0; i < 2; i++) box(K, H, STONE, dw + .03, .018, .026, dx, -.025 + i * .018, depth / 2 + .04 - i * .022);
  }
  // Consume the original choice even when a neighbourhood supplies the silhouette: later lots must not move.
  const pitched = small || R() < .22;
  if (district === undefined ? pitched : district === 1 || district === 3) {
    cornice(K, H, w, depth, h - .04);
    const turn = c.mass?.turn, RF = turn ? H.sub(0, 0, 0, Math.PI / 2) : H, rw = turn ? depth : w, rd = turn ? w : depth;
    const roof = c.winter ? 'roof_snow' : 'twenties_roof_slate';
    if (district === 3) hip(K, RF, roof, rw, rd, h, rd * .32, .015);
    else gable(K, RF, roof, rw, rd, h, .65, .015, brown ? 'twenties_brownstone' : 'twenties_brick');
  } else flatRoof(K, H, w, depth, h - .025, c.winter);
  box(K, H, 'twenties_brick', .045, .12, .055, -w * .28, h, -depth * .22);
  box(K, H, STONE, .06, .018, .07, -w * .28, h + .11, -depth * .22);
  // Planned towns skip the street-lamp loop; occasional frontage lamps cover that path too.
  if (w > .3 && R() < .18) lamp(K, F.sub(-w * .4, 0, d / 2 - .025));
}

function zoneOf(dist, rank) { return dist < .65 + rank * .4 ? 0 : dist < 1.5 + rank * .65 ? 1 : 2; }
function lot(dist, rank, R) {
  const zone = zoneOf(dist, rank), wide = zone === 0;
  return { zone, w: (wide ? .48 : .34) + R() * .12, d: .4 + R() * .12,
    storeys: zone === 2 ? 1 + (R() < .4 ? 1 : 0) : 2 + (R() < .45 ? 1 : 0),
    gap: zone === 2 ? .07 : .012, back: .025 };
}

function cinema(K, F, w, d, winter) {
  const depth = d * .66, z = d * .18 + .01, h = SH * 2;
  faceBox(K, F, 'twenties_facade_brick', w, h, depth, 0, -.025, -d * .15);
  flatRoof(K, F.sub(0, 0, -d * .15), w, depth, h - .025, winter);
  // Stepped ivory front and three vertical gilt ribs identify the deco silhouette.
  box(K, F, IVORY, w, h + .08, .07, 0, -.025, z);
  box(K, F, IVORY, w * .66, h + .18, .08, 0, -.025, z);
  box(K, F, IVORY, w * .32, h + .28, .09, 0, -.025, z);
  for (let i = -1; i <= 1; i++) {
    box(K, F, '#263c3b', w * .09, .3, .012, i * w * .19, .34, z + .05);
    box(K, F, GOLD, .018, .36 + (i === 0 ? .1 : 0), .016, i * w * .19, .32, z + .06);
  }
  faceBox(K, F, 'twenties_shopfront', w * .8, SH, .015, 0, -.025, z + .051, 7);
  const mz = z + d * .11;
  box(K, F, '#263c3b', w * .9, .11, d * .32, 0, .23, mz);
  box(K, F, GOLD, w * .94, .02, d * .34, 0, .22, mz);
  box(K, F, GOLD, w * .94, .02, d * .34, 0, .34, mz);
  // Warm marquee panels and discrete bulbs, not unreadable micro-lettering.
  box(K, F, '#c4b494!e', w * .84, .06, .012, 0, .255, mz + d * .16);
  for (let i = 0; i < 9; i++) box(K, F, '#edce86!e', .013, .013, .012, (i / 8 - .5) * w * .84, .225, mz + d * .17);
  for (const sx of [-1, 1]) lamp(K, F.sub(sx * w * .45, 0, d * .43));
}

function waterTank(K, F, y, winter) {
  for (const x of [-.11, .11]) for (const z of [-.11, .11]) box(K, F, IRON, .022, .29, .022, x, y, z);
  for (const z of [-.11, .11]) {
    const g = new THREE.BoxGeometry(.018, .36, .018); g.rotateZ(.65); g.translate(0, y + .14, z); K.push(IRON, F.apply(g));
    const g2 = new THREE.BoxGeometry(.018, .36, .018); g2.rotateZ(-.65); g2.translate(0, y + .14, z); K.push(IRON, F.apply(g2));
  }
  cyl(K, F, 'wood_v', .16, .16, .25, 0, y + .28, 0, 10);
  for (const dy of [.3, .48]) cyl(K, F, IRON, .164, .164, .018, 0, y + dy, 0, 10);
  spire(K, F, winter ? 'roof_snow' : 'twenties_roof_tar', .18, .09, 0, y + .53, 0, 10);
}

function warehouse(K, F, sz, big, rank, winter) {
  const w = sz * .86, d = sz * .64, h = SH * (big ? 3 : 2);
  faceBox(K, F, 'twenties_facade_brick', w, h, d, 0, -.025, 0);
  flatRoof(K, F, w, d, h - .025, winter);
  box(K, F, 'twenties_brownstone', w * .8, .06, .14, 0, -.025, d / 2 + .06);
  for (const x of [-w * .23, w * .23]) {
    box(K, F, IRON, w * .22, .23, .012, x, .035, d / 2 + .007);
    box(K, F, 'wood_v', w * .18, .2, .015, x, .035, d / 2 + .012);
  }
  waterTank(K, F.sub(-w * .27, 0, -d * .12), h, winter);
  cyl(K, F, 'twenties_brick', .07, .05, .8, w * .32, h, -d * .25, 8);
  cyl(K, F, 'twenties_brownstone', .065, .065, .06, w * .32, h + .75, -d * .25, 8);
}

function church(K, F, w, d, big, rank, winter) {
  const tw = Math.min(.25, w * .25), h = big ? .55 : .4, th = big ? .95 : .75;
  const roof = winter ? 'roof_snow' : 'twenties_roof_slate', nave = F.sub(tw / 2, 0, 0);
  box(K, nave, 'twenties_brick', w - tw, h, d, 0, -.025, 0);
  gable(K, nave, roof, w - tw, d, h - .025, .95, .025, 'twenties_brick');
  const t = F.sub(-w / 2 + tw / 2, 0, 0);
  box(K, t, 'twenties_brick', tw, th, tw, 0, -.025, 0);
  cornice(K, t, tw, tw, th - .03); spire(K, t, roof, tw * .65, .4, 0, th + .015, 0, 4);
  box(K, t, IRON, .08, .12, .012, 0, th - .19, tw / 2 + .006);
  box(K, t, '#493b39', .08, .17, .012, 0, -.025, tw / 2 + .006);
  const n = Math.max(2, Math.round((w - tw) / .2));
  for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
    const x = -w / 2 + tw + (i + .5) * (w - tw) / n;
    box(K, F, STONE, .07, .2, .012, x, .09, side * (d / 2 + .002));
    box(K, F, GLASS, .045, .17, .015, x, .1, side * (d / 2 + .007));
    box(K, F, GOLD, .008, .17, .018, x, .1, side * (d / 2 + .009));
  }
}

function centre(K, F, winter) {
  // Short tram-stop vignette within the square, not a disconnected town-wide rail overlay.
  faceBox(K, F, 'twenties_street', .8, .025, .6, 0, -.012, 0, 16);
  for (const z of [-.065, .065]) box(K, F, '#9d917d', .8, .008, .008, 0, .014, z);
  const t = F.sub(-.05, 0, 0);
  box(K, t, IRON, .44, .025, .15, 0, .012, 0);
  box(K, t, '#795049', .46, .12, .16, 0, .035, 0);
  box(K, t, GOLD, .46, .012, .165, 0, .15, 0);
  for (const z of [-.082, .082]) for (let i = 0; i < 5; i++) box(K, t, GLASS, .056, .065, .008, -.16 + i * .08, .075, z);
  for (const x of [-.14, .14]) for (const z of [-.075, .075]) box(K, t, IRON, .045, .035, .015, x, -.005, z);
  box(K, t, winter ? 'roof_snow' : 'twenties_roof_tar', .49, .035, .19, 0, .162, 0);
  cyl(K, t, IRON, .006, .006, .16, 0, .19, 0, 4);
  for (const x of [-.31, .31]) lamp(K, F.sub(x, 0, .24));
}

export const TWENTIES = {
  name: 'jazz_age', roofs: () => 'twenties_roof_slate', house,
  hW: [.34, .38, .42, .46, .5], hD: [.36, .4, .44, .48, .5], lot, zoneOf, lamp,
  castle: warehouse, hall: cinema, church, centre,
  walls: null, noWalls: true, stalls: false, plaza: 'paved',
  windmill: false, watermill: false, lighthouse: true, stoneKey: 'twenties_brick', millRoof: 'twenties_roof_tar',
};
