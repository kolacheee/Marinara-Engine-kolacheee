// @ts-nocheck
// The Victorian town (kit variant 'victorian', a period over the 1920s): the same brick and brownstone rows, but the
// skyline is mill chimneys with their smoke, the big building a textile mill, the hall a town hall under a clock tower,
// the square a fountain between gas lamps and a cab stand, and the brick darker with soot.
import * as THREE from 'three';
import { box, gable, cyl, spire, TD } from './kit.js';
import { TWENTIES } from './twenties.js';

const SH = 7 / TD, STONE = '#b4a88c', IRON = '#2a2c34', SOOT = '#6a4a40', SMOKE = '#5c5a58';

/** A plume of coal smoke leaning downwind from a chimney top. */
function smoke(K, F, x, y, z, n = 5) {
  for (let i = 0; i < n; i++) { const g = new THREE.IcosahedronGeometry(.06 + i * .03, 0); g.translate(x + i * .07, y + .05 + i * .07, z - i * .02); K.push(i < 2 ? '#48464a' : SMOKE, F.apply(g)); }
}

/** A mill chimney: square brick base, a tall tapering round stack, a banded cap, smoke. */
function stack(K, F, x, z, h) {
  box(K, F, SOOT, .14, .16, .14, x, -.025, z);
  cyl(K, F, SOOT, .07, .045, h, x, .13, z, 8);
  cyl(K, F, '#4a3430', .06, .06, .04, x, .13 + h - .02, z, 8);
  smoke(K, F, x, .15 + h, z);
}

/** The textile mill: a long block of many storeys and tall windows, a tower at one end, a chimney beside it. */
function mill(K, F, sz, big, rank, winter) {
  const w = sz * .9, d = sz * .45, floors = big ? 5 : 4, h = floors * SH;
  box(K, F, SOOT, w, h, d, 0, -.025, 0);
  for (let f = 0; f < floors; f++) for (const s of [-1, 1]) for (let i = 0; i < Math.round(w / .07); i++) box(K, F, (f + i) % 5 ? '#3a4448' : '#d8b870!e', .035, SH * .55, .006, -w / 2 + .035 + i * .07, f * SH + .02, s * (d / 2 + .003));
  gable(K, F, winter ? 'roof_snow' : 'twenties_roof_slate', w, d, h - .025, .5, .02, SOOT);
  const t = F.sub(-w / 2 + .08, 0, d / 2 - .02); box(K, t, SOOT, .16, h + .2, .16, 0, -.025, 0); box(K, t, STONE, .18, .03, .18, 0, h + .17, 0); spire(K, t, winter ? 'roof_snow' : 'twenties_roof_slate', .12, .12, 0, h + .2, 0, 4);
  stack(K, F, w / 2 + .14, -d * .2, h + (big ? 1 : .8));   // beside the mill and taller than it, so the stack reads over the roofs
  if (big) stack(K, F, -w / 2 - .12, -d * .3, h + .7);
}

/** The town hall: a stone-dressed front of three storeys, a portico, and a clock tower over the middle with a lantern. */
function townHall(K, F, w, d, winter) {
  const W = w * .9, D = d * .7, h = SH * 3;
  box(K, F, '#8a5444', W, h, D, 0, -.025, 0);
  box(K, F, STONE, W + .01, .03, D + .01, 0, h - .03, 0); box(K, F, STONE, W * .4, h * .7, .04, 0, -.025, D / 2 + .02);
  for (let i = 0; i < 4; i++) cyl(K, F, STONE, .012, .012, h * .6, -W * .15 + i * W * .1, -.025, D / 2 + .05, 6);
  gable(K, F, winter ? 'roof_snow' : 'twenties_roof_slate', W, D, h - .02, .55, .02, '#8a5444');
  const t = F.sub(0, h, 0); box(K, t, STONE, .16, .34, .16, 0, 0, 0);
  for (const [x, z, r] of [[0, .081, 0], [0, -.081, 0], [.081, 0, Math.PI / 2], [-.081, 0, Math.PI / 2]]) { const g = new THREE.CircleGeometry(.05, 12); if (r) g.rotateY(r); g.translate(x, .24, z); K.push('#ece4cc', t.apply(g)); }
  box(K, t, IRON, .1, .1, .1, 0, .34, 0); spire(K, t, winter ? 'roof_snow' : '#3a4a48', .08, .16, 0, .44, 0, 4);
}

/** The square: a stone fountain in a basin, gas lamps at its corners, a hansom cab at the stand. */
function centre(K, F, winter) {
  cyl(K, F, STONE, .22, .22, .05, 0, -.03, 0, 14); cyl(K, F, winter ? '#dfe6ea' : '#3a5a6a', .19, .19, .01, 0, .015, 0, 14);
  cyl(K, F, STONE, .04, .05, .16, 0, -.01, 0, 8); cyl(K, F, STONE, .1, .07, .03, 0, .14, 0, 10); cyl(K, F, STONE, .02, .02, .08, 0, .16, 0, 6);
  for (const [x, z] of [[-.32, -.32], [.32, -.32], [-.32, .32], [.32, .32]]) TWENTIES.lamp(K, F.sub(x, 0, z));
  const c = F.sub(.45, 0, .05);   // the cab: a black box on two big wheels, the horse in front
  box(K, c, '#1e1e22', .08, .08, .1, 0, .04, 0); box(K, c, '#1e1e22', .1, .012, .12, 0, .12, 0);
  for (const s of [-1, 1]) { const g = new THREE.TorusGeometry(.045, .006, 4, 12); g.rotateY(Math.PI / 2); g.translate(s * .05, .045, .01); K.push(IRON, c.apply(g)); }
  box(K, c, '#5a3e2c', .035, .05, .1, 0, .03, .12); box(K, c, '#5a3e2c', .03, .04, .04, 0, .07, .17);
}

// terraced rows: in the town and the inner streets the houses stand wall to wall along the street (panel 2027-01-01: detached
// brick cubes one by one read as a suburb, not a Victorian town)
const lot = (dist, rank, R) => { const L = TWENTIES.lot(dist, rank, R); if (L.zone < 2) { L.gap = .002; L.w = Math.max(.3, L.w * .85); } return L; };
export const VICTORIAN = { ...TWENTIES, name: 'victorian', lot, castle: mill, hall: townHall, centre };
