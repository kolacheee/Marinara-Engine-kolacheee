// @ts-nocheck
// The rest of the bestiary's beasts: most are a four-legged body (creatures.js quad) with proportions, a head and a few
// parts of their own. Loaded where every creature is wanted (the battle board), not with the towns.
import * as THREE from 'three';
import { FAUNA, HORNS, stretched } from './fauna.js';
import { BEAR, DOE, DONKEY, DRAGON, ELK, HIPPO, RAT, STAG, wingsOf } from './bases.js';
import { FORMS, along } from './form.js';
import { bone, hollow, lump as knob } from './anatomy.js';
import { SKULLS } from './skulls.js';
import { tortoiseshell } from './shell.js';
import { SMALL } from './small.js';
import { WILDS } from './wilds.js';
import { bushy, carapace, eased, leather, MIXED, nemes, plumed, secondHead, snakehead, spines } from './mixed.js';
import { ball, sheet, smooth } from './anime.js';
import { addBeasts, CREATURES, WORKSHOP } from './creatures.js';
import { KIN, TAILOR } from './folk.js';
import { SHAPES } from './peoples.js';
import { beaked, nostrils } from './animal-folk.js';
import { egg, limb } from './sculpt.js';
import { HEAVY } from './beast-motion.js';
/** where a lion's mane grows: from the withers and the breast forward, with a ragged edge */
const maned = (x, y, z) => { const e = .1 + .16 * smooth(.9, .5, y) + .025 * Math.sin(y * 23 + x * 9) + .015 * Math.sin(y * 51); return smooth(e, e + .1, z) * smooth(.42, .54, y - .12 * smooth(.25, .4, z) + .12 * smooth(.3, .2, z)); };

const { m, H, lerp } = TAILOR, { pipe, flip, beastHead, twice, lump, browed } = SHAPES, PI = Math.PI;
const { put, tie, quad, quadRig, mane, wing, QUADS, RIGS, K, SKIN, HORN, DARK } = WORKSHOP;
const plain = (slot) => m(slot, 'plain');

// ---------------------------------------------------------------- heads the peoples have no use for
Object.assign(KIN, {
  rexhead: (p) => { beastHead(p, { lumps: [egg(0, .56, -.1, .27, .3, .38), egg(.17, .42, .02, .14, .2, .26, .12), browed(.17, .7, .14, .09), limb([0, .5, .1], [0, .4, .66], .21, .15, .1, 1.05), limb([0, .22, .06], [0, .19, .58], .15, .095, .035, 1.15), egg(0, .1, -.08, .24, .28, .26, .14)], light: (x, y, z) => y < .26 && z > -.12, lip: [[0, .285, .8], [.1, .28, .7], [.155, .275, .5], [.2, .3, .24], [.22, .35, .06]] }); twice(p, (s) => { lump(p, [s * .07, .52, .77], [.02, .016, .02], DARK); for (const z of [.7, .58, .46, .34]) H(p, pipe([[s * (.12 + (.7 - z) * .14), .31, z], [s * (.125 + (.7 - z) * .14), .19, z + .01]], [.024, .002], { n: 4, seg: 6 }), plain('linen')); }); },
  hippohead: (p) => { beastHead(p, { lumps: [egg(0, .58, -.12, .28, .27, .34), egg(.13, .42, .0, .14, .18, .24, .12), browed(.17, .7, .06, .08), limb([0, .5, .06], [0, .4, .56], .19, .17, .1, 1.2), egg(.13, .42, .66, .12, .13, .13, .08), limb([0, .22, .06], [0, .19, .58], .14, .13, .05, 1.35), egg(0, .1, -.08, .24, .26, .24, .14)], light: (x, y, z) => y < .29 && z > -.1, lip: [[0, .285, .8], [.12, .275, .75], [.2, .27, .56], [.22, .3, .3], [.23, .34, .1]] }); nostrils(p, .1, .54, .72, .03); twice(p, (s) => { lump(p, [s * .17, .74, .15], [.075, .07, .07], SKIN); lump(p, [s * .2, .755, .2], [.036, .042, .032], DARK); lump(p, [s * .215, .775, .228], [.012, .012, .01], plain('linen')); for (const [x, z, l] of [[.12, .7, .13], [.05, .73, .07]]) H(p, pipe([[s * x, .2, z], [s * x * 1.1, .2 + l, z + .01]], [.03, .012], { n: 4, seg: 7 }), plain('linen'), { jaw: 1 }); }); },
  cranehead: (p) => { beastHead(p, { lumps: [egg(0, .55, -.05, .24, .25, .3), egg(.09, .44, .06, .14, .15, .17, .12), browed(.11, .59, .16, .065), limb([0, .48, .16], [0, .46, .32], .11, .07, .1), egg(0, .1, -.04, .14, .22, .15, .14)], light: (x, y) => y < .4 }); beaked(p, [[0, .48, .3], [0, .46, .6], [0, .42, .98]], [.065, .042, .004], .8); },
});

const horn = (list, slot) => (p) => { for (const [pts, r, two = 1] of list) for (const s of two ? [-1, 1] : [1]) H(p, pipe(flip(pts, s), r, { n: 12, seg: 9 }), slot ? plain(slot) : HORN); };
Object.assign(KIN, {
  fanears: (p) => twice(p, (s) => { for (const k of [0, 1]) H(p, sheet(18, 8, (u, v) => { const a = lerp(-.55, .62, u) * PI, r = v * (.62 + .1 * Math.sin(a * 1.5 + .6)); return [s * (.26 + Math.cos(a * .8) * r * .85), .56 + Math.sin(a) * r * .78 - .1 * v, -.02 - .32 * v + .06 * Math.sin(u * 9) * v + (k ? .012 : 0)]; }), plain(k ? 'inner' : 'skin')); }),
  sabres: horn([[[[.09, .27, .5], [.095, .08, .53], [.085, -.14, .46]], [.034, .026, .002]]]),
  rhinohead: (p) => { beastHead(p, { lumps: [egg(0, .56, -.1, .34, .31, .36), egg(.15, .4, .0, .14, .2, .24, .12), browed(.17, .62, .12, .08), limb([0, .46, .12], [0, .32, .56], .2, .155, .12, 1.05), limb([0, .22, .1], [0, .2, .5], .13, .1, .05, 1.1), egg(0, .1, -.04, .24, .26, .24, .14)], light: () => false, lip: [[0, .2, .69], [.08, .205, .64], [.14, .22, .48], [.17, .25, .32]] }); nostrils(p, .085, .34, .68, .026); },
  rhinohorns: horn([[[[0, .4, .62], [0, .58, .72], [0, .86, .72]], [.1, .07, .004], 0], [[[0, .53, .4], [0, .64, .44], [0, .76, .44]], [.07, .045, .004], 0]]),
  mammothtusks: horn([[[[.13, .2, .3], [.27, -.12, .5], [.32, -.28, .8], [.22, -.2, 1.08], [.08, .02, 1.2]], [.06, .058, .05, .036, .004]]]),
  tricera: (p) => { horn([[[[.17, .7, .16], [.24, .86, .42], [.24, .92, .82]], [.085, .06, .004]], [[[0, .44, .56], [0, .54, .64], [0, .66, .66]], [.06, .04, .004], 0]])(p); H(p, sheet(40, 7, (u, v) => { const a = lerp(-.68, .68, u) * PI, r = lerp(.26, .86 + .025 * Math.cos(u * 75), v); return [Math.sin(a) * r, .5 + Math.cos(a) * r * .9, -.02 - v * .42 + .12 * Math.abs(Math.sin(a)) * v]; }), m('fur', 'membrane')); for (let i = 0; i < 13; i++) { const a = lerp(-.66, .66, i / 12) * PI, at = (r, z) => [Math.sin(a) * r, .5 + Math.cos(a) * r * .9, z + .12 * Math.abs(Math.sin(a))]; H(p, pipe([at(.8, -.42), at(.98, -.48)], [.06, .004], { n: 4, seg: 6 }), HORN); } },
  crownhorns: horn([[[[.2, .8, -.02], [.42, 1.0, -.06], [.5, 1.06, .3]], [.085, .065, .005]]]),
});

