// Trees for the overworld's woods: low-poly 3D trees wearing the town's pixel leaf and bark textures, by wood kind and
// season, instanced in chunks. They stand on the warped look map, so a wood's edge is the same curve its floor has.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LOOKS, LID, C, S } from './worldmap.js';
import { hash2, vnoise, rng } from './noise.js';
import { mat } from './mats.js';

// ---- geometry pieces (each returns a geometry; the caller tags its material slot)
function scaleUV(g, su, sv) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); return g; }
export function clump(r, x, y, z, seed, squash = .85, detail = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i); const n = 1 + (hash2(Math.round(vx * 50), Math.round(vy * 50) + Math.round(vz * 50) * 7, seed) - .5) * .28;
    p.setXYZ(i, vx * n + x, vy * n * squash + y, vz * n + z); }
  g.computeVertexNormals(); return scaleUV(g, 2 * Math.PI * r * .75, Math.PI * r * .75);
}
export function trunk(r0, r1, h, x = 0, z = 0, segs = 6, tilt = 0) {
  const g = new THREE.CylinderGeometry(r1, r0, h, segs, 1, true); g.translate(0, h / 2, 0); if (tilt) g.rotateZ(tilt); g.translate(x, 0, z);
  return scaleUV(g, 2 * Math.PI * r0 * 1.5, h * 1.2);
}
function cone(r, h, y, segs, seed) {
  const g = new THREE.ConeGeometry(r, h, segs, 2, false); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const vy = p.getY(i); if (vy < -h / 2 + .01) { const a = Math.atan2(p.getZ(i), p.getX(i)); const k = 1 + (Math.round(a / (Math.PI * 2 / segs)) % 2 ? .1 : -.04) + (hash2(i, seed, 3) - .5) * .08; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, vy - (k > 1 ? .04 : 0)); } }
  g.translate(0, y + h / 2, 0); g.computeVertexNormals(); return scaleUV(g, 2 * Math.PI * r * .9, h * .9);
}
// merge parts, each [geometry, slot]; returns geometry with groups by slot
function merge(parts) {
  const gs = parts.map(([g]) => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k); return n; });
  const m = mergeGeometries(gs, true); m.groups.forEach((gr, i) => (gr.materialIndex = parts[i][1])); return m;
}
// ---- the kinds (slots: 0 bark, 1 leaves, 2 accent/snow)
function broadleaf(seed, winter) {
  const r = rng(seed), h = .55 + r() * .25, parts = [[trunk(.07, .045, h + .25), 0]];
  if (winter) { for (let k = 0; k < 4; k++) { const a = k * 1.6 + r(); const b = trunk(.035, .015, .55, 0, 0, 4, .7); b.rotateY(a); b.translate(0, h - .05, 0); parts.push([b, 0]); } parts.push([clump(.2, 0, h + .45, 0, seed, .5, 0), 2]); return merge(parts); }
  const n = 3 + Math.floor(r() * 3);
  parts.push([clump(.48 + r() * .1, 0, h + .38, 0, seed), 1]);
  for (let k = 0; k < n; k++) { const a = k / n * 6.28 + r(), d = .22 + r() * .12; parts.push([clump(.28 + r() * .12, Math.cos(a) * d, h + .18 + r() * .4, Math.sin(a) * d, seed + k + 1), 1]); }
  return merge(parts);
}
function conifer(seed, winter, small = 1) {
  const r = rng(seed), t = (1 + r() * .35) * small, parts = [[trunk(.05 * small, .035 * small, .35 * t), 0]];
  const tiers = 5;
  for (let k = 0; k < tiers; k++) { const f = k / (tiers - 1), rr = (.42 - f * .3) * t, hh = (.42 - f * .1) * t, y = (.18 + f * .82) * t;
    parts.push([cone(rr, hh, y, 9, seed + k), 1]); if (winter && k % 2 === 0) parts.push([cone(rr * .8, hh * .4, y + hh * .55, 9, seed + k + 9), 2]); }
  return merge(parts);
}
function deadtree(seed) {
  const r = rng(seed), h = .7 + r() * .3, parts = [[trunk(.07, .035, h), 0]];
  for (let k = 0; k < 4; k++) { const b = trunk(.03, .012, .4 + r() * .2, 0, 0, 4, .6 + r() * .4); b.rotateY(k * 1.7 + r()); b.translate(0, h * (.5 + r() * .45), 0); parts.push([b, 0]); }
  return merge(parts);
}
function jungletree(seed) {
  const r = rng(seed), h = .9 + r() * .5, parts = [[trunk(.06, .04, h + .2, 0, 0, 6, (r() - .5) * .15), 0]];
  for (let k = 0; k < 3; k++) { const a = k * 2.1 + r(); parts.push([clump(.36 + r() * .1, Math.cos(a) * .25, h + .15 + r() * .12, Math.sin(a) * .25, seed + k, .55), 1]); }
  return merge(parts);
}
function bamboo(seed) {
  const r = rng(seed), parts = [];
  for (let k = 0; k < 7; k++) { const a = r() * 6.28, d = r() * .22, h = .9 + r() * .6; parts.push([trunk(.022, .018, h, Math.cos(a) * d, Math.sin(a) * d, 5, (r() - .5) * .12), 2]);
    parts.push([clump(.13 + r() * .06, Math.cos(a) * d, h, Math.sin(a) * d, seed + k, .5, 0), 1]); }
  return merge(parts);
}
export function bush(seed, size = 1) {
  const r = rng(seed), parts = [];
  for (let k = 0; k < 3; k++) { const a = k * 2.1 + r(); parts.push([clump((.16 + r() * .08) * size, Math.cos(a) * .12 * size, (.1 + r() * .06) * size, Math.sin(a) * .12 * size, seed + k, .8, 0), 1]); }
  return merge(parts);
}
export function fruittree(seed) {
  const r = rng(seed), parts = [[trunk(.045, .035, .35), 0], [clump(.3 + r() * .05, 0, .5, 0, seed, .8), 1]];
  return merge(parts);
}

