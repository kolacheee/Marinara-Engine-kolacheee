// @ts-nocheck
// The looks of maps made by hand that are no cave, crypt or station (shared place-looks.ts): a corn maze, a wood, a
// flooded orchard, a snowfield, a ruined abbey, a mill. `landLook` gives scene.js the look (ground, water, light by the
// hour and season); `landWalls` stands what the map's walls are made of: corn, trees, broken masonry, shelves of jars.
// Meadows, heaths and snowfields have the scene's own sculpted ground for walls (`cave`), in earth, rock or snow.
import * as THREE from 'three';
import { M, tex } from '../hd2d/models.js';
import { forge, paint } from './forge.js';

const PI = Math.PI, SEASONS = ['spring', 'summer', 'autumn', 'winter'];
const OUT = 9;   // cells dressed past the map's edge, where the haze takes over

/** The light outdoors at an hour: the day's, a low warm sun either side of it, the moon's. */
function sky(hour, winter) {
  if (hour >= 8 && hour < 17) return { amb: [winter ? 0xd4e0f0 : 0xc4d8f0, 0x7a705a, .8], sun: [winter ? 0xf4f2ee : 0xfff0d4, 3, [-5, 11, 5]], haze: winter ? 0xc4d0dc : 0xa8b8bc, lamp: .2 };
  if (hour >= 5.5 && hour < 19.5) return { amb: [0xb8a8c0, 0x685848, .7], sun: [0xffb878, 2.6, [hour < 12 ? 9 : -9, 6, 5]], haze: 0x8a7874, lamp: 1.2 };
  return { amb: [0x6880c0, 0x2c3448, .75], sun: [0xa4bcff, 1.5, [-5, 11, 5]], haze: 0x0c121e, lamp: 3.8, night: true };
}

/** The look of a place for scene.js, by its kind, or null for one this file does not know. */
export function landLook(kind, { season = 'autumn', hour = 11, words = {} }, { tex: t, owTex, ground }) {
  const s = SEASONS.includes(season) ? season : 'summer', winter = s === 'winter', said = [words.floor, words.wall, words.liquid].filter(Boolean).join(' ').toLowerCase();
  const g = (name) => () => ground(`${name}@${s}`), S = sky(hour, winter), pale = winter ? 0xf0f4fa : 0xffffff;
  const out = (o) => ({ land: kind, said, outdoors: true, cave: false, amb: S.amb, sun: S.sun, carried: S.lamp, night: !!S.night, lamp: 0xffb868, fog: S.haze, season: s, floorTint: 0xffffff, wallTint: 0xffffff, liquid: winter ? 0x86a8bc : 0x3a6a70, cap: 0x5a5a50, wall: () => t('m/stone_block'), ...o });
  const within = (o) => ({ land: kind, cave: false, carried: 2.4, lamp: 0xffc890, liquid: 0x2c5060, amb: [0xc8b498, 0x4a3a2a, 1.7], fog: 0x0a0806, season: s, ...o });
  const stony = /\bflint\b/.test(said) ? 0x9aa0a4 : /\bchalk\b|\bwhite\b/.test(said) ? 0xe8e4d8 : 0xc4beb0;
  switch (kind) {
    case 'corn': return out({ floor: winter ? g('fallow') : () => ground('fallow@autumn'), floorTint: pale });
    case 'wood': return out({ floor: g('forestfloor'), floorTint: s === 'autumn' ? 0xffd8a8 : pale });
    // (an orchard stood on flagstones, flooded or not: Sonnet builder playtest, 2027-01-01)
    case 'orchard': if (!/\bflood|\bdrown|\bflag|\bpav/.test(said)) return out({ floor: g('meadow'), floorTint: pale });
      return out({ floor: () => t('m/flagwell'), floorSpan: 2, floorTint: winter ? 0xe4e8ee : 0xc8c4b4, wet: /\bflood|\bdrown/.test(said), beyond: g('meadow'), liquid: winter ? 0x9ab8c8 : 0xa8d8b0 });
    case 'marsh': return out({ floor: () => t('m/board'), floorTint: 0xd8c8a4, wet: true, beyond: g('marsh'), liquid: winter ? 0x9ab8c8 : 0x98b888 });
    case 'park': return /\bpav|\bcobble|\bflag|\bconcrete|\basphalt/.test(said) ? out({ floor: () => t('m/flagwell'), floorSpan: 2, floorTint: winter ? 0xe4e8ee : 0xc8c4b4, beyond: g('meadow') }) : out({ floor: g('meadow'), floorTint: pale });
    case 'graveyard': return out({ floor: g('meadow'), floorTint: pale, wallTint: stony });
    case 'ruins': return out({ floor: () => t('m/flagwell'), floorSpan: 2, floorTint: winter ? 0xe4e8ee : 0xc8c4b4, beyond: g('meadow'), wall: () => t('ashlar'), wallTint: stony });
    case 'meadow': return out({ cave: true, wh: 1.7, floor: g('meadow'), floorTint: /\bgr[ae]y\b|\bmetal\b|\bwire\b/.test(said) ? 0xb8c4cc : pale, wall: g(winter ? 'hillgrass' : 'hillgrass'), wallTint: /\bgr[ae]y\b/.test(said) ? 0xb0b8b4 : 0xf0ece0, wallScale: .25, liquid: /\bgr[ae]y\b/.test(said) ? 0x8a9aa4 : 0x3a6a70 });
    case 'heath': return out({ cave: true, wh: 1.9, floor: s === 'summer' ? () => ground('cracked') : g('scrub'), floorTint: s === 'summer' ? 0xf0dcb0 : pale, wall: winter ? () => ground('snow') : () => ground('scree'), wallTint: s === 'summer' ? 0xf0d8b0 : 0xe0d8cc, wallScale: .3 });
    case 'snowfield': return out({ cave: true, wh: 1.5, floor: () => ground('snow'), floorTint: 0xe8f0fa, wall: () => ground('snow'), wallTint: 0xdce8f8, wallScale: .25, liquid: 0x1c3a50, flakes: true, amb: S.night ? [0x7088c0, 0x283448, .5] : S.amb });
    case 'timber': return within({ wall: () => t('m/wood_v'), wallTint: 0xb89a78, wallRep: 1, floor: () => t('m/floor_wood'), floorTint: 0xd8c8b0, floorSpan: 3, cap: 0x5a4632, fixture: 'lantern', timbered: true });
    case 'storehouse': return within({ wall: () => t('m/wood_v'), wallTint: 0x8a7258, wallRep: 1, floor: () => t('m/floor_worn'), floorTint: 0xb0b0b4, cap: 0x3a3028, sconces: true, amb: [0xa8acc4, 0x3a342c, 1.5] });
    default: return null;
  }
}

