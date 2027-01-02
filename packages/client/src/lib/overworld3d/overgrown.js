// The overgrown city (kit variant 'overgrown': a zombie apocalypse and other fallen worlds of today). The wasteland's
// ways stay (broken roads, bunkers, trading posts, ruin fields), but what stands is the town of today left to nature:
//  - settlements are holdouts: the modern town's houses, terraces and blocks, boarded up and patched, rooftop water
//    tanks and gardens, behind a barricade of sheet, containers and wrecks, a camp on the old square;
//  - the ruins round them are the dead city: office and brick towers with black broken windows and ivy up their faces,
//    some with their tops fallen in, and whole suburbs of empty houses, roofs caved, yards gone to scrub.
// User question 2027-01-01: "are they forced to play in a Mad Max looking world?"
import * as THREE from 'three';
import { box, cyl } from './kit.js';
import { MODERN, panel } from './modern.js';
import { clump, trunk } from './trees.js';

const SH = .26;   // a storey, as modern.js
const IVY_GREEN = ['#3e5a2a', '#4a6a30', '#56763a', '#3a5230'];
let IVY = IVY_GREEN, BED = ['#4a6a34', '#5a7a3a'], LOOK = 'overgrown';
/** The ruined city's climbing growth by look (scene.js sets it per world): ivy when overgrown, drifted snow and hoarfrost
 *  when frozen, dark weed and silt lines when flooded. Rooftop beds and yard rows follow (under snow when frozen). */
export function setRuinLook(variant) {
  LOOK = variant;
  IVY = variant === 'frozen' ? ['#e8eef0', '#dce4e8', '#ccd6dc', '#f2f6f8'] : variant === 'flooded' ? ['#3a4634', '#46503a', '#4e5a40', '#34402e'] : IVY_GREEN;
  BED = variant === 'frozen' ? ['#e4eaee', '#dae2e6'] : ['#4a6a34', '#5a7a3a'];
}
const GRIME = ['#c8c2b0', '#b8b4a4', '#aaa89a', '#bcb2a0'];
const FACADES = ['modern_facade_office', 'modern_facade_brick', 'modern_facade_concrete', 'modern_facade_concrete'];

/** Everything a call adds to the kit under a glowing key ('…!e') moves to an unlit dark pane: nobody lives there. */
/** The looks of the ruined city of today (kit variants): overgrown (zombie), frozen (nuclear winter), flooded (drowned world). */
export const RUINED_CITY = new Set(['overgrown', 'frozen', 'flooded']);
export const ruinedCity = (data) => RUINED_CITY.has(data?.variant);

export function unlit(K, draw) {
  const before = new Map([...K.b].map(([k, a]) => [k, a.length]));
  draw();
  for (const [k, a] of K.b) { if (!k.endsWith('!e')) continue; const n = before.get(k) ?? 0; if (a.length <= n) continue;
    const moved = a.splice(n); let dark = K.b.get('#242428'); if (!dark) K.b.set('#242428', (dark = [])); dark.push(...moved); }
}

/** Ivy up a box's walls (w x d, h tall, standing at y0 in frame F): curtains of green from the ground, ragged at the
 *  top, thick on some faces, none on others; `amount` 0..1. */
