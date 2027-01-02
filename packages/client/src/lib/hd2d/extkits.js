// @ts-nocheck
// ──────────────────────────────────────────────
// Town exteriors per setting (fork): what the HD-2D town's streets and house fronts are made of outside the
// medieval kit. The town plan, its streets and every house's shape stay the town planner's; a kit swaps the
// finishes (walls, roofs, ground, lamps, signs) and switches off the medieval details (timber frames, jetties,
// shutters, dormers, ale-stakes), and modern, cyber and space towns get flat roofs with parapets and roof plant.
// Interiors have their own kits (kits.js); the same kit names are used.
// ──────────────────────────────────────────────
import * as THREE from 'three';
import { realWard, realWord } from './real-cities.js';

const TX = {};
// a pixel texture drawn on a canvas: n texels square (ground textures span 4 cells, so 128; walls 32 per unit)
function ptex(key, n, draw) {
  if (TX[key]) return TX[key];
  const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d');
  let sd = 0; for (const ch of key) sd = (sd * 31 + ch.charCodeAt(0)) % 2147483647; sd = sd || 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const px = (col, X, Y, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(X, Y, w, h); };
  draw(px, rnd, n);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.__name = 'ext_' + key; return (TX[key] = t);
}
const speck = (px, rnd, n, cols, k) => { for (let i = 0; i < k; i++) px(cols[Math.floor(rnd() * cols.length)], Math.floor(rnd() * n), Math.floor(rnd() * n)); };
const crack = (px, rnd, n, col, k) => { for (let i = 0; i < k; i++) { let X = Math.floor(rnd() * n), Y = Math.floor(rnd() * n); for (let s = 0; s < 10 + rnd() * 14; s++) { px(col, X % n, Y % n); X += rnd() < .5 ? 1 : 0; Y += rnd() < .6 ? 1 : -0; if (rnd() < .3) X -= 1; } } };

// ---------------------------------------------------------------- textures
const G = {
  // ground, 128 texels over 4 cells
  asphalt: (a, b, c, line) => ptex('asphalt' + a + (line || ''), 128, (px, rnd, n) => { px(a, 0, 0, n, n); speck(px, rnd, n, [b, c], 1400); crack(px, rnd, n, c, 5);
    if (line) for (let Y = 0; Y < n; Y += 32) for (let X = 4; X < n; X += 32) px(line, X, Y + 15, 14, 2); }),
  // concrete pavers: half-cell slabs with joints and a few stained ones
  slabs: (a, b, joint, s = 16) => ptex('slabs' + a + s, 128, (px, rnd, n) => { for (let Y = 0; Y < n; Y += s) for (let X = 0; X < n; X += s) { px(rnd() < .15 ? b : a, X, Y, s, s); px(joint, X, Y + s - 1, s, 1); px(joint, X + s - 1, Y, 1, s); }
    speck(px, rnd, n, [b, joint], 500); }),
  // deck plates: big riveted panels with seams
  deck: (a, b, c) => ptex('deck' + a, 128, (px, rnd, n) => { for (let Y = 0; Y < n; Y += 32) for (let X = 0; X < n; X += 32) { px(((X + Y) / 32) % 2 ? a : b, X, Y, 32, 32); px(c, X, Y + 31, 32, 1); px(c, X + 31, Y, 1, 32);
    for (const [dx, dy] of [[3, 3], [28, 3], [3, 28], [28, 28]]) px(c, X + dx, Y + dy); } speck(px, rnd, n, [c], 300); }),
  // cracked, patched concrete with dirt in the cracks
  broken: (a, b, dirt) => ptex('broken' + a, 128, (px, rnd, n) => { px(a, 0, 0, n, n); speck(px, rnd, n, [b, dirt], 1600); crack(px, rnd, n, dirt, 14);
    for (let i = 0; i < 5; i++) { const X = Math.floor(rnd() * 110), Y = Math.floor(rnd() * 110); px(b, X, Y, 10 + Math.floor(rnd() * 14), 8 + Math.floor(rnd() * 10)); } }),
  // hydroponic beds: metal troughs with rows of green shoots between deck walkways
  hydro: () => ptex('hydro', 128, (px, rnd, n) => { px('#7a828c', 0, 0, n, n); for (let Y = 0; Y < n; Y += 16) { px('#3a4048', 2, Y + 3, n - 4, 10); for (let X = 4; X < n - 4; X += 3) px(rnd() < .8 ? (rnd() < .5 ? '#5aa84a' : '#78c860') : '#3a4048', X, Y + 4 + Math.floor(rnd() * 2), 2, 7); px('#c0e8ff', 2, Y + 2, n - 4, 1); } speck(px, rnd, n, ['#6a727c'], 200); }),
  // dry dirt with stones and dead stalks
  dry: (a, b, c) => ptex('dry' + a, 128, (px, rnd, n) => { px(a, 0, 0, n, n); speck(px, rnd, n, [b, c], 2200); crack(px, rnd, n, c, 8); for (let i = 0; i < 40; i++) px('#8a7a50', Math.floor(rnd() * n), Math.floor(rnd() * n), 1, 3); }),
  // walls, 32 texels a unit
  paint: (base, a, b) => ptex('paint' + base, 32, (px, rnd, n) => { px(base, 0, 0, n, n); speck(px, rnd, n, [a, b], 70); }),
  siding: (a, b, line) => ptex('siding' + a, 32, (px, rnd, n) => { for (let Y = 0; Y < n; Y += 4) { px(a, 0, Y, n, 3); px(line, 0, Y + 3, n, 1); } speck(px, rnd, n, [b], 40); }),
  concrete: (a, b, c, seam) => ptex('conc' + a + (seam ? 's' : ''), 32, (px, rnd, n) => { px(a, 0, 0, n, n); speck(px, rnd, n, [b, c], 120); if (seam) { px(c, 0, 31, n, 1); px(c, 15, 0, 1, n); }
    for (const [X, Y] of seam ? [[4, 4], [27, 4], [4, 27], [27, 27]] : []) px(c, X, Y); }),
  panel: (a, b, c) => ptex('panel' + a, 32, (px, rnd, n) => { px(a, 0, 0, n, n); px(b, 0, 0, n, 1); px(b, 0, 0, 1, n); px(c, 0, 31, n, 1); px(c, 31, 0, 1, n); px(c, 0, 15, n, 1); speck(px, rnd, n, [b], 24); }),
  corr: (a, b, rust) => ptex('corr' + a, 32, (px, rnd, n) => { for (let X = 0; X < n; X++) px(X % 4 < 2 ? a : b, X, 0, 1, n); for (let i = 0; i < 7; i++) { const X = Math.floor(rnd() * n), Y = Math.floor(rnd() * 16); px(rust, X, Y, 1, 5 + Math.floor(rnd() * 12)); } }),
  // flat roofs: bitumen felt with gravel, or tech plate
  felt: (a, b, c) => ptex('felt' + a, 32, (px, rnd, n) => { px(a, 0, 0, n, n); speck(px, rnd, n, [b, c], 260); }),
  tile: (a, b, line) => ptex('rtile' + a, 32, (px, rnd, n) => { for (let Y = 0; Y < n; Y += 4) { px(a, 0, Y, n, 4); px(line, 0, Y + 3, n, 1); for (let X = (Y / 4) % 2 ? 0 : 4; X < n; X += 8) px(b, X, Y, 1, 3); } }),
  // brick in running bond: 8x4-texel bricks, a mortar line under and beside each, a few burnt or pale ones
  brick: (a, b, c, mortar) => ptex('brick' + a, 64, (px, rnd, n) => { px(mortar, 0, 0, n, n); for (let Y = 0; Y < n; Y += 4) for (let X = (Y / 4) % 2 ? -4 : 0; X < n; X += 8) { const v = rnd(); px(v < .12 ? b : v < .2 ? c : a, X, Y, 7, 3); } speck(px, rnd, n, [b, c], 160); }),   // 64 texels like the medieval brick, so a brick is brick-sized
  // granite setts: small oblong stones in courses across the street, dark joints
  setts: (a, b, c, joint) => ptex('setts' + a, 128, (px, rnd, n) => { px(joint, 0, 0, n, n); for (let Y = 0; Y < n; Y += 6) { let X = -Math.floor(rnd() * 8); while (X < n) { const w = 7 + Math.floor(rnd() * 4), v = rnd(), col = v < .3 ? b : v < .45 ? c : a;
    px(col, X + 1, Y, w - 3, 5); px(col, X, Y + 1, w - 1, 3); X += w; } } speck(px, rnd, n, [b, c], 900); }),   // oblong stones in courses, their corners worn round
  // upright boards (a longhouse, a stave wall): 4-texel planks, dark joints, a few weathered paler or darker
  staves: (a, b, c, line) => ptex('staves' + a, 32, (px, rnd, n) => { for (let X = 0; X < n; X += 4) { const v = rnd(); px(v < .2 ? b : v < .32 ? c : a, X, 0, 3, n); px(line, X + 3, 0, 1, n); } speck(px, rnd, n, [b, c], 60); }),
  // a turf roof: sod in greens and browns, tufts, bare patches
  turf: (a, b, c, d) => ptex('turf' + a, 32, (px, rnd, n) => { px(a, 0, 0, n, n); speck(px, rnd, n, [b, c], 260); for (let i = 0; i < 8; i++) px(d, Math.floor(rnd() * 28), Math.floor(rnd() * 28), 2 + Math.floor(rnd() * 4), 1 + Math.floor(rnd() * 2)); for (let i = 0; i < 40; i++) px(b, Math.floor(rnd() * n), Math.floor(rnd() * n), 1, 2); }),
  // palm thatch: long fronds in overlapping courses
  fronds: (a, b, line) => ptex('fronds' + a, 32, (px, rnd, n) => { px(a, 0, 0, n, n); for (let Y = 0; Y < n; Y += 6) { px(line, 0, Y + 5, n, 1); for (let X = 0; X < n; X += 2) px(rnd() < .5 ? b : a, X, Y, 1, 4 + Math.floor(rnd() * 2)); } }),
  shoji: () => ptex('shoji', 32, (px) => { px('#f2ead8', 0, 0, 32, 32); for (let k = 0; k < 32; k += 8) { px('#4a2e1e', k, 0, 1, 32); px('#4a2e1e', 0, k, 32, 1); } }),
};

const std = (o) => new THREE.MeshStandardMaterial(o);
const tmat = (t, o = {}) => std({ map: t, color: o.color ?? 0xffffff, roughness: o.rough ?? .85, metalness: o.metal ?? 0, ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1 } : {}) });
const pmat = (c, o = {}) => std({ color: c, roughness: o.rough ?? .7, metalness: o.metal ?? 0, ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1 } : {}) });