// ---------------------------------------------------------------- coats
const wave = (v, k, a = 1) => Math.sin(v * k) * a, dots = (x, y, z, k = 13) => Math.sin(x * k * 1.3 + z * k + 1.1) * Math.sin(y * k * 1.2 + 2.3) * Math.sin(z * k * 1.1 - x * k + .6);
const COAT = {
  plain: () => 'skin',
  belly: (low, slot = 'inner') => (x, y, z) => (y < low && Math.abs(x) < .16 ? slot : 'skin'),
  striped: (low, k = 24) => (x, y, z) => (y < low && Math.abs(x) < .12 ? 'inner' : Math.sin(z * k + wave(y, 14, 1.1) + Math.abs(x) * 5) > .62 ? 'dark' : 'skin'),
  spotted: (low, k = 17) => (x, y, z) => (y < low && Math.abs(x) < .12 ? 'inner' : dots(x, y, z, k) > .24 ? 'dark' : 'skin'),
};
/** a cat's or a dog's loose tail */
const whip = (y, z, l, r, tip = 1, up = 0) => ({ pts: [[0, y, z], [0, y - .02 + up * .3, z - l * .3], [0, y - l * .22 + up * .7, z - l * .56], [0, y - l * .3 + up, z - l * .8], [0, y - l * .2 + up * 1.3, z - l]], r: [r * 1.2, r, r * .92, r * .9 * tip, r * .16 * tip] });

