// Settlement building styles by world family. 'medieval' (fantasy and historical Europe) is built inline in
// settlements.js / decor.js; this file adds 'eastern' (wuxia/xianxia: grey tiled roofs with flared eaves, white and
// ochre walls on brick plinths, red posts, pagodas, palace compounds, brick walls with gate pavilions) and 'scrap'
// (post-apocalyptic: corrugated sheet shacks with lean-to roofs, patched concrete blocks, water towers, a fort,
// barricades of sheet metal and containers, wrecks and concrete shells for ruins).
import * as THREE from 'three';
import { Frame, box, cyl, spire, windows, TD, tsz } from './kit.js';
import { MODERN } from './modern.js';
import { TWENTIES } from './twenties.js';
import { CYBER } from './cyber.js';

export function styleOf(family) {
  if (family === 'wuxia') return 'eastern';
  if (family === 'wasteland') return 'scrap';
  if (family === 'modern') return 'modern';
  if (family === 'jazz_age') return 'jazz_age';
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

// house roofs: mostly grey tile in a few tones (plain, dark, a cool blue-grey, an old weathered brownish one), now and
// then green glaze; temples and halls are glazed green throughout
const EROOFS = [[.3, null], [.55, 'roof_etile_dark'], [.75, 'roof_etile#b4c4e4'], [.92, 'roof_etile#e4c8a8'], [1, 'roof_etile_green']];
const eRoofKey = (c) => { const p = c.R(); return c.mass ? ['roof_etile_dark', 'roof_etile#e4c8a8', 'roof_etile#b4c4e4', 'roof_etile'][c.mass.district] : EROOFS.find(([t]) => p < t)[1] || c.roof; };
function eHouse(K, F, w, d, storeys, c) {
  if (storeys === 1 && d >= .42 && c.R() < .3) return eCourtHouse(K, F, w, d, c);
  const sh = .25 * (c.mass?.height || 1), h = storeys * sh + .05, wall = c.R() < .65 ? 'plaster_white' : 'plaster_ochre';
  box(K, F, 'greybrick', w + .05, .06, d + .05, 0, -.05, 0);
  box(K, F, wall, w, h - .02, d, 0, .01, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, RED, .035, h - .02, .035, sx * (w / 2 - .005), .01, sz * (d / 2 - .005));
  // front: red posts, a lattice door and windows
  const n = Math.max(2, Math.round(w / .18));
  for (let i = 1; i < n; i++) box(K, F, RED, .025, sh - .02, .02, -w / 2 + i * w / n, .01, d / 2 + .004);
  box(K, F, REDD, .1, .16, .015, 0, .01, d / 2 + .008);
  // paper-lattice windows between the front posts either side of the door, warm after dark
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; if (Math.abs(x) < .08) continue; box(K, F, ((i * 5 + c.seed) % 4) < 3 ? '#3a2e24!e' : '#2a2a30', w / n * .6, .11, .012, x, .06, d / 2 + .006); }
  windows(K, F, w, -.03, storeys, sh, -d / 2 - .005, Math.max(1, Math.round(w / .3)), c.seed);
  for (const sx of [-1, 1]) box(K, F, ((c.seed + (sx > 0 ? 1 : 0)) % 3) ? '#3a2e24!e' : '#2a2a30', .012, .09, d * .4, sx * (w / 2 + .006), .07, 0);   // side windows
  // red paper lanterns hanging from the front eaves, just outside the roof's edge
  // (a pair on few houses, one on some, none on most: lanterns everywhere read as red noise from afar)
  { const q = c.R(); if (q < .12) for (const sx of [-1, 1]) hangLantern(K, F, sx * (w / 2 - .03), h - .02, d / 2 + .13, 1.45); else if (q < .32) hangLantern(K, F, (c.R() < .5 ? -1 : 1) * (w / 2 - .03), h - .02, d / 2 + .13, 1.45); }
  if (storeys > 1) { for (let s = 1; s < storeys; s++) eSkirt(K, F, c.roof, w, d, s * sh + .01, c.winter, Math.min(.045, Math.min(w, d) * .05)); windows(K, F, w, sh - .03, storeys - 1, sh, d / 2 + .005, Math.max(1, Math.round(w / .22)), c.seed + 1); }
  const turn = c.mass?.turn, RF = turn ? F.sub(0, 0, 0, Math.PI / 2) : F;
  eRoof(K, RF, eRoofKey(c), turn ? d : w, turn ? w : d, h, c.winter, Math.min(.06, Math.min(w, d) * .05));
}
// a courtyard house in the same footprint: the hall across the back, a walled yard in front with a gate in the wall
// to the street, a tree or a water jar inside
function eCourtHouse(K, F, w, d, c) {
  const hd = d * .52, zc = -d / 2 + hd / 2, h = .3, wall = c.R() < .7 ? 'plaster_white' : 'plaster_ochre', cap = SNOW(c.winter, c.R() < .5 ? 'roof_etile_dark' : 'roof_etile');
  box(K, F, 'greybrick', w + .05, .06, hd + .05, 0, -.05, zc); box(K, F, wall, w, h - .02, hd, 0, .01, zc);
  for (const sx of [-1, 1]) box(K, F, RED, .035, h - .02, .035, sx * (w / 2 - .005), .01, zc + hd / 2 - .005);
  const n = Math.max(2, Math.round(w / .16));
  for (let i = 1; i < n; i++) box(K, F, RED, .022, h - .04, .02, -w / 2 + i * w / n, .01, zc + hd / 2 + .004);
  box(K, F, REDD, .09, .15, .015, 0, .01, zc + hd / 2 + .008);
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; if (Math.abs(x) < .07) continue; box(K, F, ((i * 5 + c.seed) % 3) ? '#3a2e24!e' : '#2a2a30', w / n * .55, .1, .012, x, .08, zc + hd / 2 + .006); }
  eRoof(K, F, eRoofKey(c), w, hd, h, c.winter, .06);
  // the yard wall: three sides from the hall's front corners to the street, a capped gate in the middle of the front
  const yd = d - hd, z0 = -d / 2 + hd, wh = .16, t = .03, zf = d / 2 - t / 2;
  for (const sx of [-1, 1]) { box(K, F, wall, t, wh, yd, sx * (w / 2 - t / 2), -.05, z0 + yd / 2); frustum(K, F, cap, t + .05, yd + .02, .01, yd, wh - .05, wh - .01); }
  const gw = .12, seg = (w - gw) / 2;
  for (const sx of [-1, 1]) { box(K, F, wall, seg, wh, t, sx * (gw / 2 + seg / 2), -.05, zf); frustum(K, F, cap, seg + .02, t + .05, seg, .01, wh - .05, wh - .01, false); }
  box(K, F, 'greybrick', gw + .04, .22, t + .01, 0, -.05, zf); box(K, F, REDD, gw - .02, .17, t + .016, 0, -.05, zf);   // the gateway
  frustum(K, F, cap, gw + .12, .1, gw + .02, .01, .17, .21);
  for (const sx of [-1, 1]) hangLantern(K, F, sx * .085, .17, zf + .05, 1.1, sx > 0 ? 1 : 0);
  // in the yard: a small tree (dark green crown on a thin trunk) or a big glazed water jar, paving under it
  box(K, F, 'greybrick', w - .08, .008, yd - .06, 0, -.045, z0 + yd / 2);
  if (c.R() < .6) { const tx = (c.R() - .5) * w * .4, tz = z0 + yd * .5; cyl(K, F, 'wood#5a4030', .012, .016, .16, tx, -.04, tz, 5);
    const g = new THREE.IcosahedronGeometry(.075, 0); g.scale(1.2, .8, 1.2); g.translate(tx, .16, tz); K.push(c.R() < .25 ? '#b8607a' : '#3e6a3a', F.apply(g)); }
  else cyl(K, F, '#3a4a5a', .045, .035, .07, (c.R() - .5) * w * .4, -.045, z0 + yd * .5, 8);
}
function pagoda(K, F, levels, base, winter) {
  box(K, F, 'greybrick', base + .2, .1, base + .2, 0, -.05, 0);
  let y = .05, w = base;
  for (let i = 0; i < levels; i++) {
    const lh = i === 0 ? .32 : .24;
    box(K, F, i % 2 ? 'plaster_white' : RED, w, lh, w, 0, y, 0);
    for (const s of [1, -1]) { box(K, F, '#2a2a30', w * .3, lh * .5, .01, 0, y + lh * .25, s * (w / 2 + .005)); box(K, F, '#2a2a30', .01, lh * .5, w * .3, s * (w / 2 + .005), y + lh * .25, 0); }
    y += lh;
    if (i < levels - 1) { frustum(K, F, SNOW(winter, 'roof_etile_green'), w + .16, w + .16, w + .02, w + .02, y - .02, y + .06); y += .04; w *= .86; }
  }
  frustum(K, F, SNOW(winter, 'roof_etile_green'), w + .2, w + .2, w + .04, w + .04, y - .02, y + .07);
  frustum(K, F, SNOW(winter, 'roof_etile_green'), w + .04, w + .04, .04, .04, y + .07, y + .07 + w * .5);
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
  if (big) { eSkirt(K, F, 'roof_etile_green', w, d, .07 + h, winter, .1); box(K, F, 'plaster_white', w * .7, .18, d * .7, 0, .07 + h + .04, 0); for (const sz of [1, -1]) box(K, F, '#2a2a30', w * .5, .08, .01, 0, .07 + h + .09, sz * d * .35 + sz * .005);
    eRoof(K, F, 'roof_etile_green', w * .7, d * .7, .07 + h + .22, winter, .14); }
  else eRoof(K, F, 'roof_etile_green', w, d, .07 + h, winter, .12);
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
  const wet = (x, z) => W.isWater(x, z) || W.riverDist(x, z) < .12;
  for (let i = 0; i < n; i++) { if (nearGate(i)) continue; const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) + .02, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (wet((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) continue;   // the wall stops at the water's edge
    const y = Math.min(W.heightAt(a[0], a[1]), W.heightAt(b[0], b[1]));
    const f = new Frame((a[0] + b[0]) / 2, y - .05, (a[1] + b[1]) / 2, -ang); box(K, f, 'greybrick', L, wh + .05, th, 0, 0, 0);
    if (i % 2 === 0) box(K, f, 'greybrick', .08, .06, th + .02, 0, wh + .05, 0); }
  for (let i = 4; i < n; i += 11) { if (nearGate(i) || wet(P[i][0], P[i][1])) continue; const [x, z] = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n], f = new Frame(x, W.heightAt(x, z) - .05, z, -Math.atan2(b[1] - a[1], b[0] - a[0]));
    box(K, f, 'greybrick', .34, wh + .12, .3, 0, 0, 0); box(K, f, 'plaster_white', .26, .16, .22, 0, wh + .12, 0); eRoof(K, f, 'roof_etile', .26, .22, wh + .28, o.winter, .07); }
  for (const g of gates) { const a = P[(g - 2 + n) % n], b = P[(g + 2) % n], [x, z] = P[g], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), f = new Frame(x, W.heightAt(x, z) - .05, z, -ang);
    for (const sx of [-1, 1]) box(K, f, 'greybrick', .3, wh + .1, .36, sx * .3, 0, 0);
    box(K, f, 'greybrick', .9, .14, .36, 0, wh - .04, 0); box(K, f, RED, .6, .24, .26, 0, wh + .1, 0); eSkirt(K, f, 'roof_etile', .6, .26, wh + .2, o.winter, .08);
    box(K, f, RED, .44, .16, .2, 0, wh + .3, 0); eRoof(K, f, 'roof_etile', .44, .2, wh + .46, o.winter, .1); box(K, f, '#1c1816', .28, .02, .36, 0, 0, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) hangLantern(K, f, sx * .2, wh + .22, sz * .25, 1.2); }
}
function paifang(K, F, winter) {
  for (const sx of [-1, 1]) cyl(K, F, RED, .03, .03, .42, sx * .2, 0, 0, 6);
  box(K, F, RED, .5, .05, .05, 0, .32, 0); box(K, F, '#2a5a50', .3, .06, .03, 0, .25, 0); eRoof(K, F, 'roof_etile', .5, .06, .42, winter, .05);
}

