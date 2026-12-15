// Settlement building styles by world family. 'medieval' (fantasy and historical Europe) is built inline in
// settlements.js / decor.js; this file adds 'eastern' (wuxia/xianxia: grey tiled roofs with flared eaves, white and
// ochre walls on brick plinths, red posts, pagodas, palace compounds, brick walls with gate pavilions) and 'scrap'
// (post-apocalyptic: corrugated sheet shacks with lean-to roofs, patched concrete blocks, water towers, a fort,
// barricades of sheet metal and containers, wrecks and concrete shells for ruins).
import * as THREE from 'three';
import { Frame, box, cyl, spire, windows, TD, tsz } from './kit.js';
import { MODERN } from './modern.js';
import { CYBER } from './cyber.js';

export function styleOf(family) {
  if (family === 'wuxia') return 'eastern';
  if (family === 'wasteland') return 'scrap';
  if (family === 'modern') return 'modern';
  if (family === 'scifi') return 'neon';
  return 'medieval';
}
const SNOW = (winter, k) => (winter ? 'roof_snow' : k);

// a four-sided frustum: bottom rectangle w0 x d0 at y0, top w1 x d1 at y1 (top cap when cap); UVs in world texels
export function frustum(K, F, key, w0, d0, w1, d1, y0, y1, cap = false) {
  const [tw, th] = tsz(key), pos = [], uv = [], h = y1 - y0;
  const B = [[-w0 / 2, y0, d0 / 2], [w0 / 2, y0, d0 / 2], [w0 / 2, y0, -d0 / 2], [-w0 / 2, y0, -d0 / 2]];
  const T = [[-w1 / 2, y1, d1 / 2], [w1 / 2, y1, d1 / 2], [w1 / 2, y1, -d1 / 2], [-w1 / 2, y1, -d1 / 2]];
  for (let i = 0; i < 4; i++) {
    const a = B[i], b = B[(i + 1) % 4], c = T[(i + 1) % 4], e = T[i], wide = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const slant = Math.hypot(h, (i % 2 ? (w0 - w1) : (d0 - d1)) / 2), U = wide * TD / tw, V = slant * TD / th;
    const tl = Math.hypot(c[0] - e[0], c[2] - e[2]), off = (wide - tl) / 2 * TD / tw;
    pos.push(...a, ...b, ...c, ...a, ...c, ...e); uv.push(0, 0, U, 0, U - off, V, 0, 0, U - off, V, off, V);
  }
  if (cap) { const [a, b, c, e] = T; pos.push(...a, ...b, ...c, ...a, ...c, ...e); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  K.push(key, F.apply(g));
}
// a slab tilted about x (a lean-to roof): w along x, d along z, front edge lower by drop
function leanto(K, F, key, w, d, y, drop, x = 0, z = 0) {
  const g = new THREE.BoxGeometry(w, .025, Math.hypot(d, drop)); const [tw, th] = tsz(key), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w * TD / tw, uv.getY(i) * d * TD / th);
  g.rotateX(Math.atan2(drop, d)); g.translate(x, y + drop / 2, z); K.push(key, F.apply(g));
}

// ======================= eastern =======================
const RED = '#8a2e22', REDD = '#5e1e18';
// a roof with flared eaves: a shallow skirt then a steep upper part to a short ridge with raised ends
export function eRoof(K, F, key, w, d, y, winter, o = .12) {
  const k = SNOW(winter, key), rise = d * .34;
  frustum(K, F, k, w + 2 * o + .06, d + 2 * o + .06, w + .06, d + .06, y - .02, y + .05);
  frustum(K, F, k, w + .06, d + .06, Math.max(.04, w - d * .55), .04, y + .05, y + .05 + rise);
  const rw = Math.max(.06, w - d * .55) + .04; box(K, F, '#3c3e44', rw, .035, .05, 0, y + .04 + rise, 0);
  for (const sx of [-1, 1]) box(K, F, '#3c3e44', .04, .06, .05, sx * rw / 2, y + .05 + rise, 0);
}
// a skirt roof between storeys
function eSkirt(K, F, key, w, d, y, winter, o = .1) { frustum(K, F, SNOW(winter, key), w + 2 * o, d + 2 * o, w, d, y, y + .06); }

