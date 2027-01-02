// @ts-nocheck
// What a map made by hand calls a prop ("a turnip lantern on a pole", "an open grave") as a model of that thing. A prop
// whose words name nothing here is drawn as its set's own prop. The first line whose words are said wins, so a thing
// comes before what it holds or stands on. Same frame as props.js: origin on the floor, front facing +z.
import * as THREE from 'three';
import { build, flame, M } from '../hd2d/models.js';
import { forge, lit, paint } from './forge.js';
import { HOME, HOME_PLAIN } from './props-home.js';
import { crypt_column, FINE_PROPS, grey, rubbleOf } from './props-fine.js';

const PI = Math.PI;
const wood = (k = 0x9a7650) => M('wood', { color: k, rough: .9 }), straw = (k = 0xc8a654) => paint(k, 0, 1, { flatShading: true });
const stone = (k = .85) => M('stone_smooth', { color: grey(k) }), iron = () => paint(0x3c3a40, .5, .5), cloth = (k) => paint(k, 0, 1);
const add = (g, name, ...a) => { const o = build(name, ...a); if (o) g.add(o); return o; };
const of = (set, slot) => (g, r, c) => FINE_PROPS[set][slot](g, r, c);
const made = (name, w, d, o) => (g, r) => { add(g, name, Math.floor(r() * 9)); return { w, d, ...o }; };

