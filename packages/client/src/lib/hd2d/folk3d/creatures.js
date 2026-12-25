// @ts-nocheck
// Beasts and monsters. They stand on the ground (y = 0) and look towards +z, in metres, and are drawn by the same
// Solo and Crowd as people: each is one part, 'beast:<name>', and one entry in CREATURES with its colours and eyes.
import * as THREE from 'three';
import { FORMS, jointsOf } from './form.js';
import { animal, headStand } from './animals.js';
import { baseJoints, based } from './base.js';
import { SKULLS } from './skulls.js';
import { ball, loft, sheet, smooth } from './anime.js';
import { carriedBy, HEAVY, makeRig, WINGED } from './beast-motion.js';
import { BEAST, KIN, TAILOR, person } from './folk.js';
import { SHAPES } from './peoples.js';
import { clay, egg, limb, onSkin, skinAlong } from './sculpt.js';
import './anatomy.js';
const { V, m, H, SLOT, lerp } = TAILOR, { pipe, blade, swayed, flip, beastFace, LEAF } = SHAPES, PI = Math.PI, GLOW = { kind: 3 };
const HEAD_Y = 1.355, SKIN = m('skin', 'plain'), HORN = m('horn', 'plain'), DARK = m('dark', 'plain');
const both = (f) => { for (const s of [-1, 1]) f(s); };
const put = (p, g, mt, o = {}) => p.add('body', g, mt, { ...o, at: [0, -.84, 0], rot: undefined, s: undefined });
/** colours a shape by place: at(x, y, z) names the slot */
const paint = (g, at) => { const P = g.attributes.position, a = new Float32Array(P.count); for (let i = 0; i < P.count; i++) a[i] = SLOT[at(P.getX(i), P.getY(i), P.getZ(i))]; g.setAttribute('slot', new THREE.BufferAttribute(a, 1)); return g; };
const PLACE = new THREE.Vector3();
/** Ties everything drawn by `make` to joints: `who` is a joint, a list of joints (each point goes with the nearest), or a function of the point. */
function tie(p, who, make) {
  const D = p.d, from = D.position.length / 3; make(); const { rig } = p, one = typeof who === 'string', known = new Map();
  for (let i = from; i < D.position.length / 3; i++) { PLACE.set(D.position[i * 3], D.position[i * 3 + 1], D.position[i * 3 + 2]); let hair = 0; if (D.aR) { const x = D.aR[i * 3], y = D.aR[i * 3 + 1], z = D.aR[i * 3 + 2]; if (x || y || z) { hair = x + y * 1013.7 + z * 99991.3; PLACE.set(x, y, z); } } // every layer of a hair moves with its root
    const to = typeof who === 'function' ? (known.get(hair) ?? who(PLACE, i)) : who; if (hair && typeof who === 'function') known.set(hair, to); const L = typeof who === 'function' ? to : one ? [[rig.id[who], 1]] : typeof to === 'string' ? [[rig.id[to], 1]] : carriedBy(rig, to, PLACE); for (let k = 0; k < 3; k++) { D.aB[i * 4 + k] = L[k]?.[0] ?? 0; D.aW[i * 4 + k] = Math.round((L[k]?.[1] ?? 0) * 255); } }
}
const middleX = (g) => { const P = g.attributes.position; let x = 0; for (let i = 0; i < P.count; i++) x += P.getX(i); return x; };
const lipAt = (lip, z) => { let i = 0; while (i < lip.length - 2 && z < lip[i + 1][2]) i++; const [, y0, z0] = lip[i], [, y1, z1] = lip[i + 1]; return lerp(y0, y1, Math.max(0, Math.min(1, (z0 - z) / (z0 - z1 || 1)))); };
/** Parts made for a person's head, moved to where this creature carries its own: at (metres), turned, and scaled. A head gets jaws that open. */
function graft(p, names, at, { rot = [0, 0, 0], s = 1, long = 1, slight = 1, joint = 'head', y0 = HEAD_Y, to = 'head', teeth = 1, side = 0 } = {}) {
  const M4 = new THREE.Matrix4().compose(V(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), V(s * slight, s, s * long)), R = new THREE.Matrix3().getNormalMatrix(M4), v = V(0, 0, 0), D = p.d, { rig } = p, hs = p.hs;
  for (const name of [names].flat()) {
    const add = p.add, from = D.position.length / 3, spans = []; p.raised = 0; p.lip = null;
    p.add = function (j, g, mt, o = {}) { if (j !== joint || (side && middleX(g) * side < 0)) return undefined; const a = D.position.length / 3, r = add.call(this, j, g, mt, o); spans.push([a, D.position.length / 3, o]); return r; }; p.noNeck = p.noThroat = 1;
    try { KIN[name](p); if (p.lip && teeth) fangs(p, p.lip, p.raised, name === 'mousehead'); } finally { delete p.add; delete p.noNeck; delete p.noThroat; }
    const lift = p.raised, lip = p.lip, jaws = joint === 'head' && rig.id.jaw !== undefined && (lip || spans.some((q) => q[2].jaw)), back = lip?.at(-1) ?? [0, .4, .36], hinge = back[2] - .04;
    if (jaws) { rig.J.jaw.at.set(0, (back[1] + .02 + lift) * hs, hinge * hs).applyMatrix4(M4); rig.J.gullet.at.copy(rig.J.jaw.at); rig.deep = lip ? (lip[0][2] - hinge) * hs * s * long * .72 : .01; }
    for (const [a, b, o] of spans) for (let i = a; i < b; i++) {
      const k = i * 3, x = D.position[k], y = (D.position[k + 1] - y0) / hs - lift, z = D.position[k + 2] / hs; let L = [[rig.id[to] ?? 0, 1]];
      if (jaws && to === 'head') { if (o.jaw) L = [[rig.id.jaw, 1]]; else if (lip && o.kind === 1 && z > hinge - .1 && !o.still) { const d = y - lipAt(lip, z), w = smooth(hinge - .08, hinge + .12, z); if (d < -.013) L = [[rig.id.jaw, w], [rig.id.head, 1 - w]]; else if (d < .013 && z > hinge + .05) { L = [[rig.id.gullet, 1]]; D.aS[i * 4] = SLOT.dark; D.aS[i * 4 + 3] = 0; } } }
      for (let n = 0; n < 3; n++) { D.aB[i * 4 + n] = L[n]?.[0] ?? 0; D.aW[i * 4 + n] = Math.round((L[n]?.[1] ?? 0) * 255); } void x;
      v.set(D.position[k], D.position[k + 1] - y0, D.position[k + 2]).applyMatrix4(M4); D.position[k] = v.x; D.position[k + 1] = v.y; D.position[k + 2] = v.z; v.set(D.normal[k], D.normal[k + 1], D.normal[k + 2]).applyMatrix3(R).normalize(); D.normal[k] = v.x; D.normal[k + 1] = v.y; D.normal[k + 2] = v.z;
    } void from;
  }
}
/** Teeth and a tongue that stay hidden until the jaws part. */
function fangs(p, lip, lift, gnaws) {
  const c = new THREE.CatmullRomCurve3(lip.map((q) => V(q[0] * .8, q[1] + lift, q[2] - .03))), W = m('linen', 'plain'), long = lip[0][2] - lip.at(-1)[2];
  both((s) => { for (const [t, l, r, jaw] of gnaws ? [[.07, .055, .014, 0], [.06, .035, .012, 1]] : [[.16, .068, .017, 0], [.3, .026, .012, 0], [.42, .026, .012, 0], [.55, .026, .013, 0], [.1, .05, .014, 1], [.24, .022, .011, 1], [.36, .022, .012, 1], [.48, .022, .012, 1]]) { const q = c.getPoint(t), d = jaw ? 1 : -1; H(p, pipe([[q.x * s, q.y - d * .02, q.z], [q.x * s, q.y + d * l * .5, q.z], [q.x * s, q.y + d * l, q.z - .008]], [r, r * .8, .001], { n: 3, seg: 6 }), W, { jaw }); } });
  const z = lip[0][2], y = lift - .035; H(p, pipe([[0, lip.at(-1)[1] + y, z - long * .9], [0, lip[1][1] + y, z - long * .45], [0, lip[0][1] + y - .005, z - long * .12]], gnaws ? [.02, .024, .014] : [.05, .055, .03], { n: 6, seg: 8, flat: .35 }), m('accent', 'plain'), { jaw: 1 });
}

