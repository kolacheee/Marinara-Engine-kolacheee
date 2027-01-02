// @ts-nocheck
// A party member at work (the Overworld work bar, the owner 2027-01-01): while a hunt, a craft or a piece of research runs,
// whoever does it plays a loop with the tool of their trade in hand, and what they work on stands in front of them (a rock,
// a trunk, an anvil, a pot). Each life skill has one line in WORK. The townsfolk's loops from life.js are reused where they
// fit; the rest are here. The numbers mean what they mean in motion.js (hands from the hips, feet on the ground).
import { INSTRUMENTS, playing, withInstrument } from './instruments.js';
import * as THREE from 'three';
import { MOVES, stance } from './motion.js';
import { SEAT } from './life.js';
import { TAILOR } from './folk.js';
import { ball, loft, tube } from './anime.js';
import { GEAR } from './recipe.js';
import { splitPet } from './pet.js';

// ---------------------------------------------------------------- the moves
const round = (...keys) => { const [start, ...rest] = keys, end = rest.pop(), all = stance('none'), first = [0, {}]; for (const k of [start, ...rest]) for (const n in k[1]) first[1][n] = start[1][n] ?? all[n]; return { loop: 1, keys: [first, ...rest, [end, first[1]]] }; };
/** feet planted wide, one a little ahead: how anyone stands to swing something heavy */
const WIDE = { fl: [.13, 0, .12, 0, .3], fr: [-.14, 0, -.1, 0, .5] };
/** down on the right knee, the left foot ahead */
const KNEEL = { hip: [0, -.36, -.02], turn: [0], fl: [.11, 0, .2, 0, .15], fr: [-.1, .03, -.36, 1.35, .1] };
/** sitting on the heels, knees apart: someone low over the ground */
const CROUCH = { hip: [0, -.48, -.08], turn: [0], fl: [.14, 0, .06, .1, .55], fr: [-.14, 0, .02, .15, .6] };