/** A pole with a lantern hung from it; `gourd` a carved turnip with a face of light. */
function lanternPole(g, r, { gourd = false, standing = true } = {}) {
  const W = forge(g), glow = lit(0xffa030, 2.2); let y = .22, x = 0;
  if (standing) { y = 1.32; x = .16; W.rod(wood(), [-.06, 0, 0], [-.02, 1.72, 0], .035, 7, .028).rod(wood(), [-.02, 1.64, 0], [x + .04, 1.66, 0], .02).rod(iron(), [x, 1.66, 0], [x, y + .17, 0], .006, 4); }
  if (gourd) {
    W.loft(paint(0xe6d8b4, 0, .8), [[x, y - .2, 0, .03, .03], [x, y - .13, 0, .1, .1], [x, y, 0, .165, .165], [x, y + .1, 0, .15, .15], [x, y + .15, 0, .08, .08]], { up: true, seg: 12 });
    W.loft(paint(0x9a5a86, 0, .8), [[x, y + .05, 0, .168, .168], [x, y + .11, 0, .152, .152], [x, y + .16, 0, .07, .07]], { up: true, seg: 12 });
    for (const s of [-1, 1]) W.box(glow, .05, .05, .02, x + s * .06, y, .155, [0, 0, PI / 4], .004);
    W.box(glow, .13, .035, .02, x, y - .09, .14, 0, .004); for (const s of [-1, 1]) W.box(glow, .03, .04, .02, x + s * .05, y - .065, .145, 0, .004);
  } else {
    W.box(iron(), .17, .025, .17, x, y - .12, 0).box(iron(), .17, .025, .17, x, y + .11, 0).cone(iron(), .13, .09, x, y + .13, 0, 4, [0, PI / 4, 0]).box(glow, .1, .19, .1, x, y - .09, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) W.box(iron(), .016, .22, .016, x + a * .07, y - .11, b * .07, 0, .003);
  }
  W.done(); return { w: .3, d: .3, light: [x, y, .1, 3.2, 6.5, 0xffa850] };
}
/** A figure of straw: `fallen` on the ground, or `giant` of wicker, standing over the heads of the party. */
function strawFigure(g, r, { fallen = false, giant = false } = {}) {
  const inner = new THREE.Group(), W = forge(inner), a = straw(giant ? 0x8a6a42 : 0xc8a654), b = straw(giant ? 0x5e4428 : 0xe0c070), rag = cloth(0x6a4a3a);
  W.loft(a, [[0, .62, 0, .13, .09], [0, .8, 0, .15, .1], [0, 1.05, 0, .2, .12], [0, 1.2, 0, .1, .08]], { up: true, seg: 9 });
  for (const s of [-1, 1]) { W.rod(a, [s * .08, .66, 0], [s * .13, .02, .02], .065, 7, .05).rod(a, [s * .16, 1.13, 0], [s * .5, 1.02 + r() * .1, .04], .05, 7, .035);
    for (let i = 0; i < 6; i++) W.rod(b, [s * .48, 1.05, .04], [s * (.58 + r() * .06), .98 + r() * .14, .04 + (r() - .5) * .1], .008, 3).rod(b, [s * .13, .05, .02], [s * .13 + (r() - .5) * .16, .0, (r() - .5) * .18], .008, 3); }
  W.ball(giant ? a : cloth(0xb89a70), .125, 0, 1.33, 0, [1, 1.1, 1], 9);
  if (!giant) W.box(rag, .4, .3, .22, 0, .82, 0, 0, .06).cyl(cloth(0x4a3626), .2, .22, .02, 0, 1.41, 0, 10).cone(cloth(0x4a3626), .13, .2, 0, 1.42, 0, 8);
  else {   // hoops of bent willow round the body and a crown of antlers and leaves
    for (const [y, q] of [[.66, .15], [.8, .175], [.94, .2], [1.08, .215]]) W.ring(b, q, .014, 0, y, 0, [PI / 2, 0, 0], 12); for (let i = 0; i < 9; i++) W.rod(b, [Math.cos(i * .7) * .15, .62, Math.sin(i * .7) * .11], [Math.cos(i * .7) * .19, 1.16, Math.sin(i * .7) * .12], .011, 4);
    for (const s of [-1, 1]) W.pipe(b, [[s * .07, 1.42, 0], [s * .2, 1.58, 0], [s * .19, 1.78, .03]], .014, 5).pipe(b, [[s * .17, 1.55, 0], [s * .3, 1.62, 0]], .01, 4); W.box(lit(0xff8a30, 2.4), .035, .03, .02, -.045, 1.34, .118, 0, .003).box(lit(0xff8a30, 2.4), .035, .03, .02, .045, 1.34, .118, 0, .003);
  }
  W.done(); if (giant) inner.scale.setScalar(2); if (fallen) { inner.rotation.set(-PI / 2 + .08, 0, r() * 6.28, 'YXZ'); inner.position.set(0, .13, 0); inner.rotation.order = 'YXZ'; }
  g.add(inner); return fallen ? { w: .8, d: .8, walk: true } : giant ? { w: 1.1, d: .8, light: [0, 2.6, .5, 3, 7, 0xff9a40] } : { w: .5, d: .4 };
}
/** A tall stone set on end, a sign cut in its face in the colour of what it marks. */
function standingStone(g, r, words) {
  const W = forge(g), m = stone(.8), dk = stone(.55), c = /winter|ice|frost/.test(words) ? 0x90d0ff : /spring/.test(words) ? 0x80e890 : /summer|noon/.test(words) ? 0xffc848 : /autumn|harvest/.test(words) ? 0xff8038 : null;
  W.loft(m, [[0, -.05, 0, .36, .2], [.01, .5, 0, .34, .19], [.03, 1.2, 0, .29, .165], [0, 1.72, 0, .21, .13], [-.04, 1.95, 0, .08, .06]], { up: true, seg: 9, sq: .7 });
  for (let i = 0; i < 5; i++) W.rock(dk, .11 + r() * .07, Math.cos(i * 1.3) * .36, .03, Math.sin(i * 1.3) * .26, r, 1.2, .7, 1, 8, 2);
  const mark = c ? lit(c, 1.5) : dk; W.ring(mark, .13, .014, .01, 1.12, .175, [-.03, 0, 0], 18); for (let i = 0; i < 4; i++) W.box(mark, .012, .24, .012, .01, 1, .178, [0, 0, i * PI / 4], .002);
  W.done(); return { w: .75, d: .5, ...(c ? { light: [0, 1.15, .5, 1.6, 3.6, c] } : {}) };
}
/** Somebody standing quite still: in ice, or turned to stone with the tool still in their hands. */
function stillFigure(g, r, { ice = false, tool = false } = {}) {
  const W = forge(g), m = ice ? paint(0xb8dcf4, .05, .25, { flatShading: true, emissive: 0x203850, emissiveIntensity: .5 }) : stone(1), dk = ice ? m : stone(.75);
  W.loft(m, [[0, 0, 0, .19, .15], [0, .35, 0, .16, .12], [0, .7, 0, .13, .1], [0, 1.02, 0, .19, .115], [0, 1.16, 0, .07, .06]], { up: true, seg: 11 }).ball(m, .105, 0, 1.29, .01, [.9, 1.12, 1], 10);
  W.rod(m, [.17, 1.06, 0], [.27, .82, .16], .05, 7, .04).rod(m, [.27, .82, .16], [.1, .74, .32], .04, 7, .032).rod(m, [-.17, 1.06, 0], [-.25, .8, .1], .05, 7, .04).rod(m, [-.25, .8, .1], [-.02, .86, .32], .04, 7, .032);
  if (tool) W.rod(dk, [-.3, 1.15, .3], [.42, .34, .36], .018, 6).pipe(dk, [[.42, .34, .36], [.22, .2, .56], [-.12, .22, .6]], .02, 5);
  W.done(); if (ice) { const H = forge(g); H.rock(paint(0xf2f6ff, 0, 1, { flatShading: true }), .2, 0, .02, 0, r, 1.5, .5, 1.3, 7, 2).rock(paint(0xf2f6ff, 0, 1, { flatShading: true }), .09, 0, 1.4, 0, r, 1.1, .5, 1.1, 5, 2); H.done(); }
  return { w: .5, d: .5 };
}
/** A grave cut in the turf, the spoil heaped beside it and a board at its head. */
function openGrave(g, r) {
  const W = forge(g), earth = paint(0x8a6a48, 0, 1, { flatShading: true });
  W.box(paint(0x080605, 0, 1), .56, .012, .92, -.1, .004, 0, 0, .002); for (const [x, z, w, d] of [[-.4, 0, .06, 1], [.2, 0, .06, 1], [-.1, -.49, .62, .06], [-.1, .49, .62, .06]]) W.box(earth, w, .05, d, x, 0, z, 0, .02);
  for (let i = 0; i < 14; i++) W.rock(earth, .1 + r() * .07, .36 + (r() - .5) * .16, .03 + (i % 3) * .05, -.42 + i * .064, r, 1.2, .7, 1.1, 5, 1);
  W.box(wood(0x7a6248), .3, .42, .04, -.1, 0, -.56, [-.06, 0, .05]); W.done(); return { w: .9, d: 1, walk: true, square: true };
}
function grassTuft(g, r, metal) {
  const W = forge(g), a = metal ? paint(0x9aa4ac, .8, .28, { flatShading: true }) : paint(0x6a7a3a, 0, 1), b = metal ? paint(0xc8d2d8, .85, .2, { flatShading: true }) : paint(0x8a9a4a, 0, 1);
  for (let i = 0; i < 22; i++) { const t = r() * 6.28, q = r() * .2, h = .35 + r() * .35, l = .1 + r() * .16; W.rod(i % 3 ? a : b, [Math.cos(t) * q, 0, Math.sin(t) * q], [Math.cos(t) * (q + l), h, Math.sin(t) * (q + l)], .014, 3, .002); }
  W.done(); return { w: .5, d: .5, walk: true };
}
function heap(g, r, colours, round = false) {
  const W = forge(g), m = colours.map((c) => paint(c, 0, 1, { flatShading: true }));
  for (let i = 0; i < 26; i++) { const a = i * 2.4, q = Math.sqrt(i / 26) * .44; round ? W.ball(m[i % m.length], .05 + r() * .03, Math.cos(a) * q, .24 * (1 - q * 1.8) + .05, Math.sin(a) * q, undefined, 6) : W.rock(m[i % m.length], .1 + r() * .08, Math.cos(a) * q, .16 * (1 - q * 2) + .03, Math.sin(a) * q, r, 1.4, .45, 1, 5, 1); }
  W.done(); return { w: .8, d: .8, walk: true };
}
/** Sheaves of corn stood together to dry. */
function stook(g, r, m = straw(), top = straw(0xe0c070)) {
  const W = forge(g); for (let i = 0; i < 6; i++) { const a = i * PI / 3 + .3, x = Math.cos(a), z = Math.sin(a); W.rod(m, [x * .28, 0, z * .28], [x * .07, .74, z * .07], .1, 7, .055); W.rod(top, [x * .07, .7, z * .07], [x * .14, .98, z * .14], .05, 6, .1); }
  W.done(); return { w: .75, d: .75 };
}
function jar(g, r, n = 1) {
  const W = forge(g); for (let i = 0; i < n; i++) { const k = n === 1 ? 1.5 : 1, x = n === 1 ? 0 : -.22 + (i % 2) * .4, z = n === 1 ? 0 : -.12 + Math.floor(i / 2) * .28;
    W.turn(paint([0xa8623c, 0x9a5836, 0xb8704a][Math.floor(r() * 3)], 0, .85), [[0, 0], [.09 * k, 0], [.15 * k, .12 * k], [.145 * k, .24 * k], [.08 * k, .33 * k], [.095 * k, .36 * k], [0, .36 * k]], x, 0, z, 12).cyl(paint(0xe4d6b0, 0, .8), .09 * k, .1 * k, .035 * k, x, .35 * k, z, 10); }
  W.done(); return { w: .5, d: .5 };
}
function crateOf(g, r, fruit, basket) {
  const W = forge(g); if (basket) W.loft(M('wood', { color: 0xb08a50 }), [[0, 0, 0, .19, .19], [0, .24, 0, .27, .27], [0, .24, 0, .24, .24], [0, .14, 0, .2, .2]], { up: true, seg: 12 }).pipe(wood(0x8a6a40), [[-.26, .22, 0], [0, .52, 0], [.26, .22, 0]], .015, 5);
  else { const m = wood(0xa8845c); for (const s of [-1, 1]) for (const y of [.02, .15, .28]) W.box(m, .74, .1, .03, 0, y, s * .24).box(m, .03, .1, .5, s * .37, y, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) W.box(m, .05, .4, .05, a * .34, 0, b * .21); }
  const y = basket ? .22 : .34, w = basket ? .2 : .32, d = basket ? .2 : .19; for (let i = 0; i < (basket ? 14 : 24); i++) W.ball(paint(fruit[i % fruit.length], 0, .5), .055, (r() - .5) * 2 * w * .85, y + r() * .06, (r() - .5) * 2 * d * .85, undefined, 7);
  W.done(); return { w: basket ? .55 : .78, d: .55 };
}
function campfire(g, r, pot) {
  const W = forge(g), rk = stone(.6); for (let i = 0; i < 9; i++) W.rock(rk, .085, Math.cos(i * .7) * .3, .04, Math.sin(i * .7) * .3, r, 1.1, .8, 1, 7, 2); for (let i = 0; i < 4; i++) W.rod(wood(0x4a3424), [Math.cos(i * 1.57) * .24, .04, Math.sin(i * 1.57) * .24], [0, .17, 0], .035, 6);
  if (pot) { for (let i = 0; i < 3; i++) W.rod(iron(), [Math.cos(i * 2.1) * .38, 0, Math.sin(i * 2.1) * .38], [0, 1.02, 0], .014, 5); W.rod(iron(), [0, 1, 0], [0, .66, 0], .008, 4).turn(paint(0x24242a, .4, .55), [[0, .36], [.14, .38], [.2, .5], [.17, .62], [.19, .64], [.15, .64], [.14, .56], [0, .54]], 0, 0, 0, 12); }
  W.done(); flame(g, 0, .14, 0, pot ? .7 : 1.4); return { w: .75, d: .75, light: [0, .6, .1, 3.2, 6.5, 0xff9a48] };
}
function post(g, r, crossed) { const W = forge(g), m = wood(0x7a5c40); W.box(m, .16, 1.9, .16, 0, 0, 0, 0, .02).box(m, .26, .1, .26, 0, 0, 0, 0, .02); if (crossed) { W.box(m, .8, .09, .09, 0, 1.55, 0); for (const s of [-1, 1]) W.beam(m, [s * .06, 1.2, 0], [s * .3, 1.56, 0], .05); W.ball(paint(0x18181c, 0, .7), .09, .28, 1.71, 0, [1.5, .9, .8], 8).cone(paint(0x2a2a30, 0, .6), .03, .1, .44, 1.68, 0, 5, [0, 0, -PI / 2]); } W.done(); return { w: .4, d: .3 }; }
/** A great wheel lying in the floor or standing: its hub, or one of its spokes. */
function wheelHub(g, r, c) { const W = forge(g), m = c.look.station ? paint(0x7a828c, .7, .35) : wood(0x7a5a3a), b = c.look.station ? paint(0xc8a040, .8, .3) : iron(), glow = lit(c.look.station ? 0x60c8ff : 0xffb060, 1.4);
  W.cyl(m, .62, .7, .3, 0, 0, 0, 24).cyl(b, .46, .5, .16, 0, .3, 0, 24).cyl(m, .2, .24, .5, 0, .46, 0, 14).ball(b, .2, 0, 1, 0, [1, .6, 1], 12); for (let i = 0; i < 12; i++) W.box(i % 3 ? b : glow, .07, .05, .2, Math.cos(i * PI / 6) * .56, .3, Math.sin(i * PI / 6) * .56, [0, -i * PI / 6 + PI / 2, 0]); W.done(); return { w: 1.3, d: 1.3, light: [0, 1.2, 0, 2.2, 5, c.look.station ? 0x80d0ff : 0xffb060] }; }