// ---------------------------------------------------------------- feet
const paw = (p, x, z, r, { claws = 0, mat = SKIN } = {}) => { put(p, ball(r, r * .62, r * 1.2).translate(x, r * .55, z + r * .3), mat); for (const i of [-1, 0, 1]) { put(p, ball(r * .36, r * .4, r * .5).translate(x + i * r * .5, r * .38, z + r * (1.25 - Math.abs(i) * .16)), mat); if (claws) put(p, pipe([[x + i * r * .5, r * .42, z + r * 1.6], [x + i * r * .54, r * .34, z + r * (1.8 + claws)], [x + i * r * .55, r * .06, z + r * (1.95 + claws)]], [r * .14, r * .11, r * .01], { n: 5, seg: 6 }), HORN); } };
const hoof = (p, x, z, r) => put(p, loft([[0, r * 1.1, r * 1.25, r * .9, x, z], [r * .9, r * .85, r * .8, r * .85, x, z], [r * 1.1, r * .7, r * .7, r * .7, x, z]], { seg: 14 }), HORN);

// ---------------------------------------------------------------- four legs
/** Where the joints of a four-legged body sit; o as in quad() */
function quadRig(o) {
  const { h, len, chest, waist, hip, leg = .05, thigh = 1, stance = .11, headAt, headS = 1, neckR = .1, stride = .07 } = o, zf = len * .5, zb = -len * .5, y = h - chest * .55, yb = y + (o.rump ?? 0), mid = [0, (y + yb) / 2, zf * .1], root = [0, y + chest * .25, zf + chest * .1], hd = [headAt[0], headAt[1] - .1 * headS, headAt[2]];
  const J = { hips: { at: [0, yb, zb + hip * .2], to: mid, r: (waist + hip) / 2 }, chest: { at: mid, up: 'hips', to: [0, y, zf], r: chest }, neck: { at: root, up: 'chest', to: hd, r: neckR * 1.2 }, head: { at: hd, up: 'neck', to: [hd[0], hd[1] + .15 * headS, hd[2] + .12 * headS], r: .11 * headS }, jaw: { at: hd, up: 'head' }, gullet: { at: hd, up: 'head' } }, legs = [];
  for (const [side, s] of o.legless ? [] : [['L', 1], ['R', -1]]) for (const front of o.two ? [0] : [1, 0]) {
    const f = o.base ? 0 : stride * s, X = stance, on = o.two ?? 0, f0 = front ? 'fore' : 'hind', n = [1, 2, 3, 4].map((i) => f0 + side + i), Q = o.base ? baseJoints(o.base, front, s).map((q) => q.map((c) => c * h)) : o.form ? jointsOf(FORMS[o.form], front, s, stride).map((q) => q.map((c) => c * h)) : flip(front ? [[X * .95, y - chest * .15, zf], [X, h * .5, zf - .03 + f * .5], [X, h * .2, zf + .015 + f], [X, leg * .8, zf + f]] : [[X * .9, yb - hip * .3, zb + .02], [X * 1.02, h * .47, zb + .09 - f * .5], [X * 1.02, h * .27, zb - .07 - f], [X * 1.02, leg * .8, zb - .02 - f]].map(([x, y, z]) => [x, y, z + on]), s), r = leg * (o.stub ?? (front ? 1.7 : 2 * thigh)); // stub: short column legs, where a thick thigh would reach the foot
    n.forEach((name, i) => { J[name] = { at: Q[i], up: i ? n[i - 1] : front ? 'chest' : 'hips', to: Q[Math.min(3, i + 1)], r: i ? leg : r }; });
    legs.push({ bones: n, pts: Q, front, s, r: front ? [leg * 1.7, leg * 1.12, leg * .82, leg * .86] : [leg * 2 * thigh, leg * 1.25, leg * .78, leg * .84], on: front ? 'chest' : 'hips', foot: (front || o.two ? 'f' : 'b') + (s > 0 ? 'l' : 'r'), out: s, bend: front ? -1 : 1, paw: leg * 1.6, home: V(Q[3][0], Q[3][1], Q[3][2] - (front ? f : -f) * .5) });
  }
  if (o.base) { // the joints of the model it is drawn from
    const [hips, chest, neck, head, jaw] = ['hips', 'chest', 'neck', 'head', 'jaw'].map((n) => o.base.joints[n].map((c) => c * h));
    J.hips.at = hips; J.hips.to = J.chest.at = chest; J.chest.to = J.neck.at = neck; J.neck.to = J.head.at = head; J.head.to = [head[0], head[1], head[2] + .2 * h]; J.jaw.at = J.gullet.at = jaw; J.jaw.to = [jaw[0], jaw[1], jaw[2] + .2 * h];
  }
  if (o.skull) for (const n of ['jaw', 'gullet']) { const M = headStand(o), j = V(...(SKULLS[o.skull].hinge ?? [0, SKULLS[o.skull].jaw?.[0].at[1] ?? -.05, .3])).applyMatrix4(M).toArray(); J[n] = { at: j, up: 'head', to: V(0, -.05, .9).applyMatrix4(M).toArray() }; }
  if (o.base && !o.tail && o.base.joints.tail) o.tail = { own: 1, pts: o.base.joints.tail.map((q) => q.map((c) => c * h)), r: [.05 * h, .02 * h] };
  const tail = o.tail ? tailJoints(J, o.tail.pts, 'hips', o.tail.r[0] * 1.5) : [];
  return [J, { legs, tail, girth: chest * .82, middle: y, gape: .62, deep: .1, core: ['hips', 'chest', 'neck', 'head', ...legs.map((L) => L.bones[0])], air: o.air, ...(o.two ? { twoLegs: 1 } : {}), supple: o.supple, pace: o.pace, lift: o.stub ? .45 : 1, hops: o.hops, toes: o.foot === 'hoof' ? .8 : 1, moves: o.moves }];
}
/** joints down a tail, one to each stretch between its points */
function tailJoints(J, pts, up, r) { return pts.slice(0, -1).map((q, i) => { const name = 'tail' + i; J[name] = { at: q, up: i ? 'tail' + (i - 1) : up, to: pts[i + 1], r: r * (1 - i / pts.length * .5) }; return name; }); }
/** The skin of something that swims: line = [z, middle, half width, height above, depth below] from the head back to the root of the tail fin; round (2) or keeled (less) in section */
function spindle(line, n = 1.85) { const c = (k) => { const P = line.map((q, i) => V(i, q[k], 0)); return new THREE.CatmullRomCurve3(P); }, C = [0, 1, 2, 3, 4].map(c), at = (k, t) => C[k].getPoint(t).y, g = sheet(44, 70, (u, v) => { const e = .07, t = Math.max(0, Math.min(1, (v - e) / (1 - 2 * e))), w = v < e ? Math.sin(v / e * PI / 2) : v > 1 - e ? Math.sin((1 - v) / e * PI / 2) : 1, a = u * 2 * PI, x = Math.sin(a), y = Math.cos(a), k = (q) => Math.sign(q) * Math.abs(q) ** (2 / n); return [k(x) * at(2, t) * w, at(1, t) + k(y) * (y > 0 ? at(3, t) : at(4, t)) * w, at(0, t)]; }); g.computeVertexNormals(); const P = g.attributes.position, N = g.attributes.normal; for (let j = 0; j < P.count; j++) for (let i = j + 1; i < j + 46 && i < P.count; i++) if (Math.abs(P.getX(i) - P.getX(j)) + Math.abs(P.getY(i) - P.getY(j)) + Math.abs(P.getZ(i) - P.getZ(j)) < 1e-6) { const q = [N.getX(i) + N.getX(j), N.getY(i) + N.getY(j), N.getZ(i) + N.getZ(j)], l = Math.hypot(...q) || 1; N.setXYZ(i, q[0] / l, q[1] / l, q[2] / l); N.setXYZ(j, q[0] / l, q[1] / l, q[2] / l); } let out = 0; for (let i = 0; i < P.count; i++) out += N.getX(i) * P.getX(i); if (out < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const q = I[i]; I[i] = I[i + 1]; I[i + 1] = q; } for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); } return g; }
/** A fin with some thickness: where it leaves the body (front and back), its tip, how thick; sweep: how hollow the trailing edge */
function foil(front, back, tip, th = .02, sweep = .2) { const F = V(...front), B = V(...back), T = V(...tip), n = V(0, 0, 0).crossVectors(B.clone().sub(F), T.clone().sub(F)).normalize(), along = F.clone().sub(B), g = sheet(22, 12, (u, v) => { const c = .5 - .5 * Math.cos(u * 2 * PI), arch = Math.sin(v * PI), a = F.clone().lerp(T, v).addScaledVector(along, .1 * arch), b = B.clone().lerp(T, v).addScaledVector(along, sweep * arch), q = a.lerp(b, c).addScaledVector(n, Math.sin(u * 2 * PI) * th * (1 - v * .85) * (1.2 - c * .5)); return [q.x, q.y, q.z]; }); g.computeVertexNormals(); return g; }
/** h: the shoulder's height; len: shoulder to hip; chest, waist, hip: half their depths; leg: how thick; neck: where the head sits */
function quad(p, o) { if (o.base) return based(p, o, { tie, put }); if (o.skull) return animal(p, o, { tie, put }); const { h, len, chest, waist, hip, leg = .05, thigh = 1, stance = .11, foot = 'paw', head, headS = 1, headRot = [.1, 0, 0], neckR = .1, colour, claws = 0, belly = .0, hump = 0, parts = [] } = o, { rig } = p, zf = len * .5, zb = -len * .5, y = h - chest * .55, yb = y + (o.rump ?? 0), n1 = o.headAt;
  // slim: how broad the trunk is for its depth; tuck: how far the belly draws up towards the loins; keen: how far the breast comes forward to a point
  const { slim = .72, tuck = .5, keen = 1, barrel = 1.3 } = o, two = o.two ?? 0, top = y + chest * .86, back = yb + hip * .84, loin = waist * (1 - tuck * .22), zl = zb + hip * .9, yl = Math.min(lerp(back, top, .25) - loin * .95, lerp(y, yb, .75) + waist * tuck * .3) - belly;
  const L = [
    egg(0, y - chest * .06, zf - chest * (barrel - .68), chest * slim, chest * .98, chest * barrel, chest * .4),
    limb([0, y - chest * .02, zf - chest * .5], [0, y - chest * .08, zf + chest * .5 * keen], chest * .6, chest * .26, chest * .5, slim * 1.05),
    limb([0, y + chest * .06, zf - chest * (barrel - .2)], [0, yl, zl], chest * .84, loin, chest * .6, slim * 1.26),
    limb([0, top - chest * .34, zf - chest * .5], [0, back - hip * .36, zb + hip * .25], chest * .34, hip * .36, chest * .4, 1.05),
    egg(0, yb + hip * .06, zb + hip * .32, hip * slim * .98, hip * .9, hip * 1.12, hip * .45),
    ...(o.two || o.legless ? [] : [limb([stance * .62, y + chest * .42, zf - chest * .42], [stance * .92, y - chest * .62, zf + .01], chest * .4, chest * .25, chest * .4, .46)]),
    ...(o.legless ? [] : [limb([stance * .62, yb + hip * .12, zb + hip * .2 + two], [stance * .98, yb - hip * .95, zb + hip * .42 + two], hip * .66 * thigh, hip * .34 * thigh, hip * .34, .6)]),
    limb([0, y + chest * .22, zf - chest * .12], [0, n1[1] + .02, n1[2] - .02 * headS], neckR * 1.55, Math.min(neckR, .1 * headS), chest * .45, .82),
    limb([0, top - chest * .3, zf - chest * .62], [0, n1[1] + .07 * headS, n1[2] - .07 * headS], neckR * .8, Math.min(neckR * .6, .07 * headS), chest * .4, .8),
  ];
  // a thick tail grows out of the hips
  const stem = o.tail && !o.line && !o.two && o.tail.r[0] > hip * .55; if (stem) L.push(limb([0, yb + hip * .05, zb + hip * .3], o.tail.pts[1], hip * .74, o.tail.r[1] * .8, hip * .5));
  if (hump) L.push(egg(0, y + chest * .72, zf - chest * .62, chest * .4, chest * .5, chest * .85, chest * .5));
  const f0 = clay(L), tint = colour ? (x, y, z) => (stem && z < zb - hip * .35 ? 'skin' : colour(x, y, z)) : () => 'skin';
  if (o.line) tie(p, ['hips', 'chest', 'neck', ...rig.tail], () => put(p, paint(spindle(o.line, o.section), tint), SKIN)); else {
  tie(p, [...rig.core, ...(stem ? [rig.tail[0]] : [])], () => put(p, paint(skinAlong(f0, [...(stem ? [lerp3([0, yb, zb], o.tail.pts[1], .97)] : []), [0, stem ? yb : y, zb + hip * .1 - .02], [0, y + .01, 0], [0, y + chest * .05, zf - chest * .2], [0, lerp(y, n1[1], .55) + chest * .1, lerp(zf, n1[2], .5)], [0, n1[1] + .02, n1[2] - .03]], { nu: 84, nv: 130, end: .1 }), tint), SKIN));
  }
  for (const { bones, pts: Q, r, front } of rig.legs) { const at = (i, t) => lerp3(Q[i], Q[i + 1], t), bulge = (q, d) => [q[0], q[1], q[2] + d]; tie(p, bones, () => put(p, paint(pipe([[Q[0][0] * .72, Q[0][1] + leg * .4, Q[0][2]], bulge(at(0, .5), leg * (front ? -.12 : .2)), Q[1], bulge(at(1, .3), leg * (front ? .06 : -.3)), at(1, .75), Q[2], at(2, .45), Q[3]], [r[0] * .3, r[0] * (front ? .92 : .86), r[1] * (front ? 1.02 : 1.16), r[1] * (front ? .98 : 1.02), r[2] * .92, r[2] * 1.06, r[2] * .8, r[3]], { n: 38, seg: 16 }), o.legs ?? (() => 'skin')), SKIN)); const [x, , z] = Q[3]; tie(p, bones[3], () => (foot === 'hoof' ? hoof(p, x, z, leg * 1.15) : foot !== 'none' && paw(p, x, z, leg * 1.18, { claws, mat: o.sock ? m(o.sock, 'plain') : SKIN }))); }
  if (head) graft(p, [head, ...parts], [n1[0], n1[1] - .1 * headS, n1[2]], { rot: headRot, s: headS, long: o.headLong, slight: o.headSlight });
  if (o.tail && !o.line) tie(p, ['hips', ...rig.tail], () => put(p, pipe(o.tail.pts, stem ? [o.tail.r[0] * .45, ...o.tail.r.slice(1)] : o.tail.r, { n: 22, seg: 10, sway: .4, front: [0, 1, 0] }), m(o.tail.slot ?? 'skin', o.tail.tex ?? 'plain', o.tail.slot2 ?? 'trim')));
  return f0; }
