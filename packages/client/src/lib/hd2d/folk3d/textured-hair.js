// @ts-nocheck
// Waves, ringlets, curls, coils, locs and braids. Loose curls are layers of short winding locks;
// tight curls are one soft tufted mass, ringlets, locs and braids are solid cords.
import * as THREE from 'three';
import { LOD, ball, tuftedGeo, ringletGeo, loft, headPt, smooth, tube, wisps } from './anime.js';
import { TAILOR, WEARS } from './folk.js';
const { V, S6, lerp, m, detail, H, HM, CAP, FR, hair, cap, braid, mass, fringe, loose, framing, kicks, pulled, HAIR, BEARD } = TAILOR;

const G = (k) => `rgb(${Math.round(128 * (1 + k))},0,255)`; // blue = matt, without glints
/** a comma of shade or light: thick in the middle, pointed at both ends */
const comma = (g, x, y, r, a0, a1, wide, k) => { const O = [], N = []; for (let i = 0; i <= 14; i++) { const t = i / 14, a = a0 + (a1 - a0) * t, w = wide * Math.sin(Math.PI * t); O.push([x + Math.cos(a) * (r + w * .5), y + Math.sin(a) * (r + w * .5)]); N.push([x + Math.cos(a) * (r - w * .5), y + Math.sin(a) * (r - w * .5)]); } g.fillStyle = G(k); g.beginPath(); for (const q of O.concat(N.reverse())) g.lineTo(...q); g.fill(); };
detail('coils', ({ g }) => { g.fillStyle = G(-.1); g.fillRect(0, 0, 256, 256); for (let i = 0; i < 46; i++) { const x = ((i * .7549) % 1) * 256, y = ((i * .5698) % 1) * 256, a = Math.sin(i * 4.1) * .7; for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) comma(g, x + dx, y + dy, 13 + (i % 3) * 3, a, a + 2.6, 6, i % 4 ? -.3 : .14); } }, 0);
detail('cord', ({ g }) => { g.fillStyle = G(-.02); g.fillRect(0, 0, 256, 256); for (let i = -2; i < 12; i++) { const y = i * 25.6; g.fillStyle = G(-.2); g.beginPath(); g.moveTo(-5, y); g.quadraticCurveTo(128, y + 30, 261, y + 14); g.quadraticCurveTo(128, y + 44, -5, y); g.fill(); } }, 0);
detail('plaited', ({ g }) => { g.fillStyle = G(-.26); g.fillRect(0, 0, 256, 256); for (let i = -1; i < 13; i++) for (const s of [0, 1, 2, 3]) { g.fillStyle = G(s % 2 ? .02 : .08); g.beginPath(); g.ellipse(32 + s * 64, (i + (s % 2 ? .5 : 0)) * 21.33 + 10, 38, 11, s % 2 ? .45 : -.45, 0, 7); g.fill(); } }, 0);
detail('rows', ({ g }) => { g.fillStyle = G(-.3); g.fillRect(0, 0, 256, 256); for (let x = 0; x < 11; x++) for (let y = -1; y < 17; y++) { g.fillStyle = G(y % 2 ? .06 : 0); g.beginPath(); g.ellipse((x + .5) * 23.27, y * 16 + 8, 9, 10, y % 2 ? .5 : -.5, 0, 7); g.fill(); } }, 0);
const COIL = m('hair', 'coils', 'hair'), CORD = m('hair', 'cord', 'tip'), PLAIT = m('hair', 'plaited', 'tip'), ROWS = m('hair', 'rows', 'hair');

