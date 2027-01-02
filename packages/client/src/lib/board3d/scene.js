// @ts-nocheck
// ──────────────────────────────────────────────
// HD-2D combat board backdrop (fork, 3D pivot phase 7): the battlefield's cells drawn as a lit 3D diorama under the
// board's own squares. The board keeps every square as a button laid on a CSS-tilted plane (its highlights, focus and
// clicks are untouched) and its tokens stand up as cards; this scene draws only the ground under them, with a camera
// matched to the CSS perspective so each square lands on its own patch of 3D ground: raised ground stands as a block
// of earth, forests grow trees, mountains rock, ruins broken walls, walls masonry, water a sunk pool.
// ──────────────────────────────────────────────
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { build, tex, preloadGLB, flame } from '../hd2d/models.js';
import { owTex, owBase, lump, SET_PROPS, SET_BOARD_PROPS } from '../dungeon3d/props.js';
import { dungeonLook } from '../dungeon3d/scene.js';
import { houseLamp, houseWallItem } from '../dungeon3d/props-house.js';
import { wallFixture } from '../dungeon3d/dressing.js';
import { interiorKitFor, kitPeriod, makeKit, setKitPeriod } from '../hd2d/kits.js';
import { pavingTex } from './paving.js';
import { LIFT } from '../hd2d/folk3d/lift.js';
import { STREET } from './street.js';
import { cellCenters } from './cells.js';
import { belowOf } from './below.js';
import { drawLandmarks, markStands } from './landmarks.js';
import { dressed, sarcophagus } from '../dungeon3d/props-fine.js';
import { crystalGeo, forge, paint } from '../dungeon3d/forge.js';
import { boardPackCell } from '@marinara-engine/shared';
import { framePace } from '../frame-pace.ts';

/** How high one level of raised ground stands, in cells (the board's squares are lifted the same). */
export const BOARD3D_LIFT = .7;   // (the owner 12-21: steps 75% taller, with cliff faces, so height reads from the board's camera)
/** How far the board is tipped back from flat (degrees). */
export const BOARD3D_TILT = 36;

let atlasP = null;
function groundLayer(name) {
  const t = new THREE.Texture(); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  atlasP = atlasP || Promise.all([fetch(owBase() + 'ground.json').then((r) => r.json()), new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = owBase() + 'ground.png'; })]);
  atlasP.then(([meta, im]) => { const i = Math.max(0, meta.layers.indexOf(name)), n = meta.size, c = document.createElement('canvas'); c.width = c.height = n;
    c.getContext('2d').drawImage(im, 0, i * n, n, n, 0, 0, n, n); t.image = c; t.needsUpdate = true; }).catch(() => {});
  return t;
}
const G = (n) => () => groundLayer(n), H = (n) => () => tex(n), O = (n) => () => owTex(n);
/** Each battlefield's ground, rock, walls, water and growth. Textures span 4 cells (128 texels) unless said. */
const LOOKS = {
  default: { ground: G('grass@summer'), ruin: H('m/cobble'), rock: O('limestone'), wall: H('ashlar'), water: 0x2a6a90, growth: 'tree', side: G('rock') },
  forest: { ground: G('forestfloor@summer'), ruin: G('rubbleground'), rock: O('limestone'), rockTint: 0x8e8c80, wall: H('ashlar'), water: 0x2a5a70, growth: 'tree', side: G('rock') },
  plains: { ground: G('meadow@summer'), ruin: H('m/cobble'), rock: O('limestone'), wall: H('ashlar'), water: 0x2a6a90, growth: 'tree', side: G('rock') },
  mountains: { ground: G('scree'), tint: 0xc4c0b0, ruin: G('rock'), rock: O('limestone'), wall: H('ashlar'), water: 0x2a6a90, growth: 'pine', side: G('rock') },
  swamp: { tint: 0x9a9468, ground: G('grass@summer'), ruin: G('mud'), rock: O('limestone'), rockTint: 0x8a8a74, wall: H('brick_a'), water: 0x3e5a58, growth: 'tree', side: G('mud') },
  desert: { ground: G('sand'), ruin: G('cracked'), rock: O('limestone'), rockTint: 0xd0a878, wall: H('ashlar'), wallTint: 0xf0d4a8, water: 0x2a8090, growth: 'scrub', side: G('sand'), tint: 0xf0e0c0 },
  snow: { ground: G('snow'), ruin: G('scree'), rock: O('limestone'), wall: H('ashlar'), water: 0x4a7a98, growth: 'pine', side: G('rock'), snow: true, sideTint: 0xb8b0a8, tint: 0xf4f6ff },
  water: { ground: G('sand'), ruin: G('shingle'), rock: O('limestone'), rockTint: 0xb8ac98, wall: H('ashlar'), wallTint: 0xe8dcc8, water: 0x2a7aa0, growth: 'tree', side: G('sand') },
  // the open range of a western: dry scrub and bare earth, red sandstone for rock, scrub not trees
  range: { ground: G('cracked'), ruin: G('scrub'), rock: O('limestone'), rockTint: 0xc08866, wall: O('limestone'), wallTint: 0xc89a74, water: 0x3a7a80, growth: 'scrub', side: G('cracked'), tint: 0xf0d4aa },
  wasteland: { ground: G('cracked'), ruin: G('rubbleground'), rock: O('limestone'), rockTint: 0xb0a088, wall: O('limestone'), wallTint: 0xa89880, water: 0x5a6a30, growth: 'dead', side: G('cracked') },
  // a zombie apocalypse's fields and ruins: the old town's broken paving and asphalt, taken back by grass and young trees
  overgrown: { ground: G('wildasphalt@summer'), ruin: G('wildslabs@summer'), rock: O('limestone'), rockTint: 0xa8a49c, wall: O('limestone'), wallTint: 0xa8a49a, water: 0x3e5a50, growth: 'tree', side: G('wildasphalt@summer') },
  volcanic: { ground: G('ash'), ruin: G('scorch'), rock: O('limestone'), rockTint: 0x9a8c86, wall: G('rock_dark'), wallTint: 0x8a6250, water: 0xff5a10, lava: true, growth: 'dead', side: G('rock_dark'), sideTint: 0xd0a890 },
  ruins: { ground: G('grass@summer'), ruin: G('rubbleground'), rock: O('limestone'), wall: H('ashlar'), wallTint: 0xd8d0c0, water: 0x2a6a90, growth: 'tree', side: G('rock') },
  city: { ground: G('setts'), ruin: H('m/cobble'), rock: O('limestone'), wall: H('brick_a'), water: 0x2a5a78, growth: 'tree', side: G('setts') },
  castle: { ground: H('m/floor_hall'), ruin: H('m/floor_worn'), rock: O('limestone'), rockTint: 0x8a8680, wall: H('ashlar'), water: 0x2a5a78, growth: 'column', side: H('stone_block'), indoor: true },
  mansion: { tint: 0xd8ccc0, ground: H('m/floor_wood'), ruin: H('m/floor_hall'), rock: O('limestone'), rockTint: 0x8a8680, wall: H('m/plaster_cream'), wallTint: 0xd8cebe, water: 0x2a5a78, growth: 'column', side: H('stone_block'), indoor: true },
  dungeon: { ground: H('m/floor_worn'), ruin: H('m/floor_hall'), rock: O('limestone'), rockTint: 0x7a7670, wall: H('ashlar'), wallTint: 0x9a928a, water: 0x2a5a60, growth: 'crystal', side: H('crypt_stone'), indoor: true, dark: true },
  cave: { ground: G('rock_dark'), tint: 0xecd4b4, ruin: G('scree'), rock: O('limestone'), rockTint: 0x7a8090, wall: O('space/rock_a'), water: 0x2a5a78, growth: 'crystal', side: O('space/rock_a'), indoor: true, dark: true },
  // the open deck of a ship on the water
  afloat: { ground: H('m/floor_wood'), tint: new THREE.Color(2.3, 2.5, 2.6), ruin: H('m/floor_wood'), rock: H('m/floor_wood'), wall: H('m/floor_wood'), wallTint: 0xb08c60, water: 0x1f5f86, growth: null, side: H('m/floor_wood') },
  spaceship: { ground: () => extTex('space/deck'), groundTint: 0xc8ccd4, ruin: () => extTex('space/panel_steel'), rock: O('space/hull_b'), wall: O('space/hull_a'), water: 0x40c8e0, growth: 'console', side: O('space/hull_b'), indoor: true },
};
/** The green outdoor battlefields a wasteland setting draws as its own: dry, dead and cracked. */
const WINTRY = new Set(['forest', 'plains', 'mountains']);
const WASTE_AS = { ruins: 'wasteland', plains: 'wasteland', forest: 'wasteland', swamp: 'wasteland' };
/** What stands on a cover square indoors and in town, by battlefield: light cover (the board's forest squares), heavy
 *  cover (its ruins) and what fills a square nothing passes (a solid one that is not a wall). hd2d model names. */
const COVER = {
  mansion: { light: ['table_small', 'bench', 'shelf', 'wardrobe', 'barrel', 'desk'], heavy: ['tipped_stool', 'crate', 'table_long', 'wine_rack'], solid: ['column', 'statue'] },
  castle: { light: ['weapon_rack', 'armour_stand', 'brazier', 'barrel', 'shield_stack'], heavy: ['crate', 'table_long', 'rubble'], solid: ['column', 'statue'] },
  dungeon: { light: ['crate', 'barrel', 'crate_sacks', 'brazier'], heavy: ['rubble', 'bones', 'tomb'], solid: ['column'] },
  ruins: { light: null, heavy: null, solid: ['column', 'statue'] },
  spaceship: { light: null, heavy: ['crate', 'pallet'], solid: null },
  afloat: { light: ['barrel', 'crate_sacks', 'crate'], heavy: ['crate', 'barrel'], solid: ['barrel'] },
  town: { light: ['hay', 'barrel', 'crate_sacks', 'planter', 'woodpile'], heavy: ['crate', 'barrel', 'crate_sacks'], solid: null },
};
/** A dungeon set's own prop slots used as cover, by set: light cover, heavy cover, solid (slot 5, the way out,
 *  never; a set whose solid squares are 'rock' or a 'pillar' has no prop for them: what is cover on one square is
 *  never what nothing passes on another; thin stands and lamps that read as sticks from the board's height left out). */
const SET_COVER = {
  cave_rock: { light: [1, 4, 3, 7], heavy: ['slabs', 'slabs', 2], solid: 'rock' },
  cave_ice: { light: [1, 3, 6], heavy: [2, 7, 0], solid: 'rock' },
  cave_crystal: { light: [0, 1, 2], heavy: ['slabs', 3, 4, 0, 1], solid: 'rock' },
  cave_lava: { light: [1, 2, 6], heavy: ['slabs'], solid: 'rock' },
  dungeon_crypt: { light: [1, 6, 3], heavy: ['sarc', 'sarc', 1], solid: 'pillar' },
  dungeon_sewer: { light: [0, 3, 6, 0], heavy: [1, 2, 6], solid: 'pillar' },   // grates, valves, outflows and spoil; a crate or barrel only rarely
  dungeon_temple: { light: [3, 4, 7], heavy: [0, 1], solid: 'pillar' },
  building_manor: { light: [0, 4, 0], heavy: [2, 1, 3], solid: 'pillar' },
  building_keep: { light: [0, 4, 3], heavy: [2, 7, 1], solid: 'pillar' },
  building_temple: { light: [0, 0, 4], heavy: [2, 1, 7], solid: 'pillar' },
  station_corridor: { light: [3, 4, 1], heavy: [7, 0, 1], solid: 'pillar' },
  station_lab: { light: [1, 3, 7], heavy: [4, 1, 3], solid: 'pillar' },   // no hologram: a see-through thing on a square read as nothing there
  station_engine: { light: [3, 4, 6], heavy: [1, 7, 2], solid: 'pillar' },
  station_hydro: { light: [0, 3, 6], heavy: [0, 1, 7], solid: 'pillar' },
};
/** A battlefield's mood: the dark it fades into, the colour grade's shadow and highlight tints, what drifts in the air. */
const MOOD = {
  default: { bg: 0x10141a, lo: [.9, .95, 1.08], hi: [1.05, 1.0, .92], air: 'dust' },
  forest: { bg: 0x0c140e, lo: [.86, .98, 1.0], hi: [1.04, 1.02, .9], air: 'spores' },
  swamp: { bg: 0x0e130c, lo: [.86, .96, .92], hi: [.98, 1.02, .88], air: 'spores' },
  snow: { bg: 0x141a24, lo: [.88, .94, 1.12], hi: [.98, 1.0, 1.06], air: 'snow' },
  mountains: { bg: 0x12161c, lo: [.88, .94, 1.08], hi: [1.02, 1.0, .96], air: 'dust' },
  desert: { bg: 0x1a140c, lo: [.96, .92, 1.0], hi: [1.08, 1.0, .86], air: 'dust' },
  wasteland: { bg: 0x16130e, lo: [.94, .92, .96], hi: [1.06, .98, .86], air: 'dust' },
  overgrown: { bg: 0x12140f, lo: [.92, .96, .94], hi: [1.02, 1.04, .96], air: 'spores' },
  haunted: { bg: 0x0e1212, lo: [.9, .96, .98], hi: [.98, 1.0, .97], air: 'mist' },
  volcanic: { bg: 0x160a06, lo: [.96, .86, .9], hi: [1.1, .96, .84], air: 'embers' },
  cave: { bg: 0x06080a, lo: [.86, .92, 1.1], hi: [1.06, 1.0, .9], air: 'dust' },
  dungeon: { bg: 0x08070a, lo: [.92, .92, 1.0], hi: [1.08, .98, .86], air: 'dust' },
  spaceship: { bg: 0x080a10, lo: [.86, .94, 1.12], hi: [1.0, 1.02, 1.04], air: 'motes' },
  cyber: { bg: 0x0a0812, lo: [.86, .9, 1.14], hi: [1.06, .96, 1.08], air: 'motes' },
  city: { bg: 0x12100e, lo: [.9, .94, 1.06], hi: [1.06, 1.0, .9], air: 'dust' },
};
const AIR = { dust: { n: 120, c: 0xfff0d0, s: .05, v: [0, 0, .04], o: .5 }, mist: { n: 70, c: 0xdce4e2, s: .2, v: [.03, 0, .005], o: .22 }, spores: { n: 140, c: 0xd8ff90, s: .05, v: [0, 0, .06], o: .7 }, snow: { n: 260, c: 0xffffff, s: .07, v: [.12, 0, -.5], o: .85 },
  embers: { n: 160, c: 0xff8a30, s: .06, v: [0, 0, .45], o: .9 }, motes: { n: 100, c: 0xa8e0ff, s: .04, v: [0, 0, .03], o: .6 } };
// the town exteriors' own pixel textures per setting (public/hd2d/ext/<kit>/<name>.png)
// space weather as a deck shows it (spaceWeather below)
const SPACE_WEATHER = { ion_storm: { flicker: 1 }, solar_flare: { pulse: 0xff9040 }, radiation: { pulse: 0x50ff88 }, debris_shower: { shake: 1 } }, SPACE_TINT = new THREE.Color(), STILL = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const extCache = {}, extLoader = new THREE.TextureLoader();
function extTex(name) {
  if (extCache[name]) return extCache[name];
  const t = extLoader.load('/hd2d/ext/' + name + '.png'); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (extCache[name] = t);
}
/** A town board's ground by setting: the street, the heavy-cover squares, the sides of raised ground. */
const TOWN_GROUND = { modern: ['modern/slabs', 'modern/asphalt_light', 'modern/concrete'], cyber: ['cyber/asphalt', 'cyber/asphalt_wet', 'cyber/concrete'], space: ['space/deck', 'space/slabs', 'space/panel_steel'],
  scrap: ['scrap/dry', 'scrap/broken', 'scrap/concrete'], western: ['scrap/dry', 'scrap/dry', 'scrap/broken'], eastern: ['eastern/slabs_big', 'eastern/slabs', 'eastern/brick_grey'] };
// the interior kits' helpers (as in hd2d/interior3d.js), small enough to keep here rather than load the whole interior scene
const KSZ = {}, kBox = (w, h, d, m, x = 0, y = 0, z = 0, parent) => { const g = new THREE.BoxGeometry(w, h, d), n = KSZ[m.map?.__name];
  if (n) { const uv = g.attributes.uv; [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]].forEach((sp, f) => { for (let k = f * 4; k < f * 4 + 4; k++) uv.setXY(k, uv.getX(k) * sp[0] * 32 / n, uv.getY(k) * sp[1] * 32 / n); }); }
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); parent?.add(o); return o; };
const kCyl = (a, b, h, m, x, y, z, parent, n = 10) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, n), m); o.position.set(x, y, z); parent.add(o); return o; };
const kFit = (g, fw, fd, grow = 1.25) => { const fp = g.userData.fp || { w: 1, d: 1 }; g.scale.setScalar(Math.min(fw / fp.w, fd / fp.d, grow)); return g; };
const kitCache = {}, roomKitOf = (name) => (kitCache[name + (kitPeriod() || '')] ??= makeKit(name, { box: kBox, cyl: kCyl, flame, build, fitTo: kFit, SZ: KSZ }));
/** A room fought in, by setting: the interior kit's floor and walls, its furniture as cover ([model, size]), a rug, and
 *  the light on its back wall. `mansion` is any furnished room (a flat, a school, an office, a teahouse), `dungeon` a bare
 *  one (a car park, a warehouse, a bunker), `castle` a temple's court. */
const ROOMS = {
  mansion: {
    modern: { floor: 'floor', cap: 0x8c8478, rug: 0x5a6a78, edge: 0xc8c0b0, lamp: 0xffe2b0, light: [['settle', .85], ['table', .85], ['desk', .85], ['sideboard', .85], ['chest', .9]], heavy: [['shelf', .62], ['counter', .9], ['cupboard', .62]], solid: ['pillar'] },
    cyber: { floor: 'floor', span: 2, cap: 0x3e4250, lamp: 0xff40c0, light: [['settle', .85], ['table', .85], ['desk', .85], ['sideboard', .85], ['chest', .9]], heavy: [['rack', .62], ['counter', .9], ['cupboard', .62]], solid: ['pillar'] },
    space: { floor: 'worn', dim: .85, cap: 0x5a6674, rug: 0x2e5478, edge: 0xc8ced6, lamp: 0xc8ecff, light: [['settle', .85], ['table', .85], ['desk', .85], ['chest', .9]], heavy: [['rack', .62], ['counter', .9], ['crate', 1]], solid: ['pillar'] },
    scrap: { floor: 'boards', cap: 0x6e6254, lamp: 0xffb060, light: [['settle', .85], ['table', .85], ['barrel', .85], ['chest', .9]], heavy: [['crate', 1], ['counter', .9], ['stillage', .62]], solid: ['pillar'] },
    eastern: { floor: 'boards', cap: 0x6a4434, rug: 0xa89c68, edge: 0x2c3428, lamp: 0xff8a50, light: [['table', .85], ['chest', .9], ['desk', .85], ['settle', .85]], heavy: [['counter', .9], ['dresser', .62], ['cupboard', .62]], solid: ['pillar'] },
  },
  dungeon: {
    modern: { floor: 'stone', dim: .62, bare: true, cap: 0x7a766e, lamp: 0xe8f0ff, light: [['barrel', .85], ['sack', 1]], heavy: [['crate', 1.1], ['stillage', .62]], solid: ['pillar'] },
    cyber: { floor: 'stone', bare: true, cap: 0x4a4e5c, lamp: 0x40e8ff, light: [['barrel', .85], ['sack', 1]], heavy: [['chest', 1.1], ['rack', .62]], solid: ['pillar'] },
    space: { floor: 'worn', dim: .8, bare: true, cap: 0x5a6674, lamp: 0xc8ecff, light: [['barrel', .85], ['sack', 1]], heavy: [['crate', 1.1], ['stillage', .62]], solid: ['pillar'] },
    scrap: { floor: 'stone', dim: .8, bare: true, cap: 0x6e6254, lamp: 0xffb060, light: [['barrel', .85], ['sack', 1]], heavy: [['crate', 1.1], ['stillage', .62]], solid: ['pillar'] },
  },
  castle: { eastern: { floor: 'hallF', span: 2, bare: true, cap: 0x6a4434, lamp: 0xff8a50, light: [['brazier', .8], ['barrel', .85]], heavy: [['image', .75], ['table', .95]], solid: ['pillar'] } },
};
// a soft round glow, drawn additively round what burns (a lava seep's halo on the rock)
let haloTex = null;
function halo() { if (haloTex) return haloTex; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  haloTex = new THREE.CanvasTexture(c); return haloTex; }
const hash = (x, y, k = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };

/**
 * Mount the backdrop on `host` (a box filling the board's room). Returns { layout(l), update(b), dispose() }.
 * layout: { roomW, roomH, perspective, cx, cy, size (px per cell), tilt } (cx, cy = the board's middle in the room).
 * update: { width, height, environment, boardPack? (resolved BoardPack), cells: [{ x, y, terrain, height, solid, outside }], open? (scenery, not a board: no squares, no cover marks) }.
 */