const lerp3 = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
/** tufts of fur standing along a ridge */
const mane = (p, f, line, { n = 14, l = .12, r = .03, back = .8, slot = 'fur', wide = .04, rows = 3 } = {}) => { const c = new THREE.CatmullRomCurve3(line.map((q) => V(...q))), dice = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); }; for (let k = 0; k < rows; k++) for (let i = 0; i < n; i++) { const e = k * 31 + i, t = Math.min(1, (i + (k % 2) * .5 + dice(e) * .5) / n), q = c.getPoint(t), T = c.getTangent(t), side = k - (rows - 1) / 2, x = side * wide + (dice(e + 7) - .5) * wide * .7, a = onSkin(f, x, q.y, q.z, -r * .5), L = l * (.6 + .5 * Math.sin(PI * Math.min(1, t + .15))) * (.7 + dice(e + 3) * .6), d = V(x * 7, .75 + dice(e + 5) * .7, 0).normalize().addScaledVector(T, back * (.7 + dice(e + 9) * .6)).normalize(), w = (dice(e + 13) - .5) * L * .4; put(p, pipe([a, [a[0] + d.x * L * .5 + w * .3, a[1] + d.y * L * .6, a[2] + d.z * L * .42], [a[0] + d.x * L + w, a[1] + d.y * L * .82, a[2] + d.z * L * 1.05]], [r * 1.15, r * .9, r * .03], { n: 7, seg: 7 }), m(slot, 'plain')); } };

