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
import { build, tex, preloadGLB } from '../hd2d/models.js';
import { owTex, owBase, lump, SET_PROPS } from '../dungeon3d/props.js';
import { dungeonLook } from '../dungeon3d/scene.js';

/** How high one level of raised ground stands, in cells (the board's squares are lifted the same). */
export const BOARD3D_LIFT = .32;
/** How far the board is tipped back from flat (degrees). */
export const BOARD3D_TILT = 50;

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
  default: { ground: G('grass@summer'), ruin: H('m/cobble'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a6a90, growth: 'tree', side: G('rock') },
  forest: { ground: G('forestfloor@summer'), ruin: G('rubbleground'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a5a70, growth: 'tree', side: G('rock') },
  plains: { ground: G('meadow@summer'), ruin: H('m/cobble'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a6a90, growth: 'tree', side: G('rock') },
  mountains: { ground: G('hillgrass@summer'), ruin: G('scree'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a6a90, growth: 'pine', side: G('rock') },
  swamp: { ground: G('marsh@summer'), ruin: G('mud'), rock: O('space/rock_a'), wall: H('brick_a'), water: 0x3a4a28, growth: 'tree', side: G('mud') },
  desert: { ground: G('sand'), ruin: G('cracked'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a8090, growth: 'scrub', side: G('sand'), tint: 0xf0e0c0 },
  snow: { ground: G('snow'), ruin: G('scree'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x4a7a98, growth: 'pine', side: G('rock'), snow: true },
  water: { ground: G('sand'), ruin: G('shingle'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a7aa0, growth: 'tree', side: G('sand') },
  wasteland: { ground: G('cracked'), ruin: G('rubbleground'), rock: O('space/rock_a'), wall: O('concrete'), water: 0x5a6a30, growth: 'dead', side: G('cracked') },
  volcanic: { ground: G('ash'), ruin: G('scorch'), rock: O('space/rock_hot'), wall: O('space/rock_b'), water: 0xff5a10, lava: true, growth: 'dead', side: G('rock_dark') },
  ruins: { ground: G('grass@summer'), ruin: G('rubbleground'), rock: O('space/rock_a'), wall: H('crypt_stone'), water: 0x2a6a90, growth: 'tree', side: G('rock') },
  city: { ground: G('setts'), ruin: H('m/cobble'), rock: O('space/rock_a'), wall: H('brick_a'), water: 0x2a5a78, growth: 'tree', side: G('setts') },
  castle: { ground: H('m/floor_hall'), ruin: H('m/floor_worn'), rock: O('space/rock_a'), wall: H('ashlar'), water: 0x2a5a78, growth: 'column', side: H('stone_block'), indoor: true },
  mansion: { ground: H('m/floor_wood'), ruin: H('m/floor_worn'), rock: O('space/rock_a'), wall: H('plaster_wall'), water: 0x2a5a78, growth: 'column', side: H('stone_block'), indoor: true },
  dungeon: { ground: H('m/floor_worn'), ruin: H('m/floor_slate'), rock: O('space/rock_a'), wall: H('crypt_stone'), water: 0x2a3a30, growth: 'crystal', side: H('crypt_stone'), indoor: true, dark: true },
  cave: { ground: G('rock_dark'), ruin: G('scree'), rock: O('space/rock_a'), wall: O('space/rock_a'), water: 0x1a3040, growth: 'crystal', side: O('space/rock_a'), indoor: true, dark: true },
  spaceship: { ground: O('cyber_grate'), ruin: O('space/hull_t'), rock: O('space/hull_b'), wall: O('space/hull_a'), water: 0x40c8e0, growth: 'console', side: O('space/hull_b'), indoor: true },
};
/** What stands on a cover square indoors and in town, by battlefield: light cover (the board's forest squares), heavy
 *  cover (its ruins) and what fills a square nothing passes (a solid one that is not a wall). hd2d model names. */
const COVER = {
  mansion: { light: ['table_small', 'bench', 'shelf', 'wardrobe', 'barrel', 'desk'], heavy: ['tipped_stool', 'crate', 'table_long', 'wine_rack'], solid: ['column', 'statue'] },
  castle: { light: ['weapon_rack', 'armour_stand', 'brazier', 'barrel', 'shield_stack'], heavy: ['crate', 'table_long', 'rubble'], solid: ['column', 'statue'] },
  dungeon: { light: ['crate', 'barrel', 'chains', 'skulls', 'brazier'], heavy: ['rubble', 'bones', 'tomb'], solid: ['column', 'tomb'] },
  ruins: { light: null, heavy: null, solid: ['column', 'statue'] },
  spaceship: { light: null, heavy: ['crate', 'pallet'], solid: null },
  town: { light: ['hay', 'barrel', 'crate_sacks', 'planter', 'woodpile'], heavy: ['crate', 'barrel', 'crate_sacks'], solid: null },
};
/** A dungeon set's own prop slots used as cover, by set: light cover, heavy cover, solid (slot 5, the way out,
 *  never; thin stands and lamps that read as sticks from the board's height left out). */
const SET_COVER = {
  cave_rock: { light: [1, 4, 3, 7], heavy: [2, 0], solid: [0, 2] },
  cave_ice: { light: [1, 3, 6], heavy: [2, 7, 0], solid: [0, 6] },
  cave_crystal: { light: [0, 1, 2], heavy: [3, 4, 0, 1], solid: [0, 1] },
  cave_lava: { light: [1, 2, 6], heavy: [0, 3], solid: [0] },
  dungeon_crypt: { light: [1, 6, 3, 7], heavy: [0, 0, 1], solid: [7, 0] },
  dungeon_sewer: { light: [4, 7, 6], heavy: [1, 2, 4], solid: [1] },
  dungeon_temple: { light: [3, 4, 7], heavy: [0, 1], solid: null },
  station_corridor: { light: [3, 4, 1], heavy: [7, 0, 1], solid: [7, 4] },
  station_lab: { light: [1, 2, 3, 7], heavy: [4, 1, 3], solid: [0, 6] },
  station_engine: { light: [3, 4, 6], heavy: [1, 7, 2], solid: [0] },
  station_hydro: { light: [0, 3, 6], heavy: [0, 1, 7], solid: [1, 2] },
};
const hash = (x, y, k = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };

/**
 * Mount the backdrop on `host` (a box filling the board's room). Returns { layout(l), update(b), dispose() }.
 * layout: { roomW, roomH, perspective, cx, cy, size (px per cell), tilt } (cx, cy = the board's middle in the room).
 * update: { width, height, environment, cells: [{ x, y, terrain, height, solid, outside }] }.
 */
export async function mountBoard3d(host, opts = {}) {
  globalThis.HD2D_ASSETS = globalThis.HD2D_ASSETS || '/hd2d/assets/';
  await preloadGLB(['tree_1', 'tree_2', 'tree_3', 'column']);
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  renderer.setPixelRatio(Math.min(2, globalThis.devicePixelRatio || 1)); renderer.shadowMap.enabled = !opts.low; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.setClearColor(0x000000, 0);
  const el = renderer.domElement; Object.assign(el.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' }); el.setAttribute('data-board3d-canvas', '');
  host.appendChild(el);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 10000);
  const root = new THREE.Group(); scene.add(root);   // the board, in cells: x right, y toward the top of the board, z up
  const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x3a3028, 1.6); hemi.position.set(0, 0, 1); scene.add(hemi);   // board space is z-up
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .02;
  root.add(sun); root.add(sun.target);
  let built = null, L = null, disposed = false;

  const build3d = (b) => {
    if (built) { root.remove(built); built.traverse((o) => o.geometry?.dispose?.()); }
    const D = b.place?.dungeonSet ? dungeonLook(b.place.dungeonSet) : null;
    const town = !D && (b.place?.town || b.environment === 'city');
    const base = LOOKS[town ? 'city' : b.environment] || LOOKS.default;
    // Fought inside a dungeon: the board is that dungeon's own walls, floor, liquid and light (lib/dungeon3d).
    const look = D ? { ...base, ground: D.floor, tint: new THREE.Color(D.floorTint).lerp(new THREE.Color(0xffffff), .2).getHex(), ruin: D.floor, side: () => D.wallT, wall: () => D.wallT, wallTint: D.wallTint,
      water: D.liquid, glow: D.liquidGlow || .35, lava: !!D.lava, indoor: true, dark: true, cave: D.cave, growth: null, amb: D.amb, lamp: D.lamp } : base;
    const cover = D ? null : COVER[town ? 'town' : b.environment] || null;
    const W = b.width, H = b.height, g = new THREE.Group(); built = g; root.add(g);
    const at = new Map(b.cells.map((c) => [c.x + ',' + c.y, c])), C = (x, y) => at.get(x + ',' + y);
    const cx = (x) => x + .5 - W / 2, cy = (y) => H / 2 - y - .5;   // cell centre in board space
    const top = (c) => c ? (c.terrain === 'water' ? -.12 : c.height * BOARD3D_LIFT) : 0;
    const mat = (t, o = {}) => { const m = new THREE.MeshStandardMaterial({ map: t, roughness: .92, ...o }); return m; };
    // tops: one quad per cell at its height, UVs in board space so the texture runs on across cells
    const tops = {}, sides = [];
    const quad = (x0, y0, x1, y1, z, span = 4) => { const q = new THREE.PlaneGeometry(x1 - x0, y1 - y0); q.translate((x0 + x1) / 2, (y0 + y1) / 2, z);
      const uv = q.attributes.uv, p = q.attributes.position; for (let k = 0; k < uv.count; k++) uv.setXY(k, p.getX(k) / span, p.getY(k) / span); return q; };
    // a cell's side faces down to its lower neighbour (or the board's base), so raised ground reads as a block of earth
    const side = (x0, y0, x1, y1, zTop, zBot, nx, ny) => { if (zTop <= zBot + 1e-3) return; const len = Math.hypot(x1 - x0, y1 - y0), q = new THREE.PlaneGeometry(len, zTop - zBot);
      q.rotateX(Math.PI / 2); q.rotateZ(Math.atan2(ny, nx) + Math.PI / 2); q.translate((x0 + x1) / 2, (y0 + y1) / 2, (zTop + zBot) / 2);
      const uv = q.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * len / 4, uv.getY(k) * (zTop - zBot) / 4); sides.push(q); };
    const BASE = -.35;
    for (const c of b.cells) { if (c.outside) continue; const x0 = c.x - W / 2, x1 = x0 + 1, y1 = H / 2 - c.y, y0 = y1 - 1, z = top(c);
      const kind = c.terrain === 'ruin' ? 'ruin' : c.terrain === 'water' ? 'bed' : c.terrain === 'mountain' && !c.solid ? 'rocky' : 'ground';
      (tops[kind] = tops[kind] || []).push(quad(x0, y0, x1, y1, z));
      const nz = (dx, dy) => { const n = C(c.x + dx, c.y + dy); return !n || n.outside ? BASE : top(n); };
      side(x0, y1, x1, y1, z, nz(0, -1), 0, 1); side(x0, y0, x1, y0, z, nz(0, 1), 0, -1); side(x0, y0, x0, y1, z, nz(-1, 0), -1, 0); side(x1, y0, x1, y1, z, nz(1, 0), 1, 0); }
    const tint = look.tint || 0xffffff;
    const TOP = { ground: mat(look.ground(), { color: tint }), ruin: mat(look.ruin(), D ? { color: new THREE.Color(D.floorTint).multiplyScalar(.85) } : {}), rocky: mat(look.ground(), { color: 0xb8b0a8 }), bed: mat(look.ground(), { color: 0x5a5048 }) };
    for (const [k, list] of Object.entries(tops)) { const m = new THREE.Mesh(mergeGeometries(list), TOP[k]); m.receiveShadow = true; g.add(m); }
    if (sides.length) { const m = new THREE.Mesh(mergeGeometries(sides), mat(look.side(), { color: 0xa09088 })); m.receiveShadow = true; m.castShadow = true; g.add(m); }
    // water: one sheet over the wet cells, a little under the ground; lava glows
    const wet = b.cells.filter((c) => c.terrain === 'water' && !c.outside);
    if (wet.length) { const wm = look.lava
        ? new THREE.MeshStandardMaterial({ map: owTex('space/lava'), emissiveMap: owTex('space/lava_e'), emissive: new THREE.Color(0xff7a20), emissiveIntensity: 1.5, roughness: .8 })
        : new THREE.MeshStandardMaterial({ map: tex('m/water'), color: look.water, roughness: .08, metalness: .2, transparent: true, opacity: .85,
            ...(look.glow ? { emissive: new THREE.Color(look.water), emissiveIntensity: look.glow * .8 } : {}) });
      const m = new THREE.Mesh(mergeGeometries(wet.map((c) => quad(c.x - W / 2, H / 2 - c.y - 1, c.x - W / 2 + 1, H / 2 - c.y, -.05, 2))), wm); m.receiveShadow = true; g.add(m); built.water = m; }
    // what stands on a cell, in a group per cell laid in board space (models are y-up: stood upright by a turn about x)
    const stand = (o, c, s = 1) => { const p = new THREE.Group(); p.rotation.x = Math.PI / 2; p.position.set(cx(c.x), cy(c.y), top(c)); o.scale.multiplyScalar(s); p.add(o); g.add(p);
      o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return p; };
    const capM = D && new THREE.MeshStandardMaterial({ map: D.cave ? null : D.wallT, color: new THREE.Color(D.wallTint).lerp(new THREE.Color(0xffffff), .3), roughness: D.station ? .5 : .95, metalness: D.station ? .2 : 0 });
    if (D?.lava) { D.basaltMat = D.basaltMat.clone(); D.basaltMat.color.set(0xb4acae); }
    const rockM = D ? (D.lava ? D.basaltMat : D.rockMat) : new THREE.MeshStandardMaterial({ map: look.rock(), color: look.snow ? 0xf0f0f4 : 0xe8e0d6, roughness: .95, flatShading: true });
    const wallM = D ? D.wallMat : new THREE.MeshStandardMaterial({ map: look.wall(), color: look.indoor ? 0x9a9088 : 0xffffff, roughness: .9 });
    // lights the props bring (a brazier, a glowing pool, a lamp), the strongest few kept
    const lamps = [];
    const lampOf = (p, light) => { if (!light || lamps.length >= 6) return; const [lx, ly, lz, power, dist, color] = light;
      const l = new THREE.PointLight(color, power * 1.2, dist * 1.2, 1.6); l.position.set(lx, ly, lz); p.children[0]?.add(l); lamps.push(l); };
    // a dungeon set's own prop in a slot, or a named model, stood on the cell; false when there is none
    const setProp = (c, slots, r, s = .8) => { const builders = SET_PROPS[b.place.dungeonSet]; const slot = slots[Math.floor(r(80) * slots.length)];
      if (!builders?.[slot]) return false; const o = new THREE.Group(); let k = 0; const fp = builders[slot](o, () => r(200 + ++k), { look: D, x: c.x, y: c.y }) || {};
      o.rotation.y = Math.floor(r(81) * 4) * Math.PI / 2;
      // a crypt's tombs are carved stone, not the wooden chest-tomb of a town church
      if (b.place.dungeonSet === 'dungeon_crypt' && slot === 0) o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.set(0x9a98a0); } });
      const p = stand(o, c, s); lampOf(p, fp.light); return true; };
    const named = (c, names, r, s = .8) => { if (!names) return false; const o = build(names[Math.floor(r(82) * names.length)], Math.floor(r(83) * 9)); if (!o) return false;
      o.rotation.y = Math.floor(r(84) * 4) * Math.PI / 2; const p = stand(o, c, s); lampOf(p, null); return true; };
    // a house front on a wall square in town: timber-framed plaster under a pitched roof
    const plasterM = ['plaster_cream', 'plaster_ochre', 'plaster_white', 'plaster_rose'].map((n) => new THREE.MeshStandardMaterial({ map: tex('m/' + n), roughness: .95 }));
    const beamM = new THREE.MeshStandardMaterial({ map: tex('m/beam'), color: 0x8a6a50, roughness: .9 });
    const roofM = ['roof_terra', 'roof_brown', 'roof_slate'].map((n) => new THREE.MeshStandardMaterial({ map: tex('m/' + n), roughness: .9 }));
    const glassM = new THREE.MeshStandardMaterial({ color: 0x2a3440, roughness: .3 }), litM = new THREE.MeshStandardMaterial({ color: 0x2a3440, emissive: 0xffb060, emissiveIntensity: .6 });
    const house = (c, r) => { const o = new THREE.Group(), h = 1.3 + Math.floor(r(90) * 3) * .15;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1, h, .96), plasterM[Math.floor(r(93) * 4)]); body.position.y = h / 2; o.add(body);
      const uv = body.geometry.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k), uv.getY(k) * h);
      for (const x of [-.47, .47]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.07, h, .07), beamM); p.position.set(x, h / 2, .46); o.add(p); }
      for (const y of [.03, h * .5, h - .03]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1, .07, .07), beamM); p.position.set(0, y, .46); o.add(p); }
      for (const x of [-.24, .24]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.2, .2), r(91 + x) < .35 ? litM : glassM); w.position.set(x, h * .72, .485); o.add(w); }
      if (r(94) < .5) { const d = new THREE.Mesh(new THREE.PlaneGeometry(.2, .36), beamM); d.position.set((r(95) - .5) * .4, .2, .485); o.add(d); }
      // a gable roof, its ridge along the row so neighbouring houses read as one terrace
      const rm = roofM[Math.floor(r(96) * 3)], pitch = .62;
      for (const sgn of [-1, 1]) { const sl = new THREE.Mesh(new THREE.BoxGeometry(1.06, .05, .64), rm); sl.rotation.x = sgn * pitch; sl.position.set(0, h + Math.sin(pitch) * .3, sgn * Math.cos(pitch) * .27); o.add(sl); }
      const gab = new THREE.Shape([new THREE.Vector2(-.48, 0), new THREE.Vector2(.48, 0), new THREE.Vector2(0, Math.sin(pitch) * .6)]);
      for (const x of [-.5, .5]) { const gm = new THREE.Mesh(new THREE.ShapeGeometry(gab), body.material); gm.rotation.y = Math.PI / 2 * (x < 0 ? -1 : 1); gm.position.set(x * .99, h, 0); o.add(gm); }
      stand(o, c); };
    for (const c of b.cells) { if (c.outside) continue; const r = (k) => hash(c.x, c.y, k), rnd = (() => { let k = 0; return () => r(++k); })();
      const wallish = c.terrain === 'wall' || (c.solid && c.terrain !== 'mountain' && c.terrain !== 'water');
      // inside a dungeon or a building, or in town: the place's own furniture and fittings as the cover
      const SC = D && SET_COVER[b.place.dungeonSet];
      if (SC && c.terrain === 'forest' && setProp(c, SC.light, r)) continue;
      if (SC && c.terrain === 'ruin' && setProp(c, SC.heavy, r, .9)) continue;
      if (SC && c.terrain === 'mountain' && c.solid && (SC.solid ? setProp(c, SC.solid, r, 1) : named(c, ['column'], r, 1))) continue;
      if (cover && c.terrain === 'forest' && named(c, cover.light, r)) continue;
      if (cover && c.terrain === 'ruin' && named(c, cover.heavy, r, .85)) continue;
      if (cover && c.terrain === 'mountain' && named(c, cover.solid, r, 1)) continue;
      if (town && (wallish || (c.terrain === 'mountain' && c.solid))) { house(c, r); continue; }
      if (c.terrain === 'forest') {
        if (look.growth === 'tree' || look.growth === 'pine') {
          // a copse round the back and sides of the square: the fighter stands in among the trees, in front of them
          const spots = [[-.3, .28], [.3, .3], [0, .36], [-.36, -.05], [.36, -.02]], n = 3 + Math.floor(r(1) * 2);
          for (let i = 0; i < n; i++) { const [dx, dy] = spots[(i + Math.floor(r(2) * 5)) % 5], t = build('tree', Math.floor(r(10 + i) * 9)); if (!t) continue;
            t.rotation.y = r(20 + i) * 6.28; const p = stand(t, c, .24 + r(30 + i) * .1); p.position.x += dx + (r(40 + i) - .5) * .08; p.position.y += dy + (r(50 + i) - .5) * .06; }
          const tf = build('tufts', 10, .9, .9, Math.floor(r(9) * 99)); if (tf) stand(tf, c);
        }
        else if (look.growth === 'crystal') { const o = new THREE.Group(); for (let i = 0; i < 4; i++) { const k = new THREE.Mesh(new THREE.ConeGeometry(.06 + r(i) * .05, .3 + r(i + 5) * .35, 5), new THREE.MeshStandardMaterial({ color: 0x9a70ff, emissive: 0x6a40e0, emissiveIntensity: .8, flatShading: true })); k.position.set((r(i + 9) - .5) * .5, .15, (r(i + 13) - .5) * .5); k.rotation.z = (r(i + 2) - .5) * .6; o.add(k); } stand(o, c); }
        else if (look.growth === 'column') { const t = build('column'); if (t) stand(t, c, .55); }
        else if (look.growth === 'console') { const o = new THREE.Group(); const bx = new THREE.Mesh(new THREE.BoxGeometry(.6, .7, .4), new THREE.MeshStandardMaterial({ color: 0x3a3e46, metalness: .4, roughness: .5 })); bx.position.y = .35; o.add(bx);
          const s = new THREE.Mesh(new THREE.PlaneGeometry(.45, .25), new THREE.MeshStandardMaterial({ color: 0x40d0ff, emissive: 0x40d0ff, emissiveIntensity: 1.4 })); s.position.set(0, .55, .205); o.add(s); stand(o, c); }
        else { const o = build('tufts', 14, .9, .9, Math.floor(r(1) * 99)); if (o) { o.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.color.set(look.growth === 'dead' ? 0x9a8058 : 0xb0a060); } }); stand(o, c); } }
      } else if (c.terrain === 'mountain') {
        const o = new THREE.Group(); lump(.34, rockM, o, (r(1) - .5) * .2, .18, (r(2) - .5) * .2, rnd, c.solid ? 1.6 : .9); if (!c.solid) lump(.16, rockM, o, .25, .05, .2, rnd, .8); stand(o, c);
      } else if (D?.cave && wallish) {
        const o = new THREE.Group(); lump(.5, rockM, o, 0, .35, 0, rnd, 2.2); stand(o, c);
      } else if (wallish) {
        const h = look.indoor ? 1.5 : 1.1, o = new THREE.Mesh(new THREE.BoxGeometry(1, h, 1), wallM); const uv = o.geometry.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * .5, uv.getY(k) * h / 2);
        o.position.y = h / 2;
        // inside a built dungeon a pale cap marks the wall's top from the floor round it
        if (D) { const w = new THREE.Group(); w.add(o); const cap = new THREE.Mesh(new THREE.BoxGeometry(1.02, .08, 1.02), capM); cap.position.y = h + .04; w.add(cap); stand(w, c); } else stand(o, c);
      } else if (c.terrain === 'ruin') {
        // a small broken fort: low walls along the back and the sides (the front left open to the camera), each
        // broken into stretches of different heights with a gap or two, and rubble fallen in the corners
        const o = new THREE.Group(), T = .12;   // model space: x right, z toward the camera, y up
        const run = (x0, z0, x1, z1, k) => { const len = Math.hypot(x1 - x0, z1 - z0), parts = 3; for (let i = 0; i < parts; i++) {
          if (r(k + i) < .28) continue; const a = i / parts + .02, b = (i + 1) / parts - .02, h = .1 + r(k + 9 + i) * .32;
          const m = new THREE.Mesh(new THREE.BoxGeometry(len * (b - a), h, T), wallM); m.position.set(x0 + (x1 - x0) * (a + b) / 2, h / 2, z0 + (z1 - z0) * (a + b) / 2);
          m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); const uv = m.geometry.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * len * (b - a) / 2, uv.getY(q) * h / 2); o.add(m); } };
        const E = .44; run(-E, -E, E, -E, 100); if (r(60) < .8) run(-E, -E, -E, E * .6, 120); if (r(61) < .8) run(E, -E, E, E * .6, 140);
        for (const [x, z] of [[-.32, -.3], [.32, .25]]) { const rb = build('rubble', Math.floor(r(70 + x * 10) * 9)); if (rb) { rb.scale.setScalar(.32); rb.position.set(x, 0, z); o.add(rb); } }
        stand(o, c);
      } }
    // light: daylight outdoors, a dim cool cellar light indoors
    hemi.intensity = look.dark ? 1.7 : look.indoor ? 1.5 : 1.7; sun.intensity = look.dark ? 2 : 2.6; sun.color.set(look.dark ? 0xb8c4ff : 0xfff0d8);
    hemi.color.set(0xdfe8ff); hemi.groundColor.set(0x3a3028);
    if (D) { hemi.color.set(D.amb[0]); hemi.groundColor.set(D.amb[1]); hemi.intensity = Math.max(2.2, D.amb[2] * 2.6); sun.color.set(new THREE.Color(D.lamp).lerp(new THREE.Color(0xffffff), .5)); sun.intensity = 3;
      // the set's own lamp light pooled over the middle of the board, and a glow off each run of lava or glowing water
      const key = new THREE.PointLight(D.lamp, 3.5 * Math.max(W, H) / 8, Math.max(W, H) * 1.2, 1.2); key.position.set(-W * .1, -H * .15, 3.2); g.add(key);
      if (D.liquidGlow) { const pools = wet.filter((c, i) => i % 4 === 0).slice(0, 4); for (const c of pools) { const l = new THREE.PointLight(D.liquid, 2.2, 3.2, 1.6); l.position.set(cx(c.x), cy(c.y), .6); g.add(l); } } }
    sun.position.set(-W * .4, -H * .6, Math.max(W, H)); sun.target.position.set(0, 0, 0);
    const R = Math.max(W, H) * .75; Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .1, far: Math.max(W, H) * 4 }); sun.shadow.camera.updateProjectionMatrix();
  };

  // the camera that sees the room as the CSS perspective does: 1 unit = 1 css px at the screen plane, the room's middle
  // at the origin; the board's group sits at its middle, tipped back by the tilt, scaled by the square's size
  const layout = (l) => { L = l; const { roomW, roomH, perspective: P } = l;
    renderer.setSize(roomW, roomH, false); cam.aspect = roomW / roomH; cam.fov = 2 * Math.atan(roomH / 2 / P) * 180 / Math.PI; cam.near = P / 20; cam.far = P * 6;
    cam.position.set(0, 0, P); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
    root.position.set(l.cx - roomW / 2, roomH / 2 - l.cy, 0); root.rotation.set(-l.tilt * Math.PI / 180, 0, 0); root.scale.setScalar(l.size); };
  let raf = 0, clock = 0, last = performance.now();
  const frame = (now) => { raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt;
    if (!L || !built) return; if (built.water?.material.map) built.water.material.map.offset.set(clock * .02, clock * .013); renderer.render(scene, cam); };
  raf = requestAnimationFrame(frame);
  return {
    layout,
    update: (b) => { if (!disposed) build3d(b); },
    dispose: () => { disposed = true; cancelAnimationFrame(raf); if (built) built.traverse((o) => o.geometry?.dispose?.()); renderer.dispose(); el.remove(); },
  };
}
