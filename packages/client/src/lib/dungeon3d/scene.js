// @ts-nocheck
// ──────────────────────────────────────────────
// HD-2D dungeon view (fork, 3D pivot phase 6): the Engine's generated dungeon, cave and station maps drawn as the HD-2D
// dungeon walk drew its buildings: pixel-textured walls that drop to stubs in front of the party (the cutaway), floors per
// set, the set's props as 3D models, flickering lights handed to the nearest sources, the party as upright sprites, a
// tilted camera with bloom and tilt-shift. Caves are sculpted rock (a height field round the open cells), built sets are
// walls of blocks. Walking stays the Engine's: a click names a cell, the Engine finds the path and the scene walks it.
// ──────────────────────────────────────────────
import * as THREE from 'three';
import { framePace } from '../frame-pace.ts';
import { creatureFacingToward, CREATURE_FACINGS } from '@marinara-engine/shared';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { compileAhead } from '../hd2d/compile-ahead.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tex, M, plain, box, flame, preloadGLB, hd2dAsset } from '../hd2d/models.js';
import { settingLook, wallFixture, templeBay, templeProp } from './dressing.js';
import { dungeonSurfaces } from './tilepack.js';
import { SET_PROPS, owTex, owBase } from './props.js';
import { HOUSE_SETS, houseLook, labFloor, marbleFloor, marbleWall } from './house-look.js';
import { foundTrap, houseDoor, houseLamp, houseModels, houseRug, houseWallItem, madeChest, portcullis, siteLink } from './props-house.js';
import { buildPiece } from './underground/index.js';
import { culverts, dressTunnels, furnish, growths, underLook, wallLamp } from './underground/place.js';
import { landLook, landWalls } from './land.js';
import { namedProp } from './prop-words.js';
import { EAST_PROPS, coffin, courtPiece, tablets } from './props-east.js';
import { PERIOD_PROPS } from './props-period.js';
import { dressVariant, subSetting, variantLook } from './variant.js';
import { carvedPalette, housePalette, levelBelow, roomPiece } from './room-dress.js';
import { mergeStill } from '../hd2d/merge-static.js';
import { foeFigures } from './foes.js';
import { embody, figureFit, figurePlane, fine, markLead, stepBody, stepPet, upright } from '../hd2d/party-figures.js';
import { splitPet } from '../hd2d/folk3d/pet.js';

const WH = 2.3, STUB = .42, EXIT = 5;
const rngOf = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/* A turned view (turn.js) draws the map turned; its random dressing is drawn from each cell's place on the unturned map, so
   a room keeps its clutter after a turn. Set per mount. */
let cellOrigin = null;
const hash = (x, y, k = 0) => { if (cellOrigin) [x, y] = cellOrigin(x, y); const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
const vnoise = (x, y) => { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, sm = (t) => t * t * (3 - 2 * t);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1); return (a * (1 - sm(fx)) + b * sm(fx)) * (1 - sm(fy)) + (c * (1 - sm(fx)) + d * sm(fx)) * sm(fy); };

/** A layer of the 3D Overworld's ground atlas (rock, snow, ash...) as its own repeating texture. */
let atlasP = null;
function groundLayer(name) {
  const t = new THREE.Texture(); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  atlasP = atlasP || Promise.all([fetch(owBase() + 'ground.json').then((r) => r.json()), new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = owBase() + 'ground.png'; })]);
  t.ready = atlasP.then(([meta, im]) => { const i = meta.layers.indexOf(name), n = meta.size, c = document.createElement('canvas'); c.width = c.height = n;
    c.getContext('2d').drawImage(im, 0, Math.max(0, i) * n, n, n, 0, 0, n, n); t.image = c; t.needsUpdate = true; }).catch(() => {});
  return t;
}

/** Texture laid from world position along whichever axis a face looks (rock has no sensible UVs): the map and any
 *  emissive map are sampled three ways and blended by the normal. */
function triplanar(m, scale) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTri = { value: scale };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vTriP; varying vec3 vTriN;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvTriP = (modelMatrix * vec4(transformed, 1.)).xyz; vTriN = normalize(mat3(modelMatrix) * objectNormal);');
    const tri = (s) => `vec4 ${s}Tri(sampler2D t){ vec3 w = pow(abs(normalize(vTriN)), vec3(4.)); w /= w.x + w.y + w.z; vec3 p = vTriP * uTri;
      return texture2D(t, p.zy * vec2(1., -1.)) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy * vec2(1., -1.)) * w.z; }`;
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTriP; varying vec3 vTriN; uniform float uTri;\n' + tri('map'))
      .replace('#include <map_fragment>', '#ifdef USE_MAP\n diffuseColor *= mapTri(map);\n#endif')
      .replace('#include <emissivemap_fragment>', '#ifdef USE_EMISSIVEMAP\n totalEmissiveRadiance *= mapTri(emissiveMap).rgb;\n#endif');
  };
  m.customProgramCacheKey = () => 'tri' + scale;
  return m;
}

/** How each set looks: walls (sculpted rock or blocks), floor, liquid, light. */
function lookOf(setId, setting, style, map, site) {
  // a 1920s or modern crypt is a mausoleum: pale marble and limestone, a tiled floor, electric light (round-2 panel)
  // (round-3 panel: the two settings and every level looked the same) the 1920s one new, warm marble and a checker
  // floor; the modern one the same century on, stained grey and worn; below the first floor an older brick vault
  if (setId === 'dungeon_crypt' && /^(?:the_1920s|modern)/.test(setting || '')) {
    const deep = (map?.floor ?? 1) > 1 || (site?.depth ?? 0) < -1, now = /^modern/.test(setting);
    if (deep) return ({ cave: false, wall: () => tex('brick_a'), wallTint: now ? 0x9a9488 : 0xb4a490, floor: () => tex('m/floor_worn'), floorTint: 0x9a968c, liquid: 0x34443a, amb: [0x9a9ca8, 0x201e22, 1.0], lamp: now ? 0xe8f0ff : 0xffc074, fog: 0x06060a, cap: 0x5a544c, sconces: true });
    return ({ cave: false, wall: marbleWall, wallTint: now ? 0xb4b2aa : 0xe4dccc,   /* (marble a step down from white: round-27 to 29 panels, glare in the 1920s crypt) */ floor: now ? () => tex('m/floor_worn') : marbleFloor, floorTint: now ? 0xb0aca4 : 0xffffff, liquid: 0x34443a, amb: now ? [0x98a0ac, 0x22242a, .95] : [0xb8ac98, 0x2a2420, 1.15], lamp: now ? 0xe8f0ff : 0xffc074, fog: 0x06060a, cap: 0x8a8680, sconces: true });
  }
  const under = underLook(setId, setting, style, { tex, owTex, ground: groundLayer });
  if (under) return under;
  if (HOUSE_SETS.includes(setId)) return houseLook(setId, setting, map ? { below: levelBelow(map, site), ...housePalette(setId.replace('building_', ''), map.seed) } : {});
  const rock = (o) => ({ cave: true, ...o }), built = (o) => ({ cave: false, ...o });
  const L = {
    cave_rock: rock({ wall: () => owTex('space/rock_a'), wallTint: 0xf4e4d4, floor: () => groundLayer('ash'), floorTint: 0xd8cab8, liquid: 0x3c6c7a, amb: [0x9aa8c8, 0x30261c, 1.7], lamp: 0xffc890, fog: 0x050608 }),
    cave_ice: rock({ wall: () => owTex('space/ice'), wallTint: 0xa8c0dc, floor: () => groundLayer('snow'), floorTint: 0x98b0cc, liquid: 0x285a80, amb: [0x98b8f0, 0x182840, .5], wallScale: .35, lamp: 0xd8ecff, fog: 0x0a1420 }),
    cave_crystal: rock({ wall: () => owTex('space/rock_b'), wallTint: 0x9a90b0, floor: () => groundLayer('rock_dark'), floorTint: 0xa8a0c0, liquid: 0x30d0c0, liquidGlow: 1, amb: [0x9a88d0, 0x241632, 1.2], lamp: 0xd0b8ff, fog: 0x07050c, wallCrystals: true }),
    cave_lava: rock({ wall: () => owTex('space/rock_a'), wallTint: 0xb09890, floor: () => groundLayer('rock_dark'), floorTint: 0x8a7a76, liquid: 0xff5a10, liquidGlow: 1, lava: true, amb: [0xd08870, 0x341810, 1.6], lamp: 0xffa060, fog: 0x0c0504 }),
    dungeon_crypt: built({ wall: () => tex('crypt_stone'), wallTint: 0xd0d0dc, floor: () => tex('m/floor_worn'), floorTint: 0xa8a8b4, liquid: 0x34443a, amb: [0x8a94b8, 0x221e26, 1.3], lamp: 0xffb070, fog: 0x06060a, cap: 0x2c303c, sconces: true }),
    dungeon_sewer: built({ wall: () => tex('brick_a'), wallTint: 0x9aa48a, floor: () => tex('m/floor_slate'), floorTint: 0x8a9480, liquid: 0x4a5a28, amb: [0x7a9a80, 0x1a2014, .95], lamp: 0xffc080, fog: 0x050806, cap: 0x2a2e26, sconces: true, gutter: true }),
    dungeon_temple: built({ wall: () => tex('ashlar'), wallTint: 0xf0d8b0, floor: () => tex('m/floor_hall'), floorTint: 0xe0c8a0, liquid: 0x3a7a8a, amb: [0xb0a080, 0x241a10, .7], lamp: 0xffc070, fog: 0x0a0806, cap: 0x4a3c2c, sconces: true }),
    station_corridor: built({ wall: () => owTex('space/hull_a'), wallTint: 0xd0d8e0, floor: () => owTex('cyber_grate'), floorTint: 0x9aa4b0, liquid: 0x40c8e0, liquidGlow: .6, amb: [0x9ab0d0, 0x1a2028, .85], lamp: 0xe8f4ff, fog: 0x06080c, cap: 0x1c2026, strips: 0xcfe8ff, station: true }),
    station_lab: built({ wall: () => owTex('space/hull_w'), wallTint: 0xf0f0f0, floor: labFloor, floorTint: 0xdce8f0, liquid: 0x60ff60, liquidGlow: .7, amb: [0xd0e0f0, 0x283038, .8], lamp: 0xf0f8ff, fog: 0x080a0c, cap: 0x262a30, strips: 0xf0f8ff, station: true }),
    station_engine: built({ wall: () => owTex('space/hull_b'), wallTint: 0xb8c0c8, floor: () => owTex('cyber_grate'), floorTint: 0x8a8a90, liquid: 0x40a0ff, liquidGlow: 1, amb: [0xa09080, 0x1a1410, .7], lamp: 0xffb060, fog: 0x08060a, cap: 0x1a1c20, strips: 0xffa040, station: true, pipes: true }),
    station_hydro: built({ wall: () => owTex('space/hull_t'), wallTint: 0xc8e0d0, floor: () => owTex('cyber_grate'), floorTint: 0x90a098, liquid: 0x4aa040, liquidGlow: .3, amb: [0xc0e0c8, 0x1a2418, .95], lamp: 0xf0ffe8, fog: 0x060a08, cap: 0x1c2420, strips: 0xe070ff, station: true }),
  };
  const look = settingLook({ ...(L[setId] || L.cave_rock) }, setId, setting);
  if (setId === 'dungeon_crypt' && /^wuxia/.test(setting || '')) Object.assign(look, { wall: () => tex('brick_a'), wallTint: 0xc09a84, floor: () => tex('m/floor_worn'), floorTint: 0xc4a490, cap: 0x3a2a26 });   // an eastern tomb vault: brick walls and floor, as its words say (eastern round-37 panel)
  if (setId === 'dungeon_sewer') {
    // a storm drain of today is poured concrete, not old brick (round-6 panel: the storm drain still drew a medieval sewer)
    if (setting === 'modern_day' || setting === 'post_apocalyptic') Object.assign(look, { wall: () => owTex('concrete'), wallTint: setting === 'modern_day' ? 0xb8bab4 : 0xa09884,
      floor: () => owTex('concrete_dark'), floorTint: 0x9a9c96, amb: [0x9aa4a8, 0x1c2024, 1.3], cap: 0x34363a });
  }
  return map ? carvedPalette(look, setId, map.seed) : look;
}

/** A set's look with the materials its props are built of (rockMat, iceMat ...); returns the wall texture. */
function withMaterials(look) {
  const wallT = look.wall();
  look.wallT = wallT;
  look.wallMat = new THREE.MeshStandardMaterial({ map: wallT, color: look.wallTint, roughness: .92 });
  look.rockMat = new THREE.MeshStandardMaterial({ map: look.cave ? wallT : owTex('space/rock_a'), color: look.cave ? look.wallTint : 0x9a9088, roughness: .95, flatShading: true });
  look.trimMat = look.house?.kit ? plain(look.trim, { rough: .7 }) : M('stone_smooth', { color: look.station ? 0x707880 : 0xb0a498, rough: .9 });
  look.stairMat = look.station ? plain(0x6a707a, { metal: .6, rough: .4 }) : M('stone_block', { color: look.floorTint, rough: .95 });
  look.iceMat = new THREE.MeshStandardMaterial({ color: 0xcfe8ff, roughness: .2, metalness: .05, flatShading: true, emissive: new THREE.Color(0x203850), emissiveIntensity: .5 });
  look.iceGlass = new THREE.MeshStandardMaterial({ color: 0xbfe0ff, roughness: .08, transparent: true, opacity: .5, flatShading: true, depthWrite: false });
  look.snowMat = new THREE.MeshStandardMaterial({ color: 0xf2f6ff, roughness: 1, flatShading: true });
  look.basaltMat = new THREE.MeshStandardMaterial({ map: owTex('space/rock_b'), color: 0x4a4448, roughness: .9, flatShading: true });
  return wallT;
}

/** A dungeon set's look (walls, floor, liquid, light) with its prop materials, for other views of the same place
 *  (the 3D combat board fought inside it). Null for a set this view does not know. */
export function dungeonLook(setId, setting, style) {
  if (!setId || !SET_PROPS[setId]) return null;
  const look = lookOf(setId, setting, style);
  withMaterials(look);
  return look;
}

/**
 * Mount the dungeon on `host`. opts: { map: DungeonMap (shared), at: {x,y}, low?: boolean, focus?: boolean,
 * onPick?: (x, y) => void (a floor cell was clicked), onReady?: () => void,
 * site?: { level, links: [{x, y, level, kind}], traps: [{x, y}] } (a planned building's ways between its floors, and
 * the traps the party has found) }.
 * Returns { walk(points [{x,y}], ms) -> Promise, place({x,y}), resize(), dispose() }.
 */
/** A spray-painted word or tag on a canvas, cached by text and colour (round-2 wasteland panel: graffiti should read
 *  as words: warnings, claims, trade, names). */