const QUADS = {
  wolf: { form: 'wolf', skull: 'wolf', h: .78, len: .62, chest: .2, waist: .16, hip: .17, leg: .03, stance: .075, headL: .345, headS: .95, headAt: [0, .745, .365], headRot: [.17, 0, 0], neckR: .13, claws: .2, dimSlot: 'fur',
    paint: (x, y, z, leg) => { const ground = smooth(.62, .36, y - Math.max(0, z - .15) * 1.3 + Math.abs(x) * .4), back = smooth(.48, .8, y - Math.max(0, z - .1) * .3); const low = leg * smooth(.5, .36, y); return low > .97 ? ['top', 'inner', Math.min(.8, .7 * smooth(.075, .045, Math.abs(x)) + .6 * smooth(.32, .04, y))] : low > .03 && back < .02 ? ['skin', 'top', low] : ground > .3 && back < .02 ? ['skin', 'inner', ground * .42] : back > .02 ? ['skin', 'fur', back * .78] : ['skin', 'top', .5 * smooth(.5, .4, y)]; },
    fur: (x, y, z, hx, hy, hz) => (hz > .44 ? .008 : hz > .05 ? .012 + .06 * smooth(.44, .26, hz) * smooth(.24, .02, hy) : y < .12 ? 0 : y < .3 ? .012 * smooth(.14, .28, y) : lerp(.014, .036, smooth(.32, .55, y)) + .03 * smooth(.2, .4, z) * smooth(.45, .6, y)),
    tail: { pts: [[0, .7, -.38], [0, .64, -.455], [0, .5, -.5], [0, .35, -.51], [0, .25, -.5]], r: [.035, .05, .058, .048, .012] } },
  bear: { form: 'bear', skull: 'bear', h: .98, len: .7, chest: .33, waist: .3, hip: .3, leg: .07, pawK: 1.1, stance: .16, headL: .43, headS: 1.15, headAt: [0, .745, .54], headRot: [.36, 0, 0], neckR: .2, claws: .55, stride: .07, dimSlot: 'fur',
    paint: (x, y, z, leg) => ['skin', 'fur', Math.min(.9, .28 + .5 * smooth(.7, .25, y) + .3 * leg * smooth(.5, .1, y) - .2 * smooth(.6, .85, y) * smooth(0, .3, z))],
    fur: (x, y, z, hx, hy, hz) => (hz > .5 ? .008 : hz > .05 ? .014 + .03 * smooth(.5, .2, hz) : y < .05 ? 0 : lerp(.026, .07, smooth(.15, .6, y))) },
  boar: { slim: .66, tuck: .45, h: .72, len: .62, chest: .235, waist: .2, hip: .19, leg: .04, stance: .11, foot: 'hoof', head: 'boarhead', parts: ['cowears'], headS: 1.08, headAt: [0, .6, .66], headRot: [.3, 0, 0], neckR: .15, hump: 1, stride: .05, tail: { pts: [[0, .62, -.43], [.02, .58, -.5], [.03, .46, -.53]], r: [.016, .012, .02] } },
  rat: { slim: .78, tuck: .1, h: .36, len: .5, chest: .15, waist: .16, hip: .19, leg: .028, thigh: 1.02, stance: .1, rump: .05, head: 'mousehead', parts: ['mouseears'], headS: .8, headAt: [0, .37, .48], headRot: [.12, 0, 0], neckR: .11, claws: .5, sock: 'inner', stride: .04, colour: (x, y) => (y < .16 ? 'inner' : 'skin'), legs: () => 'inner', tail: { pts: [[0, .26, -.4], [.06, .12, -.58], [.22, .05, -.76], [.2, .04, -.98], [.02, .05, -1.14]], r: [.032, .026, .021, .014, .003], slot: 'inner', tex: 'ridges' } },
  dragon: { h: .92, len: .92, chest: .27, waist: .2, hip: .23, leg: .075, thigh: 1.15, stance: .19, head: 'dragonhead', parts: ['backhorns'], headS: 1.12, headAt: [0, 1.36, .82], headLong: 1.12, headRot: [.16, 0, 0], neckR: .115, claws: .9, stride: .1, colour: (x, y, z) => (z > .3 && y - .55 < (z - .35) * 1.55 - .02 && Math.abs(x) < .16 || (y < .6 && Math.abs(x) < .13) ? 'inner' : 'skin'), tail: { pts: [[0, .74, -.6], [.04, .6, -.86], [.2, .36, -1.1], [.5, .16, -1.12], [.72, .1, -.84], [.7, .1, -.56]], r: [.17, .135, .1, .07, .045, .012], tex: 'plain' } },
};