function eHouse(K, F, w, d, storeys, c) {
  const sh = .25, h = storeys * sh + .05, wall = c.R() < .65 ? 'plaster_white' : 'plaster_ochre';
  box(K, F, 'greybrick', w + .05, .06, d + .05, 0, -.05, 0);
  box(K, F, wall, w, h - .02, d, 0, .01, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, RED, .035, h - .02, .035, sx * (w / 2 - .005), .01, sz * (d / 2 - .005));
  // front: red posts, a lattice door and windows
  const n = Math.max(2, Math.round(w / .18));
  for (let i = 1; i < n; i++) box(K, F, RED, .025, sh - .02, .02, -w / 2 + i * w / n, .01, d / 2 + .004);
  box(K, F, REDD, .1, .16, .015, 0, .01, d / 2 + .008);
  windows(K, F, w, -.03, storeys, sh, -d / 2 - .005, Math.max(1, Math.round(w / .3)), c.seed);
  if (storeys > 1) { for (let s = 1; s < storeys; s++) eSkirt(K, F, c.roof, w, d, s * sh + .01, c.winter, .045); windows(K, F, w, sh - .03, storeys - 1, sh, d / 2 + .005, Math.max(1, Math.round(w / .22)), c.seed + 1); }
  eRoof(K, F, c.R() < .4 ? 'roof_etile_dark' : c.roof, w, d, h, c.winter, .06);
}
function pagoda(K, F, levels, base, winter) {
  box(K, F, 'greybrick', base + .2, .1, base + .2, 0, -.05, 0);
  let y = .05, w = base;
  for (let i = 0; i < levels; i++) {
    const lh = i === 0 ? .32 : .24;
    box(K, F, i % 2 ? 'plaster_white' : RED, w, lh, w, 0, y, 0);
    for (const s of [1, -1]) { box(K, F, '#2a2a30', w * .3, lh * .5, .01, 0, y + lh * .25, s * (w / 2 + .005)); box(K, F, '#2a2a30', .01, lh * .5, w * .3, s * (w / 2 + .005), y + lh * .25, 0); }
    y += lh;
    if (i < levels - 1) { frustum(K, F, SNOW(winter, 'roof_etile'), w + .16, w + .16, w + .02, w + .02, y - .02, y + .06); y += .04; w *= .86; }
  }
  frustum(K, F, SNOW(winter, 'roof_etile'), w + .2, w + .2, w + .04, w + .04, y - .02, y + .07);
  frustum(K, F, SNOW(winter, 'roof_etile'), w + .04, w + .04, .04, .04, y + .07, y + .07 + w * .5);
  cyl(K, F, 'iron', .012, .012, .35, 0, y + .07 + w * .5, 0, 4);
  for (let i = 0; i < 4; i++) cyl(K, F, '#8a7a40', .035, .035, .025, 0, y + .14 + w * .5 + i * .06, 0, 8);
}
function eHall(K, F, w, d, winter, big) {
  box(K, F, 'greybrick', w + .3, .12, d + .3, 0, -.05, 0);                    // terrace
  box(K, F, 'greybrick', .3, .06, .14, 0, -.05, d / 2 + .22);                   // steps
  const h = big ? .45 : .34;
  box(K, F, 'plaster_white', w - .1, h, d - .1, 0, .07, 0);
  const n = Math.round(w / .16);
  for (let i = 0; i <= n; i++) for (const sz of [1, -1]) cyl(K, F, RED, .025, .025, h, -w / 2 + i * w / n, .07, sz * d / 2, 6);
  for (const sz of [1, -1]) box(K, F, '#2a2a30', w * .6, h * .5, .01, 0, .07 + h * .2, sz * (d / 2 - .045));
  if (big) { eSkirt(K, F, 'roof_etile', w, d, .07 + h, winter, .1); box(K, F, 'plaster_white', w * .7, .18, d * .7, 0, .07 + h + .04, 0); for (const sz of [1, -1]) box(K, F, '#2a2a30', w * .5, .08, .01, 0, .07 + h + .09, sz * d * .35 + sz * .005);
    eRoof(K, F, 'roof_etile', w * .7, d * .7, .07 + h + .22, winter, .14); }
  else eRoof(K, F, 'roof_etile', w, d, .07 + h, winter, .12);
}
function palace(K, F, sz, big, rank, winter) {
  const half = sz / 2, wh = .38;
  for (const [x, z, w, d] of [[0, -half, sz, .12], [-half, 0, .12, sz], [half, 0, .12, sz]]) { box(K, F, '#9a4a38', w, wh, d, x, 0, z); frustum(K, F, SNOW(winter, 'roof_etile'), w + .1, d + .1, w, d, wh, wh + .06); }
  for (const sx of [-1, 1]) { box(K, F, '#9a4a38', half - .25, wh, .12, sx * (half / 2 + .12), 0, half); frustum(K, F, SNOW(winter, 'roof_etile'), half - .15, .22, half - .25, .12, wh, wh + .06); }
  // gate pavilion on the south side
  box(K, F, RED, .5, wh + .05, .2, 0, 0, half); box(K, F, REDD, .16, .26, .01, 0, 0, half + .105); eRoof(K, F, 'roof_etile', .5, .2, wh + .05, winter, .08);
  eHall(K, F, sz * .58, sz * .34, winter, big);
  for (const sx of [-1, 1]) { box(K, F, 'plaster_white', sz * .22, .26, sz * .4, sx * sz * .32, 0, sz * .12); eRoof(K, F, 'roof_etile', sz * .22, sz * .4, .26, winter, .07); }
  box(K, F, 'greybrick', sz * .3, .02, sz * .25, 0, -.02, sz * .3);
}
function eWalls(W, s, K, o, P, gates, nearGate) {
  const n = P.length, wh = o.rank >= 3 ? .55 : .42, th = .16;
  for (let i = 0; i < n; i++) { if (nearGate(i)) continue; const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) + .02, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const y = Math.min(W.heightAt(a[0], a[1]), W.heightAt(b[0], b[1]));
    const f = new Frame((a[0] + b[0]) / 2, y - .05, (a[1] + b[1]) / 2, -ang); box(K, f, 'greybrick', L, wh + .05, th, 0, 0, 0);
    if (i % 2 === 0) box(K, f, 'greybrick', .08, .06, th + .02, 0, wh + .05, 0); }
  for (let i = 4; i < n; i += 11) { if (nearGate(i)) continue; const [x, z] = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n], f = new Frame(x, W.heightAt(x, z) - .05, z, -Math.atan2(b[1] - a[1], b[0] - a[0]));
    box(K, f, 'greybrick', .34, wh + .12, .3, 0, 0, 0); box(K, f, 'plaster_white', .26, .16, .22, 0, wh + .12, 0); eRoof(K, f, 'roof_etile', .26, .22, wh + .28, o.winter, .07); }
  for (const g of gates) { const a = P[(g - 2 + n) % n], b = P[(g + 2) % n], [x, z] = P[g], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), f = new Frame(x, W.heightAt(x, z) - .05, z, -ang);
    for (const sx of [-1, 1]) box(K, f, 'greybrick', .3, wh + .1, .36, sx * .3, 0, 0);
    box(K, f, 'greybrick', .9, .14, .36, 0, wh - .04, 0); box(K, f, RED, .6, .24, .26, 0, wh + .1, 0); eSkirt(K, f, 'roof_etile', .6, .26, wh + .2, o.winter, .08);
    box(K, f, RED, .44, .16, .2, 0, wh + .3, 0); eRoof(K, f, 'roof_etile', .44, .2, wh + .46, o.winter, .1); box(K, f, '#1c1816', .28, .02, .36, 0, 0, 0); }
}
function paifang(K, F, winter) {
  for (const sx of [-1, 1]) cyl(K, F, RED, .03, .03, .42, sx * .2, 0, 0, 6);
  box(K, F, RED, .5, .05, .05, 0, .32, 0); box(K, F, '#2a5a50', .3, .06, .03, 0, .25, 0); eRoof(K, F, 'roof_etile', .5, .06, .42, winter, .05);
}

