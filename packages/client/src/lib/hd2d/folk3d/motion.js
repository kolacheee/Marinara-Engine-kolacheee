// @ts-nocheck
// How people move. A pose says where the hips, chest, hands, feet and weapon are; the joints follow from that, so feet stay
// on the ground and both hands stay on a two-handed weapon. A move is a short list of poses in time.
//
// Hands (r, l) are measured from the hips inside the chest's own frame: +x is the person's left, +y up, +z forward.
// Feet (fr, fl) are measured on the ground under the figure: x, height, z, how far the toes point down, how far they turn out.
import * as THREE from 'three';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), S6 = Math.PI * 2, PI = Math.PI, { sin, cos, min, max, hypot } = Math;
const ease = (t) => t * t * (3 - 2 * t), EASE = { in: (t) => t * t * t, out: (t) => 1 - (1 - t) ** 3, line: (t) => t, ease, snap: (t) => (t < .5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4) };

/** every pose has all of these */
const REST = {
  all: [0, 0, 0, 0, 0, 0],        // the whole figure: moved, then turned about the ground between its feet
  hip: [0, 0, 0], turn: [0],      // the hips: moved, turned
  body: [.02, 0, 0], head: [0, 0, 0],
  sh: [0, 0, 0],                  // the shoulders: right one raised, left one raised, both forward (they also follow the hands by themselves)
  r: [-.215, -.05, .06], l: [.215, -.05, .06], er: [-.5, -.5, -1], el: [.5, -.5, -1], // hands, and which way the elbows point
  wr: [-.08, -.22, 1], wl: [.08, -.22, 1], roll: [0, 0], // which way a weapon points, and how it is turned round its own length
  two: [0, 0],                    // where the left hand holds the right hand's weapon, and how firmly (0..1)
  fr: [-.075, 0, 0, 0, .12], fl: [.075, 0, 0, 0, .12],
  nock: [0],                      // a bowstring: 0 at rest, 1 drawn
  wing: [0, 0], tail: [0, 0], coat: [0], cape: [0],
  shut: [0],                      // the eyes: 1 closed, -1 closed in a smile
};
const KEYS = Object.keys(REST), copy = (p) => { const o = {}; for (const k of KEYS) o[k] = [...p[k]]; return o; };
const put = (p, q, add) => { for (const k in q) { const a = p[k], b = q[k]; for (let i = 0; i < b.length; i++) if (b[i] !== null) a[i] = add ? a[i] + b[i] : b[i]; } return p; };
/** out = a blended towards b */
export function mix(out, a, b, t) { for (const k of KEYS) { const o = out[k], x = a[k], y = b[k]; for (let i = 0; i < o.length; i++) o[i] = x[i] + (y[i] - x[i]) * t; } return out; }
/** a direction in front of the figure, seen from a chest turned by yaw */
const from = (yaw, [x, y, z]) => [x * cos(yaw) - z * sin(yaw), y, x * sin(yaw) + z * cos(yaw)];

