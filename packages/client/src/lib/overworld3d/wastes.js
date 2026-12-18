// Wasteland dressing props.js hands off to:
//  - the post-apocalyptic ruined city. Each old-town field gets a downtown of gutted high-rises with mid-rise blocks
//    round it, and the rest of the ruins look becomes razed suburbs: collapsed houses, bare foundations, rubble heaps.
//  - the cyberpunk wastes between the cities: power lines along the ways, roadside holo boards, and sites spaced
//    across the open waste (dead towers with squatters' lights, solar arrays, comm masts, scrap heaps, cooling towers,
//    crashed flyers), with junk strewn between them.
import * as THREE from 'three';
import { C, LOOKS, PAD } from './worldmap.js';
import { hash2, vnoise, rng, strSeed } from './noise.js';
import { Frame, box, cyl } from './kit.js';
import { panel } from './modern.js';
import * as STY from './styles.js';
import { squat, stackTower, factory } from './cyber.js';

const CON = ['concrete', 'concrete_dark'];
const HOLO = ['cyber_holo_ad_face', 'cyber_holo_ad_bottle', 'cyber_holo_ad_shoe'];
const RED = '#ff3048!c';
const ownD = (W, x, z) => (W.ownDist ? W.ownDist(x, z) : 99);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const wp = (f, x, y, z) => { const v = V(x, y, z).applyMatrix4(f.m); return [v.x, v.y, v.z]; };   // a frame-local point in world space
// a straight member between two world points (cables, braces, booms)
function beam(K, key, a, b, t = .012) {
  const d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); if (L < 1e-4) return;
  const g = new THREE.BoxGeometry(t, t, L); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d.normalize()));
  g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); K.push(key, g);
}
// a box tipped over: turned ry, then tilted rx about its own x and rz about z, resting at (x, y, z) in frame f
function tbox(K, f, key, w, h, d, x, y, z, ry = 0, rx = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d); g.rotateX(rx); g.rotateZ(rz); g.rotateY(ry); g.translate(x, y + h / 2, z); K.push(key, f.apply(g));
}
const lump = (K, f, key, s, x, z, r) => { const g = new THREE.DodecahedronGeometry(s, 0); g.scale(1.4, .45 + r() * .2, 1.1); g.rotateY(r() * 3); g.translate(x, -.02, z); K.push(key, f.apply(g)); };

