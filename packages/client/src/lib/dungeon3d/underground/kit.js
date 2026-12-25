// @ts-nocheck
// What every underground piece is made with: the materials of one style, doors in each people's shape, lamps, motifs.
import * as THREE from 'three';
import { M, flame, tex } from '../../hd2d/models.js';
import { forge, lit, paint, seeThrough } from '../forge.js';
import { owTex } from '../props.js';
import { STONES } from './styles.js';

export { forge, lit, paint, seeThrough, flame };
export const PI = Math.PI;
/** the mean colour of each texture, so a piece comes out in the colour asked for */
const MEAN = { stone_smooth: 0x9c7a63, stone_block: 0x735750, stone_big: 0x795b53, brick_a: 0x9b6654, wood: 0x9e673c, beam: 0x593c27, board: 0x6b462f, iron: 0x686778, cloth_linen: 0xc2b199, clay: 0xad6042, dirt: 0x5e4a39, bark: 0x593423, roof_slate: 0x595d66, crate: 0x825232, 'ow:concrete': 0x949088, 'ow:concrete_dark': 0x676561, 'ow:corr_grey': 0x91857a, 'ow:corr_rust': 0x7c4428, 'ow:cyber_grate': 0x444b4e, 'ow:limestone': 0xc2bbaa, 'ow:ashlar': 0x7c726c, 'ow:space/hull_a': 0xa7b9c6 };
const made = new Map();
/** A texture brought to a colour. */
export function dye(name, color, rough = .88, metal = 0, o = {}) {
  const key = [name, color, rough, metal, JSON.stringify(o)].join();
  if (made.has(key)) return made.get(key);
  const c = new THREE.Color(color), a = new THREE.Color(MEAN[name] ?? 0x808080);
  const m = new THREE.MeshStandardMaterial({ map: name.startsWith('ow:') ? owTex(name.slice(3)) : M(name).map, color: new THREE.Color(c.r / a.r, c.g / a.g, c.b / a.b), roughness: rough, metalness: metal, ...o });
  made.set(key, m); return m;
}
export const mixed = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
const dim = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
/** a colour as a lamp's glass shows it: strong, never white */
export const glowing = (c, power = 1.1) => lit(c, power);

