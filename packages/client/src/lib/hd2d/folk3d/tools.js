// @ts-nocheck
// The things people hold while they do what life.js describes: each one a part like a garment, shown only in those poses.
import { TAILOR } from './folk.js';
import { ball, loft, tube } from './anime.js';
const { m, EXTRA } = TAILOR, R = { rigid: 1 }, wood = m('wood', 'plain'), metal = m('metal', 'plain'), dark = m('leather', 'plain');
/** a long handle in the right hand: +y points where the pose's `wr` does */
const pole = (p, from, to, r = .012) => p.add('gripR', tube([[0, from, 0], [0, to, 0]], [r, r], { n: 3, seg: 8 }), wood, R);
Object.assign(EXTRA, {
  broom: (p) => { pole(p, -.78, .42); p.add('gripR', loft([[-1.0, .012, .1], [-.98, .02, .115], [-.86, .024, .075], [-.76, .018, .024], [-.72, .012, .012]], { n: 3, seg: 16 }), m('wood', 'weave', 'wood'), R); p.add('gripR', loft([[-.8, .024, .044], [-.77, .021, .03]], { cap: 0, seg: 14 }), m('accent'), R); },
  hoe: (p) => { pole(p, -.3, .92); p.add('gripR', loft([[-.008, .012, .02], [.02, .075, .012], [.15, .085, .006], [.16, .08, .002]], { n: 5, seg: 14 }), metal, { ...R, at: [0, .92, 0], rot: [1.75, 0, 0] }); },
  mallet: (p) => { pole(p, -.07, .24, .013); p.add('gripR', loft([[-.075, .03, .03], [-.065, .036, .036], [.065, .036, .036], [.075, .03, .03]], { n: 5, seg: 14 }), metal, { ...R, at: [0, .24, 0], rot: [Math.PI / 2, 0, 0] }); },
  mug: (p) => { const at = [0, .0, .05]; p.add('gripR', loft([[-.055, .038, .038], [-.05, .043, .043], [.055, .04, .04], [.062, .036, .036], [.05, .033, .033], [.045, .001, .001]], { seg: 18, cap: 0 }), wood, { ...R, at }); for (const y of [-.03, .035]) p.add('gripR', loft([[y - .006, .044, .044], [y + .006, .044, .044]], { cap: 0, seg: 18 }), metal, { ...R, at }); p.add('gripR', tube([[0, .035, -.038], [0, .025, -.066], [0, -.02, -.066], [0, -.035, -.04]], [.007, .007], { n: 8, seg: 6 }), wood, { ...R, at }); },
  openbook: (p) => { for (const s of [-1, 1]) { const o = { ...R, at: [-.06 + s * .062, .02, .02], rot: [0, s * .22, 0] }; p.add('gripL', loft([[-.095, .064, .005], [.095, .064, .005]], { n: 8, seg: 12 }), m('accent', 'plain'), o); p.add('gripL', loft([[-.088, .057, .009], [.088, .057, .009]], { n: 8, seg: 12 }), m('linen', 'plain'), { ...o, at: [o.at[0], .02, .028] }); } },
  lute: (p) => { const o = { ...R, at: [-.01, .155, .15], rot: [-.12, 0, -1.2] }, at = (x, y, z) => ({ ...o, at: [o.at[0] + x, o.at[1] + y, o.at[2] + z] });
    p.add('body', loft([[-.2, .02, .012], [-.17, .1, .045], [-.09, .142, .068], [0, .128, .06], [.1, .066, .036], [.17, .028, .02]], { seg: 26, sub: 3 }), wood, o); p.add('body', loft([[-.185, .05, .004], [-.09, .125, .006], [0, .112, .006], [.1, .056, .005]], { seg: 20, sub: 3 }), m('linen', 'plain'), { ...o, at: at(0, 0, .058).at });
    p.add('body', loft([[.13, .02, .014], [.5, .016, .012], [.52, .02, .012], [.62, .024, .01]], { seg: 10 }), dark, { ...o, at: at(0, 0, .02).at }); p.add('body', ball(.034, .034, .004), dark, { ...o, at: at(-.01, -.004, .066).at }); },
  rod: (p) => { pole(p, -.22, .5, .012); p.add('gripR', tube([[0, .5, 0], [0, 1.1, .0], [0, 1.62, .06]], [.008, .004], { n: 8, seg: 6 }), wood, R); p.add('gripR', tube([[0, 1.62, .06], [0, 1.45, .8], [0, 1.0, 1.55]], [.0028, .0028], { n: 8, seg: 4 }), m('linen', 'plain'), R); },
  spoon: (p) => { pole(p, -.24, .1, .009); p.add('gripR', ball(.026, .034, .012), wood, { ...R, at: [0, -.26, 0] }); },
  quill: (p) => { p.add('gripR', tube([[0, -.05, 0], [0, .05, 0]], [.003, .005], { n: 3, seg: 6 }), dark, R); p.add('gripR', loft([[.03, .004, .003], [.08, .024, .004], [.2, .03, .004], [.28, .005, .003]], { n: 10, seg: 10 }), m('linen', 'plain'), R); },
  tray: (p) => { const on = (x, y, z) => ({ ...R, at: [x, .035 + y, .05 + z] }); p.add('gripL', loft([[0, .15, .15], [.006, .165, .165], [.022, .172, .172], [.02, .16, .16], [.01, .152, .152], [.009, .002, .002]], { seg: 28, cap: 0 }), wood, on(0, 0, 0));
    for (const [x, z] of [[-.07, .03], [.05, .06]]) p.add('gripL', loft([[0, .03, .03], [.004, .034, .034], [.085, .032, .032], [.09, .028, .028], [.078, .026, .026], [.074, .001, .001]], { seg: 16, cap: 0 }), metal, on(x, .012, z)); p.add('gripL', ball(.05, .032, .04), m('leather', 'plain'), on(.03, .035, -.065)); },
  cloth: (p) => p.add('gripR', ball(.065, .014, .05), m('linen'), { ...R, at: [0, -.01, .045] }),
  pipe: (p) => { p.add('gripR', tube([[0, .06, -.075], [0, .045, -.03], [0, .02, .02]], [.005, .007], { n: 8, seg: 7 }), dark, R); p.add('gripR', loft([[-.005, .01, .01], [.005, .019, .019], [.045, .02, .02], [.05, .016, .016], [.04, .013, .013], [.036, .001, .001]], { seg: 14, cap: 0 }), wood, { ...R, at: [0, .01, .03] }); },
  meal: (p) => { const at = [.0, .035, .045]; p.add('gripL', loft([[-.03, .026, .026], [-.025, .03, .03], [0, .055, .055], [.03, .068, .068], [.034, .064, .064], [.012, .052, .052], [.01, .001, .001]], { seg: 20, cap: 0 }), wood, { ...R, at }); p.add('gripL', ball(.056, .012, .056), m('linen', 'plain'), { ...R, at: [at[0], at[1] + .016, at[2]] });
    p.add('gripR', tube([[0, -.05, 0], [0, .1, 0]], [.005, .006], { n: 3, seg: 6 }), wood, R); p.add('gripR', ball(.016, .024, .008), wood, { ...R, at: [0, .115, 0] }); },
  bread: (p) => { p.add('gripR', ball(.036, .062, .03), m('wood', 'plain'), { ...R, at: [0, .035, .03] }); p.add('gripR', ball(.03, .03, .026), m('linen', 'plain'), { ...R, at: [0, .078, .03] }); },
  sewing: (p) => { p.add('gripL', loft([[-.24, .1, .012], [-.18, .108, .02], [-.06, .092, .012], [.0, .07, .02], [.05, .05, .008]], { n: 3, seg: 22 }), m('accent'), { ...R, at: [-.035, .0, .05], rot: [-.25, 0, .1] }); p.add('gripR', tube([[0, -.02, 0], [0, .05, 0]], [.0025, .0015], { n: 3, seg: 5 }), metal, R); },
});
/** what each doing needs in hand */
export const NEEDS = { sweep_floor: 'broom', hoe: 'hoe', hammering: 'mallet', sitdrink: 'mug', sitread: 'openbook', lute: 'lute', fish: 'rod', stir: 'spoon', writing: 'quill', tray: 'tray', scrub: 'cloth', lecture: 'openbook', smoke: 'pipe', siteat: 'meal', eat: 'bread', sitsew: 'sewing' };
