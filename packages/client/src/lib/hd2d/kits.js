// @ts-nocheck
// Interior kits by setting: the same planned house (interior.js) furnished and finished for its world.
// A kit swaps the interior scene's materials (walls, floors, frames, cloth) and the models of the household's
// furniture; anything a kit does not name (a trade's tools, a church fitting) keeps the medieval model.
// Kits: modern (a present-day flat), cyber (a neon-lit stack apartment), space (a station habitat),
// scrap (a post-collapse squat built from salvage), eastern (a wuxia courtyard house).
import * as THREE from 'three';
import { worksC, worksE } from './kits-works.js';
import { cloneGLB, plain } from './models.js';
import { easternFurniture } from './furnish.js';
import { twentiesPieces } from './twenties.js';

/** A period with rooms of its own over another kit's: the 1920s over the present day. A page shows one world, so each
 *  scene sets it for its world before it furnishes a room. */
let PERIOD = null;
export const setKitPeriod = (setting) => { PERIOD = setting === 'the_1920s' || setting === 'twenties' || setting === 'western' ? 'twenties' : null; };
export const kitPeriod = () => PERIOD;

/** Which kit a world furnishes its houses with, by its art family and its kit's id (null: the medieval interior). */
export function interiorKitFor(family, kitId) {
  if (kitId === 'cyberpunk') return 'cyber';
  if (kitId === 'zombie_outbreak' || kitId === 'nuclear_winter' || kitId === 'drowned_world') return 'modern';   // the overgrown town of today: homes of today inside, the 'fallen' exterior kit outside (townKitFor)
  switch (family) {
    case 'modern': case 'jazz_age': return 'modern';   // the 1920s' own pieces and finishes go over it (setKitPeriod, twenties.js)
    case 'scifi': return 'space';
    case 'wasteland': return 'scrap';
    case 'wuxia': return 'eastern';
    default: return null;
  }
}

/** The exterior kit a world's towns wear over their interior kit, where it has its own (null: the interior kit's): the 1920s
 *  streets over the modern flat, the overgrown town over the modern houses. */
export function townKitFor(family, kitId, variant) {
  if (variant === 'western' || kitId === 'wild_west') return 'western';
  if (variant === 'japanese' || kitId === 'feudal_japan') return 'japanese';
  if (variant === 'korean' || kitId === 'joseon_korea') return 'korean';
  if (['norse', 'arabian', 'pirate'].includes(variant)) return variant;   // fantasy interiors, the variant's own streets (extkits.js)
  if (kitId === 'norse_saga') return 'norse'; if (kitId === 'arabian_nights') return 'arabian'; if (kitId === 'pirate_isles') return 'pirate';
  if (family === 'jazz_age') return 'twenties';
  if (['overgrown', 'frozen', 'flooded'].includes(variant) || ['zombie_outbreak', 'nuclear_winter', 'drowned_world'].includes(kitId)) return 'fallen';
  return null;
}

// The modelled furniture (glb/*.json) each kit uses. A town loads its kit's once it stands; until then the kit's plain builders do.
const HOUSE_GLB = 'chair desk bed kingbed washstand settle cupboard closestool counter wardrobe dresser worktop stove bathtub shower privy capsule bunk forge lathe oven sideboard shelf pew loom rack sickbed chest sbench wheel mortar laver saunabench crate stillage stall table form hightable board bikerack cradle';
const SCRAP_OWN = new Set('bed kingbed desk washstand stove bathtub privy bunk forge sideboard sickbed'.split(' '));   // salvage pieces with a shape of their own
/** The model names a kit's rooms are furnished with. */
export function kitModels(name) {
  const civic = ['meatcase', 'meatrail', 'serverrack', 'ripperchair', 'medpod', 'shelving', 'palletrack', 'forklift', 'keyrack', 'trolley', 'wcstall'];
  if (!PAL[name]) return [];
  if (name === 'eastern') return ['bed', 'settle', 'cupboard', 'medchest', 'chair', 'counter', 'cradle'].map((n) => 'kit_eastern_' + n);
  return [...civic, ...HOUSE_GLB.split(' ').filter((n) => name !== 'scrap' || !SCRAP_OWN.has(n)).map((n) => 'kit_' + n)];
}

// ---------------------------------------------------------------- 32-texel pixel textures drawn here (one tile per world unit)
const TX = {};
function ptex(key, draw) {
  if (TX[key]) return TX[key];
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  let sd = 0; for (const ch of key) sd = (sd * 31 + ch.charCodeAt(0)) % 2147483647; sd = sd || 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const px = (col, X, Y, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(X, Y, w, h); };
  draw(px, rnd);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.__name = 'kit_' + key; return (TX[key] = t);
}
const speck = (px, rnd, cols, n) => { for (let i = 0; i < n; i++) px(cols[Math.floor(rnd() * cols.length)], Math.floor(rnd() * 32), Math.floor(rnd() * 32)); };
const TEX = {
  // painted plaster: a flat colour with faint roller texture
  paint: (base, a, b) => ptex('paint' + base, (px, rnd) => { px(base, 0, 0, 32, 32); speck(px, rnd, [a, b], 90); }),
  // wallpaper: thin vertical stripes over the paint
  paper: (base, stripe) => ptex('paper' + base + stripe, (px, rnd) => { px(base, 0, 0, 32, 32); for (let X = 0; X < 32; X += 8) { px(stripe, X, 0, 2, 32); px(stripe, X + 4, 0, 1, 32); } speck(px, rnd, [stripe], 20); }),
  // parquet: herring-free plank floor, four boards to a unit, staggered joints
  parquet: (a, b, line) => ptex('parquet' + a, (px, rnd) => { for (let i = 0; i < 4; i++) { px(i % 2 ? a : b, 0, i * 8, 32, 8); px(line, 0, i * 8 + 7, 32, 1); const j = (i * 13 + 5) % 32; px(line, j, i * 8, 1, 7);
    for (let k = 0; k < 10; k++) px(i % 2 ? b : a, Math.floor(rnd() * 32), i * 8 + 1 + Math.floor(rnd() * 5), 2 + Math.floor(rnd() * 4), 1); } }),
  // square tiles with grout
  tile: (a, b, grout, n = 2) => ptex('tile' + a + b + n, (px, rnd) => { const s = 32 / n; for (let ty = 0; ty < n; ty++) for (let tx = 0; tx < n; tx++) { px((tx + ty) % 2 ? a : b, tx * s, ty * s, s, s); px(grout, tx * s, ty * s + s - 1, s, 1); px(grout, tx * s + s - 1, ty * s, 1, s); }
    speck(px, rnd, [a, b], 60); }),
  // carpet: dense two-tone fleck
  carpet: (a, b, c) => ptex('carpet' + a, (px, rnd) => { px(a, 0, 0, 32, 32); speck(px, rnd, [b, c], 380); }),
  // poured concrete: grey with pits and a faint form-board seam
  concrete: (a, b, c) => ptex('concrete' + a, (px, rnd) => { px(a, 0, 0, 32, 32); speck(px, rnd, [b, c], 140); px(c, 0, 15, 32, 1); }),
  // metal deck panel with rivets and a seam
  panel: (a, b, c) => ptex('panel' + a, (px, rnd) => { px(a, 0, 0, 32, 32); px(b, 0, 0, 32, 1); px(b, 0, 0, 1, 32); px(c, 0, 31, 32, 1); px(c, 31, 0, 1, 32); for (const [X, Y] of [[3, 3], [28, 3], [3, 28], [28, 28]]) { px(c, X, Y); px(b, X - 1, Y - 1); }
    speck(px, rnd, [b], 30); }),
  // deck grating: dark slots between bars
  grate: (a, b) => ptex('grate' + a, (px) => { px(a, 0, 0, 32, 32); for (let Y = 2; Y < 32; Y += 4) px(b, 1, Y, 30, 2); px(b, 0, 0, 32, 1); }),
  // corrugated sheet: vertical ribs, rust streaks
  corr: (a, b, rust) => ptex('corr' + a, (px, rnd) => { for (let X = 0; X < 32; X++) px(X % 4 < 2 ? a : b, X, 0, 1, 32); for (let i = 0; i < 6; i++) { const X = Math.floor(rnd() * 32), Y = Math.floor(rnd() * 16); px(rust, X, Y, 1, 6 + Math.floor(rnd() * 12)); } speck(px, rnd, [rust], 40); }),
  // a viewport onto space: black with stars and a sliver of planet
  stars: () => ptex('stars', (px, rnd) => { px('#04060c', 0, 0, 32, 32); for (let i = 0; i < 14; i++) px(rnd() < .3 ? '#a8c8ff' : '#e8eef8', Math.floor(rnd() * 32), Math.floor(rnd() * 32), 1, 1); px('#2a4a7a', 22, 26, 10, 6); px('#3a6aa0', 25, 27, 7, 5); px('#6a9ac8', 28, 28, 4, 1); }),
  // tatami: woven straw with a dark cloth edge
  tatami: () => ptex('tatami', (px, rnd) => { px('#b8b070', 0, 0, 32, 32); for (let Y = 0; Y < 32; Y += 2) px('#a8a060', 0, Y, 32, 1); speck(px, rnd, ['#c8c080', '#98904c'], 80); px('#2c3428', 0, 0, 32, 2); px('#2c3428', 0, 30, 32, 2); }),
  // lacquer-dark boards
  boards: (a, b, line) => ptex('boards' + a, (px, rnd) => { for (let i = 0; i < 4; i++) { px(i % 2 ? a : b, i * 8, 0, 8, 32); px(line, i * 8 + 7, 0, 1, 32); px(line, i * 8, (i * 11 + 7) % 32, 7, 1); } for (let i = 0; i < 26; i++) px(rnd() < .5 ? a : b, Math.floor(rnd() * 32), Math.floor(rnd() * 26), 1, 3 + Math.floor(rnd() * 4)); }),
  // paper screen lattice (shoji): white paper in a dark wooden grid
  shoji: () => ptex('shoji', (px) => { px('#f2ead8', 0, 0, 32, 32); for (let k = 0; k < 32; k += 8) { px('#4a2e1e', k, 0, 1, 32); px('#4a2e1e', 0, k, 32, 1); } }),
  // screen of a terminal: dark glass with lines of light
  screen: (glow) => ptex('screen' + glow, (px, rnd) => { px('#06101a', 0, 0, 32, 32); for (let Y = 4; Y < 28; Y += 3) px(glow, 3, Y, 6 + Math.floor(rnd() * 20), 1); px(glow, 3, 2, 26, 1); }),
};
const tm = (t, o = {}) => new THREE.MeshStandardMaterial({ map: t, color: o.color ?? 0xffffff, roughness: Math.max(.45, o.rough ?? .85), metalness: Math.min(.25, (o.metal ?? 0) * .4),
  ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1, ...(o.emap ? { emissiveMap: t } : {}) } : {}) });
const pl = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: Math.max(.45, o.rough ?? .7), metalness: Math.min(.25, (o.metal ?? 0) * .4), flatShading: !!o.flat,   // no environment map indoors: real metalness reads black
  ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1 } : {}), ...(o.transparent ? { transparent: true, opacity: o.opacity ?? .5, depthWrite: false } : {}) });

// ---------------------------------------------------------------- palettes: what each kit's rooms are finished in
const PAL_TWENTIES = {   // papered walls over dark wainscot, varnished floors, black-and-white tile
  wall: () => tm(TEX.paint('#d9cba6', '#d1c29c', '#e0d3b0')), wallLow: () => tm(TEX.paper('#a98f68', '#927850')), beam: () => pl(0x5a3a24, { rough: .55 }), cap: () => pl(0x4a3020),
  floor: () => tm(TEX.parquet('#7e5230', '#714829', '#442a18')), boards: () => tm(TEX.parquet('#8a5c38', '#7b5030', '#4a3020')), worn: () => tm(TEX.tile('#ded6c4', '#3c3a38', '#8a8478', 4)), hall: () => tm(TEX.tile('#ded6c4', '#4a4440', '#8a8478', 4)),
  stairWood: () => pl(0x6a4226, { rough: .5 }), tread: () => tm(TEX.carpet('#7a2e28', '#6a2620', '#8a3a30')), fence: () => pl(0x5a3a24, { rough: .6 }), wood: () => pl(0x84552f, { rough: .5 }), dark: () => pl(0x482c1a, { rough: .5 }), fabric: [0x5a2e2a, 0x3e5040, 0x8a6a3a, 0x2f3f54, 0x6a5440], metal: () => pl(0xa89468, { metal: .4, rough: .45 }), glow: 0xffdca0, screen: null };
// a 1920s building's own papers, wainscot, tiles and floor stain, picked per building (QC 1920s panel 2026-12-30: one cream
// paper, one brown dado and one black-and-white chequer in every room of every building)
const TW_FAM = [
  { paper: ['#d9cba6', '#d1c29c', '#e0d3b0'], wain: ['#a98f68', '#927850'], tile: ['#ded6c4', '#3c3a38'], par: ['#7e5230', '#714829', '#442a18'] },
  { paper: ['#b4bc98', '#a8b28c', '#bec6a4'], wain: ['#6e5434', '#5a4228'], tile: ['#dcd6bc', '#4a5a40'], par: ['#6e4a2c', '#5e3e24', '#3a2414'] },
  { paper: ['#d4b0a4', '#c8a498', '#dcbab0'], wain: ['#5a3a2a', '#4a2e20'], tile: ['#e4dcd0', '#6a2a26'], par: ['#7a4a2e', '#6a3e26', '#3e2416'] },
  { paper: ['#aebac4', '#a2aeb8', '#b8c4ce'], wain: ['#3e3430', '#2e2624'], tile: ['#e2e0da', '#2c3a52'], par: ['#5e4230', '#523828', '#302018'] },
  { paper: ['#dcc080', '#d0b474', '#e4ca8c'], wain: ['#7a4a2a', '#6a3e22'], tile: ['#e0d2b4', '#9a4a2e'], par: ['#8a5a32', '#7a4e2a', '#4a2e18'] },
  { paper: ['#c2b4c4', '#b6a8b8', '#ccbece'], wain: ['#4e3a30', '#3e2e26'], tile: ['#dcd8d4', '#4a3a4a'], par: ['#6a4630', '#5c3c28', '#382418'] },
  { paper: ['#e2dccc', '#d6d0c0', '#eae4d6'], wain: ['#8a6a48', '#765a3c'], tile: ['#e8e4dc', '#7a8a6a'], par: ['#9a6a40', '#8a5e38', '#5a3a20'] }];
const twFor = (BP) => { const c = (BP && BP.cloth) || [0]; const k = c.reduce((a, v) => (a * 31 + v) >>> 0, 7) % TW_FAM.length, F = TW_FAM[k];
  return { wall: () => tm(TEX.paint(...F.paper)), wallLow: () => tm(TEX.paper(...F.wain)), floor: () => tm(TEX.parquet(...F.par)), boards: () => tm(TEX.parquet(...F.par)),
    worn: () => tm(TEX.tile(F.tile[0], F.tile[1], '#8a8478', 4)), hall: () => tm(TEX.parquet(F.par[1], F.par[0], F.par[2])) }; };   // the living room on boards; tile in the kitchen, scullery and passages