/** The materials of a style. */
export function kitOf(S) {
  if (S.kit) return S.kit;
  const st = STONES[S.stone] || STONES.granite, ice = S.stone === 'ice', worn = { new: 1, old: .94, ancient: .84, ruined: .78 }[S.age] ?? 1, base = dim(st.color, worn);
  const glass = ice ? { emissive: new THREE.Color(0x16384e), emissiveIntensity: .55 } : {};
  const smooth = { brick: 'stone_smooth', concrete: 'ow:concrete', steel: 'iron', earth: 'dirt', clay: 'clay', flesh: 'bark' }[S.stone] || 'stone_smooth';
  const K = {
    S, worn,
    stone: dye(st.tex, base, ice ? .25 : S.stone === 'obsidian' ? .3 : .9, 0, glass), dark: dye(smooth, dim(base, .5), .9, 0, glass), pale: dye(smooth, mixed(base, 0xffffff, .22), ice ? .2 : .8, 0, glass), smooth: dye(smooth, dim(base, .86), ice ? .25 : S.stone === 'obsidian' ? .22 : .85, 0, glass),
    base, trim: paint(S.trim, .5, .42), trimDark: paint(dim(S.trim, .45), .45, .55), iron: paint(0x3c3c44, .5, .5), steel: paint(0x8a929a, .55, .4), rust: paint(0x7a4a2e, .35, .75), black: paint(0x0b0a0d, 0, 1),
    wood: dye('wood', 0x8a6240), old: dye('board', 0x6a5442, .95), beam: dye('beam', 0x5c4530), bright: dye('wood', 0xb08a5c),
    cloth: dye('cloth_linen', S.cloth, 1), cloth2: dye('cloth_linen', S.cloth2, 1), linen: dye('cloth_linen', 0xc8baa0, 1), bone: paint(0xd6cbae, 0, .8), leather: paint(0x6a4830, 0, .75), skin: paint(0x7c6a50, 0, .95), paper: paint(0xd8ccac, 0, .95),
    lamp: S.lamp, ray: mixed(S.lamp, 0xfff0e0, ['magic', 'fungus', 'crystal'].includes(S.light) ? .45 : .1), glow: glowing(S.lamp, 1.15), window: lit(mixed(S.lamp, 0xffc070, S.people === 'drow' || S.people === 'fungus' ? 0 : .3), S.light === 'electric' ? .28 : .45), soft: lit(S.lamp, .5),
    rich: S.wealth === 'rich', poor: S.wealth === 'poor', ruined: S.age === 'ruined',
  };
  // dwarves of the king's hall cut gold into everything, a poor hold only stone
  // doors in each people's own wood or metal
  const door = { dwarf_forge: 0x4c3a34, dwarf_king: 0x7a4a2c, dwarf_ice: 0x54606c, drow_spider: 0x3c2c48, drow_lake: 0x2c4a48, drow_fungus: 0x4c5078, drow_terrace: 0x505068, drow_exile: 0x6c5c7c, gnome_gem: 0x5c4068, gnome_clock: 0x7c5434, kobold_dragon: 0x6c2c20, fungus_spore: 0x9c8468, fungus_rot: 0x5c5444, human_street: 0x2c4434, vampire_court: 0x4c1c1c, dwarf_grey: 0x3c3c44, water_reef: 0x3c6c74, vampire_bone: 0x4c4034, thieves_den: 0x4c3c30 }[S.id];
  const metal = ['human_subway', 'human_mine', 'vampire_watch', 'human_machine'].includes(S.id) || S.people === 'bunker';
  K.leaf = metal ? K.steel : door ? dye('wood', door, .7) : S.wealth === 'poor' ? K.old : K.wood; K.metal = metal;
  K.edge = K.rich ? K.trim : K.pale;
  Object.defineProperty(S, 'kit', { value: K, enumerable: false });
  return K;
}