Object.assign(QUADS, {
  cat: { h: .34, len: .34, chest: .085, waist: .075, hip: .085, leg: .021, stance: .05, head: 'cathead', parts: ['catears'], headS: .58, headAt: [0, .42, .27], headRot: [.05, 0, 0], neckR: .055, stride: .04, sock: 'inner', colour: COAT.belly(.24), tail: whip(.31, -.2, .34, .019, 1, .22) },
  lion: { form: 'lion', skull: 'bigcat', h: .92, len: .62, chest: .24, waist: .2, hip: .2, leg: .05, stance: .1, hairline: .45, face: 'top', headL: .44, headS: 1.2, headAt: [0, .8, .42], headRot: [.42, 0, 0], neckR: .15, claws: .15, pawK: 1.15,
    paint: (x, y, z, leg) => (maned(x, y, z) > .1 && leg < .75 ? ['fur', 'top', smooth(.24, .62, z + .05 * Math.sin(y * 40) + .03 * Math.sin(y * 91 + x * 30)) * smooth(.45, .75, y)] : ((t) => ['skin', t > .03 ? 'inner' : 'skin', t])(Math.max(.9 * smooth(.6, .47, y) * (1 - leg) * smooth(.13, .06, Math.abs(x)) * smooth(-.3, -.2, z), .55 * leg * smooth(.5, .1, y)))),
    fur: (x, y, z, hx, hy, hz) => (hz > .47 ? .011 * smooth(.98, .8, hz) : z > .16 && y > .5 ? .17 * maned(x * .92, y * .92, z * .92) * (hz > .1 ? smooth(.47, .3, hz) * .75 + .1 : 1) : 0),
    flow: (x, y, z) => (z > .12 && y > .4 ? [...flowing(x, y, z), 1] : null),
    tail: { pts: [[0, .8, -.4], [0, .74, -.5], [0, .56, -.58], [0, .36, -.64], [0, .25, -.72], [0, .2, -.8]], r: [.03, .024, .019, .016, .036, .004], slot2: 'fur' } },
  bigcat: { h: .84, len: .94, chest: .21, waist: .16, hip: .19, leg: .055, thigh: 1.08, stance: .125, head: 'bigcathead', parts: ['roundears'], headS: 1.22, headAt: [0, .94, .74], headRot: [.12, 0, 0], neckR: .13, claws: .35, colour: COAT.striped(.62), legs: (x, y, z) => (y < .14 ? 'inner' : Math.sin(y * 34 + z * 6) > .66 ? 'dark' : 'skin'), tail: whip(.76, -.6, .84, .03) },
  panther: { h: .8, len: .92, chest: .18, waist: .14, hip: .17, leg: .046, thigh: 1.08, stance: .11, head: 'bigcathead', parts: ['roundears'], headS: .92, headAt: [0, .9, .7], headRot: [.12, 0, 0], neckR: .11, claws: .35, tail: whip(.72, -.58, .86, .026) },
  leopard: { h: .8, len: .92, chest: .18, waist: .14, hip: .17, leg: .046, thigh: 1.08, stance: .11, head: 'bigcathead', parts: ['roundears'], headS: .92, headAt: [0, .9, .7], headRot: [.12, 0, 0], neckR: .11, claws: .35, colour: COAT.spotted(.6, 27), tail: whip(.72, -.58, .86, .026) },
  fox: { h: .42, len: .42, chest: .095, waist: .07, hip: .085, leg: .021, stance: .055, head: 'foxhead', parts: ['foxears'], headS: .62, headLong: 1.16, headAt: [0, .5, .36], headRot: [.12, 0, 0], neckR: .06, colour: (x, y, z) => (y < .3 && Math.abs(x) < .07 || (z > .2 && y < .4 && Math.abs(x) < .07) ? 'inner' : 'skin'), legs: (x, y) => (y < .2 ? 'dark' : 'skin'), sock: 'dark', tail: { pts: [[0, .38, -.25], [0, .34, -.36], [0, .27, -.5], [0, .26, -.62], [0, .32, -.74]], r: [.025, .06, .085, .065, .006], slot2: 'inner' } },
  horse: { form: 'horse', skull: 'horse', h: 1.36, len: .62, chest: .3, waist: .28, hip: .29, leg: .036, stance: .1, foot: 'hoof', headL: .585, headS: 1.5, headAt: [0, 1.6, .81], headRot: [.86, 0, 0], neckR: .15, stride: .05, pace: 1.1,
    paint: (x, y, z, leg) => z < -.55 && y > .5 ? ['fur', 'fur', 1] : ['skin', 'fur', leg * smooth(.72, .46, y)], tail: { pts: [[0, 1.2, -.5], [0, 1.17, -.61], [0, .96, -.71], [0, .72, -.74], [0, .5, -.74]], r: [.026, .034, .034, .03, .01], slot2: 'fur' } },
  deer: { h: 1.0, len: .8, chest: .19, waist: .16, hip: .185, leg: .031, thigh: 1.15, stance: .09, foot: 'hoof', head: 'deerhead', parts: ['cowears', 'antlers'], headS: 1.12, headLong: 1.1, headAt: [0, 1.42, .64], headRot: [.16, 0, 0], neckR: .095, stride: .07, colour: (x, y, z) => (y < .76 && Math.abs(x) < .1 || z < -.5 && Math.abs(x) < .09 ? 'inner' : 'skin'), tail: { pts: [[0, .9, -.55], [0, .88, -.64], [0, .8, -.68]], r: [.03, .045, .005], slot: 'inner' } },
  elk: { h: 1.25, len: 1.0, chest: .27, waist: .22, hip: .24, leg: .042, thigh: 1.15, stance: .12, foot: 'hoof', head: 'deerhead', parts: ['cowears', 'antlers'], headS: 1.45, headLong: 1.1, headAt: [0, 1.68, .82], headRot: [.2, 0, 0], neckR: .14, stride: .08, hump: 1, colour: (x, y, z) => (z > .28 && y > .8 ? 'fur' : z < -.62 && Math.abs(x) < .12 ? 'inner' : 'skin'), legs: (x, y) => (y < .5 ? 'fur' : 'skin'), tail: { pts: [[0, 1.12, -.68], [0, 1.08, -.76], [0, 1.0, -.8]], r: [.035, .05, .005], slot: 'inner' } },
  goat: { h: .74, len: .62, chest: .19, waist: .18, hip: .18, leg: .031, thigh: 1.05, stance: .09, foot: 'hoof', head: 'goathead', parts: ['cowears', 'goathorns'], headS: .85, headAt: [0, 1.0, .5], headRot: [.24, 0, 0], neckR: .095, stride: .05, tail: { pts: [[0, .74, -.42], [0, .8, -.48], [0, .8, -.54]], r: [.03, .035, .004] } },
  ram: { h: .74, len: .6, chest: .2, waist: .2, hip: .2, leg: .033, stance: .1, foot: 'hoof', head: 'deerhead', parts: ['cowears', 'ramhorns'], headS: .85, headAt: [0, .92, .54], headRot: [.24, 0, 0], neckR: .11, stride: .05, legs: () => 'dark' },
  bull: { slim: .74, tuck: .3, h: 1.2, len: 1.12, chest: .37, waist: .32, hip: .31, leg: .066, stance: .17, foot: 'hoof', head: 'bullhead', parts: ['cowears', 'bullhorns'], headS: 1.75, headLong: 1.1, headAt: [0, 1.16, 1.06], headRot: [.3, 0, 0], neckR: .22, hump: 1, stride: .07, tail: { pts: [[0, 1.04, -.72], [0, .96, -.8], [0, .7, -.82], [0, .46, -.8], [0, .36, -.79]], r: [.03, .02, .018, .04, .005], slot2: 'dark' } },
  camel: { h: 1.42, len: 1.05, chest: .29, waist: .26, hip: .25, leg: .052, stance: .14, foot: 'hoof', head: 'horsehead', parts: ['roundears'], headS: 1.4, headLong: 1.1, headAt: [0, 1.92, 1.08], headRot: [-.05, 0, 0], neckR: .12, stride: .08, tail: { pts: [[0, 1.2, -.66], [0, 1.0, -.74], [0, .78, -.74], [0, .7, -.73]], r: [.03, .02, .035, .004], slot2: 'fur' } },
  rhino: { slim: .86, tuck: .1, h: 1.3, len: 1.35, chest: .42, waist: .42, hip: .39, leg: .1, stance: .2, foot: 'hoof', head: 'rhinohead', parts: ['cowears', 'rhinohorns'], headS: 2.3, headAt: [0, 1.12, 1.3], headRot: [.36, 0, 0], neckR: .26, stride: .06, tail: { pts: [[0, 1.0, -.92], [0, .86, -1.0], [0, .66, -1.0], [0, .6, -1.0]], r: [.035, .022, .035, .005], slot2: 'dark' } },
  elephant: { slim: .86, tuck: .15, h: 1.75, len: 1.35, chest: .55, waist: .52, hip: .5, leg: .135, stance: .27, foot: 'hoof', head: 'elephanthead', parts: ['fanears'], headS: 2.9, headAt: [0, 2.0, 1.3], headRot: [.05, 0, 0], neckR: .34, stride: .07, tail: { pts: [[0, 1.4, -1.05], [0, 1.15, -1.14], [0, .85, -1.13], [0, .74, -1.12]], r: [.045, .03, .05, .005], slot2: 'dark' }, pace: .8 },
  triceratops: { slim: .84, tuck: .2, h: 1.3, len: 1.35, chest: .44, waist: .42, hip: .44, leg: .11, stance: .24, rump: .1, foot: 'hoof', head: 'turtlehead', parts: ['tricera'], headS: 2.5, headAt: [0, 1.08, 1.3], headRot: [.24, 0, 0], neckR: .27, stride: .06, colour: COAT.belly(.75), tail: { pts: [[0, 1.16, -.85], [0, .98, -1.2], [0, .72, -1.55], [0, .5, -1.85], [0, .42, -2.1]], r: [.32, .24, .15, .08, .012] } },
  croc: { slim: 1.1, tuck: 0, keen: .5, h: .4, len: .95, chest: .19, waist: .2, hip: .18, leg: .05, stance: .25, head: 'crochead', headS: 1.15, headAt: [0, .36, .74], headRot: [.06, 0, 0], neckR: .15, claws: .5, stride: .1, colour: (x, y) => (y < .2 ? 'inner' : 'skin'), tail: { pts: [[0, .3, -.58], [.02, .25, -.9], [.08, .18, -1.22], [.05, .12, -1.5], [-.06, .09, -1.74]], r: [.17, .125, .085, .05, .01] }, moves: { roar: null } },
  lizard: { slim: .95, tuck: .1, h: .3, len: .56, chest: .1, waist: .11, hip: .105, leg: .027, stance: .15, head: 'lizardhead', headS: .72, headLong: 1.2, headAt: [0, .34, .46], headRot: [.05, 0, 0], neckR: .075, claws: .6, stride: .06, colour: (x, y, z) => (y < .16 ? 'inner' : Math.sin(z * 26) > .75 ? 'fur' : 'skin'), tail: { pts: [[0, .24, -.34], [.03, .18, -.56], [.12, .11, -.76], [.1, .06, -.96], [-.04, .05, -1.1]], r: [.09, .064, .042, .024, .005] } },
  frog: { hops: 1, h: .27, len: .36, chest: .13, waist: .15, hip: .12, leg: .03, thigh: 1.5, stance: .17, rump: .0, slim: 1.2, tuck: 0, keen: .6, head: 'froghead', headS: .92, headAt: [0, .33, .27], headRot: [-.12, 0, 0], neckR: .12, claws: 0, stride: .06, colour: (x, y, z) => (y < .13 + .1 * Math.max(0, z) && Math.abs(x) < .13 ? 'inner' : dots(x, y, z, 15) > .22 ? 'fur' : 'skin') },
  tortoise: { slim: 1, tuck: 0, h: .62, len: .8, chest: .2, waist: .2, hip: .2, leg: .085, stance: .3, head: 'turtlehead', headS: 1.35, headAt: [0, .6, .86], headRot: [.05, 0, 0], neckR: .13, claws: .5, stride: .05, tail: { pts: [[0, .34, -.6], [0, .25, -.8], [0, .16, -.98]], r: [.1, .06, .005] }, pace: .7 },
  ape: { slim: .92, tuck: .5, h: 1.02, len: .66, chest: .3, waist: .23, hip: .22, leg: .075, thigh: 1.0, stance: .24, rump: -.22, head: 'apehead', headS: 1.5, headAt: [0, 1.1, .56], headRot: [.05, 0, 0], neckR: .19, claws: 0, stride: .08, hump: 1, colour: (x, y, z) => ((z + .22) ** 2 + (y - 1.12) ** 2 * .7 < .062 - x * x * .4 ? 'fur' : 'skin') },
  badger: { slim: .98, tuck: .1, h: .32, len: .46, chest: .13, waist: .14, hip: .135, leg: .032, stance: .1, head: 'badgerhead', parts: ['roundears'], headS: .72, headAt: [0, .34, .42], headRot: [.16, 0, 0], neckR: .1, claws: .8, sock: 'dark', legs: () => 'dark', colour: (x, y) => (y < .2 ? 'dark' : 'skin'), tail: { pts: [[0, .28, -.32], [0, .26, -.42], [0, .22, -.5]], r: [.04, .05, .006] } },
  weasel: { h: .24, len: .5, chest: .07, waist: .066, hip: .072, leg: .017, stance: .05, head: 'mousehead', parts: ['roundears'], headS: .46, headAt: [0, .33, .36], headRot: [.1, 0, 0], neckR: .06, stride: .05, colour: (x, y, z) => (y < .15 || z > .24 && y < .26 ? 'inner' : 'skin'), tail: { pts: [[0, .2, -.28], [0, .18, -.4], [0, .17, -.52], [0, .2, -.64]], r: [.025, .035, .035, .005], slot2: 'dark' } },
  hare: { hops: 1, tuck: .45, h: .28, len: .3, chest: .075, waist: .085, hip: .115, leg: .02, thigh: 1.5, stance: .062, rump: .05, head: 'mousehead', parts: ['rabbitears'], headS: .55, headAt: [0, .31, .29], headRot: [.02, 0, 0], neckR: .055, stride: .06, colour: COAT.belly(.18), tail: { pts: [[0, .32, -.21], [0, .35, -.26], [0, .36, -.29]], r: [.035, .05, .01], slot: 'inner' } },
  squirrel: { hops: 1, tuck: .3, h: .22, len: .22, chest: .06, waist: .065, hip: .08, leg: .017, thigh: 1.35, stance: .045, head: 'mousehead', parts: ['roundears'], headS: .45, headAt: [0, .3, .17], headRot: [.06, 0, 0], neckR: .045, colour: COAT.belly(.16), tail: { pts: [[0, .18, -.14], [0, .2, -.27], [0, .38, -.35], [0, .56, -.31], [0, .63, -.17]], r: [.03, .06, .088, .062, .003] } },
  hippo: { h: .95, len: 1.2, chest: .36, waist: .38, hip: .35, leg: .09, stance: .22, slim: .92, tuck: 0, head: 'hippohead', parts: ['roundears'], headS: 2.05, headAt: [0, .84, 1.08], headRot: [.3, 0, 0], neckR: .25, stride: .05, claws: .3, colour: (x, y, z) => (y < .5 && Math.abs(x) < .22 ? 'inner' : 'skin'), tail: { pts: [[0, .8, -.85], [0, .68, -.92], [0, .55, -.93]], r: [.05, .025, .008] } },
});