/** tight curls over the head as one soft tufted mass, `off` deep, rounding in to the hairline */
function tufted(p, { off, line, low = .1, flow = 0, n, h, rep = 5, top = 1 }) { H(p, tuftedGeo((u, v) => { const front = -Math.cos(u * S6), x = Math.sin(u * S6) * -.4, y0 = lerp(low, line(x), smooth(-.02, .3, front)), e = Math.min(1, v / .3), y = lerp(y0, 1, Math.sin(v * Math.PI / 2) * .6 + v * .4), q = headPt(u, y, 0, flow), d = V(q.x, (q.y - .48) * .95, q.z + .03).normalize(); q.addScaledVector(d, off * Math.sqrt(1 - (1 - e) ** 2) - .012 * (1 - e)); if (front < 0) q.y -= off * .3 * (1 - e); return [q, d, smooth(-.05, .35, v)]; }, 84, 34, n, h, rep), COIL, { kind: 2 }); }
/** a round puff of tight curls */
const puffBall = (p, c, r) => H(p, tuftedGeo((u, v) => { const a = u * S6, b = v * Math.PI, d = V(Math.sin(b) * Math.sin(a), -Math.cos(b), Math.sin(b) * Math.cos(a)); return [V(...c).addScaledVector(d, r), d]; }, 52, 26, 46, r * .3, 3), COIL, { kind: 2 });
/** loose curls: layers of short winding locks, each lying over the next */
function curled(p, layers, o = {}) { layers.forEach(([end, lift, split, n = 11], i) => mass(p, (t) => end + (o.rise ?? .1) * t, { lift, split, n, seed: i, step: .24, skew: .035, gather: 0, wave: .05, turns: 21, phase: i * .7, point: 2, kick: .03, hang: (q) => .07 + lift + .02 * q, ...o })); }
/** a cord down a path; coil > 0 winds it into a ringlet */
function cords(p, list, mat, all = {}) { H(p, wisps(list.map(([pts, w, coil = 0, turns = 3, ph = 0]) => { if (!coil) return [pts, w, {}]; const c = new THREE.CatmullRomCurve3(pts), n = Math.round(turns * 6), q = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = ph + t * turns * S6, k = coil * smooth(0, .15, t) * (1 - .35 * t); return c.getPoint(t).add(V(Math.cos(a) * k, 0, Math.sin(a) * k)); }); return [q, w, { nv: Math.round(turns * (LOD.q > .6 ? 11 : 5)) }]; }), () => V(.02, 1, .03), { round: 1, single: 1, wave: 0, tip: .86, sway: .8, full: .95, ...all }), mat, { kind: 2 }); }
/** cords all round from the crown, y(side) = where each ends */
const hang = (n, ends, o = {}) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), u = lerp(o.from ?? .35, -(o.from ?? .35), t), s = Math.abs(u) / .35, l = (o.lift ?? .1) + (i % 2) * .03, e = ends(s) + ((i * 7) % 5 - 2) * (o.rag ?? .03), at = (k, y, f) => headPt(((u * k) + 1) % 1, y, f, .3).setY(y); return [at(1, .97 - (i % 3) * .05, .04), at(1, .84, l * .8), at(1, .55, l + .02), at(1, .2, l + .05), ...(e < 0 ? [at(.96, e * .5, l + .1), at(.9, e, l + .1)] : [at(1, e, l + .03)])]; });
/** a darker layer behind hanging cords, so no neck shows between them */
const lining = (p, end, mat = HM) => H(p, wisps(Array.from({ length: 7 }, (_, i) => { const u = (.27 - i / 6 * .54 + 1) % 1, at = (y, f) => headPt(u, y, f, .3).setY(y); return [[at(.7, .03), at(.3, .03), at(Math.min(.1, end * .5), .02), at(end, .0)], .17, {}]; }), (q) => V(q.x, 0, q.z).normalize(), { single: 1, wave: 0, dark: .55, tip: .85 }), mat, { kind: 2 });
const brow = (x) => .78 - Math.abs(x) * .5;