/** One model drawn many times: `make(W, rnd)` lays it on the forge. Returns a setter of each copy's size (0 hides it). */
function many(scene, items, make, seed = 1, shadow = true) {
  if (!items.length) return () => {};
  const g = new THREE.Group(), W = forge(g); let a = seed * 7919 >>> 0; make(W, () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }); W.done();
  const o = new THREE.Object3D(), c = new THREE.Color();
  const meshes = g.children.map((m) => { const im = new THREE.InstancedMesh(m.geometry, m.material, items.length); im.castShadow = shadow && m.castShadow; im.receiveShadow = m.receiveShadow; im.frustumCulled = false; items.forEach((q, i) => im.setColorAt(i, c.setScalar(q.tone ?? 1))); scene.add(im); return im; });
  const at = (size) => { items.forEach((q, i) => { const k = size(q); o.position.set(q.x, q.y || 0, q.z); o.rotation.set(0, q.turn || 0, 0); o.scale.setScalar(k * (q.size ?? 1)); if (q.tall && k) o.scale.y *= q.tall; o.updateMatrix(); for (const im of meshes) im.setMatrixAt(i, o.matrix); }); for (const im of meshes) im.instanceMatrix.needsUpdate = true; };
  at(() => 1); return at;
}
/** `n` variants of a model shared out over the items by place. */
function mixed(scene, items, n, make, hash) { const sets = Array.from({ length: n }, () => []); for (const q of items) sets[Math.floor(hash(q.cx, q.cy, 61) * n) % n].push(q); const at = sets.map((list, i) => many(scene, list, (W, r) => make(W, r, i), i + 1)); return (size) => at.forEach((f) => f(size)); }