/** A carved flat shape standing out of a face that looks to +z: points round it, how thick. */
export function slab(W, m, pts, depth, x = 0, y = 0, z = 0, rot, bevel = .012, holes = []) {
  const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([a, b]) => new THREE.Vector2(a, b))));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(.001, depth - bevel * 2), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, bevel); return W.put(g, m, x, y, z, rot);
}
/** round, pointed and square openings: the points of the outline, foot at 0 */
export const outline = {
  round: (w, h, n = 14) => { const r = w / 2, P = [[-r, 0]]; for (let i = 0; i <= n; i++) { const a = PI - i / n * PI; P.push([Math.cos(a) * r, h - r + Math.sin(a) * r]); } P.push([r, 0]); return P; },
  disc: (w, h = w, n = 22) => Array.from({ length: n }, (_, i) => { const a = -i / n * 2 * PI; return [Math.cos(a) * w / 2, h / 2 + Math.sin(a) * h / 2]; }),
  pointed: (w, h, n = 8, belly = .16) => { const r = w / 2, P = [[-r, 0]], y0 = h * .42; for (let i = 0; i <= n; i++) { const t = i / n; P.push([-r * (1 - t ** 1.9) - Math.sin(t * PI) * r * belly, y0 + (h - y0) * t]); } for (let i = n - 1; i >= 0; i--) { const [x, y] = P[1 + i]; P.push([-x, y]); } P.push([r, 0]); return P; },
  heavy: (w, h) => [[-w / 2, 0], [-w / 2, h * .74], [-w * .3, h], [w * .3, h], [w / 2, h * .74], [w / 2, 0]],
  square: (w, h) => [[-w / 2, 0], [-w / 2, h], [w / 2, h], [w / 2, 0]],
  bulkhead: (w, h, c = .16) => [[-w / 2, c], [-w / 2, h - c], [-w / 2 + c, h], [w / 2 - c, h], [w / 2, h - c], [w / 2, c], [w / 2 - c, 0], [-w / 2 + c, 0]],
  crooked: (w, h, r) => [[-w / 2, 0], [-w * (.44 + r() * .1), h * .94], [w * .06, h * (1 + r() * .06)], [w * (.42 + r() * .12), h * .9], [w / 2, 0]],
};
/** an opening of a shape; `rnd` is only for the crooked ones */
export const opening = (shape, w, h, rnd) => (shape === 'crooked' ? outline.crooked(w, h, rnd) : outline[shape](w, h));
const grown = (P, d) => { const cy = P.reduce((s, p) => s + p[1], 0) / P.length, W2 = Math.max(...P.map((p) => p[0])), H = Math.max(...P.map((p) => p[1])); return P.map(([x, y]) => [x * (W2 + d) / W2, y <= .001 ? y : y > cy ? y + d * Math.min(1, (y - cy) / (H - cy) * 1.4) : y]); };
/** A frame round an opening of that outline, `t` wide. */
export function frame(W, m, P, t, depth, x = 0, y = 0, z = 0, bevel = .012) {
  const O = grown(P, t); return slab(W, m, O, depth, x, y, z, undefined, bevel, [[...P].reverse()]);
}
export const SHAPE_OF = { dwarf: 'heavy', drow: 'pointed', gnome: 'disc', goblin: 'crooked', rat: 'round', fungus: 'round', vampire: 'round', human: 'square', bunker: 'bulkhead', water: 'round' };