const PAL = {
  modern: { street: () => tm(TEX.tile('#b8b4ac', '#aca8a0', '#8a8680', 2)), tread: () => tm(TEX.carpet('#7a6a5a', '#6a5a4a', '#8a7a6a')), stairWood: () => pl(0xa07a52, { rough: .55 }), wall: () => tm(TEX.paint('#e4ded2', '#dcd6ca', '#ece6da')), wallLow: () => tm(TEX.paper('#d8cfbc', '#cbbfa8')), beam: () => pl(0xf0ece4, { rough: .6 }), cap: () => pl(0x9a9084),
    floor: () => tm(TEX.parquet('#b07a4c', '#a06c40', '#6a4428')), boards: () => tm(TEX.parquet('#c08a5a', '#b07c4e', '#7a5232')), worn: () => tm(TEX.tile('#e8e4dc', '#d8d4cc', '#a8a49c')),
    hall: () => tm(TEX.tile('#e8e4dc', '#d8d4cc', '#a8a49c')), earth: () => tm(TEX.concrete('#a8a49a', '#989488', '#b4b0a6')), stone: () => tm(TEX.concrete('#a09c94', '#908c84', '#b0aca4')),
    fence: () => pl(0x8a6a4a, { rough: .6 }), wood: () => pl(0xb08860, { rough: .55 }), dark: () => pl(0x4a4038, { rough: .5 }), fabric: [0x4a6a8a, 0x8a4a4a, 0x6a8a5a, 0xd8c8a8, 0x5a5a6a],
    metal: () => pl(0xc8ccd0, { metal: .6, rough: .35 }), glow: 0xfff0d0, screen: '#60b0ff', posts: false },
  cyber: { street: () => tm(TEX.concrete('#2e3036', '#26282e', '#3a3c44'), { rough: .25 }), tread: () => tm(TEX.grate('#5a5e68', '#1a1c22'), { metal: .5, rough: .4 }), stairWood: () => pl(0x2a2c34, { metal: .5, rough: .35 }), wall: () => tm(TEX.concrete('#9a9fae', '#8d92a2', '#a7acba')), wallLow: () => tm(TEX.panel('#6a7084', '#7d8398', '#4a4f60')), beam: () => pl(0x4a4f60, { metal: .5, rough: .4 }), cap: () => pl(0x3a3e4a),
    floor: () => tm(TEX.tile('#6c7286', '#636980', '#6a3f74', 2)), boards: () => tm(TEX.grate('#747a8c', '#333746')), worn: () => tm(TEX.tile('#6c7286', '#636980', '#3a6a7c', 2)),
    hall: () => tm(TEX.tile('#6c7286', '#636980', '#6a3f74', 2)), earth: () => tm(TEX.concrete('#5a5c64', '#50525a', '#64666e')), stone: () => tm(TEX.concrete('#5a5c64', '#50525a', '#64666e')),
    fence: () => pl(0x3e4048, { metal: .6, rough: .4 }), wood: () => pl(0x8a90a6, { metal: .4, rough: .45 }), dark: () => pl(0x626880, { metal: .4, rough: .45 }), fabric: [0xa04488, 0x3f7fa4, 0x5c5478, 0xb0573e, 0x3f9484],
    metal: () => pl(0x8a8e98, { metal: .7, rough: .3 }), glow: 0xff40c0, glow2: 0x40e8ff, screen: '#40e8ff', posts: false, neon: true },
  space: { street: () => tm(TEX.grate('#6a727c', '#22262c'), { metal: .4, rough: .4 }), tread: () => tm(TEX.grate('#9aa2ac', '#3a3e44'), { metal: .5, rough: .4 }), stairWood: () => pl(0x8a929c, { metal: .6, rough: .35 }), wall: () => tm(TEX.panel('#e8ecf0', '#f6f8fa', '#bcc4cc')), wallLow: () => tm(TEX.panel('#d0d6dc', '#e4e8ec', '#9aa2aa')), beam: () => pl(0x8a929c, { metal: .6, rough: .35 }), cap: () => pl(0x9aa4ae),
    floor: () => tm(TEX.panel('#c0c8d2', '#d2d8e0', '#8a929c')), boards: () => tm(TEX.grate('#9aa2ac', '#4a4e56')), worn: () => tm(TEX.panel('#8a929c', '#a0a8b2', '#5a626c')),
    hall: () => tm(TEX.tile('#c8d0d8', '#b8c0c8', '#7a8a9a', 2)), earth: () => tm(TEX.panel('#8a929c', '#a0a8b2', '#5a626c')), stone: () => tm(TEX.panel('#7a828c', '#8a929c', '#4a525c')),
    fence: () => pl(0x9aa2ac, { metal: .6, rough: .35 }), wood: () => pl(0xe8ecf0, { rough: .4 }), dark: () => pl(0x5a626c, { metal: .5, rough: .4 }), fabric: [0x3a6a9a, 0x5a8aaa, 0xd8dce2, 0x9a5a3a, 0x4a4a5a],
    metal: () => pl(0xb8c0c8, { metal: .7, rough: .3 }), glow: 0xd8f0ff, glow2: 0x60d0ff, screen: '#60d0ff', posts: false, strips: true },
  scrap: { street: () => tm(TEX.concrete('#8a7e6a', '#7a6e5a', '#9a8e7a')), tread: () => tm(TEX.concrete('#8a8478', '#7a7468', '#9a9488')), stairWood: () => pl(0x6a5a48, { rough: .9 }), wall: () => tm(TEX.corr('#8c8e8a', '#80827e', '#8a6a4e')), wallLow: () => tm(TEX.concrete('#8a8478', '#7a7468', '#9a9488')), beam: () => pl(0x5a4a3a, { rough: .9 }), cap: () => pl(0x5e5040),
    floor: () => tm(TEX.concrete('#86847e', '#767470', '#96948e')), boards: () => tm(TEX.boards('#7a6048', '#6a5240', '#3a2a1e')), worn: () => tm(TEX.concrete('#7a7468', '#6a6458', '#8a8478')),
    hall: () => tm(TEX.concrete('#7e786c', '#6e685c', '#8e887c')), earth: () => tm(TEX.concrete('#6a6052', '#5a5244', '#7a7060')), stone: () => tm(TEX.concrete('#7a7468', '#6a6458', '#8a8478')),
    fence: () => tm(TEX.corr('#7a5a3a', '#6a4a2e', '#4a3020')), wood: () => pl(0x8a6a4a, { rough: .9 }), dark: () => pl(0x4a3a2c, { rough: .9 }), fabric: [0x6a7a4a, 0x8a6a3a, 0x5a5a5a, 0x7a4a3a, 0xa89a7a],
    metal: () => pl(0x7a7068, { metal: .5, rough: .7 }), glow: 0xffc070, screen: '#80ff90', posts: false, rust: true },
  eastern: { street: () => tm(TEX.tile('#8a8478', '#7e786c', '#4a4640', 2)), tread: () => pl(0x6a4630, { rough: .5 }), stairWood: () => pl(0x765a45, { rough: .5 }), wall: () => tm(TEX.paint('#ece6d8', '#e2dccc', '#f2ece0')), wallLow: () => tm(TEX.paint('#d8cdb4', '#cec2a8', '#e0d6c0')), beam: () => pl(0x6e4630, { rough: .6 }), cap: () => pl(0x5a3a2c),
    floor: () => tm(TEX.boards('#84694f', '#785e46', '#50402f')), boards: () => tm(TEX.boards('#907459', '#846a50', '#5a4735')), worn: () => tm(TEX.tile('#8a8478', '#7e786c', '#4a4640', 2)),
    hall: () => tm(TEX.tile('#8b8a86', '#7f7e7b', '#55544f', 2)), earth: () => tm(TEX.concrete('#8a7a64', '#7a6a54', '#9a8a74')), stone: () => tm(TEX.tile('#8a8478', '#7e786c', '#4a4640', 2)),
    fence: () => pl(0x6a3a26, { rough: .6 }), wood: () => pl(0x94603c, { rough: .5 }), dark: () => pl(0x4c3022, { rough: .4 }), fabric: [0x9c5145, 0x47697a, 0xbfa468, 0x6a8258, 0x46527a],
    metal: () => pl(0xb08a40, { metal: .7, rough: .35 }), glow: 0xffb060, screen: null, posts: true, lacquer: 0x8c4030, tat: () => tm(TEX.tatami()) },
};

/**
 * The kit `name` for the interior scene, built with its helpers h = { box, cyl, flame, fitTo, build, SZ }.
 * Returns { mat: overrides of the scene's material makers, build: models by prop type, posts }.
 */
