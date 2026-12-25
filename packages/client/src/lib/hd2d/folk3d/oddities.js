// @ts-nocheck
// Everything in the bestiary that is neither a person nor a plain four-legged beast: birds and bats, swimmers, crawlers,
// things with tentacles, plants, spirits, machines and swarms. The bodies stand on the rigs of creatures.js and
// beast-motion.js: `legs` (none, two or four), `many` (eight), `coil` (snakes), `blob` (soft or stiff, no limbs).
import 'three';
import { CRAB, HAMMERHEAD, HORNET, ORCA, REX, SCORPION, SHARK, SPIDER } from './bases.js';
import { ball, loft } from './anime.js';
import { addBeasts, CREATURES, WORKSHOP } from './creatures.js';
import { KIN, TAILOR } from './folk.js';
import { SHAPES } from './peoples.js';
import { egg, limb } from './sculpt.js';
import { ONTO_BACK, STINGING, BUSHY, FADING, FIRING, FLYING_GUN, HANGING, RAMMING, ROOTED, SAGGING, TEEMING, WIELDED, WOODEN } from './beast-motion.js';
import { BUGS, CHITIN } from './bugs.js';
import { BUILT, ENGINES, splinters, swarm } from './engines.js';
import { FEATHERED, FOWL } from './fowl.js';
import { GROWN, GROWTHS } from './growths.js';
import { COLOSSI, FIENDISH, HULKS, MATTER } from './hulks.js';
import { SHADES, SPUN } from './shades.js';
import { SEA, WET } from './sea.js';
import './menagerie.js';
import { SCALED, WYRMS } from './wyrms.js';

const { V, m, H } = TAILOR, { pipe, beastHead, browed } = SHAPES;
const { quad, both, QUADS, RIGS, K, HORN, DARK, EIGHT, spoke } = WORKSHOP;
const plain = (slot) => m(slot, 'plain');
const beast = (name, ...over) => (p) => { const f = quad(p, QUADS[name]); for (const g of over) g(p, f); };