// ======================= scrap =======================
const SHEETS = ['corr_rust', 'corr_rust', 'corr_grey', 'corr_blue', 'board', 'concrete'];
function sHouse(K, F, w, d, storeys, c) {
  const R = c.R;
  if (storeys >= 2 && R() < .55) {  // an old concrete block, patched: dark empty windows, a sheet-metal shack on its roof
    const h = storeys * .26 + .02; box(K, F, R() < .5 ? 'concrete' : 'concrete_dark', w, h, d, 0, -.05, 0);
    for (let s = 0; s < storeys; s++) for (let i = 0; i < Math.round(w / .16); i++) for (const sz of [1, -1]) { const lit = ((i * 7 + s * 13 + c.seed) % 6) === 0;
      box(K, F, lit ? '#3a2e24!e' : '#16161a', .07, .1, .015, -w / 2 + (i + .5) * w / Math.round(w / .16), -.05 + s * .26 + .1, sz * (d / 2 + .004)); }
    if (R() < .6) { box(K, F, SHEETS[Math.floor(R() * 4)], w * .45, .16, d * .5, w * .2, h - .05, -d * .15); leanto(K, F, 'corr_grey', w * .5, d * .55, h + .11, .04, w * .2, -d * .15); }
    if (R() < .5) cyl(K, F, 'corr_grey', .06, .06, .12, -w * .3, h - .05, d * .2, 8);
    return;
  }
  const h = .24 + (storeys > 1 ? .1 : 0), key = SHEETS[Math.floor(R() * SHEETS.length)];
  box(K, F, key, w, h, d, 0, -.05, 0);
  // patches of other sheets on the walls
  if (R() < .6) box(K, F, SHEETS[Math.floor(R() * 4)], w * .35, h * .5, .01, (R() - .5) * w * .4, -.02, d / 2 + .006);
  box(K, F, '#1a1614', .09, .15, .012, (R() - .5) * w * .5, -.05, d / 2 + .007);
  if (R() < .7) box(K, F, ((c.seed * 3) % 5) < 2 ? '#3a2e24!e' : '#16161a', .07, .06, .012, w * .25, .07, d / 2 + .007);
  // a lean-to roof of corrugated sheet, sometimes with a tarp on it
  const rk = R() < .7 ? 'corr_rust' : 'corr_grey'; leanto(K, F, c.winter ? 'roof_snow' : rk, w + .08, d + .1, h - .05, .08);
  if (R() < .35) leanto(K, F, R() < .5 ? 'cloth_teal' : 'cloth_linen', w * .4, d * .5, h - .02, .04, (R() - .5) * w * .3, 0);
  // yard clutter: a barrel, a crate, a pipe chimney
  if (R() < .5) cyl(K, F, R() < .5 ? 'corr_rust' : 'corr_blue', .04, .04, .1, w / 2 + .07, -.05, d / 2 - .05, 7);
  if (R() < .3) box(K, F, 'board', .08, .07, .08, -w / 2 - .06, -.05, d / 2 - .06);
  if (R() < .5) cyl(K, F, 'iron', .015, .015, .18, -w * .3, h - .02, -d * .2, 5);
}
function waterTower(K, F, big) {
  const h = big ? 1.0 : .7;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, 'iron', .03, h, .03, sx * .16, 0, sz * .16);
  for (let k = 1; k < 3; k++) { box(K, F, 'iron', .34, .02, .02, 0, k * h / 3, .16); box(K, F, 'iron', .34, .02, .02, 0, k * h / 3, -.16); }
  cyl(K, F, 'corr_grey', .24, .24, .32, 0, h, 0, 12); spire(K, F, 'corr_rust', .26, .1, 0, h + .32, 0, 12);
}
function warehouse(K, F, w, d, winter) {
  box(K, F, 'concrete', w, .18, d, 0, -.05, 0);
  const g = new THREE.CylinderGeometry(d / 2, d / 2, w, 14, 1, false, 0, Math.PI); const [tw, th] = tsz('corr_grey'), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.PI * d / 2 * TD / tw, uv.getY(i) * w * TD / th);
  g.rotateZ(Math.PI / 2); g.rotateX(-Math.PI / 2); g.translate(0, .13, 0); K.push(winter ? 'roof_snow' : 'corr_grey', F.apply(g));
  box(K, F, '#1a1614', .22, .2, .01, w / 2 + .005, -.05, 0, Math.PI / 2);
}
function scaffoldTower(K, F, h, roof = 'corr_rust') {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, 'beam', .035, h, .035, sx * .13, 0, sz * .13);
  box(K, F, 'board', .36, .03, .36, 0, h - .2, 0); for (const s of [-1, 1]) { box(K, F, 'corr_grey', .36, .12, .015, 0, h - .17, s * .175); box(K, F, 'corr_grey', .015, .12, .36, s * .175, h - .17, 0); }
  leanto(K, F, roof, .42, .42, h, .06);
}
function fort(K, F, sz, big) {
  const half = sz / 2;
  box(K, F, 'concrete_dark', sz * .55, big ? .55 : .42, sz * .45, -.1, -.05, -.1);
  for (let i = 0; i < 6; i++) box(K, F, '#16161a', .08, .05, .015, -.1 - sz * .22 + i * sz * .09, .25, -.1 + sz * .225 + .004);
  cyl(K, F, 'corr_grey', .12, .12, .3, sz * .1, big ? .5 : .37, -.2, 8);
  // sandbag ring and scrap fence round the yard
  for (const [x, z, w, d] of [[0, -half, sz, .06], [-half, 0, .06, sz], [half, 0, .06, sz]]) box(K, F, 'corr_rust', w, .32, d, x, -.05, z);
  for (const sx of [-1, 1]) box(K, F, 'corr_rust', half - .3, .32, .06, sx * (half / 2 + .15), -.05, half);
  for (const [sx, sz2] of [[-1, -1], [1, -1], [1, 1]]) scaffoldTower(K, F.sub(sx * half, -.05, sz2 * half), .95);
}
function sWalls(W, s, K, o, P, gates, nearGate) {
  const n = P.length;
  for (let i = 0; i < n; i++) { if (nearGate(i)) continue; const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) + .03, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const y = Math.min(W.heightAt(a[0], a[1]), W.heightAt(b[0], b[1])), r = (i * 7919) % 13;
    const f = new Frame((a[0] + b[0]) / 2, y - .05, (a[1] + b[1]) / 2, -ang);
    if (r === 3 && L > .2) { box(K, f, 'corr_blue', L + .2, .22, .2, 0, 0, 0); continue; }                 // a car wreck in the line
    box(K, f, SHEETS[r % 4], L, .38 + (r % 3) * .06, .035, 0, 0, 0, (r % 5 - 2) * .03);
    if (i % 3 === 0) box(K, f, 'beam', .03, .48, .03, L / 2, 0, -.03); }
  for (let i = 5; i < n; i += 12) { if (nearGate(i)) continue; const [x, z] = P[i], g = new Frame(x, W.heightAt(x, z) - .05, z, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, g, 'beam', .035, .85, .035, sx * .13, 0, sz * .13);
    box(K, g, 'board', .36, .03, .36, 0, .65, 0); for (const sd of [-1, 1]) { box(K, g, 'corr_grey', .36, .12, .015, 0, .68, sd * .175); box(K, g, 'corr_grey', .015, .12, .36, sd * .175, .68, 0); } leanto(K, g, 'corr_rust', .42, .42, .85, .06); }
  for (const gi of gates) { const a = P[(gi - 2 + n) % n], b = P[(gi + 2) % n], [x, z] = P[gi], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), f = new Frame(x, W.heightAt(x, z) - .05, z, -ang);
    for (const sx of [-1, 1]) { box(K, f, sx > 0 ? 'corr_blue' : 'corr_rust', .7, .26, .26, sx * .58, 0, 0); box(K, f, sx > 0 ? 'corr_rust' : 'corr_grey', .6, .26, .26, sx * .55, .26, 0); }
    box(K, f, 'beam', .04, .6, .04, -.24, 0, .1); box(K, f, 'beam', .04, .6, .04, .24, 0, .1); box(K, f, 'board', .55, .08, .03, 0, .5, .1); }
}