// ---------------------------------------------------------------- kits
// mats(): the replacement for each key of the town's material set (the scene wraps each in its see-through cut)
// ground: the material for a ground texture kind; gt: which ground kind each plan cell kind wears
const KITS = {
  modern: {
    walls: 'none', stele: true, roof: 'flat', timber: false, jetty: false, shutters: false, dormers: false, chimney: 'plant', ale: false, flowers: true, balc: true, mixed: true, bay: true, fascia: true, cellar: false,
    gt: { lane: 'cobble', main: 'setts', street: 'cobble', alley: 'cobble', quay: 'pave', lot: 'grass', road: 'cobble', bridge: 'setts', pier: 'pave' },
    ground: (day) => ({ setts: tmat(G.asphalt('#4a4a4e', '#424246', '#56565a'), { rough: .9 }), cobble: tmat(G.asphalt('#525256', '#4a4a4e', '#5e5e62'), { rough: .9 }),
      pave: tmat(G.slabs('#b8b4ac', '#aca8a0', '#8a8680')), path: tmat(G.slabs('#a8a49c', '#9c988f', '#807c74', 32)) }),
    mats: (day) => ({
      plaster_cream: tmat(G.paint('#e6dfcf', '#ddd6c6', '#eee8da')), plaster_ochre: tmat(G.siding('#e4d6a8', '#d8ca9c', '#b8aa80')), plaster_rose: tmat(G.siding('#c8d4dc', '#bcc8d0', '#98a4ac')), plaster_white: tmat(G.paint('#f0eee8', '#e6e4de', '#f8f6f0')),
      ashlar: tmat(G.concrete('#bdb9b0', '#b0aca4', '#a09c94', true)), ashlar_dark: tmat(G.concrete('#8e8a84', '#84807a', '#76726c', true)), stone: tmat(G.concrete('#b4b0a8', '#a8a49c', '#98948c')),
      beam: pmat(0x4a4c50, { rough: .6 }), wood: pmat(0xe8e6e0, { rough: .5 }), door: pmat(0x3a5a7a, { rough: .45 }),
      roof_flat: tmat(G.felt('#5a5a5c', '#646466', '#4c4c4e'), { rough: .95 }), parapet: tmat(G.concrete('#a8a49c', '#9c988f', '#8c8880')),
      glass: pmat(0x4a6278, { rough: .15, metal: .2 }), glass_lit: pmat(0x3a3020, { emissive: 0xffd89a, ei: day ? 0 : 1.6, rough: .3 }),
      lamp: pmat(0xf4f0e8, { emissive: 0xfff0d8, ei: day ? .4 : 2.4 }), iron: pmat(0x3a3c40, { rough: .45, metal: .3 }), lead: pmat(0x8a8e94, { rough: .45, metal: .3 }),
      plant: pmat(0xb8bcc0, { rough: .5, metal: .2 }), plantD: pmat(0x6a6e74, { rough: .55 }) }),
  },
  cyber: {
    walls: 'none', roof: 'flat', timber: false, jetty: false, shutters: false, dormers: false, chimney: 'plant', ale: false, flowers: false, neon: true, fascia: true, stack: true, balc: true, pipes: true, blade: true, cables: true, cellar: false, stele: true, noWash: true, lampC: 0x60e8ff,
    gt: { lane: 'cobble', main: 'setts', street: 'cobble', alley: 'cobble', quay: 'pave', road: 'cobble', bridge: 'setts', pier: 'pave', lot: 'pave', works: 'pave', yard: 'pave', yardC: 'pave', out: 'field' },   // cyber panel r7 2026-12-31: the edge of town is broken concrete waste, not lawn
    ground: () => ({ field: tmat(G.broken('#4a4a4e', '#424246', '#2e2e32')),  setts: tmat(G.asphalt('#26282e', '#22242a', '#30323a'), { rough: .3, metal: .1 }), cobble: tmat(G.asphalt('#2c2e34', '#26282e', '#34363e'), { rough: .3, metal: .1 }),
      pave: tmat(G.slabs('#4a4c56', '#42444e', '#2a2c34')), path: tmat(G.slabs('#4a4c56', '#42444e', '#2a2c34', 32)), dirt: tmat(G.broken('#3e3c40', '#36343a', '#2a282c')) }),
    mats: (day) => ({
      plaster_cream: tmat(G.concrete('#62646e', '#5a5c66', '#4e505a', true)), plaster_ochre: tmat(G.panel('#4e525e', '#5a5e6a', '#3a3e48')), plaster_rose: tmat(G.concrete('#6a5e6a', '#625662', '#544854', true)), plaster_white: tmat(G.panel('#70747e', '#7c808a', '#5a5e68')),
      brick: tmat(G.concrete('#5a4e50', '#52464a', '#463c3e', true)), brick_old: tmat(G.corr('#4a4e56', '#3e424a', '#5a3a4a')),
      ashlar: tmat(G.concrete('#5c5e66', '#54565e', '#46484e', true)), ashlar_dark: tmat(G.concrete('#44464e', '#3c3e46', '#30323a', true)), stone: tmat(G.concrete('#585a62', '#50525a', '#44464e')),
      beam: pmat(0x2a2c34, { rough: .4, metal: .3 }), wood: pmat(0x3a3c46, { rough: .4, metal: .3 }), door: pmat(0x30323c, { rough: .35, metal: .3, emissive: 0x40e8ff, ei: .12 }),
      roof_flat: tmat(G.felt('#2e3036', '#383a42', '#26282e'), { rough: .7 }), parapet: tmat(G.concrete('#4a4c54', '#42444c', '#383a42')),
      glass: pmat(0x1a2a3a, { rough: .1, metal: .25, emissive: 0x2a6a9a, ei: day ? .15 : .5 }), glass_lit: pmat(0x201028, { emissive: 0xff5ad0, ei: day ? .5 : 1.8, rough: .3 }),
      lamp: pmat(0xa0f0ff, { emissive: 0x40e8ff, ei: day ? .8 : 3 }), iron: pmat(0x2a2c32, { rough: .4, metal: .3 }), lead: pmat(0x4a4e58, { rough: .4, metal: .3 }),
      cloth_red: pmat(0x5a2a3a, { rough: .8 }), cloth_teal: pmat(0x1e4a5a, { rough: .8 }), cloth_green: pmat(0x2e4a3a, { rough: .8 }), cloth_ochre: pmat(0x5a4a2a, { rough: .8 }), cloth_linen: pmat(0x4a4a52, { rough: .8 }),
      neon_cloth_red: pmat(0xff6aa0, { emissive: 0xff2a80, ei: day ? 1.4 : 2.2 }), neon_cloth_teal: pmat(0x6af0ff, { emissive: 0x20d8ff, ei: day ? 1.4 : 2.2 }), neon_cloth_green: pmat(0x8aff9a, { emissive: 0x30ff70, ei: day ? 1.4 : 2.2 }),
      neon_cloth_ochre: pmat(0xffd06a, { emissive: 0xffa020, ei: day ? 1.4 : 2.2 }), neon_cloth_linen: pmat(0xd09aff, { emissive: 0xa040ff, ei: day ? 1.4 : 2.2 }),
      stained: pmat(0x2a1a3a, { emissive: 0xa040ff, ei: day ? .6 : 1.6, rough: .2 }),
      plant: pmat(0x5a5e68, { rough: .4, metal: .3 }), plantD: pmat(0x30323a, { rough: .45 }), fl_r: pmat(0xff2a80, { emissive: 0xff2a80, ei: 1.5 }), fl_y: pmat(0x40e8ff, { emissive: 0x40e8ff, ei: 1.5 }) }),
  },
  space: {
    walls: 'none', roof: 'flat', timber: false, jetty: false, shutters: false, dormers: false, chimney: 'plant', ale: false, flowers: false, cellar: false, stele: true, solar: true, hab: true, noWash: true, lightK: .55, lampC: 0xd8f0ff,
    gt: { lane: 'cobble', main: 'setts', street: 'cobble', alley: 'cobble', quay: 'pave', road: 'cobble', lot: 'pave', works: 'pave', bridge: 'setts', pier: 'setts', out: 'dirt', cliff: 'dirt', yard: 'path', yardC: 'pave', wall: 'pave' },   // space panel r7 2026-12-31: hydroponic rows only under the tunnels, not open on a yard
    ground: () => ({ setts: tmat(G.deck('#8a929c', '#828a94', '#5a626c'), { rough: .5, metal: .15 }), cobble: tmat(G.deck('#9aa2ac', '#929aa4', '#6a727c'), { rough: .5, metal: .15 }),
      pave: tmat(G.slabs('#c4ccd4', '#b8c0c8', '#8a929c', 32), { color: 0x8c96a4 }), path: tmat(G.slabs('#aab2bc', '#a0a8b2', '#7a828c', 32), { color: 0x9aa4b2 }), dirt: tmat(G.broken('#8a7e74', '#7e7268', '#6a6058')), field: tmat(G.hydro()) }),
    mats: (day) => ({
      plaster_cream: tmat(G.panel('#e4e8ec', '#f0f2f4', '#b8c0c8')), plaster_ochre: tmat(G.panel('#d8dee6', '#e6eaf0', '#a8b2bc')), plaster_rose: tmat(G.panel('#dcd8e4', '#e8e4ee', '#aca8b8')), plaster_white: tmat(G.panel('#eef0f2', '#f8f8fa', '#c0c6cc')),
      brick: tmat(G.panel('#9aa8b8', '#a8b4c2', '#6a7888')), brick_old: tmat(G.panel('#8a96a4', '#98a2ae', '#5e6a78')),
      ashlar: tmat(G.panel('#b8c0c8', '#c8ced4', '#8a929c')), ashlar_dark: tmat(G.panel('#8a929c', '#9aa2ac', '#5a626c')), stone: tmat(G.concrete('#b0b8c0', '#a8b0b8', '#98a0a8')),
      beam: pmat(0x7a828c, { rough: .4, metal: .3 }), wood: pmat(0xd0d6dc, { rough: .4 }), door: pmat(0x8a96a4, { rough: .35, emissive: 0x60d0ff, ei: .1 }),
      roof_flat: tmat(G.panel('#a8b0b8', '#b8c0c8', '#7a828c'), { rough: .55 }), parapet: tmat(G.concrete('#c8ced4', '#bcc2c8', '#a8aeb4')),
      glass: pmat(0x2a4a6a, { rough: .1, metal: .3, emissive: 0x3a7aaa, ei: day ? .1 : .4 }), glass_lit: pmat(0x203040, { emissive: 0xc8ecff, ei: day ? .2 : 1.6, rough: .3 }),
      lamp: pmat(0xe8f6ff, { emissive: 0xc8ecff, ei: day ? .6 : 1.7 }), iron: pmat(0x8a929c, { rough: .4, metal: .3 }), lead: pmat(0xa8b0b8, { rough: .4, metal: .3 }),
      cloth_red: pmat(0x9a4a3a, { rough: .6 }), cloth_teal: pmat(0x3a6a9a, { rough: .6 }), cloth_green: pmat(0x5a8a7a, { rough: .6 }), cloth_ochre: pmat(0xc8a050, { rough: .6 }), cloth_linen: pmat(0xd8dce2, { rough: .6 }),
      stained: pmat(0x9ab8d0, { emissive: 0xc8ecff, ei: day ? .3 : .7, rough: .2 }), solar: tmat(G.panel('#1e2e4e', '#2a3e66', '#121c30'), { rough: .25 }),
      plant: pmat(0xd0d6dc, { rough: .4, metal: .2 }), plantD: pmat(0x5a626c, { rough: .45 }) }),
  },
  scrap: {
    walls: 'ring0', roof: 'shed', timber: false, jetty: false, shutters: true, dormers: false, chimney: 'pipe', ale: false, flowers: false, patch: true, leanto: true, junk: true, cellar: true, lampC: 0xffb060, tint: { grass: 0xb09060, field: 0x8a7058 },
    gt: { main: 'setts', street: 'cobble', alley: 'dirt', quay: 'setts', ditch: 'dirt', bridge: 'pave' },
    ground: () => ({ field: tmat(G.dry('#7a6248', '#6a5440', '#4e3e2e')), grass: tmat(G.dry('#8a7a58', '#7a6a4a', '#5e5038')), setts: tmat(G.broken('#6e6a64', '#646058', '#4e4a42'), { rough: .95 }), cobble: tmat(G.broken('#7a7064', '#6e6458', '#54493e'), { rough: .95 }),
      pave: tmat(G.broken('#8a8478', '#7e786c', '#5e584c'), { rough: .95 }) }),
    mats: (day) => ({
      plaster_cream: tmat(G.corr('#8c8e8a', '#7c7e7a', '#8a6a4e')), plaster_ochre: tmat(G.corr('#8a6a4a', '#7a5a3e', '#5a3e28')), plaster_rose: tmat(G.corr('#5e7a8a', '#526e7e', '#7a5a42')), plaster_white: tmat(G.concrete('#9a968c', '#8e8a80', '#7a766c', true)),
      brick: tmat(G.concrete('#8a7a6a', '#7e6e5e', '#6a5a4a', true)), brick_old: tmat(G.corr('#6a6a66', '#5e5e5a', '#7a5a3e')),
      ashlar: tmat(G.corr('#86888a', '#787a7c', '#8a6a4e')), ashlar_dark: tmat(G.corr('#6a6c6a', '#5e605e', '#7a5a3e')), stone: tmat(G.concrete('#868278', '#7a766c', '#68645a')),
      beam: pmat(0x5a4a3a, { rough: .9 }), wood: pmat(0x7a6650, { rough: .9 }), door: tmat(G.corr('#7a6a5a', '#6a5a4a', '#4a3a2a')),
      roof_terra: tmat(G.corr('#7a6a5c', '#6a5a4e', '#8a5a3a')), roof_slate: tmat(G.corr('#7a7c7a', '#6a6c6a', '#7a5a3e')), roof_brown: tmat(G.corr('#6a5e50', '#5e5246', '#7a5a3e')), roof_thatch: tmat(G.corr('#8a7a5a', '#7a6a4e', '#5a4a34')),
      roof_flat: tmat(G.corr('#7a5e46', '#6a5240', '#5a3a24')), stained: tmat(G.corr('#6a5a4a', '#5a4a3a', '#7a5a3e')),
      ridge_terra: pmat(0x5a3a24, { rough: .8 }), ridge_slate: pmat(0x4a4c4a, { rough: .8 }), ridge_brown: pmat(0x4a3e32, { rough: .8 }), ridge_thatch: pmat(0x5a4a34, { rough: .8 }),
      shutter_g: tmat(G.corr('#6a7a5a', '#5e6e4e', '#7a5a3e')), shutter_b: tmat(G.corr('#5a6a7a', '#4e5e6e', '#7a5a3e')), shutter_r: tmat(G.corr('#8a5a4a', '#7a4e3e', '#5a3a2a')),
      glass: pmat(0x3a4440, { rough: .3, metal: .1 }), glass_lit: pmat(0x3a2a18, { emissive: 0xffa850, ei: day ? 0 : 1.6, rough: .4 }),
      lamp: pmat(0xffe0a0, { emissive: 0xffb060, ei: day ? .4 : 2.2 }), iron: pmat(0x4a4038, { rough: .7, metal: .2 }), lead: pmat(0x6a6058, { rough: .7, metal: .2 }),
      cloth_red: pmat(0x7a4a3a, { rough: .95 }), cloth_teal: pmat(0x4a6a6a, { rough: .95 }), cloth_green: pmat(0x5a6a42, { rough: .95 }), cloth_ochre: pmat(0x9a7a4a, { rough: .95 }), cloth_linen: pmat(0x9a9080, { rough: .95 }) }),
  },
  // the overgrown town of today (kit variant 'overgrown', a zombie apocalypse): the modern town held by survivors; walls dulled
  // and streaked, glass grimed, windows boarded, the asphalt broken and gone to weeds, the lawns long. No ring wall yet: the
  // town's stone walls drew a castle; now the scrap town's patched barricade (sheet, car shells, tyres) with lookouts and wrecks.
  fallen: {
    folk: 'modern', walls: 'none', patch: true, leanto: true, stele: false, roof: 'flat', timber: false, jetty: false, shutters: true, dormers: false, chimney: 'pipe', ale: false, flowers: false, balc: true, mixed: true, bay: true, fascia: true, cellar: true, junk: true, lampC: 0xffb060, tint: { grass: 0x7a9a52, field: 0x6a8446 },
    gt: { lane: 'cobble', main: 'setts', street: 'cobble', alley: 'dirt', quay: 'pave', lot: 'grass', road: 'cobble', bridge: 'setts', pier: 'pave' },
    ground: () => ({ setts: tmat(G.broken('#4e504c', '#464844', '#56704a'), { rough: .95 }), cobble: tmat(G.broken('#585a54', '#50524c', '#5e7a4e'), { rough: .95 }),
      pave: tmat(G.broken('#8e8c84', '#84827a', '#6a8052'), { rough: .95 }), path: tmat(G.slabs('#8e8a80', '#848076', '#5e7048', 32)) }),
    mats: (day) => ({
      plaster_cream: tmat(G.paint('#b8b2a2', '#aea898', '#c2bcac')), plaster_ochre: tmat(G.siding('#b8ac86', '#aca07a', '#8e8464')), plaster_rose: tmat(G.siding('#9aa4aa', '#8e989e', '#727c82')), plaster_white: tmat(G.paint('#c4c2ba', '#bab8b0', '#cecac2')),
      brick: tmat(G.concrete('#8a6a5a', '#7e5e4e', '#6a4e40', true)), brick_old: tmat(G.concrete('#7a6a5a', '#6e5e4e', '#5a4a3e', true)),
      ashlar: tmat(G.concrete('#9e9a90', '#948f86', '#84807a', true)), ashlar_dark: tmat(G.concrete('#76726a', '#6c6860', '#5e5a54', true)), stone: tmat(G.concrete('#96928a', '#8c8880', '#7c7870')),
      beam: pmat(0x3a3c3e, { rough: .8 }), wood: pmat(0x8a7a62, { rough: .9 }), door: tmat(G.corr('#6a6a5e', '#5e5e52', '#7a5a3e')),
      roof_flat: tmat(G.felt('#4e524a', '#585c52', '#42463e'), { rough: .95 }), parapet: tmat(G.concrete('#8e8a82', '#84807a', '#74706a')),
      shutter_g: tmat(G.corr('#7a6a52', '#6e5e48', '#5a4a38')), shutter_b: tmat(G.corr('#6a6a5e', '#5e5e52', '#4e4e44')), shutter_r: tmat(G.corr('#8a6a4a', '#7e5e40', '#5a4230')),   // boards and sheet over the windows
      glass: pmat(0x2a302e, { rough: .5, metal: .05 }), glass_lit: pmat(0x3a2a18, { emissive: 0xffa850, ei: day ? 0 : 1.2, rough: .4 }),
      lamp: pmat(0x8a8478, { emissive: 0xffb060, ei: day ? 0 : .6 }), iron: pmat(0x4a4038, { rough: .7, metal: .2 }), lead: pmat(0x6a6058, { rough: .7, metal: .2 }),
      plant: pmat(0x7a7a70, { rough: .7, metal: .1 }), plantD: pmat(0x4a4a44, { rough: .7 }) }),
  },
  // the 1920s: brick terraces and shopfronts with stone cornices, slate roofs on the houses, granite setts, gas lamps
  twenties: {
    walls: 'none', roof: 'flat', mixed: true, timber: false, jetty: false, shutters: false, dormers: true, ale: false, flowers: true, balc: false, bay: true, fascia: true, cellar: true, gaslamp: true, lampC: 0xffd8a0,
    gt: { square: 'cobble', lane: 'cobble', main: 'setts', street: 'setts', alley: 'cobble', quay: 'setts', lot: 'grass', bridge: 'setts', pier: 'floor_wood' },
    ground: () => ({ setts: tmat(G.setts('#7e7c78', '#74726e', '#8a8680', '#5e5c58'), { rough: .85 }), pave: tmat(G.slabs('#b4aea4', '#a8a298', '#8a847a', 32)) }),
    mats: (day) => ({
      plaster_cream: tmat(G.brick('#9a4c3a', '#7e3a2c', '#ae5e48', '#a8968a')), plaster_ochre: tmat(G.brick('#c4a46e', '#ac8c5a', '#d4b884', '#d2c4aa')), plaster_rose: tmat(G.brick('#7a4636', '#64382a', '#8c5442', '#968a7c')), plaster_white: tmat(G.paint('#e6dcc6', '#dcd2bc', '#eee6d2')),
      brick: tmat(G.brick('#8e4434', '#743426', '#a2584a', '#a0908a')), brick_old: tmat(G.brick('#6e4a3e', '#5a3c32', '#80584a', '#8a8070')),
      ashlar: tmat(G.concrete('#cbc3b2', '#c0b8a6', '#aca492', true)), ashlar_dark: tmat(G.concrete('#9e978a', '#928b7e', '#827b6e', true)), stone: tmat(G.concrete('#c4bcaa', '#b8b09e', '#a49c8a')),
      beam: pmat(0x2e4a3c, { rough: .55 }), wood: pmat(0xe8e0cc, { rough: .5 }), door: pmat(0x2a3e34, { rough: .45 }),
      roof_terra: tmat(G.tile('#9a4e3a', '#86422f', '#703626'), { rough: .85 }), ridge_terra: pmat(0x6a3226, { rough: .7 }), roof_brown: tmat(G.tile('#7e5c46', '#6c4e3a', '#5a4230'), { rough: .85 }), ridge_brown: pmat(0x503c2e, { rough: .7 }),   // clay tile beside the slate (1920s rewrite panel 1 2027-01-01: every roof dark slate, village cottages too)
      roof_flat: tmat(G.felt('#4a4a4c', '#545456', '#3e3e40'), { rough: .95 }), parapet: tmat(G.concrete('#cbc3b2', '#c0b8a6', '#aca492')),
      glass: pmat(0x3a4a58, { rough: .15, metal: .2 }), glass_lit: pmat(0x3a2c18, { emissive: 0xffc878, ei: day ? 0 : 1.5, rough: .3 }),
      lamp: pmat(0xfff0d0, { emissive: 0xffd8a0, ei: day ? .3 : 2.2 }), iron: pmat(0x2a2c2a, { rough: .5, metal: .3 }), lead: pmat(0x6a6e72, { rough: .45, metal: .3 }) }),
  },
  // the Wild West (kit variant 'western' over the jazz-age family): clapboard in weathered paint and bare boards, wood-shingle
  // gables, adobe among them, packed-dirt streets with no paving, dry range grass, no town wall, lanterns not street lamps
  western: {
    folk: 'twenties',     walls: 'none', roof: 'pitch', timber: false, jetty: false, shutters: false, dormers: false, chimney: 'pipe', ale: false, flowers: false, balc: true, fascia: true, cellar: false, stele: false, lampC: 0xffb868,
    tint: { grass: 0xb4a070, field: 0xa08a5e },
    gt: { square: 'setts', lane: 'cobble', main: 'setts', street: 'setts', alley: 'cobble', quay: 'pave', road: 'setts', bridge: 'pave', lot: 'grass' },
    ground: () => ({ setts: tmat(G.dry('#a08462', '#94785a', '#7a6248'), { rough: 1 }), cobble: tmat(G.dry('#987c5c', '#8c7054', '#725a42'), { rough: 1 }),
      pave: tmat(G.siding('#8a6e50', '#7e6448', '#5a4634'), { rough: .95 }), path: tmat(G.dry('#a89070', '#9c8464', '#806a50')),
      grass: tmat(G.dry('#a8966a', '#9a885e', '#7e6e4a')), field: tmat(G.dry('#8e7654', '#826a4a', '#66523a')) }),
    mats: (day) => ({
      plaster_cream: tmat(G.siding('#d6c8a6', '#cabc9a', '#a89a7c')), plaster_ochre: tmat(G.siding('#b89a70', '#ac8e64', '#8a7050')), plaster_rose: tmat(G.siding('#9a5a46', '#8e4e3c', '#6a3a2c')), plaster_white: tmat(G.siding('#e4ded0', '#dad4c6', '#b8b2a4')),
      brick: tmat(G.siding('#9a8266', '#8e765a', '#6a5640')), brick_old: tmat(G.siding('#86705a', '#7a644e', '#5a4a3a')),
      ashlar: tmat(G.paint('#c89c72', '#bc9068', '#d2a87c')), ashlar_dark: tmat(G.paint('#b08462', '#a47858', '#ba8e6a')), stone: tmat(G.concrete('#9a8a74', '#8e7e68', '#7a6a56')),
      beam: pmat(0x5a4636, { rough: .9 }), wood: pmat(0x7a6048, { rough: .9 }), door: tmat(G.siding('#6a5240', '#5e4836', '#463628')),
      roof_terra: tmat(G.tile('#7a6a58', '#6a5c4c', '#54483c'), { rough: .95 }), roof_slate: tmat(G.tile('#6e665c', '#605850', '#4a443e'), { rough: .95 }), roof_brown: tmat(G.tile('#806a52', '#705c46', '#584836'), { rough: .95 }), roof_thatch: tmat(G.tile('#8a7860', '#7a6a54', '#605240'), { rough: .95 }),
      ridge_terra: pmat(0x4a3e32, { rough: .9 }), ridge_slate: pmat(0x443e36, { rough: .9 }), ridge_brown: pmat(0x4a3c2e, { rough: .9 }), ridge_thatch: pmat(0x4e4234, { rough: .9 }),
      roof_flat: tmat(G.tile('#7a6a58', '#6a5c4c', '#54483c'), { rough: .95 }), parapet: tmat(G.siding('#9a8266', '#8e765a', '#6a5640')), stained: tmat(G.siding('#6a5a4a', '#5e4e40', '#463a30')),
      shutter_g: tmat(G.siding('#6a7a5a', '#5e6e4e', '#4a5a3e')), shutter_b: tmat(G.siding('#5a6a7a', '#4e5e6e', '#3e4e5e')), shutter_r: tmat(G.siding('#8a4a3a', '#7e3e30', '#5a2c22')),
      glass: pmat(0x30383a, { rough: .35, metal: .1 }), glass_lit: pmat(0x3a2a18, { emissive: 0xffb060, ei: day ? 0 : 1.5, rough: .4 }),
      lamp: pmat(0xffe0a0, { emissive: 0xffb060, ei: day ? .3 : 2 }), iron: pmat(0x3a3430, { rough: .7, metal: .2 }), lead: pmat(0x6a6058, { rough: .7, metal: .2 }),
      cloth_red: pmat(0x8a4032, { rough: .95 }), cloth_teal: pmat(0x4a6a6a, { rough: .95 }), cloth_green: pmat(0x5a6a42, { rough: .95 }), cloth_ochre: pmat(0xb08a4a, { rough: .95 }), cloth_linen: pmat(0xd8ccb0, { rough: .95 }) }),
  },
  eastern: {
    walls: 'rect', roof: 'pitch', timber: true, jetty: false, shutters: true, dormers: false, chimney: 'none', ale: false, flowers: false, cellar: true, paper: true, stele: true, lampC: 0xff6a40,
    gt: { yard: 'path', yardC: 'pave' },   // eastern panel r3 2026-12-31: beaten-earth and paved courts behind the houses, not lawns
    ground: () => ({ setts: tmat(G.slabs('#8e8a84', '#84807a', '#5e5a54', 32)), cobble: tmat(G.slabs('#9a968e', '#908c84', '#6a665e', 16)) }),
    mats: (day) => ({ brick: tmat(G.slabs('#6e6c6a', '#62605e', '#4a4846', 8)),       plaster_cream: tmat(G.paint('#ece6d8', '#e2dccc', '#f2ece0')), plaster_ochre: tmat(G.paint('#e0cfa8', '#d6c49c', '#e8d8b4')), plaster_rose: tmat(G.paint('#e8e0d0', '#ded6c6', '#f0e8d8')),
      beam: pmat(0x3a2418, { rough: .5 }), wood: pmat(0x4a2e1e, { rough: .5 }), door: pmat(0x8a1e16, { rough: .4 }),
      ashlar: tmat(G.paint('#d8d0c0', '#cec6b6', '#e0d8c8')), ashlar_dark: tmat(G.paint('#b8a88a', '#ac9c7e', '#c4b496')), brick_old: tmat(G.paint('#a89878', '#9c8c6c', '#b4a484')),
      roof_terra: tmat(G.tile('#5e6066', '#4a4c52', '#3a3c42'), { rough: .7 }), roof_slate: tmat(G.tile('#565a62', '#44484e', '#34383e'), { rough: .7 }), roof_brown: tmat(G.tile('#62605c', '#4e4c48', '#3c3a36'), { rough: .7 }), roof_thatch: tmat(G.tile('#6a6860', '#58564e', '#46443c'), { rough: .7 }),
      ridge_terra: pmat(0x2e3036, { rough: .6 }), ridge_slate: pmat(0x2e3036, { rough: .6 }), ridge_brown: pmat(0x2e3036, { rough: .6 }), ridge_thatch: pmat(0x2e3036, { rough: .6 }),
      shutter_g: tmat(G.shoji()), shutter_b: tmat(G.shoji()), shutter_r: tmat(G.shoji()), shoji: tmat(G.shoji()), stained: tmat(G.shoji()),
      shoji_lit: tmat(G.shoji(), { emissive: 0xffb070, ei: day ? 0 : 1.1 }),
      lamp: pmat(0xff8060, { emissive: 0xff5a30, ei: day ? .6 : 2.4 }),
      cloth_red: pmat(0xa83a30, { rough: .7 }), cloth_teal: pmat(0x2e3a5e, { rough: .7 }), cloth_green: pmat(0x4a6a4a, { rough: .7 }), cloth_ochre: pmat(0xc8a040, { rough: .7 }), cloth_linen: pmat(0xe8e0d0, { rough: .7 }) }),
  },
};