/** small dark eyes set into the sides of a head (in head units) */
const beadeyes = (p, x, y, z, r, slot) => both((s) => { if (slot) H(p, ball(r * 1.5, r * 1.5, r * 1.5), plain(slot), { at: [s * x * p.hs, y * p.hs, z * p.hs] }); H(p, ball(r * .7, r * 1.1, r * 1.1), DARK, { at: [s * (x + (slot ? r * 1.0 : r * .2)) * p.hs, y * p.hs, (z + r * .3) * p.hs] }); H(p, ball(r * .3, r * .3, r * .3), plain('linen'), { at: [s * (x + (slot ? r * 1.6 : r * .7)) * p.hs, (y + r * .45) * p.hs, (z + r * .7) * p.hs], kind: 3 }); });
Object.assign(KIN, {
  comb: (p) => { for (let i = 0; i < 5; i++) H(p, ball(.045, .15 - Math.abs(i - 1.5) * .02, .1), plain('accent'), { at: [0, (.9 - Math.max(0, i - 2) ** 2 * .07) * p.hs, (.2 - i * .14) * p.hs] }); both((s) => H(p, ball(.045, .12, .06), plain('accent'), { at: [s * .07 * p.hs, .13 * p.hs, .3 * p.hs] })); },
  plume: (p) => { for (let i = 0; i < 4; i++) H(p, pipe([[0, .84, .06 - i * .1], [(i % 2 ? .06 : -.06), 1.14, -.06 - i * .14], [(i % 2 ? .1 : -.1), 1.3, -.34 - i * .16]], [.05, .06, .008], { n: 9, seg: 7 }), plain('glow')); },
  axehead: (p) => { beastHead(p, { lumps: [egg(0, .56, -.05, .27, .27, .32), egg(.1, .44, .06, .15, .17, .19, .12), browed(.13, .62, .18, .08), limb([0, .48, .18], [0, .45, .34], .15, .12, .1), egg(0, .1, -.04, .2, .24, .2, .14)], light: () => false }); H(p, loft([[-.18, .02, .26], [-.02, .1, .3], [.1, .09, .27], [.2, .02, .16]].map(([y, a, b]) => [y, a, b, b, 0, 0]), { seg: 20 }), HORN, { at: [0, .5 * p.hs, .56 * p.hs] }); H(p, pipe([[0, .33, .3], [0, .28, .5], [0, .26, .66]], [.085, .06, .006], { n: 7, seg: 8, flat: .6 }), HORN, { jaw: 1 }); },
  whalehead: (p) => { beastHead(p, { lumps: [egg(0, .47, -.18, .36, .39, .52), limb([0, .48, .0], [0, .43, .44], .33, .2, .2, 1), limb([0, .24, .1], [0, .24, .46], .17, .09, .08, 1.3)], light: (x, y, z) => y < .3, lip: [[0, .29, .67], [.1, .28, .58], [.19, .28, .4], [.25, .3, .2], [.28, .35, .04]] }); beadeyes(p, .272, .43, .3, .036); both((s) => H(p, ball(.02, .07, .13), plain('inner'), { at: [s * .318 * p.hs, .56 * p.hs, .05 * p.hs], rot: [-.35, s * .16, s * .2] })); },
  spearhead: (p) => { beastHead(p, { lumps: [egg(0, .47, -.2, .35, .38, .55), limb([0, .49, -.1], [0, .5, .7], .34, .05, .22, 1), limb([0, .27, .0], [0, .3, .42], .2, .07, .1, 1.2)], light: (x, y, z) => y < .4 + .1 * Math.max(0, z), lip: [[0, .345, .52], [.09, .33, .45], [.18, .29, .3], [.24, .25, .14]] }); beadeyes(p, .262, .52, .2, .044); both((s) => { H(p, ball(.012, .01, .016), DARK, { at: [s * .07 * p.hs, .47 * p.hs, .62 * p.hs] }); for (let i = 0; i < 4; i++) H(p, pipe([[s * .345, .56 - i * .01, -.12 - i * .075], [s * .36, .44, -.14 - i * .075], [s * .33, .32, -.12 - i * .075]], [.002, .011, .002], { n: 6, seg: 5 }), DARK); }); },
  threeeyes: (p) => { for (let i = 0; i < 3; i++) { const y = .82 - i * .12, z = .12 + i * .17; H(p, ball(.085, .062, .05), plain('glow'), { at: [0, y * p.hs, z * p.hs], rot: [-.6, 0, 0] }); H(p, ball(.022, .056, .03), DARK, { at: [0, (y + .014) * p.hs, (z + .034) * p.hs], rot: [-.6, 0, 0] }); } },
  finridge: (p) => { for (let i = 0; i < 5; i++) H(p, pipe([[0, .84 - Math.max(0, i - 1) * .13, .0 - i * .1], [0, 1.08 - i * .13, -.18 - i * .12]], [.08, .006], { n: 4, seg: 7 }), plain('fur')); },
});

// ---------------------------------------------------------------- what swims: a body with no legs that hangs in the air and swings its tail
Object.assign(QUADS, { hammerhead: HAMMERHEAD, rex: REX, shark: SHARK, whale: ORCA });

// ---------------------------------------------------------------- hulks: golems, colossi and the heavier fiends, who go on their knuckles
Object.assign(QUADS, COLOSSI, FIENDISH);