function spoke(g, r, c) { const W = forge(g), m = c.look.station ? paint(0x8a929c, .7, .35) : wood(0x7a5a3a), b = paint(0xc8a040, .8, .3); W.box(m, .98, .2, .26, 0, 0, 0, 0, .03).box(b, .98, .03, .1, 0, .2, 0, 0, .006); for (const x of [-.3, 0, .3]) W.cyl(b, .035, .035, .04, x, .2, .09, 8); W.done(); return { w: .98, d: .26 }; }
function lyingBundle(g, r) { const W = forge(g), m = cloth(0xcabda0), t = cloth(0x8a7050); W.loft(m, [[0, .12, -.46, .1, .08], [0, .13, -.3, .15, .11], [0, .13, 0, .17, .12], [0, .12, .3, .11, .09], [0, .1, .48, .07, .06]], { seg: 10 }); for (const z of [-.3, -.05, .22]) W.ring(t, .155 - Math.abs(z) * .12, .014, 0, .125, z, [0, 0, 0], 12); W.done(); return { w: .4, d: .95 }; }
function slab(g) { const W = forge(g), m = stone(.8), d = stone(.5); W.box(d, .8, .1, 1.1, 0, 0, 0, 0, .02).box(m, .9, .2, 1.24, 0, .1, 0, [0, 0, .02], .04); for (let i = 0; i < 5; i++) W.box(d, .42 - (i % 2) * .12, .008, .03, 0, .3, -.34 + i * .16, [0, 0, .02], .002); W.done(); return { w: .9, d: 1.2 }; }
function doorStanding(g, r, ironed) { const W = forge(g), m = ironed ? paint(0x4c4e56, .6, .45) : wood(0x7e5c3e), f = ironed ? stone(.6) : wood(0x5c432c); for (const s of [-1, 1]) W.box(f, .14, 1.9, .24, s * .46, 0, 0, 0, .02); W.box(f, 1.1, .18, .26, 0, 1.86, 0, 0, .02).box(m, .8, 1.84, .09, 0, 0, 0); for (const y of [.3, 1.45]) W.box(iron(), .8, .07, .11, 0, y, 0, 0, .006); W.ring(iron(), .06, .012, .26, .95, .07, [0, 0, 0], 12); W.done(); return { w: 1.1, d: .28 }; }
function seat(g) { const W = forge(g), p = paint(0x4a7888, 0, .8), b = paint(0x8a929a, .4, .45); W.box(b, .74, .16, .62, 0, 0, 0, 0, .04).box(p, .7, .2, .58, 0, .16, .02, 0, .07).box(p, .72, .62, .17, 0, .3, -.27, [-.18, 0, 0], .07); for (const s of [-1, 1]) W.box(p, .12, .26, .5, s * .36, .28, .02, 0, .05); W.done(); return { w: .85, d: .75 }; }
function mark(g, r) { const W = forge(g), m = paint(0xb8c4cc, .7, .3), l = lit(0xc8ffd8, 1.1); W.cyl(m, .46, .48, .035, 0, 0, 0, 28).ring(l, .36, .012, 0, .04, 0, undefined, 28); for (let i = 0; i < 8; i++) W.box(l, .02, .008, .22, Math.cos(i * PI / 4) * .2, .036, Math.sin(i * PI / 4) * .2, [0, -i * PI / 4 + PI / 2, 0], .002); W.ball(m, .09, 0, .06, 0, [1, .6, 1.4], 10); W.done(); return { w: .9, d: .9, walk: true, light: [0, .4, 0, 1.2, 3, 0xc8ffd8] }; }
function brambles(g, r) { const W = forge(g), a = M('leaves', { color: 0x8ab070 }), t = paint(0x4a3a26, 0, 1); for (let i = 0; i < 7; i++) { const x = (r() - .5) * .7, z = (r() - .5) * .6; W.pipe(t, [[x, 0, z], [x + (r() - .5) * .3, .4 + r() * .3, z], [x + (r() - .5) * .9, .1, z + (r() - .5) * .5]], .018, 4); W.rock(a, .16 + r() * .1, x, .2 + r() * .24, z, r, 1.1, .8, 1, 5, 2); } W.done(); return { w: .85, d: .8 }; }
function hanging(g, what) { const W = forge(g), w = wood(0x7a5c40); W.box(w, .09, 1.6, .09, -.16, 0, -.2).box(w, .42, .07, .07, .03, 1.5, -.2).rod(paint(0xb89a68, 0, 1), [.16, 1.5, -.2], [.16, .92, -.2], .01, 4); if (what === 'candle') W.cyl(iron(), .1, .1, .02, .16, .9, -.2, 10).cyl(paint(0xeadfc6, 0, .7), .03, .03, .13, .16, .92, -.2, 8); else W.turn(wood(0x9a7650), [[0, .78], [.08, .8], [.1, .92], [.07, .92], [0, .84]], .16, 0, -.2, 10); W.done(); if (what === 'candle') flame(g, .16, 1.06, -.2, .4); return { w: .45, d: .3, ...(what === 'candle' ? { light: [.16, 1.15, -.1, 2.4, 5, 0xffb060] } : {}) }; }

