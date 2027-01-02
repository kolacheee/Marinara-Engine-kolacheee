// Trees for the overworld's woods: low-poly 3D trees wearing the town's pixel leaf and bark textures, by wood kind and
// season, instanced in chunks. They stand on the warped look map, so a wood's edge is the same curve its floor has.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LOOKS, LID, C, S } from './worldmap.js';
import { hash2, vnoise, rng } from './noise.js';
import { mat } from './mats.js';
import { woodLook } from './terrain.js';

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
  if (winter) { for (let k = 0; k < 4; k++) { const a = k * 1.6 + r(); const b = trunk(.035, .015, .55, 0, 0, 4, .7); b.rotateY(a); b.translate(0, h - .05, 0); parts.push([b, 0]); } parts.push([clump(.13, 0, h + .42, 0, seed, .35, 0), 2]); return merge(parts); }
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
  for (let k = 0; k < 9; k++) { const a = r() * 6.28, d = r() * .26, h = 1.1 + r() * .75, lean = (r() - .5) * .16; parts.push([trunk(.02, .016, h, Math.cos(a) * d, Math.sin(a) * d, 5, lean), 2]);   // tall pale culms, feathery leaf sprays up the top third
    for (const [f, sz] of [[1, .1], [.82, .085], [.66, .07]]) parts.push([clump(sz + r() * .03, Math.cos(a) * d + lean * h * f * .5 + (r() - .5) * .08, h * f, Math.sin(a) * d + (r() - .5) * .08, seed + k * 3 + f * 10, .45, 0), 1]); }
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
  const lying = s === 'winter' ? mat(null, { color: 0xe2e9ec }) : snow;   // snow lying on bare boughs and over bushes: white, not the snowy-pine texture
  const tint = { spring: 0xc8f0a8, summer: 0xffffff, autumn: 0xffffff, winter: 0xffffff }[s];
  switch (kind) {
    case 'broadleaf': return [bark, mat(leaves, { color: tint }), lying];
    case 'autumn': return [mat('bark', { color: 0xe8e0d8 }), mat(s === 'winter' ? 'leaves' : 'leaves_autumn', { color: s === 'spring' ? 0xfff0c0 : 0xffffff }), lying];
    case 'conifer': return [bark, mat('leaves', { color: 0xb4d4b0 }), snow];
    case 'jungle': return [bark, mat('leaves', { color: 0xa8e090 }), snow];
    case 'bamboo': return [bark, mat('leaves', { color: s === 'winter' ? 0xc8d8b0 : 0xe4ffb0 }), mat(null, { color: 0xa8c862 })];   // yellow-green culms, bright leaves
    case 'dead': return [mat('bark', { color: 0x9a9088 }), bark, lying];
    case 'fruit': return [bark, s === 'winter' ? lying : mat(leaves, { color: s === 'spring' ? 0xffe0f0 : tint }), lying];
    case 'bush': return [bark, s === 'winter' ? lying : mat(leaves, { color: s === 'autumn' ? 0xffffff : 0xd8ecc0 }), lying];
  }
}

// the wind the woods lean in (weather.js sets it from the weather where the view is): x time in seconds, y strength 0-1,
// zw the way it blows. Only the instanced woods bend; the higher a part of a tree, the further it swings.
export const TREE_WIND = { uTreeWind: { value: new THREE.Vector4(0, 0, .8, .6) } };
const swaying = new WeakSet();
function sway(m) {
  if (!m || swaying.has(m)) return; swaying.add(m);
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    before?.call(m, sh, r);
    sh.uniforms.uTreeWind = TREE_WIND.uTreeWind;
    sh.vertexShader = 'uniform vec4 uTreeWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
      {
        vec2 ph = instanceMatrix[3].xz; float hh = max(transformed.y, 0.);
        float gust = .7 + .3 * sin(uTreeWind.x * 2.3 + ph.x * .9 + ph.y * .6);
        float bend = uTreeWind.y * .07 * hh * hh * gust + uTreeWind.y * .02 * hh * sin(uTreeWind.x * 6. + ph.x * 3.1 + ph.y * 2.3);
        mat3 m3 = mat3(instanceMatrix); float s2 = max(dot(m3[0], m3[0]), 1e-4);
        transformed += transpose(m3) * vec3(uTreeWind.z, 0., uTreeWind.w) * bend / s2;
      }
#endif`);
  };
  m.customProgramCacheKey = () => 'treesway';
  m.needsUpdate = true;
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
      for (const m of [b.mats].flat()) sway(m);
      b.items.forEach(([x, y, z, rot, sc, t], i) => { Qn.setFromAxisAngle(up, rot); M.compose(V.set(x, y, z), Qn, Sc.set(sc, sc, sc)); im.setMatrixAt(i, M); im.setColorAt(i, col.setScalar(t)); });
      im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); this.group.add(im);
    }
    return this.group;
  }
}