// a red paper lantern on a short cord from y (its top) down: glows in its own colour at night
const LANT = ['#f0401c!c', '#f0401c!c', '#ff7a2a!c'];
function hangLantern(K, F, x, y, z, s = 1, k = 0) {
  box(K, F, '#2a1a14', .005, .04 * s, .005, x, y - .04 * s, z);
  cyl(K, F, LANT[k % 3], .02 * s, .02 * s, .045 * s, x, y - .085 * s, z, 6);
  box(K, F, '#2a1a14', .03 * s, .008 * s, .03 * s, x, y - .045 * s, z); box(K, F, '#2a1a14', .03 * s, .008 * s, .03 * s, x, y - .093 * s, z);
}
// street lantern: a dark wooden post with an arm, a red lantern hanging from it
// (the street loop offers a post every ~1.1 a side: keep about a third of them, by place, so streets aren't fenced with posts)
function eLamp(K, F, all = false) {
  const e = F.m.elements; if (!all && ((Math.floor(e[12] * 13.7) * 31 + Math.floor(e[14] * 11.3) * 17) & 7) > 2) return;
  box(K, F, 'wood#7a5038', .02, .27, .02, 0, -.05, 0); box(K, F, 'wood#7a5038', .014, .014, .09, 0, .2, .04); hangLantern(K, F, 0, .2, .075, 1.45);
}
// a market stall under a peaked cloth canopy in indigo, ochre or dull red, baskets and jars on the counter, lanterns at the front
const CANOPY = ['cloth_linen#6a7ab8', 'cloth_linen#c89a48', 'cloth_linen#a84a34', 'cloth_linen#4a5878', 'cloth_linen#8a7a50'];
function eStall(K, F, i, R, winter) {
  const c = CANOPY[(i + Math.floor(R() * 2)) % CANOPY.length];
  if (i % 2) {   // a hawker's mat and low table under a big oil-paper parasol
    box(K, F, 'roof_thatch#c8b08a', .3, .008, .24, 0, -.045, 0); box(K, F, 'wood#7a5a40', .2, .06, .12, 0, -.04, .02);
    for (let k = 0; k < 3; k++) cyl(K, F, 'wood#c8a060', .03, .034, .03, -.07 + k * .07, .02, .02, 7);
    for (const [x, z] of [[-.12, -.07], [.12, -.08]]) cyl(K, F, 'clay', .03, .026, .07, x, -.04, z, 7);
    cyl(K, F, 'wood#4a3020', .007, .007, .3, -.02, -.05, -.02, 4);
    spire(K, F, SNOW(winter, c), .23, .07, -.02, .23, -.02, 12); spire(K, F, '#2a1a14', .02, .03, -.02, .3, -.02, 6);
    hangLantern(K, F, .17, .25, .1, 1, i); if (R() < .5) hangLantern(K, F, -.19, .25, -.08, 1, i + 1);
    return;
  }
  box(K, F, 'wood#8a6a4a', .26, .09, .14, 0, 0, .02); box(K, F, 'wood#5a4030', .28, .015, .16, 0, .09, .02);
  for (let k = 0; k < 3; k++) { const x = -.08 + k * .08; if (R() < .5) cyl(K, F, 'wood#c8a060', .028, .032, .03, x, .105, .03, 7); else box(K, F, ['#b86a30', '#6a8a3a', '#d8c8a0', '#8a3a2a'][Math.floor(R() * 4)], .05, .03, .05, x, .105, .03); }
  cyl(K, F, 'clay', .03, .025, .07, .17, 0, .1, 7);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, 'wood#4a3020', .014, .27, .014, sx * .14, 0, sz * .11);
  frustum(K, F, SNOW(winter, c), .38, .3, .38, .02, .26, .34);                                   // a ridge tent over the stall
  box(K, F, c.replace(/#.*/, '#7a3a2a'), .38, .03, .005, 0, .23, .15);                             // a valance along the front
  hangLantern(K, F, -.17, .25, .15, 1.1, i); hangLantern(K, F, .17, .25, .15, 1.1, i + 1);
}
// between the stalls: a lantern pole strung with two lanterns, or jars and baskets stacked for sale
function eMarketFill(K, F, i, R) {
  if (i % 2 === 0) { box(K, F, 'wood#4a3020', .02, .46, .02, 0, 0, 0); box(K, F, 'wood#4a3020', .2, .015, .015, 0, .42, 0); hangLantern(K, F, -.08, .42, 0, 1, i); hangLantern(K, F, .08, .42, 0, 1, i + 1); }
  else { for (let k = 0; k < 3; k++) cyl(K, F, 'clay', .035, .03, .08, (k - 1) * .07, 0, (k % 2) * .05, 7); cyl(K, F, 'wood#c8a060', .04, .045, .04, .02, 0, -.07, 7); }
}
// the market gate: a three-bay paifang over the street into the square, lanterns under its eaves
// (hw: half the street's clear width where it stands; the posts go just inside it so the gate frames the street)
function marketGate(K, F, winter, hw = .34) {
  const px = Math.max(.18, Math.min(.36, hw - .05)), sp = Math.max(px * 2 + .02, Math.min(px * 2 + .12, hw * 2 - .2));
  for (const sx of [-1, 1]) { cyl(K, F, RED, .03, .03, .55, sx * px, 0, 0, 6); box(K, F, 'greybrick', .08, .06, .08, sx * px, -.05, 0);
    for (const sz of [-1, 1]) box(K, F, RED, .012, .16, .05, sx * px, 0, sz * .04, sz * .3); }   // braces either side of the post's foot
  box(K, F, RED, sp, .05, .05, 0, .44, 0); box(K, F, RED, px * 2, .035, .04, 0, .3, 0); box(K, F, '#2a5a50', Math.min(.3, px * 1.1), .08, .03, 0, .34, 0); box(K, F, '#c8a040', Math.min(.2, px * .75), .04, .035, 0, .36, 0);
  eRoof(K, F, 'roof_etile_green', sp, .08, .55, winter, .06);
  for (const sx of [-1, 1]) hangLantern(K, F, sx * px * .58, .43, 0, 1.1, sx > 0 ? 1 : 0);
}
// the square's centrepiece: a bronze incense cauldron on a two-step stone base, a lantern either side
function eCentre(K, F, winter) {
  box(K, F, 'greybrick', .34, .05, .34, 0, -.05, 0); box(K, F, 'limestone', .24, .05, .24, 0, 0, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(K, F, '#4a5a48', .008, .008, .05, sx * .05, .05, sz * .05, 4);   // legs
  cyl(K, F, '#5a6a50', .085, .07, .09, 0, .09, 0, 10); cyl(K, F, '#3e4a3a', .09, .09, .015, 0, .18, 0, 10);
  for (const sx of [-1, 1]) box(K, F, '#4a5a48', .015, .045, .05, sx * .075, .19, 0);                                         // handles
  cyl(K, F, '#ff9a4a!c', .04, .04, .012, 0, .185, 0, 8);                                                                      // embers
  for (const sx of [-1, 1]) lantern(K, F.sub(sx * .27, -.05, 0));
}
// a jetty of dark planks on posts, a lantern post at its end
function ePier(K, F, L, back, R, rank, i) {
  box(K, F, 'board#b89a78', L + back, .035, .2, (L - back) / 2, .1, 0);
  for (let t = .15; t < L; t += .3) for (const sz of [-1, 1]) cyl(K, F, 'wood#4a3424', .02, .02, .55, t, -.4, sz * .1, 5);
  for (let t = .4; t < L; t += .6) for (const sz of [-1, 1]) cyl(K, F, 'wood#3a2a1e', .015, .015, .08, t, .13, sz * .09, 5);   // mooring bollards
  eLamp(K, F.sub(L - .06, .18, .08, 0), true);
}
// sampan: a low flat hull, an arched mat roof amidships, a sculling oar; now and then a fishing junk with one batten sail
const MAT = 'roof_thatch#c8b08a';
function sampan(K, x, z, ang, size = 1, sail = false, seed = 0) {
  const F = new Frame(x, -.03, z, -ang), len = .6 * size, beam = .17 * size;
  K.push('wood#7a5a40', F.apply(hullGeo(len, beam, .07 * size)));
  box(K, F, 'board#9a8060', len * .7, .01, beam * .7, 0, .07 * size, 0);
  if (sail && seed % 3 === 0) { battenSail(K, F.sub(len * .05, .07 * size, 0, .3), .22 * size, .32 * size, 'cloth_linen#b8784a'); return; }
  const g = new THREE.CylinderGeometry(beam * .48, beam * .48, len * .38, 8, 1, true, 0, Math.PI); g.rotateZ(Math.PI / 2); g.translate(-len * .05, .07 * size, 0);
  K.push(MAT, F.apply(g));
  box(K, F, 'wood#4a3424', len * .4, .008, .012, -len * .55, .08 * size, 0, .25);   // the yuloh off the stern
}
// a junk: a deep hull with a high stern castle, three masts of ochre and rust batten sails
function junk(K, x, z, ang, s = 1) {
  const F = new Frame(x, -.05, z, -ang), len = 1.2 * s, beam = .36 * s;
  K.push('wood#5a3e2a', F.apply(hullGeo(len, beam, .18 * s)));
  box(K, F, 'board#9a8060', len * .75, .015, beam * .7, 0, .18 * s, 0);
  box(K, F, 'wood#6a4a30', len * .22, .1 * s, beam * .72, -len * .36, .18 * s, 0); box(K, F, RED, len * .23, .012, beam * .74, -len * .36, .28 * s, 0);
  box(K, F, 'wood#6a4a30', len * .12, .05 * s, beam * .5, len * .36, .18 * s, 0);
  const SAILS = ['cloth_linen#b8784a', 'cloth_linen#a85a3a', 'cloth_linen#c89a60'];
  [[-.18, .62, .34], [.08, .8, .42], [.32, .5, .28]].forEach(([mx, h, w], k) => battenSail(K, F.sub(mx * len, .18 * s, 0, .35), w * s, h * s, SAILS[k]));
}
// a mast with a batten sail: a stiff fan of panels across dark battens, swung a little off the keel line by the sub-frame
function battenSail(K, F, w, h, key) {
  cyl(K, F, 'wood#3a2a1e', .008, .006, h + .1, 0, 0, 0, 4);
  box(K, F, key, w, h * .82, .01, -w * .4, h * .15, 0);
  for (let k = 0; k <= 5; k++) box(K, F, '#2a1e16', w + .02, .01, .016, -w * .4, h * .15 + k * h * .82 / 5 - .005, 0);
}
// the hull shared with decor.js's boats (re-built here to keep styles independent of decor)
function hullGeo(len, beam, depth) {
  const sh = new THREE.Shape(); sh.moveTo(-len / 2, -beam * .4); sh.quadraticCurveTo(-len * .1, -beam * .55, len * .25, -beam * .45); sh.quadraticCurveTo(len * .45, -beam * .25, len / 2, -beam * .1);
  sh.lineTo(len / 2, beam * .1); sh.quadraticCurveTo(len * .45, beam * .25, len * .25, beam * .45); sh.quadraticCurveTo(-len * .1, beam * .55, -len / 2, beam * .4); sh.lineTo(-len / 2, -beam * .4);
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, depth, 0);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < depth / 2) { p.setX(i, p.getX(i) * .85); p.setZ(i, p.getZ(i) * .55); }
  g.computeVertexNormals(); return g;
}
// harbour light: a brick watchtower with a pavilion on top, a lantern burning inside
function eLighthouse(K, F, winter) {
  box(K, F, 'greybrick', .4, .08, .4, 0, -.05, 0); box(K, F, 'greybrick', .3, .8, .3, 0, 0, 0);
  for (let k = 0; k < 3; k++) box(K, F, '#2a2a30', .06, .1, .01, 0, .15 + k * .22, .155);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(K, F, RED, .018, .018, .2, sx * .12, .8, sz * .12, 6);
  box(K, F, '#ff9a4a!c', .12, .1, .12, 0, .84, 0); eRoof(K, F, 'roof_etile', .3, .3, 1.0, winter, .08);
}