export function ivy(K, F, w, d, h, R, amount = .6, y0 = -.05) {
  const faces = [[0, d / 2, w, 0], [0, -d / 2, w, 0], [w / 2, 0, d, 1], [-w / 2, 0, d, 1]];
  for (const [cx, cz, span, side] of faces) { if (R() > amount + .15) continue;
    const n = 1 + Math.floor(R() * (1 + amount * 3));
    for (let i = 0; i < n; i++) { const cw = Math.min(span * .9, .08 + R() * .22 * (.5 + amount)), off = (R() - .5) * (span - cw), top = h * Math.min(1, .15 + R() * (.35 + amount * .6));
      const key = IVY[Math.floor(R() * IVY.length)];
      // a flat mat of leaves on the wall, then lumps of leaves up it, thinning toward the top, so it reads as growth
      box(K, F, key, side ? .012 : cw * .8, top * .8, side ? cw * .8 : .012, cx + (side ? Math.sign(cx) * .006 : off), y0, cz + (side ? off : Math.sign(cz) * .006));
      const step = Math.max(.045, top / 18); let y = y0;
      for (let ww = cw; y < y0 + top; y += step * (.8 + R() * .5)) { const t = (y - y0) / top, rr = ww * (.6 - t * .3) + .018, jit = (R() - .5) * ww * .5;
        K.push(IVY[Math.floor(R() * IVY.length)], F.apply(clump(rr, side ? cx + Math.sign(cx) * .01 : cx + off + jit, y, side ? cz + off + jit : cz + Math.sign(cz) * .01, Math.floor(R() * 999), .8, 0))); }
      // leafy masses: a bush at the foot and lumps along the ragged top, standing out from the wall
      const out = (q) => (side ? [cx + Math.sign(cx) * q, cz + off] : [cx + off, cz + Math.sign(cz) * q]);
      { const [bx, bz] = out(.03); K.push(key, F.apply(clump(.05 + R() * .04, bx, y0 + .02, bz, Math.floor(R() * 999), .8, 0))); }
      for (let k = 0, m = 1 + Math.floor(R() * 2); k < m; k++) { const [bx, bz] = out(.012), t = y0 + top * (.55 + R() * .45); K.push(key, F.apply(clump(.03 + R() * .03, bx + (side ? 0 : (R() - .5) * cw), t, bz + (side ? (R() - .5) * cw : 0), Math.floor(R() * 999), .9, 0))); } } }
}
// a small tree or bush grown on a roof or out of a gap
function sprout(K, F, x, y, z, R, s = 1) {
  const f = F.sub(x, y, z, R() * 6); K.push('bark', f.apply(trunk(.012 * s, .008 * s, .1 * s)));
  K.push('leaves', f.apply(clump(.07 * s, 0, .12 * s, 0, Math.floor(R() * 999), .85, 1)));
}
// a broken pane pattern: black holes across the storeys of one face
function broken(K, F, w, h, z, R, share = .35) {
  const cols = Math.max(2, Math.round(w / .09)), rows = Math.max(1, Math.floor(h / SH));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (R() < share) box(K, F, '#101014', w / cols * .7, .08, .006, -w / 2 + (c + .5) * w / cols, r * SH + .07, z);
}
// boards nailed over a shopfront or a window: a few planks, some askew
export function boards(K, F, w, h, x, y, z, R, rot = 0) {
  const n = Math.max(2, Math.round(h / .035));
  for (let i = 0; i < n; i++) if (R() < .85) { const g = new THREE.BoxGeometry(w * (.9 + R() * .2), .022, .008); g.rotateZ((R() - .5) * .25); if (rot) g.rotateY(rot); g.translate(x, y + (i + .5) * h / n, z); K.push('board', F.apply(g)); }
}

/**
 * A dead tower: an office, brick or concrete block left for years. Grimy, never lit; black broken panes; ivy up its
 * faces; the ground floor boarded or gaping; sometimes its top storeys fallen in to one side, with trees on the roof.
 */
export function deadTower(K, F, w, d, storeys, R) {
  const fac = FACADES[Math.floor(R() * FACADES.length)], key = `${fac}${GRIME[Math.floor(R() * GRIME.length)]}!d`, h = storeys * SH;
  waterline(K, F, w, d);
  const fallen = storeys >= 5 && R() < .35, keep = fallen ? Math.max(3, Math.round(storeys * (.45 + R() * .3))) : storeys, hk = keep * SH;
  box(K, F, 'concrete#a8a49a', w, SH, d, 0, -.05, 0);                          // the ground floor
  box(K, F, key, w, hk - SH + .05, d, 0, SH - .05, 0);
  if (fallen) {   // the rest of the floors stand only on one side, stepped down, and their slabs hang
    const sx = R() < .5 ? -1 : 1, steps = storeys - keep; let cw = w * .6;
    for (let s = 0; s < steps; s++) { cw *= .7 + R() * .2; if (cw < .12) break; box(K, F, key, cw, SH, d * (.7 + R() * .3), sx * (w - cw) / 2, hk - .05 + s * SH, 0); }
    const g = new THREE.BoxGeometry(w * .5, .03, d * .8); g.rotateZ(sx * -.5); g.translate(-sx * w * .2, hk + .02, 0); K.push('concrete_dark', F.apply(g));
    for (let i = 0; i < 6; i++) { const q = new THREE.DodecahedronGeometry(.05 + R() * .07, 0); q.scale(1.4, .5, 1); q.translate((R() - .5) * (w + .5), -.03, (R() < .5 ? -1 : 1) * (d / 2 + R() * .3)); K.push(R() < .5 ? 'concrete' : 'rubble', F.apply(q)); }
  }
  box(K, F, 'modern_roof_flat#8a8a78', w + .02, .03, d + .02, 0, hk - .05, 0);
  for (const z of [d / 2 + .004, -d / 2 - .004]) broken(K, F, w * .94, hk - SH, z, R, .25 + R() * .35);
  { const f2 = F.sub(0, SH - .05, 0, Math.PI / 2); for (const z of [w / 2 + .004, -w / 2 - .004]) broken(K, f2, d * .94, hk - SH, z, R, .2 + R() * .3); }
  // the street front: boarded, or the glass gone to a black gap
  if (R() < .6) { box(K, F, '#1a1a1e', w * .9, SH * .8, .01, 0, -.05, d / 2 + .003); boards(K, F, w * .8, SH * .6, 0, -.02, d / 2 + .012, R); }
  else panel(K, F, '#141418', w * .92, SH * .85, .01, 0, -.05, d / 2 + .003);
  ivy(K, F, w, d, hk, R, .35 + R() * .6);
  for (let i = 0, n = Math.floor(R() * 4); i < n; i++) sprout(K, F, (R() - .5) * w * .7, hk - .02, (R() - .5) * d * .7, R, .8 + R() * .6);
}

