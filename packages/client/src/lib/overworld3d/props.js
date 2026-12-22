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
import * as SITES from './sites.js';
import * as WASTES from './wastes.js';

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
  W.bridges = findBridges(W);
  // roadside stops between towns (built in build: wayside()); chosen here so the woods leave them a clearing
  W.waysides = [];
  if (STY.styleOf(W.data.family) !== 'neon') for (const road of W.roads) { if (road.broken && STY.styleOf(W.data.family) !== 'scrap') continue;
    const P = road.pts, r = rng(strSeed(`ws${P[0][0]},${P[0][1]}`) ^ W.seed); let acc = 0, next = 7 + r() * 10;
    for (let k = 1; k < P.length; k++) { const [ax, az] = P[k - 1], [bx, bz] = P[k], L = Math.hypot(bx - ax, bz - az); if (!L) continue; const tx = (bx - ax) / L, tz = (bz - az) / L;
      for (; next < acc + L; next += 13 + r() * 12) { const t = next - acc, sd = r() < .5 ? -1 : 1, x = ax + tx * t - tz * 1.25 * sd, z = az + tz * t + tx * 1.25 * sd;
        const clear = (px, pz, rr) => !W.isTaken(px, pz, rr) && !W.isWater(px, pz) && W.roadDist(px, pz) > .5 && W.riverDist(px, pz) > .6;
        if (ownD(W, x, z) < 7 || W.waysides.some(([qx, qz]) => Math.hypot(qx - x, qz - z) < 14) || !clear(x, z, .9) || !clear(x + tx * .8, z + tz * .8, .4) || !clear(x - tx * .8, z - tz * .8, .4) || x < PAD * C || z < PAD * C || x > (W.GW - PAD) * C || z > (W.GH - PAD) * C) continue;
        W.waysides.push([x, z, -Math.atan2(tz, tx) + (sd > 0 ? 0 : Math.PI), (r() * 4294967296) >>> 0]); W.taken.push([x, z, 1.1]); }   // local -z faces the road
      acc += L; } }
  // wasteland: the ruins gathered into a few old-town fields (streets marked in the ground now, shells placed in build)
  W.ruinFields = STY.styleOf(W.data.family) === 'scrap' ? planRuinFields(W) : [];
  WASTES.planDowntown(W);   // the middle blocks of each field become gutted high-rises (wastes.js)
  // modern supernatural: a cemetery, a derelict manor, a stone circle, the bog's mist; sites reserved before the trees
  W.haunts = W.data.kit === 'modern_supernatural' ? planHaunts(W) : null;
  SITES.plan(W);   // crypts, ruins, bunkers: planned (ground reserved and levelled) before the woods
}
// the bridges: one where each way crosses a river (a way ending in the river is carried over to the far bank). Their
// landings and the way's first stretch beyond are reserved, so mills and sheds built later keep off the approach.
function findBridges(W) {
  const spans = [], near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.2;
  const span = (a, b) => { if (spans.some(([c, d]) => near(a, c) || near(a, d) || near(b, c) || near(b, d))) return; spans.push([a, b]); };   // one bridge per crossing
  for (const road of W.roads) { const P = road.pts, smp = [];
    for (let k = 0; k < P.length - 1; k++) { const [ax, az] = P[k], [bx, bz] = P[k + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / .1)); for (let i = 0; i < n; i++) smp.push([ax + (bx - ax) * i / n, az + (bz - az) * i / n]); }
    let inR = -1;
    for (let k = 0; k < smp.length; k++) { const wet = W.riverDist(smp[k][0], smp[k][1]) < .05;
      if (wet && inR < 0) inR = k; if (!wet && inR >= 0) { const a = smp[Math.max(0, inR - 3)], b = smp[Math.min(smp.length - 1, k + 2)]; span(a, b); inR = -1; } }
    // a way that ends in the river (its place's centre is on the water): carry on across to the far bank
    if (inR >= 0) { const a = smp[Math.max(0, inR - 3)], l = smp[smp.length - 1], q = smp[Math.max(0, smp.length - 4)]; let dx = l[0] - q[0], dz = l[1] - q[1]; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n;
      let x = l[0], z = l[1], s = 0; while (s < 4 && W.riverDist(x, z) < .1) { x += dx * .1; z += dz * .1; s += .1; } if (s < 4) span(a, [x + dx * .3, z + dz * .3]); } }
  for (const [a, b] of spans) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    for (const [p, sg] of [[a, -1], [b, 1]]) for (let t = 0; t <= 1.6; t += .4) W.taken.push([p[0] + ux * sg * t, p[1] + uz * sg * t, .45]); }
  return spans;
}
const ownD = (W, x, z) => (W.ownDist ? W.ownDist(x, z) : 99);
// a few old towns on the ruins look, away from the living settlements, the first along the old highway: a street grid
// turned to the highway, shells on its blocks thinning out toward the edge
// the ways through an old town keep a clear corridor: about a road's width of open ground each side of the carriageway
// (no shells, wrecks or street marks), so the way reads as running through the ruins rather than being one of their streets
const ROAD_CLEAR = 1.3;
function planRuinFields(W) {
  const { GW, GH } = W, RU = LOOKS.indexOf('ruins'), cells = [];
  for (let y = PAD; y < GH - PAD; y++) for (let x = PAD; x < GW - PAD; x++) if (W.cl(x, y) === RU) cells.push([x, y]);
  if (!cells.length) return [];
  const hwy = W.roads.filter((r) => r.broken), near = (x, z) => { let b = [99, 0]; for (const r of hwy) for (let k = 1; k < r.pts.length; k++) { const [a, c] = r.pts[k], d = Math.hypot(a - x, c - z); if (d < b[0]) b = [d, Math.atan2(c - r.pts[k - 1][1], a - r.pts[k - 1][0])]; } return b; };
  const cand = cells.map(([x, y]) => { const cx = (x + .5) * C, cz = (y + .5) * C; let n = 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (W.cl(x + dx, y + dy) === RU) n++;
    const [hd, ha] = near(cx, cz); return { x: cx, z: cz, n, hd, ha, v: ownD(W, cx, cz) < 10 || W.isWater(cx, cz) ? -1 : n + (hd < 10 ? 10 : hd < 20 ? 4 : 0) + hash2(x, y, W.seed + 71) * 4 }; }).sort((a, b) => b.v - a.v);
  const K = Math.max(3, Math.min(6, Math.round(cells.length / 28))), out = [], R = rng(W.seed ^ 0x7a11);
  for (const c of cand) { if (c.v < 0 || out.length >= K) break; if (out.some((f) => Math.hypot(f.x - c.x, f.z - c.z) < 24)) continue;
    // centre the field off the highway's carriageway, on the side the ruins lie
    out.push({ x: c.x, z: c.z, R: 5.5 + Math.min(4, c.n * .22) + R() * 1.5, ang: c.hd < 14 ? c.ha : R() * Math.PI, sp: 2.7 + R() * .4, off: R() * 3, r: rng(strSeed(`rf${c.x},${c.z}`) ^ W.seed) }); }
  // the old streets: a cracked band in the ground, broken up where drifts have covered it
  for (const f of out) { const ca = Math.cos(f.ang), sa = Math.sin(f.ang), ext = f.R + 1.5;
    for (let j = Math.max(0, Math.floor((f.z - ext) * S)); j < Math.min(W.NH, (f.z + ext) * S); j++) for (let i = Math.max(0, Math.floor((f.x - ext) * S)); i < Math.min(W.NW, (f.x + ext) * S); i++) {
      const x = (i + .5) / S, z = (j + .5) / S, dx = x - f.x, dz = z - f.z, r = Math.hypot(dx, dz) / f.R + (vnoise(x * .3, z * .3, 141) - .5) * .5; if (r > 1.05) continue;
      const u = dx * ca + dz * sa + f.off, v = -dx * sa + dz * ca + f.off, du = Math.abs(u - Math.round(u / f.sp) * f.sp), dv = Math.abs(v - Math.round(v / f.sp) * f.sp);
      if (Math.min(du, dv) > .32 || vnoise(x * .45, z * .45, 142) > .68 || W.roadDist(x, z) < ROAD_CLEAR || W.isWater(x, z) || ownD(W, x, z) < 2) continue;
      const k = j * W.NW + i; W.street[k] = Math.min(W.street[k], 1); }
    // the shells: two to a block, set back from the streets; wrecks and rubble left in the streets
    f.shells = []; f.junk = [];
    const ok = (x, z, q) => !W.isWater(x, z) && W.roadDist(x, z) > q + ROAD_CLEAR && W.riverDist(x, z) > q && ownD(W, x, z) > 3 && !W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] && !W.isTaken(x, z, q) && W.lookName(x, z) !== 'toxic_water';
    const n = Math.ceil(f.R / f.sp) + 1;
    for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) for (const side of [-1, 1]) {
      const u = (a + .5) * f.sp - f.off, v = (b + .5) * f.sp - f.off + side * f.sp * .2, x = f.x + u * ca - v * sa, z = f.z + u * sa + v * ca, rr = Math.hypot(x - f.x, z - f.z) / f.R;
      if (rr > 1 || !ok(x, z, .55)) continue;
      if (f.r() < .95 * (1 - rr * rr * .7)) { f.shells.push([x, z, -f.ang + (f.r() - .5) * .1]); W.taken.push([x, z, .6]); }
      else if (f.r() < .7) { f.junk.push([x, z, -f.ang, 'stub']); W.taken.push([x, z, .5]); } }
    for (let t = 0; t < f.R * 1.6; t++) { const u = Math.round((f.r() - .5) * 2 * n) * f.sp - f.off, v = (f.r() - .5) * 2 * f.R, sw = f.r() < .5, x = f.x + (sw ? u : v) * ca - (sw ? v : u) * sa, z = f.z + (sw ? u : v) * sa + (sw ? v : u) * ca;
      if (Math.hypot(x - f.x, z - f.z) > f.R || !ok(x, z, .3)) continue; f.junk.push([x, z, -f.ang + (sw ? Math.PI / 2 : 0) + (f.r() - .5) * .6, f.r() < .55 ? 'wreck' : 'rubble']); W.taken.push([x, z, .3]); } }
  console.log('ruin fields', out.map((f) => `${(f.x / C - PAD).toFixed(0)},${(f.z / C - PAD).toFixed(0)}:${f.shells.length}`).join(' '));
  return out;
}
// supernatural sites round the main town: on free ground (no water, ways, town units or other models) and level enough
function planHaunts(W) {
  const R = rng(W.seed ^ 0x6a17), out = { marks: [], mist: [] }, town = [...W.settlements].sort((a, b) => b.rank - a.rank)[0];
  if (!town) return out;
  const okPt = (x, z) => !W.isWater(x, z) && W.roadDist(x, z) > .7 && W.riverDist(x, z) > .7 && ownD(W, x, z) > 2.5 && !W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] && !W.isTaken(x, z, .2) && !['marsh', 'mountains'].includes(W.lookName(x, z)) && !W.caves.some((c) => Math.hypot(c.x - x, c.z - z) < 3);
  const okRect = (x, z, w, d) => { let lo = 99, hi = -99; for (let u = -w / 2; u <= w / 2 + 1e-6; u += w / 4) for (let v = -d / 2; v <= d / 2 + 1e-6; v += d / 4) { if (!okPt(x + u, z + v)) return false; const h = W.heightAt(x + u, z + v); lo = Math.min(lo, h); hi = Math.max(hi, h); } return hi - lo < .7; };
  const lo = PAD * C + 2, hiX = W.UW - PAD * C - 2, hiZ = W.UH - PAD * C - 2;
  const pick = (kind, w, d, score) => { let best = null, bv = -1e9;
    for (let z = lo; z < hiZ; z += 1) for (let x = lo; x < hiX; x += 1) { const px = x + hash2(x, z, 151) * .5, pz = z + hash2(z, x, 152) * .5, v = score(px, pz); if (v <= bv || out.marks.some((m) => Math.hypot(m.x - px, m.z - pz) < 9) || !okRect(px, pz, w, d)) continue; bv = v; best = { kind, x: px, z: pz, w, d }; }
    if (best) { out.marks.push(best); W.taken.push([best.x, best.z, Math.hypot(w, d) / 2 + .2]); } };
  const tc = town.centre;
  // the cemetery: just out of town by a way; the manor: the highest hill ground within reach; the circle: a lonely rise
  pick('cemetery', 3.2, 2.4, (x, z) => { const od = ownD(W, x, z), rd = W.roadDist(x, z); return od < 3 || od > 14 ? -1e9 : -Math.abs(od - 5) - Math.abs(rd - 2) * .6 + hash2(x, z, 153); });
  pick('manor', 2.6, 2.2, (x, z) => { const od = ownD(W, x, z), d = Math.hypot(x - tc[0], z - tc[1]); return od < 7 || d > 80 ? -1e9 : W.heightAt(x, z) * 2 - d * .03 + (W.lookName(x, z) === 'hills' ? 3 : 0); });
  pick('circle', 2.8, 2.8, (x, z) => { const od = ownD(W, x, z), d = Math.hypot(x - tc[0], z - tc[1]); return od < 10 || d > 50 ? -1e9 : W.heightAt(x, z) * .8 - Math.abs(d - 24) * .08 + hash2(x, z, 154) * 1.5 + (['hills', 'grass', 'plains'].includes(W.lookName(x, z)) ? 1 : 0); });
  // mist over the bog nearest the town: points on the marsh, a unit and a half apart
  { const pts = []; for (let z = 0; z < W.UH; z += 2.4) for (let x = 0; x < W.UW; x += 2.4) { const px = x + hash2(x, z, 155) * 1.6, pz = z + hash2(z, x, 156) * 1.6;
      if (W.lookName(px, pz) === 'marsh' && !W.isWater(px, pz) && ownD(W, px, pz) > 2) pts.push([px, pz, Math.hypot(px - tc[0], pz - tc[1])]); }
    // the bog: the marsh point nearest the town, and the marsh round it (one patch, not every marsh on the map)
    let c = null, cb = -1e9; for (const p of pts) { if (p[2] > 60) continue; let n = 0; for (const q of pts) if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 9) n++; const v = n - p[2] * .12; if (v > cb) { cb = v; c = p; } }
    if (c) for (const q of pts) if (Math.hypot(q[0] - c[0], q[1] - c[1]) < 9 && out.mist.length < 16) out.mist.push([q[0], q[1], R()]); }
  console.log('haunts', out.marks.map((m) => `${m.kind}@${(m.x / C - PAD).toFixed(1)},${(m.z / C - PAD).toFixed(1)}`).join(' '), 'mist', out.mist.length);
  return out;
}