function cornClump(W, r, season) {
  const dry = season === 'autumn' || season === 'winter', a = paint(dry ? 0xb09050 : 0x5f8a34, 0, 1), b = paint(dry ? 0xc8aa62 : 0x7aa43e, 0, 1, { side: THREE.DoubleSide }), c = paint(dry ? 0x8e6e38 : 0x4a7428, 0, 1, { side: THREE.DoubleSide }), top = paint(0xa07c40, 0, 1), cob = paint(0xe0b040, 0, .7);
  for (let i = 0; i < 9; i++) { const x = -.33 + (i % 3) * .33 + (r() - .5) * .2, z = -.33 + Math.floor(i / 3) * .33 + (r() - .5) * .2, h = 1.75 + r() * .55, lx = (r() - .5) * .16, lz = (r() - .5) * .16;
    W.rod(a, [x, 0, z], [x + lx, h, z + lz], .024, 4, .013);
    for (let k = 0; k < 6; k++) { const t = .16 + k * .14, an = k * 2.4 + r(), y = h * t, L = .3 + r() * .16, m = (k + i) % 3 ? b : c, X = Math.cos(an), Z = Math.sin(an), px = x + lx * t, pz = z + lz * t;
      // a leaf: up from the stalk, then hanging over
      const g = new THREE.BufferGeometry(), w = .05, P = [[0, 0, w * .5], [.5, .16, w], [1, -.02 - r() * .16, .004]].flatMap(([d, up, q]) => [px + X * L * d - Z * q, y + up, pz + Z * L * d + X * q, px + X * L * d + Z * q, y + up, pz + Z * L * d - X * q]);
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4]); g.computeVertexNormals(); W.put(g, m); }
    for (let k = 0; k < 4; k++) W.rod(top, [x + lx, h - .02, z + lz], [x + lx + Math.cos(k * 1.6) * .08, h + .2, z + lz + Math.sin(k * 1.6) * .08], .009, 3, .004);
    if (r() < .5) W.loft(cob, [[0, h * .5, 0, .02, .02], [0, h * .54, 0, .036, .036], [0, h * .6, 0, .015, .015]], { up: true, seg: 6, x: x + .05, z }); }
}
const stubbleClump = (W, r) => { const a = paint(0xb8985a, 0, 1); for (let i = 0; i < 9; i++) { const x = -.33 + (i % 3) * .33 + (r() - .5) * .2, z = -.33 + Math.floor(i / 3) * .33 + (r() - .5) * .2; W.rod(a, [x, 0, z], [x + (r() - .5) * .08, .22 + r() * .16, z], .024, 4, .02); } };