/** The exterior kit for an interior kit name (kits.js interiorKitFor), or null for the medieval town. */
export function extKitFor(kit) { const K = kit && KITS[kit]; if (!K) return null; K.name = K.as || kit; return K; }

// pitched roofs that remain in flat-roofed kits (church, hall, gatehouses, planned buildings): the kit's own cover
const PITCH = {
  twenties: () => [tmat(G.tile('#4e5258', '#3e4248', '#30343a'), { rough: .8 }), pmat(0x2e3034, { rough: .7 })],
  modern: () => [tmat(G.tile('#5e6168', '#4c4f56', '#3c3f46'), { rough: .8 }), pmat(0x3a3c42, { rough: .7 })],
  fallen: () => [tmat(G.tile('#56584e', '#464840', '#383a32'), { rough: .9 }), pmat(0x34362e, { rough: .8 })],
  cyber: () => [tmat(G.panel('#34363e', '#3e4048', '#24262c'), { rough: .5, metal: .2 }), pmat(0x22242a, { rough: .5 })],
  space: () => [tmat(G.panel('#b0b8c2', '#c0c8d0', '#808a94'), { rough: .5 }), pmat(0x8a929c, { rough: .5 })],
};
for (const [k, f] of Object.entries(PITCH)) { const m0 = KITS[k].mats; KITS[k].mats = (day) => { const o = m0(day), [cover, ridge] = f();
  for (const r of ['terra', 'slate', 'brown', 'thatch']) { o['roof_' + r] ??= cover; o['ridge_' + r] ??= ridge; } return o; }; }