// ---------------------------------------------------------------- things that go on them
/** a lion's collar of hair: locks round the head */
const crestOf = (line, o) => (p, f) => tie(p, p.rig.core, () => mane(p, f, line, o));
// the same shape, another coat
Object.assign(QUADS, FAUNA);
/** a body with these laid over it */
const beast = (name, ...over) => (p) => { const f = quad(p, QUADS[name]); for (const g of over) g(p, f); };
/** a rig like that of a four-legged body, with wings to it */
const winged = (name, S, W, F, more = {}) => () => { const [J, x] = quadRig(QUADS[name]); wing(J, S, W, F, .13); return ['legs', QUADS[name].h, J, { ...x, moves: { ...x.moves, ...HEAVY }, ...more }]; };
const copy = (from, change) => ({ ...QUADS[from], ...change });
Object.assign(QUADS, {
  pegasus: copy('horse', {}),
  unicorn: copy('horse', { parts: ['horseears', 'onehorn'] }), mammoth: copy('elephant', { parts: ['roundears', 'mammothtusks'], colour: () => 'fur', legs: (x, y) => (y > .3 ? 'fur' : 'skin') }),
});
Object.assign(QUADS, WILDS, SMALL);
// a step away from nature, the same for everybody: a little more head, and more eye in it
for (const Q of new Set(Object.values(QUADS))) if (Q.skull) Q.headL *= 1.07;
for (const e of new Set(Object.values(SKULLS).map((Q) => Q.eye))) if (e.open) { e.r *= 1.2; e.open = [e.open[0] * 1.04, e.open[1] * 1.12]; }
const BRUIN = QUADS.bear;
Object.assign(QUADS, { elk: ELK, donkey: DONKEY, bear: BEAR, doe: DOE, deer: STAG, hippo: HIPPO, rat: RAT });
/** the same animal, larger or smaller */
const sized = (from, h) => { const Q = QUADS[from], k = h / Q.h, up = (v) => (Array.isArray(v) ? v.map(up) : v * k), R = { ...Q }; for (const w of ['h', 'len', 'chest', 'waist', 'hip', 'leg', 'stance', 'headL', 'headS', 'neckR', 'headAt', 'rump']) if (Q[w] !== undefined) R[w] = up(Q[w]); if (Q.tail?.pts) R.tail = { ...Q.tail, pts: up(Q.tail.pts), r: up(Q.tail.r) }; return R; };
Object.assign(QUADS, MIXED, { nightmare: { ...QUADS.horse }, dragon: DRAGON });

