// @ts-nocheck
// How an underground place is put together in the dungeon view: the look of its walls, floor and water, the eight slots,
// the pieces a map names (map.pieces), and what a tunnel wears of itself (a curved head to its walls, kerbs along the water,
// bridges over it). The view (scene.js) owns the cutaway, the lights and the party.
import * as THREE from 'three';
import { UNDERGROUND_PIECES } from '@marinara-engine/shared';
import { PI, dye, forge, kitOf, motif, paint, lit, seeThrough } from './kit.js';
import { STONES, styleOf } from './styles.js';
import { buildPiece } from './index.js';
import { cap } from './fronts.js';

export const UNDER_SETS = ['undercity', 'warren', 'hold_dwarf', 'cavern_drow', 'deep_road', 'bunker', 'catacomb'];
export const isUnder = (set) => set === 'dungeon_sewer' || UNDER_SETS.includes(set);
/** the places left as the rock is; the others are walled rooms and halls */
const CAVES = new Set(['dwarf_mine', 'dwarf_fallen', 'dwarf_grey', 'drow_spider', 'drow_lake', 'drow_fungus', 'drow_terrace', 'drow_exile', 'gnome_gem', 'goblin_scrap', 'kobold_dragon', 'rat_burrow', 'fungus_spore', 'fungus_rot', 'water_reef', 'human_mine', 'road_dwarf']);
/** each floor: a texture of the town set, of the 3D Overworld (ow:) or a layer of its ground (g:), and a tint */
const FLOOR = { dwarf_forge: ['m/floor_slate', 0xa89088], dwarf_mine: ['g:rubbleground', 0xa09488], dwarf_king: ['m/floor_hall', 0xe8dcc8], dwarf_ice: ['g:snow', 0x9cb4cc], dwarf_fallen: ['g:rubbleground', 0xa89880], dwarf_grey: ['g:ash', 0x98989c],
  drow_spider: ['g:rock_dark', 0xb0a8ac], drow_lake: ['g:riverbed', 0x7c9c94], drow_fungus: ['g:rock_dark', 0x94a0c0], drow_terrace: ['m/floor_slate', 0xb0b0cc], drow_exile: ['g:sand', 0x988878], gnome_gem: ['g:rock_dark', 0xb09cbc], gnome_clock: ['m/floor_hall', 0xb8b0a4],
  goblin_scrap: ['g:mud', 0xb89c80], kobold_dragon: ['g:cracked', 0xc87c58], rat_market: ['m/floor_worn', 0xb0a090], rat_burrow: ['g:mud', 0xc0a080], fungus_spore: ['g:mud', 0xb0a0a8], fungus_rot: ['g:mud', 0x8c8468], water_reef: ['g:sand', 0xa8a498],
  human_shanty: ['m/floor_worn', 0xa09080], human_street: ['m/setts', 0xa09890], human_subway: ['ow:concrete', 0xa8a89c], human_mine: ['g:rock', 0x8c8c94], human_machine: ['ow:cyber_grate', 0xa89888], vampire_court: ['m/floor_tiles', 0x9c7c78], vampire_watch: ['ow:concrete_dark', 0xa0b0a8], vampire_bone: ['m/floor_worn', 0xb0a490], thieves_den: ['m/floor_wood', 0x9c8878],
  bunker_family: ['ow:concrete', 0xb8b4a4], bunker_military: ['ow:concrete_dark', 0xb0b4a0], bunker_silo: ['ow:cyber_grate', 0xa09890], bunker_cult: ['ow:concrete_dark', 0xa08c80], bunker_raider: ['g:rubbleground', 0x988c80], bunker_research: ['ow:concrete', 0xdce8ec], bunker_colony: ['ow:cyber_grate', 0xb0a498],
  road_dwarf: ['m/flagwell', 0x9c948c], catacomb_bone: ['m/floor_worn', 0xb0a898], ruin_roman: ['m/floor_hall', 0xc8b49c], sewer_brick: ['m/floor_worn', 0xa89c8c], sewer_stone: ['m/floor_worn', 0xb8b4a0], sewer_concrete: ['ow:concrete_dark', 0xa8aca0], sewer_steel: ['ow:cyber_grate', 0x98a8b4] };