export async function mountBoard3d(host, opts = {}) {
  globalThis.HD2D_ASSETS = globalThis.HD2D_ASSETS || '/hd2d/assets/';
  await preloadGLB(['tree_1', 'tree_2', 'tree_3', 'column']);
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  renderer.setPixelRatio(Math.min(2, globalThis.devicePixelRatio || 1)); renderer.shadowMap.enabled = !opts.low; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.setClearColor(0x000000, 1);
  const el = renderer.domElement; Object.assign(el.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' }); el.setAttribute('data-board3d-canvas', ''); el.setAttribute('aria-hidden', 'true');
  host.appendChild(el);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 10000);
  const root = new THREE.Group(); scene.add(root);   // the board, in cells: x right, y toward the top of the board, z up
  const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x3a3028, 1.6); hemi.position.set(0, 0, 1); scene.add(hemi);   // board space is z-up
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .02;
  root.add(sun); root.add(sun.target);
  // a cool fill from the far side against the warm key: the HD-2D two-tone light, so no board is lit in one hue
  const fill = new THREE.DirectionalLight(0x7890e0, .8); root.add(fill); root.add(fill.target);
  let built = null, lastB = null, L = null, disposed = false, lifts = false, air = null, rain = null, splash = null, bolt = null, storm = false, space = null, jolt = 0, joltIn = 3, dip = 0, dipIn = 2;
  // Decoded sheets belong to this mounted view, keyed by the pack object (ids/versions can be reused).
  const packImages = new WeakMap();
  const packImage = (pack, sheet) => { if (!packImages.has(pack)) packImages.set(pack, new Map()); const images = packImages.get(pack);
    if (!images.has(sheet.id)) images.set(sheet.id, new Promise((ok) => { const im = new Image();
      im.onload = () => ok(im.width === sheet.width && im.height === sheet.height ? im : null); im.onerror = () => ok(null); im.src = sheet.png; }));
    return images.get(sheet.id); };
  // the HD-2D finish: bloom on what glows, a tilt-shift blur away from the board's band, a vignette and a colour grade
  // (off on low-end devices, which draw the scene plainly)
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
  let composer = null, tilts = [], grade = null, bloom = null;
  if (!opts.low) {
    composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, cam));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .32, .45, .86); composer.addPass(bloom);
    const tilt = (dir) => new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(1, 1) }, dir: { value: dir }, focus: { value: .5 }, band: { value: .4 }, amount: { value: 1.5 } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform vec2 dir; uniform float focus, band, amount; varying vec2 vUv;
      void main(){ float dy = vUv.y - focus; float d = max(0., abs(dy) - band) / (0.5 - band); float r = amount * d * d;
        vec4 c = vec4(0.); float tw = 0.; for (int i=-6;i<=6;i++){ float w = exp(-float(i*i)/18.); c += texture2D(tDiffuse, vUv + dir * float(i) * r / res) * w; tw += w; } gl_FragColor = c / tw; }` });
    tilts = [tilt(new THREE.Vector2(1, 0)), tilt(new THREE.Vector2(0, 1))]; tilts.forEach((p) => composer.addPass(p));
    composer.addPass(new OutputPass());
    // (the haze is thin near the front of the board and thick at its far edge)
    grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, lo: { value: new THREE.Vector3(.9, .95, 1.08) }, hi: { value: new THREE.Vector3(1.05, 1, .92) }, haze: { value: 0 }, hazeC: { value: new THREE.Color(.6, .62, .66) }, sat: { value: 1 } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 lo, hi, hazeC; uniform float haze, sat; varying vec2 vUv; void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(.299,.587,.114)); c = mix(vec3(l), c, sat);
        c = mix(c, c * lo, 1. - smoothstep(.0, .45, l)); c = mix(c, c * hi, smoothstep(.5, 1., l)); c = (c - .5) * 1.07 + .5;
        c = mix(c, hazeC, haze * (.3 + .9 * smoothstep(.2, 1., vUv.y))); vec2 p = vUv - .5; float v = smoothstep(.85, .3, length(p * vec2(1.0, 1.2))); gl_FragColor = vec4(clamp(c * mix(.62, 1., v), 0., 1.), 1.); }` });
    composer.addPass(grade);
  }

  // the 3D figures of the fight, made when the board first asks for them (their code is big, and a board of plain tokens never needs it)
  let fighters = null, wanted = null, making = null;
  const lay = () => { if (fighters && lastB) { fighters.airless(lastB.src.environment === 'spaceship' && lastB.src.weather?.exposure === 'exposed'); } if (fighters && lastB) fighters.lay(lastB.src.width, lastB.src.height, lastB.src.hexes ? 0 : lastB.src.turn | 0, !!lastB.src.hexes); };
  const figures = () => (making ??= import('./fighters.js').then(({ mountFighters }) => { if (disposed) return null; fighters = mountFighters(root, { low: opts.low, lift: BOARD3D_LIFT }); lay(); if (wanted) fighters.set(wanted); opts.onFighters?.(); return fighters; }));

  const build3d = (b) => {
    // Outdoors in a wasteland setting, a green battlefield is the setting's own wasteland (playtest 20: a salt-desert
    // scrap yard, laid out like ruins, drew as summer grass with trees, classical statues and columns).
    const wild = b.place?.kitId === 'zombie_outbreak' || b.place?.kitId === 'drowned_world' || b.place?.variant === 'overgrown' || b.place?.variant === 'flooded';
    const frozen = b.place?.kitId === 'nuclear_winter' || b.place?.variant === 'frozen';   // nuclear winter: every field and ruin out of doors lies under snow   // a zombie apocalypse: the ruined town gone green, not the dust
    if (wild && !b.place?.dungeonSet && !b.place?.town && (WASTE_AS[b.environment] || b.environment === 'wasteland' || b.environment === 'city')) b = { ...b, environment: 'overgrown' };
    else if (b.place?.family === 'wasteland' && !b.place?.dungeonSet && !b.place?.town && WASTE_AS[b.environment]) b = { ...b, environment: WASTE_AS[b.environment] };
    // the frontier's open ground is dry range, not a green meadow
    if ((b.place?.variant === 'western' || b.place?.kitId === 'wild_west') && !b.place?.dungeonSet && !b.place?.town && ['plains', 'ruins', 'default', 'wasteland'].includes(b.environment)) b = { ...b, environment: 'range' };
    // Woods and fields in winter lie under snow, though none need be falling.
    const wintry = !b.place?.dungeonSet && ((!!b.place?.winter && WINTRY.has(b.environment)) || (frozen && !b.place?.town && (WINTRY.has(b.environment) || WASTE_AS[b.environment] || b.environment === 'wasteland' || b.environment === 'overgrown'))); if (wintry) b = { ...b, environment: 'snow' };
    // the last board's meshes go with their geometry (materials stay: many are shared with the model caches, and freeing
    // those would recompile their programs on every update)
    if (built) { root.remove(built); built.traverse((o) => o.geometry?.dispose?.()); built.userData.ownTex?.forEach((t) => t.dispose()); built.userData.packMats?.forEach((m) => m.dispose()); }
    // inside a manor or a temple of a setting that is not medieval: that setting's own room (Sonnet builder playtest,
    // 2027-01-02: a storehouse in Joseon was a half-timbered hall with dining chairs)
    const roomOf = { building_manor: 'mansion', building_temple: 'castle' }[b.place?.dungeonSet];
    if (roomOf && ROOMS[roomOf]?.[b.place?.kit ?? interiorKitFor(b.place?.family, b.place?.kitId)]) b = { ...b, environment: roomOf, place: { ...b.place, dungeonSet: null } };
    if (b.place?.afloat && !b.place.dungeonSet) b = { ...b, environment: 'afloat', place: { ...b.place, town: false } };
    const D = b.place?.dungeonSet ? dungeonLook(b.place.dungeonSet, b.place.kitId, b.place.dungeonStyle ? { id: b.place.dungeonStyle } : undefined) : null, UG = D && belowOf(D, b.place.dungeonSet);
    const town = !D && (b.environment === 'city' || (b.place?.town && (b.environment !== 'water' || b.open) && !['castle', 'mansion', 'dungeon', 'cave', 'spaceship', 'forest', 'swamp', 'mountains', 'volcanic'].includes(b.environment)));   // (a fight in the town's mansion is in its hall, not in the street; one in the woods beside the last town is in the woods)
    setKitPeriod(b.place?.family === 'jazz_age' ? 'twenties' : null);
    const west = b.place?.variant === 'western' || b.place?.kitId === 'wild_west';   // the frontier: dirt streets, dry range grass
    const kitName = b.place?.kit ?? interiorKitFor(b.place?.family, b.place?.kitId), townKit = town && TOWN_GROUND[kitName] ? kitName : null;
    const TG = townKit && TOWN_GROUND[west ? 'western' : townKit];
    const base = TG ? { ...LOOKS.city, tint: townKit === 'space' ? 0xc4c8d2 : 0xffffff, ground: () => extTex(TG[0]), ruin: () => extTex(TG[1]), side: () => extTex(TG[2]) } : LOOKS[town ? 'city' : b.environment] || LOOKS.default;
    // a street of big stones is laid to the board's own squares
    const paving = TG && !west && pavingTex(townKit); if (paving) { base.ground = () => paving; base.span = 8; }
    // fought inside a building of a setting that is not medieval: that setting's own room
    const RM = !D && !town && ROOMS[b.environment]?.[kitName] || null, RK = RM && roomKitOf(kitName), rm = (k) => () => RK.mat[k]().map, hex = (k) => RK.mat[k]().color.getHex();
    // Fought inside a dungeon: the board is that dungeon's own walls, floor, liquid and light (lib/dungeon3d).
    // a station's own floor is dark vent grating, which on the board read as a pit: it walks on riveted deck plate
    const deck = () => extTex('space/deck'), deckHi = () => extTex('space/panel_steel');   // raised blocks in plain big panels: in deck plate they read as stacked boxes
    let look = D ? { ...base, ground: D.station ? deck : D.floor, tint: D.station ? 0xc8ccd4 : new THREE.Color(D.floorTint).lerp(new THREE.Color(0xffffff), .2).getHex(), ruin: D.station ? deckHi : D.floor, side: () => D.wallT, wall: () => D.wallT, wallTint: D.wallTint,
      water: b.place.dungeonSet === 'dungeon_sewer' && !UG ? 0x56622e : D.liquid, glow: b.place.dungeonSet === 'dungeon_sewer' && !UG ? .14 : Math.min(.4, D.liquidGlow || .35),   // (bright green sludge read as a move-range highlight)
      lava: !!D.lava, indoor: true, dark: true, cave: D.cave, growth: null, amb: D.amb, lamp: D.lamp } : RM
      ? { ...base, dark: false, tint: new THREE.Color(hex(RM.floor)).multiplyScalar(RM.dim || 1).getHex(), ground: rm(RM.floor), ruin: rm(RM.floor), side: rm('stone'), wall: rm(RM.bare ? 'stone' : 'plaster'), wallTint: new THREE.Color(hex(RM.bare ? 'stone' : 'plaster')).multiplyScalar((RM.bare && RM.dim) || .78).getHex(), growth: null, span: RM.span || 1 } : base;
    // the haunted condition (gothic, small-town horror): out of doors the ground goes grey-green under a grey dusk
    const haunt = !D && !RM && !look.indoor && (b.place?.variant === 'haunted' || b.place?.kitId === 'gothic_horror' || b.place?.kitId === 'small_town_horror');
    // the derelict condition (dead stations): a dark board under emergency red
    const derelict = b.place?.variant === 'derelict' || b.place?.kitId === 'derelict_space';
    if (haunt) look = { ...look, tint: new THREE.Color(look.tint ?? 0xffffff).multiply(new THREE.Color(0xd0d4cc)).getHex() };
    // the hour's light, out of doors (a neon street is always night)
    const HOUR = !D && !look.indoor && townKit !== 'cyber' ? b.place?.light : null;
    const cover = D || RM ? null : COVER[town ? 'town' : b.environment] || null;
    const ice = b.place?.dungeonSet === 'cave_ice', pale = ice || (!!D && new THREE.Color(D.wallTint).getHSL({}).l > .8);
    // a hex board (1.893) is laid out as the flat board draws it: pointy-top hexes a square wide, rows .866 apart, odd
    // rows half a hex to the right; the board is half a hex wider and its rows' points stick out a third of a row
    const HX = !!b.hexes, R3 = Math.sqrt(3) / 2, HR = 1 / Math.sqrt(3);
    const W = HX ? b.width + .5 : b.width, H = HX ? (b.height + 1 / 3) * R3 : b.height, g = new THREE.Group(); built = g; root.add(g);
    const at = new Map(b.cells.map((c) => [c.x + ',' + c.y, c])), C = (x, y) => at.get(x + ',' + y);
    // a square the board's outline cut off is closed to steps and to sight: indoors it is wall, in a cave or among
    // mountains and ruins it is rock (drawn as dim floor it read as a square to stand on)
    // out on a ship's hull (space playtest, 2027-01-01): plating under the stars, no walls round it and nothing above
    const hull = !D && b.environment === 'spaceship' && b.weather?.exposure === 'exposed';
    // aboard a ship at sea (playtest, 2027-01-02: boarders were fought off on a meadow): planks inside a rail, and the sea
    const afloat = b.environment === 'afloat';
    const offMap = (c) => !c.outside ? c : town || hull || afloat ? null : (D ? !D.cave : look.indoor && b.environment !== 'cave') ? { ...c, terrain: 'wall', solid: true, outside: false, off: true, height: 0 }
      : D?.cave || ['cave', 'mountains', 'snow', 'ruins', 'volcanic', 'desert', 'wasteland'].includes(b.environment) ? { ...c, terrain: 'rock', solid: true, outside: false, off: true, height: 0 } : null;
    const { cx, cy, hcx, hcy } = cellCenters(HX, W, H, R3);   // cell centres in board space
    const top = (c) => c ? (c.terrain === 'water' ? -.2 : c.height * BOARD3D_LIFT) : 0;
    // the river goes on under a bridge, and lies thin over a ford
    const spans = (c) => c?.mark === 'bridge' && markStands(c), wades = (c) => c?.mark === 'shallows' && markStands(c), low = (c) => spans(c) ? -.2 : top(c);
    const mat = (t, o = {}) => { const m = new THREE.MeshStandardMaterial({ map: t, roughness: .92, ...o }); return m; };
    // tops: one quad per cell at its height, UVs in board space so the texture runs on across cells; each corner
    // shaded by what stands round it: darker at the foot of a step up (ambient occlusion), a touch brighter on a lip
    // raised ground outdoors and in caves has whole cliff faces, from the setting's lip down to its rocky foot
    const cliffs = !RM && !town && (D ? D.cave : !look.indoor || b.environment === 'cave'), cliffRock = [];
    // a road across open country (a town's street, a hall's floor are paved already)
    const roadOn = (c) => c.road && !look.indoor && !town && !D && !RM && !townKit && b.environment !== 'city';
    const tops = {}, sides = [], UO = RM || paving || townKit === 'space' ? [W / 2, H / 2] : [0, 0];   // (a room's tiles, a street's stones and deck plates start at the board's corner, so each lies on a square)
    const quad = (x0, y0, x1, y1, z, span = 4, shade) => { const q = new THREE.PlaneGeometry(x1 - x0, y1 - y0); q.translate((x0 + x1) / 2, (y0 + y1) / 2, z);
      const uv = q.attributes.uv, p = q.attributes.position; for (let k = 0; k < uv.count; k++) uv.setXY(k, (p.getX(k) + UO[0]) / span, (p.getY(k) + UO[1]) / span);
      const col = new Float32Array(p.count * 3); for (let k = 0; k < p.count; k++) { const v = shade ? shade(p.getX(k), p.getY(k)) : 1; col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = v; }
      q.setAttribute('color', new THREE.BufferAttribute(col, 3)); return q; };
    // a cell's side faces down to its lower neighbour, shaded from a lit lip to a dark foot, so raised ground reads as a block of earth
    const side = (x0, y0, x1, y1, zTop, zBot, nx, ny) => { if (zTop <= zBot + 1e-3) return; const len = Math.hypot(x1 - x0, y1 - y0), q = new THREE.PlaneGeometry(len, zTop - zBot);
      q.rotateX(Math.PI / 2); q.rotateZ(Math.atan2(ny, nx) + Math.PI / 2); q.translate((x0 + x1) / 2, (y0 + y1) / 2, (zTop + zBot) / 2);
      const uv = q.attributes.uv, p = q.attributes.position, col = new Float32Array(p.count * 3);
      // cliffs: 64 texels per square across, the whole image vertically (V=1 at the lip), even on a multi-level drop
      for (let k = 0; k < uv.count; k++) { uv.setXY(k, uv.getX(k) * len / (cliffs ? 1 : 4), uv.getY(k) * (cliffs ? 1 : (zTop - zBot) / 4)); const v = p.getZ(k) > (zTop + zBot) / 2 ? (cliffs ? 1 : 1.15) : (cliffs ? .85 : .72); col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = v; }
      q.setAttribute('color', new THREE.BufferAttribute(col, 3)); (cliffs ? cliffRock : sides).push(q); };
    const BASE = -.35, edgeZ = (n) => !n || n.outside ? 0 : low(n);
    // a corner of a cell is in shadow when a neighbour sharing it stands higher, and on a lip when one stands lower
    const cornerShade = (c, z) => (x, y) => { const sx = x > hcx(c) ? 1 : -1, sy = y > hcy(c) ? -1 : 1; let up = 0, down = 0;
      for (const [dx, dy] of [[sx, 0], [0, sy], [sx, sy]]) { const n = C(c.x + dx, c.y + dy), nz = n && !n.outside ? top(n) : 0;
        const solidUp = n && !n.outside && n.solid && n.terrain !== 'water' ? .3 : 0; if (nz + solidUp > z + .05) up = Math.max(up, dx && dy ? .5 : 1); if (nz < z - .05) down = 1; }
      const lvl = 1 + Math.min(.32, Math.max(-.1, z / BOARD3D_LIFT * .13));   // each level up a little lighter, so tiers read apart
      return lvl * (up ? 1 - .32 * up : down ? 1.06 : 1); };
    // a hexagon's corners, pointy top, and the neighbour across each edge (odd-r rows): NW, W, SW, SE, E, NE
    const hexAt = (c) => { const X = hcx(c), Y = hcy(c); return Array.from({ length: 6 }, (_, k) => { const a = (90 + 60 * k) * Math.PI / 180; return [X + HR * Math.cos(a), Y + HR * Math.sin(a)]; }); };
    const hexNear = (c) => { const o = c.y & 1; return [[o - 1, -1], [-1, 0], [o - 1, 1], [o, 1], [1, 0], [o, -1]].map(([dx, dy]) => C(c.x + dx, c.y + dy)); };
    const hexTop = (c, z, span = 4, shade = 1, inset = 1) => { const X = hcx(c), Y = hcy(c), pts = [[X, Y], ...hexAt(c).map(([x, y]) => [X + (x - X) * inset, Y + (y - Y) * inset])];
      const q = new THREE.BufferGeometry(), pos = [], nor = [], uv = [], col = [];
      for (const [x, y] of pts) { pos.push(x, y, z); nor.push(0, 0, 1); uv.push((x + UO[0]) / span, (y + UO[1]) / span); col.push(shade, shade, shade); }
      q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      q.setIndex([1, 2, 3, 4, 5, 6].flatMap((k) => [0, k, k === 6 ? 1 : k + 1])); return q; };
    if (HX) for (const c of b.cells) { const lvl = 1 + Math.min(.32, Math.max(-.1, top(c) / BOARD3D_LIFT * .13));
      if (c.outside) { (tops.ground = tops.ground || []).push(hexTop(c, 0, look.span || 4, .62)); continue; }
      const z = low(c), kind = spans(c) ? 'bed' : c.terrain === 'ruin' && !(c.mark && !['column', 'altar'].includes(c.mark) && markStands(c)) ? 'ruin' : c.terrain === 'water' ? 'bed' : c.terrain === 'mountain' && !c.solid ? 'rocky' : roadOn(c) ? 'road' : 'ground';
      (tops[kind] = tops[kind] || []).push(hexTop(c, z, look.span || 4, lvl));
      const corners = hexAt(c), near = hexNear(c);
      near.forEach((n, k) => { const [ax, ay] = corners[k], [bx, by] = corners[(k + 1) % 6], mx = (ax + bx) / 2 - hcx(c), my = (ay + by) / 2 - hcy(c); side(ax, ay, bx, by, z, edgeZ(n), mx, my); }); }
    if (!HX) for (const c of b.cells) { const x0 = c.x - W / 2, x1 = x0 + 1, y1 = H / 2 - c.y, y0 = y1 - 1;
      if (c.outside) { (tops.ground = tops.ground || []).push(quad(x0, y0, x1, y1, 0, look.span || 4, () => .62)); continue; }   // beyond the board's outline: plain ground, dimmed
      const z = low(c);
      const kind = spans(c) ? 'bed' : c.terrain === 'ruin' && !(c.mark && !['column', 'altar'].includes(c.mark) && markStands(c)) ? 'ruin' : c.terrain === 'water' ? 'bed' : c.terrain === 'mountain' && !c.solid ? 'rocky' : roadOn(c) ? 'road' : 'ground';
      (tops[kind] = tops[kind] || []).push(quad(x0, y0, x1, y1, z, look.span || 4, cornerShade(c, z)));
      if (kind === 'ground' && !look.indoor) { const L2 = .05, lip = (n, a, b2, c2, d) => { if (n && !n.outside && top(n) < z - .05) tops.ground.push(quad(a, b2, c2, d, z - .004, 4, () => .78)); };
        lip(C(c.x + 1, c.y), x1, y0, x1 + L2, y1); lip(C(c.x - 1, c.y), x0 - L2, y0, x0, y1); lip(C(c.x, c.y + 1), x0, y0 - L2, x1, y0); lip(C(c.x, c.y - 1), x0, y1, x1, y1 + L2); }
      const nz = (dx, dy) => edgeZ(C(c.x + dx, c.y + dy));
      side(x0, y1, x1, y1, z, nz(0, -1), 0, 1); side(x0, y0, x1, y0, z, nz(0, 1), 0, -1); side(x0, y0, x0, y1, z, nz(-1, 0), -1, 0); side(x1, y0, x1, y1, z, nz(1, 0), 1, 0); }
    const tint = look.tint || look.groundTint || 0xffffff;
    // in a town or a mansion a covering square keeps the board's own floor, a shade darker: another floor under it read as a missing texture
    const ownFloor = town || RM || b.environment === 'mansion';
    const TOP = { ground: mat(look.ground(), { color: tint, vertexColors: true }), ruin: ownFloor ? mat(look.ground(), { color: new THREE.Color(tint).multiplyScalar(.84), vertexColors: true }) : mat(look.ruin(), { vertexColors: true, ...(D ? { color: new THREE.Color(D.floorTint).multiplyScalar(.85) } : {}) }),
      road: mat(groundLayer('road'), { vertexColors: true, ...(look.snow ? { color: 0xe4e8f0 } : {}) }),
      rocky: mat(look.ground(), { color: 0xb8b0a8, vertexColors: true }), bed: mat(look.ground(), { color: 0x7a6a5a, vertexColors: true }) };
    for (const [k, list] of Object.entries(tops)) { const m = new THREE.Mesh(mergeGeometries(list), TOP[k]); m.receiveShadow = true; g.add(m); }
    // A pack's bt_<terrain> is a top-down cell, laid on its ground (water on the pool's surface).
    // Keep the built-in face underneath: missing/failed sheets and clear pixels still draw as before.
    // Wall faces, cliffs and standing props have no face-texture slots in a board pack.
    if (b.boardPack && !HX) { const pack = b.boardPack, sheets = new Map();
      b.cells.forEach((c, i) => { if (c.outside) return; const source = b.src.cells[i];
        const slice = boardPackCell(pack, 'bt_' + c.terrain, source.x, source.y); if (!slice) return;
        if (!sheets.has(slice.sheet.id)) sheets.set(slice.sheet.id, { sheet: slice.sheet, cells: [] });
        sheets.get(slice.sheet.id).cells.push({ c, slice }); });
      for (const { sheet, cells } of sheets.values()) packImage(pack, sheet).then((im) => {
        if (!im || disposed || built !== g) return;   // a changed board never receives the old pack's late image
        const t = new THREE.Texture(im); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
        (g.userData.ownTex ||= []).push(t);
        const list = cells.map(({ c, slice }) => { const z = c.terrain === 'water' ? -.15 : top(c), x0 = c.x - W / 2, y0 = H / 2 - c.y - 1;
          const q = quad(x0, y0, x0 + 1, y0 + 1, z + .003, 1, cornerShade(c, z)), uv = q.attributes.uv, p = q.attributes.position;
          for (let k = 0; k < uv.count; k++) { let u = p.getX(k) - x0, v = p.getY(k) - y0;
            for (let turn = 0; turn < (((b.turn | 0) % 4) + 4) % 4; turn++) [u, v] = [1 - v, u];
            uv.setXY(k, (slice.x + u * slice.w) / sheet.width, 1 - (slice.y + (1 - v) * slice.h) / sheet.height); }
          return q; });
        const m = mat(t, { vertexColors: true, transparent: true, alphaTest: .01 }), mesh = new THREE.Mesh(mergeGeometries(list), m);
        list.forEach((q) => q.dispose()); (g.userData.packMats ||= []).push(m); mesh.name = 'board-pack:' + sheet.id; mesh.receiveShadow = true; g.add(mesh);
      });
    }
    if (!b.open && HX) { const qs = [], Z = .008, seen = new Set();
      // each hex edge once, as a thin dark stroke lying on the higher of the two cells it parts
      for (const c of b.cells) { if (c.outside) continue; const corners = hexAt(c), near = hexNear(c), z = top(c);
        near.forEach((n, k) => { const key = n ? [Math.min(c.x * 2 + (c.y & 1), n.x * 2 + (n.y & 1)), Math.min(c.y, n.y), Math.max(c.x * 2 + (c.y & 1), n.x * 2 + (n.y & 1)), Math.max(c.y, n.y)].join() : null;
          if (key && seen.has(key)) return; if (key) seen.add(key); const [ax, ay] = corners[k], [bx, by] = corners[(k + 1) % 6], len = Math.hypot(bx - ax, by - ay);
          const q = new THREE.PlaneGeometry(len, .035); q.rotateZ(Math.atan2(by - ay, bx - ax)); q.translate((ax + bx) / 2, (ay + by) / 2, Math.max(z, n && !n.outside ? top(n) : z) + Z); qs.push(q); }); }
      if (qs.length) { const m = new THREE.Mesh(mergeGeometries(qs), new THREE.MeshBasicMaterial({ color: 0x101010, transparent: true, opacity: .55, depthWrite: false })); m.renderOrder = 2; g.add(m); } }
    if (!b.open && !HX) { const seam = [], drop = [], rim = [], Z = .006, seen = new Set();
      for (const c of b.cells) { if (c.outside) continue; const z = top(c), x0 = c.x - W / 2, y1 = H / 2 - c.y;
        for (const [dx, dy, ax, ay, bx, by] of [[1, 0, 1, 0, 1, -1], [0, 1, 0, -1, 1, -1], [-1, 0, 0, 0, 0, -1], [0, -1, 0, 0, 1, 0]]) {
          const n = C(c.x + dx, c.y + dy), nz = n && !n.outside ? top(n) : null, key = [c.x * 2 + dx, c.y * 2 + dy].join();
          if (nz !== null && nz < z - .05) { drop.push(x0 + ax, y1 + ay, z + Z, x0 + bx, y1 + by, z + Z);
            // a line round the face at each further step down, so two steps read as two and not as one tall one
            rim.push(x0 + ax, y1 + ay, z + Z, x0 + bx, y1 + by, z + Z);
            for (let k = 1; z - k * BOARD3D_LIFT > nz + .05; k++) { const zz = z - k * BOARD3D_LIFT, ox = dx * .006, oy = -dy * .006; drop.push(x0 + ax + ox, y1 + ay + oy, zz, x0 + bx + ox, y1 + by + oy, zz); }
            continue; }
          if (nz === null || Math.abs(nz - z) > .05 || seen.has(key)) continue; seen.add(key); seam.push(x0 + ax, y1 + ay, z + Z, x0 + bx, y1 + by, z + Z); } }
      const lines = (arr, color, opacity) => { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
        g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }))); };
      // the grid as two strokes, a dark line with a light one beside it, so it reads on dark and pale ground alike
      const strokes = (arr, w, off, color, opacity) => { const qs = []; for (let k = 0; k < arr.length; k += 6) { const [ax, ay, az, bx, by] = arr.slice(k, k + 5), vx = bx === ax, len = vx ? Math.abs(by - ay) : Math.abs(bx - ax);
          const q = new THREE.PlaneGeometry(vx ? w : len, vx ? len : w); q.translate((ax + bx) / 2 + (vx ? off : 0), (ay + by) / 2 + (vx ? 0 : off), az + .002); qs.push(q); }
        if (qs.length) { const m = new THREE.Mesh(mergeGeometries(qs), new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false })); m.renderOrder = 2; g.add(m); } };
      if (seam.length) { const paved = town || D?.station || b.environment === 'spaceship'; strokes(seam, paved ? .036 : .028, 0, 0x000000, look.snow ? .2 : paved ? .5 : .28); strokes(seam, .016, .024, 0xffffff, paved ? .22 : look.dark || D?.dark ? .18 : .13); } if (drop.length) lines(drop, 0x0a0806, .5);
      // a lit lip along every raised edge: seen steeply, a step's face is a sliver, and the lip is what says "this is higher"
      if (rim.length) { const sandy = ['water', 'desert'].includes(b.environment), white = look.snow || pale || D?.station || ['modern', 'space', 'eastern'].includes(townKit);
        if (white) strokes(rim, .045, 0, 0x1e3a66, .4); else if (sandy) strokes(rim, .04, 0, 0x5a3414, .38); else strokes(rim, .03, 0, 0xfff2dc, look.dark || D?.dark ? .24 : .32); } }   // (on snow, ice and white deck a lit lip is lost: there the edge is a dark blue line)
    if (sides.length) { const m = new THREE.Mesh(mergeGeometries(sides), mat(look.side(), { color: new THREE.Color(look.sideTint || 0xece0d4).multiplyScalar(look.indoor || D ? (look.dark || D?.dark ? .7 : .88) : .74), vertexColors: true,   // faces darker than tops, so a step reads as height
 emissive: 0x2a2620 })); m.receiveShadow = true; m.castShadow = true; g.add(m); }
    if (cliffRock.length) { const face = D?.cave || b.environment === 'cave' ? 'cave' : look.snow ? 'snow' : ({ desert: 'sandstone', water: 'sandstone', volcanic: 'basalt', plains: 'earth', range: 'sandstone', forest: 'earth', swamp: 'earth', wasteland: 'wasteland' }[b.environment] || 'strata');
      const m = new THREE.Mesh(mergeGeometries(cliffRock), mat(owTex('cliff_' + face), { vertexColors: true, flatShading: true })); m.receiveShadow = true; m.castShadow = true; g.add(m); }
    // water: one sheet over the wet cells, a little under the ground; lava glows
    const wets = (c) => !!c && !c.outside && (c.terrain === 'water' || spans(c)), wet = b.cells.filter(wets), isWet = (x, y) => wets(C(x, y)) || wades(C(x, y)), ford = b.cells.filter(wades);
    if (ford.length) { const m = new THREE.Mesh(mergeGeometries(ford.map((c) => HX ? hexTop(c, top(c) + .012, 2) : quad(c.x - W / 2, H / 2 - c.y - 1, c.x - W / 2 + 1, H / 2 - c.y, top(c) + .012, 2))), new THREE.MeshStandardMaterial({ map: tex('m/water'), color: new THREE.Color(look.water).multiplyScalar(2.6), roughness: .1, metalness: .15, transparent: true, opacity: .62, depthWrite: false })); m.receiveShadow = true; g.add(m); }
    if (wet.length) { const wm = look.lava
        ? new THREE.MeshStandardMaterial({ map: owTex('space/lava'), emissiveMap: owTex('space/lava_e'), emissive: new THREE.Color(0xff7a20), emissiveIntensity: 1.5, roughness: .8 })
        : new THREE.MeshStandardMaterial({ map: tex('m/water'), color: new THREE.Color(look.water).multiplyScalar(1.35), roughness: .08, metalness: .2, transparent: true, opacity: .82,
            emissive: new THREE.Color(look.water), emissiveIntensity: look.glow ? look.glow * .8 : .3 });   // a pool reads as water, never as a hole (at .55 its glow flattened the ripples, and a pool read as a flat panel)
      const m = new THREE.Mesh(mergeGeometries(wet.map((c) => HX ? hexTop(c, -.15, 2) : quad(c.x - W / 2, H / 2 - c.y - 1, c.x - W / 2 + 1, H / 2 - c.y, -.15, 2))), wm); m.receiveShadow = true; g.add(m); built.water = m;
      // a dark waterline where the water meets the bank (a cooled crust on lava), so the pool reads as sunk below it
      const rim = [], R = .07;
      for (const c of HX ? [] : wet) { const x0 = c.x - W / 2, x1 = x0 + 1, y1 = H / 2 - c.y, y0 = y1 - 1;
        if (!isWet(c.x, c.y - 1)) rim.push(quad(x0, y1 - R, x1, y1, -.14, 1)); if (!isWet(c.x, c.y + 1)) rim.push(quad(x0, y0, x1, y0 + R, -.14, 1));
        if (!isWet(c.x - 1, c.y)) rim.push(quad(x0, y0, x0 + R, y1, -.14, 1)); if (!isWet(c.x + 1, c.y)) rim.push(quad(x1 - R, y0, x1, y1, -.14, 1)); }
      // shallow water along each bank, lighter than the deep middle: the pool has a depth, not one flat colour
      if (!look.lava) { // (two bands, the outer one stronger, so the shallows fade into the deep and never draw a frame)
        for (const [S2, op] of [[.12, .14], [.3, .09]]) { const sh = [];
          for (const c of HX ? [] : wet) { const x0 = c.x - W / 2, x1 = x0 + 1, y1 = H / 2 - c.y, y0 = y1 - 1;
            if (!isWet(c.x, c.y - 1)) sh.push(quad(x0, y1 - S2, x1, y1, -.145, 1)); if (!isWet(c.x, c.y + 1)) sh.push(quad(x0, y0, x1, y0 + S2, -.145, 1));
            if (!isWet(c.x - 1, c.y)) sh.push(quad(x0, y0, x0 + S2, y1, -.145, 1)); if (!isWet(c.x + 1, c.y)) sh.push(quad(x1 - S2, y0, x1, y1, -.145, 1)); }
          if (sh.length) g.add(new THREE.Mesh(mergeGeometries(sh), new THREE.MeshBasicMaterial({ color: new THREE.Color(look.water).lerp(new THREE.Color(0x9ad8d0), .45), transparent: true, opacity: op, depthWrite: false }))); }
        // a few glints on the surface, catching the key light
        const gl = []; for (const c of wet) for (let i = 0; i < 2; i++) { if (hash(c.x, c.y, 600 + i) > .45) continue; const q = new THREE.PlaneGeometry(.18, .02); q.translate(hcx(c) + (hash(c.x, c.y, 610 + i) - .5) * .6, hcy(c) + (hash(c.x, c.y, 620 + i) - .5) * .6, -.14); gl.push(q); }
        if (gl.length) { const gm = new THREE.Mesh(mergeGeometries(gl), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55, depthWrite: false })); g.add(gm); built.glints = gm; } }
      if (b.environment === 'swamp') { const padM = new THREE.MeshStandardMaterial({ color: 0x5a7a3a, roughness: .8 }), pads = [];
        for (const c of wet) for (let i = 0; i < 3; i++) { const h = hash(c.x, c.y, 500 + i); if (h > .6) continue; const pg = new THREE.CircleGeometry(.07 + h * .08, 7, .4, 5.6); pg.translate(hcx(c) + (hash(c.x, c.y, 510 + i) - .5) * .7, hcy(c) + (hash(c.x, c.y, 520 + i) - .5) * .7, -.135); pads.push(pg); }
        if (pads.length) g.add(new THREE.Mesh(mergeGeometries(pads), padM)); }
      if (rim.length) g.add(new THREE.Mesh(mergeGeometries(rim), new THREE.MeshBasicMaterial({ color: look.lava ? 0x3a1e10 : new THREE.Color(look.water).multiplyScalar(.35), transparent: true, opacity: look.lava ? .8 : .5, depthWrite: false }))); }
    // a prop on the board keeps to about a wall's height, or it hides the squares behind it
    const keepLow = (o, s, max = .95) => { const hi = new THREE.Box3().setFromObject(o).max.y * s; if (hi > max) o.scale.y *= max / hi; };
    // what stands on a cell, in a group per cell laid in board space (models are y-up: stood upright by a turn about x)
    const stand = (o, c, s = 1) => { const p = new THREE.Group(); p.rotation.x = Math.PI / 2; p.position.set(hcx(c), hcy(c), top(c)); o.scale.multiplyScalar(s); p.add(o); g.add(p); if (c.terrain === 'forest' && !c.off) (g.userData.covers ||= []).push([p, c.x + ',' + c.y]); else if (!c.outside) (g.userData.hides ||= []).push([p, c]);
      o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return p; };
    if (D?.lava) { D.basaltMat = D.basaltMat.clone(); D.basaltMat.color.set(0xb4acae); }
    const rockM = D ? (D.lava ? D.basaltMat : D.rockMat) : new THREE.MeshStandardMaterial({ map: look.rock(), color: new THREE.Color(look.snow ? 0xa8acb8 : look.rockTint || 0x9c968c).multiplyScalar(look.indoor ? 1.6 : 1), roughness: .95, flatShading: true });
    // a wall's top: plain and dark, with a pale coping where the wall ends. In the wall's own stone it was the floor's
    // twin seen from above, and a run of walls read as raised ground to stand on.
    const capHue = new THREE.Color(RM ? RM.cap : D ? D.wallTint : look.wallTint || (b.environment === 'mansion' ? 0x7a5238 : b.environment === 'spaceship' ? 0x708090 : 0x8a8078)), capHsl = capHue.getHSL({});
    // (plain, a block of wall read as a hole in the floor: it carries the wall's own stone, dark and laid crosswise, and it
    // is lighter toward the edges, so it reads as a solid top)
    // (a room's partition and a station's bulkhead, lit like the floor, read as a counter or a planter bed: kept darker and grey)
    const capMap = (D ? D.wallMat?.map : look.indoor ? look.wall?.() : null) || null;   // indoors only: out of doors a wall is laid from field stone or is a crag
    // (a stone top at .4 read as raised floor; at .3 its dark edge keeps it from reading as a pit)
    const topM = new THREE.MeshStandardMaterial({ map: capMap, color: new THREE.Color().setHSL(capHsl.h, Math.min(RM || D?.station || b.environment === 'mansion' ? .12 : .3, capHsl.s), capMap ? (RM && b.environment !== 'mansion' && ['modern', 'cyber', 'space', 'scrap'].includes(kitName) ? .5 : D?.station ? .36 : RM || b.environment === 'mansion' ? .2 : look.dark || D ? .3 : .34) : look.dark || D ? .17 : .21, THREE.SRGBColorSpace), roughness: .95 });
    // (pale, it ringed the dark top like the lip of a hole: on a stone top it is the top's own edge in shadow, darker)
    const copeM = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(capHsl.h, Math.min(.25, capHsl.s), capMap ? .1 : D?.dark || look.dark ? .5 : .64, THREE.SRGBColorSpace), roughness: .85 });
    const isWall = (n) => { const m = n && offMap(n); return !!m && (m.terrain === 'wall' || (m.solid && m.terrain !== 'mountain' && m.terrain !== 'water' && m.terrain !== 'rock')); };
    const capWall = (w, c, h) => { const cap = new THREE.Mesh(new THREE.BoxGeometry(1.02, .08, 1.02), topM); cap.position.y = h + .04; w.add(cap);
      for (const [dx, dy, sx, sz, x, z] of [[1, 0, .09, 1.04, .475, 0], [-1, 0, .09, 1.04, -.475, 0], [0, 1, 1.04, .09, 0, .475], [0, -1, 1.04, .09, 0, -.475]]) { if (isWall(C(c.x + dx, c.y + dy))) continue;   // only where the wall ends, so a run of it is one wall
        const t = new THREE.Mesh(new THREE.BoxGeometry(sx, .05, sz), copeM); t.position.set(x, h + .1, z); w.add(t); } };
    const fronts = UG && UG.front(W, (k) => hash(W, H, 620 + k));
    const wallM = D ? D.wallMat : new THREE.MeshStandardMaterial({ map: look.wall(), color: look.wallTint || (look.indoor ? 0xb0a69c : 0xffffff), roughness: .9 });
    // lights the props bring (a brazier, a glowing pool, a lamp), the strongest few kept
    const lamps = [];
    const lampOf = (p, light) => { if (!light || lamps.length >= 10) return; const [lx, ly, lz, power, dist, color] = light;
      const l = new THREE.PointLight(color, power * (look.indoor ? 1.7 : 1.2), dist * 1.3, 1.6); l.position.set(lx, ly, lz); p.children[0]?.add(l); l.userData.base = l.intensity; lamps.push(l); };
    const fireLight = (p, o) => { let f = null; o.traverse((m) => { if (!f && m.isSprite) f = m; }); if (f) lampOf(p, [f.position.x, f.position.y + .1, f.position.z + .15, 1.3, 3.2, 0xff9a48]); };
    // a dungeon set's own prop in a slot, or a named model, stood on the cell; false when there is none
    const slabM = D?.cave && rockM.clone(); if (slabM) slabM.color = new THREE.Color(D.lava ? 0xb09088 : 0xc8bcae);
    const chance = (r, n) => { let k = 0; return () => r(n + ++k); };
    const slabs = (c, r) => { const o = new THREE.Group(), W = forge(o), q = chance(r, 60);
      for (const [x, y, z, w, d, h] of [[0, .08, 0, .46, .35, .12], [-.09, .22, -.03, .35, .27, .11], [.12, .33, .01, .22, .2, .1]]) W.rock(slabM, 1, x, y, z, q, w, h, d, 8, 3);   // split slabs of the cave's own rock, one lying on the next
      W.rock(slabM, .08, .36, .03, .28, q, 1.2, .7, 1, 7, 2).rock(slabM, .06, -.38, .03, .24, q, 1.2, .7, 1, 7, 2).done(); stand(o, c); return true; };
    const setProp = (c, slots, r, s = .8) => { const slot = slots[Math.floor(r(80) * slots.length)]; if (slot === 'slabs') return slabs(c, r);
      const builders = typeof slot === 'string' ? SET_BOARD_PROPS[b.place.dungeonSet] : SET_PROPS[b.place.dungeonSet];
      if (!builders?.[slot]) return false; const o = new THREE.Group(); let k = 0; const fp = builders[slot](o, () => r(200 + ++k), { look: D, x: c.x, y: c.y }) || {};
      o.rotation.y = Math.floor(r(81) * 4) * Math.PI / 2;
      // a set's lit panels glow softly on the board: at full strength under the bloom a lab's white props blow out
      o.traverse((m) => { if (m.isMesh && m.material?.emissiveIntensity > .6 && m.material.emissive && m.material.emissive.getHSL({}).l > .5) { m.material = m.material.clone(); m.material.emissiveIntensity = .6; } });
      if (D.cave) o.traverse((m) => { const q = m.isMesh && m.material; if (q?.emissiveIntensity > .35 && q.emissive?.getHex()) { m.material = q.clone(); m.material.emissiveIntensity = ice ? .2 : q.emissiveIntensity * .6; } });   // crystals glow, and never wash out the squares round them
      // a crypt's tombs are carved stone, not the wooden chest-tomb of a town church
      if (!D.station) { dress(o);
        // in a dark room, near-white stone (a sewer's or a crypt's columns) is toned down to the room's light: left white it glared unlit
        toneDown(o); }
      else o.traverse((m) => { if (!m.isMesh || !m.material || !m.material.color || (m.material.emissive?.getHex() && m.material.emissiveIntensity > .3)) return; const hsl = m.material.color.getHSL({});
        m.material = m.material.clone(); if (hsl.s > .4) m.material.color.setHSL(hsl.h, hsl.s * .35, hsl.l * .95); if (m.material.map) return;
        if (hsl.l < .18) m.material.color.setHSL(hsl.h, hsl.s * .5, .3);
        const gp = m.geometry?.parameters; if (gp && gp.width > .12 && gp.height > .12 && m.geometry.type === 'BoxGeometry') { m.material.map = stationPanel; m.material.color.lerp(new THREE.Color(0xffffff), .35); } });
      keepLow(o, s); const p = stand(o, c, s); lampOf(p, fp.light); return true; };
    const stationPanel = extTex('space/panel_steel');
    const stoneM = new THREE.MeshStandardMaterial({ map: tex('m/stone_smooth'), color: 0xd8d0c4, roughness: .9 });
    const dress = (o) => { o.traverse((m) => { if (!m.isMesh || !m.material || m.material.map || !m.material.color) return; const hsl = {}; m.material.color.getHSL(hsl);
      if (hsl.l > .72 && hsl.s < .25 && !(m.material.emissiveIntensity > 0 && m.material.emissive?.getHex())) m.material = stoneM; }); return o; };
    // in a dark room, near-white stone (a sewer's or a crypt's columns) is toned to the room's light: left white it glared unlit
    const toneDown = (o) => { if (!D || pale || D.station) return; o.traverse((m) => { if (!m.isMesh || !m.material?.color || (m.material.emissive && m.material.emissive.getHSL({}).l * (m.material.emissiveIntensity ?? 1) > .2)) return;   // (a faint emissive lift is not a glow)
 const l = m.material.color.getHSL({}).l;
      if (/stone_smooth|marble/.test(m.material.map?.__name || '')) { m.material = m.material.clone(); m.material.color.multiplyScalar(.6); return; }   // a near-white texture: its colour may be grey and it still glares
      if (l > .72) { m.material = m.material.clone(); m.material.color.multiplyScalar(.5 / l).lerp(new THREE.Color(D.wallTint).multiplyScalar(.7), .35); } }); };
    const named = (c, names, r, s = .8) => { if (!names) return false; const nm = names[Math.floor(r(82) * names.length)], tomb = nm === 'tomb' && new THREE.Group(); if (tomb) sarcophagus(tomb); const o = tomb || build(nm, Math.floor(r(83) * 9)); if (!o) return false; dress(o); toneDown(o);
      // a quarter turn, a little more, a size a little off and off the centre: a row of the same model never reads as stamped
      o.rotation.y = Math.floor(r(84) * 4) * Math.PI / 2 + (r(85) - .5) * .17; const s2 = s * (.88 + r(86) * .24); keepLow(o, s2); const p = stand(o, c, s2); p.position.x += (r(87) - .5) * .08; p.position.y += (r(88) - .5) * .06; fireLight(p, o); return true; };
    const plasterM = ['plaster_cream', 'plaster_ochre', 'plaster_white', 'plaster_rose'].map((n) => new THREE.MeshStandardMaterial({ map: tex('m/' + n), roughness: .95 }));
    const SM0 = (color) => new THREE.MeshStandardMaterial({ color, roughness: .85 });
    const beamM = new THREE.MeshStandardMaterial({ map: tex('m/beam'), color: 0x8a6a50, roughness: .9 });
    // a wall in open country is laid dry from field stone: courses of odd blocks round a dark heart, flat stones on top and
    // moss in the joints (one textured block with a rim round its top read as a crate)
    const fieldM = !D && !town && !look.indoor && [...[.62, .74, .88].map((k) => dressed({ wallTint: b.environment === 'desert' ? 0xf0d4a8 : 0xc8c8cc }, k)), paint(0x2e2a28, 0, 1), paint(0x55702e, 0, 1)];
    const fieldWall = (c, rnd) => { const o = new THREE.Group(), W = forge(o), [d, m, l, heart, moss] = fieldM, pick = () => [d, m, m, l][Math.floor(rnd() * 4)], T = .13;
      const run = (len, fn) => { let x = -len / 2; while (x < len / 2 - .01) { let w = .17 + rnd() * .2; if (len / 2 - x - w < .15) w = len / 2 - x; fn(x + w / 2, w); x += w; } };
      const next = [[0, 1, 0], [1, 0, Math.PI / 2], [0, -1, Math.PI], [-1, 0, -Math.PI / 2]].map(([dx, dy, a]) => [isWall(C(c.x + dx, c.y + dy)), a]);
      W.box(heart, .86, .62, .86); let y = 0;
      for (const h of [.21, .18, .17, .14]) { for (const [joined, a] of next) if (!joined) W.at(0, y, 0, [0, a, 0], () => run(.98, (x, w) => W.box(pick(), w - .014, h - .012, T + rnd() * .05, x, 0, .43 + (rnd() - .5) * .03, [0, (rnd() - .5) * .06, 0], .022)));
        y += h; }
      for (const [z, dz] of [[-.33, .34], [.01, .33], [.34, .32]]) run(1, (x, w) => W.box(pick(), w - .012, .1 + rnd() * .07, dz - .012, x, y - .06, z, [(rnd() - .5) * .07, (rnd() - .5) * .08, (rnd() - .5) * .07], .026));
      if (!['desert', 'wasteland', 'snow'].includes(b.environment)) for (let i = 0; i < 4; i++) W.ball(moss, .07 + rnd() * .06, (rnd() - .5) * .84, i < 2 ? y + .06 : .05, i < 2 ? (rnd() - .5) * .8 : .5, [1.3, .45, 1], 7);
      for (let i = 0; i < 3; i++) W.rock(pick(), .05 + rnd() * .03, (rnd() - .5) * .9, .03, .5 + rnd() * .04, rnd, 1.2, .8, 1, 7, 1);
      stand(W.done(), c); };
    // what nothing passes indoors is a pillar of the place: round, standing on a base, narrower than its square, so it is
    // no wall (a block with a dark top) and no furniture
    const pillar = (c) => { const o = new THREE.Group(), h = .86, style = RM ? kitName : D?.house?.kit ? D.house.kit : D?.station ? 'space' : 'stone', m = (color, e) => new THREE.MeshStandardMaterial(e ? { color: 0x000000, emissive: color, emissiveIntensity: e } : { color, roughness: .8 });
      const body = { modern: 0x8e8a82, cyber: 0x4c5266, space: 0x86909c, scrap: 0x8a5a38, eastern: 0x8a2e22, stone: new THREE.Color(D?.wallTint ?? 0xffffff).lerp(new THREE.Color(0x8a8478), .6).getHex() }[style];
      if (style === 'stone') { // clustered shafts on a moulded foot, broken off under a carved head
        const W = forge(o), st = dressed(D || { wallTint: 0xc8c8cc }, .8), dk = dressed(D || { wallTint: 0xc8c8cc }, .48);
        W.box(dk, .78, .1, .78, 0, 0, 0, 0, .025).turn(st, [[.37, .1], [.385, .14], [.33, .18], [.34, .21], [.27, .25]], 0, 0, 0, 20).cyl(st, .21, .21, h - .36, 0, .22, 0, 16);
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; W.cyl(st, .068, .068, h - .36, Math.cos(a) * .21, .22, Math.sin(a) * .21, 8); }
        W.turn(st, [[.27, h - .16], [.31, h - .13], [.29, h - .09], [.36, h - .03]], 0, 0, 0, 20).box(dk, .74, .08, .74, 0, h - .04, 0, 0, .025).done(); stand(o, c); return true; }
      kCyl(.27, .27, h, m(body), 0, h / 2, 0, o, 18); kCyl(.37, .4, .1, m(style === 'eastern' ? 0x8a8478 : 0x3a3c42), 0, .05, 0, o, 18); kCyl(.34, .3, .08, m(style === 'eastern' ? 0x5a3424 : body), 0, h, 0, o, 18);
      if (style === 'modern' && RM?.bare) { kCyl(.277, .277, .12, m(0xd8a820), 0, .3, 0, o, 18); kCyl(.277, .277, .06, m(0x24242a), 0, .3, 0, o, 18).scale.set(1.01, 1, 1.01); }   // a car park's painted band
      else if (style === 'cyber') kCyl(.277, .277, .04, m(RM?.lamp ?? 0xff40c0, 1.4), 0, .55, 0, o, 18);
      else if (style === 'space') kCyl(.277, .277, .05, m(0x60c0ff, .8), 0, .55, 0, o, 18);
      else if (style === 'scrap') for (const y of [.22, .62]) kCyl(.285, .285, .05, m(0x4a3a30), 0, y, 0, o, 18);
      else if (style === 'eastern') kCyl(.277, .277, .05, m(0xb08a40), 0, .72, 0, o, 18);
      stand(o, c); return true; };
    const dimmed = new Map();   // the kits' white furniture, toned to the board's brighter light
    // a room's own furniture on a covering square (the kits pick colours by chance: by the square's here, so a turn of the view keeps them)
    const furnish = (c, list, r) => { if (!list) return false;
      if (list[0] === 'pillar') return pillar(c);
      const [type, s] = list[Math.floor(r(82) * list.length)], fn = RK.build[type]; if (!fn) { const o = build(type, 1); if (!o) return false; const p = stand(dress(o), c, s); fireLight(p, o); return true; }
      const random = Math.random; let k = 300, o; Math.random = () => r(++k); try { o = fn(1, 1, { forms: false, p: {} }); } finally { Math.random = random; } if (!o) return false;
      o.traverse((m) => { const q = m.isMesh && m.material; if (!q?.color || q.emissive?.getHex() && q.emissiveIntensity > 0) return; const { h, s: sat, l } = q.color.getHSL({}), red = sat > .5 && (h < .04 || h > .96); if (q.map || (l < .6 && l > .05 && !red)) return;
        if (!dimmed.has(q)) { const d = q.clone(); if (l >= .6) d.color.multiplyScalar(.55); else if (red) d.color.set(0x7e3628); else d.color.lerp(new THREE.Color(0x8a8890), kitName === 'cyber' ? .6 : .35); dimmed.set(q, d); } m.material = dimmed.get(q); });
      o.rotation.y = [0, 0, Math.PI / 2, -Math.PI / 2][Math.floor(r(84) * 4)] + (r(85) - .5) * .12;
      { const hi = new THREE.Box3().setFromObject(o).max.y * s; if (hi > .8) o.scale.y *= .8 / hi; }   // no taller than the walls, so it never hides the square behind
      stand(o, c, s); return true; };
    const roofM = ['roof_terra', 'roof_brown', 'roof_slate'].map((n) => new THREE.MeshStandardMaterial({ map: tex('m/' + n), roughness: .9 }));
    const glassM = new THREE.MeshStandardMaterial({ color: 0x2a3440, roughness: .3 }), litM = new THREE.MeshStandardMaterial({ color: 0x2a3440, emissive: 0xffb060, emissiveIntensity: .6 });
    // a house front on a wall square in town, in the town's own setting: timber-framed plaster under a pitched roof
    // (medieval), painted render and siding under flat roofs (modern), dark panel blocks with neon (cyber), white hab
    // panels (space), patched corrugated sheds (scrap), lime plaster under dark curved tiles (eastern). On the board a
    // house is a cutaway wall section on the board; complete street buildings stand beyond the playable cells.
    const kitM = (names) => names.map((n) => new THREE.MeshStandardMaterial({ map: extTex(n, 1), roughness: .9 }));
    const TK = townKit && {
      modern: { walls: ['modern/paint_cream', 'modern/paint_white', 'modern/siding_yellow', 'modern/siding_blue'], roof: 'modern/felt', flat: true, lit: 0xffd89a },
      cyber: { walls: ['cyber/concrete', 'cyber/panel', 'cyber/concrete_mauve', 'cyber/panel_light'], roof: 'cyber/felt', flat: true, lit: 0x60e8ff, neon: true },
      space: { walls: ['space/panel_white', 'space/panel_blue', 'space/panel_lilac', 'space/panel_steel'], roof: 'space/panel', roofTint: 0x5c6c84, flat: true, lit: 0xc8ecff },
      scrap: { walls: ['scrap/corrugated_grey', 'scrap/corrugated_rust', 'scrap/corrugated_blue', 'scrap/concrete'], roof: 'scrap/corrugated', roofs: ['scrap/corrugated', 'scrap/corrugated_rust', 'scrap/corrugated_blue'], pitch: .22, lit: 0xffa850 },
      eastern: { walls: ['eastern/paint_cream', 'eastern/paint_ochre', 'eastern/paint_cream', 'eastern/brick_grey'], roof: 'eastern/tile_dark', roofs: ['eastern/tile_dark', 'eastern/tile_brown', 'eastern/tile_slate'], pitch: .5, lit: 0xff9a60, beams: true },
    }[townKit];
    const tkWalls = TK && kitM(TK.walls), tkRoofs = TK && kitM(TK.roofs || [TK.roof]), tkRoof = TK && tkRoofs[0], tkTop = TK?.roofTint && new THREE.MeshStandardMaterial({ map: tkRoof.map, color: TK.roofTint, roughness: .9 }), tkLit = TK && new THREE.MeshStandardMaterial({ color: 0x20262e, emissive: TK.lit, emissiveIntensity: .7 });
    const NEON = ['cyber_neon_pink', 'cyber_neon_cyan', 'cyber_neon_amber', 'cyber_neon_green', 'cyber_neon_violet'].map((n) => new THREE.MeshStandardMaterial({ map: owTex(n), emissiveMap: owTex(n), emissive: 0xffffff, emissiveIntensity: 1.4 }));
    const NEONHUE = [0xff40c0, 0x40e8ff, 0xffb040, 0x60ff80, 0xa060ff]; let neonLit = 0;
    const NEONC = [0xff40c0, 0x40e8ff].map((c) => new THREE.MeshBasicMaterial({ color: c }));
    // a house off the board stands back in the dusk, darker and greyer: alike, the walls on the board and the street round it ran together
    const backed = new Map(), backOff = (o, low) => { if (!low) o.traverse((m) => { const q = m.isMesh && m.material; if (!q?.color || (q.emissive?.getHex() && q.emissiveIntensity > 0)) return;
      if (!backed.has(q)) { const d = q.clone(); d.color.lerp(new THREE.Color(0x6a6a72), .3).multiplyScalar(.62); backed.set(q, d); } m.material = backed.get(q); }); };
    const trims = { modern: SM0(0xe4e0d4), cyber: SM0(0x3a3c50), space: SM0(0xc4ccd6), scrap: SM0(0x6a4a34) }, knobM = SM0(0xc8a850);
    const house = (c, r, low, facing = 0) => { const o = new THREE.Group();
      const finish = () => { if (!low) {
        o.scale.set(3, 1.5, 2.2); o.rotation.y = facing;
        // Repeat the existing face textures at street scale instead of stretching their pixels with the facade.
        o.traverse((m) => { if (!m.material?.map || m.geometry?.type !== 'BoxGeometry') return; const uv = m.geometry.attributes.uv;
          [[2.2, 1.5], [2.2, 1.5], [3, 2.2], [3, 2.2], [3, 1.5], [3, 1.5]].forEach(([u, v], f) => { for (let k = f * 4; k < f * 4 + 4; k++) uv.setXY(k, uv.getX(k) * u, uv.getY(k) * v); }); });
      } backOff(o, low); stand(o, c); };
      const h = (low ? .62 : 1.3) + Math.floor(r(90) * 3) * (low ? .08 : .15);
      const body = new THREE.Mesh(new THREE.BoxGeometry(1, h, .96), TK ? tkWalls[Math.floor(r(93) * 4)] : plasterM[Math.floor(r(93) * 4)]); body.position.y = h / 2; o.add(body);
      const uv = body.geometry.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k), uv.getY(k) * h);
      if (townKit === 'eastern' && low) {   // a wall on an eastern board is a courtyard wall under a tile cap, not a little house (whose ribbed roof read as a crate)
        body.material = tkWalls[Math.floor(r(93) * 2) * 2];   // cream or ochre plaster, not brick
for (const sg of [-1, 1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(1.04, .05, .58), tkRoofs[1]); sl.rotation.x = sg * .32; sl.position.set(0, h + .06, sg * .27); o.add(sl); }
        const ridge = new THREE.Mesh(new THREE.BoxGeometry(1.05, .09, .12), tkRoof); ridge.position.y = h + .17; o.add(ridge); stand(o, c); return; }
      if (!TK || TK.beams) { for (const x of [-.47, .47]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.07, h, .07), beamM); p.position.set(x, h / 2, .46); o.add(p); }
        for (const y of [.03, h * .5, h - .03]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1, .07, .07), beamM); p.position.set(0, y, .46); o.add(p); } }
      const lit = TK ? tkLit : litM;
      // frames, glazing bars and sills round the windows, a framed door on a step: a front with depth, not patches on a wall
      const trim = trims[townKit] || beamM, bit = (w, bh, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, bh, d), trim); m.position.set(x, y, z); o.add(m); return m; };
      for (const x of (low ? [0] : [-.24, .24])) { const fw = low ? .46 : .16, y = low ? h * .65 : h * .75; bit(fw + .045, .345, .02, x, y, .474); bit(fw + .07, .022, .045, x, y - .175, .49); bit(.012, .3, .01, x, y, .489); if (!low) bit(fw, .012, .01, x, y + .03, .489); }
      for (const x of (low ? [0] : [-.24, .24])) { const w = new THREE.Mesh(new THREE.PlaneGeometry(low ? .46 : .16, .3), r(91 + x) < (TK?.neon ? .6 : .35) ? lit : glassM); w.position.set(x, low ? h * .65 : h * .75, .485); o.add(w); }
      if (!low) { const dh = .64, d = new THREE.Mesh(new THREE.PlaneGeometry(.2, dh), beamM); d.position.set((r(95) - .5) * .4, dh / 2 + .02, .485); o.add(d);
        const x = d.position.x; for (const e of [-.112, .112]) bit(.026, dh + .02, .03, x + e, dh / 2 + .01, .487); bit(.27, .032, .045, x, dh + .035, .492); bit(.27, .03, .07, x, .015, .51); const knob = new THREE.Mesh(new THREE.SphereGeometry(.01, 6, 5), knobM); knob.position.set(x + .07, dh * .5, .492); o.add(knob); }
      if (townKit === 'space') { const band = new THREE.Mesh(new THREE.BoxGeometry(1.01, .05, .97), SM(r(87) < .5 ? 0xe08a20 : 0x3a8ad8, { roughness: .5 })); band.position.y = h * .35; o.add(band); }
      if (TK?.neon) { const strip = new THREE.Mesh(new THREE.BoxGeometry(.03, h * .8, .03), NEONC[Math.floor(r(88) * 2)]); strip.position.set(r(89) < .5 ? -.49 : .49, h * .5, .49); o.add(strip); }
      if (TK?.neon && r(97) < .7) { const ni = Math.floor(r(98) * NEON.length), n = new THREE.Mesh(new THREE.PlaneGeometry(.8, .38), NEON[ni]); n.position.set((r(99) - .5) * .3, h * .45 + .05, .5); o.add(n);
        if (neonLit < 6 && c.y >= -1) { neonLit++; const nl = new THREE.PointLight(NEONHUE[ni], 2.2, 2.6, 1.6); nl.position.set(n.position.x, h * .3, 1); o.add(nl); } }   // a few signs spill their colour on the street
      if (low || TK?.flat) {   // a cutaway wall cap on the board; full flat roofs only on the perimeter
        // Keep the old roof's exact horizontal bounds even when its top is cut away.
        const pitch = Math.min(.42, TK?.pitch ?? .42), capW = TK?.flat ? 1.02 : 1.06, capD = TK?.flat ? .98 : 2 * (.59 * Math.cos(pitch) + .025 * Math.sin(pitch));
        const slab = new THREE.Mesh(new THREE.BoxGeometry(capW, .06, capD), low ? (tkTop || tkRoof || roofM[1]) : tkRoof); slab.position.y = h + .03; o.add(slab);
        const par = new THREE.Mesh(new THREE.BoxGeometry(1.02, .08, .05), body.material); par.position.set(0, h + .08, .47); o.add(par);
        if (!low && r(92) < .35) { const unit = new THREE.Mesh(new THREE.BoxGeometry(.22, .14, .2), new THREE.MeshStandardMaterial({ color: 0x8a8e94, roughness: .5, metalness: .3 })); unit.position.set((r(89) - .5) * .5, h + .13, -.15); o.add(unit); }
        finish(); return; }
      // a gable roof, its ridge along the row so neighbouring houses read as one terrace
      // one roof colour per 2x2 block, so a cluster of squares reads as one building; a low one (a wall on the board) never in the darkest tile
      const blk = hash(Math.floor(c.x / 2), Math.floor(c.y / 2), 96), rs = TK ? (low && tkRoofs.length > 1 ? tkRoofs.slice(1) : tkRoofs) : roofM;
      const rm = rs[Math.floor(blk * (TK ? rs.length : 3))], pitch = low ? Math.min(.42, TK?.pitch ?? .42) : TK?.pitch ?? .62;   // (a low house keeps a flatter roof, to hide less of the square behind it)
      for (const sgn of [-1, 1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(1.06, .05, .64), rm); sl.rotation.x = sgn * pitch; sl.position.set(0, h + Math.sin(pitch) * .3, sgn * Math.cos(pitch) * .27); o.add(sl); }
      const gab = new THREE.Shape([new THREE.Vector2(-.48, 0), new THREE.Vector2(.48, 0), new THREE.Vector2(0, Math.sin(pitch) * .6)]);
      if (townKit === 'eastern') { // a heavy ridge and eaves that turn up at the corners
        const rh = h + Math.sin(pitch) * .6, ridge = new THREE.Mesh(new THREE.BoxGeometry(1.2, .07, .08), tkRoof); ridge.position.y = rh + .01; o.add(ridge);
        for (const x of [-.6, .6]) { const fin = new THREE.Mesh(new THREE.BoxGeometry(.06, .14, .06), tkRoof); fin.position.set(x, rh + .06, 0); fin.rotation.z = x > 0 ? -.5 : .5; o.add(fin);
          for (const z of [-.55, .55]) { const tip = new THREE.Mesh(new THREE.BoxGeometry(.16, .04, .06), tkRoof); tip.position.set(x * .95, h + .06, z); tip.rotation.z = x > 0 ? .45 : -.45; o.add(tip); } } }
      for (const x of [-.5, .5]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(gab), body.material); gm.rotation.y = Math.PI / 2 * (x < 0 ? -1 : 1); gm.position.set(x * .99, h, 0); o.add(gm); }
      finish(); };
    // ---------- a town street in its own setting: its own street furniture as cover (cars, skips, barriers, stalls)
    const SM = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .7, ...o });
    const box = (o, w, h, d, m, x = 0, y = h / 2, z = 0) => { const k = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); k.position.set(x, y, z); o.add(k); return k; };
    const cyl = (o, rad, h, m, x = 0, y = h / 2, z = 0, seg = 10) => { const k = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, seg), m); k.position.set(x, y, z); o.add(k); return k; };
    const wreckedCity = !D && !town && b.environment === 'overgrown';
    const street = (c, r, heavy) => { const S = STREET[(townKit === 'modern' && b.place?.family === 'jazz_age' ? 'twenties' : townKit) || (b.environment === 'spaceship' ? 'space' : town ? 'town' : wreckedCity ? 'scrap' : '')]; if (!S) return false; const list = heavy ? S.heavy : S.light, f = list[(Math.floor(hash(c.x >> 1, c.y >> 1, heavy ? 85 : 89) * list.length) + (c.x & 1) + 2 * (c.y & 1)) % list.length];   // neighbours differ: a row of one thing read as stamped
      const o0 = new THREE.Group(), made = f(o0, r); const o = made && made !== o0 && made.isObject3D ? made : o0; if (!o.children.length) return false;
      o.rotation.y = (r(86) < .5 ? 0 : Math.PI) + (r(87) - .5) * .3; const p = stand(o, c, made && made !== o0 ? .8 : 1); fireLight(p, o); return true; };
    // volcanic ground's own cover: basalt columns for a wall, a crust of cooled lava glowing at its cracks for heavy
    // cover, burnt snags for light (the generic broken fort and flat stone blocks read as nothing that grows there)
    const basaltM = !D && b.environment === 'volcanic' && [new THREE.MeshStandardMaterial({ map: look.wall(), color: 0x9a8a84, roughness: .95, flatShading: true }), SM(0x6a605c, { roughness: .9, flatShading: true })];
    const charM = SM(0x1c1816, { roughness: 1, flatShading: true }), emberM = new THREE.MeshStandardMaterial({ color: 0xff6a20, emissive: 0xff4a10, emissiveIntensity: 1.6 });
    const basaltTopM = SM(0x2e2220, { roughness: 1, flatShading: true });   // dark on top, as every wall is on a board
    const volcanic = (c, r, rnd, wallish) => { const o = new THREE.Group();
      if (wallish) { const R = .17, H = .7 + r(3) * .2;   // a hexagonal pack of prisms, the middle one tallest, a few broken short
        for (const [k, [x, z]] of [[0, 0], [.3, 0], [-.3, 0], [.15, .26], [-.15, .26], [.15, -.26], [-.15, -.26]].entries()) { const h = H * (k ? .78 + r(10 + k) * .3 : 1.08) * (r(20 + k) < .15 ? .55 : 1);
          const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, h, 6), [basaltM[0], basaltTopM, basaltTopM]); m.position.set(x, h / 2, z); m.rotation.y = Math.PI / 6; o.add(m); }
        box(o, .96, .5, .96, basaltM[0]); box(o, .97, .02, .97, basaltTopM, 0, .51);   // filled in between: a wall from edge to edge, nothing to stand in
        stand(o, c); return true; }
      if (c.terrain === 'ruin') { const glow = new THREE.Mesh(new THREE.CircleGeometry(.4, 9), emberM); glow.rotation.x = -Math.PI / 2; glow.position.y = .015; glow.castShadow = false; o.add(glow);
        lump(.3, basaltM[1], o, -.12, .1, -.08, rnd, .75); lump(.22, basaltM[1], o, .2, .08, .14, rnd, .7); lump(.16, basaltM[1], o, -.06, .06, .28, rnd, .6);
        stand(o, c); return true; }
      if (c.terrain === 'forest') { const n = 2 + Math.floor(r(1) * 2);
        for (let i = 0; i < n; i++) { const h = .55 + r(5 + i) * .4, x = (r(10 + i) - .5) * .5, z = (r(15 + i) - .5) * .45, t = new THREE.Mesh(new THREE.CylinderGeometry(.025, .06, h, 5), charM);
          t.position.set(x, h / 2, z); t.rotation.set((r(20 + i) - .5) * .25, 0, (r(25 + i) - .5) * .25); o.add(t);
          for (let k = 0; k < 2; k++) { const br = new THREE.Mesh(new THREE.CylinderGeometry(.01, .02, .22, 4), charM); const a = r(30 + i * 3 + k) * 6.28; br.position.set(x + Math.cos(a) * .07, h * (.55 + k * .2), z + Math.sin(a) * .07); br.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9); o.add(br); }
          const e = new THREE.Mesh(new THREE.SphereGeometry(.03, 5, 4), emberM); e.position.set(x, .02, z + .05); e.castShadow = false; o.add(e); }
        stand(o, c); return true; }
      return false; };
    // a wasteland wall is a broken slab of old weathered concrete with rebar sticking out (clean pale blocks read as new brick)
    // (a station's pale panel top and sides, tiled, read from above as a stack of crates: a dark steel top and greyer sides)
    const bulkSideM = D?.station && wallM.clone(); if (bulkSideM) bulkSideM.color = new THREE.Color(wallM.color).multiplyScalar(.72);
    // a modern, cyber or space room in a dungeon: its dark panel walls were black on every face, a block that read as a
    // hole in the floor; the sides are lit, and a strip runs round them as on a station's bulkhead
    const panelRoom = RM && b.environment !== 'mansion' && ['modern', 'cyber', 'space', 'scrap'].includes(kitName), roomSideM = panelRoom && wallM.clone();
    if (roomSideM) { roomSideM.color = new THREE.Color(wallM.color).multiplyScalar(2.4); roomSideM.emissive = new THREE.Color(0x1a1c22); }
    const bulkM = SM(0x2a2e36, { metalness: .4, roughness: .5 }), stripM = new THREE.MeshStandardMaterial({ color: 0x60c8ff, emissive: 0x40a8ff, emissiveIntensity: .7 });
    const concreteM = !D && !town && (b.environment === 'wasteland' || b.environment === 'overgrown') && [.75, 1.05, 1.3].map((k) => new THREE.MeshStandardMaterial({ map: extTex('scrap/concrete'), color: b.environment === 'overgrown' ? new THREE.Color(k * .82, k * .84, k * .86) : new THREE.Color(k, k * .9, k * .74), roughness: 1 })), rebarM = paint(0x7a4228, .3, .8);
    const wasteWall = (c, r) => { const o = new THREE.Group(), W = forge(o), rnd = chance(r, 200), [d, m, l] = concreteM;
      W.box(d, .94, .16, .94);   // three storey-thick slabs stood together, snapped off at different heights, their steel bent out of the break
      for (let i = 0; i < 3; i++) { const h = .6 + r(4 + i) * .26, x = -.315 + i * .315, tone = [m, l, m][i];
        W.box(tone, .3, h * .52, .98, x, 0, 0, 0, .02).box(tone, .3, h * .48, .6 + r(8 + i) * .2, x, h * .52, (r(11 + i) - .5) * .18, [0, 0, 0], .03);
        W.box(d, .306, .022, .985, x, h * .5, 0);
        for (let k = 0; k < 3; k++) W.rock(l, .07 + rnd() * .05, x + (rnd() - .5) * .14, h - .01, (rnd() - .5) * .5, rnd, 1.1, .6, 1, 8, 1);
        for (let k = 0; k < 2; k++) { const a = x + (k - .5) * .15, z = (rnd() - .5) * .5, t = (rnd() - .5) * .16; W.pipe(rebarM, [[a, h - .1, z], [a, h + .1, z], [a + t, h + .2, z + t]], .011, 4, 5); } }
      for (let k = 0; k < 5; k++) W.rock([m, l][k % 2], .06 + rnd() * .05, (rnd() - .5) * .8, .04, .5 + rnd() * .03, rnd, 1.2, .75, 1, 8, 1);
      stand(W.done(), c); return true; };
    // the crystal cave's rocks bear its crystals, and light it
    const gems = b.place?.dungeonSet === 'cave_crystal' && [0xb070ff, 0x40e8d0].map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .55, roughness: .3, flatShading: true }));
    const gemsOn = (o, c, rad) => { if (!gems || hash(c.x, c.y, 900) > .55) return; const hi = new THREE.Box3().setFromObject(o).max.y, k = hash(c.x, c.y, 901) < .5 ? 0 : 1;
      for (let i = 0; i < 5; i++) { const h = (i ? .2 : .46) + hash(c.x, c.y, 910 + i) * .16, a = i * 1.57 + hash(c.x, c.y, 920), d = i ? rad * .24 : 0, m = new THREE.Mesh(crystalGeo(.03 + h * .075, h, () => hash(c.x, c.y, 930 + i)).translate(0, -h / 2, 0), gems[k]);   // one tall spike, smaller ones leaning a little away round its foot
        m.position.set(Math.cos(a) * d, hi - rad * .3 + h / 2, Math.sin(a) * d); m.rotation.set(i ? Math.sin(a) * .28 : 0, 0, i ? -Math.cos(a) * .28 : 0); o.add(m); } };
    // snow lying on a rock's head
    const snowM = look.snow && SM(0xf4f6fc, { roughness: 1, flatShading: true }), snowOn = (o, rad, tall) => { if (!snowM) return; const hi = new THREE.Box3().setFromObject(o).max.y, m = new THREE.Mesh(new THREE.IcosahedronGeometry(rad * .56, 1), snowM); m.scale.set(1, .34, .86); m.rotation.y = hi * 40; m.position.set(Math.sin(hi * 90) * rad * .16, hi - rad * .16, -rad * .1); o.add(m); };
    // an impassable rock square: a crag that fills the square, square-sided with a broken top, so a run of them is a
    // rock wall; a round boulder is cover you can stand behind (the two were the same lump, told apart only by height)
    const cragM = rockM.clone(); cragM.vertexColors = true; cragM.flatShading = true; cragM.map = null; cragM.color.multiplyScalar(.85);   // (a tiled texture on its square faces read as brick or planks: bare faceted rock) if (b.environment === 'cave') cragM.color.multiplyScalar(.7);   // a cave's crags a step darker than its floor
    const crag = (c, h = .92) => { const o = new THREE.Group(), W = forge(o); let k = 0; const q = () => hash(c.x, c.y, 700 + ++k);
      // four shoulders and a crown, each cut to flat faces and crowded together, so the square is filled and a run of them is one cliff
      for (const [x, z] of [[-.23, -.22], [.24, -.24], [-.25, .23], [.23, .24]]) { const t = h * (.74 + q() * .3); W.rock(cragM, 1, x * .9, t * .42, z * .9, q, .32, t * .62, .32, 9, 3); }
      W.rock(cragM, 1, (q() - .5) * .16, h * .5, (q() - .5) * .16, q, .38, h * .62, .37, 10, 3);
      W.rock(cragM, .11, .36, .04, .38, q, 1.2, .8, 1, 7, 2).rock(cragM, .09, -.36, .04, .4, q, 1.1, .8, 1, 7, 2).done(false);
      // dark on top like every wall (a pale flat top read as raised ground), the sides lit
      o.traverse((m) => { if (!m.isMesh) return; const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, col = new Float32Array(p.count * 3);
        for (let i = 0; i < p.count; i++) { const v = n.getY(i) > .55 ? .5 : .62 + Math.min(1, p.getY(i) / h) * .5; col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = v; } g.setAttribute('color', new THREE.BufferAttribute(col, 3)); });
      if (snowM) { const sn = new THREE.Mesh(new THREE.IcosahedronGeometry(.2, 1), snowM); sn.scale.set(1, .3, .8); sn.position.set((hash(c.x, c.y, 5) - .5) * .3, h + .04, (hash(c.x, c.y, 6) - .5) * .3); o.add(sn); }
      gemsOn(o, c, .45); stand(o, c); };
    const landmarks = drawLandmarks({ cells: b.cells, C, stand, hash, lit: fireLight });
    for (const c0 of b.cells) { const c = offMap(c0); if (!c || landmarks.has(c.x + ',' + c.y)) continue; const r = (k) => hash(c.x, c.y, k), rnd = (() => { let k = 0; return () => r(++k); })();
      const wallish = c.terrain === 'wall' || (c.solid && c.terrain !== 'mountain' && c.terrain !== 'water');
      if (c.terrain === 'rock' && !c.off) { crag(c); continue; }
      if (c.terrain === 'rock') { const o = new THREE.Group(); lump(.5, rockM, o, 0, .25, 0, rnd, 1.35); lump(.26, rockM, o, .3 * (r(1) < .5 ? 1 : -1), .12, .28, rnd, 1); snowOn(o, .5, 1.35); gemsOn(o, c, .5); stand(o, c); continue; }
      // inside a dungeon or a building, or in town: the place's own furniture and fittings as the cover
      // underground: the pieces of that very place
      if (UG && (c.terrain === 'forest' || c.terrain === 'ruin')) { const list = c.terrain === 'ruin' ? UG.heavy : UG.light, o = list.length && UG.piece(list[Math.floor(r(80) * list.length)], r(83)); if (o) { const p = stand(o, c); lampOf(p, o.userData.light); continue; } }
      if (UG && c.terrain === 'mountain' && c.solid) { const o = UG.piece('pillar', r(83)); if (o) { stand(o, c); continue; } }
      const SC = D && SET_COVER[b.place.dungeonSet];
      if (SC && c.terrain === 'forest' && setProp(c, SC.light, r, D.station ? 1 : .8)) continue;   // a station's fittings are small boxes: drawn larger, or the cover could not be seen
      if (SC && c.terrain === 'ruin' && setProp(c, SC.heavy, r, D.station ? 1.1 : .9)) continue;
      if (SC?.solid === 'pillar' && c.terrain === 'mountain' && c.solid) { pillar(c); continue; }
      if (SC && SC.solid !== 'rock' && c.terrain === 'mountain' && c.solid && (SC.solid ? setProp(c, SC.solid, r, 1) : named(c, ['column'], r, 1))) continue;
      if ((townKit || b.environment === 'spaceship') && (c.terrain === 'forest' || c.terrain === 'ruin') && street(c, r, c.terrain === 'ruin')) continue;
      // the fallen city (zombie outbreak, drowned world): its cover is what the streets were left with, wrecked cars, tyres and
      // burnt drums, where a fantasy clearing had bushes and stone; a share of squares stay weeds so it still reads overgrown
      if (wreckedCity && (c.terrain === 'ruin' || (c.terrain === 'forest' && r(78) < .6)) && street(c, r, c.terrain === 'ruin')) continue;
      if (town && !townKit && (c.terrain === 'forest' ? r(79) < .25 : c.terrain === 'ruin' && r(79) < .5) && street(c, r, c.terrain === 'ruin')) continue;
      if (RM && !wallish && furnish(c, c.terrain === 'forest' ? RM.light : c.terrain === 'ruin' ? RM.heavy : c.terrain === 'mountain' ? RM.solid : null, r)) continue;
      if (RM && c.terrain === 'mountain' && c.solid && furnish(c, RM.solid, r)) continue;
      if (cover && c.terrain === 'forest' && named(c, cover.light, r)) continue;
      if (cover && c.terrain === 'ruin' && named(c, cover.heavy, r, .85)) continue;
      if (cover && c.terrain === 'mountain' && named(c, cover.solid, r, .72)) continue;
      if (town && (wallish || (c.terrain === 'mountain' && c.solid))) { house(c, r, true); continue; }
      if (basaltM && volcanic(c, r, rnd, wallish)) continue;
      if (concreteM && wallish && wasteWall(c, r)) continue;
      if (c.terrain === 'forest') {
        if (look.growth === 'tree' || look.growth === 'pine') {
          // a copse round the back and sides of the square: the fighter stands in among the trees, in front of them
          const spots = [[-.22, .2], [.22, .22], [0, .26], [-.25, -.04], [.25, -.02]], n = 3 + Math.floor(r(1) * 2);   // kept in: a canopy spilling onto the next square hid it
          for (let i = 0; i < n; i++) { const [dx, dy] = spots[(i + Math.floor(r(2) * 5)) % 5], t = build('tree', Math.floor(r(10 + i) * 9)); if (!t) continue;
            if (look.snow) t.traverse((m) => { if (!m.isMesh || !m.material?.color) return; const n = m.material.name; m.material = m.material.clone(); if (/^(leaves|leafcard)/.test(n)) { m.material.map = tex('m/' + (n.startsWith('leafcard') ? 'leafcard' : 'leaves') + '_snow'); m.material.color.setRGB(2.7, 2.35, 2.9); } else m.material.color.lerp(new THREE.Color(0xf0f4ff), .4); });
            if (b.environment === 'swamp') t.traverse((m) => { if (m.isMesh && m.material?.color) { m.material = m.material.clone(); m.material.color.multiply(new THREE.Color(0xb8c090)).multiplyScalar(1.7); } });
            if (b.environment === 'forest' || (b.open && look.growth === 'tree')) t.traverse((m) => { if (m.isMesh && m.material?.color) { m.material = m.material.clone(); m.material.color.multiplyScalar(1.7); } });   // (lighter than the wood round the board, and than its own shadow)
            t.rotation.y = r(20 + i) * 6.28; const p = stand(t, c, (.2 + r(30 + i) * .07) * (b.open ? 1.75 : 1)); p.position.x += dx + (r(40 + i) - .5) * .08; p.position.y += dy + (r(50 + i) - .5) * .06; }
          const tf = !(look.snow && b.open) && build('tufts', 10, .9, .9, Math.floor(r(9) * 99)); if (tf) stand(tf, c);
        }
        else if (look.growth === 'crystal') { const o = new THREE.Group(); for (let i = 0; i < 4; i++) { const k = new THREE.Mesh(new THREE.ConeGeometry(.06 + r(i) * .05, .3 + r(i + 5) * .35, 5), new THREE.MeshStandardMaterial({ color: 0x9a70ff, emissive: 0x6a40e0, emissiveIntensity: .8, flatShading: true })); k.position.set((r(i + 9) - .5) * .5, .15, (r(i + 13) - .5) * .5); k.rotation.z = (r(i + 2) - .5) * .6; o.add(k); } stand(o, c); }
        else if (look.growth === 'column') { const t = build('column'); if (t) stand(dress(t), c, .5); }
        else if (look.growth === 'console') { const o = new THREE.Group(); const bx = new THREE.Mesh(new THREE.BoxGeometry(.6, .7, .4), new THREE.MeshStandardMaterial({ color: 0x3a3e46, metalness: .4, roughness: .5 })); bx.position.y = .35; o.add(bx);
          const s = new THREE.Mesh(new THREE.PlaneGeometry(.45, .25), new THREE.MeshStandardMaterial({ color: 0x40d0ff, emissive: 0x40d0ff, emissiveIntensity: 1.4 })); s.position.set(0, .55, .205); o.add(s); stand(o, c); }
        else { // dry country: a thicket of bare twigs with a little grey-green leaf on a low mound, not a mat of green blades
          // (three thin bushes were no bigger than the grass tufts on open ground, and a square of cover could not be told from one without)
          const o = new THREE.Group(), twig = SM(look.growth === 'dead' ? 0x6a4a32 : 0x7a6040, { roughness: 1 }), leaf = SM(look.growth === 'dead' ? 0x8a7a5a : 0x9a9a68, { roughness: 1, flatShading: true });
          lump(.2, rockM, o, (r(58) - .5) * .3, .04, (r(59) - .5) * .3, rnd, .45);
          for (let k = 0; k < 4; k++) { const bx = (r(60 + k) - .5) * .5, bz = (r(63 + k) - .5) * .45, sc = 1.05 + r(66 + k) * .5;
            for (let t = 0; t < 9; t++) { const tw = new THREE.Mesh(new THREE.CylinderGeometry(.01, .02, .3 * sc, 4), twig); const a = t / 9 * 6.28 + r(70 + t); tw.position.set(bx + Math.cos(a) * .05, .13 * sc, bz + Math.sin(a) * .05); tw.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); o.add(tw); }
            if (look.growth !== 'dead' || r(80 + k) < .6) for (let t = 0; t < 4; t++) { const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(.07 * sc, 0), leaf); lf.position.set(bx + (r(90 + t) - .5) * .14, .2 * sc + r(95 + t) * .06, bz + (r(98 + t) - .5) * .12); o.add(lf); } }
          stand(o, c); }
      } else if (c.terrain === 'mountain' && c.solid && (!look.indoor || D?.cave || b.environment === 'cave')) { crag(c);
      } else if (c.terrain === 'mountain') {
        const o = new THREE.Group(); lump(.34, rockM, o, (r(1) - .5) * .2, .18, (r(2) - .5) * .2, rnd, c.solid ? 1.6 : .9); if (c.solid) { snowOn(o, .34, 1.6); gemsOn(o, c, .34); } if (!c.solid) lump(.16, rockM, o, .25, .05, .2, rnd, .8); stand(o, c);
      } else if ((D?.cave || ['cave', 'mountains', 'desert', 'wasteland', 'snow', 'volcanic'].includes(b.environment)) && !town && !D?.station && wallish && !(D && !D.cave)) { crag(c);   // (a built slab in open country read as a planter or a tar pit)
      } else if (wallish && fieldM) { fieldWall(c, rnd);
      } else if (wallish) {
        const h = look.indoor ? .75 : .85, o = new THREE.Mesh(new THREE.BoxGeometry(1, h, 1), D?.station ? bulkSideM : roomSideM || wallM); const uv = o.geometry.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * (RM ? 1 : .5), uv.getY(k) * h / (RM ? 1 : 2));
        o.position.y = h / 2;
        // inside a built dungeon a pale cap marks the wall's top from the floor round it
        { const w = new THREE.Group(); w.add(o);
          if (RM) { const kick = new THREE.Mesh(new THREE.BoxGeometry(1.015, .09, 1.015), RK.mat.dark()); kick.position.y = .045; w.add(kick); }
          else if (b.environment === 'mansion') { const wain = new THREE.Mesh(new THREE.BoxGeometry(1.015, h * .38, 1.015), beamM); wain.position.y = h * .19; w.add(wain); const rail = new THREE.Mesh(new THREE.BoxGeometry(1.03, .035, 1.03), beamM); rail.position.y = h * .38; w.add(rail); }
          capWall(w, c, h);
          // a station's wall block is a bulkhead: a dark kick plate and a lit strip, so a run of them stops reading as stacked crates
          if (panelRoom && kitName !== 'scrap') { const strip = new THREE.Mesh(new THREE.BoxGeometry(1.014, .03, 1.014), kitName === 'modern' ? SM(0xd8d4c8, { emissive: 0x605c50 }) : stripM); strip.position.y = h * .66; strip.castShadow = false; w.add(strip); }
          if (D?.station) { const kick = new THREE.Mesh(new THREE.BoxGeometry(1.012, .14, 1.012), bulkM); kick.position.y = .07; w.add(kick);
            const strip = new THREE.Mesh(new THREE.BoxGeometry(1.014, .03, 1.014), stripM); strip.position.y = h * .66; strip.castShadow = false; w.add(strip); }
          stand(w, c); }
      } else if (c.terrain === 'ruin') {
        // a small broken fort: low walls along the back and the sides (the front left open to the camera), each
        // broken into stretches of different heights with a gap or two, and rubble fallen in the corners
        const o = new THREE.Group(), T = .12, F = fieldM && forge(o), S = concreteM || fieldM;   // model space: x right, z toward the camera, y up
        const run = (x0, z0, x1, z1, k) => { const len = Math.hypot(x1 - x0, z1 - z0), parts = 3; for (let i = 0; i < parts; i++) {
          if (r(k + i) < .18) continue; const a = i / parts + .02, b = (i + 1) / parts - .02, h = .26 + r(k + 9 + i) * .3;
          if (F) { const n = Math.max(2, Math.round(h / .15)); F.at(x0 + (x1 - x0) * (a + b) / 2, 0, z0 + (z1 - z0) * (a + b) / 2, [0, -Math.atan2(z1 - z0, x1 - x0), 0], () => {   // courses of field stone, the top one short
            for (let y = 0; y < n; y++) { const L = len * (b - a) * (y === n - 1 ? .62 : 1), cut = (.35 + rnd() * .3) * L; for (const [x, w] of [[-L / 2 + cut / 2, cut], [cut / 2, L - cut]]) F.box(S[Math.floor(rnd() * 3)], w - .012, h / n - .01, T + .03 + rnd() * .03, x + (y === n - 1 ? (i - 1) * .03 : 0), y * h / n, 0, [0, (rnd() - .5) * .1, 0], .02); } }); continue; }
          const m = new THREE.Mesh(new THREE.BoxGeometry(len * (b - a), h, T), wallM); m.position.set(x0 + (x1 - x0) * (a + b) / 2, h / 2, z0 + (z1 - z0) * (a + b) / 2);
          m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); const uv = m.geometry.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * len * (b - a) / 2, uv.getY(q) * h / 2); o.add(m); } };
        const E = .44; run(-E, -E, E, -E, 100); if (r(60) < .8) run(-E, -E, -E, E * .6, 120); if (r(61) < .8) run(E, -E, E, E * .6, 140);
        for (const [x, z] of [[-.32, -.3], [.32, .25]]) { const rb = build('rubble', Math.floor(r(70 + x * 10) * 9)); if (rb) { rb.scale.setScalar(.32); rb.position.set(x, 0, z); o.add(rb); } }
        if (F) F.done();
        stand(o, c);
      } }
    // ---------- small things on open ground (grass, flowers, pebbles, bones): low enough to read as ground, never as
    // cover, and only on a share of the open squares so the board stays legible
    { const env = town ? 'city' : D ? (D.lava ? 'lavacave' : D.cave ? 'cave' : D.station ? 'station' : 'dungeon') : b.environment;
      // (flat things only: grass, flowers, cracks, lava seeps; no pebbles or bones, which read as cover on an open square)
      const kinds = { default: ['tuft', 'tuft', 'flower'], plains: ['tuft', 'flower', 'flower'], forest: ['tuft', 'tuft', 'flower'], mountains: ['tuft'],
        swamp: ['tuft', 'tuft', 'reed'], desert: ['dry'], water: ['tuft'], wasteland: ['dry'], volcanic: ['crack'], lavacave: ['crack'],
        ruins: ['tuft', 'flower'] }[env] || null;
      const FLOWER = [0xf0e070, 0xf4f4f0, 0xe07090, 0x90a8f0], flowerG = new THREE.IcosahedronGeometry(.028, 0), flowerM = FLOWER.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, emissive: c, emissiveIntensity: .12 }));
      const reedM = new THREE.MeshStandardMaterial({ color: 0x8a8a50, roughness: .9 }), boneM = new THREE.MeshStandardMaterial({ color: 0xe4dccb, roughness: .8 });
      const dryTint = env === 'wasteland' ? 0xf0d0a0 : 0xfff0b0;
      if (kinds) for (const c of b.cells) { if (c.outside || c.solid || c.terrain !== 'plains' || roadOn(c) || c.mark) continue; const r = (k) => b.open ? hash(c.x * 1.37 + c.y * .61, c.y * 1.91 - c.x * .47, 300 + k) : hash(c.x, c.y, 300 + k); if (r(0) > .32) continue;
        const kind = kinds[Math.floor(r(1) * kinds.length)];
        // cracks too keep to lava and the board's edge: floating mid-board they read as dashes
        if (kind === 'crack' && (r(9) > .5 || !(c.x === 0 || c.y === 0 || c.x === W - 1 || c.y === H - 1 || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => isWet(c.x + dx, c.y + dy))))) continue;
        const o = new THREE.Group(), ox = (r(2) - .5) * .6, oz = (r(3) - .5) * .6;
        if (kind === 'tuft' || kind === 'dry') { const t = build('tufts', 4 + Math.floor(r(4) * 4), .55, .55, Math.floor(r(5) * 99)); if (!t) continue;
          if (kind === 'dry' || look.snow) t.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.set(look.snow ? 0xc8c8b8 : dryTint); } }); t.scale.set(.8, kind === 'dry' ? .3 : .42, .8); t.position.set(ox, 0, oz); o.add(t); }   // pressed low: at full height they read a little as cover
        else if (kind === 'flower') for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(flowerG, flowerM[Math.floor(r(6) * 4)]); f.position.set(ox + (r(10 + i) - .5) * .3, .06, oz + (r(20 + i) - .5) * .3); o.add(f); }
        else if (kind === 'pebble') { const rr = (() => { let k = 0; return () => r(40 + ++k); })(); for (let i = 0; i < 2 + Math.floor(r(7) * 3); i++) lump(.04 + r(30 + i) * .05, rockM, o, ox + (r(50 + i) - .5) * .4, .02, oz + (r(60 + i) - .5) * .4, rr, .6); }
        else if (kind === 'crack') { const cm = new THREE.MeshBasicMaterial({ color: 0xe0601c }); let px = ox - .2, pz = oz + (r(130) - .5) * .2;
          for (let i = 0; i < 4; i++) { const nx = px + .1 + r(140 + i) * .08, nz = pz + (r(150 + i) - .5) * .16, len = Math.hypot(nx - px, nz - pz), m = new THREE.Mesh(new THREE.PlaneGeometry(len, .032), cm);
            m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(nz - pz, nx - px); m.position.set((px + nx) / 2, .012, (pz + nz) / 2); o.add(m); px = nx; pz = nz; } }
        else if (kind === 'reed') for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.008, .012, .22 + r(70 + i) * .12, 3), reedM); m.position.set(ox + (r(80 + i) - .5) * .2, .12, oz + (r(90 + i) - .5) * .2); m.rotation.z = (r(95 + i) - .5) * .4; o.add(m); }
        else if (kind === 'bones') { for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .14, 4), boneM); m.rotation.set(Math.PI / 2, r(100 + i) * 3, 0); m.position.set(ox + (r(110 + i) - .5) * .2, .015, oz + (r(120 + i) - .5) * .2); o.add(m); }
          const sk = new THREE.Mesh(new THREE.IcosahedronGeometry(.045, 1), boneM); sk.position.set(ox, .04, oz); o.add(sk); }
        o.traverse((m) => { if (m.isMesh) m.castShadow = false; }); stand(o, c); o.traverse((m) => { if (m.isMesh) m.castShadow = false; }); }
      if (look.lava) for (const c of wet.filter((_, k) => k % Math.ceil(wet.length / 5) === 0)) {   // (a glowing seep on a square to stand on read as lava: the pools themselves light the rock)
        const l = new THREE.PointLight(0xff7a30, 3.2, 3.6, 1.5); l.position.set(hcx(c), hcy(c), .5); g.add(l); } }
    // ---------- the place round the board: its ground carried on past the edge and darkening away, with what stands
    // there (a wood's edge, the room's walls, the street's houses), so the board is a patch of a place, not a slab in the dark
    { const A = hull ? 1.6 : afloat ? .5 : 5, X0 = -W / 2 - A, X1 = W / 2 + A, Y0 = -H / 2 - A, Y1 = H / 2 + A;
      const ap = new THREE.PlaneGeometry(X1 - X0, Y1 - Y0, (W + 2 * A) * 2, (H + 2 * A) * 2); ap.translate(0, 0, 0);
      const p = ap.attributes.position, uv = ap.attributes.uv, col = new Float32Array(p.count * 3);
      for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k); uv.setXY(k, (x + UO[0]) / (look.span || 4), (y + UO[1]) / (look.span || 4));
        const d = Math.max(Math.abs(x) - W / 2, Math.abs(y) - H / 2, 0), f = Math.max(0, 1 - d / A), v = (b.open ? .55 + .4 * f : .1 + (look.indoor || D ? .8 : .64) * Math.pow(f, 1.3)) * ((look.indoor || D) && !D?.cave && b.environment !== 'cave' && (Math.abs(x) > W / 2 + 1 || y > H / 2 + 1) ? .3 : 1); col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = v;   // a step darker right off the board, so its edge reads; inside, past the walls the floor falls to dark, so a room ends at its walls
        if (d === 0 && (Math.abs(x) < W / 2 - .01 && Math.abs(y) < H / 2 - .01)) p.setZ(k, BASE); }   // under the board it sinks away, out of the pools' way
      ap.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const am = mat(look.ground(), { color: tint, vertexColors: true }), apron = new THREE.Mesh(ap, am); apron.receiveShadow = true; g.add(apron);
      const out = (x, y) => ({ x, y, height: 0, terrain: 'plains' });
      // the rock round the board is darker than a rock on it, so scenery never reads as a square's mountain
      const ringRockM = rockM.clone(); ringRockM.color = rockM.color.clone().multiplyScalar(.68);   // a spot off the board, on the apron
      // off the board, things stand a little off their square's middle (along the ring and outward, never in), so they
      // never line up in rows; a town's houses keep to it, so a terrace stays one
      const ring = (fn, step = 1, sides = true, jit = !town) => { const j = (x, y, k) => jit ? hash(x, y, 40 + k) : .5;
        for (let x = -2; x < W + 2; x += step) for (const y of [-1, -2]) { const c = out(x + (j(x, y, 1) - .5) * .8, y - (jit ? j(x, y, 2) * .3 : 0)); c.ix = x; c.iy = y; fn(c, x * 7 + y); }
        if (sides) for (let y = 0; y < H; y += step) for (const x of [-1, -2, W, W + 1]) { const c = out(x + (jit ? (x < 0 ? -1 : 1) * j(x, y, 3) * .3 : 0), y + (j(x, y, 4) - .5) * .8); c.ix = x; c.iy = y; fn(c, x * 13 + y * 3); } };
      const indoor = !!D || look.indoor;
      if (hull) { /* nothing stands off the plating */ }
      else if (afloat) {
        const seaM = new THREE.MeshStandardMaterial({ color: 0x1f5f86, roughness: .55, metalness: .1 }), sea = new THREE.Mesh(new THREE.PlaneGeometry(W + 60, H + 60), seaM); sea.position.z = -.9; g.add(sea);
        const railM = mat(look.ground(), { color: 0x8a6238 }), dry = (c) => c && !c.outside && c.terrain !== 'water';
        const beam = (x, y, w, d, z, h) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, d, h), railM); o.position.set(x, y, z + h / 2); o.castShadow = o.receiveShadow = true; g.add(o); };
        // the rail runs round the planks, not before the front row, where it would hide who stands there
        for (const c of b.cells) { if (!dry(c)) continue; const x = hcx(c), y = hcy(c), off = b.open ? .5 : .9;
          const north = C(c.x, c.y - 1); if (!north || (b.open && !dry(north))) { beam(x, y + off, 1.02, .1, .42, .08); beam(x, y + off, 1.02, .05, 0, .3); beam(x - .4, y + off, .09, .09, 0, .44); }
          if (!b.open) for (const s of [-1, 1]) if (!C(c.x + s, c.y)) { beam(x + s * .9, y, .1, 1.02, .42, .08); beam(x + s * .9, y, .05, 1.02, 0, .3); beam(x + s * .9, y, .09, .09, 0, .44); } } }
      else if (town) {
        // Three-cell facades share the cars' scale. Their nearest edge stays outside the board;
        // on-board cover remains in its original cells, with no changes to layout or picking.
        for (let x = -.5; x < W + 1; x += 3.2) { const c = out(x, -2.15); house(c, (q) => hash(c.x, c.y, q)); }
        for (let y = 1.5; y < H; y += 3.2) for (const x of [-2.15, W + 1.15]) { const c = out(x, y); house(c, (q) => hash(c.x, c.y, q), false, x < 0 ? Math.PI / 2 : -Math.PI / 2); }
      }
      else if (D?.cave || b.environment === 'cave') ring((c) => { if (UG && c.iy === -1 && c.ix >= 0 && c.ix < W) return; const o = new THREE.Group(), rr = (() => { let k = 0; return () => hash(c.x, c.y, ++k); })(); lump(.55, ringRockM, o, 0, .5, 0, rr, 2.6 + hash(c.x, c.y, 9)); gemsOn(o, c, .55); stand(o, c); });
      // (an underground hall's back wall leaves room for its fronts, which are walls themselves, with the dark of a room behind them)
      else if (indoor && fronts?.length) { const wh = 2.4, topM2 = topM, put = (w, h, d, x, y, m = wallM) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), u = q.geometry.attributes.uv; for (let k = 0; k < u.count; k++) u.setXY(k, u.getX(k) * Math.max(w, d) / 2, u.getY(k) * h / 2); const o = new THREE.Group(); o.rotation.x = Math.PI / 2; o.position.set(x, y, BASE); q.position.y = h / 2; q.receiveShadow = true; q.castShadow = x < 0; o.add(q);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(w + .02, .08, d + .02), topM2); cap.position.y = h + .04; o.add(cap); g.add(o); };
        let from = -1; for (const [, mid, , w] of [...fronts, [null, W + 1, null, 0]]) { const a = mid - w / 2; if (a - from > .01) put(a - from, wh, 1, (from + a) / 2 - W / 2, H / 2 + .5); from = mid + w / 2; }
        put(W + 2, wh, .1, 0, H / 2 + 1.05); for (const sx of [-1, 1]) put(1, wh * .6, H + 1, sx * (W / 2 + .5), 0); }
      else if (indoor) { const wh = 2.4, back = new THREE.Mesh(new THREE.BoxGeometry(W + 2, wh, 1), wallM); const sideW = (sx) => new THREE.Mesh(new THREE.BoxGeometry(1, wh * .6, H + 1), wallM);
        for (const [m, x, y, h] of [[back, 0, H / 2 + .5, wh], [sideW(-1), -W / 2 - .5, .5 - .5, wh * .6], [sideW(1), W / 2 + .5, 0, wh * .6]]) {
          const uvq = m.geometry.attributes.uv; for (let k = 0; k < uvq.count; k++) uvq.setXY(k, uvq.getX(k) * (W + 2) / (RM ? 1 : 2), uvq.getY(k) * h / (RM ? 1 : 2));
          const w = new THREE.Group(); w.rotation.x = Math.PI / 2; w.position.set(x, y, BASE); m.position.y = h / 2; w.add(m); m.receiveShadow = true; m.castShadow = x < 0;   // (the others' shadows fall outside the room, a black patch on nothing)
          { const cap = new THREE.Mesh(new THREE.BoxGeometry(m.geometry.parameters.width + .02, .08, m.geometry.parameters.depth + .02), topM); cap.position.y = h + .04; w.add(cap); }
          g.add(w); } }
      else if (b.environment === 'water') { // the shore: sand for a step or so past the board, then open water that darkens away
        const line = (off) => { const pts = [], N = 72; for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), q = Math.max(Math.abs(ca) / (W / 2 + 1.35), Math.abs(sa) / (H / 2 + 1.35)), w = off + Math.sin(a * 5 + W) * .16 + Math.sin(a * 11 + H) * .09; pts.push(new THREE.Vector2(ca / q + ca * w, sa / q + sa * w)); } return pts; };
        const ringOf = (outer, inner, z, m) => { const sh = new THREE.Shape(outer); sh.holes.push(new THREE.Path(inner)); const sg = new THREE.ShapeGeometry(sh), sp = sg.attributes.position, suv = sg.attributes.uv, sc = new Float32Array(sp.count * 3);
          for (let k = 0; k < sp.count; k++) { const x = sp.getX(k), y = sp.getY(k), far = Math.max(Math.abs(x) - W / 2, Math.abs(y) - H / 2); suv.setXY(k, x / 2, y / 2); sc[k * 3] = sc[k * 3 + 1] = sc[k * 3 + 2] = far > 4 ? .12 : 1; }
          sg.setAttribute('color', new THREE.BufferAttribute(sc, 3)); const me = new THREE.Mesh(sg, m); me.position.z = z; me.receiveShadow = true; g.add(me); return me; };
        const rect = [new THREE.Vector2(X0, Y0), new THREE.Vector2(X1, Y0), new THREE.Vector2(X1, Y1), new THREE.Vector2(X0, Y1)];
        ringOf(rect, line(0), .012, new THREE.MeshStandardMaterial({ map: tex('m/water'), color: new THREE.Color(look.water).multiplyScalar(1.6), roughness: .95, vertexColors: true }));
        ringOf(line(.45), line(0), .016, new THREE.MeshBasicMaterial({ color: 0x8ad0d0, transparent: true, opacity: .22, depthWrite: false }));
        ringOf(line(.09), line(-.02), .02, new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: .6, depthWrite: false }));
        ring((c) => { if (hash(c.x, c.y, 3) < .2 && (c.iy === -2 || c.ix === -2 || c.ix === W + 1)) { const o = new THREE.Group(), rr = (() => { let k = 0; return () => hash(c.x, c.y, ++k); })(); lump(.28, ringRockM, o, 0, .12, 0, rr, .8); stand(o, c); } }); }
      else if (b.environment === 'mountains' || b.environment === 'volcanic') ring((c) => { const h = hash(c.x, c.y, 3); if (h < .6) { const o = new THREE.Group(), rr = (() => { let k = 0; return () => hash(c.x, c.y, ++k); })();
          const far = c.iy === -2 || c.ix === -2 || c.ix === W + 1; lump(far ? .6 : .26, ringRockM, o, 0, far ? .5 : .15, 0, rr, far ? 2.2 + h * 1.6 : .6 + h * .4); stand(o, c); }
        else if (h < .75 && b.environment === 'mountains' && (c.iy === -2 || c.ix === -2 || c.ix === W + 1)) { const t = build('tree', Math.floor(hash(c.x, c.y, 4) * 9)); if (t) stand(t, c, .7 + hash(c.x, c.y, 6) * .4); } });
      else if (wreckedCity && concreteM) ring((c) => {   // the fallen city round the board: broken concrete blocks, wrecked cars, a tree grown up through the street
        const h = hash(c.x, c.y, 3), edge = c.iy === -1 || c.ix === -1 || c.ix === W, rr = (k) => hash(c.x, c.y, 40 + k);
        if (edge) { if (h < .45) { const tf = build('tufts', 10, .8, .8, Math.floor(h * 99)); if (tf) stand(tf, c); } return; }
        if (h < .4) { const hh = .5 + hash(c.x, c.y, 9) * 1.8, o = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(.9, hh, .8), concreteM[Math.floor(hash(c.x, c.y, 10) * 3)]);
          m.position.y = hh / 2; m.castShadow = m.receiveShadow = true; o.add(m);
          const winM = SM(0x14161a, { roughness: 1 }); for (let y = .18; y < hh - .1; y += .26) for (let k = 0; k < 4; k++) if (hash(c.x, c.y, 60 + k + y * 40) > .12) { const w = new THREE.Mesh(new THREE.BoxGeometry(.13, .12, .02), winM); w.position.set(-.3 + k * .2, y, .41); o.add(w); }   // rows of dark empty windows, storey by storey
          stand(o, c); return; }
        if (h < .6) { const o = new THREE.Group(), made = STREET.scrap.heavy[0](o, rr), p = made && made !== o && made.isObject3D ? made : o; p.rotation.y = hash(c.x, c.y, 11) * Math.PI; stand(p, c, .9); return; }
        if (h < .75) { const t = build('tree', Math.floor(hash(c.x, c.y, 4) * 9)); if (t) stand(t, c, .6 + hash(c.x, c.y, 6) * .4); return; }
        const tf = build('tufts', 10, .9, .9, Math.floor(hash(c.x, c.y, 8) * 99)); if (tf) stand(tf, c); });
      else if (look.growth === 'tree' || look.growth === 'pine') { const tint = look.snow ? 0xf2f4fa : b.environment === 'swamp' ? 0x6a7048 : null;
        ring((c, k) => { const h = hash(c.x, c.y, 3), edge = c.iy === -1 || c.ix === -1 || c.ix === W;
          if (b.environment === 'ruins' && h < .3 && !edge) { const hh = .4 + hash(c.x, c.y, 9) * 1.1, m = new THREE.Mesh(new THREE.BoxGeometry(.9, hh, .35), wallM); m.position.y = hh / 2; const o = new THREE.Group(); o.add(m); o.rotation.y = hash(c.x, c.y, 10) < .5 ? 0 : Math.PI / 2; stand(o, c); return; }
          if (edge) { if (h < .5) { const tf = build('tufts', 10, .8, .8, Math.floor(h * 99)); if (tf) stand(tf, c); } return; }   // a canopy here would hang over the board's edge squares
          if (h < (b.environment === 'plains' ? .3 : .82)) { const t = build('tree', Math.floor(hash(c.x, c.y, 4) * 9)); if (!t) return;
            const tintT = (tt) => { if (tint) tt.traverse((m) => { if (!m.isMesh || !m.material) return; const n = m.material.map?.__name || ''; m.material = m.material.clone();   // snow on the leaves, a swamp's sickly green
              if (look.snow && /leaves|leafcard/.test(n) && !/snow/.test(n)) { const sn = tex((n.startsWith('m/') ? '' : 'm/') + n.replace(/(_autumn|_gold)?$/, '_snow')); m.material.map = sn; }
              else if (!look.snow) { const hsl = {}; m.material.color.getHSL(hsl); if (/leaves|leafcard/.test(n) || (hsl.h > .15 && hsl.h < .45)) m.material.color.lerp(new THREE.Color(tint), .45); } }); }; tintT(t);
            const s2 = .75 + hash(c.x, c.y, 6) * .6; stand(t, c, s2).position.x += (hash(c.x, c.y, 7) - .5) * .6;
            // now and then a second, smaller tree further back, so the treeline has depth and never one file
            if (c.iy === -2 && h < .45) { const t2 = build('tree', Math.floor(hash(c.x, c.y, 14) * 9)); if (t2) { tintT(t2);
              const p2 = stand(t2, { ...c, x: c.x + (hash(c.x, c.y, 15) - .5) * .9, y: c.y - .7 - hash(c.x, c.y, 16) * .6 }, .55 + hash(c.x, c.y, 17) * .4); p2.position.z -= .02; } } }
          else if (h < .95 && b.environment !== 'snow') { const tf = build('tufts', 10, .9, .9, Math.floor(hash(c.x, c.y, 8) * 99)); if (tf) stand(tf, c); } }); }
      else ring((c) => { if (hash(c.x, c.y, 3) < .3) { const o = new THREE.Group(), rr = (() => { let k = 0; return () => hash(c.x, c.y, ++k); })(); lump(.3, rockM, o, 0, .18, 0, rr, .9 + hash(c.x, c.y, 8)); stand(o, c); } });
    }
    // ---------- a landmark or two just past the board's sides (a well, a cart, a campfire), so an open field is a place
    { const LANDMARK = { default: ['well', 'cart', 'hay', 'woodpile'], plains: ['well', 'cart', 'hay', 'woodpile'], forest: ['woodpile', 'cart'], mountains: ['woodpile', 'cart'], swamp: ['cart', 'barrel'],
        desert: ['column', 'bones', 'cart'], snow: ['woodpile', 'brazier'], water: ['cart', 'barrel', 'crate_sacks'], wasteland: ['cart', 'rubble', 'barrel'], range: ['cart', 'bones', 'woodpile'], ruins: ['statue', 'column'] }[town || D ? '' : b.environment];
      if (LANDMARK) for (const [x, k] of [[-.75, 1], [W - .25, 2]]) { const y = Math.min(H - 1, Math.floor(hash(k, W, 77) * Math.max(1, H - 2)) + 1), name = LANDMARK[Math.floor(hash(k, H, 78) * LANDMARK.length)];
        const o = build(name, Math.floor(hash(x, y, 79) * 9)); if (!o) continue; dress(o); o.rotation.y = hash(x, y, 80) * 6.28; const p = stand(o, { x, y, height: 0, terrain: 'plains' }, .85); fireLight(p, o); } }
    // (the shields kept under the bloom's threshold, or a heavy one glowed like a lamp)
    // ---------- cover marks: a small shield in the far corner of each covering square (in the near one a wall in front had them on its top), half filled for light
    // cover and whole for heavy (user, 2026-12-20: a pair of dots read as a creature's eyes), drawn
    // over everything so a prop of any kind reads as the cover it is
    if (!b.open) { const pipM = new THREE.MeshBasicMaterial({ color: 0xd2ccbe, transparent: true, opacity: .97, depthTest: false }), rimM = new THREE.MeshBasicMaterial({ color: 0x14100c, transparent: true, opacity: .7, depthTest: false });
      const halfM = new THREE.MeshBasicMaterial({ color: 0x14100c, transparent: true, opacity: .92, depthTest: false }), halves = [];
      // a heater shield: a flat top, straight sides, curving to a point; `side` -1 or 1 keeps only that half
      const shield = (k, side = 0) => { const sh = new THREE.Shape(), L = side > 0 ? 0 : -.62 * k, R = side < 0 ? 0 : .62 * k;
        sh.moveTo(L, .72 * k); sh.lineTo(R, .72 * k);
        if (side >= 0) { sh.lineTo(R, .08 * k); sh.quadraticCurveTo(R, -.45 * k, 0, -.8 * k); } else sh.lineTo(0, -.8 * k);
        if (side <= 0) { sh.quadraticCurveTo(-.62 * k, -.45 * k, -.62 * k, .08 * k); sh.lineTo(L, .72 * k); } else sh.lineTo(0, .72 * k);
        return new THREE.ShapeGeometry(sh, 6); };
      const markRim = shield(.23), markFull = shield(.185), markHollow = shield(.11);
      const pipG = new THREE.CircleGeometry(.066, 4), plate = (w, h, q) => { const sh = new THREE.Shape(); sh.moveTo(-w + q, -h); sh.lineTo(w - q, -h); sh.quadraticCurveTo(w, -h, w, -h + q); sh.lineTo(w, h - q); sh.quadraticCurveTo(w, h, w - q, h); sh.lineTo(-w + q, h); sh.quadraticCurveTo(-w, h, -w, h - q); sh.lineTo(-w, -h + q); sh.quadraticCurveTo(-w, -h, -w + q, -h); return new THREE.ShapeGeometry(sh, 4); };
      const plates = [null, plate(.1, .1, .05), plate(.18, .1, .05)], pips = [], rims = [], ghosts = [];
      for (const c of b.cells) { if (c.outside || c.solid) continue; const n = c.terrain === 'forest' ? 1 : c.terrain === 'ruin' ? 2 : 0; if (!n) continue;
        const px = hcx(c) - .33, y = hcy(c) + .3, z = top(c) + .03; rims.push(markRim.clone().translate(px, y, z));
        pips.push(markFull.clone().translate(px, y + .006, z + .001)); if (n === 1) halves.push(markHollow.clone().translate(px, y + .02, z + .002));   // light: an outline only (half-filled was a white blob at board size)
        const f = C(c.x, c.y + 1), fm = f && offMap(f); if (fm && (town ? f.solid : isWall(f)) && top(f) >= top(c)) for (const [dx, dy, w, h] of [[0, .48, .98, .025], [0, -.48, .98, .025], [.48, 0, .025, .98], [-.48, 0, .025, .98]]) ghosts.push(new THREE.PlaneGeometry(w, h).translate(hcx(c) + dx, hcy(c) + dy, z)); }
      if (ghosts.length) { const gm = new THREE.Mesh(mergeGeometries(ghosts), new THREE.MeshBasicMaterial({ color: 0xf4ecd8, transparent: true, opacity: .38, depthTest: false })); gm.renderOrder = 4; g.add(gm); }   // a covering square a wall stands in front of: its outline shows through
      if (pips.length) { const rm = new THREE.Mesh(mergeGeometries(rims), rimM), pm = new THREE.Mesh(mergeGeometries(pips), pipM); rm.renderOrder = 5; pm.renderOrder = 6; g.add(rm); g.add(pm);
        if (halves.length) { const hm = new THREE.Mesh(mergeGeometries(halves), halfM); hm.renderOrder = 7; g.add(hm); } } }
    // ---------- a mansion's rug down the middle of the floor, so a hall is a room and not a plank field
    if (RM?.rug) { for (const [w2, h2, z, color] of [[W * .5 + .16, H * .4 + .16, .006, RM.edge], [W * .5, H * .4, .008, new THREE.Color(RM.rug).lerp(new THREE.Color(0x6a625a), .45).getHex()]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w2, h2), new THREE.MeshStandardMaterial({ color, roughness: 1, depthWrite: false })); m.position.z = z; m.renderOrder = z * 100; m.receiveShadow = true; g.add(m); } }
    if (b.environment === 'mansion' && !D && !RM) { const rt = tex('m/cloth_red'), rg = new THREE.PlaneGeometry(W * .5, H * .4), ruv = rg.attributes.uv; for (let k = 0; k < ruv.count; k++) ruv.setXY(k, ruv.getX(k) * Math.max(1, W * .4), ruv.getY(k) * Math.max(1, H * .3));   // repeats by its UVs: a clone of a texture still loading warns
      const rug = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: rt, color: 0x9a8078, roughness: 1, depthWrite: false })); rug.position.set(0, 0, .008); rug.renderOrder = .8;   // no depth written: the square grid still shows on it
      rug.receiveShadow = true; g.add(rug);
      const border = new THREE.Mesh(new THREE.PlaneGeometry(W * .5 + .16, H * .4 + .16), new THREE.MeshStandardMaterial({ color: 0xb08a40, roughness: .9, depthWrite: false })); border.position.set(0, 0, .006); border.renderOrder = .6; g.add(border); }
    // ---------- a cave's camp: a fire in a ring of stones just off the board at each side (on a square it read as something in the way), the warm light against the cave's cold
    if ((D?.cave && !UG && !D.lava) || (!D && b.environment === 'cave') || (HOUR === 'night' && !town)) {
      for (const [x, k] of b.open ? [[Math.round(W * .2), 1], [Math.round(W * .8), 2]] : [[-.95, 1], [W - .05, 2]]) { const c = { x, y: b.open && HOUR ? Math.round(H * .36) : 1 + Math.floor(hash(k, H, 700) * Math.max(1, H - 3)), height: 0, terrain: 'plains' }; const o = new THREE.Group();
        for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, st = new THREE.Mesh(new THREE.DodecahedronGeometry(.05, 0), rockM); st.position.set(Math.cos(a) * .17, .03, Math.sin(a) * .17); o.add(st); }
        for (let i = 0; i < 3; i++) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .24, 5), SM(0x5a3a22)); lg.rotation.set(Math.PI / 2, 0, i * 1.05); lg.position.y = .04; o.add(lg); }
        flame(o, 0, .2, 0, 1.6); stand(o, c); const fl = new THREE.PointLight(0xff9040, 4, 4.5, 1.4); fl.position.set(hcx(c), hcy(c), top(c) + .6); fl.userData.base = 4; g.add(fl); lamps.push(fl); } }
    // ---------- a sewer's gutter: a channel of sludge along the back of the board under the wall, with a walk beside it
    if (b.place?.dungeonSet === 'dungeon_sewer' && !UG) { const sl = new THREE.Mesh(new THREE.PlaneGeometry(W, .42), new THREE.MeshStandardMaterial({ map: tex('m/water'), color: 0x6a8a58, emissive: 0x2a3a18, emissiveIntensity: .7, roughness: .15, metalness: .2 }));
      sl.position.set(0, H / 2 - .23, .012); g.add(sl); built.water ??= sl;
      for (const y of [H / 2 - .46]) { const lip = new THREE.Mesh(new THREE.BoxGeometry(W, .04, .04), new THREE.MeshStandardMaterial({ color: 0x5a5650, roughness: .9 })); lip.position.set(0, y, .02); g.add(lip); } }
    // ---------- the back wall of a room dressed: torches with their light, banners or windows, a station's lit ports
    if (RM) { const lampM = SM(0x000000, { emissive: RM.lamp, emissiveIntensity: 1.3 }), frameM = RK.mat.dark(), paneM = RK.mat.glass?.() || SM(0xbcd8ec, { roughness: .2, emissive: 0xa8c8e0, emissiveIntensity: .5 });
      for (let x = 1; x < W - 1; x += 3) { const o = new THREE.Group(), at = { x, y: -0.5, height: BASE / BOARD3D_LIFT, terrain: 'plains' };
        if (kitName === 'eastern') { box(o, .03, .03, .2, frameM, 0, 1.62, .1); const l = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), lampM); l.scale.y = 1.25; l.position.set(0, 1.42, .2); o.add(l); }
        else if (kitName === 'scrap') { box(o, .015, .25, .015, frameM, 0, 1.6, .14); const l = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), lampM); l.position.set(0, 1.45, .14); o.add(l); }
        else box(o, RM.bare ? 1 : .5, .06, .08, lampM, 0, 1.62, .05);
        if (!RM.bare && x + 1.5 < W - .5) { box(o, .8, .85, .03, frameM, 1.5, 1.35, .015); box(o, .7, .75, .02, paneM, 1.5, 1.35, .03); box(o, .03, .75, .03, frameM, 1.5, 1.35, .035); }
        const p = stand(o, at); lampOf(p, [0, 1.45, .7, .7, 3.4, RM.lamp]); } }
    else if (UG) { // an underground place: its own fronts along the back wall, each with its light
      for (const [, x, o] of fronts) { const p = stand(o, { x: x - .5, y: -1, height: 0, terrain: 'plains' }), l = o.userData.lights?.[0]; if (l && lamps.length < 6) lampOf(p, [l[0], l[1], l[2], l[3] * .5, l[4], l[5]]); } }
    else if (!town && !hull && (D ? !D.cave : look.indoor && b.environment !== 'cave')) { const kind = D ? (D.station ? 'station' : 'stone') : b.environment === 'mansion' ? 'mansion' : b.environment === 'spaceship' ? 'station' : 'stone';
      const set = b.place?.dungeonSet, cloth = set === 'dungeon_sewer' || set === 'dungeon_crypt' ? null : set === 'dungeon_temple' ? 0xd8b060 : 0xffffff;
      const bannerM = new THREE.MeshStandardMaterial({ map: tex('m/cloth_red'), side: THREE.DoubleSide, roughness: .9 }), winM = new THREE.MeshStandardMaterial({ map: tex('m/window_glow'), emissive: 0xffd8a0, emissiveMap: tex('m/window_glow'), emissiveIntensity: .7 });
      const portM = new THREE.MeshStandardMaterial({ map: owTex('space/win_a'), emissiveMap: owTex('space/win_a_e'), emissive: 0xc8ecff, emissiveIntensity: 1 }), ironM = new THREE.MeshStandardMaterial({ color: 0x2a2a2e, roughness: .6, metalness: .4 });
      for (let x = 1; x < W - 1; x += 3) { const o = new THREE.Group(), at = { x, y: -0.5, height: BASE / BOARD3D_LIFT, terrain: 'plains' };
        if (D?.house) {   // a planned building: its own lamps, and what hangs on its walls between them
          const h = D.house, fx = D.fixture, q = new THREE.Group(); q.scale.setScalar(.78); q.position.z = .02; o.add(q);
          if (!fx) { const br = new THREE.Mesh(new THREE.BoxGeometry(.06, .18, .12), ironM); br.position.set(0, 1.35, .06); o.add(br); flame(o, 0, 1.5, .12, .7); }
          else if (fx === 'bulb' || fx === 'lantern') wallFixture(q, fx, D.lamp); else houseLamp(q, fx, D.lamp);
          if (x + 1.5 < W - .5) { const it = new THREE.Group(); it.scale.setScalar(.78); it.position.set(1.5, .12, .02); o.add(it); let k = 0; houseWallItem(it, h, hash(x, 3, 5), () => hash(x, ++k, 8)); }
          lampOf(stand(o, at), [0, 1.4, .4, 1.4, 3.6, fx ? D.lamp : 0xff9a48]); continue; }
        if (kind === 'station') { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .45), portM); w.position.set(0, 1.45, .03); o.add(w); stand(o, at); continue; }
        // each place its own wall light: a brass candle sconce in a house, an iron torch in a castle or a dungeon,
        // candles on a ledge in a crypt, a caged lamp over a sewer's gutter, a bronze brazier bowl in a temple
        let lightAt = [0, 1.5, .35, 1.5, 3.6, 0xff9a48];
        if (kind === 'mansion') { const bm = SM(0xb08a40, { metalness: .6, roughness: .35 }); box(o, .14, .22, .02, bm, 0, 1.3, .01); box(o, .03, .03, .14, bm, 0, 1.25, .08); cyl(o, .025, .1, SM(0xf4ecd8), 0, 1.31, .15); flame(o, 0, 1.4, .15, .35); lightAt = [0, 1.4, .35, 1.1, 3, 0xffb060]; }
        else if (set === 'dungeon_crypt') { box(o, .5, .04, .12, SM(0x6a6670), 0, .9, .06); for (const [dx, hh] of [[-.15, .14], [0, .2], [.13, .1]]) { cyl(o, .025, hh, SM(0xe8e0c8), dx, .92 + hh / 2, .07); flame(o, dx, .95 + hh, .07, .25); } lightAt = [0, 1.1, .3, 1.2, 3, 0xffc070]; }
        else if (set === 'dungeon_sewer') { const cage = SM(0x3a3a34, { metalness: .5, roughness: .6 }); box(o, .03, .2, .12, cage, 0, 1.3, .06); cyl(o, .07, .14, SM(0x000000, { emissive: 0xc8e070, emissiveIntensity: 1.2 }), 0, 1.15, .14, 6); lightAt = [0, 1.15, .35, 1.2, 3.2, 0xb8d870]; }
        else if (set === 'dungeon_temple') { const bz = SM(0xb08a40, { metalness: .6, roughness: .35 }); for (const a of [0, 2.1, 4.2]) { const leg = box(o, .03, .62, .03, bz, Math.sin(a) * .1, .31, .3 + Math.cos(a) * .1); leg.rotation.z = Math.sin(a) * .15; }
          const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.2, .1, .12, 12), bz); bowl.position.set(0, .66, .3); o.add(bowl); flame(o, 0, .82, .3, .9); lightAt = [0, .9, .55, 2.2, 4.2, 0xffb050]; }
        else { const br = new THREE.Mesh(new THREE.BoxGeometry(.06, .18, .12), ironM); br.position.set(0, 1.35, .06); o.add(br); flame(o, 0, 1.5, .12, .7); }
        const side = new THREE.Mesh(new THREE.PlaneGeometry(kind === 'mansion' ? .55 : .4, kind === 'mansion' ? .75 : 1.05), kind === 'mansion' ? winM : bannerM); side.position.set(1.5, kind === 'mansion' ? 1.4 : 1.35, .03); if (x + 1.5 < W - .5 && (kind === 'mansion' || cloth)) { if (cloth !== 0xffffff && kind !== 'mansion') side.material = SM(0xe8dcc0, { side: THREE.DoubleSide, roughness: .9 }); o.add(side);
          if (kind !== 'mansion') { const em = new THREE.Mesh(new THREE.CircleGeometry(.1, 12), SM(0xd8b050, { metalness: .5, roughness: .4 })); em.position.set(1.5, 1.45, .04); o.add(em); } }
        const p = stand(o, at); lampOf(p, lightAt); } }
    // ---------- a town street's lamps along the back of the board, in its setting's light (sodium, neon, hab white, paper lanterns)
    if (town && !townKit && (HOUR === 'night' || HOUR === 'dusk')) for (let x = 1; x < W - 1; x += 4) { const o = build('brazier'); if (!o) break; const p = stand(o, { x, y: -0.5, height: 0, terrain: 'plains' }, .8); lampOf(p, [0, .9, .2, 2, 4, 0xff9a48]); }
    if (townKit) { const LC = { modern: [0xffc070], cyber: [0xff40c0, 0x40e0ff, 0xb060ff], space: [0xc8ecff], scrap: [0xffa850], eastern: [0xff6040] }[townKit], postM = SM(0x2a2c30, { metalness: .4, roughness: .5 });
      for (let x = 1, i = 0; x < W - 1; x += 4, i++) { const o = new THREE.Group(), col = LC[i % LC.length], at = { x, y: -0.5, height: 0, terrain: 'plains' };
        if (townKit === 'eastern') { cyl(o, .025, 1.1, SM(0x5a3a28), 0, .55); const l = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), SM(0x000000, { emissive: col, emissiveIntensity: 1.6 })); l.scale.y = 1.3; l.position.set(0, 1.0, .08); o.add(l); }
        else if (townKit === 'scrap') { cyl(o, .16, .36, SM(0x7a4a28, { roughness: 1 }), 0, .18); flame(o, 0, .42, 0, .6); }
        else { cyl(o, .025, 1.25, postM, 0, .625); box(o, .05, .03, .3, postM, 0, 1.24, .13); box(o, .14, .04, .1, SM(0x000000, { emissive: col, emissiveIntensity: townKit === 'space' ? 1.1 : 2 }), 0, 1.21, .26); }   /* hab white is near white already: at 2 it clipped */
        const p = stand(o, at); lampOf(p, [0, townKit === 'scrap' ? .5 : 1.15, .35, townKit === 'cyber' ? 2.4 : townKit === 'space' ? 1.2 : 1.8, 4.2, col]); } }
    // ---------- cloud shadows drifting over an outdoor board
    built.clouds = null;
    if (!town && !D && !look.indoor && !opts.low) { const ct = owTex('space/clouds_l');
      const cm = new THREE.Mesh(new THREE.PlaneGeometry(W + 10, H + 10), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: ct, transparent: true, opacity: .16, depthWrite: false }));
      cm.position.z = 2.6; cm.renderOrder = 5; g.add(cm); built.clouds = cm.material; }
    built.lamps = lamps;
    // the mood: what the board fades into, the grade, what drifts in the air over it
    const moodKey = town ? 'city' : D ? (D.cave ? 'cave' : D.station ? 'spaceship' : 'dungeon') : b.environment;
    tilts.forEach((t) => { t.uniforms.amount.value = b.open ? 0 : 1.5; });   // (scenery is sharp to its edges: figures and cards stand all over it)
    const mood = afloat ? { ...MOOD.default, bg: 0x17455f, air: null } : hull ? { bg: 0x020308, lo: [.84, .92, 1.14], hi: [1.02, 1.02, 1.04], air: null } : MOOD[townKit === 'cyber' ? 'cyber' : haunt ? 'haunted' : moodKey] || MOOD.default; scene.background = new THREE.Color(mood.bg);
    if (grade) { grade.uniforms.lo.value.set(...mood.lo); grade.uniforms.hi.value.set(...mood.hi); }
    { const wt = !D && !look.indoor && b.weather?.exposure !== 'sheltered' ? b.weather?.type : null;
      const kind = D?.lava ? 'embers' : D?.cave && D.liquidGlow ? 'motes' : wt === 'snow' || wt === 'blizzard' ? 'snow' : wt === 'sandstorm' ? 'dust' : wintry ? (frozen ? 'snow' : MOOD.default.air) : mood.air, A2 = AIR[kind], n = !A2 || opts.low || (b.open && ['snow', 'blizzard', 'sandstorm'].includes(wt)) ? 0 : Math.round(A2.n * (wt === 'blizzard' || wt === 'sandstorm' ? 3 : wt === 'snow' ? 2 : 1)), flakes = wt === 'snow' || wt === 'blizzard';
      if (n) { const pos = new Float32Array(n * 3), ph = new Float32Array(n), hx = W / 2 + 3, hy = H / 2 + 3, topZ = 3.5;
        for (let k = 0; k < n; k++) { pos[k * 3] = (Math.random() * 2 - 1) * hx; pos[k * 3 + 1] = (Math.random() * 2 - 1) * hy; pos[k * 3 + 2] = Math.random() * topZ; ph[k] = Math.random() * 6.3; }
        const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        air = new THREE.Points(pg, new THREE.PointsMaterial({ color: A2.c, map: halo(), size: A2.s * (flakes ? 100 : 60) * renderer.getPixelRatio() * Math.min(1, Math.max(.4, (renderer.domElement.clientWidth || 1000) / 1000)), transparent: true, opacity: A2.o, depthWrite: false, blending: flakes ? THREE.NormalBlending : THREE.AdditiveBlending, sizeAttenuation: false }));
        air.userData = { v: A2.v, ph, hx, top: topZ }; g.add(air); } else air = null; }
    if (hull) { const n = 420, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), S = Math.max(W, H) * 1.6;
      for (let k = 0; k < n; k++) { const c = [1, .8, .6, .45][k % 4]; pos.set([(Math.random() - .5) * S * 2, (Math.random() - .5) * S * 2, -3 - Math.random() * 3], k * 3); col.set([c, c, Math.min(1, c * 1.15)], k * 3); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 2 * renderer.getPixelRatio(), vertexColors: true, sizeAttenuation: false, fog: false }))); }
    // light: daylight outdoors, a dim cool cellar light indoors
    hemi.intensity = look.dark ? 1.7 : look.indoor ? 1.6 : 1.35; sun.intensity = look.dark ? 2.2 : 3.1; sun.color.set(look.dark ? 0xb8c4ff : 0xffe6c4);
    hemi.color.set(0xd0dcff); hemi.groundColor.set(0x4a3a2c);
    if (townKit === 'cyber') hemi.intensity *= 1.35;
    if (!D && !RM && b.environment === 'dungeon') { sun.color.set(0xe8dccc); hemi.color.set(0xd8d8e0); hemi.intensity *= 1.12; }   // its stone is warm grey: a cold key and fill together turned it lavender
    if (hull) { sun.intensity = 4.2; sun.color.set(0xffffff); hemi.intensity = .8; }   // one hard sun, and little else
    if (look.snow) { hemi.intensity = 1.15; sun.intensity = 2.0; }
    if (derelict) { sun.intensity *= .45; sun.color.set(0xff6a50); hemi.intensity *= .5; hemi.color.set(0xc89a94); }   // the power gone: emergency lighting only
    if (haunt) { sun.intensity *= .82; sun.color.set(0xd4d6cc); hemi.color.set(0xb8c2c4); }   // a grey dusk   // snow is white enough: full light blows it out under the bloom
    if (bloom) bloom.threshold = pale ? 1.1 : look.snow || D?.station ? .95 : .86;   // a pale set's floor never blooms
    if (D) { hemi.color.set(D.amb[0]); hemi.groundColor.set(D.amb[1]); hemi.intensity = Math.max(2.6, D.amb[2] * 2.9); sun.color.set(new THREE.Color(D.lamp).lerp(new THREE.Color(0xffd8a8), .55)); sun.intensity = 3;
      hemi.color.lerp(new THREE.Color(0xb8bcc8), .35);   // a set's ambient leans to its hue, but not all the way: the key and fill carry the colour
      // a white set (a lab) is lit less, or its pale props and floor blow out to white under the bloom
      if (b.place?.dungeonSet === 'dungeon_sewer' || b.place?.dungeonSet === 'dungeon_crypt') { hemi.intensity *= b.place.dungeonSet === 'dungeon_sewer' ? 1.9 : 1.35; }
      if (b.place?.dungeonSet === 'cave_crystal') { hemi.intensity *= 1.5; sun.intensity *= 1.25; }
      if (UG && !D.cave && D.under.light === 'electric') hemi.intensity *= 1.35;   // concrete under electric light
      if (D.cave) { hemi.intensity *= D.lava ? 1.5 : 1.25; sun.intensity *= 1.2; }   // a cave's rock is dark: lift it so the ground reads
      if (pale) { hemi.intensity *= ice ? .72 : .6; sun.intensity *= ice ? .72 : .6; lamps.forEach((l) => { l.intensity *= ice ? .12 : .45; l.userData.base = l.intensity; }); }
      // the set's own lamp light pooled over the middle of the board, and a glow off each run of lava or glowing water
      const key = new THREE.PointLight(D.lamp, (pale ? .3 : D.station ? 1.6 : 2.4) * Math.max(W, H) / 8, Math.max(W, H) * 1.4, 1.2); key.position.set(-W * .1, -H * .15, 5);   // high and soft: low and strong (once it lit at all) it blew out tall columns g.add(key);
      if (D.liquidGlow) { const pools = wet.filter((c, i) => i % 4 === 0).slice(0, 4); for (const c of pools) { const l = new THREE.PointLight(D.liquid, pale ? .8 : 2.2, 3.6, 1.6); l.position.set(hcx(c), hcy(c), 1.4);   // high enough not to pinpoint on the glassy liquid
 g.add(l); } } }
    if (townKit === 'space') { sun.intensity *= .8; hemi.intensity *= .8; }
    if (!D && (b.environment === 'forest' || b.environment === 'swamp')) { sun.intensity *= 1.2; hemi.intensity *= 1.15; sun.color.set(0xffdcae); }   // under the trees the key light still lands warm
    if (townKit === 'cyber') { hemi.color.set(0xc4bce0); hemi.groundColor.set(0x4a3a60); hemi.intensity = 4; sun.color.set(0xd8d0ff); sun.intensity = 3.2; }   // night, but the street must still read
    // ---------- the hour, out of doors: a low warm sun at dawn and dusk, moonlight at night (dimmer and blue, but every
    // square still readable), with the lamps and fires doing more of the work. A neon street is always night.
    lifts = !b.open; if (lifts) LIFT.value = HOUR === 'night' ? .4 : HOUR === 'dusk' || HOUR === 'dawn' || (!look.indoor && ['rain', 'heavy_rain', 'storm', 'fog'].includes(b.weather?.type)) ? .2 : 0;   // (behind a fight without a grid, stage.js sets it)
    if (HOUR === 'night') { const under = b.environment === 'forest' || b.environment === 'swamp' ? 1.7 : 1; sun.color.set(0xb0c0f4); sun.intensity *= (look.snow ? .5 : .55) * under; hemi.color.set(0x98a6dc); hemi.groundColor.set(0x2a2e48); hemi.intensity *= (look.snow ? .7 : 1.05) * under;
      lamps.forEach((l) => { l.intensity *= 1.7; l.userData.base = l.intensity; }); if (grade) { grade.uniforms.lo.value.set(.88, .95, 1.12); grade.uniforms.hi.value.set(1, 1, 1.03); } }
    else if (HOUR === 'dusk' || HOUR === 'dawn') { sun.color.set(HOUR === 'dusk' ? 0xffc294 : 0xffd4b4); sun.intensity *= .9; hemi.color.set(HOUR === 'dusk' ? 0xb8b0e0 : 0xc8c8ec); hemi.intensity *= .95; if (grade) grade.uniforms.hi.value.set(1.09, .99, .9); }
    // ---------- the fight's weather, out of doors: a duller sun, rain or snow falling, haze, a storm's flashes
    rain = null; splash = null; bolt = null; storm = false; space = SPACE_WEATHER[b.weather?.type] ?? null; jolt = dip = 0; if (grade) { grade.uniforms.haze.value = 0; }
    const WX = b.weather, outside = !D && !look.indoor;
    // (b.open: a picture drawn once behind a fight. What falls there is FightWeather's, or it would hang still in the air.)
    if (WX && outside) { const t = WX.type, open = WX.exposure !== 'sheltered', windK = { calm: 0, breezy: .3, windy: .8, gale: 1.6 }[WX.wind] || 0;
      const dim = { cloudy: .75, overcast: .5, rain: .5, heavy_rain: .38, storm: .3, snow: .65, blizzard: .42, fog: .55, hail: .42, sandstorm: .5 }[t];
      if (dim) { sun.intensity *= dim; hemi.color.lerp(new THREE.Color(0xb8bcc4), .5); if (built.clouds) g.children.forEach((m) => { if (m.material?.alphaMap === built.clouds) m.material.opacity = .16 + (1 - dim) * .3; }); }
      const haze = Math.max({ fog: .62, sandstorm: .45, blizzard: .4, heavy_rain: .2, storm: .22, rain: .08 }[t] || 0, WX.visibility === 'poor' ? .4 : WX.visibility === 'reduced' ? .2 : 0) * (b.open ? 1.5 : 1);   // a painted backdrop has no squares to keep readable
      if (grade) { grade.uniforms.haze.value = Math.min(.75, haze); grade.uniforms.hazeC.value.set(t === 'sandstorm' ? 0xc8a878 : t === 'fog' ? 0xccd2d8 : 0xa8b0b8); if (t === 'heat_wave') grade.uniforms.hi.value.set(1.14, 1, .82); }
      if (t === 'heat_wave') { sun.intensity *= 1.15; sun.color.set(0xffe0b0); }
      storm = t === 'storm';
      // wet ground: rain darkens the board a little (the grade's shadows turn cooler and deeper)
      if (grade && open && ['rain', 'heavy_rain', 'storm'].includes(t)) grade.uniforms.lo.value.multiplyScalar(t === 'rain' ? .94 : .88);
      if (open && !b.open && !opts.low && ['rain', 'heavy_rain', 'storm', 'hail'].includes(t)) { const wk = storm ? Math.max(windK, 1) : windK, n = t === 'rain' ? 700 : t === 'hail' ? 800 : 1400, pos = new Float32Array(n * 6), hx = W / 2 + 3, hy = H / 2 + 3, top = 4, len = t === 'hail' ? .08 : .45;
        for (let k = 0; k < n; k++) { const x = (Math.random() * 2 - 1) * hx, y = (Math.random() * 2 - 1) * hy, z = Math.random() * top; pos.set([x, y, z, x + wk * .16, y, z + len], k * 6); }
        const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: t === 'hail' ? 0xffffff : 0xdce8ff, transparent: true, opacity: t === 'hail' ? .85 : .62, depthWrite: false }));
        rain.userData = { v: t === 'hail' ? 6 : 10, wind: wk, hx, top }; g.add(rain);
        // splashes: little rings flashing up where drops land on the squares
        const sn = t === 'rain' ? 40 : 80, sp = new Float32Array(sn * 3), sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
        splash = new THREE.Points(sg, new THREE.PointsMaterial({ color: t === 'hail' ? 0xffffff : 0xdce8ff, map: halo(), size: .09, transparent: true, opacity: .8, depthWrite: false }));
        splash.userData = { age: new Float32Array(sn).map(() => Math.random() * .25), hx: W / 2, hy: H / 2, cells: b.cells.filter((c) => !c.solid || c.terrain === 'water') }; g.add(splash); }
      if (open && air && ['snow', 'blizzard', 'sandstorm', 'wind'].includes(t)) { const v = air.userData.v; air.userData.v = [v[0] + windK * (t === 'blizzard' ? 1.4 : .8) + (t === 'sandstorm' ? 1.2 : 0), v[1], t === 'snow' || t === 'blizzard' ? -.5 : v[2]];
        if (t !== 'wind') air.material.color.set(t === 'sandstorm' ? 0xe0c090 : 0xffffff); } }
    if (grade && outside && b.environment === 'swamp' && grade.uniforms.haze.value < .12) { grade.uniforms.haze.value = .12; grade.uniforms.hazeC.value.set(0x9aa890); }
    // the haunted condition: colour drained and a grey-green mist over the board
    if (grade) { grade.uniforms.sat.value = haunt ? .45 : derelict ? .6 : 1; if (haunt && grade.uniforms.haze.value < .14) { grade.uniforms.haze.value = .14; grade.uniforms.hazeC.value.set(0x8e9a96); } }
    // the light stays with the world when the view is turned: its direction is turned with the board's cells
    const spin = (x, y) => { for (let k = 0; k < ((((b.src?.turn | 0) % 4) + 4) % 4); k++) [x, y] = [y, -x]; return [x, y]; };
    fill.position.set(...spin(W * .7, -H * .2), Math.max(W, H) * .6); fill.color.set(townKit === 'cyber' ? 0xc060ff : 0x7890e0);
    fill.intensity = (townKit === 'cyber' ? 1.6 : D ? (pale ? .35 : .9) : RM ? .3 : look.indoor ? .7 : .75) * (look.snow ? .6 : 1);
    sun.position.set(...spin(-W * .55, H * .35), Math.max(W, H) * .9); sun.target.position.set(0, 0, 0);
    built.userData.span = Math.max(W, H); fitLights();
  };
  // The board's group is scaled to the square's size in css px, and a light's reach and falloff are taken in world units:
  // so each point light's distance and power, and the sun's shadow box, are set in the scaled units (again on every
  // layout). Left in board units, a lamp's 4-square reach was 4 px and lit nothing, and the shadow box missed the board.
  const fitLights = () => { if (!built || !L) return; const k = L.size || 1;
    built.traverse((o) => { if (!o.isPointLight) return; const u = o.userData; u.d0 ??= o.distance; u.i0 ??= o.intensity; if (u.base !== undefined) u.b0 ??= u.base;
      const f = Math.pow(k, o.decay); o.distance = u.d0 * k; o.intensity = u.i0 * f; if (u.b0 !== undefined) u.base = u.b0 * f; });
    const R = (built.userData.span || 8) * .75 * k; Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .1 * k, far: (built.userData.span || 8) * 4 * k }); sun.shadow.camera.updateProjectionMatrix(); };

  // the camera that sees the room as the CSS perspective does: 1 unit = 1 css px at the screen plane, the room's middle
  // at the origin; the board's group sits at its middle, tipped back by the tilt, scaled by the square's size
  const layout = (l) => { L = l; const { roomW, roomH, perspective: P } = l;
    renderer.setSize(roomW, roomH, false); if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(roomW, roomH); tilts.forEach((t) => { t.uniforms.res.value.set(roomW, roomH); t.uniforms.focus.value = Math.min(.7, Math.max(.3, 1 - l.cy / roomH)); }); }   /* sharp where the board is, not the room's middle */ cam.aspect = roomW / roomH; cam.fov = 2 * Math.atan(roomH / 2 / P) * 180 / Math.PI; cam.near = P / 20; cam.far = P * 6;
    cam.position.set(0, 0, P); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    root.position.set(l.cx - roomW / 2, roomH / 2 - l.cy, 0); root.rotation.set(-l.tilt * Math.PI / 180, 0, 0); root.scale.setScalar(l.size); fitLights(); };
  const own = (m, keys, setup) => { if (m.userData.own) return true; if (!keys.every((k) => m[k]?.image)) return false;
    for (const k of keys) { m[k] = m[k].clone(); setup?.(m[k]); (built.userData.ownTex ||= []).push(m[k]); } m.userData.own = true; m.needsUpdate = true; return true; };
  /* the board seen from another side: its cells turned a quarter clockwise per turn (as the squares' rotateZ turns
     them on screen), so the far side is always built as the back */
  const turned = (b) => { const t = b.hexes ? 0 : (((b.turn | 0) % 4) + 4) % 4; let W = b.width, H = b.height, cells = b.cells;
    for (let k = 0; k < t; k++) { const h = H; cells = cells.map((c) => ({ ...c, x: h - 1 - c.y, y: c.x })); [W, H] = [H, W]; }
    return { ...b, width: W, height: H, cells, src: b }; };
  // light cover somebody stands in is pressed low, so a rat in a hedge is seen over it
  let taken = null;
  const inCover = () => { if (taken || !lastB) return taken; taken = new Set(); const src = lastB.src;
    for (const f of wanted ?? []) { if (f.down || f.hidden) continue; for (let j = 0; j < (f.span ?? 1); j++) for (let i = 0; i < (f.span ?? 1); i++) { let x = f.x + i, y = f.y + j, h = src.height, w = src.width;
      for (let k = 0; k < (((src.turn | 0) % 4) + 4) % 4; k++) { [x, y] = [h - 1 - y, x]; [w, h] = [h, w]; } taken.add(x + ',' + y); } } return taken; };
  // and a rock, a house or a ruin right in front of somebody is pressed down so far that they are seen over it (bears and
  // the party behind a run of boulders were health bars and nothing else, 2026-12-27)
  const rises = (p) => p.userData.rises ??= new THREE.Box3().setFromObject(p).getSize(new THREE.Vector3()).z;
  const hidesOne = (at, c) => at.has(c.x + ',' + (c.y - 1)) || (!!lastB.hexes && (at.has(c.x + 1 + ',' + (c.y - 1)) || at.has(c.x - 1 + ',' + (c.y - 1)))) || (at.has(c.x + ',' + (c.y - 2)) ? 2 : 0);
  let raf = 0, clock = 0, last = performance.now();
  // on a slow machine the board gives up its finish first, then its sharpness, then its shadows (and a scene that is
  // still slow leaves frames out: an enemy's turn took ten seconds and more where a browser draws without a graphics chip)
  const pace = opts.full ? null : framePace((step) => { if (step === 1 && composer) { composer.dispose?.(); composer = null; return true; }
    if (step <= 2) { renderer.setPixelRatio(Math.min(1, renderer.getPixelRatio())); if (L) layout(L); return true; }
    if (step === 3) { sun.castShadow = false; renderer.setPixelRatio(.66); if (L) layout(L); } return false; });
  const frame = (now) => { raf = requestAnimationFrame(frame); if (pace && !pace.due(now)) return;
    // the fight's clock keeps its pace on slow frames: a blow takes as long as it takes, in fewer pictures
    let left = Math.min(1, Math.max(0, now - last) / 1000); last = now; for (; left > .05; left -= .05) { clock += .05; fighters?.step(.05); } draw(left); };
  // what the weather of open space does to a deck, as the station towns show it (hd2d/town-scene.js): an ion storm dips the
  // lamps and throws blue light about, a flare or radiation swells an alert colour, debris jolts the view
  // a storm's bolt: a jagged pixel line from above the board down to its far half (never over the fighters up front)
  const strike = () => { if (!built || !lastB) return; const W = lastB.width, H = lastB.height;
    if (!bolt) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(900 * 3), 3));
      bolt = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xf4f8ff, size: 3, sizeAttenuation: false, depthWrite: false, fog: false })); bolt.frustumCulled = false; bolt.renderOrder = 9; built.add(bolt); }
    const a = bolt.geometry.attributes.position.array; let x = (Math.random() - .5) * W * .8, y = H / 2 - Math.random() * H * .35, z = 7, n = 0;
    while (z > 0 && n < 900) { const nz = z - (.3 + Math.random() * .6), nx = x + (Math.random() - .5) * .8, k = Math.ceil(Math.hypot(z - nz, nx - x) / .03);
      for (let i = 0; i < k && n < 900; i++, n++) { const f = i / k; a.set([x + (nx - x) * f, y, z + (nz - z) * f], n * 3); } x = nx; z = nz; }
    bolt.geometry.setDrawRange(0, n); bolt.geometry.attributes.position.needsUpdate = true; };
  const spaceWeather = (dt) => { const base = (built.hemiBase ??= hemi.intensity), c0 = (built.hemiColor ??= hemi.color.clone()); hemi.color.copy(c0); let k = 1;
    if (space.pulse) { const a = .5 + .5 * Math.sin(clock * 2.6); hemi.color.lerp(SPACE_TINT.setHex(space.pulse), a * .55); k += a * .15; }
    if (space.flicker) { dipIn -= dt; if (dipIn <= 0) { dip = .08 + Math.random() * .14; dipIn = .6 + Math.random() * 3; if (!built.flash && Math.random() < .3) built.flash = .3; }
      if (dip > 0) { dip -= dt; k *= .8; built.lamps?.forEach((l) => { l.intensity *= .35; }); }
      if (built.flash) { built.flash = Math.max(0, built.flash - dt); k += built.flash * 3; hemi.color.lerp(SPACE_TINT.setHex(0x6c8cff), Math.min(1, built.flash * 3)); } }
    if (space.shake && !STILL?.matches) { joltIn -= dt; if (joltIn <= 0) { jolt = .22; joltIn = 2.5 + Math.random() * 6; } else if (jolt) jolt = Math.max(0, jolt - dt * .45); }
    hemi.intensity = base * k; };
  const draw = (dt) => { clock += dt;
    if (!L || !built) return; if (built.userData.covers) { const at = inCover(); for (const [p, cell] of built.userData.covers) { const to = at?.has(cell) ? .42 : 1; if (p.scale.y !== to) p.scale.y = Math.abs(p.scale.y - to) < .01 ? to : p.scale.y + (to - p.scale.y) * Math.min(1, dt * 7); } }
    if (built.userData.hides) { const at = inCover(); if (at) for (const [p, c] of built.userData.hides) { const near = !at.has(c.x + ',' + c.y) && hidesOne(at, c); if (!near && p.scale.y === 1) continue;
      const tall = p.scale.y === 1 ? rises(p) : p.userData.rises, to = !near ? 1 : Math.min(1, (near === 2 ? .8 : .34) / Math.max(.01, tall));
      if (p.scale.y !== to) p.scale.y = Math.abs(p.scale.y - to) < .01 ? to : p.scale.y + (to - p.scale.y) * Math.min(1, dt * 7); } }
    built.lamps?.forEach((l, i) => { l.intensity = l.userData.base * (.86 + .1 * Math.sin(clock * 9 + i * 1.7) + .04 * Math.sin(clock * 23 + i)); });
    // the scrolled maps are this board's own copies, made once the cached image is in (the cache is shared with the
    // town and dungeon views, which must not drift with the board)
    const cl = built.clouds; if (cl && own(cl, ['alphaMap'], (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.5, 1.5); })) cl.alphaMap.offset.set(clock * .006, clock * .004);
    const wm = built.water?.material; if (wm && own(wm, wm.emissiveMap ? ['map', 'emissiveMap'] : ['map'])) { wm.map.offset.set(clock * .02, clock * .013); wm.emissiveMap?.offset.copy(wm.map.offset); } if (built.glints) built.glints.material.opacity = .35 + .25 * Math.sin(clock * 1.7);
    if (rain) { const P = rain.geometry.attributes.position, a = rain.userData; for (let k = 0; k < P.count; k += 2) { let z = P.getZ(k) - a.v * dt, x = P.getX(k) + a.wind * a.v * .12 * dt;
        if (z < 0) { z = a.top; x = (Math.random() * 2 - 1) * a.hx; } if (x > a.hx) x = -a.hx; const dz = P.getZ(k + 1) - P.getZ(k), dx = P.getX(k + 1) - P.getX(k); P.setXYZ(k, x, P.getY(k), z); P.setXYZ(k + 1, x + dx, P.getY(k + 1), z + dz); } P.needsUpdate = true; }
    if (splash) { const P = splash.geometry.attributes.position, a = splash.userData; for (let k = 0; k < P.count; k++) { a.age[k] += dt;
        if (a.age[k] > .25) { a.age[k] = 0; const c = a.cells[Math.floor(Math.random() * a.cells.length)]; if (c) P.setXYZ(k, c.x - a.hx + Math.random(), a.hy - c.y - Math.random(), (c.terrain === 'water' ? -.15 : c.height * BOARD3D_LIFT) + .02); } }
      P.needsUpdate = true; splash.material.size = .06 + .06 * ((clock * 4) % 1); }
    if (space) spaceWeather(dt);
    if (storm) { if (!built.flash && Math.random() < dt * .25) { built.flash = .35; strike(); } if (built.flash) { built.flash = Math.max(0, built.flash - dt); hemi.intensity = (built.hemiBase ??= hemi.intensity) * (1 + built.flash * (STILL?.matches ? 2.5 : 6)); if (!built.flash) hemi.intensity = built.hemiBase; }
      if (bolt) bolt.visible = built.flash > .15 && !STILL?.matches; }   // no bright strobe under reduced motion: the light swells, no bolt
    if (air) { const P = air.geometry.attributes.position, a = air.userData, v = a.v; for (let k = 0; k < P.count; k++) { const ph = a.ph[k];
        let x = P.getX(k) + (v[0] + Math.sin(clock * .7 + ph) * .08) * dt, y = P.getY(k) + (v[1] + Math.cos(clock * .6 + ph) * .08) * dt, z = P.getZ(k) + v[2] * dt;
        if (z > a.top) z = 0; if (z < 0) z = a.top; if (x > a.hx) x = -a.hx; if (x < -a.hx) x = a.hx; P.setXYZ(k, x, y, z); } P.needsUpdate = true; }
    if (fighters) { fighters.step(dt); const l = fighters.fx.light, k = L.size || 1; l.intensity = (l.userData.base || 0) * k * k ** .6; l.distance = 5 * k; const q = fighters.shake + jolt; root.position.x = L.cx - L.roomW / 2 + Math.sin(clock * 71) * q * k * .3; root.position.y = L.roomH / 2 - L.cy + Math.sin(clock * 83) * q * k * .3; }
    if (composer) composer.render(dt); else renderer.render(scene, cam); };
  raf = requestAnimationFrame(frame);
  return {
    layout,
    update: (b) => { if (!disposed) { pace?.settle(); taken = null; lastB = turned(b); build3d(lastB); lay(); } },
    /** Rebuild with some of the last board's fields changed (weather, place): for tests and previews. */
    rebuild: (patch) => { if (!disposed && lastB) { lastB = turned({ ...lastB.src, ...patch }); build3d(lastB); lay(); } },
    /** The fighters as 3D figures (see fighters.js set). figure(id): whether one stands for somebody. */
    fighters: (list) => { wanted = list; taken = null; if (fighters) fighters.set(list); else return figures(); },
    figure: (id) => !!fighters?.has(id),
    tall: (id) => fighters?.tall(id) ?? 1,
    act: (b) => fighters?.act(b) ?? { hit: 0, end: 0 },
    perform: (list) => fighters?.perform(list),
    get busy() { return !!fighters?.busy; },
    /** Stops the clock and draws one frame dt seconds on: for films and tests. */
    skip: (dt) => { cancelAnimationFrame(raf); clock += dt; fighters?.step(dt); },
    film: (dt) => { cancelAnimationFrame(raf); draw(dt); return el; },   // (skip moves the clock on without drawing)
    /* where the board's middle row falls on screen (css px in the room), and where the layout says it should: the row
       lies in the screen plane, so with the camera fitted the two agree to a pixel (a check for tests) */
    frame: () => { if (!L || !lastB) return null; root.updateMatrixWorld(true); const pr = (x) => { const v = new THREE.Vector3(x, 0, 0).applyMatrix4(root.matrixWorld).project(cam); return [(v.x + 1) / 2 * L.roomW, (1 - v.y) / 2 * L.roomH]; };
      const [l, y] = pr(-lastB.width / 2), [r] = pr(lastB.width / 2);
      /* and where the unturned board's top left corner is drawn: the squares' own corner, turned by their rotateZ, must be there */
      let cx = 0, cy = 0, h = lastB.src.height; for (let k = 0; k < ((((lastB.src.turn | 0) % 4) + 4) % 4); k++) { [cx, cy] = [h - cy, cx]; h = k % 2 ? lastB.src.height : lastB.src.width; }
      const v = new THREE.Vector3(cx - lastB.width / 2, lastB.height / 2 - cy, 0).applyMatrix4(root.matrixWorld).project(cam);
      return { got: { left: l, right: r, cy: y }, want: { left: L.cx - lastB.width * L.size / 2, right: L.cx + lastB.width * L.size / 2, cy: L.cy }, corner: [(v.x + 1) / 2 * L.roomW, (1 - v.y) / 2 * L.roomH] }; },
    dispose: () => { disposed = true; if (lifts) LIFT.value = 0; cancelAnimationFrame(raf); fighters?.dispose(); composer?.dispose?.(); if (built) { built.traverse((o) => o.geometry?.dispose?.()); built.userData.ownTex?.forEach((t) => t.dispose()); built.userData.packMats?.forEach((m) => m.dispose()); } renderer.dispose(); el.remove(); },
  };
}