// ---------------- the models
export async function build(W, o) {
  const season = o.season, winter = season === 3, night = !!o.night, R = rng(W.seed ^ 0x5eed);
  const K = new Kit({ low: W.low }), F = new Forest(), group = new THREE.Group();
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
  // ---- by the roads between towns, every so often a stop of the setting's own: a coaching inn with its stable and well
  // (or a cluster of cottages), a teahouse with a red lantern, a filling station under its canopy, a fortified trading
  // post; set back off the verge, facing the road
  for (const [x, z, rot, seed] of W.waysides || []) { const r = rng(seed); wayside(K, new Frame(x, W.heightAt(x, z) - .04, z, rot, 1.2), fam, r(), winter, r); }
  console.log('wayside stops', (W.waysides || []).length);
  // ---- bridges where the ways cross rivers (found in prepare): stone arches, deck at the banks' height
  for (const [a, b] of W.bridges || []) bridge(K, W, a, b, winter, fam);
  // ---- modern towns: the woods (or scrub) come back up to the outer lots, over the strip of the town's own ground past
  // its gardens that the forest keeps off (trees stand clear of every footprint); never on a lot, a street or the lawn
  if (W.data.family === 'modern') {
    const byIdx = new Map(W.settlements.map((s) => [s.index, s])), lk = W.woodLookName || W.lookName, ts = .58;
    const WOODK = { forest: 'b', autumn_forest: 'b', jungle: 'b', bamboo: 'b', conifer_forest: 'c', dead_forest: 'b' }, OPEN = new Set(['scrub', 'grass', 'plains', 'hills']);
    const geoOf = (kind, v) => () => { const parts = kind === 'c'
      ? [[trunk(.05, .035, .3), 0], ...[0, 1, 2, 3].map((k) => { const g = new THREE.ConeGeometry(.4 - k * .08, .4, 8); g.translate(0, .32 + k * .22, 0); return [g, 1]; })]
      : [[trunk(.07, .045, .7 + v * .05), 0], [clump(.46 + v * .03, 0, .92 + v * .05, 0, 300 + v), 1], [clump(.3, .24, .72, .1, 310 + v), 1], [clump(.28, -.2, .78, -.16, 320 + v), 1]];
      const gs = parts.map(([g]) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k); return n; });
      const m = mergeGeometries(gs, true); m.groups.forEach((gr, i) => (gr.materialIndex = parts[i][1])); return m; };
    const mB = treeMats('broadleaf', season), mC = treeMats('conifer', season), mBu = treeMats('bush', season);
    let n = 0;
    for (let gz = 0; gz < W.UH / .62; gz++) for (let gx = 0; gx < W.UW / .62; gx++) {
      const x = (gx + hash2(gx, gz, 181)) * .62, z = (gz + hash2(gx, gz, 182)) * .62, od = ownD(W, x, z); if (od > 1.6) continue;
      const L = lk(x, z), wk = WOODK[L]; if (!wk && !OPEN.has(L)) continue;
      const st = W.street[Math.floor(z * S) * W.NW + Math.floor(x * S)]; if (st < 1.35) continue;
      if (W.isWater(x, z) || W.roadDist(x, z) < .75 || W.riverDist(x, z) < .5 || W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] || W.isTaken(x, z, .3)) continue;
      const o = W.own[Math.floor(z) * W.UW + Math.floor(x)];
      if (o >= 0) { const s = byIdx.get(o); if (!s?._dec?.fits || !s._dec.fits(x, z, .45, .45, 0, .05, 1.2, 0)) continue; }
      const h = hash2(gx, gz, 183), v = Math.floor(hash2(gx, gz, 184) * 4), y = W.heightAt(x, z) - .03, rot = hash2(gx, gz, 185) * 6.28;
      // thinning out toward the gardens: fewer and smaller nearest the lots
      const p = wk ? .55 + Math.min(.3, od * .2) : .12;
      if (h < p) { if (wk === 'c') F.add('etc' + v, geoOf('c', v), mC, x, y, z, rot, ts * (.8 + hash2(gx, gz, 186) * .35), .9 + hash2(gx, gz, 187) * .2);
        else if (wk) F.add('etb' + v, geoOf('b', v), mB, x, y, z, rot, ts * (.75 + hash2(gx, gz, 186) * .4), .88 + hash2(gx, gz, 187) * .24);
        else F.add('etbu' + v, () => bush(720 + v), mBu, x, y, z, rot, .7 + hash2(gx, gz, 186) * .4, .9); n++; }
      else if (h < p + .2) { F.add('etbu' + v, () => bush(720 + v), mBu, x, y, z, rot, .6 + hash2(gx, gz, 186) * .35, .85 + hash2(gx, gz, 187) * .2); n++; }
    }
    console.log('town-edge trees', n);
  }
  // ---- rocks and boulders on hills, mountains, scrub, desert, snow, wasteland; a few on grass
  const rockGeo = (v) => () => { const g = new THREE.DodecahedronGeometry(.18, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = .75 + hash2(i, v, 3) * .5; p.setXYZ(i, p.getX(i) * n * 1.2, p.getY(i) * n * .7, p.getZ(i) * n); } g.translate(0, .06, 0); g.computeVertexNormals(); g.clearGroups(); g.addGroup(0, Infinity, 0); return g; };
  const rockMats = [mat('towerstone', { color: 0xd8d4cc, flat: true })];
  const RATE = { hills: .2, mountains: .14, scrub: .35, desert: .12, snow: .18, wasteland: .3, grass: .03, plains: .03, craters: .5, ruins: .1, marsh: .02 };
  for (let gz = 0; gz < W.UH / 1.3; gz++) for (let gx = 0; gx < W.UW / 1.3; gx++) {
    const x = (gx + hash2(gx, gz, 101)) * 1.3, z = (gz + hash2(gx, gz, 102)) * 1.3, L = W.lookName(x, z), rt = (fam === 'neon' && L === 'wasteland' ? .02 : RATE[L] || 0) * Math.max(0, Math.min(1.8, vnoise(x * .13, z * .13, 109) * 2.6 - .8));   // in clumps and screes, open ground between
    if (hash2(gx, gz, 103) > rt || !free(x, z, .5) || W.heightAt(x, z) > (W.snowLine ?? 99) - .8) continue; const v = Math.floor(hash2(gx, gz, 104) * 4), s = .6 + hash2(gx, gz, 105) * (L === 'mountains' ? 1.6 : .9);
    F.add('rock' + v, rockGeo(v), rockMats, x, W.heightAt(x, z) - .05, z, hash2(gx, gz, 106) * 6, s, .85 + hash2(gx, gz, 107) * .25);
    if (L === 'scrub' || L === 'desert' && hash2(gx, gz, 108) < .5) F.add('dbush', () => bush(707), treeMats('bush', 2), x + .4, W.heightAt(x + .4, z) - .02, z + .2, 0, .7, .8);
  }
  // ---- marsh: reeds in clumps, a dead snag now and then
  const reedGeo = () => { const parts = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, d = .03 + (i % 3) * .05, g = new THREE.ConeGeometry(.012, .3 + (i % 4) * .06, 3); g.translate(Math.cos(a) * d, .15, Math.sin(a) * d); parts.push(g); }
    const m = mergeGeometries(parts); m.clearGroups(); m.addGroup(0, Infinity, 0); return m; };
  const reedMats = [mat(null, { color: season === 3 ? 0xb8a880 : season === 2 ? 0xb89a50 : 0x7a9a48 })];
  for (let gz = 0; gz < W.UH / .55; gz++) for (let gx = 0; gx < W.UW / .55; gx++) {
    const x = (gx + hash2(gx, gz, 111)) * .55, z = (gz + hash2(gx, gz, 112)) * .55; if (W.lookName(x, z) !== 'marsh' || W.heightAt(x, z) < -.03 || (vnoise(x * .5, z * .5, 113) < .3 && W.heightAt(x, z) > .06) || !free(x, z, .3)) continue;   // thick round the pools' edges
    F.add('reed', reedGeo, reedMats, x, W.heightAt(x, z) - .02, z, hash2(gx, gz, 114) * 6, .8 + hash2(gx, gz, 115) * .5, .85 + hash2(gx, gz, 116) * .3); }
  // ---- ruins: on the ruins look, and round settlements tagged with an old ruin
  for (const fld of W.ruinFields || []) { const r = fld.r;
    for (const [x, z, a] of fld.shells) STY.concreteShell(K, new Frame(x, W.heightAt(x, z) - .04, z, a), r);
    for (const [x, z, a, kind] of fld.junk) { const f = new Frame(x, W.heightAt(x, z) - .02, z, a);
      if (kind === 'wreck') STY.wreck(K, f, r, r() < .15);
      else if (kind === 'stub') { const w = .8 + r() * .4, d = .6 + r() * .2; for (const [x0, z0, L, rot] of [[0, -d / 2, w, 0], [0, d / 2, w, 0], [-w / 2, 0, d, 1], [w / 2, 0, d, 1]]) if (r() < .75) box(K, f, r() < .5 ? 'concrete' : 'concrete_dark', rot ? .07 : L * (.4 + r() * .6), .1 + r() * .25, rot ? d * (.4 + r() * .6) : .07, x0, 0, z0);
        for (let i = 0; i < 4; i++) box(K, f, 'rubble', .1 + r() * .12, .05 + r() * .06, .08 + r() * .1, (r() - .5) * w, 0, (r() - .5) * d, r() * 3); }
      else for (let i = 0; i < 5; i++) box(K, f, r() < .5 ? 'concrete' : 'rubble', .1 + r() * .14, .05 + r() * .08, .08 + r() * .12, (r() - .5) * .5, 0, (r() - .5) * .4, r() * 3); } }
  // the downtown towers and razed suburbs (post-apocalyptic), the dressed wastes between the cities (cyberpunk): wastes.js
  if (fam === 'scrap') WASTES.scrapRuins(W, K, free);
  if (W.data.kit === 'cyberpunk') WASTES.neonWaste(W, K, free);
  for (let y = 0; y < W.GH; y++) for (let x = 0; x < W.GW; x++) { if (fam === 'scrap' || LOOKS[W.cl(x, y)] !== 'ruins' || hash2(x, y, 121) > .65) continue;
    const [cx, cz] = cellCenter(x, y), px = cx + (hash2(x, y, 122) - .5) * 2, pz = cz + (hash2(x, y, 123) - .5) * 2; if (!free(px, pz, .8) || ownD(W, px, pz) < 6) continue;
    const r = rng(strSeed(`r${x},${y}`)); const f = new Frame(px, W.heightAt(px, pz) - .04, pz, r() * 6);
    if (fam === 'scrap') { STY.concreteShell(K, f, r); for (let i = 0; i < 3; i++) { const a = r() * 6.28, q = 1 + r() * 1.2, qx = px + Math.cos(a) * q, qz = pz + Math.sin(a) * q; if (!free(qx, qz, .3)) continue;
        if (r() < .5) STY.concreteShell(K, new Frame(qx, W.heightAt(qx, qz) - .04, qz, r() * .3 + (r() < .5 ? 0 : 1.57)), r); else STY.wreck(K, new Frame(qx, W.heightAt(qx, qz) - .02, qz, r() * 6), r); } }
    else if (r() < .4) decor.ruinTower(K, f, r); else ruinHall(K, f, r); }
  // ---- landmarks on open grass, far from places and each other
  const marks = [], NAT = fam === 'scrap' ? ['grass', 'plains', 'hills', 'wasteland', 'scrub'] : ['grass', 'plains', 'hills'];
  for (let t = 0; t < 4000 && marks.length < Math.round(W.GW * W.GH / 120); t++) {
    const x = (PAD + R() * (W.GW - 2 * PAD)) * C, z = (PAD + R() * (W.GH - 2 * PAD)) * C, L = W.lookName(x, z);
    if (!NAT.includes(L) || !free(x, z, 1.2) || marks.some(([a, b]) => Math.hypot(a - x, b - z) < 6 * C)) continue;
    if (W.settlements.some((s) => Math.hypot(s.centre[0] - x, s.centre[1] - z) < 2.5 * C) || ownD(W, x, z) < 10) continue;
    marks.push([x, z]); const y = W.heightAt(x, z) - .04, kind = Math.floor(R() * 5), f = new Frame(x, y, z, R() * 6.28);
    if (fam === 'scrap') { const r = rng(strSeed(`m${x},${z}`));
      if (kind === 0) { STY.wreck(K, f, r, true); STY.wreck(K, f.sub(.6, 0, .3, .5), r); }
      else if (kind === 1) { for (let i = 0; i < 3; i++) STY.pylon(K, new Frame(x + i * 2.2 * Math.cos(.4), y, z + i * 2.2 * Math.sin(.4), -.4)); }
      else if (kind === 2) STY.billboard(K, f, r);
      else if (kind === 3) { STY.wreck(K, f, r, true); STY.wreck(K, f.sub(-.5, 0, -.35, 2.6), r); }   // shells only in the old towns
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
  for (const c of W.caves) { const p = W.data.places.find((q) => q.id === c.id); if (!p) continue; W.taken.push([c.x, c.z, .9]); caveMouth(K, W, c, rng(strSeed(p.id)), fam); }
  SITES.build(W, K, winter);
  highwayProps(W, K, free, fam);
  let tick = null;
  if (W.haunts) tick = haunts(W, K, group, night, winter);
  meadow(W, F, season, free);
  group.add(K.mesh((key) => matFor(key, night))); group.add(F.finish());
  return { group, tick };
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
  const portal = fam === 'modern' || fam === 'neon';   // the newer worlds: a sealed tunnel portal in the hillside, fenced off, not a rock-rimmed cave
  if (portal) { box(K, f, 'concrete_dark', .14, R0 + .12, .2, -R0 - .05, 0, 0); box(K, f, 'concrete_dark', .14, R0 + .12, .2, R0 + .05, 0, 0); box(K, f, 'concrete_dark', R0 * 2 + .4, .16, .22, 0, R0 + .1, 0);
    box(K, f, '#d8b020', R0 * 2 + .42, .04, .225, 0, R0 + .1, 0); for (let i = 0; i < 4; i++) box(K, f, '#1a1a1a', .07, .042, .226, -R0 - .05 + i * .3, R0 + .1, 0);
    for (let i = 0; i < 5; i++) { const x = -.6 + i * .3; box(K, f, '#8a8e94', .025, .34, .025, x, 0, .55); if (i < 4) box(K, f, '#a8acb2', .28, .3, .008, x + .15, .02, .55); }
    box(K, f, '#d8b020', .18, .12, .01, .15, .16, .56); box(K, f, '#1a1a1a', .1, .025, .012, .15, .2, .561); }
  else { for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI, s = .13 + r() * .07 + (i === 0 || i === 8 ? .06 : 0), g = new THREE.DodecahedronGeometry(s, 0);
    g.scale(1, .8 + r() * .4, .9); g.rotateY(r() * 3); g.translate(Math.cos(a) * (R0 + s * .55), Math.sin(a) * (R0 + s * .45) - .02, -.02); K.push(rock, f.apply(g)); }
  { const g = new THREE.DodecahedronGeometry(.34, 0); g.scale(1.5, .55, 1.1); g.translate(0, R0 + .2, -.18); K.push(rock, f.apply(g)); } }
  // the crag the mouth opens in: big weathered blocks stepping up behind and beside it (fewer on a real cliff)
  for (let i = 0; i < (c.knoll ? 9 : 4); i++) { const a = (r() - .5) * 2.6, d = .55 + r() * .9, s = .3 + r() * .35, g = new THREE.DodecahedronGeometry(s, 0);
    g.scale(1.2, .9 + r() * .5, 1); g.rotateY(r() * 3); g.translate(Math.sin(a) * d * 1.3, s * .3 + (1 - Math.abs(a)) * .25, -Math.cos(a) * d * .7 - .2); K.push(rock, f.apply(g)); }
  // scree fan and a few boulders at the threshold
  for (let i = 0; i < 9; i++) { const g = new THREE.DodecahedronGeometry(.04 + r() * .06, 0), a = (r() - .5) * 1.8, d = .25 + r() * .55;
    g.translate(Math.sin(a) * d, .03, .1 + Math.cos(a) * d); K.push(rock, f.apply(g)); }
  if (fam === 'scrap') { box(K, f, 'corr_rust', .5, .32, .03, -.05, 0, .1, .2); }                    // a bunker door half open
  else if (!portal && r() < .5) { for (const sx of [-1, 1]) box(K, f, 'beam', .04, .34, .04, sx * .26, 0, .08); box(K, f, 'beam', .62, .05, .05, 0, .32, .08); }   // old timbering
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
// one roadside stop in the setting's style; frame's -z faces the road
function wayside(K, f, fam, q, winter, r) {
  const snow = (k) => (winter ? 'roof_snow' : k);
  if (fam === 'eastern') {
    // a teahouse: a paved yard opening onto the road with parasol tables, the hall behind under a flared tile roof, a tall
    // banner pole with a red streamer, a string of lanterns over the yard, a side pavilion on stilts
    box(K, f, 'wallstone', 1.2, .08, .62, 0, -.01, -.5);
    box(K, f, 'plaster_white', .8, .3, .45, 0, 0, 0); STY.eRoof(K, f, 'roof_etile', .8, .45, .3, winter, .1);
    box(K, f, '#8a2a20', .5, .2, .02, 0, 0, -.235); box(K, f, '#e8c060!e', .3, .08, .01, 0, .1, -.247);
    for (const [x, z, c] of [[-.38, -.45, '#c83a2a'], [0, -.62, '#e0b040'], [.38, -.45, '#c83a2a']]) {
      box(K, f, 'wood', .14, .05, .14, x, .02, z); box(K, f, 'wood', .02, .28, .02, x, .02, z);
      const g = new THREE.ConeGeometry(.17, .07, 10); g.translate(x, .33, z); K.push(c, f.apply(g)); }
    for (let i = 0; i < 6; i++) box(K, f, '#ff9a40!c', .04, .05, .04, -.5 + i * .2, .36, -.78);
    box(K, f, 'wood', .015, .015, 1.1, 0, .4, -.78, Math.PI / 2);
    box(K, f, 'wood', .03, .95, .03, .62, 0, -.72); box(K, f, 'cloth_red', .015, .42, .14, .62, .45, -.64); box(K, f, '#f2e0b0', .02, .3, .08, .64, .5, -.64);
    if (q < .6) { for (const x of [-.85, -.55]) for (const z of [-.05, .25]) box(K, f, '#a83228', .03, .16, .03, x, 0, z);
      const g = f.sub(-.7, 0, .1); box(K, g, 'wood', .38, .03, .38, 0, .16, 0); box(K, g, 'plaster_white', .3, .18, .28, 0, .19, 0); STY.eRoof(K, g, 'roof_etile_dark', .36, .34, .37, winter, .06); }
    return; }
  if (fam === 'modern') {
    // a filling station: a concrete forecourt to the road edge, a thin red-banded canopy on posts over two pump islands
    // (pumps standing tall enough to read), a glass-fronted shop behind with a roof sign, a tall price pylon at the road
    box(K, f, 'concrete', 1.3, .07, .95, 0, -.04, -.35);
    for (const x of [-.65, .65]) box(K, f, '#e8e8e4', .02, .035, .95, x, 0, -.35);
    box(K, f, '#d83a2a', .96, .07, .5, 0, .42, -.4); box(K, f, '#b8bcc0', .92, .02, .46, 0, .49, -.4); box(K, f, '#fff2c8!e', .84, .01, .4, 0, .415, -.4);
    for (const x of [-.36, .36]) for (const z of [-.58, -.22]) box(K, f, '#c8c8c4', .04, .42, .04, x, 0, z);
    for (const x of [-.18, .18]) { box(K, f, 'concrete_dark', .1, .03, .3, x, .02, -.4);
      for (const z of [-.5, -.3]) { box(K, f, '#e8e8e4', .07, .2, .05, x, .05, z); box(K, f, '#d83a2a', .075, .05, .055, x, .2, z); box(K, f, '#202830', .04, .03, .056, x, .14, z); } }
    box(K, f, '#d8d4cc', .7, .26, .34, 0, 0, .3); box(K, f, '#2a3440', .6, .14, .01, 0, .04, .128); box(K, f, '#ffe8a0!e', .56, .12, .008, 0, .045, .125); box(K, f, '#8a8e94', .74, .02, .38, 0, .26, .3);
    box(K, f, '#d83a2a', .4, .08, .02, 0, .28, .14); box(K, f, '#ffffff!e', .3, .04, .022, 0, .3, .14);
    box(K, f, 'iron', .03, .8, .03, .6, 0, -.78); box(K, f, '#d83a2a', .2, .24, .04, .6, .68, -.78); box(K, f, '#fff2c8!e', .16, .1, .045, .6, .7, -.78);
    return; }
  if (fam === 'scrap') {
    // a trading post: a sheet-iron shack behind a barricade of drums and car doors, a water tank on legs, a fire barrel, a flag
    box(K, f, 'corr_rust', .55, .26, .36, 0, 0, .1); box(K, f, 'corr_grey', .62, .03, .42, 0, .26, .1, .08);
    for (let i = 0; i < 6; i++) { const x = -.5 + i * .2; if (i === 2 || i === 3) continue; cyl(K, f, i % 2 ? 'corr_rust' : 'corr_grey', .06, .06, .16, x, 0, -.3, 7); }
    for (const x of [-.45, -.3]) box(K, f, 'wood', .03, .34, .03, x + .9, 0, .25); cyl(K, f, 'corr_grey', .12, .12, .16, .53, .34, .25, 8);
    cyl(K, f, 'corr_rust', .05, .05, .1, .2, 0, -.18, 6); box(K, f, '#ff8a30!c', .06, .04, .06, .2, .1, -.18);
    box(K, f, 'wood', .02, .6, .02, -.3, 0, .32); box(K, f, '#c8b070', .2, .12, .01, -.2, .46, .32);
    return; }
  if (q < .55) {
    // a coaching inn: two storeys of plaster and timber facing a cobbled yard on the road, a hanging sign on a post at the
    // road, an open timber stable with hay, a well, a cart in the yard
    box(K, f, 'cobble', 1.3, .08, .55, -.2, -.01, -.48);
    box(K, f, 'plaster_cream', .7, .45, .42, 0, 0, 0); gable(K, f, snow('roof_brown'), .7, .42, .45, 1, .07, 'plaster_cream');
    for (const x of [-.3, 0, .3]) box(K, f, 'wood', .03, .45, .01, x, 0, -.215); box(K, f, 'wood', .72, .03, .01, 0, .22, -.215);
    box(K, f, '#ffd890!e', .08, .06, .01, -.15, .28, -.218); box(K, f, '#ffd890!e', .08, .06, .01, .15, .28, -.218); box(K, f, '#5a3a22', .1, .16, .01, 0, 0, -.218);
    box(K, f, 'wallstone', .08, .22, .08, .22, .6, .05);
    box(K, f, 'wood', .03, .5, .03, .5, 0, -.72); box(K, f, 'wood', .2, .02, .02, .42, .46, -.72); box(K, f, 'cloth_red', .14, .12, .015, .4, .32, -.72);
    for (const x of [-.95, -.55]) for (const z of [-.05, .3]) box(K, f, 'wood', .03, .24, .03, x, 0, z);
    { const g = f.sub(-.75, 0, .12); gable(K, g, snow('roof_thatch'), .48, .4, .24, .8, .05); box(K, g, '#7a5a3a', .44, .2, .02, 0, 0, .19); }
    box(K, f, '#d8b860', .16, .1, .12, -.85, 0, .15); box(K, f, '#c8a850', .12, .08, .1, -.66, 0, .2);
    cyl(K, f, 'wallstone', .07, .07, .1, .55, 0, -.35, 8); box(K, f, 'wood', .02, .2, .02, .5, .1, -.35); box(K, f, 'wood', .02, .2, .02, .6, .1, -.35); box(K, f, 'wood', .14, .02, .02, .55, .3, -.35);
    box(K, f, 'wood', .3, .06, .16, -.3, .06, -.5); for (const x of [-.42, -.18]) cyl(K, f, 'wood', .06, .06, .02, x, .06, -.42, 8);
    return; }
  // a hamlet: two or three cottages round a yard, a woodpile, a fence on the road side
  const n = 2 + (r() < .5 ? 1 : 0);
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .62, z = (i % 2) * .25, g = f.sub(x, 0, z, (r() - .5) * .3);
    box(K, g, i % 2 ? 'board' : 'plaster_cream', .42, .26, .34, 0, 0, 0); gable(K, g, snow(i % 2 ? 'roof_brown' : 'roof_thatch'), .42, .34, .26, 1, .05, i % 2 ? 'board' : 'plaster_cream'); box(K, g, '#ffd890!e', .06, .05, .01, .08, .1, -.172); }
  for (let i = 0; i < 9; i++) box(K, f, 'wood', .02, .1, .02, -.8 + i * .2, 0, -.42); box(K, f, 'wood', 1.62, .015, .015, 0, .08, -.42);
  box(K, f, 'wood', .2, .08, .1, .75, 0, .25);
}
function bridge(K, W, a, b, winter, fam) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) + .3, cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2;
  const y = Math.max(W.heightAt(a[0], a[1]), W.heightAt(b[0], b[1])) + .02, f = new Frame(cx, y, cz, -ang), n = Math.max(1, Math.round(L / 1.1));
  if (fam === 'modern' || fam === 'neon') {
    // a concrete girder bridge: slab deck on round piers, steel guard rails on posts (a neon strip under the rails in cyberpunk)
    box(K, f, 'concrete', L, .14, .52, 0, -.08, 0); box(K, f, 'concrete_dark', L, .1, .36, 0, -.18, 0);
    for (let i = 1; i < n; i++) { const px = -L / 2 + i * L / n; cyl(K, f, 'concrete', .09, .11, .7, px, -.82, -.1, 10); cyl(K, f, 'concrete', .09, .11, .7, px, -.82, .1, 10); box(K, f, 'concrete_dark', .16, .08, .44, px, -.2, 0); }
    for (const sz of [-1, 1]) { box(K, f, 'iron', L, .025, .02, 0, .14, sz * .24); box(K, f, 'iron', L, .02, .02, 0, .08, sz * .24);
      for (let x = -L / 2 + .05; x <= L / 2; x += .3) box(K, f, 'iron', .02, .14, .02, x, .02, sz * .24);
      if (fam === 'neon') box(K, f, sz < 0 ? '#40d8ff!c' : '#ff3fb0!c', L, .012, .012, 0, .045, sz * .262); }
    for (const e of [-1, 1]) box(K, f, 'concrete_dark', .3, .3, .56, e * (L / 2 - .1), -.26, 0);
    return; }
  if (fam === 'eastern') {
    // a humpbacked stone bridge with a red-lacquered timber rail and lantern posts at the ends
    const m = Math.max(6, Math.round(L / .3)), hump = Math.min(.32, L * .07);
    for (let i = 0; i < m; i++) { const t0 = i / m, t1 = (i + 1) / m, y0 = Math.sin(Math.PI * t0) * hump, y1 = Math.sin(Math.PI * t1) * hump, x0 = -L / 2 + t0 * L, x1 = -L / 2 + t1 * L;
      const sl = Math.atan2(y1 - y0, x1 - x0), sx = Math.hypot(x1 - x0, y1 - y0) + .01;
      const g = new THREE.BoxGeometry(sx, .14, .46); g.rotateZ(sl); g.translate((x0 + x1) / 2, (y0 + y1) / 2 - .06, 0); K.push('wallstone', f.apply(g));
      for (const sz of [-1, 1]) { const r = new THREE.BoxGeometry(sx, .03, .03); r.rotateZ(sl); r.translate((x0 + x1) / 2, (y0 + y1) / 2 + .13, sz * .22); K.push('#b0302a', f.apply(r));
        if (i % 2 === 0) box(K, f, '#b0302a', .03, .14, .03, x0, y0, sz * .22); } }
    for (let i = 1; i < n; i++) { const px = -L / 2 + i * L / n; box(K, f, 'wallstone', .22, .7, .42, px, -.78 + Math.sin(Math.PI * (px / L + .5)) * hump * .5, 0); }
    for (const e of [-1, 1]) for (const sz of [-1, 1]) { box(K, f, 'wallstone', .07, .26, .07, e * (L / 2 - .04), 0, sz * .22); box(K, f, '#f0c070!c', .06, .06, .06, e * (L / 2 - .04), .26, sz * .22); box(K, f, 'roof_etile_dark', .1, .03, .1, e * (L / 2 - .04), .32, sz * .22); }
    return; }
  if (fam === 'scrap') {
    // a patched crossing: plank and sheet-iron deck on piers of stacked drums and a sunk container, rope rails
    box(K, f, 'board', L, .06, .42, 0, -.03, 0);
    for (let x = -L / 2 + .2; x < L / 2; x += .55 + (Math.abs(Math.sin(x * 7)) * .3)) box(K, f, 'corr_rust', .4, .015, .42, x, .03, 0);
    for (let i = 1; i < n; i++) { const px = -L / 2 + i * L / n; if (i % 2) box(K, f, 'modern_container_red', .26, .7, .44, px, -.73, 0); else for (const sz of [-1, 1]) for (let k = 0; k < 3; k++) cyl(K, f, 'corr_rust', .08, .08, .24, px, -.75 + k * .24, sz * .12, 7); }
    for (const sz of [-1, 1]) { for (let x = -L / 2 + .05; x <= L / 2; x += .5) box(K, f, 'wood', .03, .2, .03, x, 0, sz * .2); box(K, f, '#3a3028', L, .012, .012, 0, .17, sz * .2); }
    return; }
  // deck, parapets, and squat piers with cutwaters; the water hides their feet
  box(K, f, 'wallstone', L, .16, .5, 0, -.1, 0);
  for (const sz of [-1, 1]) box(K, f, 'wallstone', L, .1, .06, 0, .06, sz * .24);
  for (let i = 1; i < n; i++) { const px = -L / 2 + i * L / n; box(K, f, 'wallstone', .2, .6, .44, px, -.7, 0);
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

// along the highways: the old one littered with wrecks, toppled median barriers, a fallen overpass now and then; the
// modern ones with green direction signs
function highwayProps(W, K, free, fam) {
  const clear = (x, z, q) => !W.isWater(x, z) && ownD(W, x, z) > 1.5 && !W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] && !W.isTaken(x, z, q) && W.riverDist(x, z) > .5;
  // the old carriageway: broken slabs of dark asphalt, gaps where it has cracked away, a faded centre line
  for (const road of W.roads) { if (!road.broken) continue; const P = road.pts; let acc = 0, next = 0, n = 0;
    for (let k = 1; k < P.length; k++) { const [ax, az] = P[k - 1], [bx, bz] = P[k], L = Math.hypot(bx - ax, bz - az); if (!L) continue; const tx = (bx - ax) / L, tz = (bz - az) / L;
      for (; next < acc + L; next += .5) { const t = next - acc, cx = ax + tx * t, cz = az + tz * t, ang = -Math.atan2(tz, tx); n++;
        for (const o of [-.24, .24]) { const x = cx - tz * o, z = cz + tx * o, hsh = hash2(n, Math.round(o * 100), 171), gone = vnoise(x * .9, z * .9, 172);
          if (W.roadDist(x, z) > .3 || W.riverDist(x, z) < .4 || W.isWater(x, z) || gone > .62 || hsh < .06 || W.own[Math.floor(z) * W.UW + Math.floor(x)] >= 0) continue;
          const f = new Frame(x, W.heightAt(x, z) - .02, z, ang + (hsh - .5) * .16), h2 = hash2(n, Math.round(o * 100), 173), col = hsh > .7 ? '#8f887c' : hsh > .35 ? '#878074' : '#7f786d';
          if (h2 < .45) { box(K, f, col, .2 + hsh * .06, .03, .44 - (gone > .5 ? .14 : 0), -.12, 0, (h2 - .2) * .06); box(K, f, col, .18, .025, .36 - h2 * .2, .11, 0, .04); }   // cracked across
          else box(K, f, col, .36 + hsh * .1, .03, .44 - (gone > .5 ? .14 : 0) - (h2 > .85 ? .12 : 0), (h2 - .6) * .06, 0, h2 > .85 ? .06 : 0);
          if (o > 0 && n % 2 === 0 && hsh > .35) box(K, f, '#d0c49c', .22, .004, .03, 0, .035, -.22); } }
      acc += L; } }
  for (const road of W.roads) { if (!road.extra || road.way === 'road') continue;
    const r = rng(strSeed(road.from + road.to) ^ W.seed), P = road.pts; let acc = 0, next = 1, over = 18;
    for (let k = 1; k < P.length; k++) { const [ax, az] = P[k - 1], [bx, bz] = P[k], L = Math.hypot(bx - ax, bz - az); acc += L; if (acc < next) continue;
      const tx = (bx - ax) / (L || 1), tz = (bz - az) / (L || 1), nx = -tz, nz = tx, ang = -Math.atan2(tz, tx), shown = W.roadDist(bx, bz) < .3;
      if (!road.broken) { next = acc + 16; const sd = r() < .5 ? -1 : 1, x = bx + nx * .62 * sd, z = bz + nz * .62 * sd; if (!clear(x, z, .2) || W.roadDist(x, z) < .3) continue;
        const f = new Frame(x, W.heightAt(x, z) - .02, z, ang); for (const o of [-.13, .13]) box(K, f, 'iron', .025, .42, .025, o, 0, 0); box(K, f, '#2e7a44', .36, .16, .025, 0, .3, .02); box(K, f, '#e8ece8', .26, .02, .028, 0, .37, .02); W.taken.push([x, z, .25]); continue; }
      next = acc + 1.1 + r() * 1.1; over -= acc - (next - 2.2);
      const p = r(), sd = r() < .5 ? -1 : 1;
      if (over < 0 && shown) {   // a fallen overpass: piers either side, the deck broken and slumped onto the road
        over = 22 + r() * 14; let ok = true; for (const s of [-1, 1]) if (!clear(bx + nx * .95 * s, bz + nz * .95 * s, .3)) ok = false; if (!ok) continue;
        const f = new Frame(bx, W.heightAt(bx, bz) - .03, bz, ang + Math.PI / 2);
        for (const s of [-1, 1]) { box(K, f, 'concrete_dark', .22, .85, .3, s * .95, 0, 0); box(K, f, 'concrete', .3, .08, .4, s * .95, .85, 0); }
        const g = new THREE.BoxGeometry(1.1, .1, .42); g.rotateZ(.62); g.translate(-.42, .4, 0); K.push('concrete', f.apply(g));
        const h = new THREE.BoxGeometry(.7, .1, .42); h.rotateZ(-.25); h.translate(.62, .82, 0); K.push('concrete', f.apply(h));
        for (let i = 0; i < 6; i++) box(K, f, r() < .5 ? 'concrete' : 'rubble', .08 + r() * .12, .05 + r() * .07, .08 + r() * .1, (r() - .5) * 1.2, 0, (r() - .5) * .5, r() * 3);
        W.taken.push([bx, bz, 1.1]); continue; }
      if (!shown) { if (p < .12) { const x = bx + nx * .2 * sd, z = bz + nz * .2 * sd; if (clear(x, z, .3)) { const f = new Frame(x, W.heightAt(x, z) - .1, z, ang + (r() - .5) * 1.5); STY.wreck(K, f, r); W.taken.push([x, z, .3]); } } continue; }   // half buried in the drift
      if (p < .3) { const x = bx + nx * (.3 + r() * .14) * sd, z = bz + nz * (.3 + r() * .14) * sd; if (!clear(x, z, .25)) continue;   // an abandoned car, nosed off the lane
        STY.wreck(K, new Frame(x, W.heightAt(x, z) - .02, z, ang + (r() - .5) * .9 + (r() < .3 ? Math.PI : 0)), r, r() < .12); W.taken.push([x, z, .28]); }
      else if (p < .55) { const n = 2 + Math.floor(r() * 3);   // the median barrier: a run of concrete blocks, some knocked askew
        for (let i = 0; i < n; i++) { const x = bx + tx * (i - n / 2) * .48, z = bz + tz * (i - n / 2) * .48; if (!clear(x, z, .1) || W.roadDist(x, z) > .25) continue; const tip = r() < .25;
          box(K, new Frame(x, W.heightAt(x, z) - .02, z, ang + (tip ? (r() - .5) * 1.4 : 0)), 'concrete', .44, tip ? .06 : .1, tip ? .11 : .07, 0, 0, 0); } }
      else if (p < .64) { const x = bx + nx * .62 * sd, z = bz + nz * .62 * sd; if (!clear(x, z, .2)) continue;   // a bent lamp standard
        const f = new Frame(x, W.heightAt(x, z) - .02, z, ang); box(K, f, 'iron', .03, .5, .03, 0, 0, 0); const g = new THREE.BoxGeometry(.03, .3, .03); g.translate(0, .15, 0); g.rotateX(-sd * (.5 + r() * .9)); g.translate(0, .5, 0); K.push('iron', f.apply(g)); }
    } }
}
// the supernatural sites: built from the plan made in prepare
function haunts(W, K, group, night, winter) {
  const H = W.haunts, glow = night ? '#8a6cff!c' : '#9a86e8!c', green = '#7dffa0!c';
  for (const m of H.marks) { const r = rng(strSeed(m.kind) ^ W.seed), y = W.heightAt(m.x, m.z) - .04;
    if (m.kind === 'cemetery') {   // a low stone wall with a gate toward the nearest way, rows of headstones, a crypt at the back
      const f = new Frame(m.x, y, m.z, 0), w = m.w, d = m.d, hw = w / 2, hd = d / 2;
      let gate = [0, 1]; { let b = 99; for (const [gx, gz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const q = W.roadDist(m.x + gx * (hw + 1), m.z + gz * (hd + 1)); if (q < b) { b = q; gate = [gx, gz]; } } }
      const wall = (x0, z0, x1, z1, gx, gz) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / .4);
        for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; if (gx === gate[0] && gz === gate[1] && Math.abs(t - .5) < .1) continue;
          const yy = W.heightAt(m.x + x, m.z + z) - .04 - y; box(K, f, 'wallstone', x0 === x1 ? .1 : L / n + .01, .2 + r() * .05, x0 === x1 ? L / n + .01 : .1, x, yy, z); } };
      wall(-hw, -hd, hw, -hd, 0, -1); wall(-hw, hd, hw, hd, 0, 1); wall(-hw, -hd, -hw, hd, -1, 0); wall(hw, -hd, hw, hd, 1, 0);
      for (const s of [-1, 1]) { const gx = gate[0] ? gate[0] * hw : s * .2, gz = gate[1] ? gate[1] * hd : s * .2; box(K, f, 'wallstone', .14, .34, .14, gx, W.heightAt(m.x + gx, m.z + gz) - .04 - y, gz); }
      // the crypt on the side away from the gate, door facing in
      const cx = -gate[0] * (hw - .55), cz = -gate[1] * (hd - .5), cf = f.sub(cx, W.heightAt(m.x + cx, m.z + cz) - .04 - y, cz, Math.atan2(gate[0], gate[1]));
      box(K, cf, 'limestone', .62, .42, .5, 0, 0, 0); gable(K, cf, winter ? 'roof_snow' : 'roof_slate', .62, .5, .42, .9, .04, 'limestone');
      for (const sx of [-1, 1]) cyl(K, cf, 'limestone', .04, .04, .4, sx * .18, 0, .29, 6); box(K, cf, '#0c0a0e', .16, .26, .02, 0, 0, .255); box(K, cf, 'limestone', .5, .05, .1, 0, .4, .28);
      box(K, cf, green, .04, .05, .02, 0, .3, .27);   // a faint light behind the grille
      // headstones in rows (slabs, crosses, a few leaning), a dead tree in a corner
      for (let gz = -hd + .45; gz < hd - .3; gz += .36) for (let gx = -hw + .35; gx < hw - .3; gx += .3) { if (Math.hypot(gx - cx, gz - cz) < .62 || r() < .18) continue;
        const x = gx + (r() - .5) * .06, z = gz + (r() - .5) * .05, yy = W.heightAt(m.x + x, m.z + z) - .03 - y, hf = f.sub(x, yy, z, (r() - .5) * .25 + (r() < .12 ? .5 : 0)), k = r() < .7 ? 'limestone' : 'towerstone';
        if (r() < .25) { box(K, hf, k, .035, .22, .035, 0, 0, 0); box(K, hf, k, .14, .035, .035, 0, .13, 0); } else { box(K, hf, k, .12, .14 + r() * .06, .04, 0, 0, 0); cyl(K, hf.sub(0, .14, 0, 0), k, .06, .06, .04, 0, 0, 0, 8); }
        if (r() < .3) box(K, hf, '#4a5a34', .1, .015, .16, 0, 0, .1); }
      { const tx = gate[0] ? -cx * .1 + hw * .7 : hw - .3, tz = gate[1] ? hd * .7 * -gate[1] * -1 : hd - .3, tf = f.sub(tx, W.heightAt(m.x + tx, m.z + tz) - .04 - y, tz, r() * 6);
        cyl(K, tf, 'bark', .06, .035, .7, 0, 0, 0, 5); for (let i = 0; i < 4; i++) { const g = new THREE.CylinderGeometry(.012, .025, .4, 4); g.translate(0, .2, 0); g.rotateZ(.7 + r() * .4); g.rotateY(i * 1.6 + r()); g.translate(0, .45 + i * .06, 0); K.push('bark', tf.apply(g)); } }
    }
    else if (m.kind === 'manor') {   // a derelict manor on its hill: a tall main block, one wing roofless, a tower, a broken fence
      const f = new Frame(m.x, y - .06, m.z, (r() - .5) * .3);
      box(K, f, 'greybrick#9a9088', 1.3, .78, .7, 0, 0, 0); gable(K, f, 'roof_slate#7a7088', 1.3, .7, .78, 1.3, .06, 'greybrick#9a9088');
      for (const sx of [-1, 1]) box(K, f, 'greybrick#9a9088', .1, .3, .1, sx * .45, 1.1, 0);   // chimneys
      box(K, f, 'greybrick#8a8078', .7, .5, .6, .95, 0, .1);   // the east wing: walls standing, the roof fallen in
      for (let i = 0; i < 5; i++) box(K, f, 'beam', .04, .04, .66, .65 + i * .14, .5 + (i % 2) * .04, .1, (r() - .5) * .3);
      box(K, f, 'roof_slate#7a7088', .3, .04, .5, 1.05, .44, .1, .4);
      cyl(K, f, 'greybrick#9a9088', .2, .2, 1.25, -.75, 0, .25, 8); spire(K, f, 'roof_slate#6a6078', .26, .55, -.75, 1.25, .25, 8);
      box(K, f, '#1a1418', .12, .2, .02, 0, 0, .36); box(K, f, 'wood', .3, .04, .2, 0, 0, .46);   // door and step
      for (let s = 0; s < 2; s++) for (let i = 0; i < 5; i++) { const x = -.52 + i * .26, lit = s === 1 && i === 3; box(K, f, lit ? '#c8a050!e' : r() < .4 ? '#2a2a30' : '#121014', .1, .14, .02, x, .14 + s * .32, .36); if (!lit && r() < .3) box(K, f, 'board', .11, .03, .025, x, .2 + s * .32, .37, 0); }
      box(K, f, '#8a6cff!c', .07, .08, .02, -.75, .85, .45);   // the tower's window: a cold light
      for (let i = 0; i < 11; i++) { if (r() < .3) continue; const a = -1.4 + i * .28, x = Math.sin(a) * 1.55, z = .95 + Math.cos(a) * .25 - .25; box(K, f, 'iron', .02, .2 + r() * .06, .02, x, 0, z, 0); if (i % 3 === 0) box(K, f, 'iron', .3, .015, .015, x + .14, .16, z); }
      for (const [tx, tz] of [[-1.1, -.55], [1.4, -.5]]) { const tf = f.sub(tx, 0, tz, r() * 6); cyl(K, tf, 'bark', .06, .03, .8, 0, 0, 0, 5); for (let i = 0; i < 4; i++) { const g = new THREE.CylinderGeometry(.01, .022, .38, 4); g.translate(0, .19, 0); g.rotateZ(.8 + r() * .4); g.rotateY(i * 1.7); g.translate(0, .5 + i * .07, 0); K.push('bark', tf.apply(g)); } }
    }
    else {   // the stone circle: tall weathered stones, two trilithons, an altar; a faint violet glow on the ground inside
      const f = new Frame(m.x, y - .04, m.z, r() * 6), n = 11, rr = 1.0;
      for (let i = 0; i < n; i++) { const a = i / n * 6.28, h = .45 + r() * .2, x = Math.cos(a) * rr, z = Math.sin(a) * rr; if (i === 7) { box(K, f, 'towerstone', .5, .1, .17, x * 1.2, 0, z * 1.2, -a + .4); continue; }   // one fallen
        box(K, f, 'towerstone', .17, h, .11, x, 0, z, -a + Math.PI / 2); box(K, f, glow, .06, .1, .012, x * .94, h * .45, z * .94, -a + Math.PI / 2);
        if (i % 5 === 0) box(K, f, 'towerstone', .5, .08, .12, Math.cos(a + .28) * rr, h, Math.sin(a + .28) * rr, -a - .28 + Math.PI / 2); }
      box(K, f, 'towerstone', .4, .14, .24, 0, 0, 0);
      const g = new THREE.RingGeometry(.55, .62, 28); g.rotateX(-Math.PI / 2); g.translate(0, .03, 0); K.push(glow, f.apply(g));
      const c = new THREE.CircleGeometry(.12, 12); c.rotateX(-Math.PI / 2); c.translate(0, .15, 0); K.push(glow, f.apply(c));
    }
  }
  // the bog's mist: soft translucent sheets low over the marsh, drifting slowly
  if (!H.mist.length) return null;
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 2, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(cv), sheets = [];
  const mm = (o) => new THREE.MeshBasicMaterial({ map: tex, color: night ? 0x9ab8b0 : 0xe4ece8, transparent: true, opacity: o, depthWrite: false, fog: true });
  for (const [x, z, q] of H.mist) for (let l = 0; l < (q > .55 ? 2 : 1); l++) { const s = 2.6 + q * 2 + l, m = new THREE.Mesh(new THREE.PlaneGeometry(s * 1.5, s), mm(.01));
    m.rotation.x = -Math.PI / 2; m.rotation.z = q * 6; m.position.set(x, Math.max(W.heightAt(x, z), 0) + .18 + l * .22 + q * .1, z); m.renderOrder = 2; group.add(m); sheets.push([m, x, z, q, l]); }
  return (t) => { for (const [m, x, z, q, l] of sheets) { m.position.x = x + Math.sin(t * .07 + q * 9) * .6; m.position.z = z + Math.cos(t * .05 + q * 7 + l) * .4; m.material.opacity = ((night ? .14 : .16) - l * .06) * (.7 + .3 * Math.sin(t * .3 + q * 11)); } };
}