const WATER = { dwarf_forge: ['lava'], drow_spider: [0x3c2050, .35], drow_lake: [0x0c3c3c, .5], drow_fungus: [0x1c4478, .5], drow_terrace: [0x1c2438, .15], fungus_spore: [0x2c7c64, .5], fungus_rot: [0x5c6420, .3], water_reef: [0x1c7c8c, .6], gnome_gem: [0x6c3c7c, .4], bunker_silo: [0x4c7c30, .6] };
const colorOf = (c) => new THREE.Color(c);
/** 32 texels a unit: how often each wall texture runs over one */
const REP = { 'ow:ashlar': .5, 'ow:concrete': .5, brick_a: .5, dirt: .25, stone_smooth: 2, clay: 2 };

/** dark stone swallows the light of a hall: more of it all round */
const DARK = { basalt: 2.3, obsidian: 1.8, brick: 1.25, slate: 1.25, earth: 1.6, clay: 1.5, flesh: 1.3 };

/** The look of one of these sets, as scene.js reads it. `T`: { tex, owTex, ground } to load textures with. */
export function underLook(set, setting, style, T) {
  if (!isUnder(set)) return null;
  const S = styleOf(style, set, setting), K = kitOf(S), st = STONES[S.stone] || STONES.granite, cave = CAVES.has(S.id), sewer = set === 'dungeon_sewer', el = S.light === 'electric';
  const load = (n) => (n.startsWith('ow:') ? T.owTex(n.slice(3)) : n.startsWith('g:') ? T.ground(n.slice(2)) : T.tex(n));
  const tint = dye(st.tex, K.base).color.clone(), [fl, ft] = FLOOR[S.id] || ['m/floor_worn', 0xa8a098], w = WATER[S.id], glow = ['magic', 'fungus', 'crystal'].includes(S.light);
  const rock = { ice: ['space/ice', 0xa8c0dc, .35], crystal: ['space/rock_b', 0x9a90b0], obsidian: ['space/rock_b', 0x5c5c78], basalt: ['space/rock_b', 0x746878] }[S.stone];
  const lamp = colorOf(S.lamp), amb = colorOf(0x8a90a8).lerp(lamp, glow ? .2 : el ? .1 : .25), low = colorOf(0x1c1a1c).lerp(lamp, .1);
  const wallTex = cave ? (rock ? rock[0] : 'space/rock_a') : null, dirt = S.stone === 'earth' || S.stone === 'clay' || S.stone === 'flesh';
  return {
    cave, under: S, kit: K, sewer, wall: () => (cave ? (dirt ? T.ground('mud') : T.owTex(wallTex)) : load(st.tex.startsWith('ow:') ? st.tex : 'm/' + st.tex)),
    wallTint: cave ? (rock ? rock[1] : dirt ? colorOf(st.color).lerp(colorOf(0xffffff), .3).getHex() : colorOf(st.color).lerp(colorOf(0xffffff), .35).getHex()) : tint.getHex(), wallScale: cave && rock?.[2] || undefined, wallRep: REP[st.tex] ?? 1,
    floor: () => load(fl), floorTint: ft, liquid: w?.[0] === 'lava' ? 0xff5a10 : w?.[0] ?? (sewer ? 0x74704c : 0x4c7484), liquidGlow: w?.[0] === 'lava' ? 1 : w?.[1] ?? (sewer ? .14 : .2), lava: w?.[0] === 'lava',
    amb: [amb.getHex(), low.getHex(), sewer ? 2 : glow ? 1.6 : 1.4 * (DARK[S.stone] ?? 1)], lamp: S.lamp, fog: low.clone().multiplyScalar(.22).getHex(), cap: colorOf(K.base).multiplyScalar(.3).getHex(), sconces: true, gutter: false, straight: !cave,
  };
}