/** A door in the people's own shape, frame and all; state: 'shut' (default), 'open' (warm light behind), 'boarded'. */
export function doorway(W, K, w, h, x, z, rnd, { state = 'shut', shape = SHAPE_OF[K.S.people] || 'square', y = 0 } = {}) {
  const P = opening(shape, w, h, rnd), dwarf = shape === 'heavy', t = dwarf ? .13 : .07;
  frame(W, shape === 'bulkhead' ? K.trimDark : K.pale, P, t, .16, x, y, z);
  if (K.rich) frame(W, K.trim, grown(P, -.012), .03, .19, x, y, z, .004);
  if (state === 'open') { slab(W, K.window, P, .01, x, y, z + .01, undefined, 0); slab(W, K.leaf, P.map(([a, b]) => [a * .8, b]), .05, x - w * .55, y, z + .3, [0, 1.35, 0], .004); return P; }
  const leaf = K.leaf;
  slab(W, leaf, P, .07, x, y, z + .01, undefined, .004);
  if (state === 'boarded') { for (let i = 0; i < 4; i++) W.box(K.old, w * 1.25, .11, .03, x, y + h * (.18 + i * .2), z + .1, [0, 0, (rnd() - .5) * .5]); return P; }
  if (shape === 'pointed') { for (const s of [-1, 1]) W.pipe(K.trim, [[x + s * w * .06, y + h * .1, z + .085], [x + s * w * .3, y + h * .3, z + .085], [x + s * w * .1, y + h * .5, z + .085], [x + s * w * .2, y + h * .68, z + .085]], .008, 4); W.rod(K.trimDark, [x, y, z + .082], [x, y + h * .96, z + .082], .006, 4).ball(K.trim, .025, x + w * .1, y + h * .42, z + .1, undefined, 7); }
  else if (shape === 'disc') { W.ring(K.trim, w * .4, .014, x, y + h / 2, z + .085, [0, 0, 0], 26).ball(K.trim, .035, x, y + h / 2, z + .1, undefined, 8); for (let i = 0; i < 6; i++) { const a = i * PI / 3; W.rod(K.trimDark, [x, y + h / 2, z + .08], [x + Math.cos(a) * w * .4, y + h / 2 + Math.sin(a) * w * .4, z + .08], .008, 4); } }
  else if (shape === 'bulkhead') { W.ring(K.trim, w * .2, .018, x, y + h * .52, z + .12, [0, 0, 0], 20).ball(K.iron, .03, x, y + h * .52, z + .11, undefined, 8); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .5; W.rod(K.trim, [x, y + h * .52, z + .12], [x + Math.cos(a) * w * .2, y + h * .52 + Math.sin(a) * w * .2, z + .12], .01, 4); } for (const s of [-1, 1]) for (const q of [.2, .8]) W.box(K.iron, .06, .1, .05, x + s * w * .42, y + h * q, z + .07); }
  else { for (const q of [.2, .66]) W.box(K.iron, w * .86, dwarf ? .07 : .045, .018, x, y + h * q, z + .075, 0, .004); if (dwarf) { W.rod(K.iron, [x, y, z + .08], [x, y + h * .97, z + .08], .008, 4); for (const s of [-1, 1]) W.ring(K.trim, .05, .012, x + s * .09, y + h * .44, z + .1, [0, 0, 0], 12); } else W.ring(K.trim, .035, .009, x + w * .3, y + h * .46, z + .09, [0, 0, 0], 10); }
  return P;
}
/** A window with light behind it, in the same shape. */
export function windowAt(W, K, w, h, x, y, z, rnd, { shape = SHAPE_OF[K.S.people] || 'square', dark = false } = {}) {
  const P = opening(shape === 'bulkhead' ? 'square' : shape, w, h, rnd); slab(W, dark ? K.black : K.window, P, .012, x, y, z + .01, undefined, 0); frame(W, K.edge, P, .035, .07, x, y, z, .006);
  if (shape === 'pointed') W.rod(K.trimDark, [x, y, z + .04], [x, y + h * .95, z + .04], .007, 4).rod(K.trimDark, [x - w * .5, y + h * .4, z + .04], [x + w * .5, y + h * .4, z + .04], .006, 4);
  else if (w > .2) W.box(K.trimDark, .016, h * .96, .016, x, y, z + .035, 0, .001).box(K.trimDark, w * .96, .016, .016, x, y + h * .48, z + .035, 0, .001);
}