// ---- the style records settlements.js and decor.js ask for
export const STYLES = {
  modern: MODERN,
  neon: CYBER,
  eastern: {
    name: 'eastern', roofs: () => 'roof_etile', house: eHouse, hW: [.46, .46, .44, .42, .42], hD: [.44, .46, .5, .52, .56],
    castle: (K, F, sz, big, rank, winter) => palace(K, F, sz * 1.15, big, rank, winter),
    church: (K, F, w, d, big, rank, winter) => pagoda(K, F, big ? 7 : 5, big ? .5 : .38, winter),
    hall: (K, F, w, d, winter) => eHall(K, F, w, d, winter, true),
    walls: eWalls, centre: paifang, windmill: false, lighthouse: true, stoneKey: 'greybrick', millRoof: 'roof_etile',
  },
  scrap: {
    name: 'scrap', roofs: () => 'corr_rust', house: sHouse, hW: [.42, .42, .42, .44, .44], hD: [.38, .4, .44, .48, .5], gap: .06,
    castle: (K, F, sz, big) => fort(K, F, sz, big),
    church: (K, F, w, d, big) => waterTower(K, F, big),
    hall: (K, F, w, d, winter) => warehouse(K, F, w, d, winter),
    walls: sWalls, centre: (K, F) => { cyl(K, F, 'corr_rust', .06, .06, .12, 0, 0, 0, 8); box(K, F, '#ff9a40!e', .08, .02, .08, 0, .12, 0); },
    windmill: false, lighthouse: false, stoneKey: 'concrete', millRoof: 'corr_rust',
  },
};
export { leanto, scaffoldTower, eHouse, sHouse, pagoda, paifang };