const SEASON = ['spring', 'summer', 'autumn', 'winter'];
export function treeMats(kind, season) {
  const s = SEASON[season];
  const leaves = s === 'autumn' ? 'leaves_autumn' : 'leaves';
  const bark = mat('bark');
  const snow = mat('leaves_snow', { color: 0xffffff });
  const tint = { spring: 0xc8f0a8, summer: 0xffffff, autumn: 0xffffff, winter: 0xffffff }[s];
  switch (kind) {
    case 'broadleaf': return [bark, mat(leaves, { color: tint }), snow];
    case 'autumn': return [mat('bark', { color: 0xe8e0d8 }), mat(s === 'winter' ? 'leaves' : 'leaves_autumn', { color: s === 'spring' ? 0xfff0c0 : 0xffffff }), snow];
    case 'conifer': return [bark, mat('leaves', { color: 0xb4d4b0 }), snow];
    case 'jungle': return [bark, mat('leaves', { color: 0xa8e090 }), snow];
    case 'bamboo': return [bark, mat('leaves', { color: 0xc8f090 }), mat('leaves', { color: 0x9ccf70 })];
    case 'dead': return [mat('bark', { color: 0x9a9088 }), bark, snow];
    case 'fruit': return [bark, mat(leaves, { color: s === 'spring' ? 0xffe0f0 : tint }), snow];
    case 'bush': return [bark, mat(leaves, { color: s === 'autumn' ? 0xffffff : 0xd8ecc0 }), snow];
  }
}

// instanced in chunks of CH units for frustum culling
export class Forest {
  constructor(CH = 48) { this.CH = CH; this.bins = new Map(); this.group = new THREE.Group(); }
  add(key, geoFn, mats, x, y, z, rot, sc, tint = 1) {
    const ck = key + '|' + Math.floor(x / this.CH) + ',' + Math.floor(z / this.CH);
    let b = this.bins.get(ck); if (!b) this.bins.set(ck, (b = { key, geoFn, mats, items: [] }));
    b.items.push([x, y, z, rot, sc, tint]);
  }
  finish() {
    const geos = new Map(), M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), V = new THREE.Vector3(), Sc = new THREE.Vector3(), col = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    for (const b of this.bins.values()) {
      if (!geos.has(b.key)) geos.set(b.key, b.geoFn());
      const im = new THREE.InstancedMesh(geos.get(b.key), b.mats, b.items.length);
      b.items.forEach(([x, y, z, rot, sc, t], i) => { Qn.setFromAxisAngle(up, rot); M.compose(V.set(x, y, z), Qn, Sc.set(sc, sc, sc)); im.setMatrixAt(i, M); im.setColorAt(i, col.setScalar(t)); });
      im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); this.group.add(im);
    }
    return this.group;
  }
}