Object.assign(HAIR, {
  waves: (p) => { cap(p, .082, brow, .1); mass(p, (t) => -.55 + .2 * t, { lift: .14, step: .16, wave: .042, turns: 13, phase: .6 }); FR.parted(p, { wave: .024, turns: 13 }); loose(p, framing(-.2, .085), { wave: .035, turns: 9, phase: .5 }); },
  shortwaves: (p) => { cap(p, .082, brow, .16); mass(p, (t) => .12 + .12 * t, { lift: .11, step: .1, wave: .034, turns: 15, flick: .04 }); FR.swept(p, { wave: .026, turns: 15 }); loose(p, kicks(.3, .06), { wave: .02 }); },
  ringlets: (p) => { cap(p, .082, brow, .1); mass(p, () => .22, { lift: .1, step: .06 }); FR.parted(p); lining(p, -.3); const n = LOD.q > .6 ? 11 : 9; H(p, ringletGeo([...Array.from({ length: n }, (_, i) => { const u = (.33 - i / (n - 1) * .66 + 1) % 1, s = Math.abs(i / (n - 1) * 2 - 1), e = -.46 + .16 * s + (i % 3) * .05, at = (y, f) => headPt(u, y, f, .3).setY(y); return { c: new THREE.CatmullRomCurve3([at(.62, .1), at(.4, .14), at(.1, .15), at(e * .6, .14), at(e, .1)]), r: .105, turns: 5, ph: i * .37, v: i % 4, hand: i < n / 2 ? 1 : -1 }; }), ...[-1, 1].map((s) => ({ c: new THREE.CatmullRomCurve3([V(s * .37, .62, .22), V(s * .43, .4, .25), V(s * .43, .1, .25), V(s * .4, -.12, .24)]), r: .07, turns: 5, ph: s * .2, hand: s }))]), HM, { kind: 2 }); },
  curls: (p) => { cap(p, .1, brow, .14, HM, 3, .2); curled(p, [[.0, .13, .3], [.26, .185, .52], [.52, .235, .74]]); fringe(p, [[.34, 1, .01], [.52, 1, -.02], [.58, 1.1, -.025], [.54, 1, .02], [.56, 1, .015], [.34, 1, -.01]], { wave: .04, turns: 21, puff: .11 }); },
  bigcurls: (p) => { cap(p, .12, brow, .1, HM, 3, .3); curled(p, [[-.42, .19, .05], [-.05, .25, .3], [.34, .305, .6]], { wave: .062, turns: 15, step: .3, kick: .035 }); fringe(p, [[.2, 1, .01], [.46, 1.1, -.03], [.56, 1, -.03], [.54, 1.1, .03], [.2, 1, -.01]], { at: .54, wave: .045, turns: 15, puff: .14 }); },
  coily: (p) => { tufted(p, { off: .1, line: brow, low: .18, n: 170, h: .055, rep: 6 }); },
  afro: (p) => { tufted(p, { off: .31, line: (x) => .79 - Math.abs(x) * .42, low: .1, flow: .42, n: 120, h: .11, rep: 6 }); },
  fade: (p) => { cap(p, .022, brow, .24, CAP, 2); tufted(p, { off: .13, line: (x) => .8 - Math.abs(x) * .1, low: .72, n: 170, h: .06, rep: 6 }); },
  puffs: (p) => { cap(p, .035, brow, .14); pulled(p, .84); p.both((n, s) => { puffBall(p, [s * .42, .94, -.14], .27); H(p, ball(.07, .07, .07), m('accent', 'plain'), { at: [s * .29 * p.hs, .85 * p.hs, -.08 * p.hs] }); }); },
  highpuff: (p) => { cap(p, .035, brow, .14); pulled(p, .9); puffBall(p, [0, 1.14, -.2], .33); H(p, loft([[-.03, .2, .2], [.03, .2, .2]], {}), m('accent', 'plain'), { at: [0, .97 * p.hs, -.13 * p.hs], rot: [-.3, 0, 0] }); },
  locs: (p) => { cap(p, .05, brow, .12, m('hair', 'cord', 'hair'), 3); lining(p, -.05, CORD); cords(p, [...hang(25, (s) => -.3 + .22 * s, { lift: .085, from: .36 }).map((q) => [q, .058]), ...[[.46, .37, .34], [.5, .38, .46], [.54, .62, .44], [.55, .645, .3]].map(([a, b, e]) => [[headPt(a, .96, .04), headPt((a + b) / 2, .86, .11), headPt(b, .7, .11), headPt(b, e, .07)], .042])], CORD, { tip: .93 }); },
  shortlocs: (p) => { cap(p, .05, brow, .16, m('hair', 'cord', 'hair'), 3); cords(p, [...hang(21, (s) => .2 + .1 * s, { lift: .1, from: .35, rag: .05 }).map((q) => [q, .052]), ...[.4, .44, .48, .52, .56, .6].map((u, i) => [[headPt(u, .97, .03), headPt(u, .92, .12), headPt(u + (u - .5) * .2, .78, .15), headPt(u + (u - .5) * .3, .62 + (i % 2) * .04, .1)], .044])], CORD, { tip: .92 }); },
  boxbraids: (p) => { cap(p, .045, brow, .12, ROWS, 2); lining(p, -.55, PLAIT); const L = hang(29, (s) => -1.0 + .3 * s, { lift: .075, from: .365, rag: .05 }); cords(p, L.map((q) => [q, .043]), PLAIT, { tip: .95 }); L.forEach((q, i) => { if (i % 3) return; const e = q.at(-1); H(p, ball(.034, .034, .034), m('metal', 'plain'), { at: [e.x * p.hs, (e.y + .06) * p.hs, e.z * p.hs] }); }); },
  cornrows: (p) => { cap(p, .035, brow, .16, ROWS, 2); for (const x of [-.13, .13]) braid(p, [[x * .7, .24, -.42], [x, .06, -.5], [x * 1.2, -.2, -.49], [x * 1.25, -.52, -.46]], .1); },
  braidbun: (p) => { cap(p, .035, brow, .14, ROWS, 2); const c = [0, .98, -.3]; for (let k = 0; k < 3; k++) H(p, tube(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * S6, r = .17 - k * .05; return [Math.cos(a) * r, c[1] + k * .075, c[2] + Math.sin(a) * r]; }), [.062, .062], { n: 14, seg: 7 }), PLAIT); H(p, ball(.08, .06, .08), PLAIT, { at: [0, 1.17 * p.hs, -.3 * p.hs] }); },
  curlypony: (p) => { cap(p, .045, brow, .14); pulled(p, .8); FR.parted(p, { wave: .02 }); H(p, ringletGeo(Array.from({ length: 6 }, (_, i) => { const a = i / 6 * S6, x = Math.cos(a) * .14, z = Math.sin(a) * .1; return { c: new THREE.CatmullRomCurve3([V(x * .3, .82, -.46), V(x, .84, -.62 + z), V(x * 1.4, .45, -.7 + z), V(x * 1.3, -.1 + (i % 3) * .08, -.64 + z)]), r: .1, turns: 5, ph: i * .3, v: i % 4 }; })), HM, { kind: 2 }); H(p, ball(.08, .07, .08), m('accent', 'plain'), { at: [0, .82 * p.hs, -.44 * p.hs] }); },
});
Object.assign(BEARD, {
  coilbeard: (p) => { H(p, loft([[-.06, .1, .37, -.24], [0, .2, .415, -.16], [.1, .29, .42, -.1], [.18, .335, .385, -.02], [.3, .362, .2, .04], [.38, .372, .1, .06]], { n: 2.1, seg: 34, cap: 1, arc: [.2, .8], dy: (u, v) => (Math.abs(u - .5) < .09 ? -.05 * v * (1 - Math.abs(u - .5) / .09) : 0) }), COIL); BEARD.tache(p); },
});