// ---------------------------------------------------------------- where the joints of the others sit
/** a spider's legs on one side: which way, how far, how high the knee */
const EIGHT = [[.72, 1.0, .1], [.2, .88, .06], [-.3, .88, .08], [-.85, 1.08, .12]], spoke = (s, a) => (r, y) => [Math.cos(a) * s * r + s * .02, y, .1 + Math.sin(a) * r];
const COIL = [[-.1, .1, -.5], [.42, .1, -.42], [.52, .1, .05], [.1, .1, .3], [-.36, .11, .1], [-.3, .15, -.26], [.06, .24, -.3], [.24, .34, -.08], [.08, .5, .1], [-.02, .72, .02], [0, .92, .06], [0, 1.0, .2]];
const wing = (J, S, W, F, r = .12) => { for (const [side, s] of [['L', 1], ['R', -1]]) { const [a, b, c] = flip([S, W, F], s); J['wing' + side] = { at: a, up: 'chest', to: b, r }; J['tip' + side] = { at: b, up: 'wing' + side, to: c, r }; } };
const RIGS = {
  dragon: () => { const [J, more] = quadRig(QUADS.dragon); wing(J, [.15, .98, .16], [.62, 1.42, -.06], [1.3, .95, -.45], .14); return ['legs', QUADS.dragon.h, J, { ...more, moves: HEAVY }]; },
  spider: () => { const J = { hips: { at: [0, .42, .1] }, belly: { at: [0, .46, -.08], up: 'hips' }, jaw: { at: [0, .38, .37], up: 'hips' } }, legs = []; for (const [side, s] of [['L', 1], ['R', -1]]) EIGHT.forEach(([a, L, up], i) => { const at = spoke(s, a), n = ['leg' + side + i, 'shin' + side + i], P = [at(.14, .4), at(L * .5, .74 + up), at(L * .98, 0)]; J[n[0]] = { at: P[0], up: 'hips', to: P[1] }; J[n[1]] = { at: P[1], up: n[0], to: P[2] }; legs.push({ bones: n, home: V(...P[2]), out: s, i }); }); return ['many', .74, J, { legs, girth: .3, middle: .42 }]; },
  snake: () => { const c = new THREE.CatmullRomCurve3(COIL.map((q) => V(...q))), n = 20, J = {}, spine = []; for (let i = 0; i <= n; i++) { const k = 's' + i; spine.push(k); J[k] = { at: c.getPoint(i / n).toArray(), up: i ? 's' + (i - 1) : null }; } J.head = { at: [0, .93, .2], up: 's' + n }; J.jaw = { at: [0, .957, .333], up: 'head' }; J.gullet = { at: [0, .93, .2], up: 'head' }; return ['coil', 1, J, { spine, path: COIL, gape: .8, girth: .11, middle: .1 }]; },
  slime: () => ['blob', .74, { hips: { at: [0, 0, 0], to: [0, .16, 0], r: .3 }, chest: { at: [0, .24, 0], up: 'hips', to: [0, .4, 0], r: .3 }, head: { at: [0, .46, 0], up: 'chest', to: [0, .74, 0], r: .3 } }, { girth: .4, middle: .3 }],
  eagle: () => { const J = { hips: { at: [0, .46, -.05], to: [0, .54, 0], r: .16 }, chest: { at: [0, .56, 0], up: 'hips', to: [0, .68, .05], r: .17 }, neck: { at: [0, .74, .07], up: 'chest', to: [0, .86, .12], r: .11 }, head: { at: [0, .9, .16], up: 'neck', to: [0, 1.02, .2], r: .11 }, jaw: { at: [0, .98, .2], up: 'head' }, gullet: { at: [0, .98, .2], up: 'head' }, tail0: { at: [0, .42, -.18], up: 'hips' } }, legs = []; for (const [side, s] of [['L', 1], ['R', -1]]) { const Q = flip([[.09, .44, 0], [.09, .31, .045], [.09, .2, -.005], [.09, .05, .03]], s), n = [1, 2, 3, 4].map((i) => 'leg' + side + i); n.forEach((k, i) => { J[k] = { at: Q[i], up: i ? n[i - 1] : 'hips', to: Q[Math.min(3, i + 1)], r: .04 }; }); legs.push({ bones: n, on: 'hips', foot: s > 0 ? 'fl' : 'fr', out: s, bend: 1, paw: .06, home: V(...Q[3]) }); } wing(J, [.07, .84, -.1], [.4, 1.12, -.24], [.7, .72, -.34], .1); return ['legs', .62, J, { legs, tail: ['tail0'], twoLegs: 1, moves: WINGED, girth: .17, middle: .55, gape: .5, deep: .01 }]; },
};
/** What more creatures are made with (menagerie.js) */
export const WORKSHOP = { foil, put, paint, tie, graft, paw, hoof, quad, quadRig, tailJoints, mane, wing, both, QUADS, RIGS, K: (col, face, more) => K(col, face, more), SKIN, HORN, DARK, GLOW, EIGHT, spoke, lerp3 };
const rigs = {};
export function rigOf(kind) { if (rigs[kind]) return rigs[kind]; const [body, h, J, more] = RIGS[kind] ? RIGS[kind]() : ['legs', QUADS[kind].h, ...quadRig(QUADS[kind])]; return (rigs[kind] = makeRig(body, h, J, more)); }