const TAGS = ['KEEP OUT', 'NO WATER', 'DOGS', 'TRADE ->', 'WE LIVE', 'ROT', 'SKAV', 'GONE N', 'BURN IT', 'X 3', 'ASH CREW', 'MINE', 'DEAD END', 'NO FOOD', 'RAD!', 'MARA <3 JED', 'TOLL', 'LOOTED', 'SICK', 'TURN BACK', 'GOD LEFT', 'HELP', 'SAFE ->', 'SHOOT', 'RUST KINGS', 'NOT HERE', 'BOOM', '2 DAYS', 'JAX', 'CLEAN H2O ->', 'WHO WAITS', 'OURS', 'SORRY', 'NO GAS', 'RATS', 'END IS', 'REMEMBER', 'KILLROY'];
const tagCache = new Map();
function sprayTag(rr) {
  const text = TAGS[Math.floor(rr() * TAGS.length)], col = ['#e5398c', '#2fb6e8', '#f2d635', '#1a1a1a', '#e8e4d8', '#c83a2a'][Math.floor(rr() * 6)], key = text + col;
  if (tagCache.has(key)) return tagCache.get(key);
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  x.font = `bold ${text.length > 6 ? 54 : 84}px Impact, 'Arial Black', sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineJoin = 'round'; x.strokeStyle = col; x.fillStyle = col; x.globalAlpha = .9; x.lineWidth = 5;
  x.strokeText(text, 128, 64); x.fillText(text, 128, 64);
  for (let i = 0; i < 4; i++) { const dx = 40 + i * 50 + (i * 37 % 13); x.fillRect(dx, 80, 3, 12 + (i * 29 % 30)); }   // drips
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; tagCache.set(key, t); return t;
}

export async function mountDungeon3d(host, opts) {
  globalThis.HD2D_ASSETS = globalThis.HD2D_ASSETS || '/hd2d/assets/';
  await preloadGLB(['barrel', 'chest', 'brazier', 'crate_sacks', 'tree_1', 'tree_2', 'tree_3']);
  const sub = subSetting(opts.setting, opts.map?.variant || opts.variant); opts = { ...opts, setting: sub.setting };   /* a sub-setting's kit (a zombie city, the Wild West) draws from its family's sets, under its own layer (variant.js) */
  cellOrigin = opts.cellOrigin || null;
  const map = opts.map, MW = map.width, MH = map.height, low = !!opts.low, look = variantLook((map.look && landLook(map.look, { season: opts.season, hour: opts.hour, words: map.words }, { tex, owTex, ground: groundLayer })) || lookOf(map.set, opts.setting, map.style, map, opts.site), map.look ? null : sub.variant, tex, map.set), rnd = rngOf(map.seed || 1);
  const house = look.house, links = opts.site?.links || [], linkAt = new Map(links.map((l) => [l.y * MW + l.x, l]));
  if (house) await preloadGLB(houseModels(map.set, house.kit));
  const I = (x, y) => y * MW + x, I0 = (x, y) => { if (!cellOrigin) return I(x, y); const [a, b] = cellOrigin(x, y); return b * (opts.originWidth || MW) + a; }, inside = (x, y) => x >= 0 && y >= 0 && x < MW && y < MH;
  const G = (x, y) => inside(x, y) ? map.ground[I(x, y)] : 'rock', P = (x, y) => inside(x, y) ? map.props[I(x, y)] : -1;
  const open = (x, y) => G(x, y) === 'floor' || G(x, y) === 'liquid', solid = (x, y) => !open(x, y);
  // a wall with nothing open north of it is an outer wall: only there can a window be (temples' glass)
  const outerWall = (x, y) => { for (let yy = y - 1; yy >= 0; yy--) if (open(x, yy)) return false; return true; };
  const disposers = [];
  const surfaces = await dungeonSurfaces(opts.tilePack, map);
  if (surfaces) disposers.push(() => surfaces.dispose());

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const el = renderer.domElement; Object.assign(el.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', outline: 'none', cursor: 'pointer' });
  el.tabIndex = 0; el.setAttribute('data-dungeon3d-canvas', ''); host.prepend(el);
  const scene = new THREE.Scene(); if (typeof window !== 'undefined') window.__d3scene = scene; const voidC = new THREE.Color(look.fog); if (!look.outdoors && !look.land && voidC.r + voidC.g + voidC.b < .25) voidC.lerp(new THREE.Color(0x3a322c).lerp(new THREE.Color(look.fog).multiplyScalar(4), .25), .75);   /* the dark round a level reads as rock or earth, not a black void: round-60 to 72 panels, 40-60% of dark frames near black */
  scene.background = voidC; scene.fog = new THREE.Fog(voidC, (look.outdoors && !look.night ? 19 : 15) * (opts.zoom || 1), (look.outdoors ? 40 : 32) * (opts.zoom || 1));
  const dummy = new THREE.Object3D();

  // ---------- materials of the set ----------
  const rep = (t, x, y) => { const c = t.clone(); c.repeat.set(x, y); if (t.ready) t.ready.then(() => { c.image = t.image; c.needsUpdate = true; }); c.needsUpdate = true; return c; };
  const wallT = withMaterials(look);

  // ---------- the props first: which cells they take, and the way-out holes in the floor ----------
  // (a map made by hand calls its props what they are: the model of that, where there is one)
  const east = /^wuxia/.test(opts.setting || '') && !house ? EAST_PROPS[map.set] : /^(?:the_1920s|modern)/.test(opts.setting || '') && !house ? PERIOD_PROPS[map.set] : /^(?:post_apo|cyber|space)/.test(opts.setting || '') && !house && map.set === 'dungeon_sewer' ? PERIOD_PROPS.dungeon_sewer : null;   // eastern or period pieces for medieval ones
  const own0 = SET_PROPS[map.set] || SET_PROPS.cave_rock, own = east ? own0.map((each, slot) => (slot === 3 && map.set === 'dungeon_sewer' && /^the_1920s/.test(opts.setting || '') ? null : east[slot]) || each) : own0, builders0 = map.drawnProps ? own.map((each, slot) => namedProp(map.words?.props?.[slot], SET_PROPS) || each) : own, builders = (sub.variant === 'pirate' || sub.variant === 'western') && /^cave_/.test(map.set) && !map.look ? builders0.map((each, slot) => (slot === 4 && namedProp('a lantern', SET_PROPS)) || each) : builders0;   /* a cove or mine is lit by lanterns, not glowing mushrooms (the map words say lanterns too) */
  const faced = [], tags = [], fixes = [], holes = new Set(), props = [], lights = [], lateBox = [], solids = [], sparks = [], smoke = [], cutDoors = [], high = [];
  const addLight = (x, y, z, power, dist, color, prio = 1) => lights.push({ x, y, z, power, dist, color, prio });
  // a prop faces away from the wall it stands against (or the room, when free)
  const facing = (x, y) => solid(x, y - 1) ? 0 : solid(x - 1, y) ? Math.PI / 2 : solid(x + 1, y) ? -Math.PI / 2 : solid(x, y + 1) ? Math.PI : 0;
  // a passage one cell wide: what bars it (a locked door, a portcullis) stands across the way through
  const across = (x, y) => solid(x - 1, y) && solid(x + 1, y) && (open(x, y - 1) || open(x, y + 1)) ? 0 : solid(x, y - 1) && solid(x, y + 1) && (open(x - 1, y) || open(x + 1, y)) ? Math.PI / 2 : null;
  // the door out stands in the wall the way in runs up to, not in the passage's side
  const wayOut = (x, y) => { const a = across(x, y); return a === 0 ? (open(x, y - 1) ? Math.PI : 0) : a !== null ? (open(x - 1, y) ? -Math.PI / 2 : Math.PI / 2) : facing(x, y); };
  const seated = (x, y) => {
    if (house.kind !== 'temple') return P(x, y - 1) === 0 || P(x, y + 1) === 0 ? Math.PI / 2 : 0;
    const room = (map.rooms || []).find((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h); let best = null, near = 1e9;
    if (room) for (let yy = room.y; yy < room.y + room.h; yy++) for (let xx = room.x; xx < room.x + room.w; xx++) { const d = Math.hypot(xx - x, yy - y); if (P(xx, yy) === 1 && d < near) { near = d; best = [xx - x, yy - y]; } }
    if (!best) return Math.PI; return Math.abs(best[0]) > Math.abs(best[1]) * 1.5 ? (best[0] > 0 ? Math.PI / 2 : -Math.PI / 2) : best[1] > 0 ? 0 : Math.PI;
  };
  const trapAt = new Set((opts.site?.traps || []).map((t) => t.y * MW + t.x));
  // a planned building's piece is what its room is for (room-dress.js): the cellar's shelves are wine racks
  const drawn = new Map(), roomBuilder = (x, y, slot) => { const i = (map.rooms || []).findIndex((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h); if (i < 0) return null;
    const k = i * 10 + slot, nth = drawn.get(k) || 0; drawn.set(k, nth + 1); return roomPiece(map.set, slot, map.roomNames?.[i], house.kit, nth, !!house.derelict); };
  const boxOf = (g) => { g.updateMatrixWorld(true); const b = new THREE.Box3(), m = new THREE.Box3(); g.traverse((o) => { if (!o.isMesh || o.isPoints || o.isSprite || o.material?.transparent && !o.material.alphaTest) return; m.setFromObject(o); if (!m.isEmpty() && m.min.y < 1.6) b.union(m); }); return b; };   /* (solid parts up to head height; smoke, glow and flames left out, they made a fire's box room-sized: round-57/58 panels) */
  const propBox = [], nearBox = (px, py, m) => propBox.some(([a, b, c, d]) => px > a - m && px < c + m && py > b - m && py < d + m), tallBehind = (x, y) => propBox.some(([a, b, c, d, h]) => h > .9 && x + .5 > a - .05 && x + .5 < c + .05 && d > y - 1.5 && d <= y + .3), tallBefore = (x, y) => propBox.some(([a, b, c, d, h]) => h > 1.3 && x + .5 > a - .1 && x + .5 < c + .1 && d > y + 1 && b < y + 3);   /* (a tall piece up to two cells before a member hides them: round-60 panels, the reactor core) */
  for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
    const link = linkAt.get(I(x, y)), slot = P(x, y), trap = trapAt.has(I(x, y)); if (!link && !trap && (slot < 0 || !builders[slot])) continue;
    const g = new THREE.Group(), r = rngOf(map.seed * 31 + I0(x, y) * 7 + slot);
    const barred = across(x, y);
    const fp = (link ? siteLink(g, r, look, link.kind, link.level < opts.site.level) : trap && slot < 0 ? foundTrap(g, r) : map.set === 'dungeon_crypt' && slot === 6 && opts.site && barred !== null ? portcullis(g, look)
      : (look.eastern && templeProp(g, slot)) || (house && roomBuilder(x, y, slot) || builders[slot])(g, r, { look, x, y, wall: solid(x, y - 1) || solid(x - 1, y) || solid(x + 1, y) || solid(x, y + 1) })) || { w: .6, d: .6 };
    const set0 = house && slot === 0 && !link ? seated(x, y) : null;   // tables run with their row, pews face the altar
    const rot = set0 !== null ? set0 : link || trap && slot < 0 ? facing(x, y) : fp.span ? barred ?? facing(x, y) : slot === EXIT ? (look.station || fp.hole ? 0 : house ? wayOut(x, y) : facing(x, y)) : facing(x, y) + (fp.walk && !fp.square ? r() * 6.28 : (r() - .5) * .25);
    g.rotation.y = rot;
    // a prop stands against its wall: pushed back by the room it leaves in front of it
    const back = slot === EXIT || fp.walk || fp.span || set0 !== null ? 0 : Math.max(0, .5 - fp.d / 2 - .04), fx = -Math.sin(rot) * back, fz = -Math.cos(rot) * back;
    g.position.set(x + .5 + fx, 0, y + .5 + fz); scene.add(g); props.push(g);
    if (!link && !fp.walk) { const b = boxOf(g); if (!b.isEmpty()) propBox.push([b.min.x, b.min.z, b.max.x, b.max.z, b.max.y, g]); }   /* (what is drawn, not its cell: coffins, columns and tables reach past their cell, round-53/54 panels) */
    g.traverse((o) => { if (o.isMesh) { o.castShadow = o.castShadow !== false; o.receiveShadow = true; if (o.geometry.type === 'CircleGeometry' && !o.material.map && !o.material.transparent) { o.material = o.material.clone(); o.material.color.set(look.floorTint).multiplyScalar(.5); } } if (o.userData.spark) sparks.push(o); if (o.userData.smoke !== undefined) smoke.push(o); });
    if (g.userData.cut) cutDoors.push([x - Math.round(Math.sin(rot)), y - Math.round(Math.cos(rot)), g.userData.cut]);
    else if ((link || fp.span) && !look.station) { const bx = x - Math.round(Math.sin(rot)), by = y - Math.round(Math.cos(rot)); if (solid(bx, by)) cutDoors.push([bx, by, g]); else for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1]]) if (solid(x + dx, y + dy)) cutDoors.push([x + dx, y + dy, g]); }   /* a ladder, a door and its jambs go with the wall they stand against when the camera cuts it (eastern panels, nine rounds: posts and ladders left standing) */
    { const skip = new Set(); g.userData.cut?.traverse((o) => skip.add(o)); g.traverse((o) => { if (o.userData.spark || o.userData.smoke !== undefined) skip.add(o); }); mergeStill(g, g, skip); }   // a prop's still parts draw together
    // a pillar underground is cut down before the party like the walls are
    if (!look.cave && !fp.walk && slot !== EXIT && !link && !(map.set === 'station_engine' && slot === 0)) {   /* (the reactor core is never squashed: round-49 panel, a knee-high disk) */ const b = new THREE.Box3().setFromObject(g), s = b.getSize(new THREE.Vector3()); if (s.y > 1.05) { const tall = s.y > 1.3; const st = new THREE.Mesh(new THREE.BoxGeometry(Math.min(s.x, .8), .42, Math.min(s.z, .8)), plain(0x7a7468, { rough: 1 })); st.position.set(g.position.x, .21, g.position.z); st.visible = false; st.receiveShadow = true; scene.add(st); high.push({ g, x, y, st, tall }); } }
    if (fp.hole) holes.add(I(x, y));
    if (!fp.walk) { const hw = Math.min(.48, Math.max(fp.w, fp.d) / 2); solids.push([x + .5 - hw, y + .5 - hw, x + .5 + hw, y + .5 + hw]); }
    const wl = new THREE.Vector3();
    // nothing burns in a derelict building: flames out, embers dark, no light (round-13 to 18 panels: lit barrels and braziers)
    if (house?.derelict && !look.station) { g.traverse((o) => { o.userData.lights = []; if (o.isSprite) o.visible = false; else if (o.isMesh) o.material = (Array.isArray(o.material) ? o.material : [o.material]).map((m) => { if (!m.emissive || !(m.emissiveIntensity > 0) || m.emissive.getHex() === 0) return m; const c = m.clone(); c.emissiveIntensity = 0; c.color?.multiplyScalar(.4); return c; }).reduce((a, m, i, all) => all.length === 1 ? m : all, null); }); delete fp.light; delete fp.lights; }
    for (const L of g.userData.lights || []) { wl.set(L.x, L.y, L.z); g.localToWorld(wl); addLight(wl.x, wl.y + .1, wl.z, 2.6 * L.s, 5.5, look.lamp === 0xffffff ? 0xffb070 : 0xffa860, 2); }
    g.traverse((o) => { if (o !== g && o.userData.lights) for (const L of o.userData.lights) { wl.set(L.x, L.y, L.z); o.localToWorld(wl); addLight(wl.x, wl.y + .1, wl.z, 2.6 * L.s, 5.5, 0xffa860, 2); } });
    for (const [lx, ly, lz, pw, dist, col] of fp.lights || []) { wl.set(lx, ly, lz); g.localToWorld(wl); addLight(wl.x, wl.y, wl.z, pw, dist, col, pw >= 2.2 ? 2 : 1); }
    if (fp.light) { const [lx, ly, lz, pw, dist, col] = fp.light; wl.set(lx, ly, lz); g.localToWorld(wl); addLight(wl.x, wl.y, wl.z, pw, dist, col, 1); }
  }

  // ---------- a derelict building's floors: fallen plaster, papers, bottles, broken glass ----------
  if (house?.derelict && !house.below) {
    const plaster = plain(0xd8d2c4, { rough: 1 }), paper = plain(0xe8e4d8, { rough: 1 }), glass = plain(0x6a8a6a, { rough: .2, metal: .1 }), can = plain(0x8a8e94, { metal: .6, rough: .4 });
    for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) {
      if (G(x, y) !== 'floor' || P(x, y) >= 0 || linkAt.has(I(x, y)) || hash(x, y, 65) > .16) continue;
      const rr = rngOf(I0(x, y) * 7 + 3);
      for (let k = 0, n = 2 + Math.floor(rr() * 5); k < n; k++) {
        const kind = rr(), m = kind < .45 ? new THREE.Mesh(new THREE.DodecahedronGeometry(.04 + rr() * .07, 0), plaster) : kind < .75 ? new THREE.Mesh(new THREE.PlaneGeometry(.14, .2), paper) : kind < .9 ? new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .2, 6), glass) : new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .09, 8), can);
        m.position.set(x + .1 + rr() * .8, .02, y + .1 + rr() * .8);
        if (kind >= .45 && kind < .75) m.rotation.set(-Math.PI / 2, 0, rr() * 6.28); else if (kind >= .75) { m.rotation.set(Math.PI / 2, 0, rr() * 6.28); m.position.y = .03; }
        m.receiveShadow = true; scene.add(m);
      }
    }
  }

  // ---------- collapses (round-2 and round-3 panels: a ruin needs a real ruin pass): in a derelict building above
  // ground, one to three places where the ceiling came down against a wall, a heap of plaster, brick and laths under
  // a shaft of daylight from the hole
  if (house?.derelict && !house.below) {
    const rr = rngOf(map.seed * 17 + 11), spots = [], brick = plain(0x8a5a44, { rough: 1 }), plaster = plain(0xd0c8b8, { rough: 1 }), lath = plain(0x6a5038, { rough: .9 });
    for (let tries = 0; tries < 400 && spots.length < 2 + Math.floor(rr() * 3); tries++) {
      const x = 1 + Math.floor(rr() * (MW - 2)), y = 1 + Math.floor(rr() * (MH - 2));
      if (G(x, y) !== 'floor' || P(x, y) >= 0 || linkAt.has(I(x, y)) || ![[0, -1], [1, 0], [0, 1], [-1, 0]].some(([dx, dy]) => solid(x + dx, y + dy))) continue;
      if (spots.some(([sx, sy]) => Math.abs(sx - x) + Math.abs(sy - y) < 6)) continue;
      if (Math.abs(x - map.entrance.x) + Math.abs(y - map.entrance.y) < 4 || (opts.at && Math.abs(x - opts.at.x) + Math.abs(y - opts.at.y) < 4)) continue;   // never where the party stands (round-4 panel)
      spots.push([x, y]); propBox.push([x - .55, y - .55, x + 1.55, y + 1.55, .6]);   /* (a fallen-ceiling heap blocks the party: round-58 panels, a member in the rubble) */
      for (let k = 0; k < 26; k++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.06 + rr() * .14, 0), rr() < .45 ? brick : plaster); const d = rr() * 1.1, a = rr() * 6.28; m.position.set(x + .5 + Math.cos(a) * d, .05 + (.7 - d) * .25 * rr(), y + .5 + Math.sin(a) * d); m.rotation.set(rr() * 3, rr() * 3, rr() * 3); m.castShadow = m.receiveShadow = true; scene.add(m); }
      for (let k = 0; k < 3; k++) { const l = box(.06, .04, .9 + rr() * .5, lath, 0, 0, 0, scene); l.position.set(x + .3 + rr() * .4, .12 + k * .06, y + .3 + rr() * .4); l.rotation.set((rr() - .5) * .5, rr() * 3, (rr() - .5) * .4); }
      const pool = new THREE.Mesh(new THREE.CircleGeometry(.9, 20), new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending }));   // the daylight pool under the hole
      pool.rotation.x = -Math.PI / 2; pool.position.set(x + .5, .03, y + .5); scene.add(pool);
      addLight(x + .5, 2.8, y + .5, 2.6, 5, 0xfff0d8, 2);
    }
  }

  // ---------- who lives in a wasteland ruin now (round-2 wasteland panel 2026-12-31): a firing post of sandbags and sheet
  // at the way in, bedrolls round a fire barrel where squatters sleep, scavenged loot heaped in the stores; some rooms empty
  if (house?.derelict && !house.below && /^post_apo/.test(opts.setting || '')) {
    const POST = /entrance|lobby|sally port|booking|front desk|stair hall|gate|muster|narthex|vestibule/i, SQUAT = /bed|dormitor|guest room|cell|day room|ward|squad room|office|servants|nursery|parlour|lounge|sitting|card room|bar room|garret/i, STORE = /store|pantry|larder|supply|liquor|linen|laundry|armoury|evidence|kitchen/i;
    const sheet = plain(0x7a6a58, { metal: .4, rough: .8 }), rust = plain(0x8a4a2a, { metal: .3, rough: .9 }), sand = plain(0x9a8a68, { rough: 1 }), cloth = [0x5a6a4a, 0x6a4a3a, 0x4a5060, 0x8a7a5a];
    const edgeCells = (r) => { const out = []; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) { if (G(x, y) !== 'floor' || P(x, y) >= 0 || linkAt.has(I(x, y))) continue; const d = [[0, -1], [1, 0], [0, 1], [-1, 0]].find(([dx, dy]) => solid(x + dx, y + dy)); if (d) out.push([x, y, d]); } return out; };
    let lit = false; (map.rooms || []).forEach((r, i) => {
      const name = map.roomNames?.[i] || '', rr = rngOf(map.seed * 31 + i * 7 + 5); if (rr() < .3) return;
      const cells = edgeCells(r).sort(() => rr() - .5); if (!cells.length) return;
      const put = (x, y, d) => { const g = new THREE.Group(); g.position.set(x + .5, 0, y + .5); g.rotation.y = Math.atan2(-d[0], -d[1]); scene.add(g); return g; };
      if (POST.test(name)) for (const [x, y, d] of cells.slice(0, 2)) { const g = put(x, y, d);   // sandbags under a sheet-metal shield, a firing slot
        for (let k = 0; k < 2; k++) for (let j = 0; j < 3 - k; j++) { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.1, .2, 3, 6), sand); b.rotation.z = Math.PI / 2; b.position.set(-.3 + j * .3 + k * .15, .1 + k * .18, .2); b.castShadow = true; g.add(b); }
        const p = box(.9, .7, .03, rr() < .5 ? sheet : rust, 0, .75, .32, g); p.rotation.z = (rr() - .5) * .12; }
      else if (SQUAT.test(name)) { const n = Math.min(cells.length, 1 + Math.floor(rr() * 3));
        for (const [x, y, d] of cells.slice(0, n)) { const g = put(x, y, d), c = plain(cloth[Math.floor(rr() * cloth.length)], { rough: 1 });   // a bedroll and a rolled blanket
          box(.62, .06, 1.3, c, 0, .03, .05, g).rotation.y = (rr() - .5) * .3; const roll = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .55, 8), plain(cloth[Math.floor(rr() * cloth.length)], { rough: 1 })); roll.rotation.z = Math.PI / 2; roll.position.set(0, .1, -.5); g.add(roll); }
        const fb = cells[n]; if (fb && !lit) { lit = true;   /* (one cooking fire per squat; the rest of the ruin stays cold: round-19 panels) */ const g = put(fb[0], fb[1], fb[2]);   // the fire barrel they cook on
          const d = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .8, 14), rust); d.position.y = .4; d.castShadow = true; g.add(d);
          const fire = new THREE.Mesh(new THREE.ConeGeometry(.18, .32, 8), new THREE.MeshBasicMaterial({ color: 0xffa040 })); fire.position.y = .92; g.add(fire);
          addLight(fb[0] + .5, 1.1, fb[1] + .5, 2.2, 5, 0xff9a40, 1); } }
      else if (STORE.test(name)) for (const [x, y, d] of cells.slice(0, Math.min(cells.length, 2 + Math.floor(rr() * 3)))) { const g = put(x, y, d);   // scavenged loot: crates, tins, a tied bundle
        box(.5, .4, .45, plain(0x8a6a44, { rough: .9 }), -.12, .2, .1, g); if (rr() < .6) box(.38, .3, .36, plain(0x6a7a5a, { rough: .8 }), -.1, .55, .1, g);
        for (let k = 0; k < 4; k++) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .11, 8), plain([0xb8b0a0, 0xc84a3a, 0x4a7ab8][k % 3], { metal: .5, rough: .4 })); t.position.set(.25 + (k % 2) * .11, .055 + Math.floor(k / 2) * .11, -.05 + (rr() - .5) * .1); g.add(t); }
        if (rr() < .5) { const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), plain(cloth[Math.floor(rr() * 4)], { rough: 1 })); b.scale.set(1.2, .7, 1); b.position.set(.15, .14, .3); g.add(b); } }
    });
  }

  // ---------- open courts ----------
  // a planned building's court, ward or garth is open to the sky: paved in stone, never a rug, with its fittings (a vat or
  // a well, an incense burner in a temple's court, a tree) and a cool daylight wash (eastern panel 2026-12-31)
  const OPEN = /courtyard|incense court|inner ward|cloister garth|open court|front court|spirit way/i;
  const openRooms = house ? (map.rooms || []).map((r, i) => (OPEN.test(map.roomNames?.[i] || '') ? r : null)).filter(Boolean) : [];
  for (const [k, r] of openRooms.entries()) {
    const pv = tex('m/floor_slate').clone(); pv.repeat.set(r.w / 2, r.h / 2); pv.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.h), new THREE.MeshStandardMaterial({ map: pv, color: 0xfffaf0, emissive: new THREE.Color(0x4a4840), roughness: .95 }));   // open to the sky: the brightest floor (eastern round 3)
    m.rotation.x = -Math.PI / 2; m.position.set(r.x + r.w / 2, .006, r.y + r.h / 2); m.receiveShadow = true; scene.add(m);
    const rr = rngOf(map.seed * 13 + k), east = house.kit === 'eastern', free = (x, y) => G(x, y) === 'floor' && P(x, y) < 0 && !linkAt.has(I(x, y));
    const spots = [[r.x + (r.w >> 1), r.y + (r.h >> 1), east && /incense/i.test(map.roomNames?.[map.rooms.indexOf(r)] || '') ? 1 : 0], ...[[r.x + 1, r.y + 1], [r.x + r.w - 2, r.y + 1], [r.x + 1, r.y + r.h - 2], [r.x + r.w - 2, r.y + r.h - 2]].sort(() => rr() - .5).slice(0, 1 + Math.floor(rr() * 3)).map(([x, y]) => [x, y, 2])];   // trees in corners by seed
    for (const [x, y, kind] of spots) { if (!free(x, y) || r.w < 5 || r.h < 4) continue; const g = new THREE.Group(); g.position.set(x + .5, 0, y + .5); scene.add(g); lateBox.push(g); courtPiece(g, rr, kind, east); solids.push([x + .15, y + .15, x + .85, y + .85]); }
    addLight(r.x + r.w / 2, 3.6, r.y + r.h / 2, 4.6, Math.max(r.w, r.h) * 1.4, 0xeef0ff, 3);
  }

  // ---------- the lair ----------
  // a cave's deepest chamber (furthest walk from the way in, where the holders' strongest wait: dungeon-spawns.ts) holds
  // what they hoard: a heap of coin and plate in a ring of gnawed bones, lit faintly gold so the goal reads from afar
  // (dungeon panel 2026-12-31: no carved map had a goal)
  // (only where a gang, brutes or a drake hold the cave: owner 2026-12-31; otherwise its worth is its gathering nodes)
  if (opts.hoard && /^cave_/.test(map.set) && !map.drawnProps && map.entrance && map.rooms?.length > 1) {
    const dist = new Int32Array(MW * MH).fill(-1), q = [I(map.entrance.x, map.entrance.y)]; dist[q[0]] = 0;
    for (let h = 0; h < q.length; h++) { const c = q[h], x = c % MW, y = (c - x) / MW; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (!inside(nx, ny) || G(nx, ny) !== 'floor' || dist[I(nx, ny)] >= 0) continue; dist[I(nx, ny)] = dist[c] + 1; q.push(I(nx, ny)); } }
    let best = null, far = -1;
    for (const r of map.rooms) for (let y = r.y + 1; y < r.y + r.h - 1; y++) for (let x = r.x + 1; x < r.x + r.w - 1; x++) {
      if (G(x, y) !== 'floor' || P(x, y) >= 0 || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => G(x + dx, y + dy) !== 'floor' || P(x + dx, y + dy) >= 0)) continue;
      const d = dist[I(x, y)]; if (d > far) { far = d; best = [x, y]; } }
    if (best && far > 8) {
      const [hx, hy] = best, rnd = rngOf(map.seed * 31 + 7), g = new THREE.Group(); g.position.set(hx + .5, 0, hy + .5); scene.add(g); lateBox.push(g);
      const gold = plain(0xd8a838, { metal: .75, rough: .35 }), dull = plain(0x9a7a3a, { metal: .6, rough: .5 }), bone = plain(0xd8d0b8, { rough: .9 });
      const coin = new THREE.CylinderGeometry(.045, .045, .012, 8);
      for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .42, m = new THREE.Mesh(coin, rnd() < .7 ? gold : dull); m.position.set(Math.cos(a) * rr, .01 + (.42 - rr) * .32 * rnd(), Math.sin(a) * rr); m.rotation.set((rnd() - .5) * .9, 0, (rnd() - .5) * .9); g.add(m); }
      const heap = new THREE.Mesh(new THREE.SphereGeometry(.34, 10, 6, 0, 6.28, 0, 1.2), gold); heap.scale.y = .38; heap.position.y = -.02; g.add(heap);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(.05, .025, .13, 8), gold); cup.position.set(.12, .14, -.05); g.add(cup);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .015, 12), dull); plate.position.set(-.16, .09, .1); plate.rotation.set(.6, 0, .3); g.add(plate);
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + rnd() * .4, b = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .22 + rnd() * .12, 5), bone); b.position.set(Math.cos(a) * .62, .02, Math.sin(a) * .62); b.rotation.set(Math.PI / 2, 0, a + (rnd() - .5)); g.add(b); }
      const skull = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), bone); skull.position.set(-.55, .07, -.2); g.add(skull);
      g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      addLight(hx + .5, .7, hy + .5, 1.4, 3.5, 0xffc860, 2);
    }
  }

  // ---------- floor ----------
  const bridgeAt = new Set();   /* (a railed bridge is no place to stand: round-56 panels, railings through members) */
  const underBridge = (x, y, a) => { bridgeAt.add(I(x, y)); const b = buildPiece('bridge', { style: look.under, seed: x * 7 + y }); b.position.set(x + .5, 0, y + .5); b.rotation.y = a * Math.PI / 2; b.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(b); };
  const plane = (x, y, h, span) => { const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); g.translate(x + .5, h, y + .5);
    const uv = g.attributes.uv, pos = g.attributes.position; for (let k = 0; k < uv.count; k++) uv.setXY(k, pos.getX(k) / span, -pos.getZ(k) / span); return g; };
  { const fl = [], lq = [], cols = [];
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (!open(x, y) || holes.has(I(x, y))) continue;
      const wet = G(x, y) === 'liquid'; if (wet && look.wet) continue; if (wet) lq.push([x, y]);   // (a flooded land is water all round: land.js)
      const g = plane(x, y, 0, look.floorSpan || 4); fl.push(g);
      // patchy tone, darker into corners: no tiled sameness across a big cave
      const c = []; for (let k = 0; k < 4; k++) { const px = g.attributes.position.getX(k), pz = g.attributes.position.getZ(k); const v = (.78 + vnoise(px / 3, pz / 3) * .3) * (wet ? look.land ? .8 : .72 : 1); c.push(v, v, v); } cols.push(...c);
      g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); }
    const bridged = look.under && look.straight ? culverts(map, G) : []; for (const [x, y, across2] of bridged) { lq.push([x, y]); underBridge(x, y, across2); }
    if (fl.length) { const ft = look.floor(); const m = new THREE.Mesh(mergeGeometries(fl), new THREE.MeshStandardMaterial({ map: ft, color: look.floorTint, vertexColors: true, roughness: look.station ? .55 : .92, metalness: look.station ? .3 : 0 })); surfaces?.apply(m.material, 'floor'); m.receiveShadow = true; scene.add(m); }
    // liquid: one sheet over the map whose shape comes from a soft, noisy mask of the liquid cells, so pools and channels
    // have ragged shores instead of square edges; a wider, fainter mask darkens the wet ground round them
    if (lq.length) {
      const K = 16, mk = (blur, lo, hi, nz) => { if (look.straight || !look.cave && /^(?:dungeon_temple|dungeon_crypt|building_)/.test(map.set || '')) [blur, lo, hi, nz]   /* (a built temple's or hall's water is a cut basin with straight edges, not a soft puddle) */ = blur > 12 ? [6, .3, .6, .2] : [1.5, .4, .55, .05]; else if (look.land) [blur, lo, hi, nz] = blur > 12 ? [12, .1, .5, .3] : [7, .26, .4, .22]; const c = document.createElement('canvas'); c.width = MW * K; c.height = MH * K; const g = c.getContext('2d');
        g.filter = `blur(${blur}px)`; g.fillStyle = '#fff'; for (const [x, y] of lq) g.fillRect(x * K, y * K, K, K); g.filter = 'none';
        const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
        for (let k = 0; k < a.length; k += 4) { const px = (k / 4) % c.width, py = Math.floor(k / 4 / c.width), v = a[k + 3] / 255 + (vnoise(px / K * 1.7, py / K * 1.7) - .5) * nz, t = Math.min(1, Math.max(0, (v - lo) / (hi - lo))); a[k] = a[k + 1] = a[k + 2] = Math.round(t * t * (3 - 2 * t) * 255); a[k + 3] = 255; }
        g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; };
      const sheet = (mat, h) => { const g = new THREE.PlaneGeometry(MW, MH); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat); m.position.set(MW / 2, h, MH / 2); m.receiveShadow = true; scene.add(m); return m; };
      sheet(new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: look.station || look.land ? .2 : .3, alphaMap: mk(18, .12, .4, .5), depthWrite: false }), .006);
      const lt = look.lava ? owTex('space/lava').clone() : tex('m/water').clone(); lt.repeat.set(MW / 2, MH / 2); lt.needsUpdate = true;
      const lm = look.lava
        ? new THREE.MeshStandardMaterial({ map: lt, emissiveMap: (() => { const e = owTex('space/lava_e').clone(); e.repeat.set(MW / 2, MH / 2); e.needsUpdate = true; return e; })(), emissive: new THREE.Color(0xff7a20), emissiveIntensity: 1.6, roughness: .8 })
        : new THREE.MeshStandardMaterial({ map: lt, color: look.liquid, roughness: .1, metalness: .2, opacity: .9, ...(look.liquidGlow ? { emissive: new THREE.Color(look.liquid), emissiveIntensity: (look.station ? .4 : .45) * look.liquidGlow } : { emissive: new THREE.Color(look.liquid), emissiveIntensity: .18 }) });
      Object.assign(lm, { transparent: true, alphaMap: mk(12, .3, .5, .5), depthWrite: false });
      surfaces?.apply(lm, 'liquid', look.lava ? 1.6 : (look.station ? .4 : .45) * (look.liquidGlow || 0));
      look.liquidMesh = sheet(lm, .014);
      if (!look.cave && !look.lava && /^(?:dungeon_temple|dungeon_crypt|building_)/.test(map.set || '')) { /* a built basin has a low stone kerb where its water meets the floor */ const kl = []; for (const [x, y] of lq) for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) if (G(x + dx, y + dy) === 'floor') kl.push([x + .5 + dx * .46, y + .5 + dy * .46, dx !== 0]); if (kl.length) { const km = new THREE.InstancedMesh(new THREE.BoxGeometry(1.0, .12, .09), look.trimMat, kl.length), d = new THREE.Object3D(); kl.forEach(([x, z, side], i) => { d.position.set(x, .06, z); d.rotation.set(0, side ? Math.PI / 2 : 0, 0); d.updateMatrix(); km.setMatrixAt(i, d.matrix); }); km.castShadow = km.receiveShadow = true; scene.add(km); } }
      if (look.liquidGlow) { const seen = new Set(); for (let y = 0; y < MH; y += 3) for (let x = 0; x < MW; x += 3) { let hit = null; for (let dy = 0; dy < 3 && !hit; dy++) for (let dx = 0; dx < 3 && !hit; dx++) if (G(x + dx, y + dy) === 'liquid') hit = [x + dx, y + dy];
        if (hit && !seen.has(I(...hit))) { seen.add(I(...hit)); addLight(hit[0] + .5, .5, hit[1] + .5, 1.6 * look.liquidGlow, 4, look.liquid, 1); } } }
    }
    // soft shade where floor meets wall
    const grad = (() => { const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d'); const lg = g.createLinearGradient(0, 0, 0, 64); lg.addColorStop(0, 'rgba(0,0,0,0.6)'); lg.addColorStop(.45, 'rgba(0,0,0,0.2)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(0, 0, 4, 64); return new THREE.CanvasTexture(c); })();
    const list = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (G(x, y) !== 'floor' || /^(?:corn|wood|orchard)$/.test(look.land)) continue; for (const [dx, dy, rot] of [[0, -1, 0], [-1, 0, Math.PI / 2], [1, 0, -Math.PI / 2]]) if (solid(x + dx, y + dy)) list.push([x + .5 + dx * .29, y + .5 + dy * .29, rot]); }
    if (list.length) { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, .42), new THREE.MeshBasicMaterial({ map: grad, transparent: true, depthWrite: false }), list.length);
      list.forEach(([x, z, rot], i) => { dummy.position.set(x, .007, z); dummy.rotation.order = 'YXZ'; dummy.rotation.set(-Math.PI / 2, rot, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); dummy.rotation.set(0, 0, 0); scene.add(im); }
  }

  // ---------- an underground place's own pieces: homes, gates, pumps, bridges ----------
  const underCtx = look.under && { scene, map, look, setting: opts.setting, open, solid, G, P, addLight, lights, solids, hash };
  const under = underCtx && furnish(underCtx), hewn = (x, y) => !!under && look.cave && inside(x, y) && under.walled.has(I(x, y));
  if (under && look.cave) growths(underCtx, under.walled);

  // ---------- walls ----------
  // the cutaway: a wall cell at or south of the party's row whose run northward ends in open floor stands in front of
  // the party's view, so it drops to a stub; everything north of the party stands full height
  const frontOf = (x, y, cut) => { if (y < cut) return false; let yy = y; while (yy >= 0 && solid(x, yy)) yy--; return yy >= 0 && open(x, yy) && yy >= cut - 1; };
  let applyCut, wallCap = null; const wallCells = [], grown = look.land && landWalls({ scene, look, MW, MH, G, open, solid, inside, hash, frontOf, stub: STUB, owTex });
  if (grown && !grown.alongside) applyCut = (cut, at) => grown(cut, at);
  else if (look.cave) {
    // sculpted rock: a height field at 4 samples a cell, rising from the open floor's edge to the full wall height
    const S = 4, PAD = look.outdoors ? 9 : 3, high = look.wh || WH, GW = (MW + PAD * 2) * S + 1, GH = (MH + PAD * 2) * S + 1;
    const dist = new Float32Array(GW * GH);   // distance (cells) from each sample to the nearest open cell
    { const near = []; for (let y = -PAD; y < MH + PAD; y++) for (let x = -PAD; x < MW + PAD; x++) if (open(x, y) || hewn(x, y)) near.push([x, y]);
      const R = 3;   // only the first few cells matter: beyond that the rock stands at full height
      dist.fill(R);
      for (const [cx, cy] of near) for (let sy = (cy + PAD - R) * S; sy <= (cy + PAD + 1 + R) * S; sy++) for (let sx = (cx + PAD - R) * S; sx <= (cx + PAD + 1 + R) * S; sx++) {
        if (sx < 0 || sy < 0 || sx >= GW || sy >= GH) continue; const wx = sx / S - PAD, wy = sy / S - PAD;
        const qx = Math.max(cx, Math.min(wx, cx + 1)), qy = Math.max(cy, Math.min(wy, cy + 1)), d = Math.hypot(wx - qx, wy - qy); const k = sy * GW + sx; if (d < dist[k]) dist[k] = d; }
      // inside the open ground the distance runs negative (to the nearest rock), so the rock may bulge a little over the
      // floor's edge and the cave's outline never follows the square cells
      const rockNear = []; for (let y = -PAD; y < MH + PAD; y++) for (let x = -PAD; x < MW + PAD; x++) if (solid(x, y) && !hewn(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => open(x + a, y + b) || hewn(x + a, y + b))) rockNear.push([x, y]);
      const neg = new Float32Array(GW * GH).fill(-1);
      for (const [cx, cy] of rockNear) for (let sy = (cy + PAD - 1) * S; sy <= (cy + PAD + 2) * S; sy++) for (let sx = (cx + PAD - 1) * S; sx <= (cx + PAD + 2) * S; sx++) {
        if (sx < 0 || sy < 0 || sx >= GW || sy >= GH) continue; const k = sy * GW + sx; if (dist[k] > 0) continue; const wx = sx / S - PAD, wy = sy / S - PAD;
        const qx = Math.max(cx, Math.min(wx, cx + 1)), qy = Math.max(cy, Math.min(wy, cy + 1)), d = -Math.hypot(wx - qx, wy - qy); if (d > neg[k]) neg[k] = d; }
      for (let k = 0; k < dist.length; k++) if (dist[k] <= 0) dist[k] = neg[k]; }
    const geo = new THREE.PlaneGeometry(1, 1, GW - 1, GH - 1); geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position, base = new Float32Array(pos.count * 3), heightAt = new Float32Array(pos.count);
    // sample k of the plane runs row by row from the north-west corner, as dist does
    for (let k = 0; k < pos.count; k++) { const sx = k % GW, sy = Math.floor(k / GW), wx = sx / S - PAD, wy = sy / S - PAD, d = dist[k];
      const n = vnoise(wx * 1.7, wy * 1.7), n2 = vnoise(wx * 4.1 + 7, wy * 4.1);
      const o = vnoise(wx * .8 + 11, wy * .8 - 4), t = Math.min(1, Math.max(0, (d + .12 + (o - .5) * .7 + (n - .5) * .25) / .75)), h = t <= 0 ? (d < -.12 ? -.45 : -.06) : high * (t * t * (3 - 2 * t)) * (.9 + n * .18) - .06 + (n2 - .5) * .12 * Math.min(1, t * 3);
      // pushed sideways by the noise so the faces bulge and overhang a little, never in a straight line
      const jx = d > -.3 && d < 1.2 ? (vnoise(wx * 1.6 + 3, wy * 1.6) - .5) * .5 : 0, jz = d > -.3 && d < 1.2 ? (vnoise(wx * 1.6, wy * 1.6 + 5) - .5) * .5 : 0;
      base[k * 3] = wx + jx; base[k * 3 + 1] = h; base[k * 3 + 2] = wy + jz; heightAt[k] = h; }
    const colors = new Float32Array(pos.count * 3); geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const rockMat = triplanar(new THREE.MeshStandardMaterial({ map: look.wall(), color: look.wallTint, vertexColors: true, roughness: .95, flatShading: true,
      ...(look.wallE ? { emissiveMap: look.wallE(), emissive: new THREE.Color(0xff5a18), emissiveIntensity: .32 } : {}) }), look.wallScale || .5);
    surfaces?.apply(rockMat, 'wall'); rockMat.userData.cutSquash = true;   /* (turned, the rock before the party is pressed down to a stub, as the cut does from the south) */
    const rockMesh = new THREE.Mesh(geo, rockMat);
    rockMesh.castShadow = rockMesh.receiveShadow = true; scene.add(rockMesh);
    const cellRow = (k) => Math.floor(Math.floor(k / GW) / S) - PAD, cellCol = (k) => Math.floor((k % GW) / S) - PAD;
    applyCut = (cut) => {
      for (let k = 0; k < pos.count; k++) { let h = heightAt[k];
        // the cut: any sample of a rock cell in front of the party is held down to a rough stub
        if (h > STUB) { const cx = cellCol(k), cy = cellRow(k); if (cy >= cut && (frontOf(cx, cy, cut) || frontOf(cx, cy - 1, cut) && cy - 1 >= cut)) h = STUB + (vnoise(base[k * 3] * 3, base[k * 3 + 2] * 3) - .5) * .14; }
        pos.setXYZ(k, base[k * 3], h, base[k * 3 + 2]); }
      geo.computeVertexNormals();
      // texture laid on whichever way each face looks (top from above, walls from the side), and the tops of solid rock dark
      const nrm = geo.attributes.normal;
      for (let k = 0; k < pos.count; k++) { const x = pos.getX(k), y = pos.getY(k), z = pos.getZ(k), nx = Math.abs(nrm.getX(k)), ny = Math.abs(nrm.getY(k));
        const top = look.outdoors ? 1 : y > WH * .82 ? .28 : y > STUB * .9 && y < STUB * 1.3 && ny > .8 ? .45 : 1, v = top * (.85 + vnoise(x * 1.3, z * 1.3) * .25); colors[k * 3] = v; colors[k * 3 + 1] = v; colors[k * 3 + 2] = v * 1.03; }
      pos.needsUpdate = geo.attributes.color.needsUpdate = true; geo.computeBoundingSphere();
    };
    // crystals grown out of the cave's walls
    if (look.wallCrystals) for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (G(x, y) !== 'floor' || !solid(x, y - 1) || hash(x, y, 9) > .22 || P(x, y) >= 0) continue;
      const g = new THREE.Group(), c = hash(x, y, 4) < .5 ? 0xb070ff : 0x40e8d0, m = new THREE.MeshStandardMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: 1, roughness: .2, flatShading: true });
      for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.ConeGeometry(.05 + hash(x, i) * .05, .3 + hash(i, y) * .4, 5), m); o.position.set((hash(x, y, i) - .5) * .6, .15, -.45); o.rotation.set(.5 + hash(x + i, y) * .4, 0, (hash(x, y + i) - .5) * .9); g.add(o); }
      g.position.set(x + .5, 0, y + .5); scene.add(g); addLight(x + .5, .5, y + .3, 1.1, 3, c, 1); }
  } else {
    const walls = wallCells; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (G(x, y) === 'wall' || (solid(x, y) && [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([dx, dy]) => open(x + dx, y + dy)))) walls.push([x, y]);
    // a solid block shut inside the map (between rooms, not the ground round the plan) is masonry like the walls, never a dark slab
    // (round-13 to 17 panels: black rectangles inside the outline)
    { const out = new Uint8Array(MW * MH), q = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if ((x === 0 || y === 0 || x === MW - 1 || y === MH - 1) && solid(x, y) && G(x, y) !== 'wall') { out[y * MW + x] = 1; q.push([x, y]); }
      while (q.length) { const [x, y] = q.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= MW || ny >= MH || out[ny * MW + nx] || !solid(nx, ny) || G(nx, ny) === 'wall') continue; out[ny * MW + nx] = 1; q.push([nx, ny]); } }
      const have = new Set(walls.map(([x, y]) => y * MW + x)); for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (solid(x, y) && !out[y * MW + x] && !have.has(y * MW + x)) walls.push([x, y]); }
    const tw = look.wall();
    const wm = (h) => {
      const t = look.bays ? tw : tw.clone();
      if (!look.bays) { t.repeat.set(look.wallRep ?? (look.station ? 1 : .5), look.wallRep ? h * look.wallRep : look.eastern || house ? h / WH : (look.station ? h : h / 2)); t.needsUpdate = true; }
      const m = new THREE.MeshStandardMaterial({ map: t, color: look.wallTint, roughness: look.station ? .55 : .9, metalness: look.station ? .35 : 0 });
      // Three different three-cell bays; world UVs keep panels continuous across wall cells and cutaways.
      if (look.bays) {
        m.onBeforeCompile = (sh) => {
          sh.vertexShader = sh.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>
            vec3 bayP = (instanceMatrix * vec4(position, 1.)).xyz;
            vMapUv = vec2(abs(normal.x) > .5 ? bayP.z / 9. : bayP.x / 9., bayP.y / ${WH});`);
        };
        m.customProgramCacheKey = () => 'dungeon-bays';
      }
      return m;
    };
    const capT = tex('m/wallcap').clone(); capT.repeat.set(.5, .5); capT.needsUpdate = true;
    const capMat = new THREE.MeshStandardMaterial({ map: capT, color: look.cap, roughness: 1 });
    surfaces?.apply(capMat, 'wall');
    const mk = (h, cap = capMat, flat = false) => { const m = wm(h); surfaces?.apply(m, 'wall'); const plainTop = flat || look.station || look.fixture === 'strip' || house && house.kit !== 'eastern' && !look.eastern;   /* (a panel wall or a plastered house is capped plain, not with stone blocks: round-14/15 panels) */ const top = new THREE.MeshStandardMaterial({ map: flat ? grainT : plainTop ? null : capT, metalness: look.station ? .2 : 0, color: new THREE.Color(look.wallTint ?? 0xb0a898).multiplyScalar(flat ? .13 : look.station || look.fixture === 'strip' ? .06 : plainTop ? .09 : cap === capMat ? .5 : .6), roughness: 1, emissive: new THREE.Color(0x0e0d0b) });   /* (plain stone in the wall's hue, a step darker: never the face's pattern (round-13 panels: lattice, wallpaper and dado read as camouflage on top) nor a black lid (round-11)) */ const topF = flat ? flatTop : top;   /* (the set's own wall stuff seen from above, unlit at about half the face: round-23 panels, earth tops merged with the void and brown soil over steel) */   /* (unlit, so no blue ambient cast: round-22 panels, slate tops over brick) */ const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, h, 1), [m, m, topF, topF, m, m], Math.max(1, walls.length)); im.castShadow = im.receiveShadow = true; scene.add(im); return im; };
    const slabTop = /^(?:cyber|space|post_apo|modern)/.test(opts.setting || '') && (!!look.under || /sewer/.test(map.set || ''));   /* (metal and concrete walls get a plain slab top with a joint each tile, brick and stone a coursed one: round-30 panels, brick on steel) */
    const grainT = (() => { const N = 64, d = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { const x = i % N, y = (i - x) / N, row = y >> 3, bx = (x + (row & 1) * 8) >> 4, joint = slabTop ? y === 32 || x === 32 :   /* (one slab per tile, its joints half a tile off the floor grid: round-31 panels, walls read as walkways) */ (y & 7) === 0 || ((x + (row & 1) * 8) & 15) === 0, v = joint ? 140 : 165 + Math.floor((slabTop ? hash((x + 32) >> 6, (y + 32) >> 6, 74) * .4 : hash(bx, row, 73)) * 45 + (hash(x, y, 71) * .6 + hash(x >> 2, y >> 2, 72) * .4) * 45);   /* (a coursed top: blocks in running bond with dark joints, each block its own tone: round-29 panels, a flat blank slab with no texture) */ d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255; } const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 1); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; })();   /* (a faint grain, no joints: round-22 panels, untextured grey blockout) */
    const flatTop = new THREE.MeshBasicMaterial({ map: grainT, color: new THREE.Color(look.wallTint ?? 0xb0a898).multiplyScalar(.12) });   /* (the set's own wall colour seen from above, unlit at about 45% of the face, a faint grain and no joints: round-23 panels, earth tops merged with the void, soil over steel) */
    wallCap = flatTop; const lipMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(look.wallTint ?? 0xb0a898).multiplyScalar(.2) });   /* (the lip: the top's own colour a shade lighter, no colour of its own: round-30 panels, teal and cold grey rims) */
    const avgOf = (t, tint) => { const im = t?.image; if (!im || !(im.width > 0)) return null; const cv = document.createElement('canvas'); cv.width = cv.height = 8; const cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, 8, 8); const d = cx.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0; for (let k = 0; k < d.length; k += 4) { r += d[k]; g += d[k + 1]; b += d[k + 2]; } const n = d.length / 4; return new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace).multiply(new THREE.Color(tint ?? 0xffffff)); };
    let floorT = null; try { floorT = look.floor?.(); } catch { floorT = null; }
    let tintWait = 0; const tintTop = () => { try { const w = avgOf(tw, look.wallTint); if (!w) return false; const f0 = avgOf(floorT, look.floorTint); if (!f0 && floorT && ++tintWait < 40) return false; /* (wait for the floor texture too: round-67 panels, sewer tops flipped light/dark between runs when the floor loaded after the wall) */ const f = f0 || w; const c = w.clone(); const L = (k) => k.r * .3 + k.g * .59 + k.b * .11, lum = L(c); c.setRGB(lum + (c.r - lum) * 1.25, lum + (c.g - lum) * 1.25, lum + (c.b - lum) * 1.25); const want = Math.max(.07, Math.min(lum * .55, L(f) * .9, .13)); c.multiplyScalar(want / Math.max(lum, .002));   /* (round-33 panels: capped at .07 the tops fell to a fifth of the lit face and into the void; a floor of .07, saturation a little over the texture's to match the lit face) */   /* (the wall's own hue and saturation, no lamp tint or push; at about half the face and always under the floor beside it: round-32 panels, orange tops brighter than the floor, khaki on grey concrete) */ flatTop.color.copy(c); lipMat.color.copy(c).multiplyScalar(1.5); return true; } catch { return true; } };
    if (!tintTop()) { let tries = 0; const iv = setInterval(() => { if (tintTop() || ++tries > 40) clearInterval(iv); }, 100); }
    let fillCut = null; const tall = mk(WH), stub = mk(STUB), tallD = mk(WH, capMat, true), stubD = mk(STUB, capMat, true),   /* (a cut stub keeps the same top as the uncut wall beside it: round-28 panels, brown tiles on metal and two styles in one frame) */ deepI = new Set(), zero = new THREE.Matrix4().makeScale(0, 0, 0);   /* (solid ground inside the map: one flat matte top, no per-cell coping; the coping stays only on cells facing a room: round-19 to 21 panels) */
    const setW = (A, D, i, mx) => { const d = deepI.has(i); A.setMatrixAt(i, d ? zero : mx); D.setMatrixAt(i, d ? mx : zero); };
    { const c = new THREE.Color(); const deep = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!solid(x + dx, y + dy)) return false; return true; };   /* (a cell with no floor round it is solid ground, dark and flat; only the edge keeps its coping as a lip: round-19 panels, cap tiles over half the frame) */
      walls.forEach(([x, y], i) => { const h = hash(x, y, 1), h2 = hash(x, y, 2), v = .8 + h * .2; if (!look.station && (deep(x, y) || !house && !look.eastern)) deepI.add(i);   /* (lone piers too: their old cap read as timber planks, round-24 panels) */   /* (a dungeon's solid ground: every top flat and matte, a thin lip in the wall's colour only on edges facing a room: round-21 panels, a ring of bevelled caps round each block) */ c.setRGB(v * (1 - h2 * .05), v, v * (1 + (h2 - .5) * .06)); tall.setColorAt(i, c); stub.setColorAt(i, c); if (deepI.has(i)) { const d = deep(x, y) ? .9 : 1;   /* (only a faint step: round-31 panels, hard dark rectangles read as stains) */ c.setRGB(d, d, d); }   /* (the inside of a solid mass a step darker, the coursed edge at full tone: round-30 panels, big blocks read as walkable terraces) */ tallD.setColorAt(i, c); stubD.setColorAt(i, c); }); }   /* (one tone across a block, no per-cell steps: round-22 panels) */
    // the dark mass of rock round the dungeon: full height behind (north), stub height in front, so the frame never shows void
    { // the solid ground round a carved crypt, sewer or ruin is earth, not floor tiles: a plain dark mass (dungeon panel
      // 2026-12-31: the tiled cap read as a second floor of dark squares)
      const earth = !look.station && (house || /^dungeon_/.test(map.set)), F = 40;
      const fm = earth ? new THREE.MeshBasicMaterial({ map: grainT, color: new THREE.Color(look.wallTint ?? 0xb0a898).multiplyScalar(.13) })   /* (lifted from .035: round-60 to 72 panels, 40-60% of dark frames near black) */   /* (unlit, one even tone on top and sides: round-15 panels saw the lit sides as ghost outlines) */   /* (flat, no slabs or mortar: round-14 panels read the tiled fill as a paved roof) */   /* (the wall's hue, dark, never black: round-13 panels, black rectangles where a cut opened a solid block) */ : new THREE.MeshStandardMaterial({ map: capT, color: look.cap, roughness: 1 });
      surfaces?.apply(fm, 'wall');
      const slab = (x0, z0, x1, z1, h) => { const g = new THREE.BoxGeometry(x1 - x0, h, z1 - z0); const m = new THREE.Mesh(g, fm); m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); scene.add(m); };   /* (solid, not a lid: a lid left a black wedge where a high one met a low one, round-14 to 18 panels) */
      const hi = [], lo = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (!solid(x, y) || walls.some(([a, b]) => a === x && b === y)) continue; let hides = false; for (let k = 1; k <= 3 && !hides; k++) if (open(x, y - k) || open(x - 1, y - k) || open(x + 1, y - k)) hides = true; (hides ? lo : hi).push([x, y]); }
      for (const [list, h] of [[hi, WH], [lo, STUB]]) { if (!list.length) continue; const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, -.5, 0); const im = new THREE.InstancedMesh(g, fm, list.length); const put = (low) => list.forEach(([x, y], i) => { const top = h === WH && !low(x, y) ? WH : STUB; dummy.position.set(x + .5, top, y + .5); dummy.scale.set(1, top, 1); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); dummy.scale.setScalar(1); }); put(() => false); scene.add(im);
        if (h === WH) fillCut = (cut, at) => { put((x, y) => at && y >= cut && Math.abs(x - at.x) <= 8 && y - (at.s ?? cut) <= 7); im.instanceMatrix.needsUpdate = true; }; }   /* (solid blocks, not lids: a block dropped by the cut beside one left standing shows its side, never a black notch: round-14 panels) */   /* (a solid block opened by the cut drops to stub height with its walls, never a lid floating over a void) */
      slab(-F, -F, MW + F, 0, WH); slab(-F, 0, 0, MH, WH); slab(MW, 0, MW + F, MH, WH); slab(-F, MH, MW + F, MH + F, STUB); }
    // what hangs on the walls: sconces (old stone), light strips and pipes (stations); hidden with their wall when cut down
    const deco = new Map(), onWall = (x, y, o) => { const k = I(x, y); if (!deco.has(k)) deco.set(k, []); deco.get(k).push(o); return o; };
    for (const [x, y, o] of cutDoors) onWall(x, y, o);
    const trim = look.station ? plain(0x30343c, { metal: .5, rough: .5 }) : look.trimMat;
    { const lipM = lipMat;   /* (a lit front edge on the top: round-29 panels) */   /* (unlit, the wall's hue, never brighter than the lit floor: round-22 panels, a pale outline) */ const wallI = new Map(walls.map(([x, y], i) => [I(x, y), i]));
      for (const [x, y] of walls) { if (!deepI.has(wallI.get(I(x, y))) || [[0, 1], [0, -1], [1, 0], [-1, 0]].filter(([dx, dy]) => solid(x + dx, y + dy)).length <= 1) continue;   /* (no frame round a lone pier or a column) */ for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { if (!open(x + dx, y + dy)) continue;
        const o = box(dx ? .1 : 1, .035, dx ? 1 : .1, lipM, x + .5 + dx * .45, WH + .017, y + .5 + dy * .45, scene); onWall(x, y, o); } } }
    if (!under) for (const [x, y] of walls) if (open(x, y + 1)) { onWall(x, y, box(1, .12, .06, trim, x + .5, .06, y + 1.03, scene)); onWall(x, y, box(1, .07, .08, trim, x + .5, WH - .035, y + 1.04, scene)); }
    if (!house && (look.bays || look.eastern || look.fixture)) {
      const frameMat = look.eastern ? plain(0x8c302a, { rough: .72 }) : plain(0x303f4d, { metal: .5, rough: .6 });
      const routeMat = look.derelict ? plain(0x3a3a34, { rough: .9 }) : plain(look.neon ? 0xd04aa8 : 0x69b3bd, { rough: .65 });
      for (const [x, y] of walls) for (const [dx, dy, rot] of [[0, 1, 0], [1, 0, Math.PI / 2], [-1, 0, -Math.PI / 2], [0, -1, Math.PI]]) {
        if (!open(x + dx, y + dy)) continue;
        const g = new THREE.Group(), along = dx ? y : x;
        g.position.set(x + .5 + dx * .5, 0, y + .5 + dy * .5); g.rotation.y = rot; scene.add(g); onWall(x, y, g); if (dy === 1) fixes.push(g);   /* (single fittings only, never continuous strips or trim: round-91 panel) */
        if (look.eastern) templeBay(g, along % 3 === 0, sub.variant);
        else if (look.bays) {
          box(1, .18, .08, frameMat, 0, .09, .03, g);
          box(1, .14, .1, frameMat, 0, WH - .07, .03, g);
          if (along % 3 === 0) {
            box(.16, WH, .16, frameMat, -.42, WH / 2, .06, g);
            box(.24, .3, .2, frameMat, -.42, WH - .15, .06, g);
          }
          box(.88, .04, .02, routeMat, 0, .22, .08, g);
          box(1, .008, .06, routeMat, 0, .02, .15, g);
        } else {
          // Continuous conduit and junction boxes belong to the electric sewer fixtures.
          box(1, .035, .035, frameMat, 0, 2.05, .06, g);
          if (along % 5 === 0) box(.14, .18, .08, frameMat, 0, 2.02, .06, g);
        }
      }
    }
    // light follows who is there (dungeon panel 2026-12-31): in a planned building the rooms its holders use (hall,
    // chambers, kitchen, chapel, the heart) keep their torches lit; most others burnt out long ago
    const LIVED = /hall|chamber|solar|kitchen|chapel|sanctuary|nave|barracks|guard|gaoler|family crypt|study|parlour/i;
    const roomAt = (x, y) => (map.rooms || []).findIndex((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
    const coldTorch = (x, y) => { if (!house) return false; const i = roomAt(x, y); if (i < 0) return hash(x, y, 61) < .6; return !LIVED.test(map.roomNames?.[i] || '') && hash(i, map.seed % 89, 62) < .7; };
    /* sconce(x, y, face): a fitting on the wall behind floor cell x, y. Face s hangs on a wall to the north and faces the
       camera's usual side; n, e and w hang on the other walls for a turned view and show only while the camera looks at
       them (faceView). The body is written for face s; lights made in it are turned to the face afterwards. */
    const placed = {}, sconce = (x, y, face = 's') => { const g = new THREE.Group(); g.position.set(x + .5, 0, y + .02); scene.add(g); if (face === 's') fixes.push(g); g.userData.face = face; g.userData.wall = face === 'n' ? [x, y + 1] : face === 'e' ? [x - 1, y] : face === 'w' ? [x + 1, y] : [x, y - 1]; faced.push(g); const n0 = lights.length;
      if (look.under && !look.station && (/^(?:modern|post_apo)/.test(opts.setting || '') && hash(x, y, 65) < .85 || /^the_1920s/.test(opts.setting || '') && hash(x, y, 66) < .55)) {   /* (1920s: about half the bulbs blown, so a frame never holds a row of glaring sconces: round-19 panel) */ wallLamp(g, look); g.traverse((o) => { if (o.isSprite) o.visible = false; else if (o.material?.emissive) { o.material = o.material.clone(); o.material.emissiveIntensity = 0; } }); g.position.z = y; }   // dead power below a ruin of today (round-8 panels)
      else if (look.under) { const [lx, ly, lz, pw, dist, col] = wallLamp(g, look); if (/^the_1920s/.test(opts.setting || '')) g.traverse((o) => { if (o.isSprite) { o.material = o.material.clone(); o.material.opacity *= .3; } else if (o.material?.emissive && o.material.emissiveIntensity > 0) { o.material = o.material.clone(); o.material.emissiveIntensity *= .35; } }); g.position.z = y;   /* (round-34 panel: the glow round the crypt sconce in close-ups) */ addLight(x + .5 + lx, ly, y + lz, /^the_1920s/.test(opts.setting || '') ? pw * .6 : pw + .3, dist, col, 2);   /* (1920s: the lit ones dimmer too, round-27 to 31 panels, glow round each sconce) */ lights[lights.length - 1].wall = [x, y - 1]; }
      else if (house && ['lamp', 'neon', 'panel'].includes(look.fixture)) { const dead = house.derelict && hash(x, y, 63) < .96 || /^the_1920s/.test(opts.setting || '') && hash(x, y, 66) < .55; houseLamp(g, look.fixture, look.lamp, dead);   /* (1920s house lamps half out too: round-21 panel, manor glare) */ if (!dead) { addLight(x + .5, 1.75, y + .5, /^the_1920s/.test(opts.setting || '') ? 1.3 : 2, 5.5, look.lamp, 2); lights[lights.length - 1].wall = [x, y - 1]; } }   // (a derelict building's power is mostly off)
      else if (look.fixture) {
        wallFixture(g, look.fixture, look.lamp, look.fixture === 'strip'); const blown = /^the_1920s/.test(opts.setting || '') && hash(x, y, 66) < .55;   /* (1920s: about half the bulbs blown, the rest at half glow: round-19/20 panels, glare) */
        if (/^the_1920s/.test(opts.setting || '')) g.traverse((o) => { if (o.isSprite) { o.material = o.material.clone(); o.material.opacity *= blown ? 0 : .45; } else if (o.material?.emissive && o.material.emissiveIntensity > 0) { o.material = o.material.clone(); o.material.emissiveIntensity *= blown ? 0 : .5; } });
        if (!blown && !(house?.derelict && hash(x, y, 64) < .96)) { addLight(x + .5, 1.75, y + (look.fixture === 'lantern' ? .32 : .65), look.fixture === 'bulb' ? 2.4 : 2, 5.5, look.lamp, 2); lights[lights.length - 1].wall = [x, y - 1]; }
        if (look.fixture === 'strip') { addLight(x + .78, 1.46, y + .3, .45, 2, 0xe65948); lights[lights.length - 1].wall = [x, y - 1]; }
      }
      else if (look.station) { const dead = look.derelict && hash(x, y, 88) < .5; const s = new THREE.Mesh(new THREE.BoxGeometry(.7, .06, .04), new THREE.MeshStandardMaterial({ color: look.strips, emissive: new THREE.Color(look.strips), emissiveIntensity: dead ? 0 : .8 })); s.position.set(0, 1.85, .02); g.add(s); if (!dead) addLight(x + .5, 1.8, y + .3, 1.6, 5.5, look.strips, 2); }
      else { const ir = plain(0x2a2628, { metal: .5, rough: .5 }); box(.06, .3, .06, ir, 0, 1.45, .06, g); box(.12, .05, .14, ir, 0, 1.6, .1, g);
        if (coldTorch(x, y) || /^(?:modern|post_apo)/.test(opts.setting || '') || /^the_1920s/.test(opts.setting || '') && hash(x, y, 66) < .55) box(.07, .12, .07, plain(0x1e1814, { rough: 1 }), 0, 1.68, .1, g);   // a burnt-out stub: nobody tends this room
        else { const tw2 = /^the_1920s/.test(opts.setting || ''); flame(g, 0, 1.64, .1, tw2 ? .35 : .8); addLight(x + .5, 1.8, y + (tw2 ? .7 : .25), tw2 ? 1.15 : 2.8,   /* (1920s: the light stands off the wall so the plaster beside the flame does not burn white: round-34 panel) */ 5.5, look.lamp, 2); } }
      if (face !== 's') { const inset = g.position.z - y, [cx0, cz0, rot, wx, wy] = face === 'n' ? [x + .5, y + 1 - inset, Math.PI, x, y + 1] : face === 'e' ? [x + inset, y + .5, Math.PI / 2, x - 1, y] : [x + 1 - inset, y + .5, -Math.PI / 2, x + 1, y];
        g.position.set(cx0, 0, cz0); g.rotation.y = rot; const c = Math.cos(rot), sn = Math.sin(rot);
        for (let i = n0; i < lights.length; i++) { const L = lights[i], lx = L.x - (x + .5), lz = L.z - (y + inset); L.x = cx0 + lx * c + lz * sn; L.z = cz0 - lx * sn + lz * c; L.face = face; L.wall = [wx, wy]; } }
      else for (let i = n0; i < lights.length; i++) { lights[i].face = 's'; if (!lights[i].wall) lights[i].wall = [x, y - 1]; }
      return g; };
    /* dungeon step 7: a pitch-dark room has no lit fitting at all; only the party's own light shows it */
    const darkRooms = (opts.dark || []).map((i) => map.rooms?.[i]).filter(Boolean), darkAt = (x, y) => darkRooms.some((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
    for (let y = 1; y < MH; y++) for (let x = 0; x < MW; x++) { if (darkAt(x, y) || G(x, y) !== 'floor' || !solid(x, y - 1) || P(x, y) >= 0 || under?.walled.has(I(x, y - 1))) continue; const key = y, prev = placed[key] = placed[key] || [];
      if (prev.some((px) => Math.abs(px - x) < 5)) continue; if (!solid(x - 1, y - 1) || !solid(x + 1, y - 1)) continue; onWall(x, y - 1, sconce(x, y)); prev.push(x); }
    /* the other three walls, for a turned view: the same spacing and rules, turned */
    for (const [face, bx, by] of [['n', 0, 1], ['e', -1, 0], ['w', 1, 0]]) { const seen = {};
      for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) { if (darkAt(x, y) || G(x, y) !== 'floor' || !solid(x + bx, y + by) || P(x, y) >= 0 || under?.walled.has(I(x + bx, y + by))) continue;
        if (!solid(x + bx - by, y + by - bx) || !solid(x + bx + by, y + by + bx)) continue; const line = bx ? 'c' + x : 'r' + y, along = bx ? y : x, prev = seen[line] = seen[line] || [];
        if (prev.some((p) => Math.abs(p - along) < 5)) continue; onWall(x + bx, y + by, sconce(x, y, face)); prev.push(along); } }
    // doorways: where a corridor meets a room through a one-cell gap, a frame of the set's own (a stone arch with its
    // iron gate swung open, a sewer arch with the grate raised, a temple's gilded lintel, a station's hazard-striped
    // bulkhead); hidden with the wall it stands in when the cutaway drops that wall
    { const inRoom = (x, y) => (map.rooms || []).some((r) => x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h);
      const iron = plain(0x2a2628, { metal: .6, rough: .5 }), rust = plain(0x5a3a28, { metal: .5, rough: .7 }), gold = plain(0xc8a040, { metal: .7, rough: .35 });
      const temple = map.set === 'dungeon_temple', sewer = map.set === 'dungeon_sewer' && !look.land, hatch = sewer && /^(?:cyber|space|post_apoc)/.test(opts.setting || ''), rusty = hatch && /^post_apoc/.test(opts.setting || '');   /* (the wasteland's is a rusted flood gate: round-90 panel) */   /* (a sci-fi drain gets a blast hatch, not a wooden arch and portcullis: round-60 to 88 panels) */
      const frame = look.eastern ? plain(0x8c302a, { rough: .72 }) : hatch ? new THREE.MeshStandardMaterial(rusty ? { color: 0x9a948c, roughness: .9, emissive: 0x24221e } : { color: 0x9aa2ac, metalness: .3, roughness: .45, emissive: 0x3a4048 }) : look.station ? plain(0x3a4048, { metal: .6, rough: .45 }) : look.trimMat;   /* (the hatch frame lit to the wall panels' value, not a black hood: round-90 panel) */
      const doorAt = (x, y, ns) => { const g = new THREE.Group(); g.position.set(x + .5, 0, y + .5); g.rotation.y = ns ? 0 : Math.PI / 2; scene.add(g);
        if (house) { houseDoor(g, house, { ajar: true }); return g; }
        const H = look.station ? 1.95 : 1.75, jw = look.station ? .14 : .18;
        for (const s of [-1, 1]) box(jw, H, .26, frame, s * (.5 - jw / 2), H / 2, 0, g);
        box(1, look.station ? .2 : .26, .3, frame, 0, H + (look.station ? .1 : .13), 0, g);
        if (look.station) {
          if (look.bays) {
            box(.95, .012, .24, plain(0x7a929d, { metal: .4, rough: .7 }), 0, .018, 0, g);
            for (const side of [-1, 1]) box(.06, H * .72, .025, plain(0x71c0c9), side * .37, H * .52, .16, g);
          }
          for (let i = 0; i < 6; i++) box(.15, .06, .02, plain(i % 2 ? 0x1a1a1a : 0xe8c020, { rough: .6 }), -.375 + i * .15, H + .1, .16, g);
          const st = new THREE.Mesh(new THREE.BoxGeometry(.5, .03, .02), new THREE.MeshStandardMaterial({ color: look.strips, emissive: new THREE.Color(look.strips), emissiveIntensity: .9 })); st.position.set(0, H - .03, .14); g.add(st);
          for (const s of [-1, 1]) box(.06, H * .9, .2, plain(0x6a727c, { metal: .6, rough: .4 }), s * (.5 - jw - .03), H * .45, 0, g); }
        else if (look.eastern) {
          box(1.12, .12, .34, frame, 0, H + .28, 0, g);
          for (const side of [-1, 1]) box(.2, .12, .34, frame, side * .48, H + .37, 0, g);
          box(.72, .08, .3, frame, 0, .04, 0, g);
          box(.76, .025, .32, gold, 0, .092, 0, g);
        }
        else if (temple) { box(1.06, .07, .34, gold, 0, H + .02, 0, g); box(.3, .14, .04, gold, 0, H + .14, .16, g); for (const s of [-1, 1]) box(jw + .04, .08, .3, gold, s * (.5 - jw / 2), .04, 0, g); }
        else if (rusty) { const door = new THREE.MeshStandardMaterial({ color: 0x6e645a, metalness: .35, roughness: .75, emissive: 0x1c1814 }), rib = plain(0x5a4a3e, { metal: .4, rough: .8 }), bolt = plain(0x8a8278, { metal: .5, rough: .5 });   /* grey-brown steel on a concrete surround, vertical bolted ribs and a wheel (round-91/92 panels: it read as a plank shutter) */
          box(.66, H - .05, .06, door, 0, (H - .05) / 2, -.02, g); for (const x of [-.22, 0, .22]) { box(.06, H - .2, .06, rib, x, (H - .2) / 2 + .05, .03, g); for (const yy of [.3, .9, 1.4]) box(.05, .05, .02, bolt, x, yy, .07, g); } box(.7, .06, .07, rib, 0, H - .25, .03, g); box(.7, .06, .07, rib, 0, .35, .03, g);
          const wheel = new THREE.Mesh(new THREE.TorusGeometry(.13, .022, 6, 14), plain(0x8a3a24, { metal: .4, rough: .6 })); wheel.position.set(0, .95, .11); g.add(wheel); box(.26, .03, .03, rib, 0, .95, .11, g); box(.03, .26, .03, rib, 0, .95, .11, g); }
        else if (hatch) { const door = new THREE.MeshStandardMaterial({ color: 0x7a828c, metalness: .3, roughness: .5, emissive: 0x262a30 }); box(.72, .5, .06, door, 0, H - .28, -.02, g); for (let i = 0; i < 6; i++) box(.12, .09, .015, new THREE.MeshStandardMaterial({ color: i % 2 ? 0x1a1a1a : 0xf0c820, roughness: .6, emissive: i % 2 ? 0 : 0x403008 }), -.3 + i * .12, H - .5, .02, g); for (const s of [-1, 1]) { box(.05, H * .9, .16, plain(0x6a727c, { metal: .6, rough: .4 }), s * .28, H * .45, 0, g); box(.08, .08, .04, plain(0x2a2e34, { metal: .6, rough: .4 }), s * .24, H - .1, .04, g); } const lamp = new THREE.Mesh(new THREE.BoxGeometry(.22, .09, .04), new THREE.MeshStandardMaterial({ color: 0xd01008, emissive: new THREE.Color(0xe01008), emissiveIntensity: 1.1 })); lamp.position.set(0, H + .13, .17); g.add(lamp); }   /* blast door raised into the head, hazard stripe on its lip, guide rails and a red warning lamp */
        else if (sewer) { for (let i = 0; i < 6; i++) box(.03, .42, .03, rust, -.3 + i * .12, H - .2, .1, g); box(.66, .04, .04, rust, 0, H - .38, .1, g); }
        else if (!look.under) { const gate = new THREE.Group(); gate.position.set(-.5 + jw, 0, .12); gate.rotation.y = -1.35; g.add(gate);   // hung on the left jamb, swung back
          for (let i = 0; i < 5; i++) box(.03, 1.45, .03, iron, .06 + i * .13, .76, 0, gate); for (const yy of [.3, 1.2]) box(.6, .04, .03, iron, .32, yy, 0, gate); }
        return g; };
      // Generated station corridors can be two to four cells wide. Frame the mouth at a room edge,
      // using the same open cells; the painted threshold and jambs are decoration, never new solids.
      if (look.bays) for (const room of map.rooms || []) {
        for (const [sx, sy, dx, dy, count, ns] of [
          [room.x, room.y - 1, 1, 0, room.w, true],
          [room.x, room.y + room.h, 1, 0, room.w, true],
          [room.x - 1, room.y, 0, 1, room.h, false],
          [room.x + room.w, room.y, 0, 1, room.h, false],
        ]) for (let start = 0; start < count;) {
          if (G(sx + start * dx, sy + start * dy) !== 'floor') { start++; continue; }
          let end = start;
          while (end < count && G(sx + end * dx, sy + end * dy) === 'floor' && P(sx + end * dx, sy + end * dy) < 0) end++;
          const span = end - start, x = sx + start * dx, y = sy + start * dy;
          if (span >= 2 && span <= 4 && solid(x - dx, y - dy) && solid(sx + end * dx, sy + end * dy)) {
            const portal = doorAt(x + dx * (span - 1) / 2, y + dy * (span - 1) / 2, ns);
            portal.scale.x = span;
            onWall(x - dx, y - dy, portal); onWall(sx + end * dx, sy + end * dy, portal);   /* (hidden when either jamb's wall is cut: red jambs left standing, eastern panels) */
          }
          start = Math.max(start + 1, end);
        }
      }
      const doors = [];
      for (let y = 1; y < MH - 1; y++) for (let x = 1; x < MW - 1; x++) { if (G(x, y) !== 'floor' || P(x, y) >= 0 || linkAt.has(I(x, y)) || inRoom(x, y) || doors.some(([a, b]) => Math.abs(a - x) + Math.abs(b - y) < 2)) continue;
        if (solid(x - 1, y) && solid(x + 1, y) && open(x, y - 1) && open(x, y + 1) && (inRoom(x, y - 1) || inRoom(x, y + 1)) || solid(x, y - 1) && solid(x, y + 1) && open(x - 1, y) && open(x + 1, y) && (inRoom(x - 1, y) || inRoom(x + 1, y))) doors.push([x, y]); else continue;
        if (solid(x - 1, y) && solid(x + 1, y) && open(x, y - 1) && open(x, y + 1) && (inRoom(x, y - 1) || inRoom(x, y + 1))) onWall(x + 1, y, onWall(x - 1, y, doorAt(x, y, true)));
        else if (solid(x, y - 1) && solid(x, y + 1) && open(x - 1, y) && open(x + 1, y) && (inRoom(x - 1, y) || inRoom(x + 1, y))) onWall(x, y - 1, onWall(x, y + 1, doorAt(x, y, false))); } }
    // a sewer room's gutter: a narrow channel of slow water down its long axis, kerbed, with a plank across it now and then
    if (look.gutter) { const wt = rep(tex('m/water'), 2, .4);
      const wm = new THREE.MeshStandardMaterial({ map: wt, color: 0x6a7a50, roughness: .08, metalness: .3, emissive: new THREE.Color(0x182410), emissiveIntensity: .6 }), kerb = look.trimMat, plank = M('wood', { color: 0x8a6a48 });
      for (const r of map.rooms || []) { const along = r.w >= r.h, L = along ? r.w : r.h; if (L < 4) continue;
        const cx = r.x + r.w / 2, cz = r.y + r.h / 2, g = new THREE.Group(); g.position.set(cx, 0, cz); if (!along) g.rotation.y = Math.PI / 2; scene.add(g); lateBox.push(g);
        const ch = new THREE.Mesh(new THREE.PlaneGeometry(L - .2, .5), wm); ch.rotation.x = -Math.PI / 2; ch.position.y = .012; ch.receiveShadow = true; g.add(ch);
        for (const sd of [-1, 1]) box(L - .2, .05, .06, kerb, 0, .025, sd * .28, g);
        for (let i = 1; i < L - 1; i += 3) box(.3, .03, .66, plank, -L / 2 + i + .5, .05, 0, g); } }
    // rugs down the middle of a manor's rooms (cells its furniture leaves free may still lie under them)
    if (house?.kind === 'manor' && !house.below && !house.plain) for (const [i, r] of (map.rooms || []).entries()) { if (openRooms.includes(r) || r.w < 4 || r.h < 4 || hash(i, 3, map.seed % 97) < .25) continue; const w = Math.min(4.4, r.w - 1.4), d = Math.min(3, r.h - 1.6);
      let clear = true; for (const l of links) if (l.x >= r.x && l.x < r.x + r.w && l.y >= r.y && l.y < r.y + r.h && Math.abs(l.x + .5 - r.x - r.w / 2) < w / 2 + .5 && Math.abs(l.y + .5 - r.y - r.h / 2) < d / 2 + .5) clear = false; if (!clear) continue;
      const g = houseRug(house, w, d, hash(i, 7)); g.position.set(r.x + r.w / 2, .004, r.y + r.h / 2); scene.add(g); }
    // wall dressing on the faces the view sees (north walls facing into a room) and debris strewn on the floor, per set:
    // burial niches with skulls (crypt), slime streaks and outflow pipes (sewer), hanging banners (temple), vents, panels
    // and warning plates (stations); bone chips, rubble, puddles, papers on the floor
    { const crypt = map.set === 'dungeon_crypt', sewer = map.set === 'dungeon_sewer' && !look.land, temple = map.set === 'dungeon_temple';
      const dark = plain(0x0c0a0c, { rough: 1 }), bone = plain(0xd8d0b8, { rough: .9 }), slime = plain(0x3a5a20, { rough: .3 }), cloth = plain(0x8a2a24, { rough: 1 }), rag = plain(0x6a3a30, { rough: 1 }), goldT = plain(0xc8a040, { metal: .6, rough: .4 }),
        vent = plain(0x4a525c, { metal: .6, rough: .5 }), warn = plain(0xe8c020, { rough: .6 }), pipe = plain(0x6a5040, { metal: .5, rough: .6 });
      if (sewer && east === PERIOD_PROPS.dungeon_sewer && !/^the_1920s/.test(opts.setting || '')) for (const [x, y] of walls) { if (!open(x, y + 1)) continue;   // a storm drain's walls: conduit runs on every face, junction boxes and hazard stencils (round-6 panel)
        const g = new THREE.Group(); g.position.set(x + .5, 0, y + 1); scene.add(g); onWall(x, y, g);
        box(1, .05, .05, vent, 0, 1.62, .04, g); box(1, .04, .04, vent, 0, 1.5, .04, g);
        const h = hash(x, y, 93); if (h < .22) { box(.34, .42, .14, plain(0x6a7078, { metal: .5, rough: .5 }), 0, 1.15, .07, g); box(.2, .1, .01, warn, 0, 1.26, .145, g); }
        else if (h < .4) { for (let i = 0; i < 5; i++) box(.12, .16, .01, i % 2 ? dark : warn, -.24 + i * .12, .42, .012, g); } }
      if (!under) for (const [x, y] of walls) { if (!open(x, y + 1) || P(x, y + 1) >= 0 || hash(x, y, 21) > .3) continue; const g = new THREE.Group(); g.position.set(x + .5, 0, y + 1); scene.add(g); onWall(x, y, g); fixes.push(g);
        if (house?.derelict && hash(x, y, 64) < .45) {   // tags sprayed over the stains (round-2 panel: decay, graffiti)
          const rr = rngOf(I0(x, y) + 31), word = sprayTag(rr), m = new THREE.Mesh(new THREE.PlaneGeometry(.95, .48), new THREE.MeshStandardMaterial({ map: word, transparent: true, roughness: .8, depthWrite: false }));
          m.position.set((rr() - .5) * .15, .75 + rr() * .7, .02); m.rotation.z = (rr() - .5) * .25; g.add(m); tags.push([m, x, y]);
          continue;
        }
        if (house) { if (!house.below) houseWallItem(g, house.plain || house.kind === 'temple' && house.kit !== 'eastern' && !outerWall(x, y) ? { ...house, kind: 'keep' } : house, hash(x, y, 22), rngOf(I0(x, y) + 5)); }   // a medieval hall hangs cloths and shields, not framed pictures
        else if (crypt && east === PERIOD_PROPS.dungeon_crypt) for (const yy of [.5, 1.2]) { box(.5, .6, .04, plain(0xe6e4de, { rough: .35 }), 0, yy, .015, g); box(.2, .07, .02, plain(hash(x, yy, 22) < .3 ? 0x4f8a78 : 0x6e5a2e, { metal: .6, rough: .4 }), 0, yy, .045, g); }   // marble crypt fronts with bronze plaques
        else if (crypt && east) { if (hash(x, y, 26) < .4 && !(placed[y + 1] || []).includes(x)) {   /* (no plaque beside a wall torch: eastern round-64 to 67 panels, the flame sat on the gilt) */ const R = plain(0x9a2a1e, { rough: .45 }), GL = new THREE.MeshStandardMaterial({ color: 0xd8b048, metalness: .5, roughness: .35, emissive: new THREE.Color(0x6a4a10), emissiveIntensity: .15 }); box(.4, .9, .03, R, 0, 1.75, .012, g); box(.48, .07, .06, R, 0, 2.22, .03, g); box(.3, .76, .03, plain(0x141010, { rough: .4 }), 0, 1.74, .03, g); box(.24, .08, .01, GL, 0, 2.05, .05, g); for (const gx of [-.06, .06]) { let yy = 1.96; for (let k = 0; k < 4 && yy > 1.42; k++) { const L = .06 + hash(x + k, y + gx * 50, 27) * .12; box(.018, L, .008, GL, gx, yy - L / 2, .05, g); yy -= L + .03; } } box(.46, .05, .16, R, 0, 1.28, .08, g); }   /* (glyphs as two columns of strokes of varied length, no candle to wash the plaque out: eastern round-64 panel, the grid read as a keypad) */ }   /* one tall ancestral plaque, gilt on black in a red frame over a small ledge, on fewer than half the wall faces (eastern round-61/62 panels: the small tablets over a dark box read as vents) */
        else if (crypt && /^wuxia/.test(opts.setting || '')) { if (hash(x, y, 26) < .45) { box(.34, .92, .03, plain(0x9a2a1e, { rough: .45 }), 0, 1.02, .012, g); box(.24, .78, .03, plain(0x141010, { rough: .4 }), 0, 1.04, .03, g); box(.08, .6, .01, new THREE.MeshStandardMaterial({ color: 0xd8b048, metalness: .5, roughness: .35, emissive: new THREE.Color(0x6a4a10), emissiveIntensity: .6 }), 0, 1.06, .05, g); box(.44, .05, .14, plain(0x9a2a1e, { rough: .45 }), 0, .55, .07, g); } }   /* one tall ancestral plaque, gilt on black in a red frame, over a small ledge, on fewer than half the wall faces (eastern round-61 panel: the tablets read as vents) */   /* ancestral tablets in red lacquer frames, not skull niches (eastern round-60 panel) */
        else if (crypt) for (const yy of [.55, 1.25]) { box(.56, .38, .03, plain(0x8a8478, { rough: .9 }), 0, yy, .008, g); box(.5, .32, .04, plain(0x584838, { rough: 1 }), 0, yy, .015, g); if (hash(x, yy, 22) < .6) {   /* (a stone lip round each burial niche so it reads as a recess, not a black box: round-71 panel) */ const sk = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), bone); sk.position.set((hash(x, y, 23) - .5) * .25, yy - .09, .05); g.add(sk); } }
        else if (sewer) { box(.18, 1.3, .015, slime, (hash(x, y, 24) - .5) * .6, .65, .01, g); if (hash(x, y, 25) < .4) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .22, 10, 1, true), pipe); p.rotation.x = Math.PI / 2; p.position.set(0, .45, .1); g.add(p); box(.12, .3, .02, slime, 0, .2, .02, g); } }
        else if (temple && !look.eastern && !look.neon && !look.glyphs) { if (hash(x, y, 28) < .55) continue; const rh = .5 + hash(x, y, 29) * .6; box(.36, rh, .02, rag, 0, 1.95 - rh / 2, .03, g); box(.4, .05, .05, goldT, 0, 1.97, .03, g); box(.14, .14, .025, goldT, 0, 1.45, .045, g); }
        else if (temple && look.glyphs) { if (hash(x, y, 28) < .45) continue;   /* a precursor ruin: bands of glowing glyphs cut in the stone (round-43 panel: a tinted fantasy temple) */
          const gm = new THREE.MeshStandardMaterial({ color: 0x6ad8ff, emissive: new THREE.Color(0x6ad8ff), emissiveIntensity: 1.1 }); for (let i = 0; i < 5; i++) box(.05 + hash(x, i, 30) * .07, .05 + hash(i, y, 31) * .12, .015, gm, -.3 + i * .15, 1.2 + (hash(x, i, 32) - .5) * .2, .02, g); box(.8, .03, .015, gm, 0, .95, .02, g); if (hash(x, y, 33) < .3) addLight(x + .5, 1.2, y + 1.2, .5, 2.2, 0x6ad8ff, 1); }
        else if ((look.station || temple) && look.neon && hash(x, y, 70) < .6) {   // cyberpunk: a neon sign in a frame, or cable runs (sci-fi panel)
          if (hash(x, y, 71) < .55) { const c = [0xff3cac, 0x3ce8ff, 0xffe040, 0x80ff60][Math.floor(hash(x, y, 72) * 4)], gm = new THREE.MeshStandardMaterial({ color: c, emissive: new THREE.Color(c), emissiveIntensity: 1.4 });
            box(.66, .34, .04, dark, 0, 1.35, .02, g); for (let i = 0; i < 3 + Math.floor(hash(x, y, 73) * 3); i++) box(.06 + hash(x, i, 74) * .1, .14, .02, gm, -.24 + i * .12, 1.35, .045, g);
            if (hash(x, y, 75) < .5) addLight(x + .5, 1.35, y + 1.25, .7, 2.5, c, 1); }
          else { const cab = plain(0x1a1a20, { rough: .6 }); for (let i = 0; i < 4; i++) { const cv = new THREE.Mesh(new THREE.CylinderGeometry(.015 + i * .004, .015 + i * .004, 2.0, 6), cab); cv.position.set(-.25 + i * .09 + hash(x, i, 76) * .04, 1.0, .04); cv.rotation.z = (hash(x, i, 77) - .5) * .15; g.add(cv); } box(.18, .12, .06, plain(0x3a3a44, { metal: .5 }), .2, 1.6, .03, g); } }
        else if (look.station && look.viewports && hash(x, y, 78) < .35) {   // space opera: a viewport onto the stars
          const fr = plain(0xc8d0d8, { metal: .5, rough: .4 }); box(.84, .62, .05, fr, 0, 1.3, .02, g);
          const sky = new THREE.Mesh(new THREE.PlaneGeometry(.72, .5), new THREE.MeshBasicMaterial({ color: 0x0a1030 })); sky.position.set(0, 1.3, .05); g.add(sky);
          for (let i = 0; i < 9; i++) { const st = new THREE.Mesh(new THREE.PlaneGeometry(.012, .012), new THREE.MeshBasicMaterial({ color: 0xffffff })); st.position.set((hash(x, i, 79) - .5) * .68, 1.3 + (hash(i, y, 80) - .5) * .46, .052); g.add(st); }
          if (hash(x, y, 81) < .4) { const p = new THREE.Mesh(new THREE.CircleGeometry(.08, 16), new THREE.MeshBasicMaterial({ color: [0xc87a4a, 0x6a9ad8, 0xd8c890][Math.floor(hash(x, y, 82) * 3)] })); p.position.set(.18, 1.36, .053); g.add(p); } }
        else if (look.station && look.derelict && hash(x, y, 83) < .5) {   // wasteland: scrap sheet patched over a breach, rust running down
          const sheet = plain([0x8a6a4a, 0x7a7a70, 0x9a5a3a][Math.floor(hash(x, y, 84) * 3)], { metal: .4, rough: .8 }); const p = box(.6, .9, .03, sheet, (hash(x, y, 85) - .5) * .3, .9, .03, g); p.rotation.z = (hash(x, y, 86) - .5) * .3;
          for (let i = 0; i < 3; i++) box(.04, .3 + hash(x, i, 87) * .6, .01, plain(0x6a3a1a, { rough: 1 }), -.3 + i * .25, 1.4, .02, g); }
        else if (look.station && !look.bays) { box(.42, .26, .04, vent, (hash(x, y, 26) - .5) * .3, 1.2, .02, g); for (let i = 0; i < 4; i++) box(.36, .02, .05, dark, (hash(x, y, 26) - .5) * .3, 1.12 + i * .055, .03, g); if (hash(x, y, 27) < .5) box(.2, .12, .02, warn, .25, .7, .02, g); } }
      const swept = look.under && !sewer && !/^(?:catacomb|deep_road)$/.test(map.set);   // (people live there: no loose stones on the floor)
      const bits = []; for (let y = 0; y < MH && !swept; y++) for (let x = 0; x < MW; x++) { if (G(x, y) !== 'floor' || P(x, y) >= 0 || house && house.kind !== 'keep' || hash(x, y, 31) > (look.station ? .1 : .35)) continue; const n = 1 + Math.floor(hash(x, y, 32) * 3); for (let i = 0; i < n; i++) bits.push([x + .15 + hash(x, y, 33 + i) * .7, y + .15 + hash(x, y, 40 + i) * .7, hash(x, y, 50 + i)]); }
      if (bits.length) { const bm = look.station ? plain(0x7a8088, { rough: .8 }) : crypt ? (/^wuxia/.test(opts.setting || '') ? plain(0x5a5048, { rough: 1 }) : bone) : sewer ? plain(0x2a3020, { rough: .2 }) : plain(look.under ? 0x5c544a : 0x8a8070, { rough: 1 });
        const bg = look.station ? new THREE.BoxGeometry(.12, .005, .09) : sewer ? new THREE.CylinderGeometry(.16, .16, .004, 10) : crypt ? new THREE.BoxGeometry(.1, .025, .03) : new THREE.DodecahedronGeometry(.045, 0);
        const im = new THREE.InstancedMesh(bg, bm, bits.length); im.receiveShadow = true;
        bits.forEach(([x, z, r], i) => { dummy.position.set(x, sewer ? .008 : .015, z); dummy.rotation.set(0, r * 6.28, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); dummy.rotation.set(0, 0, 0); scene.add(im); } }
    if (look.pipes) { const pm = plain(0x8a6a4a, { metal: .6, rough: .45 }); for (const [x, y] of walls) if (open(x, y + 1)) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 8), pm); p.rotation.z = Math.PI / 2; p.position.set(x + .5, 1.2 + (x % 2) * .14, y + 1.07); p.castShadow = true; scene.add(p); onWall(x, y, p); } }
    // free-standing piers and columns (a wall group of a few cells with open floor all round) are never cut down:
    // as stubs they read as black pits in the floor (dungeon panel 2026-12-31), and they hide little of the room
    const pier = new Set(), column = new Set(); { const seen = new Set(), wallAt = new Set(walls.map(([x, y]) => I(x, y)));
      for (const [x0, y0] of walls) { if (seen.has(I(x0, y0))) continue; const grp = [[x0, y0]]; seen.add(I(x0, y0));
        for (let h = 0; h < grp.length; h++) {   /* (only one or two cells make a pier: a short wall between two doorways read as one and was never cut, round-26 panel, the party hidden to the waist) */ /* (the whole group: a capped walk left the rest of a long wall to start groups of its own, read as piers and never cut) */ const [x, y] = grp[h]; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = I(x + dx, y + dy); if (inside(x + dx, y + dy) && wallAt.has(k) && !seen.has(k)) { seen.add(k); grp.push([x + dx, y + dy]); } } }
        if (grp.length <= 2 && grp.every(([x, y]) => inside(x, y) && [[0, 1], [0, -1], [1, 0], [-1, 0]].every(([dx, dy]) => wallAt.has(I(x + dx, y + dy)) || !solid(x + dx, y + dy)))) for (const [x, y] of grp) { pier.add(I(x, y)); if (grp.length <= 2 && !look.station && (!house || house.kind === 'temple')) column.add(I(x, y)); } } }
    // a one- or two-cell pier is drawn as a column (base, shaft, capital), not a block whose dark top reads as a hole
    const colGroups = [], colCut = (y, cut, s = cut) => y >= cut && y - s <= 2;   // (a cut column leaves a capped stub, never a hole: round-8 panels)
    for (const k of column) { const x = k % MW, y = (k - x) / MW, g = new THREE.Group(); g.position.set(x + .5, 0, y + .5); scene.add(g); lateBox.push(g); colGroups.push([y, g]);
      if (east && east === PERIOD_PROPS[map.set] && map.set !== 'dungeon_crypt' || /^post_apo/.test(opts.setting || '') && !house && !look.station && map.set !== 'dungeon_crypt') {   // a later world's piers: square concrete, stained and chipped
        const cm = plain(0x8a8880, { rough: .95 }); box(.56, WH, .56, cm, 0, WH / 2, 0, g); box(.6, .14, .6, plain(0x4a4a44, { rough: 1 }), 0, .07, 0, g);
        if (hash(x, y, 91) < .5) box(.04, .5 + hash(x, y, 92) * .6, .58, plain(0x5a4a30, { rough: 1 }), .27, .6, 0, g); continue; }
      const sm = look.trimMat; box(.86, .22, .86, sm, 0, .11, 0, g); box(.7, .1, .7, sm, 0, .27, 0, g);
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(.27, .31, WH - .62, 12), wm(WH)); sh.position.y = .32 + (WH - .62) / 2; sh.castShadow = sh.receiveShadow = true; g.add(sh);
      box(.7, .1, .7, sm, 0, WH - .25, 0, g); box(.86, .2, .86, sm, 0, WH - .1, 0, g); }
    applyCut = (cut, at) => {
      for (const list of deco.values()) for (const o of list) o.visible = !o.userData.head;   /* (then hidden by any cut wall it is hung on) */
      walls.forEach(([x, y], i) => { const front = frontOf(x, y, cut) && (!pier.has(I(x, y)) || y - (at?.s ?? cut) <= 2) && (!at || Math.abs(x - at.x) <= 7 && y - (at.s ?? cut) <= 6),   /* only the walls before the party (round-11 panels: whole floors of stubs) */ col = column.has(I(x, y)), south = at?.s ?? cut;   /* (a pier right in front of the party is cut too: round-6 panel, members hidden) */ dummy.position.set(x + .5, WH / 2, y + .5); dummy.scale.setScalar(front || col ? 0 : 1); dummy.updateMatrix(); setW(tall, tallD, i, dummy.matrix);
        const kerb = front, kh = kerb ? .16 : STUB; dummy.position.y = kh / 2; dummy.scale.setScalar(front || col && colCut(y, cut, south) ? 1 : 0); if (kerb) dummy.scale.y = kh / STUB; dummy.updateMatrix();   /* (right before the party a cut wall is a low kerb, not a knee-high block: round-29 to 34 panels, the leader on a block; every cut wall, so no run has two heights: round-35 panels) */ setW(stub, stubD, i, dummy.matrix); for (const o of deco.get(I(x, y)) || []) if (front) o.visible = false; });
      dummy.scale.setScalar(1); tall.instanceMatrix.needsUpdate = stub.instanceMatrix.needsUpdate = tallD.instanceMatrix.needsUpdate = stubD.instanceMatrix.needsUpdate = true; fillCut?.(cut, at);
      for (const [y, g] of colGroups) g.visible = !colCut(y, cut, at?.s ?? cut);
      lights.forEach((L) => { if (L.wall !== undefined) L.off = frontOf(L.wall[0], L.wall[1], cut) && (!at || Math.abs(L.wall[0] - at.x) <= 7 && L.wall[1] - (at.s ?? cut) <= 5); });
    };
  }

  if (grown?.alongside) { const built = applyCut; applyCut = (cut, at) => { built(cut, at); grown(cut, at); }; }

  // what the walls and water of a tunnel wear, and the pieces, drop with the walls before the party
  // a cut prop is pressed down to a low stub of itself, its own material (round-10 panels: grey boxes read as crates)
  const squashes = (h, cut) => h.y > cut && (h.tall && h.y - cut <= 2 || solid(h.x, h.y - 1) && h.y - 1 > cut && h.y - cut <= 3);   /* (a middling prop only when backed onto a wall the camera cut: round-20 panels, racks, benches and an altar flattened) */
  const squash = (h, cut) => { h.st.visible = false; h.g.scale.y = cut ? .18 : 1; };
  if (under) {
    const runs = look.cave ? null : dressTunnels({ ...underCtx, walls: wallCells }, under.walled), rock = applyCut;
    applyCut = (cut, at) => { rock(cut, at); runs?.cut(cut, frontOf); under.cut(cut, frontOf); for (const h of high) squash(h, squashes(h, cut)); };   /* (a cabinet backed onto the wall just cut is in the way too: round-19 panels) */
  }
  // a building's tall props (columns, wardrobes, cabinets) just south of the party are cut to a stub as the piers are
  // (round-8 panels: a marble column hid the leader)
  else if (high.length) { const built = applyCut; applyCut = (cut, at) => { built(cut, at); for (const h of high) squash(h, squashes(h, cut) && (!at || Math.abs(h.x - at.x) <= 3)); }; }

  // ---------- light ----------
  /* dungeon step 7: bad air hangs in its room as a low greenish haze, thicker near the floor */
  for (const i of opts.gas || []) { const r = map.rooms?.[i]; if (!r) continue; for (const [h, o] of [[.3, .13], [.7, .09], [1.1, .06]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(r.w - .1, r.h - .1), new THREE.MeshBasicMaterial({ color: 0x7e9c4a, transparent: true, opacity: o, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(r.x + r.w / 2, h, r.y + r.h / 2); m.renderOrder = 3; m.userData.noShadow = true; m.userData.noCut = true; scene.add(m); }
    for (let k = 0; k < Math.min(14, r.w * r.h); k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.35 + hash(i, k, 971) * .3, 8, 6), new THREE.MeshBasicMaterial({ color: 0x8aa858, transparent: true, opacity: .16, depthWrite: false })); p.scale.y = .45; p.position.set(r.x + .4 + hash(k, i, 972) * (r.w - .8), .3 + hash(i, k, 973) * .6, r.y + .4 + hash(k, i, 974) * (r.h - .8)); p.userData.noShadow = true; p.userData.noCut = true; scene.add(p); } }
  const { hangers } = dressVariant({ scene, map, G, solid, P, hash, addLight, variant: map.look ? null : sub.variant, wh: look.wh || WH, cave: !!look.cave, today: /^modern/.test(opts.setting || ''), inset: house ? .07 : 0 });   /* (a house's wainscot and papers stand proud of the wall: hung things sit in front of them) */ if (typeof window !== "undefined") window.__hangers = hangers;
  scene.add(new THREE.HemisphereLight(look.amb[0], look.amb[1], look.amb[2] * (map.drawnProps && !look.land ? 3.6 : 2.4)));
  scene.add(new THREE.AmbientLight(look.amb[0], look.amb[2] * .8));
  const key = new THREE.DirectionalLight(look.sun ? look.sun[0] : look.station ? 0xe0ecff : 0x9aa8e0, look.sun ? look.sun[1] : look.station ? 1.1 : look.cave ? .9 : .55); key.castShadow = !low; key.shadow.mapSize.set(low ? 1024 : 2048, low ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 40 }); key.shadow.bias = -.0008; key.shadow.normalBias = .02; scene.add(key); scene.add(key.target);
  const POOL = low ? 8 : 14, SHADOWED = low ? 0 : 3, pool = [];
  for (let i = 0; i < POOL; i++) { const pl = new THREE.PointLight(0xffffff, 0, 1, 1.6); if (i < SHADOWED) { pl.castShadow = true; pl.shadow.mapSize.set(512, 512); pl.shadow.bias = -.004; } scene.add(pl); pool.push(pl); }
  const assign = (px, pz) => { const near = lights.filter((L) => !L.off).map((L) => ({ L, d: Math.hypot(L.x - px, L.z - pz) })).filter((o) => o.d < 13).sort((a, b) => a.d - b.d);
    const sh = near.filter((o) => o.L.prio >= 2 && o.d < 7).slice(0, SHADOWED), rest = near.filter((o) => !sh.includes(o)).slice(0, POOL - sh.length);
    pool.forEach((pl, i) => { const o = i < SHADOWED ? sh[i] : rest[i - SHADOWED]; if (!o) { pl.intensity = 0; pl.userData.base = 0; return; }
      pl.position.set(o.L.x, o.L.y, o.L.z); pl.color.setHex(o.L.color); pl.distance = o.L.dist; pl.userData.base = o.L.power; pl.userData.seed = (o.L.x * 13.1 + o.L.z * 7.7) % 6.28; pl.userData.flick = o.L.prio >= 2 && !look.station && !look.fixture; }); };
  // the party carries a lantern: a cave's main light, a station's a faint torch
  const partyLight = new THREE.PointLight(look.lamp, look.carried ?? (look.cave || map.drawnProps ? 4.5 : 1.6), look.cave || look.night || map.drawnProps ? 8 : 4.5, 1.3); scene.add(partyLight);
  let darkLevel = false;
  // a dark level (a derelict building, a crypt or tomb, a cave, a ruin) gets a stronger lantern and a little more fill, so floor and walls read
  // apart round the party (round-13 panels: mausoleum, ruin temple and wasteland corridor near black)
  if (!look.land && !look.outdoors && (!/^the_1920s/.test(opts.setting || '') || map.set === 'dungeon_temple' && !house) && (house?.derelict || house?.kind === 'crypt' || map.set === 'dungeon_crypt' || map.set === 'dungeon_temple' && !house || /^cave_/.test(map.set) || look.station && /^post_apo/.test(opts.setting || ''))) {
    partyLight.intensity *= 2.1; darkLevel = true; partyLight.distance = Math.max(partyLight.distance, 10); scene.add(new THREE.AmbientLight(look.amb[0], look.amb[2] * .75)); if (/^cave_/.test(map.set) || look.station && /^post_apo/.test(opts.setting || '')) scene.add(new THREE.HemisphereLight(0x9a8a78, 0x2a2420, 1.7)); }   /* (caves: a soft sky-and-ground fill so the rock faces read past the lantern, round-72 panel: cave s2 half near black) */   /* (more fill: round-60 to 70 panels, cave s2, crypt s1 and wasteland corridors with 8-9 near-black ninths) */

  // ---------- motes in the air round the party: dust in old stone, snow in ice caves, embers over lava, spores in
  // crystal caves, faint drips in the sewer; none in stations (filtered air) ----------
  const moteKind = look.outdoors ? (look.flakes || look.season === 'winter' ? 'snow' : null) : look.lava ? 'ember' : map.set === 'cave_ice' ? 'snow' : map.set === 'cave_crystal' ? 'spore' : look.station ? null : 'dust';
  let motes = null;
  if (moteKind && !low) { const N = 140, pos = new Float32Array(N * 3), seed = new Float32Array(N * 3); for (let i = 0; i < N; i++) { seed[i * 3] = hash(i, 1, 3) * 10 - 5; seed[i * 3 + 1] = hash(i, 2, 3); seed[i * 3 + 2] = hash(i, 3, 3) * 10 - 5; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const col = { dust: 0xffe0b0, snow: 0xf0f6ff, ember: 0xff8030, spore: 0xc0a0ff }[moteKind];
    const m = new THREE.PointsMaterial({ color: col, size: moteKind === 'snow' ? .06 : .035, transparent: true, opacity: moteKind === 'dust' ? .45 : .8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    motes = new THREE.Points(g, m); motes.frustumCulled = false; motes.userData = { N, pos, seed }; scene.add(motes); }
  const moveMotes = () => { if (!motes) return; const { N, pos, seed } = motes.userData, rise = moteKind === 'snow' ? -.25 : moteKind === 'ember' ? .5 : .06;
    for (let i = 0; i < N; i++) { const k = (seed[i * 3 + 1] + clock * rise / 2.4 + 10) % 1, sx = seed[i * 3], sz = seed[i * 3 + 2];
      pos[i * 3] = lead.pos.x + sx + Math.sin(clock * .3 + i) * .3; pos[i * 3 + 1] = .1 + k * 2.3; pos[i * 3 + 2] = lead.pos.y + sz + Math.cos(clock * .25 + i * 1.7) * .3; }
    motes.geometry.attributes.position.needsUpdate = true; };

  // ---------- the party ----------
  const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const rg = g.createRadialGradient(32, 32, 4, 32, 32, 32); rg.addColorStop(0, 'rgba(0,0,0,0.55)'); rg.addColorStop(.6, 'rgba(0,0,0,0.3)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const charTex = (n) => { const t = new THREE.TextureLoader().load(hd2dAsset('cx/spr/' + n + '.png')); t.magFilter = t.minFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t; };
  const mkChar = (name) => { const t = charTex(name), w = 32 / 36 * 1.1, h = 48 / 36 * 1.1;
    const m = new THREE.Mesh(figurePlane(w, h, 1, .76), new THREE.MeshStandardMaterial({ map: t, vertexColors: true, alphaTest: .5, roughness: 1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .14 })); m.userData.noCut = true; m.rotation.order = 'YXZ'; m.rotation.x = -.18; m.castShadow = true;
    m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5 }); scene.add(m);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(.24, 16), new THREE.MeshBasicMaterial({ map: blob, color: 0, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.scale.set(1.5, .9, 1); scene.add(sh);
    return { m, sh, h, w, pos: new THREE.Vector2() }; };
  const defaults = ['knight', 'mage', 'rogue', 'cleric'];
  const party = [], lead = mkChar(defaults[0]); party.push(lead);
  const initChar = (C) => { C.fallback = C.m.material.map; C.last = C.pos.clone(); C.facing = 'down'; C.step = 0; C.sheet = false; C.png = null; C.texture = null; C.dead = false; return C; };
  initChar(lead);
  const applyTexture = (C, texture, sheet) => {
    C.sheet = sheet; C.fit = sheet ? figureFit(texture.image, C.h) : { size: 1, feet: 0 };
    C.m.scale.set((sheet ? .75 : 1) * C.fit.size, C.fit.size, 1); // 48:96 sheet cells, 32:48 static figures; as tall as in the towns
    C.m.material.map = C.m.material.emissiveMap = C.m.customDepthMaterial.map = texture;
    C.m.material.needsUpdate = C.m.customDepthMaterial.needsUpdate = true;
  };
  const setSheet = (C, png) => {
    if (C.png === png) return;
    C.png = png; C.texture?.dispose(); C.texture = null; C.m.rotation.y = 0; embody(C, png, .7);   /* (a 3D figure hangs under the plane by its turn at this moment: the plane faces the map's south then, so the figure keeps its own turn after a view turn) */ applyTexture(C, C.fallback, false);
    if (!png || C.body) return;
    const t = new THREE.TextureLoader().load(splitPet(upright(png))[0], () => {
      if (C.dead || C.texture !== t) { t.dispose(); return; }
      fine(t); applyTexture(C, t, true);
    }, undefined, () => { if (C.texture === t) { C.texture = null; applyTexture(C, C.fallback, false); } t.dispose(); });
    t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(1 / 3, 1 / 4); t.offset.set(1 / 3, 3 / 4); C.texture = t;
  };
  const disposeChar = (C) => { C.dead = true; C.body?.drop(); C.pet?.drop(); C.texture?.dispose(); C.texture = null; C.fallback.dispose();
    C.m.geometry.dispose(); C.m.material.dispose(); C.m.customDepthMaterial.dispose(); C.sh.geometry.dispose(); C.sh.material.dispose(); scene.remove(C.m, C.sh); };
  const setPartySheets = (sheets) => {
    if (lead.dead) return;
    const slots = sheets?.length ? sheets : [null, null, null, null];
    while (party.length > slots.length) disposeChar(party.pop());
    while (party.length < slots.length) { const C = initChar(mkChar(defaults[party.length % defaults.length])); C.pos.copy(lead.pos); C.last.copy(C.pos); party.push(C); }
    party.forEach((C, i) => setSheet(C, slots[i] ?? null));
  };
  setPartySheets(opts.partySheets); markLead(lead);
  disposers.push(() => { party.forEach(disposeChar); blob.dispose(); });
  // whoever lives here, each where they stand at this hour; they turn to the party when it comes near
  let folk = [];
  const setPeople = (list) => { if (lead.dead) return; folk = folk.filter((C) => { const p = (list || []).find((q) => q.id === C.id); if (!p) disposeChar(C); return p; });
    for (const p of list || []) { let C = folk.find((q) => q.id === p.id); if (!C) { C = Object.assign(initChar(mkChar(defaults[folk.length % defaults.length])), { id: p.id }); folk.push(C); }
      setSheet(C, p.sheet ?? null); C.pos.set(p.x + .5, p.y + .5); C.last.copy(C.pos); } };
  const stepFolk = (dt) => folk.forEach((C, i) => { const dx = lead.pos.x - C.pos.x, dy = lead.pos.y - C.pos.y; C.moving = false;
    if (Math.hypot(dx, dy) < 3) { C.facing = creatureFacingToward(dx, dy, C.facing); if (C.body) { const by = Math.atan2(dx, dy) - C.body.turn; C.body.turn += Math.atan2(Math.sin(by), Math.cos(by)) * Math.min(1, dt * 6); } }
    if (C.body) stepBody(C, dt, clock, i + 5, 0, 0); if (C.sheet) C.texture.offset.set(1 / 3, (3 - CREATURE_FACINGS.indexOf(seen(C.facing))) / 4);
    if (!C.body) C.m.rotation.y = yaw; C.m.position.set(C.pos.x, C.h / 2 - 1 / 32 + (C.sheet ? C.h * (C.fit.size - 1) / 2 - C.h * C.fit.size * C.fit.feet : 0), C.pos.y + .05); C.sh.position.set(C.pos.x, .012, C.pos.y + .07); });
  disposers.push(() => folk.forEach(disposeChar)); setPeople(opts.people);
  /* Turning the view (owner 2027-01-02): the camera swings round the party a quarter at a time, live. Seen from the map's
     south (yaw 0) the walls are cut row by row as always; from any other side, or on the way round, every still piece
     is cut in the shader instead (cutU): what stands above a stub's height between the camera and the party is not
     drawn, and a dark cap at stub height stands in for the cut tops. */
  let yaw = 0, yawGoal = 0, faceKey = '';
  const FACE_N = { s: [0, 1], n: [0, -1], e: [1, 0], w: [-1, 0] };
  /* fittings and their lights on walls the camera does not face are hidden; turned, the lights of walls the shader cuts go out */
  const faceView = () => { const dx = Math.sin(yawGoal), dz = Math.cos(yawGoal), on = (f) => !f || FACE_N[f][0] * dx + FACE_N[f][1] * dz > .5, tn = turnedNow();
    const cutAt = ([wx, wy]) => { const rx = wx + .5 - lead.pos.x, rz = wy + .5 - lead.pos.y, ah = rx * dx + rz * dz, sd = Math.abs(rx * dz - rz * dx); return ah > .55 && ah < 9 && sd < 7.5; };   /* (the shader's cut, for a whole cell) */
    for (const g of faced) { if (!on(g.userData.face)) g.visible = false; else if (tn) g.visible = !cutAt(g.userData.wall); }   /* (a flame or glow has no cut of its own, so the whole fitting goes with its wall) */
    for (const L of lights) { if (L.face !== undefined && !on(L.face)) { L.off = true; continue; } if (tn && L.wall) L.off = cutAt(L.wall); else if (tn) L.off = false; }
    assign(lead.pos.x, lead.pos.y); };
  const off = (a) => Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) > 1e-3;
  const turnedNow = () => off(yaw) || off(yawGoal);
  /* a figure's facing as the camera sees it: its sheet row is drawn for a camera in the south */
  const seen = (f) => { if (!off(yaw)) return f; const v = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] }[f] || [0, 1], sd = v[0] * Math.sin(yaw) + v[1] * Math.cos(yaw), sr = v[0] * Math.cos(yaw) - v[1] * Math.sin(yaw); return Math.abs(sd) >= Math.abs(sr) ? (sd > 0 ? 'down' : 'up') : (sr > 0 ? 'right' : 'left'); };
  /* an offset from the party, turned with the view (the key light and the party's lamp keep their side of the camera) */
  const spin = (dx, dz) => [dx * Math.cos(yaw) + dz * Math.sin(yaw), -dx * Math.sin(yaw) + dz * Math.cos(yaw)];
  const cutU = { on: { value: 0 }, at: { value: new THREE.Vector2() }, dir: { value: new THREE.Vector2(0, 1) } };
  const cutDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  const cutPatch = (mat) => {
    if (!mat || mat.userData.cutPatched || mat.isShaderMaterial || mat.isRawShaderMaterial || mat.isSpriteMaterial || mat.isPointsMaterial || mat.isLineBasicMaterial || (mat.transparent && !mat.alphaTest && !mat.isMeshDepthMaterial)) return;
    mat.userData.cutPatched = true; const before = mat.onBeforeCompile, key0 = mat.customProgramCacheKey?.bind(mat);
    mat.onBeforeCompile = (sh, r) => { before?.call(mat, sh, r); sh.uniforms.uCutOn = cutU.on; sh.uniforms.uCutAt = cutU.at; sh.uniforms.uCutDir = cutU.dir;
      const squash = mat.userData.cutSquash ? 'if (uCutOn > .5 && vCutW.y > ' + STUB.toFixed(2) + ') { vec2 rel = vCutW.xz - uCutAt; float ahead = dot(rel, uCutDir); float side = abs(rel.x * uCutDir.y - rel.y * uCutDir.x); if (ahead > .55 && ahead < 9.0 && side < 7.5) { transformed.y = ' + STUB.toFixed(2) + ' + (sin(vCutW.x * 7.3) * sin(vCutW.z * 6.1)) * .06; vCutW.y = 0.0; } }' : '';
      sh.vertexShader = 'uniform float uCutOn; uniform vec2 uCutAt; uniform vec2 uCutDir; varying vec3 vCutW;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec4 cw = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\ncw = instanceMatrix * cw;\n#endif\nvCutW = (modelMatrix * cw).xyz; }\n' + squash);
      if (mat.userData.cutSquash) return;
      sh.fragmentShader = 'uniform float uCutOn; uniform vec2 uCutAt; uniform vec2 uCutDir; varying vec3 vCutW;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\nif (uCutOn > .5 && vCutW.y > ' + STUB.toFixed(2) + ') { vec2 rel = vCutW.xz - uCutAt; float ahead = dot(rel, uCutDir); float side = abs(rel.x * uCutDir.y - rel.y * uCutDir.x); if (ahead > .55 && ahead < 9.0 && side < 7.5) discard; }'); };
    mat.customProgramCacheKey = () => (key0 ? key0() : '') + (mat.userData.cutSquash ? '|squash' : '|cut'); mat.needsUpdate = true; };
  cutPatch(cutDepth);
  let capSync = null;
  /* the cap: a flat top at stub height over every solid cell, drawn only where the shader cuts, so a cut wall reads as a
     stub and not as a hollow box */
  { const P = [], N = [], U = [], ix = []; for (let y = -2; y < MH + 2; y++) for (let x = -2; x < MW + 2; x++) { if (!solid(x, y) || open(x, y)) continue; const b = P.length / 3;
      P.push(x, STUB + .004, y, x + 1, STUB + .004, y, x, STUB + .004, y + 1, x + 1, STUB + .004, y + 1); N.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0); U.push(0, 1, 1, 1, 0, 0, 1, 0); ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    if (ix.length && wallCap) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(ix);
      const plain = look.station || look.fixture === 'strip', m = plain ? new THREE.MeshBasicMaterial({ color: new THREE.Color(look.wallTint ?? 0xb0a898).multiplyScalar(.07) }) : new THREE.MeshBasicMaterial({ map: wallCap.map }); if (!plain) capSync = () => m.color.copy(wallCap.color).multiplyScalar(.7);   /* (a shade under the solid ground's top, so a cut wall never reads as floor) */ /* (stations and strip-lit walls keep their plain dark metal top) */   /* (the same unlit grain top as solid ground seen whole; it shares the colour, which is set once the wall texture loads) */
      m.onBeforeCompile = (sh) => { sh.uniforms.uCutOn = cutU.on; sh.uniforms.uCutAt = cutU.at; sh.uniforms.uCutDir = cutU.dir;
        sh.vertexShader = 'varying vec3 vCutW;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCutW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = 'uniform float uCutOn; uniform vec2 uCutAt; uniform vec2 uCutDir; varying vec3 vCutW;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n{ vec2 rel = vCutW.xz - uCutAt; float ahead = dot(rel, uCutDir); float side = abs(rel.x * uCutDir.y - rel.y * uCutDir.x); if (uCutOn < .5 || !(ahead > .55 && ahead < 9.0 && side < 7.5)) discard; }'); };
      m.customProgramCacheKey = () => 'cutcap'; const cap = new THREE.Mesh(g, m); cap.userData.noCut = true; scene.add(cap); disposers.push(() => { g.dispose(); m.dispose(); }); }
  }
  /* every still mesh under a root, its shadow too (a wall cut away casts none on the party) */
  const cutAll = (o) => { if (o.userData.noCut) return; if (o.isMesh) { for (const m of Array.isArray(o.material) ? o.material : [o.material]) cutPatch(m); if (o.customDepthMaterial) cutPatch(o.customDepthMaterial); else if (o.castShadow && !o.isSkinnedMesh) o.customDepthMaterial = cutDepth; } for (const c of o.children) cutAll(c); };
  // whoever is hostile here, where the map's own walk has them
  const foes = foeFigures(scene, { open, kit: opts.setting, low }); disposers.push(() => foes.dispose());
  let trail = [], camAim = null;
  const hits = (px, py, r = .2) => { for (let y = Math.floor(py - r); y <= Math.floor(py + r); y++) for (let x = Math.floor(px - r); x <= Math.floor(px + r); x++) if (!open(x, y) || G(x, y) === 'liquid') { const qx = Math.max(x, Math.min(px, x + 1)), qy = Math.max(y, Math.min(py, y + 1)); if ((px - qx) ** 2 + (py - qy) ** 2 < r * r) return true; }
    return solids.some((b) => { const qx = Math.max(b[0], Math.min(px, b[2])), qy = Math.max(b[1], Math.min(py, b[3])); return (px - qx) ** 2 + (py - qy) ** 2 < r * r; }); };
  const place = (at0) => {
    // a leader set down on a prop steps to the nearest clear cell (round-6 panels: members inside sarcophagi and tables)
    const behind = (x, y) => P(x, y + 1) >= 0 && solid(x, y + 1) === false && hits(x + .5, y + 1.5, .3);   /* (just north of a prop that stands up and hides the legs) */
    let at = at0; if (hits(at.x + .5, at.y + .5, .3) || trapAt.has(I(at.x, at.y)) || P(at.x, at.y) >= 0 || !opts.keepAt && behind(at.x, at.y) || (linkAt.has(I(at.x, at.y)) || across(at.x, at.y) !== null) && !opts.keepAt) {   /* (the leader steps off the stair, hatch or doorway it came by: round-11 panels) */ let best = null; for (let d = 1; d <= 3 && !best; d++) for (let dy = -d; dy <= d && !best; dy++) for (let dx = -d; dx <= d; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== d) continue; const x = at.x + dx, y = at.y + dy; if (open(x, y) && G(x, y) !== 'liquid' && !hits(x + .5, y + .5, .4) && !linkAt.has(I(x, y)) && !trapAt.has(I(x, y)) && across(x, y) === null && P(x, y) < 0 && !behind(x, y)) { best = { x, y }; break; } } if (best) at = best; }
    lead.pos.set(at.x + .5, at.y + .5); trail = [];
    // the others gather on cells round the leader that they can walk to (never across water), off props and traps, and
    // where they are seen: never straight behind another member in the camera's view, never just north of a wall that
    // would hide their legs; four abreast first (round-9 panels)
    const gAt = new Set([...(opts.gather || []).map((g) => I(g.at.x, g.at.y)), ...folk.map((C) => I(Math.floor(C.pos.x), Math.floor(C.pos.y)))]);   /* (and nobody stands on a person already there: dungeon step 5) */   /* (gathering nodes are drawn after the party stands: round-53 panels, a member sunk into an ore boulder) */
    const runGap = (x, y, dx, dy) => { let a = 0, b = 0; while (a < 4 && open(x - dx * (a + 1), y - dy * (a + 1))) a++; while (b < 4 && open(x + dx * (b + 1), y + dy * (b + 1))) b++; if (a + b + 1 > 3) return false; const L = [x - dx * (a + 1), y - dy * (a + 1)], R = [x + dx * (b + 1), y + dy * (b + 1)]; return solid(L[0], L[1]) && solid(L[0] - dx, L[1] - dy) && solid(R[0], R[1]) && solid(R[0] + dx, R[1] + dy); }, runLen = (x, y, dx, dy) => { if (!open(x, y)) return 0; let n = 1; for (let k = 1; k < 6 && open(x - dx * k, y - dy * k); k++) n++; for (let k = 1; k < 6 && open(x + dx * k, y + dy * k); k++) n++; return n; }, doorGap = (x, y) => runGap(x, y, 1, 0) && (runLen(x, y - 1, 1, 0) > 3 || runLen(x, y + 1, 1, 0) > 3) || runGap(x, y, 0, 1) && (runLen(x - 1, y, 0, 1) > 3 || runLen(x + 1, y, 0, 1) > 3);   /* (an opening into a room, not a corridor's own length: round-53 panels) */   /* (a 1-3 wide opening in a wall line: round-60 panels, a row straddling a door) */
    let strict = true; const onBridge = (x, y) => bridgeAt.has(I(x, y)), looseBlocked = (x, y) => { const s1 = strict; strict = false; const b = blocked(x, y); strict = s1; return b; }, blocked = (x, y) => !open(x, y) || gAt.has(I(x, y)) || onBridge(x, y) || strict && doorGap(x, y) || nearBox(x + .5, y + .5, .12) || x === at0.x && y === at0.y || map.entrance && Math.abs(x - map.entrance.x) <= (strict ? 1 : 0) && Math.abs(y - map.entrance.y) <= (strict ? 1 : 0) ||   /* (nobody on the cell the party came in by: round-13 panels, a member on the hatch) */ G(x, y) === 'liquid' || trapAt.has(I(x, y)) || P(x, y) >= 0 || linkAt.has(I(x, y)) || strict && across(x, y) !== null || hits(x + .5, y + .5, .3);   // (no member in a doorway, gate, grate or stair: round-10 panels)
    let RX = 3, RY = 2; const gather = () => {
    const reach = new Map([[I(at.x, at.y), 0]]), q = [[at.x, at.y]];
    while (q.length) { const [x, y] = q.shift(), d = reach.get(I(x, y)); if (d >= RX + 1) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (Math.abs(nx - at.x) > RX || Math.abs(ny - at.y) > RY || reach.has(I(nx, ny)) || blocked(nx, ny)) continue; reach.set(I(nx, ny), d + 1); q.push([nx, ny]); } }
    return [...reach.keys()].filter((k) => k !== I(at.x, at.y)).map((k) => { const x = k % MW, y = (k - x) / MW; return [x, y]; });
    };
    let pool = gather();
    // a leader set down in a narrow slot steps to the roomiest clear cell it can reach, so the four can stand abreast (round-17 panels)
    const abreast = (cx, cy) => { for (let x0 = cx - 3; x0 <= cx; x0++) { let ok = true; for (let x = x0; x < x0 + 4 && ok; x++) ok = x === cx || !blocked(x, cy); if (ok) return true; } return false; };
    const roomOf = (x, y) => (map.rooms || []).filter((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0],   /* (the smallest room holding the cell: round-50 panels, a hall taken for room 2) */ inRoom = (r, x, y) => !r || x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
    const roomy = (r) => { if (!r) return true; for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) if (!blocked(x, y) && abreast(x, y)) return true; return false; };   /* (a coffin aisle or bay too narrow for four is no place to stand: round-19 panels) */
    if (!opts.keepAt && !abreast(at.x, at.y)) { const room = roomOf(at.x, at.y), tight = !roomy(room); RX = tight ? 12 : 5; RY = tight ? 6 : 3; strict = !tight; const near = gather(); strict = true;   /* (out through the corridor's own doorway: round-20, a heart that is a coffin corridor) */ let best = null, bs = -1e9;   /* (scored on one scale with the candidates; the old start score beat every cell, so nobody moved: round-20 panels) */
      for (const [x, y] of near) { if (blocked(x, y) || behind(x, y) || P(x, y) >= 0 || !tight && !inRoom(room, x, y)) continue;   /* (within the leader's own room: round-18 panels, a step into a corridor split the party) */ let row = 0; for (let dx = -2; dx <= 2; dx++) if (!blocked(x + dx, y)) row++; const sc = (abreast(x, y) ? 100 : 0) + row * 10 + (!blocked(x, y - 1) ? 2 : 0) + (!blocked(x, y + 1) ? 3 : 0) - (Math.abs(x - at.x) + Math.abs(y - at.y)) * .5; if (sc > bs) { bs = sc; best = { x, y }; } }
      RX = 3; RY = 2; if (best) { at = best; lead.pos.set(at.x + .5, at.y + .5); pool = gather(); } }
    if (pool.length < 3 || new Set(pool.map(([x]) => x)).size < 3) { RX = 5; RY = 3; pool = gather(); } if (pool.length < 3) { strict = false; pool = gather(); }
    { const r = roomOf(at.x, at.y), own = pool.filter(([x, y]) => inRoom(r, x, y)); if (own.length >= 3) pool = own; }   /* (the whole party in the leader's room, never one member through a doorway: round-19 panels) */   /* (a wider look before a doorway will do: round-17 panels, parties in single file among coffins) */   // (a narrow passage: its own doorways and width will do)
    // a formation first: four abreast on one clear row, nothing within a cell of anyone, a clear row before them (the camera
    // side), in the leader's room and near where they came in; the old gathering only when no such row is found (round-49/50 panels)
    if (!opts.keepAt && party.length > 1) {
      const n = party.length, room0 = opts.stayRoom || roomOf(at.x, at.y), near1 = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (P(x + dx, y + dy) >= 0 && !linkAt.has(I(x + dx, y + dy)) || gAt.has(I(x + dx, y + dy))) return true; return hits(x + .5, y + .5, .62) || nearBox(x + .5, y + .5, .6) || nearBox(x + .5, y - .15, .4) || tallBehind(x, y); };   /* (half a cell clear behind every head: round-59 panels) */
      // a ladder of shapes, strictest first (round-50/51 panels: the old gathering came back wherever the strict row failed):
      // four abreast clear all round; four abreast clear on the camera side; two and two; then the same in any room near by
      const row = [...Array(n)].map((_, k2) => [k2, 0]), pair = [[0, 0], [1, 0], [-1, -1], [2, -1]].slice(0, n);   /* (the back pair a full cell out to the sides, seen past the front pair: round-52 panels) */
      const tiny = !!(room0 && (room0.w < 4 || room0.w * room0.h < 14)), stay = !!(opts.stay || map.entrance && at0.x === map.entrance.x && at0.y === map.entrance.y);   /* (a small room is tried inside first, then framed from beside it: round-58 panels) */   /* (a niche too small for four is framed from the room beside it: round-44 panels) */   /* (a party coming in, or sent to a room, keeps to it: round-53 panels, zooms lost the hatch and heart shots the heart) */
      // one scored search over every spot and shape (round-62 panels: a ladder of strict rungs traded one fault for another,
      // strict rules sent parties out of their room and loose ones let props touch them): hard limits only for what cannot
      // be (a wall, a prop or a gathering node under a foot, the hatch and its column, a bridge), everything else costs
      const flank = [[0, 0], [1, 0], [3, 0], [4, 0]].slice(0, n), box = [[0, 0], [1, 0], [0, -1], [1, -1]].slice(0, n);
      const wedge = [[0, 0], [1, 0], [2, 0], [1, -1]].slice(0, n), shapes = [[row, 0, 'row'], [flank, 2.5, 'flank'], [wedge, 4.5, 'wedge'], [pair, 5, 'pair'], [box, 32, 'box']];   /* (three abreast and one a step back between them, for a room too narrow for four: round-65 panels) */
      let pass = 0; const hard = (x, y) => looseBlocked(x, y) || P(x, y) >= 0 || G(x, y) === 'liquid' || !pass && (doorGap(x, y) || across(x, y) !== null && runLen(x, y, 1, 0) < 2 && runLen(x, y, 0, 1) < 2) || map.entrance && x === map.entrance.x && y >= map.entrance.y - 1 && y <= map.entrance.y + 2 && !(x === at0.x && y === at0.y && false);
      const boxIn = (x0, y0, x1, y1, hmin) => propBox.some(([a, b, c, d, h = 1]) => h >= hmin && c > x0 && a < x1 && d > y0 && b < y1);
      const cellCost = (x, y) => { let c = 0;
        if (boxIn(x + .05, y + .1, x + .95, y + .9, 0)) c += 14;   /* feet inside a drawn piece's bounds */
        if (boxIn(x - .3, y - .3, x + 1.3, y + 1.3, 1.3)) c += 9;   /* a tall piece at a side or corner: round-63 panels, the core on a shoulder */
        { const wb = G(x, y - 1) === 'liquid', wf = G(x, y + 1) === 'liquid'; if (wb && wf) c += 24; else if (wb || wf) c += 8; if (G(x - 1, y) === 'liquid' || G(x + 1, y) === 'liquid') c += 3; }   /* water behind or before a member reads like a wall, a strip between two runs like a ledge: round-55 panels */
        if (boxIn(x - .3, y + .15, x + 1.3, y + .85, 0)) c += 6;   /* something at a member's side */
        if (boxIn(x + .1, y - 1.7, x + .9, y + .1, 1.3)) c += 12; else if (boxIn(x + .15, y - 1, x + .85, y + .1, .9)) c += 9; else if (boxIn(x + .2, y - .35, x + .8, y + .1, 0)) c += 2.5;   /* behind the head: tall a cell back, waist-high half a cell, anything right behind */
        if (boxIn(x + .15, y + 1, x + .85, y + 3, 1.3)) c += 10; else if (boxIn(x + .15, y + 1, x + .85, y + 2, .3)) c += 10; else if (P(x, y + 1) >= 0 || boxIn(x + .2, y + 1, x + .8, y + 2, 0)) c += 7;   /* in front, on the camera side */
        if (near1(x, y)) c += 1.5;
        if (doorGap(x, y) || across(x, y) !== null && runLen(x, y, 1, 0) < 2 && runLen(x, y, 0, 1) < 2) c += 9;
        if (linkAt.has(I(x, y + 1)) || linkAt.has(I(x, y - 1))) c += 4;
        if (solid(x, y - 1) && !solid(x, y + 1)) c -= .3;   /* a back wall reads well */
        return c; };
      const cache = new Map(), cc = (x, y) => { const k = I(x, y); if (!cache.has(k)) cache.set(k, cellCost(x, y)); return cache.get(k); };
      let best = null, bs = 1e9; const cands = []; for (pass = 0; pass < 2 && (!best || bs > 40); pass++) { const R = pass ? 9 : stay ? Math.max(4, room0 ? Math.max(room0.w, room0.h) : 5) : 10;
      for (const [shape, sp, nm] of shapes) for (let y = at.y - R; y <= at.y + R; y++) for (let x0 = at.x - R - 2; x0 <= at.x + R; x0++) {
        let ok = true, c = sp, out = 0; for (const [dx, dy] of shape) { const x = x0 + dx, yy = y + dy; if (hard(x, yy) || !pass && G(x, yy - 1) === 'liquid' && G(x, yy + 1) === 'liquid') { ok = false; break; } c += cc(x, yy);   /* (never on a strip between two water runs: round-55/56 panels) */ if (room0 && !inRoom(room0, x, yy)) { out++; if (opts.stay && !tiny && !pass) { ok = false; break; } } }   /* (a room shot never leaves a room four can stand in) */
        if (!ok) continue; if (nm === 'flank') { const gx = x0 + 2; if (!open(gx, y) || G(gx, y) === 'liquid') continue; if (!((P(gx, y) >= 0 && across(gx, y) === null) || propBox.some(([a, b, c2, d, h = 1]) => h >= .4 && (a + c2) / 2 > gx + .15 && (a + c2) / 2 < gx + .85 && c2 - a >= .35 && d > y - .6 && b < y + .8)   /* (the piece must stand in the gap, centred in it and wide enough to fill it: round-78 panels, a rubble heap grazing the gap's edge left it bare on screen) */ || map.entrance && gx === map.entrance.x && Math.abs(y - map.entrance.y) <= 2)) { if (!pass) continue; c += 7; } }   /* an empty flank is refused outright: costs never moved one in three rounds */   /* a flank stands round something: a hatch, pier, column, cushions (round-63 panels) */
        if (nm === 'wedge') { if (!open(x0 + 2, y - 1) || hard(x0 + 2, y - 1)) continue; if (room0 && room0.w >= 4) { if (!pass) continue; c += 8; } }   /* the wedge is for rooms too narrow for a row: elsewhere only when no row will do, still before a 2x2 */ if (nm === 'box') { if (room0 && room0.w < 7 || !open(x0 - 1, y - 1) || !open(x0 + 2, y - 1) || G(x0 - 1, y - 1) === 'liquid' || G(x0 + 2, y - 1) === 'liquid' || solid(x0 - 1, y) || solid(x0 + 2, y)) continue; }   /* a 2x2 only where its back pair has floor beside it to stand out onto (round-52/63 panels: members behind walls, feet over water) */   /* the flank's gap is open floor (the hatch, a cushion row) */
        c += out * (opts.stay ? (tiny ? 22 : 30) : 12) + (Math.abs(x0 + 1 - at.x) + Math.abs(y - at.y) * 1.2) * (stay ? .35 : .5);
        if (!room0 || out === shape.length) { const r = roomOf(x0 + 1, y); if (!r) c += 4; }   /* a corridor is a poor place to stand */
        if (pass) c += 8; { const xs = shape.map(([dx]) => x0 + dx), yb = y; if (solid(Math.min(...xs) - 1, yb)) c += 1.2; if (solid(Math.max(...xs) + 1, yb)) c += 1.2; const rs = new Set(shape.map(([dx, dy]) => roomOf(x0 + dx, y + dy))); if (rs.size > 1) { if (!pass) continue; c += 10; } { const r0 = roomOf(x0 + 1, y); if (r0 && r0.h > 3 && y === r0.y + r0.h - 1 && solid(x0 + 1, y + 1) && solid(x0 + 1, y + 2)) c += 6; }   /* (a deep room's camera-edge row with thick wall below costs a little: round-66 panel, a wall-top band under the party) */ for (let xx = Math.min(...xs); xx < Math.max(...xs); xx++) if (solid(xx, y) || solid(xx, y - 1) && solid(xx, y + 1) && !shape.some(([dx, dy]) => x0 + dx === xx && dy === 0)) { c += 12; break; } }   /* (one group in one room, nothing walled between them: round-65 panels, a party split across a jamb) */   /* (a free cell at each end of the row: round-64 panels, member 4 against a wall) */
        const cand = { x0, y, shape, nm, c, out, tier: nm + ' ' + c.toFixed(1) + (out ? ' out' + out : '') + (pass ? ' wide' : '') }; cands.push(cand); if (c < bs) { bs = c; best = cand; } } }
      /* What the camera sees: each member's body sampled at three heights and three widths, each point marched toward the camera (it looks down the map at about 40 degrees); a point behind a drawn piece or a team-mate is covered. The cheapest spots are tried in order and the first where no head is covered and no member is more than a fifth hidden wins (round-44 to 67 panels: costs alone never kept shoulders and heads clear). */
      if (best) { const posOf = (q, dx, dy) => [q.x0 + dx + .5 + (q.nm === 'box' && dy < 0 ? (dx ? .5 : -.5) : q.nm === 'wedge' && dy < 0 ? .5 : 0), q.y + dy + .5];
        let q0y = 0; const pierish = (x, y) => { let k = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && solid(x + dx, y + dy)) k++; return k < 0; };   /* (walls in front are off: the camera cut brings every wall run, jamb and pier before the party down to a stub that hides nobody, round-69 panels; kept for a later cut-aware test) */   /* a wall end, jamb or pier the camera cut leaves standing (round-68 panels: member 1 behind a wall end) */
        const hidden = (q) => { q0y = q.y; const ms = q.shape.map(([dx, dy]) => posOf(q, dx, dy)); const near = propBox.filter(([a, b, c2, d]) => c2 > q.x0 - 2 && a < q.x0 + 7 && d > q.y - 1.5 && b < q.y + 5); let worst = 0;
          for (const [mx, mz] of ms) { let n = 0; for (const h0 of [.35, .85, 1.35]) for (const ox of [-.18, 0, .18]) { const px = mx + ox; let hit = false; for (let dz = .15; dz <= 3.2 && !hit; dz += .1) { const py = h0 + .85 * dz, pz = mz + dz; if (py > 3) break; for (const [a, b, c2, d, h] of near) if (px > a && px < c2 && pz > b && pz < d && py < h) { hit = true; break; } if (!hit && py < 2.2) { const wx = Math.floor(px), wz = Math.floor(pz); if (wz > Math.floor(mz) && solid(wx, wz) && pierish(wx, wz)) hit = true; } if (!hit && !q.loose) for (const [tx, tz] of ms) if (tz > mz + .05 && Math.abs(px - tx) < .2 && Math.abs(pz - tz) < .12 && py < 1.6) { hit = true; break; } } if (hit) { n += h0 < .5 ? .6 : 1; if (h0 > 1) n += 3; }   /* (below the knee counts lightly: round-68 panels' split rule, heads fully seen) */ } if (near.some(([a, b, c2, d, h]) => h >= .55 && h <= 1.3 && a < mx + .25 && c2 > mx - .25 && d > mz - .9 && b < mz + .1)) n += 3;   /* (only table-height pieces, by their nearest edge, and one level with the feet counts: round-79 panel, a fallen column lying flat moved temple parties out of the altar's frame and the sewer crate at the hips went uncounted) */ else if (near.some(([a, b, c2, d, h]) => h > .9 && a < mx + .25 && c2 > mx - .25 && d > mz - 1.1 && b < mz - .15)) n += 1.8;   /* (a table or chest right behind the feet cuts the member at the hips and fails the spot: round-78 panels) */ else if (near.some(([a, b, c2, d, h]) => h > 1.3 && a < mx + .25 && c2 > mx - .25 && d > mz - 1.6 && b < mz - .15)) n += 1.2;   /* tall furniture right behind a head (round-75 panel: a locker, tables, a sarcophagus) */ { const cx = Math.floor(mx), cz = Math.floor(mz); for (const sx of [-1, 1]) if (solid(cx + sx, cz) && solid(cx + sx, cz + 1) && solid(cx + sx, cz + 2) && !ms.some(([ox]) => sx < 0 ? ox < mx - .1 : ox > mx + .1)) n += 1.8; }   /* (only the outermost member on that side, and only a wall that runs on toward the camera: round-74 panels, rows turned into wedges) */   /* a wall running toward the camera right beside a member eats its near side (round-71 to 73 panels: sewer s1 member 1 behind the wall end) */ if (near.some(([a, b, c2, d, h]) => h > .3 && a < mx + .3 && c2 > mx - .3 && b < mz + 1.1 && d > mz + .35)) n = 9; worst = Math.max(worst, n / 9); } return worst; };   /* (a piece standing right in front of the feet fails the spot: round-58/69 panels, coffins and blocks at the shins) */
        cands.sort((a, b) => a.c - b.c); const b0 = best; if (typeof window !== 'undefined') window.__seen = cands.filter((q) => !q.out).slice(0, 12).map((q) => [q.tier, q.x0, q.y, +hidden(q).toFixed(2)]); window.__pb = propBox.filter(([a, b, c2, d]) => c2 > b0.x0 - 1 && a < b0.x0 + 5 && d > b0.y && b < b0.y + 4).map((q) => q.slice(0, 5).map((v) => +v.toFixed(2))); const tidy = (q) => { const ms = q.shape.map(([dx, dy]) => posOf(q, dx, dy)), back = Math.max(...ms.map(([, pz]) => pz)); let k = 0; for (const [mx, mz] of ms) for (const e of propBox) if (e[5] && e[4] > .15 && e[4] < 1.1 && e[2] - e[0] < 1.25 && e[3] - e[1] < 1.25 && e[0] < mx + .3 && e[2] > mx - .3 && e[1] < mz + 1.1 && e[3] > mz - .9) { const ex = (e[0] + e[2]) / 2, ez = (e[1] + e[3]) / 2; let to = null, bd = 1e9; for (let pass2 = 0; pass2 < 1 && !to; pass2++) for (let yy = Math.floor(ez) - 5; yy <= Math.floor(ez) + 2; yy++) for (let xx = Math.floor(ex) - 5; xx <= Math.floor(ex) + 5; xx++) { const fore = yy + .5 - back >= 1.9 && e[4] < .95; if (yy + .5 > back && !fore || !open(xx, yy) || P(xx, yy) >= 0 || G(xx, yy) === 'liquid' || room0 && !inRoom(room0, xx, yy) && (pass2 === 0 || Math.hypot(xx + .5 - ex, yy + .5 - ez) > 3.2) || !(solid(xx, yy - 1) || solid(xx - 1, yy) || solid(xx + 1, yy) || fore && solid(xx, yy + 1))) continue;   /* (or two rows toward the camera against the cut wall, under its sightline: round-90 panels, sewer s1's 4x4 room had no cell behind) */ if (ms.some(([px, pz]) => { const dz = yy + .5 - pz, dx = Math.abs(xx + .5 - px), hw = (e[2] - e[0]) / 2; return Math.abs(dz) < .5 ? dx < hw + .45 : dz < 0 && dx < .5 + hw + .35 && dz > (e[4] < .4 ? -1.2 : -2.9) || dz > 0 && dz < 1.6 && dx < 1; })) continue;   /* (beside the party on its own row is fine with a cell of gap; behind, out of every member's column unless three rows back: round-72 panel, the sewer bench rejected) */   /* (out of every member's column unless three rows back or under knee height: round-82/71 panels, a heap drawn on a crown) */ if (map.entrance && Math.abs(xx - map.entrance.x) + Math.abs(yy - map.entrance.y) < 2) continue; if (propBox.some((o) => o !== e && o[4] > 0 && o[0] < xx + .95 && o[2] > xx + .05 && o[1] < yy + .95 && o[3] > yy + .05)) continue; const dd = Math.hypot(xx + .5 - ex, yy + .5 - ez) + (ms.some(([, pz]) => Math.abs(yy + .5 - pz) < .5) ? 3 : 0) + (room0 && !inRoom(room0, xx, yy) ? 6 : 0) + (yy + .5 > back ? 4 : 0); if (dd < bd) { bd = dd; to = [xx, yy]; } }   /* (behind before beside: round-84 panels; nothing leaves its room: round-74 to 76 panels, a pipe outlet moved into the passage broke the words) */ if (to) { const sx = to[0] + .5 - ex, sz = to[1] + .5 - ez; e[5].position.x += sx; e[5].position.z += sz; e[0] += sx; e[2] += sx; e[1] += sz; e[3] += sz; k++; (q.moves ??= []).push([Math.floor(ex), Math.floor(ez), to[0], to[1]]); undo.push([e, sx, sz]); } } if (k) q.tier += ' moved ' + k; return k; }, undo = [], untidy = (q) => { for (const [e, sx, sz] of undo) { e[5].position.x -= sx; e[5].position.z -= sz; e[0] -= sx; e[2] -= sx; e[1] -= sz; e[3] -= sz; } undo.length = 0; q.moves = undefined; q.tier = q.tier.replace(/ moved \d+/, ''); };   /* (small loose clutter (under 1.1 high, 1.25 across; never coffins, tables or anything rooted) round a blocked party moves to a free cell against a back or side wall, on or behind the party's row and clear of the heads, never deleted and never to the camera side: round-69 to 81 panels) */ let kept = false; if (!b0.out && hidden(b0) > .23 && tidy(b0)) { if (hidden(b0) > .3) untidy(b0); else kept = true; }   /* (moves that do not free the spot are put back: round-82 panels, pieces shifted with no note when the party then went elsewhere) */   /* (tidy the start spot first, so the party stays in its room: round-81 panels, keep s2 L0 sent out by two chairs) */ let pick = kept ? b0 : null; for (let i = 0, t = 0; !pick && i < cands.length && t < 120 && cands[i].c <= b0.c + 12; i++) { if (cands[i].out && !b0.out) continue; t++; if (hidden(cands[i]) <= .23) { pick = cands[i]; break; } } if (!pick && !b0.out) for (let i = 0, t = 0; i < cands.length && t < 120 && cands[i].c <= b0.c + 12; i++) { if (cands[i].out) continue; t++; if (hidden(cands[i]) <= .3) { pick = cands[i]; break; } }   /* (a slightly marked spot in the start room still beats leaving it: round-76 panel, a 4-wide room with walls at both ends) */
        if (!pick && !b0.out) for (let i = 0; i < cands.length && i < 80 && cands[i].c <= b0.c + 45; i++) if ((!cands[i].out || Math.abs(cands[i].x0 - b0.x0) + Math.abs(cands[i].y - b0.y) <= 5) && hidden(cands[i]) <= (cands[i].out ? .15 : .23)) {   /* (a party leaving its room goes at most 5 cells: round-79 panel, 11 cells into a bare corridor) */ pick = cands[i]; break; } if (!pick && !b0.out && hidden(b0) >= .6) for (let i = 0; i < cands.length && i < 80 && cands[i].c <= b0.c + 45; i++) if (hidden(cands[i]) <= (cands[i].out ? .15 : .23)) { pick = cands[i]; break; }   /* (farther, and only from a badly blocked spot, only when nothing within 5 cells passes: round-80 panels, a crypt party left standing among the coffins) */ if (pick && pick.nm !== 'row' && !(kept && pick === b0)) { for (let i = 0; i < cands.length && i < 160 && cands[i].c <= pick.c + 15; i++) if (cands[i].nm === 'row' && !!cands[i].out === !!pick.out && hidden(cands[i]) <= .23) { pick = cands[i]; break; } }   /* (a passing row beats a pair, wedge or flank within 15: round-64/75 panels) */
        if (pick && pick !== b0) { best = pick; best.tier += ' seen'; } if (best !== b0 && b0.moves) untidy(b0); if (best && hidden(best) > .3) { undo.length = 0; tidy(best); if (hidden(best) > .3 && !best.out) { untidy(best); let alt = null; for (let i = 0, t = 0; i < cands.length && t < 24 && cands[i].c <= best.c + 20; i++) { const q = cands[i]; if (q.out || q === best) continue; t++; undo.length = 0; if (hidden(q) <= .3 || tidy(q) && hidden(q) <= .3) { alt = q; break; } untidy(q); } if (!alt) for (let i = 0; i < cands.length && i < 160 && cands[i].c <= best.c + 45; i++) { const q = cands[i]; if (q.out && Math.abs(q.x0 - best.x0) + Math.abs(q.y - best.y) <= 5 && hidden(q) <= .23) { alt = q; break; } }   /* (then a clear spot just outside the room: round-84 to 87 panels, sewer s1's 4x4 room blocked for ten rounds) */ if (alt) { best = alt; if (!best.tier.includes(' seen')) best.tier += ' seen'; } else { undo.length = 0; tidy(best); } } }   /* (a spot the moves cannot free tries the room's other spots, each with its own moves, before it is kept: round-83/72 panels) */  if (best && hidden(best) > .3 && room0 && !best.out) { const had = best.moves; if (had) untidy(best); let lr = null; for (const [shape, , nm] of shapes.filter(([, , n]) => n !== 'box')) for (let y = room0.y; y < room0.y + room0.h && !lr; y++) for (let x0 = room0.x - 1; x0 < room0.x + room0.w && !lr; x0++) { if (!shape.every(([dx, dy]) => inRoom(room0, x0 + dx, y + dy) && !hard(x0 + dx, y + dy))) continue; const q = { x0, y, shape, nm, c: best.c, out: 0, tier: nm + ' last' }; if (hidden(q) <= .3) lr = q; } if (lr) best = lr; else if (had) { undo.length = 0; tidy(best); } }   /* (last, any shape anywhere in the room that no piece hides, a 2x2 in a small room included: round-90 panels, sewer s1 blocked twelve rounds) */
  if (best && hidden(best) > .3) best.tier += ' blocked ' + hidden(best).toFixed(2);   /* (a spot kept though it fails says so: round-71 panel) */ }      /* (spots in the start room are tried first: round-68 panels, the check walked parties out) */

      const tier = best?.tier;
      if (typeof window !== 'undefined') partyAt = best ? best.shape.map(([dx, dy]) => [best.x0 + dx + .5, best.y + dy + .5]) : []; if (typeof window !== 'undefined') window.__formation = best ? { x: best.x0, y: best.y, tier: best.tier, moves: best.moves, stay, room: room0, at, boxes: propBox.filter(([a, b, c, d]) => c > best.x0 - 2 && a < best.x0 + 6 && d > best.y - 2 && b < best.y + 2).map((q) => q.slice(0, 5).map((v) => +v.toFixed(2))) } : { none: true, stay, room: room0, at };   /* (which rung each frame took, for the panels' shot notes) */
      if (best) { at = { x: best.x0 + 1, y: best.y }; lead.pos.set(at.x + .5, at.y + .5); if (stay && map.entrance && (!opts.stay || inRoom(room0, map.entrance.x, map.entrance.y))) { const cx = best.x0 + best.shape.reduce((m, [dx]) => m + dx, 0) / best.shape.length + .5; camAim = { x: (cx + map.entrance.x + .5) / 2, y: Math.max(best.y + .5, (best.y + .5 + map.entrance.y + .5) / 2) }; }   /* (a party coming in is framed with the hatch it came by: round-54 panels, 9 of 16 zooms cut it) */ let k = 0; party.forEach((C) => { if (C === lead) return; if (k === 1) k++; const [dx, dy] = best.shape[k] || [k, 0]; const boxy = best.nm === 'box'; C.pos.set(best.x0 + dx + .5 + (boxy && dy < 0 ? (dx ? .5 : -.5) : best.nm === 'wedge' && dy < 0 ? .5 : 0), best.y + dy + .5);   /* (a 2x2's back pair stands out to the sides, seen past the front pair: round-47 panels) */ k++; }); party.forEach((C) => { C.last.copy(C.pos); C.step = 0; }); return; }
    }
    const taken = [[at.x, at.y]];
    party.slice(1).forEach((C) => { if (!pool.length) { C.pos.set(at.x + .5, at.y + .5); return; }
      const cost = ([x, y]) => Math.abs(x - at.x) + Math.abs(y - at.y) * 1.6 + (hits(x + .5, y + .5, .62) ? 4 : 0) + (solid(x, y + 1) ? 6 : 0) + (P(x, y + 1) >= 0 || P(x - 1, y + 1) >= 0 && P(x + 1, y + 1) >= 0 ? 12 : 0)   /* (never just behind a coffin, cabinet or stack in the camera's view: round-13 panels) */
        + taken.reduce((n, [tx, ty]) => n + (tx === x && Math.abs(ty - y) <= 2 ? 30 : 0), 0);
      pool.sort((p, q2) => cost(p) - cost(q2)); const [x, y] = pool.shift(); taken.push([x, y]); C.pos.set(x + .5, y + .5); });
    party.forEach((C) => { C.last.copy(C.pos); C.step = 0; }); };
  { const seen = new Set([...props, ...lateBox]); for (const g of scene.children) { if (!g.isGroup || seen.has(g)) continue; const b = boxOf(g); if (b.isEmpty() || b.min.y > .15 || b.max.y < .18 || b.max.x - b.min.x > 2.6 || b.max.z - b.min.z > 2.6) continue; const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2, gx = Math.floor(cx), gz = Math.floor(cz); if (!open(gx, gz)) continue; if (solid(gx, gz - 1) && cz - gz < .22 || solid(gx, gz + 1) && gz + 1 - cz < .22 || solid(gx - 1, gz) && cx - gx < .22 || solid(gx + 1, gz) && gx + 1 - cx < .22) continue; propBox.push([b.min.x, b.min.z, b.max.x, b.max.z, b.max.y]); } }   /* (everything standing on the floor counts, dressing too: squatters' fires, rubble, barricades; wall-hung pieces do not: round-57 panels) */
  for (const g of lateBox) { const b = boxOf(g); if (!b.isEmpty() && b.max.y > .15) propBox.push([b.min.x, b.min.z, b.max.x, b.max.z, b.max.y]); }   /* (room centrepieces, court pieces and columns count too: round-56 panels, desks and columns touching members) */
  let partyAt = [];
  place(opts.at);
  for (const [m, tx, ty] of tags) if (partyAt.some(([mx, mz]) => Math.abs(tx + .5 - mx) < 1 && mz > ty + 1 && mz < ty + 3.6)) m.visible = false;   { const slid = []; const hitAt = (fx, fz, m = .45) => partyAt.some(([mx, mz]) => Math.abs(fx - mx) < m && mz - fz > 0 && mz - fz < .95); for (const o of fixes) { const ox = o.position.x, oz = o.position.z; if (!hitAt(ox, oz)) continue; const bb = boxOf(o); if (bb.isEmpty() || bb.max.x - bb.min.x > .9 && bb.max.z - bb.min.z < .9 || bb.max.z - bb.min.z > .9 && bb.max.x - bb.min.x < .9 && false) continue;   /* (single fittings only: a strip, rail or trim run longer than a cell stays: round-91 panel) */ let done = false; const wr = Math.floor(oz - .1); const pcx = partyAt.reduce((m, [mx]) => m + mx, 0) / Math.max(1, partyAt.length); for (const sx of [.5, -.5, 1, -1, 1.5, -1.5, 2, -2, 3, -3, 4, -4].sort((p, q) => Math.abs(p) + .6 * Math.abs(ox + p - pcx) - Math.abs(q) - .6 * Math.abs(ox + q - pcx))) {   /* (toward the party's middle first, not always left: round-94 panel) */ const nx = ox + sx, cx = Math.floor(nx); if (!solid(cx, wr) || !open(cx, wr + 1) || hitAt(nx, oz, .72) || fixes.some((f) => f !== o && Math.abs(f.position.x - nx) < .8 && Math.abs(f.position.z - oz) < .3)) continue;   /* (clear of a member's staff or spear, and a cell from the next fitting: round-82 panel) */ o.position.x = nx; for (const L of lights) if (Math.abs(L.x - ox) < .6 && Math.abs(L.z - oz) < 1) L.x += sx; slid.push([+ox.toFixed(2), +oz.toFixed(2), +nx.toFixed(2)]); done = true; break; } if (!done) { const up = Math.min(.42, (look.wh || WH) - .1 - bb.max.y); if (up >= .22) { o.position.y += up; for (const L of lights) if (Math.abs(L.x - ox) < .6 && Math.abs(L.z - oz) < 1) L.y += up; slid.push([+ox.toFixed(2), +oz.toFixed(2), 'raised']); } else slid.push([+ox.toFixed(2), +oz.toFixed(2), 'stayed']); }   /* (never through the wall top: round-83 panel) */ }   /* (no free stretch of wall: hung higher, clear above the head: round-82 panel) */ if (typeof window !== 'undefined' && window.__formation) window.__formation.slides = slid; }   /* (a fitting whose drawing sits on a head on screen (the wall within a row behind the member) slides along its own wall, its light with it; nothing is hidden: round-92/81 panels, lights with no source and rooms stripped by hiding) */   /* (no sprayed word right behind a head: round-78 to 87 panels, NOT HERE behind member 3) */

  // ---------- camera and post ----------
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); if (typeof window !== 'undefined') window.__cam = cam;
  let composer = null, W0 = 0, H0 = 0;
  const vs = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
  const makeComposer = (w, h) => {
    composer?.dispose?.(); composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(w, h);
    composer.addPass(new RenderPass(scene, cam));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), .34 * Math.min(1, Math.max(.45, (opts.zoom || 1.3) / 1.3)), .4, .92));   /* (a close-up blooms less, so a lamp's glow stays its size in the world: round-27 panel) */
    if (!low) for (const dir of [new THREE.Vector2(1, 0), new THREE.Vector2(0, 1)]) composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(w, h) }, dir: { value: dir }, focus: { value: .52 }, band: { value: .27 }, amount: { value: 5.5 * Math.min(1, w / 1600) + 1.5 } }, vertexShader: vs,
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform vec2 dir; uniform float focus, band, amount; varying vec2 vUv;
      void main(){ float dy = vUv.y - focus; float b = dy < 0. ? band * 1.55 : band; float d = max(0., abs(dy) - b) / (0.5 - b); float r = amount * d * d;
        vec4 c = vec4(0.); float tw = 0.; for (int i=-6;i<=6;i++){ float w = exp(-float(i*i)/18.); c += texture2D(tDiffuse, vUv + dir * float(i) * r / res) * w; tw += w; } gl_FragColor = c / tw; }` }));
    { const h = (scene.background?.isColor ? scene.background : voidC).clone(), L = h.r * .3 + h.g * .59 + h.b * .11; const lift = new THREE.Vector3(h.r, h.g, h.b).multiplyScalar(1 / Math.max(L, .002)).lerp(new THREE.Vector3(1, 1, 1), .35).multiplyScalar(darkLevel ? .007 : .0062); composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, lift: { value: lift } }, vertexShader: vs, fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 lift; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - .5; float v = smoothstep(.85, .28, length(p * vec2(1.05, 1.25))); float l = dot(c.rgb, vec3(.3, .59, .11)); gl_FragColor = vec4(c.rgb * mix(.62, 1., v) + lift * (1. - smoothstep(.0, .05, l)), 1.); }` })); }   /* (the lift takes the level's shadow hue and fades out above the deep shadows, full in dark levels and lighter elsewhere: round-75/86 panels, a grey lift made shadows milky and flattened the keep) */   /* (a softer vignette and a small black lift, so no corner or void is pure black: round-77 to 85 panels' gate, darkest 5% at 8/255 or more) */
    composer.addPass(new OutputPass());
  };
  const resize = () => { const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight); if (w === W0 && h === H0) return; W0 = w; H0 = h;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 44 : 30; cam.updateProjectionMatrix(); makeComposer(w, h); };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(host);
  // lift: the view aims this far south of the party, so the party stands higher on screen (above the Engine's narration)
  // the camera keeps to the part of the map that is built (a building's plan sits in a margin of solid ground)
  const camBox = (() => { let x0 = MW, x1 = 0, y0 = MH, y1 = 0; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (open(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return x1 < x0 ? { x0: 0, x1: MW, y0: 0, y1: MH } : { x0: x0 - 1, x1: x1 + 2, y0: y0 - 1, y1: y1 + 2 }; })();
  const Z = opts.zoom || 1, LIFT = opts.lift || 0, camGoal = () => turnedNow() ? (() => { const A = camAim || lead.pos, d = LIFT + 9.9 * Z; return new THREE.Vector3(A.x + Math.sin(yaw) * d, 8.4 * Z, A.y + Math.cos(yaw) * d); })() : camGoal0(), camGoal0 = () => { const A = camAim || lead.pos;
    // the view slides toward the map so little of the frame is the void past its edge, the party kept well inside it
    // (round-6 to round-9 panels: zoomed shots half black)
    const hw = 6.2 * Z, hh = 3.6 * Z, fit = (v, half, lo, hi) => { const size = hi - lo, want = size > half * 2 ? Math.min(hi - half, Math.max(lo + half, v)) : lo + size / 2; return v + Math.max(-half * .3, Math.min(half * .3, want - v)); };
    // the ground the frame really shows (a tilted view: little past the party toward the camera, much beyond it): the near
    // edge of the frame is kept on the map, where the void past it fills most of the picture (round-12 to 15 panels)
    const pitch = Math.atan2(8.4 * Z - .75, 9.9 * Z + .5), hf = cam.fov * Math.PI / 360, reach = LIFT + 9.9 * Z, near = reach - 8.4 * Z / Math.tan(pitch + hf), far = pitch > hf ? reach - 8.4 * Z / Math.tan(pitch - hf) : -1e9;
    let fz = A.y;   /* the party's own room bounds the near edge too: solid rock past its south wall filled the lower fifth (round-37 to 39 panels) */ { const cx = Math.floor(A.x); let ry = Math.floor(A.y); let run = 0; for (let yy = ry; yy < MH && yy < ry + 14; yy++) { let o = 0; for (let dx = -2; dx <= 2; dx++) if (open(cx + dx, yy)) o++; if (o) { ry = yy; run = 0; } else if (++run >= 2) break; } const edge = ry + 1.6; if (fz + near > edge) fz = Math.max(edge - near, A.y - .65 * (near - LIFT)); }   /* (no push away from the far edge: the frame shows far more beyond the party than before it, round-16 panels saw parties shoved to the top) */ if (fz + near > camBox.y1) fz = Math.max(camBox.y1 - near, A.y - .65 * (near - LIFT));   /* (further, round-37 to 39 panels: void filled the lower fifth) */   /* (only so far that the party stays in the middle band, in focus: round-16 panels; the far edge is left alone, its void small on screen) */
    return new THREE.Vector3(fit(A.x, hw, camBox.x0, camBox.x1), 8.4 * Z, fz + LIFT + 9.9 * Z); };

  // ---------- the doors and chests of a map made by hand: swapped as they are opened, the scene left standing ----------
  const things = new Map();
  const dropThing = (id) => { const t = things.get(id); if (!t) return; scene.remove(t.g); t.g.traverse((o) => { if (o.isMesh && o.userData.own) o.geometry.dispose(); }); solids.splice(solids.indexOf(t.solid), t.solid ? 1 : 0); things.delete(id); };
  const doorLook = house || { kind: 'keep', kit: look.station ? 'space' : look.eastern ? 'eastern' : ({ post_apocalyptic: 'scrap', modern_day: 'scrap', the_1920s: 'scrap', cyberpunk: 'cyber', space_opera: 'space', wuxia_xianxia: 'eastern' })[opts.setting] || 'medieval' };   /* a generated floor's locked doors in the world's own make: a wasteland sewer's door is scrap, not oak */
  // an open door goes with the wall before the party; a shut one stays to be seen
  const cutThings = () => { for (const t of things.values()) if (t.solid === null) t.g.visible = lastCut === null || t.y <= lastCut; for (const h of hangers) h.g.visible = lastCut === null || h.wy < lastCut; };
  /* dungeon step 7: what blocks a passage that is not a lock (rubble heap, iron bars, water to the ceiling), built across the cell */
  /* a found hidden door (dungeon-secrets.ts): the section of wall that hid it stands swung open on its hinge, so the way reads as a secret door and not as a plain gap; a bookcase in houses, a wall panel on stations */
  const secretLeaf = (g, side = 1) => { const own = (m) => (m.userData.own = true, m), hinge = new THREE.Group(), face = look.house ? new THREE.MeshStandardMaterial({ color: 0x5a3c24, roughness: .8 }) : look.station ? new THREE.MeshStandardMaterial({ color: 0x70767e, metalness: .4, roughness: .6 }) : look.wallMat, slab = own(new THREE.Mesh(new THREE.BoxGeometry(.9, 2.2, .2), face)); slab.position.set(.45, 1.1, 0); hinge.add(slab);
    if (look.house) { const book = [0x7a2a22, 0x2a4a6a, 0x3c5a2a, 0x8a6a2a, 0x4a2a4a]; for (let r = 0; r < 4; r++) { const shelf = own(new THREE.Mesh(new THREE.BoxGeometry(.84, .04, .16), face)); shelf.position.set(.45, .3 + r * .5, .11); hinge.add(shelf); for (let b = 0; b < 7; b++) { if (hash(r, b, 611) < .2) continue; const bk = own(new THREE.Mesh(new THREE.BoxGeometry(.08, .28 + hash(b, r, 612) * .12, .13), new THREE.MeshStandardMaterial({ color: book[(r + b * 3) % 5], roughness: .85 }))); bk.position.set(.1 + b * .11, .3 + r * .5 + .16, .13); hinge.add(bk); } } }
    else { const rim = own(new THREE.Mesh(new THREE.BoxGeometry(.92, 2.22, .02), new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 1 }))); rim.position.set(.45, 1.1, -.11); hinge.add(rim); }
    hinge.position.set(-.45, 0, 0); hinge.rotation.y = -.75 * side; g.add(hinge); };
  const blockThing = (g, how) => { const own = (m) => (m.geometry && (m.userData.own = true), m);
    if (how === 'rubble') { const tones = look.station ? [0x6a6e74, 0x585c62, 0x7c8086] : [0xa09480, 0x8a7e6c, 0xb4a892], stones = tones.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: .95 })); let k = 0; for (let i = 0; i < 22; i++) { const r = .17 + ((i * 37) % 11) / 60, m = own(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), stones[i % 3])); const a = i * 2.4, d = (i % 6) / 6; m.position.set(Math.cos(a) * d * .48, r * .6 + (i > 11 ? .3 : 0) + (i > 17 ? .28 : 0), Math.sin(a) * d * .42); m.rotation.set(i, i * .7, i * 1.3); g.add(m); k++; } const beam = own(new THREE.Mesh(new THREE.BoxGeometry(1.05, .12, .14), new THREE.MeshStandardMaterial({ color: 0x5a3e24, roughness: .9 }))); beam.position.set(0, .55, .05); beam.rotation.z = .5; g.add(beam); }
    else if (how === 'bar') { const iron = new THREE.MeshStandardMaterial({ color: 0x3a3a40, metalness: .7, roughness: .45 }); for (let i = 0; i < 6; i++) { const b = own(new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1.9, 6), iron)); b.position.set(-.42 + i * .168, .95, 0); g.add(b); } for (const y of [.35, 1.2, 1.85]) { const h = own(new THREE.Mesh(new THREE.BoxGeometry(1, .06, .07), iron)); h.position.set(0, y, 0); g.add(h); } }
    else if (how === 'flood') { /* the passage brims with dark water nearly to the ceiling: a deep murky surface level with the floor's edge, with floating wreckage */ const body = own(new THREE.Mesh(new THREE.BoxGeometry(1.02, .86, 1.02), new THREE.MeshStandardMaterial({ color: look.station ? 0x1c3c44 : 0x2e3522, transparent: true, opacity: .8, roughness: .3, depthWrite: false }))); body.position.y = .43; body.userData.noShadow = true; g.add(body); /* the water stands knee-high and higher in the passage, murkier than the channels, so it reads as a flood and not as one more channel */ const w = own(new THREE.Mesh(new THREE.PlaneGeometry(1.02, 1.02), new THREE.MeshStandardMaterial({ color: look.station ? 0x2a5460 : 0x46503a, transparent: true, opacity: .95, roughness: .08, metalness: .3 }))); w.rotation.x = -Math.PI / 2; w.position.y = .86; w.userData.noShadow = true; g.add(w); const foam = new THREE.MeshBasicMaterial({ color: 0xc8cdb4, transparent: true, opacity: .35, depthWrite: false }); for (const z of [-.5, .5]) { const f = own(new THREE.Mesh(new THREE.PlaneGeometry(1.02, .07), foam)); f.rotation.x = -Math.PI / 2; f.position.set(0, .865, z * .97); g.add(f); } const wood = new THREE.MeshStandardMaterial({ color: look.station ? 0x6a6e74 : 0x5a4030, roughness: .9 }); for (let i = 0; i < 3; i++) { const p = own(new THREE.Mesh(new THREE.BoxGeometry(.5 - i * .1, .05, .1), wood)); p.position.set(-.2 + i * .2, .89, -.25 + i * .22); p.rotation.y = i * 1.1; g.add(p); } const rim = own(new THREE.Mesh(new THREE.TorusGeometry(.12, .012, 4, 16), new THREE.MeshBasicMaterial({ color: 0x9ac8c0, transparent: true, opacity: .4 }))); rim.rotation.x = -Math.PI / 2; rim.position.set(.18, .87, .15); g.add(rim); } };
  /* a lever, valve or vent set in the south face of a wall cell, over the floor the party uses it from, with a gleam until it is used */
  const fixtureThing = (t) => { const g = new THREE.Group(), own = (m) => (m.userData.own = true, m), metal = new THREE.MeshStandardMaterial({ color: t.kind === 'vent' ? 0x55585c : 0x4a4640, metalness: .6, roughness: .5 }), plate = own(new THREE.Mesh(new THREE.BoxGeometry(t.kind === 'vent' ? .8 : .5, t.kind === 'vent' ? .6 : .72, .08), metal)); g.add(plate); if (t.kind !== 'vent') { const rim = own(new THREE.Mesh(new THREE.BoxGeometry(.56, .78, .04), new THREE.MeshStandardMaterial({ color: 0x8a7a50, metalness: .6, roughness: .4 }))); rim.position.z = -.02; g.add(rim); }
    if (t.kind === 'lever') { const arm = own(new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .7, 8), new THREE.MeshStandardMaterial({ color: 0x9a9088, metalness: .6, roughness: .4 }))); arm.position.set(0, t.open ? -.2 : .2, .22); arm.rotation.x = t.open ? 2.5 : .65; g.add(arm); const knob = own(new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc03a28, roughness: .5 }))); knob.position.set(0, t.open ? -.48 : .48, .4); g.add(knob); }
    else if (t.kind === 'valve') { const wheel = own(new THREE.Mesh(new THREE.TorusGeometry(.27, .045, 8, 20), new THREE.MeshStandardMaterial({ color: 0xc8402a, metalness: .4, roughness: .45 }))); wheel.position.z = .16; wheel.rotation.z = t.open ? 1.2 : 0; g.add(wheel); for (let i = 0; i < 2; i++) { const s = own(new THREE.Mesh(new THREE.BoxGeometry(.54, .045, .045), wheel.material)); s.position.z = .16; s.rotation.z = i * 1.57 + (t.open ? 1.2 : 0); g.add(s); } }
    else for (let i = 0; i < 4; i++) { const slat = own(new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .05), new THREE.MeshStandardMaterial({ color: 0x2a2c2e, metalness: .5 }))); slat.position.set(0, -.15 + i * .1, .05); slat.rotation.x = t.open ? .9 : 0; g.add(slat); }
    if (!t.open) { const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.1), new THREE.MeshBasicMaterial({ color: 0xffc040, transparent: true, opacity: .95, depthWrite: false })); gem.scale.y = 1.6; gem.position.set(0, .6, .2); gem.userData.noShadow = true; g.add(gem); }
    g.position.set(t.x + .5, 1.05, t.y + 1.03); g.userData.thing = t.id; g.traverse((o) => { if (o.isMesh && !o.userData.noShadow) o.castShadow = o.receiveShadow = true; }); g.userData.noCut = true; scene.add(g); things.set(t.id, { g, solid: undefined, x: t.x, y: t.y + 1, open: t.open, locked: t.locked }); };
  const setThings = (list) => {
    const want = new Map((list || []).map((t) => [t.id, t]));
    for (const [id, was] of things) { const t = want.get(id); if (!t || t.open !== was.open || t.locked !== was.locked) dropThing(id); }
    for (const t of want.values()) {
      if (things.has(t.id) || !inside(t.x, t.y)) continue;
      if (t.kind === 'lever' || t.kind === 'valve' || t.kind === 'vent') { fixtureThing(t); continue; }
      const g = new THREE.Group(), door = t.kind === 'door', rot = door ? across(t.x, t.y) ?? facing(t.x, t.y) : facing(t.x, t.y);
      if (door && t.how === 'secret') { /* the leaf swings out into the room, the side with more open floor, not into the dark tunnel */ const dx = Math.round(Math.sin(rot)), dy = Math.round(Math.cos(rot)), open = (s) => { let n = 0; for (let a = 1; a <= 2; a++) for (let b = -1; b <= 1; b++) if (!solid(t.x + dx * a * s + dy * b, t.y + dy * a * s + dx * b)) n++; return n; }; secretLeaf(g, open(1) >= open(-1) ? 1 : -1); }
      if (door && t.how) { if (!t.open) blockThing(g, t.how); }
      else if (door) houseDoor(g, doorLook, { locked: !t.open, ajar: !!t.open }); else if (P(t.x, t.y) < 0) madeChest(g, { open: !!t.open, locked: !!t.locked }); else if (!t.open) { /* a generated floor's finds are props it already draws (dungeon-finds.ts): a small gleam above one not yet searched says it can be opened, gold, or steel-blue when locked */ const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.12), new THREE.MeshBasicMaterial({ color: t.locked ? 0x6fb4ff : 0xffc040, transparent: true, opacity: .95, depthWrite: false })); gem.scale.y = 1.6; gem.position.y = 1.2; gem.userData.noShadow = true; g.add(gem); }
      const back = door || !solid(t.x - Math.round(Math.sin(rot)), t.y - Math.round(Math.cos(rot))) ? 0 : .16;
      g.rotation.y = rot; g.position.set(t.x + .5 - Math.sin(rot) * back, 0, t.y + .5 - Math.cos(rot) * back); g.userData.thing = t.id;
      g.traverse((o) => { if (o.isMesh && !o.userData.noShadow) { o.castShadow = o.receiveShadow = true; } }); scene.add(g);
      const solid0 = door && t.open ? null : [t.x + .1, t.y + .1, t.x + .9, t.y + .9]; if (solid0) solids.push(solid0);
      things.set(t.id, { g, solid: solid0, x: t.x, y: t.y, open: t.open, locked: t.locked });
    }
    cutThings();
  };
  let lastCut = null, lastCutX = -99; const OFF = MH + 50;
  setThings(opts.things); 

  // ---------- gathering nodes (shared dungeon-gather.ts) ----------
  // a seam of ore against the wall, the metal glinting in it (a rare one gem-bright), or a clump of cave herbs; a taken
  // node is left as chipped rock or bare stalks
  const nodes = new Map();
  const ORE = { copper: 0xc8743c, iron: 0x8a8f98, silver: 0xd8dce4, gold: 0xe8c040, tin: 0xb8bcc0, coal: 0x2a2826, salt: 0xf0ece0, jade: 0x4aa878, crystal: 0xa8e0ff, gem: 0xd04878 };
  const tintOf = (item) => { const k = Object.keys(ORE).find((w) => new RegExp(w, 'i').test(item || '')); return k ? ORE[k] : 0xc8b070; };
  const setGather = (list) => {
    const want = new Map((list || []).map((n) => [n.id, n]));
    for (const [id, was] of nodes) { const n = want.get(id); if (!n || !!n.taken !== was.taken) { scene.remove(was.g); nodes.delete(id); } }
    for (const n of want.values()) {
      if (nodes.has(n.id) || !inside(n.at.x, n.at.y)) continue;
      const g = new THREE.Group(), r = rngOf(Number(n.id.slice(1)) || 1), x = Math.round(n.at.x), y = Math.round(n.at.y);
      const side = [[0, -1], [-1, 0], [1, 0], [0, 1]].find(([dx, dy]) => G(x + dx, y + dy) !== 'floor') || [0, -1];
      g.position.set(x + .5 + side[0] * .28, 0, y + .5 + side[1] * .28); scene.add(g);
      const rare = n.item === n.rare, fine = n.quality === 'fine';
      if (n.kind === 'ore') {
        g.scale.setScalar(1.5); const rock = plain(0x8a8076, { rough: .95 }), shine = plain(tintOf(n.item), { metal: .7, rough: .3, ...(rare || fine ? { emissive: tintOf(n.item), ei: .35 } : {}) });
        for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.16 + r() * .14, 0), rock); m.position.set((r() - .5) * .5, .1 + r() * .25, (r() - .5) * .3); m.rotation.set(r() * 3, r() * 3, r() * 3); g.add(m); }
        if (!n.taken) for (let i = 0; i < (rare ? 14 : 10); i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.045 + r() * .05, 0), shine); m.position.set((r() - .5) * .55, .08 + r() * .45, (r() - .5) * .34 + .1); m.rotation.set(r() * 3, r() * 3, 0); g.add(m); }
      } else {
        const stalk = plain(0xb8b090, { rough: .9 }), cap = plain(rare ? 0x9a60d8 : 0x7ab8a0, { rough: .6, ...(n.taken ? {} : { emissive: rare ? 0x9a60d8 : 0x6ac8a8, ei: .5 }) });
        for (let i = 0; i < 7; i++) { const h = .08 + r() * .18, a = r() * 6.28, d = r() * .3; const st = new THREE.Mesh(new THREE.CylinderGeometry(.012, .016, h, 5), stalk); st.position.set(Math.cos(a) * d, h / 2, Math.sin(a) * d); g.add(st);
          if (!n.taken) { const c = new THREE.Mesh(new THREE.SphereGeometry(.04 + r() * .04, 8, 4, 0, 6.28, 0, 1.5), cap); c.position.set(Math.cos(a) * d, h, Math.sin(a) * d); g.add(c); } }
      }
      g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      nodes.set(n.id, { g, taken: !!n.taken });
    }
  };
  setGather(opts.gather);

  // ---------- walking along the Engine's path ----------
  let walkJob = null;
  const walk = (points, ms) => new Promise((done) => { camAim = null;
    const pts = points.map((p) => [p.x + .5, p.y + .5]); if (!pts.length) { done(); return; }
    let length = 0; for (let i = 1; i < pts.length; i++) length += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    walkJob?.done(); walkJob = { pts, length: Math.max(.001, length), ms: Math.max(200, ms), t: 0, done };
  });
  const along = (J, s) => { let left = s * J.length; for (let i = 1; i < J.pts.length; i++) { const a = J.pts[i - 1], b = J.pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (left <= d || i === J.pts.length - 1) { const k = d ? Math.min(1, left / d) : 1; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } left -= d; } return J.pts[J.pts.length - 1]; };

  // ---------- picking a cell ----------
  const ray = new THREE.Raycaster(), floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  const onDown = (e) => { const r = el.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), cam);
    // a door or a chest is clicked where it is seen, not on the floor behind it
    const seen = things.size ? ray.intersectObjects([...things.values()].filter((t) => t.solid).map((t) => t.g), true)[0] : null;
    for (let o = seen?.object; o; o = o.parent) if (o.userData.thing) { const t = things.get(o.userData.thing); opts.onPick?.(t.x, t.y); return; }
    if (!ray.ray.intersectPlane(floorPlane, hit)) return; const x = Math.floor(hit.x), y = Math.floor(hit.z); if (inside(x, y)) opts.onPick?.(x, y); };
  el.addEventListener('pointerdown', onDown);

  // ---------- each frame ----------
  let lastCell = -1, clock = 0, last = performance.now(), disposed = false;
  const tick = (dt, force) => {
    clock += globalThis.__d3still ? 0 : dt;   /* (QC shots freeze flicker, smoke and sparks so a frame with no change renders the same: round-78 panels) */
    if (walkJob) { const J = walkJob; J.t = Math.min(1, J.t + dt * 1000 / J.ms); const [x, y] = along(J, J.t); lead.pos.set(x, y);
      if (J.t >= 1) { walkJob = null; J.done(); } }
    const moving = !!walkJob;
    if (moving) { if (!trail.length || Math.hypot(trail[0][0] - lead.pos.x, trail[0][1] - lead.pos.y) > .05) trail.unshift([lead.pos.x, lead.pos.y]); if (trail.length > 200) trail.length = 200; }
    party.slice(1).forEach((C, i) => { const want = (i + 1) * .8; let acc = 0, prev = [lead.pos.x, lead.pos.y], tgt = null;
      for (const p of trail) { acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; if (acc >= want) { tgt = p; break; } }
      const ox = C.pos.x, oy = C.pos.y; if (tgt) { const gx = tgt[0] - ox, gy = tgt[1] - oy, dd = Math.hypot(gx, gy), st = Math.min(dd, 6 * dt); if (dd > .02) { C.pos.x += gx / dd * st; C.pos.y += gy / dd * st; } }
    });
    party.forEach((C, i) => {
      const dx = C.pos.x - C.last.x, dy = C.pos.y - C.last.y; C.moving = Math.hypot(dx, dy) > 1e-6;
      if (C.moving) C.facing = creatureFacingToward(dx, dy, C.facing);
      if (C.body) stepBody(C, globalThis.__d3still ? 0 : dt, clock, i, C.pos.x - C.last.x, C.pos.y - C.last.y);
      C.last.copy(C.pos); C.step = C.moving ? C.step + dt : 0;
      if (C.sheet) { const frame = C.moving ? [0, 1, 2, 1][Math.floor(C.step / .15) % 4] : 1;
        C.texture.offset.set(frame / 3, (3 - CREATURE_FACINGS.indexOf(seen(C.facing))) / 4); }
      if (!C.body) C.m.rotation.y = yaw; C.m.position.set(C.pos.x, C.h / 2 - 1 / 32 + (C.sheet ? C.h * (C.fit.size - 1) / 2 - C.h * C.fit.size * C.fit.feet : C.moving && !C.body ? Math.abs(Math.sin(clock * 14 + i)) * .045 : 0), C.pos.y + .05); C.sh.position.set(C.pos.x, .012, C.pos.y + .07); stepPet(C, dt);
    });
    stepFolk(dt); foes.step(dt, lead.pos.x, lead.pos.y);
    const cx = Math.floor(lead.pos.x), cy = party.reduce((m, C) => { const y = Math.floor(C.pos.y); return y < m && m - y <= 3 && Math.abs(C.pos.x - lead.pos.x) <= 6 ? y : m; }, Math.floor(lead.pos.y));   /* (the cut runs from the northmost member, so no wall before one who stands behind the leader hides them: round-26 panels) */
    cutU.on.value = turnedNow() ? 1 : 0; if (turnedNow()) capSync?.(); cutU.at.value.set(lead.pos.x, lead.pos.y); cutU.dir.value.set(Math.sin(yaw), Math.cos(yaw));
    if (turnedNow()) { if (lastCut !== OFF) { applyCut(OFF, { x: cx, y: OFF, s: OFF }); lastCut = OFF; lastCutX = cx; cutThings(); } const fk = I(cx, Math.floor(lead.pos.y)) + '/' + yawGoal; if (fk !== faceKey) { faceKey = fk; faceView(); } }   /* (turned: every wall stands, the shader cuts) */
    else if (cy !== lastCut || Math.abs(cx - lastCutX) >= 2 || look.land && I(cx, cy) !== lastCell) { applyCut(cy, { x: cx, y: cy, s: party.reduce((m, C) => { const y = Math.floor(C.pos.y); return y > m && y - cy <= 4 && Math.abs(C.pos.x - lead.pos.x) <= 6 ? y : m; }, Math.floor(lead.pos.y)) }); lastCut = cy;   /* (s = southmost member: the window and the piers count from them, round-28 panels) */ lastCutX = cx; cutThings(); faceKey = ''; faceView(); }
    if (force || I(cx, cy) !== lastCell) { assign(lead.pos.x, lead.pos.y); lastCell = I(cx, cy); }
    { const [kx, ky, kz] = look.sun ? look.sun[2] : look.cave ? [3, 7, 9] : [-4, 12, 6], [sx, sz] = look.sun ? [kx, kz] : spin(kx, kz); key.position.set(lead.pos.x + sx, ky, lead.pos.y + sz); } key.target.position.set(lead.pos.x, 0, lead.pos.y);
    { const [px, pz] = spin(0, .7); partyLight.position.set(lead.pos.x + px, 2.6, lead.pos.y + pz); }
    for (const pl of pool) if (pl.userData.base) pl.intensity = pl.userData.base * (pl.userData.flick ? 1 + .07 * Math.sin(clock * 9 + pl.userData.seed) + .04 * Math.sin(clock * 23 + pl.userData.seed * 2) : 1);
    moveMotes();
    for (const s of sparks) s.visible = Math.sin(clock * 31 + s.id) > .55;
    for (const s of smoke) { const k = (clock * .4 + s.userData.smoke * .2) % 1; s.position.y = .4 + k * 1.4; s.material.opacity = .3 * (1 - k); s.scale.setScalar(.8 + k * 1.2); }
    if (look.liquidMesh?.material.map) look.liquidMesh.material.map.offset.set(clock * .02, clock * .013);
    if (yaw !== yawGoal) { const d = yawGoal - yaw; yaw += Math.sign(d) * Math.min(Math.abs(d), dt * 4.5); if (Math.abs(yawGoal - yaw) < 1e-4) yaw = yawGoal; }   /* a quarter turn in about a third of a second */
    if (yaw !== yawGoal) cam.position.copy(camGoal()); else cam.position.lerp(camGoal(), force ? 1 : Math.min(1, dt * 5)); cam.lookAt(cam.position.x - Math.sin(yaw) * (9.9 * Z + .5), .75, cam.position.z - Math.cos(yaw) * (9.9 * Z + .5));
  };
  tick(0, true);
  try { await compileAhead(renderer, composer, scene, cam); } catch { /* older drivers: compiled on first draw */ }
  if (disposed) return null;
  // on a slow machine the scene gives up its finish, then its sharpness and shadows, and then leaves frames out
  let bare = false;
  const pace = opts.full ? null : framePace((step) => { if (step === 1) { bare = true; return true; }
    key.castShadow = false; renderer.setPixelRatio(.66); renderer.setSize(W0, H0, false); return false; });
  renderer.setAnimationLoop((now) => { let left = Math.min(1, Math.max(0, now - last) / 1000); if (disposed || window.PAUSE) { last = now; return; } if (pace && !pace.due(now)) return; last = now;
    // a slow frame is walked in short steps, so the party keeps its pace
    do { const dt = Math.min(.05, left); left -= dt; tick(dt); } while (left > .001); if (bare) renderer.render(scene, cam); else composer.render(); }); // window.PAUSE: the dev chat's capture holds it still, as the town
  if (opts.focus !== false) setTimeout(() => el.focus({ preventScroll: true }), 0);
  opts.onReady?.();

  cutAll(scene);   /* (patched while the scene is built, so the first turn does not stall on new shaders) */
  return {
    walk,
    setPartySheets,
    setPeople,
    setThings,
    setGather,
    setFoes: (list) => foes.set(list || []),
    /** Turns the view to face the map from side k (0 south, 1 east, 2 north, 3 west; the same sides as turnFor in turn.js), swinging round the party. */
    setTurn: (k, now) => { const goal = (((Math.round(k) % 4) + 4) % 4) * Math.PI / 2; let d = goal - yawGoal; d = Math.atan2(Math.sin(d), Math.cos(d)); yawGoal += d; if (now) yaw = yawGoal; cutAll(scene); if (now) tick(0, true); },
    /** Stops the party where it is. */
    halt: () => { walkJob?.done(); walkJob = null; },
    /** Where the party leader is, in cells and fractions of them. */
    partyPoint: () => ({ x: lead.pos.x - .5, y: lead.pos.y - .5 }),
    place: (at) => { walkJob?.done(); walkJob = null; place(at); tick(0, true); },
    resize,
    /** The party leader's cell (tests). */
    partyAt: () => ({ x: Math.floor(lead.pos.x), y: Math.floor(lead.pos.y) }),
    /** Where a cell's centre lands on the canvas, in CSS pixels (tests). */
    screenOf: (x, y) => { const v = new THREE.Vector3(x + .5, 0, y + .5).project(cam), r = el.getBoundingClientRect(); return { x: (v.x + 1) / 2 * r.width, y: (1 - v.y) / 2 * r.height }; },
    dispose: () => { disposed = true; renderer.setAnimationLoop(null); ro.disconnect(); el.removeEventListener('pointerdown', onDown); walkJob?.done();
      scene.traverse((o) => { o.geometry?.dispose?.(); }); composer?.dispose?.(); renderer.dispose(); renderer.forceContextLoss?.(); el.remove(); for (const d of disposers) d(); },
  };
}