// ---------------------------------------------------------------- drawn textures
// Pixel-art maps drawn for the kits (public/hd2d/ext/<kit>/<name>.png, README there): each replaces a canvas texture once it has
// loaded (the canvas one shows until then, and stays if the file is missing). The texture is a clone, so kits sharing a canvas keep theirs.
const EXT = {
  modern: { mats: { plaster_cream: 'paint_cream', plaster_white: 'paint_white', plaster_ochre: 'siding_yellow', plaster_rose: 'siding_blue', ashlar: 'concrete', ashlar_dark: 'concrete_dark', roof_flat: 'felt' },
    ground: { setts: 'asphalt', cobble: 'asphalt_light', pave: 'slabs', path: 'slabs_big' } },
  cyber: { mats: { plaster_cream: 'concrete', plaster_rose: 'concrete_mauve', plaster_ochre: 'panel', plaster_white: 'panel_light', brick_old: 'corrugated', roof_flat: 'felt' },
    ground: { setts: 'asphalt_wet', cobble: 'asphalt', pave: 'slabs', dirt: 'broken' } },
  space: { mats: { plaster_white: 'panel_white', plaster_ochre: 'panel_blue', plaster_rose: 'panel_lilac', ashlar: 'panel_steel', stone: 'concrete', roof_flat: 'panel' },
    ground: { setts: 'deck', cobble: 'deck_light', pave: 'slabs', dirt: 'broken', field: 'hydro' } },
  scrap: { mats: { plaster_cream: 'corrugated_grey', plaster_ochre: 'corrugated_rust', plaster_rose: 'corrugated_blue', plaster_white: 'concrete', roof_terra: 'corrugated' },
    ground: { field: 'dry', grass: 'dry_grass', setts: 'broken', pave: 'broken_light' } },
  eastern: { mats: { plaster_cream: 'paint_cream', plaster_ochre: 'paint_ochre', shoji: 'shoji', shoji_lit: 'shoji', shutter_g: 'shoji', shutter_b: 'shoji', shutter_r: 'shoji', stained: 'shoji', brick: 'brick_grey', roof_terra: 'tile_dark', roof_slate: 'tile_slate', roof_brown: 'tile_brown' },
    ground: { setts: 'slabs_big', cobble: 'slabs' } },
};
const extBase = () => (globalThis.HD2D_ASSETS || 'assets/').replace(/assets\/?$/, 'ext/');
const FILEIMG = {};
function useFiles(kit, part, o) { const m = EXT[kit]?.[part]; if (!m || typeof document === 'undefined') return o;
  for (const [slot, name] of Object.entries(m)) { const mt = o[slot]; if (!mt || !mt.map) continue; const t = mt.map.clone(); t.__name = mt.map.__name; mt.map = t;
    const url = extBase() + kit + '/' + name + '.png'; const P = (FILEIMG[url] ??= new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = url; }));
    P.then((im) => { if (!im) return; t.image = im; t.needsUpdate = true; }); }
  return o; }
for (const k of Object.keys(EXT)) { const m0 = KITS[k].mats, g0 = KITS[k].ground; KITS[k].mats = (day) => useFiles(k, 'mats', m0(day)); KITS[k].ground = (day) => useFiles(k, 'ground', g0(day)); }

// ---------------------------------------------------------------- names
// The town planner names its wards after saints and its streets and buildings in medieval English; a setting renames them
// as they are shown (the plan and its saved keys keep the planner's names). Saints become the setting's ward names, picked
// by the saint so one ward keeps its name; trades and buildings become the setting's own.
const hashOf = (s) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
const WARDS = {
  cyber: (n, h) => ['Sector ' + (h % 9 + 1), 'Neon Row', 'Stack ' + String.fromCharCode(65 + h % 6), 'Grid ' + (h % 12 + 1), 'Arcology Block', 'Chrome Mile', 'Lowline'][h % 7],
  // names that fit a colony under an open sky as well as a station (a planet town's rain fell on "Deck 3", space playtest 2027-01-01)
  space: (n, h) => ['Sector ' + String.fromCharCode(65 + h % 5), 'Block ' + (h % 12 + 1), 'Hab ' + (h % 9 + 1), 'Module ' + (h % 6 + 1), 'Dome ' + String.fromCharCode(65 + h % 4)][h % 5],
  scrap: (n, h) => ['Rust Row', 'Salvage Yard', 'Tin Quarter', 'Pipe End', 'Old Depot', 'Wreck Lane', 'Gear Town', 'Ash Flats', 'Tyre Hill', 'Bolt Alley', 'Tanker Side', 'Bus Yard', 'Wire Corner', 'Drum Town', 'Cinder Row', 'Slag Bank', 'Canvas Row', 'Pylon Foot', 'Dry Dock', 'Crane End', 'Silo Side', 'Scrap Heights', 'Boiler Row', 'Dust Gate', 'Overpass', 'Sheet Metal Row', 'Hubcap Hill', 'Engine Yard', 'Culvert Side', 'Rail Cut'][h % 30],
  // a 1920s town's districts: the depot, the yards and mills a railroad town grew round (Codex playtest 15: 'All Saints', 'Abbey')
  twenties: (n, h) => ['Depot District', 'Freight Yards', 'Mill District', 'Courthouse Square', 'Warehouse Row', 'Union Square', 'Riverside', 'Elm Heights', 'Market District', 'Brick Row', 'Foundry Flats', 'Maple Hill', 'Lakeview', 'Cannery Row', 'Streetcar Junction', 'Garment District', 'Theatre Row', 'Oak Park', 'Stockyards', 'Prospect Hill', 'Harbor Street', 'Printers’ Row', 'College Hill', 'Railroad Avenue', 'Lincoln Square', 'Cedar Grove', 'Tenement Row', 'Highland Park', 'Bankers’ Corner', 'Washington Heights'][h % 30],
  eastern: (n, h) => ['Plum Blossom', 'Jade Gate', 'Lotus Pond', 'Pine Hill', 'Crane Bridge', 'Willow Bank', 'Bamboo Grove', 'Peony Court', 'Golden Carp', 'Red Lantern', 'White Tiger', 'Drum Tower', 'Silver Bell', 'Autumn Moon', 'Cloud Terrace', 'Nine Wells', 'Magpie', 'Orchid Lane', 'Stone Lion', 'Green Dragon', 'Swallow Nest', 'Tea Garden', 'Morning Mist', 'Phoenix Hill', 'Chrysanthemum', 'Old Ferry', 'Paper Kite', 'Quiet Water', 'Vermilion Bird', 'Ginkgo'][h % 30] + ' Ward',
};
// Every saint the planner can name a ward after (gen2/city2.js): each gets a ward name no other has, so one city never
// holds two quarters called Neon Row (playtest, 2026-12-23).
const SAINTS = ['Mary', 'Peter', 'Andrew', 'Michael', 'John', 'Martin', 'Giles', 'Nicholas', 'Margaret', 'Laurence', 'Botolph', 'Clement', 'Stephen', 'Helen', 'Gregory', 'Edmund', 'Swithin', 'All Saints', 'Holy Trinity', 'Saviour', 'Lambert', 'Bavo', 'Jacob', 'Walburga', 'Gertrude', 'Denis', 'Pancras', 'Olave', 'Benet', 'Faith'];
for (const [k, name] of Object.entries(WARDS)) { const of = new Map(), used = new Set();
  for (const n of SAINTS) { let h = hashOf(n), w = name(n, h); for (let i = 0; used.has(w) && i < 400; i++) w = name(n, ++h); used.add(w); of.set(n, w); }
  WARDS[k] = (n, h) => of.get(n) ?? name(n, h); }
