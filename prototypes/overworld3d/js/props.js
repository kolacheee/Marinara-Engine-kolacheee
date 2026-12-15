// What stands on the overworld's ground besides woods and settlements: field plots and hedgerows, farmsteads, orchards and
// vineyards, bridges where ways cross rivers, rocks, marsh reeds, ruins, landmarks (standing stones, shrines, watchtowers,
// wells, windmills), herds, milestones, dungeon sites (caves, crypts, ruins), each as a 3D model.
import * as THREE from 'three';
import { C, S, LOOKS, PAD } from './worldmap.js';
import { hash2, vnoise, rng, strSeed } from './noise.js';
import { Kit, Frame, box, gable, hip, cyl, spire, matFor } from './kit.js';
import { Forest, clump, trunk, bush, fruittree, treeMats } from './trees.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat } from './mats.js';
import * as decor from './decor.js';
import * as STY from './styles.js';

// ---------------- field layout (before the ground is built; the ground shader reads it)
// each farmland cell: split across (vertical or horizontal, where), two plots with a crop and a row direction each;
// crop 0 wheat, 1 green crop, 2 ploughed, 3 fallow, 4 orchard grass, 5 vineyard
export function prepare(W) {
  const { GW, GH } = W, f = new Uint8Array(GW * GH * 4), plot = new Int16Array(GW * GH).fill(-1);
  const isFarm = (x, y) => x >= 0 && y >= 0 && x < GW && y < GH && LOOKS[W.cl(x, y)] === 'farmland';
  // orchards and vineyards: whole 3x3 blocks of fields, one in five / one in ten
  const special = new Uint8Array(GW * GH);
  for (let y = 0; y < GH - 2; y += 3) for (let x = 0; x < GW - 2; x += 3) {
    let all = true; for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) if (!isFarm(x + dx, y + dy)) all = false;
    if (!all) continue; const p = hash2(x, y, W.seed + 81); const kind = p < .2 ? 4 : p < .3 ? 5 : 0;
    if (kind) for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) special[(y + dy) * GW + x + dx] = kind;
  }
  W.orchards = [];
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    if (!isFarm(x, y)) continue; const k = (y * GW + x) * 4, r = rng(strSeed(`${x},${y}`) ^ W.seed);
    const sp = special[y * GW + x];
    if (sp) { f[k] = 255; f[k + 1] = 0; f[k + 2] = sp | (0 << 3); f[k + 3] = sp; W.orchards.push([x, y, sp]); continue; }
    const vert = r() < .5, split = .3 + r() * .4, crop = () => { const p = r(); return p < .38 ? 0 : p < .66 ? 1 : p < .86 ? 2 : 3; };
    f[k] = Math.round(split * 255); f[k + 1] = vert ? 255 : 0; f[k + 2] = crop() | ((r() < .5 ? 1 : 0) << 3); f[k + 3] = crop() | ((r() < .5 ? 1 : 0) << 3);
  }
  W.fields = f;
}