Object.assign(MOVES, {
  // mining: a pick raised over the right shoulder and brought down on the rock in front
  mine: round(
    [0, { ...WIDE, hip: [0, -.1, .0], body: [.36, -.08, 0], head: [.12, .05, 0], r: [-.07, .0, .34], er: [-1, -.3, -.2], wr: [0, -.35, 1], two: [-.3, 1], el: [1, -.4, -.2] }],
    [.62, { hip: [0, -.03, -.03], body: [-.08, -.12, 0], head: [.3, .05, 0], r: [-.13, .6, .0], er: [-1, .3, .3], el: [1, .3, .3], wr: [0, .55, -1] }, 'out'],
    [.86, { hip: [0, -.16, .04], body: [.52, -.05, 0], head: [.05, 0, 0], r: [-.05, -.08, .42], er: [-1, -.3, 0], el: [1, -.3, 0], wr: [0, -.75, .75] }, 'in'],
    [.98, { r: [-.05, -.1, .41], body: [.55, -.05, 0] }],
    [1.5, { hip: [0, -.1, .0], body: [.38, -.08, 0], r: [-.07, .0, .35], wr: [0, -.4, 1] }],
    1.9),
  // woodcutting: a log stood on the chopping block and split with the axe brought straight down over the head
  chop_wood: round(
    [0, { ...WIDE, hip: [0, -.08, 0], body: [.3, 0, 0], head: [.2, 0, 0], r: [-.06, -.02, .34], er: [-1, -.3, -.2], wr: [0, -.2, 1], two: [-.3, 1], el: [1, -.4, -.2] }],
    [.7, { hip: [0, -.01, -.03], body: [-.12, 0, 0], head: [.32, 0, 0], r: [-.05, .66, -.02], er: [-1, .3, .3], el: [1, .3, .3], wr: [0, .6, -1] }, 'out'],
    [.92, { hip: [0, -.18, .04], body: [.5, 0, 0], head: [.1, 0, 0], r: [-.04, -.12, .4], er: [-1, -.3, 0], el: [1, -.3, 0], wr: [0, -.6, .8] }, 'in'],
    [1.05, { r: [-.04, -.14, .39], body: [.53, 0, 0] }],
    [1.6, { hip: [0, -.08, 0], body: [.32, 0, 0], r: [-.06, -.02, .34], wr: [0, -.25, 1] }],
    2.1),
  // herbalism: down on one knee by a plant, cutting a stem with a sickle and laying it in the bunch in the other hand
  gather_herb: round(
    [0, { ...KNEEL, body: [.7, .05, 0], head: [.05, 0, 0], r: [-.08, -.06, .56], er: [-1, .1, -.2], wr: [.6, -.2, 1], l: [.14, .02, .42], el: [1, -.2, -.4], wl: [0, 1, .3] }],
    [.5, { r: [-.0, -.1, .62], wr: [.9, -.3, .6], head: [.1, .05, 0] }],
    [.8, { r: [-.12, -.04, .58], wr: [.2, .1, 1] }, 'out'],
    [1.5, { r: [.04, .08, .4], er: [-1, -.2, -.2], wr: [0, .8, .4], head: [.0, -.15, 0], body: [.55, .1, 0] }],
    [1.8, { r: [.07, .1, .38] }],
    [2.4, { r: [-.06, -.06, .57], wr: [.6, -.2, 1], head: [.08, .1, 0], body: [.7, 0, 0] }],
    [3, { r: [-.14, -.08, .54], head: [.1, .2, 0] }],
    3.4),
  // hunting: on one knee, a long wait, then the bow raised, drawn and loosed
  hunt: round(
    [0, { ...KNEEL, body: [.18, -.3, 0], head: [.02, .3, 0], l: [.2, -.02, .26], el: [1, -.5, -.4], wl: [.1, .5, 1], r: [-.12, .02, .2], er: [-1, -.6, -.3], nock: [0] }],
    [1.6, { head: [.0, .4, .02] }],
    [2.3, { body: [.05, -1.0, 0], head: [.02, .95, 0], l: [.42, .3, .22], el: [.6, -1, 0], wl: [0, 1, .05], r: [.14, .28, .14], er: [-1, -.2, -.2] }],
    [3.1, { l: [.5, .4, .24], r: [.08, .4, .04], er: [-1, .15, -.5], wl: [0, 1, 0], nock: [1], body: [.03, -1.1, 0] }],
    [3.8, { r: [.08, .4, .035], head: [.02, 1, .02] }],
    [3.85, { nock: [0], r: [-.08, .42, -.08], er: [-1, .2, -.8] }, 'out'],
    [4.5, { head: [-.04, .95, 0] }],
    [5.3, { body: [.18, -.3, 0], head: [.02, .3, 0], l: [.2, -.02, .26], el: [1, -.5, -.4], wl: [.1, .5, 1], r: [-.12, .02, .2], er: [-1, -.6, -.3] }],
    6.2),
  // salvaging: bent over a heap, a crowbar worked into it and levered down, then what came loose pulled out and looked over
  salvage: round(
    [0, { ...WIDE, hip: [0, -.14, -.04], body: [.55, .05, 0], head: [.1, 0, 0], r: [-.08, .02, .36], er: [-1, -.2, -.2], wr: [0, -.6, 1], two: [-.18, 1], el: [1, -.2, -.2] }],
    [.5, { r: [-.06, -.04, .44], wr: [0, -.8, .7], body: [.62, .05, 0] }, 'in'],
    [1.1, { r: [-.08, -.2, .3], wr: [0, -.15, 1], body: [.5, .05, 0], hip: [0, -.2, -.08], head: [.2, 0, 0] }, 'out'],
    [1.5, { r: [-.08, -.19, .31] }],
    [2.1, { r: [-.08, .02, .36], wr: [0, -.6, 1], body: [.55, .05, 0], hip: [0, -.14, -.04] }],
    [2.6, { r: [-.06, -.04, .44], wr: [0, -.8, .7], body: [.62, .05, 0] }, 'in'],
    [3.2, { r: [-.08, -.2, .3], wr: [0, -.15, 1], body: [.5, .05, 0], hip: [0, -.2, -.08], head: [.2, 0, 0] }, 'out'],
    [3.9, { two: [-.18, 0], l: [.14, -.14, .5], el: [1, -.2, -.2], body: [.66, .12, 0], head: [.1, -.1, 0] }],
    [4.6, { l: [.08, .2, .32], head: [.35, -.15, .05], body: [.3, .1, 0], hip: [0, -.06, -.02] }],
    [5.2, { l: [.2, .05, .22], head: [.2, 0, 0] }],
    5.7),
  // medicine: a mortar held at the waist, the pestle ground round in it, a look now and then at what it makes
  grind: round(
    [0, { ...RIGHTISH(), body: [.2, 0, 0], head: [.38, 0, 0], l: [.03, .04, .27], el: [1, -.6, -.3], wl: [0, 1, 0], r: [-.02, .16, .28], er: [-1, -.4, -.1], wr: [0, -1, .05] }],
    [.35, { r: [.02, .15, .31], wr: [.15, -1, .1] }],
    [.7, { r: [.0, .16, .25], wr: [.0, -1, -.1] }],
    [1.05, { r: [-.05, .15, .28], wr: [-.15, -1, .05] }],
    [1.4, { r: [.02, .15, .31], wr: [.15, -1, .1] }],
    [1.75, { r: [.0, .16, .25], wr: [.0, -1, -.1] }],
    [2.1, { r: [-.05, .15, .28], wr: [-.15, -1, .05] }],
    [2.6, { l: [.06, .2, .3], r: [-.06, .22, .24], head: [.2, .08, 0], body: [.08, 0, 0] }, 'out'],
    [3.4, { l: [.06, .21, .3], head: [.18, .12, .04] }],
    4),
  // leatherworking: a hide over a sloping beam, the scraper pushed down it in long strokes with both hands
  scrape_hide: round(
    [0, { ...WIDE, hip: [0, -.06, -.02], body: [.4, 0, 0], head: [.1, 0, 0], r: [-.13, .12, .42], er: [-1, -.2, -.3], wr: [1, -.5, .5], l: [.13, .12, .42], el: [1, -.2, -.3] }],
    [.7, { hip: [0, -.14, .08], body: [.62, 0, 0], head: [-.1, 0, 0], r: [-.13, -.04, .62], l: [.13, -.04, .62], wr: [1, -.7, .3] }, 'in'],
    [.9, { r: [-.13, -.05, .63], l: [.13, -.05, .63] }],
    [1.5, { hip: [0, -.06, -.02], body: [.4, 0, 0], head: [.1, 0, 0], r: [-.13, .12, .42], l: [.13, .12, .42], wr: [1, -.5, .5] }, 'out'],
    [2.2, { hip: [0, -.14, .08], body: [.62, 0, 0], head: [-.1, 0, 0], r: [-.13, -.04, .62], l: [.13, -.04, .62], wr: [1, -.7, .3] }, 'in'],
    [2.4, { r: [-.13, -.05, .63], l: [.13, -.05, .63] }],
    [3.1, { hip: [0, -.04, -.03], body: [.3, .1, 0], head: [.25, -.1, 0], r: [-.13, .12, .4], l: [.13, .12, .4], wr: [1, -.5, .5] }, 'out'],
    [3.9, { body: [.36, 0, 0], head: [.15, 0, 0] }],
    4.4),
  // tinkering: a gadget held up in the left hand, a spanner turned in it, then held up to the eye
  tinker: round(
    [0, { ...RIGHTISH(), body: [.12, 0, 0], head: [.4, 0, 0], l: [.05, .18, .28], el: [1, -.6, -.2], wl: [0, 1, .2], r: [-.04, .22, .3], er: [-1, -.5, -.2], wr: [-.5, .4, 1], roll: [0, 0] }],
    [.4, { wr: [.4, .5, 1], roll: [.6, 0] }],
    [.8, { wr: [-.5, .4, 1], roll: [0, 0] }],
    [1.2, { wr: [.4, .5, 1], roll: [.6, 0] }],
    [1.6, { wr: [-.5, .4, 1], roll: [0, 0] }],
    [2, { wr: [.4, .5, 1], roll: [.6, 0] }],
    [2.5, { r: [-.18, .06, .2], er: [-1, -.6, -.3], wr: [-.1, .3, 1], l: [.04, .42, .26], el: [1, -.8, -.1], head: [-.08, .05, 0], body: [-.04, 0, 0] }, 'out'],
    [3.4, { l: [.03, .44, .26], wl: [.3, 1, .2], head: [-.1, -.1, .05] }],
    [4, { r: [-.04, .22, .3], er: [-1, -.5, -.2], wr: [-.5, .4, 1], l: [.05, .18, .28], el: [1, -.6, -.2], wl: [0, 1, .2], head: [.4, 0, 0], body: [.12, 0, 0] }],
    4.4),
  // enchanting: a glowing stone held out in the left hand, the right drawing slow rings over it, eyes closed
  enchant: round(
    [0, { ...EVENISH(), body: [.04, 0, 0], head: [.22, 0, 0], l: [.05, .14, .3], el: [1, -.7, -.2], wl: [0, 1, .1], r: [-.1, .3, .3], er: [-1, -.5, -.2], wr: [0, 1, .2] }],
    [.8, { r: [-.02, .36, .36], shut: [1] }],
    [1.6, { r: [.06, .3, .32] }],
    [2.4, { r: [-.02, .24, .28] }],
    [3.2, { r: [-.1, .3, .3] }],
    [4, { r: [-.02, .36, .36] }],
    [4.8, { r: [.06, .3, .32] }],
    [5.6, { r: [-.02, .24, .28], shut: [0] }],
    [6.6, { r: [-.18, .52, .24], er: [-1, -.3, 0], l: [.18, .44, .28], el: [1, -.4, 0], wl: [0, 1, .4], head: [-.1, 0, 0], body: [-.08, 0, 0] }, 'out'],
    [7.4, { r: [-.19, .53, .24], l: [.19, .45, .28] }],
    8.2),
});
/** weight on the right leg, as life.js has it (kept here so the file reads on its own) */
function RIGHTISH() { return { hip: [-.042, -.02, 0], turn: [.12], fl: [.13, 0, .09, 0, .5], fr: [-.055, 0, -.01, 0, .14], sh: [-.012, .012, 0] }; }
function EVENISH() { return { hip: [0, -.01, 0], turn: [0], fl: [.085, 0, .02, 0, .16], fr: [-.085, 0, -.02, 0, .16] }; }