/** A clump of leaves, rough all over. */
function crown(q, r) { const g = new THREE.IcosahedronGeometry(q, 2), p = g.attributes.position, a = r() * 9; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / q, y = p.getY(i) / q, z = p.getZ(i) / q, n = 1 + .13 * Math.sin(x * 7 + a) * Math.cos(y * 6 + a) + .1 * Math.sin(z * 9 + x * 5 + a); p.setXYZ(i, p.getX(i) * n, p.getY(i) * n * .84, p.getZ(i) * n); } g.computeVertexNormals(); return g; }
const barkOf = (kind) => M('bark', { color: kind === 'beech' ? 0xc8c4bc : kind === 'dead' ? 0x8a8478 : 0xa08a74, rough: 1 });
function trunkOf(W, r, kind) {
  const m = barkOf(kind);
  if (kind === 'pear') { W.loft(m, [[0, -.1, 0, .2, .18], [.02, .2, 0, .13, .12], [.06, .7, .02, .11, .1], [.02, 1.15, 0, .09, .09]], { up: true, seg: 8 }); for (let k = 0; k < 4; k++) { const a = k * 1.6 + r(); W.pipe(m, [[.02, 1.05, 0], [Math.cos(a) * .3, 1.4, Math.sin(a) * .3], [Math.cos(a) * .6, 1.55 + r() * .3, Math.sin(a) * .6]], .045, 5); } return; }
  const h = kind === 'dead' ? 1.7 : 2.1; W.loft(m, [[0, -.1, 0, .34, .32], [0, .12, 0, .22, .21], [.01, .7, 0, .175, .17], [.03, h, .02, .13, .13]], { up: true, seg: 9 });
  for (let k = 0; k < 4; k++) { const a = k * 1.57 + r() * .6; W.rod(m, [Math.cos(a) * .1, .12, Math.sin(a) * .1], [Math.cos(a) * .46, -.04, Math.sin(a) * .46], .075, 5, .03); }
  for (let k = 0; k < (kind === 'dead' ? 6 : 4); k++) { const a = k * 1.9 + r(), y = h * (.72 + r() * .28), L = .7 + r() * .4; W.pipe(m, [[0, y, 0], [Math.cos(a) * L * .5, y + .32, Math.sin(a) * L * .5], [Math.cos(a) * L, y + .5 + r() * .4, Math.sin(a) * L]], .048, 5); }
}
/** What a trunk carries at this season: leaves, blossom, or bare boughs under snow. */
function crownOf(W, r, kind, season, gold) {
  const top = kind === 'pear' ? 1.65 : 2.75, wide = kind === 'pear' ? .62 : 1;
  if (season === 'winter') { const sn = paint(0xf0f4fa, 0, 1, { flatShading: true }), m = barkOf(kind); for (let k = 0; k < 7; k++) { const a = k * .9 + r(), y = top - .5 + r() * .5, L = wide * (.7 + r() * .3); W.rod(m, [0, y - .2, 0], [Math.cos(a) * L, y + .5, Math.sin(a) * L], .03, 4, .008).rock(sn, .13, Math.cos(a) * L * .7, y + .32, Math.sin(a) * L * .7, r, 1.5, .4, 1.1, 5, 1); } return; }
  const leaf = season === 'autumn' ? (kind === 'beech' && gold ? gold : M('leaves_autumn', { rough: 1, color: 0xffe0b8 })) : M('leaves', { rough: 1, color: season === 'spring' ? 0xd0f0a8 : 0xe0f0c8 }), bloom = paint(0xfff0f4, 0, 1, { flatShading: true }), pink = paint(0xf8c8d8, 0, 1, { flatShading: true });
  const blobs = [[0, top + .1, 0, .7], ...Array.from({ length: 6 }, (_, k) => [Math.cos(k * 1.05 + r()) * .55, top - .22 + r() * .5, Math.sin(k * 1.05 + r()) * .55, .42 + r() * .14])];
  for (const [x, y, z, q] of blobs) W.put(crown(q * wide, r), leaf, x * wide, y, z * wide);
  if (kind === 'pear' && season === 'spring') for (let i = 0; i < 110; i++) { const b = blobs[i % blobs.length], a = r() * 6.28, u = r() * 1.7 - .7, k = Math.sqrt(Math.max(0, 1 - u * u)), q = b[3] * wide * 1.02; W.rock(i % 4 ? bloom : pink, .055 + r() * .03, b[0] * wide + Math.cos(a) * k * q, b[1] + u * q * .84, b[2] * wide + Math.sin(a) * k * q, r, 1.2, .8, 1.2, 4, 1); }
}
function undergrowth(W, r, season) {
  if (season === 'winter') { const sn = paint(0xeef3fa, 0, 1, { flatShading: true }); for (let i = 0; i < 4; i++) W.rock(sn, .24 + r() * .14, (r() - .5) * .7, .05, (r() - .5) * .7, r, 1.3, .55, 1.1, 6, 2); return; }
  const leaf = season === 'autumn' ? M('leaves_autumn', { rough: 1 }) : M('leaves', { rough: 1, color: 0xc0dca0 }), fall = [0xb86a28, 0xd08a30, 0x9a4a20].map((c) => paint(c, 0, 1, { flatShading: true }));
  for (let i = 0; i < 3; i++) W.put(crown(.24 + r() * .14, r), leaf, (r() - .5) * .6, .18, (r() - .5) * .6);
  if (season === 'autumn') for (let i = 0; i < 9; i++) W.rock(fall[i % 3], .14 + r() * .08, (r() - .5) * .9, .02, (r() - .5) * .9, r, 1.4, .4, 1.1, 5, 1);
  else for (let i = 0; i < 9; i++) { const x = (r() - .5) * .8, z = (r() - .5) * .8, a = r() * 6.28; W.rod(paint(0x5c8a3c, 0, 1), [x, 0, z], [x + Math.cos(a) * .18, .3 + r() * .2, z + Math.sin(a) * .18], .014, 3, .003); }
}
/** A clipped hedge a cell wide, `h` high: leaves right up to its edges, so a run of them is one green wall. */
function hedgeBlock(W, r, season, h) {
  const leaf = season === 'winter' ? M('leaves_autumn', { rough: 1, color: 0x8a7a68 }) : M('leaves', { rough: 1, color: season === 'autumn' ? 0xf0e8a0 : 0xf0ffd8 });
  const g = new THREE.BoxGeometry(1.02, h, 1.02, 5, Math.max(1, Math.round(h * 5)), 5), p = g.attributes.position, a = r() * 9;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = .035 * Math.sin(x * 11 + a) * Math.cos(y * 9 + z * 8 + a), top = y > h / 2 - .01 ? .03 * Math.sin(x * 13 + z * 9 + a) : 0; p.setXYZ(i, x + Math.sign(x) * n, y + top, z + Math.sign(z) * n); }
  g.computeVertexNormals(); W.put(g, leaf, 0, h / 2, 0);
  if (season === 'winter') W.box(paint(0xf0f4fa, 0, 1), .98, .07, .98, 0, h - .01, 0, 0, .02);
}
function reedClump(W, r, season) { const a = paint(season === 'winter' ? 0xc8b890 : season === 'autumn' ? 0xb09a5a : 0x6a8a44, 0, 1), h = paint(0x5a3c26, 0, 1); for (let i = 0; i < 16; i++) { const x = (r() - .5) * .8, z = (r() - .5) * .8, y = .5 + r() * .7, l = (r() - .5) * .3; W.rod(a, [x, -.05, z], [x + l, y, z + l * .4], .014, 3, .005); if (i % 4 === 0) W.cyl(h, .026, .026, .15, x + l, y - .02, z + l * .4, 6); } }