// ======================= scrap =======================
const SHEETS = ['corr_rust', 'corr_rust', 'corr_grey', 'corr_blue', 'board', 'concrete'];
// weathering: sheets and concrete come out dulled and dirtied by a tint, half the time
const GRIME = ['', '#c8b8a0', '#b8a890', '#c0b098', '#a89c88'];
const grimy = (k, R) => k + (k === 'concrete_dark' ? '' : GRIME[Math.floor(R() * GRIME.length)]);
const TARPS = ['cloth_linen#6a8ab8', 'cloth_teal#8aa098', 'cloth_linen#b89a68', 'cloth_linen#7a8a5a', 'cloth_red#b07a60', 'cloth_linen#c88a48'];
// rust runs and soot down a wall face at z (front +, back -)
function streaks(K, F, w, h, z, R, key = '#4a3020') { const n = 1 + Math.floor(R() * 3); for (let i = 0; i < n; i++) box(K, F, key, .015 + R() * .02, h * (.3 + R() * .5), .006, (R() - .5) * w * .85, -.05 + h * (.15 + R() * .1), z); }
// a heap of broken concrete and sheet at a wall's foot
function rubble(K, F, x, z, R, n = 3, key = 'concrete') {
  for (let i = 0; i < n; i++) { const g = new THREE.DodecahedronGeometry(.03 + R() * .04, 0); g.scale(1.3, .6, 1); g.translate(x + (R() - .5) * .14, -.04, z + (R() - .5) * .1); K.push(i % 3 === 2 ? 'corr_rust' : key, F.apply(g)); }
}
function sHouse(K, F, w, d, storeys, c) {
  const R = c.R;
  if (storeys >= 2 && R() < .55) {  // an old concrete block, patched: dark empty windows, a sheet-metal shack on its roof
    const h = storeys * .26 + .02, ck = grimy(R() < .5 ? 'concrete' : 'concrete_dark', R); box(K, F, ck, w, h, d, 0, -.05, 0);
    const nw = Math.round(w / .16);
    for (let s = 0; s < storeys; s++) for (let i = 0; i < nw; i++) for (const sz of [1, -1]) { const lit = ((i * 7 + s * 13 + c.seed) % 6) === 0, x = -w / 2 + (i + .5) * w / nw, y = -.05 + s * .26 + .1;
      if (!lit && R() < .2) { box(K, F, 'board', .085, .11, .015, x, y - .005, sz * (d / 2 + .004)); continue; }                          // boarded up
      box(K, F, lit ? '#3a2e24!e' : '#16161a', .07, .1, .015, x, y, sz * (d / 2 + .004));
      if (R() < .35) box(K, F, '#5a5048', .03, .12, .006, x + (R() - .5) * .03, y - .12, sz * (d / 2 + .007)); }                        // stains under the sills
    streaks(K, F, w, h, d / 2 + .008, R, '#4a4038'); streaks(K, F, w, h, -d / 2 - .008, R, '#4a4038');
    if (R() < .6) { box(K, F, grimy(SHEETS[Math.floor(R() * 4)], R), w * .45, .16, d * .5, w * .2, h - .05, -d * .15); leanto(K, F, 'corr_grey', w * .5, d * .55, h + .11, .04, w * .2, -d * .15); }
    else if (R() < .6) leanto(K, F, TARPS[Math.floor(R() * TARPS.length)], w * .6, d * .5, h - .04, .02, (R() - .5) * w * .3, (R() - .5) * d * .3);   // a tarp over a hole in the roof
    if (R() < .5) cyl(K, F, 'corr_grey', .06, .06, .12, -w * .3, h - .05, d * .2, 8);
    if (R() < .4) { box(K, F, 'iron', .006, .06, .006, w * .35, h - .05, -d * .3); const g = new THREE.SphereGeometry(.05, 7, 3, 0, 6.283, 0, 1.1); g.rotateX(-.8); g.translate(w * .35, h + .03, -d * .3); K.push('#b8b4a8', F.apply(g)); }  // a dish
    if (R() < .7) rubble(K, F, (R() - .5) * w * .7, d / 2 + .08, R, 3 + Math.floor(R() * 3), ck);
    return;
  }
  const h = .24 + (storeys > 1 ? .1 : 0), key = grimy(SHEETS[Math.floor(R() * SHEETS.length)], R);
  box(K, F, key, w, h, d, 0, -.05, 0);
  streaks(K, F, w, h, d / 2 + .009, R);
  // patches of other sheets on the walls
  if (R() < .6) box(K, F, SHEETS[Math.floor(R() * 4)], w * .35, h * .5, .01, (R() - .5) * w * .4, -.02, d / 2 + .006);
  box(K, F, '#1a1614', .09, .15, .012, (R() - .5) * w * .5, -.05, d / 2 + .007);
  if (R() < .7) box(K, F, ((c.seed * 3) % 5) < 2 ? '#3a2e24!e' : '#16161a', .07, .06, .012, w * .25, .07, d / 2 + .007);
  // a lean-to roof of corrugated sheet, sometimes with a tarp on it
  const rk = grimy(R() < .7 ? 'corr_rust' : 'corr_grey', R); leanto(K, F, c.winter ? 'roof_snow' : rk, w + .08, d + .1, h - .05, .08);
  if (!c.winter) for (let k = 0; k < (R() < .6 ? 1 : 2); k++) leanto(K, F, grimy(SHEETS[Math.floor(R() * 4)], R), w * (.18 + R() * .15), d + .1, h - .05 + .008 * (k + 1), .08, (R() - .5) * w * .6);   // patched with odd sheets
  if (R() < .45) leanto(K, F, TARPS[Math.floor(R() * TARPS.length)], w * (.35 + R() * .3), d * .55, h - .02, .04, (R() - .5) * w * .3, (R() - .5) * d * .2);
  if (R() < .3) for (let i = 0; i < 2; i++) box(K, F, 'iron', .04, .025, .04, (R() - .5) * w * .7, h + .02, (R() - .5) * d * .6);      // tyres and junk weighing the roof down
  if (R() < .45) rubble(K, F, (R() < .5 ? -1 : 1) * (w / 2 + .05), (R() - .5) * d * .6, R, 2 + Math.floor(R() * 2), 'corr_grey');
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
function scaffoldTower(K, F, h, roof = 'corr_rust', fire = true, gy = 0) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, 'beam', .035, h, .035, sx * .13, 0, sz * .13);
  box(K, F, 'board', .36, .03, .36, 0, h - .2, 0); for (const s of [-1, 1]) { box(K, F, 'corr_grey', .36, .12, .015, 0, h - .17, s * .175); box(K, F, 'corr_grey', .015, .12, .36, s * .175, h - .17, 0); }
  leanto(K, F, roof, .42, .42, h, .06);
  workLight(K, F, h - .02);
  if (fire) { fireDrum(K, F, .22, .22, gy); scorch(K, F, .22, .22, .15, gy + .006); }
}
// a caged work lamp under a lookout's roof, each side, and the platform's sheet lit below it (dull rust by day)
function workLight(K, F, y) {
  for (const s of [-1, 1]) { box(K, F, '#2a2622', .05, .02, .05, 0, y - .03, s * .17); box(K, F, '#ffe2a0!c', .035, .03, .035, 0, y - .06, s * .17);
    box(K, F, '#4a2c1a!c', .2, .1, .006, 0, y - .2, s * .185); }
}
// a scorched patch round a fire: dark soot by day, a pool of firelight after dark
function scorch(K, F, x, z, r = .14, y = -.045) { const g = new THREE.CircleGeometry(r, 9); g.rotateX(-Math.PI / 2); g.translate(x, y, z); K.push('#34241a!c', F.apply(g)); }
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
    if (i % 3 === 0) { box(K, f, 'beam', .03, .48, .03, L / 2, 0, -.03);
      // every other post carries a bulb on a bracket over the fence, its glow on the sheets below: the edge reads as a dotted line after dark
      if (i % 6 === 0) { box(K, f, 'beam', .015, .015, .1, L / 2, .46, 0); box(K, f, '#ffc878!c', .03, .025, .03, L / 2, .44, .05); box(K, f, '#ffc878!c', .03, .025, .03, L / 2, .44, -.06);
        for (const sz of [1, -1]) box(K, f, '#4a2c1a!c', .14, .18, .004, L / 2, .22, sz * .02); } } }
  for (let i = 5; i < n; i += 12) { if (nearGate(i)) continue; const [x, z] = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n];
    scaffoldTower(K, new Frame(x, W.heightAt(x, z) - .05, z, -Math.atan2(b[1] - a[1], b[0] - a[0])), .85, 'corr_rust', i % 24 === 5, .05); }
  for (const gi of gates) { const a = P[(gi - 2 + n) % n], b = P[(gi + 2) % n], [x, z] = P[gi], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), f = new Frame(x, W.heightAt(x, z) - .05, z, -ang);
    for (const sx of [-1, 1]) { box(K, f, sx > 0 ? 'corr_blue' : 'corr_rust', .7, .26, .26, sx * .58, 0, 0); box(K, f, sx > 0 ? 'corr_rust' : 'corr_grey', .6, .26, .26, sx * .55, .26, 0); }
    box(K, f, 'beam', .04, .6, .04, -.24, 0, .1); box(K, f, 'beam', .04, .6, .04, .24, 0, .1); box(K, f, 'board', .55, .08, .03, 0, .5, .1);
    // the gate by night: floodlights on the posts, a string of bulbs across the header, fire drums both sides of the opening
    for (const sx of [-1, 1]) { box(K, f, '#2a2622', .06, .04, .05, sx * .24, .6, .1); box(K, f, '#fff0c0!c', .045, .035, .02, sx * .24, .6, .13);
      for (const sz of [-1, 1]) { fireDrum(K, f, sx * .32, sz * .3, .05); scorch(K, f, sx * .3, sz * .34, .13, .056); } }
    for (let k = 0; k < 5; k++) box(K, f, '#ffb860!c', .022, .022, .022, -.2 + k * .1, .47 - (k % 2) * .012, .12);
    box(K, f, '#3a2416!c', .5, .06, .006, 0, .505, .117); }
}