// ---------------------------------------------------------------- eight legs and what sits on them
/** knee: how high the knees stand; far: how far out the feet; from: where the legs leave the body */
const LEGS = { beetle: [.4, .8], roach: [.34, .8], tick: [.5, .85], moth: [.36, .42], xorn: [.5, .75], ankheg: [.5, .85], crawler: [.38, .75], rust: [.42, .75], remorhaz: [.44, .75] };
const joints = (k, s, [a, L, up]) => { const [knee, far] = LEGS[k], at = spoke(s, a); return [at(.14, .38), at(L * far * .52, knee + up), at(L * far, 0)]; };
const CRAWLER = RIGS.spider, crawlRig = (k, more = {}) => () => { const [, , J0, x] = CRAWLER(), J = {}, legs = []; for (const n of ['hips', 'belly', 'jaw']) J[n] = J0[n]; for (const [side, s] of [['L', 1], ['R', -1]]) EIGHT.forEach((e, i) => { const P = joints(k, s, e), n = ['leg' + side + i, 'shin' + side + i]; J[n[0]] = { at: P[0], up: 'hips', to: P[1] }; J[n[1]] = { at: P[1], up: n[0], to: P[2] }; legs.push({ bones: n, home: V(...P[2]), out: s, i }); }); return ['many', .74, J, { ...x, legs, kind2: k, ...more }]; };
const HOVER = { high: .7, bob: .06, slow: 3.2 };
for (const k of ['beetle', 'roach', 'xorn', 'ankheg', 'rust', 'remorhaz', 'crawler']) RIGS[k] = crawlRig(k); RIGS.moth = crawlRig('moth', { air: HOVER });
// the joints of the model it is drawn from
const modelRig = (k, Q, more = {}) => () => { const { hips, belly, jaw, tail2, legs: at } = Q.base.joints, J = { hips: { at: hips }, belly: { at: belly, up: 'hips' }, jaw: { at: jaw, up: 'hips' } }, legs = []; for (const [side, s] of [['L', 1], ['R', -1]]) for (let i = 0; i < 4; i++) { const P = at[side + i], n = ['leg' + side + i, 'shin' + side + i]; J[n[0]] = { at: P[0], up: 'hips', to: P[1] }; J[n[1]] = { at: P[1], up: n[0], to: P[2] }; legs.push({ bones: n, home: V(...P[2]), out: s, i }); } if (tail2) J.tail2 = { at: tail2, up: 'belly' }; const { h = .74, ...rest } = more; return ['many', h, J, { legs, girth: .3, middle: .42, kind2: k, ...rest }]; };
RIGS.crab = modelRig('crab', CRAB, { h: .8, middle: .5 }); RIGS.spider = modelRig('spider', SPIDER); RIGS.scorpion = modelRig('scorpion', SCORPION, { middle: .3, moves: STINGING }); for (const k of ['wasp', 'lancer']) RIGS[k] = modelRig(k, HORNET, { air: HOVER, middle: .6, moves: ONTO_BACK(1.24) });
RIGS.tick = crawlRig('tick');

// ---------------------------------------------------------------- bodies without limbs
const BODY = { hips: { at: [0, 0, 0], to: [0, .2, 0], r: .3 }, chest: { at: [0, .3, 0], up: 'hips', to: [0, .5, 0], r: .3 }, head: { at: [0, .56, 0], up: 'chest', to: [0, .9, 0], r: .3 } }, blobRig = (more = {}, h = .9) => () => ['blob', h, BODY, { girth: .4, middle: .4, ...more }];
const FLOAT = { high: .42, bob: .06 };
for (const k of ['bats', 'bugs', 'wasps', 'fishes', 'ravens', 'bots', 'shards']) RIGS[k] = blobRig({ air: { high: .18, bob: .09, slow: 3.4 }, moves: TEEMING }); for (const k of ['rats', 'spiders', 'snakes', 'beetles']) RIGS[k] = blobRig({ moves: TEEMING });
for (const k of ['mote', 'wisp', 'spirit', 'ghost', 'cloak', 'blade', 'eyeball', 'drone', 'lattice', 'crystal', 'mask']) RIGS[k] = blobRig({ air: FLOAT, moves: { blade: WIELDED, drone: FLYING_GUN, eyeball: HANGING, crystal: HANGING, lattice: HANGING, mask: HANGING }[k] ?? FADING }); for (const k of ['octopus', 'mushroom', 'mouther', 'leech', 'otyugh']) RIGS[k] = blobRig({ moves: k === 'mushroom' ? { die: ROOTED.die, rise: ROOTED.rise } : SAGGING }); for (const k of ['bush', 'bloom', 'vine']) RIGS[k] = blobRig({ moves: k === 'bush' ? BUSHY : ROOTED }); RIGS.flamebody = blobRig({ moves: FADING });
for (const k of ['turret', 'dummy', 'idol', 'tree', 'roper', 'tentacle', 'bot', 'cube']) RIGS[k] = blobRig({ stiff: 1, roots: k === 'roper' || k === 'tentacle', moves: { turret: FIRING, tree: WOODEN, roper: ROOTED, tentacle: ROOTED }[k] ?? RAMMING });
RIGS.mimic = () => ['legs', .7, { hips: { at: [0, .3, -.1], to: [0, .3, .2], r: .3 }, chest: { at: [0, .3, 0], up: 'hips', to: [0, .3, .3], r: .3 }, head: { at: [0, .46, -.26], up: 'chest', to: [0, .7, .2], r: .3 }, jaw: { at: [0, .46, -.26], up: 'chest' }, gullet: { at: [0, .46, -.2], up: 'chest' } }, { legs: [], tail: [], girth: .35, middle: .35, gape: -.8, deep: 0 }];
const ODD = { ...GROWTHS, ...SHADES, ...ENGINES };
const HERDS = { bat: FOWL.bat, hornbird: FOWL.hornbird, fish: SEA.fish, wasp: BUGS.wasp, beetle: BUGS.beetle, spider: BUGS.spider, roach: BUGS.roach, drone: ENGINES.drone, snake: SHADES.snake, rat: (p) => WORKSHOP.quad(p, QUADS.rat) };
Object.assign(ODD, {
  bats: swarm('bat', HERDS, 15, .42, { cells: 26 }), bugs: swarm('wasp', HERDS, 40, .13, { cells: 13 }), wasps: swarm('wasp', HERDS, 32, .18, { cells: 17 }), fishes: swarm('fish', HERDS, 20, .26), ravens: swarm('hornbird', HERDS, 11, .46, { cells: 28 }), bots: swarm('drone', HERDS, 13, .27, { cells: 26 }), shards: splinters,
  spiders: swarm('spider', HERDS, 20, .26, { ground: 1, cells: 22 }), snakes: swarm('snake', HERDS, 10, .3, { ground: 1, cells: 26 }), rats: swarm('rat', HERDS, 15, .48, { ground: 1, cells: 26 }), beetles: swarm('beetle', HERDS, 26, .2, { ground: 1, cells: 18 }),
});