/** One of the eight slots (UNDERGROUND_SLOTS) of a set in a style: what scene.js's builders return. */
const SLOT = {
  0: (g, r, S) => own(g, 'hearth', S, r, .85), 1: (g, r, S) => own(g, 'table', S, r, .56), 4: (g, r, S) => own(g, 'stores', S, r, .85), 6: (g, r, S) => own(g, 'lamp_post', S, r, .95), 7: (g, r, S) => own(g, 'pillar', S, r, .82),
  2: (g, r, S) => { const K = kitOf(S), W = forge(g); for (let i = 0; i < 9; i++) W.rock(i % 3 ? K.smooth : K.dark, .05 + r() * .09, (r() - .5) * .8, .03, (r() - .5) * .8, r); if (S.people === 'fungus' || S.people === 'drow') for (let i = 0; i < 3; i++) { const x = (r() - .5) * .6, z = (r() - .5) * .6, h = .1 + r() * .14; W.cyl(K.bone, .018, .024, h, x, 0, z, 6); cap(W, K.glow, .07, x, h, z, undefined, 9); } else W.box(K.old, .5, .03, .1, .05, .04, .1, [0, r() * 3, .06]); W.done(); return { w: .7, d: .7, walk: true }; },
  3: (g, r, S) => { const K = kitOf(S), W = forge(g), m = K.metal ? K.steel : K.leaf, b = K.rich ? K.trim : K.iron; W.box(m, .7, .32, .46, 0, .02, 0, 0, .03); W.cyl(m, .23, .23, .7, 0, .34 - .35, 0, 16, [0, 0, PI / 2]); for (const x of [-.26, 0, .26]) W.box(b, .06, .36, .49, x, 0, 0, 0, .01).ring(b, .235, .02, x, .34, 0, [0, PI / 2, 0], 18, PI); W.box(b, .14, .14, .03, 0, .26, .24, 0, .01).cyl(K.black, .015, .015, .04, 0, .3, .25, 7, [PI / 2, 0, 0]); W.done(); return { w: .75, d: .5, chest: true }; },
  5: (g, r, S, c) => wayUp(g, r, S, c),
};
function own(g, name, S, r, k) { const p = buildPiece(name, { style: S, seed: 1 + Math.floor(r() * 9) }); p.scale.setScalar(k); g.add(p); const D = UNDERGROUND_PIECES[name]; return { w: Math.min(.95, D.w * k), d: Math.min(.95, D.d * k), lights: p.userData.lights.map(([x, y, z, a, b, c]) => [x * k, y * k, z * k, a, b, c]) }; }
/** The way out: a ladder up a lit shaft on its wall, or standing free under a shaft in the middle of a tunnel. */
function wayUp(g, r, S, c) { const wall = c?.wall !== false, p = buildPiece('ladder_up', { style: S, state: wall ? 'day' : 'free' }); p.position.z = wall ? -.5 : -.62; g.add(p); return { w: .5, d: .3, walk: true, lights: p.userData.lights.map(([x, y, z, a, b, k]) => [x, y, z + p.position.z, a, b, k]) }; }
export const UNDER_SLOTS = Array.from({ length: 8 }, (_, i) => (g, r, c) => SLOT[i](g, r, c.look.under || styleOf(null, c.set, c.look.setting), c));

