// @ts-nocheck
// Animals who walk upright and wear clothes: the badger with a lantern shop, the hedgehog who carries the post. One
// people (`animalfolk`) with an animal for each variant, for whoever a world's maker or the story says is one
// (shared worldAnimalFigure). The heads are the bestiary's own, so a badger here and one in a fight have the same face.
import * as THREE from 'three';
import { ball, sheet } from './anime.js';
import { KIN, TAILOR } from './folk.js';
import { PEOPLES, SHAPES, beast, lifted, small, whiskers } from './peoples.js';
import { egg, limb } from './sculpt.js';

const { m, H, lerp } = TAILOR, { pipe, blade, flip, beastHead, twice, lump, browed, jowls } = SHAPES, plain = (slot) => m(slot, 'plain'), PI = Math.PI;
const SKIN = plain('skin'), HORN = plain('horn'), DARK = plain('dark');

// ---------------------------------------------------------------- heads, shared with the bestiary (menagerie.js)
export const nostrils = (p, x, y, z, r = .022) => twice(p, (s) => lump(p, [s * x, y, z], [r, r * .8, r], DARK));
export function beaked(p, pts, r, flat) { H(p, pipe(pts.map(([x, y, z]) => [x, y + .02, z]), r, { n: 10, seg: 10, flat, front: [0, 1, 0] }), HORN); H(p, pipe(pts.map(([x, y, z], i) => [x, y - .035, z - i * .02]), r.map((q) => q * .85), { n: 10, seg: 10, flat: flat * .7, front: [0, 1, 0] }), HORN, { jaw: 1 }); twice(p, (s) => lump(p, [s * r[0] * .5, pts[0][1] + r[0] * .55, lerp(pts[0][2], pts[1][2], .5)], [.012, .01, .025], DARK)); }
Object.assign(KIN, {
  /** a white face with a band through each eye */
  badgerhead: (p) => { beastHead(p, { lumps: [egg(0, .54, -.06, .33, .28, .36), egg(.17, .36, .04, .17, .17, .22, .12), limb([0, .43, .12], [0, .27, .64], .19, .07, .16, 1.05), limb([0, .23, .12], [0, .19, .5], .1, .045, .03), egg(0, .1, -.02, .2, .2, .18, .14)], light: (x, y, z) => x < .075 - z * .03 || y < .335 - z * .05, lip: [[0, .2, .63], [.035, .19, .54], [.08, .2, .42]], lipR: .008 }); H(p, ball(.055, .042, .042).translate(0, .3, .7), m('dark', 'plain')); },
  horsehead: (p) => { beastHead(p, { lumps: [egg(0, .62, -.08, .26, .29, .33), egg(.14, .4, -.02, .13, .24, .24, .12), browed(.16, .64, .14, .085), limb([0, .52, .12], [0, .2, .66], .165, .1, .12, .95), limb([0, .3, .08], [0, .1, .56], .12, .07, .05, 1), egg(0, .1, -.05, .2, .24, .22, .14)], light: (x, y, z) => z > .62 - y * .3, lip: [[0, .085, .7], [.05, .095, .66], [.09, .13, .56], [.11, .17, .46]] }); nostrils(p, .055, .235, .745); },
  deerhead: (p) => { beastHead(p, { lumps: [egg(0, .6, -.07, .27, .28, .33), egg(.14, .4, .0, .13, .2, .2, .12), browed(.17, .62, .15, .08), limb([0, .47, .14], [0, .27, .6], .145, .07, .12, .95), limb([0, .28, .1], [0, .2, .52], .1, .05, .04, 1), egg(0, .1, -.04, .18, .22, .19, .14)], light: (x, y, z) => y < .3 && z > .0 || z > .6, nose: [.3, .66, .05, .036], lip: [[0, .195, .63], [.045, .2, .57], [.08, .225, .44], [.11, .25, .34]] }); },
  goathead: (p) => { KIN.deerhead(p); H(p, pipe([[0, .15, .5], [0, .02, .5], [0, -.12, .44]], [.05, .045, .004], { n: 8, seg: 8 }), plain('inner'), { jaw: 1 }); },
  crochead: (p) => { beastHead(p, { lumps: [egg(0, .5, -.1, .29, .22, .34), egg(.18, .38, -.02, .14, .15, .22, .12), egg(.17, .63, .06, .09, .09, .12, .06), limb([0, .4, .1], [0, .3, .86], .18, .1, .1, 1.35), egg(0, .37, .84, .1, .07, .1, .06), limb([0, .24, .08], [0, .2, .8], .13, .07, .03, 1.45), egg(0, .1, -.06, .24, .22, .24, .14)], light: (x, y, z) => y < .27 && z > -.15, lip: [[0, .255, .95], [.1, .255, .84], [.14, .26, .6], [.2, .285, .32], [.24, .33, .1]] }); twice(p, (s) => { lump(p, [s * .05, .435, .86], [.02, .014, .02], DARK); for (const z of [.8, .68, .56, .44]) H(p, pipe([[s * (.115 + (.8 - z) * .13), .285, z], [s * (.12 + (.8 - z) * .13), .2, z + .008]], [.018, .002], { n: 4, seg: 6 }), plain('linen')); }); },
  apehead: (p) => { beastHead(p, { lumps: [egg(0, .6, -.1, .33, .36, .36), egg(0, .8, -.12, .16, .2, .3, .12), egg(.19, .4, .06, .16, .2, .2, .12), browed(.15, .62, .24, .11), egg(0, .63, .26, .22, .07, .1, .06), limb([0, .38, .16], [0, .3, .38], .2, .165, .12, 1.15), egg(0, .1, -.04, .26, .26, .26, .14)], light: (x, y, z) => z > .1 && y < .6 && x < .27 && y > .12, lip: [[0, .27, .55], [.08, .265, .52], [.15, .28, .42], [.19, .31, .3]] }); nostrils(p, .035, .4, .5, .024); twice(p, (s) => lump(p, [s * .35, .54, -.04], [.045, .085, .06], plain('inner'))); },
  gooseheads: (p) => { beastHead(p, { lumps: [egg(0, .55, -.05, .27, .28, .33), egg(.1, .42, .06, .15, .17, .19, .12), browed(.12, .6, .18, .07), limb([0, .46, .18], [0, .43, .36], .13, .1, .1), egg(0, .1, -.04, .17, .22, .18, .14)], light: () => false }); beaked(p, [[0, .47, .34], [0, .44, .52], [0, .4, .7]], [.11, .085, .05], .55); },
});
/** a snout in the middle of a round head, for the small ones: how far it stands out, how thick it is in front */
const muzzled = (len, tip, wide = 1) => [limb([0, .42, .12], [0, .3, .3 + len], .17, tip, .15, wide), limb([0, .23, .12], [0, .2, .24 + len * .8], .11, tip * .6, .035, wide)];
const button = (p, y, z, r = .045, mat = DARK) => H(p, ball(r, r * .8, r * .8).translate(0, y, z), mat);
const NECK = egg(0, .1, -.02, .19, .2, .18, .14);
const LEAF = (v) => Math.sin(PI * Math.min(1, v * .93 + .04)) ** .7, ROUND = (v) => Math.sqrt(Math.max(0, 1 - (v * 1.6 - .6) ** 2));
const earPair = (p, pts, side, w, shape, cup = -.4) => twice(p, (s) => { const S = [side[0], side[1] * s, side[2] * s]; H(p, blade(flip(pts, s), S, w, { cup, shape, nu: 8, nv: 12 }), plain('fur')); H(p, blade(flip(pts.map(([x, y, z], i) => [x, y + (i ? 0 : .02), z]), s), S, w * .64, { cup: cup * 1.1, shape, nu: 8, nv: 12, lift: .012 }), plain('inner')); });
Object.assign(KIN, {
  /** a long pointed face; the quills start behind it */
  hedgehoghead: (p) => { beastHead(p, { lumps: [egg(0, .53, -.05, .34, .31, .35), egg(.17, .37, .08, .17, .17, .2, .12), ...muzzled(.34, .04), NECK], light: () => false, lip: [[0, .2, .5], [.035, .2, .44], [.08, .22, .34]], lipR: .007 }); button(p, .31, .67, .05); },
  /** quills in rows over the crown and down the back of the head, longest at the back */
  quills: (p) => { for (let i = 0; i < 9; i++) { const a = .78 - i * .36, n = 5 + Math.round(8 * Math.sin((i + 1) / 10 * PI)), y0 = .52 + Math.sin(a + .75) * .06; for (let k = 0; k < n; k++) { const u = ((k + (i % 2) * .5) / (n - .5) - .5) * PI * .98, c = Math.cos(u), x = Math.sin(u) * .37, up = Math.cos(a) * c, back = Math.sin(a) * c, l = .15 + .025 * i * (i < 6 ? 1 : .8) + .025 * Math.sin(k * 5 + i * 3), at = [x * .9, y0 + up * .33, back * .36 - .06], d = [Math.sin(u) * .9, up * .8 + .1, back * .9 - .62], q = Math.hypot(...d); H(p, pipe([at, at.map((v, j) => v + d[j] / q * l * .55), at.map((v, j) => v + d[j] / q * l * 1.25)], [.052, .036, .003], { n: 3, seg: 5 }), m('fur', 'tipped', 'horn')); } } },
  rabbithead: (p) => { beastHead(p, { lumps: [egg(0, .56, -.05, .31, .32, .35), egg(.17, .36, .08, .17, .17, .2, .12), browed(.14, .62, .2, .08), limb([0, .44, .16], [0, .32, .44], .15, .085, .12), egg(.055, .265, .43, .075, .06, .07, .045), egg(0, .185, .36, .07, .05, .08, .05), NECK], light: (x, y, z) => z > .05 && y < .3 - .2 * Math.max(0, x - .12), lip: [[0, .235, .49], [.03, .215, .48], [.08, .22, .42]], lipR: .007 }); button(p, .335, .505, .034, plain('inner')); for (const s of [-1, 1]) H(p, ball(.018, .035, .008).translate(s * .019, .185, .465), plain('linen')); whiskers(p, .265, .47, .06, .26); },
  squirrelhead: (p) => { beastHead(p, { lumps: [egg(0, .56, -.05, .32, .32, .35), egg(.18, .36, .09, .19, .18, .2, .12), ...muzzled(.06, .1), egg(.07, .27, .3, .08, .07, .08, .05), NECK], light: (x, y, z) => z > .0 && y < .27 + .05 * x, lip: [[0, .225, .39], [.035, .21, .375], [.09, .22, .31]], lipR: .007 }); button(p, .335, .425, .032); whiskers(p, .27, .36, .07, .24); },
  otterhead: (p) => { beastHead(p, { lumps: [egg(0, .5, -.06, .36, .28, .37), egg(.19, .35, .07, .18, .17, .22, .12), limb([0, .4, .18], [0, .33, .4], .17, .11, .12, 1.15), egg(.075, .27, .4, .095, .075, .085, .05), egg(0, .18, .34, .09, .055, .09, .05), NECK], light: (x, y, z) => z > .0 && y < .33, lip: [[0, .235, .48], [.045, .21, .47], [.11, .215, .4], [.16, .235, .32]] }); button(p, .365, .495, .055); whiskers(p, .28, .46, .09, .3); },
  /** all snout, the eyes hardly there */
  molehead: (p) => { beastHead(p, { lumps: [egg(0, .5, -.06, .35, .31, .37), egg(.16, .35, .06, .18, .18, .22, .12), ...muzzled(.36, .06), NECK], light: (x, y, z) => z > .56, lip: [[0, .19, .52], [.04, .195, .45], [.09, .21, .34]], lipR: .007 }); button(p, .3, .69, .058, plain('inner')); whiskers(p, .25, .55, .05, .2); },
  raccoonhead: (p) => { beastHead(p, { lumps: [egg(0, .55, -.05, .35, .31, .36), egg(.21, .36, .05, .18, .18, .19, .14), browed(.14, .6, .21, .085), ...muzzled(.27, .06), NECK], light: (x, y, z) => z > -.02 && (Math.abs(y - (.655 - x * .28)) < .038 || (y < .335 && z > .05)), lip: [[0, .2, .51], [.035, .195, .46], [.09, .21, .36]] }); button(p, .33, .605, .046); },
  /** a square muzzle with lips that hang a little */
  doghead: (p) => { beastHead(p, { lumps: [egg(0, .58, -.06, .32, .31, .35), egg(.17, .38, .04, .16, .18, .2, .12), browed(.14, .62, .2, .085), limb([0, .4, .16], [0, .33, .52], .15, .105, .11, 1.05), egg(.055, .245, .47, .08, .085, .1, .05), limb([0, .22, .12], [0, .185, .42], .11, .06, .035), NECK], light: (x, y, z) => (y < .3 && z > .0) || (x < .05 && y > .38 && z > .12) || z > .5, nose: [.395, .6, .058, .042], lip: [[0, .225, .565], [.05, .19, .54], [.1, .19, .44], [.14, .23, .3]] }); },
  pighead: (p) => { beastHead(p, { lumps: [egg(0, .56, -.06, .35, .33, .36), egg(.21, .34, .08, .21, .2, .22, .14), browed(.15, .62, .2, .08), limb([0, .4, .16], [0, .33, .46], .17, .125, .12, 1.05), limb([0, .22, .12], [0, .19, .38], .13, .08, .035, 1.05), NECK], light: () => false, lip: [[0, .19, .43], [.07, .19, .41], [.14, .22, .32]] }); H(p, new THREE.CylinderGeometry(.135, .13, .07, 24).rotateX(PI / 2).translate(0, .335, .575), plain('inner')); twice(p, (s) => lump(p, [s * .05, .335, .612], [.024, .036, .008], DARK)); },
  sheephead: (p) => { beastHead(p, { lumps: [egg(0, .58, -.07, .28, .28, .33), egg(.14, .39, .02, .13, .2, .2, .12), browed(.17, .6, .15, .08), limb([0, .46, .14], [0, .28, .5], .15, .095, .12), limb([0, .27, .1], [0, .2, .42], .1, .06, .04), NECK], light: () => false, nose: [.315, .575, .045, .032], lip: [[0, .2, .53], [.045, .205, .49], [.085, .23, .38]] }); },
  /** curls close round the head and down the neck */
  fleece: (p) => { for (let i = 0; i < 70; i++) { const y = 1 - (i + .5) / 70 * 1.75, a = i * 2.39996, r = Math.sqrt(Math.max(0, 1 - y * y)), x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > .5 && y < .62) continue; H(p, ball(.105, .1, .1), plain('fur'), { at: [x * .32 * p.hs, (.56 + y * .33) * p.hs, (z * .33 - .08) * p.hs] }); } },
  beaverhead: (p) => { KIN.otterhead(p); twice(p, (s) => H(p, ball(.034, .075, .014).translate(s * .036, .15, .455), plain('horn'))); },
  duckhead: (p) => { beastHead(p, { lumps: [egg(0, .57, -.05, .3, .32, .34), egg(.12, .42, .08, .17, .18, .19, .12), limb([0, .46, .18], [0, .42, .34], .14, .11, .1), NECK], light: () => false }); beaked(p, [[0, .44, .33], [0, .4, .52], [0, .39, .7]], [.12, .125, .1], .4); },
  henhead: (p) => { beastHead(p, { lumps: [egg(0, .57, -.05, .27, .32, .31), egg(.11, .42, .06, .15, .17, .18, .12), NECK], light: () => false }); beaked(p, [[0, .46, .28], [0, .44, .4], [0, .39, .52]], [.085, .06, .006], .8); for (const [z, h] of [[.14, .1], [.02, .15], [-.1, .13], [-.21, .09]]) H(p, ball(.03, h, .075), plain('glow'), { at: [0, .9 * p.hs + h * .25, z * p.hs] }); twice(p, (s) => H(p, ball(.03, .08, .035), plain('glow'), { at: [s * .04 * p.hs, .24 * p.hs, .33 * p.hs] })); },
  // ears of their sizes
  smallears: (p) => earPair(p, [[.24, .76, -.02], [.31, .86, -.03], [.36, .94, -.05]], [1, -.6, 0], .1, ROUND),
  lowears: (p) => earPair(p, [[.29, .6, -.04], [.35, .67, -.05], [.4, .73, -.07]], [1, -.8, 0], .075, ROUND),
  tuftedears: (p) => { earPair(p, [[.2, .8, -.02], [.27, .98, -.02], [.31, 1.14, -.05]], [1, -.3, 0], .1, LEAF); twice(p, (s) => H(p, pipe([[s * .29, 1.06, -.04], [s * .33, 1.2, -.06], [s * .33, 1.32, -.1]], [.03, .022, .003], { n: 5, seg: 6 }), plain('fur'))); },
  floppyears: (p) => earPair(p, [[.24, .82, -.03], [.42, .8, .0], [.47, .58, .05], [.44, .34, .08]], [0, 0, 1], .13, (v) => (.62 + .38 * Math.sin(v * PI)) * (1 - v ** 6), .4),
  pigears: (p) => earPair(p, [[.22, .82, .04], [.32, .96, .1], [.36, .92, .24]], [1, -.3, 0], .13, (v) => (1 - v ** 2) ** .8, -.3),
  sideears: (p) => earPair(p, [[.26, .7, -.04], [.44, .7, -.05], [.62, .62, -.05]], [0, 1, .3], .09, LEAF, .5),
  // tails of theirs
  /** a plume as broad as the back, up behind the shoulders and rolled back at the top; one color, so it is no fox's */
  squirreltail: (p) => p.add('body', pipe([[0, -.04, -.1], [0, -.08, -.28], [0, .14, -.42], [0, .46, -.4], [0, .78, -.4], [0, .96, -.54], [0, .92, -.72], [0, .78, -.72]], [.04, .1, .17, .2, .19, .17, .12, .02], { n: 26, seg: 14, sway: .5, front: [0, 1, 0] }), plain('fur'), { bone: 'tail' }),
  thicktail: (p) => p.add('body', pipe([[0, -.02, -.06], [0, -.2, -.26], [.03, -.46, -.42], [.08, -.66, -.6]], [.09, .085, .06, .01], { n: 14, seg: 10, sway: .7, front: [0, 1, 0] }), plain('skin'), { bone: 'tail' }),
  paddletail: (p) => p.add('body', blade([[0, -.05, -.08], [0, -.3, -.24], [0, -.6, -.38], [0, -.8, -.46]], [1, 0, 0], .14, { cup: .05, shape: (v) => (.35 + .65 * Math.min(1, v * 2.2)) * Math.sqrt(Math.max(0, 1 - v ** 5)), nu: 8, nv: 10 }), plain('dark'), { bone: 'tail' }),
  horsetail: (p) => p.add('body', pipe([[0, .02, -.08], [0, -.04, -.22], [.02, -.4, -.3], [.03, -.72, -.28]], [.035, .05, .055, .008], { n: 14, seg: 9, sway: .8, front: [0, 1, 0] }), plain('hair'), { bone: 'tail' }),
  neckmane: (p) => { for (let i = 0; i < 9; i++) { const a = .55 - i * .3, y = .58 + Math.cos(a) * .32, z = Math.sin(a) * .34 - .08; H(p, pipe([[0, y, z], [.05, y + .06, z - .07], [.12, y - .1, z - .13], [.13, y - .24, z - .12]], [.05, .06, .05, .005], { n: 6, seg: 6 }), plain('hair')); } },
});
for (const [k, up] of Object.entries({ badger: 0, horse: .05, deer: .05, goat: .04, croc: .06, ape: 0, hedgehog: 0, rabbit: .02, squirrel: .01, otter: 0, mole: 0, raccoon: 0, dog: .02, pig: 0, sheep: .02, beaver: 0, duck: .05, hen: .05 })) KIN[k + 'person'] = lifted(up, KIN[k + 'head']);

