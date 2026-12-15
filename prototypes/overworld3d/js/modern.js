// Modern settlement style (modern day, modern supernatural): a downtown of brick, office and concrete blocks with flat
// roofs and shopfronts, a ring of brick terraces and small apartment blocks, then suburbs of detached houses (siding,
// shingle roofs, a garage, a driveway with a car, a hedge and a yard tree) set back on lawns. Landmarks: a stadium, a
// brick church with a steeple, a stone town hall with a portico; a harbour with container cranes; wind turbines.
// Textures from Codex (codex/modern, copied into assets/m as modern_*.png).
import * as THREE from 'three';
import { Frame, box, gable, hip, cyl, spire } from './kit.js';
import { clump, trunk } from './trees.js';

const SIDING = ['modern_siding_white', 'modern_siding_white', 'modern_siding_blue', 'modern_siding_yellow'];
const SHINGLE = ['modern_shingles_grey', 'modern_shingles_brown'];
const CARS = ['b8402e', '3a5a8a', 'd8d4c8', '2a2c30', '8a8c88', '5a7048', 'c8a040'];
const SH = .26;   // storey height

// a box whose every face shows the whole texture once (signs, shopfronts, container sides)
export function panel(K, F, key, w, h, d, x, y, z, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(x, y + h / 2, z); K.push(key, F.apply(g));
}
export function car(K, F, x, z, ang, seed, y = 0) {
  const f = F.sub(x, y, z, ang), c = 'modern_car_paint#' + CARS[seed % CARS.length];
  box(K, f, c, .2, .05, .09, 0, .015, 0); box(K, f, c, .11, .04, .08, -.01, .065, 0);
  box(K, f, '#28323a', .112, .03, .082, -.01, .07, 0);                  // glass band
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, f, '#16161a', .04, .03, .012, sx * .06, 0, sz * .042);
}
function streetTree(K, F, x, z, seed, winter, s = 1) {
  const f = F.sub(x, 0, z, 0), t = trunk(.02 * s, .014 * s, .2 * s); K.push('bark', f.apply(t));
  if (!winter) K.push('leaves', f.apply(clump(.12 * s, 0, .26 * s, 0, seed, .9, 1)));
}
// flat roof: a parapet slab with the membrane texture, rooftop units
function flatRoof(K, F, w, d, y, R, winter) {
  box(K, F, winter ? 'roof_snow' : 'modern_roof_flat', w + .02, .03, d + .02, 0, y, 0);
  for (const [x, z, ww, dd] of [[0, -d / 2, w + .02, .02], [0, d / 2, w + .02, .02], [-w / 2, 0, .02, d], [w / 2, 0, .02, d]]) box(K, F, 'concrete', ww, .05, dd, x, y, z);
  if (R() < .7) box(K, F, 'iron', .1, .06, .08, (R() - .5) * w * .5, y + .03, (R() - .5) * d * .4);
  if (R() < .4) box(K, F, 'concrete', .12, .1, .12, (R() - .5) * w * .4, y + .03, -d * .2);
}
// downtown: a tall block. facade keys carry their own storey module (TSIZE), so floors line up with SH
function tower(K, F, w, d, storeys, R, c) {
  const p = R(), key = p < .4 ? 'modern_facade_office' : p < .75 ? 'modern_facade_brick' : 'modern_facade_concrete';
  const h = storeys * SH; box(K, F, key, w, h - SH + .05, d, 0, SH - .05, 0); { const g = K.b.get(key).at(-1), uv = g.attributes.uv, du = Math.floor(R() * 8) / 8; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) + du); }
  // ground floor: shopfronts on the street side, plain sides
  box(K, F, key === 'modern_facade_brick' ? 'modern_brick_red' : 'concrete', w, SH, d, 0, -.05, 0);
  const n = Math.max(1, Math.round(w / .34));
  for (let i = 0; i < n; i++) panel(K, F, 'modern_shopfront', w / n - .01, SH * .9, .012, -w / 2 + (i + .5) * w / n, -.05, d / 2 + .004);
  flatRoof(K, F, w, d, h, R, c.winter);
  // a setback crown on the tallest
  if (storeys >= 6 && R() < .6) { const s2 = Math.max(2, Math.floor(storeys / 3)); box(K, F, key, w * .6, s2 * SH, d * .6, 0, h, 0); flatRoof(K, F, w * .6, d * .6, h + s2 * SH, R, c.winter);
    if (R() < .5) cyl(K, F, 'iron', .008, .008, .35, 0, h + s2 * SH, 0, 4); }
}
// the middle ring: brick terraces (2-3 storeys, flat roof with a cornice) and small concrete apartment blocks
function terrace(K, F, w, d, storeys, R, c) {
  if (R() < .3) { const h = storeys * SH; box(K, F, 'modern_facade_concrete', w, h, d, 0, -.05, 0); flatRoof(K, F, w, d, h - .05, R, c.winter); return; }
  const h = storeys * SH; box(K, F, 'modern_facade_brick', w, h, d, 0, -.05, 0);
  box(K, F, 'limestone', w + .02, .025, d + .02, 0, h - .05, 0);
  if (R() < .5) panel(K, F, 'modern_shopfront', w - .04, SH * .9, .012, 0, -.05, d / 2 + .004);
  else box(K, F, '#3a2e26', .07, .14, .012, (R() - .5) * w * .5, -.05, d / 2 + .004);
  if (R() < .5) gable(K, F, c.winter ? 'roof_snow' : 'roof_slate', w, d, h - .03, .6, .02, 'modern_brick_red');
  else flatRoof(K, F, w, d, h - .02, R, c.winter);
}
// suburbs: a detached house on its lot (lot w x d; the house sits toward the front, driveway on one side)
function detached(K, F, w, d, R, c) {
  const side = R() < .5 ? 1 : -1, hw = Math.min(.42, w * .62), hd = Math.min(.34, d * .5), hx = -side * (w / 2 - hw / 2 - .02), hz = d / 2 - hd / 2 - .12;
  const storeys = R() < .45 ? 2 : 1, h = storeys * SH * .95 + .05, wall = SIDING[Math.floor(R() * SIDING.length)], roof = c.winter ? 'roof_snow' : SHINGLE[Math.floor(R() * 2)];
  const H = F.sub(hx, 0, hz, 0);
  box(K, H, 'concrete', hw + .02, .05, hd + .02, 0, -.05, 0);
  box(K, H, wall, hw, h, hd, 0, -.02, 0);
  if (R() < .6) gable(K, H, roof, hw, hd, h - .03, .75, .05, wall); else hip(K, H, roof, hw, hd, h - .03, hd * .4, .05);
  // windows with white trim, a front door, a porch roof on some
  for (let s = 0; s < storeys; s++) for (const x of [-hw * .3, hw * .3]) { box(K, H, '#e8e4d8', .085, .09, .008, x, s * SH * .95 + .08, hd / 2 + .002); box(K, H, R() < .35 ? '#3a2e24!e' : '#3a4a58', .065, .07, .01, x, s * SH * .95 + .09, hd / 2 + .003); }
  box(K, H, R() < .5 ? '#7a3a2a' : '#2e3a4a', .06, .12, .01, 0, -.02, hd / 2 + .004);
  if (R() < .5) { box(K, H, roof, hw * .5, .02, .08, 0, .12, hd / 2 + .04); for (const sx of [-1, 1]) box(K, H, '#e8e4d8', .012, .14, .012, sx * hw * .22, -.02, hd / 2 + .07); }
  if (R() < .5) box(K, H, 'modern_brick_brown', .05, .1, .05, hw * .3, h + .05, -hd * .1);
  // garage beside the house, driveway to the street with a car on it
  const gx = side * (w / 2 - .11), gz = d / 2 - .26;
  if (R() < .75) { box(K, F, wall, .2, .2, .22, gx, -.02, gz - .04); box(K, F, roof, .22, .03, .24, gx, .17, gz - .04); box(K, F, '#d8d4c8', .15, .13, .006, gx, -.02, gz + .072); }
  box(K, F, '#8e8c86', .16, .012, .36, gx, -.045, d / 2 - .18);
  if (R() < .7) car(K, F, gx, d / 2 - .1, Math.PI / 2, Math.floor(R() * 99), -.035);
  // back yard: a hedge or fence along the back, a tree, sometimes a pool or a shed
  if (R() < .35) box(K, F, '#4a6436', w - .04, .1, .05, 0, -.05, -d / 2 + .03);
  if (R() < .75) streetTree(K, F, (R() - .5) * w * .6, -d / 2 + .14, Math.floor(R() * 999), c.winter, .9 + R() * .4);
  else if (R() < .4) box(K, F, '#4a8aa8', .2, .012, .12, (R() - .5) * w * .3, -.045, -d / 2 + .14);
}
function mHouse(K, F, w, d, storeys, c) {
  if (c.zone === 0) return tower(K, F, w, d, storeys, c.R, c);
  if (c.zone === 1) return terrace(K, F, w, d, storeys, c.R, c);
  return detached(K, F, w, d, c.R, c);
}
// zones by distance from the centre and rank: 0 downtown, 1 terraces/apartments, 2 suburbs
function zoneOf(dist, rank) { const core = [0, .6, 2, 2.8, 3.6][rank], mid = core + [1, 1.2, 1.6, 1.8, 2][rank]; return dist < core ? 0 : dist < mid ? 1 : 2; }
// a lot for the street loop: w, d (frontage, depth), storeys, the gap to the next lot and the setback from the street
function lot(dist, rank, R) {
  const z = zoneOf(dist, rank);
  if (z === 0) { const tall = [2, 3, 4, 6, 8][rank]; return { zone: 0, w: .42 + R() * .3, d: .5 + R() * .15, storeys: Math.max(2, Math.round(tall * (1 - dist / ([0, .6, 2, 2.8, 3.6][rank] * 1.6)) * (.6 + R() * .6))), gap: .01, back: .03 };
  }
  if (z === 1) return { zone: 1, w: .3 + R() * .12, d: .4 + R() * .08, storeys: 2 + (R() < .4 ? 1 : 0), gap: 0, back: .05 };
  return { zone: 2, w: .62 + R() * .12, d: .62 + R() * .1, storeys: 1, gap: .04, back: .02 };
}