const HORSEMANE = [[0, 2.12, .82], [0, 2.0, .72], [0, 1.84, .62], [0, 1.66, .53], [0, 1.5, .42]], horsehair = (slot) => crestOf(HORSEMANE, { n: 11, l: .24, r: .036, rows: 3, wide: .03, back: 1.3, slot });
const flowing = (x, y, z) => { const near = smooth(.36, .56, z); return [x * lerp(1.2, 4.5, near), (y - .86) * lerp(.8, 4.5, near) - .55, lerp(-1, -.8, near)]; };
QUADS.lion.shag = [{ n: 1150, l: .24, w: .0125, lift: .3, curl: .35, stray: .26, where: maned, flow: flowing }];
QUADS.lion = stretched(QUADS.lion, 0.08, QUADS.lion.h); QUADS.wolf = stretched(QUADS.wolf, 0.05, QUADS.wolf.h);
const HORSEHAIR = (slot) => [{ n: 520, l: .08, w: .022, slot, lift: .02, curl: .05, stray: .08, where: (x, y, z) => smooth(.38, .44, z) * smooth(.9, .84, z) * smooth(1.28, 1.36, y - (z - .34) * .62) * smooth(-.016, -.01, x) * smooth(.045, .025, x), flow: () => [1, -.5, -.35], hang: .1 }, { n: 900, l: .28, w: .015, slot, lift: .06, curl: .2, stray: .25, where: (x, y, z) => smooth(.36, .44, z) * smooth(.9, .84, z) * smooth(1.26, 1.36, y - (z - .34) * .62) * smooth(-.016, -.01, x), flow: (x, y, z) => [.35 + smooth(.03, -.03, x) * .75, -1.6, -.3], hang: .35 }, { n: 150, l: .22, w: .006, slot, lift: .1, curl: .2, stray: .5, where: (x, y, z) => smooth(.055, .03, Math.abs(x)) * smooth(.82, .85, z) * smooth(1.6, 1.64, y), flow: () => [.1, -.8, 1], hang: .3 }, { n: 420, l: .5, w: .012, slot, lift: .03, curl: .12, stray: .1, tail: 1, where: (x, y, z) => smooth(-.54, -.6, z) * smooth(.62, .7, y), flow: () => [0, -1, -.06], hang: .85 }];
for (const [k, slot] of Object.entries({ horse: 'fur', unicorn: 'fur', pegasus: 'fur' })) QUADS[k].shag = HORSEHAIR(slot);
// made of others: whose body, whose coat (mixed.js has the rest)
const LIONWING = [[.1, .88, .17], [.5, 1.4, -.02], [1.1, 1.02, -.42]], HORSEWING = [[.12, 1.26, .22], [.62, 1.9, -.02], [1.36, 1.42, -.54]];
const LIONSKIN = [[1.3, 1.22, -.38], [1.14, .68, -.66], [.76, .44, -.76], [.4, .48, -.68], [.1, .7, -.32]];
const LEO = QUADS.lion, glowing = HORSEHAIR('glow').map((q) => ({ ...q }));
Object.assign(QUADS, {
  sphinx: { ...sized('panther', .95), fur: () => .012, paint: (x, y, z, leg) => ['skin', 'inner', Math.max(.85 * smooth(.62, .5, y) * smooth(-.6, -.45, z) * (1 - leg) * smooth(.13, .06, Math.abs(x)), .4 * leg * smooth(.4, .1, y))] },
  manticore: { ...LEO, tail: { pts: eased([[0, .82, -.44], [0, .74, -.72], [0, .86, -1.02], [0, 1.18, -1.12], [0, 1.46, -.98], [0, 1.54, -.76]], 9), r: [.055, .05, .046, .044, .042, .04, .038, .036, .05] } },
  chimera: { ...LEO, tail: { pts: eased([[0, .82, -.44], [0, .72, -.7], [.05, .84, -1.0], [.05, 1.12, -1.12], [0, 1.3, -.96]], 8), r: [.06, .056, .05, .046, .042, .038, .034, .03] } },
  guardlion: { ...LEO, shag: [{ ...LEO.shag[0], n: 900, l: .2, w: .02, curl: 1.5, lift: .42 }] },
  owlbear: { ...BRUIN, skull: 'owl', headL: BRUIN.headL * 1.02, claws: 1, shag: [{ n: 900, l: .17, w: .034, lift: .16, curl: .12, stray: .25, flow: (x, y, z) => [x * .4, -.8, -1], where: (x, y, z) => smooth(-.05, .3, z) * smooth(.45, .65, y) }] },
  basilisk: { ...QUADS.lizard, claws: 1.1, paint: (x, y, z, leg) => { const low = .9 * smooth(.3, .2, y + .12 * Math.abs(x)) * (1 - leg); return low > .1 ? ['skin', 'inner', low] : ['skin', 'fur', .8 * smooth(.2, .7, Math.sin(z * 19 + Math.sin(x * 16) * 1.5) * Math.sin(y * 21 + z * 6))]; } },
  ninetails: { ...QUADS.fox, tail: undefined, paint: (x, y, z, leg) => { const sock = .9 * leg * smooth(.34, .1, y); return sock > .02 ? ['skin', 'dark', sock] : ['skin', 'inner', .8 * smooth(.3, .42, z) * smooth(.72, .5, y) * smooth(.1, .04, Math.abs(x))]; } },
  nightmare: { ...QUADS.horse, shag: glowing, paint: (x, y, z, leg) => (z < -.55 && y > .5 ? ['glow', 'glow', 1] : ['skin', 'dark', .8 * leg * smooth(.72, .46, y)]), tail: { ...QUADS.horse.tail, slot2: 'glow' } },
});
Object.assign(RIGS, Object.fromEntries([['griffon', LIONWING], ['sphinx', LIONWING], ['manticore', LIONWING], ['chimera', LIONWING], ['hippogriff', HORSEWING], ['pegasus', HORSEWING], ['dragon', wingsOf(DRAGON)]].map(([k, w]) => [k, winged(k, ...w)])));
/** a neck and head of its own beside the lion's */
const beside = (s, skull, L, more) => secondHead({ h: 1, len: .3, chest: .2, waist: .2, hip: .2, leg: .02, stance: .1, form: 'aside', skull, headL: L, headAt: [0, 1.2, .5], headRot: [.3, 0, 0], neckR: .1, ...more }, new THREE.Matrix4().makeRotationY(s * .5).setPosition(s * .1, -.02, .06), (P, id) => { const k = smooth(.86, 1.14, P.y); return k < .02 ? [[id.chest, 1]] : [[id.neck, k], [id.chest, 1 - k]]; });
FORMS.aside = { trunk: [[.02, .84, .2, .58, 0], [.05, .86, .28, .6, .1], [.2, .99, .4, .76, .088], [.31, 1.13, .49, .93, .074]].map(([a, b, c, d, w]) => [a, b, c, d, w, 0, 0]), neck: [[.2, .99, .4, .76, .088], [.31, 1.13, .49, .93, .074], [.38, 1.24, .53, 1.03, .068]], more: [] };
const NINE = Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * .3, c = Math.cos(a), s = Math.sin(a), k = .9 + .1 * (i % 2); return bushy([[s * .03, .62, -.36], [s * .2, .68 + c * .1, -.6], [s * .5 * k, .72 + c * .44 * k, -.82], [s * .74 * k, .74 + c * .74 * k, -.8], [s * .86 * k, .74 + c * 1.0 * k, -.62]], [.024, .05, .07, .062, .008], .055, (t) => ['skin', 'inner', smooth(.66, .82, t)], 'hips'); });
addBeasts({
  cat: beast('cat'), lion: beast('lion'), tiger: beast('tiger'), panther: beast('panther'), leopard: beast('leopard'), fox: beast('fox'),
  sabertooth: beast('sabertooth'),
  horse: beast('horse'), unicorn: beast('unicorn', horsehair('fur')), pegasus: beast('pegasus', horsehair('fur'), plumed(...HORSEWING)), nightmare: beast('nightmare', horsehair('glow')),
  deer: beast('deer'), elk: beast('elk'), donkey: beast('donkey'), doe: beast('doe'), goat: beast('goat'), ram: beast('ram'), bull: beast('bull'), gorgon: beast('gorgon'),
  camel: beast('camel'),
  rhino: beast('rhino'),
  elephant: beast('elephant'), mammoth: beast('mammoth'),
  triceratops: beast('triceratops'),
  croc: beast('croc'), lizard: beast('lizard'), basilisk: beast('basilisk', spines([[0, .64, .5], [0, .635, .2], [0, .62, -.2], [0, .54, -.5], [0, .42, -.84], [0, .32, -1.26]], .17, 17)),
  frog: beast('frog'), tortoise: beast('tortoise', tortoiseshell(QUADS.tortoise.h)), ape: beast('ape'), badger: beast('badger'), weasel: beast('weasel'), hare: beast('hare'), squirrel: beast('squirrel'), hippo: beast('hippo'),
  griffon: beast('griffon', plumed(...LIONWING)), hippogriff: beast('hippogriff', plumed(...HORSEWING)), sphinx: beast('sphinx', plumed(...LIONWING, { cols: ['skin', 'inner', 'accent'] }), nemes(QUADS.sphinx)), dragon: beast('dragon'),
  manticore: beast('manticore', leather(...LIONWING.slice(0, 2), LIONSKIN, { cols: ['accent', 'fur', 'skin'] }), (p) => tie(p, p.rig.tail.at(-1), () => { for (let i = 0; i < 12; i++) { const a = i * 2.4, r = .06, d = [Math.cos(a), Math.sin(a) * .8 + .5, .5]; put(p, pipe([[0, 1.54, -.77], [d[0] * .2, 1.54 + d[1] * .14, -.75 + d[2] * .26]], [.02, .002], { n: 4, seg: 5 }), HORN); void r; } })),
  chimera: beast('chimera', leather(...LIONWING.slice(0, 2), LIONSKIN, { cols: ['accent', 'fur', 'accent'] }), snakehead([0, 1.33, -.9], [0, -.15, 1], .3, 'tail6'), beside(1, 'goat', .4, { horns: 'goat', paint: () => ['inner', 'inner', 0] }), beside(-1, 'dragon', .42, { paint: () => ['accent', 'accent', 0] })),
  owlbear: beast('owlbear'),
  tarrasque: beast('tarrasque', carapace(1.2)),
  guardlion: beast('guardlion'),
  ninetails: beast('ninetails', ...NINE),
});