/** Hair by texture: which styles suit whom, for the settings to draw from. */
WEARS.texture = ({ r, pick, fem, kid, old, dark }, style, hat) => {
  const curly = r() < (dark ? .82 : .24); if (!curly || !style || style === 'under' || style === 'underbraids' || style === 'bald') return style;
  if (hat) return dark ? pick(fem ? ['boxbraids', 'locs', 'coily'] : ['coily', 'locs', 'coily']) : pick(fem ? ['ringlets', 'waves'] : ['shortwaves', 'curls']);
  if (kid) return dark ? pick(fem ? ['puffs', 'puffs', 'boxbraids', 'afro', 'curls'] : ['coily', 'afro', 'fade', 'cornrows', 'curls']) : pick(fem ? ['ringlets', 'curls', 'waves'] : ['curls', 'shortwaves']);
  if (dark) return pick(old ? (fem ? ['coily', 'afro', 'locs', 'braidbun'] : ['coily', 'coily', 'locs']) : fem ? ['afro', 'boxbraids', 'locs', 'puffs', 'highpuff', 'bigcurls', 'braidbun', 'curlypony', 'coily', 'cornrows'] : ['coily', 'fade', 'afro', 'locs', 'shortlocs', 'cornrows', 'fade', 'curls']);
  return pick(fem ? ['ringlets', 'waves', 'bigcurls', 'curlypony', 'waves', 'curls'] : ['curls', 'shortwaves', 'shortwaves', 'curls', 'waves']);
};