const APPLES = [0xd8a828, 0xc83a28, 0xe0b838], PEARS = [0x8a7a30, 0x6a5228, 0x9a8a3a];
/** [the words, the model]. A set's way out keeps its own builder ("stairs", "ladder", "hatch" name slot 5's). */
const NAMED = [
  [/\bstanding stone\b|\bspoke stone\b|\bmenhir\b|\bmonolith\b|\bobelisk\b|\bmilestone\b/, (g, r, c, w) => standingStone(g, r, w)],
  [/\b(?:wicker|straw|corn)\b.*\bgiant\b|\bwicker man\b/, (g, r) => strawFigure(g, r, { giant: true })],
  [/\bstraw m[ae]n\b|\bscarecrow\b|\beffig(?:y|ies)\b/, (g, r, c, w) => strawFigure(g, r, { fallen: /\blying\b|\bfallen\b|\bspent\b|\bfell\b/.test(w) })],
  [/\b(?:turnip|pumpkin|gourd)\b/, (g, r) => lanternPole(g, r, { gourd: true })],
  [/\b(?:frozen|iced)\b.*\b(?:mid-step|figure|m[ae]n|woman|soldier|traveller|person)\b|\bfigure\b.*\bfrozen\b/, (g, r) => stillFigure(g, r, { ice: true })],
  [/\bturned to stone\b|\bpetrified (?:m[ae]n|woman|person|farmer|harvester)\b/, (g, r) => stillFigure(g, r, { tool: true })],
  [/\bcandle\b.*\bhook\b/, (g) => hanging(g, 'candle')],
  [/\bdipper\b|\bbucket\b.*\brope\b|\bladle\b/, (g) => hanging(g, 'dipper')],
  [/\blantern\b|\brushlight\b|\blamp\b/, (g, r) => lanternPole(g, r)],
  [/\b(?:open|dug|empty) grave\b/, openGrave],
  [/\bgravestone\b|\bheadstone\b|\bgrave marker\b|\bgrave\b/, (g, r) => { const W = forge(g); W.box(stone(.7), .5, .09, .24, 0, 0, 0, 0, .02).loft(stone(.9), [[0, .06, 0, .22, .06], [0, .6, 0, .22, .055], [0, .76, 0, .15, .05], [0, .82, 0, .04, .03]], { up: true, seg: 10, sq: .5, rot: [-.05, 0, (r() - .5) * .16] }); W.done(); return { w: .5, d: .3 }; }],
  [/\bapples?\b/, (g, r, c, w) => crateOf(g, r, APPLES, /\bbasket\b/.test(w))],
  [/\bpears?\b|\bfruit\b/, (g, r, c, w) => crateOf(g, r, PEARS, !/\bcrate\b|\bbox\b/.test(w))],
  [/\b(?:pot|kettle|cauldron)\b/, (g, r) => campfire(g, r, true)],
  [/\b(?:camp|noon-|bon)?fire\b/, (g, r) => campfire(g, r, false)],
  [/\bcoffin\b|\bsarcophagus\b|\btomb\b/, of('dungeon_crypt', 0)],
  [/\bburial\b|\bshrouded\b|\bmummy\b|\bcorpse\b/, lyingBundle],
  [/\bbone shelf\b|\bossuary\b/, made('skulls', .9, .4)],
  [/\bbones?\b|\bskeleton\b/, made('bones', .7, .7, { walk: true })],
  [/\bchest\b/, made('chest', .8, .55)],
  [/\bbarrel\b|\bcask\b/, made('barrel', .55, .55)],
  [/\bsacks?\b/, made('sack', .6, .5)],
  [/\bjars?\b|\burns?\b|\bamphora\b/, (g, r, c, w) => jar(g, r, /\bjars\b|\burns\b/.test(w) ? 4 : 1)],
  [/\bcrates?\b|\bbox(?:es)?\b/, made('crate', .6, .6)],
  [/\bbasket\b/, (g, r) => crateOf(g, r, [0xc4a052], true)],
  [/\blectern\b|\breading desk\b/, made('lectern', .5, .5)],
  [/\baltar\b/, of('dungeon_temple', 1)],
  [/\bfallen (?:column|pillar)\b|\bbroken (?:column|pillar)\b/, of('dungeon_temple', 2)],
  [/\bpillar\b|\bcolumn\b/, (g, r) => crypt_column(g, r)],
  [/\bidol\b/, of('dungeon_temple', 4)],
  [/\bstatue\b/, made('statue', .7, .7)],
  [/\bslab\b/, slab],
  [/\brook\b|\brook-post\b|\bgibbet\b|\bsignpost\b/, (g, r) => post(g, r, true)],
  [/\bposts?\b/, (g, r) => post(g, r, false)],
  [/\bseed-mark\b|\bseal\b.*\bfloor\b|\bcircle\b.*\bfloor\b|\bat the cent(?:re|er)\b/, mark],
  [/\bspokes?\b/, spoke],
  [/\bhub\b|\bwheel\b/, wheelHub],
  [/\bstook\b|\bshea(?:f|ves)\b/, (g, r, c, w) => /\bpetrified\b|\bstone\b/.test(w) ? stook(g, r, stone(1), stone(1.15)) : stook(g, r)],
  [/\bhay\b|\bbale\b/, made('hay', .9, .55)],
  [/\bstraw\b/, made('straw', .9, .7, { walk: true })],
  [/\btuft\b|\bgrass\b|\breeds?\b/, (g, r, c, w) => grassTuft(g, r, /\bmetal\b|\bwire\b|\biron\b|\bsteel\b|\bsilver\b/.test(w))],
  [/\bleaf\b|\bleaves\b/, (g, r) => heap(g, r, [0xb86a28, 0xd08a30, 0x9a4a20, 0xc8a040])],
  [/\bmushrooms?\b|\btoadstools?\b/, (g, r, c, w) => /\bglowing\b/.test(w) ? FINE_PROPS.cave_rock[4](g, r, c) : (() => { const W = forge(g), s = paint(0xe0d8c0, 0, .8), k = paint(0xc8b494, 0, .7); for (const [x, z, h, q] of [[-.1, 0, .22, .11], [.12, .06, .15, .085], [0, .18, .1, .06], [-.22, .16, .08, .05], [.2, -.14, .11, .065]]) W.turn(s, [[q * .3, 0], [q * .24, h]], x, 0, z, 7).turn(k, [[q, h - .01], [q * .85, h + q * .4], [q * .4, h + q * .7], [0, h + q * .75]], x, 0, z, 10); W.done(); return { w: .5, d: .5, walk: true }; })()],
  [/\bicicles\b/, of('cave_ice', 1)],
  [/\bice\b.*\bspire\b|\bspire\b.*\bice\b/, of('cave_ice', 0)],
  [/\bdrift\b|\bsnow\b/, of('cave_ice', 3)],
  [/\bfrozen boulder\b/, of('cave_ice', 2)],
  [/\bboulder\b|\brock\b/, of('cave_rock', 2)],
  [/\brubble\b/, (g, r) => { const W = forge(g); rubbleOf(W, stone(.7), r, stone(.55)); W.done(); return { w: .7, d: .7 }; }],
  [/\bovergrowth\b|\bbrambles?\b|\bthorns?\b|\bbriars?\b|\btangle\b|\bbush\b/, brambles],
  [/\bheap\b|\bpile\b|\bhoard\b/, (g, r) => { add(g, 'crate_sacks') || add(g, 'sack', 3); return { w: .9, d: .7 }; }],
  [/\biron door\b|\bsteel door\b/, (g, r) => doorStanding(g, r, true)],
  [/\bdoor\b|\bgate\b/, (g, r) => doorStanding(g, r, false)],
  [/\bcouch\b|\barmchair\b|\bpadded (?:chair|seat)\b/, seat],
  [/\bbed\b|\bcot\b/, made('cot', .7, 1.6)],
  [/\bbench\b/, made('bench', 1, .4)],
  [/\btable\b/, made('table_small', .8, .8)],
  [/\bwell\b/, made('well', 1, 1)],
  [/\bcart\b|\bwagon\b/, made('cart', 1, 1.4)],
];
// A station's machines are its set's own props, whichever slot a map gives them.
const MACHINES = [
  [/\bconsole\b|\bcontrols?\b/, 'station_engine', 3],
  [/\bfreezers?\b|\bseed\b.*\bcabinet\b/, 'station_lab', 4],
  [/\brack\b|\bcabinets?\b|\bservers?\b/, 'station_lab', 6],
  [/\bwork ?bench\b|\blab bench\b/, 'station_lab', 1],
  [/\bhologram\b|\bprojector\b/, 'station_lab', 2],
  [/\btank\b/, 'station_lab', 0],
  [/\breactor\b/, 'station_engine', 0],
  [/\bgenerator\b/, 'station_engine', 1],
];