// ---- landmarks
function stadium(K, F, sz, big, rank, winter) {
  const r = sz * .48, n = 20;
  // the pitch, then a ring of stands (stepped boxes round an oval), floodlight masts at four corners
  box(K, F, '#4a7a3a', r * 1.3, .02, r * .9, 0, -.04, 0); box(K, F, '#e8e8e0', .01, .021, r * .8, 0, -.04, 0);
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = Math.cos(a) * r * .95, z = Math.sin(a) * r * .72, ang = Math.atan2(z / .72, x);
    const f = F.sub(x, 0, z, -a + Math.PI / 2), L = r * .34;
    box(K, f, 'concrete', L, .12, .16, 0, -.05, 0); box(K, f, 'concrete_dark', L, .1, .12, 0, .07, -.03); box(K, f, i % 2 ? '#8a3a34' : '#3a4e7a', L, .08, .08, 0, .17, -.07);
    box(K, f, 'modern_facade_concrete', L, .32, .03, 0, -.05, -.13); }
  for (const sx of [-1, 1]) for (const sz2 of [-1, 1]) { const x = sx * r * 1.02, z = sz2 * r * .82; cyl(K, F, 'iron', .015, .012, .75, x, 0, z, 5); box(K, F, '#e8e4d0!e', .12, .07, .03, x, .72, z, sx * sz2 * .8); }
}
function mChurch(K, F, w, d, big, rank, winter) {
  const h = big ? .55 : .4, tw = big ? .3 : .22, th = big ? 1.1 : .8, roof = winter ? 'roof_snow' : 'roof_slate';
  box(K, F, 'modern_brick_red', w - tw, h, d, tw / 2, -.05, 0); gable(K, F, roof, w - tw, d, h - .07, 1.1, .03, 'modern_brick_red');
  box(K, F, 'modern_brick_red', tw, th, tw, -w / 2 + tw / 2, -.05, 0); box(K, F, 'limestone', tw + .03, .04, tw + .03, -w / 2 + tw / 2, th - .05, 0);
  spire(K, F, roof, tw * .6, big ? .7 : .5, -w / 2 + tw / 2, th - .01, 0, 4);
  const n = Math.round((w - tw) / .2); for (let i = 0; i < n; i++) for (const sz of [1, -1]) box(K, F, i % 2 ? '#2a2a34' : '#3a2e24!e', .045, h * .5, .01, -w / 2 + tw + (i + .5) * (w - tw) / n, h * .15, sz * (d / 2 + .004));
  box(K, F, '#3a2a22', .08, .16, .01, -w / 2 + tw / 2, -.05, tw / 2 + .004);
}
function townHall(K, F, w, d, winter) {
  box(K, F, 'limestone#b8ae9c', w + .1, .05, d + .1, 0, -.05, 0);
  box(K, F, 'limestone#b8ae9c', w, .5, d, 0, 0, 0); box(K, F, 'limestone#b8ae9c', w + .03, .04, d + .03, 0, .5, 0);
  for (let s = 0; s < 2; s++) for (let i = 0; i < 6; i++) box(K, F, s ? '#3a4a58' : '#3a2e24!e', .05, .1, .01, -w / 2 + (i + .5) * w / 6, .08 + s * .22, d / 2 + .004);
  // portico: columns and a pediment
  for (let i = 0; i < 4; i++) cyl(K, F, 'limestone#b8ae9c', .025, .025, .42, -.18 + i * .12, .02, d / 2 + .09, 8);
  box(K, F, 'limestone#b8ae9c', .46, .05, .18, 0, .44, d / 2 + .08); gable(K, F, winter ? 'roof_snow' : 'limestone#b8ae9c', .46, .18, .49, .5, .0);
  box(K, F, 'iron', .22, .14, .22, 0, .54, -.05); spire(K, F, winter ? 'roof_snow' : '#5a8a78', .14, .14, 0, .68, -.05, 10);
  cyl(K, F, 'iron', .006, .006, .5, w / 2 - .06, .54, d / 2 - .06, 4); box(K, F, 'cloth_red', .1, .06, .005, w / 2 - .01, .96, d / 2 - .06);
}
function centre(K, F, winter) {   // a square: fountain, benches, four trees
  cyl(K, F, 'limestone', .16, .16, .05, 0, -.05, 0, 12); cyl(K, F, winter ? '#c8d4e0' : '#5a8aa8', .14, .14, .01, 0, 0, 0, 12); cyl(K, F, 'limestone', .03, .02, .14, 0, -.05, 0, 6);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; streetTree(K, F, Math.cos(a) * .4, Math.sin(a) * .4, i * 31 + 7, winter, 1.1); box(K, F, 'wood', .12, .025, .04, Math.cos(a + .5) * .3, -.02, Math.sin(a + .5) * .3, -a); }
}
export function windTurbine(K, x, y, z, ang) {
  const f = new Frame(x, y - .05, z, ang);
  cyl(K, f, 'plaster_white', .035, .02, 1.3, 0, 0, 0, 8); box(K, f, 'plaster_white', .06, .06, .14, 0, 1.28, 0);
  for (let i = 0; i < 3; i++) { const g = new THREE.BoxGeometry(.03, .5, .008); g.translate(0, .26, 0); g.rotateZ(i * 2.094 + ang * 3); g.translate(0, 1.31, .08); K.push('plaster_white', f.apply(g)); }
}
// harbour: a concrete wharf out over the water (frame +x along it), ship-to-shore gantry cranes on its edge, stacked
// containers down the middle, a container ship moored alongside
export function harbour(K, f, L, back, R, rank, i, gh = .2) {
  const C = ['modern_container_red', 'modern_container_blue', 'modern_container_green'], wz = .62;
  // the wharf's road: an apron over the quay wall, sloping from the town's ground down to the deck
  { const top = Math.max(.12, gh), g = new THREE.BoxGeometry(.9, 1, .3); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const up = p.getY(k) > 0; p.setY(k, up ? (p.getX(k) > 0 ? .125 : top + .005) : -.4); } g.computeVertexNormals(); g.translate(-back - .35, 0, 0); K.push('modern_asphalt', f.apply(g)); }
  box(K, f, 'concrete', L + back, .5, wz, (L - back) / 2, -.38, 0); box(K, f, 'modern_sidewalk', L + back, .005, wz - .02, (L - back) / 2, .12, 0);
  for (let t = .25; t < L; t += .4) box(K, f, '#e8c040', .02, .005, wz - .06, t, .125, 0);
  const cranes = Math.max(1, Math.min(3, Math.floor(L / .55)));
  for (let k = 0; k < cranes; k++) { const g = f.sub(L - .2 - k * .5, .12, -.18, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, g, '#c84a2e', .025, .62, .025, sx * .1, 0, sz * .1);
    box(K, g, '#c84a2e', .24, .04, .04, 0, .6, -.1); box(K, g, '#c84a2e', .24, .04, .04, 0, .6, .1);
    box(K, g, '#c84a2e', .04, .04, 1.0, 0, .66, -.2); box(K, g, '#e8e4d0', .08, .06, .08, 0, .58, -.28); cyl(K, g, 'iron', .004, .004, .32, 0, .26, -.5, 3); }
  for (let t = 0; t < L * 2.5; t++) { const cx = (R() - .1) * L, cz = .05 + R() * .16, stack = 1 + Math.floor(R() * 3);
    for (let k = 0; k < stack; k++) panel(K, f, C[(t + k + i) % 3], .3, .075, .075, cx, .12 + k * .075, cz); }
  if (R() < .85) cargoShip(K, ...((() => { const p = f.sub(L * .5, 0, -wz / 2 - .2, 0); const e = p.m.elements; return [e[12], e[14]]; })()), Math.atan2(f.m.elements[2], f.m.elements[0]), Math.min(1, L / 1.7));
}
// moored and passing ships: a container ship hull with a bridge at the stern and stacked boxes
export function cargoShip(K, x, z, ang, s = 1) {
  const f = new Frame(x, -.05, z, -ang), C = ['modern_container_red', 'modern_container_blue', 'modern_container_green'];
  box(K, f, '#2e3a48', 1.6 * s, .12, .32 * s, 0, 0, 0); box(K, f, '#8a2e24', 1.6 * s, .04, .32 * s, 0, -.04, 0);
  const bow = new THREE.ConeGeometry(.16 * s, .3 * s, 4, 1); bow.rotateZ(-Math.PI / 2); bow.rotateX(Math.PI / 4); bow.scale(1, .55, 1); bow.translate(.95 * s, .07, 0); K.push('#2e3a48', f.apply(bow));
  box(K, f, 'plaster_white', .16 * s, .22, .26 * s, -.66 * s, .12, 0); box(K, f, '#3a4a58', .17 * s, .03, .27 * s, -.66 * s, .28, 0);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 2; k++) panel(K, f, C[(i * 2 + k) % 3], .22 * s, .07, .26 * s, (-.4 + i * .25) * s, .12 + k * .07, 0, 0);
}
// the container yard behind the quay: in the strip the town keeps clear along the waterfront (no houses there), off its
// streets and the wharves' approaches, blocks of stacked boxes in rows along the shore, a few trucks and a straddle carrier
function yard(W, s, K, o, dec, cands, piers) {
  const P = s.plan, [hx, hz] = s.shore.dir, l = Math.hypot(hx, hz) || 1, ux = hx / l, uz = hz / l, ang = Math.atan2(uz, ux), R = o.R, used = [];
  const C = ['modern_container_red', 'modern_container_blue', 'modern_container_green', 'modern_container_blue'];
  for (const [cx, cz] of s.units) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = cx + (i + .5) / 3, z = cz + (j + .5) / 3;
    if (W.isWater(x, z) || !W.isWater(x + ux * .95, z + uz * .95) || W.isWater(x + ux * .28, z + uz * .28) || W.riverDist(x, z) < .3) continue;
    const k = P.li(x, z); if (k < 0 || P.sd[k] < .1 || P.din(x, z) < .12) continue;
    if (piers.some((p) => Math.hypot(p[0] - x, p[1] - z) < .75) || W.isTaken(x, z, .2) || used.some(([a, b]) => Math.hypot(a - x, b - z) < .3)) continue;
    used.push([x, z]); W.taken.push([x, z, .15]);
    const f = new Frame(x, o.y0, z, -ang), r = R();
    box(K, f, 'modern_asphalt', .345, .012, .345, 0, -.05, 0);
    if (r < .8) for (const rx of [-.09, 0, .09]) { if (R() < .15) continue; const n = 1 + Math.floor(R() * 3); for (let h = 0; h < n; h++) panel(K, f, C[Math.floor(R() * C.length)], .3, .075, .075, rx, -.04 + h * .075, (R() - .5) * .015, Math.PI / 2); }
    else if (r < .94) { const t = f.sub(0, 0, 0, Math.PI / 2 + (R() - .5) * .2);   // a truck: cab, chassis and one box on the trailer
      box(K, t, 'modern_car_paint#' + ['e8e4d8', 'b8402e', '3a5a8a'][Math.floor(R() * 3)], .07, .07, .075, .15, -.04, 0); box(K, t, '#28323a', .01, .03, .065, .186, .0, 0);
      box(K, t, 'iron', .26, .02, .06, -.04, -.035, 0); panel(K, t, C[Math.floor(R() * C.length)], .25, .07, .07, -.04, -.015, 0);
      for (const sx of [.15, -.02, -.12]) for (const sz of [-1, 1]) box(K, t, '#16161a', .035, .03, .012, sx, -.05, sz * .035); }
    else { for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, f, '#e8c040', .02, .24, .02, sx * .1, -.05, sz * .13);   // a straddle carrier over a box
      for (const sx of [-1, 1]) box(K, f, '#e8c040', .02, .03, .3, sx * .1, .17, 0); box(K, f, '#e8c040', .22, .04, .04, 0, .19, -.12); panel(K, f, C[Math.floor(R() * C.length)], .075, .075, .3, 0, -.04, 0); }
  }
}
function lamp(K, F) { cyl(K, F, 'iron', .008, .006, .28, 0, -.05, 0, 4); box(K, F, 'iron', .012, .01, .07, 0, .22, .03); box(K, F, '#e8e0c0!e', .03, .012, .03, 0, .21, .06); }
export const MODERN = {
  name: 'modern', roofs: () => 'modern_shingles_grey', house: mHouse, hW: [.6, .6, .6, .6, .6], hD: [.6, .6, .6, .6, .6], lot, zoneOf, lamp,
  castle: (K, F, sz, big, rank, winter) => stadium(K, F, sz, big, rank, winter),
  church: (K, F, w, d, big, rank, winter) => mChurch(K, F, w, d, big, rank, winter),
  hall: (K, F, w, d, winter) => townHall(K, F, w, d, winter),
  walls: null, noWalls: true, centre, stalls: false, plaza: 'paved', windmill: false, turbine: windTurbine, watermill: false, lighthouse: true, stoneKey: 'concrete', millRoof: 'modern_roof_flat',
  harbour, yard, ship: cargoShip, farm: 'modern',
};