// ---- scrap market: stalls of poles and tarps over a plank on drums, oil-drum fires and crates between them
function sStall(K, F0, i, R, winter) {
  const F = F0.sub((R() - .5) * .06, 0, (R() - .5) * .06, (R() - .5) * .5), t = TARPS[(i + Math.floor(R() * 3)) % TARPS.length];   // set down any old how
  box(K, F, grimy(SHEETS[Math.floor(R() * 4)], R), .34, .3, .015, 0, -.05, -.12, (R() - .5) * .06);                                  // a sheet propped up behind
  for (const sx of [-1, 1]) box(K, F, 'beam', .018, .24 + (R() - .5) * .03, .018, sx * .15, -.05, .13, (R() - .5) * .15);
  leanto(K, F, winter ? 'roof_snow' : t, .38, .3, .17, .08, (R() - .5) * .03, .01);                                                  // the tarp, sagging to the front
  for (const sx of [-1, 1]) cyl(K, F, R() < .5 ? 'corr_rust' : 'corr_blue', .035, .035, .08, sx * .09, 0, .06, 7);                  // drums under a plank counter
  box(K, F, 'board', .3, .015, .1, 0, .08, .06, (R() - .5) * .08);
  for (let k = 0; k < 3; k++) box(K, F, ['#6a7040', '#8a2a20', '#5a5a58', '#a89060'][Math.floor(R() * 4)], .04, .03 + R() * .02, .035, -.09 + k * .09, .095, .06);   // cans, jerrycans, parts
  box(K, F, 'board', .09, .08, .09, .23, 0, -.02, R()); if (R() < .6) box(K, F, 'board#a89878', .07, .06, .07, .23, .08, -.02, R());
  if (R() < .5) for (let k = 0; k < 2 + Math.floor(R() * 2); k++) tyre(K, F, -.23, k * .033, -.02);
  if (R() < .3) fireDrum(K, F, -.22, .14);
}
function fireDrum(K, F, x = 0, z = 0, y = 0) {
  if (y) F = F.sub(0, y, 0);
  cyl(K, F, 'corr_rust#a08070', .04, .038, .1, x, 0, z, 7); box(K, F, '#ff5a18!c', .055, .015, .055, x, .1, z);
  const g = new THREE.ConeGeometry(.028, .09, 5); g.translate(x, .15, z); K.push('#ffa030!c', F.apply(g));
  const h = new THREE.ConeGeometry(.016, .06, 4); h.translate(x + .01, .19, z); K.push('#ffd060!c', F.apply(h));
}
// a tyre: a flat torus (the hole reads from above), lying at y, or stood on edge when up
function tyre(K, F, x, y, z, up = false, rot = 0, r = .04) {
  const g = new THREE.TorusGeometry(r, r * .42, 5, 10); if (!up) g.rotateX(Math.PI / 2); else g.rotateY(rot);
  g.translate(x, y + (up ? r * 1.42 : r * .42), z); K.push('#3a3634', F.apply(g));
}
// a tyre dump: two or three uneven stacks, a tyre leaning against them, a rusty drum or a crate for scale
function tyrePile(K, F, R) {
  const n = 2 + (R() < .5 ? 1 : 0);
  for (let s = 0; s < n; s++) { const x = (s - (n - 1) / 2) * .085, z = (R() - .5) * .04, h = 1 + Math.floor(R() * 4);
    for (let i = 0; i < h; i++) tyre(K, F, x + (R() - .5) * .012, -.05 + i * .033, z + (R() - .5) * .012); }
  tyre(K, F, (R() - .5) * .1, -.05, .07, true, (R() - .5) * .6);
  if (R() < .6) cyl(K, F, R() < .5 ? 'corr_rust' : 'corr_blue', .035, .035, .1, -.15 + (R() < .5 ? .3 : 0), -.05, -.04, 7);
  else box(K, F, 'board', .07, .06, .07, .15, -.05, -.03, R());
}
function sMarketFill(K, F, i, R) {
  if (i % 3 !== 1) { fireDrum(K, F); for (const a of [0, 2.2, 4.1]) if (R() < .6) box(K, F, 'board', .05, .04, .05, Math.cos(a) * .1, 0, Math.sin(a) * .1); }     // a fire with crates to sit on
  else { box(K, F, 'board', .1, .08, .1, 0, 0, 0, R()); box(K, F, 'board#a89878', .08, .07, .08, .01, .08, 0, R()); if (R() < .5) box(K, F, 'corr_blue', .08, .06, .08, .1, 0, .02, R()); }
}
// salvage in the yards and gaps the houses left inside the fence: car hulks, water tanks on stands, garden plots behind
// scrap fences, scrap heaps, tyre stacks
function sFill(W, s, K, o, dec) {
  const { R, M } = o, n = 10 + o.rank * 9; let made = 0;
  const KINDS = [['wreck', .44, .24], ['wreck', .44, .24], ['tank', .3, .3], ['garden', .62, .44], ['garden', .5, .5], ['heap', .34, .3], ['tyres', .34, .2], ['bus', .95, .3]];
  for (let t = 0; t < 900 && made < n; t++) {
    const a = R() * 6.283, r = .6 + R() * (2.2 + o.rank * 1.6), x = M[0] + Math.cos(a) * r, z = M[1] + Math.sin(a) * r, [kind, w, d] = KINDS[Math.floor(R() * KINDS.length)], ang = (s.plan.mainAng || 0) + (R() < .5 ? 0 : Math.PI / 2) + (kind === 'wreck' ? (R() - .5) * .8 : 0);
    const loose = kind === 'wreck';   // hulks may stand half in the street; all of it up to the fence
    if (!dec.fits(x, z, w, d, ang, .03, loose ? -.1 : .04, .2)) continue;
    dec.mark(x, z, w, d, ang, .03); made++;
    const f = new Frame(x, o.y0, z, -ang);
    if (kind === 'wreck' || kind === 'bus') { wreck(K, f.sub(0, -.04, 0, 0), R, kind === 'bus'); if (R() < .5) rubble(K, f, (R() - .5) * w, d / 2, R, 2, 'corr_rust'); }
    else if (kind === 'tank') { for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, f, 'beam', .025, .22, .025, sx * .09, -.05, sz * .09); box(K, f, 'board', .24, .02, .24, 0, .17, 0);
      cyl(K, f, R() < .5 ? 'corr_grey#b0a898' : 'corr_blue#a8a090', .11, .11, .2, 0, .19, 0, 10); cyl(K, f, 'iron', .008, .008, .25, .1, -.05, .08, 4); }
    else if (kind === 'garden') { box(K, f, '#5a4630', w - .04, .02, d - .04, 0, -.045, 0);
      for (let k = 0; k < Math.floor((d - .08) / .08); k++) for (let j = 0; j < Math.floor((w - .08) / .07); j++) if (R() < .85) box(K, f, R() < .7 ? '#5a7a34' : '#7a8a3a', .045, .03 + R() * .03, .035, -w / 2 + .07 + j * .07, -.03, -d / 2 + .08 + k * .08);
      for (const [px, pz, pw, pd] of [[0, -d / 2, w, .015], [-w / 2, 0, .015, d], [w / 2, 0, .015, d]]) box(K, f, SHEETS[Math.floor(R() * 5)], pw, .1 + R() * .04, pd, px, -.05, pz);
      if (R() < .6) cyl(K, f, 'corr_rust', .03, .03, .07, w / 2 - .05, -.03, d / 2 - .05, 6); }
    else if (kind === 'heap') { for (let i = 0; i < 7; i++) { const g = new THREE.DodecahedronGeometry(.05 + R() * .05, 0); g.scale(1.4, .7, 1); g.translate((R() - .5) * w * .7, -.03 + (i > 4 ? .04 : 0), (R() - .5) * d * .7); K.push(SHEETS[Math.floor(R() * 6)], f.apply(g)); }
      tyre(K, f, w / 2 - .05, -.05, 0); tyre(K, f, w / 2 - .06, -.017, .01); }
    else tyrePile(K, f, R);
  }
}