/**
 * Stand a land's walls in the scene. ctx: { scene, look, MW, MH, G, P, open, solid, inside, hash, ground }. Returns
 * `cut(row, party)`: what stands between the view and the party gives way (corn down to stubble, a tree its crown, a
 * wall to a stub), or null where the scene's own walls stand (a snowfield's drifts, a mill's planks).
 */
export function landWalls({ scene, look, MW, MH, G, open, solid, inside, hash, frontOf, stub, owTex }) {
  const kind = look.land, s = look.season, near = (x, y, n = 1) => { for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) if (open(x + a, y + b)) return true; return false; };
  const edge = (x, y) => !inside(x, y) || x === 0 || y === 0 || x === MW - 1 || y === MH - 1;
  if (look.outdoors && !look.cave) {   // the ground runs on under and past the map
    const g = new THREE.PlaneGeometry(MW + 80, MH + 80, 40, 40); g.rotateX(-PI / 2); g.translate(MW / 2, look.wet ? -.13 : -.012, MH / 2);
    const p = g.attributes.position, uv = g.attributes.uv, c = []; for (let i = 0; i < p.count; i++) { uv.setXY(i, p.getX(i) / 4, -p.getZ(i) / 4); const v = look.wet ? .9 : .93; c.push(v, v, v); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    const m = look.wet ? new THREE.MeshStandardMaterial({ map: tex('m/water').clone(), color: look.liquid, roughness: .45, vertexColors: true }) : new THREE.MeshStandardMaterial({ map: (look.beyond || look.floor)(), color: look.beyond ? 0xffffff : look.floorTint, vertexColors: true, roughness: 1 });
    if (look.wet) {
      m.map.repeat.set(1, 1); m.map.needsUpdate = true;
      // what is dry stands a little out of the water: the top of a wall, boards on posts
      const dry = []; for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (G(x, y) === 'floor') dry.push({ x: x + .5, z: y + .5, cx: x, cy: y, tone: .85 + hash(x, y, 71) * .2 });
      if (kind === 'marsh') many(scene, dry, (W) => { const w = M('wood', { color: 0x7a6248 }); W.box(w, 1, .07, 1, 0, -.075, 0, 0, .004); for (const a of [-.42, .42]) W.cyl(w, .05, .05, .4, a, -.45, .44, 7); }, 5);
      else many(scene, dry, (W) => { W.box(M('stone_block', { color: 0xa8a090 }), 1.03, .4, 1.03, 0, -.405, 0, 0, .02); }, 5);
      if (/\bblossom|\bpetal/.test(look.said)) {   // what the trees let fall, drifting in rafts
        const petals = []; for (let i = 0; i < MW * MH; i++) { const x = hash(i, 1, 91) * (MW + 12) - 6, z = hash(i, 2, 91) * (MH + 12) - 6, cx = Math.floor(x), cy = Math.floor(z); if (G(cx, cy) !== 'floor') petals.push({ x, z, y: -.125, cx: i, cy: 0, turn: hash(i, 3, 91) * 6.28, size: .5 + hash(i, 4, 91) }); }
        many(scene, petals, (W, r) => { const c = [0xfff4f6, 0xf6d0dc, 0xffe6ee].map((q) => paint(q, 0, 1)); for (let k = 0; k < 16; k++) { const a = r() * 6.28, d = Math.sqrt(r()) * .5; W.box(c[k % 3], .05, .006, .035, Math.cos(a) * d, 0, Math.sin(a) * d * .6, [0, a, 0], .001); } }, 6, false);
      }
    }
    const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = -1; scene.add(o);
  }
  const gold = new THREE.MeshStandardMaterial({ map: owTex('leaves_gold'), roughness: 1 });
  const cells = []; for (let y = -OUT; y < MH + OUT; y++) for (let x = -OUT; x < MW + OUT; x++) if (solid(x, y)) cells.push([x, y]);
  const item = (x, y, o = {}) => ({ cx: x, cy: y, x: x + .5 + (o.stray ? (hash(x, y, 62) - .5) * o.stray : 0), z: y + .5 + (o.stray ? (hash(x, y, 63) - .5) * o.stray : 0), turn: hash(x, y, 64) * 6.28, tone: .84 + hash(x, y, 65) * .26, size: .9 + hash(x, y, 66) * .24, ...o });
  // something between the view and the party: a little south of it and close to its column
  const before = (q, at, deep, wide) => q.cy >= at.y && q.cy <= at.y + deep && Math.abs(q.cx - at.x) <= wide;

  if (kind === 'corn') {
    const list = cells.map(([x, y]) => item(x, y, { size: 1, tall: .92 + hash(x, y, 67) * .2, turn: Math.floor(hash(x, y, 64) * 4) * PI / 2 }));
    const tall = mixed(scene, list, 4, (W, r) => cornClump(W, r, s), hash), low = mixed(scene, list, 2, stubbleClump, hash);
    return (cut) => { const cutDown = (q) => frontOf(q.cx, q.cy, cut) || (q.cy >= cut && !inside(q.cx, q.cy)); tall((q) => cutDown(q) ? 0 : 1); low((q) => cutDown(q) ? 1 : 0); };
  }
  if (kind === 'wood' || kind === 'orchard' || kind === 'marsh' || kind === 'park') {
    const alone = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => open(x + a, y + b));
    // a marsh's walls that hang together away from the edge are a hut's: wattle between posts
    const hut = new Set(); if (kind === 'marsh') { const seen = new Set(); for (const [x0, y0] of cells) { const k0 = `${x0},${y0}`; if (seen.has(k0) || !inside(x0, y0)) continue; const part = [], q = [[x0, y0]]; let rim = false; seen.add(k0); while (q.length) { const [x, y] = q.pop(); part.push([x, y]); if (edge(x, y)) rim = true; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = `${x + a},${y + b}`; if (inside(x + a, y + b) && solid(x + a, y + b) && !seen.has(k)) { seen.add(k); q.push([x + a, y + b]); } } } if (!rim && part.length > 3) for (const [x, y] of part) hut.add(`${x},${y}`); } }
    // a garden maze: walls of a park that run on from cell to cell are a clipped hedge, and so is its edge then (Sonnet
    // builder playtest, 2027-01-02: a hedge maze was a wood of tall trunks that hid the way)
    const runs = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => inside(x + a, y + b) && solid(x + a, y + b)).length > 1;
    const maze = kind === 'park' && cells.filter(([x, y]) => inside(x, y) && !edge(x, y) && runs(x, y)).length >= 6, hedge = (x, y) => maze && inside(x, y) && (edge(x, y) || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => inside(x + a, y + b) && solid(x + a, y + b)));
    const hedges = [], trees = [], low = [], reeds = [], walls = [], species = kind === 'orchard' ? 'pear' : kind === 'marsh' ? 'dead' : 'beech';
    for (const [x, y] of cells) {
      if (hut.has(`${x},${y}`)) { walls.push(item(x, y, { turn: 0, size: 1 })); continue; }
      if (hedge(x, y)) { hedges.push(item(x, y, { turn: 0, size: 1 })); continue; }
      const h = hash(x, y, 68);
      if (kind === 'orchard') { if (inside(x, y) && !edge(x, y) || (x % 4 === 0 && y % 3 === 0)) trees.push(item(x, y, { size: 1 + h * .25 })); else if (!look.wet && h < .3) low.push(item(x, y)); }
      // a park or a green: trees where they stand alone, a hedge round it and a few trees beyond
      else if (kind === 'park') { if (inside(x, y) && !edge(x, y) || (!near(x, y, 2) && h < .09)) trees.push(item(x, y, { size: 1 + h * .25 })); else if (near(x, y)) low.push(item(x, y, { size: 1.1 })); }
      else if (kind === 'marsh') { if (inside(x, y) && !edge(x, y) || h < .1) trees.push(item(x, y, { size: .85 + h * .3 })); else if (h < .55) reeds.push(item(x, y)); }
      else if (alone(x, y) || h < (near(x, y) ? .42 : .3)) trees.push(item(x, y, { stray: .3, size: .9 + hash(x, y, 69) * .4 })); else if (near(x, y, 2) || h < .7) low.push(item(x, y, { stray: .3, size: 1.05 + h * .3 }));
    }
    const deep = look.wet ? -.12 : 0; for (const q of [...trees, ...reeds, ...walls]) q.y = deep;
    mixed(scene, trees, 3, (W, r) => trunkOf(W, r, species), hash);
    const tops = species === 'dead' && s !== 'winter' ? () => {} : mixed(scene, trees, 3, (W, r, i) => crownOf(W, r, species, s, i !== 1 && gold), hash);
    mixed(scene, low, 3, (W, r) => undergrowth(W, r, s), hash); mixed(scene, reeds, 3, (W, r) => reedClump(W, r, s), hash);
    const hutH = many(scene, walls, (W) => { const w = M('board', { color: 0xa08a64 }), p = M('wood', { color: 0x6a5238 }); W.box(w, 1, 1.75, .82, 0, 0, 0, 0, .01); for (let i = 0; i < 7; i++) W.box(p, 1.02, .035, .86, 0, .2 + i * .24, 0, 0, .008); W.box(p, .13, 1.95, .94, -.44, -.1, 0, 0, .02).box(p, 1.06, .1, .98, 0, 1.75, 0, 0, .02); }), hutL = many(scene, walls, (W) => { const w = M('board', { color: 0xa08a64 }), p = M('wood', { color: 0x6a5238 }); W.box(w, 1, .34, .82, 0, 0, 0, 0, .01).box(p, .13, .48, .94, -.44, -.1, 0, 0, .02).box(p, 1.02, .04, .86, 0, .32, 0, 0, .008); });
    const hedgeH = mixed(scene, hedges, 3, (W, r) => hedgeBlock(W, r, s, 1.15), hash), hedgeL = mixed(scene, hedges, 2, (W, r) => hedgeBlock(W, r, s, .4), hash);
    return (cut, at) => { hedgeH((q) => before(q, at, 2, 1.6) ? 0 : 1); hedgeL((q) => before(q, at, 2, 1.6) ? 1 : 0); tops((q) => (kind === 'orchard' ? before(q, at, 2, 1.6) : before(q, at, 6, 7)) ? 0 : 1); hutH((q) => frontOf(q.cx, q.cy, cut) ? 0 : 1); hutL((q) => frontOf(q.cx, q.cy, cut) ? 1 : 0); };
  }
  if (kind === 'ruins' || kind === 'graveyard') {
    // masonry only where it stands against open ground; behind it grass, and trees further off
    const st = new THREE.MeshStandardMaterial({ map: look.wallT, color: look.wallTint, roughness: .95 }), top = new THREE.MeshStandardMaterial({ map: tex('m/stone_smooth'), color: 0x8e9498, roughness: 1 }), moss = paint(s === 'winter' ? 0xeef3fa : 0x6a7a44, 0, 1, { flatShading: true });
    st.map.wrapS = st.map.wrapT = THREE.RepeatWrapping;
    const fell = (x, y) => { let v = 0; for (const [q, k, sd] of [[4, .6, 72], [1.7, .4, 73]]) { const X = x / q, Y = y / q, ix = Math.floor(X), iy = Math.floor(Y), fx = X - ix, fy = Y - iy; v += k * ((hash(ix, iy, sd) * (1 - fx) + hash(ix + 1, iy, sd) * fx) * (1 - fy) + (hash(ix, iy + 1, sd) * (1 - fx) + hash(ix + 1, iy + 1, sd) * fx) * fy); } return v; };
    const H = kind === 'ruins' ? [.75, 1.35, 1.95, 2.5] : [.95, 1.1, 1.7, 1.9], sets = H.map(() => []), all = [], green = [], trees = [];
    for (const [x, y] of cells) {
      if (inside(x, y) && near(x, y)) { const v = fell(x, y), k = kind === 'ruins' ? (v < .34 ? 0 : v < .47 ? 1 : v < .6 ? 2 : 3) : edge(x, y) ? (v < .5 ? 0 : 1) : v < .5 ? 2 : 3; const q = item(x, y, { turn: 0, size: 1 }); sets[k].push(q); all.push(q); continue; }
      const h = hash(x, y, 68); if (!inside(x, y) && h < .07 || inside(x, y) && !near(x, y, 2) && h < .1) trees.push(item(x, y, { stray: .4, size: .95 + h * 3 })); else if (h > .8) green.push(item(x, y, { stray: .5, size: .7 + hash(x, y, 69) * .3 }));
    }
    const blockOf = (h, broken) => (W, r) => { W.box(st, 1, h, 1, 0, 0, 0, 0, .012); if (!broken) { W.box(top, 1.04, .09, 1.04, 0, h, 0, 0, .02); return; } for (let i = 0; i < 5; i++) W.box(i % 2 ? st : top, .26 + r() * .2, .1 + r() * .22, .28 + r() * .2, (r() - .5) * .6, h - .01, (r() - .5) * .6, [0, (r() - .5) * .3, 0], .02); W.rock(moss, .17, (r() - .5) * .6, h + .02, (r() - .5) * .5, r, 1.4, .4, 1.1, 5, 1); };
    const at = sets.map((list, k) => many(scene, list, blockOf(H[k], kind === 'ruins'), k + 3)), low = many(scene, all, blockOf(stub, false), 9);
    mixed(scene, green, 2, (W, r) => undergrowth(W, r, s), hash); mixed(scene, trees, 2, (W, r) => trunkOf(W, r, 'beech'), hash); const tops = mixed(scene, trees, 2, (W, r, i) => crownOf(W, r, 'beech', s, i && gold), hash);
    return (cut, party) => { for (const f of at) f((q) => frontOf(q.cx, q.cy, cut) ? 0 : 1); low((q) => frontOf(q.cx, q.cy, cut) ? 1 : 0); tops((q) => before(q, party, 6, 7) ? 0 : 1); };
  }
  if (kind === 'storehouse' || kind === 'timber') {
    // on the faces the view and the party see: shelves of sealed jars, or a mill's posts and rails
    const faces = []; for (const [x, y] of cells) if (inside(x, y)) for (const [dx, dy, turn] of [[0, 1, 0], [1, 0, PI / 2], [-1, 0, -PI / 2]]) if (G(x + dx, y + dy) === 'floor') faces.push({ cx: x, cy: y, x: x + .5 + dx * .5, z: y + .5 + dy * .5, turn, tone: .9 + hash(x, y, 65) * .18, size: 1 });
    const at = mixed(scene, faces, kind === 'timber' ? 2 : 4, (W, r, i) => {
      const w = M('wood', { color: kind === 'timber' ? 0x7a5c40 : 0x8a6a48 });
      if (kind === 'timber') { W.box(w, 1, .16, .1, 0, 2.05, .04, 0, .015).box(w, 1, .1, .07, 0, .95, .03, 0, .012).box(w, .17, 2.25, .13, -.42, 0, .05, 0, .02); if (i) W.beam(w, [-.36, 1.1, .05], [.36, 1.95, .05], .09); return; }
      W.box(w, .05, 2.2, .24, -.475, 0, .1, 0, .01); for (const y of [.12, .74, 1.36, 1.96]) W.box(w, 1, .045, .26, 0, y, .1, 0, .008);
      const clay = [0xa8623c, 0x94523a, 0xb87a50, 0x8a6a58], seal = paint(0xe4d6b0, 0, .8), wax = paint(0x9a2a24, 0, .5);
      for (const y of [.165, .785, 1.405]) for (let k = 0; k < 3; k++) { if (r() < .07) continue; const x = -.29 + k * .29 + (r() - .5) * .04, q = .92 + r() * .2; W.turn(paint(clay[Math.floor(r() * 4)], 0, .85), [[0, 0], [.075 * q, 0], [.12 * q, .12], [.115 * q, .24], [.065 * q, .33], [.078 * q, .36], [0, .36]], x, y, .11, 9).cyl(seal, .072, .08, .03, x, y + .355, .11, 8).cyl(wax, .026, .03, .012, x, y + .385, .11, 6); }
    }, hash);
    const cutFaces = (cut) => at((q) => frontOf(q.cx, q.cy, cut) ? 0 : 1); cutFaces.alongside = true; return cutFaces;
  }
  return null;
}