const WORDS = {
  modern: [['High Street', 'Main Street'], ['Great church', 'Cathedral'], ['Churchyard', 'Church grounds'], ['goldsmiths', 'jewelers'], ['mercers', 'clothes shops'], ['drapers', 'fabric shops'], ['shambles', 'butchers'], ['Shambles', 'Butchers'],
    ['Market place', 'Central Plaza'], ['Tanner Row', 'Mill Road'], ['Smiths’ Street', 'Works Road'], ['Wall lane', 'Ring road'], ['Back yards', 'Back gardens'], ['Outside the walls', 'Outskirts'], ['Town gate', 'Town gateway'], ['Almshouse', 'Care home'], ['almshouse', 'care home'], ['Brewhouse', 'Brewery'], ['Tannery', 'Leather works'], ['Friary', 'Mission']],
  twenties: [['High Street', 'Main Street'], ['Abbey', 'Old seminary'], ['Without', 'Outskirts'], ['Great church', 'Cathedral'], ['Churchyard', 'Church grounds'], ['goldsmiths', 'jewelers'], ['mercers', 'outfitters'], ['shambles', 'butchers'], ['Shambles', 'Butchers'],
    ['Tanner Row', 'Mill Road'], ['Smiths’ Street', 'Works Road'], ['Back yards', 'Back gardens'], ['Outside the walls', 'Outskirts'], ['Brewhouse', 'Brewery'], ['Tannery', 'Leather works'], ['Friary', 'Mission']],
  cyber: [['Cathedral', 'Megachurch'], ['Parish church', 'Street chapel'], ['parish church', 'street chapel'], ['Abbey', 'Shrine tower'], ['Great church', 'Megachurch'], ['church', 'chapel'], ['Church', 'Chapel'], ['Churchyard', 'Memorial plaza'], ['High Street', 'Main Drag'], ['Market square', 'Night market'], ['goldsmiths', 'chrome dealers'], ['mercers', 'fashion stalls'], ['drapers', 'synth-fabric shops'],
    ['butchers', 'vat-meat stalls'], ['shambles', 'vat-meat stalls'], ['Shambles', 'Vat-meat stalls'], ['smiths', 'fabbers'], ['Tanner Row', 'Chem Row'], ['Smiths’ Street', 'Fab Street'], ['Bell Street', 'Arc Street'], ['Wall lane', 'Wall alley'], ['Back yards', 'Back lots'], ['Town gate', 'Checkpoint'],
    ['Outside the walls', 'Outside the barrier'], ['Almshouse', 'Clinic hostel'], ['Brewhouse', 'Still bar'], ['Tannery', 'Chem works'], ['Hospital', 'Clinic'], ['Inn', 'Capsule hotel'], ['Town hall', 'Corp office'], ['Guildhall', 'Corp office']],
  space: [['Cathedral', 'Grand chapel'], ['Parish church', 'Chapel'], ['parish church', 'chapel'], ['Abbey', 'Retreat'], ['Great church', 'Grand chapel'], ['Churchyard', 'Memorial garden'], ['High Street', 'Main Concourse'], ['Market square', 'Exchange plaza'], ['goldsmiths', 'jewelers'], ['mercers', 'outfitters'], ['drapers', 'fabricators'], ['butchers', 'protein shops'], ['shambles', 'protein shops'], ['Shambles', 'Protein shops'],
    ['smiths', 'machinists'], ['Tanner Row', 'Recycler Row'], ['Smiths’ Street', 'Machine Way'], ['Bell Street', 'Spoke Way'], ['Wall lane', 'Hull walk'], ['Back yards', 'Hydro gardens'], ['Town gate', 'Airlock gate'], ['Outside the walls', 'Outside the hull'], ['Almshouse', 'Care ward'],
    ['Brewhouse', 'Brewpub'], ['Tannery', 'Recycler'], ['Inn', 'Hostel'], ['Town hall', 'Administration'], ['Guildhall', 'Administration']],
  scrap: [['Cathedral', 'Big chapel'], ['Parish church', 'Meeting house'], ['parish church', 'meeting house'], ['Parish', 'Meeting house'], ['Abbey', 'Old mission'], ['Great church', 'Big chapel'], ['Churchyard', 'Graveyard'], ['High Street', 'Main Drag'], ['Market square', 'Trade yard'], ['goldsmiths', 'scrap traders'], ['mercers', 'rag sellers'], ['drapers', 'rag sellers'], ['butchers', 'meat smokers'], ['shambles', 'meat smokers'], ['Shambles', 'Meat smokers'],
    ['smiths', 'welders'], ['Smiths’ Street', 'Welders’ Row'], ['Bell Street', 'Bell Row'], ['Wall lane', 'Barricade lane'], ['Town gate', 'Barricade gate'], ['Outside the walls', 'Outside the barricade'], ['Almshouse', 'Shelter'], ['Brewhouse', 'Still house'], ['Hospital', 'Sick house'], ['Inn', 'Flophouse'], ['Town hall', 'Boss house'], ['Guildhall', 'Boss house']],
  eastern: [['Abbey', 'Monastery'], ['Parish church', 'Temple'], ['parish church', 'temple'], ['Great church', 'Great temple'], ['church', 'temple'], ['Church', 'Temple'], ['Churchyard', 'Temple court'], ['High Street', 'Main Avenue'], ['goldsmiths', 'goldsmiths'], ['mercers', 'silk merchants'], ['drapers', 'cloth merchants'], ['shambles', 'butchers'], ['Shambles', 'Butchers'],
    ['Tanner Row', 'Tanners’ Lane'], ['Bell Street', 'Bell Tower Street'], ['Back yards', 'Courtyards'], ['Almshouse', 'Charity hall'], ['Brewhouse', 'Wine house'], ['Hospital', 'Medicine hall'], ['Inn', 'Teahouse inn'], ['Town hall', 'Magistrate’s yamen'], ['Guildhall', 'Guild hall'], ['Friary', 'Monastery']],
};
// The rest of the old town's words, for the settings of our own day and after (playtests: a modern city's skyline named
// a castle and a windmill, a cyberpunk street its fishmongers). A setting's own words above come first.
const LATER = {
  modern: [['Without', 'Outskirts'], ['Inn', 'Hotel'], ['Castle keep', 'Police headquarters'], ['Castle hall', 'Police headquarters'], ['Castle', 'Police headquarters'], ['castle', 'police headquarters'], ['Windmill', 'Old mill'], ['Water mill', 'Mill museum'], ['Fulling mill', 'Textile works'], ['Tenter ground', 'Storage yard'], ['Dye works', 'Print works'], ['Rope walk', 'Cable works'],
    ['Market cross', 'Fountain square'], ['Market house', 'Market hall'], ['Cloth hall', 'Exhibition hall'], ['Weigh house', 'Customs office'], ['Guildhall', 'City offices'], ['Town hall belfry', 'City hall clock tower'], ['Town hall', 'City hall'], ['Tower house', 'Apartment block'], ['Great house', 'Villa'], ['Grammar school', 'High school'], ['Almshouses', 'Sheltered homes'], ['Common bakehouse', 'Bakery'], ['Bathhouse', 'Spa'],
    ['Tithe barn', 'Storage barn'], ['Crane house', 'Dock crane'], ['Winding house', 'Lift station'], ['Gatehouse', 'Gateway'], ['Wall tower', 'Lookout tower'], ['Exchange', 'Bank'], ['Mint', 'Bank vaults'], ['Chapel of ease', 'Chapel'], ['Lych-gate', 'Church gate'], ['Abbey ruins', 'Ruins'], ['Abbey', 'Convent'],
    ['Cattle market', 'Flea market'], ['Corn market', 'Farmers’ market'], ['Cloth market', 'Clothes market'], ['Wool market', 'Craft market'], ['Haymarket', 'Food market'], ['Timber market', 'Antiques market'], ['Poultry market', 'Street food market'], ['Butter market', 'Deli market'], ['Horse fair', 'Fairground'],
    ['cordwainers', 'shoe shops'], ['weavers', 'home stores'], ['bakers', 'bakeries'], ['smiths', 'garages'], ['tanners', 'leather shops'], ['coopers', 'hardware shops'], ['fishmongers', 'seafood shops'], ['chandlers', 'electronics shops']],
  cyber: [['Without', 'Outskirts'], ['Castle keep', 'Security tower'], ['Castle hall', 'Security tower'], ['Castle', 'Security tower'], ['castle', 'security tower'], ['Windmill', 'Turbine stack'], ['Water mill', 'Pump station'], ['Fulling mill', 'Synth-fibre works'], ['Tenter ground', 'Container yard'], ['Dye works', 'Ink works'], ['Rope walk', 'Cable works'],
    ['Market cross', 'Neon pillar'], ['Market house', 'Market arcade'], ['Cloth hall', 'Trade hall'], ['Weigh house', 'Customs scanner'], ['Town hall belfry', 'Corp tower'], ['Tower house', 'Hab tower'], ['Great house', 'Penthouse block'], ['Grammar school', 'Training centre'], ['Almshouses', 'Clinic hostel'], ['Common bakehouse', 'Noodle kitchen'], ['Bathhouse', 'Body spa'],
    ['Tithe barn', 'Storage block'], ['Crane house', 'Dock crane'], ['Winding house', 'Lift station'], ['Gatehouse', 'Checkpoint'], ['Wall tower', 'Watch post'], ['Exchange', 'Data bank'], ['Mint', 'Cred vaults'], ['Chapel of ease', 'Chapel'], ['Lych-gate', 'Chapel gate'], ['Abbey ruins', 'Gutted block'], ['Friary', 'Mission'],
    ['Market place', 'Night market'], ['Fish market', 'Vat-fish market'], ['Cattle market', 'Drone market'], ['Corn market', 'Noodle market'], ['Cloth market', 'Fashion market'], ['Wool market', 'Synth-fabric market'], ['Haymarket', 'Battery market'], ['Timber market', 'Parts market'], ['Poultry market', 'Street food market'], ['Butter market', 'Snack market'], ['Horse fair', 'Bike market'],
    ['cordwainers', 'boot stalls'], ['weavers', 'synth-fabric shops'], ['bakers', 'noodle bars'], ['tanners', 'armour shops'], ['coopers', 'parts dealers'], ['fishmongers', 'vat-fish stalls'], ['chandlers', 'gadget dealers']],
  space: [['Without', 'Outskirts'], ['Castle keep', 'Security hub'], ['Castle hall', 'Security hub'], ['Castle', 'Security hub'], ['castle', 'security hub'], ['Windmill', 'Turbine tower'], ['Water mill', 'Water plant'], ['Fulling mill', 'Fibre works'], ['Tenter ground', 'Cargo yard'], ['Dye works', 'Coating works'], ['Rope walk', 'Cable works'],
    ['Market cross', 'Beacon'], ['Market house', 'Market hall'], ['Cloth hall', 'Cargo exchange'], ['Weigh house', 'Cargo scales'], ['Town hall belfry', 'Administration tower'], ['Tower house', 'Crew quarters'], ['Great house', 'Residence'], ['Grammar school', 'Academy'], ['Almshouses', 'Care ward'], ['Common bakehouse', 'Galley'], ['Bathhouse', 'Wash deck'],
    ['Tithe barn', 'Storage bay'], ['Crane house', 'Loader bay'], ['Winding house', 'Lift station'], ['Gatehouse', 'Airlock'], ['Wall tower', 'Sensor mast'], ['Exchange', 'Credit bank'], ['Mint', 'Credit vaults'], ['Chapel of ease', 'Chapel'], ['Lych-gate', 'Chapel gate'], ['Abbey ruins', 'Wrecked section'], ['Friary', 'Mission'], ['Hospital', 'Medbay'],
    ['Market place', 'Exchange plaza'], ['Fish market', 'Aquaculture market'], ['Cattle market', 'Drone market'], ['Corn market', 'Hydroponics market'], ['Cloth market', 'Fabric market'], ['Wool market', 'Fibre market'], ['Haymarket', 'Fuel market'], ['Timber market', 'Parts market'], ['Poultry market', 'Protein market'], ['Butter market', 'Ration market'], ['Horse fair', 'Rover yard'],
    ['cordwainers', 'suit fitters'], ['weavers', 'fabricators'], ['bakers', 'galley kitchens'], ['tanners', 'recyclers'], ['coopers', 'container dealers'], ['fishmongers', 'aquaculture shops'], ['chandlers', 'ship chandlers']],
  scrap: [['Without', 'Outskirts'], ['Castle keep', 'The fort'], ['Castle hall', 'The fort'], ['Castle', 'The fort'], ['castle', 'fort'], ['Windmill', 'Scrap windmill'], ['Water mill', 'Pump house'], ['Fulling mill', 'Rag works'], ['Tenter ground', 'Drying yard'], ['Dye works', 'Boiling yard'], ['Rope walk', 'Cable yard'],
    ['Market cross', 'Signpost'], ['Market house', 'Trade shed'], ['Cloth hall', 'Rag hall'], ['Weigh house', 'Scales'], ['Town hall belfry', 'Boss house tower'], ['Tower house', 'Lookout house'], ['Great house', 'Boss manor'], ['Grammar school', 'Shelter school'], ['Almshouses', 'Shelter'], ['Common bakehouse', 'Cookhouse'],
    ['Tithe barn', 'Food store'], ['Crane house', 'Crane'], ['Gatehouse', 'Barricade gate'], ['Wall tower', 'Watch post'], ['Exchange', 'Trading arcade'], ['Mint', 'Strongroom'], ['Chapel of ease', 'Chapel'], ['Lych-gate', 'Graveyard gate'], ['Friary', 'Mission'],
    ['Market place', 'Trade yard'], ['Corn market', 'Grain market'], ['Cloth market', 'Rag market'], ['Haymarket', 'Fuel market'], ['Timber market', 'Salvage market'], ['Butter market', 'Tins market'], ['Horse fair', 'Beast pens'],
    ['cordwainers', 'boot menders'], ['weavers', 'rag weavers'], ['bakers', 'flatbread cooks'], ['coopers', 'barrel makers'], ['fishmongers', 'fish smokers'], ['chandlers', 'lamp sellers']],
  eastern: [['Without', 'Outside the Walls'], ['Cathedral', 'Grand temple'], ['Castle keep', 'Citadel'], ['Castle hall', 'Citadel hall'], ['Castle', 'Citadel'], ['castle', 'citadel'], ['Market cross', 'Stone lantern'], ['Market house', 'Market pavilion'], ['Cloth hall', 'Silk hall'], ['Town hall belfry', 'Drum tower'], ['Tower house', 'Watchtower house'], ['Great house', 'Great residence'], ['Grammar school', 'Academy'], ['Almshouses', 'Charity hall'], ['Tithe barn', 'Granary'], ['Exchange', 'Money house'], ['Chapel of ease', 'Shrine'], ['Bridge chapel', 'Bridge shrine'], ['Lych-gate', 'Temple gate'],
    ['Corn market', 'Rice market'], ['Wool market', 'Silk market'], ['Butter market', 'Tea market'], ['cordwainers', 'shoemakers'], ['fishmongers', 'fish sellers'], ['chandlers', 'candle makers']],
};
LATER.twenties = [['Windmill', 'Old mill'], ['Market cross', 'Fountain square'], ['fishmongers', 'fish shops'], ['weavers', 'haberdashers'], ['chandlers', 'radio shops'], ['smiths', 'motor garages'], ...LATER.modern];
for (const [k, more] of Object.entries(LATER)) { const has = new Set(WORDS[k].map(([a]) => a)); for (const w of more) if (!has.has(w[0])) { has.add(w[0]); WORDS[k].push(w); } }
const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The frontier has no radios or motors yet (Genesys playtest, 2027-01-01: the general store read "Radio shop").
{ const own = { chandlers: 'general stores', smiths: 'blacksmiths', weavers: 'dry goods stores', coopers: 'cooperages', tanners: 'saddlers', fishmongers: 'butchers',
  // nor high schools and apartment blocks (whole Genesys game, 2027-01-02)
  'Grammar school': 'Schoolhouse', 'Tower house': 'Boarding house', 'Castle keep': 'Jailhouse', 'Castle hall': 'Jailhouse', Castle: 'Jailhouse', castle: 'jailhouse', Bathhouse: 'Bathhouse', 'Market cross': 'Water trough', 'Cloth hall': 'Dry goods hall', 'Winding house': 'Hoist house', 'Cattle market': 'Cattle pens', 'Haymarket': 'Feed market', 'Poultry market': 'Poultry market', 'Timber market': 'Lumber yard', 'Butter market': 'Butter market', 'Horse fair': 'Horse corral' }; WORDS.western = WORDS.twenties.map(([a, b]) => [a, own[a] ?? b]); }