/** An empty house of the suburbs: the modern detached house, unlit, yard gone wild, ivy, sometimes a caved roof. */
export function deadHouse(K, F, w, d, R, winter) {
  unlit(K, () => MODERN.house(K, F, w, d, 1, { R, winter, zone: 2 })); waterline(K, F, w * .92, d * .92);
  const hw = Math.min(.42, w * .62), hd = Math.min(.34, d * .5);
  if (R() < .35) { const g = new THREE.BoxGeometry(hw * (.3 + R() * .25), .05, hd * .45); g.translate((R() - .5) * hw * .3, .3 + R() * .05, (R() - .5) * hd * .2); K.push('#18161a', F.apply(g)); }   // a hole in the roof
  if (R() < .5) boards(K, F, .08, .08, (R() < .5 ? -1 : 1) * hw * .3, .05, d / 2 - .12 + .006, R);
  ivy(K, F.sub(0, 0, d / 2 - hd / 2 - .12, 0), hw, hd, SH, R, .5 + R() * .4);
  // the yard: scrub and saplings where the lawn was
  for (let i = 0, n = 2 + Math.floor(R() * 4); i < n; i++) { const x = (R() - .5) * w * .9, z = (R() < .5 ? -1 : 1) * (d * .32 + R() * d * .15);
    if (R() < .6) K.push(IVY[Math.floor(R() * IVY.length)], F.apply(clump(.04 + R() * .05, x, .03, z, Math.floor(R() * 999), .7, 0))); else sprout(K, F, x, -.04, z, R, 1 + R()); }
}

/** The drowned world: a pale silt line and a ring of scum where the standing water (flood level .22, scene.js) meets a
 *  building of w x d, so each house reads as standing IN the water, not on a teal ground. */
function waterline(K, F, w, d) {
  if (LOOK !== 'flooded') return; const lift = .22 - F.m.elements[13]; if (lift < .005 || lift > 1.2) return;
  for (const [x, z, a, b] of [[0, d / 2, w + .03, .012], [0, -d / 2, w + .03, .012], [w / 2, 0, .012, d], [-w / 2, 0, .012, d]]) {
    box(K, F, '#9aa89a', a, .008, b, x, lift - .004, z);                                  // the ring of scum at the surface
    box(K, F, '#5a5e50', a - .004, .03, b - .002, x, lift + .004, z); }                    // the wet stain above it
}