/** Where a map's pieces stand, checked: { name, piece, cells across and deep as turned, x, y, turn, state }. */
export function piecesOf(map) {
  return (Array.isArray(map.pieces) ? map.pieces : []).flatMap((p, i) => { const piece = UNDERGROUND_PIECES[p?.name]; if (!piece || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return []; const turn = ((Math.round(p.turn || 0) % 4) + 4) % 4, [w, d] = turn % 2 ? [piece.d, piece.w] : [piece.w, piece.d]; return [{ name: p.name, piece, w, d, x: p.x, y: p.y, turn, state: p.state, seed: (map.seed || 1) % 997 + i }]; });
}

const STUMP = .42;
/** Everything a map names and a tunnel wears. ctx: { scene, map, look, setting, open, solid, G, walls, addLight, solids, P }.
 *  Returns { cut(row, frontOf), bridged } for the view's cutaway. */
export function furnish(ctx) {
  const { scene, map, look, open, solid, addLight, solids } = ctx, S = look.under, K = look.kit, hides = [], walled = [];
  const tone = (o) => { o.traverse((m) => { if (m.isMesh) { m.castShadow = m.castShadow !== false; m.receiveShadow = true; } }); };
  for (const p of piecesOf(map)) {
    const g = buildPiece(p.name, { style: S, setting: ctx.setting, state: p.state, seed: p.seed }); if (!g) continue;
    const k = p.piece.kind, a = p.turn * PI / 2, front = k === 'front'; g.rotation.y = a;
    // a front's face is the edge of its wall cells; everything else stands in the middle of its own
    const cx = p.x + p.w / 2, cz = p.y + p.d / 2, back = front ? .5 : k === 'wall' ? -.5 : 0; g.position.set(cx + Math.sin(a) * back, 0, cz + Math.cos(a) * back);
    if (front && look.cave) { const b = new THREE.Mesh(new THREE.BoxGeometry(p.piece.w, 2.3, 1), K.stone); b.position.set(0, 1.15, -.505); g.add(b); }
    tone(g); scene.add(g); g.updateMatrixWorld(true); const v = new THREE.Vector3(), mine = [];
    for (const [x, y, z, pw, dist, c] of g.userData.lights) { v.set(x, y, z); g.localToWorld(v); addLight(v.x, v.y, v.z, pw, dist, c, pw >= 2.2 ? 2 : 1); mine.push(ctx.lights[ctx.lights.length - 1]); }
    if (k === 'block' || k === 'street' && p.piece.solid) solids.push([p.x + .06, p.y + .06, p.x + p.w - .06, p.y + p.d - .06]);
    if (front) { for (let y = p.y; y < p.y + p.d; y++) for (let x = p.x; x < p.x + p.w; x++) walled.push(y * map.width + x); hides.push({ g, cells: Array.from({ length: p.w * p.d }, (_, i) => [p.x + i % p.w, p.y + Math.floor(i / p.w)]), lights: mine, stump: look.cave ? stumpAt(p, 1) : null }); }
    else if (k === 'wall') { const [wx, wy] = [[p.x, p.y - 1], [p.x - 1, p.y], [p.x, p.y + 1], [p.x + 1, p.y]][p.turn]; hides.push({ g, cells: [[wx, wy]], lights: mine }); }
    else if (p.piece.tall || k === 'span') hides.push({ g, row: p.y, lights: mine, stump: stumpAt(p, .86) });
  }
  function stumpAt(p, k) { const m = new THREE.Mesh(new THREE.BoxGeometry(p.w * k, STUMP, p.d * k), K.dark); m.position.set(p.x + p.w / 2, STUMP / 2, p.y + p.d / 2); m.visible = false; m.receiveShadow = true; scene.add(m); return m; }
  const cut = (row, frontOf) => { for (const h of hides) { const off = h.cells ? h.cells.some(([x, y]) => frontOf(x, y, row)) : h.row > row; h.g.visible = !off; if (h.stump) h.stump.visible = off; for (const L of h.lights) L.off = off && !h.stump; } };
  return { cut, walled: new Set(walled) };
}

/** Parts repeated along walls and water: one mesh a material, a copy a place, hidden with the wall they hang on. */
class Runs {
  constructor(scene) { this.scene = scene; this.kinds = new Map(); }
  add(kind, x, z, a, wall) { if (!this.kinds.has(kind)) this.kinds.set(kind, []); this.kinds.get(kind).push({ x, z, a, wall }); }
  done(make) { this.runs = []; const d = new THREE.Object3D(); for (const [kind, at] of this.kinds) { const g = new THREE.Group(); make(kind, g); g.updateMatrixWorld(true); g.traverse((o) => { if (!o.isMesh) return; const im = new THREE.InstancedMesh(o.geometry, o.material, at.length); im.castShadow = o.castShadow && !o.material.transparent; im.receiveShadow = true; at.forEach((p, i) => { d.position.set(p.x, 0, p.z); d.rotation.set(0, p.a, 0); d.scale.setScalar(1); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); this.scene.add(im); this.runs.push({ im, at }); }); } this.dummy = d; }
  cut(row, frontOf) { const d = this.dummy; for (const { im, at } of this.runs) { if (!at.some((p) => p.wall)) continue; at.forEach((p, i) => { const off = p.wall && frontOf(p.wall[0], p.wall[1], row); d.position.set(p.x, 0, p.z); d.rotation.set(0, p.a, 0); d.scale.setScalar(off ? 0 : 1); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }); im.instanceMatrix.needsUpdate = true; } }
}
/** Dry cells where a channel runs on under the floor: water on both sides along one line, dry on the others. */
export function culverts(map, G) {
  const out = []; for (let y = 1; y < map.height - 1; y++) for (let x = 1; x < map.width - 1; x++) { if (G(x, y) !== 'floor' || map.props[y * map.width + x] >= 0) continue; const wet = (a, b) => G(a, b) === 'liquid';
    for (const [dx, dy] of [[1, 0], [0, 1]]) { if (!(wet(x - dx, y - dy) && (wet(x + dx, y + dy) || G(x + dx, y + dy) === 'floor' && wet(x + 2 * dx, y + 2 * dy)))) continue; if (G(x + dy, y + dx) !== 'floor' || G(x - dy, y - dx) !== 'floor') continue; out.push([x, y, dx ? 1 : 0]); break; } }
  return out;
}
/** What the walls and water of a walled place wear by themselves. */
export function dressTunnels(ctx, walled) {
  const { scene, map, look, G, open, walls, P } = ctx, S = look.under, K = look.kit, R = new Runs(scene), kind = S.stone, sewer = look.sewer, n = S.id;
  for (const [x, y] of walls) for (const [dx, dy, a] of [[0, 1, 0], [1, 0, PI / 2], [-1, 0, -PI / 2]]) { if (!open(x + dx, y + dy) || walled.has(y * map.width + x)) continue; const along = dx ? y : x, px = x + .5 + dx * .5, pz = y + .5 + dy * .5; R.add('head', px, pz, a, [x, y]); if ((along + (dx ? 2 : 0)) % 4 === 0) R.add('rib', px, pz, a, [x, y]); else if (along % 4 === 2 && !dx) R.add('mark', px, pz, a, [x, y]); }
  for (let y = 0; y < map.height; y++) for (let x = 0; x < map.width; x++) if (G(x, y) === 'liquid') for (const [dx, dy, a] of [[0, 1, 0], [1, 0, PI / 2], [-1, 0, -PI / 2], [0, -1, PI]]) if (G(x + dx, y + dy) === 'floor') R.add('kerb', x + .5 + dx * .5, y + .5 + dy * .5, a);
  const p = S.people;
  R.done((k, g) => { const W = forge(g);
    if (k === 'kerb') { const m = K.smooth; for (const s of [-1, 1]) W.box(m, .47, .1, .16, s * .247, 0, -.05, 0, .02); if (kind === 'steel') W.box(paint(0xd8a828, .1, .6), .96, .012, .04, 0, .1, -.05, 0, 0); }
    else if (k === 'head') {
      if (sewer || p === 'vampire' || n === 'human_street' || n === 'catacomb_bone' || n === 'ruin_roman') { // the wall leans in: a vault cut away above
        const pts = [[0, 1.35]]; for (let i = 0; i <= 6; i++) { const t = i / 6 * PI / 2; pts.push([.42 * (1 - Math.cos(t)) + .005, 1.35 + .95 * Math.sin(t)]); } pts.push([-.02, 2.3]); const s = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y))), e = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); e.translate(0, 0, -.5); W.put(e, K.stone, 0, 0, 0, [0, -PI / 2, 0]);
        // (drawn mirrored so that the shape's first axis runs out of the wall)
        W.box(kind === 'steel' ? K.iron : K.smooth, 1, .1, .1, 0, 0, .04, 0, .02);
      } else if (p === 'dwarf') { W.box(K.smooth, 1, .2, .12, 0, 2.08, .05, 0, .02).box(K.edge, 1, .05, .15, 0, 2.02, .06, 0, .008).box(K.dark, 1, .22, .1, 0, 0, .04, 0, .025); for (const s of [-.25, .25]) W.box(K.edge, .2, .035, .02, s, 1.18, .005, 0, 0).box(K.edge, .035, .14, .02, s + .1, 1.06, .005, 0, 0); }
      else if (p === 'bunker' || K.metal || n === 'human_machine') { const c = { bunker_family: 0x3c84b8, bunker_military: 0x5a6440, bunker_silo: 0xa86830, bunker_cult: 0x702820, bunker_raider: 0x6c4030, bunker_research: 0x60c0d8, bunker_colony: 0xc85c30, human_subway: 0xb03c34, human_mine: 0xd88c34 }[n] || 0x607068; W.box(paint(c, .1, .6), 1, .14, .008, 0, 1.0, .003, 0, 0).box(paint(c, .1, .6), 1, .035, .008, 0, .91, .003, 0, 0).box(K.smooth, 1, .12, .06, 0, 0, .02, 0, .012); for (const [y, r, m] of [[2.1, .055, K.rust], [1.97, .035, K.steel], [1.88, .025, K.steel]]) W.cyl(m, r, r, 1, 0, y - .5, .09, 8, [0, 0, PI / 2]); }
      else W.box(K.smooth, 1, .12, .08, 0, 0, .03, 0, .02).box(K.beam, 1, .12, .1, 0, 2.14, .04, 0, .015);
    } else if (k === 'rib') {
      if (p === 'dwarf') W.box(K.smooth, .34, 2.3, .16, 0, 0, .07, 0, .03).box(K.dark, .42, .26, .24, 0, 0, .1, 0, .03).box(K.smooth, .44, .16, .26, 0, 1.96, .11, 0, .03);
      else if (sewer && kind === 'steel') { W.box(K.iron, .14, 2.25, .12, 0, 0, .05, 0, .015); W.pipe(K.iron, [[0, 1.4, .06], [0, 1.95, .2], [0, 2.25, .48]], .05, 5); }
      else if (sewer || p === 'vampire' || n === 'human_street' || n === 'ruin_roman') { W.box(kind === 'concrete' ? K.pale : K.smooth, .26, 1.4, .14, 0, 0, .06, 0, .025).box(K.dark, .32, .18, .2, 0, 0, .08, 0, .02); for (let i = 0; i < 5; i++) { const t = (i + .5) / 5 * PI / 2; W.box(kind === 'concrete' ? K.pale : K.smooth, .26, .24, .14, 0, 1.35 + .95 * Math.sin(t) - .1, .42 * (1 - Math.cos(t)) + .06, [t * .75, 0, 0], .02); } }
      else if (n === 'catacomb_bone') for (let i = 0; i < 7; i++) W.ball(K.bone, .08, 0, .12 + i * .3, .03, [1, 1, .8], 8).ball(K.bone, .06, .1, .27 + i * .3, .02, undefined, 7).ball(K.bone, .06, -.1, .27 + i * .3, .02, undefined, 7);
      else if (p === 'bunker' || K.metal) W.box(K.pale, .3, 2.3, .14, 0, 0, .05, 0, .03).box(K.steel, .06, .4, .08, .12, .05, .09, 0, .01);
      else W.box(K.beam, .16, 2.3, .14, 0, 0, .05, 0, .02);
    } else if (sewer) { if (kind === 'steel') W.box(K.iron, .42, .26, .04, 0, 1.0, .01, 0, .01).box(lit(0x50d8c0, .8), .1, .03, .01, -.1, 1.14, .035, 0, 0); else { W.box(seeThrough(0x2c3a18, .5), .17, .86, .006, .13, .08, .002, 0, 0).box(seeThrough(0x2c3a18, .5), .08, .98, .006, .13, .08, .006, 0, 0); W.cyl(K.rust, .08, .08, .1, .13, .9, .03, 10, [PI / 2, 0, 0], true).cyl(K.black, .07, .07, .01, .13, .94, .02, 10, [PI / 2, 0, 0]); } }
    else motif(W, K.rich ? K.trim : K.smooth, S.motif, 0, 1.5, .02, .4);
    W.done(k !== 'head'); });
  return R;
}
/** Small lights that grow on the rock of a cave of a glowing people: caps or crystals at the foot of its walls. */
export function growths(ctx, walled) {
  const { scene, map, look, G, solid, P, addLight, hash } = ctx, S = look.under, K = look.kit; if (!['magic', 'fungus', 'crystal'].includes(S.light)) return;
  for (let y = 1; y < map.height; y++) for (let x = 0; x < map.width; x++) { if (G(x, y) !== 'floor' || !solid(x, y - 1) || P(x, y) >= 0 || hash(x, y, 9) > .2 || walled.has((y - 1) * map.width + x)) continue; const g = new THREE.Group(), W = forge(g); let i = 0; const r = () => hash(x, y, 40 + i++);
    for (let k = 0; k < 4; k++) { const px = (r() - .5) * .7, h = .1 + r() * .3; if (S.light === 'crystal') W.crystal(K.glow, .05, h + .12, px, 0, -.3, r, [.2, 0, (r() - .5) * .8]); else { W.cyl(K.bone, .018, .026, h, px, 0, -.28 + r() * .12, 6); cap(W, k % 2 ? K.cloth : K.glow, .07 + r() * .07, px, h, -.24, undefined, 9); } } W.done(); g.position.set(x + .5, 0, y + .5); scene.add(g); addLight(x + .5, .5, y + .4, 1.1, 3, S.lamp, 1); }
}
/** The lamp on a wall of this place, the wall's face at z = 0; returns its light. */
export function wallLamp(g, look) { const p = buildPiece("lamp", { style: look.under }); g.add(p); return p.userData.lights[0]; }