// ---------------- the models
export async function build(W, o) {
  const season = o.season, winter = season === 3, night = !!o.night, R = rng(W.seed ^ 0x5eed);
  const K = new Kit(), F = new Forest(), group = new THREE.Group();
  const fam = STY.styleOf(W.data.family);
  const free = (x, z, r = .6) => { if (W.isWater(x, z) || W.roadDist(x, z) < r || W.riverDist(x, z) < r * .8) return false;
    if (W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] || W.isTaken(x, z, r * .5) || W.caves.some((c) => Math.hypot(c.x - x, c.z - z) < 1.6 + r)) return false;
    const ux = Math.floor(x), uz = Math.floor(z); for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (W.own[(uz + dz) * W.UW + ux + dx] >= 0) return false; return true; };
  const cellCenter = (x, y) => [(x + .5) * C, (y + .5) * C];
  const fieldOf = (x, y) => { const k = (y * W.GW + x) * 4; return { split: W.fields[k] / 255, vert: W.fields[k + 1] > 127, a: W.fields[k + 2] & 7, b: W.fields[k + 3] & 7 }; };
  const isFarm = (x, y) => x >= 0 && y >= 0 && x < W.GW && y < W.GH && LOOKS[W.cl(x, y)] === 'farmland';

  // ---- hedgerows round the fields and between plots (fantasy patchwork)
  const hedgeMats = treeMats('bush', season), hedgeGeo = () => { const parts = [];
    for (let i = 0; i < 4; i++) parts.push(clump(.13 + (i % 2) * .03, -.38 + i * .25, .1, (i % 2 - .5) * .04, 900 + i, .9, 0));
    const m = mergeGeometries(parts.map((g) => { const n = g.toNonIndexed ? g : g; return n; })); m.clearGroups(); m.addGroup(0, Infinity, 1); return m; };
  const hedge = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1)), ang = Math.atan2(z1 - z0, x1 - x0);
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; if (W.roadDist(x, z) < .7 || W.roadDist(x + (x1 - x0) / n * .5, z + (z1 - z0) / n * .5) < .55 || W.roadDist(x - (x1 - x0) / n * .5, z - (z1 - z0) / n * .5) < .55 || W.riverDist(x, z) < .3 || W.isWater(x, z) || W.street[Math.floor(z * S) * W.NW + Math.floor(x * S)] < 4) continue;
      F.add('hedge', hedgeGeo, hedgeMats, x, W.heightAt(x, z) - .04, z, -ang, (L / n) / 1, .85 + hash2(i, Math.round(x * 3), 5) * .25); } };
  for (let y = 0; y < W.GH; y++) for (let x = 0; x < W.GW; x++) {
    if (!isFarm(x, y)) continue; const x0 = x * C, z0 = y * C, fo = fieldOf(x, y);
    if (fo.a >= 4) continue;
    // outer edges (once per edge: own west/north always, east/south where the neighbour isn't farmland)
    hedge(x0, z0, x0 + C, z0); hedge(x0, z0, x0, z0 + C);
    if (!isFarm(x + 1, y)) hedge(x0 + C, z0, x0 + C, z0 + C); if (!isFarm(x, y + 1)) hedge(x0, z0 + C, x0 + C, z0 + C);
    if (hash2(x, y, 77) < .6) { if (fo.vert) hedge(x0 + fo.split * C, z0, x0 + fo.split * C, z0 + C); else hedge(x0, z0 + fo.split * C, x0 + C, z0 + fo.split * C); }
  }
  // ---- orchards (rows of fruit trees) and vineyards (rows of vines on stakes)
  const ftMats = treeMats('fruit', season);
  for (const [x, y, kind] of W.orchards) { const x0 = x * C, z0 = y * C;
    if (kind === 4) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const px = x0 + .5 + i * 1 + (j % 2) * .5, pz = z0 + .5 + j * 1; if (!free(px, pz, .4)) continue;
      F.add('fruit', () => fruittree(55), ftMats, px, W.heightAt(px, pz) - .02, pz, hash2(i, j, x) * 6, .9 + hash2(i, j, y) * .2, .9 + hash2(j, i, x) * .2); }
    else for (let j = 0; j < 7; j++) { const pz = z0 + .3 + j * .55; for (let i = 0; i < 4; i++) { const px = x0 + .5 + i * 1; if (!free(px, pz, .4)) continue;
      F.add('vine', vineGeo, [mat('wood'), mat('leaves', { color: season === 2 ? 0xe0b060 : 0xb8e090 })], px, W.heightAt(px, pz) - .02, pz, 0, 1, .95); } } }
  // ---- farmsteads: now and then a farmhouse with a barn, a haystack or two, a fence, on a field
  for (let y = 0; y < W.GH; y += 1) for (let x = 0; x < W.GW; x += 1) {
    if (!isFarm(x, y) || hash2(x, y, 91) > .16 || fieldOf(x, y).a >= 4) continue;
    const [cx, cz] = cellCenter(x, y), px = cx + (hash2(x, y, 92) - .5) * 1.4, pz = cz + (hash2(x, y, 93) - .5) * 1.4;
    if (!free(px, pz, 1.1)) continue; const yy = W.heightAt(px, pz), a = hash2(x, y, 94) < .5 ? 0 : Math.PI / 2, f = new Frame(px, yy - .04, pz, a);
    if (fam === 'eastern') { box(K, f, 'plaster_white', .5, .3, .4, 0, 0, 0); STY.eRoof(K, f, 'roof_etile', .5, .4, .3, winter, .06); box(K, f, 'plaster_ochre', .55, .26, .36, .15, 0, .62); STY.eRoof(K, f, 'roof_etile_dark', .55, .36, .26, winter, .05); }
    else { box(K, f, 'plaster_cream', .5, .32, .4, 0, 0, 0); gable(K, f, winter ? 'roof_snow' : 'roof_thatch', .5, .4, .28, 1.1, .07, 'plaster_cream'); box(K, f, 'wallstone', .07, .18, .07, .15, .45, 0);
    box(K, f, 'board', .55, .3, .36, .15, 0, .62); gable(K, f, winter ? 'roof_snow' : 'roof_brown', .55, .36, .26, .9, .05, 'board'); }
    for (let h = 0; h < 2; h++) { const hx = -.55 - h * .3, hz = .35 + h * .2, g = new THREE.CylinderGeometry(.06, .13, .22, 7); g.translate(hx, .11, hz); K.push(winter ? 'roof_snow' : 'roof_thatch', f.apply(g)); }
    for (let i = 0; i < 7; i++) box(K, f, 'wood', .02, .12, .02, -.7 + i * .2, 0, -.45);
    box(K, f, 'wood', 1.25, .015, .015, -.1, .09, -.45);
  }
  // ---- bridges where the ways cross rivers: stone arches, deck at the banks' height
  const spans = [], near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.2;
  const span = (a, b) => { if (spans.some(([c, d]) => near(a, c) || near(a, d) || near(b, c) || near(b, d))) return; spans.push([a, b]); bridge(K, W, a, b, winter); };   // one bridge per crossing
  for (const road of W.roads) { const P = road.pts, smp = [];
    for (let k = 0; k < P.length - 1; k++) { const [ax, az] = P[k], [bx, bz] = P[k + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / .1)); for (let i = 0; i < n; i++) smp.push([ax + (bx - ax) * i / n, az + (bz - az) * i / n]); }
    let inR = -1;
    for (let k = 0; k < smp.length; k++) { const wet = W.riverDist(smp[k][0], smp[k][1]) < .05;
      if (wet && inR < 0) inR = k; if (!wet && inR >= 0) { const a = smp[Math.max(0, inR - 3)], b = smp[Math.min(smp.length - 1, k + 2)]; span(a, b); inR = -1; } }
    // a way that ends in the river (its place's centre is on the water): carry on across to the far bank
    if (inR >= 0) { const a = smp[Math.max(0, inR - 3)], l = smp[smp.length - 1], q = smp[Math.max(0, smp.length - 4)]; let dx = l[0] - q[0], dz = l[1] - q[1]; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
      let x = l[0], z = l[1], s = 0; while (s < 4 && W.riverDist(x, z) < .1) { x += dx * .1; z += dz * .1; s += .1; } if (s < 4) span(a, [x + dx * .3, z + dz * .3]); } }
  // ---- rocks and boulders on hills, mountains, scrub, desert, snow, wasteland; a few on grass
  const rockGeo = (v) => () => { const g = new THREE.DodecahedronGeometry(.18, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = .75 + hash2(i, v, 3) * .5; p.setXYZ(i, p.getX(i) * n * 1.2, p.getY(i) * n * .7, p.getZ(i) * n); } g.translate(0, .06, 0); g.computeVertexNormals(); g.clearGroups(); g.addGroup(0, Infinity, 0); return g; };
  const rockMats = [mat('towerstone', { color: 0xd8d4cc, flat: true })];
  const RATE = { hills: .2, mountains: .14, scrub: .35, desert: .12, snow: .18, wasteland: .3, grass: .03, plains: .03, craters: .5, ruins: .1, marsh: .02 };
  for (let gz = 0; gz < W.UH / 1.3; gz++) for (let gx = 0; gx < W.UW / 1.3; gx++) {
    const x = (gx + hash2(gx, gz, 101)) * 1.3, z = (gz + hash2(gx, gz, 102)) * 1.3, L = W.lookName(x, z), rt = RATE[L] || 0;
    if (hash2(gx, gz, 103) > rt || !free(x, z, .5) || W.heightAt(x, z) > (W.snowLine ?? 99) - .8) continue; const v = Math.floor(hash2(gx, gz, 104) * 4), s = .6 + hash2(gx, gz, 105) * (L === 'mountains' ? 1.6 : .9);
    F.add('rock' + v, rockGeo(v), rockMats, x, W.heightAt(x, z) - .05, z, hash2(gx, gz, 106) * 6, s, .85 + hash2(gx, gz, 107) * .25);
    if (L === 'scrub' || L === 'desert' && hash2(gx, gz, 108) < .5) F.add('dbush', () => bush(707), treeMats('bush', 2), x + .4, W.heightAt(x + .4, z) - .02, z + .2, 0, .7, .8);
  }
  // ---- marsh: reeds in clumps, a dead snag now and then
  const reedGeo = () => { const parts = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, d = .03 + (i % 3) * .05, g = new THREE.ConeGeometry(.012, .3 + (i % 4) * .06, 3); g.translate(Math.cos(a) * d, .15, Math.sin(a) * d); parts.push(g); }
    const m = mergeGeometries(parts); m.clearGroups(); m.addGroup(0, Infinity, 0); return m; };
  const reedMats = [mat(null, { color: season === 3 ? 0xb8a880 : season === 2 ? 0xb89a50 : 0x7a9a48 })];
  for (let gz = 0; gz < W.UH / .55; gz++) for (let gx = 0; gx < W.UW / .55; gx++) {
    const x = (gx + hash2(gx, gz, 111)) * .55, z = (gz + hash2(gx, gz, 112)) * .55; if (W.lookName(x, z) !== 'marsh' || vnoise(x * .5, z * .5, 113) < .45 || !free(x, z, .3)) continue;
    F.add('reed', reedGeo, reedMats, x, W.heightAt(x, z) - .02, z, hash2(gx, gz, 114) * 6, .8 + hash2(gx, gz, 115) * .5, .85 + hash2(gx, gz, 116) * .3); }
  // ---- ruins: on the ruins look, and round settlements tagged with an old ruin
  for (let y = 0; y < W.GH; y++) for (let x = 0; x < W.GW; x++) { if (LOOKS[W.cl(x, y)] !== 'ruins' || hash2(x, y, 121) > .65) continue;
    const [cx, cz] = cellCenter(x, y), px = cx + (hash2(x, y, 122) - .5) * 2, pz = cz + (hash2(x, y, 123) - .5) * 2; if (!free(px, pz, .8)) continue;
    const r = rng(strSeed(`r${x},${y}`)); const f = new Frame(px, W.heightAt(px, pz) - .04, pz, r() * 6);
    if (fam === 'scrap') { STY.concreteShell(K, f, r); for (let i = 0; i < 3; i++) { const a = r() * 6.28, q = 1 + r() * 1.2, qx = px + Math.cos(a) * q, qz = pz + Math.sin(a) * q; if (!free(qx, qz, .3)) continue;
        if (r() < .5) STY.concreteShell(K, new Frame(qx, W.heightAt(qx, qz) - .04, qz, r() * .3 + (r() < .5 ? 0 : 1.57)), r); else STY.wreck(K, new Frame(qx, W.heightAt(qx, qz) - .02, qz, r() * 6), r); } }
    else if (r() < .4) decor.ruinTower(K, f, r); else ruinHall(K, f, r); }
  // ---- landmarks on open grass, far from places and each other
  const marks = [], NAT = fam === 'scrap' ? ['grass', 'plains', 'hills', 'wasteland', 'scrub'] : ['grass', 'plains', 'hills'];
  for (let t = 0; t < 4000 && marks.length < Math.round(W.GW * W.GH / 120); t++) {
    const x = (PAD + R() * (W.GW - 2 * PAD)) * C, z = (PAD + R() * (W.GH - 2 * PAD)) * C, L = W.lookName(x, z);
    if (!NAT.includes(L) || !free(x, z, 1.2) || marks.some(([a, b]) => Math.hypot(a - x, b - z) < 6 * C)) continue;
    if (W.settlements.some((s) => Math.hypot(s.centre[0] - x, s.centre[1] - z) < 2.5 * C)) continue;
    marks.push([x, z]); const y = W.heightAt(x, z) - .04, kind = Math.floor(R() * 5), f = new Frame(x, y, z, R() * 6.28);
    if (fam === 'scrap') { const r = rng(strSeed(`m${x},${z}`));
      if (kind === 0) { STY.wreck(K, f, r, true); STY.wreck(K, f.sub(.6, 0, .3, .5), r); }
      else if (kind === 1) { for (let i = 0; i < 3; i++) STY.pylon(K, new Frame(x + i * 2.2 * Math.cos(.4), y, z + i * 2.2 * Math.sin(.4), -.4)); }
      else if (kind === 2) STY.billboard(K, f, r);
      else if (kind === 3) STY.concreteShell(K, f, r);
      else for (let i = 0; i < 4; i++) STY.wreck(K, f.sub((r() - .5) * 1.4, 0, (r() - .5) * 1.4, r() * 6), r);
      continue; }
    if (fam === 'eastern') { if (kind === 0) STY.pagoda(K, f, 3, .22, winter); else if (kind === 1) STY.eShrine(K, f, winter); else if (kind === 2) STY.ePavilion(K, f, winter);
      else if (kind === 3) { STY.lantern(K, f.sub(-.3, 0, 0)); STY.lantern(K, f.sub(.3, 0, 0)); STY.eShrine(K, f.sub(0, 0, -.4), winter); } else STY.paifang(K, f, winter); continue; }
    if (kind === 0) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; box(K, f, 'rubble', .12, .34 + (i % 3) * .06, .08, Math.cos(a) * .55, 0, Math.sin(a) * .55, -a); if (i % 3 === 0) box(K, f, 'rubble', .32, .07, .09, Math.cos(a + .35) * .55, .38, Math.sin(a + .35) * .55, -a - .35 + Math.PI / 2); }
    else if (kind === 1) { box(K, f, 'wallstone', .3, .06, .3, 0, 0, 0); box(K, f, 'limestone', .22, .32, .18, 0, .06, 0); gable(K, f, winter ? 'roof_snow' : 'roof_slate', .26, .22, .38, 1.1, .04, 'limestone'); box(K, f, '#3a2e24!e', .06, .1, .02, 0, .14, .1); }
    else if (kind === 2) { const g = new Frame(x, y, z, 0); box(K, g, 'towerstone', .42, 1.0, .42, 0, 0, 0); for (let i = 0; i < 4; i++) box(K, g, 'towerstone', .1, .08, .1, (i % 2 ? 1 : -1) * .16, 1.0, (i < 2 ? 1 : -1) * .16); box(K, g, '#2a2a30', .06, .1, .02, 0, .7, .215); }
    else if (kind === 3) { cyl(K, f, 'wallstone', .14, .14, .12, 0, 0, 0, 10); for (const sx of [-1, 1]) box(K, f, 'wood', .025, .3, .025, sx * .11, 0, 0); gable(K, f, winter ? 'roof_snow' : 'roof_thatch', .3, .22, .28, .9, .04); }
    else decor.windmill(K, x, y + .04, z, R() * .5, winter);
  }
  // ---- mountain marks: cairns (or a stone stupa / a radio mast) on the high tops; wayside shrines where a road climbs
  // through mountains or hills
  { const tops = [], step = 2;
    for (let z = 2; z < W.UH - 2; z += step) for (let x = 2; x < W.UW - 2; x += step) { if (W.lookName(x, z) !== 'mountains') continue;
      // the highest point of this 2x2 window, then keep it if nothing within 3 units is higher
      let bx = x, bz = z, bh = -9; for (let dz = 0; dz < step; dz += .25) for (let dx = 0; dx < step; dx += .25) { const h = W.heightAt(x + dx, z + dz); if (h > bh) { bh = h; bx = x + dx; bz = z + dz; } }
      if (bh < 2.5) continue; let top = true; for (let a = 0; a < 12 && top; a++) for (const r of [1.5, 3]) if (W.heightAt(bx + Math.cos(a * .52) * r, bz + Math.sin(a * .52) * r) > bh) top = false;
      if (top && !tops.some(([a, b]) => Math.hypot(a - bx, b - bz) < 7)) tops.push([bx, bz, bh]); }
    for (const [x, z, h] of tops.slice(0, 40)) { const f = new Frame(x, h - .04, z, hash2(x, z, 181) * 6), r = rng(strSeed(`t${x},${z}`));
      if (fam === 'scrap' || fam === 'modern' || fam === 'neon') { cyl(K, f, 'iron', .015, .02, 1.1, 0, 0, 0, 4); for (let k = 1; k < 4; k++) box(K, f, 'iron', .22 - k * .04, .015, .015, 0, k * .26, 0); box(K, f, '#ff4030!e', .04, .04, .04, 0, 1.1, 0); }
      else if (fam === 'eastern') { STY.pagoda(K, f, 3, .14, winter); }
      else { for (let k = 0; k < 4; k++) { const g = new THREE.DodecahedronGeometry(.13 - k * .025, 0); g.scale(1.3, .7, 1.1); g.rotateY(r() * 3); g.translate((r() - .5) * .03, .05 + k * .13, 0); K.push('towerstone', f.apply(g)); }
        if (r() < .5) { box(K, f, 'wood', .025, .5, .025, .18, 0, 0); box(K, f, 'cloth_red', .01, .1, .14, .19, .36, .07); } } }
    // hilltops: a watchtower or beacon on the higher knolls (stone tower, a brick beacon tower, a scaffold lookout, a
    // telecom mast); a ruined keep on some mountain shoulders in the old worlds
    const knolls = [];
    for (let z = 3; z < W.UH - 3; z += 3) for (let x = 3; x < W.UW - 3; x += 3) { const L = W.lookName(x, z); if (L !== 'hills' && L !== 'mountains') continue;
      let bx = x, bz = z, bh = -9; for (let dz = 0; dz < 3; dz += .5) for (let dx = 0; dx < 3; dx += .5) { const h = W.heightAt(x + dx, z + dz); if (h > bh) { bh = h; bx = x + dx; bz = z + dz; } }
      const want = L === 'hills' ? 1.1 : 2.2; if (bh < want || bh > W.snowLine - .6 || tops.some(([a, b]) => Math.hypot(a - bx, b - bz) < 4)) continue;
      let top = true; for (let a = 0; a < 8 && top; a++) if (W.heightAt(bx + Math.cos(a * .785) * 1.2, bz + Math.sin(a * .785) * 1.2) > bh) top = false;
      if (top && free(bx, bz, .5) && !knolls.some(([a, b]) => Math.hypot(a - bx, b - bz) < 9)) knolls.push([bx, bz, bh, L]); }
    for (const [x, z, h, L] of knolls.slice(0, 24)) { const f = new Frame(x, h - .06, z, hash2(x, z, 77) * 6), r = rng(strSeed(`k${x},${z}`)); W.taken.push([x, z, .5]);
      if (fam === 'scrap') STY.scaffoldTower(K, f, .9);
      else if (fam === 'modern' || fam === 'neon') { for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const g = new THREE.CylinderGeometry(.008, .03, 1.2, 4); g.translate(sx * .05, .6, sz * .05); K.push('iron', f.apply(g)); } for (let k = 1; k < 5; k++) box(K, f, 'iron', .16 - k * .025, .012, .012, 0, k * .24, 0); box(K, f, fam === 'neon' ? '#ff3a6a!c' : '#ff4030!e', .04, .04, .04, 0, 1.2, 0); box(K, f, 'concrete', .2, .12, .16, .2, 0, .1); }
      else if (fam === 'eastern') { box(K, f, 'greybrick', .26, .55, .26, 0, 0, 0); STY.eRoof(K, f, winter ? 'roof_snow' : 'roof_etile_dark', .3, .3, .55, winter, .08); box(K, f, '#3a2e24!e', .06, .08, .02, 0, .35, .135); }
      else if (L === 'mountains' && r() < .45) STY.ruinKeep ? STY.ruinKeep(K, f, r) : ruinTowerLocal(K, f, r);
      else { cyl(K, f, 'towerstone', .23, .2, 1.1, 0, 0, 0, 8); cyl(K, f, 'towerstone', .27, .27, .1, 0, 1.1, 0, 8); for (let k = 0; k < 8; k += 2) box(K, f, 'towerstone', .08, .09, .08, Math.cos(k * .785) * .24, 1.2, Math.sin(k * .785) * .24);
        box(K, f, '#1c1816', .09, .18, .02, 0, 0, .215); box(K, f, '#3a2e24!e', .05, .08, .02, 0, .7, .205); if (r() < .6) { box(K, f, 'wood', .025, .45, .025, 0, 1.2, 0); box(K, f, r() < .5 ? 'cloth_red' : 'cloth_teal', .2, .11, .01, .1, 1.5, 0); } } }
    for (const road of W.roads) { let acc = 6; for (let k = 1; k < road.pts.length; k++) { const [ax, az] = road.pts[k - 1], [bx, bz] = road.pts[k]; acc += Math.hypot(bx - ax, bz - az);
      const L = W.lookName(bx, bz); if (acc < 12 || (L !== 'mountains' && L !== 'hills') || W.heightAt(bx, bz) < 1.2) continue;
      const nx = -(bz - az), nz = bx - ax, l = Math.hypot(nx, nz) || 1, x = bx + nx / l * .55, z = bz + nz / l * .55; if (!free(x, z, .4)) continue; acc = 0;
      const f = new Frame(x, W.heightAt(x, z) - .03, z, Math.atan2(nx, nz));
      if (fam === 'eastern') STY.eShrine(K, f, winter);
      else if (fam === 'scrap') STY.wreck(K, f, rng(strSeed(`w${x}`)));
      else { box(K, f, 'wallstone', .2, .06, .16, 0, 0, 0); box(K, f, 'limestone', .12, .3, .1, 0, .06, 0); gable(K, f, winter ? 'roof_snow' : 'roof_slate', .16, .14, .36, 1, .03, 'limestone'); box(K, f, '#3a2e24!e', .05, .07, .02, 0, .18, .055); } } } }
  // ---- herds: sheep on hills and meadows, cattle on grass, near settlements
  const sheepGeo = () => { const b = new THREE.IcosahedronGeometry(.07, 0); b.scale(1.3, .9, 1); b.translate(0, .08, 0); const h = new THREE.BoxGeometry(.035, .04, .04); h.translate(.09, .09, 0);
    const m = mergeGeometries([b.toNonIndexed(), h.toNonIndexed()].map((g) => { g.deleteAttribute('uv'); return g; })); m.clearGroups(); m.addGroup(0, b.attributes.position.count, 0); m.addGroup(b.attributes.position.count, Infinity, 1); return m; };
  for (const s of W.settlements) { if (s.rank > 2 || R() < .3) continue;
    for (let t = 0; t < 40; t++) { const a = R() * 6.28, r = 3 + R() * 5, x = s.centre[0] + Math.cos(a) * r, z = s.centre[1] + Math.sin(a) * r, L = W.lookName(x, z);
      if (!['grass', 'plains', 'hills'].includes(L) || !free(x, z, .8)) continue;
      const cows = L === 'grass' && R() < .4, n = 4 + Math.floor(R() * 5);
      for (let i = 0; i < n; i++) { const px = x + (R() - .5) * 1.2, pz = z + (R() - .5) * 1.2; if (!free(px, pz, .4)) continue;
        F.add(cows ? 'cow' : 'sheep', sheepGeo, cows ? [mat(null, { color: 0x8a5a3a }), mat(null, { color: 0x3a2a20 })] : [mat(null, { color: 0xeeeae0 }), mat(null, { color: 0x2a2624 })], px, W.heightAt(px, pz) - .01, pz, R() * 6.28, cows ? 1.5 : 1, .95); }
      break; } }
  // ---- milestones along the ways
  for (const road of W.roads) { let acc = 0; for (let k = 1; k < road.pts.length; k++) { const [ax, az] = road.pts[k - 1], [bx, bz] = road.pts[k]; acc += Math.hypot(bx - ax, bz - az);
    if (acc < 9) continue; acc = 0; const nx = -(bz - az), nz = bx - ax, l = Math.hypot(nx, nz) || 1, x = bx + nx / l * .45, z = bz + nz / l * .45;
    if (!free(x, z, .3) || W.lookName(x, z) === 'farmland') continue; const f = new Frame(x, W.heightAt(x, z) - .03, z, Math.atan2(nz, nx)); box(K, f, 'limestone', .07, .14, .05, 0, 0, 0); } }
  // ---- dungeon sites: a cave mouth in a hillside, a crypt, a ruined keep
  for (const p of W.data.places.filter((q) => q.site)) {
    const [x, z] = W.cellPos(p.at.x, p.at.y), y = W.heightAt(x, z) - .05, f = new Frame(x, y, z, 0), n = p.name.toLowerCase();
    if (W.caves.some((c) => c.id === p.id)) { const c = W.caves.find((q) => q.id === p.id); caveMouth(K, W, c, rng(strSeed(p.id)), fam); }
    else if (n.includes('crypt')) { box(K, f, 'limestone', .7, .38, .55, 0, 0, 0); gable(K, f, winter ? 'roof_snow' : 'roof_slate', .7, .55, .36, .8, .04, 'limestone'); box(K, f, '#0c0a0c', .16, .24, .02, 0, 0, .28); for (const sx of [-1, 1]) box(K, f, 'limestone', .06, .32, .06, sx * .14, 0, .3);
      for (let i = 0; i < 6; i++) box(K, f, 'rubble', .07, .14, .03, -.6 + (i % 3) * .2 + (i > 2 ? 1 : 0), 0, .55 + (i % 2) * .15); }
    else { const r = rng(strSeed(p.id)); ruinHall(K, f, r); decor.ruinTower(K, new Frame(x + .8, y, z - .4, 0), r); }
  }
  meadow(W, F, season, free);
  group.add(K.mesh((key) => matFor(key, night))); group.add(F.finish());
  return { group };
}
function vineGeo() { const parts = []; const p = new THREE.BoxGeometry(.02, .22, .02); p.translate(0, .11, 0); parts.push([p, 0]);
  const v = new THREE.BoxGeometry(.9, .14, .07); v.translate(0, .14, 0); parts.push([v, 1]);
  const gs = parts.map(([g]) => g.toNonIndexed()); const m = mergeGeometries(gs, true); m.groups.forEach((g, i) => (g.materialIndex = parts[i][1])); return m; }