// ---- pieces
// a high-rise gutted to its frame. Columns stand on a grid, broken off lower toward the edges. Floor slabs span only
// the columns still standing at their level, with some fallen. The lower storeys are still panelled, with black
// window bands (or o.win: a facade texture whose windows light at night). Rebar sticks out of the stumps, and
// rubble and a fallen slab lie at the foot.
export function skeleton(K, f, r, w, d, floors, o = {}) {
  const fh = .27, key = o.key || CON[r() < .5 ? 0 : 1], nx = Math.max(2, Math.round(w / .42)), nz = Math.max(2, Math.round(d / .42)), skin = o.skin ?? .5;
  const col = [], X = (i) => -w / 2 + i * w / nx, Z = (j) => -d / 2 + j * d / nz;
  for (let i = 0; i <= nx; i++) { col.push([]); for (let j = 0; j <= nz; j++) { const e = Math.max(Math.abs(i / nx - .5), Math.abs(j / nz - .5)) * 2;
    const h = Math.max(2, Math.min(floors, Math.round(floors * (1 - e * (.1 + r() * .45)) - r() * 1.4))); col[i].push(h);
    box(K, f, key, .075, h * fh, .075, X(i), 0, Z(j)); if (r() < .55) cyl(K, f, 'iron', .006, .006, .08 + r() * .12, X(i), h * fh, Z(j), 3); } }
  const top = Math.max(...col.flat());
  for (let s = 1; s <= top; s++) { let x0 = 9, x1 = -9, z0 = 9, z1 = -9;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) if (col[i][j] >= s) { x0 = Math.min(x0, X(i)); x1 = Math.max(x1, X(i)); z0 = Math.min(z0, Z(j)); z1 = Math.max(z1, Z(j)); }
    if (x1 - x0 < .2 || z1 - z0 < .2 || r() < .08 + (s / top) * .3) continue;
    const cut = s > top * .5 && r() < .5;   // a slab half fallen through
    box(K, f, key, (x1 - x0) * (cut ? .55 : 1) + .06, .045, z1 - z0 + .06, (x0 + x1) / 2 - (cut ? (x1 - x0) * .22 : 0), s * fh - .045, (z0 + z1) / 2); }
  // the skin: per bay along each side, panelled up some way under the lower of its two columns
  const bays = [];
  for (let i = 0; i < nx; i++) for (const [j, sz] of [[0, -1], [nz, 1]]) bays.push([(X(i) + X(i + 1)) / 2, sz * d / 2, w / nx, .04, Math.min(col[i][j], col[i + 1][j])]);
  for (let j = 0; j < nz; j++) for (const [i, sx] of [[0, -1], [nx, 1]]) bays.push([sx * w / 2, (Z(j) + Z(j + 1)) / 2, .04, d / nz, Math.min(col[i][j], col[i][j + 1])]);
  for (const [x, z, bw, bd, hmax] of bays) { const hb = Math.min(hmax, Math.round(hmax * (skin + (r() - .5) * .35))); if (hb < 1) continue;
    if (o.win) { box(K, f, o.win, bw + .002, hb * fh, bd + .002, x, .02, z); continue; }
    box(K, f, key, bw + .002, hb * fh, bd + .002, x, 0, z);
    for (let s = 0; s < hb; s++) if (r() < .85) box(K, f, '#121216', bw > .1 ? bw * .7 : bw + .012, .1, bd > .1 ? bd * .7 : bd + .012, x, s * fh + .1, z); }
  for (let i = 0; i < 7 + w * 4; i++) lump(K, f, r() < .6 ? key : 'rubble', .07 + r() * .1, (r() - .5) * (w + .8), (r() < .5 ? -1 : 1) * (d / 2 + r() * .35), r);
  if (r() < .6) { const sx = r() < .5 ? -1 : 1; tbox(K, f, key, w * .6, .045, .5, sx * (w / 2 + .12), 0, 0, Math.PI / 2, 0, sx * -.9); }
}
// a house fallen in: wall stubs, a roof slab slumped across them, rubble
function collapsed(K, f, r) {
  const w = .55 + r() * .4, d = .45 + r() * .3, wk = r() < .6 ? 'concrete' : 'brick_a';
  for (const [x, z, L, rot] of [[0, -d / 2, w, 0], [0, d / 2, w, 0], [-w / 2, 0, d, 1], [w / 2, 0, d, 1]]) if (r() < .8) box(K, f, wk, rot ? .05 : L * (.5 + r() * .5), .08 + r() * .2, rot ? L * (.5 + r() * .5) : .05, x, 0, z);
  tbox(K, f, r() < .5 ? 'corr_rust' : r() < .5 ? 'roof_brown' : 'concrete_dark', w * .95, .03, d * .9, 0, .02, 0, 0, (r() < .5 ? -1 : 1) * (.22 + r() * .2), (r() - .5) * .2);
  for (let i = 0; i < 4; i++) lump(K, f, r() < .5 ? wk : 'rubble', .05 + r() * .07, (r() - .5) * (w + .4), (r() - .5) * (d + .4), r);
}
// a razed lot: the footing of a house in the dirt, maybe a chimney stub or a step
function foundation(K, f, r) {
  const w = .6 + r() * .6, d = .5 + r() * .4;
  box(K, f, 'concrete', w, .03, d, 0, 0, 0);
  for (const [x, z, a, b] of [[0, -d / 2, w, .06], [0, d / 2, w, .06], [-w / 2, 0, .06, d], [w / 2, 0, .06, d]]) if (r() < .85) box(K, f, 'concrete_dark', a, .06 + r() * .08, b, x, 0, z);
  if (r() < .5) box(K, f, r() < .5 ? 'brick_a' : 'concrete', .1, .18 + r() * .2, .1, (r() - .5) * w * .7, 0, (r() - .5) * d * .7);
  if (r() < .6) lump(K, f, 'rubble', .08 + r() * .06, (r() - .5) * w * .5, (r() - .5) * d * .5, r);
}
// a heap of broken concrete and brick, slabs and rebar sticking out
function mound(K, f, r, s = 1) {
  for (let i = 0; i < 12 * s; i++) { const a = r() * 6.28, q = r() * .45 * s; lump(K, f, ['concrete', 'concrete_dark', 'rubble', 'brick_a'][Math.floor(r() * 4)], (.09 + r() * .1) * s * (1 - q), Math.cos(a) * q, Math.sin(a) * q, r); }
  for (let i = 0; i < 3; i++) tbox(K, f, 'concrete', .3 * s, .04, .2 * s, (r() - .5) * .4 * s, .02, (r() - .5) * .4 * s, r() * 3, (r() - .5) * 1.2, (r() - .5) * .8);
  for (let i = 0; i < 4; i++) { const x = (r() - .5) * .4 * s, z = (r() - .5) * .4 * s; beam(K, 'iron', wp(f, x, .04, z), wp(f, x + (r() - .5) * .2, .2 + r() * .12, z + (r() - .5) * .2), .008); }
}

