// @ts-nocheck
// Waves, ringlets, curls, coils, locs and braids. Loose curls are layers of short winding locks;
// tight curls are one soft tufted mass, ringlets are solid cords, locs and braids are round ropes laid over the skull.
import * as THREE from 'three';
import { LOD, ball, tuftedGeo, ringletGeo, loft, headPt, headAt, smooth, wisps } from './anime.js';
import { TAILOR, WEARS } from './folk.js';
const { V, S6, lerp, m, detail, H, HM, CAP, FR, hair, cap, braid, mass, fringe, loose, framing, kicks, pulled, HAIR, BEARD } = TAILOR;

const G = (k) => `rgb(${Math.round(128 * (1 + k))},0,255)`; // blue = matt, without glints
/** a comma of shade or light: thick in the middle, pointed at both ends */
const comma = (g, x, y, r, a0, a1, wide, k) => { const O = [], N = []; for (let i = 0; i <= 14; i++) { const t = i / 14, a = a0 + (a1 - a0) * t, w = wide * Math.sin(Math.PI * t); O.push([x + Math.cos(a) * (r + w * .5), y + Math.sin(a) * (r + w * .5)]); N.push([x + Math.cos(a) * (r - w * .5), y + Math.sin(a) * (r - w * .5)]); } g.fillStyle = G(k); g.beginPath(); for (const q of O.concat(N.reverse())) g.lineTo(...q); g.fill(); };
detail('coils', ({ g }) => { g.fillStyle = G(-.1); g.fillRect(0, 0, 256, 256); for (let i = 0; i < 46; i++) { const x = ((i * .7549) % 1) * 256, y = ((i * .5698) % 1) * 256, a = Math.sin(i * 4.1) * .7; for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) comma(g, x + dx, y + dy, 13 + (i % 3) * 3, a, a + 2.6, 6, i % 4 ? -.3 : .14); } }, 0);
detail('cord', ({ g }) => { g.fillStyle = G(-.03); g.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { const x = ((i * .7549) % 1) * 256, y = ((i * .5698) % 1) * 256, w = 60 + (i % 4) * 26, k = i % 3 ? -.13 : .07; g.fillStyle = G(k); for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) { g.beginPath(); g.ellipse(x + dx, y + dy, w, 4 + (i % 3) * 2, .16, 0, 7); g.fill(); } } }, 0);
detail('plaited', ({ g }) => { g.fillStyle = G(-.42); g.fillRect(0, 0, 256, 256); for (let i = -1; i < 9; i++) for (const s of [0, 1, 2, 3]) { const x = 32 + s * 64, y = (i + (s % 2 ? .5 : 0)) * 32 + 16, a = s % 2 ? .62 : -.62; g.fillStyle = G(-.06); g.beginPath(); g.ellipse(x, y, 37, 13.5, a, 0, 7); g.fill(); g.fillStyle = G(.1); g.beginPath(); g.ellipse(x, y - 2, 27, 6.5, a, 0, 7); g.fill(); } }, 0);
const COIL = m('hair', 'coils', 'hair'), CORD = m('hair', 'cord', 'tip'), PLAIT = m('hair', 'plaited', 'tip');