// ---------------------------------------------------------------- who they are
const ROUNDEYES = { eye: 'round', pupil: 'dark' }, BROWN = ['#5a3a28', '#3e2a22', '#6a4a2a'], little = (tall, headK = 1.2, wide = 1.1) => small(tall, wide, headK * 1.22);
const { beastfolk, birdfolk } = PEOPLES, old = beastfolk.variants, bird = (v, more) => ({ ...birdfolk.variants[v], horn: birdfolk.horn, fur: birdfolk.fur, ...more });
export const ANIMALS = {
  wolf: old.wolf, fox: { ...old.fox, tall: .92, headK: 1.06 }, cat: { ...old.cat, tall: .88, headK: 1.1 }, tiger: old.tiger, lion: old.lion, bear: old.bear, boar: old.boar, elephant: old.elephant,
  mouse: old.mouse, rat: { ...old.mouse, skin: ['#6a5e5a', '#4e464a', '#8a7a70'], tall: .8 },
  badger: { skin: ['#3c383e', '#46403f'], inner: ['#efe8dc'], fur: ['#8a8686', '#77747a'], head: 'badgerperson', add: ['smallears', 'ruff'], ...little(.86, 1.12, 1.2), face: { ...ROUNDEYES, size: .07 }, iris: BROWN },
  hedgehog: { skin: ['#d8bc98', '#c8a680', '#e0c8a8'], inner: ['#ecd8bc'], fur: ['#6a4c38', '#5a4236'], horn: ['#e4d2b0'], head: 'hedgehogperson', add: ['lowears', 'quills'], ...little(.72, 1.24, 1.14), face: ROUNDEYES, iris: BROWN },
  rabbit: { skin: ['#b89a7c', '#d8ccc0', '#8f8580', '#efe8e0'], inner: ['#f0dcd0'], head: 'rabbitperson', add: ({ r }) => [r() < .25 ? 'floppyears' : 'rabbitears', 'bobtail', 'ruff'], ...little(.82), face: ROUNDEYES, iris: BROWN },
  hare: { skin: ['#a88660', '#94785a'], inner: ['#ecdcc4'], head: 'rabbitperson', add: ['rabbitears', 'bobtail', 'ruff'], ...small(.94, .94, 1.27), face: ROUNDEYES, iris: AMBERS() },
  squirrel: { skin: ['#b4603a', '#a0563a', '#8a8486'], inner: ['#f2e4d0'], head: 'squirrelperson', add: ['tuftedears', 'squirreltail'], ...little(.74), face: ROUNDEYES, iris: BROWN },
  otter: { skin: ['#7a5a44', '#6a4e3e'], inner: ['#dcc6a8'], head: 'otterperson', add: ['lowears', 'thicktail'], ...little(.84, 1.1), face: { ...ROUNDEYES, size: .078 }, iris: BROWN },
  weasel: { skin: ['#a8693c', '#8a5a3c'], inner: ['#f4ead8'], head: 'otterperson', add: ['smallears', 'cattail'], ...small(.8, .9, 1.3), face: { ...ROUNDEYES, size: .074 }, iris: BROWN },
  beaver: { skin: ['#7a5238', '#8a6242'], inner: ['#b8906a'], horn: ['#e8a850'], head: 'beaverperson', add: ['lowears', 'paddletail'], ...little(.82, 1.14, 1.2), face: { ...ROUNDEYES, size: .072 }, iris: BROWN },
  mole: { skin: ['#4a444c', '#544a4a'], inner: ['#e0a8a0'], head: 'moleperson', add: ['ruff'], ...little(.74, 1.14, 1.16), face: { eye: 'bead', size: .042, pupil: 'dark' }, iris: ['#1e1a1e'] },
  raccoon: { skin: ['#5a565e', '#4c484e'], inner: ['#e4e0dc'], fur: ['#8c888e'], head: 'raccoonperson', add: ['smallears', 'ruff', 'ringtail'], ...little(.82, 1.12, 1.1), face: { ...ROUNDEYES, size: .08 }, iris: BROWN },
  dog: { skin: ['#b8834e', '#8a5e40', '#d8c4a0', '#5a4a44'], inner: ['#f0e4d0'], head: 'dogperson', add: ({ r }) => [r() < .6 ? 'floppyears' : 'smallears', 'ruff', 'cattail'], ...small(.94, 1.02, 1.24), face: ROUNDEYES, iris: BROWN },
  deer: { skin: ['#a87a4e', '#946a48'], inner: ['#ecdcc4'], horn: ['#a08058', '#8a6a48'], head: 'deerperson', add: ({ fem, kid }) => [...(fem || kid ? [] : ['antlers']), 'sideears'], ...small(1.03, .94, 1.18), face: { ...ROUNDEYES, eyeX: .2, size: .082 }, iris: BROWN },
  horse: { skin: ['#8a5c3c', '#5c463c', '#a89c90'], inner: ['#7a6a62'], hairs: ['#2a2426', '#4a3428', '#e0d8cc'], head: 'horseperson', add: ['horseears', 'neckmane', 'horsetail'], ...small(1.12, 1.1, 1.18), face: { ...ROUNDEYES, eyeX: .2, size: .078 }, iris: BROWN },
  donkey: { skin: ['#8a8286', '#766a66'], inner: ['#e0d8d0'], hairs: ['#3a3436'], head: 'horseperson', add: ['rabbitears', 'neckmane', 'cowtail'], ...small(.98, 1.06, 1.25), face: { ...ROUNDEYES, eyeX: .2, size: .08 }, iris: BROWN },
  camel: { skin: ['#c8a06a', '#b08a58'], inner: ['#ecdcc0'], hairs: ['#8a6840'], head: 'horseperson', add: ['lowears', 'neckmane', 'cowtail'], ...small(1.12, 1.06, 1.16), face: { ...ROUNDEYES, eyeX: .2, size: .08 }, iris: BROWN },
  goat: { skin: ['#d8d0c4', '#8a7260', '#5a4e4a'], inner: ['#e8dfd0'], horn: ['#a89878', '#6a5c50'], head: 'goatperson', add: ['goathorns', 'sideears'], ...small(.94, 1, 1.23), face: { eye: 'round', pupil: 'bar', eyeX: .2, size: .08 }, iris: AMBERS() },
  sheep: { skin: ['#5a504e', '#d8c8b4'], inner: ['#c8a898'], fur: ['#efe8da', '#e0d6c4'], head: 'sheepperson', add: ['fleece', 'sideears'], ...little(.88, 1.06, 1.16), face: { eye: 'round', pupil: 'bar', eyeX: .19, size: .078 }, iris: AMBERS() },
  pig: { skin: ['#e0a898', '#d89a8c', '#eab8a6'], inner: ['#d08a80'], fur: 'skin', head: 'pigperson', add: ['pigears'], ...small(.9, 1.24, 1.3), face: { ...ROUNDEYES, size: .07 }, iris: BROWN },
  cow: { skin: ['#efe6da', '#8a5a40', '#4a3e3c'], inner: ['#dca898'], horn: ['#e0d4b8'], head: 'bullhead', add: ['nubs', 'cowears', 'cowtail'], ...small(1.06, 1.2, 1.18), face: { ...ROUNDEYES, size: .08 }, iris: BROWN },
  monkey: { skin: ['#7a5a44', '#5a4640'], inner: ['#dcb898'], head: 'apeperson', add: ['cattail'], ...small(.84, 1, 1.3), face: { ...ROUNDEYES, size: .076, eyeX: .15, eyeY: .52 }, iris: BROWN },
  crocodile: { skin: ['#5f7a4c', '#6e7a50'], inner: ['#d8d0a0'], head: 'crocperson', add: ['scaletail'], ...small(1.08, 1.16, 1.18), face: { eye: 'round', pupil: 'slit', mark: 'scales', size: .07, eyeY: .6 }, iris: AMBERS() },
  duck: { skin: ['#efe8d8', '#8a6a4a', '#3a6a54'], inner: ['#efe6d4'], horn: ['#e8a03c'], fur: 'skin', head: 'duckperson', add: ['ruff', 'feathertail'], ...little(.78, 1.12, 1.12), face: { ...ROUNDEYES, eyeX: .19, size: .08 }, iris: BROWN },
  goose: { skin: ['#f0ece4', '#a8a09c'], inner: ['#efe6d4'], horn: ['#e8903c'], fur: 'skin', head: 'duckperson', add: ['ruff', 'feathertail'], ...small(.92, 1.08, 1.2), face: { ...ROUNDEYES, eyeX: .19, size: .078 }, iris: BROWN },
  hen: { skin: ['#b8683c', '#efe6d8', '#4a4048'], inner: ['#e8d0b0'], horn: ['#e8b050'], glow: ['#c8403a'], fur: 'skin', head: 'henperson', add: ['ruff', 'feathertail'], ...little(.78, 1.1, 1.16), face: { ...ROUNDEYES, eyeX: .18, size: .078 }, iris: ['#d87a30'] },
  hawk: bird('hawk'), owl: bird('owl', little(.84, 1.12)), crow: bird('crow', small(.9, .96, 1.06)), songbird: bird('songbird', little(.74, 1.16)),
  frog: { ...PEOPLES.frogfolk }, turtle: { ...PEOPLES.turtlefolk }, lizard: { ...PEOPLES.lizardfolk },
};
function AMBERS() { return ['#d89a2c', '#c8b030', '#c87a2c']; }
/** the same animal as a people of its own would lack: what is true of all of them */
PEOPLES.animalfolk = beast({ inner: ['#e8dcc8'], variants: ANIMALS });