/** The sign of a people, about `s` across, standing out of a face at z. */
export function motif(W, m, kind, x, y, z, s = .3) {
  const o = (a, b) => [x + a * s, y + b * s, z], r = .045 * s + .003, rod = (a, b, q = r) => W.rod(m, o(...a), o(...b), q, 5);
  switch (kind) {
    case 'hammer': rod([0, -.5], [0, .3]); W.box(m, .62 * s, .26 * s, .07 * s + .01, x, y + .16 * s, z); break;
    case 'pick': rod([0, -.5], [0, .42]); W.pipe(m, [o(-.5, .12), o(-.25, .34), o(0, .42), o(.25, .34), o(.5, .12)], r * 1.3, 5); break;
    case 'axe': rod([0, -.5], [0, .5]); for (const q of [-1, 1]) slab(W, m, [[0, .02], [q * .4, -.12], [q * .46, .2], [q * .4, .5], [0, .34]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'crown': slab(W, m, [[-.45, -.3], [-.5, .3], [-.24, .02], [0, .45], [.24, .02], [.5, .3], [.45, -.3]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'wolf': slab(W, m, [[-.36, .5], [-.14, .24], [.14, .24], [.36, .5], [.4, .06], [.16, -.3], [0, -.5], [-.16, -.3], [-.4, .06]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'spider': W.ball(m, .15 * s, ...o(0, -.08), [1, 1.25, .5], 9).ball(m, .09 * s, ...o(0, .17), [1, 1, .6], 8); for (const q of [-1, 1]) for (const [a, b, c, d] of [[.34, .42, .3, .62], [.44, .18, .56, .3], [.44, -.12, .56, -.32], [.32, -.3, .34, -.62]]) W.pipe(m, [o(0, .08), o(q * a, b), o(q * c, d)], r * .7, 4, 6); break;
    case 'wave': for (const q of [-.22, .06, .34]) W.pipe(m, [-.5, -.25, 0, .25, .5].map((a, i) => o(a, q - .1 + (i % 2) * .16)), r, 4); break;
    case 'cap': W.turn(m, [[.5, 0], [.44, .2], [.26, .36], [0, .42]].map(([a, b]) => [a * s, b * s]), x, y, z, 12, undefined, [1, 1, .3]); rod([0, -.5], [0, .02], r * 2); break;
    case 'moon': W.ring(m, .4 * s, .06 * s, x, y, z, [0, 0, .9], 16, PI * 1.35); W.ball(m, .07 * s, ...o(.12, .05), undefined, 7); break;
    case 'gem': W.put(new THREE.OctahedronGeometry(.42 * s), m, x, y, z, [0, 0, 0], [.75, 1, .4]); break;
    case 'gear': W.ring(m, .3 * s, .07 * s, x, y, z, [0, 0, 0], 18); for (let i = 0; i < 8; i++) { const a = i * PI / 4; W.box(m, .14 * s, .16 * s, .06 * s + .008, x + Math.cos(a) * .42 * s, y + Math.sin(a) * .42 * s - .08 * s, z, [0, 0, a]); } break;
    case 'tooth': for (const q of [-.34, 0, .34]) W.cone(m, .13 * s, .7 * s, x + q * s, y - .4 * s, z, 6, [PI, 0, 0]); break;
    case 'dragon': W.pipe(m, [o(-.4, -.5), o(.2, -.36), o(.24, -.06), o(-.2, .1), o(-.05, .4), o(.3, .42)], r * 1.8, 6); W.cone(m, .1 * s, .3 * s, x + .36 * s, y + .3 * s, z, 5, [0, 0, -1.5]); for (const q of [-1, 1]) W.pipe(m, [o(0, 0), o(q * .5, .3), o(q * .55, -.1)], r, 4); break;
    case 'cheese': slab(W, m, [[-.5, -.25], [.5, -.25], [.5, .1], [-.5, .36]].map(([a, b]) => [a * s, b * s]), .03, x, y, z - .015, undefined, .004); break;
    case 'root': for (const [a, b] of [[-.4, -.5], [-.14, -.55], [.16, -.5], [.42, -.42]]) W.pipe(m, [o(0, .5), o(a * .3, .1), o(a, b)], r, 5); break;
    case 'hand': W.box(m, .3 * s, .34 * s, .03, x, y - .4 * s, z); for (let i = 0; i < 4; i++) rod([-.12 + i * .08, -.1], [-.18 + i * .12, .4 - Math.abs(i - 1.5) * .06], r); rod([.12, -.24], [.34, .02]); break;
    case 'lamp': W.box(m, .3 * s, .4 * s, .05, x, y - .1 * s, z).cone(m, .24 * s, .2 * s, x, y + .3 * s, z, 4); break;
    case 'arrow': slab(W, m, [[-.5, -.12], [.06, -.12], [.06, -.36], [.5, 0], [.06, .36], [.06, .12], [-.5, .12]].map(([a, b]) => [a * s, b * s]).reverse(), .012, x, y, z - .006, undefined, 0); break;
    case 'star': slab(W, m, Array.from({ length: 10 }, (_, i) => { const a = PI / 2 - i * PI / 5, q = (i % 2 ? .2 : .5) * s; return [Math.cos(a) * q, Math.sin(a) * q]; }), .02, x, y, z - .01, undefined, 0); break;
    case 'rose': W.ring(m, .3 * s, .05 * s, x, y, z, [0, 0, 0], 16); for (let i = 0; i < 6; i++) { const a = i * PI / 3; W.ring(m, .15 * s, .035 * s, x + Math.cos(a) * .22 * s, y + Math.sin(a) * .22 * s, z, [0, 0, 0], 10); } break;
    case 'eye': W.pipe(m, [o(-.5, 0), o(-.2, .24), o(.2, .24), o(.5, 0)], r, 5).pipe(m, [o(-.5, 0), o(-.2, -.24), o(.2, -.24), o(.5, 0)], r, 5).ball(m, .13 * s, x, y, z, [1, 1, .5], 9); break;
    case 'skull': W.ball(m, .32 * s, ...o(0, .1), [1, 1, .7], 11).box(m, .3 * s, .24 * s, .16 * s, x, y - .36 * s, z + .04 * s); break;
    case 'key': W.ring(m, .17 * s, r, x, y + .3 * s, z, [0, 0, 0], 12); rod([0, .13], [0, -.5]); rod([0, -.46], [.2, -.46]); rod([0, -.3], [.16, -.3]); break;
    case 'sun': W.ball(m, .2 * s, x, y, z, [1, 1, .3], 12); for (let i = 0; i < 8; i++) { const a = i * PI / 4; rod([Math.cos(a) * .28, Math.sin(a) * .28], [Math.cos(a) * .5, Math.sin(a) * .5]); } break;
    case 'atom': for (const a of [0, 1.05, 2.1]) W.put(new THREE.TorusGeometry(.42 * s, r * .8, 5, 22), m, x, y, z, [0, 0, a], [1, .36, 1]); W.ball(m, .09 * s, x, y, z, undefined, 8); break;
    case 'planet': W.ball(m, .28 * s, x, y, z, [1, 1, .4], 12).put(new THREE.TorusGeometry(.48 * s, r, 5, 24), m, x, y, z, [0, 0, .4], [1, .26, 1]); break;
    case 'laurel': for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const a = -PI / 2 + q * (.35 + i * .42); W.ball(m, .09 * s, x + Math.cos(a) * .4 * s, y + Math.sin(a) * .4 * s, z, [.6, 1.4, .4], 6, [0, 0, a]); } break;
    default: W.ring(m, .35 * s, r, x, y, z, [0, 0, 0], 16);
  }
}

/** A lamp of the style's own light. where: 'wall' (at z=0, its foot at y), 'stand', 'hang' (from y down). Returns the light. */
export function lampAt(g, W, K, where, x, y, z, s = 1) {
  const L = K.S.light, ir = K.S.wealth === 'rich' ? K.trim : K.iron, out = where === 'wall' ? .16 * s : 0, light = (yy, power = 2) => [x, yy, z + out + (where === 'wall' ? .3 : .12), power, 5.5, K.ray];
  if (where === 'wall') W.box(ir, .07 * s, .24 * s, .035, x, y - .12 * s, z).rod(ir, [x, y, z], [x, y + .04 * s, z + out], .014 * s, 5);
  if (where === 'stand') { W.cyl(ir, .05 * s, .16 * s, .05 * s, x, 0, z, 8).rod(ir, [x, 0, z], [x, y, z], .022 * s, 6); }
  if (where === 'hang') W.rod(ir, [x, y, z], [x, y + .5 * s, z], .008, 4);
  const X = x, Y = y + .02 * s, Z = z + out;
  if (L === 'fire') { W.turn(ir, [[.02, 0], [.09, .03], [.12, .11], [.1, .1], [.07, .04]].map(([a, b]) => [a * s, b * s]), X, Y, Z, 10); g.userData.flames = [...(g.userData.flames || []), [X, Y + .06 * s, Z, .9 * s]]; return light(Y + .3); }
  if (L === 'oil') { W.cyl(ir, .07 * s, .075 * s, .03 * s, X, Y, Z, 8).cyl(K.glow, .05 * s, .055 * s, .13 * s, X, Y + .03 * s, Z, 8).cone(ir, .09 * s, .07 * s, X, Y + .16 * s, Z, 8); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .78; W.rod(ir, [X + Math.cos(a) * .065 * s, Y + .02, Z + Math.sin(a) * .065 * s], [X + Math.cos(a) * .065 * s, Y + .17 * s, Z + Math.sin(a) * .065 * s], .006, 4); } return light(Y + .15); }
  if (L === 'crystal') { W.cyl(ir, .06 * s, .03 * s, .05 * s, X, Y, Z, 6); for (const [a, h, q] of [[0, .3, 0], [2, .2, .35], [4, .17, -.35]]) W.crystal(K.glow, .05 * s, h * s, X + Math.sin(a) * .03, Y + .04, Z + Math.cos(a) * .02, () => .5, [q * .4, 0, q]); return light(Y + .2); }
  if (L === 'magic') { W.ring(ir, .1 * s, .008 * s, X, Y + .14 * s, Z, [0, 0, 0], 16, PI * 1.6).ball(K.glow, .055 * s, X, Y + .14 * s, Z, undefined, 10); for (const q of [-1, 1]) W.pipe(ir, [[X, Y, Z], [X + q * .09 * s, Y + .05 * s, Z], [X + q * .07 * s, Y + .2 * s, Z]], .007 * s, 4); return light(Y + .15); }
  if (L === 'fungus') { for (const [a, h, r] of [[-.05, .16, .1], [.06, .1, .07], [.01, .06, .05]]) W.cyl(K.bone, .016 * s, .022 * s, h * s, X + a * s, Y, Z, 6).turn(K.glow, [[r, 0], [r * .85, .04], [r * .45, .075], [0, .085]].map(([p, q]) => [p * s, q * s]), X + a * s, Y + h * s, Z, 10); return light(Y + .15); }
  if (L === 'lava') { W.turn(ir, [[.03, 0], [.1, .02], [.13, .12], [.11, .13], [.1, .1]].map(([a, b]) => [a * s, b * s]), X, Y, Z, 8).cyl(K.glow, .1 * s, .1 * s, .02, X, Y + .1 * s, Z, 8); return light(Y + .3, 2.8); }
  // electric: a caged lamp
  W.cyl(ir, .07 * s, .07 * s, .035 * s, X, Y + .13 * s, Z, 10).cyl(K.glow, .045 * s, .045 * s, .12 * s, X, Y + .01 * s, Z, 9); for (let i = 0; i < 5; i++) { const a = i * 1.257; W.rod(ir, [X + Math.cos(a) * .06 * s, Y, Z + Math.sin(a) * .06 * s], [X + Math.cos(a) * .06 * s, Y + .14 * s, Z + Math.sin(a) * .06 * s], .005, 4); } W.ring(ir, .06 * s, .006, X, Y + .02, Z, undefined, 12);
  return light(Y + .1);
}
/** Lays the flames a lamp asked for, once its parts are done. */
export function kindle(g) { for (const f of g.userData.flames || []) flame(g, ...f); delete g.userData.flames; return g; }
export const pick = (rnd, L) => L[Math.floor(rnd() * L.length) % L.length];
export { M, tex };
/** A flat piece of cloth or board between four corners, with a little thickness so both sides show. */
export function quad(W, m, a, b, c, d, t = .02) {
  const A = [a, b, c, d].map((p) => new THREE.Vector3(...p)), n = A[1].clone().sub(A[0]).cross(A[2].clone().sub(A[0])).normalize().multiplyScalar(t / 2), F = A.map((v) => v.clone().add(n)), B = A.map((v) => v.clone().sub(n)), pos = [];
  const q = (p, r, s, u) => { for (const v of [p, r, s, p, s, u]) pos.push(v.x, v.y, v.z); };
  q(...F); q(B[3], B[2], B[1], B[0]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q(F[j], F[i], B[i], B[j]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return W.put(g, m);
}