const HIDE = { made: { skin: 'hide', fur: 'hide', inner: 'hide', dark: 'nap', horn: 'horn' } };
const REPTILE = { made: { skin: 'scales', fur: 'scales', inner: 'scales', dark: 'nap', horn: 'horn' } };
const SLEEK = { made: { skin: 'coat', inner: 'coat', dark: 'nap', fur: 'coat' } };
const FEATHERY = { made: { skin: 'coat', inner: 'plumes', fur: 'plumes', dark: 'nap', horn: 'horn' } }, LEONINE = { made: { skin: 'coat', inner: 'coat', top: 'coat', fur: 'coat', dark: 'nap', horn: 'horn' } };
const BROWN = { iris: '#3c2a22', pupil: 'dark', eye: 'round', size: .092 }, SLIT = { pupil: 'slit', iris: '#f0c040', eyeX: .235, eyeY: .53 };
Object.assign(CREATURES, {
  cat: K({ skin: '#85786a', fur: '#3e342c', inner: '#d6cdc0', dark: '#241e1c' }, { iris: '#7e8c44', size: .1, pupil: 'slit' }), lion: K({ skin: '#988470', fur: '#3a2c24', inner: '#cdbda2', top: '#94764f', dark: '#1e1716' }, { iris: '#a06a28' }, { made: { ...SLEEK.made, top: 'coat' } }), tiger: K({ skin: '#aa723a', inner: '#d8cbb4', dark: '#231c1c' }, { iris: '#a8782c' }), panther: K({ skin: '#1f1c20', inner: '#3c363c', fur: '#141216', dark: '#0e0c0e' }, { iris: '#d8d040' }), leopard: K({ skin: '#ab8a58', inner: '#d6c9b0', dark: '#2a201c' }, { iris: '#a8782c' }), sabertooth: K({ skin: '#a08058', fur: '#5a4230', inner: '#d6c8ae', dark: '#241c18', horn: '#e6dcc4', linen: '#e6dcc4' }), fox: K({ skin: '#8c6240', inner: '#dcd2c4', fur: '#4a3026', dark: '#231c1c' }, { iris: '#a8782c' }),
  horse: K({ skin: '#684733', fur: '#1b1718', inner: '#7a5048', dark: '#1c1617', horn: '#3c3432' }, BROWN, SLEEK), unicorn: K({ skin: '#f2eef0', fur: '#e4d8ec', inner: '#e8d0d0', dark: '#e0d8dc', horn: '#e8c870' }, { ...BROWN, iris: '#6a78c0' }), pegasus: K({ skin: '#eceef4', fur: '#d8e0ee', inner: '#d8c8c8', dark: '#d8dce4', horn: '#8a8078' }, BROWN), nightmare: K({ skin: '#2c2830', fur: '#ff7a28', glow: '#ff7a28', inner: '#4a2a30', dark: '#17141a', horn: '#3a302e' }, { iris: '#ff5a28', size: .09 }, { made: { skin: 'coat', inner: 'coat', dark: 'coat' } }),
  donkey: K({ skin: '#8f8580', fur: '#5a504c', inner: '#d8d4cc', horn: '#4a423e', dark: '#262120' }, BROWN),
  deer: K({ skin: '#86664a', fur: '#4c382a', inner: '#d6cab6', horn: '#9a8468', dark: '#221c1a' }, BROWN), elk: K({ skin: '#a5815c', fur: '#4e3526', inner: '#dcc9a6', horn: '#8a7252', dark: '#221c1a' }, BROWN), goat: K({ skin: '#bcb3a6', inner: '#dcd6ca', fur: '#7d6f60', horn: '#5e5448', dark: '#2a2422' }, { iris: '#c8a040', pupil: 'plain' }), ram: K({ skin: '#8a745c', fur: '#4e3e32', inner: '#d2c8b6', dark: '#2c2624', horn: '#a08a68' }, BROWN),
  bull: K({ skin: '#4a3429', fur: '#241b18', inner: '#a08c7a', horn: '#cfc3a8', dark: '#1c1716' }, BROWN), gorgon: K({ skin: '#6a7480', fur: '#4c545e', inner: '#98a4ae', horn: '#b8b4a4', dark: '#2a3036' }, { iris: '#60e070' }), camel: K({ skin: '#a98a62', fur: '#6e5236', inner: '#c4b08e', horn: '#6e5c46', dark: '#2a211c' }, BROWN), rhino: K({ skin: '#7b7268', fur: '#5a5048', inner: '#94887c', horn: '#5e564c', dark: '#2a2522', iris: '#4a2f1c' }, BROWN, HIDE), elephant: K({ skin: '#7a736e', fur: '#5c5551', inner: '#8d8078', horn: '#d8cbb0', dark: '#2a2624', iris: '#6a4526' }, BROWN, HIDE), mammoth: K({ skin: '#54382a', fur: '#33231c', inner: '#5e4a3e', horn: '#d8c79e', dark: '#1e1815', iris: '#5a3a20' }, BROWN), triceratops: K({ skin: '#6c6344', fur: '#84482c', inner: '#a8986a', horn: '#6a5c48', dark: '#2a241c', iris: '#c08a34' }, SLIT, HIDE),
  croc: K({ skin: '#585a3e', fur: '#33352a', inner: '#b4a87c', dark: '#1c1a16', iris: '#b09a3c' }, SLIT, REPTILE), lizard: K({ skin: '#6d7c52', fur: '#3c4a35', inner: '#cfc592', dark: '#23231c' }, SLIT, REPTILE), basilisk: K({ skin: '#5c6e62', fur: '#3a4a48', inner: '#b8b88e', horn: '#a89a80', dark: '#1e2624' }, { ...SLIT, iris: '#80ff90' }, REPTILE), frog: K({ skin: '#6f8a44', fur: '#3f5630', inner: '#dcd8a8', dark: '#22261a' }, { iris: '#d89a34' }, { made: { skin: 'damp', fur: 'damp', inner: 'damp', dark: 'nap' } }), tortoise: K({ skin: '#77704e', fur: '#94743f', inner: '#c9b684', horn: '#a89a70', dark: '#33291e' }, BROWN, { made: { skin: 'pebble', inner: 'pebble', fur: 'keratin', dark: 'keratin', horn: 'horn' } }),
  ape: K({ skin: '#2b292b', fur: '#74726f', inner: '#403b3b', iris: '#6a3f1e' }, BROWN, { made: { inner: 'skin' } }), badger: K({ skin: '#7d7670', fur: '#2e2826', inner: '#e6e0d4', dark: '#1e1a1a' }, BROWN), weasel: K({ skin: '#7c5236', fur: '#4a2f20', inner: '#ece2d0', dark: '#201917' }, BROWN), hare: K({ skin: '#a08865', fur: '#5e4b38', inner: '#e8dfce', dark: '#221c1a' }, { ...BROWN, iris: '#8a5a26' }), squirrel: K({ skin: '#a55f35', fur: '#6e3a20', inner: '#eee4d4', dark: '#221a18' }, BROWN), hippo: K({ skin: '#75606a', fur: '#51434e', inner: '#b98d8c', dark: '#241c22' }, { ...BROWN, iris: '#5a3220' }, HIDE),
  griffon: K({ skin: '#a47a46', fur: '#6b4a30', inner: '#e0d6c4', horn: '#c89a3c', dark: '#2a211c' }, { iris: '#e0a030' }, FEATHERY), hippogriff: K({ skin: '#7a5c46', fur: '#54402f', inner: '#cfc6b8', horn: '#b88f42', dark: '#2a2220' }, { iris: '#e0a030' }, FEATHERY),
  sphinx: K({ skin: '#b8925c', fur: '#7a5634', inner: '#e4d6bc', accent: '#2f5a86', trim: '#c9a24a', dark: '#2a201a' }, { iris: '#c89a30' }, { made: { skin: 'coat', inner: 'coat', accent: 'cloth', trim: 'cloth', dark: 'nap' } }), manticore: K({ skin: '#94523c', fur: '#4a2424', top: '#8a4030', inner: '#cda584', accent: '#6a2c34', horn: '#d8ccb0', dark: '#221616' }, { iris: '#e0502c' }, LEONINE), chimera: K({ skin: '#a98050', fur: '#5e3a28', top: '#9a6a3c', inner: '#cfc6b8', accent: '#8e3830', horn: '#6a5a50', dark: '#241a18' }, { iris: '#e8a030' }, { made: { ...LEONINE.made, accent: 'scales' } }),
  owlbear: K({ skin: '#6c4f39', fur: '#4a3628', inner: '#c4b094', horn: '#c09a4c', dark: '#241c18' }, { eye: 'round', iris: '#f0a828', size: .12 }, { made: { skin: 'coat', inner: 'coat', fur: 'coat', horn: 'horn', dark: 'nap' } }), tarrasque: K({ skin: '#7c5238', fur: '#54402f', inner: '#c4a47c', horn: '#d8ccb0', dark: '#2c1f1a' }, { ...SLIT, iris: '#ff6030' }, { made: { ...REPTILE.made, fur: 'husk' } }),
  dragon: K({ skin: '#96342e', fur: '#5a2028', inner: '#d6b07c', horn: '#cfc2a4', dark: '#2a1a1e' }, { ...SLIT, iris: '#f4c840' }, { made: { skin: 'hide', fur: 'leather', inner: 'hide', dark: 'matte', horn: 'horn' }, tall: 1.5 }),
  guardlion: K({ skin: '#5c9a80', fur: '#2f6a56', top: '#4f9078', inner: '#a8d0b8', dark: '#1f4438', horn: '#e0d8b0' }, { iris: '#e8c850' }, LEONINE), ninetails: K({ skin: '#ded2c6', inner: '#c8703a', dark: '#6a3630', fur: '#b8a898' }, { iris: '#d84030' }),
});