/** The builder of what these words name, or null: `(g, rnd, ctx) => footprint`, as a set's own. */
export function namedProp(words, sets) {
  if (!words) return null; const said = words.toLowerCase();
  if (/\b(?:stairs?|ladder|hatch)\b/.test(said)) return null;
  const home = HOME.find(([re]) => re.test(said)); if (home) return (g, r, c) => home[1](g, r, c, said);
  const machine = MACHINES.find(([re]) => re.test(said)); if (machine) return sets[machine[1]][machine[2]];
  const found = [...NAMED, ...HOME_PLAIN].find(([re]) => re.test(said)); return found ? (g, r, c) => found[1](g, r, c, said) : null;
}

/** Things a town's maker can put down that the towns have no model of, by the words that draw them here. */
export const WORDED = { straw_man: 'a straw man', fallen_straw_man: 'a fallen straw man', wicker_giant: 'a wicker giant', turnip_lantern: 'a turnip lantern', lantern_pole: 'a lantern', stook: 'a stook of corn', apple_crate: 'a crate of apples', pear_basket: 'a basket of pears', sealed_jars: 'clay jars', campfire: 'a campfire', cooking_pot: 'a pot over a fire', standing_stone: 'a standing stone', gravestone: 'a gravestone', open_grave: 'an open grave', gibbet: 'a gibbet', leaf_heap: 'a heap of leaves' };
export function worded(name, seed = 1) {
  if (!WORDED[name]) return null; let a = (seed * 7919 + 17) >>> 0; const rnd = () => { a = (Math.imul(a, 1664525) + 1013904223) >>> 0; return a / 4294967296; };
  const said = WORDED[name].replace('a heap of leaves', 'fallen leaves'), g = new THREE.Group(); NAMED.find(([re]) => re.test(said))[1](g, rnd, { look: {} }, said); return g;
}
