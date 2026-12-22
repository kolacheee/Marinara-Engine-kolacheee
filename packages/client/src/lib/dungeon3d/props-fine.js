// @ts-nocheck
// The dungeon and cave props that carry a room: spikes of stone and ice, crystals, tombs, altars, broken pillars.
// Each one lays its parts through the forge, so it draws in a few calls. Same frame as props.js: origin on the floor
// at the middle of the footprint, front facing +z, returning { w, d, walk?, light?, chest?, hole? }.
import * as THREE from 'three';
import { build, M, flame } from '../hd2d/models.js';
import { forge, paint, lit } from './forge.js';

const PI = Math.PI;
// stone_smooth is a warm brown: these channel weights turn it into a cool grey (crypts) or a pale sandstone (temples)
export const grey = (k) => new THREE.Color(k, 1.4 * k, 1.85 * k);
const sand = (k) => new THREE.Color(1.5 * k, 1.62 * k, 1.5 * k);
const tone = new Map();
const stone = (f, k, name = 'stone_smooth') => { const key = f.name + k + name; if (!tone.has(key)) tone.set(key, new THREE.MeshStandardMaterial({ map: M(name).map, color: f(k), roughness: .92 })); return tone.get(key); };
/** The dressed stone that goes with a built set's walls: grey in the cold ones, sandstone in the warm. */
export const dressed = (look, k = .8) => { const c = new THREE.Color(look.wallTint); return stone(c.r > c.b * 1.25 ? sand : grey, k); };
const iron = () => paint(0x4a4a52, .55, .5), black = () => paint(0x24242a, .4, .55), rust = () => paint(0x7a4a2e, .35, .7), bone = () => paint(0xd8ccb0, 0, .8), wood = (k = 0xb08a64) => M('wood', { color: k, rough: .85 }), timber = () => M('beam', { color: 0xa88862, rough: .9 }), gold = () => paint(0xe0a830, .55, .38, { emissive: 0x3a2404 }), brass = () => paint(0xa87838, .55, .4);
const add = (g, name, ...a) => { const o = build(name, ...a); if (o) g.add(o); return o; };
const flat = new WeakMap();
/** A set's rock without the hard facets, for shapes that bring their own edges. */
/** Basalt light enough to show its facets in a dark cave. */
const basalt = (c) => { const m = c.look.basaltMat; if (!flat.has(c.look)) { const b = m.clone(); b.color.multiplyScalar(1.7); flat.set(c.look, b); } return flat.get(c.look); };
const soft = (m) => { if (!flat.has(m)) { const c = m.clone(); c.flatShading = false; flat.set(m, c); } return flat.get(m); };

function crystals(W, rnd, c, n, s, base) {
  const col = new THREE.Color(c), deep = paint(col.clone().multiplyScalar(.62).getHex(), .1, .22, { emissive: c, emissiveIntensity: .22, flatShading: true }), pale = paint(col.clone().lerp(new THREE.Color(0xffffff), .12).getHex(), .1, .18, { emissive: c, emissiveIntensity: .42, flatShading: true });
  // one tall crystal in the middle, the others leaning away from it, small ones round the foot
  for (let i = 0; i < n; i++) { const a = i * 2.4 + rnd(), d = i ? (.08 + .035 * i) * s : 0, h = (i ? .72 - i * .055 : .95) * s * (.85 + rnd() * .3), tilt = i ? .22 + i * .06 : .05; W.at(Math.cos(a) * d, -.03, Math.sin(a) * d, [0, -a, 0], () => W.crystal(i % 3 === 1 ? pale : deep, (.1 - i * .005) * s * .9, Math.max(.14, h), 0, 0, 0, rnd, [0, 0, -tilt])); }
  if (base) for (let i = 0; i < 5; i++) { const a = i * 1.26 + rnd(), q = .2 * s + rnd() * .05; W.rock(base, .1 + rnd() * .05, Math.cos(a) * q, .02, Math.sin(a) * q, rnd, 1.2, .7, 1, 8, 2); }
}
/** A broken-off block of dressed stone. */
const chunk = (W, m, w, h, d, x, z, rnd, y = 0) => W.box(m, w, h, d, x, y, z, [(rnd() - .5) * .35, rnd() * 6.28, (rnd() - .5) * .35], .02);