// ---------------------------------------------------------------- the tools
// A tool is a list of pieces: [hand 'R' or 'L', geometry, colour slot, { at, rot }]. The same list is made into parts of
// somebody made of parts (folk.js) or into meshes on the joints of one of the old fantasy four (cast.js).
const pole = (from, to, r = .012) => tube([[0, from, 0], [0, to, 0]], [r, r], { n: 3, seg: 8 });
const TOOLS = {
  pickaxe: () => [['R', pole(-.36, .46, .013), 'wood'], ['R', tube([[0, .02, -.2], [0, .06, -.1], [0, .08, 0], [0, .06, .1], [0, .02, .22]], [.004, .014, .02, .014, .004], { n: 14, seg: 8 }), 'metal', { at: [0, .43, 0] }], ['R', ball(.02, .03, .024), 'metal', { at: [0, .5, 0] }]],
  fellingaxe: () => [['R', tube([[0, -.44, 0], [.0, -.1, .008], [0, .3, 0]], [.014, .012, .013], { n: 6, seg: 8 }), 'wood'], ['R', loft([[-.06, .008, .12, .02], [-.03, .012, .1, .02], [.0, .014, .07, .02], [.03, .012, .1, .02], [.06, .008, .12, .02]], { n: 4, seg: 10 }), 'metal', { at: [0, .27, 0] }], ['R', loft([[-.04, .018, .03], [.04, .018, .03]], { n: 4, seg: 10 }), 'metal', { at: [0, .3, -.012] }]],
  sickle: () => [['R', pole(-.06, .07, .011), 'wood'], ['R', tube([[0, .07, 0], [0, .16, .04], [0, .21, .11], [0, .19, .18], [0, .13, .2]], [.006, .007, .006, .004, .0015], { n: 16, seg: 6, flat: .3 }), 'metal'], ['L', ball(.03, .07, .03), 'accent', { at: [0, .05, .02] }], ['L', tube([[0, -.02, .02], [.02, .14, .03], [-.03, .15, .05], [.0, .16, .0]], [.004, .003, .003, .002], { n: 12, seg: 4 }), 'accent']],
  crowbar: () => [['R', tube([[0, -.2, 0], [0, .3, 0], [0, .36, .02], [0, .37, .07], [0, .35, .1]], [.01, .01, .01, .009, .006], { n: 16, seg: 7 }), 'metal'], ['R', tube([[0, -.2, 0], [0, -.24, -.03]], [.01, .005], { n: 3, seg: 6 }), 'metal']],
  pestle: () => [['R', tube([[0, .04, 0], [0, -.06, 0], [0, -.13, 0]], [.012, .016, .02], { n: 6, seg: 8 }), 'linen'], ['L', loft([[-.045, .0, .0], [-.04, .04, .04], [-.02, .06, .06], [.03, .07, .07], [.05, .066, .066], [.048, .055, .055], [.0, .045, .045], [-.015, .001, .001]], { seg: 20, cap: 0 }), 'wood', { at: [0, .0, .04] }], ['L', ball(.045, .012, .045), 'accent', { at: [0, .03, .04] }]],
  drawknife: () => [['R', pole(-.06, .06, .012), 'wood'], ['R', tube([[0, .06, 0], [.05, .09, .0], [.21, .09, .0], [.26, .06, .0]], [.004, .012, .012, .004], { n: 12, seg: 4, flat: .25 }), 'metal'], ['R', pole(-.06, .06, .012), 'wood', { at: [.26, 0, 0] }]],
  spanner: () => [['R', loft([[-.05, .009, .006], [.12, .009, .006]], { n: 5 }), 'metal'], ['R', loft([[.11, .012, .007], [.13, .026, .008], [.16, .028, .008], [.165, .014, .007]], { n: 4 }), 'metal'], ['L', loft([[-.03, .04, .035], [-.025, .045, .04], [.03, .045, .04], [.035, .04, .035]], { n: 7 }), 'metal', { at: [0, .03, .03] }], ['L', ball(.012, .012, .012), 'accent', { at: [.02, .065, .05] }], ['L', ball(.008, .008, .008), 'glow', { at: [-.018, .066, .045] }]],
  // the townsfolk's own (tools.js) again, as plain pieces for the old fantasy four, who are not made of parts
  hoe: () => [['R', pole(-.3, .92), 'wood'], ['R', loft([[-.008, .012, .02], [.02, .075, .012], [.15, .085, .006], [.16, .08, .002]], { n: 5, seg: 14 }), 'metal', { at: [0, .92, 0], rot: [1.75, 0, 0] }]],
  mallet: () => [['R', pole(-.07, .24, .013), 'wood'], ['R', loft([[-.075, .03, .03], [-.065, .036, .036], [.065, .036, .036], [.075, .03, .03]], { n: 5, seg: 14 }), 'metal', { at: [0, .24, 0], rot: [Math.PI / 2, 0, 0] }]],
  rod: () => [['R', pole(-.22, .5, .012), 'wood'], ['R', tube([[0, .5, 0], [0, 1.1, .0], [0, 1.62, .06]], [.008, .004], { n: 8, seg: 6 }), 'wood'], ['R', tube([[0, 1.62, .06], [0, 1.45, .8], [0, 1.0, 1.55]], [.0028, .0028], { n: 8, seg: 4 }), 'linen']],
  spoon: () => [['R', pole(-.24, .1, .009), 'wood'], ['R', ball(.026, .034, .012), 'wood', { at: [0, -.26, 0] }]],
  openbook: () => [-1, 1].flatMap((s) => [['L', loft([[-.095, .064, .005], [.095, .064, .005]], { n: 8, seg: 12 }), 'accent', { at: [-.06 + s * .062, .02, .02], rot: [0, s * .22, 0] }], ['L', loft([[-.088, .057, .009], [.088, .057, .009]], { n: 8, seg: 12 }), 'linen', { at: [-.06 + s * .062, .02, .028], rot: [0, s * .22, 0] }]]),
  sewing: () => [['L', loft([[-.24, .1, .012], [-.18, .108, .02], [-.06, .092, .012], [.0, .07, .02], [.05, .05, .008]], { n: 3, seg: 22 }), 'accent', { at: [-.035, .0, .05], rot: [-.25, 0, .1] }], ['R', tube([[0, -.02, 0], [0, .05, 0]], [.0025, .0015], { n: 3, seg: 5 }), 'metal']],
  bow: () => [['L', tube([[0, -.47, -.1], [0, -.45, -.055], [0, -.26, .0], [0, 0, .012], [0, .26, .0], [0, .45, -.055], [0, .47, -.1]], [.005, .008, .013, .015, .013, .008, .005], { n: 24, seg: 8 }), 'wood'], ['L', tube([[0, -.465, -.09], [0, 0, -.1], [0, .465, -.09]], [.0026, .0026, .0026], { n: 2, seg: 4 }), 'linen']],
  runestone: () => [['L', ball(.032, .044, .026), 'glow', { at: [0, .05, .03] }], ['L', loft([[-.004, .036, .036], [.004, .036, .036]], { seg: 16 }), 'trim', { at: [0, .05, .03] }]],
};
/** the tools the townsfolk already carry (tools.js), for the loops life.js has */
const OLD = { hoe: 'hoe', mallet: 'mallet', rod: 'rod', spoon: 'spoon', openbook: 'openbook', sewing: 'sewing', bow: 'bow' };