const PAINTED = { made: { skin: 'coat', inner: 'coat', fur: 'coat', dark: 'nap', horn: 'horn' } };
CREATURES.doe = { ...CREATURES.deer };
for (const n of ['elk', 'donkey', 'deer', 'doe']) Object.assign(CREATURES[n], PAINTED);

// ---------------------------------------------------------------- the farm's animals (a company keeps them in pens and byres)
// Bred from the wild ones: a ewe from the ram, a cow and a water buffalo from the bull, a pig from the boar. `at` reads a
// coat in shoulder heights, as the wild ones were written.
const atH = (h, f) => (x, y, z, ...r) => f(x / h, y / h, z / h, ...r), sm = smooth, { abs: ab, sin: sn, max: mx, min: mn } = Math;
HORNS.cow = [{ pts: [[0.12, 0.19, 0.1], [0.22, 0.22, 0.13], [0.28, 0.3, 0.17], [0.27, 0.37, 0.2]], r: [0.045, 0.036, 0.024, 0.004] }];
HORNS.buffalo = [{ pts: [[0.11, 0.2, 0.08], [0.3, 0.24, 0.02], [0.52, 0.24, -0.1], [0.66, 0.3, -0.26], [0.64, 0.4, -0.42], [0.56, 0.46, -0.5]], r: [0.07, 0.066, 0.056, 0.042, 0.026, 0.004] }];
{ const ram = QUADS.ram, bull = QUADS.bull, boar = QUADS.boar;
  // wool to the knees and over the poll, the face and shanks bare and dark
  const woolly = (x, y, z) => mx(sm(0.6, 0.64, z - 0.12 * (y - 1.0)), sm(0.46, 0.36, y));
  QUADS.sheep = { ...ram, horns: undefined, paint: atH(ram.h, (x, y, z, leg) => ['skin', 'fur', mn(1, woolly(x, y, z) + 0.9 * leg * sm(0.55, 0.42, y))]),
    fur: (x, y, z, hx, hy, hz) => (hz > 0.4 ? 0.004 : y < 0.42 ? 0.002 : 0.03 + 0.045 * sm(0.42, 0.6, y) * sm(0.5, 0.42, z) + 0.01 * (sn(x * 90) * sn(z * 80) + 1)) };
  // black and white in patches, a pale muzzle, short horns
  const patch = (x, y, z) => sm(0.15, 0.35, sn(z * 7.3 + 1.1) * sn(y * 6.1 + x * 3 + 0.4) + 0.4 * sn(z * 13 - y * 9));
  QUADS.cow = { ...bull, horns: 'cow', neckR: bull.neckR * 0.8, paint: atH(bull.h, (x, y, z, leg) => { const p = patch(x, y, z) * (1 - 0.8 * sm(0.5, 0.3, y) * leg); return z > 0.62 ? ['skin', 'inner', 0.6 * sm(0.75, 0.85, z)] : ['skin', 'fur', p]; }),
    fur: (x, y, z, hx, hy, hz) => (hz > 0.42 ? 0.003 : y < 0.1 ? 0 : 0.006) };
  QUADS.buffalo = { ...bull, horns: 'buffalo', paint: atH(bull.h, (x, y, z, leg) => ['skin', 'fur', mn(1, 0.35 + 0.5 * leg * sm(0.5, 0.2, y) + 0.2 * sm(0.6, 0.9, z))]),
    fur: (x, y, z, hx, hy, hz) => (hz > 0.42 ? 0.002 : y < 0.1 ? 0 : 0.003) };
  // a pig: pink and near hairless, no bristled ridge, the tail in a curl
  SKULLS.pig = { ...SKULLS.boar, horns: [], lumps: [knob(0, 0.03, 0.18, 0.18, 0.2, 0.22), knob(0, 0.1, 0.34, 0.125, 0.1, 0.18, 0.08), bone([0.13, -0.05, 0.22], [0.09, -0.03, 0.46], 0.1, 0.07, 0.07), bone([0, 0.0, 0.4], [0, -0.03, 0.66], 0.15, 0.12, 0.07, 0.95), bone([0, 0.08, 0.42], [0, 0.04, 0.64], 0.05, 0.045, 0.04, 1.1), knob(0.12, -0.14, 0.2, 0.12, 0.16, 0.2, 0.08), hollow(knob(0.108, 0.07, 0.45, 0.024, 0.02, 0.03), 0.03)], jaw: [bone([0, -0.16, 0.25], [0, -0.13, 0.56], 0.085, 0.05, 0.03, 1.1)], teeth: [], dim: () => 0, nose: { at: [0, -0.03, 0.775], r: [0.115, 0.1, 0.04], slot: 'inner' }, ears: { ...SKULLS.boar.ears, tip: [0.26, 0.3, 0.26], w: 0.1, fold: 0.2, point: 0.5, open: [0.5, 0.8, 0.3] } };
  // a pig's body: the boar's with a belly that hangs low, so the legs show short and stout
  const stout = (rows) => rows?.map(([a, y, b, n, w, ...r]) => [(a + b) / 2 + ((a - b) / 2) * 1.3, y, (a + b) / 2 - ((a - b) / 2) * 1.3, n, w * 1.3, ...r]);
  FORMS.pig = { ...FORMS.boar, fore: stout(FORMS.boar.fore), hind: stout(FORMS.boar.hind),
    trunk: along([[-0.62, 0.62, 0.5, 0.04], [-0.6, 0.72, 0.42, 0.12], [-0.54, 0.81, 0.34, 0.19], [-0.36, 0.88, 0.27, 0.235], [-0.18, 0.9, 0.25, 0.25], [0, 0.9, 0.25, 0.25], [0.16, 0.89, 0.27, 0.24], [0.3, 0.87, 0.3, 0.225], [0.42, 0.84, 0.34, 0.2], [0.52, 0.79, 0.4, 0.16], [0.58, 0.72, 0.48, 0.11]]),
    neck: [[0.3, 0.87, 0.42, 0.36, 0.2, 0], [0.46, 0.84, 0.55, 0.4, 0.19, 0], [0.6, 0.8, 0.66, 0.44, 0.17, 0]], more: [] };
  QUADS.pig = { ...boar, form: 'pig', skull: 'pig', flow: undefined, headL: boar.headL * 0.86, paint: atH(boar.h, (x, y, z, leg) => ['skin', 'inner', 0.5 * sm(0.5, 0.36, y) * sm(0.14, 0.05, ab(x)) + 0.15 * leg]),
    fur: (x, y, z, hx, hy, hz) => (y < 0.1 ? 0 : 0.0025),
    tail: { pts: [[0, 0.66, -0.58], [0.03, 0.66, -0.63], [0.06, 0.62, -0.63], [0.05, 0.58, -0.6], [0.01, 0.6, -0.6], [0.0, 0.64, -0.64]].map((q) => q.map((c) => c * boar.h)), r: [0.018, 0.015, 0.013, 0.011, 0.009, 0.003].map((c) => c * boar.h), slot2: 'skin' } };
}
Object.assign(CREATURES, {
  sheep: K({ skin: '#e6ddc8', fur: '#2e2824', inner: '#d8ccb6', dark: '#1e1a18', horn: '#5a5048' }, BROWN, PAINTED),
  cow: K({ skin: '#f0ebe2', fur: '#222022', inner: '#e0b8b0', dark: '#1a1818', horn: '#e0d4b8' }, BROWN, PAINTED),
  buffalo: K({ skin: '#4a4a4e', fur: '#2a2a2e', inner: '#6a6468', dark: '#18181a', horn: '#3a3632' }, BROWN, PAINTED),
  pig: K({ skin: '#e8b0a0', fur: '#d89888', inner: '#f0c8bc', dark: '#c88a7c', horn: '#e8d8c8' }, { ...BROWN, size: .07 }, { made: { skin: 'matte', inner: 'matte', fur: 'matte', dark: 'nap', horn: 'horn' } }),
});
Object.assign(CREATURES, {
  hen: K({ skin: '#a85a30', fur: '#6a3420', inner: '#e0b070', dark: '#1e2424', horn: '#e8b050', accent: '#cc2e34' }, { eye: 'round', iris: '#d89030', size: .08 }, { made: { skin: 'coat', inner: 'coat', fur: 'coat', horn: 'horn', dark: 'nap', accent: 'damp' } }),
  duck: K({ skin: '#8a6e50', fur: '#5a4634', inner: '#cdb894', dark: '#2a2420', horn: '#e89a40', accent: '#3a5a9a' }, { eye: 'round', iris: '#2a2020', size: .07 }, { made: { skin: 'coat', inner: 'coat', fur: 'coat', horn: 'horn', dark: 'nap', accent: 'coat' } }),
});
addBeasts({ sheep: beast('sheep'), cow: beast('cow'), buffalo: beast('buffalo'), pig: beast('pig') });