export async function build(W, o) {
  const F = new Forest(), season = o.season, winter = season === 3;
  const VAR = 4;
  const geo = {
    broadleaf: (v) => () => broadleaf(1000 + v, winter), autumn: (v) => () => broadleaf(2000 + v, winter), conifer: (v) => () => conifer(3000 + v, winter),
    jungle: (v) => () => jungletree(4000 + v), bamboo: (v) => () => bamboo(5000 + v), dead: (v) => () => deadtree(6000 + v),
  };
  const kindOf = { forest: 'broadleaf', autumn_forest: 'autumn', conifer_forest: 'conifer', jungle: 'jungle', bamboo: 'bamboo', dead_forest: 'dead' };
  const spacing = { broadleaf: .95, autumn: .95, conifer: .8, jungle: 1.0, bamboo: .9, dead: 1.6 };
  const clear = (x, z, kind) => {
    if (W.isWater(x, z) || W.isWater(x + .5, z) || W.isWater(x - .5, z) || W.isWater(x, z + .5) || W.isWater(x, z - .5)) return false;
    if (W.urb?.[Math.floor(z) * W.UW + Math.floor(x)] || W.roadDist(x, z) < .75 || W.riverDist(x, z) < .45 || W.isTaken(x, z, .3) || W.caves.some((c) => Math.hypot(c.x - x, (c.z - .8) - z) < 2.1)) return false;
    const ux = Math.floor(x), uz = Math.floor(z);
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (W.own[(uz + dz) * W.UW + ux + dx] >= 0) return false;
    return true;
  };
  let n = 0;
  const TURN = { gold: [mat('bark'), mat('leaves_gold'), mat('leaves_snow')], green: treeMats('broadleaf', 1) };
  for (const kind of Object.keys(spacing)) {
    const sp = spacing[kind], mats = treeMats(kind, season);
    for (let gz = 0; gz < W.UH / sp; gz++) for (let gx = 0; gx < W.UW / sp; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 11) - .5) * .9) * sp, z = (gz + .5 + (hash2(gx, gz, 12) - .5) * .9) * sp;
      const L = W.lookName(x, z); if (kindOf[L] !== kind) continue;
      // thin toward the wood's edge: count the same look a little way round
      let same = 0; for (const [ox, oz] of [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) if (W.lookName(x + ox, z + oz) === L) same++;
      if (same < 4 && hash2(gx, gz, 13) > .35 + same * .15) continue;
      if (!clear(x, z, kind)) continue;
      const v = Math.floor(hash2(gx, gz, 14) * VAR), sc = .85 + hash2(gx, gz, 15) * .4, t = .86 + hash2(gx, gz, 16) * .22;
      // autumn woods turn unevenly: most trees red-orange, some golden, some still green
      let mk = kind + v, ms = mats;
      if (season === 2 && (kind === 'broadleaf' || kind === 'autumn')) { const q = vnoise(x * .35, z * .35, 18) * .6 + hash2(gx, gz, 19) * .4;
        if (q < .32) { mk += 'g'; ms = TURN.gold; } else if (q < .38) { mk += 'G'; ms = TURN.green; } }
      F.add(mk, geo[kind](v), ms, x, W.heightAt(x, z) - .03, z, hash2(gx, gz, 17) * 6.28, sc, t); n++;
    }
  }
  // pines on the mountains' lower slopes and the hills, thinning with height
  { const mats = treeMats('conifer', season);
    for (let gz = 0; gz < W.UH / 1.1; gz++) for (let gx = 0; gx < W.UW / 1.1; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 21) - .5) * .9) * 1.1, z = (gz + .5 + (hash2(gx, gz, 22) - .5) * .9) * 1.1, L = W.lookName(x, z);
      if (L !== 'mountains' && L !== 'hills') continue;
      const h = W.heightAt(x, z), sl = Math.abs(W.heightAt(x + .3, z) - W.heightAt(x - .3, z)) + Math.abs(W.heightAt(x, z + .3) - W.heightAt(x, z - .3));
      const want = L === 'mountains' ? (h < 3 ? .5 : h < 4.5 ? .2 : 0) * vnoise(x * .15, z * .15, 31) * 2 : vnoise(x * .2, z * .2, 32) > .62 ? .45 : .03;
      if (sl > .55 || hash2(gx, gz, 23) > want || !clear(x, z)) continue;
      const v = Math.floor(hash2(gx, gz, 24) * VAR);
      F.add('pine' + v, () => conifer(7000 + v, winter, .75), mats, x, h - .03, z, hash2(gx, gz, 25) * 6.28, .8 + hash2(gx, gz, 26) * .35, .85 + hash2(gx, gz, 27) * .2); n++;
    } }
  // lone trees and bushes on open grass and meadow
  { const tm = treeMats('broadleaf', season), bm = treeMats('bush', season);
    for (let gz = 0; gz < W.UH / 2.2; gz++) for (let gx = 0; gx < W.UW / 2.2; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 41) - .5) * .9) * 2.2, z = (gz + .5 + (hash2(gx, gz, 42) - .5) * .9) * 2.2, L = W.lookName(x, z);
      if (L !== 'grass' && L !== 'plains' && L !== 'hills') continue;
      const p = hash2(gx, gz, 43), groves = vnoise(x * .12, z * .12, 44);
      if (p > (groves > .62 ? .85 : groves > .5 ? .25 : .07) || !clear(x, z)) continue;
      const v = Math.floor(hash2(gx, gz, 45) * VAR), isBush = hash2(gx, gz, 46) < .45;
      if (isBush) F.add('bush' + v, () => bush(8000 + v), bm, x, W.heightAt(x, z) - .02, z, p * 40, .9 + p, .9 + hash2(gx, gz, 47) * .2);
      else F.add('broadleaf' + v, geo.broadleaf(v), tm, x, W.heightAt(x, z) - .03, z, p * 40, .8 + hash2(gx, gz, 48) * .3, .9 + hash2(gx, gz, 49) * .2);
      n++;
    } }
  console.log('trees', n);
  return { group: F.finish() };
}