// ---------------------------------------------------------------- what stands in front of them
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, metalness: 0, ...o });
const piece = (g, geo, m, at = [0, 0, 0], rot = [0, 0, 0]) => { const x = new THREE.Mesh(geo, m); x.position.set(...at); x.rotation.set(...rot); x.castShadow = x.receiveShadow = true; g.add(x); return x; };
const rock = () => new THREE.DodecahedronGeometry(1, 1);
const lumpy = (geo, k = .18, seed = 3) => { const p = geo.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = Math.sin(v.x * 7.1 + seed) * Math.cos(v.y * 5.3 - seed) * Math.sin(v.z * 6.7 + seed * 2); v.multiplyScalar(1 + n * k); p.setXYZ(i, v.x, v.y, v.z); } geo.computeVertexNormals(); return geo; };
const PROPS = {
  stool: () => { const g = new THREE.Group(), w = mat('#7a5a3a'); piece(g, new THREE.CylinderGeometry(.17, .17, .045, 14), w, [0, SEAT - .022, 0]); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; piece(g, new THREE.CylinderGeometry(.018, .022, SEAT - .04, 6), w, [Math.cos(a) * .11, (SEAT - .04) / 2, Math.sin(a) * .11], [Math.sin(a) * .12, 0, -Math.cos(a) * .12]); } return { g, at: [0, 0, -.02] }; },
  rock: () => { const g = new THREE.Group(), s = mat('#7d7870'), o = mat('#5e6a78', { metalness: .3, roughness: .5 }); piece(g, lumpy(rock()).scale(.42, .3, .34), s, [0, .2, 0]); piece(g, lumpy(rock(), .2, 7).scale(.22, .18, .2), s, [.32, .1, .1]); for (const [x, y, z] of [[-.12, .34, .2], [.1, .4, .1], [.02, .28, .27]]) piece(g, new THREE.OctahedronGeometry(.045), o, [x, y, z], [x * 9, y * 5, z * 7]); return { g, at: [0, 0, .78] }; },
  block: () => { const g = new THREE.Group(), b = mat('#6a5034'), w = mat('#c8a470'), bark = mat('#5a4430'); piece(g, new THREE.CylinderGeometry(.24, .27, .42, 12), b, [0, .21, 0]); piece(g, new THREE.CylinderGeometry(.235, .235, .012, 12), w, [0, .426, 0]); piece(g, new THREE.CylinderGeometry(.085, .09, .3, 10), bark, [0, .58, 0]); piece(g, new THREE.CylinderGeometry(.078, .078, .01, 10), w, [0, .735, 0]);
    for (let i = 0; i < 6; i++) { const a = i * 1.05; piece(g, new THREE.CylinderGeometry(.07, .07, .32, 8), i % 2 ? bark : b, [Math.cos(a) * .55 + .35, .04, Math.sin(a) * .3 - .2], [Math.PI / 2, a, 0]); } return { g, at: [0, 0, .78] }; },
  herb: () => { const g = new THREE.Group(), l = mat('#5c8a3c'), d = mat('#456e2e'), f = mat('#e8d26a'); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .04 + (i % 3) * .04; piece(g, new THREE.ConeGeometry(.03, .26 + (i % 4) * .05, 5), i % 2 ? l : d, [Math.cos(a) * r, .13, Math.sin(a) * r], [Math.sin(a) * .3, 0, Math.cos(a) * .3]); if (i % 3 === 0) piece(g, new THREE.SphereGeometry(.022, 6, 4), f, [Math.cos(a) * r * 1.4, .3, Math.sin(a) * r * 1.4]); } return { g, at: [0, 0, .66] }; },
  scrap: () => { const g = new THREE.Group(), wd = mat('#6e5640'), mt = mat('#6c6e70', { metalness: .4, roughness: .6 }), ru = mat('#8a5a3a', { roughness: 1 }); piece(g, new THREE.BoxGeometry(.38, .26, .3), wd, [0, .13, 0], [0, .3, 0]); piece(g, new THREE.BoxGeometry(.5, .04, .1), wd, [.05, .3, .02], [0, -.4, .35]); piece(g, new THREE.CylinderGeometry(.08, .08, .34, 10), ru, [-.28, .08, .1], [Math.PI / 2, 0, .6]); piece(g, new THREE.TorusGeometry(.09, .018, 6, 12), mt, [.26, .04, .12], [Math.PI / 2, 0, 0]); piece(g, new THREE.BoxGeometry(.18, .12, .14), mt, [.2, .32, -.05], [.2, .6, 0]); g.scale.setScalar(1.25); return { g, at: [0, 0, .8] }; },
  beam: () => { const g = new THREE.Group(), b = mat('#6a5034'), h = mat('#b08a62', { side: THREE.DoubleSide }); const A = new THREE.Vector3(0, .02, 1.3), B = new THREE.Vector3(0, .8, .42), len = A.distanceTo(B), beam = new THREE.Group(); beam.position.copy(A); beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(beam);
    piece(beam, new THREE.CylinderGeometry(.08, .09, len + .12, 10), b, [0, len / 2, 0]); piece(beam, new THREE.CylinderGeometry(.1, .1, .62, 12, 1, true, Math.PI * .35, Math.PI * 1.3), h, [0, len - .34, 0], [0, Math.PI, 0]);
    for (const s of [-1, 1]) { const f = new THREE.Vector3(s * .2, 0, .58), top = new THREE.Vector3(0, .72, .5), leg = new THREE.Group(); leg.position.copy(f); leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(f).normalize()); g.add(leg); piece(leg, new THREE.CylinderGeometry(.025, .03, f.distanceTo(top), 6), b, [0, f.distanceTo(top) / 2, 0]); }
    return { g, at: [0, 0, 0] }; },
  pot: () => { const g = new THREE.Group(), i = mat('#3a3a40', { metalness: .5, roughness: .5, side: THREE.DoubleSide }), w = mat('#5a4430'), fi = mat('#ff9a3a', { emissive: '#ff7a1a', emissiveIntensity: 1.4 }), st = mat('#7a7468');
    for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + .5; piece(g, new THREE.CylinderGeometry(.012, .012, .62, 6), i, [Math.cos(a) * .19, .31, Math.sin(a) * .19]); } piece(g, new THREE.TorusGeometry(.19, .012, 6, 18), i, [0, .6, 0], [Math.PI / 2, 0, 0]);
    piece(g, new THREE.SphereGeometry(.17, 14, 10, 0, Math.PI * 2, Math.PI * .4, Math.PI * .6), i, [0, .72, 0]); piece(g, new THREE.CircleGeometry(.155, 14), mat('#a07840'), [0, .76, 0], [-Math.PI / 2, 0, 0]);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; piece(g, new THREE.DodecahedronGeometry(.05), st, [Math.cos(a) * .22, .03, Math.sin(a) * .22]); } for (let k = 0; k < 3; k++) piece(g, new THREE.CylinderGeometry(.022, .022, .3, 6), w, [0, .05, 0], [Math.PI / 2, k * 1.05, 0]); piece(g, new THREE.ConeGeometry(.08, .22, 7), fi, [0, .16, 0]); return { g, at: [-.1, 0, .42] }; },
  anvil: () => { const g = new THREE.Group(), i = mat('#44464c', { metalness: .6, roughness: .45 }), w = mat('#5a4430'); piece(g, new THREE.CylinderGeometry(.18, .22, .5, 10), w, [0, .25, 0]); piece(g, new THREE.BoxGeometry(.16, .1, .2), i, [0, .55, 0]); piece(g, new THREE.BoxGeometry(.2, .08, .42), i, [0, .64, .02]); piece(g, new THREE.ConeGeometry(.06, .2, 8), i, [0, .645, .32], [Math.PI / 2, 0, 0]); piece(g, new THREE.BoxGeometry(.05, .02, .16), mat('#ff8a3a', { emissive: '#ff5a10', emissiveIntensity: 1.2 }), [.0, .69, -.02]); return { g, at: [0, 0, .5], turn: Math.PI / 2 }; },
  bench: () => { const g = new THREE.Group(), w = mat('#8a6a44'), d = mat('#6a5034'); piece(g, new THREE.BoxGeometry(.9, .08, .34), w, [0, .62, 0]); for (const x of [-.36, .36]) for (const z of [-.12, .12]) piece(g, new THREE.BoxGeometry(.05, .6, .05), d, [x, .3, z]); piece(g, new THREE.BoxGeometry(.5, .06, .14), mat('#b89060'), [.05, .69, .02], [0, .2, 0]); return { g, at: [0, 0, .5] }; },
};