/** Fallen masonry in a stone given by the caller: squared blocks, wedges, chips and dust. */
export function rubbleOf(W, m, rnd, m2 = m) {
  for (const [x, z, w, h, d, y] of [[-.15, .1, .32, .18, .22, 0], [.19, -.1, .28, .17, .2, 0], [.05, .24, .22, .14, .17, 0], [-.02, -.03, .27, .15, .18, .15], [-.27, -.17, .19, .13, .15, 0]]) chunk(W, rnd() < .35 ? m2 : m, w, h, d, x, z, rnd, y);
  for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, q = .22 + rnd() * .17; W.rock(m2, .03 + rnd() * .045, Math.cos(a) * q, .02, Math.sin(a) * q, rnd, 1.2, .8, 1, 7, 1); }
}
/** The effigy tomb: stepped base, panelled chest, moulded lid and a knight at rest on it. */
export function sarcophagus(g) {
  const W = forge(g), st = stone(grey, .95), dk = stone(grey, .5), pale = stone(grey, 1.15);
  W.box(dk, .9, .07, 1.52, 0, 0, 0).box(st, .84, .06, 1.46, 0, .07, 0, 0, .025).box(st, .7, .4, 1.32, 0, .13, 0).box(st, .78, .05, 1.4, 0, .5, 0, 0, .02).box(pale, .84, .07, 1.46, 0, .55, 0, 0, .03);
  // arcades down the sides: a recess, two shafts and a pointed head to each bay
  for (const s of [-1, 1]) for (const z of [-.44, 0, .44]) { W.box(dk, .012, .28, .3, s * .351, .18, z, 0, .002); for (const q of [-.17, .17]) W.box(st, .035, .33, .04, s * .355, .15, z + q); W.beam(st, [s * .358, .39, z - .15], [s * .358, .475, z], .03); W.beam(st, [s * .358, .39, z + .15], [s * .358, .475, z], .03); }
  for (const s of [-1, 1]) { W.box(dk, .5, .26, .012, 0, .19, s * .661, 0, .002); W.box(st, .05, .22, .03, 0, .21, s * .665).box(st, .18, .05, .03, 0, .32, s * .665); }
  W.box(st, .34, .07, .2, 0, .62, -.52, 0, .03);
  W.loft(pale, [[0, .7, -.42, .06, .04], [0, .7, -.36, .17, .07], [0, .71, -.22, .185, .085], [0, .7, -.02, .145, .075], [0, .69, .14, .155, .07], [0, .685, .36, .13, .06], [0, .68, .5, .11, .05]], { seg: 12, sq: .8 });
  W.ball(pale, .085, 0, .745, -.5, [.9, .9, 1.15], 12).box(dk, .1, .012, .02, 0, .815, -.47, 0, .003);
  for (const s of [-1, 1]) { W.box(pale, .07, .13, .07, s * .055, .66, .54, [-.15, s * .12, 0], .02); W.rod(pale, [s * .18, .72, -.26], [s * .15, .75, -.08], .042, 7); W.rod(pale, [s * .15, .75, -.08], [s * .02, .8, -.14], .036, 7); }
  W.box(dk, .035, .02, .62, 0, .765, .18, 0, .006).box(dk, .16, .024, .035, 0, .768, -.08, 0, .006).ball(dk, .026, 0, .785, -.17);
  W.done(); return { w: .86, d: 1.5 };
}
/** A pillar of dressed grey stone: eight shafts round a core, moulded foot and head. */
export function crypt_column(g, rnd = Math.random, h = 2.25) {
  const W = forge(g), st = stone(grey, .9), dk = stone(grey, .6);
  W.box(dk, .52, .12, .52, 0, 0, 0, 0, .02).turn(st, [[.24, .12], [.25, .16], [.215, .2], [.22, .235], [.17, .26]], 0, 0, 0, 16).cyl(st, .13, .14, h - .5, 0, .25, 0, 12);
  for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .39; W.cyl(st, .046, .048, h - .5, Math.cos(a) * .142, .25, Math.sin(a) * .142, 7); }
  W.ring(dk, .19, .022, 0, h * .52, 0).turn(st, [[.17, h - .28], [.2, h - .25], [.19, h - .2], [.25, h - .13]], 0, 0, 0, 16).box(st, .5, .13, .5, 0, h - .13, 0, 0, .02);
  for (const s of [-1, 1]) for (const t of [-1, 1]) W.cone(st, .05, .12, s * .19, h - .245, t * .19, 5, [PI, 0, 0]);
  chunk(W, dk, .13, .08, .1, .27, .22, rnd); W.done(); return { w: .52, d: .52 };
}
function skullOfDragon(W) {
  const b = bone(), dk = paint(0x1c1410, 0, .95), old = paint(0xb8a684, 0, .85);
  W.at(0, 0, -.06, [0, .3, 0], () => {
    W.loft(b, [[0, .3, -.42, .05, .05], [0, .33, -.36, .19, .13], [0, .35, -.18, .25, .18], [0, .34, .02, .235, .17], [0, .29, .16, .165, .12], [0, .25, .34, .135, .085], [0, .23, .5, .125, .075], [0, .2, .6, .07, .05]], { seg: 14, sq: .85 });
    W.loft(old, [[0, .1, -.3, .2, .04], [0, .07, -.05, .19, .045], [0, .06, .25, .125, .04], [0, .07, .5, .07, .035]], { seg: 10 });
    for (const s of [-1, 1]) {
      W.ball(dk, .075, s * .195, .355, .06, [.6, .8, 1.15], 10).ball(dk, .024, s * .06, .285, .56, [1, .8, 1.3], 7);
      W.pipe(b, [[s * .1, .44, .2], [s * .2, .46, .1], [s * .245, .44, -.04]], .034, 6); // brow
      W.pipe(b, [[s * .24, .27, .12], [s * .27, .22, -.05], [s * .22, .2, -.26]], .032, 6); // cheek
      const horn = [[s * .15, .45, -.24], [s * .3, .57, -.4], [s * .4, .72, -.38], [s * .42, .85, -.26]]; for (let i = 0; i < 3; i++) W.rod(old, horn[i], horn[i + 1], [.066, .05, .032][i], 8, [.05, .032, .006][i]);
      W.rod(old, [s * .22, .42, -.3], [s * .36, .44, -.48], .036, 6, .005);
      for (let i = 0; i < 6; i++) { const z = .56 - i * .075, x = .062 + i * .015; W.cone(b, .019, i === 1 ? .15 : .1, s * x, i === 1 ? .055 : .095, z, 5, [PI, 0, 0]); if (i < 5) W.cone(b, .016, .07, s * (x - .008), .08, z - .04, 5); }
    }
    for (let i = 0; i < 4; i++) W.cone(old, .03, .09, 0, .47 - i * .012 - (i > 2 ? .05 : 0), -.26 + i * .11, 5, [-.5, 0, 0]);
  });
}
/** A ragged rim of set stones round the way down, so the dark hole has an edge and not a drawn line. */
export function kerb(g, m, rnd, open = true) {
  const W = forge(g);
  for (const [x, z, a] of [[0, -.46, 0], [-.46, 0, PI / 2], [.46, 0, PI / 2], ...(open ? [] : [[0, .46, 0]])]) for (let i = 0; i < 4; i++) { const t = -.36 + i * .24, h = .05 + rnd() * .035; W.box(m, .22 + rnd() * .02, h + .04, .13, a ? x : t, -.04, a ? t : z, [0, a + (rnd() - .5) * .08, 0], .018); }
  for (const s of [-1, 1]) { W.box(m, .13, .46, .13, s * .44, 0, -.44, 0, .02).box(m, .17, .06, .17, s * .44, .46, -.44, 0, .02).box(m, .12, .3, .12, s * .45, 0, .42, 0, .02).box(m, .16, .05, .16, s * .45, .3, .42, 0, .02); W.pipe(iron(), [[s * .44, .4, -.4], [s * .445, .27, -.05], [s * .45, .26, .38]], .017, 5); }
  W.done(false);
}