// ---- the style records settlements.js and decor.js ask for
export const STYLES = {
  modern: MODERN,
  jazz_age: TWENTIES,
  neon: CYBER,
  eastern: {
    name: 'eastern', squareWalls: true, roofs: () => 'roof_etile', house: eHouse, hW: [.46, .46, .44, .42, .42], hD: [.44, .46, .5, .52, .56],
    castle: (K, F, sz, big, rank, winter) => palace(K, F, sz * 1.15, big, rank, winter),
    church: (K, F, w, d, big, rank, winter) => pagoda(K, F, big ? 7 : 5, big ? .5 : .38, winter),
    hall: (K, F, w, d, winter) => eHall(K, F, w, d, winter, true),
    walls: eWalls, centre: eCentre, streetGate: (K, F, winter, hw) => marketGate(K, F, winter, hw), windmill: false, lighthouse: eLighthouse, stoneKey: 'greybrick', millRoof: 'roof_etile',
    stall: eStall, stallSize: [.38, .3], marketFill: eMarketFill, marketGate, lamp: eLamp, pier: ePier, boat: sampan, ship: junk,
  },
  scrap: {
    name: 'scrap', roofs: () => 'corr_rust', house: sHouse, hW: [.42, .42, .42, .44, .44], hD: [.38, .4, .44, .48, .5], gap: .06,
    castle: (K, F, sz, big) => fort(K, F, sz, big),
    church: (K, F, w, d, big) => waterTower(K, F, big),
    hall: (K, F, w, d, winter) => warehouse(K, F, w, d, winter),
    walls: sWalls, centre: (K, F) => { cyl(K, F, 'corr_rust', .06, .06, .12, 0, 0, 0, 8); box(K, F, '#ff9a40!e', .08, .02, .08, 0, .12, 0); },
    windmill: false, lighthouse: false, stoneKey: 'concrete', millRoof: 'corr_rust',
    stall: sStall, stallSize: [.36, .28], marketFill: sMarketFill, fill: sFill,
  },
};
export { leanto, scaffoldTower, eHouse, sHouse, pagoda, paifang, waterTower };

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
