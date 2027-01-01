// Building kit for the overworld: pieces (walls, gable roofs, towers, spires, beams, windows) laid into buckets by
// material, merged per settlement. All sizes in world units; pixel textures at TD texels per unit.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat } from './mats.js';

export const TD = 24; // texels per world unit on buildings
const TSIZE = { modern_facade_brick: [24.96, 12.48], modern_facade_office: [49.92, 24.96], modern_facade_concrete: [49.92, 24.96], modern_roof_flat: [64, 64], modern_lawn: [64, 64], modern_asphalt: [64, 64], modern_parking: [64, 64], modern_car_paint: [16, 16], modern_shopfront: [64, 16], cyber_facade_mega: [64, 64], cyber_facade_stack: [64, 32], cyber_roof_tech: [64, 64], cyber_asphalt_wet: [64, 64], roof_terra: [48, 40], roof_brown: [48, 40], roof_slate: [64, 64], roof_thatch: [64, 64], roof_snow: [48, 40], roof_etile: [32, 32], roof_etile_green: [32, 32], roof_etile_dark: [32, 32], greybrick: [32, 32], corr_rust: [32, 32], corr_grey: [32, 32], corr_blue: [32, 32], concrete: [64, 64], concrete_dark: [64, 64], plaster_cream: [128, 128], plaster_ochre: [128, 128],
  plaster_rose: [128, 128], plaster_white: [128, 128], beam: [32, 32], wood: [32, 32], wood_v: [32, 32], board: [32, 32], stone_block: [32, 32], stone_big: [32, 32], ashlar: [64, 64],
  cobble: [128, 128], brick_a: [32, 32], setts: [128, 128], pave: [128, 128], clay: [16, 16], iron: [16, 16], cloth_red: [32, 32], cloth_teal: [32, 32], cloth_linen: [32, 32], bark: [32, 64], wallstone: [32, 32], towerstone: [32, 32], rubble: [32, 32], limestone: [32, 32] };