Object.assign(BEAST, {
  wolf: (p) => { quad(p, QUADS.wolf); },
  bear: (p) => { quad(p, QUADS.bear); },
  boar: (p) => { quad(p, QUADS.boar); },
  rat: (p) => { quad(p, QUADS.rat); },
  spider: (p) => { const F = m('skin', 'plain'), f = clay([egg(0, .54, -.44, .3, .27, .32, .05), limb([0, .5, -.4], [0, .4, -.86], .24, .035, .14, 1.05), limb([0, .5, -.3], [0, .44, -.04], .2, .08, .12, 1)]); tie(p, 'belly', () => put(p, paint(skinAlong(f, [[0, .47, -.7], [0, .5, -.24]], { nu: 48, nv: 48, end: .3 }), (x, y, z) => (Math.abs(x) < .05 + .06 * Math.abs(Math.sin((z + .42) * 11)) && y > .6 ? 'accent' : 'skin')), F)); put(p, ball(.2, .15, .22).translate(0, .42, .1), F); put(p, ball(.15, .125, .13).translate(0, .43, .3), F);
    both((s) => { for (const [x, y, z, r] of [[.05, .47, .41, .036], [.115, .48, .36, .027], [.045, .54, .37, .022], [.11, .54, .31, .018]]) { put(p, ball(r, r, r).translate(s * x, y, z), m('glow', 'plain')); put(p, ball(r * .32, r * .32, r * .2).translate(s * (x - r * .3), y + r * .4, z + r * .85), m('linen', 'plain'), GLOW); } tie(p, 'jaw', () => { put(p, pipe([[s * .06, .38, .38], [s * .075, .33, .46], [s * .06, .24, .48]], [.05, .048, .03], { n: 7, seg: 8 }), F); put(p, pipe([[s * .06, .25, .48], [s * .055, .17, .47], [s * .03, .11, .42]], [.022, .015, .002], { n: 6, seg: 7 }), DARK); }); put(p, pipe([[s * .11, .38, .34], [s * .2, .42, .46], [s * .2, .26, .56], [s * .17, .2, .57]], [.026, .026, .022, .012], { n: 10, seg: 7 }), F);
      for (const [i, [a, L, up]] of EIGHT.entries()) { const at = spoke(s, a), B = p.rig.legs[i + (s > 0 ? 0 : 4)].bones; tie(p, B[0], () => put(p, pipe([at(.14, .4), at(.28, .55 + up), at(L * .5, .74 + up)], [.036, .048, .034], { n: 9, seg: 9 }), F)); tie(p, B[1], () => { put(p, ball(.042, .042, .042).translate(...at(L * .5, .74 + up)), F); put(p, pipe([at(L * .5, .74 + up), at(L * .72, .48), at(L * .9, .2), at(L * .98, .0)], [.034, .03, .022, .004], { n: 12, seg: 8 }), m('skin', 'rings', 'accent')); }); } }); },
  snake: (p) => { const { rig } = p, n = rig.spine.length - 1, along = (P, i) => { const k = p.d.uv[i * 2 + 1] * n, a = Math.min(n - 1, Math.floor(k)); return [[rig.id[rig.spine[a]], 1 - (k - a)], [rig.id[rig.spine[a + 1]], k - a]]; };
    tie(p, along, () => put(p, pipe(COIL, [.004, .05, .085, .1, .11, .115, .118, .115, .105, .09, .082, .07], { n: 90, seg: 18, front: [0, -1, 0] }), m('skin', 'belly', 'inner'))); graft(p, ['lizardhead'], [0, .93, .2], { rot: [.1, 0, 0], s: .95 });
    tie(p, 'jaw', () => { put(p, pipe([[0, 1.006, .3], [0, 1.006, .46], [0, .99, .52]], [.007, .006, .004], { n: 5, seg: 5 }), m('accent', 'plain')); both((s) => put(p, pipe([[0, .991, .518], [s * .02, .978, .55], [s * .035, .98, .575]], [.005, .004, .001], { n: 4, seg: 5 }), m('accent', 'plain'))); }); },
  dragon: (p) => { const f = quad(p, QUADS.dragon);
    const { rig } = p, back = new THREE.CatmullRomCurve3([[0, 1.36, .66], [0, 1.2, .56], [0, 1.06, .36], [0, .98, .1], [0, .94, -.2], [0, .9, -.5], [.03, .74, -.85], [.2, .46, -1.1], [.5, .23, -1.13]].map((q) => V(...q))); for (let i = 0; i < 24; i++) { const t = i / 23, q = back.getPoint(t), T = back.getTangent(t), up = V(0, 1, 0).addScaledVector(T, -T.y).normalize(), h = .05 + .075 * Math.sin(PI * Math.min(1, t * .85 + .12)); const a = q.clone().addScaledVector(up, -.07); tie(p, ['hips', 'chest', 'neck', 'head', ...rig.tail], () => put(p, pipe([a.toArray(), a.clone().addScaledVector(up, h * .9).toArray(), a.clone().addScaledVector(up, h + .07).addScaledVector(T, .06).toArray()], [.036, .028, .002], { n: 5, seg: 6 }), m('horn', 'plain'))); } void f;
    tie(p, rig.tail.at(-1), () => put(p, blade([[.7, .1, -.62], [.69, .12, -.48], [.66, .12, -.32]], [1, 0, .2], .085, { cup: 0, shape: LEAF }), m('horn', 'plain')));
    both((s) => tie(p, s > 0 ? ['chest', 'wingL', 'tipL'] : ['chest', 'wingR', 'tipR'], () => { const S = [.15, .98, .16], W = [.62, 1.42, -.06], F = [[1.42, 1.36, -.3], [1.34, .84, -.5], [1.0, .56, -.58], [.58, .52, -.6], [.16, .78, -.42]]; put(p, swayed(sheet(40, 8, (u, v) => { const k = u * 4, i = Math.min(3, Math.floor(k)), t = k - i, a = V(...F[i]).lerp(V(...F[i + 1]), t), bay = 1 - .16 * Math.sin(t * PI), c = V(...W).lerp(V(...S), smooth(.55, 1, u)), q = c.lerp(a, v * bay); q.z -= .1 * Math.sin(t * PI) * v; return [q.x * s, q.y, q.z]; }), .1), m('fur', 'membrane')); const arm = (pts, r) => put(p, pipe(flip(pts, s), r, { n: 9, seg: 9 }), SKIN); arm([S, [.36, 1.12, .02], W], [.075, .055, .042]); for (const q of F.slice(0, 4)) arm([W, [(W[0] + q[0]) / 2 + .02, (W[1] + q[1]) / 2 + .05, (W[2] + q[2]) / 2], q], [.032, .024, .005]); put(p, pipe(flip([W, [W[0] + .01, W[1] + .1, W[2] + .05], [W[0] - .02, W[1] + .17, W[2] + .1]], s), [.03, .022, .001], { n: 5, seg: 6 }), HORN); })); },
  slime: (p) => { tie(p, ['hips', 'chest', 'head'], () => { const f = clay([egg(0, .3, 0, .52, .4, .5, .1), egg(.22, .12, .2, .34, .14, .34, .16), egg(-.12, .56, -.06, .24, .2, .24, .2), egg(0, .05, 0, .6, .07, .56, .12)]); const g = skinAlong(f, [[0, .12, 0], [0, .42, 0]], { nu: 60, nv: 50, end: .34, far: 1 }), Y = g.attributes.position; for (let i = 0; i < Y.count; i++) Y.setY(i, Math.max(.004, Y.getY(i))); put(p, g, m('skin', 'plain')); both((s) => { put(p, ball(.062, .082, .03).translate(...onSkin(f, s * .15, .42, .5, .004)), DARK); put(p, ball(.02, .026, .012).translate(...onSkin(f, s * .15 - .02, .455, .5, .03)), m('linen', 'plain'), GLOW); }); put(p, pipe([-.08, -.04, 0, .04, .08].map((x) => onSkin(f, x, .33 - .03 * Math.cos(x * 16), .5, .006)), [.004, .013, .014, .013, .004], { n: 10, seg: 6 }), DARK); for (const [x, y, z, r] of [[.3, .36, .3, .05], [-.32, .26, .32, .035], [.12, .62, .16, .04], [-.4, .4, .02, .05], [.42, .2, .1, .03]]) put(p, ball(r, r, r * .5).translate(...onSkin(f, x, y, z, -.004)), m('inner', 'plain')); }); },
  eagle: (p) => { const f = clay([egg(0, .64, .02, .145, .2, .175, .1), limb([0, .62, .02], [0, .33, -.34], .15, .022, .12, .92), limb([0, .6, .1], [0, .74, .13], .06, .05, .1, .8), limb([0, .72, .05], [0, .94, .14], .125, .085, .12, .92), limb([.075, .5, -.02], [.09, .3, .03], .085, .04, .06, .8)]); tie(p, ['hips', 'chest', 'neck', 'head'], () => put(p, paint(skinAlong(f, [[0, .4, -.18], [0, .58, -.02], [0, .74, .06], [0, .94, .14]], { nu: 40, nv: 56, end: .12 }), (x, y, z) => (y > .82 ? 'inner' : 'skin')), SKIN)); graft(p, ['hawkhead'], [0, .9, .16], { s: .74 });
    both((s) => { const B = p.rig.legs[s > 0 ? 0 : 1].bones; tie(p, B, () => put(p, pipe([[s * .09, .42, .0], [s * .09, .31, .045], [s * .09, .2, .0], [s * .09, .06, .03]], [.065, .052, .03, .024], { n: 12, seg: 9 }), m('horn', 'ridges'))); tie(p, B[3], () => { for (const a of [-.5, 0, .5, PI]) { const d = [Math.sin(a), Math.cos(a)], l = a > 3 ? .09 : .13; put(p, pipe([[s * .09, .05, .03], [s * .09 + d[0] * l * .7, .045, .03 + d[1] * l * .7], [s * .09 + d[0] * l, .02, .03 + d[1] * l]], [.024, .02, .01], { n: 5, seg: 6 }), m('horn', 'plain')); put(p, pipe([[s * .09 + d[0] * l, .025, .03 + d[1] * l], [s * .09 + d[0] * (l + .04), .03, .03 + d[1] * (l + .04)], [s * .09 + d[0] * (l + .06), .0, .03 + d[1] * (l + .06)]], [.012, .01, .001], { n: 4, seg: 5 }), DARK); } }); });
    for (const g of [['wingL', 'tipL'], ['wingR', 'tipR']]) tie(p, g, () => graft(p, ['birdwings'], [0, .46, .02], { joint: 'body', y0: .84, s: 1.25, side: g[0] === 'wingL' ? 1 : -1 })); tie(p, 'tail0', () => graft(p, ['feathertail'], [0, .42, -.16], { joint: 'body', y0: .84, s: .8, rot: [.7, 0, 0] })); },
});