// a Japanese town's wards: the machi of a castle town (the planner's saints become these)
WARDS.japanese = (n, h) => ['Kaji-machi', 'Kon\'ya-machi', 'Uo-machi', 'Tera-machi', 'Samurai-yashiki', 'Honmachi', 'Shinmachi', 'Kawara-machi', 'Daiku-machi', 'Sakana-machi', 'Kome-machi', 'Hatago-machi'][h % 12];
// a Japanese castle town's own names (builder playtest 2027-01-01: a yamen, a charity hall, butchers and a tannery read as China)
WORDS.japanese = [...WORDS.eastern, ['Cathedral', 'Great temple'], ['Great church', 'Great temple'], ['Parish church', 'Buddhist temple'], ['parish church', 'Buddhist temple'], ['Churchyard', 'Temple graveyard'], ['Chapel of ease', 'Shinto shrine'], ['Bridge chapel', 'Bridge shrine'], ['Lych-gate', 'Temple gate'], ['Abbey', 'Temple'], ['Friary', 'Temple'],
  ['Town hall', 'Magistrate\'s office'], ['town hall', 'magistrate\'s office'], ['Guildhall', 'Merchants\' hall'], ['Castle keep', 'Castle keep'], ['Castle', 'Castle'], ['Market cross', 'Notice board'], ['Town hall belfry', 'Fire lookout tower'], ['Town gate', 'Ward gate'],
  ['Inn', 'Hatago inn'], ['inn', 'hatago inn'], ['Brewhouse', 'Sake brewery'], ['Bathhouse', 'Public bathhouse'], ['Almshouses', 'Temple relief house'], ['Almshouse', 'Temple relief house'], ['Hospital', 'Physician\'s house'], ['Grammar school', 'Terakoya school'], ['Exchange', 'Money-changer'], ['Mint', 'Money-changer\'s vault'],
  ['Tannery', 'Dye house'], ['Tanner Row', 'Dyers\' street'], ['shambles', 'fishmongers'], ['Shambles', 'Fish market'], ['butchers', 'fishmongers'], ['High Street', 'Main street'], ['Back yards', 'Back gardens'], ['mercers', 'kimono merchants'], ['drapers', 'cloth merchants'], ['Corn market', 'Rice market'], ['Butter market', 'Tea market']];
// a Korean town's wards: the -dong of a Joseon town (the planner's saints become these)
WARDS.korean = (n, h) => ['Jongno-dong', 'Sajik-dong', 'Cheonggye-dong', 'Namchon', 'Bukchon', 'Jangteo-dong', 'Dongmun-dong', 'Seomun-dong', 'Sinchon', 'Baekja-dong', 'Yakjeon-dong', 'Hyanggyo-dong'][h % 12];
WORDS.korean = [...WORDS.eastern, ['Abbey', 'Mountain temple'], ['Friary', 'Hermitage'], ['Guild hall', 'Merchants’ hall'], ['Guildhall', 'Merchants’ hall'], ['Cathedral', 'Great Buddhist temple'], ['Castle keep', 'Government seat'], ['Castle hall', 'Government hall'], ['Castle', 'Government seat'], ['castle', 'government seat'], ['Parish church', 'Buddhist temple'], ['parish church', 'Buddhist temple'], ['Great church', 'Great temple'], ['Town hall', 'Magistrate\'s office'], ['town hall', 'magistrate\'s office'], ['Market cross', 'Jangseung posts'], ['Inn', 'Jumak'], ['inn', 'jumak'], ['Grammar school', 'Hyanggyo school'], ['Academy', 'Seowon academy'], ['Money house', 'Money-changer'], ['Citadel', 'Government seat'], ['citadel', 'government seat'], ['Drum tower', 'Bell pavilion'], ['Stone lantern', 'Jangseung posts'], ['Silk merchants', 'silk and ramie merchants']];
// Samurai Japan (kit variant 'japanese'): the eastern town's frames and paper walls, but no town wall (castle towns had
// none), dark wood doors for the red, paper lanterns warm rather than red, indigo curtains; it builds as the eastern kit
KITS.japanese = { ...KITS.eastern, as: 'eastern', folk: 'japanese', walls: 'none', stele: false, lampC: 0xffc080, lift: .06, fence: 'bamboo', noren: true,
  gt: { ...KITS.eastern.gt, main: 'path', street: 'path', square: 'path', alley: 'dirt' },   // Edo streets and market grounds were packed earth, swept and sprinkled, not flagged (Japan walk-in panel 2027-01-01)   // eaves nearly straight, gardens behind bamboo fences, not the walled Chinese court (polish r2 2027-01-01)
  mats: (day) => ({ ...KITS.eastern.mats(day), door: pmat(0x3a2a20, { rough: .6 }), wood: pmat(0x3a2a20, { rough: .6 }), lamp: pmat(0xfff0d8, { emissive: 0xffb060, ei: day ? .4 : 2.2 }),
    cloth_red: pmat(0x30508a, { rough: .8 }), cloth_teal: pmat(0x3a4a5a, { rough: .8 }), cloth_ochre: pmat(0xb89a5a, { rough: .8 }), bamboo: pmat(0x8a7e5a, { rough: .8 }),
    // grey kawara, not the eastern brown tile
    roof_terra: tmat(G.tile('#5a5e66', '#4a4e56', '#383c44'), { rough: .6 }), roof_slate: tmat(G.tile('#54585e', '#44484e', '#34383e'), { rough: .6 }), roof_brown: tmat(G.tile('#5e6168', '#4c4f56', '#3c3f46'), { rough: .6 }), roof_thatch: tmat(G.tile('#8a7a5a', '#7a6a4e', '#5a4a34'), { rough: .9 }) }) };

// Joseon Korea (kit variant 'korean'): the eastern town's frames and walls (Joseon towns were walled, and hanok stand in walled yards), but
// unpainted brown timber rather than red lacquer (dancheong paint was for palaces and temples), white hanji windows, grey giwa roofs with a gentle lift
// at the corners, thatched choga for the poor, warm silk lanterns, indigo and white cloth; it builds as the eastern kit
KITS.korean = { ...KITS.eastern, as: 'eastern', folk: 'korean', stele: false, lampC: 0xffc888, lift: .1,
  mats: (day) => ({ ...KITS.eastern.mats(day), door: pmat(0x5a4030, { rough: .7 }), wood: pmat(0x6a4a32, { rough: .7 }), beam: pmat(0x5a3e2a, { rough: .75 }), lamp: pmat(0xfff4e0, { emissive: 0xffc070, ei: day ? .4 : 2.2 }),
    cloth_red: pmat(0x6a4a32, { rough: .7 }), cloth_teal: pmat(0x2e3e62, { rough: .8 }), cloth_ochre: pmat(0xe8e2d2, { rough: .8 }),   // the eastern red posts and frames in plain brown timber
    roof_terra: tmat(G.tile('#62666c', '#52565c', '#40444a'), { rough: .6 }), roof_slate: tmat(G.tile('#5a5e64', '#4a4e54', '#383c42'), { rough: .6 }), roof_brown: tmat(G.tile('#666a70', '#54585e', '#42464c'), { rough: .6 }), roof_thatch: tmat(G.tile('#5e6268', '#4e5258', '#3c4046'), { rough: .6 }) }) };   // the eastern gate roofs use this key: grey giwa too