// a cave mouth cut into a rock face: a dark arched opening sunk into the slope, framed by rough boulders, a scree
// fan spilling out in front; the frame faces downhill (local +z)
function caveMouth(K, W, c, r, fam) {
  const y = W.heightAt(c.x, c.z), f = new Frame(c.x, y - .1, c.z, c.ang), R0 = .42;
  // the opening: a dark half-disc standing upright, and a dark tunnel box going back into the hill
  const m = new THREE.CircleGeometry(R0, 12, 0, Math.PI); m.translate(0, 0, .02); K.push('#07060a', f.apply(m));
  box(K, f, '#07060a', R0 * 2 - .1, R0 * .7, .4, 0, 0, -.2);
  // the frame: rough rock lumps round the arch, bigger at the feet, a lintel slab on top
  const rock = fam === 'scrap' ? 'concrete_dark' : 'towerstone';
  for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI, s = .13 + r() * .07 + (i === 0 || i === 8 ? .06 : 0), g = new THREE.DodecahedronGeometry(s, 0);
    g.scale(1, .8 + r() * .4, .9); g.rotateY(r() * 3); g.translate(Math.cos(a) * (R0 + s * .55), Math.sin(a) * (R0 + s * .45) - .02, -.02); K.push(rock, f.apply(g)); }
  { const g = new THREE.DodecahedronGeometry(.34, 0); g.scale(1.5, .55, 1.1); g.translate(0, R0 + .2, -.18); K.push(rock, f.apply(g)); }
  // the crag the mouth opens in: big weathered blocks stepping up behind and beside it (fewer on a real cliff)
  for (let i = 0; i < (c.knoll ? 9 : 4); i++) { const a = (r() - .5) * 2.6, d = .55 + r() * .9, s = .3 + r() * .35, g = new THREE.DodecahedronGeometry(s, 0);
    g.scale(1.2, .9 + r() * .5, 1); g.rotateY(r() * 3); g.translate(Math.sin(a) * d * 1.3, s * .3 + (1 - Math.abs(a)) * .25, -Math.cos(a) * d * .7 - .2); K.push(rock, f.apply(g)); }
  // scree fan and a few boulders at the threshold
  for (let i = 0; i < 9; i++) { const g = new THREE.DodecahedronGeometry(.04 + r() * .06, 0), a = (r() - .5) * 1.8, d = .25 + r() * .55;
    g.translate(Math.sin(a) * d, .03, .1 + Math.cos(a) * d); K.push(rock, f.apply(g)); }
  if (fam === 'scrap') { box(K, f, 'corr_rust', .5, .32, .03, -.05, 0, .1, .2); }                    // a bunker door half open
  else if (r() < .5) { for (const sx of [-1, 1]) box(K, f, 'beam', .04, .34, .04, sx * .26, 0, .08); box(K, f, 'beam', .62, .05, .05, 0, .32, .08); }   // old timbering
}
function ruinTowerLocal(K, f, r) {   // a broken keep: wall stubs round a stump, fallen blocks
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; if (r() < .25) continue; box(K, f, 'towerstone', .18, .2 + r() * .6, .09, Math.cos(a) * .32, 0, Math.sin(a) * .32, -a + Math.PI / 2); }
  cyl(K, f, 'towerstone', .14, .14, .35 + r() * .3, 0, 0, 0, 8); for (let i = 0; i < 5; i++) box(K, f, 'towerstone', .08 + r() * .06, .06, .07, (r() - .5) * 1.1, 0, (r() - .5) * 1.1, r() * 3);
}
function ruinHall(K, f, r) {
  const w = .9 + r() * .5, d = .6 + r() * .3;
  for (const [x, z, L, ang] of [[0, -d / 2, w, 0], [0, d / 2, w, 0], [-w / 2, 0, d, Math.PI / 2], [w / 2, 0, d, Math.PI / 2]]) {
    const n = Math.round(L / .18); for (let i = 0; i < n; i++) { const h = .12 + r() * .45 * (1 - Math.abs(i / n - .5)); if (r() < .18) continue; const t = -L / 2 + (i + .5) * L / n;
      box(K, f, 'rubble', ang ? .1 : L / n + .01, h, ang ? L / n + .01 : .1, ang ? x : x + t, 0, ang ? z + t : z); } }
  for (let i = 0; i < 3; i++) { const c = new THREE.CylinderGeometry(.05, .05, .5 * r() + .2, 6); c.translate((r() - .5) * w, .2, (r() - .5) * d); K.push('limestone', f.apply(c)); }
  for (let i = 0; i < 5; i++) box(K, f, 'rubble', .08 + r() * .08, .05, .06 + r() * .06, (r() - .5) * (w + .6), 0, (r() - .5) * (d + .6), r() * 3);
}
function bridge(K, W, a, b, winter) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) + .3, cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2;
  const y = Math.max(W.heightAt(a[0], a[1]), W.heightAt(b[0], b[1])) + .02, f = new Frame(cx, y, cz, -ang);
  // deck, parapets, and squat piers with cutwaters; the water hides their feet
  box(K, f, 'wallstone', L, .16, .5, 0, -.1, 0);
  for (const sz of [-1, 1]) box(K, f, 'wallstone', L, .1, .06, 0, .06, sz * .24);
  const n = Math.max(1, Math.round(L / 1.1)); for (let i = 1; i < n; i++) { const px = -L / 2 + i * L / n; box(K, f, 'wallstone', .2, .6, .44, px, -.7, 0);
    const c = new THREE.CylinderGeometry(.22, .22, .6, 4); c.rotateY(Math.PI / 4); c.scale(.5, 1, 1.2); c.translate(px, -.4, 0); K.push('wallstone', f.apply(c)); }
  for (const e of [-1, 1]) box(K, f, 'wallstone', .3, .36, .56, e * (L / 2 - .1), -.3, 0);
}
// flowers and tall grass tufts on open ground (spring and summer flowers; tufts all year)
export function meadow(W, F, season, free) {
  const cols = season === 0 ? [0xf4e060, 0xffffff, 0xe080b0, 0xb090e0] : season === 1 ? [0xf0d050, 0xffffff, 0xe06048] : [];
  const tuftC = [0x8aa850, 0x9ab858, 0xb8a860, 0xc8c8c0][season];
  const fgeo = () => { const parts = []; for (let i = 0; i < 7; i++) { const g = new THREE.BoxGeometry(.06, .05, .06); g.translate(Math.cos(i * 2.4) * .1 * (i % 3), .05, Math.sin(i * 2.4) * .1 * (i % 3)); parts.push(g.toNonIndexed()); }
    const m = mergeGeometries(parts); m.clearGroups(); m.addGroup(0, Infinity, 0); return m; };
  const tgeo = () => { const parts = []; for (let i = 0; i < 6; i++) { const g = new THREE.ConeGeometry(.018, .14 + (i % 3) * .03, 3); g.rotateZ((i - 2.5) * .12); g.translate((i - 2.5) * .025, .07, (i % 2) * .02); parts.push(g.toNonIndexed()); }
    const m = mergeGeometries(parts); m.clearGroups(); m.addGroup(0, Infinity, 0); return m; };
  for (let gz = 0; gz < W.UH / .7; gz++) for (let gx = 0; gx < W.UW / .7; gx++) {
    const x = (gx + hash2(gx, gz, 131)) * .7, z = (gz + hash2(gx, gz, 132)) * .7, L = W.lookName(x, z);
    if (L !== 'grass' && L !== 'plains' && L !== 'hills') continue;
    const patch = vnoise(x * .25, z * .25, 133);
    if (cols.length && patch > .66 && hash2(gx, gz, 134) < .55 && free(x, z, .4)) { const c = cols[Math.floor(hash2(gx, gz, 135) * cols.length)];
      F.add('flw' + c, fgeo, [mat(null, { color: c })], x, W.heightAt(x, z) - .01, z, hash2(gx, gz, 136) * 6, .8 + hash2(gx, gz, 137) * .6, 1); }
    else if (patch < .3 && hash2(gx, gz, 138) < .4 && free(x, z, .4)) F.add('tuft', tgeo, [mat(null, { color: tuftC })], x, W.heightAt(x, z) - .01, z, hash2(gx, gz, 139) * 6, .8 + hash2(gx, gz, 140) * .6, .9 + hash2(gx, gz, 141) * .2);
  }
}