export async function build(W, o) {
  const F = new Forest(), season = o.season, winter = season === 3;
  const HAUNT = W.data?.variant === 'haunted' ? (W.data.family === 'modern' ? .3 : .5) : 0;   // the share of the woods standing dead
  const VAR = 6;
  // modern maps: houses are small, so trees are too (and stand closer)
  const fam = W.data?.family, TS = fam === 'modern' || fam === 'scifi' ? .58 : 1, SP = (fam === 'modern' || fam === 'scifi' ? .7 : 1) * (W.low ? 1.35 : 1);   // the low detail tier: about half the trees
  woodLook(W); const lookOf = W.woodLookName || W.lookName;   // the woods' warped edge, the one the forest floor wears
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
  const KM = Object.fromEntries(Object.keys(spacing).map((k) => [k, treeMats(k, season)]));
  const MIX = { conifer: treeMats('conifer', season), broadleaf: treeMats('broadleaf', season), bush: treeMats('bush', season) };
  // a stand's age: big old trees in patches, younger thinner ones between; the canopy's tone drifts with it
  const stand = (x, z) => vnoise(x * .22, z * .22, 51) * .7 + vnoise(x * .7, z * .7, 52) * .3;
  const place = (kind, x, z, h1, h2, h3, edge) => {
    const st = stand(x, z), v = Math.floor(h1 * VAR);
    let sc = (.62 + st * .55 + h2 * .3) * (edge ? .8 : 1) * TS, t = (.8 + st * .16 + h3 * .16);
    let mk = kind + v, ms = KM[kind], gf = geo[kind](v);
    // woods are mixed: a few conifers among the broadleaves (more on higher ground), birch-light ones, bushes at the margins
    const leafy = kind === 'broadleaf' || kind === 'autumn' || (kind === 'conifer' && vnoise(x * .16, z * .16, 54) + h2 * .25 > .82);
    if (HAUNT && leafy && !(edge && h3 < .3) && vnoise(x * .25, z * .25, 57) * .7 + h3 * .3 < HAUNT + .1) { mk = 'dead' + v; ms = KM.dead; gf = geo.dead(v); sc *= 1.1; }   // the haunted woods: dead stands among the living
    else if ((kind === 'broadleaf' || kind === 'autumn') && vnoise(x * .16, z * .16, 53) + h2 * .25 > .78) { mk = 'conifer' + v; ms = MIX.conifer; gf = geo.conifer(v); sc *= .95; }
    else if (kind === 'conifer' && vnoise(x * .16, z * .16, 54) + h2 * .25 > .82) { mk = 'broadleaf' + v; ms = MIX.broadleaf; gf = geo.broadleaf(v); }
    else if (edge && kind !== 'bamboo' && kind !== 'dead' && h3 < .3) { mk = 'bush' + (v % 4); ms = MIX.bush; gf = () => bush(8000 + (v % 4)); sc = (1 + h2) * TS; }
    else if (HAUNT && (kind === 'broadleaf' || kind === 'autumn') && season !== 3) { mk = 'autumn' + v + 'h'; ms = KM.autumn; gf = geo.autumn(v); }   // and what lives is turning, whatever the month
    else if (season === 2 && (kind === 'broadleaf' || kind === 'autumn')) { const q = vnoise(x * .35, z * .35, 18) * .6 + h3 * .4;   // autumn woods turn unevenly
      if (q < .32) { mk += 'g'; ms = TURN.gold; } else if (q < .38) { mk += 'G'; ms = TURN.green; } }
    F.add(mk, gf, ms, x, W.heightAt(x, z) - .03, z, h1 * 40 + h2 * 6.28, sc, t); n++;
  };
  for (const kind of Object.keys(spacing)) {
    const sp = spacing[kind] * SP;
    for (let gz = 0; gz < W.UH / sp; gz++) for (let gx = 0; gx < W.UW / sp; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 11) - .5) * .95) * sp, z = (gz + .5 + (hash2(gx, gz, 12) - .5) * .95) * sp;
      const L = lookOf(x, z); if (kindOf[L] !== kind) continue;
      // thin toward the wood's edge: count the same look a little way round; small clearings inside
      let same = 0; for (const [ox, oz] of [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2], [.9, .9], [-.9, -.9], [.9, -.9], [-.9, .9]]) if (lookOf(x + ox, z + oz) === L) same++;
      if (same < 8 && hash2(gx, gz, 13) > .25 + same * .08) continue;
      if (vnoise(x * .3, z * .3, 55) < .14 && hash2(gx, gz, 20) < .8) continue;
      if (!clear(x, z, kind)) continue;
      place(kind, x, z, hash2(gx, gz, 14), hash2(gx, gz, 15), hash2(gx, gz, 16), same < 6);
    }
  }
  // outliers: lone trees and little clumps strewn a few metres out from each wood's edge
  { const sp = 1.1 * SP, open = new Set(['grass', 'plains', 'hills', 'scrub', 'marsh', 'snow', 'wasteland', 'desert']);
    for (let gz = 0; gz < W.UH / sp; gz++) for (let gx = 0; gx < W.UW / sp; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 61) - .5) * .9) * sp, z = (gz + .5 + (hash2(gx, gz, 62) - .5) * .9) * sp;
      if (!open.has(lookOf(x, z))) continue;
      let kind = null, near = 0;
      for (let k = 0; k < 8 && !kind; k++) for (const r of [1.4, 2.8, 4.2]) { const a = k * .785 + hash2(gx, gz, 63); const L2 = lookOf(x + Math.cos(a) * r, z + Math.sin(a) * r);
        if (kindOf[L2]) { kind = kindOf[L2]; near = r; break; } }
      if (!kind || hash2(gx, gz, 64) > (near < 2 ? .4 : near < 3 ? .2 : .08) * (.6 + vnoise(x * .4, z * .4, 65) * .8) || !clear(x, z, kind)) continue;
      place(kind, x, z, hash2(gx, gz, 66), hash2(gx, gz, 67), hash2(gx, gz, 68), true);
    } }
  // pines up the mountains' lower slopes and on the hills, to a ragged treeline where they shrink and thin out
  { const mats = treeMats('conifer', season);
    for (let gz = 0; gz < W.UH / .95; gz++) for (let gx = 0; gx < W.UW / .95; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 21) - .5) * .9) * .95, z = (gz + .5 + (hash2(gx, gz, 22) - .5) * .95) * .95, L = W.lookName(x, z);
      if (L !== 'mountains' && L !== 'hills') continue;
      const h = W.heightAt(x, z), sl = Math.abs(W.heightAt(x + .3, z) - W.heightAt(x - .3, z)) + Math.abs(W.heightAt(x, z + .3) - W.heightAt(x, z - .3));
      const tl = 3.4 + vnoise(x * .18, z * .18, 33) * 2.2 + (vnoise(x * .7, z * .7, 34) - .5) * .8, cl = vnoise(x * .3, z * .3, 31);
      const want = L === 'mountains' ? (h < tl - 1.2 ? .55 : h < tl ? .3 : h < tl + .5 ? .08 : 0) * (cl > .45 ? 1.4 : .35) : vnoise(x * .2, z * .2, 32) > .62 ? .45 : .03;
      if (sl > (L === 'mountains' ? .75 : .55) || hash2(gx, gz, 23) > want || !clear(x, z)) continue;
      const v = Math.floor(hash2(gx, gz, 24) * VAR), shrink = L === 'mountains' ? Math.max(.55, Math.min(1, 1 - (h - (tl - 1.2)) * .25)) : 1;
      F.add('pine' + v, () => conifer(7000 + v, winter, .75), mats, x, h - .03, z, hash2(gx, gz, 25) * 6.28, (.7 + hash2(gx, gz, 26) * .5) * shrink * TS, .82 + hash2(gx, gz, 27) * .24); n++;
    } }
  // lone trees and bushes on open grass and meadow
  { const tm = treeMats('broadleaf', season), bm = treeMats('bush', season);
    for (let gz = 0; gz < W.UH / 2.2; gz++) for (let gx = 0; gx < W.UW / 2.2; gx++) {
      const x = (gx + .5 + (hash2(gx, gz, 41) - .5) * .9) * 2.2, z = (gz + .5 + (hash2(gx, gz, 42) - .5) * .9) * 2.2, L = W.lookName(x, z);
      if (L !== 'grass' && L !== 'plains' && L !== 'hills') continue;
      const p = hash2(gx, gz, 43), groves = vnoise(x * .12, z * .12, 44);
      if (p > (groves > .62 ? .85 : groves > .5 ? .25 : .07) || !clear(x, z)) continue;
      const v = Math.floor(hash2(gx, gz, 45) * VAR), isBush = hash2(gx, gz, 46) < .45;
      if (isBush) F.add('bush' + (v % 4), () => bush(8000 + (v % 4)), bm, x, W.heightAt(x, z) - .02, z, p * 40, (.9 + p) * TS, .9 + hash2(gx, gz, 47) * .2);
      else if (HAUNT && hash2(gx, gz, 50) < HAUNT + .25) F.add('dead' + v, geo.dead(v), KM.dead, x, W.heightAt(x, z) - .03, z, p * 40, (.8 + hash2(gx, gz, 48) * .5) * TS, .9 + hash2(gx, gz, 49) * .2);   // a lone dead tree on the moor
      else F.add(HAUNT ? 'autumn' + v : 'broadleaf' + v, HAUNT ? geo.autumn(v) : geo.broadleaf(v), HAUNT ? KM.autumn : tm, x, W.heightAt(x, z) - .03, z, p * 40, (.7 + hash2(gx, gz, 48) * .5) * TS, .9 + hash2(gx, gz, 49) * .2);
      n++;
    } }
  console.log('trees', n);
  return { group: F.finish() };
}