/** tight curls over the head as one soft tufted mass, `off` deep, rounding in to the hairline */
function tufted(p, { off, line, low = .1, flow = 0, n, h, rep = 5, top = 1 }) { H(p, tuftedGeo((u, v) => { const front = -Math.cos(u * S6), x = Math.sin(u * S6) * -.4, y0 = lerp(low, line(x), smooth(-.02, .3, front)), e = Math.min(1, v / .3), y = lerp(y0, 1, Math.sin(v * Math.PI / 2) * .6 + v * .4), q = headPt(u, y, 0, flow), d = V(q.x, (q.y - .48) * .95, q.z + .03).normalize(); q.addScaledVector(d, off * Math.sqrt(1 - (1 - e) ** 2) - .012 * (1 - e)); if (front < 0) q.y -= off * .3 * (1 - e); return [q, d, smooth(-.05, .35, v)]; }, 84, 34, n, h, rep), COIL, { kind: 2 }); }
/** a round puff of tight curls */
const puffBall = (p, c, r) => H(p, tuftedGeo((u, v) => { const a = u * S6, b = v * Math.PI, d = V(Math.sin(b) * Math.sin(a), -Math.cos(b), Math.sin(b) * Math.cos(a)); return [V(...c).addScaledVector(d, r), d]; }, 52, 26, 46, r * .3, 3), COIL, { kind: 2 });
/** loose curls: layers of short winding locks, each lying over the next */
function curled(p, layers, o = {}) { layers.forEach(([end, lift, split, n = 11], i) => mass(p, (t) => end + (o.rise ?? .1) * t, { lift, split, n, seed: i, step: .24, skew: .035, gather: 0, wave: .05, turns: 21, phase: i * .7, point: 2, kick: .03, hang: (q) => .07 + lift + .02 * q, ...o })); }
/** a darker layer behind hanging cords, so no neck shows between them */
const lining = (p, end, mat = HM) => H(p, wisps(Array.from({ length: 7 }, (_, i) => { const u = (.27 - i / 6 * .54 + 1) % 1, at = (y, f) => headPt(u, y, f, .3).setY(y); return [[at(.7, .03), at(.3, .03), at(Math.min(.1, end * .5), .02), at(end, .0)], .17, {}]; }), (q) => V(q.x, 0, q.z).normalize(), { single: 1, wave: 0, dark: .55, tip: .85 }), mat, { kind: 2 });
const brow = (x) => .78 - Math.abs(x) * .5;
const clamp01 = (t) => Math.max(0, Math.min(1, t)), NEAR = () => LOD.q > .6, MID = V(0, .5, -.03);
/** the point on the skull that lies in the direction of q, `off` above it */
const onSkull = (q, off = 0) => { const d = q.clone().sub(MID).normalize(); let a = 0, b = 1.2; for (let i = 0; i < 14; i++) { const k = (a + b) / 2, w = d.clone().multiplyScalar(k).add(MID), h = headAt(Math.min(1, w.y)); if (w.y < 1 && Math.abs(w.x / h[1]) ** 2.15 + Math.abs(w.z / (w.z > 0 ? h[2] : h[3])) ** 2.15 < 1) a = k; else b = k; } return d.multiplyScalar(a + off).add(MID); };
/** Ropes of hair: each a round cord along its points, w thick, its picture wound once round it. Its frame follows the head, so it never twists or kinks. */
function ropeGeo(list, { rep = 3, core = MID, root = .6, tip = .8, flat = .85 }) {
  const P = [], U = [], K = [], N = [], I = [], sg = NEAR() ? 8 : 5;
  list.forEach(({ pts, w, tone = 1 }, k) => {
    const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'), long = c.getLength(), n = Math.max(5, Math.round(long / (NEAR() ? .075 : .16))), o = P.length / 3;
    for (let j = -1; j <= n + 2; j++) {
      const t = clamp01(j / n), over = Math.max(0, j - n), q = c.getPointAt(t), T = c.getTangentAt(t), out = q.clone().sub(core.y > q.y ? V(core.x, q.y, core.z) : core), S = T.clone().cross(out).normalize(), O = S.clone().cross(T).normalize(), r = (j < 0 ? .02 : over ? [.72, .02][over - 1] : 1) * w * lerp(root, 1, smooth(0, .22, t)) * lerp(1, tip, smooth(.7, 1, t));
      if (j < 0) q.addScaledVector(T, -w * root * .6); if (over) q.addScaledVector(T, w * [.42, .66][over - 1]);
      for (let i = 0; i <= sg; i++) { const a = (i / sg - .5) * S6, x = Math.sin(a), y = Math.cos(a) * flat, d = S.clone().multiplyScalar(x).addScaledVector(O, y); P.push(q.x + d.x * r, q.y + d.y * r, q.z + d.z * r); d.normalize(); if (j < 0) d.lerp(T, -.8).normalize(); if (over) d.lerp(T, [.45, .95][over - 1]).normalize(); N.push(d.x, d.y, d.z); U.push(i / sg, k * .37 + t * long * rep); const g = tone * lerp(.5, 1.02, smooth(-.75, .55, y)); K.push(g, g, g); }
    }
    for (let j = 0; j <= n + 2; j++) for (let i = 0; i < sg; i++) { const a = o + j * (sg + 1) + i, b = a + sg + 1; I.push(a, a + 1, b + 1, a, b + 1, b); }
  });
  const g = new THREE.BufferGeometry(); for (const [k, d, z] of [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['color', K, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(d, z)); g.setIndex(I); return g;
}
/** ropes from a middle parting: over the skull, then straight down. They lie in two layers, the ones from the parting on top. ends(side) = where they end, side 0 at the back .. 1 beside the face */
function partedRopes({ n, w, ends, lift = .05, rag = .05, from = .355, sway = .02 }) {
  const L = [], k = NEAR() ? 1 : .62;
  for (const [layer, count] of [[0, Math.round(n * .8 * k)], [1, Math.round(n * k)]]) for (let i = 0; i < count; i++) {
    const f = (i + .5) / count * 2 - 1, s = Math.abs(f), u = (f * from * (layer ? 1 : .96) + 1) % 1, side = f < 0 ? 1 : -1, off = lift + layer * w * 1.15, low = ends(s) + (((i * 7 + layer * 3) % 5) - 2) * rag - (layer ? 0 : .04), a = f * 1.5;
    const start = layer ? (s < .3 ? V(-Math.sin(a * 2.6) * .07, 1.1, -.2 - Math.cos(a * 2.6) * .07) : V(0, lerp(1.1, .84, ((s - .3) / .7) ** 2), lerp(-.2, .46, (s - .3) / .7))) : headPt(u, .86, 0), mid = headPt(u, .56, 0), pts = [0, .3, .62, 1].map((t) => onSkull(start.clone().lerp(mid, t), lerp(layer ? off * .8 : 0, off, smooth(0, .5, t))));
    const at = (y, out, turn = 1) => headPt((f * from * turn + 1) % 1, .36, out, .3).setY(y), bend = Math.sin(i * 2.4 + layer) * sway;
    for (let y = .28, j = 0; y > low + .1; y -= .3, j++) pts.push(at(y, off + (j ? .035 : .01) + (j % 2 ? bend : -bend), lerp(1, .93, Math.min(1, j / 3))));
    pts.push(at(low, off + .04, .93)); L.push({ pts, w: w * (NEAR() ? 1 : 1.5), tone: layer ? 1 : .8 });
  }
  return L;
}
/** short ropes all round from the crown */
function crownRopes({ n, w, ends, lift = .05 }) {
  const L = [], k = NEAR() ? 1 : .62;
  for (const [layer, count] of [[0, Math.round(n * k)], [1, Math.round(n * .85 * k)]]) for (let i = 0; i < count; i++) {
    const u = (i + layer * .5) / count, a = u * S6, front = -Math.cos(a), low = ends(front) + layer * .07 + (((i * 7 + layer * 2) % 5) - 2) * .022, start = V(-Math.sin(a) * (layer ? .05 : .16), 1.1, -.08 - Math.cos(a) * (layer ? .05 : .16)), off = lift + layer * w * 1.1;
    const pts = [[0, .5], [.35, 1.1], [.7, 1.25], [1, 1]].map(([t, h]) => onSkull(start.clone().lerp(headPt(u, Math.max(.5, low), 0), t), off * h));
    if (low < .42) pts.push(headPt(u, .4, off + .02, .3).setY(low)); L.push({ pts, w: w * (NEAR() ? 1 : 1.5), tone: layer ? 1 : .8 });
  }
  return L;
}
/** rows plaited flat on the head from the hairline: back over the head to two tails, or (to) all round up to one point */
function rowsOf({ n, w = .05, to }) {
  const hem = (u) => { const a = u * S6, front = -Math.cos(a); return lerp(.17, brow(Math.sin(a) * .4) + .01, smooth(-.02, .3, front)); };
  const line = Array.from({ length: 241 }, (_, i) => headPt(i / 240, hem(i / 240), 0, .1)), far = [0]; line.forEach((q, i) => i && far.push(far[i - 1] + q.distanceTo(line[i - 1]) * (q.y < .5 && q.z > -.1 ? .75 : 1)));
  if (to) return Array.from({ length: n }, (_, i) => { const d = (i + .5) / n * far[240], a = line[far.findIndex((x) => x >= d)]; return { w, pts: [0, .2, .4, .6, .8, 1].map((t) => onSkull(a.clone().lerp(to, t), w * .35)) }; });
  return Array.from({ length: n }, (_, i) => { const b = ((i + .5) / n * 2 - 1) * 1.33, x = Math.tan(b), P = []; for (let k = 0; k <= 48; k++) { const f = k / 48 * 4.2 - .3, q = onSkull(V(lerp(x, Math.sign(b) * .24 + x * .1, smooth(1.7, 3.5, f)), Math.sin(f), Math.cos(f)).add(MID), w * .35), u = Math.atan2(-q.x, -q.z) / S6; if (q.y > hem((u + 1) % 1)) P.push(q); } return { w, pts: P.filter((_, k) => k % 4 === 0 || k === P.length - 1) }; });
}
/** ropes on a head, with this picture on them */
const ropes = (p, list, mat, o = {}) => H(p, ropeGeo(list, o), mat, { kind: 2 });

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
  locs: (p) => { cap(p, .055, brow, .12, m('hair', 'cord', 'hair'), 3); ropes(p, partedRopes({ n: 28, w: .056, ends: (s) => -.32 + .2 * s }), CORD, { rep: 2.2 }); },
  shortlocs: (p) => { cap(p, .055, brow, .16, m('hair', 'cord', 'hair'), 3); ropes(p, crownRopes({ n: 26, w: .052, ends: (f) => (f > .3 ? lerp(.3, .66, smooth(.3, .75, f)) : lerp(.06, .3, smooth(-.6, .3, f))) }), CORD, { rep: 2.4 }); },
  boxbraids: (p) => { cap(p, .045, brow, .12, CAP, 2); const L = partedRopes({ n: 37, w: .041, ends: (s) => -1 + .3 * s, rag: .04, sway: .012 }); ropes(p, L, PLAIT, { rep: 2.6, tip: .75 }); L.forEach(({ pts }, i) => { if (i % 4) return; const e = pts.at(-1); H(p, ball(.036, .03, .036), m('metal', 'plain'), { at: [e.x * p.hs, (e.y + .05) * p.hs, e.z * p.hs] }); }); },
  cornrows: (p) => { cap(p, .02, brow, .16, CAP, 2); ropes(p, rowsOf({ n: NEAR() ? 18 : 11, w: NEAR() ? .052 : .08 }), PLAIT, { rep: 1.7, root: .7 }); const tail = (s) => ({ w: .075, pts: [V(s * .13, .34, -.42), V(s * .14, .16, -.45), V(s * .16, -.2, -.47), V(s * .165, -.55, -.44)] }); ropes(p, [tail(-1), tail(1)], PLAIT, { rep: 1.4, tip: .6 }); },
  braidbun: (p) => { cap(p, .02, brow, .14, CAP, 2); ropes(p, rowsOf({ n: NEAR() ? 27 : 17, w: NEAR() ? .046 : .07, to: V(0, .98, -.36) }), PLAIT, { rep: 1.7, tip: .6 }); const pts = Array.from({ length: 30 }, (_, i) => { const t = i / 29, a = t * S6 * 2.5 + 2, r = lerp(.165, .035, t); return V(Math.cos(a) * r, lerp(0, .13, Math.sqrt(t)), Math.sin(a) * r).applyAxisAngle(V(1, 0, 0), -.75).add(V(0, .97, -.36)); }); H(p, ball(.16, .12, .16), HM, { at: [0, .97 * p.hs, -.36 * p.hs] }); ropes(p, [{ pts, w: .075 }], PLAIT, { rep: 1.4, core: V(0, .85, -.25), root: .9, tip: .9 }); },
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