/** Way-out props stay in props.js; a slot left out here keeps the builder it has there. */
export const FINE_PROPS = {
  cave_rock: {
    0: (g, r, c) => { const W = forge(g), m = soft(c.look.rockMat); W.spike(m, .27, 1.35 + r() * .45, 0, -.02, r, 11).spike(m, .13, .55 + r() * .2, .2, .12, r).spike(m, .1, .34, -.2, .13, r).spike(m, .07, .2, .02, .25, r); W.done(); return { w: .55, d: .5 }; },
    1: (g, r, c) => { const W = forge(g), m = soft(c.look.rockMat); for (const [x, z, h] of [[-.14, -.1, .72], [.15, -.03, .5], [-.05, .17, .38], [.22, .2, .24], [-.27, .13, .27], [.05, -.24, .3]]) W.spike(m, .08 + h * .1, h * (.85 + r() * .3), x, z, r); W.done(); return { w: .6, d: .6 }; },
    2: (g, r, c) => { const W = forge(g), m = c.look.rockMat; W.rock(m, .4, 0, .22, -.02, r, 1, .85, .88, 14, 4).rock(m, .17, .29, .08, .2, r, 1.1, .8, 1, 9).rock(m, .11, -.27, .05, .24, r, 1, .8, 1.1, 8, 2).rock(m, .06, .12, .03, .33, r, 1, .8, 1, 7, 1); W.done(); return { w: .78, d: .72 }; },
    3: (g, r, c) => { const W = forge(g), m = c.look.rockMat; for (const [x, z, q, y] of [[-.15, .02, .19, .1], [.17, -.1, .17, .08], [.06, .2, .14, .07], [.02, -.04, .13, .22], [-.29, .2, .09, .04], [.31, .12, .09, .04]]) W.rock(m, q, x, y, z, r, 1.15, .75, .95, 10); for (let i = 0; i < 10; i++) { const a = r() * 6.28, q = .26 + r() * .14; W.rock(m, .025 + r() * .03, Math.cos(a) * q, .015, Math.sin(a) * q, r, 1.2, .7, 1, 6, 1); } W.done(); return { w: .75, d: .7, walk: true }; },
    4: (g, r) => { // glowing caps on pale stalks, pleated underneath, small ones crowding the big
      const W = forge(g), stalk = paint(0xc8c4a8, 0, .8, { emissive: 0x3aa890, emissiveIntensity: .15 }), cap = paint(0x2a9c88, 0, .5, { emissive: 0x20b898, emissiveIntensity: .55 }), gill = lit(0x7af0d0, 1.1), dot = paint(0xc8fff0, 0, .5, { emissive: 0x80ffe0, emissiveIntensity: .7 });
      for (const [x, z, h, s] of [[-.08, -.08, .3, .15], [.15, .02, .21, .115], [-.19, .11, .14, .085], [.05, .17, .11, .07], [.25, .17, .07, .05], [-.05, .26, .055, .042], [.03, -.23, .13, .07]]) W.at(x, 0, z, [(r() - .5) * .24, r() * 6, (r() - .5) * .24], () => {
        W.turn(stalk, [[s * .32, 0], [s * .18, h * .3], [s * .16, h * .8], [s * .24, h]], 0, 0, 0, 7).turn(cap, [[s, h - s * .08], [s * .97, h + s * .12], [s * .72, h + s * .46], [s * .32, h + s * .66], [0, h + s * .72]], 0, 0, 0, 14).turn(gill, [[s * .2, h + .004], [s * .96, h - s * .07]], 0, 0, 0, 14, [PI, 0, 0], [1, -1, 1]);
        if (s > .06) for (let i = 0; i < 5; i++) { const a = i * 1.26 + r(), q = s * (.45 + (i % 2) * .22); W.ball(dot, s * .085, Math.cos(a) * q, h + s * (.62 - (i % 2) * .16), Math.sin(a) * q, [1, .5, 1], 6); } });
      W.done(); return { w: .5, d: .5, walk: true, light: [0, .3, 0, 1.4, 3, 0x5fe8c0] }; },
    6: (g, r) => { // a windlass over a shaft: two braced posts, a wound drum with its crank, the bucket on its rope
      const W = forge(g), t = timber(), w = wood(), ir = iron(), rope = paint(0xb89a68, 0, .95);
      for (const s of [-1, 1]) { W.box(t, .5 * .2, 1.42, .1, s * .33, 0, 0).box(t, .1, .08, .48, s * .33, 0, 0); for (const q of [-1, 1]) W.beam(w, [s * .33, .08, q * .2], [s * .33, .62, q * .03], .055); W.box(ir, .115, .05, .115, s * .33, 1.12, 0); }
      W.box(t, .86, .09, .12, 0, 1.42, 0); for (const s of [-1, 1]) W.beam(w, [s * .3, 1.24, 0], [s * .14, 1.43, 0], .05);
      W.cyl(w, .075, .075, .54, 0, .9, 0, 10, [0, 0, PI / 2]); for (let i = 0; i < 7; i++) W.ring(rope, .085, .014, -.12 + i * .04, 1.17, 0, [0, PI / 2, 0], 12, 2 * PI, 5);
      W.rod(ir, [.36, 1.17, 0], [.46, 1.17, 0], .016).rod(ir, [.46, 1.17, 0], [.46, 1, .1], .016).rod(w, [.45, 1, .1], [.57, 1, .1], .022).rod(rope, [0, 1.09, .06], [0, .7, .06], .011, 5);
      W.done(); const b = build('bucket'); if (b) { b.position.set(0, .38, .06); g.add(b); } return { w: .75, d: .45 }; },
  },
  cave_ice: {
    0: (g, r, c) => { const W = forge(g), m = c.look.iceMat; W.spike(m, .24, 1.5 + r() * .4, 0, 0, r, 9).spike(m, .13, .75, .19, .06, r, 7).spike(m, .1, .5, -.17, .1, r, 7).spike(m, .07, .3, .05, .22, r, 6); W.rock(c.look.snowMat, .27, 0, .01, .03, r, 1.2, .28, 1, 6); W.done(); return { w: .55, d: .5 }; },
    1: (g, r, c) => { const W = forge(g), m = c.look.iceMat; for (let i = 0; i < 9; i++) { const a = i * 2.4, q = i ? .1 + i * .026 : 0; W.at(Math.cos(a) * q, -.03, Math.sin(a) * q, [0, -a, 0], () => W.crystal(m, .045 + r() * .03, .5 - i * .035 + r() * .1, 0, 0, 0, r, [0, 0, -.12 - i * .05], 5)); } W.done(); return { w: .6, d: .6, walk: true }; },
    2: (g, r, c) => { const W = forge(g); W.rock(c.look.rockMat, .33, 0, .2, 0, r, 1.05, .8, .95, 12, 3).rock(c.look.snowMat, .29, -.02, .4, -.03, r, 1.05, .32, .95, 5); W.rock(c.look.iceGlass, .4, 0, .19, .02, r, 1, .72, .95, 9, 2); for (const [x, z, h] of [[.3, .2, .24], [.36, .08, .15], [-.3, .24, .18]]) W.crystal(c.look.iceMat, .05, h, x, -.01, z, r, [.1, 0, -.15], 5); W.done(); return { w: .8, d: .75 }; },
    3: (g, r, c) => { const W = forge(g), m = soft(c.look.snowMat); const drift = (x, z, w, d, h, a) => W.at(x, 0, z, [0, a, 0], () => W.loft(m, [[-w * .9, 0, -d, .02, .01], [-w * .2, 0, -d * .72, w * .55, h * .5], [0, 0, -d * .3, w * .92, h * .85], [w * .1, 0, d * .15, w, h], [w * .05, 0, d * .6, w * .74, h * .6], [0, 0, d, .06, .01]], { seg: 16 })); drift(0, -.05, .42, .36, .2, .3); drift(-.12, .18, .28, .2, .1, -.5); drift(.24, .16, .2, .18, .11, .9); W.done(false); return { w: .9, d: .8, walk: true }; },
    4: (g, r, c) => { add(g, 'chest'); const W = forge(g); // the chest shut in a hewn block of ice, snow lying on it, shards at the corners
      W.box(c.look.iceGlass, .88, .62, .64, 0, 0, 0, [0, .03, 0], .09); W.rock(c.look.snowMat, .3, -.1, .62, -.05, r, 1.25, .2, .8, 5).rock(c.look.snowMat, .12, .3, .61, .1, r, 1.2, .3, 1, 5, 2);
      for (const [x, z, h, t] of [[-.42, .28, .3, .25], [-.33, .36, .18, .3], [.43, .26, .24, -.25], [.44, -.2, .34, -.2], [.34, .36, .13, -.2]]) W.crystal(c.look.iceMat, .05, h, x, -.02, z, r, [.2, 0, t], 5); W.done(); return { w: .85, d: .6, chest: true }; },
    6: (g, r) => { const W = forge(g); crystals(W, r, 0x7cc4ff, 8, 1.15); W.done(); return { w: .5, d: .5, light: [0, .6, 0, 1.6, 3.5, 0x9fd8ff] }; },
    7: (g, r, c) => { const b = build('bones', Math.floor(r() * 9)); if (b) { b.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiply(new THREE.Color(0xc8e0ff)); } }); b.position.y = .06; g.add(b); } const W = forge(g); W.box(c.look.iceGlass, .84, .36, .8, 0, 0, 0, [0, .1, 0], .13).rock(c.look.snowMat, .15, .27, .35, -.26, r, 1.3, .16, .8, 9, 2); for (const [x, z, h] of [[-.4, .32, .26], [.4, .3, .18], [.38, -.33, .3]]) W.crystal(c.look.iceMat, .05, h, x, -.02, z, r, [0, 0, -x * .5], 5); W.done(); return { w: .8, d: .8 }; },
  },
  cave_crystal: {
    0: (g, r, c) => { const W = forge(g); crystals(W, r, 0xa860ff, 9, 1.25, c.look.rockMat); W.done(); return { w: .6, d: .6, light: [0, .7, 0, 2.2, 4, 0xb070ff] }; },
    1: (g, r, c) => { const W = forge(g); crystals(W, r, 0x30d8c0, 9, 1.2, c.look.rockMat); W.done(); return { w: .6, d: .6, light: [0, .7, 0, 2.2, 4, 0x40e8d0] }; },
    2: (g, r) => { const W = forge(g), A = paint(0x7a48c0, .1, .25, { emissive: 0xa860ff, emissiveIntensity: .4, flatShading: true }), C = paint(0x28a090, .1, .25, { emissive: 0x30d8c0, emissiveIntensity: .4, flatShading: true }); for (let i = 0; i < 12; i++) { const a = i * 2.4, q = .06 + i * .027; W.at(Math.cos(a) * q, .025, Math.sin(a) * q, [0, r() * 6, 0], () => W.crystal(i % 2 ? A : C, .028 + r() * .02, .12 + r() * .12, 0, 0, 0, r, [1.25 + r() * .3, 0, 0])); } W.done(); return { w: .7, d: .7, walk: true, light: [0, .2, 0, .8, 2.2, 0x9080ff] }; },
    3: (g, r, c) => { // a geode split open: a thick rind of rock, a pale band, and the hollow full of points
      const W = forge(g), rind = c.look.rockMat, band = paint(0xc8b8e0, 0, .5), hol = paint(0x3a1c5a, .1, .4, { emissive: 0x7030b0, emissiveIntensity: .25, side: THREE.DoubleSide });
      W.at(0, .3, -.02, [.85, 0, 0], () => { const n = 16, P = (a, q) => [Math.cos(a) * q, Math.sin(a) * q]; W.turn(rind, [[0, -.36], [.18, -.33], [.31, -.22], [.375, -.06], [.36, .02], [.31, .03]], 0, 0, 0, n).turn(band, [[.315, .03], [.27, .015], [.24, -.03]], 0, 0, 0, n).turn(hol, [[.245, -.025], [.2, -.14], [.1, -.21], [0, -.23]], 0, 0, 0, n);
        const deep = paint(0x8a3cc8, .1, .2, { emissive: 0xb050f0, emissiveIntensity: .35, flatShading: true }), pale = paint(0xd8a0f8, .1, .2, { emissive: 0xc870ff, emissiveIntensity: .4, flatShading: true });
        for (let i = 0; i < 22; i++) { const a = i * 2.4, q = Math.sqrt(i / 22) * .24, y = -.23 + q * q * 3.2, [x, z] = P(a, q); W.at(x, y, z, [0, -a, 0], () => W.crystal(i % 3 ? deep : pale, .035 + r() * .015, .14 + r() * .1 - q * .15, 0, 0, 0, r, [0, 0, q * 3.4])); } });
      W.rock(rind, .13, -.3, .05, .2, r, 1.2, .7, 1, 8, 2).rock(rind, .1, .32, .04, .16, r, 1, .8, 1, 8, 2).rock(rind, .2, .1, .06, -.24, r, 1.3, .8, 1, 8, 2); W.done(); return { w: .75, d: .75, light: [0, .55, .25, 1.6, 3, 0xd070ff] }; },
    4: (g, r, c) => { // a boulder with moss grown over its shoulders and hanging down the sides
      const W = forge(g), m = c.look.rockMat, moss = paint(0x4a6e34, 0, 1, { flatShading: true }), light = paint(0x789a48, 0, 1, { flatShading: true }); W.rock(m, .39, 0, .22, 0, r, 1.02, .82, .92, 13, 4).rock(m, .15, .31, .07, .2, r, 1.1, .8, 1, 8, 2);
      W.rock(moss, .27, -.05, .41, -.06, r, 1.05, .34, .9, 12, 3).rock(moss, .16, -.24, .3, .12, r, 1, .9, .9, 6, 2).rock(moss, .13, .2, .32, .16, r, 1, .8, .9, 6, 2).rock(moss, .11, .32, .13, .2, r, 1.1, .5, 1, 6, 2);
      for (let i = 0; i < 16; i++) { const a = r() * 6.28, q = r() * .25; W.at(-.03 + Math.cos(a) * q, .47 - q * q * 1.6, -.04 + Math.sin(a) * q, [0, a, 0], () => W.cone(light, .014, .07 + r() * .05, 0, 0, 0, 4, [0, 0, -q * 1.6])); }
      for (const [x, z] of [[-.3, .2], [.05, .36]]) for (let i = 0; i < 6; i++) { const a = i * 1.05; W.pipe(light, [[x, .01, z], [x + Math.cos(a) * .06, .11, z + Math.sin(a) * .06], [x + Math.cos(a) * .13, .07, z + Math.sin(a) * .13]], .011, 4, 4); } W.done(); return { w: .78, d: .72 }; },
    6: (g) => { const W = forge(g), t = timber(), ir = black(), glow = lit(0xffb050, 1.6); W.box(t, .1, 1.45, .1, -.04, 0, 0).beam(t, [-.12, 1.36, 0], [.38, 1.36, 0], .075).beam(t, [-.02, 1.08, 0], [.2, 1.34, 0], .05).box(ir, .12, .05, .12, -.04, 1.2, 0).rock(paint(0x55505c, 0, .95, { flatShading: true }), .13, -.09, .04, .07, () => .4, 1.1, .8, 1, 7, 2).rock(paint(0x55505c, 0, .95, { flatShading: true }), .11, .06, .04, .03, () => .7, 1.1, .8, 1, 7, 2);
      W.ring(ir, .03, .008, .3, 1.295, 0, [0, 0, 0], 8).turn(ir, [[.012, 1.26], [.05, 1.24], [.095, 1.19], [.1, 1.175], [0, 1.175]], .3, 0, 0, 6).box(ir, .17, .025, .17, .3, .95, 0).box(glow, .105, .195, .105, .3, .975, 0); for (const s of [-1, 1]) for (const q of [-1, 1]) W.rod(ir, [.3 + s * .07, .97, q * .07], [.3 + s * .07, 1.18, q * .07], .01, 5); W.done(); return { w: .3, d: .3, light: [.3, 1.1, 0, 2.6, 5, 0xffb860] }; },
    7: (g, r) => { // a mine cart on its bit of track: flared iron tub, rim, rivets, flanged wheels, a load of ore
      const W = forge(g), ir = iron(), dk = black(), ru = rust(), w = wood(0x9a7450);
      for (const s of [-1, 1]) W.box(ir, .035, .045, 1.04, s * .2, .035, 0, 0, .006).box(ir, .06, .015, 1.04, s * .2, .03, 0, 0, .004); for (let i = 0; i < 5; i++) W.box(w, .64, .05, .1, 0, -.012, -.42 + i * .21, [0, (r() - .5) * .08, 0]);
      W.loft(ru, [[0, .2, 0, .17, .25], [0, .22, 0, .2, .28], [0, .52, 0, .27, .35], [0, .52, 0, .245, .325], [0, .36, 0, .22, .3]], { up: true, seg: 16, sq: .42 }).box(dk, .36, .07, .56, 0, .14, 0);
      W.loft(ir, [[0, .5, 0, .275, .355], [0, .5, 0, .295, .375], [0, .55, 0, .295, .375], [0, .55, 0, .262, .342], [0, .5, 0, .262, .342]], { up: true, seg: 16, sq: .42 });
      for (const q of [-.2, .2]) { W.rod(ir, [-.24, .115, q], [.24, .115, q], .02); for (const s of [-1, 1]) { W.cyl(ir, .085, .085, .035, s * .2, .098, q, 14, [0, 0, PI / 2]).cyl(dk, .1, .1, .015, s * .178, .108, q, 14, [0, 0, PI / 2]).cyl(ru, .03, .03, .05, s * .212, .09, q, 8, [0, 0, PI / 2]); W.beam(dk, [s * .19, .2, q], [s * .285, .5, q * 1.25], .03, .02); } }
      for (const q of [-1, 1]) W.box(ir, .1, .05, .06, 0, .16, q * .31).ring(ir, .035, .01, 0, .17, q * .35, [PI / 2, 0, 0], 10);
      const rk = paint(0x4a4452, 0, .95, { flatShading: true }), A = paint(0x7a48c0, .1, .25, { emissive: 0xa860ff, emissiveIntensity: .4, flatShading: true }); W.box(rk, .4, .1, .54, 0, .38, 0, 0, .04); for (let i = 0; i < 9; i++) { const x = ((i % 3) - 1) * .13, z = (Math.floor(i / 3) - 1) * .19; W.rock(rk, .1 + r() * .03, x, .49 + r() * .03, z, r, 1, .8, 1, 8, 2); } for (let i = 0; i < 6; i++) W.at((r() - .5) * .28, .5, (r() - .5) * .42, [0, r() * 6, 0], () => W.crystal(A, .04, .17, 0, 0, 0, r, [(r() - .5) * 1.4, 0, (r() - .5) * 1.4]));
      W.done(); return { w: .6, d: 1 }; },
  },
  cave_lava: {
    0: (g, r, c) => { // columns of cooled basalt packed like honeycomb, broken off at different heights
      const W = forge(g), m = basalt(c), top = paint(0x5a5258, 0, .9, { flatShading: true }), ember = lit(0xff5a18, 1.1); const R = .105; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const x = R * 1.76 * (i + j / 2), z = R * 1.53 * j, q = Math.hypot(x, z); if (q > .33) continue; const h = Math.max(.16, 1.8 - q * 1.9 - r() * .6 - (z > .1 ? .55 : 0)); W.cyl(m, R * .98, R, h, x, 0, z, 6, [0, 0, 0]).cyl(top, R * .9, R * .98, .02, x, h, z, 6); if (q > .2 && z > 0) W.box(ember, .012, .07 + r() * .1, .012, x * .7, 0, z * .7 + .1); }
      W.rock(m, .1, .3, .04, .28, r, 1.2, .8, 1, 8, 2).rock(m, .07, -.31, .03, .25, r, 1, .8, 1.2, 8, 2); W.done(); return { w: .62, d: .6 }; },
    1: (g, r, c) => { // a vent: a cone of spat lava, its throat alight, runnels of melt down the flank
      const W = forge(g), m = soft(basalt(c)), glow = lit(0xff5410, 1.7), hot = lit(0xffc050, 1.9); W.turn(m, [[.46, 0], [.4, .05], [.33, .12], [.27, .24], [.235, .33], [.2, .36], [.165, .32], [.15, .22]], 0, 0, 0, 13);
      for (let i = 0; i < 9; i++) { const a = i * .7 + r() * .3; W.rock(basalt(c), .085 + r() * .04, Math.cos(a) * .22, .32, Math.sin(a) * .22, r, 1.1, .85, .9, 8, 2); const b = i * .7 + .4; W.rock(basalt(c), .09 + r() * .05, Math.cos(b) * .4, .03, Math.sin(b) * .4, r, 1.2, .7, 1, 8, 2); }
      W.cyl(glow, .165, .15, .05, 0, .24, 0, 13).cyl(hot, .09, .09, .01, 0, .288, 0, 10); for (const a of [.9, 2.3, 4.4]) W.pipe(glow, [[Math.cos(a) * .19, .37, Math.sin(a) * .19], [Math.cos(a + .1) * .285, .25, Math.sin(a + .1) * .285], [Math.cos(a - .05) * .35, .12, Math.sin(a - .05) * .35], [Math.cos(a + .1) * .45, .025, Math.sin(a + .1) * .45]], .02, 5);
      W.done(); for (let i = 0; i < 5; i++) { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: puff(), color: 0x6a625c, transparent: true, opacity: .35 - i * .05, depthWrite: false })); const h = new THREE.Group(); h.position.set((r() - .5) * .1, .45 + i * .3, (r() - .5) * .1); p.scale.setScalar(.34 + i * .07); h.add(p); h.material = p.material; h.userData.smoke = i; g.add(h); }
      return { w: .85, d: .85, light: [0, .55, 0, 1.8, 3.2, 0xff6a20] }; },
    2: (g, r) => { const W = forge(g), m = paint(0x2e2638, .35, .14, { flatShading: true, emissive: 0x241018, emissiveIntensity: .5 }), e = paint(0x5a4a72, .4, .1, { flatShading: true, emissive: 0x2a1828, emissiveIntensity: .5 }); for (let i = 0; i < 10; i++) { const a = i * 2.4, q = i ? .1 + i * .028 : 0; W.at(Math.cos(a) * q, -.02, Math.sin(a) * q, [0, -a, 0], () => W.crystal(i % 3 ? m : e, .06 + r() * .04, .52 - i * .036 + r() * .1, 0, 0, 0, r, [0, 0, -.2 - i * .05], 4)); } W.done(); return { w: .6, d: .6, walk: true }; },
    3: (g, r, c) => { // a crusted lump of lava, still molten in its cracks
      const W = forge(g), m = basalt(c); W.ball(lit(0xff5010, 1.3), .3, 0, .2, 0, [1.05, .8, 1], 12); const n = 15; for (let i = 0; i < n; i++) { const u = 1 - (i + .5) / n * 1.45, q = Math.sqrt(Math.max(0, 1 - u * u)), a = i * 2.4; W.rock(m, .125 + r() * .025, Math.cos(a) * q * .275, .2 + u * .22, Math.sin(a) * q * .265, r, 1.1, .95, 1.1, 9, 2); } W.rock(m, .09, .36, .03, .22, r, 1.2, .7, 1, 8, 2).rock(m, .07, -.34, .03, .26, r, 1.2, .7, 1, 8, 2); W.done(); return { w: .78, d: .74 }; },
    4: (g, r, c) => { const ch = build('chest'); if (ch) { ch.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiplyScalar(.5); } }); g.add(ch); } const W = forge(g); for (const [x, z] of [[-.4, .28], [.38, .3], [.44, -.1], [-.42, -.2]]) W.rock(basalt(c), .07 + r() * .03, x, .02, z, r, 1.3, .6, 1, 8, 2); W.done(); return { w: .8, d: .55, chest: true }; },
    7: (g) => { const W = forge(g); skullOfDragon(W); W.done(); return { w: 1, d: 1.1 }; },
  },
  dungeon_crypt: {
    0: (g) => { sarcophagus(g); return { w: .9, d: 1.6 }; },
    2: (g) => { const W = forge(g), ir = black(); W.turn(ir, [[.02, .16], [.035, .2], [.022, .26], [.022, .7], [.04, .74], [.022, .78], [.022, 1.24], [.05, 1.28]], 0, 0, 0, 8); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, X = Math.cos(a), Z = Math.sin(a); W.pipe(ir, [[0, .2, 0], [X * .09, .17, Z * .09], [X * .13, .05, Z * .13], [X * .19, .015, Z * .19]], .016, 5); } W.turn(ir, [[0, 1.27], [.07, 1.3], [.1, 1.36], [.09, 1.36], [.05, 1.31]], 0, 0, 0, 10); for (let i = 0; i < 6; i++) { const a = i * 1.047; W.rod(ir, [Math.cos(a) * .095, 1.34, Math.sin(a) * .095], [Math.cos(a) * .125, 1.47, Math.sin(a) * .125], .008, 4, .003); } W.ring(ir, .112, .008, 0, 1.42, 0, undefined, 14).cyl(lit(0xff7a20, 1.2), .07, .06, .03, 0, 1.35, 0, 8); W.done(); flame(g, 0, 1.38, 0, .9); return { w: .34, d: .34 }; },
    4: (g, r) => { // a floor slab bored with holes, square spikes standing out of it, some bent, some rusty
      const W = forge(g), st = stone(grey, .5), hole = paint(0x08080a, 0, 1), sp = paint(0x9a9aa4, .55, .32, { flatShading: true }), ru = paint(0x8a5a40, .35, .6, { flatShading: true }); W.box(st, .84, .045, .84, 0, 0, 0, 0, .02); for (const s of [-1, 1]) W.box(black(), .84, .02, .05, 0, .035, s * .39).box(black(), .05, .02, .84, s * .39, .035, 0);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = -.27 + i * .18, z = -.27 + j * .18, h = .24 + r() * .06; W.box(hole, .085, .006, .085, x, .043, z, 0, .001).put(new THREE.ConeGeometry(.034, h, 4), r() < .3 ? ru : sp, x, .04 + h / 2, z, [(r() - .5) * .14, PI / 4, (r() - .5) * .14]); } W.done(); return { w: .8, d: .8, walk: true }; },
    7: (g, r) => crypt_column(g, r),
  },
  dungeon_sewer: {
    0: (g) => { const W = forge(g), ir = paint(0x5a5a54, .5, .5), st = stone(grey, .55); W.box(paint(0x050604, 0, 1), .74, .004, .74, 0, .002, 0, 0, .001); for (const s of [-1, 1]) W.box(st, .9, .035, .09, 0, 0, s * .41, 0, .012).box(st, .09, .035, .74, s * .41, 0, 0, 0, .012).box(ir, .74, .03, .035, 0, .005, s * .35).box(ir, .035, .03, .74, s * .35, .005, 0); for (let i = 0; i < 6; i++) W.box(ir, .036, .032, .7, -.26 + i * .104, .008, 0, 0, .008); for (const z of [-.12, .12]) W.box(ir, .7, .02, .03, 0, .006, z); W.box(paint(0x4a6a2a, 0, .3), .12, .012, .09, .27, .034, .3, [0, .4, 0], .005); W.done(); return { w: .8, d: .8, walk: true }; },
    1: (g, r, c) => { // the outfall: a brick face with a ring of cut stone, an iron pipe with bars, and what runs out of it
      const W = forge(g), br = c.look.wallMat, st = stone(grey, .75), p = rust(), sl = paint(0x5a6e2a, 0, .15, { emissive: 0x202c08, emissiveIntensity: .6 }); W.box(br, .92, .74, .26, 0, 0, -.33, 0, .02).box(st, .98, .08, .32, 0, .74, -.33, 0, .02).box(st, .98, .07, .34, 0, 0, -.32, 0, .02);
      for (let i = 0; i < 11; i++) { const a = i / 11 * 2 * PI; W.at(Math.cos(a) * .265, .42 + Math.sin(a) * .265, -.19, [0, 0, a], () => W.box(st, .11, .135, .07, 0, -.067, 0, 0, .012)); }
      W.cyl(p, .205, .205, .34, 0, .25, -.06, 16, [PI / 2, 0, 0], true).ring(p, .205, .026, 0, .42, .11, [0, 0, 0], 18).ring(p, .205, .02, 0, .42, -.02, [0, 0, 0], 18).cyl(paint(0x060705, 0, 1), .19, .19, .01, 0, .415, .02, 16, [PI / 2, 0, 0]); for (const x of [-.1, 0, .1]) W.rod(iron(), [x, .42 - Math.sqrt(.036 - x * x), .095], [x, .42 + Math.sqrt(.036 - x * x), .095], .012, 5);
      const n = 6; for (const [x, w] of [[-.03, .1], [.05, .075]]) W.pipe(sl, [[x, .27, .02], [x, .262, .12], [x, .21, .185], [x, .1, .205], [x * 1.1, .01, .22]], w * .62, 7); W.cyl(sl, .27, .29, .014, .01, 0, .24, 14).cyl(sl, .13, .14, .012, -.2, 0, .3, 10); W.done(); return { w: .92, d: .56 }; },
    2: (g, r) => { const W = forge(g), w = M('board', { color: 0xa89478 }); rubbleOf(W, stone(grey, .7, 'stone_block'), r, stone(grey, .55)); for (const [x, y, z, a, t] of [[-.08, .2, .14, .5, .3], [.14, .1, .2, -.9, -.12], [.02, .3, -.12, 1.3, .2]]) W.box(w, .6, .035, .11, x, y, z, [0, a, t]); const gl = paint(0x4a8a58, .1, .15, { emissive: 0x0c2410, emissiveIntensity: 1 }); W.at(.3, .05, .3, [PI / 2, 0, .8], () => W.turn(gl, [[0, 0], [.045, 0], [.048, .1], [.018, .14], [.018, .19], [.024, .2]], 0, 0, 0, 9)); W.done(); return { w: .75, d: .75, walk: true }; },
    3: (g, r) => { add(g, 'straw', 3); add(g, 'bones', Math.floor(r() * 9)); const W = forge(g), fur = [paint(0x6a5a52, 0, 1), paint(0x4c4448, 0, 1)], pink = paint(0xc08a80, 0, .7), eye = paint(0x100808, 0, .2);
      for (const [i, x, z, a] of [[0, -.24, .22, .6], [1, .22, -.1, 2.6], [0, .26, .26, -1.2]]) W.at(x, .02, z, [0, a, 0], () => { W.loft(fur[i], [[0, .05, -.13, .012, .012], [0, .062, -.09, .05, .05], [0, .068, -.02, .056, .058], [0, .06, .05, .042, .044], [0, .055, .09, .03, .032], [0, .045, .14, .008, .01]], { seg: 9 }); W.pipe(pink, [[0, .045, -.12], [.03, .02, -.19], [-.02, .012, -.26], [.02, .012, -.33]], .008, 4); for (const s of [-1, 1]) W.ball(pink, .017, s * .024, .092, .075, [1, 1, .4], 6).ball(eye, .006, s * .021, .062, .115, undefined, 5).box(pink, .012, .015, .03, s * .035, 0, .05).box(pink, .014, .015, .035, s * .045, 0, -.05); }); W.done(); return { w: .75, d: .75, walk: true }; },
    6: (g) => { // a riser with flanges, its hand wheel and a gauge, weeping at the joint
      const W = forge(g), ir = rust(), st = paint(0x7a7a72, .5, .5), red = paint(0xb8382a, .3, .45); W.cyl(ir, .085, .085, 1.24, 0, 0, -.26, 14); for (const y of [.02, .5, 1.18]) { W.cyl(st, .135, .135, .045, 0, y, -.26, 14).cyl(st, .135, .135, .03, 0, y + .055, -.26, 14); for (let i = 0; i < 6; i++) W.cyl(black(), .014, .014, .1, Math.cos(i * 1.047) * .112, y - .008, -.26 + Math.sin(i * 1.047) * .112, 6); }
      W.ball(ir, .14, 0, .86, -.26, [1, 1, 1], 12).cyl(ir, .065, .075, .13, 0, .795, -.12, 10, [PI / 2, 0, 0]).rod(st, [0, .86, -.08], [0, .86, .03], .018, 8).ring(red, .18, .02, 0, .86, .01, [0, 0, 0], 22).ball(red, .035, 0, .86, .02, undefined, 8); for (let i = 0; i < 5; i++) { const a = i * 1.257 + .3; W.rod(red, [0, .86, .01], [Math.cos(a) * .18, .86 + Math.sin(a) * .18, .01], .012, 5); }
      W.rod(st, [.1, .98, -.22], [.17, 1.06, -.16], .014).cyl(st, .062, .062, .035, .18, 1.06, -.14, 14, [PI / 2, 0, 0]).cyl(paint(0xe0dcc8, 0, .5), .05, .05, .005, .18, 1.095, -.119, 14, [PI / 2, 0, 0]).rod(red, [.18, 1.098, -.114], [.205, 1.125, -.114], .005, 4); W.cyl(paint(0x3e4c2e, 0, .15), .2, .22, .01, .03, 0, -.16, 12); W.done(); return { w: .42, d: .36 }; },
  },
  dungeon_temple: {
    0: (g, r) => { // the plinth still stands with a pair of broken ankles on it; the figure lies in pieces beside it
      const W = forge(g), st = stone(sand, .95), dk = stone(sand, .68), fig = stone(sand, 1.2); W.at(-.2, 0, -.14, [0, 0, 0], () => { W.box(dk, .54, .09, .54, 0, 0, 0, 0, .02).box(st, .42, .28, .42, 0, .09, 0).box(dk, .3, .16, .012, 0, .15, .212, 0, .003).box(st, .5, .08, .5, 0, .37, 0, 0, .025); for (const s of [-1, 1]) W.box(fig, .09, .055, .17, s * .08, .45, .02, 0, .02).cyl(fig, .043, .05, .09 + (s > 0 ? .07 : 0), s * .08, .48, -.03, 8, [0, 0, s * .1]); });
      W.at(.24, .15, .12, [0, .55, .1], () => { W.loft(fig, [[0, .02, .42, .13, .1], [0, .03, .3, .15, .12], [0, .01, .1, .125, .1], [0, .02, -.06, .145, .11], [0, .03, -.2, .175, .115], [0, .02, -.28, .1, .08], [0, .02, -.32, .05, .05]], { seg: 14, sq: .9 }); for (let i = -2; i <= 2; i++) W.rod(dk, [i * .05, .12 - Math.abs(i) * .012, .4], [i * .035, .1, .06], .009, 5); W.rod(fig, [.17, .04, -.2], [.2, .1, .02], .042, 8).rod(fig, [.2, .1, .02], [.06, .15, .08], .034, 8); });
      W.at(.02, .09, .36, [.4, .9, 1.3], () => { W.ball(fig, .085, 0, 0, 0, [.88, 1.1, 1], 12).box(fig, .02, .035, .03, 0, -.02, .085, 0, .006).ring(dk, .078, .016, 0, .045, 0, [PI / 2 - .2, 0, 0], 14); W.cyl(fig, .035, .04, .06, 0, -.14, -.01, 8); });
      W.at(-.32, .035, .3, [0, .7, PI / 2], () => W.rod(fig, [0, -.12, 0], [0, .1, 0], .033, 8, .04).box(fig, .05, .08, .035, 0, -.2, 0, 0, .012)); for (let i = 0; i < 9; i++) W.rock(st, .025 + r() * .04, (r() - .5) * .85, .02, .1 + r() * .35, r, 1.2, .8, 1, 7, 1); W.done(); return { w: .95, d: .85 }; },
    1: (g) => { // an altar of pale stone, sun disc on its face, runner over the top, bowls and candles
      const W = forge(g), st = stone(sand, .95), dk = stone(sand, .65), cl = M('cloth_red', { rough: 1 }), gd = gold(), wax = paint(0xeadfc6, 0, .7); W.box(dk, 1.06, .08, .62, 0, 0, 0, 0, .02).box(st, .98, .07, .56, 0, .08, 0, 0, .02).box(st, .86, .54, .44, 0, .15, 0).box(st, .98, .06, .56, 0, .67, 0, 0, .02).box(st, 1.06, .08, .62, 0, .73, 0, 0, .025);
      for (const s of [-1, 1]) { for (const q of [-1, 1]) W.cyl(st, .045, .05, .5, s * .43, .16, q * .22, 10); W.box(dk, .22, .34, .012, s * .27, .24, .221, 0, .003); W.ring(gd, .055, .01, s * .27, .42, .23, [0, 0, 0], 14); }
      W.box(cl, .36, .012, .64, 0, .81, 0, 0, .004).box(cl, .36, .34, .012, 0, .475, .318, 0, .004).box(gd, .36, .02, .016, 0, .475, .32, 0, .004); W.cyl(gd, .075, .075, .014, 0, .66, .32, 16, [PI / 2, 0, 0]); for (let i = 0; i < 8; i++) { const a = i * PI / 4; W.rod(gd, [Math.cos(a) * .085, .667 + Math.sin(a) * .085, .328], [Math.cos(a) * .125, .667 + Math.sin(a) * .125, .328], .009, 4, .003); }
      W.turn(gd, [[0, .82], [.06, .82], [.02, .84], [.02, .87], [.09, .9], [.13, .95], [.12, .95], [.08, .91], [0, .9]], 0, 0, 0, 16); for (const s of [-1, 1]) { W.turn(gd, [[.055, .81], [.055, .825], [.014, .84], [.014, .93], [.035, .95]], s * .38, 0, 0, 10).cyl(wax, .024, .026, .13, s * .38, .95, 0, 8).cyl(wax, .02, .022, .07, s * .3, .81, .14, 8); }
      W.done(); for (const s of [-1, 1]) flame(g, s * .38, 1.07, 0, .45); return { w: 1.06, d: .62 }; },
    2: (g, r) => { // a fluted column come down: drums rolled apart, the capital on its side, chips between
      const W = forge(g), st = stone(sand, 1), dk = stone(sand, .7); const drum = (x, z, len, a, R = .17) => W.at(x, R, z, [0, a, PI / 2], () => { const n = 12; W.cyl(st, R * .9, R * .9, len, 0, -len / 2, 0, 18); for (let i = 0; i < n; i++) { const t = i / n * 2 * PI; W.cyl(st, .026, .026, len, Math.cos(t) * R * .86, -len / 2, Math.sin(t) * R * .86, 6); } W.cyl(dk, .05, .05, len + .008, 0, -len / 2 - .004, 0, 8); });
      drum(-.24, -.03, .42, .12); drum(.22, .05, .36, -.25); W.at(.62, .2, .06, [0, -.4, -PI / 2 + .25], () => { W.turn(st, [[.15, -.1], [.17, -.06], [.16, -.02], [.23, .07]], 0, 0, 0, 14).box(st, .44, .09, .44, 0, .07, 0, 0, .02); for (const s of [-1, 1]) for (const q of [-1, 1]) W.ring(st, .042, .018, s * .19, .04, q * .19, [0, PI / 4 * s * q, 0], 10); });
      W.at(-.66, 0, .02, [0, .3, 0], () => W.box(dk, .42, .1, .42, 0, 0, 0, 0, .02).turn(st, [[.2, .1], [.215, .13], [.18, .17], [.19, .2], [.155, .22], [.15, .27]], 0, 0, 0, 16).rock(st, .13, .01, .27, 0, r, 1, .5, 1, 8, 2)); for (let i = 0; i < 8; i++) W.rock(st, .03 + r() * .035, (r() - .5) * 1.1, .02, .22 + r() * .1, r, 1.2, .8, 1, 7, 1); W.done(); return { w: 1.4, d: .5 }; },
    3: (g) => { const W = forge(g), clay = paint(0xb86a40, 0, .85), dk = paint(0x3a2620, 0, .8), cr = paint(0xe0c090, 0, .85); W.turn(clay, [[0, 0], [.1, 0], [.11, .02], [.09, .04], [.17, .16], [.215, .3], [.205, .4], [.15, .49], [.085, .54], [.075, .6], [.12, .645], [.125, .665], [.095, .665], [.06, .6]], 0, 0, 0, 18); for (const [y, q, m] of [[.27, .211, dk], [.3, .218, cr], [.33, .216, dk], [.44, .186, dk]]) W.ring(m, q, .008, 0, y, 0, undefined, 22, 2 * PI, 4); for (let i = 0; i < 12; i++) { const a = i * PI / 6; W.box(i % 2 ? dk : cr, .035, .045, .012, Math.cos(a) * .206, .36, Math.sin(a) * .206, [0, PI / 2 - a, 0], .004); } for (const s of [-1, 1]) W.pipe(clay, [[s * .08, .585, 0], [s * .17, .6, 0], [s * .21, .52, 0], [s * .17, .45, 0]], .018, 6); W.done(); return { w: .44, d: .44 }; },
    4: (g) => { // the idol: a seated gold figure, crown and halo, on a stepped plinth
      const W = forge(g), st = stone(sand, .95), dk = stone(sand, .65), gd = gold(), pale = paint(0xf8d878, .5, .3, { emissive: 0x4a3006 }), gem = lit(0xe02838, .75); W.box(dk, .56, .07, .52, 0, 0, 0, 0, .02).box(st, .5, .06, .46, 0, .07, 0, 0, .018).box(st, .42, .26, .38, 0, .13, 0).box(dk, .3, .16, .012, 0, .18, .192, 0, .003).box(st, .5, .06, .46, 0, .39, 0, 0, .018);
      W.turn(gd, [[0, .45], [.17, .45], [.19, .475], [.15, .5], [0, .5]], 0, 0, 0, 16); for (const s of [-1, 1]) { W.pipe(gd, [[s * .05, .55, -.03], [s * .17, .54, .03], [s * .13, .52, .13], [-s * .03, .52, .14]], .044, 8); W.pipe(gd, [[s * .1, .79, 0], [s * .155, .71, .01], [s * .15, .61, .06], [s * .1, .57, .11]], .028, 7).ball(gd, .034, s * .1, .575, .115, undefined, 8).ring(pale, .034, .009, s * .155, .7, .012, [PI / 2, 0, 0], 10); }
      W.loft(gd, [[0, .5, 0, .11, .085], [0, .6, 0, .085, .065], [0, .7, .005, .1, .07], [0, .79, 0, .115, .062], [0, .83, 0, .05, .04], [0, .86, 0, .035, .035]], { up: true, seg: 14 }).ball(gd, .075, 0, .92, .005, [.92, 1.08, 1], 12).turn(pale, [[.075, .95], [.085, .965], [.06, 1], [.045, 1.04], [.012, 1.09], [0, 1.1]], 0, 0, 0, 10).ball(gem, .02, 0, .965, .078, undefined, 7).ball(gem, .018, 0, .75, .075, undefined, 7);
      W.ring(pale, .15, .013, 0, .93, -.06, [0, 0, 0], 24); for (let i = 0; i < 12; i++) { const a = i * PI / 6; W.rod(pale, [Math.cos(a) * .155, .93 + Math.sin(a) * .155, -.06], [Math.cos(a) * .205, .93 + Math.sin(a) * .205, -.06], .012, 4, .003); } W.done(); return { w: .56, d: .52, light: [0, .9, .3, .9, 2, 0xffd070] }; },
    6: (g) => { const W = forge(g), br = brass(), gd = gold(); W.at(.2, .17, -.02, [.25, .3, 1.05], () => W.turn(br, [[0, -.17], [.09, -.15], [.165, -.07], [.19, .04], [.205, .05], [.175, .05], [.15, -.05], [.08, -.125], [0, -.14]], 0, 0, 0, 18)); W.at(.26, .035, .24, [0, .4, PI / 2], () => W.turn(gd, [[0, -.09], [.045, -.09], [.012, -.07], [.012, -.02], [.05, .02], [.055, .08], [.045, .08], [.03, .02], [0, .01]], 0, 0, 0, 12)); for (const [x, z, c] of [[.05, .24, 0xe03848], [.34, .08, 0x38a0e0], [-.04, .28, 0x40c878]]) W.put(new THREE.OctahedronGeometry(.032), paint(c, .1, .15, { flatShading: true, emissive: c, emissiveIntensity: .25 }), x, .025, z, [.5, .4, 0]); W.done(); const cp = build('coin_pile'); if (cp) { cp.position.set(-.18, 0, 0); cp.scale.setScalar(.8); g.add(cp); } return { w: .65, d: .55, walk: true }; },
  },
};
let puffT = null;
function puff() { if (puffT) return puffT; const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.fillStyle = '#fff'; for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const d = Math.hypot(i - 7.5, j - 7.5) + Math.sin(i * 2.1) * Math.cos(j * 1.7); if (d < 7.4) { x.globalAlpha = d < 4.5 ? 1 : .55; x.fillRect(i, j, 1, 1); } } puffT = new THREE.CanvasTexture(c); puffT.magFilter = THREE.NearestFilter; return puffT; }