QUADS.bonehorse = { ...QUADS.horse, tail: undefined };
addBeasts({
  ...HULKS, ...BUGS, ...ODD,
  hammerhead: beast('hammerhead'),
  shark: beast('shark'),
  whale: beast('whale'),
  rex: beast('rex'),
  ...FOWL, ...SEA, ...WYRMS,
});

const NOEYE = { eye: 'none', brow: 'none', size: .001 }, BIG = { iris: '#ffc040', size: .07 }, DOT = { iris: '#e8b040' }, SL = { pupil: 'slit', iris: '#f0c040', eyeX: .235, eyeY: .53 };
Object.assign(CREATURES, {
  golem: K({ skin: '#8e8a84', fur: '#75716c', glow: '#50d8f0' }), claygolem: K({ skin: '#b0805c', fur: '#8e6446', glow: '#ffd060' }), irongolem: K({ skin: '#6c7480', fur: '#565e6a', trim: '#b08a48', glow: '#ff7a38' }), scraphulk: K({ skin: '#8a6a4c', fur: '#6a727c', trim: '#c89a38', glow: '#ff5040' }), firehulk: K({ skin: '#5a2a24', fur: '#ee5a28', glow: '#ffc850' }), icehulk: K({ skin: '#8ac0e0', fur: '#b8e0f4', glow: '#f0fcff', dark: '#2c4a68' }), woodhulk: K({ skin: '#6a4c38', fur: '#4a7a3a', accent: '#7aa04c', glow: '#f0d860' }), toadfiend: K({ skin: '#6a7a4a', fur: '#4e5c36', inner: '#b8b080', horn: '#4a4038' }, BIG), dogfiend: K({ skin: '#8a3a44', inner: '#b8686c', fur: '#5a2430', horn: '#3a3038' }, BIG), boarfiend: K({ skin: '#8a5a68', inner: '#c08a90', fur: '#5a3a4c', horn: '#e0d4b8' }, BIG), bonehorse: K({ skin: '#e8e0cc', dark: '#2c262c', inner: '#e8e0cc', horn: '#8a8070', glow: '#a0f0c0' }, { size: .001 }),
  owl: K({ skin: '#8a6a4c', fur: '#6a4e38', inner: '#e8dcc4', horn: '#c8a050' }, { eye: 'round', iris: '#f0a830', size: .13 }), crane: K({ skin: '#f0eeec', fur: '#38343e', inner: '#ffffff', dark: '#38343e', horn: '#6a5a50', accent: '#d04038' }, { iris: '#c04030' }), goose: K({ skin: '#a89c8c', fur: '#7e7468', inner: '#f0ece4', horn: '#e88a30' }, { eye: 'round', iris: '#3a2a20', size: .07 }), axebeak: K({ skin: '#6a5a78', fur: '#4a3e58', inner: '#c8a890', horn: '#d8a848' }, { brow: 'angled' }), phoenix: K({ skin: '#d8543a', fur: '#e88a30', inner: '#f0b848', accent: '#3aa088', glow: '#ffd860', horn: '#e0b050' }, { iris: '#40e0b0' }), cockatrice: K({ skin: '#a8925c', fur: '#7a4a58', inner: '#e0c890', accent: '#d03838', horn: '#d0a048' }, { iris: '#e04838' }),
  bat: K({ skin: '#5a4650', fur: '#7e5660', inner: '#c89a98' }, { iris: '#e84838' }), wyvern: K({ skin: '#6a7a4c', fur: '#a87844', inner: '#d8cc9c', horn: '#d8ccb0' }, SL), darkmantle: K({ skin: '#5c5264', fur: '#74647c', inner: '#a890a8' }, { iris: '#e8d040' }), hornbird: K({ skin: '#34303c', fur: '#4a4454', horn: '#3e3a42', iris: '#b07a34' }, DOT), raven: K({ skin: '#23222c', fur: '#30303f', horn: '#2a2930', dark: '#121118', iris: '#3a2618' }, { ...DOT, iris: '#4a3222' }),
  shark: K({ skin: '#66788a', fur: '#4b5b6c', inner: '#e6eaec', dark: '#1a1c22' }, { ...NOEYE, iris: '#101014' }, { made: { skin: 'damp', fur: 'damp', inner: 'damp' } }), hammerhead: K({ skin: '#737970', fur: '#5e6664', inner: '#ebe9e0', dark: '#24272a' }, { ...NOEYE, iris: '#14161a' }, { made: { skin: 'damp', fur: 'damp', inner: 'damp' } }), whale: K({ skin: '#262a34', fur: '#8d939c', inner: '#f0f2f4', horn: '#f0f0e8', dark: '#0e1016' }, { ...NOEYE, iris: '#16141a' }, { made: { skin: 'damp', fur: 'damp', inner: 'damp' } }), fish: K({ skin: '#7a8a5c', fur: '#b8503c', inner: '#d88a50' }, NOEYE), seahorse: K({ skin: '#d8a050', fur: '#c06a4c', inner: '#f0d8a0' }, { eye: 'round', iris: '#3a4a80', size: .1 }), aboleth: K({ skin: '#4a6a6c', fur: '#7a4a68', inner: '#c8b8a8', glow: '#e84050' }, { size: .001 }), plesiosaur: K({ skin: '#4a7a8a', fur: '#3a6274', inner: '#d8e0d0' }, SL),
  hydra: K({ skin: '#4c7a60', fur: '#3a5c4c', inner: '#c8c890', horn: '#d8ccb0' }, SL), rex: K({ skin: '#7d6243', fur: '#483424', inner: '#cdb88c', horn: '#e4dac4', dark: '#4a2424' }, { ...SL, size: .07 }, { made: { skin: 'pebble', fur: 'pebble', inner: 'pebble', dark: 'matte' } }), bulette: K({ skin: '#7a7480', fur: '#5a5664', inner: '#b8a898', horn: '#d8d0c0' }, { iris: '#e8c040', size: .06 }), behir: K({ skin: '#3a5a9c', fur: '#2c447a', inner: '#b8c8e0', horn: '#c8c0b0' }, SL), drake: K({ skin: '#8a7040', fur: '#54462a', inner: '#d8c698', horn: '#d8ccb0' }, SL), larva: K({ skin: '#b8a07c', inner: '#e0d0b0', dark: '#7a5a3c', horn: '#7a4a2a' }, { size: .001 }),
  crab: K({ skin: '#c25430', inner: '#e8cfa4', fur: '#9c2c20', dark: '#2c2e3c' }, undefined, { made: { skin: 'shell', fur: 'shell', inner: 'shell', dark: 'shell' } }), scorpion: K({ skin: '#3c3034', fur: '#7c3c28', inner: '#a88a64', dark: '#17131a', accent: '#c84030', glow: '#e84030' }), beetle: K({ skin: '#4a3a34', fur: '#7a3428', glow: '#ffb040', dark: '#2a2024', horn: '#c8b090' }), roach: K({ skin: '#7a4a30', fur: '#94603c', glow: '#ffd060', horn: '#5a3a28' }), tick: K({ skin: '#8a5a50', fur: '#4a3434', glow: '#e04838' }), wasp: K({ skin: '#e0961a', fur: '#6a2c1c', inner: '#d8ecf0', dark: '#2a2228', horn: '#4a3428', accent: '#2a2228' }), lancer: K({ skin: '#d8a030', fur: '#7a4a28', inner: '#e8f0d8', dark: '#2a2228', horn: '#f0d890', accent: '#2a2228' }), moth: K({ skin: '#c8b090', fur: '#8a6a54', inner: '#f0e8d8', glow: '#e87838' }), xorn: K({ skin: '#8a7a6c', fur: '#6a5c54', horn: '#e0d4c0', glow: '#e8c040', accent: '#6a5c54' }), ankheg: K({ skin: '#8a7a40', fur: '#6a5a30', horn: '#d8c890', accent: '#6a5a30' }), crawler: K({ skin: '#8aa070', inner: '#c8d0a0', accent: '#d89080', glow: '#e8e060' }), rust: K({ skin: '#a8643c', fur: '#c88a50', horn: '#e0c8a0', glow: '#2a2020' }), remorhaz: K({ skin: '#5a8aa8', fur: '#8ab8d0', accent: '#4a6a90', glow: '#ff7a38', horn: '#e8dcc8' }),
  octopus: K({ skin: '#a8543e', fur: '#8e4038', inner: '#f0c8a8', glow: '#e8c040' }), otyugh: K({ accent: '#9a4a4c', dark: '#2c1c1c', skin: '#7a7050', fur: '#5a5440', inner: '#a89a70', horn: '#e0d4b0' }), roper: K({ skin: '#7a7068', fur: '#94887c', glow: '#e8b030' }), mushroom: K({ fur: '#a89098', skin: '#8a5aa0', inner: '#e0d0d8', glow: '#e8c8f0', dark: '#3a2a40' }), bloom: K({ skin: '#c84a68', accent: '#e8a0a8', fur: '#4a7a40' }), bush: K({ skin: '#5a8a40', fur: '#3e6a34', dark: '#26401f', horn: '#6a4a34', glow: '#f0e060' }), tree: K({ skin: '#6a4c38', fur: '#4a7a3a', accent: '#6a9a48', glow: '#f0d860', dark: '#2a1e1a' }), vine: K({ skin: '#4a6a38', fur: '#3a5a30', horn: '#c8b890' }), tentacle: K({ skin: '#6a4a80', inner: '#c8a0c8', glow: '#b060e0' }), leech: K({ skin: '#5a3a3c', fur: '#8a4a48', glow: '#e8d060' }), mouther: K({ accent: '#a04a50', dark: '#3a1a20', skin: '#c49684', glow: '#6a9ac8' }),
  mote: K({ skin: '#ff8a38', fur: '#e8502c', glow: '#ffc850', dark: '#4a2020' }), wisp: K({ skin: '#2f9c94', glow: '#9af0dc', linen: '#f4fffa' }), spirit: K({ skin: '#e8602c', fur: '#b83a28', glow: '#ffc850', dark: '#4a1a1a' }), flamebody: K({ skin: '#f06a2c', fur: '#d03c24', glow: '#ffd050', dark: '#5a1c18' }), ghost: K({ skin: '#b8c8d8', fur: '#94a8bc', inner: '#e0ecf4', glow: '#a0f0ff', dark: '#2a3444' }), cloak: K({ skin: '#4a4250', inner: '#8a7880', glow: '#ff5040', horn: '#d8ccb8' }), blade: K({ metal: '#c0c8d4', trim: '#d0a848', glow: '#80d0ff' }), crystal: K({ skin: '#a0c8e8', fur: '#c8a0e8', inner: '#e8f4ff', glow: '#ffffff', trim: '#e0c070' }), mask: K({ skin: '#f0e8dc', inner: '#ffffff', fur: '#d8c8f0', glow: '#ffe080', dark: '#3a3040' }),
  drone: K({ skin: '#8a94a0', fur: '#4a5260', inner: '#c0ccd8', glow: '#ff5040' }), turret: K({ skin: '#7a828c', fur: '#c89a38', glow: '#ff5040' }), eyeball: K({ skin: '#d8dce4', fur: '#8a94b0', glow: '#50b0ff', trim: '#f0d070' }), lattice: K({ skin: '#5a6478', fur: '#50e0d0', glow: '#60f0e0' }), bot: K({ skin: '#e0dcd0', accent: '#e05040', glow: '#50d8f0' }), dummy: K({ skin: '#c8ac78', wood: '#7a5638', trim: '#d8c07c' }), idol: K({ skin: '#a87840', fur: '#d0a050', metal: '#6a6470', glow: '#80f0a0' }), cube: K({ fur: '#5fa8b4', skin: '#90d8e0', inner: '#d8fbff' }), mimic: K({ skin: '#8a5a68', wood: '#8a5a38', trim: '#c8a050', accent: '#c04858', glow: '#f0c040' }),
  bats: K({ skin: '#4a3c48', fur: '#644c58' }), bugs: K({ skin: '#5a4a34', inner: '#d0dce0' }), wasps: K({ skin: '#e8b030', inner: '#e0ecf0' }), fishes: K({ skin: '#7a8a5c', fur: '#c05840', glow: '#f0d040' }), ravens: K({ skin: '#2e2a36', fur: '#3e3848', horn: '#5a5058' }), bots: K({ skin: '#7a8494', glow: '#ff5a40' }), shards: K({ skin: '#6a50c0', glow: '#60f0e0' }), rats: K({ skin: '#6a5e58', inner: '#d09a90', glow: '#e84838' }), spiders: K({ skin: '#3a3038' }), snakes: K({ skin: '#5a7a40', fur: '#8a7a3c' }), beetles: K({ skin: '#4a3a5c' }),
});
for (const k of ['eagle', 'owl', 'crane', 'goose', 'axebeak', 'phoenix', 'hornbird', 'raven', 'cockatrice', 'bat']) Object.assign(CREATURES[k], FEATHERED); CREATURES.raven.made = CREATURES.hornbird.made = { ...FEATHERED.made, horn: 'slick' }; CREATURES.bat.made = { ...FEATHERED.made, skin: 'nap', fur: 'leather' };
for (const k in SEA) Object.assign(CREATURES[k], WET);
CREATURES.fish.made = { ...WET.made, skin: 'scales' }; CREATURES.seahorse.made = { ...WET.made, skin: 'hide', fur: 'hide', inner: 'hide' };
for (const k of ['hydra', 'behir']) Object.assign(CREATURES[k], SCALED); CREATURES.drake.made = CREATURES.dragon.made;
CREATURES.bulette.made = { skin: 'hide', inner: 'hide', fur: 'husk', dark: 'nap', horn: 'horn' }; CREATURES.larva.made = { skin: 'damp', inner: 'damp', dark: 'damp', horn: 'shell' };
for (const k in GROWN) Object.assign(CREATURES[k], GROWN[k]);
for (const k in SPUN) Object.assign(CREATURES[k], SPUN[k]);
for (const [k, from] of Object.entries({ bats: 'bat', bugs: 'wasp', wasps: 'wasp', fishes: 'fish', ravens: 'hornbird', bots: 'drone', spiders: 'spider', snakes: 'snake', rats: 'rat', beetles: 'beetle' })) (CREATURES[k].from = from);
for (const k in BUILT) Object.assign(CREATURES[k], BUILT[k]);
for (const k in MATTER) Object.assign(CREATURES[k], MATTER[k]);
for (const k in CHITIN) Object.assign(CREATURES[k], CHITIN[k]);
CREATURES.wyvern.made = { skin: 'scales', fur: 'scales', inner: 'scales', dark: 'nap', horn: 'horn' };
CREATURES.darkmantle.part = 'bat';
for (const Q of Object.values(CREATURES)) if (Q.from) { const F = CREATURES[Q.from]; Q.col = { ...F.col }; Q.made = F.made; }