// ---------------------------------------------------------------- what each life skill looks like
/** doing: the loop; tool: from TOOLS (or the townsfolk's, OLD); at: what they work on, from PROPS; sits: on a stool */
export const WORK = Object.freeze({
  herbalism: { doing: 'gather_herb', tool: 'sickle', at: 'herb' },
  farming: { doing: 'hoe', tool: 'hoe' },
  mining: { doing: 'mine', tool: 'pickaxe', at: 'rock' },
  woodcutting: { doing: 'chop_wood', tool: 'fellingaxe', at: 'block' },
  fishing: { doing: 'fish', tool: 'rod', sits: true },
  hunting: { doing: 'hunt', tool: 'bow' },
  salvaging: { doing: 'salvage', tool: 'crowbar', at: 'scrap' },
  cooking: { doing: 'stir', tool: 'spoon', at: 'pot' },
  medicine: { doing: 'grind', tool: 'pestle' },
  smithing: { doing: 'hammering', tool: 'mallet', at: 'anvil' },
  woodworking: { doing: 'hammering', tool: 'mallet', at: 'bench' },
  leatherworking: { doing: 'scrape_hide', tool: 'drawknife', at: 'beam' },
  tailoring: { doing: 'sitsew', tool: 'sewing', sits: true },
  tinkering: { doing: 'tinker', tool: 'spanner' },
  research: { doing: 'sitread', tool: 'openbook', sits: true },
  trading: { doing: 'offer' },
  performing: { doing: 'clap' },   // whoever performs plays their own instrument (playing below); this is for a figure without one
  enchanting: { doing: 'enchant', tool: 'runestone' },
});