// ---- the holdouts (settlements)
function holdHouse(K, F, w, d, storeys, c) {
  MODERN.house(K, F, w, d, storeys, c); const R = c.R; waterline(K, F, w * .92, d * .92);
  // the drowned world: a skiff tied up at the front door where the water stands over the street (flood level .22, scene.js)
  if (LOOK === 'flooded') { const lift = .22 - F.m.elements[13]; if (lift > .03 && R() < .6) { const x = (R() - .5) * w * .5, z = d / 2 + .16, t = R() < .5 ? 0 : .3;
    const S = F.sub(x, lift - .03, z, t); box(K, S, 'wood', .34, .06, .13, 0, 0, 0); box(K, S, '#3a2e24', .28, .02, .09, 0, .035, 0); box(K, S, 'wood', .04, .015, .13, .05, .05, 0); } }
  if (c.zone === 0 || c.zone === 1) { const h = storeys * SH;
    boards(K, F, w * .85, SH * .6, 0, -.03, d / 2 + .014, R);                   // the street front boarded against the dead
    if (R() < .5) { cyl(K, F, 'corr_grey', .05, .05, .09, (R() - .5) * w * .5, h, (R() - .5) * d * .4, 8); }   // a rain tank on the roof
    if (R() < .45) for (let i = 0; i < 2; i++) box(K, F, BED[0], w * .3, .025, .08, (R() - .5) * w * .3, h, -d * .3 + i * .12);   // rooftop beds
    if (R() < .3) ivy(K, F, w, d, h, R, .25);
    return; }
  if (R() < .35) tarp(K, F, w, d, R);
  if (R() < .6) boards(K, F, .09, .09, (R() < .5 ? -1 : 1) * .1, .04, d / 2 - .1, R);
  if (R() < .5) for (let i = 0; i < 3; i++) box(K, F, BED[1], w * .5, .02, .035, 0, -.045, -d / 2 + .1 + i * .06);   // vegetable rows in the back yard
  if (R() < .3) ivy(K, F, w * .6, d * .5, SH, R, .3);
}
// a blue tarp roped over a leaking roof (the detached house's roof sits toward the lot's front, modern.js detached())
function tarp(K, F, w, d, R) {
  const hw = Math.min(.42, w * .62), hd = Math.min(.34, d * .5), hz = d / 2 - hd / 2 - .12, g = new THREE.BoxGeometry(hw * (.3 + R() * .2), .006, hd * .42);
  const sz = R() < .5 ? 1 : -1; g.rotateX(sz * .62); g.translate((R() - .5) * hw * .3, SH * .95 + .07, hz + sz * hd * .2);
  K.push(['#3a62a8', '#2e5a9a', '#4a6a8a', '#8a7a4a'][Math.floor(R() * 4)], F.apply(g));
}
// the old square is the camp: tents round a fire drum, a water tank on legs, crates
function camp(K, F) {
  cyl(K, F, 'corr_rust', .05, .05, .1, 0, -.05, 0, 8); box(K, F, '#ff9a40!e', .06, .02, .06, 0, .05, 0);
  const TENT = ['cloth_linen#6a8ab8', 'cloth_teal#8aa098', 'cloth_linen#7a8a5a', 'cloth_red#b07a60'];
  for (let i = 0; i < 5; i++) { const a = i * 1.26 + .3, r = .34, g = new THREE.ConeGeometry(.11, .13, 4); g.rotateY(Math.PI / 4); g.scale(1.3, 1, 1); g.rotateY(-a); g.translate(Math.cos(a) * r, .015, Math.sin(a) * r); K.push(TENT[i % TENT.length], F.apply(g)); }
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(K, F, 'iron', .01, .18, .01, .5 + sx * .05, -.05, -.2 + sz * .05);
  cyl(K, F, 'corr_grey', .08, .08, .1, .5, .13, -.2, 10);
  for (let i = 0; i < 3; i++) box(K, F, 'wood', .07, .06, .07, -.45 + i * .08, -.05, .22);
}

/** Nuclear winter's landmark where the fallen city had its stadium: the cracked cooling towers of the plant that failed,
 *  their concrete stained, one broken open at the rim, snow drifted at their feet (panel 2027-01-01). */
function coolingTowers(K, F, sz, big) {
  const n = big ? 2 : 1;
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * sz * .5, r = sz * .2, h = sz * .62, pts = [];
    for (let k = 0; k <= 10; k++) { const t = k / 10; pts.push(new THREE.Vector2(r * (1 - .38 * Math.sin(Math.PI * Math.min(1, t * 1.15))), t * h)); }
    const g = new THREE.LatheGeometry(pts, 20, 0, i === 0 ? Math.PI * 1.78 : Math.PI * 2); g.translate(x, 0, 0); K.push('#a8a49c', F.apply(g));   // the first one broken open on its far side
    const gi = g.clone(); gi.scale(-1, 1, 1); gi.translate(2 * x, 0, 0); K.push('#5a5650', F.apply(gi));   // its dark inside face
    box(K, F, '#3a3834', .012, h * .5, .012, x + r * .78, h * .15, r * .35);   // a crack down the shell
    box(K, F, '#eef2f4', r * 2.2, .02, r * 2.2, x, -.03, 0); }   // snow drifted round the foot
}
/** The settlement style for an overgrown world: modern.js's town, held and patched, behind the wasteland's barricade. */
export function overgrownStyle(scrap) {
  return {
    ...MODERN, name: 'overgrown', house: holdHouse, walls: scrap.walls, get noWalls() { return LOOK === 'flooded'; },   // the drowned holdouts have no wall: the water is their moat
    centre: camp, fill: scrap.fill, get castle() { return LOOK === 'frozen' ? coolingTowers : MODERN.castle; },
    lamp: null, turbine: null, lighthouse: false, ship: null, stoneKey: 'concrete',
  };
}