// Viking north (kit variant 'norse'): longhouses of dark upright boards under turf and split-shingle roofs, no chimneys (a smoke hole), no
// town wall (the ring fort is the overworld's castle), streets of beaten earth with plank walks, the medieval townsfolk (polish r2 2027-01-01)
KITS.norse = { folk: 'medieval', doorLit: true, low: 1, walls: 'none', roof: 'pitch', timber: false, jetty: false, shutters: false, dormers: false, chimney: 'none', ale: false, flowers: false, balc: false, fascia: false, cellar: false, stele: false, lampC: 0xffa050,
  tint: { grass: 0x7a9658, field: 0x8a8a52 },
  gt: { square: 'cobble', lane: 'cobble', main: 'pave', street: 'cobble', alley: 'cobble', quay: 'pave', road: 'cobble', bridge: 'pave', pier: 'pave' },
  ground: () => ({ cobble: tmat(G.dry('#6e5e48', '#64543e', '#4e4232'), { rough: 1 }), setts: tmat(G.dry('#6e5e48', '#64543e', '#4e4232'), { rough: 1 }), pave: tmat(G.staves('#7a6246', '#6c5640', '#8a7050', '#3e3024'), { rough: .95 }), path: tmat(G.dry('#766650', '#6a5a46', '#544838')) }),
  mats: (day) => { const wall = tmat(G.staves('#5e4634', '#50392a', '#6e5440', '#2e2218')), wallB = tmat(G.staves('#6e5440', '#5e4634', '#7a6048', '#34281e')), turf = tmat(G.turf('#5e6e3e', '#6e7e48', '#4e5a34', '#6a5a3e'), { rough: 1 }), shingle = tmat(G.tile('#5a4a3a', '#4e4032', '#3a3028'), { rough: .95 });
    return { plaster_cream: wall, plaster_ochre: wallB, plaster_rose: wall, plaster_white: wallB, brick: wall, brick_old: wallB,
      ashlar: wallB, ashlar_dark: wall, stone: tmat(G.concrete('#7e7a72', '#74706a', '#64605a')),   // halls and hofs of upright staves too, not stone (Pixelforge round 13)
      beam: pmat(0x2e2218, { rough: .9 }), wood: pmat(0x5a4230, { rough: .9 }), door: tmat(G.staves('#4a3626', '#3e2e20', '#56402e', '#22180e')),
      roof_terra: turf, roof_thatch: turf, roof_brown: turf, roof_slate: shingle, ridge_terra: pmat(0x4e5a34, { rough: 1 }), ridge_thatch: pmat(0x4e5a34, { rough: 1 }), ridge_brown: pmat(0x4e5a34, { rough: 1 }), ridge_slate: pmat(0x3a2e24, { rough: .9 }),
      shutter_g: tmat(G.staves('#4a3626', '#3e2e20', '#56402e', '#22180e')), shutter_b: tmat(G.staves('#4a3626', '#3e2e20', '#56402e', '#22180e')), shutter_r: tmat(G.staves('#6a3a2a', '#5a3022', '#7a4432', '#2a1810')),
      glass: pmat(0x1e1a16, { rough: .9 }), glass_lit: pmat(0x3a2410, { emissive: 0xff9a40, ei: day ? 0 : 1.3, rough: .6 }),   // shuttered openings, no glass
      lamp: pmat(0xffd8a0, { emissive: 0xff9a40, ei: day ? .3 : 2 }), iron: pmat(0x3a3430, { rough: .7, metal: .2 }), lead: pmat(0x5a5048, { rough: .8 }),
      cloth_red: pmat(0x8a3a2a, { rough: .95 }), cloth_teal: pmat(0x3a5060, { rough: .95 }), cloth_green: pmat(0x4a5a3a, { rough: .95 }), cloth_ochre: pmat(0xa88a4a, { rough: .95 }), cloth_linen: pmat(0xccbea0, { rough: .95 }) }; },
};
// Arabian Nights (kit variant 'arabian'): whitewash and sun-dried mud brick under flat roofs with parapets, carved wooden screens for
// shutters, a mud-brick town wall round the medina, sandy lanes and sandstone squares, dry scrub in the gardens (polish r2 2027-01-01)
KITS.arabian = { folk: 'medieval', doorLit: true, walls: 'ring', roof: 'flat', timber: false, jetty: false, shutters: true, dormers: false, chimney: 'none', ale: false, flowers: false, balc: false, fascia: false, cellar: false, stele: false, lampC: 0xffb050,
  tint: { grass: 0xa89a62, field: 0x9a8a56 },
  gt: { square: 'pave', lane: 'cobble', main: 'setts', street: 'cobble', alley: 'cobble', quay: 'pave', road: 'cobble', bridge: 'pave' },
  ground: () => ({ setts: tmat(G.slabs('#c8ae84', '#bca278', '#9a8260', 32), { rough: .95 }), cobble: tmat(G.dry('#c4a87c', '#b89c70', '#9a8058'), { rough: 1 }), pave: tmat(G.slabs('#d0b88e', '#c4ac82', '#a08a66', 16), { rough: .95 }),
    path: tmat(G.dry('#c8ae84', '#bca278', '#a08660')), grass: tmat(G.dry('#b4a070', '#a89464', '#8a784e')) }),
  mats: (day) => ({ plaster_cream: tmat(G.paint('#ece4d2', '#e2dac8', '#f4ecdc')), plaster_white: tmat(G.paint('#f2ede2', '#e8e2d6', '#faf6ec')), plaster_ochre: tmat(G.paint('#c8a070', '#bc9466', '#d2aa7c')), plaster_rose: tmat(G.paint('#d2a88a', '#c69c7e', '#dcb296')),
    brick: tmat(G.brick('#b48c62', '#a07a52', '#c49c70', '#a88a66')), brick_old: tmat(G.brick('#a07c58', '#8e6c4a', '#b08a64', '#98805e')),
    ashlar: tmat(G.paint('#c4a478', '#b8986c', '#cead82')), ashlar_dark: tmat(G.paint('#ae8e64', '#a2825a', '#b8986e')), stone: tmat(G.paint('#c4a478', '#b8986c', '#cead82')),
    beam: pmat(0x5a3e28, { rough: .8 }), wood: pmat(0x6a4a30, { rough: .8 }), door: pmat(0x3a5a6a, { rough: .6 }),
    roof_flat: tmat(G.felt('#c0a47c', '#b49870', '#cab088'), { rough: 1 }), parapet: tmat(G.paint('#ece4d2', '#e2dac8', '#f4ecdc')),
    roof_terra: tmat(G.tile('#c0a47c', '#b49870', '#9a8060'), { rough: 1 }), roof_slate: tmat(G.tile('#c0a47c', '#b49870', '#9a8060'), { rough: 1 }), roof_brown: tmat(G.tile('#b89c74', '#ac9068', '#927a58'), { rough: 1 }), roof_thatch: tmat(G.fronds('#8a7a50', '#7a6a44', '#5a4e32'), { rough: 1 }),
    ridge_terra: pmat(0x9a8060), ridge_slate: pmat(0x9a8060), ridge_brown: pmat(0x927a58), ridge_thatch: pmat(0x5a4e32),
    shutter_g: tmat(G.shoji()), shutter_b: tmat(G.shoji()), shutter_r: tmat(G.shoji()),   // latticed screens (the shoji grid, recoloured below)
    glass: pmat(0x2a2420, { rough: .8 }), glass_lit: pmat(0x3a2a14, { emissive: 0xffb050, ei: day ? 0 : 1.4, rough: .5 }),
    lamp: pmat(0xffe0a0, { emissive: 0xffa040, ei: day ? .4 : 2.2 }), iron: pmat(0x3a3430, { rough: .6, metal: .3 }), lead: pmat(0x8a6a3a, { rough: .4, metal: .5 }),
    cloth_red: pmat(0xa0302a, { rough: .9 }), cloth_teal: pmat(0x2a6a7a, { rough: .9 }), cloth_green: pmat(0x3a6a4a, { rough: .9 }), cloth_ochre: pmat(0xc8902a, { rough: .9 }), cloth_linen: pmat(0xe8dcc0, { rough: .9 }) }),
};
{ const m0 = KITS.arabian.mats; KITS.arabian.mats = (day) => { const o = m0(day); for (const k of ['shutter_g', 'shutter_b', 'shutter_r']) o[k].color.setHex(k === 'shutter_g' ? 0x7a5a3a : k === 'shutter_b' ? 0x5a7a86 : 0x8a5a3a); return o; }; }
// Pirate Isles (kit variant 'pirate'): a Caribbean port: plastered houses in faded coral, yellow, turquoise and white, red clay pantiles and
// palm thatch, bright shutters, no town wall (the star fort is the overworld's castle), sandy lanes and worn cobbles (polish r2 2027-01-01)
KITS.pirate = { folk: 'medieval', doorLit: true, walls: 'none', roof: 'pitch', timber: false, jetty: false, shutters: true, dormers: false, chimney: 'none', ale: true, flowers: true, balc: true, fascia: false, cellar: false, stele: false, lampC: 0xffb060,
  tint: { grass: 0x6aa04a, field: 0x7a9a48 },
  gt: { square: 'setts', lane: 'cobble', main: 'setts', street: 'setts', alley: 'cobble', quay: 'pave', road: 'cobble', bridge: 'pave', pier: 'floor_wood' },
  ground: () => ({ setts: tmat(G.setts('#9a948a', '#8e887e', '#a8a296', '#6a665e'), { rough: .9 }), cobble: tmat(G.dry('#d2c09a', '#c6b48e', '#a89670'), { rough: 1 }), pave: tmat(G.slabs('#a8a296', '#9c968a', '#7a766c', 32)), path: tmat(G.dry('#dac8a2', '#cebc96', '#b0a07c')) }),
  mats: (day) => ({ plaster_cream: tmat(G.paint('#e8c86a', '#dcbc60', '#f0d27a')), plaster_ochre: tmat(G.paint('#e08a6a', '#d47e60', '#ea987a')), plaster_rose: tmat(G.paint('#6ab4ae', '#60a8a2', '#7ac0ba')), plaster_white: tmat(G.paint('#f0ebe0', '#e6e0d4', '#f8f4ea')),
    brick: tmat(G.paint('#c87a8a', '#bc6e7e', '#d2889a')), brick_old: tmat(G.paint('#8ab46a', '#7ea860', '#96c078')),
    ashlar: tmat(G.concrete('#c8bca4', '#bcb098', '#a89c84', true)), ashlar_dark: tmat(G.concrete('#a89c84', '#9c9078', '#887c66', true)), stone: tmat(G.concrete('#c8bca4', '#bcb098', '#a89c84')),
    beam: pmat(0x4a3424, { rough: .8 }), wood: pmat(0xf0e8d8, { rough: .6 }), door: pmat(0x2a5a6a, { rough: .6 }),
    roof_terra: tmat(G.tile('#b0503a', '#9a4430', '#7e3626'), { rough: .85 }), roof_brown: tmat(G.tile('#a05a40', '#8c4e36', '#723e2a'), { rough: .85 }), roof_slate: tmat(G.tile('#b0503a', '#9a4430', '#7e3626'), { rough: .85 }), roof_thatch: tmat(G.fronds('#9a8a58', '#8a7a4c', '#665a38'), { rough: 1 }),
    ridge_terra: pmat(0x7e3626, { rough: .8 }), ridge_brown: pmat(0x723e2a, { rough: .8 }), ridge_slate: pmat(0x7e3626, { rough: .8 }), ridge_thatch: pmat(0x665a38, { rough: 1 }),
    shutter_g: tmat(G.siding('#3a8a6a', '#2e7e5e', '#1e5a42')), shutter_b: tmat(G.siding('#2a6a9a', '#1e5e8e', '#144468')), shutter_r: tmat(G.siding('#c04a3a', '#b43e2e', '#86281c')),
    glass: pmat(0x2a3438, { rough: .4, metal: .1 }), glass_lit: pmat(0x3a2a18, { emissive: 0xffb060, ei: day ? 0 : 1.4, rough: .4 }),
    lamp: pmat(0xffe0a0, { emissive: 0xffa848, ei: day ? .3 : 2 }), iron: pmat(0x2e2a28, { rough: .6, metal: .3 }), lead: pmat(0x6a6058, { rough: .7, metal: .2 }),
    cloth_red: pmat(0xb0382a, { rough: .9 }), cloth_teal: pmat(0x2a7a8a, { rough: .9 }), cloth_green: pmat(0x3a7a4a, { rough: .9 }), cloth_ochre: pmat(0xd8a03a, { rough: .9 }), cloth_linen: pmat(0xf0e6d0, { rough: .9 }) }),
};
// Viking north, Arabian Nights and the Pirate Isles have their own words for the medieval planner's buildings (Pixelforge rounds 13-14:
// 'Parish church', 'Shambles' and a 'hospital of St John' in Arabia, a market cross on its square)
WORDS.norse = [['Cathedral', 'Great hof'], ['Great church', 'Great hof'], ['Parish church', 'Hof'], ['parish church', 'hof'], ['Parish', 'District'], ['Church', 'Hof'], ['church', 'hof'], ['Churchyard', 'Grave mounds'], ['Abbey', 'Sacred grove'], ['Abbey ruins', 'Old grove'], ['Friary', 'Sacred grove'], ['Chapel of ease', 'Shrine stone'], ['Bridge chapel', 'Bridge stone'], ['Lych-gate', 'Grave gate'], ['Castle keep', 'Jarl\'s hall'], ['Castle hall', 'Jarl\'s hall'], ['Castle', 'Ring fort'], ['castle', 'ring fort'], ['Town hall belfry', 'Watch tower'], ['Town hall', 'Thing mound'], ['Guildhall', 'Mead hall'], ['Inn', 'Guest hall'], ['Brewhouse', 'Mead house'], ['Hospital', 'Healer\'s house'], ['Almshouse', 'Poor house'], ['Almshouses', 'Poor houses'], ['almshouse', 'poor house'], ['Market cross', 'Rune stone'], ['Market square', 'Market field'], ['Market place', 'Market field'], ['Market house', 'Trading booths'], ['High Street', 'Plank road'], ['Shambles', 'Slaughter yard'], ['shambles', 'slaughter yard'], ['Town gate', 'Rampart gate'], ['Outside the walls', 'Beyond the rampart'], ['Without', 'Beyond the rampart'], ['Wall lane', 'Rampart lane'], ['Wall tower', 'Rampart tower'], ['Gatehouse', 'Rampart gate'], ['Windmill', 'Quern house'], ['Water mill', 'Mill'], ['Fulling mill', 'Fulling shed'], ['Tenter ground', 'Drying field'], ['Winding house', 'Well house'], ['Crane house', 'Boat shed'], ['Grammar school', 'Skald\'s house'], ['Great house', 'Jarl\'s longhouse'], ['Tower house', 'Longhouse'], ['Mint', 'Silversmith'], ['Exchange', 'Hacksilver scales'], ['Weigh house', 'Scales'], ['Cloth hall', 'Wool house'], ['Bathhouse', 'Bath house'], ['Common bakehouse', 'Bake house'], ['Tithe barn', 'Jarl\'s barn'], ['Bell Street', 'Hall Street'], ['Smiths’ Street', 'Smiths’ Row'], ['Corn market', 'Grain market'], ['Butter market', 'Fish market'], ['goldsmiths', 'silversmiths'], ['mercers', 'cloth traders'], ['drapers', 'cloth traders'], ['cordwainers', 'shoemakers'], ['chandlers', 'tallow makers']];
WARDS.norse = (n, h) => ['Bergstead', 'Ravnsholt', 'Strandgard', 'Mosfell', 'Hvitanes', 'Eikund', 'Skogheim', 'Brekka', 'Vik', 'Haugar', 'Nordgard', 'Sandvik'][h % 12];
WORDS.arabian = [['Cathedral', 'Great mosque'], ['Great church', 'Great mosque'], ['Parish church', 'Mosque'], ['parish church', 'mosque'], ['Parish', 'Quarter'], ['Church', 'Mosque'], ['church', 'mosque'], ['Churchyard', 'Cemetery'], ['Abbey', 'Sufi lodge'], ['Abbey ruins', 'Ruined ribat'], ['Friary', 'Zawiya'], ['Chapel of ease', 'Masjid'], ['Bridge chapel', 'Bridge shrine'], ['Lych-gate', 'Cemetery gate'], ['Castle keep', 'Qasr'], ['Castle hall', 'Diwan hall'], ['Castle', 'Citadel'], ['castle', 'citadel'], ['Town hall belfry', 'Minaret'], ['Town hall', 'Qadi\'s court'], ['Guildhall', 'Diwan'], ['Inn', 'Caravanserai'], ['Brewhouse', 'Coffee house'], ['Hospital', 'Bimaristan'], ['Almshouse', 'Waqf house'], ['Almshouses', 'Waqf houses'], ['almshouse', 'waqf house'], ['Market cross', 'Fountain'], ['Market square', 'Maidan'], ['Market place', 'Souk'], ['Market house', 'Covered souk'], ['High Street', 'Souk street'], ['Shambles', 'Butchers’ souk'], ['shambles', 'butchers’ souk'], ['Cloth hall', 'Qaysariyya'], ['Cloth market', 'Cloth souk'], ['Corn market', 'Grain souk'], ['Wool market', 'Wool souk'], ['Fish market', 'Fish souk'], ['Cattle market', 'Camel market'], ['Horse fair', 'Horse market'], ['Butter market', 'Spice souk'], ['Haymarket', 'Fodder souk'], ['Timber market', 'Timber souk'], ['Poultry market', 'Bird souk'], ['Exchange', 'Money changers'], ['Mint', 'Dar al-Darb'], ['Weigh house', 'Qabban'], ['Great house', 'Palace'], ['Tower house', 'Courtyard house'], ['Grammar school', 'Madrasa'], ['Common bakehouse', 'Bakery'], ['Bathhouse', 'Hammam'], ['Tithe barn', 'Granary'], ['Town gate', 'Bab'], ['Without', 'Outside the gates'], ['Tanner Row', 'Tanners’ Souk'], ['Smiths’ Street', 'Coppersmiths’ Souk'], ['Bell Street', 'Lamp Street'], ['Gatehouse', 'Gate tower'], ['Windmill', 'Waterwheel'], ['Water mill', 'Noria'], ['Fulling mill', 'Dyers’ vats'], ['Crane house', 'Dock crane'], ['Winding house', 'Well house'], ['Tenter ground', 'Drying yard'], ['Back yards', 'Courtyards'], ['mercers', 'silk merchants'], ['drapers', 'cloth merchants'], ['cordwainers', 'slipper makers'], ['chandlers', 'lamp sellers']];
WARDS.arabian = (n, h) => ['Bab al-Bahr', 'Harat al-Attarin', 'Harat al-Suq', 'Darb al-Ahmar', 'Bab al-Nasr', 'Harat al-Bustan', 'Bab al-Sharq', 'Harat al-Qasr', 'Darb al-Saghir', 'Harat al-Nahhasin', 'Harat al-Warraqin', 'Harat al-Rumayla'][h % 12];
WORDS.pirate = [['Castle keep', 'Fort'], ['Castle hall', 'Fort'], ['Castle', 'Fort'], ['castle', 'fort'], ['Town hall belfry', 'Signal tower'], ['Town hall', 'Governor’s house'], ['Guildhall', 'Customs house'], ['Inn', 'Tavern'], ['Brewhouse', 'Rum distillery'], ['Hospital', 'Sailors’ hospital'], ['Almshouse', 'Seamen’s rest'], ['Almshouses', 'Seamen’s rests'], ['Market cross', 'Pillory'], ['Market house', 'Market shed'], ['High Street', 'Harbour Street'], ['Shambles', 'Butchers’ stalls'], ['shambles', 'butchers’ stalls'], ['Tithe barn', 'Warehouse'], ['Cloth hall', 'Warehouse'], ['Wool market', 'Sugar market'], ['Corn market', 'Produce market'], ['Butter market', 'Fruit market'], ['Haymarket', 'Tobacco market'], ['Exchange', 'Prize court'], ['Weigh house', 'Customs scales'], ['Windmill', 'Sugar mill'], ['Water mill', 'Sugar mill'], ['Fulling mill', 'Cooperage'], ['Abbey', 'Mission'], ['Abbey ruins', 'Old mission'], ['Friary', 'Mission'], ['Town gate', 'Fort gate'], ['Gatehouse', 'Fort gate'], ['Wall tower', 'Bastion'], ['Outside the walls', 'Outside the fort'], ['Without', 'Outside the fort'], ['Grammar school', 'Chapel school'], ['Great house', 'Planter’s house'], ['Tower house', 'Merchant’s house'], ['Tanner Row', 'Tar Row'], ['Crane house', 'Careening wharf'], ['Tenter ground', 'Sail yard'], ['Winding house', 'Cistern house'], ['Lych-gate', 'Churchyard gate'], ['mercers', 'slop sellers'], ['drapers', 'sailcloth sellers'], ['chandlers', 'ship chandlers'], ['weavers', 'sailmakers']];
// (the Pirate Isles keep their saints: a colonial port's parish church was St Peter's or St Paul's)
// the fallen town (zombie, frozen, flooded): the camps and strongpoints survivors made of it (builder playtest 2027-01-01:
// a school settlement's list named the shambles, almshouses, a tannery and the Hospital of St John); the words come after
// the modern town's, since the last pair for a word wins
WARDS.fallen = (n, h) => ['School Camp', 'Mall Camp', 'Depot Camp', 'Church Camp', 'North Barricade', 'South Barricade', 'Old Estate', 'Rooftops', 'Safe Zone', 'Quarantine Zone', 'Burnt Blocks', 'Car Park Camp'][h % 12];
WORDS.fallen = [...WORDS.modern, ['Shambles', 'Salvage market'], ['shambles', 'salvage traders'], ['Butchers', 'Salvage market'], ['butchers', 'salvage traders'], ['Almshouses', 'Shelter'], ['Almshouse', 'Shelter'], ['Sheltered homes', 'Shelter'], ['Care home', 'Shelter'],
  ['Tannery', 'Scrap yard'], ['Leather works', 'Scrap yard'], ['Hospital', 'Field hospital'], ['Town gate', 'Barricade gate'], ['Town gateway', 'Barricade gate'], ['Gatehouse', 'Barricade gate'], ['Gateway', 'Barricade gate'], ['Wall tower', 'Lookout'], ['Lookout tower', 'Lookout'], ['Wall lane', 'Barricade lane'], ['Ring road', 'Barricade lane'],
  ['Outside the walls', 'Outside the barricade'], ['Outskirts', 'Outside the barricade'], ['Grammar school', 'School camp'], ['High school', 'School camp'], ['Bathhouse', 'Wash house'], ['Spa', 'Wash house'], ['Inn', 'Bunkhouse'], ['Hotel', 'Bunkhouse'], ['Town hall', 'Council house'], ['City hall', 'Council house'], ['Guildhall', 'Council house'], ['City offices', 'Council house'],
  ['Market place', 'Trade yard'], ['Central Plaza', 'Trade yard'], ['Exchange', 'Trade post'], ['Bank', 'Trade post'], ['Brewhouse', 'Still'], ['Brewery', 'Still'], ['Friary', 'Mission'], ['Tithe barn', 'Food store'], ['Storage barn', 'Food store']];