const { m, EXTRA } = TAILOR, R = { rigid: 1 };
/** the colour slot of a piece as a part of someone made of parts */
const SLOTS = { wood: () => m('wood', 'plain'), metal: () => m('metal', 'plain'), leather: () => m('leather', 'plain'), linen: () => m('linen', 'plain'), accent: () => m('accent', 'plain'), trim: () => m('trim', 'plain'), glow: () => m('glow', 'plain') };
for (const [name, make] of Object.entries(TOOLS)) if (!OLD[name]) EXTRA['work' + name] ??= (p) => { for (const [hand, geo, slot, o = {}] of make()) p.add('grip' + hand, geo, SLOTS[slot](), { ...R, ...o, ...(slot === 'glow' ? { kind: 3 } : {}) }); };
/** the part name of a tool: the townsfolk's own where they have it (the bow's string draws back), else ours */
export const toolPart = (tool) => (tool ? (OLD[tool] ? 'extra:' + OLD[tool] : TOOLS[tool] ? 'extra:work' + tool : null) : null);
const HELD = new Set([...GEAR.arms, ...GEAR.hands, 'offdirk', 'staff', 'orbstaff', 'quiver', 'spear', 'tome', 'sewing', 'openbook', 'rod', 'spoon', 'quill', 'tray', 'cloth', 'tobaccopipe', 'meal', 'bread']);
/** What a skill looks like: a life skill's work (WORK), or 'play:' and an instrument ('sitplay:' on a chair). */
export const workOf = (skill) => { if (WORK[skill]) return WORK[skill]; const [, seated, k] = /^(sit)?play:(.+)$/.exec(skill ?? '') ?? []; return k && INSTRUMENTS[k] ? { doing: playing(k, !!seated).name, music: k, seated: !!seated } : null; };
/** somebody made of parts with their hands free for an instrument, and playing it */
export function atPlay(who, k, seated = false) { const d = playing(k, seated); return withInstrument({ ...who, held: 'none', carry: false, sheathes: false, pose: undefined, still: undefined, parts: [...who.parts.filter((x) => !(x.startsWith('extra:') && HELD.has(x.slice(6)))), ...[d.tool, d.also].filter(Boolean)] }, k); }
/** somebody made of parts as they stand to work: whatever they hold put away, the tool of the trade in hand */
export function atWork(who, skill) { if (/^(sit)?play:/.test(skill ?? '')) return atPlay(who, skill.slice(skill.indexOf(':') + 1), skill.startsWith('sit')); const W = WORK[skill]; if (!W) return null; const tool = toolPart(W.tool);
  return { ...who, held: W.tool === 'bow' ? 'bow' : 'none', carry: false, sheathes: false, pose: undefined, still: undefined, parts: [...who.parts.filter((x) => !(x.startsWith('extra:') && HELD.has(x.slice(6)))), ...(tool && !who.parts.includes(tool) ? [tool] : [])] }; }