export function makeKit(name, h) {
  const period = name === 'modern' ? PERIOD : null, P = period ? { ...PAL.modern, ...PAL_TWENTIES, ...twFor(h.pal) } : PAL[name]; if (!P) return null;
  const { box, cyl, flame, build, fitTo, SZ } = h;
  for (const t of Object.values(TX)) SZ[t.__name] = 32;
  const reg = (m) => { if (m.map) SZ[m.map.__name] = 32; return m; };
  // the building's own palette (palette.js kitPalette): walls and floors tinted over the kit's textures, its own cloth set
  // Joseon furniture is oiled elm and persimmon wood, a lacquer chest at most: the eastern red lacquer turns dark brown
  const FLOORED = h.look === 'korean' || h.look === 'japanese';   // the floor-living houses of Joseon and Edo: cushions, low tables, bedding rolled out at night (builder playtest 2027-01-01: a Japanese teahouse of chairs on planks)
  const BP = FLOORED ? { ...(h.pal || {}), lacquer: [0x5a3420, 0x4a2c1c, 0x6a4028][((h.pal?.seed ?? 0) % 3 + 3) % 3] } : h.pal || null, TINT = { wall: 'wallTint', wallLow: 'wallTint', floor: 'floorTint', boards: 'floorTint', hall: 'floorTint' };
  const tinted = (k, m) => { const t = BP && TINT[k] && BP[TINT[k]]; if (t && t !== 0xffffff && m.color) m.color.multiply(new THREE.Color(t)); return m; };
  const M = new Proxy({}, { get: (o, k) => (o[k] ??= reg(tinted(k, P[k]()))) });   // each material made once per kit
  const FAB = BP && BP.cloth || P.fabric, fab = (i) => pl(FAB[i % FAB.length], { rough: .95 });
  const met = () => M.metal, wd = () => M.wood, dk = () => M.dark;
  const white = pl(name === 'scrap' ? 0xc8c0b0 : 0xf2f2f0, { rough: .35 }), black = pl(0x141416, { rough: .4 });
  const glowM = (c, ei = 1.6) => pl(c, { emissive: c, ei, rough: .5 });
  const scr = (w2, h2) => { const t = P.screen ? TEX.screen(P.screen) : null; return t ? new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), tm(t, { emissive: 0xffffff, emap: true, ei: 1.1 })) : null; };
  const lampAt = (g, x, y, z) => { g.userData.candle = [x, y, z]; };
  const neon = (g, w2, x, y, z, c = P.glow) => { if (!P.neon && !P.strips) return; const s = box(w2, .03, .03, glowM(c, 2.2), x, y, z, g); s.castShadow = false; };
  const R = (n) => Math.floor(Math.random() * n);
  // ---------------------------------------------------------------- the contemporary household (modern, cyber, space, scrap)
  const bedC = (w, d, dbl) => { const g = new THREE.Group(), W = w * .86, L = d * .9, sheet = pl(name === 'scrap' ? 0xb8ae98 : 0xeeeae2, { rough: .95 });
    if (name === 'scrap') { box(W, .16, L, M.wood, 0, .08, 0, g); for (let i = 0; i < 3; i++) box(W, .02, .08, dk(), 0, .17, -L / 2 + .15 + i * L * .4, g); box(W - .06, .16, L - .08, sheet, 0, .26, 0, g); box(W - .04, .06, L * .55, fab(R(5)), 0, .36, L * .2, g); box(W * .6, .1, .26, sheet, 0, .37, -L / 2 + .22, g); return g; }
    const frame = name === 'space' ? met() : name === 'cyber' ? dk() : wd();
    box(W, .26, L, frame, 0, .2, 0, g); box(W - .06, .18, L - .08, sheet, 0, .42, 0, g); box(W - .02, .08, L * .6, fab(R(5)), 0, .53, L * .18, g);
    for (const sx of dbl ? [-1, 1] : [0]) box(dbl ? W * .38 : W * .6, .1, .26, sheet, sx * W * .22, .54, -L / 2 + .24, g);
    box(W + .04, name === 'space' ? .9 : .8, .08, name === 'space' ? M.wallLow : frame, 0, name === 'space' ? .55 : .5, -L / 2 + .04, g);
    if (name === 'space') { const s = box(W * .8, .03, .03, glowM(P.glow2), 0, .98, -L / 2 + .09, g); s.castShadow = false; }
    neon(g, W * .9, 0, .12, L / 2 + .01, P.glow);
    return g; };
  const C = {
    bed: (w, d) => bedC(w, d, false), kingbed: (w, d) => bedC(w, d, true), greatbed: (w, d) => bedC(w, d, true),
    bunk: (w, d) => { const g = new THREE.Group(), W = w * .86, L = d * .9, sheet = pl(0xe8e4dc, { rough: .95 }), m = met();
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, 1.7, .05, m, sx * (W / 2 - .03), .85, sz * (L / 2 - .03), g);
      for (const y of [.25, 1.1]) { box(W, .06, L, m, 0, y, 0, g); box(W - .06, .14, L - .08, sheet, 0, y + .1, 0, g); box(W - .04, .05, L * .55, fab(y > 1 ? 1 : 0), 0, y + .19, L * .2, g); }
      for (let i = 1; i <= 4; i++) box(.3, .03, .03, m, 0, i * .28, L / 2 + .02, g); return g; },
    ...(name === 'scrap' ? { bunk: (w, d) => C.pallet(w, d) } : {}),
    pallet: (w, d) => { const g = new THREE.Group(); box(w * .78, .16, d * .86, pl(0xd8d0c0, { rough: 1 }), 0, .08, 0, g); box(w * .74, .05, d * .5, fab(R(5)), 0, .18, d * .14, g); box(w * .5, .08, .22, pl(0xe8e4dc), 0, .2, -d * .32, g); return g; },
    cradle: () => { const g = new THREE.Group(), m = name === 'scrap' ? wd() : white; box(.7, .06, .5, m, 0, .45, 0, g); box(.6, .1, .42, pl(0xe8e4dc), 0, .52, 0, g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.04, .85, .04, m, sx * .33, .42, sz * .23, g); for (let i = 0; i < 7; i++) for (const sz of [-1, 1]) box(.02, .35, .02, m, -.3 + i * .1, .66, sz * .23, g); return g; },
    table: (w, d, o) => { const g = new THREE.Group(), L = w * .9, D = d * .7, top = name === 'space' ? white : name === 'cyber' ? pl(0x2a2c34, { metal: .3, rough: .25 }) : name === 'scrap' ? tm(TEX.corr('#7a7c78', '#6a6c68', '#7a4a2a')) : wd();
      box(L, .05, D, top, 0, .74, 0, g); const leg = name === 'modern' ? dk() : met(); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .72, .05, leg, sx * (L / 2 - .08), .36, sz * (D / 2 - .08), g);
      if (name === 'scrap') { for (const sx of [-1, 1]) box(.3, .7, .3, pl(0x5a6a7a, { metal: .4, rough: .6 }), sx * (L / 2 - .2), .35, 0, g); }
      if (o && o.p && o.p.books) { for (let i = 0; i < 2; i++) box(.22, .03, .3, fab(i + 1), -L * .25 + i * L * .5, .78, 0, g); box(.16, .01, .22, white, L * .1, .77, .05, g); }   // a school desk: exercise books, a sheet (QC r3: dinner plates)
      else if (!(o && o.p && o.p.plain)) { cyl(.05, .04, .1, white, -L * .2, .8, .05, g); cyl(.12, .12, .02, white, L * .1, .76, -.05, g); box(L * .2, .02, .26, fab(3), L * .3, .76, 0, g); }
      if (o && o.night) { cyl(.04, .05, .12, glowM(P.glow, 1.2), -L * .05, .82, .02, g); lampAt(g, -L * .05, .95, .02); }
      if (!o || o.forms !== false) for (const sx of [-1, 1]) { const ch = C.chair(); ch.position.set(sx * L * .25, 0, D / 2 + .2); ch.rotation.y = Math.PI; g.add(ch); }
      return g; },
    longtable: (w, d, o) => C.table(w, d, o),
    chair: () => { const g = new THREE.Group(); g.scale.setScalar(1.15);
      const seat = name === 'cyber' ? fab(0) : name === 'space' ? white : name === 'scrap' ? pl(0x5e5c58, { rough: .7 }) : wd(), leg = name === 'modern' ? dk() : met();
      box(.44, .05, .42, seat, 0, .45, 0, g); box(.44, .44, .05, seat, 0, .7, -.19, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.03, .45, .03, leg, sx * .19, .22, sz * .18, g); return g; },
    stool: () => { const g = new THREE.Group(); cyl(.17, .17, .05, name === 'scrap' ? pl(0x3a5a7a, { rough: .6 }) : name === 'modern' ? wd() : fab(1), 0, .62, 0, g); cyl(.03, .03, .6, met(), 0, .3, 0, g); cyl(.16, .18, .03, met(), 0, .02, 0, g); return g; },
    settle: (w, d) => { const g = new THREE.Group(), W = w * .92, f = fab(name === 'scrap' ? 0 : R(5));   // a sofa
      box(W, .3, d * .6, f, 0, .3, 0, g); box(W, .5, .18, f, 0, .6, -d * .25, g); for (const sx of [-1, 1]) box(.16, .45, d * .6, f, sx * (W / 2 - .08), .4, 0, g);
      for (let i = 0; i < 2; i++) box(W * .42, .1, d * .45, f, -W * .22 + i * W * .44, .49, .02, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .12, .05, dk(), sx * (W / 2 - .06), .06, sz * (d * .25), g); return g; },
    form: (w, d) => { const g = new THREE.Group(), W = w * .86; box(W, .05, d * .4, name === 'modern' ? wd() : met(), 0, .44, 0, g); for (const sx of [-1, 1]) box(.05, .42, d * .3, met(), sx * (W / 2 - .1), .21, 0, g); return g; },
    // a desk: a computer on it, except in the wasteland (QC r3), which gets papers and a pen
    desk: (w, d) => { const g = new THREE.Group(); box(w * .86, .05, d * .6, name === 'space' ? white : wd(), 0, .76, -d * .1, g); box(.36, .7, d * .55, dk(), w * .25, .37, -d * .1, g); box(.04, .72, d * .5, met(), -w * .38, .36, -d * .1, g);
      const s = name === 'scrap' ? null : scr(.42, .26); if (s) { box(.46, .3, .03, black, 0, 1.0, -d * .3, g); s.position.set(0, 1.0, -d * .3 + .02); g.add(s); box(.04, .14, .04, black, 0, .84, -d * .3, g); box(.36, .02, .12, black, 0, .79, -d * .05, g); }
      else { box(.3, .02, .22, pl(0xe8e0cc), -.1, .79, 0, g); cyl(.02, .02, .16, dk(), .15, .86, -.08, g); }
      lampAt(g, -w * .3, 1.0, -d * .2); cyl(.02, .02, .3, met(), -w * .3, .92, -d * .25, g); cyl(.06, .1, .1, glowM(P.glow, 1.2), -w * .3, 1.08, -d * .2, g); return g; },
    capsule: (w, d) => { const g = new THREE.Group(), shell = name === 'space' ? white : name === 'cyber' ? pl(0xd8dce4, { rough: .35 }) : pl(0xe4e0d8, { rough: .4 }), hole = pl(0x1a1c22, { rough: .8 }), D = d * .94, W = w * .84;   // two sleeping pods stacked, their open ends to the aisle, a step up to the top one
      for (const y0 of [0, 1.08]) { box(W, 1.0, D, shell, 0, y0 + .5, 0, g); box(W * .74, .66, .02, hole, 0, y0 + .52, D / 2 + .005, g); box(W * .7, .12, D * .8, pl(0xe8e4dc, { rough: .9 }), 0, y0 + .26, .02, g);
        const s = box(W * .7, .03, .02, glowM(name === 'cyber' ? (P.glow2 || P.glow) : 0x9ad8ff, 1.6), 0, y0 + .9, D / 2 + .012, g); s.castShadow = false; }
      for (let k = 0; k < 3; k++) box(.18, .04, .1, met(), W / 2 - .12, .35 + k * .35, D / 2 + .06, g);
      box(W * .5, .03, D * .18, hole, 0, 2.09, -D * .25, g); const t = box(W * .3, .02, .1, glowM(name === 'cyber' ? (P.glow2 || P.glow) : 0x9ad8ff, 1.8), 0, 2.1, D / 2 - .12, g); t.castShadow = false; return g; },   // a vent and the pod's lit number on the roof, so rows read from above
    // a pool sunk in the floor: a tiled rim, the water just below it, a lane rope, a steel ladder at one end (fork, the spa)
    pool: (w, d) => { if (name === 'scrap') { const g = new THREE.Group(), W = w * .96, D = d * .96, rust = pl(0x7a5a40, { metal: .35, rough: .85 }), con = pl(0x8a8478, { rough: 1 });   // a cistern of poured concrete patched with plate, a hose and a fire drum to warm it (the wasteland's wash house)
        for (const sz of [-1, 1]) box(W, .5, .2, sz < 0 ? con : rust, 0, .25, sz * (D / 2 - .1), g); for (const sx of [-1, 1]) box(.2, .5, D, con, sx * (W / 2 - .1), .25, 0, g);
        const wt = box(W - .4, .02, D - .4, pl(0x5a6a5a, { rough: .2, emissive: 0x18201a, ei: .3 }), 0, .4, 0, g); wt.castShadow = false; for (let i = 0; i < 3; i++) box(.32, .32, .02, rust, -W / 2 + .5 + i * .9, .3, D / 2 + .005, g);
        cyl(.22, .22, .6, rust, W / 2 + .05, .3, D / 2 - .3, g, 12); cyl(.02, .02, 1.2, pl(0x2a2a2a), -W / 2 + .3, .6, -D / 2 + .1, g, 6); return g; }
      const g = new THREE.Group(), rim = name === 'space' ? white : pl(0xe8ecee, { rough: .35 }), W = w * .96, D = d * .96;
      for (const sz of [-1, 1]) box(W, .1, .16, rim, 0, .05, sz * (D / 2 - .08), g); for (const sx of [-1, 1]) box(.16, .1, D, rim, sx * (W / 2 - .08), .05, 0, g);
      const wt = box(W - .3, .02, D - .3, pl(name === 'cyber' ? 0x1a6a8a : period ? 0x4a8a8a : 0x4aa8c8, { rough: .05, metal: .1, emissive: name === 'cyber' ? 0x0a4a6a : 0x0a3a4a, ei: .5 }), 0, .02, 0, g); wt.castShadow = false;
      if (D > 1.6 && !period && name !== 'space') { const ln = box(W - .4, .03, .03, pl(0xc84040, { rough: .5 }), 0, .06, 0, g); ln.castShadow = false; }   // lanes for swimmers; the 1920s' plunge bath has none
      for (const sx of [-1, 1]) { const h = cyl(.02, .02, .7, met(), W / 2 - .3 + sx * .14, .35, -D / 2 + .22, g, 6); h.rotation.x = .2; } return g; },
    // two bicycles in a floor stand (fork, the flats' bike store; QC r4: lockers)
    bikerack: (w, d) => { const g = new THREE.Group(), L = Math.max(w, d) * .9, gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; box(.5, .04, L * .9, met(), 0, .02, 0, gg);
      for (const [x, c] of [[-.14, 0x2a5a8a], [.14, 0x8a2a2a]]) { const fr = pl(c, { metal: .4, rough: .4 }); for (const z of [-.32, .32]) { const t = new THREE.Mesh(new THREE.TorusGeometry(.3, .025, 6, 18), black); t.rotation.y = Math.PI / 2; t.position.set(x, .32, z * L / 1.2); gg.add(t); }
        const a = box(.03, .03, .6, fr, x, .5, 0, gg); a.rotation.x = .25; box(.03, .36, .03, fr, x, .5, -.12, gg); box(.03, .03, .4, fr, x, .7, .1, gg); box(.32, .025, .025, met(), x, .78, .26, gg); box(.06, .03, .14, black, x, .72, -.14, gg); }
      return g; },
    // a hotel key rack: a board of numbered pigeonholes on the wall behind the desk, a key on its fob hanging in most (fork, the hotel; QC: real key rack)
    keyrack: (w, d) => { const g = new THREE.Group(), z = -d / 2 + .1, cyb = name === 'cyber' || name === 'space', bd = cyb ? dk() : wd(), brass = pl(0xc8a040, { metal: .7, rough: .35 });
      box(w * .9, .9, .08, bd, 0, 1.5, z, g); const cols = Math.max(3, Math.round(w * 5)), cw = w * .8 / cols;
      for (let r = 0; r < 4; r++) for (let c = 0; c < cols; c++) { const x = -w * .4 + cw * (c + .5), y = 1.2 + r * .2; box(cw * .8, .14, .02, black, x, y, z + .05, g); if (Math.random() < .7) { box(.02, .07, .02, brass, x, y - .02, z + .07, g); box(cw * .4, .04, .02, cyb ? glowM(P.glow || 0x60d0ff, .8) : pl(0x8a2a2a, { rough: .8 }), x, y - .07, z + .07, g); } }
      return g; },
    // a luggage trolley: the brass frame with its hanging rail, the carpeted deck, cases stacked on it
    trolley: (w, d) => { const g = new THREE.Group(), cyb = name === 'cyber' || name === 'space', fr = cyb ? met() : pl(0xc8a040, { metal: .8, rough: .3 });
      box(.7, .06, .5, pl(cyb ? 0x3a3a48 : 0x8a2a2a, { rough: 1 }), 0, .16, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(.05, .05, .04, black, sx * .3, .05, sz * .2, g, 8).rotation.z = Math.PI / 2;
      for (const sx of [-1, 1]) cyl(.02, .02, 1.5, fr, sx * .33, .9, 0, g, 6); const top = cyl(.02, .02, .7, fr, 0, 1.64, 0, g, 6); top.rotation.z = Math.PI / 2;
      for (const [x, y, wv, h, c] of [[-.12, .4, .42, .44, 0x2a3a5a], [.18, .32, .28, .28, 0x5a3a2a], [.02, .7, .36, .2, 0x3a5a3a]]) { box(wv, h, .3, pl(c, { rough: .7 }), x, y, 0, g); box(.1, .03, .03, black, x, y + h / 2 + .02, 0, g); }
      return g; },
    // warehouse pallet racking: blue uprights, orange beams, three levels of wrapped goods on pallets (fork, the modern warehouse)
    palletrack: (w, d) => { const g = new THREE.Group(), L = Math.max(w, d) * .96, D = Math.min(w, d) * .8, gg = new THREE.Group(); g.add(gg); if (d > w) gg.rotation.y = Math.PI / 2;
      const up = pl(name === 'scrap' ? 0x6a6a5a : 0x2a4a8a, { metal: .4, rough: .5 }), bm = pl(name === 'scrap' ? 0x8a5a2a : 0xe07a20, { metal: .3, rough: .5 }), pal = pl(0xb08a58, { rough: .9 });
      const bays = Math.max(1, Math.round(L / 1.4)); for (let i = 0; i <= bays; i++) for (const sz of [-1, 1]) box(.07, 2.6, .07, up, -L / 2 + i * L / bays, 1.3, sz * D / 2, gg);
      for (let lv = 0; lv < 3; lv++) { const y = .12 + lv * .9; for (const sz of [-1, 1]) box(L, .08, .05, bm, 0, y, sz * D / 2, gg);
        for (let i = 0; i < bays; i++) { if (Math.random() < .15) continue; const x = -L / 2 + (i + .5) * L / bays; box(L / bays * .8, .1, D * .9, pal, x, y + .08, 0, gg); box(L / bays * .7, .45 + Math.random() * .25, D * .8, pl([0xc8b090, 0x9a7a58, 0xe8e8e0, 0x4a6a8a][(i + lv) % 4], { rough: .8 }), x, y + .4, 0, gg); } }
      return g; },
    // a forklift: the yellow body, the counterweight, the overhead guard, the mast and forks
    forklift: (w, d) => { const g = new THREE.Group(), yl = pl(name === 'cyber' ? 0x3a3c48 : 0xe8b820, { rough: .5 }), bl = black;
      box(.8, .5, 1.1, yl, 0, .45, .1, g); box(.8, .4, .3, pl(0x2a2a2a, { rough: .6 }), 0, .5, .6, g); for (const sx of [-1, 1]) for (const sz of [-.3, .45]) cyl(.18, .18, .14, bl, sx * .42, .18, sz, g, 10).rotation.z = Math.PI / 2;
      for (const sx of [-1, 1]) { box(.04, 1.2, .04, bl, sx * .36, 1.2, .5, g); box(.04, 1.2, .04, bl, sx * .36, 1.2, -.2, g); box(.06, 1.9, .06, met(), sx * .3, .95, -.5, g); box(.1, .04, .7, met(), sx * .2, .08, -.85, g); }
      box(.8, .04, .8, bl, 0, 1.8, .15, g); box(.4, .1, .35, pl(0x2a2a2a, { rough: .7 }), 0, .78, .15, g); return g; },
    // a butcher's chilled display counter (fork, the modern butcher's): the steel base, a sloped glass front over trays of cuts,
    // a price tag on each; the vat-meat counter in the stacks and on the station glows under its lamp
    meatcase: (w, d) => { const g = new THREE.Group(), L = w * .96, D = d * .7, vat = name === 'cyber' || name === 'space', base = name === 'space' ? white : name === 'cyber' ? dk() : pl(0xe8e8e4, { rough: .4 });
      box(L, .7, D, base, 0, .35, 0, g); box(L, .04, D, met(), 0, .72, 0, g);
      const n = Math.max(2, Math.round(L / .4)); for (let i = 0; i < n; i++) { const x = -L / 2 + (i + .5) * L / n, c = vat ? [0xd85a6a, 0xc84a8a, 0xe87a70][i % 3] : [0xa82a2a, 0xc84a3a, 0xe8b0a0, 0x8a2a24][i % 4];
        box(L / n * .8, .03, D * .7, pl(0xf4f4f0, { rough: .5 }), x, .76, 0, g); const m = box(L / n * .66, .06, D * .5, pl(c, { rough: .6, emissive: vat ? c : 0, ei: vat ? .25 : 0 }), x, .8, 0, g); m.castShadow = false;
        box(.08, .05, .01, white, x, .8, D * .36, g); }
      const gl = box(L, .02, D * .7, pl(0xcfe6ee, { rough: .05, transparent: true, opacity: .3 }), 0, 1.0, D * .1, g); gl.rotation.x = -.5; gl.castShadow = false; box(L, .04, .1, met(), 0, 1.14, -D * .3, g);
      neon(g, L * .9, 0, .2, D / 2 + .01); return g; },
    // open steel shelving stacked with labelled boxes and supplies (fork, the civic plans per setting: archive and clinic shelves)
    shelving: (w, d) => { const g = new THREE.Group(), z = -d * .25, fr = name === 'space' ? white : name === 'cyber' ? dk() : met(), cs = name === 'space' ? [0xe8ecef, 0x8ab0d8, 0xd8dce2] : name === 'cyber' ? [0x2a2c34, 0x3a3c48, 0x1e2026] : [0xc8b090, 0xe8e4dc, 0x9ab0c8];
      for (const sx of [-1, 1]) box(.04, 1.9, d * .45, fr, sx * w * .44, .95, z, g); for (let i = 0; i < 5; i++) box(w * .88, .03, d * .45, fr, 0, .08 + i * .44, z, g);
      for (let i = 0; i < 4; i++) { const n = Math.max(2, Math.round(w * 2.4)); for (let k = 0; k < n; k++) { if ((i * 7 + k * 3) % 5 === 0) continue; const bw = w * .8 / n * .86, bh = .2 + ((i + k) % 3) * .05; box(bw, bh, d * .34, pl(cs[(i + k) % 3], { rough: .7 }), -w * .4 + (k + .5) * w * .8 / n, .1 + i * .44 + bh / 2, z, g); } }
      neon(g, w * .86, 0, 1.92, z + d * .23); return g; },
    // a server rack: a tall black cabinet, rows of units with status lights (the station's racks white); cyber's shelves are these too
    serverrack: (w, d) => { const g = new THREE.Group(), z = -d * .25, body = name === 'space' ? pl(0xd8dce2, { metal: .3, rough: .35 }) : pl(0x16181e, { metal: .4, rough: .4 }), unit = name === 'space' ? pl(0xb8bec8, { rough: .4 }) : pl(0x24262e, { rough: .5 });
      const n = Math.max(1, Math.round(w / .7)); for (let k = 0; k < n; k++) { const x = -w / 2 + (k + .5) * w / n; box(w / n * .9, 1.95, d * .5, body, x, .975, z, g);
        for (let i = 0; i < 10; i++) { box(w / n * .76, .12, .01, unit, x, .2 + i * .17, z + d * .25 + .005, g); const l = box(.03, .02, .01, glowM([0x40ff90, 0x40d8ff, name === 'space' ? 0x40ff90 : 0xff3fb0][(i + k) % 3], 2), x + w / n * .28, .2 + i * .17, z + d * .25 + .012, g); l.castShadow = false; } }
      return g; },
    // a ripperdoc's chair (cyber clinic): a reclining surgical chair on a pedestal, two jointed robot arms over it, a lamp ring
    ripperchair: (w, d) => { const g = new THREE.Group(), gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; const L = Math.max(w, d) * .85, s = met(), pad = pl(0x2a2c34, { rough: .5 });
      cyl(.18, .26, .4, s, 0, .2, 0, gg, 12); box(.6, .1, L * .55, pad, 0, .5, .05, gg); const back = box(.6, .1, L * .4, pad, 0, .72, -L * .38, gg); back.rotation.x = -.5; box(.5, .08, .3, pad, 0, .44, L * .42, gg);
      for (const sx of [-1, 1]) { box(.06, 1.5, .06, s, sx * .5, .75, -L * .2, gg); const a = box(.05, .05, .55, s, sx * .38, 1.45, -L * .05, gg); a.rotation.y = sx * .5; box(.06, .14, .06, s, sx * .24, 1.3, L * .12, gg); cyl(.02, .01, .1, glowM(0xff3fb0, 2.2), sx * .24, 1.18, L * .12, gg, 6); }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.32, .03, 6, 24), glowM(0x40d8ff, 1.8)); ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.85, 0); gg.add(ring); return g; },
    // a med pod (the station's medbay): a white capsule bed under a hinged clear canopy, a glow strip and a panel at the head
    medpod: (w, d) => { const g = new THREE.Group(), gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; const W = Math.min(w, d) * .7, L = Math.max(w, d) * .88;
      box(W, .5, L, white, 0, .25, 0, gg); box(W * .84, .06, L * .9, pl(0x9ab8d8, { rough: .6 }), 0, .53, 0, gg); box(W * .5, .06, .24, white, 0, .58, -L / 2 + .2, gg);
      const cv = new THREE.Mesh(new THREE.CylinderGeometry(W / 2, W / 2, L * .92, 16, 1, true, -Math.PI / 2, Math.PI), pl(0xcfe6ee, { rough: .05, transparent: true, opacity: .25 })); cv.rotation.x = Math.PI / 2; cv.position.y = .55; cv.castShadow = false; gg.add(cv);
      const st = box(W * 1.02, .03, .03, glowM(0x40d8ff, 2), 0, .4, L / 2 + .01, gg); st.castShadow = false; box(W * .6, .35, .06, pl(0xd8dce2, { rough: .4 }), 0, .8, -L / 2 - .02, gg); return g; },
    // a meat rail: a steel rail on two posts, sides and cuts hanging from it on hooks (fork, the butcher's cold room)
    meatrail: (w, d) => { const g = new THREE.Group(), L = Math.max(w, d) * .9, gg = new THREE.Group(); g.add(gg); if (d > w) gg.rotation.y = Math.PI / 2;
      for (const sx of [-1, 1]) box(.06, 2.1, .06, met(), sx * L / 2, 1.05, 0, gg); box(L, .05, .05, met(), 0, 2.08, 0, gg);
      const n = Math.max(2, Math.round(L / .45)); for (let i = 0; i < n; i++) { const x = -L / 2 + (i + .5) * L / n; box(.015, .25, .015, met(), x, 1.92, 0, gg);
        const m = box(.26, .9 - (i % 2) * .25, .18, pl(i % 3 ? 0xa83a32 : 0xd8b0a0, { rough: .7 }), x, 1.35 + (i % 2) * .12, 0, gg); m.castShadow = true; } return g; },
    // a drip stand: the pole (a length of pipe on a tyre rim in the scrap towns), the bag or bottle at the top, the line down
    drip: (w, d) => { const g = new THREE.Group(), sc = name === 'scrap', pole = sc ? pl(0x6a5a4a, { metal: .4, rough: .7 }) : met();
      if (sc) { const t = new THREE.Mesh(new THREE.TorusGeometry(.2, .06, 6, 12), black); t.rotation.x = Math.PI / 2; t.position.y = .06; g.add(t); } else for (let i = 0; i < 4; i++) { const l = box(.3, .03, .03, pole, 0, .05, 0, g); l.rotation.y = i * Math.PI / 4; }
      cyl(.02, .02, 1.8, pole, 0, .95, 0, g, 6); box(.3, .02, .02, pole, 0, 1.84, 0, g);
      if (sc) cyl(.06, .06, .22, pl(0x9ab0a0, { transparent: true, opacity: .6, rough: .2 }), .13, 1.66, 0, g, 8); else box(.12, .2, .04, pl(0xe8f0f4, { transparent: true, opacity: .7, rough: .2 }), .13, 1.68, 0, g);
      box(.008, .9, .008, pl(0xd8e0e0, { rough: .3 }), .13, 1.1, 0, g); return g; },
    // a pool lounger: a low frame, the seat and the raised back, a rolled towel (fork, the spa; QC r4: sofas by the pool)
    lounger: (w, d) => { const g = new THREE.Group(), L = Math.max(w, d) * .9, gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; const fr = name === 'cyber' ? dk() : white, pad = pl(name === 'cyber' ? 0x3a4a6a : 0x5a8aa8, { rough: .8 });
      box(.56, .06, L * .62, pad, 0, .3, L * .17, gg); for (const sx of [-1, 1]) { box(.04, .3, .04, fr, sx * .26, .15, L * .45, gg); box(.04, .3, .04, fr, sx * .26, .15, -L * .1, gg); }
      const bk = box(.56, .06, L * .38, pad, 0, .5, -L * .28, gg); bk.rotation.x = -.7; cyl(.07, .07, .4, pl(0xf2f0ea, { rough: 1 }), 0, .4, L * .38, gg, 8).rotation.z = Math.PI / 2; return g; },
    // a massage couch: a padded top on legs, the face cradle at the head, a folded towel
    massagebed: (w, d) => { const g = new THREE.Group(), L = Math.max(w, d) * .9, gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2;
      box(.62, .1, L * .86, pl(0xe8e2d8, { rough: .7 }), 0, .72, .04, gg); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .68, .05, wd(), sx * .25, .34, sz * L * .36, gg);
      const fc = new THREE.Mesh(new THREE.TorusGeometry(.12, .05, 6, 12), pl(0xe8e2d8, { rough: .7 })); fc.rotation.x = Math.PI / 2; fc.position.set(0, .74, -L / 2 + .02); gg.add(fc); box(.4, .06, .3, pl(0xf2f0ea, { rough: 1 }), 0, .8, L * .3, gg); return g; },
    // a sauna's slatted benches in two tiers against the wall, the stove with its stones in the corner
    saunabench: (w, d) => { const g = new THREE.Group(), slat = pl(0xc89a60, { rough: .7 }), z = -d * .1;
      box(w * .96, .06, d * .4, slat, 0, .45, z + d * .2, g); box(w * .96, .45, .05, slat, 0, .22, z + d * .4, g); box(w * .96, .06, d * .4, slat, 0, .9, z - d * .2, g); box(w * .96, .45, .05, slat, 0, .67, z, g);
      box(.4, .5, .4, pl(0x2a2a2c, { metal: .5, rough: .5 }), w / 2 - .25, .25, d / 2 - .25, g); for (let i = 0; i < 5; i++) cyl(.06, .06, .06, pl(0x6a6660, { rough: .9 }), w / 2 - .35 + (i % 3) * .1, .53, d / 2 - .3 + Math.floor(i / 3) * .1, g, 6); return g; },
    shower: (w, d) => { const g = new THREE.Group(), pm = name === 'space' ? pl(0xc8d0da, { rough: .4 }) : name === 'cyber' ? pl(0x7a8494, { metal: .3, rough: .35 }) : pl(0x8aa0a8, { rough: .45 }), z0 = -d / 2;   // a shower cubicle: tray, partitions, the rose on the wall, a glass door
      box(w * .94, .06, d * .94, pl(0xe8eaec, { rough: .3 }), 0, .03, 0, g); for (const sx of [-1, 1]) box(.04, 1.95, d * .96, pm, sx * (w / 2 - .02), 1.0, 0, g);
      cyl(.012, .012, .5, met(), 0, 1.75, z0 + .06, g); cyl(.08, .08, .02, met(), 0, 2.0, z0 + .14, g); box(w * .8, 1.7, .02, pl(0xb8d8e8, { metal: .3, rough: .05 }), 0, 1.0, d / 2 - .03, g); return g; },
    wardrobe: (w, d) => { const g = new THREE.Group(), z = -d * .15, body = name === 'space' ? white : name === 'cyber' ? dk() : name === 'scrap' ? tm(TEX.corr('#7a7c78', '#6a6c68', '#7a4a2a')) : wd();   // a tall two-door wardrobe (QC layouts r2: the cupboard is a fridge)
      box(w * .86, 1.9, d * .6, body, 0, .95, z, g); box(.01, 1.7, .01, black, 0, .98, z + d * .3 + .005, g); for (const sx of [-1, 1]) box(.03, .18, .03, met(), sx * .06, 1.0, z + d * .3 + .02, g); return g; },
    worktop: (w, d) => { const g = new THREE.Group(), front = name === 'cyber' ? dk() : name === 'space' ? white : name === 'scrap' ? wd() : pl(0xe8e4dc, { rough: .5 });   // a kitchen run: base units, a worktop, a sink (no till)
      box(w * .96, .88, d * .58, front, 0, .44, -d * .18, g); box(w * .98, .05, d * .64, pl(name === 'modern' ? 0x6a6058 : 0x8a929c, { rough: .3 }), 0, .9, -d * .18, g);
      box(.36, .04, .3, met(), w * .25, .93, -d * .18, g); cyl(.015, .015, .22, met(), w * .25, 1.03, -d * .4, g); for (let i = 0; i < Math.max(1, Math.round(w)); i++) box(.02, .5, .02, black, -w / 2 + (i + .5) * w / Math.max(1, Math.round(w)), .5, d * .12 + .005, g); return g; },
    board: (w, d) => { const g = new THREE.Group(), z = -d / 2 + .12;   // clear of the outer wall (QC r4)   // a teaching board on the wall (a wall screen on the station and in the stack)
      if (name === 'cyber' || name === 'space') { const s = box(w * .9, .9, .03, glowM(name === 'space' ? 0x8ad8ff : (P.glow2 || P.glow), 1.2), 0, 1.45, z + .04, g); s.castShadow = false; return g; }
      box(w * .94, 1.0, .04, met(), 0, 1.45, z + .03, g); box(w * .88, .9, .02, name === 'scrap' ? pl(0x2a3a2a, { rough: .9 }) : pl(0xf4f4f0, { rough: .3 }), 0, 1.45, z + .06, g); box(w * .8, .04, .08, met(), 0, .98, z + .08, g); return g; },
    cupboard: (w, d) => { const g = new THREE.Group(), z = -d * .12;   // a refrigerator
      const body = name === 'scrap' ? pl(0xb8b0a0, { rough: .6 }) : name === 'cyber' ? pl(0x687080, { metal: .5, rough: .3 }) : name === 'space' ? white : pl(0xe8e8e4, { rough: .35 });
      box(w * .7, 1.75, d * .62, body, 0, .875, z, g);
      if (name === 'cyber') for (const sx of [-1, 1]) { const s = box(.02, 1.7, .02, glowM(P.glow, 1.6), sx * w * .35, .875, z + d * .31, g); s.castShadow = false; } box(w * .7, .02, .02, black, 0, 1.15, z + d * .31 + .01, g); for (const y of [.75, 1.4]) box(.03, .3, .04, met(), w * .28, y, z + d * .31 + .03, g);
      if (P.neon || P.strips) { const s = box(.16, .05, .01, glowM(P.glow2 || P.glow, 2), -w * .15, 1.5, z + d * .31 + .01, g); s.castShadow = false; }
      if (name === 'scrap') for (let i = 0; i < 3; i++) box(.12 + Math.random() * .1, .08, .01, pl([0x8a4a2a, 0x4a6a8a, 0xc8b040][i]), -w * .1 + i * .08, .9 + i * .25, z + d * .31 + .01, g);
      return g; },
    dresser: (w, d) => { const g = new THREE.Group(), z = -d * .2, top = name === 'scrap' ? wd() : name === 'cyber' ? pl(0x1e2026, { metal: .3, rough: .25 }) : pl(0x6a6660, { rough: .3 }), front = name === 'space' ? white : name === 'cyber' ? dk() : name === 'scrap' ? pl(0x7a8a6a, { rough: .8 }) : white;   // kitchen run: base units, worktop, wall cupboards
      box(w * .94, .86, d * .55, front, 0, .43, z, g); box(w * .98, .05, d * .6, top, 0, .89, z, g); for (let i = 0; i < 3; i++) box(.14, .02, .02, met(), -w * .3 + i * w * .3, .74, z + d * .28 + .01, g);
      box(w * .94, .6, d * .32, front, 0, 1.75, -d * .32, g); cyl(.1, .1, .02, met(), -w * .2, .93, z, g); box(.34, .02, .24, met(), w * .22, .92, z, g); cyl(.015, .015, .25, met(), w * .22, 1.04, z - .14, g);
      neon(g, w * .9, 0, 1.43, -d * .2, P.glow2 || P.glow); return g; },
    sideboard: (w, d) => { const g = new THREE.Group(), z = -d * .15; box(w * .9, .5, d * .5, name === 'scrap' ? wd() : dk(), 0, .25, z, g);   // a low unit with a screen on it
      if (name === 'scrap') { box(.5, .38, .4, pl(0x5a5048, { rough: .6 }), 0, .69, z, g); const s = box(.36, .26, .01, glowM(0x9ab89a, .6), 0, .7, z + .21, g); s.castShadow = false; return g; }
      box(w * .6, .4, .04, black, 0, .78, z - .1, g); const s = scr(w * .56, .36); if (s) { s.position.set(0, .78, z - .075); g.add(s); } else box(w * .56, .36, .01, pl(0x1a2026, { rough: .2 }), 0, .78, z - .075, g);
      box(.14, .1, .1, black, 0, .55, z - .1, g); return g; },
    shelf: (w, d) => { if (name === 'space') return C.rack(w, d); const g = new THREE.Group(), z = -d * .25, fr = name === 'modern' ? wd() : met();
      if (name === 'cyber') {   // open dark shelving piled with boxes, parts and a lit device: racks only where a plan asks for a server (QC cyber panel 2026-12-30: server racks in bathrooms and shops)
        const f2 = dk(); for (const sx of [-1, 1]) box(.04, 1.8, d * .4, f2, sx * w * .42, .9, z, g); for (let i = 0; i < 4; i++) box(w * .84, .03, d * .4, f2, 0, .1 + i * .55, z, g);
        for (let i = 0; i < 3; i++) { let x = -w * .38; while (x < w * .34) { if (Math.random() < .3) { x += .15; continue; } const bw = .12 + Math.random() * .2, bh = .14 + Math.random() * .3; box(bw, bh, d * .32, fab(Math.floor(Math.random() * 5)), x + bw / 2, .12 + i * .55 + bh / 2, z, g); if (Math.random() < .25) { const l = box(.04, .02, .01, glowM(P.glow2 || P.glow, 1.4), x + bw / 2, .14 + i * .55 + bh * .7, z + d * .17, g); l.castShadow = false; } x += bw + .02; } }
        return g; }
      for (const sx of [-1, 1]) box(.04, 1.8, d * .4, fr, sx * w * .42, .9, z, g); for (let i = 0; i < 5; i++) box(w * .84, .03, d * .4, fr, 0, .1 + i * .42, z, g);
      for (let i = 0; i < 4; i++) { let x = -w * .38; while (x < w * .36) { if (name === 'scrap' && Math.random() < .45) { x += .12; continue; } const bw = .04 + Math.random() * .05, bh = .2 + Math.random() * .14; box(bw, bh, d * .3, fab(Math.floor(Math.random() * 5)), x + bw / 2, .12 + i * .42 + bh / 2, z, g); x += bw + .005; if (Math.random() < .12) x += .08; } }
      return g; },
    // cyber: a server rack with blinking lights and cable looms; space: suit and gear lockers with labels
    rack: (w, d) => { const g = new THREE.Group(), z = -d * .25;
      if (name === 'cyber') { for (let k = 0; k < 2; k++) { const x = (k - .5) * w * .44; box(w * .42, 1.9, d * .5, pl(0x16181e, { metal: .4, rough: .4 }), x, .95, z, g);
          for (let i = 0; i < 9; i++) { box(w * .36, .12, .01, pl(0x24262e, { rough: .5 }), x, .25 + i * .18, z + d * .25 + .005, g); const s = box(.03, .02, .01, glowM([0x40ff90, 0x40d8ff, 0xff3fb0][(i + k) % 3], 2), x + w * .12, .25 + i * .18, z + d * .25 + .012, g); s.castShadow = false; } }
        for (let i = 0; i < 3; i++) box(.025, .025, d * .5, pl([0x2a6aff, 0xff3a8a, 0xe8c020][i], { rough: .6 }), -w * .1 + i * .1, .02, z + d * .25, g); return g; }
      for (let k = 0; k < 3; k++) { const x = (k - 1) * w * .3; box(w * .28, 1.85, d * .5, pl(0xc8ced6, { metal: .3, rough: .4 }), x, .925, z, g); box(.02, 1.7, .01, pl(0x8a929c), x + w * .13, .92, z + d * .25 + .005, g);
        box(w * .16, .06, .01, pl(k === 1 ? 0xe8a020 : 0x3a7ac8, { rough: .5 }), x, 1.6, z + d * .25 + .008, g); for (let i = 0; i < 4; i++) box(w * .2, .01, .01, pl(0x5a626c), x, .4 + i * .06, z + d * .25 + .008, g); }
      return g; },
    chest: (w, d) => { const g = new THREE.Group(), c = name === 'space' ? pl(0x5a6a7a, { metal: .5, rough: .4 }) : name === 'cyber' ? pl(0x2a2c34, { metal: .4, rough: .4 }) : name === 'scrap' ? pl(0x4a5a3a, { metal: .3, rough: .7 }) : pl(0x8a9aa8, { rough: .5 });   // a footlocker / storage trunk
      box(w * .8, .42, d * .55, c, 0, .21, 0, g); box(w * .82, .04, d * .57, dk(), 0, .44, 0, g); for (const sx of [-1, 1]) box(.06, .3, d * .58, met(), sx * w * .28, .22, 0, g); box(.1, .06, .02, met(), 0, .35, d * .28, g);
      if (P.strips || P.neon) { const s = box(w * .4, .02, .01, glowM(P.glow2 || P.glow, 2), 0, .3, d * .28, g); s.castShadow = false; } return g; },
    coffer: (w, d) => { const g = C.chest(w * .8, d * .9); return g; },
    barrel: () => { const g = new THREE.Group();   // a bin, a water drum, a fuel drum
      if (name === 'scrap') { cyl(.28, .28, .85, pl(0x4a6a8a, { metal: .4, rough: .6 }), 0, .43, 0, g); for (const y of [.25, .6]) cyl(.29, .29, .03, pl(0x3a5a7a, { metal: .4 }), 0, y, 0, g); cyl(.27, .27, .02, pl(0x2a2a2a), 0, .86, 0, g); return g; }
      cyl(.22, .19, .7, name === 'space' ? white : name === 'cyber' ? pl(0x2a6a5a, { rough: .4 }) : pl(0x5a6a5a, { rough: .5 }), 0, .35, 0, g); cyl(.23, .23, .05, black, 0, .72, 0, g); return g; },
    stillage: (w, d) => { const g = new THREE.Group(), m = met();   // a steel rack of boxes
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.04, 1.6, .04, m, sx * w * .44, .8, sz * d * .3, g); for (let i = 0; i < 4; i++) box(w * .9, .03, d * .62, m, 0, .1 + i * .48, 0, g);
      for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) if (Math.random() < .75) box(.3, .28, .34, pl(name === 'space' ? 0x6a7a8a : 0xb08a5a, { rough: .9 }), -w * .3 + k * w * .3, .26 + i * .48, 0, g); return g; },
    crate: () => { const g = new THREE.Group(), c = pl(name === 'space' ? 0x8a929c : 0xb08a5a, { rough: .95, metal: name === 'space' ? .4 : 0 });   // cardboard boxes, stacked
      box(.55, .4, .45, c, 0, .2, 0, g); box(.42, .32, .36, c, .04, .56, -.02, g); box(.56, .02, .1, pl(0xd8c8a0), 0, .41, 0, g); return g; },
    bale: () => C.crate(),
    sack: () => { const g = new THREE.Group(); for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), pl(name === 'scrap' ? 0x8a7a5a : [0x2a2a2a, 0x3a5a8a][i], { rough: .6 })); b.scale.set(1, 1.1, .8); b.position.set(-.12 + i * .24, .2, 0); b.castShadow = true; g.add(b); } return g; },
    basket: () => { const g = new THREE.Group(); cyl(.22, .18, .36, pl(name === 'scrap' ? 0x8a6a4a : 0xd8d4cc, { rough: .7 }), 0, .18, 0, g); box(.36, .08, .3, fab(3), 0, .36, 0, g); return g; },
    tub: () => { const g = new THREE.Group(); cyl(.3, .26, .3, pl(name === 'scrap' ? 0x7a7a72 : 0x4a8ab8, { rough: .4, metal: name === 'scrap' ? .5 : 0 }), 0, .15, 0, g); cyl(.26, .26, .02, pl(0x8ab8d8, { rough: .1 }), 0, .26, 0, g); return g; },
    woodpile: () => name === 'scrap' ? null : C.crate(),
    wheel: () => { const g = new THREE.Group(); box(.8, .05, .45, wd(), 0, .74, 0, g); for (const sx of [-1, 1]) box(.05, .72, .4, met(), sx * .35, .36, 0, g);   // a sewing machine on its table
      box(.34, .2, .14, white, -.05, .87, 0, g); box(.08, .2, .14, white, .14, .87, 0, g); box(.3, .06, .14, white, -.05, 1.0, 0, g); return g; },
    closestool: () => { const g = new THREE.Group(), c = name === 'space' ? pl(0xd8dce2, { metal: .3, rough: .3 }) : name === 'scrap' ? pl(0x8a8478, { rough: .8 }) : white;   // a toilet
      cyl(.14, .1, .38, c, 0, .19, .05, g); const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.2, .14, .1, 12), c); bowl.scale.z = 1.25; bowl.position.set(0, .42, .07); bowl.castShadow = true; g.add(bowl);
      box(.4, .4, .16, c, 0, .6, -.2, g); return g; },
    wcstall: (w, d) => { const g = new THREE.Group(), c = name === 'space' ? pl(0xd8dce2, { metal: .3, rough: .3 }) : name === 'scrap' ? pl(0x8a8478, { rough: .8 }) : white;   // a toilet cubicle: the pan at the back, partitions either side, a door ajar at the front
      const pm = name === 'space' ? pl(0xc8d0da, { rough: .4 }) : name === 'cyber' ? pl(0x3a3e4a, { metal: .3, rough: .4 }) : name === 'scrap' ? pl(0x7a6a52, { metal: .3, rough: .85 }) : pl(0x8aa0a8, { rough: .45 }), z0 = -d / 2;
      cyl(.14, .1, .38, c, 0, .19, z0 + .45, g); const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.2, .14, .1, 12), c); bowl.scale.z = 1.25; bowl.position.set(0, .42, z0 + .47); bowl.castShadow = true; g.add(bowl); box(.4, .4, .16, c, 0, .6, z0 + .1, g);
      for (const sx of [-1, 1]) box(.04, 1.75, d * .96, pm, sx * (w / 2 - .02), 1.0, 0, g);
      const dr = box(w * .82, 1.75, .04, pm, 0, 1.0, 0, new THREE.Group()); const hinge = new THREE.Group(); hinge.position.set(-w / 2 + .04, 0, d / 2 - .04); dr.position.set(w * .41, 1.0, 0); hinge.add(dr); hinge.rotation.y = -0.5; g.add(hinge);
      return g; },
    washstand: () => { const g = new THREE.Group(); box(.56, .78, .42, name === 'scrap' ? wd() : white, 0, .39, -.05, g); cyl(.18, .14, .06, white, 0, .8, -.05, g); cyl(.015, .015, .16, met(), 0, .9, -.22, g);   // a basin and mirror
      if (name !== 'scrap') { box(.44, .5, .02, pl(0xb8d8e8, { metal: .6, rough: .1 }), 0, 1.35, -.25, g); } return g; },
    candlestand: () => { const g = new THREE.Group(); if (name === 'scrap') { box(.42, .42, .38, wd(), 0, .21, 0, g); cyl(.07, .08, .04, met(), 0, .44, 0, g); const gl = cyl(.06, .06, .14, glowM(0xffa040, 1.4), 0, .53, 0, g, 8); gl.castShadow = false;   // an oil lantern on a crate (QC r3: standard lamps in the wasteland)
        for (const a of [0, 1.57, 3.14, 4.71]) box(.012, .16, .012, met(), Math.cos(a) * .07, .53, Math.sin(a) * .07, g); cyl(.07, .05, .03, met(), 0, .62, 0, g); lampAt(g, 0, .55, 0); return g; }
      cyl(.15, .15, .03, met(), 0, .015, 0, g); cyl(.02, .02, 1.4, met(), 0, .7, 0, g);   // a floor lamp
      cyl(.14, .2, .26, glowM(P.glow, name === 'cyber' ? 2 : 1.1), 0, 1.45, 0, g); lampAt(g, 0, 1.45, 0); return g; },
    scales: () => { const g = new THREE.Group(), H = .74; box(.46, H, .4, name === 'scrap' ? wd() : pl(0xb8bcc0, { rough: .5 }), 0, H / 2, 0, g);   // on a stand: a scale has a cell of its own, and stood on the floor
      box(.4, .14, .32, black, 0, H + .07, 0, g); box(.36, .02, .28, met(), 0, H + .15, 0, g); const s = box(.16, .06, .01, glowM(0x60ff90, 1.6), 0, H + .09, .165, g); s.castShadow = false; return g; },
    counter: (w, d) => { const g = new THREE.Group(), front = name === 'cyber' ? dk() : name === 'space' ? white : name === 'scrap' ? tm(TEX.corr('#7a7c78', '#6a6c68', '#7a4a2a')) : wd();
      box(w * .96, .92, d * .55, front, 0, .46, 0, g); box(w * .98, .05, d * .64, name === 'scrap' ? wd() : pl(name === 'space' ? 0xc8ced6 : name === 'cyber' ? 0x56606e : 0x8a7a68, { rough: .3 }), 0, .95, 0, g);   // a lit top: a near-black one read as a black box from the room's high camera (QC r3)
      box(.36, .14, .3, black, w * .3, 1.04, 0, g); const s = box(.2, .1, .01, glowM(0x60ff90, 1.6), w * .3, 1.06, .16, g); s.castShadow = false; neon(g, w * .9, 0, .9, d * .28, P.glow); return g; },
    trough: (w, d) => C.dresser(w, d),
    hearth: (w, d) => C.stove(w, d), hoodhearth: (w, d) => C.stove(w, d),
    fireplace: (w, d) => { const g = new THREE.Group(), z = -d / 2, W = Math.min(w, d) > 1.2 ? 1.3 : .95;   // a living room's fire, not a cooker (QC layouts r1): a mantel and grate, a media wall in the stack or on the station, a drum stove in the wastes
      if (name === 'scrap') { cyl(.28, .28, .75, pl(0x3a3430, { metal: .5, rough: .7 }), 0, .38, z + .4, g, 12); const f2 = box(.2, .12, .02, glowM(0xff7a30, 2.2), 0, .4, z + .69, g); f2.castShadow = false; cyl(.06, .06, 1.7, pl(0x5a5048, { metal: .5, rough: .6 }), 0, 1.6, z + .35, g, 8); return g; }
      if (name === 'cyber' || name === 'space') { box(W * 1.1, .4, .4, name === 'space' ? white : dk(), 0, .2, z + .22, g); const s2 = box(W, .62, .03, glowM(name === 'space' ? 0x8ad8ff : (P.glow2 || P.glow), 1.4), 0, 1.25, z + .03, g); s2.castShadow = false;
        const fl = box(W * .7, .08, .02, glowM(0xff8a40, 2), 0, .28, z + .43, g); fl.castShadow = false; return g; }   // a long cabinet with an electric fire in its face, a wall screen above
      const sur = pl(0xe8e2d6, { rough: .6 }); box(W, 1.0, .22, sur, 0, .5, z + .11, g); box(W * 1.1, .06, .3, sur, 0, 1.03, z + .15, g); box(W * .55, .55, .05, black, 0, .32, z + .2, g);
      const ember = box(W * .4, .08, .02, glowM(0xff7a30, 2), 0, .12, z + .23, g); ember.castShadow = false; box(W * .2, .22, .06, wd(), -W * .3, 1.17, z + .1, g); box(.12, .3, .06, met(), W * .3, 1.2, z + .1, g); return g; },
    stove: (w, d) => { const g = new THREE.Group(), z = -d * .2;
      if (name === 'scrap') { const drum = cyl(.3, .3, .8, pl(0x3a3430, { metal: .5, rough: .7 }), -w * .15, .4, z, g, 12); drum.rotation.x = 0; const pipe = cyl(.07, .07, 1.6, pl(0x5a5048, { metal: .5, rough: .6 }), -w * .15, 1.55, z - .1, g, 8);
        box(.24, .16, .02, glowM(0xff7a20, 2.2), -w * .15, .35, z + .3, g); flame(g, -w * .15, .82, z, .7); g.userData.fire = [-w * .15, .5, z]; box(w * .4, .7, d * .5, M.wood, w * .25, .35, z, g); return g; }
      const body = name === 'space' ? white : name === 'cyber' ? pl(0x2a2c34, { metal: .5, rough: .3 }) : pl(0xe8e8e4, { rough: .35 });
      box(w * .94, .86, d * .55, body, 0, .43, z, g); box(w * .98, .05, d * .6, pl(0x1a1a1e, { rough: .2 }), 0, .89, z, g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.08, .012, 4, 12), name === 'modern' ? black : glowM(0xff4020, 1.4)); ring.rotation.x = Math.PI / 2; ring.position.set(-w * .2 + sx * .12, .92, z + sz * .1); g.add(ring); }
      box(w * .3, .32, .02, pl(0x1a1c20, { rough: .2 }), -w * .2, .45, z + d * .28, g); cyl(.14, .12, .12, met(), w * .2, .97, z, g);
      box(w * .7, .3, d * .4, name === 'space' ? white : met(), 0, 1.8, z - .05, g); box(w * .3, .7, d * .26, met(), 0, 2.15, z - .1, g); neon(g, w * .6, 0, 1.64, z + .14, P.glow2 || P.glow);
      if (name === 'space') { box(w * .4, .3, .02, glowM(0x60d0ff, 1.2), w * .2, .5, z + d * .28, g); }
      return g; },
    oven: (w, d) => { const g = new THREE.Group(), body = name === 'scrap' ? pl(0x5a5048, { metal: .5, rough: .7 }) : name === 'space' ? white : pl(0x9aa0a8, { metal: .6, rough: .3 });   // a baker's deck oven: stacked steel decks with glass doors
      box(w * .8, 1.1, d * .55, body, 0, .55, -d * .15, g); for (let i = 0; i < 2; i++) { box(w * .6, .3, .02, pl(0x1a1c20, { rough: .2 }), 0, .3 + i * .48, d * .13 + .01, g); const s = box(w * .56, .03, .01, glowM(0xff8a30, 1.4), 0, .2 + i * .48, d * .13 + .02, g); s.castShadow = false;
        box(w * .4, .03, .04, met(), 0, .48 + i * .48, d * .13 + .04, g); } return g; },
    candle: null,
  };
  // ---------------------------------------------------------------- the eastern household (a wuxia courtyard house)
  const lac = () => pl(BP?.lacquer ?? P.lacquer, { rough: .3 }), brass = met;
  const E = {
    // a medicine cabinet: a wall of small drawers with brass pulls and paper labels, jars on its top (fork, the medicine hall)
    medchest: (w, d) => { const g = new THREE.Group(), z = -d * .22, W = w * .94, wood = pl(0x7a5234, { rough: .7 }), brass = pl(0xc8a040, { metal: .7, rough: .35 }), lab = pl(0xf0e6c8, { rough: 1 });
      box(W, 1.9, d * .44, wood, 0, .95, z, g); const cols = Math.max(4, Math.round(w * 5)), cw = W / cols;
      for (let r = 0; r < 8; r++) for (let c = 0; c < cols; c++) { const x = -W / 2 + cw * (c + .5), y = .2 + r * .21; box(cw * .86, .18, .02, pl(0x8a6040, { rough: .7 }), x, y, z + d * .22 + .01, g); box(.03, .03, .03, brass, x, y - .03, z + d * .22 + .03, g); box(cw * .4, .05, .01, lab, x, y + .04, z + d * .22 + .025, g); }
      for (let i = 0; i < Math.round(w * 2); i++) cyl(.07, .08, .2, pl([0x3a5a6a, 0xd8d0c0, 0x6a3a2a][i % 3], { rough: .4 }), -W / 2 + .2 + i * .45, 2.0, z, g, 8);
      return g; },
    // a bathhouse's hot pool: a raised stone kerb round steaming water, steps in at one end, wooden buckets on the kerb (fork, the eastern bathhouse)
    pool: (w, d) => { const g = new THREE.Group(), st = pl(0x8a8680, { rough: .9 }), W = w * .96, D = d * .96;
      for (const sz of [-1, 1]) box(W, .45, .22, st, 0, .22, sz * (D / 2 - .11), g); for (const sx of [-1, 1]) box(.22, .45, D, st, sx * (W / 2 - .11), .22, 0, g);
      const wt = box(W - .44, .02, D - .44, pl(0x5a8a8a, { rough: .1, metal: .1, emissive: 0x1a3a3a, ei: .4 }), 0, .36, 0, g); wt.castShadow = false;
      box(.5, .2, .3, st, -W / 2 + .5, .1, D / 2 + .1, g); for (const x of [W / 2 - .4, W / 2 - .75]) cyl(.12, .1, .18, pl(0x9a7a58, { rough: .8 }), x, .54, -D / 2 + .11, g, 10);
      return g; },
    bed: (w, d) => E.pallet(w, d),   // a futon on the floor; only the big houses' beds are canopy beds
    canopy: (w, d) => { const g = new THREE.Group(), W = w * .9, L = d * .9, red = lac(), silk = fab(R(5));   // a canopy bed: lacquered frame, curtains tied back
      box(W, .4, L, red, 0, .22, 0, g); box(W - .06, .12, L - .06, pl(0xe8e0cc, { rough: 1 }), 0, .48, 0, g); box(W - .04, .06, L * .55, silk, 0, .57, L * .18, g); box(W * .5, .1, .22, fab(2), 0, .58, -L / 2 + .2, g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.07, 1.9, .07, red, sx * (W / 2 - .03), .95, sz * (L / 2 - .03), g);
      box(W, .12, L, red, 0, 1.9, 0, g); box(W, .9, .04, red, 0, .9, -L / 2 + .02, g); for (const sx of [-1, 1]) { const cur = box(.12, 1.3, .1, fab(0), sx * (W / 2 - .08), 1.15, L / 2 - .06, g); cur.scale.z = .8; } return g; },
    kingbed: (w, d) => E.canopy(w, d), greatbed: (w, d) => E.canopy(w, d),
    pallet: (w, d) => { const g = new THREE.Group(); box(w * .8, .08, d * .86, tm(TEX.tatami()), 0, .04, 0, g); box(w * .74, .1, d * .7, pl(0xe8dcc0, { rough: 1 }), 0, .13, .02, g); box(w * .7, .05, d * .45, fab(R(5)), 0, .2, d * .12, g); return g; },
    bunk: (w, d) => E.pallet(w, d),
    cradle: () => { const g = new THREE.Group(); box(.7, .32, .45, pl(0xc8a060, { rough: .8 }), 0, .32, 0, g); box(.62, .06, .38, fab(0), 0, .5, 0, g); for (const sx of [-1, 1]) box(.06, .5, .5, dk(), sx * .35, .25, 0, g); return g; },
    table: (w, d, o) => { const g = new THREE.Group(), L = w * .8, D = d * .7, red = lac();   // a square table with a tea set, drum stools round it
      box(L, .07, D, red, 0, .76, 0, g); box(L - .08, .12, D - .08, dk(), 0, .66, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.07, .7, .07, dk(), sx * (L / 2 - .06), .35, sz * (D / 2 - .06), g);
      const cel = pl(0x8ab8a0, { rough: .25 }); cyl(.08, .06, .12, cel, 0, .85, 0, g); for (let i = 0; i < 3; i++) cyl(.035, .03, .05, cel, Math.cos(i * 2.1) * .2, .82, Math.sin(i * 2.1) * .14, g);
      if (o && o.night) { cyl(.05, .05, .12, glowM(P.glow, 1.2), L * .3, .86, 0, g); lampAt(g, L * .3, .98, 0); }
      if (!o || o.forms !== false) for (const sx of [-1, 1]) { const s = E.stool(); s.position.set(sx * L * .3, 0, D / 2 + .22); g.add(s); } return g; },
    longtable: (w, d, o) => E.table(w, d, o),
    chair: () => { const g = new THREE.Group(), c = dk(); g.scale.setScalar(1.15);   // a yoke-back armchair
      box(.46, .05, .42, c, 0, .46, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.04, .46, .04, c, sx * .2, .23, sz * .18, g); box(.06, .5, .04, c, 0, .72, -.19, g); box(.56, .05, .06, c, 0, .98, -.19, g);
      for (const sx of [-1, 1]) { box(.04, .5, .04, c, sx * .2, .72, -.19, g); box(.04, .04, .38, c, sx * .21, .68, -.02, g); } return g; },
    stool: () => { const g = new THREE.Group(); cyl(.17, .17, .42, lac(), 0, .21, 0, g); for (const y of [.06, .36]) cyl(.18, .18, .03, brass(), 0, y, 0, g); return g; },   // a drum stool
    settle: (w, d) => { const g = new THREE.Group(), W = w * .94, c = dk();   // a luohan couch: a low daybed with rail back, a little table on it
      box(W, .4, d * .7, c, 0, .2, 0, g); box(W - .06, .06, d * .64, fab(R(5)), 0, .43, 0, g); box(W, .4, .05, c, 0, .62, -d * .33, g); for (const sx of [-1, 1]) box(.05, .3, d * .7, c, sx * (W / 2 - .03), .58, 0, g);
      box(.4, .14, .3, lac(), 0, .53, 0, g); return g; },
    form: (w, d) => { const g = new THREE.Group(), W = w * .86; box(W, .05, d * .36, dk(), 0, .44, 0, g); for (const sx of [-1, 1]) box(.05, .42, d * .3, dk(), sx * (W / 2 - .1), .21, 0, g); return g; },
    desk: (w, d) => { const g = new THREE.Group(); box(w * .88, .06, d * .55, lac(), 0, .76, -d * .1, g); for (const sx of [-1, 1]) box(.08, .74, d * .5, dk(), sx * w * .38, .37, -d * .1, g);   // a scholar's desk: paper, ink stone, brush rest
      box(.36, .01, .26, pl(0xf2ecd8), -.08, .8, -d * .05, g); box(.12, .03, .08, black, .2, .8, -d * .1, g); for (let i = 0; i < 4; i++) cyl(.008, .008, .18, dk(), .12 + i * .03, .88, -d * .28, g);
      lampAt(g, -w * .3, 1.0, -d * .2); cyl(.07, .07, .2, glowM(P.glow, 1.2), -w * .3, .92, -d * .22, g); return g; },
    cupboard: (w, d) => { const g = new THREE.Group(), z = -d * .15, red = lac(), b = brass();   // a tall round-cornered cabinet with brass plates
      box(w * .82, 1.7, d * .56, red, 0, .9, z, g); box(w * .86, .06, d * .6, dk(), 0, 1.78, z, g); for (const sx of [-1, 1]) box(.02, 1.5, .01, dk(), 0, .9, z + d * .28 + .01, g);
      box(.22, .32, .01, b, 0, 1.0, z + d * .28 + .015, g); for (const sx of [-1, 1]) box(.03, .12, .02, b, sx * .04, 1.0, z + d * .28 + .025, g); return g; },
    dresser: (w, d) => { const g = new THREE.Group(), z = -d * .2;   // a stepped curio shelf with vases
      box(w * .9, .04, d * .4, dk(), 0, .05, z, g); for (const sx of [-1, 1]) box(.05, 1.7, d * .4, dk(), sx * w * .44, .85, z, g);
      for (let i = 1; i < 4; i++) box(w * .44, .04, d * .4, dk(), (i % 2 ? -1 : 1) * w * .22, i * .42, z, g); box(w * .9, .05, d * .4, dk(), 0, 1.7, z, g);
      const cols = [0x2a5a9a, 0x8ab8a0, 0xd8c890, 0xa83a30]; for (let i = 0; i < 5; i++) { const v = cyl(.04, .07, .18 + (i % 2) * .08, pl(cols[i % 4], { rough: .25 }), -w * .3 + (i % 3) * w * .3, .55 + Math.floor(i / 2) * .42, z, g); } return g; },
    sideboard: (w, d) => E.cupboard(w, d),
    shelf: (w, d) => { const g = new THREE.Group(), z = -d * .25;   // scroll shelves
      for (const sx of [-1, 1]) box(.05, 1.8, d * .4, dk(), sx * w * .42, .9, z, g); for (let i = 0; i < 5; i++) box(w * .84, .03, d * .4, dk(), 0, .1 + i * .42, z, g);
      for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) { const s = cyl(.04, .04, d * .34, pl([0xe8dcc0, 0xc8a870, 0xa83a30][(i + k) % 3], { rough: .8 }), -w * .32 + k * w * .13, .16 + i * .42, z, g, 8); s.rotation.x = Math.PI / 2; } return g; },
    chest: (w, d) => { const g = new THREE.Group(), red = lac(), b = brass(); box(w * .8, .44, d * .55, red, 0, .22, 0, g); box(w * .82, .05, d * .57, dk(), 0, .46, 0, g);   // a lacquered trunk with brass corners
      for (const sx of [-1, 1]) box(.06, .44, .02, b, sx * w * .38, .22, d * .28, g); box(.12, .14, .02, b, 0, .32, d * .28 + .005, g); return g; },
    coffer: (w, d) => E.chest(w * .8, d * .9),
    barrel: () => { const g = new THREE.Group(), j = pl(0x4a3a2a, { rough: .35 }); const body = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 8), j); body.scale.set(1, 1.2, 1); body.position.y = .34; body.castShadow = true; g.add(body);   // a big glazed jar
      cyl(.14, .18, .1, j, 0, .7, 0, g); cyl(.16, .16, .04, pl(0xa83a30, { rough: .9 }), 0, .76, 0, g); return g; },
    stillage: (w, d) => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const b = E.barrel(); b.position.set(-w * .3 + i * w * .3, 0, 0); b.scale.setScalar(.8); g.add(b); } return g; },
    crate: () => { const g = new THREE.Group(), bam = pl(0xc8b070, { rough: .8 }); box(.5, .36, .4, bam, 0, .18, 0, g); for (let i = 0; i < 4; i++) box(.52, .02, .02, pl(0x8a7040), 0, .05 + i * .1, .21, g); box(.4, .3, .34, bam, .02, .51, 0, g); return g; },
    bale: () => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) box(.7, .14, .46, fab(i), 0, .07 + i * .15, 0, g); return g; },   // folded silks
    sack: () => { const g = new THREE.Group(); for (let i = 0; i < 2; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), pl(0xc8b890, { rough: 1 })); b.scale.set(1, 1.2, .8); b.position.set(-.12 + i * .24, .22, 0); b.castShadow = true; g.add(b); } return g; },   // rice sacks
    basket: () => { const g = new THREE.Group(); cyl(.24, .16, .3, pl(0xc8a860, { rough: .9 }), 0, .15, 0, g); cyl(.25, .25, .03, pl(0x8a6a3a), 0, .3, 0, g); return g; },
    tub: () => { const g = new THREE.Group(); cyl(.32, .3, .32, pl(0x9a6a3a, { rough: .8 }), 0, .16, 0, g); for (const y of [.06, .26]) cyl(.33, .33, .03, pl(0x3a2a1a), 0, y, 0, g); return g; },
    wheel: () => { const g = new THREE.Group(); box(.8, .05, .4, dk(), 0, .5, 0, g); for (const sx of [-1, 1]) box(.05, .5, .36, dk(), sx * .35, .25, 0, g);   // a qin on its low table
      box(.7, .06, .18, lac(), 0, .56, 0, g); for (let i = 0; i < 6; i++) box(.68, .004, .004, pl(0xe8dcc0), 0, .6, -.06 + i * .024, g); return g; },
    candlestand: () => { const g = new THREE.Group(); cyl(.12, .14, .04, dk(), 0, .02, 0, g); cyl(.02, .02, 1.2, dk(), 0, .6, 0, g);   // a paper lantern on a stand
      const l = new THREE.Mesh(new THREE.SphereGeometry(.17, 12, 8), glowM(0xffb070, 1.3)); l.scale.y = 1.2; l.position.y = 1.35; g.add(l); cyl(.08, .08, .03, dk(), 0, 1.56, 0, g); cyl(.08, .08, .03, dk(), 0, 1.14, 0, g); lampAt(g, 0, 1.35, 0); return g; },
    hearth: (w, d) => E.stove(w, d), hoodhearth: (w, d) => E.stove(w, d),
    fireplace: () => { const g = new THREE.Group(), br = pl(0x6a5030, { metal: .6, rough: .45 });   // a chamber is warmed by a bronze brazier, not a cooking stove (QC layouts r1)
      for (let k = 0; k < 3; k++) { const a = k * 2.094, l = cyl(.025, .025, .5, br, Math.cos(a) * .18, .25, Math.sin(a) * .18, g, 6); l.rotation.z = Math.cos(a) * .2; l.rotation.x = -Math.sin(a) * .2; }
      cyl(.3, .18, .18, br, 0, .56, 0, g, 16); const e = cyl(.26, .26, .03, glowM(0xff6a20, 2.2), 0, .64, 0, g, 16); e.castShadow = false; flame(g, 0, .66, 0, .4); g.userData.fire = [0, .7, 0]; return g; },
    stack: (w, d) => { const g = new THREE.Group(), brick = pl(0x6e6a64, { rough: .9 });   // the flue from the stove below: a grey-brick column with a timber collar (was a shoji-papered block, read as a tile stove)
      box(w * .7, 2.05, d * .7, brick, 0, .3 + (2.05) / 2, -d * .15, g); box(w * .8, .12, d * .8, pl(0x5e4230, { rough: .8 }), 0, 1.0, -d * .15, g); return g; },
    stove: (w, d) => { const g = new THREE.Group(), z = -d * .1, clay = pl(0xb8a088, { rough: .95 });   // a brick-and-clay stove with a wok and a steamer
      box(w * .9, .8, d * .6, clay, 0, .4, z, g); box(w * .94, .06, d * .64, pl(0x6a5a4a, { rough: .9 }), 0, .82, z, g);
      const wok = new THREE.Mesh(new THREE.SphereGeometry(.26, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), pl(0x2a2a2c, { metal: .6, rough: .4 })); wok.position.set(-w * .2, .92, z); g.add(wok);
      for (let i = 0; i < 2; i++) cyl(.2, .2, .12, pl(0xc8a868, { rough: .9 }), w * .22, .9 + i * .12, z, g); cyl(.2, .14, .04, pl(0xc8a868), w * .22, 1.14, z, g);
      box(.3, .22, .02, glowM(0xff7a20, 2), -w * .2, .3, z + d * .3, g); flame(g, -w * .2, .3, z + d * .25, .6); box(w * .22, 1.4, d * .22, clay, w * .36, 1.5, z - d * .18, g); g.userData.fire = [-w * .2, .4, z + .1]; return g; },
    closestool: () => { const g = new THREE.Group(); cyl(.2, .18, .4, lac(), 0, .2, 0, g); cyl(.21, .21, .04, dk(), 0, .41, 0, g); return g; },   // a lidded commode bucket
    washstand: () => { const g = new THREE.Group(); for (const a of [0, 2.1, 4.2]) { const l = box(.04, .8, .04, dk(), Math.cos(a) * .16, .4, Math.sin(a) * .16, g); } cyl(.2, .14, .08, pl(0xb08a40, { metal: .6, rough: .35 }), 0, .82, 0, g); box(.04, .5, .04, dk(), 0, 1.05, -.18, g); box(.3, .04, .04, dk(), 0, 1.28, -.18, g); box(.24, .3, .01, pl(0xe8e0d0), 0, 1.1, -.17, g); return g; },
    scales: () => { const g = new THREE.Group(); box(.04, .6, .04, dk(), 0, .3, 0, g); box(.5, .03, .03, dk(), 0, .6, 0, g); for (const sx of [-1, 1]) cyl(.1, .08, .03, brass(), sx * .24, .38, 0, g); box(.6, .04, .3, dk(), 0, .02, 0, g); return g; },   // a steelyard balance
    counter: (w, d) => { const g = new THREE.Group(); box(w * .96, .9, d * .5, dk(), 0, .45, 0, g); box(w * .98, .06, d * .6, lac(), 0, .93, 0, g);   // a shop counter with an abacus
      box(.4, .03, .2, dk(), w * .25, .97, 0, g); for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) box(.03, .02, .025, black, w * .25 - .16 + k * .08, .985, -.08 + i * .04, g); return g; },
    trough: (w, d) => { const g = new THREE.Group(), st = pl(0x8a8680, { rough: .95 }), W = w * .9, D = Math.min(d * .7, .7);   // a stone water trough (was drawn as the stove, QC layouts r3)
      box(W, .5, D, st, 0, .25, 0, g); const wt = box(W - .14, .02, D - .14, pl(0x3a5a6a, { rough: .1, metal: .2 }), 0, .46, 0, g); wt.castShadow = false; return g; },
    oven: (w, d) => { const g = E.stove(w, d); return g; },
    woodpile: null,
  };
  if (name === 'eastern') Object.assign(E, easternFurniture({ box, cyl, plain, flame, wood: wd, dark: dk, lacquer: lac, brass, cloth: (i) => fab(i), glow: glowM, lampAt }));
  // Joseon Korea over the eastern household: people sit and sleep on the heated ondol floor, so no stools, chairs or raised beds; a soban (a small low
  // table) with bowls, silk floor cushions (boryo), bedding (yo and ibul) folded on the floor or laid out, a bandaji chest in plain elm with iron
  // fittings, a low two-tier mungap cabinet, brown timber rather than red lacquer
  let KO = null;
  if (name === 'eastern' && FLOORED) {
    const elm = () => pl(0x8a5a34, { rough: .6 }), iron = () => pl(0x2e2a28, { metal: .4, rough: .5 }), silk = (i) => pl([0x3a5a8a, 0xa83a3a, 0x3a7a5a, 0xd8b040][i % 4], { rough: .9 }), brassK = () => pl(0xb89040, { metal: .6, rough: .4 });
    const cushion = (i = R(4)) => { const g = new THREE.Group(); box(.5, .07, .5, silk(i), 0, .035, 0, g); box(.2, .005, .2, pl(0xe8dcc0, { rough: 1 }), 0, .073, 0, g); return g; };
    const soban = (w, d) => { const g = new THREE.Group(), W = Math.min(.8, w * .6), D = Math.min(.6, d * .5), top = elm();
      box(W, .04, D, top, 0, .32, 0, g); for (const sx of [-1, 1]) box(.04, .3, D * .9, top, sx * (W / 2 - .05), .15, 0, g);   // a low table on two slab legs
      for (let i = 0; i < 4; i++) cyl(.06, .045, .06, pl([0xd8d4c8, 0xb8c0b0, 0x8a6a4a][i % 3], { rough: .3 }), -W * .28 + (i % 2) * W * .56, .37, -D * .2 + Math.floor(i / 2) * D * .4, g, 10);   // rice and soup bowls
      cyl(.025, .025, .003, brassK(), W * .05, .345, 0, g); return g; };
    const bedding = (w, d) => { const g = new THREE.Group(), W = Math.min(1.1, w * .8), L = Math.min(2.0, d * .86);
      box(W, .06, L, pl(0xe8dcc0, { rough: 1 }), 0, .03, 0, g); box(W * .98, .07, L * .6, silk(R(4)), 0, .095, L * .18, g); cyl(.09, .09, W * .5, pl(0xf0e8d8, { rough: 1 }), 0, .1, -L / 2 + .2, g, 8).rotation.z = Math.PI / 2; return g; };
    const bandaji = (w, d) => { const g = new THREE.Group(), W = Math.min(1.0, w * .8), z = -d * .15, D = Math.min(.5, d * .5), wood = elm(), ir = iron();
      box(W, .62, D, wood, 0, .31, z, g); box(W * .96, .03, .01, ir, 0, .48, z + D / 2 + .005, g);   // the drop front's hinge line
      for (const sx of [-1, 1]) { box(.08, .6, .01, ir, sx * (W / 2 - .05), .31, z + D / 2 + .006, g); box(.1, .1, .012, ir, sx * W * .2, .35, z + D / 2 + .008, g); }
      cyl(.07, .07, .012, brassK(), 0, .35, z + D / 2 + .012, g, 12).rotation.x = Math.PI / 2;   // the round lock plate
      for (let i = 0; i < 2; i++) box(.34, .14 + i * .04, .3, pl(0xe8dcc0, { rough: 1 }), (i - .5) * .36, .62 + .07 + i * .02, z, g);   // folded bedding on top
      return g; };
    const mungap = (w, d) => { const g = new THREE.Group(), W = Math.min(1.1, w * .82), z = -d * .2, D = Math.min(.36, d * .4), wood = elm();
      box(W, .9, D, wood, 0, .45, z, g); for (let r = 0; r < 2; r++) for (const sx of [-1, 1]) { box(W * .42, .34, .01, pl(0x9a6a40, { rough: .6 }), sx * W * .23, .25 + r * .42, z + D / 2 + .005, g); box(.04, .04, .015, brassK(), sx * .05, .25 + r * .42, z + D / 2 + .012, g); }
      cyl(.06, .08, .16, pl(0xe8ecf0, { rough: .2 }), -W * .25, .98, z, g, 10); box(.24, .05, .16, pl(0x2a2a2a, { rough: .5 }), W * .2, .93, z, g); return g; };
    // the jesa table: plain dark wood with flat ends, the family's spirit tablets in a small wooden gamsil shrine, white candles in brass, a row of bowls
    const jesa = (w, d, o) => { const g = new THREE.Group(), L = Math.min(1.6, w * .8), D = Math.min(.5, d * .4), z = -d * .25, dw = pl(0x3e2a1c, { rough: .5 }), brassJ = brassK();
      for (const sx of [-1, 1]) box(.05, .62, D * .9, dw, sx * (L / 2 - .06), .31, z, g); box(L, .05, D, dw, 0, .64, z, g);
      box(.44, .5, .24, dw, 0, .91, z - D * .22, g); box(.5, .05, .28, dw, 0, 1.18, z - D * .22, g); box(.3, .36, .01, pl(0x1e1612, { rough: .6 }), 0, .9, z - D * .22 + .125, g);
      for (const x of [-.08, .08]) box(.05, .24, .02, pl(0xe8dcc0, { rough: .9 }), x, .9, z - D * .22 + .13, g);   // the tablets
      for (const sx of [-1, 1]) { cyl(.03, .05, .14, brassJ, sx * L * .38, .73, z + D * .2, g, 8); cyl(.02, .02, .12, pl(0xf4f0e6, { rough: .8 }), sx * L * .38, .86, z + D * .2, g, 8); if (o && o.night) flame(g, sx * L * .38, .95, z + D * .2, .5); }
      for (let i = 0; i < 4; i++) cyl(.05, .04, .06, pl([0xe8e4d8, 0xb0a890][i % 2], { rough: .3 }), -L * .2 + i * L * .13, .7, z + D * .25, g, 10);
      return g; };
    KO = { ancestral: jesa, table: soban, longtable: soban, desk: soban, chair: () => cushion(), stool: () => cushion(), form: (w) => { const g = new THREE.Group(); for (let i = 0; i < Math.max(1, Math.round(w / .6)); i++) { const c = cushion(i); c.position.x = (i - (Math.max(1, Math.round(w / .6)) - 1) / 2) * .6; g.add(c); } return g; },
      settle: (w, d) => { const g = new THREE.Group(); box(w * .9, .06, d * .6, pl(0xd8b070, { rough: .9 }), 0, .03, 0, g); const c = cushion(1); c.position.set(-w * .2, .06, 0); g.add(c); const t = soban(w * .5, d); t.position.set(w * .2, 0, 0); g.add(t); return g; },   // a boryo mat with a cushion and a soban
      bed: bedding, canopy: bedding, kingbed: bedding, greatbed: bedding, pallet: bedding, bunk: bedding,
      chest: bandaji, coffer: (w, d) => bandaji(w * .8, d * .9), cupboard: mungap, sideboard: mungap, dresser: mungap };
    Object.assign(E, KO);
  }
  // the rest of the town's gear (trade tools, church, hall, mill, stable, yard) for this kit: kits-works.js
  const KH = { P, M, box, cyl, pl, tm, TEX, fab, met, wd, dk, white, black, glowM, scr, neon, lampAt, flame, build, fitTo, R, C, E };
  const set = name === 'eastern' ? { ...worksE(KH), ...E } : { ...worksC(name, KH), ...C };
  const build2 = {}; for (const [k, fn] of Object.entries(set)) build2[k] = fn || (() => null);
  // Blender exports occupy [-.5,.5] in x/z and [0,1] in y. These bounds retain
  // the old builders' wall offsets, long-axis turns and fixed-size trolley/forklift.
  const propMaterials = {};
  const propMaterial = (prop, source) => {
    const slot = source.name, key = prop + ':' + slot;
    if (propMaterials[key]) return propMaterials[key];
    const m = source.clone(), cyb = name === 'cyber', space = name === 'space', scrap = name === 'scrap';
    const goods = prop === 'trolley' ? [0x5a3a2a, 0x3a5a3a, 0x2a3a5a] : space ? [0xe8ecef, 0x8ab0d8, 0xd8dce2] : cyb ? [0x2a2c34, 0x3a3c48, 0x1e2026] : [0xc8b090, 0xe8e4dc, 0x9ab0c8];
    const body = prop === 'serverrack' ? (space ? 0xd8dce2 : 0x16181e) : prop === 'keyrack' ? (cyb || space ? M.dark.color : M.wood.color) : space ? white.color : cyb ? M.dark.color : 0xe8e8e4;
    const colors = {
      kit_body: body, kit_frame: prop === 'keyrack' ? (cyb || space ? M.dark.color : M.wood.color) : prop === 'shelving' ? (space ? white.color : cyb ? M.dark.color : M.metal.color) : M.metal.color,
      kit_unit: space && prop === 'serverrack' ? 0xb8bec8 : 0x24262e,
      kit_white: prop === 'wcstall' && space ? 0xd8dce2 : prop === 'wcstall' && scrap ? 0x8a8478 : white.color,
      kit_accent: prop === 'forklift' ? (cyb ? 0x3a3c48 : 0xe8b820) : cyb || space ? P.glow : 0xb8c0c4,
      kit_partition: space ? 0xc8d0da : cyb ? 0x3a3e4a : scrap ? 0x7a6a52 : 0x8aa0a8,
      kit_goods0: goods[0], kit_goods1: goods[1], kit_goods2: goods[2],
      kit_blue: scrap ? 0x6a6a5a : 0x2a4a8a, kit_orange: scrap ? 0x8a5a2a : 0xe07a20,
      kit_trim: cyb || space ? M.metal.color : 0xc8a040, kit_deck: cyb || space ? 0x3a3a48 : 0x8a2a2a,
      kit_fob: cyb || space ? P.glow : 0x8a2a2a,
      linen: prop === 'medpod' ? 0x9ab8d8 : 0xffffff, kit_meat: cyb || space ? 0xd85a6a : 0xa83a32, kit_pink: space && prop === 'serverrack' ? 0x40ff90 : 0xff3fb0,
    };
    if (householdProps.has(prop)) {
      colors.kit_timber = prop === 'chair' ? (cyb ? FAB[0] : space ? white.color : scrap ? 0x5e5c58 : M.wood.color) : space ? white.color : cyb ? M.dark.color : M.wood.color;
      colors.kit_body = prop === 'cupboard' ? (scrap ? 0xb8b0a0 : cyb ? 0x687080 : space ? white.color : 0xe8e8e4) : prop === 'desk' ? M.dark.color : cyb ? M.dark.color : scrap ? M.wood.color : white.color;
      colors.kit_fabric = FAB[scrap ? 0 : 2];
      colors.kit_seam = new THREE.Color(colors.kit_fabric).multiplyScalar(.82);
      colors.kit_worktop = scrap ? M.wood.color : space ? 0x8a929c : cyb ? 0x56606e : prop === 'counter' ? 0x8a7a68 : 0x6a6058;
      colors.kit_white = prop === 'closestool' && space ? 0xd8dce2 : prop === 'closestool' && scrap ? 0x8a8478 : white.color;
      colors.kit_led = P.glow2 || P.glow;
    }
    if (batch3Props.has(prop)) {
      colors.kit_timber = space ? white.color : cyb ? M.dark.color : M.wood.color;
      colors.kit_fabric = FAB[space ? 0 : 2];
      if (['forge', 'lathe', 'loom'].includes(prop)) colors.kit_body = space ? white.color : cyb ? 0x5e6272 : scrap ? 0x7a5a3a : 0x5e8272;
      if (prop === 'privy') colors.kit_body = space ? white.color : cyb ? 0x3a3e4a : 0x3a6aa8;
      if (prop === 'oven') colors.kit_body = space ? white.color : scrap ? 0x5a5048 : 0x9aa0a8;
      if (prop === 'sideboard') colors.kit_timber = M.dark.color;
      if (prop === 'shelf' && scrap) colors.kit_timber = M.metal.color;
      colors.kit_led = cyb ? P.glow2 || P.glow : 0x9ad8ff;
    }
    if (batch4Props.has(prop)) {
      colors.kit_timber = space ? white.color : cyb ? M.dark.color : M.wood.color;
      colors.kit_body = prop === 'rack' ? 0xc8ced6 : prop === 'chest' ? (space ? 0x5a6a7a : cyb ? 0x2a2c34 : scrap ? 0x4a5a3a : 0x8a9aa8) : prop === 'sbench' ? M.stone.color : prop === 'saunabench' ? 0x6a6660 : space ? white.color : cyb ? 0x4a4e5a : scrap ? M.metal.color : 0xe8e8e4;
      colors.kit_fabric = prop === 'sickbed' ? 0x9ab8c8 : FAB[2];
      if (prop === 'saunabench') colors.kit_timber = 0xc89a60;
    }
    if (batch5Props.has(prop)) {
      colors.kit_timber = prop === 'cradle' ? (scrap ? M.wood.color : white.color) : prop === 'hightable' ? (space ? white.color : cyb ? 0x1e2026 : scrap ? M.metal.color : M.dark.color) : space ? white.color : cyb ? M.dark.color : M.wood.color;
      colors.kit_goods0 = space ? 0x8a929c : 0xb08a5a;
      colors.kit_fabric = FAB[2];
      if (prop === 'board') colors.kit_white = scrap ? 0x2a3a2a : 0xf4f4f0;
    }
    if (prop.startsWith('eastern_')) {
      colors.kit_timber = prop === 'eastern_medchest' ? 0x7a5234 : M.dark.color;
      colors.kit_body = prop === 'eastern_medchest' ? 0x8a6040 : (BP?.lacquer ?? P.lacquer);
      colors.kit_fabric = FAB[2];
      colors.kit_seam = new THREE.Color(FAB[2]).multiplyScalar(.82);
      colors.kit_goods0 = 0xc8b070; colors.kit_goods1 = 0xd8c890; colors.kit_goods2 = 0x8ab8a0;
      colors.kit_trim = 0xc8a040; colors.linen = 0xe8dcc0;
    }
    if (colors[slot] !== undefined) m.color.set(colors[slot]);
    // Preserve vertex AO and the mapped pixel textures; only this kit's clones change.
    if (slot === 'kit_pink' || slot === 'kit_led') m.emissive.copy(m.color);
    if ((slot === 'kit_fob' || slot === 'kit_meat') && (cyb || space)) { m.emissive.copy(m.color); m.emissiveIntensity = slot === 'kit_meat' ? .25 : .8; }
    if (batch3Props.has(prop) && slot === 'kit_orange' && ['forge', 'oven'].includes(prop)) { m.emissive.set(0xff6a20); m.emissiveIntensity = prop === 'forge' ? 2.6 : 1.4; }
    if (prop === 'sideboard' && slot === 'kit_screen' && P.screen) { m.map = m.emissiveMap = TEX.screen(P.screen); m.color.set(0xffffff); m.emissive.set(0xffffff); m.emissiveIntensity = 1.1; }
    if (prop === 'stove' && slot === 'iron_dark' && (cyb || space)) { m.emissive.set(0xff4020); m.emissiveIntensity = 1.4; }
    if (slot === 'kit_frame' || slot === 'kit_trim' || slot === 'steel' || slot === 'brass') { m.metalness = .2; m.roughness = .45; }
    return (propMaterials[key] = m);
  };
  // Prefix avoids replacing the medieval wardrobe/bed vocabulary in models.js.
  const householdProps = new Set(['chair', 'desk', 'bed', 'washstand', 'settle', 'cupboard', 'closestool', 'counter', 'wardrobe', 'dresser', 'worktop', 'stove']);
  const batch3Props = new Set(['bathtub', 'shower', 'privy', 'capsule', 'bunk', 'forge', 'lathe', 'oven', 'sideboard', 'shelf', 'pew', 'loom']);
  const batch4Props = new Set(['rack', 'sickbed', 'chest', 'sbench', 'wheel', 'mortar', 'laver', 'saunabench']);
  const batch5Props = new Set(['crate', 'stillage', 'stall', 'table', 'form', 'hightable', 'board', 'bikerack', 'cradle']);
  const propBounds = (left, right, bottom, top, rear, front) => [right - left, top - bottom, front - rear, (left + right) / 2, bottom, (rear + front) / 2];
  const layouts = {
    bathtub: (w, d) => { const L = Math.max(w, d) * .8, W = Math.min(w, d) * .6, extra = name === 'cyber' || name === 'space' ? .025 : 0; return [L + extra, .77, W, extra / 2, 0, 0, d >= w]; },
    shower: (w, d) => propBounds(-w / 2, w / 2, 0, 2.01, Math.min(-.48 * d, -.5 * d + .048), Math.max(.48 * d, .5 * d - .02)),
    privy: () => [.98, 2.10, 1, 0, 0, 0],
    capsule: (w, d) => [.84 * w, 2.11, .94 * d + .11, 0, 0, .055],
    bunk: (w, d) => [.86 * w, 1.7, .9 * d + .035, 0, 0, .0175],
    forge: (w, d) => propBounds(-.4 * w, Math.max(.4 * w, .28 * w + .12 * Math.cos(Math.PI / 10)), 0, 2.85, Math.min(-.3 * d - .05, -.625 * d + .14, -.5 * d + .02), Math.max(.3 * d - .05, .02, -.05 + .2 * d + .02)),
    lathe: (w) => [.9 * w, 1.32, .45, 0, 0, 0],
    loom: (w, d) => [.86 * w + .12, 1.35, .7 * d + .17, 0, 0, .035],
    oven: (w, d) => propBounds(-.4 * w, .4 * w, 0, 1.1, -.425 * d, .13 * d + .06),
    sideboard: (w, d) => propBounds(-.45 * w, .45 * w, 0, .98, Math.min(-.4 * d, -.15 * d - .15), .1 * d),
    shelf: (w, d) => [.84 * w + .04, 1.8, .4 * d, 0, 0, -.25 * d],
    pew: (w, d) => propBounds(-.47 * w - .025, .47 * w + .025, 0, .99, Math.min(-.28 * d - .07, -.25 * d - .02), Math.max(.21 * d + .02, .25 * d - .02)),
    chair: () => [.506, 1.06375, .48875, 0, -.00575, -.002875],
    desk: (w, d) => propBounds(Math.min(-.43 * w, -.3 * w - .1 * Math.sin(Math.PI * .4)), Math.max(.43 * w, .25 * w + .18), 0, 1.15, -.4 * d, .2 * d),
    bed: (w, d) => [.86 * w + .04, name === 'space' ? .925 : .83, .9 * d, 0, .07, 0],
    washstand: () => [.56, 1.6, .42, 0, 0, -.05],
    settle: (w, d) => { const rear = Math.max(.3 * d, .25 * d + .09); return [.92 * w, .85, rear + .3 * d, 0, 0, (.3 * d - rear) / 2]; },
    cupboard: (w, d) => [.7 * w + (name === 'cyber' ? .02 : 0), 1.75, .62 * d + .05, 0, 0, -.12 * d + .025],
    closestool: () => [.4, .8, .6, 0, 0, .02],
    counter: (w, d) => propBounds(-.49 * w, Math.max(.49 * w, .3 * w + .18), 0, 1.11, -.32 * d, Math.max(.32 * d, .165)),
    wardrobe: (w, d) => [.86 * w, 1.9, .6 * d + .035, 0, 0, -.15 * d + .0175],
    dresser: (w, d) => propBounds(-.49 * w, .49 * w, 0, 2.05, Math.min(-.5 * d, -.2 * d - .155), Math.max(.1 * d, .08 * d + .02, -.2 * d + .12)),
    worktop: (w, d) => propBounds(-.49 * w, Math.max(.49 * w, .25 * w + .18), 0, 1.14, Math.min(-.5 * d, -.18 * d - .15, -.4 * d - .015), Math.max(.14 * d, .12 * d + .015, -.18 * d + .15)),
    stove: (w, d) => propBounds(Math.min(-.49 * w, -.2 * w - .212), .49 * w, 0, 2.5, Math.min(-.5 * d, -.2 * d - .192, -.33 * d - .1), Math.max(.1 * d, -.2 * d + .192, .08 * d + .01)),
    meatcase: (w, d) => [.96 * w, Math.max(1.16, 1 + .01 * Math.cos(.5) + .245 * d * Math.sin(.5)), .7 * d, 0, 0, 0],
    meatrail: (w, d) => [.9 * Math.max(w, d) + .06, 2.105, .18, 0, 0, 0, d > w],
    serverrack: (w, d) => [w * (1 - .1 / Math.max(1, Math.round(w / .7))), 1.95, .5 * d + .017, 0, 0, -.25 * d + .0085],
    ripperchair: (w, d) => { const L = Math.max(w, d) * .85; return [Math.max(1.06, .76 + .05 * Math.cos(.5) + .55 * Math.sin(.5)), 1.85 + .03 * Math.sin(Math.PI / 3), Math.max(L * .42 + .15, .35) + Math.max(L * .38 + L * .2 * Math.cos(.5) + .05 * Math.sin(.5), .35), 0, 0,
      (Math.max(L * .42 + .15, .35) - Math.max(L * .38 + L * .2 * Math.cos(.5) + .05 * Math.sin(.5), .35)) / 2, w > d]; },
    medpod: (w, d) => { const W = Math.min(w, d) * .7, L = Math.max(w, d) * .88; return [W * 1.02, .975, L + .075, 0, 0, -.0125, w > d]; },
    shelving: (w, d) => [.88 * w + .04, P.neon || P.strips ? 1.935 : 1.9, .45 * d + (P.neon || P.strips ? .005 * d + .015 : 0), 0, 0, -.25 * d + (P.neon || P.strips ? (.005 * d + .015) / 2 : 0)],
    palletrack: (w, d) => [.96 * Math.max(w, d) + .07, 2.6, .8 * Math.min(w, d) + .07, 0, 0, 0, d > w],
    forklift: () => [.98, 1.9, 1.95, 0, 0, -.225],
    keyrack: (w, d) => [.9 * w, .9, .12, 0, 1.05, -d / 2 + .12],
    trolley: () => [.7, 1.64 + .02 * Math.sin(Math.PI / 3), .5, 0, 0, 0],
    wcstall: (w, d) => { const rear = Math.min(-.48 * d, -d / 2 + .02), front = Math.max(.48 * d, d / 2 - .04 + .82 * w * Math.sin(.5) + .02 * Math.cos(.5)); return [Math.max(w, .4), 1.875, front - rear, 0, 0, (front + rear) / 2]; },
  };
  layouts.kingbed = layouts.greatbed = layouts.bed;
  householdProps.add('kingbed'); householdProps.add('greatbed');
  for (const [prop, layout] of Object.entries(layouts)) {
    const fallback = build2[prop];
    if (!fallback || (name === 'eastern' && (householdProps.has(prop) || batch3Props.has(prop)))) continue; // Eastern kit intentionally has its own prop vocabulary.
    build2[prop] = (w, d, ...args) => {
      // Salvage has different objects: pallet bed, paper desk, mirrorless basin,
      // and live drum stove. Keep those deliberate silhouettes and fire metadata.
      if (name === 'scrap' && ['bed', 'kingbed', 'greatbed', 'desk', 'washstand', 'stove'].includes(prop)) return fallback(w, d, ...args);
      // Preserve distinct salvage objects and the station fabricator / gear racks.
      if (batch3Props.has(prop) && ((name === 'scrap' && ['bathtub', 'privy', 'bunk', 'forge', 'sideboard'].includes(prop)) || (prop === 'forge' && name === 'space') || (prop === 'shelf' && (name === 'cyber' || name === 'space')))) return fallback(w, d, ...args);
      const model = cloneGLB(prop === 'greatbed' ? 'kit_kingbed' : householdProps.has(prop) || batch3Props.has(prop) ? 'kit_' + prop : prop);
      if (!model) return fallback(w, d, ...args);
      const [width, height, depth, x, y, z, turn] = layout(w, d);
      model.scale.set(width, height, depth); model.position.set(x, y, z);
      model.traverse((o) => { if (o.isMesh) o.material = propMaterial(prop, o.material); });
      const g = new THREE.Group(); g.name = prop; g.add(model);
      if (turn) g.rotation.y = prop === 'bathtub' ? -Math.PI / 2 : Math.PI / 2;
      // Keep setting-only luminous trim outside the shared geometry.
      if (prop === 'meatcase') neon(g, w * .96 * .9, 0, .2, d * .35 + .01);
      if (prop === 'shelving') neon(g, w * .86, 0, 1.92, -d * .02);
      if (prop === 'desk') lampAt(g, -w * .3, 1.0, -d * .2);
      if (['bed', 'kingbed', 'greatbed'].includes(prop)) neon(g, w * .86 * .9, 0, .12, d * .45 + .01);
      if (['bed', 'kingbed', 'greatbed'].includes(prop) && name === 'space') box(w * .86 * .8, .03, .03, glowM(P.glow2), 0, .98, -d * .45 + .09, g).castShadow = false;
      if (prop === 'cupboard') {
        if (name === 'cyber') for (const sx of [-1, 1]) box(.02, 1.7, .02, glowM(P.glow), sx * w * .35, .875, d * .19, g).castShadow = false;
        if (P.neon || P.strips) box(.16, .05, .01, glowM(P.glow2 || P.glow, 2), -w * .15, 1.5, d * .19 + .01, g).castShadow = false;
      }
      if (prop === 'stove') neon(g, w * .6, 0, 1.64, -d * .2 + .14, P.glow2 || P.glow);
      if (prop === 'pew' && name === 'cyber') neon(g, w * .94, 0, .1, d * .2);
      if (prop === 'bathtub') { const L = Math.max(w, d) * .8; if (P.neon || P.strips) box(.025, .03, Math.min(w, d) * .6, glowM(P.glow2 || P.glow, 2.2), L / 2 + .0125, .05, 0, g).castShadow = false; }
      if (prop === 'forge') { flame(g, -w * .1, .95, -.05 + d * .2, .4); g.userData.fire = [0, 1, 0]; }
      if (prop === 'counter') neon(g, w * .9, 0, .9, d * .28);
      if (prop === 'dresser') neon(g, w * .9, 0, 1.43, -d * .2, P.glow2 || P.glow);
      return g;
    };
    // Composite builders (table chairs, civic chair rows, trough, hearth) use C.
    if (householdProps.has(prop) || batch3Props.has(prop)) C[prop] = build2[prop];
  }

  // Batch 4 has its own eastern assets; those names never replace modern props.
  const nextLayouts = name === 'eastern' ? {
    bed: (w, d) => propBounds(-.4 * w, .4 * w, 0, .225, Math.min(-.43 * d, .02 - .35 * d), Math.max(.43 * d, .02 + .35 * d)),
    settle: (w, d) => propBounds(-.47 * w, .47 * w, 0, .82, Math.min(-.35 * d, -.33 * d - .025, -.15), Math.max(.35 * d, .15)),
    cupboard: (w, d) => propBounds(-.43 * w, .43 * w, .05, 1.81, -.45 * d, Math.max(.15 * d, .13 * d + .035)),
    medchest: (w, d) => { const jars = Math.round(w * 2); return propBounds(-.47 * w, Math.max(.47 * w, jars ? -.47 * w + .2 + (jars - 1) * .45 + .08 : 0), 0, jars ? 2.1 : 1.9, Math.min(-.44 * d, -.22 * d - .08), Math.max(.045, -.22 * d + .08)); },
  } : {
    rack: (w, d) => propBounds(-.44 * w, Math.max(.44 * w, .43 * w + .01), 0, 1.85, -.5 * d, .013),
    sickbed: (w, d) => { const W = Math.min(w, d) * .62, L = Math.max(w, d) * .85; return [...propBounds(-W / 2 - .33, W / 2 + .18 + .12 * Math.cos(Math.PI / 10), 0, 1.6, -L / 2 - .005, L / 2), w > d]; },
    chest: (w, d) => propBounds(Math.min(-.41 * w, -.28 * w - .03), Math.max(.41 * w, .28 * w + .03), 0, .46, -.29 * d, Math.max(.29 * d, .28 * d + .01)),
    sbench: (w, d) => [.98 * w, .49, .55 * d, 0, 0, -.2 * d],
    wheel: () => [.8, 1.03, .45, 0, 0, 0],
    mortar: () => [.9, 1.2, .55, 0, 0, -.05],
    laver: (w, d) => propBounds(-.46 * w, .46 * w, 0, 1.175, Math.min(-.425 * d, -.4 * d - .015, -.35 * d - .06, -.38 * d - .025), Math.max(.025 * d, -.02 * d + .025)),
    saunabench: (w, d) => propBounds(Math.min(-.48 * w, w / 2 - .45), Math.max(.48 * w, w / 2 - .05), -.005, .93, Math.min(-.5 * d, d / 2 - .45), Math.max(.3 * d + .025, d / 2 - .05)),
  };
  for (const [prop, layout] of Object.entries(nextLayouts)) {
    const fallback = build2[prop];
    if (!fallback) continue;
    const asset = name === 'eastern' ? 'eastern_' + prop : prop;
    build2[prop] = (w, d, ...args) => {
      if ((prop === 'rack' && name === 'cyber') || (prop === 'sickbed' && name === 'scrap')) return fallback(w, d, ...args);
      const model = cloneGLB('kit_' + asset);
      if (!model) return fallback(w, d, ...args);
      const [width, height, depth, x, y, z, turn] = layout(w, d);
      model.scale.set(width, height, depth); model.position.set(x, y, z);
      model.traverse(o => { if (o.isMesh) o.material = propMaterial(asset, o.material); });
      const g = new THREE.Group(); g.name = asset; g.add(model);
      if (turn) g.rotation.y = Math.PI / 2;
      if (prop === 'chest' && (P.strips || P.neon)) box(w * .4, .02, .01, glowM(P.glow2 || P.glow, 2), 0, .3, d * .28, g).castShadow = false;
      return g;
    };
    if (name === 'eastern') E[prop] = build2[prop]; else C[prop] = build2[prop];
  }

  // Batch 5 preserves composite contents and chair counts. These assets contain
  // only the furniture below the contents; the other replacements are complete.
  const finalLayouts = name === 'eastern' ? {
    chair: () => [.644, 1.15575, .4945, 0, 0, -.00575],
    counter: (w, d) => propBounds(-.49 * w, Math.max(.49 * w, .25 * w + .2), 0, .995, Math.min(-.3 * d, -.1), Math.max(.3 * d, .1)),
    cradle: () => [.76, .53, .5, 0, 0, 0],
  } : {
    crate: () => [.56, .72, .45, 0, 0, 0],
    stillage: (w, d) => { const x = Math.max(.44 * w + .02, .45 * w, .3 * w + .15), z = Math.max(.3 * d + .02, .31 * d, .17); return [2 * x, 1.6, 2 * z, 0, 0, 0]; },
    form: (w, d) => [.86 * w, .465, .4 * d, 0, 0, 0],
    cradle: () => [.7, .85, .5, 0, -.005, 0],
    board: (w, d) => [.94 * w, 1, .11, 0, .95, -.5 * d + .185],
    bikerack: (w, d) => { const L = Math.max(w, d) * .9, bottom = .32 - .325 * Math.cos(Math.PI / 18); return [.6, .7925 - bottom, 2 * Math.max(.45 * L, .32 * L / 1.2 + .325), 0, bottom, 0, w > d]; },
  };
  for (const [prop, layout] of Object.entries(finalLayouts)) {
    const fallback = build2[prop], asset = name === 'eastern' ? 'eastern_' + prop : prop;
    build2[prop] = (w, d, ...args) => {
      // The luminous wall displays remain screens, without a marker tray.
      if (prop === 'board' && (name === 'space' || name === 'cyber')) return fallback(w, d, ...args);
      const model = cloneGLB('kit_' + asset);
      if (!model) return fallback(w, d, ...args);
      const [width, height, depth, x, y, z, turn] = layout(w, d);
      model.scale.set(width, height, depth); model.position.set(x, y, z);
      model.traverse(o => { if (o.isMesh) o.material = propMaterial(asset, o.material); });
      const g = new THREE.Group(); g.name = asset; g.add(model);
      if (turn) g.rotation.y = Math.PI / 2;
      return g;
    };
    if (name === 'eastern') E[prop] = build2[prop]; else C[prop] = build2[prop];
  }
  if (name !== 'eastern') for (const [prop, count] of [['table', 5], ['hightable', 3], ['stall', 2]]) {
    const fallback = build2[prop];
    build2[prop] = (w, d, ...args) => {
      const model = cloneGLB('kit_' + prop);
      const g = fallback(w, d, ...args);
      if (!model) return g;
      // The builders emit the top/supports first, before contents. Stall's chair
      // groups are retained. Never fit the table to the combined chairs' bounds.
      // ponytail: first-N order is fixed here; use named support groups if those builders reorder.
      const parts = g.children.filter(o => o.isMesh).slice(0, count);
      const bounds = new THREE.Box3();
      for (const part of parts) bounds.union(new THREE.Box3().setFromObject(part));
      bounds.getSize(model.scale); bounds.getCenter(model.position); model.position.y = bounds.min.y;
      model.traverse(o => { if (o.isMesh) o.material = propMaterial(prop, o.material); });
      g.remove(...parts); model.name = 'kit_' + prop; g.add(model); g.name = prop;
      return g;
    };
    C[prop] = build2[prop];
  }

  if (false) { const t = ptex('cyberline', (px) => { px('#000000', 0, 0, 32, 32); px('#ff3ab0', 0, 26, 32, 1); px('#40e8ff', 0, 4, 32, 1); });   // a pink line low on the wall, a cyan one high
    const w0 = M.wall; w0.emissive = new THREE.Color(0xffffff); w0.emissiveMap = t; w0.emissiveIntensity = 1.4; }
  const MK = {};   // the small materials, made once
  const matOver = {
    plaster: () => M.wall, plasterLow: () => M.wallLow, lime: () => M.wall, beam: () => M.beam, cap: () => M.cap, wood: () => M.wood, dark: () => M.dark,
    floor: () => M.floor, boards: () => M.boards, worn: () => M.worn, hallF: () => M.hall, earth: () => M.earth, yardE: () => M.earth, stone: () => M.stone, stoneBig: () => M.stone, fence: () => M.fence,
    wains: () => M.wallLow,
    // the small stuff the medieval builders still reach for: iron, pewter, linen, coloured cloth, clay, straw
    iron: () => (MK.ironK ??= name === 'eastern' ? pl(0x3a3430, { metal: .5, rough: .5 }) : M.metal), pewter: () => M.metal, linen: () => (MK.linenK ??= pl(name === 'scrap' ? 0xb8ae98 : 0xeae6dc, { rough: .95 })),
    red: () => (MK.redK ??= fab(0)), teal: () => (MK.tealK ??= fab(1)), clay: () => (MK.clayK ??= pl(name === 'eastern' ? 0x8a5a3a : 0xd8d4cc, { rough: name === 'eastern' ? .6 : .35 })),
    ...(name === 'eastern' ? { glass: () => (MK.glassK ??= pl(0xf2ead8, { rough: .9, emissive: 0xf0e0c0, ei: .35 })) } : {}),   // paper-screened windows
    ...(name === 'space' || name === 'cyber' ? { straw: () => (MK.strawK ??= pl(name === 'space' ? 0xc8ccd2 : 0x3a3c44, { rough: .8 })), glass: () => (MK.glassK ??= name === 'space' ? tm(TEX.stars(), { emissive: 0xffffff, emap: true, ei: .9 }) : pl(0x2a3a58, { rough: .2, emissive: 0x5a2a7a, ei: .5 })) } : {}),
  };
  if (name === 'eastern') { matOver.wood = () => (MK.timber ??= pl(0x9a7a58, { rough: .8 })); matOver.dark = () => (MK.timberD ??= pl(0x5e4230, { rough: .8 })); }   // trade tools in plain timber, not the house's lacquer
  matOver.cobble = () => M.street;
  if (name === 'eastern' && h.look === 'japanese') { matOver.floor = () => (MK.tatami ??= tm(TEX.tile('#c8c48a', '#bcb87e', '#3a3226', 2))); matOver.boards = matOver.floor; matOver.hallF = matOver.floor; }   // tatami mats edged in dark cloth, the hall on bare boards
  if (name === 'eastern' && h.look === 'korean') { matOver.floor = () => (MK.jangpan ??= tm(TEX.tile('#d0a860', '#c49c56', '#9a7438', 2))); matOver.boards = matOver.floor; matOver.worn = matOver.floor; matOver.hallF = () => (MK.maru ??= tm(TEX.boards('#a07a50', '#946e46', '#5e4630'))); }   // and the hall's open floor is a maru of boards   // ondol floors under oiled jangpan paper, not boards
  // stairs, the spiral's stone, timber in a trade's tools: the kit's own
  const tex = { stair_tread: () => M.tread, wood: () => M.stairWood, pave: () => M.stone, cobble: () => M.street, wood_v: () => M.fence, board: () => M.boards, floor_hall: () => M.hall, ashlar: () => M.wall, encaustic: () => M.hall,
    // church windows: paper lattice (eastern), neon glass (cyber), a lit panel (station); modern and salvage keep stained glass
    ...(name === 'eastern' ? { stained: () => tm(TEX.shoji(), { emissive: 0xfff0d8, emap: true, ei: .5 }) } : name === 'cyber' ? { stained: () => pl(0x4a2a6a, { rough: .2, emissive: 0xb040ff, ei: .9 }) } : name === 'space' ? { stained: () => pl(0xc8e0f0, { rough: .3, emissive: 0x9ad0ff, ei: .9 }) } : name === 'scrap' ? { stained: () => tm(TEX.tile('#6a9a7a', '#a8804a', '#2a2a24', 4), { emissive: 0xffffff, emap: true, ei: .5 }) } : {}),
    ...(name === 'eastern' ? {} : { brick_a: () => M.wallLow, stone_big: () => M.stone, bark: () => M.wood, dirt: () => M.earth }) };
  // stairs, ladders and door frames: steel for the contemporary kits, lacquered timber for the eastern
  if (name === 'eastern') Object.assign(tex, { ladder: () => (MK.timberD ??= pl(0x5e4230, { rough: .8 })), jamb: () => (MK.jamb ??= pl(BP?.lacquer ?? P.lacquer, { rough: .35 })) });
  else Object.assign(tex, { ladder: () => (MK.ladder ??= pl(name === 'scrap' ? 0x7a7a74 : name === 'space' ? 0xd0d6dc : name === 'cyber' ? 0x6a6e7a : 0x9aa0a8, { metal: .6, rough: .4 })), spiral: () => M.tread, newel: () => M.metal, drum: () => M.wallLow,
    jamb: () => (MK.jamb ??= name === 'cyber' ? pl(0x3a3c46, { emissive: 0xb02a8a, ei: .45, rough: .4 }) : name === 'space' ? pl(0xd8dce2, { emissive: 0x60d0ff, ei: .25, rough: .4 }) : name === 'scrap' ? pl(0x6a6a66, { metal: .5, rough: .7 }) : pl(period ? 0x4a2e20 : 0xf2f0ea, { rough: .4 })) });
  if (period) Object.assign(build2, twentiesPieces({ box, cyl, pl, wood: wd, dark: dk }));
  if (KO) Object.assign(build2, KO);   // the floor-living pieces stand over the modelled eastern furniture
  return { name, period, pal: P, bpal: BP, mat: matOver, build: build2, posts: P.posts, tex, stair: name === 'eastern' ? 'winder' : null, ladder: name === 'modern' || name === 'cyber' || name === 'space' ? 'spiral' : null };
}