// a frontier town's parts: the depot, the stockyards, the row of saloons
WARDS.western = (n, h) => ['Depot Side', 'Stockyards', 'Saloon Row', 'Front Street', 'Livery End', 'Church Hill', 'Mission Side', 'Creek Bottom', 'Mine Road', 'Tent Town', 'Cattle Pens', 'Bank Corner'][h % 12];
for (const [k, words] of Object.entries(WORDS)) { if (!KITS[k]) continue; const ward = WARDS[k];
  // whole words only, the longest first ('Churchyard' before 'Church', never 'Inn' inside 'Inner'), in one pass: a
  // word put in is never put again (an 'Exchange plaza' is no 'Credit bank plaza')
  const by = new Map(words), any = new RegExp('(?<![A-Za-z])(?:' + [...by.keys()].sort((a, b) => b.length - a.length).map(esc).join('|') + ')(?![A-Za-z])', 'g');
  KITS[k].rename = (s) => { if (typeof s !== 'string' || !s) return s;
    const o = ward || k === 'modern' ? s.replace(/\b(?:St\.? ([A-Z][a-z]+)|All Saints|Holy Trinity)( [2-9](?!\d))?(?![’'])/g, (m, n, again = '') => { const saint = m.slice(0, m.length - again.length), real = k === 'modern' || k === 'twenties' ? realWard(SAINTS.indexOf(n || saint), +again) : undefined; return real ?? (real === null || !ward ? m : ward(n || saint, hashOf(n || saint)) + again); }) : s;
    return o.replace(any, (m) => realWord(m) ?? by.get(m)); }; }

// An eastern roof slope: the four corners eave-left A, eave-right B, ridge-right C, ridge-left D (as a flat slope would
// have them); between the wall line (o.vw, the share of the slope that overhangs the wall) and the ridge the slope sags,
// and its eave sweeps up toward both ends. emit(p0, p1, p2, p3) draws a cell.
export const sagOf = (v, vw = .2, rise = 1) => v <= vw ? 0 : -.16 * rise * Math.sin(Math.PI * (v - vw) / (1 - vw));
export function sweptSlope(emit, A, B, C, D, o = {}) {
  const lenU = A.distanceTo(B), NU = Math.max(4, Math.round(lenU * 3)), NV = 5, lift = o.lift ?? .3, reach = Math.min(1, lenU / 2), rise = Math.abs(D.y - A.y), vw = o.vw ?? .2;
  const at = (u, v) => { const p = A.clone().lerp(B, u).lerp(D.clone().lerp(C, u), v), e = Math.max(0, 1 - Math.min(u, 1 - u) * lenU / reach);
    p.y += sagOf(v, vw, rise) + lift * e * e * Math.max(0, 1 - v / Math.max(vw * 2, .35)); return p; };
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const u0 = i / NU, u1 = (i + 1) / NU, v0 = j / NV, v1 = (j + 1) / NV;
    emit(at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)); }
}
// the gable wall under a swept roof: its top follows the sag. base0/base1 = the wall's eave corners, apex = its ridge point,
// e0/e1 = where the roof's eaves are (outside the wall) so the sag is measured the same way as on the slope
export function sweptGable(tri, base0, base1, apex, vw0, vw1, rise0) {
  const rise = rise0 ?? apex.y - base0.y, N = 6, pts = [base0];
  const side = (b, vw) => { const o = []; for (let k = 1; k < N; k++) { const t = k / N, p = b.clone().lerp(apex, t), v = vw + (1 - vw) * t; p.y += sagOf(v, vw, rise) - .02; o.push(p); } return o; };
  const L = side(base0, vw0), R = side(base1, vw1).reverse(), top = [base0, ...L, apex, ...R, base1], c = base0.clone().lerp(base1, .5);
  for (let k = 0; k < top.length - 1; k++) tri(c, top[k], top[k + 1]);
}

// a landmark tower's crown per setting, in place of the medieval spire: a tiered pagoda (eastern), a comm mast with a dish (space),
// a neon crown with an aerial (cyber). Returns the height it reaches above H, or 0 when the setting keeps the spire.
// D = { THREE, geo(key, g, m), cube(key, x0, y0, z0, x1, y1, z1, tw, th, skip), poly(key, pts, away) }, hw/hd = the tower top's half sizes
export function towerTop(kit, D, H, cx, cz, hw, hd, snow) {
  const { THREE, geo, cube, poly } = D, V = (x, y, z) => new THREE.Vector3(x, y, z), s0 = Math.min(hw, hd), M = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  // an eastern keep or gatehouse (tenshu, a gate pavilion): white-walled storeys, each under its own grey hipped skirt, no
  // battlements (Japan walk-in panel 2027-01-01: a crenellated European keep stood in a Japanese town)
  if (kit === 'tenshu') {
    const rk = snow ? 'roof_snow' : 'roof_slate', away = (y) => V(cx, y - 9, cz); let y = H, top = 0;
    cube(rk, cx - hw - .35, H - .05, cz - hd - .35, cx + hw + .35, H + .08, cz + hd + .35, 32, 32, '');   // the skirt over the ground storey
    for (let k = 0; k < 3; k++) {
      const w = s0 * (.86 - .2 * k), e = w + .42, i = w * .55, last = k === 2;
      cube('plaster_white', cx - w, y, cz - w, cx + w, y + .78, cz + w, 32, 32, 'b');
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cube('beam', cx + a * w - .05, y, cz + b * w - .05, cx + a * w + .05, y + .78, cz + b * w + .05, 16, 16, '');
      cube('beam', cx - w - .02, y + .3, cz - w - .02, cx + w + .02, y + .42, cz + w + .02, 16, 16, '');   // the window band
      const ey = y + .74, iy = y + (last ? 1.4 : 1.0), E = [V(cx - e, ey, cz - e), V(cx + e, ey, cz - e), V(cx + e, ey, cz + e), V(cx - e, ey, cz + e)];
      const In = last ? [V(cx - i * .5, iy, cz), V(cx + i * .5, iy, cz), V(cx + i * .5, iy, cz), V(cx - i * .5, iy, cz)] : [V(cx - i, iy, cz - i), V(cx + i, iy, cz - i), V(cx + i, iy, cz + i), V(cx - i, iy, cz + i)];
      for (let q = 0; q < 4; q++) poly(rk, [E[q], E[(q + 1) % 4], In[(q + 1) % 4], In[q]], away(iy));
      y = last ? iy : ey + .02; top = iy;
    }
    return top + .1 - H;
  }
  if (kit === 'eastern') {
    const rk = snow ? 'roof_snow' : 'roof_slate', away = (y) => V(cx, y - 9, cz); let y = H, top = 0;
    for (let k = 0; k < 3; k++) {
      const s = s0 * (1 - .2 * k), w = s * .78, e = w + .5, i = w * .62, last = k === 2;
      cube(k ? 'plaster_cream' : 'beam', cx - w, y, cz - w, cx + w, y + .62, cz + w, 32, 32, 'b');
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) cube('cloth_red', cx + a * w - .07, y, cz + b * w - .07, cx + a * w + .07, y + .62, cz + b * w + .07, 16, 16, '');
      const ey = y + .58, iy = y + (last ? 1.55 : .98), E = [V(cx - e, ey, cz - e), V(cx + e, ey, cz - e), V(cx + e, ey, cz + e), V(cx - e, ey, cz + e)];
      const In = last ? [0, 1, 2, 3].map(() => V(cx, iy, cz)) : [V(cx - i, iy, cz - i), V(cx + i, iy, cz - i), V(cx + i, iy, cz + i), V(cx - i, iy, cz + i)];
      for (let q = 0; q < 4; q++) sweptSlope((p0, p1, p2, p3) => { poly(rk, [p0, p1, p2, p3], away(iy)); poly('beam', [p0, p1, p2, p3].map((p) => p.clone().setY(p.y - .03)), V(cx, iy + 9, cz)); }, E[q], E[(q + 1) % 4], In[(q + 1) % 4], In[q], { vw: .18, lift: .32 });
      y = iy; top = iy;
    }
    for (let k = 0; k < 5; k++) geo('gold', new THREE.CylinderGeometry(.09 - k * .01, .09 - k * .01, .05, 8), M(cx, top + .1 + k * .16, cz));
    geo('gold', new THREE.CylinderGeometry(.025, .025, .9, 6), M(cx, top + .45, cz)); geo('gold', new THREE.SphereGeometry(.1, 8, 6), M(cx, top + .95, cz));
    return top + 1.05 - H;
  }
  if (kit === 'space') {
    cube(snow ? 'roof_snow' : 'roof_flat', cx - hw, H - .02, cz - hd, cx + hw, H + .06, cz + hd, 64, 64, '');
    geo('plant', new THREE.CylinderGeometry(s0 * .55, s0 * .7, .5, 12), M(cx, H + .3, cz));
    const mh = 3.4; geo('iron', new THREE.CylinderGeometry(.05, .08, mh, 6), M(cx, H + .55 + mh / 2, cz));
    for (const t of [.3, .55, .8]) geo('iron', new THREE.BoxGeometry(.7 - t * .4, .035, .035), M(cx, H + .55 + mh * t, cz));
    geo('plant', new THREE.SphereGeometry(.55, 14, 6, 0, Math.PI * 2, 0, Math.PI / 3).scale(1, .5, 1), new THREE.Matrix4().makeRotationX(-1.1).setPosition(cx, H + .55 + mh * .62, cz + .25));
    geo('lamp', new THREE.SphereGeometry(.09, 8, 6), M(cx, H + .6 + mh, cz)); return mh + .7;
  }
  if (kit === 'cyber') {
    const st = [[1, .9], [.72, .8], [.46, .7]]; let y = H;
    for (const [f, h] of st) { const a = hw * f, b = hd * f; cube('dark', cx - a, y, cz - b, cx + a, y + h, cz + b, 32, 32, 'b');
      const nk = f === 1 ? 'neon_cloth_teal' : f > .6 ? 'neon_cloth_red' : 'neon_cloth_ochre', t = .05;
      cube(nk, cx - a - .02, y + h - .14, cz - b - .02, cx + a + .02, y + h - .14 + t, cz - b, 16, 16, ''); cube(nk, cx - a - .02, y + h - .14, cz + b, cx + a + .02, y + h - .14 + t, cz + b + .02, 16, 16, '');
      cube(nk, cx - a - .02, y + h - .14, cz - b, cx - a, y + h - .14 + t, cz + b, 16, 16, ''); cube(nk, cx + a, y + h - .14, cz - b, cx + a + .02, y + h - .14 + t, cz + b, 16, 16, ''); y += h; }
    geo('iron', new THREE.CylinderGeometry(.03, .05, 2.2, 5), M(cx, y + 1.1, cz)); geo('neon_cloth_red', new THREE.SphereGeometry(.08, 6, 4), M(cx, y + 2.25, cz));
    return y - H + 2.3;
  }
  return 0;
}