// ---------------- post-apocalyptic: the ruined city
// (prepare) in each old-town field, the blocks near the middle become one tall gutted tower each, and some of the
// next ring become mid-rise blocks, in place of their two low shells
export function planDowntown(W) {
  for (const fld of W.ruinFields) { const ca = Math.cos(fld.ang), sa = Math.sin(fld.ang), blocks = new Map();
    for (const s of fld.shells) { const dx = s[0] - fld.x, dz = s[1] - fld.z, u = dx * ca + dz * sa, v = -dx * sa + dz * ca;
      const a = Math.round((u + fld.off) / fld.sp - .5), b = Math.round((v + fld.off) / fld.sp - .5), k = `${a},${b}`;
      if (!blocks.has(k)) blocks.set(k, { a, b, list: [] }); blocks.get(k).list.push(s); }
    const R = rng(strSeed(`dt${fld.x},${fld.z}`) ^ W.seed), keep = []; fld.towers = [];
    for (const B of blocks.values()) { const u = (B.a + .5) * fld.sp - fld.off, v = (B.b + .5) * fld.sp - fld.off, x = fld.x + u * ca - v * sa, z = fld.z + u * sa + v * ca, rr = Math.hypot(x - fld.x, z - fld.z) / fld.R;
      const clear = W.roadDist(x, z) > 1.9 && W.riverDist(x, z) > 1.2 && !W.isWater(x, z) && ownD(W, x, z) > 4 && W.lookName(x, z) !== 'toxic_water';
      const tall = clear && rr < .55, mid = clear && !tall && rr < .85 && R() < .6;
      if (tall) fld.towers.push([x, z, -fld.ang, 9 + Math.floor(R() * 8 * (1.25 - rr)), 1]);
      else if (mid) fld.towers.push([x, z, -fld.ang, 4 + Math.floor(R() * 3), 0]);
      else keep.push(...B.list); }
    fld.shells = keep; }
}
export function scrapRuins(W, K, free) {
  for (const fld of W.ruinFields || []) for (const [x, z, a, fl, tall] of fld.towers || []) { const r = rng(strSeed(`tw${x.toFixed(2)},${z.toFixed(2)}`));
    const w = tall ? 1.3 + r() * .5 : 1.05 + r() * .45; skeleton(K, new Frame(x, W.heightAt(x, z) - .05, z, a + (r() - .5) * .06), r, w, w * (.75 + r() * .3), fl, { skin: tall ? .2 + r() * .5 : .75 + r() * .25 }); }
  // the suburbs: the ruins look outside the old-town fields, a few razed lots to a cell, thicker in patches
  const RU = LOOKS.indexOf('ruins');
  for (let y = PAD; y < W.GH - PAD; y++) for (let x = PAD; x < W.GW - PAD; x++) { if (W.cl(x, y) !== RU) continue;
    const cx = (x + .5) * C, cz = (y + .5) * C; if ((W.ruinFields || []).some((f) => Math.hypot(f.x - cx, f.z - cz) < f.R + .5)) continue;
    // lots stand in rows along the old (gone) suburb streets, a street angle per district, whole stretches razed bare
    const r = rng(strSeed(`sb${x},${y}`) ^ W.seed), n = Math.floor(Math.max(0, vnoise(cx * .07, cz * .07, 181) * 2.4 - .75) * 10);
    const a0 = Math.round(vnoise(cx * .02, cz * .02, 182) * 4) * Math.PI / 4, ux = Math.cos(a0), uz = Math.sin(a0);
    for (let i = 0; i < n; i++) { const t = (r() - .5) * (C - .6), row = (r() < .5 ? -1 : 1) * (.5 + (r() < .3 ? 1.1 : 0)), px = cx + ux * t - uz * row, pz = cz + uz * t + ux * row, p = r();
      if (!free(px, pz, .55) || ownD(W, px, pz) < 3) continue;
      const f = new Frame(px, W.heightAt(px, pz) - .04, pz, -a0 + (row > 0 ? 0 : Math.PI) + (r() - .5) * .25);
      if (p < .45) collapsed(K, f, r); else if (p < .6) foundation(K, f, r); else if (p < .78) mound(K, f, r, .7 + r() * .5); else if (p < .92) STY.concreteShell(K, f, r); else STY.wreck(K, f, r);
      W.taken.push([px, pz, .5]); } }
}