// plain colours ('#hex') and tints ('tex#hex') without a glow share one mesh per texture, the colour kept on the
// vertices: a settlement is then one draw per texture, not one per shade. Roofs stay apart (settlements.js lifts them).
const sharedBase = (key) => { const [name, hex] = key.split('#'); return hex && !key.includes('!') && !name.startsWith('roof_') ? name || '#ffffff' : null; };
const tinted = new WeakMap();
const vertexTinted = (m) => { let c = tinted.get(m); if (!c) { c = m.clone(); c.vertexColors = true; tinted.set(m, c); } return c; };
function tint(g, hex) {   // linear colour in 16 bits, so near-black shades keep their hue
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Uint16Array(n * 3), v = [c.r, c.g, c.b].map((x) => Math.round(x * 65535));
  for (let i = 0; i < a.length; i++) a[i] = v[i % 3];
  g.setAttribute('color', new THREE.BufferAttribute(a, 3, true)); return g;
}
export class Kit {
  /** low: the low detail tier (pieces.js leaves fine ornament out). */
  constructor({ low = false } = {}) { this.b = new Map(); this.low = low; }
  push(key, g) { let a = this.b.get(key); if (!a) this.b.set(key, (a = [])); const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k); if (!n.attributes.uv) n.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2)); a.push(n); }
  // material keys: 'tex' or 'tex#hex' (tinted) or '#hex' (plain colour) or with '!e' for emissive glow, '!d' for never lit
  mesh(matFor) {
    const g = new THREE.Group();
    const groups = new Map();
    for (const [key, list] of this.b) { if (!list.length) continue; const base = sharedBase(key); const k = base ?? key; let e = groups.get(k); if (!e) groups.set(k, (e = [])); e.push([base ? parseInt(key.split('#')[1], 16) : 0xffffff, list]); }
    for (const [key, parts] of groups) {
      const shades = parts.some(([hex]) => hex !== 0xffffff), list = parts.flatMap(([hex, gs]) => (shades ? gs.map((x) => tint(x, hex)) : gs)), base = matFor(key);
      const m = new THREE.Mesh(mergeGeometries(list), shades ? vertexTinted(base) : base); m.castShadow = m.receiveShadow = true; g.add(m);
    }
    return g;
  }
}
// facades with a night mask (assets/m/<name>_em.png, tools/emaps.py): lit panes glow after dark
const EMAP = new Set(['modern_facade_office', 'modern_facade_brick', 'modern_facade_concrete', 'cyber_facade_mega', 'cyber_facade_stack']);
export function matFor(key, night) {
  const [base, emis] = key.split('!'); const [name, hex] = base.split('#');
  if (emis === 'd') return mat(name || null, { color: hex ? parseInt(hex, 16) : 0xffffff });   // '!d': a dead building's facade, no lit panes at night
  if (EMAP.has(name)) { const color = hex ? parseInt(hex, 16) : 0xffffff; return night ? mat(name, { color, emissive: 0xffffff, emap: name + '_em', ei: name.startsWith('cyber') ? .85 : 1.4 }) : mat(name, { color }); }
  if (emis === 'c') return mat(null, { color: parseInt(hex, 16), emissive: parseInt(hex, 16), ei: night ? 2.4 : .3 });   // a light of its own colour
  if (emis === 'n') return mat(name, { color: 0xffffff, emissive: 0xffffff, emap: name, ei: night ? 2.4 : .8 });
  if (emis !== undefined) return mat(name || null, { color: hex ? parseInt(hex, 16) : 0xffffff, emissive: night ? 0xffc070 : 0x000000, ei: night ? 2.2 : 0 });
  return mat(name || null, { color: hex ? parseInt(hex, 16) : 0xffffff });
}
export const tsz = (key) => TSIZE[key.split('#')[0].split('!')[0]] || [32, 32];
// world-scaled UVs on a box: texels stay TD per unit on every face
function boxUV(g, w, h, d, key) {
  const [tw, th] = tsz(key), uv = g.attributes.uv, spans = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * spans[f][0] * TD / tw, uv.getY(k) * spans[f][1] * TD / th); }
}
// a transform helper: pieces are built in a local frame (x right, z toward the front, y up) then placed
export class Frame {
  constructor(x, y, z, rot, s = 1) { this.m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(s, s, s)); }
  apply(g) { g.applyMatrix4(this.m); return g; }
  // a child frame offset (x, y, z) and turned by rot inside this one
  sub(x, y, z, rot = 0) { const f = new Frame(x, y, z, rot); f.m.premultiply(this.m); return f; }
}
export function box(K, F, key, w, h, d, x, y, z, ry = 0) {
  const g = new THREE.BoxGeometry(w, h, d); boxUV(g, w, h, d, key); if (ry) g.rotateY(ry); g.translate(x, y + h / 2, z); K.push(key, F.apply(g));
}
// a gable roof over a w x d body whose eaves sit at y; ridge along x; overhang o; pitch as rise / half-depth
export function gable(K, F, key, w, d, y, pitch = .9, o = .06, wallKey = null) {
  const hw = w / 2 + o, hd = d / 2 + o, rise = (d / 2) * pitch, [tw, th] = tsz(key), slope = Math.hypot(hd, rise);
  const pos = [], uv = [];
  const quad = (a, b, c, e, ua) => { pos.push(...a, ...b, ...c, ...a, ...c, ...e); uv.push(...ua[0], ...ua[1], ...ua[2], ...ua[0], ...ua[2], ...ua[3]); };
  const U = (2 * hw) * TD / tw, V = slope * TD / th;
  quad([-hw, y, hd], [hw, y, hd], [hw, y + rise, 0], [-hw, y + rise, 0], [[0, 0], [U, 0], [U, V], [0, V]]);
  quad([hw, y, -hd], [-hw, y, -hd], [-hw, y + rise, 0], [hw, y + rise, 0], [[0, 0], [U, 0], [U, V], [0, V]]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  K.push(key, F.apply(g));
  // gable ends: triangles in the wall material
  if (wallKey) { const [ww, wh] = tsz(wallKey), p = [], u = [], r = (d / 2) * pitch, ht = d / 2;
    for (const s of [1, -1]) { const x = s * w / 2; const tri = s > 0 ? [[x, y, ht], [x, y, -ht], [x, y + r, 0]] : [[x, y, -ht], [x, y, ht], [x, y + r, 0]]; tri.forEach((v) => { p.push(...v); u.push(v[2] * TD / ww, (v[1] - y) * TD / wh); }); }
    const t = new THREE.BufferGeometry(); t.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); t.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); t.computeVertexNormals(); K.push(wallKey, F.apply(t)); }
  return rise;
}
// a hipped (pyramid-ish) roof
export function hip(K, F, key, w, d, y, rise, o = .05) {
  const hw = w / 2 + o, hd = d / 2 + o, r = Math.min(hw, hd) * .9, [tw, th] = tsz(key), top = [[-Math.max(0, hw - r), y + rise, 0], [Math.max(0, hw - r), y + rise, 0]];
  const pos = [], uv = [], A = [-hw, y, hd], B = [hw, y, hd], Cc = [hw, y, -hd], D = [-hw, y, -hd];
  const tri = (a, b, c) => { pos.push(...a, ...b, ...c); uv.push(a[0] * TD / tw, 0, b[0] * TD / tw, 0, c[0] * TD / tw, rise * 1.4 * TD / th); };
  tri(A, B, top[1]); tri(A, top[1], top[0]); tri(Cc, D, top[0]); tri(Cc, top[0], top[1]); tri(B, Cc, top[1]); tri(D, A, top[0]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); K.push(key, F.apply(g));
}
export function cyl(K, F, key, r0, r1, h, x, y, z, segs = 8) {
  const g = new THREE.CylinderGeometry(r1, r0, h, segs); const [tw, th] = tsz(key), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 * Math.PI * r0 * TD / tw, uv.getY(i) * h * TD / th);
  g.translate(x, y + h / 2, z); K.push(key, F.apply(g));
}
export function spire(K, F, key, r, h, x, y, z, segs = 8) {
  const g = new THREE.ConeGeometry(r, h, segs); const [tw, th] = tsz(key), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 * Math.PI * r * TD / tw, uv.getY(i) * h * TD / th);
  g.translate(x, y + h / 2, z); K.push(key, F.apply(g));
}
// windows: little dark panes on a facade (glowing at night), each a thin box just proud of the wall
export function windows(K, F, w, y0, storeys, sh, z, n, glowSeed = 0) {
  for (let s = 0; s < storeys; s++) for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i + .5) * w / n, lit = ((i * 7 + s * 13 + glowSeed) % 5) < 2;
    box(K, F, lit ? '#3a2e24!e' : '#2a2a30', .07, .09, .02, x, y0 + s * sh + sh * .42, z);
  }
}