// ---------------------------------------------------------------- from a pose to the joints
const Y = V(0, 1, 0), t0 = V(), t1 = V(), t2 = V(), X = V(), Yy = V(), Z = V(), M = new THREE.Matrix4(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qc = new THREE.Quaternion(), E = new THREE.Euler();
/** a turn that lays the limb's length (its -y) along `down` and its front (z) towards `front` */
const facing = (q, down, front) => { Yy.copy(down).multiplyScalar(-1).normalize(); Z.copy(front).addScaledVector(Yy, -front.dot(Yy)); if (Z.lengthSq() < 1e-8) Z.set(0, 0, 1).addScaledVector(Yy, -Yy.z); Z.normalize(); X.crossVectors(Yy, Z); return q.setFromRotationMatrix(M.makeBasis(X, Yy, Z)); };
/** two bones from `at` to `to`; the middle joint points towards `pole` (or its front does, for a knee) */
function limb(at, to, la, lb, pole, knee, qUp, qLow) {
  const d = t0.copy(to).sub(at), L = min(d.length(), (la + lb) * .998); d.normalize(); const c = max(-1, min(1, (la * la + L * L - lb * lb) / (2 * la * L))), side = t1.copy(pole).addScaledVector(d, -pole.dot(d)); if (side.lengthSq() < 1e-8) side.set(0, 0, 1); side.normalize();
  const mid = V().copy(d).multiplyScalar(la * c).addScaledVector(side, la * Math.sqrt(max(0, 1 - c * c))), end = V().copy(d).multiplyScalar(L), low = end.clone().sub(mid), front = knee ? side.clone() : side.clone().multiplyScalar(-1);
  facing(qUp, mid, front); facing(qLow, low, front); return end.add(at); }

/** How far a shoulder goes with its hand: up when the hand is raised over it, forward when it reaches out. */
const lift = V(), shrug = (p, s, hand) => lift.set(-s * max(0, s * -hand.x) * .08, p.sh[s > 0 ? 1 : 0] + max(0, min(.04, (hand.y - .36) * .11)), p.sh[2] + max(-.02, min(.035, (hand.z - .17) * .11)));

/** Whoever just stands stands on straight legs: hips a finger lower already bent both knees like a skier's. A real crouch or a stride keeps its depth. */
const upright = (p) => { const y = p.hip[1]; if (y >= 0 || y < -.045) return p; const low = max(0, min(1, (-y - .02) / .025)), apart = max(0, min(1, (Math.abs(p.fl[2] - p.fr[2]) - .16) / .14)), k = max(low * low * (3 - 2 * low), apart); return { ...p, hip: [p.hip[0], y * (.25 + .75 * k), p.hip[2]] }; };

/** Stands the joints of a figure (cast.js base) in a pose. */
export function stand(root, p) { p = upright(p); const J = root.userData.J, at = (n) => J[n].userData.at, body = J.body, H = at('body')[1];
  root.userData.pose = p; if (root.userData.beast) p = onManyLegs(p, root.userData.beast); const [x, y, z, rx, ry, rz] = p.all, rig = root.userData.rig ?? (root.userData.rig = {}); rig.all ??= V(); rig.q ??= new THREE.Quaternion(); rig.all.set(x, y, z); rig.q.setFromEuler(E.set(rx, ry, rz, 'YXZ'));
  body.position.set(p.hip[0], H + p.hip[1], p.hip[2]); body.quaternion.setFromEuler(E.set(p.body[0], p.body[1], p.body[2], 'YXZ'));
  const R = J.head.userData.rest; J.head.quaternion.setFromEuler(E.set(R[0] + p.head[0], p.head[1], p.head[2], 'YXZ'));
  // hands: the right one first, since the left may hold what it holds
  const hold = (s, target) => { const n = s > 0 ? 'L' : 'R', S = t2.fromArray(at('arm' + n)).clone().add(shrug(p, s, target)), qU = J['arm' + n].quaternion, qF = J['fore' + n].quaternion, end = limb(J['arm' + n].position.copy(S), target, .225, .258, t2.fromArray(p[s > 0 ? 'el' : 'er']).clone(), false, qU, qF), low = qF.clone();
    qF.premultiply(qa.copy(qU).invert()); const g = J['grip' + n] ?? (s < 0 ? J.lance ?? J.staff : null); if (!g) return end; const w = t2.fromArray(p[s > 0 ? 'wl' : 'wr']).normalize(), dir = w.clone();
    // the edge leads down when the weapon points forward and forward when it points up; roll turns it from there
    const edge = V(1, 0, 0).cross(dir); if (edge.lengthSq() < .02) edge.set(0, 0, 1); edge.normalize(); X.crossVectors(dir, edge); qb.setFromRotationMatrix(M.makeBasis(X, dir, edge)); qb.multiply(qc.setFromAxisAngle(Y, p.roll[s > 0 ? 1 : 0])); g.quaternion.copy(low.invert()).multiply(qb); return end; };
  const right = hold(-1, V().fromArray(p.r)), left = V().fromArray(p.l); if (p.two[1] > 0) left.lerp(t1.fromArray(p.wr).normalize().multiplyScalar(p.two[0]).add(right), p.two[1]); hold(1, left);
  // feet
  const spread = [0, 0]; for (const [n, s] of [['L', 1], ['R', -1]]) { const f = p[s > 0 ? 'fl' : 'fr'], a = at('leg' + n), leg = J['leg' + n], shin = J['shin' + n], foot = J['foot' + n], la = -at('shin' + n)[1], hx = a[0], c = cos(p.turn[0]), k = sin(p.turn[0]);
    leg.position.set(p.hip[0] + hx * c, a[1] + p.hip[1], p.hip[2] - hx * k); const yaw = s * f[4], pitch = f[3], fx = sin(yaw), fz = cos(yaw), ank = V(f[0], H - la * 2 + f[1], f[2]);
    // the ankle rides up as the toes turn down, so the toes stay where they are
    if (pitch > 0) { ank.y += .13 * sin(pitch); ank.x += fx * .13 * (1 - cos(pitch)); ank.z += fz * .13 * (1 - cos(pitch)); } else if (pitch < 0) { ank.y += .04 * sin(-pitch); }
    limb(leg.position, ank, la, la, V(fx * .6 + s * .06, .12, fz), true, leg.quaternion, shin.quaternion); const low = shin.quaternion.clone(); shin.quaternion.premultiply(qa.copy(leg.quaternion).invert());
    if (foot) foot.quaternion.copy(low.invert()).multiply(qb.setFromEuler(E.set(pitch, yaw, 0, 'YXZ'))); const kn = t1.set(0, -1, 0).applyQuaternion(leg.quaternion); spread[s > 0 ? 0 : 1] = Math.atan2(kn.z, max(.12, -kn.y)); }
  // cloth hanging from the hips goes with the thighs
  const [sl, sr] = spread, mean = (sl + sr) / 2, wide = Math.abs(sl - sr); if (J.coat) { J.coat.rotation.set(-mean * .55 - p.body[0] * .8 + p.coat[0], -p.body[1] * .8, 0); J.coat.scale.set(1 + max(0, Math.abs(p.fl[0] - p.fr[0]) - .16) * .8, 1, 1 + .3 * min(1.1, wide)); }
  if (J.tailL) { J.tailL.rotation.x = -sl * .3 + .05; J.tailR.rotation.x = -sr * .3 + .05; }
  if (J.cape) J.cape.rotation.set(.06 + p.cape[0] - p.body[0] * .75, 0, -p.body[2] * .6); if (J.pony) J.pony.rotation.set(-p.head[0] * .6 - p.body[0] * .5 + p.cape[0] * .5, -p.head[1] * .4, 0);
  if (J.rump) { J.rump.position.set(p.hip[0], at('rump')[1], p.hip[2]); J.rump.rotation.set(0, p.turn[0] * .3 + p.tail[1] * .8, 0); J.hindL.rotation.x = (sl - sr) * .375; J.hindR.rotation.x = (sr - sl) * .375; }
  if (root.userData.beast === 'spider') eightLegs(J, at, p);
  if (J.wingL) for (const [n, s] of [['wingL', 1], ['wingR', -1]]) J[n].rotation.set(0, s * (-p.wing[0] * .5), s * (p.wing[1] * .9 + p.wing[0] * .15)); if (J.tail) J.tail.rotation.set(p.tail[0] - p.body[0] * .6, p.tail[1], 0);
  if (J.nock) J.nock.position.z = -.09 - .31 * p.nock[0]; }

/** The poses are made for two legs. On the body of a horse or a spider the hips hardly give, and whoever falls does not go over
 *  backwards: a horse rolls onto its side, a spider goes down with its legs spread and its person slumped over. */
function onManyLegs(p, beast) { const [x, y, z, rx, ry, rz] = p.all, tip = min(1, hypot(rx, rz) / 1.4), o = { ...p, hip: p.hip.map((v) => v * .35), down: tip }; if (tip < .02) return o;
  if (beast === 'horse') o.all = [x, y * (1 - tip) + .17 * tip, z, rx * (1 - tip), ry, 1.42 * tip]; else { o.all = [x, y * (1 - tip) - .5 * tip, z, rx * (1 - tip), ry, rz * (1 - tip)]; o.body = [p.body[0] * (1 - tip) + .95 * tip, p.body[1] * (1 - tip), .25 * tip]; o.head = [.3 * tip + p.head[0] * (1 - tip), p.head[1], p.head[2]]; } return o; }
/** A spider's legs under a person: the two feet of a pose lead two sets of four, each with a pair on either side. A set swings
 *  round the middle of the body, so its feet stay on the ground, and lifts when the foot that leads it does. */
function eightLegs(J, at, p) { const mid = (p.fl[2] + p.fr[2]) / 2, H = at('rump')[1];
  for (const [n, s, f] of [['hindL', 1, p.fl], ['hindR', -1, p.fr], ['legL', 1, p.fr], ['legR', -1, p.fl]]) { const j = J[n], hind = n[0] === 'h', turn = -s * (f[2] - mid) * .85, lift = min(.34, f[1] * 1.9) * (1 - (p.down ?? 0)) + (p.down ?? 0) * (hind ? .66 : .56), a = at(n); j.rotation.set(0, turn, s * lift);
    // the joint sits elsewhere: carry it round the middle
    t1.set(a[0], hind ? a[1] : a[1] - H, a[2]).applyQuaternion(j.quaternion); j.position.set(t1.x, t1.y + (hind ? 0 : H), t1.z); if (!hind) j.position.add(t0.set(p.hip[0], 0, p.hip[2])); } }

// ---------------------------------------------------------------- how a weapon is held while nothing happens
/** the same stance for everyone: left foot in front, knees soft */
const APART = { hip: [0, -.075, 0], turn: [-.32], body: [.12, -.42, 0], head: [.02, .38, 0], fl: [.07, 0, .23, 0, .12], fr: [-.13, 0, -.21, .22, .6] };
/** how the dead stand: always, drawn for a fight or not */
const EMPTY = new Set(['shamble', 'lurch', 'stiff']);
export const STANCE = {
  // the infected dead: bent forward, head lolling to one side, both hands reaching out low and clawed (no weapon)
  shamble: { hip: [0, -.07, 0], turn: [-.1], body: [.3, -.1, .08], head: [-.12, .1, .34], fl: [.08, 0, .16, 0, .1], fr: [-.13, 0, -.14, .3, .6], r: [-.12, .44, .5], er: [-.6, -1, .1], l: [.16, .36, .46], el: [.6, -1, .1], sh: [.03, 0, .03] },
  // the same dead, one arm hanging and the other clawing for somebody
  lurch: { hip: [.02, -.09, 0], turn: [.22], body: [.34, .2, -.16], head: [-.1, -.1, -.26], fl: [.1, 0, .2, 0, .25], fr: [-.12, 0, -.16, .35, .9], r: [-.17, .36, .52], er: [-.7, -1, .1], l: [.2, -.04, .12], el: [.7, -.6, -.4], sh: [.04, 0, -.02] },
  // a stiff corpse: bolt upright, both arms straight out in front
  stiff: { hip: [0, 0, 0], body: [-.02, 0, 0], head: [.02, 0, 0], fl: [.07, 0, .01, 0, .05], fr: [-.07, 0, .01, 0, .05], r: [-.13, .42, .62], er: [-.3, -1, 0], l: [.13, .42, .62], el: [.3, -1, 0] },
  none: {},
  carry: { r: [-.2, .1, .22], er: [-.5, -1, -.4], wr: [0, 1, .1] },
  fist: { ...APART, r: [-.12, .26, .2], l: [.08, .3, .3], er: [-.5, -1, -.1], el: [.5, -1, -.1] },
  one: { ...APART, r: [-.21, .17, .22], er: [-.8, -.9, -.4], wr: [.12, .8, .62], l: [.13, .2, .23], el: [1, -.5, -.2] },
  dual: { ...APART, hip: [0, -.08, 0], body: [.2, -.3, 0], head: [-.04, .28, 0], r: [-.2, .14, .24], er: [-.9, -.7, -.4], wr: [.2, .45, 1], l: [.15, .24, .26], el: [.9, -.7, -.3], wl: [-.5, .75, .5] },
  great: { ...APART, r: [-.1, .12, .25], er: [-1, -.8, -.3], wr: [-.1, .85, .5], two: [-.14, 1], el: [1, -.8, 0] },
  spear: { ...APART, body: [.08, -.55, 0], head: [.06, .5, 0], r: [-.2, .06, .02], er: [-.7, -.3, -1], wr: from(-.55, [.05, .16, 1]), two: [.3, 1], el: [.6, -1, 0] },
  staff: { hip: [0, -.015, 0], fl: [.09, 0, .05, 0, .2], fr: [-.1, 0, -.04, 0, .35], r: [-.32, .13, .17], er: [-.7, -.9, -.3], wr: [-.07, 1, .06], l: [.21, -.03, .08] },
  gun: { ...APART, body: [.1, -.45, 0], head: [.08, .42, 0], r: [-.13, .14, .17], er: [-1, -.7, -.5], wr: from(-.45, [.42, -.18, 1]), two: [.2, 1], el: [.5, -1, .1] },
  aim: { ...APART, r: [-.09, .2, .3], er: [-.9, -.8, -.3], wr: from(-.38, [.0, -.35, 1]), two: [-.015, 1], el: [.9, -.8, 0] },
  bow: { ...APART, r: [-.05, .1, .22], er: [-1, -.6, -.4], l: [.2, .1, .34], el: [.8, -.8, -.2], wl: [-.5, .8, .1] },
  book: { l: [.13, .17, .22], el: [.9, -1, -.3], r: [-.2, .06, .14] },
  cast: { ...APART, r: [-.19, .16, .26], er: [-.8, -.9, -.4], l: [.15, .22, .3], el: [.8, -.9, -.3] },
};

// ---------------------------------------------------------------- walking and running
/** How far one round of steps carries a figure of ordinary size. */
export const CYCLE = { walk: .9, run: 2.3, sneak: .7, limp: .62 };
const GAIT = { walk: { a: .28, d: .62, h: .055 }, run: { a: .45, d: .34, h: .23 }, sneak: { a: .22, d: .66, h: .07 }, limp: { a: .2, d: .64, h: .025 } };
/** where a foot is, t = 0 when it lands in front */
function stepOf(t, g, k) { t -= Math.floor(t); const a = g.a * k; if (t < g.d) { const u = t / g.d; return [0, a * (1 - 2 * u), u < .16 ? -.38 * (1 - u / .16) * min(1, k * 1.2) : u > .62 ? .75 * ease((u - .62) / .38) * k : 0]; } const v = (t - g.d) / (1 - g.d); return [g.h * k * k * sin(PI * v ** .85) ** 1.2, a * (-1 + 2 * ease(v)), k * (v < .5 ? .75 + (g === GAIT.run ? .5 : .1) * sin(v * PI) - v * 1.1 : .2 - (v - .5) * 1.16) * k]; }
/** kind: walk, run, sneak or limp. small: shorter steps (a narrow skirt). */
export function gait(p, kind, t, held = 'none', small = 1) { const g = GAIT[kind], run = kind === 'run', c = cos(t * S6), k = small, bob = 2 * S6, L = stepOf(t, g, k), R = stepOf(t + .5, g, kind === 'limp' ? k * .6 : k);
  p.fl = [run ? .05 : .065, L[0], L[1], L[2], .08]; p.fr = [run ? -.05 : -.065, R[0], R[1], R[2], .08]; p.turn = [-.12 * c * k * (run ? 1.6 : 1)];
  p.hip = run ? [.01 * sin(t * S6), -.045 - .045 * cos(bob * (t - .17)), 0] : [.014 * sin(t * S6), (kind === 'sneak' ? -.16 : -.03) - .014 * cos(bob * (t - .05)), 0]; const lean = { walk: .05, run: .3, sneak: .42, limp: .22 }[kind];
  p.body = [lean + (run ? .03 * cos(bob * (t - .1)) : 0), (run ? .24 : .1) * c, -.02 * sin(t * S6)]; p.head = [-lean * .6, -(run ? .2 : .08) * c, 0]; p.cape = [run ? .6 + .1 * cos(bob * t) : .2 * k + .04 * cos(bob * t)]; p.coat = [run ? .12 : 0]; p.tail = [run ? .5 : .1, .16 * sin(t * S6)]; p.two = [0, 0];
  const swing = (s) => (run ? [s * (.2 - .05 * max(0, c * -s)), .13 - .09 * c * s, .07 - .22 * c * s] : [s * .205, -.05 + .015 * c * -s, .05 - .19 * c * s * k]); p.r = swing(-1); p.l = swing(1); p.er = run ? [-.5, -.3, -1] : [-.35, -.3, -1]; p.el = run ? [.5, -.3, -1] : [.35, -.3, -1];
  if (kind === 'sneak') { p.r = [-.2, .1 - .03 * c, .22]; p.l = [.2, .1 + .03 * c, .22]; } if (kind === 'limp') { p.l = [.05, .06, .13]; p.el = [1, -.4, 0]; p.body[2] = .08 * sin(t * S6 + 1); }
  const b = .02 * sin(bob * t); switch (held) {
    case 'carry': p.r = [-.2, .1 + b * .5, .22]; p.er = [-.5, -1, -.4]; p.wr = [0, 1, .1]; break;
    case 'one': p.wr = run ? [-.25, .1, -1] : [-.08, -.3, 1]; p.roll = [run ? PI : 0, 0]; if (run) { p.r = [-.27, .02 + b, -.06 + .06 * c]; } break;
    case 'dual': p.wr = [-.2, .2, -1]; p.wl = [.2, .2, -1]; if (run) { p.r = [-.28, .04, -.06 + .05 * c]; p.l = [.28, .04, -.06 - .05 * c]; } break;
    case 'great': p.r = [-.13, .16 + b, .2]; p.er = [-1, -.8, -.3]; p.wr = [-.45, .8, -.45]; p.two = [-.14, 1]; p.el = [1, -.8, 0]; break;
    case 'spear': p.r = [-.25, .0 + b, .02 + (run ? .04 * c : .03 * c)]; p.wr = run ? [.05, .14, 1] : [.02, 1, .12]; if (!run) { p.r = [-.31, .14, .17]; p.wr = [-.06, 1, .1]; }; p.er = [-.6, -.5, -1]; break;
    case 'book': p.l = [.14, .15 + b * .5, .2]; p.el = [.9, -1, -.3]; break;
    case 'staff': p.r = [run ? -.26 : -.31, run ? .06 + b : .14, run ? .06 : .17]; p.er = [-.7, -.8, -.5]; p.wr = run ? [.05, .45, 1] : [-.06, 1, .1]; break;
    case 'gun': p.r = [-.12, .1 + b, .16]; p.er = [-1, -.7, -.5]; p.wr = [.75, .35, .5]; p.two = [.2, 1]; p.el = [.6, -1, 0]; break;
    case 'aim': p.wr = run ? [0, 1, .5] : [0, -.7, .7]; break;
    case 'bow': p.wl = [.0, .35, 1]; if (run) p.l = [.24, .04, .06 - .06 * c]; break; } return p; }

/** Breathing and looking about, over any pose that stands still. */
export function breath(p, t, k = 1, look = sin(t * .47)) { const s = sin(t * 1.9) * k; p.hip[1] += s * .002; p.body[0] += s * .012; p.r[1] += s * .007; p.l[1] += s * .007; p.head[0] -= s * .012; p.head[1] += look * .1 * k * (p.body[1] ? .4 : 1); p.tail[1] += sin(t * 1.3) * .14 * k; p.wing[1] += s * .05; p.cape[0] += s * .012; return p; }

/** What a body does by itself while it stands: it breathes with its shoulders, sways a little over its feet and never holds its head quite still. */
function alive(p, t, planted) { const s = sin(t * 1.7), slow = sin(t * .61 + 1) * .6 + sin(t * .37) * .4, w = sin(t * .83 + 2) * .5 + sin(t * 1.31) * .3;
  p.body[0] += s * .013; p.sh[0] += .004 + s * .005; p.sh[1] += .004 + s * .005; p.r[1] += s * .006; p.l[1] += s * .006; p.head[0] += -s * .01 + w * .018; p.head[1] += slow * .05; p.head[2] += w * .02; p.cape[0] += s * .02; p.tail[1] += sin(t * 1.3) * .14; p.wing[1] += s * .05;
  if (!planted) { p.hip[0] += slow * .006; p.body[2] += slow * .012; } p.r[2] += w * .004; p.l[2] -= w * .004; }

// ---------------------------------------------------------------- the moves
// [seconds, what changes, how it gets there]: every line keeps what the line before it had; a line of only a time comes back to the stance.
// `hit`: when a blow lands or a shot leaves. `hold`: stays in its last pose. `loop`: goes round. `add`: measured from the stance.
const lunge = { hip: [0, -.16, .27], turn: [.2], fl: [.07, 0, .6, 0, .08], fr: [-.12, 0, -.24, .8, .3] }, back = { hip: [-.02, -.12, -.13], fl: [.06, .02, .17, -.12, .1], fr: [-.14, 0, -.24, 0, .7] };
/** once round on the spot and back to where it began, without unwinding */
const round = (t, q) => [[t, { ...q, all: [0, 0, 0, 0, S6, 0] }, 'out'], [t + .001, { all: [0, 0, 0, 0, 0, 0] }, 'line']];
export const MOVES = {
  // one weapon in the right hand
  slash: { hit: .36, keys: [[0], [.24, { ...back, body: [.06, -1.15, .12], head: [.02, 1, -.06], r: [-.36, .44, -.12], er: [-1, .1, -.5], wr: [-.5, .55, -.85], roll: [.9, 0], l: [.1, .3, .3], el: [1, -.4, 0] }], [.39, { ...lunge, body: [.3, .3, -.1], head: [-.16, -.2, .05], r: [-.02, .24, .48], er: [-1, -.3, 0], wr: [.1, .2, 1], roll: [1.35, 0], l: [.26, .1, -.08] }, 'in'], [.5, { body: [.34, 1.05, -.16], head: [-.14, -.85, .1], r: [.24, .04, .26], wr: [1, -.25, -.35], roll: [1.5, 0], l: [.3, .14, -.2], cape: [.6] }, 'out'], [.7, { cape: [.1] }], [1.05]] },
  chop: { hit: .42, keys: [[0], [.12, { hip: [0, -.17, -.06], body: [.25, -.5, 0], r: [-.24, .12, .16] }], [.3, { ...back, hip: [0, -.01, -.04], fr: [-.12, 0, -.2, .5, .5], fl: [.07, .16, .22, .1, .1], body: [-.24, -.5, .05], head: [.2, .45, 0], r: [-.13, .72, -.03], er: [-1, .3, .3], wr: [.1, .5, -1], l: [.14, .4, .32] }, 'out'], [.44, { ...lunge, hip: [0, -.22, .28], body: [.55, .15, 0], head: [-.38, -.1, 0], r: [-.05, .12, .46], er: [-1, -.2, 0], wr: [.05, 0, 1], l: [.3, .16, -.12] }, 'in'], [.53, { r: [-.03, -.06, .38], wr: [.05, -.6, .9], body: [.68, .2, 0], head: [-.46, -.14, 0], cape: [.7] }, 'out'], [.76, { cape: [.1] }], [1.12]] },
  thrust: { hit: .32, keys: [[0], [.22, { ...back, hip: [0, -.17, -.17], body: [.12, -1.1, 0], head: [.02, 1, 0], r: [-.3, .32, -.2], er: [-.7, .3, -1], wr: from(-1.1, [.06, .16, 1]), l: [.12, .36, .36], el: [1, -.4, 0] }], [.33, { ...lunge, hip: [0, -.19, .34], body: [.24, .5, 0], head: [-.12, -.42, 0], r: [-.1, .4, .5], er: [-1, -.4, 0], wr: from(.5, [0, .24, 1]), l: [.3, .22, -.26], el: [.6, -.4, -1], cape: [.45] }, 'in'], [.52, {}], [.9]] },
  rising: { hit: .34, keys: [[0], [.22, { ...back, hip: [0, -.24, -.06], body: [.4, -1, .1], head: [-.2, .85, 0], r: [-.3, -.06, -.02], er: [-1, .1, -.5], wr: [-.4, -.35, -.8], roll: [2.4, 0], l: [.12, .26, .3] }], [.35, { ...lunge, hip: [0, -.06, .2], fl: [.07, 0, .42, 0, .1], body: [.02, .3, -.05], head: [0, -.25, 0], r: [-.04, .4, .5], er: [-1, -.4, 0], wr: [.1, .4, 1], roll: [2.7, 0], l: [.3, .1, -.1] }, 'in'], [.48, { hip: [0, .0, .2], fr: [-.12, 0, -.2, 1.1, .3], body: [-.22, .7, -.1], head: [.08, -.55, 0], r: [.02, .74, .24], er: [-1, .1, .2], wr: [.35, 1, -.3], cape: [.5] }, 'out'], [.68, { cape: [.1] }], [1.05]] },
  whirl: { hit: .5, keys: [[0], [.22, { ...back, body: [.16, -1.1, .08], head: [.02, .9, 0], r: [-.36, .3, -.04], er: [-1, 0, -.5], wr: [-.9, .15, -.5], roll: [1.5, 0], l: [.16, .24, .24] }], [.52, { all: [0, .05, .1, 0, 4.6, 0], hip: [0, -.12, .05], turn: [.1], fl: [.12, 0, .2, .2, .1], fr: [-.14, .06, -.14, .5, .2], body: [.26, .1, -.12], head: [-.06, .4, 0], r: [-.44, .3, .2], er: [-1, -.2, -.3], wr: [-1, .1, .25], l: [.34, .3, -.06], cape: [.9] }, 'in'], ...round(.7, { hip: [0, -.18, .08], fl: [.09, 0, .3, 0, .1], fr: [-.14, 0, -.24, .5, .4], body: [.34, .7, -.1], head: [-.12, -.55, 0], r: [.06, .16, .4], wr: [.9, -.05, .5], cape: [.4] }), [.86, { cape: [.1] }], [1.25]] },
  // two weapons
  flurry: { hit: .26, hits: [.26, .46], keys: [[0], [.16, { ...back, body: [.18, -1, .1], head: [-.02, .85, 0], r: [-.35, .4, -.06], er: [-1, 0, -.4], wr: [-.4, .5, -.7] }], [.27, { ...lunge, hip: [0, -.13, .16], fl: [.07, 0, .42, 0, .1], body: [.3, .55, -.08], head: [-.14, -.42, 0], r: [.06, .22, .46], wr: [.6, .15, .8], roll: [1.3, 0], l: [.34, .42, -.04], el: [1, .1, -.4], wl: [.4, .5, -.7] }, 'in'], [.35, { r: [.22, .08, .26], wr: [1, -.2, -.2] }, 'out'], [.47, { ...lunge, body: [.36, -.55, .1], head: [-.16, .45, 0], l: [-.04, .2, .47], el: [1, -.3, 0], wl: [-.7, .1, .8], roll: [1.3, -1.3], r: [-.3, .14, -.1], er: [-1, -.2, -.6], wr: [-.7, .1, -.1], cape: [.5] }, 'in'], [.56, { l: [-.2, .06, .3], wl: [-1, -.2, .1], body: [.36, -.8, .12] }, 'out'], [.72, { cape: [.1] }], [1.05]] },
  // something heavy in both hands
  sweep: { hit: .5, keys: [[0], [.34, { ...back, hip: [-.03, -.17, -.12], body: [.16, -1.35, .12], head: [.02, 1.15, 0], r: [-.28, .32, .0], er: [-1, .3, -.5], wr: [-.75, .3, -.9], roll: [1.5, 0], two: [-.16, 1] }], [.52, { ...lunge, hip: [0, -.22, .22], body: [.32, .2, -.05], head: [-.14, -.16, 0], r: [-.04, .18, .42], wr: [.05, .15, 1], roll: [1.55, 0] }, 'in'], [.65, { body: [.32, 1.3, -.12], head: [-.12, -1.05, 0], r: [.16, .24, .28], wr: [1, .3, -.3], turn: [.6], cape: [.75] }, 'out'], [.92, { cape: [.1] }], [1.4]] },
  smash: { hit: .56, shake: 1, keys: [[0], [.16, { hip: [0, -.27, -.04], body: [.42, -.15, 0], head: [-.25, .1, 0], r: [-.1, .04, .28] }], [.4, { all: [0, .24, 0, 0, 0, 0], hip: [0, -.04, -.04], fl: [.1, .16, .14, .5, .1], fr: [-.12, .14, -.26, 1, .2], body: [-.32, -.1, 0], head: [.26, .08, 0], r: [-.07, .7, -.02], er: [-1, .3, .4], el: [1, .3, .4], wr: [0, .4, -1] }, 'out'], [.57, { ...lunge, all: [0, 0, .06, 0, 0, 0], hip: [0, -.32, .2], body: [.75, 0, 0], head: [-.55, 0, 0], r: [-.05, .1, .43], er: [-1, -.4, 0], el: [1, -.4, 0], wr: [0, 0, 1] }, 'in'], [.64, { body: [.84, 0, 0], r: [-.05, .04, .4], wr: [0, -.25, 1], cape: [.9] }, 'out'], [1.02, { cape: [.1] }], [1.55]] },
  // a spear, or a staff used as one
  stab: { hit: .34, keys: [[0], [.24, { ...back, hip: [0, -.16, -.17], body: [.12, -1.05, 0], head: [.02, .95, 0], r: [-.28, .2, -.22], er: [-.7, .2, -1], wr: from(-1.05, [.02, .16, 1]), two: [.34, 1] }], [.35, { ...lunge, hip: [0, -.19, .33], body: [.3, -.15, 0], head: [-.2, .14, 0], r: [-.15, .24, .36], er: [-1, -.4, -.3], wr: from(-.15, [.02, .46, 1]), two: [.16, 1], cape: [.45] }, 'in'], [.54, {}], [.95]] },
  spin: { hit: .44, keys: [[0], [.24, { ...back, body: [.14, -1.25, .1], head: [.02, 1.05, 0], r: [-.28, .26, .0], er: [-1, .1, -.5], wr: [-.95, .25, -.6], two: [-.25, 1] }], [.44, { ...lunge, hip: [0, -.2, .2], body: [.3, .3, 0], head: [-.12, -.25, 0], r: [-.02, .2, .4], wr: [.15, .1, 1], two: [-.2, 1] }, 'in'], [.57, { body: [.28, 1.2, -.1], head: [-.1, -1, 0], r: [.14, .2, .28], wr: [1, .1, -.3], turn: [.55], cape: [.6] }, 'out'], [.78, { cape: [.1] }], [1.2]] },
  bonk: { hit: .4, keys: [[0], [.12, { hip: [0, -.14, -.05], body: [.22, -.4, 0] }], [.28, { ...back, hip: [0, -.02, -.06], fr: [-.12, 0, -.2, .5, .5], body: [-.2, -.6, .05], head: [.16, .5, 0], r: [-.17, .64, .02], er: [-1, .1, .3], wr: [-.1, .7, -.75] }, 'out'], [.41, { ...lunge, hip: [0, -.2, .24], body: [.46, .25, 0], head: [-.32, -.2, 0], r: [-.08, .2, .46], wr: [.05, .35, 1], l: [.3, .14, -.12], cape: [.5] }, 'in'], [.6, { cape: [.1] }], [1]] },
  // bare hands
  punch: { hit: .24, keys: [[0], [.14, { ...back, hip: [0, -.13, -.07], body: [.16, -1, .06], head: [.02, .9, 0], r: [-.26, .28, -.1], er: [-.7, -.2, -1], l: [.08, .36, .32] }], [.24, { ...lunge, hip: [0, -.15, .24], fl: [.07, 0, .46, 0, .1], body: [.28, .75, -.06], head: [-.14, -.62, 0], r: [-.02, .42, .56], er: [-1, -.3, 0], l: [.14, .3, .06], cape: [.4] }, 'in'], [.38, {}], [.72]] },
  jab: { hit: .18, keys: [[0], [.1, { hip: [0, -.09, -.05], l: [.12, .3, .14], body: [.14, -.2, 0] }], [.18, { hip: [0, -.1, .15], body: [.2, -.95, 0], head: [-.04, .88, 0], l: [.2, .42, .54], fl: [.06, 0, .38, 0, .1], fr: [-.12, 0, -.18, .5, .4] }, 'in'], [.27, {}], [.56]] },
  kick: { hit: .34, keys: [[0], [.2, { hip: [.05, -.06, .04], body: [.12, -.35, 0], head: [0, .3, 0], fr: [-.05, .5, .12, .8, .1], fl: [.05, 0, .06, 0, .7], l: [.12, .36, .26], r: [-.24, .24, .06] }], [.33, { hip: [.06, .0, .16], turn: [.7], body: [-.5, .5, .1], head: [.42, -.4, 0], fr: [-.02, .86, .86, -.35, 0], fl: [.05, 0, .04, .25, 1.1], r: [-.36, .1, -.14], l: [.26, .36, .1], cape: [.5] }, 'in'], [.46, {}], [.62, { hip: [.03, -.07, .1], body: [.08, .1, 0], head: [0, -.1, 0], fr: [-.07, .36, .22, .5, .1], cape: [.1] }], [.95]] },
  uppercut: { hit: .3, keys: [[0], [.18, { ...back, hip: [0, -.26, .02], body: [.42, -.75, .1], head: [-.24, .65, 0], r: [-.24, .0, .06], er: [-.7, -.6, -1], l: [.1, .36, .28] }], [.31, { ...lunge, hip: [0, .02, .16], fl: [.07, 0, .3, .2, .1], fr: [-.1, 0, -.1, 1, .2], body: [-.12, .55, -.08], head: [.04, -.45, 0], r: [-.02, .66, .4], er: [-.8, -1, .2], l: [.16, .24, .02], cape: [.4] }, 'in'], [.44, {}], [.8]] },
  // shooting
  shoot: { hit: .3, keys: [[0], [.2, { r: [-.11, .3, .16], er: [-1, -.55, -.3], wr: from(-.45, [0, 0, 1]), head: [.12, .42, .14] }], [.3, {}], [.33, { r: [-.115, .32, .1], body: [.0, -.5, 0], wr: from(-.45, [.02, .1, 1]), hip: [0, -.045, -.02] }, 'out'], [.5, { r: [-.11, .3, .16], body: [.1, -.45, 0], wr: from(-.45, [0, 0, 1]), hip: [0, -.045, 0] }], [.7, {}], [1]] },
  burst: { hit: .26, hits: [.26, .36, .46, .56, .66], keys: [[0], [.2, { r: [-.11, .28, .16], er: [-1, -.55, -.3], wr: from(-.45, [0, 0, 1]), head: [.12, .42, .14], body: [.16, -.45, 0] }], ...[.26, .36, .46, .56, .66].flatMap((t, i) => [[t, { r: [-.11, .28, .16], wr: from(-.45, [.12 - i * .06, 0, 1]), body: [.16, -.5 + i * .04, 0] }], [t + .03, { r: [-.115, .29, .125], wr: from(-.45, [.13 - i * .06, .05, 1]), body: [.1, -.52 + i * .04, 0] }, 'out']]), [.8, { r: [-.11, .28, .16], wr: from(-.45, [0, 0, 1]) }], [1.15]] },
  fire: { hit: .3, keys: [[0], [.2, { r: [-.05, .4, .42], er: [-.9, -.8, 0], wr: from(-.38, [0, 0, 1]), head: [.06, .36, .05] }], [.3, {}], [.33, { r: [-.05, .46, .38], wr: from(-.38, [0, .42, 1]), body: [.0, -.38, 0] }, 'out'], [.5, { r: [-.05, .4, .42], wr: from(-.38, [0, 0, 1]), body: [.08, -.38, 0] }], [.68, {}], [.95]] },
  loose: { hit: .74, keys: [[0], [.2, { body: [.02, -1.1, 0], head: [.04, 1.05, 0], turn: [-.7], l: [.3, .22, .2], el: [.5, -1, 0], r: [.14, .2, .16], wl: [0, 1, .1], er: [-1, -.2, -.2] }], [.56, { l: [.52, .44, .24], r: [.1, .42, .06], er: [-1, .15, -.5], wl: [0, 1, 0], nock: [1], body: [-.02, -1.15, 0] }], [.73, { r: [.08, .42, .05] }], [.77, { nock: [0], r: [-.08, .42, -.08], er: [-1, .2, -.8] }, 'out'], [.98, {}], [1.35]] },
  reload: { keys: [[0], [.25, { r: [-.12, .12, .2], wr: from(-.45, [.3, .4, 1]), two: [.1, 1], head: [.3, .2, 0] }], [.45, { two: [.1, 0], l: [.16, -.04, .08] }], [.75, { two: [.06, 1] }], [.85, { two: [.12, 1], r: [-.12, .15, .2] }], [1.2]] },
  // thrown: a knife, a flask, a grenade, a boulder
  throw: { hit: .42, keys: [[0], [.28, { ...back, fl: [.06, .2, .3, .1, .1], body: [-.2, -1.15, .1], head: [.16, 1.05, 0], r: [-.34, .56, -.2], er: [-1, .2, .1], wr: [-.2, .7, -.8], l: [.18, .44, .42], el: [1, -.4, 0] }], [.42, { ...lunge, body: [.45, .5, 0], head: [-.3, -.4, 0], r: [-.06, .46, .52], er: [-1, .1, .2], wr: [0, .3, 1], l: [.3, .08, -.16], cape: [.5] }, 'in'], [.54, { r: [.14, .0, .32], body: [.56, .8, -.05], head: [-.36, -.6, 0], wr: [.3, -.6, .8] }, 'out'], [.74, { cape: [.1] }], [1.1]] },
  hurl: { hit: .86, keys: [[0], [.3, { hip: [0, -.34, .02], body: [.8, 0, 0], head: [-.3, 0, 0], r: [-.13, -.08, .36], l: [.13, -.08, .36], fr: [-.16, 0, 0, 0, .4], fl: [.16, 0, .04, 0, .4], turn: [0] }], [.62, { hip: [0, -.05, -.05], body: [-.2, 0, 0], head: [.15, 0, 0], r: [-.13, .8, .05], l: [.13, .8, .05], er: [-1, 0, .3], el: [1, 0, .3] }], [.88, { ...lunge, body: [.5, 0, 0], head: [-.3, 0, 0], r: [-.13, .42, .44], l: [.13, .42, .44] }, 'in'], [1.02, {}], [1.45]] },
  // magic
  gather: { loop: 1, keys: [[0, { r: [-.13, .24, .3], l: [.13, .2, .3], er: [-1, -.6, -.2], el: [1, -.6, -.2], head: [.16, .3, 0] }], [.6, { r: [-.11, .28, .3], l: [.15, .24, .31], hip: [0, -.035, 0], cape: [.12] }], [1.2, { r: [-.13, .24, .3], l: [.13, .2, .3], hip: [0, -.045, 0], cape: [0] }]] },
  bolt: { hit: .46, keys: [[0], [.32, { ...back, hip: [0, -.14, -.13], body: [.04, -1, .06], head: [.04, .92, 0], r: [-.3, .34, -.12], er: [-1, -.1, -.7], l: [.16, .4, .42], el: [1, -.5, 0] }], [.46, { ...lunge, hip: [0, -.14, .24], fl: [.07, 0, .48, 0, .1], body: [.26, .55, 0], head: [-.14, -.46, 0], r: [-.05, .44, .54], er: [-1, -.5, 0], l: [.32, .2, -.18], el: [.8, -.3, -.7], cape: [.6] }, 'in'], [.72, { cape: [.25] }], [1.1]] },
  staffbolt: { hit: .5, keys: [[0], [.34, { ...back, hip: [0, -.09, -.11], body: [-.08, -.75, .05], head: [.1, .68, 0], r: [-.24, .5, .04], er: [-1, -.2, 0], wr: [-.05, 1, -.6], l: [.2, .38, .36], el: [1, -.4, 0] }], [.49, { ...lunge, hip: [0, -.13, .22], fl: [.07, 0, .46, 0, .1], body: [.26, .3, 0], head: [-.14, -.25, 0], r: [-.1, .36, .52], wr: [.02, .75, 1], l: [.32, .2, -.14], cape: [.6] }, 'in'], [.8, { cape: [.2] }], [1.2]] },
  nova: { hit: .74, shake: 1, keys: [[0], [.34, { hip: [0, -.18, 0], body: [.4, 0, 0], head: [-.05, 0, 0], turn: [0], fr: [-.13, 0, -.04, 0, .3], fl: [.13, 0, .04, 0, .3], r: [-.06, .08, .28], l: [.06, .08, .28] }], [.62, { hip: [0, 0, 0], body: [-.18, 0, 0], head: [-.16, 0, 0], r: [-.3, .74, .08], l: [.3, .74, .08], er: [-1, 0, .1], el: [1, 0, .1], cape: [.2] }], [.78, { hip: [0, -.12, .02], body: [.28, 0, 0], head: [-.2, 0, 0], r: [-.4, .28, .2], l: [.4, .28, .2], er: [-1, .1, -.3], el: [1, .1, -.3], cape: [.7] }, 'in'], [1.1, { cape: [.2] }], [1.5]] },
  staffnova: { hit: .74, shake: 1, keys: [[0], [.4, { hip: [0, 0, 0], body: [-.12, 0, 0], head: [-.12, 0, 0], r: [-.27, .7, .12], er: [-1, 0, .1], wr: [-.06, 1, 0], l: [.3, .6, .12], el: [1, 0, .1], cape: [.2] }], [.6, {}], [.76, { hip: [0, -.12, .02], body: [.22, 0, 0], head: [-.14, 0, 0], r: [-.25, .22, .28], wr: [-.05, 1, .05], l: [.4, .24, .18], cape: [.7] }, 'in'], [1.1, { cape: [.2] }], [1.5]] },
  bless: { hit: .6, keys: [[0], [.4, { turn: [0], body: [-.1, 0, 0], head: [-.14, 0, 0], hip: [0, 0, 0], r: [-.24, .6, .22], l: [.24, .6, .22], er: [-1, -.5, 0], el: [1, -.5, 0] }], [.62, { r: [-.32, .7, .16], l: [.32, .7, .16], cape: [.2] }], [1, { r: [-.33, .68, .16], l: [.33, .68, .16] }], [1.4]] },
  mend: { hit: .55, keys: [[0], [.4, { ...lunge, hip: [0, -.05, .08], body: [.12, -.25, 0], head: [0, .2, 0], l: [.1, .36, .46], el: [1, -.8, 0], r: [-.16, .16, .18] }], [.9, { l: [.1, .38, .47] }], [1.25]] },
  touch: { hit: .4, keys: [[0], [.26, { ...back, body: [.05, -.6, 0], head: [0, .55, 0], l: [.2, .3, .1], r: [-.2, .2, .2] }], [.42, { ...lunge, body: [.3, -.5, 0], head: [-.16, .45, 0], l: [.22, .36, .5], el: [1, -.5, 0] }, 'in'], [.8, {}], [1.15]] },
  point: { hit: .4, keys: [[0], [.38, { body: [.04, .25, 0], head: [.02, -.2, 0], hip: [0, -.02, .04], l: [.22, .1, .1], r: [-.1, .42, .47], er: [-1, -.7, 0], wr: [0, .2, 1] }], [.85, {}], [1.2]] },
  shout: { hit: .4, keys: [[0], [.26, { hip: [0, -.08, -.02], body: [.25, 0, 0], head: [.15, 0, 0], r: [-.2, .14, .16], l: [.2, .14, .16] }], [.42, { hip: [0, -.01, .03], turn: [0], body: [-.24, 0, 0], head: [-.22, 0, 0], r: [-.36, .1, -.05], l: [.36, .1, -.05], er: [-1, -.2, -.6], el: [1, -.2, -.6], wr: [-.5, .3, .6], cape: [.3] }, 'out'], [.9, { body: [-.2, 0, 0] }], [1.3]] },
  rally: { hit: .4, keys: [[0], [.4, { hip: [0, 0, .02], body: [-.12, .1, 0], head: [-.12, -.1, 0], r: [-.16, .84, .12], er: [-1, .1, .3], wr: [.05, 1, .15], l: [.24, .06, .1], cape: [.25] }, 'out'], [.95, { r: [-.16, .86, .11] }], [1.35]] },
  // keeping safe
  guard: { loop: 1, keys: [[0, { hip: [0, -.09, -.03], body: [.16, -.6, 0], head: [.06, .55, 0], r: [-.06, .28, .3], er: [-1, -.5, 0], wr: [.7, .7, .2], l: [.12, .3, .32], el: [1, -.4, 0] }], [1.2, { hip: [0, -.095, -.03] }], [2.4, { hip: [0, -.09, -.03] }]] },
  block: { hit: .14, keys: [[0], [.12, { ...back, hip: [0, -.1, -.08], body: [.2, -.7, 0], head: [.1, .62, 0], r: [-.02, .34, .32], er: [-1, -.4, 0], wr: [.8, .6, .1], l: [.08, .36, .34], el: [1, -.3, 0] }, 'out'], [.22, { hip: [0, -.12, -.14], body: [.1, -.7, 0], r: [-.02, .3, .26], l: [.08, .32, .28] }, 'out'], [.4, {}], [.7]] },
  dodge: { keys: [[0], [.07, { hip: [.03, -.15, 0], body: [.2, -.2, .1] }], [.22, { all: [-.5, .06, -.16, 0, 0, 0], hip: [-.06, -.18, 0], body: [.34, -.3, -.42], head: [-.12, .3, .3], fl: [.14, .12, .1, .4, .1], fr: [-.26, 0, -.06, 0, .4], r: [-.34, .26, .1], l: [.3, .34, .16], cape: [.4] }, 'out'], [.32, { all: [-.52, 0, -.16, 0, 0, 0], hip: [-.05, -.26, 0], fl: [.16, 0, .1, .2, .1], cape: [0] }, 'in'], [.46, {}], [.8]] },
  // being hit
  hurt: { keys: [[0], [.08, { shut: [1], all: [0, 0, -.12, 0, 0, 0], hip: [0, -.07, -.1], body: [-.36, .4, .14], head: [-.36, -.35, .16], r: [-.36, .28, .08], l: [.36, .3, .06], cape: [-.3] }, 'out'], [.22, { hip: [0, -.14, -.06], body: [.36, .15, 0], head: [.3, 0, 0], r: [-.2, .14, .26], l: [.06, .1, .22], el: [1, -.4, 0], cape: [.1] }], [.34, {}], [.6]] },
  heavy: { keys: [[0], [.12, { all: [0, 0, -.34, 0, 0, 0], hip: [0, -.06, -.14], body: [-.5, .3, .14], head: [-.36, -.2, .1], r: [-.4, .42, .08], l: [.38, .46, .04], fl: [.08, .1, .3, -.5, .1], fr: [-.12, 0, -.1, .1, .4], cape: [-.5] }, 'out'], [.34, { all: [0, 0, -.5, 0, 0, 0], hip: [0, -.2, -.04], body: [.4, 0, 0], head: [.2, 0, 0], r: [-.2, .1, .26], l: [.16, .06, .22], fl: [.1, 0, .22, 0, .1], fr: [-.13, 0, -.28, .4, .4], cape: [0] }], [.6, { hip: [0, -.16, -.02] }], [1]] },
  stunned: { loop: 1, keys: [[0, { shut: [.45], hip: [.08, -.1, .02], body: [.3, .15, .2], head: [.32, .3, .32], r: [-.26, -.06, .16], er: [-1, -.4, -.4], l: [.3, .1, .16], el: [1, -.4, -.3], wr: [0, -.5, 1], two: [0, 0], fl: [.17, 0, .1, 0, .4], fr: [-.15, 0, -.08, 0, .4], turn: [0] }], [.7, { hip: [.01, -.14, .08], body: [.46, -.1, 0], head: [.46, 0, -.08], r: [-.2, -.08, .24], l: [.2, -.06, .24] }], [1.4, { hip: [-.08, -.1, .01], body: [.26, -.25, -.2], head: [.26, -.3, -.34], r: [-.32, .1, .14], l: [.24, -.06, .16] }], [2.1, { hip: [-.01, -.09, -.07], body: [-.06, 0, 0], head: [-.12, 0, .1], r: [-.3, .02, .06], l: [.3, .02, .06] }], [2.8, { hip: [.08, -.1, .02], body: [.3, .15, .2], head: [.32, .3, .32], r: [-.26, -.06, .16], l: [.3, .1, .16] }]] },
  afraid: { loop: 1, keys: [[0, { hip: [-.007, -.2, -.13], body: [.3, .4, 0], head: [.1, -.38, -.02], turn: [.1], sh: [.04, .05, .04], r: [-.056, .4, .2], l: [.09, .46, .2], er: [-1, -.8, 0], el: [1, -.8, 0], two: [0, 0], wr: [.3, .9, .2], fl: [.04, 0, .1, 0, -.1], fr: [-.06, 0, -.1, .4, -.1] }], [0.07, { hip: [0.007, -.2, -.13], r: [-0.044, .4, .2], head: [.1, -0.32, 0.02] }, 'line'], [0.14, { hip: [-0.007, -.2, -.13], r: [-0.056, .4, .2], head: [.1, -0.38, -0.02] }, 'line'], [0.21, { hip: [0.007, -.2, -.13], r: [-0.044, .4, .2], head: [.1, -0.32, 0.02] }, 'line'], [0.28, { hip: [-0.007, -.2, -.13], r: [-0.056, .4, .2], head: [.1, -0.38, -0.02] }, 'line'], [0.35, { hip: [0.007, -.2, -.13], r: [-0.044, .4, .2], head: [.1, -0.32, 0.02] }, 'line'], [0.42, { hip: [-0.007, -.2, -.13], r: [-0.056, .4, .2], head: [.1, -0.38, -0.02] }, 'line'], [0.49, { hip: [0.007, -.2, -.13], r: [-0.044, .4, .2], head: [.1, -0.32, 0.02] }, 'line'], [0.56, { hip: [-0.007, -.2, -.13], r: [-0.056, .4, .2], head: [.1, -0.38, -0.02] }, 'line']] },
  held: { loop: 1, keys: [[0, { hip: [0, -.06, 0], turn: [0], body: [.1, .2, .06], head: [-.1, -.3, 0], r: [-.13, .1, .08], l: [.13, .1, .08], er: [-1, -.2, -.6], el: [1, -.2, -.6], two: [0, 0], wr: [0, -1, .4], fl: [.05, 0, .02, 0, .1], fr: [-.05, 0, -.02, 0, .1] }], [.3, { body: [.05, -.25, -.08], head: [-.12, .3, 0] }], [.6, { body: [.18, .1, .04], head: [.1, -.1, 0] }], [.95, { body: [.1, .2, .06], head: [-.1, -.3, 0] }]] },
  sick: { loop: 1, keys: [[0, { hip: [0, -.09, -.02], turn: [0], body: [.42, .05, .04], head: [.2, 0, 0], l: [.03, .06, .14], el: [1, -.3, 0], r: [-.16, .02, .18], two: [0, 0], wr: [0, -.3, 1] }], [.9, { hip: [0, -.11, -.02], body: [.5, .05, .02], head: [.28, .05, 0] }], [1.8, { hip: [0, -.09, -.02], body: [.42, .05, .04], head: [.2, 0, 0] }]] },
  // out of the fight
  die: { hold: 1, keys: [[0], [.14, { shut: [1], body: [-.3, .2, .05], head: [-.3, 0, 0], hip: [0, -.05, -.06], r: [-.34, .24, .08], l: [.34, .24, .06], two: [0, 0] }, 'out'], [.45, { all: [0, 0, -.05, 0, 0, 0], hip: [0, -.4, .0], body: [.12, .1, .05], head: [.3, .1, 0], turn: [0], r: [-.3, .0, .1], l: [.3, .02, .1], wr: [-.3, -.4, 1], fl: [.12, 0, .12, .1, .2], fr: [-.12, 0, -.08, .9, .2] }], [.8, { all: [.0, .1, -.1, -1.45, 0, 0], hip: [0, -.16, .04], body: [.05, .1, 0], head: [.12, .3, 0], r: [-.42, .16, .0], l: [.36, .1, .02], er: [-1, 0, -.4], el: [1, 0, -.4], wr: [-.6, 1, -.1], fl: [.14, .02, .2, .3, .3], fr: [-.12, 0, .02, .4, .4], cape: [0], tail: [-1.3, .2] }, 'in'], [.9, { all: [0, .13, -.12, -1.48, 0, 0], hip: [0, -.1, .02] }, 'out'], [1.05, { all: [0, .1, -.12, -1.53, 0, 0], hip: [0, -.015, 0], fl: [.13, .02, .03, .4, .35], fr: [-.1, 0, 0, .5, .45] }]] },
  fall: { hold: 1, keys: [[0], [.25, { body: [.3, .2, 0], head: [.3, 0, 0], hip: [0, -.2, .02], two: [0, 0], r: [-.2, .02, .2], l: [.08, .1, .18] }], [.55, { all: [0, 0, .1, .1, 0, 0], hip: [0, -.42, .06], body: [.35, .1, 0], head: [.4, 0, 0], turn: [0], fl: [.1, 0, -.12, 1.1, .1], fr: [-.1, 0, -.16, 1.2, .1], r: [-.2, .0, .22], l: [.14, .04, .2], wr: [-.2, -.2, 1] }], [.92, { all: [0, .13, .0, 1.46, 0, 0], hip: [0, -.1, .06], body: [-.06, .1, 0], head: [-.05, .7, 0], r: [-.26, .56, .02], l: [.3, .3, .02], er: [-1, .2, -.2], el: [1, -.2, -.2], wr: [-.3, 1, .1], fl: [.12, 0, 0, 1.3, .1], fr: [-.12, 0, -.05, 1.3, .1] }, 'in'], [1.05, { all: [0, .11, 0, 1.55, 0, 0], hip: [0, -.01, .0], fl: [.12, 0, 0, 1.4, .1], fr: [-.12, 0, 0, 1.4, .1] }, 'out']] },
  rise: { keys: [[0, { all: [0, .1, -.12, -1.53, 0, 0], hip: [0, -.06, 0], turn: [0], body: [.05, .1, 0], head: [.12, .3, 0], r: [-.42, .16, 0], l: [.36, .1, .02], two: [0, 0], wr: [-.6, 1, -.1], fl: [.14, .02, .1, .3, .3], fr: [-.12, 0, .02, .4, .4] }], [.5, { all: [0, 0, -.1, -.3, 0, 0], hip: [0, -.68, -.1], body: [.35, 0, 0], head: [.1, 0, 0], r: [-.26, -.04, -.1], l: [.24, .1, .2], fl: [.13, 0, .34, 0, .2], fr: [-.13, 0, .3, 0, .2] }], [.85, { all: [0, 0, 0, 0, 0, 0], hip: [0, -.36, 0], body: [.6, 0, 0], head: [-.2, 0, 0], r: [-.14, .02, .3], l: [.12, .0, .3], fl: [.1, 0, .12, 0, .2], fr: [-.1, 0, -.12, .5, .2] }], [1.3]] },
  yield: { loop: 1, keys: [[0, { all: [0, 0, 0, 0, 0, 0], hip: [0, -.4, .02], turn: [0], body: [.16, 0, 0], head: [.24, 0, 0], r: [-.24, .58, .12], l: [.24, .58, .12], er: [-1, -.3, 0], el: [1, -.3, 0], wr: [-1, .1, .1], roll: [0, 0], two: [0, 0], fl: [.09, 0, -.27, 1.35, .05], fr: [-.09, 0, -.27, 1.35, .05] }], [1.2, { body: [.2, 0, 0] }], [2.4, { body: [.16, 0, 0] }]] },
  // small things
  drink: { hit: .7, keys: [[0], [.35, { l: [.12, .2, .22], el: [1, -.8, 0] }], [.6, { l: [.05, .54, .19], el: [1, -.2, .3], head: [-.3, .2, 0], body: [-.06, -.3, 0] }], [1, { head: [-.4, .2, 0] }], [1.4]] },
  give: { hit: .5, keys: [[0], [.24, { l: [.14, .0, .06] }], [.52, { ...lunge, hip: [0, -.05, .08], body: [.16, -.3, 0], head: [0, .25, 0], l: [.12, .26, .47], el: [1, -.8, 0] }], [.8, {}], [1.15]] },
  cheer: { loop: 1, keys: [[0, { shut: [-1], turn: [0], hip: [0, -.06, 0], body: [.05, 0, 0], head: [-.1, 0, 0], fl: [.09, 0, .03, 0, .2], fr: [-.09, 0, -.03, 0, .2], r: [-.22, .44, .18], er: [-1, -.4, .1], wr: [0, 1, .1], l: [.2, .1, .16], two: [0, 0] }], [.18, { hip: [0, .1, 0], fl: [.08, .1, .02, .5, .2], fr: [-.08, .1, -.02, .5, .2], r: [-.18, .84, .1], er: [-1, 0, .2], body: [-.1, 0, 0], cape: [.1] }, 'out'], [.36, { hip: [0, -.07, 0], fl: [.09, 0, .03, 0, .2], fr: [-.09, 0, -.03, 0, .2], r: [-.2, .7, .14], body: [.04, 0, 0], cape: [.35] }, 'in'], [.62, { hip: [0, -.01, 0], r: [-.18, .84, .1], cape: [.05], body: [-.06, 0, 0] }], [.95, { hip: [0, -.06, 0], r: [-.22, .44, .18], er: [-1, -.4, .1], body: [.05, 0, 0] }]] },
};

const filled = new Map();
/** A move with every line complete, for someone who stands like this. */
function lines(name, held) { const id = name + '|' + held; if (filled.has(id)) return filled.get(id); const at = copy(REST); put(at, STANCE[held] ?? {}); const K = []; let now = copy(at); for (const [t, q, how] of MOVES[name].keys) { now = q ? put(copy(now), q) : copy(at); K.push([t, now, EASE[how ?? 'ease']]); } const L = { K, end: K.at(-1)[0] }; filled.set(id, L); return L; }
export const stance = (held) => put(copy(REST), STANCE[held] ?? {});
export const lasts = (name) => MOVES[name].keys.at(-1)[0];
/** The pose of a move, t seconds in. */
export function moment(out, name, t, held = 'none') { const { K, end } = lines(name, held); if (MOVES[name].loop) t %= end; t = min(t, end); let i = 1; while (i < K.length - 1 && K[i][0] < t) i++; const [t0, a] = K[i - 1], [t1, b, e] = K[i], u = max(0, min(1, (t - t0) / max(1e-6, t1 - t0))); mix(out, a, b, e(u));
  // a foot that goes somewhere else is lifted on the way
  for (const f of ['fr', 'fl']) { const d = hypot(b[f][0] - a[f][0], b[f][2] - a[f][2]); if (d > .06 && a[f][1] < .05 && b[f][1] < .05) out[f][1] += min(.07, d * .3) * sin(PI * e(u)); } return out; }

/** What someone does with what they hold: attack picks one of these, in turn. */
export const ATTACKS = { none: ['punch', 'kick', 'jab', 'uppercut'], carry: ['punch', 'kick'], fist: ['punch', 'kick', 'jab', 'uppercut'], one: ['slash', 'chop', 'thrust', 'rising', 'whirl'], dual: ['flurry', 'whirl', 'rising'], great: ['sweep', 'smash'], spear: ['stab', 'spin'], staff: ['bonk'], gun: ['shoot'], aim: ['fire'], bow: ['loose'], cast: ['bolt'], book: ['bolt'] };

/** What carries on when the rest stops: [how tight, how soon it settles]. A blow swings past its end and comes back, a cape swings longest. */
const LOOSE = { body: [30, .62], sh: [26, .6], head: [23, .55], r: [44, .72], l: [40, .7], wr: [46, .66], wl: [40, .66], coat: [15, .4], cape: [12, .36], tail: [10, .36], wing: [18, .5] };

/** Closes the eyes for a moment every few seconds, sometimes twice. shut: how far they are closed anyway. */
export function blink(who, shut = 0) { const t = who.t - (who.blinkAt ??= who.t + 1 + Math.random() * 3); if (t > .17) who.blinkAt = who.t + (Math.random() < .18 ? .1 : 1.6 + Math.random() * 4.2); return Math.abs(shut) > .6 || t < 0 ? shut : t < .05 ? max(shut, t / .05) : t < .1 ? 1 : max(shut, 1 - (t - .1) / .07); }

/** Drives one figure: how fast it goes, how it stands, and the move it is in the middle of. */
export class Mover {
  constructor(held = 'none', { small = 1, idle, pose, legless = false, planted = legless, shield = false, sheathed = false } = {}) { this.held = held; this.idle = idle && typeof idle === 'object' ? idle : null; this.pose = pose && MOVES[pose] ? pose : null; this.planted = planted; this.shield = shield; this.small = small; this.legless = legless; this.sheathed = sheathed; this.ready = false; this.t = Math.random() * 9; this.stride = 0; this.go = 0; this.run = 0; this.now = copy(REST); this.aim = copy(REST); this.pace = null; this.was = copy(REST); this.next = copy(REST); this.tmp = copy(REST); this.fade = 1; this.over = .12; this.move = null; this.rest = null; this.lag = 0; this.how = null; }
  /** Starts a move. after: a move to stay in when it is over. hit: called when the blow lands. */
  play(name, { speed = 1, after, hit, done, over = .1 } = {}) { if (!MOVES[name]) return 0; mix(this.was, this.now, this.now, 0); this.fade = 0; this.over = over; this.move = { name, t: 0, speed, hit, done, hits: [...(MOVES[name].hits ?? [MOVES[name].hit ?? 1e9])] }; if (after !== undefined) this.rest = after; return lasts(name) / speed; }
  /** Stays in a looping move (stunned, afraid, guard...), or none. */
  keep(name) { if (this.rest === name) return; this.rest = name; if (!this.move) { mix(this.was, this.now, this.now, 0); this.fade = 0; this.over = .25; } }
  /** Stands about in the pose of a made person: hands that hold something keep it, and legs that are no legs stay put. */
  standing(P, held) { moment(P, this.pose, this.t, 'none');
    // nobody moves all at once: the eyes lead, the hands come after the shoulders and what hangs comes last
    if (!MOVES[this.pose].stiff) { const { end } = lines(this.pose, 'none'), t = this.t + end, Q = this.tmp; const late = (by, ...ks) => { moment(Q, this.pose, t - by, 'none'); for (const k of ks) for (let i = 0; i < P[k].length; i++) P[k][i] = Q[k][i]; }; late(-.1, 'head'); late(.05, 'sh'); late(.08, 'r', 'l', 'wr', 'roll'); late(.12, 'er', 'el'); late(.2, 'cape', 'tail', 'coat', 'wing'); }
    const own = STANCE[held] ?? {}, keep = (...ks) => { for (const k of ks) P[k] = [...(own[k] ?? REST[k])]; }, H = this.held, right = MOVES[this.pose].right;
    if (!['none', 'fist', 'cast'].includes(H) && !right) { if (MOVES[this.pose].low && !own.wr) { P.wr = [-.3, .3, 1]; P.roll = [0, 0]; } else keep('r', 'er', 'wr', 'roll'); } if (this.shield || ['dual', 'bow', 'book', 'carry'].includes(H)) keep('l', 'el', 'wl'); if (this.planted) keep('all', 'hip', 'turn', 'fl', 'fr');
    const stiff = MOVES[this.pose].stiff; if (!stiff) alive(P, this.t, this.planted); }
  /** speed: how fast the figure goes over the ground, in its own heights of 1.7 a second */
  update(dt, speed = 0) { this.t += dt; const P = this.next, kind = this.legless ? 'walk' : this.how ?? (speed > 2.1 ? 'run' : 'walk'); this.go += ((speed > .05 ? 1 : 0) - this.go) * min(1, dt * 11); this.run += ((kind === 'run' ? 1 : 0) - this.run) * min(1, dt * 7); if (speed > .05) { const c = kind === 'run' || kind === 'walk' ? CYCLE.walk + (CYCLE.run - CYCLE.walk) * this.run : CYCLE[kind]; this.stride += speed * dt / (c * (this.legless ? .8 : this.small)); }
    const held = this.ready || this.held === 'carry' || this.held === 'book' || EMPTY.has(this.held) ? this.held : this.held === 'staff' || this.held === 'spear' ? 'staff' : 'none', M = this.move;
    if (M) { const before = M.t; M.t += dt * M.speed; while (M.hits.length && M.t >= M.hits[0] && before <= M.hits[0]) { M.hits.shift(); M.hit?.(); } moment(P, M.name, M.t, this.held); if (M.t >= lasts(M.name) && !MOVES[M.name].loop) { if (!MOVES[M.name].hold || this.rest) { this.move = null; } M.done?.(); M.done = null; } }
    else if (this.rest && MOVES[this.rest]) moment(P, this.rest, MOVES[this.rest].loop ? this.t : 99, this.held);
    else if (this.pose && !this.ready) this.standing(P, held);
    else { put(mix(P, REST, REST, 0), held === 'none' && this.idle ? this.idle : STANCE[held] ?? {}); breath(P, this.t); }
    if (this.go > .01 && !M && !(this.rest && this.rest !== 'guard')) { const G = this.tmp, g = (k) => gait(put(mix(k === 'run' && this.run < .99 ? copy(REST) : G, REST, REST, 0), {}), k, this.stride, this.sheathed && !this.ready ? 'none' : this.held, this.small); let W; if (kind === 'walk' || kind === 'run') { W = this.run > .99 ? g('run') : g('walk'); if (this.run > .01 && this.run < .99) mix(W, W, g('run'), this.run); } else W = g(kind); if (EMPTY.has(this.held)) for (const k of ['r', 'er', 'l', 'el', 'head', 'body']) W[k] = [...(STANCE[this.held][k] ?? REST[k])]; /* the dead walk with their arms out */ mix(P, P, W, ease(min(1, this.go))); }
    this.fade = min(1, this.fade + dt / this.over); if (this.fade < 1) mix(this.aim, this.was, P, ease(this.fade)); else mix(this.aim, P, P, 0); const N = this.swing(dt); if (!(this.pose && MOVES[this.pose].stiff)) N.shut[0] = blink(this, N.shut[0]); return N; }
  /** Follows the pose with some give, instead of being in it at once. */
  swing(dt) { const N = this.now, A = this.aim, set = !this.pace || dt <= 0 || dt > .3 || (this.pose && MOVES[this.pose].stiff && !this.move); this.pace ??= Object.fromEntries(Object.keys(LOOSE).map((k) => [k, REST[k].map(() => 0)]));
    const n = Math.ceil(dt / .012), h = dt / n; for (const k of KEYS) { const a = A[k], o = N[k], L = LOOSE[k]; if (set || !L) { for (let i = 0; i < o.length; i++) o[i] = a[i]; if (L) this.pace[k].fill(0); continue; } const v = this.pace[k], [w, z] = L; for (let i = 0; i < o.length; i++) for (let j = 0; j < n; j++) { v[i] += ((a[i] - o[i]) * w * w - 2 * z * w * v[i]) * h; o[i] += v[i] * h; } } return N; }
}
/** One picture out of a move (t in seconds), a gait (t: how far round) or a stance. */
export const poseAt = ({ held, small }, name, t) => (MOVES[name] ? moment(stance('none'), name, t, held) : CYCLE[name] ? gait(stance('none'), name, t, held, small) : breath(stance(name), t));