const COLOURS = { wood: '#7a5638', metal: '#a4aab4', leather: '#5a3e2c', linen: '#e8dcc0', accent: '#8c3434', trim: '#c9a24c', glow: '#a8eaff' };
/** the tool as meshes, for one of the old fantasy four: { R: group, L: group } to hang on their hands */
export function toolMeshes(tool) { const out = { R: new THREE.Group(), L: new THREE.Group() }, make = TOOLS[tool]; if (!make) return null;
  for (const [hand, geo, slot, o = {}] of make()) { const x = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color: COLOURS[slot], ...(slot === 'glow' ? { emissive: COLOURS.glow, emissiveIntensity: 1.2 } : {}) })); if (o.rot) x.rotation.set(...o.rot); if (o.at) x.position.set(...o.at); x.castShadow = true; out[hand].add(x); }
  return out; }

/** what they work on (and a stool under whoever sits), set in front of them in their own space; dispose() when done */
export function workSet(skill) { const W = WORK[skill]; if (!W) return null; const root = new THREE.Group();
  for (const name of [W.at, W.sits && 'stool']) { if (!name) continue; const { g, at, turn = 0 } = PROPS[name](); g.position.set(...at); g.rotation.y = turn; root.add(g); }
  root.userData.dispose = () => root.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); });
  return root; }

/** What the Overworld's work bar says is being done, and by whom (their walk sheet, as the places draw them), or null.
 *  Every party figure (stand-in.js) looks at this each step. */
export const WORKING = { now: null };
/** sheet: the worker's walk sheet (as the party's walkers carry it: a beast or a fall marked on it is left off); skill: the life skill. Null stops. */
export function setWorking(job) { const sheet = job?.sheet ? splitPet(job.sheet.endsWith('#down') ? job.sheet.slice(0, -5) : job.sheet)[0] : null;
  WORKING.now = job && sheet && WORK[job.skill] ? { sheet, skill: job.skill } : null; }

/** Who of the party plays an instrument because the player asked them to (a performance): walk sheet -> instrument, or null. */
export const PLAYING = { now: null, heard: -1e9, evening: false };
export function setPlaying(list) { const own = (sheet) => splitPet(sheet.endsWith('#down') ? sheet.slice(0, -5) : sheet)[0]; PLAYING.now = list?.length ? new Map(list.filter((q) => q.sheet && INSTRUMENTS[q.k]).map((q) => [own(q.sheet), q.k])) : null; }