// ---------------- cyberpunk: the wastes between the cities
function pylonLine(W, K, free) {
  for (const road of W.roads) { const P = road.pts; let acc = 0, next = 2, prev = null, n = 0;
    const side = hash2(P.length, Math.round(P[0][0]), 201) < .5 ? -1 : 1;
    for (let k = 1; k < P.length; k++) { const [ax, az] = P[k - 1], [bx, bz] = P[k], L = Math.hypot(bx - ax, bz - az); if (!L) continue; const tx = (bx - ax) / L, tz = (bz - az) / L;
      for (; next < acc + L; next += 3.4) { const t = next - acc, nx = -tz * side, nz = tx * side, x = ax + tx * t + nx * 1.15, z = az + tz * t + nz * 1.15;
        if (!free(x, z, .35) || ownD(W, x, z) < 3 || W.lookName(x, z) === 'city') { prev = null; continue; }
        const y = W.heightAt(x, z) - .03, rot = Math.atan2(-nz, nx); STY.pylon(K, new Frame(x, y, z, rot)); W.taken.push([x, z, .35]);
        n++; box(K, new Frame(x, y, z, rot), RED, .05, .05, .05, 0, 1.92, 0);
        const tips = [-.36, .36].map((o) => [x + nx * o, y + 1.48, z + nz * o]);
        if (prev && Math.hypot(prev[0][0] - tips[0][0], prev[0][2] - tips[0][2]) < 4.2) for (const s of [0, 1]) { const a = prev[s], b = tips[s], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .16, (a[2] + b[2]) / 2];
          beam(K, '#1a1a20', a, m, .01); beam(K, '#1a1a20', m, b, .01); }
        prev = tips; }
      acc += L; } }
}
function holoBoards(W, K, free) {
  let nb = 0;
  for (const road of W.roads) { const P = road.pts, r = rng(strSeed(`hb${P[0][0]},${P[0][1]}`) ^ W.seed); let acc = 0, next = 6 + r() * 8;
    for (let k = 1; k < P.length; k++) { const [ax, az] = P[k - 1], [bx, bz] = P[k], L = Math.hypot(bx - ax, bz - az); if (!L) continue; const tx = (bx - ax) / L, tz = (bz - az) / L;
      for (; next < acc + L; next += 10 + r() * 9) { const t = next - acc, sd = r() < .5 ? -1 : 1, x = ax + tx * t - tz * .8 * sd, z = az + tz * t + tx * .8 * sd;
        if (!free(x, z, .4) || ownD(W, x, z) < 3) continue;
        const f = new Frame(x, W.heightAt(x, z) - .03, z, -Math.atan2(tz, tx)), s = .9 + r() * .4;
        for (const o of [-.25, .25]) box(K, f, 'iron', .035, 1 * s, .035, o * s, 0, 0);
        box(K, f, '#24242c', .95 * s, .06, .06, 0, 1 * s, 0); panel(K, f, HOLO[Math.floor(r() * 3)] + '!n', .9 * s, .56 * s, .02, 0, 1.06 * s, 0);
        W.taken.push([x, z, .5]); nb++; }
      acc += L; } }
  console.log('holo boards', nb);
}
function solarArray(K, f, r) {
  const rows = 4 + Math.floor(r() * 3), per = 5 + Math.floor(r() * 4);
  for (let i = 0; i < rows; i++) for (let j = 0; j < per; j++) { if (r() < .1) continue; const x = (j - per / 2) * .38, z = (i - rows / 2) * .42, broke = r() < .1;
    box(K, f, 'iron', .025, .1, .025, x, 0, z); tbox(K, f, broke ? '#2a2a34' : '#1c2a4e', .34, .02, .26, x, .08, z, 0, broke ? .9 : -.5, broke ? .3 : 0); }
  for (let i = 0; i < rows; i++) box(K, f, '#40d8ff!c', per * .38, .012, .015, -.19, .03, (i - rows / 2) * .42 - .16);
  box(K, f, 'corr_grey', .35, .25, .25, (per / 2 + .6) * .38, 0, 0);
}
function mast(K, f, r) {
  const h = 2.6 + r() * 1.2, P = (x, y, z) => wp(f, x, y, z);
  const leg = (sx, sz, y) => { const k = .2 * (1 - y / h) + .03; return P(sx * k, y, sz * k); };
  const C4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (const [sx, sz] of C4) beam(K, 'iron', leg(sx, sz, 0), leg(sx, sz, h), .025);
  for (let y = 0; y < h - .3; y += .4) for (let q = 0; q < 4; q++) { const [a, b] = [C4[q], C4[(q + 1) % 4]]; beam(K, 'iron', leg(a[0], a[1], y), leg(b[0], b[1], y + .4), .01); }
  const g = new THREE.SphereGeometry(.22, 10, 4, 0, 6.283, 0, 1.1); g.rotateX(1.2); g.translate(0, h * .7, .12); K.push('#c8ccd0', f.apply(g));
  for (const y of [h * .35, h * .7, h + .02]) box(K, f, RED, .05, .05, .05, 0, y, 0);
  box(K, f, 'corr_grey', .4, .26, .3, .45, 0, .2); box(K, f, '#40d8ff!c', .1, .02, .01, .45, .16, .355);
}
function scrapHeap(K, f, r) {
  const KEYS = ['modern_container_red', 'modern_container_blue', 'modern_container_green', 'corr_rust', 'corr_grey'];
  for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * .9; lump(K, f, ['corr_rust', 'corr_grey', 'rubble', 'iron'][Math.floor(r() * 4)], (.1 + r() * .14) * (1.2 - q * .6), Math.cos(a) * q, Math.sin(a) * q, r); }
  for (let i = 0; i < 6; i++) { const a = r() * 6.28, q = .3 + r() * .9; tbox(K, f, KEYS[Math.floor(r() * 5)], .5, .2, .2, Math.cos(a) * q, i < 2 ? .12 : 0, Math.sin(a) * q, r() * 3, (r() - .5) * .5, (r() - .5) * .6); }
  for (let i = 0; i < 4; i++) STY.wreck(K, f.sub((r() - .5) * 2.4, 0, (r() < .5 ? -1 : 1) * (1 + r() * .3), r() * 6), r);
  // a scrap crane: mast, boom over the heap, a hook
  const P = (x, y, z) => wp(f, x, y, z);
  box(K, f, 'corr_rust', .3, .2, .3, 1.2, 0, 0); beam(K, 'iron', P(1.2, .2, 0), P(1.2, 1.5, 0), .05); beam(K, '#c8a030', P(1.2, 1.45, 0), P(-.1, 1.1, .1), .04); beam(K, '#1a1a20', P(-.1, 1.1, .1), P(-.1, .5, .1), .006);
  box(K, f, RED, .04, .04, .04, 1.2, 1.52, 0);
  for (const [x, z] of [[-1.1, .6], [.6, -1]]) { cyl(K, f, 'corr_rust', .07, .07, .14, x, 0, z, 6); box(K, f, '#ff8a30!c', .08, .06, .08, x, .14, z); }   // fire drums
}
function coolingTowers(K, f, r) {
  const prof = [[.62, 0], [.52, .5], [.42, 1], [.4, 1.25], [.46, 1.6]];
  for (const [ox, oz, s] of [[-.75, 0, 1], [.75, .2, .85 + r() * .2]]) {
    const out = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x * s, y * s)), 18), inn = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x * s - .03, y * s)).reverse(), 18);
    out.translate(ox, -.03, oz); inn.translate(ox, -.03, oz); K.push('concrete', f.apply(out)); K.push('concrete_dark', f.apply(inn));
    box(K, f, RED, .04, .04, .04, ox + .46 * s, 1.6 * s - .03, oz); }
  box(K, f, 'concrete_dark', 1.1, .3, .5, 0, 0, -.9); for (let i = 0; i < 3; i++) cyl(K, f, 'iron', .03, .03, .5, -.3 + i * .3, .3, -.9, 5);
  box(K, f, '#ffb050!c', .2, .03, .01, 0, .18, -.645); for (const [ox, oz] of [[-.75, 0], [.75, .2]]) box(K, f, '#ffb050!c', .06, .05, .06, ox + .5, 0, oz);
}
function crash(K, f, r) {
  const hull = r() < .5 ? 'corr_grey' : 'corr_blue';
  tbox(K, f, hull, .9, .22, .32, 0, .02, 0, 0, 0, .28); tbox(K, f, '#121216', .3, .08, .33, .3, .2, 0, 0, 0, .28);
  tbox(K, f, hull, .5, .03, .3, -.05, .12, .3, .4, .5, 0); tbox(K, f, hull, .3, .03, .25, -.9, 0, -.5, 1.2, .2, .1);
  for (let i = 0; i < 12; i++) { const t = r(); lump(K, f, r() < .5 ? 'rubble' : hull, .04 + r() * .05, -.5 - t * 2, (r() - .5) * .5 * (1 + t), r); }
  box(K, f, '#ff8a30!c', .08, .06, .08, .45, 0, 0);
}
function husk(K, f, r) {
  const w = 1.4 + r() * .6; skeleton(K, f, r, w, w * (.8 + r() * .3), 9 + Math.floor(r() * 6), { key: 'concrete_dark', skin: .18 + r() * .22, win: 'cyber_facade_stack' });
  if (r() < .6) { const s = new Frame(0, 0, 0, 0); s.m.copy(f.m); panel(K, s, ['cyber_neon_pink', 'cyber_neon_cyan', 'cyber_neon_amber'][Math.floor(r() * 3)] + '!n', .5, .25, .02, 0, .9, w * .45); }
  box(K, f, RED, .05, .05, .05, 0, 2.4, 0);
}
// the sprawl round each city: low container slums on a lane grid, thinning out with distance; industrial blocks
// (sawtooth sheds, stacks) where a slow noise is high; a cyan lamp at the lane crossings
function sprawl(W, K, free) {
  const WL = LOOKS.indexOf('wasteland'), S = 1.25; let n = 0;
  for (let gz = 0; gz < W.UH / S; gz++) for (let gx = 0; gx < W.UW / S; gx++) {
    const x = (gx + .5) * S, z = (gz + .5) * S; if (W.cl(Math.floor(x / C), Math.floor(z / C)) !== WL) continue;
    const d = ownD(W, x, z), want = d < 1.5 ? 0 : Math.max(0, Math.min(1, 1 - (d - 20) / 14)) * (.4 + vnoise(x * .2, z * .2, 302) * .6);
    const lane = gx % 4 === 0 || gz % 4 === 0, y = W.heightAt(x, z) - .04;
    if (lane) { if (gx % 4 === 0 && gz % 4 === 0 && want > .25 && free(x, z, .2)) { const f = new Frame(x, y, z, 0); cyl(K, f, 'iron', .012, .01, .5, 0, 0, 0, 4); box(K, f, '#7affff!c', .05, .02, .05, 0, .5, 0); } continue; }
    if (hash2(gx, gz, W.seed + 301) > want || !free(x, z, .5)) continue;
    const r = rng(strSeed(`sp${gx},${gz}`) ^ W.seed), f = new Frame(x + (r() - .5) * .08, y, z + (r() - .5) * .08, (Math.floor(r() * 4)) * Math.PI / 2), p = r();
    if (vnoise(x * .07, z * .07, 303) > .64) factory(K, f, .95, .7, r);
    else if (p < .55) squat(K, f, .9, .9, r);
    else if (p < .8) stackTower(K, f, .55, .5, 2 + Math.floor(r() * (d < 6 ? 5 : 3)), r);
    else { const st = 2 + Math.floor(r() * 3); box(K, f, 'cyber_facade_stack', .7, st * .267, .6, 0, -.05, 0); box(K, f, 'corr_grey', .74, .02, .64, 0, st * .267 - .05, 0); }
    W.taken.push([x, z, .55]); n++; }
  console.log('cyber sprawl lots', n);
}
export function neonWaste(W, K, free) {
  pylonLine(W, K, free); holoBoards(W, K, free);
  const WL = LOOKS.indexOf('wasteland'), sites = [], KINDS = [husk, solarArray, mast, scrapHeap, coolingTowers, crash, solarArray, husk];
  for (let y = PAD; y < W.GH - PAD; y++) for (let x = PAD; x < W.GW - PAD; x++) { if (W.cl(x, y) !== WL || hash2(x, y, W.seed + 191) > .3) continue;
    const px = (x + .2 + hash2(x, y, 192) * .6) * C, pz = (y + .2 + hash2(x, y, 193) * .6) * C;
    if (sites.some(([a, b]) => Math.hypot(a - px, b - pz) < 9) || ownD(W, px, pz) < 8 || !free(px, pz, 1.6) || !free(px + 1, pz, 1) || !free(px - 1, pz, 1)) continue;
    sites.push([px, pz]); const r = rng(strSeed(`nw${x},${y}`) ^ W.seed), kind = KINDS[(sites.length + Math.floor(hash2(x, y, 194) * 3)) % KINDS.length];
    kind(K, new Frame(px, W.heightAt(px, pz) - .04, pz, r() * 6.28), r); W.taken.push([px, pz, 1.8]); }
  sprawl(W, K, free);
  // junk between: wrecks, drums, dumped containers, rubble
  for (let y = PAD; y < W.GH - PAD; y++) for (let x = PAD; x < W.GW - PAD; x++) { if (W.cl(x, y) !== WL || hash2(x, y, W.seed + 195) > .4) continue;
    const r = rng(strSeed(`nj${x},${y}`) ^ W.seed);
    for (let i = 0, n = 1 + Math.floor(r() * 3); i < n; i++) { const px = (x + r()) * C, pz = (y + r()) * C, p = r(); if (!free(px, pz, .4) || ownD(W, px, pz) < 3) continue;
      const f = new Frame(px, W.heightAt(px, pz) - .03, pz, r() * 6.28);
      if (p < .35) STY.wreck(K, f, r, r() < .15);
      else if (p < .6) { for (let k = 0; k < 3 + r() * 4; k++) { const tip = r() < .3; tbox(K, f, r() < .6 ? 'corr_rust' : 'corr_blue', .08, .12, .08, (r() - .5) * .4, 0, (r() - .5) * .4, 0, tip ? 1.57 : 0, 0); } }
      else if (p < .68) { tbox(K, f, ['modern_container_red', 'modern_container_blue', 'corr_grey'][Math.floor(r() * 3)], .4, .16, .18, 0, 0, 0); box(K, f, ['#40d8ff!c', '#ff3fb0!c'][Math.floor(r() * 2)], .3, .012, .012, 0, .17, .095); box(K, f, 'cloth_teal', .3, .01, .14, 0, .17, .14); }   // a squatter's container with a neon strip and a tarp
      else if (p < .82) tbox(K, f, ['modern_container_red', 'modern_container_blue', 'corr_grey'][Math.floor(r() * 3)], .5, .2, .2, 0, 0, 0, 0, 0, r() < .3 ? .2 : 0);
      else mound(K, f, r, .6);
      W.taken.push([px, pz, .4]); } }
  console.log('neon waste sites', sites.length);
}