// ---- wasteland props: a gutted concrete block (broken top storeys, black window holes, rebar, rubble heaps)
export function concreteShell(K, f, r) {
  const w = .7 + r() * .6, d = .5 + r() * .4, floors = 2 + Math.floor(r() * 4), fh = .26, key = r() < .5 ? 'concrete' : 'concrete_dark';
  // walls as columns of panels so the top breaks off unevenly
  const nx = Math.max(2, Math.round(w / .16)), nz = Math.max(2, Math.round(d / .16));
  const col = (x, z, cw, cd, i, n) => { const edge = Math.abs(i / n - .5) * 2, h = fh * floors * (.35 + .65 * (1 - edge * .6) * (.5 + r() * .5)); box(K, f, key, cw, h, cd, x, -.05, z);
    for (let s = 0; s < Math.floor(h / fh); s++) if (r() < .8) box(K, f, '#121216', cw * .55, .1, cd + .012, x, -.05 + s * fh + .1, z); return h; };
  for (const sz of [-1, 1]) for (let i = 0; i < nx; i++) if (r() > .12) col(-w / 2 + (i + .5) * w / nx, sz * d / 2, w / nx + .002, .05, i, nx);
  for (const sx of [-1, 1]) for (let i = 0; i < nz; i++) if (r() > .12) col(sx * w / 2, -d / 2 + (i + .5) * d / nz, .05, d / nz + .002, i, nz);
  for (let s = 1; s < Math.min(floors, 3); s++) if (r() < .6) box(K, f, key, w * (.4 + r() * .5), .03, d * .9, (r() - .5) * w * .3, -.05 + s * fh, 0);   // a surviving floor slab
  for (let i = 0; i < 5; i++) cyl(K, f, 'iron', .006, .006, .12 + r() * .15, (r() - .5) * w, fh * 2 + r() * fh * (floors - 2), (r() < .5 ? -1 : 1) * d / 2, 3);
  for (let i = 0; i < 6; i++) { const g = new THREE.DodecahedronGeometry(.08 + r() * .1, 0); g.scale(1.4, .5, 1); g.translate((r() - .5) * (w + .7), -.02, (r() - .5) * (d + .7)); K.push(key, f.apply(g)); }
}
export function wreck(K, f, r, bus = false) {
  const keys = ['corr_rust', 'corr_blue', 'corr_grey'], k = keys[Math.floor(r() * 3)], L = bus ? .9 : .4, W = bus ? .26 : .2;
  box(K, f, k, L, bus ? .2 : .1, W, 0, .02, 0); box(K, f, k, bus ? L : L * .5, bus ? .04 : .08, W * .95, bus ? 0 : -L * .05, bus ? .22 : .12, 0);
  box(K, f, '#121216', bus ? L * .9 : L * .45, .05, W + .01, bus ? 0 : -L * .05, bus ? .14 : .13, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) if (r() < .7) box(K, f, '#1a1a1c', .08, .06, .03, sx * L * .32, 0, sz * W * .5);
}
export function pylon(K, f) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const g = new THREE.CylinderGeometry(.012, .02, 1.9, 4); g.rotateZ(sx * .1); g.rotateX(-sz * .1); g.translate(sx * .1, .95, sz * .1); K.push('iron', f.apply(g)); }
  for (let k = 1; k < 4; k++) box(K, f, 'iron', .4 - k * .06, .02, .02, 0, k * .45, 0);
  box(K, f, 'iron', .8, .03, .03, 0, 1.6, 0); box(K, f, 'iron', .6, .03, .03, 0, 1.3, 0);
  for (const sx of [-1, 1]) cyl(K, f, '#3a3a40', .015, .015, .1, sx * .36, 1.5, 0, 4);
}
export function billboard(K, f, r) {
  for (const sx of [-1, 1]) box(K, f, 'iron', .03, .8, .03, sx * .3, 0, 0);
  box(K, f, 'board', .8, .4, .03, 0, .6, .02); box(K, f, r() < .5 ? 'cloth_red' : 'cloth_teal', .5, .16, .01, -.08 + r() * .1, .72, .04);
  box(K, f, 'cloth_linen', .7, .08, .01, 0, .64, .04);
}
// ---- eastern props: a stone lantern, a roadside shrine, a watch pavilion
export function lantern(K, f) { box(K, f, 'greybrick', .14, .05, .14, 0, 0, 0); cyl(K, f, 'limestone', .03, .03, .2, 0, .05, 0, 6); box(K, f, 'limestone', .13, .1, .13, 0, .25, 0); box(K, f, '#3a2e24!e', .06, .06, .14, 0, .27, 0); frustum(K, f, 'limestone', .2, .2, .03, .03, .35, .43); }
export function eShrine(K, f, winter) { box(K, f, 'greybrick', .4, .08, .34, 0, -.04, 0); box(K, f, RED, .28, .26, .22, 0, .04, 0); box(K, f, REDD, .1, .14, .01, 0, .04, .115); eRoof(K, f, 'roof_etile', .28, .22, .3, winter, .07); }
export function ePavilion(K, f, winter) {
  box(K, f, 'greybrick', .5, .05, .5, 0, -.03, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(K, f, RED, .025, .025, .32, sx * .18, .02, sz * .18, 6);
  box(K, f, 'board', .4, .02, .4, 0, .02, 0); eRoof(K, f, 'roof_etile', .38, .38, .34, winter, .09);
}