/** more creatures: name -> what draws it (its rig in RIGS or QUADS) */
export const addBeasts = (list) => { for (const k in list) { const make = list[k]; BEAST[k] = (p) => { p.rig = rigOf(k); make(p); }; } };
addBeasts({ ...BEAST });

// ---------------------------------------------------------------- who they are
const C = { skin: '#8a8278', hair: '#4a4046', top: '#666', trim: '#c8a060', bottom: '#555', shoe: '#443', accent: '#b0483c', linen: '#f2ece0', leather: '#5a4030', wood: '#7a5638', metal: '#8a94a6', tip: '#888', horn: '#d8ccb0', fur: '#6a6470', glow: '#e8b040', inner: '#d8ccb8', dark: '#2a252c' };
const K = (col, face = {}, more = {}) => ({ col: { ...C, ...col }, face: { eye: 'sharp', iris: '#e0b040', size: .084, eyeX: .212, eyeY: .5, irisK: .76, pupil: 'plain', ...face }, ...more });
export const CREATURES = {
  wolf: K({ skin: '#8a8074', fur: '#38332f', inner: '#cfc6b8', top: '#978872', dark: '#1d191a' }, { iris: '#a87a34' }, { made: { top: 'coat' } }),
  bear: K({ skin: '#6e563f', fur: '#36271e', inner: '#8c745a', dark: '#1a1514' }, { eye: 'round', iris: '#4a3024', size: .1, pupil: 'dark', lids: 0 }, { tall: 1.25 }),
  boar: K({ skin: '#544a42', fur: '#2c2624', inner: '#a08a7a', dark: '#1e1a1a', horn: '#4a3e3a', linen: '#efe4cc' }, { iris: '#8a5a2c', size: .088, eye: 'round' }),
  rat: K({ skin: '#71635a', fur: '#3e3532', inner: '#cf9c92', dark: '#241c1a' }, { eye: 'round', iris: '#3a2018', pupil: 'dark', size: .08 }),
  spider: K({ skin: '#4a3a36', accent: '#94481f', glow: '#d83c34', dark: '#1e191c' }),
  snake: K({ skin: '#7d8a4e', fur: '#3f4a2a', dark: '#23281c', inner: '#d8cf9c', accent: '#b03040', glow: '#e8b830' }, { pupil: 'slit', iris: '#f0c040', eyeX: .235, eyeY: .51 }),
  dragon: K({ skin: '#a83a34', fur: '#d88a4c', inner: '#ecd0a0', horn: '#d8ccb0', dark: '#3a2228' }, { pupil: 'slit', iris: '#f4c840', size: .08, eyeX: .235, eyeY: .51 }, { tall: 1.5 }),
  slime: K({ skin: '#5cc07c', inner: '#a8ecb8', dark: '#1e4a3c' }),
  eagle: K({ skin: '#7a5638', fur: '#5e4230', inner: '#f0e6d2', horn: '#e0a840' }, { iris: '#e8b030', brow: 'angled' }),
};
/** Somebody of this kind, ready for Solo or Crowd. col: other colours, by slot */
export function creature(kind, seed = 1, col = {}) { const Q = CREATURES[kind], p = person(seed, {}); p.parts = ['beast:' + (Q.part ?? kind)]; const all = { ...Q.col, ...col }; for (const k in all) p.col[SLOT[k]] = all[k]; Object.assign(p, { kid: false, carry: false, skirted: false, still: 'still0', wide: 1, made: { skin: 'coat', fur: 'coat', inner: 'coat', dark: 'matte', ...Q.made }, tall: Q.tall ?? 1, headK: 1, kind, rig: rigOf(Q.part ?? kind), face: { ...beastFace, paint: all.inner, ...Q.face } }); return p; }
