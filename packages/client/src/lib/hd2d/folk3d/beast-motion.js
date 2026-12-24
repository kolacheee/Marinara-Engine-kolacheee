// @ts-nocheck
// How beasts and monsters move. A rig is a set of joints placed inside the finished shape; a pose says where the body and the
// feet are and how the neck, jaws, tail and wings are turned; the joints follow from that, so feet stay on the ground.
//
// Lengths in a pose are measured in the creature's own height (rig.h), so one move fits a rat and a dragon.
// Turns are [nod, turn, tilt] in radians: a positive nod looks down, a positive turn looks to the creature's left.
import * as THREE from 'three';
import { blink } from './motion.js';

const { sin, cos, min, max, abs, hypot, PI } = Math, TAU = PI * 2;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const soft = (t) => t * t * (3 - 2 * t);
const EASE = { ease: soft, line: (t) => t, in: (t) => t * t * t, out: (t) => 1 - (1 - t) ** 3, snap: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4) };

/** Joints a creature may have. The shader treats bones 1 and 11 as a person's head and hair, so nobody else may use them. */
export const JOINTS = 48;

// ---------------------------------------------------------------- rigs
/** joints: { name: { at: [x, y, z], up: parent, to: where its bone ends, r: how thick it is there } }, parents first */
export function makeRig(kind, h, joints, more = {}) {
  const rig = { kind, h, names: [], id: {}, J: {}, ...more };
  let n = 0;
  for (const name in joints) {
    if (n === 1 || n === 11) n++;
    const q = joints[name];
    rig.id[name] = n++;
    rig.names.push(name);
    rig.J[name] = { at: V(...q.at), up: q.up ?? null, to: V(...(q.to ?? q.at)), r: q.r ?? 0.1 * h };
  }
  if (n > JOINTS) throw new Error(`${kind}: too many joints`);
  return rig;
}

const T0 = V(), T1 = V();
function toBone(p, q) {
  T0.copy(q.to).sub(q.at);
  const l = T0.lengthSq(), t = l < 1e-9 ? 0 : clamp(T1.copy(p).sub(q.at).dot(T0) / l);
  return T1.copy(q.at).addScaledVector(T0, t).distanceTo(p);
}
/** Which three joints of this group carry a point, and how much: the nearer a bone (for its thickness), the more. */
export function carriedBy(rig, group, p, sharp = 5) {
  const best = [];
  for (const name of group) {
    const q = rig.J[name], w = 1 / (toBone(p, q) / q.r + 0.03) ** sharp;
    best.push([rig.id[name], w]);
  }
  best.sort((a, b) => b[1] - a[1]);
  best.length = min(3, best.length);
  while (best.length < 3) best.push([0, 0]);
  const all = best.reduce((n, b) => n + b[1], 0);
  return best.map(([i, w]) => [i, w / all]);
}

// ---------------------------------------------------------------- poses
const REST = {
  all: [0, 0, 0, 0, 0, 0], // the whole creature: moved, then turned
  lie: [0], // lying on its side
  hip: [0, 0, 0], hips: [0, 0, 0], // the hindquarters: moved, turned
  chest: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0], jaw: [0],
  tail: [0, 0, 0], // down, sideways, curled
  // feet: moved, how far the toes point down, and how much they hang from the body instead of standing (0..1)
  fl: [0, 0, 0, 0, 0], fr: [0, 0, 0, 0, 0], bl: [0, 0, 0, 0, 0], br: [0, 0, 0, 0, 0],
  wing: [0, 0], // raised, spread (-1 folded .. 1 wide)
  swell: [0], // breath held in the chest
  squash: [0], // soft bodies: pressed flat (+) or drawn tall (-)
  reach: [0, 0, 0], // snakes: how far the front rises, strikes forward, and leans sideways
  wave: [0, 0], // tails, snakes and swimmers: how far along, how strongly
  line: [0], // snakes: coiled up (0) or stretched out along the ground (1)
  many: new Array(24).fill(0), // eight legs: each foot moved outwards, up, forward
};
const KEYS = Object.keys(REST);
export const rest = () => { const o = {}; for (const k of KEYS) o[k] = [...REST[k]]; return o; };
const put = (p, q) => { for (const k in q) for (let i = 0; i < q[k].length; i++) if (q[k][i] !== null) p[k][i] = q[k][i]; return p; };
const mix = (out, a, b, t) => { for (const k of KEYS) for (let i = 0; i < out[k].length; i++) out[k][i] = a[k][i] + (b[k][i] - a[k][i]) * t; return out; };
const FEET = ['fl', 'fr', 'bl', 'br'];

// ---------------------------------------------------------------- from a pose to the joints
const E = new THREE.Euler(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), M = new THREE.Matrix4(), ONE = V(1, 1, 1);
const turn = (r, k = 1) => new THREE.Quaternion().setFromEuler(E.set(r[0] * k, r[1] * k, r[2] * k, 'YXZ'));
const between = new THREE.Quaternion();
/** Where every joint is: { name: { p: place, q: turn, s: size } } in the creature's own space. */
class Stand {
  constructor(rig) { this.rig = rig; this.W = {}; for (const n of rig.names) this.W[n] = { p: V(), q: new THREE.Quaternion(), s: V(1, 1, 1) }; }
  /** puts a joint where its parent carries it, turned by q */
  set(name, q, by) { const { J } = this.rig, j = J[name], w = this.W[name], u = this.W[by ?? j.up], a = J[by ?? j.up].at; w.p.copy(j.at).sub(a).multiply(u.s).applyQuaternion(u.q).add(u.p); w.q.copy(u.q); if (q) w.q.multiply(q); w.s.copy(u.s); return w; }
  /** where a point of the resting shape is now, when this joint carries it */
  carried(name, p) { const w = this.W[name]; return p.clone().sub(this.rig.J[name].at).multiply(w.s).applyQuaternion(w.q).add(w.p); }
  /** lays a bone (which rests from a to b) from `from` towards `to` */
  aim(name, from, to, twist) { const j = this.rig.J[name], w = this.W[name], was = T0.copy(j.to).sub(j.at).normalize(), now = T1.copy(to).sub(from).normalize(); if (twist) was.applyQuaternion(twist); w.p.copy(from); w.q.copy(between.setFromUnitVectors(was, now)); if (twist) w.q.multiply(twist); w.s.set(1, 1, 1); return w; }
  /** twelve numbers a joint, as the shader reads them */
  write(to, o, all) { const { rig } = this; for (const n of rig.names) { const w = this.W[n], i = o + rig.id[n] * 12, e = M.compose(w.p, w.q, w.s).elements, a = rig.J[n].at; e[12] -= e[0] * a.x + e[4] * a.y + e[8] * a.z; e[13] -= e[1] * a.x + e[5] * a.y + e[9] * a.z; e[14] -= e[2] * a.x + e[6] * a.y + e[10] * a.z; if (all) M.premultiply(all); to[i] = e[0]; to[i + 1] = e[4]; to[i + 2] = e[8]; to[i + 3] = e[12]; to[i + 4] = e[1]; to[i + 5] = e[5]; to[i + 6] = e[9]; to[i + 7] = e[13]; to[i + 8] = e[2]; to[i + 9] = e[6]; to[i + 10] = e[10]; to[i + 11] = e[14]; } }
}

/** A leg of three bones: the paw goes where it is told, the lowest bone leans with it, the upper two bend to reach. */
function leg(S, L, F, pitch, body, hang) {
  const { rig, W } = S, [A, B, C, D] = L.bones, J = rig.J, foot = T0.copy(F).clone();
  const start = S.carried(L.on, J[A].at), roll = Q.copy(W[L.on].q).slerp(Q2.identity(), 1 - hang).clone();
  // the lowest bone: as it rests, tipped by the toes
  const low = turn([pitch * 0.75, 0, 0]).premultiply(roll), ankle = J[C].at.clone().sub(J[D].at).applyQuaternion(low).add(foot);
  const a = J[A].at.distanceTo(J[B].at), b = J[B].at.distanceTo(J[C].at), d = ankle.clone().sub(start), far = d.length(), reach = min(far, (a + b) * 0.995);
  if (far > reach) { ankle.copy(start).addScaledVector(d, reach / far); if (L.stiff !== 1) foot.add(ankle.clone().sub(start).sub(d)); }
  d.normalize();
  const c = clamp((a * a + reach * reach - b * b) / (2 * a * reach), -1, 1), pole = V(L.out * 0.12, 0, L.bend).applyQuaternion(W[L.on].q); pole.addScaledVector(d, -pole.dot(d)).normalize();
  const knee = start.clone().addScaledVector(d, a * c).addScaledVector(pole, a * Math.sqrt(max(0, 1 - c * c)));
  S.aim(A, start, knee, W[L.on].q); S.aim(B, knee, ankle, W[A].q); S.aim(C, ankle, foot, low);
  W[D].p.copy(foot); W[D].q.copy(turn([pitch, 0, 0])).premultiply(roll); W[D].s.set(1, 1, 1);
}

const STAND = {
  /** four legs, or two legs and wings: whatever joints the rig has */
  legs(S, p) {
    const { rig, W } = S, { J, h } = rig, bob = V(p.hip[0] * h, p.hip[1] * h, p.hip[2] * h);
    W.hips.p.copy(J.hips.at).add(bob); W.hips.q.copy(turn(p.hips)); W.hips.s.set(1, 1, 1);
    const chest = S.set('chest', turn(p.chest)); chest.s.setScalar(1 + 0.07 * p.swell[0]);
    spine(S, p);
    for (const L of rig.legs) {
      const f = p[L.foot], hang = f[4], at = L.home.clone(), on = J[L.bones[3]].at;
      at.x += f[0] * h * L.out; at.y += f[1] * h; at.z += f[2] * h;
      if (hang > 0) at.lerp(S.carried(L.on, V(L.home.x + f[0] * h * L.out, L.home.y + f[1] * h, L.home.z + f[2] * h)), hang);
      // the toes stay down while the heel lifts
      if (f[3] > 0 && !hang) at.y += L.paw * sin(f[3]) * 0.8;
      void on; leg(S, L, at, f[3], bob, hang);
    }
  },
  /** a body slung between eight legs of two bones each */
  many(S, p) {
    const { rig, W } = S, { J, h } = rig;
    W.hips.p.copy(J.hips.at).add(T0.set(p.hip[0] * h, p.hip[1] * h, p.hip[2] * h)); W.hips.q.copy(turn(p.hips)); W.hips.s.set(1, 1, 1);
    const b = S.set('belly', turn([rig.air ? -p.tail[2] * 2.8 : J.tail2 ? -p.tail[0] * 0.95 : -p.tail[0], p.tail[1], 0])); if (J.tail2) S.set('tail2', turn([p.tail[2] * 0.3, 0, 0])); b.s.setScalar(1 + 0.08 * p.swell[0]); S.set('jaw', turn([-p.jaw[0] * 0.7, 0, 0]));
    rig.legs.forEach((L, i) => {
      const [A, B] = L.bones, start = S.carried('hips', J[A].at), f = p.many, out = V(L.home.x, 0, L.home.z - J.hips.at.z).normalize(), at = L.home.clone().addScaledVector(out, f[i * 3] * h); at.y += f[i * 3 + 1] * h; at.z += f[i * 3 + 2] * h;
      const a = J[A].at.distanceTo(J[B].at), c = J[B].at.distanceTo(J[B].to), d = at.clone().sub(start), far = min(d.length(), (a + c) * 0.995); d.normalize();
      const k = clamp((a * a + far * far - c * c) / (2 * a * far), -1, 1), pole = V(0, 1, 0).applyQuaternion(W.hips.q); pole.addScaledVector(d, -pole.dot(d)).normalize();
      const knee = start.clone().addScaledVector(d, a * k).addScaledVector(pole, a * Math.sqrt(max(0, 1 - k * k)));
      S.aim(A, start, knee, W.hips.q); S.aim(B, knee, start.clone().addScaledVector(d, far), W[A].q);
    });
  },
  /** a body laid along a curve */
  coil(S, p) {
    const { rig, W } = S, { J, spine: L } = rig, n = L.length - 1; rig.rested ??= frames(L.map((k) => J[k].at)); rig.long ??= L.reduce((sum, k, i) => sum + (i ? J[k].at.distanceTo(J[L[i - 1]].at) : 0), 0);
    const go = p.line[0], rise = p.reach[0], strike = p.reach[1], lean = p.reach[2], long = rig.long, pts = [], thick = rig.girth;
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = J[L[i]].at.clone(), k = clamp((t - 0.55) / 0.45);
      // the front of the body rises, leans and strikes from where it leaves the ground
      if (k > 0) { const e = soft(k); a.y += rise * e * long * 0.24; a.z += strike * e * long * 0.3 + p.wave[1] * 0; a.x += lean * e * long * 0.2; if (strike > 0) { const root = J[L[Math.floor(n * 0.55)]].at, s = min(1, strike * 0.75); a.x += (root.x * (1 - k) - a.x) * s * 0.6 * k; a.y += sin(k * PI) * -0.05 * s; } a.x += sin(p.wave[0] * TAU + k * 3) * p.wave[1] * 0.16 * k; }
      if (go > 0) { const up = clamp((t - 0.78) / 0.22), z = (t - 0.62) * long * 0.86, sway = sin(t * TAU * 1.7 + p.wave[0] * TAU) * long * 0.075 * (1 - up * 0.75) * min(1, t * 5 + 0.3), b = T0.set(sway, thick + (rise * 0.18 + 0.2) * long * soft(up) * (1 - max(0, strike) * 0.4), z - up * long * 0.02 + strike * up * long * 0.12); a.lerp(b, go); }
      a.y = max(thick * (t < 0.5 ? min(1, t * 6 + 0.1) : 1), a.y); pts.push(a);
    }
    const now = frames(pts); for (let i = 0; i <= n; i++) { const w = W[L[i]]; w.p.copy(pts[i]); w.q.copy(now[i]).multiply(Q.copy(rig.rested[i]).invert()); w.s.setScalar(1 + (p.swell[0] ? 0.22 * p.swell[0] * Math.exp(-(((i / n - 0.72) / 0.1) ** 2)) : 0)); }
    // the head keeps looking ahead, whatever the neck does
    const h = S.set('head', null); h.q.copy(turn([p.neck[0] + p.head[0], p.neck[1] + p.head[1], p.head[2]])); h.s.set(1, 1, 1); h.p.y = max(thick * 0.7, h.p.y); jaws(S, p);
  },
  /** a soft heap: pressed, stretched, leaning */
  blob(S, p) { const { W } = S, s = p.squash[0], h = S.rig.h, sy = 1 - 0.55 * s, sx = s > 0 ? 1 + 0.42 * s : 1 + 0.3 * s; W.hips.p.set(p.hip[0] * h, max(-0.02, p.hip[1] * h), p.hip[2] * h); W.hips.q.copy(turn([0, p.hips[1], 0])); W.hips.s.set(sx, sy, sx); S.set('chest', turn([p.chest[0] + p.neck[0] * 0.5, p.neck[1] * 0.5, p.chest[2]])).s.multiplyScalar(1 + p.swell[0] * 0.12); S.set('head', turn([p.neck[0], p.neck[1] * 0.5 + p.head[1], p.head[2] + p.chest[2]])); },
};
/** a turn for every point of a curve: z runs along it, and it never twists; it starts with its underside down */
function frames(pts) { const out = [], f = V(0, -1, 0), T = V(), X = V(); for (let i = 0; i < pts.length; i++) { T.copy(pts[min(pts.length - 1, i + 1)]).sub(pts[max(0, i - 1)]).normalize(); f.addScaledVector(T, -f.dot(T)); if (f.lengthSq() < 1e-6) f.set(1, 0, 0).addScaledVector(T, -T.x); f.normalize(); X.crossVectors(f, T); out.push(new THREE.Quaternion().setFromRotationMatrix(M.makeBasis(X, f, T))); } return out; }
function jaws(S, p) { const { rig } = S; S.set('jaw', turn([p.jaw[0] * rig.gape, 0, 0])); const g = S.set('gullet', turn([p.jaw[0] * rig.gape * 0.5, 0, 0])), k = clamp(p.jaw[0] * 5); g.p.add(V(0, 0, -(rig.deep ?? 0.04) * k).applyQuaternion(g.q)); g.s.set(1 - 0.35 * k, 1, 1); }
/** A bird's wing laid along its flank: how the arm turns and how the hand turns on it, so that the feathers lie flat and point to the tail. */
function shutWing(rig, s, a, b) {
  const had = (rig.shut ??= {}); if (had[a]) return had[a];
  const v = (x, y, z) => new THREE.Vector3(x, y, z), J = rig.J, S = v(0, 0, 0).copy(J[a].at), W = v(0, 0, 0).copy(J[b].at), F = v(0, 0, 0).copy(J[b].to), back = v(0.1 * s, -0.62, -0.78);
  const frame = (along, down) => { const x = along.clone().normalize(), z = down.clone().addScaledVector(x, -down.dot(x)).normalize(), y = v(0, 0, 0).crossVectors(z, x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
  const arm = W.clone().sub(S), hand = F.clone().sub(W), to = (from, x, z) => frame(x, z).multiply(from.invert());
  const q = to(frame(arm, back), v(0.1 * s, -0.5, -0.86), v(0, -1, 0)), r = to(frame(hand, back), v(-0.1 * s, -0.3, -0.95), v(0, -1, 0));
  return (had[a] = [q, q.clone().invert().multiply(r)]);
}

/** neck, head, jaws, tail and wings, which nearly everything has */
function spine(S, p) {
  const { rig, W } = S, { J, h } = rig;
  if (J.neck) S.set('neck', turn(p.neck, J.neck2 ? 0.5 : 1)); if (J.neck2) S.set('neck2', turn(p.neck, 0.5));
  if (J.head) S.set('head', turn(p.head));
  if (J.jaw) jaws(S, p);
  const n = rig.tail?.length ?? 0;
  // a tail that lies out behind along the ground has nowhere to go down to; one that swims only beats a little
  const from = n && rig.J[rig.tail[0]].at, to = n && rig.J[rig.tail[n - 1]].at, low = n && Math.abs(to.z - from.z) > from.y * 0.75, drop = rig.air ? p.tail[0] * 0.4 : low ? Math.max(-0.3, Math.min(0.06, p.tail[0] * 0.6)) : n > 3 && to.y > from.y + Math.abs(to.z - from.z) ? p.tail[0] * 0.25 : p.tail[0]; // and one that stands up stays up
  for (let i = 0; i < n; i++) { const w = i === 0 ? 1 : 0.62, late = p.wave[1] * sin(p.wave[0] * TAU - i * 0.9) * (0.3 + i * 0.12); S.set(rig.tail[i], turn([-drop * w + (i ? p.tail[2] * 0.45 : 0) + (rig.air?.up ? late * 0.8 : 0), p.tail[1] * w + (rig.air?.up ? 0 : late), 0])); }
  if (J.wingL) for (const [s, a, b] of [[1, 'wingL', 'tipL'], [-1, 'wingR', 'tipR']]) { const up = p.wing[0], wide = p.wing[1]; const fold = max(0, -wide), open = max(0, wide); const q = turn([0, s * (fold * (rig.twoLegs ? 0 : 0.95) - open * 0.25), s * (up - fold * (rig.twoLegs ? 0 : 0.1))]), r = turn([0, s * (fold * (rig.twoLegs ? 0 : 0.55) - open * 0.2), s * (up * 0.55 - fold * (rig.twoLegs ? 0 : 0.2))]); if (rig.twoLegs && fold) { const [A, B] = shutWing(rig, s, a, b); q.slerp(A, min(1, fold)); r.slerp(B, min(1, fold)); } S.set(a, q); if (J[b]) S.set(b, r); }
  void W; void h;
}

/** Stands a creature in a pose and writes its joints. */
export function standBeast(S, p, to, o) {
  const { rig } = S, { h } = rig, lie = p.lie[0];
  STAND[rig.kind](S, p);
  const a = p.all, still = !lie && !a[0] && !a[1] && !a[2] && !a[3] && !a[4] && !a[5];
  if (still) { S.write(to, o); return; }
  // lying down turns about the middle of the body, so the flank comes to rest on the ground
  const q = turn([a[3], a[4], a[5]]), side = rig.lies ?? 1; Q2.setFromAxisAngle(T0.set(0, 0, 1), side * lie * 1.5); q.multiply(Q2);
  const at = V(a[0] * h, a[1] * h, a[2] * h); if (lie) { const c = V(0, rig.middle, 0), was = c.clone().applyQuaternion(Q2.normalize()); at.x += -was.x * 0.75; at.y += (c.y + (rig.girth - c.y) * lie) - was.y; }
  S.write(to, o, new THREE.Matrix4().compose(at, q, ONE));
}

// ---------------------------------------------------------------- walking and running
/** how far a foot is through its step, t = 0 when it lands in front: [height, along (1 front .. -1 back), toes] */
function step(t, down, high) {
  t -= Math.floor(t);
  if (t < down) { const u = t / down; return [0, 1 - 2 * u, u > 0.7 ? 0.7 * soft((u - 0.7) / 0.3) : 0]; }
  const v = (t - down) / (1 - down);
  return [high * sin(PI * v ** 0.8) ** 1.1, -1 + 2 * soft(v), v < 0.55 ? 0.7 + 0.5 * sin(PI * v) : 0.9 * (1 - v) * 1.2 - 0.12];
}
const GAITS = {
  /** which foot when, how far each reaches (in heights), how long it stays down, how high it lifts */
  walk: { at: { bl: 0, fl: 0.25, br: 0.5, fr: 0.75 }, reach: 0.24, down: 0.66, high: 0.11 },
  trot: { at: { bl: 0, fr: 0.03, br: 0.5, fl: 0.53 }, reach: 0.3, down: 0.5, high: 0.17 },
  run: { at: { bl: 0, br: 0.1, fl: 0.45, fr: 0.56 }, reach: 0.46, down: 0.36, high: 0.26 },
};
const CYCLES = { walk: 0.48 / 0.66, trot: 0.6 / 0.5, run: 0.92 / 0.36 };
export const cycleOf = (rig, kind) => (CYCLES[kind] ?? 1) * rig.h * (rig.pace ?? 1);
/** Frogs and hares: down on their haunches, off with both hind legs, stretched out in the air, and down on the forefeet. */
function hop(p, k, u) {
  const v = clamp((u - 0.32) / 0.68), up = sin(PI * v), off = v > 0 && v < 1, way = cos(PI * v), low = u < 0.32 ? sin((PI * u) / 0.32) : 0;
  p.hip = [0, -0.2 * low + 0.75 * k * up, -0.08 * low]; p.hips = [off ? -0.42 * way * k : 0.05 * low, 0, 0]; p.chest = [0.1 * low - 0.08 * up, 0, 0]; p.neck = [0.2 * way * up - 0.1 * low, 0, 0];
  if (off) { const h = min(1, up * 3); p.fl = [0, 0.08 * up, 0.22 - 0.2 * way, 0.5 * up, h]; p.fr = [0, 0.08 * up, 0.26 - 0.2 * way, 0.5 * up, h]; const back = [0, 0, -0.42 * clamp(1.4 * (1 - v)) * k + 0.12 * v, 1.1 * up * (1 - v), h]; p.bl = [...back]; p.br = [...back]; }
  p.tail = [-0.2 * up, 0, 0]; return p;
}
const GO = {
  legs(p, rig, kind, t) {
    if (rig.hops) return hop(p, kind === 'run' ? 1 : 0.6, t - Math.floor(t));
    const g = GAITS[kind], c = t * TAU, k = rig.pace ?? 1;
    for (const f of FEET) { const at = rig.twoLegs ? (f[1] === 'l' ? 0 : 0.5) : g.at[f], [y, z, toes] = step(t - at, rig.twoLegs ? min(0.6, g.down + 0.1) : g.down, g.high); p[f] = [kind === 'run' ? -0.01 : 0, y * (f[0] === 'f' ? 1.1 : 1) * (rig.lift ?? 1), z * g.reach * k, toes * ((rig.toes ?? 1) * (rig.lift ?? 1)), 0]; }
    if (rig.twoLegs) { p.hip = [0.03 * sin(c), -0.03 + 0.02 * cos(2 * c), 0]; p.hips = [kind === 'run' ? 0.25 : 0.08, 0.1 * cos(c), 0.06 * sin(c)]; p.neck = [kind === 'run' ? -0.2 : -0.06, 0, 0]; p.head = [0.12 * cos(2 * c), 0, 0]; p.tail = [-0.05, 0.12 * sin(c), 0]; p.wing = kind === 'run' ? [0.25 + 0.3 * sin(c * 2), 0.2] : [0, -1]; return p; }
    if (kind === 'walk') { p.hip = [0.012 * sin(c), -0.03 + 0.012 * cos(2 * c), 0]; p.hips = [0.02 * sin(2 * c), 0.05 * cos(c), 0.03 * sin(c)]; p.chest = [0.02 * cos(2 * c), -0.07 * cos(c), -0.04 * sin(c)]; p.neck = [0.09 + 0.05 * cos(2 * c + 0.6), 0.03 * cos(c), 0]; p.head = [-0.05 - 0.04 * cos(2 * c + 0.2), 0, 0]; p.tail = [0, 0.16 * sin(c), 0]; }
    if (kind === 'trot') { p.hip = [0, -0.04 + 0.03 * cos(2 * c + 0.7), 0]; p.hips = [0, 0.05 * cos(c), 0]; p.chest = [0.03 * cos(2 * c), -0.06 * cos(c), 0]; p.neck = [0.1 + 0.03 * cos(2 * c), 0, 0]; p.head = [-0.08, 0, 0]; p.tail = [-0.25, 0.1 * sin(c), 0]; }
    if (kind === 'run') { const b = cos(c - 0.6), s = rig.supple ?? 1; p.hip = [0, -0.06 + 0.07 * sin(c + 0.5), 0.03 * b]; p.hips = [0.13 * b * s + 0.03, 0, 0]; p.chest = [-0.26 * b * s - 0.02, 0, 0]; p.neck = [0.2 + 0.16 * b * s, 0, 0]; p.head = [-0.16 - 0.06 * b, 0, 0]; p.tail = [-0.5 + 0.18 * sin(c), 0.05 * sin(c), 0]; p.jaw = [0.12]; p.wing = [0, -0.6]; }
    return p;
  },
  many(p, rig, kind, t) { const run = kind === 'run', far = run ? 0.24 : 0.17, down = run ? 0.5 : 0.62; for (let i = 0; i < 8; i++) { const side = i > 3 ? 1 : 0, n = i % 4, [y, z] = step(t + ((n + side) % 2) * 0.5 + n * 0.06, down, run ? 0.2 : 0.14); p.many[i * 3 + 1] = y; p.many[i * 3 + 2] = z * far; } p.hip = [0, 0.012 * sin(t * TAU * 2), 0]; p.hips = [run ? 0.05 : 0, 0.03 * sin(t * TAU), 0.02 * sin(t * TAU)]; p.tail = [0.05 * sin(t * TAU * 2), 0.04 * sin(t * TAU + 1), 0]; return p; },
  coil(p, rig, kind, t) { p.line = [1]; p.wave = [t, 1]; p.head = [0.05, 0.12 * sin(t * TAU + 1), 0]; p.reach = [kind === 'run' ? -0.3 : 0, 0, 0]; return p; },
  blob(p, rig, kind, t) { if (rig.air) { p.chest = [kind === 'run' ? 0.35 : 0.18, 0, 0.05 * sin(t * TAU)]; p.neck = [-0.08, 0, 0]; return p; } if (rig.stiff) { p.hip = [0, 0.03 * abs(sin(t * TAU)), 0]; p.chest = [0.05, 0, 0.07 * sin(t * TAU)]; return p; } const u = t - Math.floor(t), run = kind === 'run', up = clamp((u - 0.3) / 0.5), air = sin(PI * up); p.hip = [0, air * (run ? 0.5 : 0.22), 0]; p.squash = [u < 0.3 ? 0.55 * sin((PI * u) / 0.3) : up < 1 ? -0.35 * air : 0.5 * sin(PI * (u - 0.8) / 0.2)]; p.neck = [run ? 0.2 * cos(PI * up) : 0.1 * cos(PI * up), 0, 0]; return p; },
};
/** Breathing, looking about, a tail that swings: over any pose that stands still. */
const IDLE = {
  legs(p, t, rig, k = 1) { const s = sin(t * 1.7), look = max(0, sin(t * 0.31)) * sin(t * 0.53); p.swell[0] += 0.25 * k * (0.5 + 0.5 * s); p.hip[1] += 0.004 * s * k; p.neck[0] += 0.025 * s * k; p.neck[1] += 0.22 * look * k; p.head[1] += 0.2 * look * k; p.head[2] += 0.05 * look * k; p.tail[1] += 0.2 * sin(t * 1.1) * k; p.wave = [t * 0.18, 0.12 * k]; if (rig.J.wingL) { p.wing[0] += 0.05 * s; if (rig.twoLegs) p.wing[1] = -1; } return p; },
  many(p, t, rig, k = 1) { const s = sin(t * 1.5); p.hip[1] += 0.014 * s * k; p.tail[0] += 0.05 * s * k; p.jaw[0] += max(0, sin(t * 2.3)) * 0.35 * k; for (const i of [0, 4]) { const u = max(0, sin(t * 0.9 + i)) ** 6; p.many[i * 3 + 1] += 0.12 * u * k; } return p; },
  coil(p, t, rig, k = 1) { p.wave = [t * 0.16, 0.55 * k]; p.reach[0] += 0.05 * sin(t * 1.2) * k; p.head[0] += 0.05 * sin(t * 1.2 + 1) * k; p.head[1] += 0.14 * sin(t * 0.7) * k; return p; },
  blob(p, t, rig, k = 1) { if (rig.stiff) { p.neck[1] += 0.35 * sin(t * 0.5) * k; p.chest[2] += 0.012 * sin(t * 1.3) * k; return p; } p.squash[0] += 0.13 * sin(t * 2.4) * k; p.chest[2] += 0.05 * sin(t * 1.3) * k; p.neck[1] += 0.2 * sin(t * 0.5) * k; return p; },
};

// ---------------------------------------------------------------- the moves
// [seconds, what changes, how it gets there], as in motion.js: a line of only a time comes back to the stance.
const crouch = { hip: [0, -0.12, -0.12], chest: [0.12, 0, 0], neck: [-0.16, 0, 0], head: [0.02, 0, 0] };
const flying = { fl: [0, 0.12, 0.3, 0.2, 1], fr: [0, 0.16, 0.36, 0.2, 1], bl: [0, 0.1, -0.28, 1.1, 1], br: [0, 0.06, -0.22, 1.1, 1] };
const landed = { fl: [0, 0, 0, 0, 0], fr: [0, 0, 0, 0, 0], bl: [0, 0, 0, 0, 0], br: [0, 0, 0, 0, 0] };
const curled = { fl: [0, 0.16, -0.06, 0.8, 0], fr: [0, 0.2, 0.08, 0.8, 0], bl: [0, 0.14, 0.06, 0.8, 0], br: [0, 0.2, -0.06, 0.8, 0] };
export const MOVES = {
  bite: { hit: 0.36, keys: [[0], [0.22, { hip: [0, -0.2, -0.2], hips: [-0.04, 0, 0], chest: [0.14, 0, 0], neck: [-0.5, 0.12, 0], head: [0.28, 0, 0.1], jaw: [0.35], tail: [0.2, 0.2, 0] }], [0.35, { all: [0, 0.02, 0.34, 0, 0, 0], hip: [0, -0.1, 0.2], hips: [0.06, 0, 0], chest: [-0.06, 0, 0], neck: [0.42, 0, 0], head: [-0.45, 0, 0], jaw: [1.1], fl: [0, 0, 0.26, 0, 0], fr: [0, 0.06, 0.4, 0, 0], bl: [0, 0, -0.34, 0.8, 0], br: [0, 0, -0.26, 0.8, 0], tail: [-0.6, 0, 0] }, 'in'], [0.4, { jaw: [0.04], head: [-0.16, 0, 0], fr: [0, 0, 0.36, 0, 0] }, 'in'], [0.51, { head: [-0.1, 0.4, 0.6], neck: [0.4, 0.25, 0], chest: [0, 0.1, 0.06] }], [0.63, { head: [-0.1, -0.4, -0.55], neck: [0.4, -0.25, 0], chest: [0, -0.1, -0.06] }], [0.76, { all: [0, 0, 0.16, 0, 0, 0], head: [0, 0, 0], neck: [0.1, 0, 0], ...landed }], [1.05]] },
  snap: { hit: 0.22, keys: [[0], [0.12, { hip: [0, -0.1, -0.1], neck: [-0.4, 0, 0], head: [0.15, 0.1, 0], jaw: [0.5] }], [0.21, { all: [0, 0, 0.16, 0, 0, 0], hip: [0, -0.06, 0.16], neck: [0.42, 0, 0], head: [-0.3, 0, 0], jaw: [1], fr: [0, 0, 0.2, 0, 0], tail: [-0.4, 0, 0] }, 'in'], [0.25, { jaw: [0], head: [-0.1, 0, 0.2] }], [0.38, {}], [0.62]] },
  claw: { hit: 0.36, keys: [[0], [0.24, { hip: [0, -0.06, -0.14], hips: [-0.36, 0.08, 0], chest: [-0.14, -0.36, 0.16], neck: [0.12, 0.34, 0], head: [0.1, 0, 0], fr: [0.2, 1, 0.24, -0.5, 0], fl: [0, 0, 0.06, 0.3, 0], jaw: [0.5], tail: [0.3, 0.3, 0] }], [0.37, { all: [0, 0, 0.2, 0, 0, 0], hip: [0, -0.12, 0.2], hips: [0.04, 0, 0], chest: [0.12, 0.46, -0.12], neck: [0.1, -0.36, 0], head: [-0.15, 0, 0], fr: [-0.3, 0.26, 0.62, 0.5, 0], bl: [0, 0, -0.2, 0.6, 0], jaw: [1], tail: [-0.4, -0.3, 0] }, 'in'], [0.48, { fr: [-0.4, 0, 0.36, 0.1, 0], chest: [0.16, 0.56, -0.14] }, 'out'], [0.68, { chest: [0.06, 0.2, 0], jaw: [0.4] }], [1.05]] },
  maul: { hit: 0.36, hits: [0.36, 0.62], keys: [[0], [0.24, { hip: [0, 0.02, -0.1], hips: [-0.5, 0, 0], chest: [-0.2, -0.2, 0], neck: [0.4, 0.1, 0], fr: [0.12, 0.7, 0.3, -0.5, 0], fl: [0, 0.3, 0.2, 0.5, 0], jaw: [0.6] }], [0.38, { chest: [0, 0.3, 0], fr: [-0.2, 0.3, 0.56, 0.5, 0], fl: [0.12, 0.66, 0.3, -0.5, 0] }, 'in'], [0.62, { hip: [0, -0.08, 0.14], hips: [0, 0, 0], chest: [0.06, -0.3, 0], neck: [0.1, 0.2, 0], fl: [-0.2, 0.2, 0.54, 0.5, 0], fr: [-0.1, 0, 0.3, 0, 0], jaw: [0.8] }, 'in'], [0.76, { fl: [-0.2, 0, 0.32, 0, 0] }], [1.2]] },
  slam: { hit: 0.72, shake: 1, keys: [[0], [0.16, { ...crouch }], [0.5, { hip: [0, 0.02, -0.16], hips: [-0.85, 0, 0], chest: [-0.14, 0, 0], neck: [0.55, 0, 0], head: [0.1, 0, 0], fl: [0, 0.2, 0.2, 0.7, 1], fr: [0, 0.26, 0.24, 0.7, 1], jaw: [0.7], tail: [0.7, 0, 0], wing: [0.5, 0.6] }], [0.72, { hip: [0, -0.13, 0.12], hips: [0.1, 0, 0], chest: [0.12, 0, 0], neck: [0.12, 0, 0], head: [-0.1, 0, 0], fl: [0.06, 0, 0.26, 0, 0], fr: [0.06, 0, 0.26, 0, 0], tail: [-0.5, 0, 0], wing: [-0.2, 0.4] }, 'in'], [0.95, { jaw: [0.3], tail: [0, 0, 0] }], [1.4]] },
  pounce: { hit: 0.62, keys: [[0], [0.3, { hip: [0, -0.24, -0.16], hips: [-0.06, 0, 0], chest: [0.16, 0, 0], neck: [-0.2, 0, 0], tail: [0.1, 0.2, 0] }], [0.48, { ...flying, all: [0, 0.42, 0.3, -0.34, 0, 0], hip: [0, 0, 0], hips: [0, 0, 0], chest: [-0.12, 0, 0], neck: [0.1, 0, 0], jaw: [0.6], tail: [-0.3, 0, 0] }, 'out'], [0.63, { ...flying, all: [0, 0.12, 0.56, 0.2, 0, 0], fl: [0, 0.1, 0.42, -0.3, 1], fr: [0, 0.1, 0.46, -0.3, 1], jaw: [1], neck: [0.3, 0, 0] }, 'line'], [0.74, { ...landed, all: [0, 0, 0.5, 0, 0, 0], hip: [0, -0.16, 0.04], chest: [0.1, 0, 0], jaw: [0.1], fl: [0, 0, 0.16, 0, 0], fr: [0, 0, 0.2, 0, 0] }, 'out'], [1.02, { ...landed, all: [0, 0.1, 0.22, 0, 0, 0], hip: [0, -0.04, 0], fl: [0, 0.1, 0, 0.4, 0], br: [0, 0.1, 0, 0.6, 0] }], [1.25]] },
  gore: { hit: 0.5, keys: [[0], [0.12, { hip: [0, -0.1, -0.12], neck: [0.4, 0, 0], head: [0.25, 0, 0], fr: [0, 0.18, 0.14, 0.6, 0] }], [0.22, { fr: [0, 0, -0.24, 0.5, 0] }], [0.32, { fr: [0, 0.16, 0.12, 0.6, 0], hip: [0, -0.16, -0.18], neck: [0.55, 0, 0] }], [0.48, { all: [0, 0, 0.5, 0, 0, 0], hip: [0, -0.16, 0.14], hips: [0.1, 0, 0], neck: [0.6, 0, 0], head: [0.25, 0, 0], fl: [0, 0, 0.34, 0, 0], fr: [0, 0, 0.22, 0, 0], bl: [0, 0, -0.34, 0.8, 0], br: [0, 0, -0.26, 0.8, 0], tail: [-0.6, 0, 0] }, 'in'], [0.6, { hip: [0, 0, 0.12], hips: [-0.16, 0, 0], chest: [-0.26, 0.1, 0.1], neck: [-0.5, 0.2, 0.2], head: [-0.5, 0.1, 0.3], jaw: [0.7], fl: [0, 0.12, 0.3, 0.4, 0] }, 'out'], [0.84, { all: [0, 0, 0.3, 0, 0, 0], hips: [0, 0, 0], chest: [0, 0, 0], ...landed }], [1.3]] },
  /** the tail comes over the back and stabs down in front */
  sting: { hit: 0.46, keys: [[0], [0.26, { hip: [0, -0.06, -0.12], hips: [0.1, 0, 0], chest: [0.06, 0, 0], neck: [0.1, 0, 0], tail: [0.05, 0, -0.2], swell: [0.4] }], [0.45, { all: [0, 0, 0.22, 0, 0, 0], hip: [0, 0.02, 0.12], hips: [0.2, 0, 0], chest: [0.06, 0, 0], neck: [0.3, 0, 0], jaw: [0.4], tail: [-0.75, 0, 0.45] }, 'in'], [0.6, { tail: [-0.65, 0.08, 0.42] }], [1.0]] },
  tailsweep: { hit: 0.62, keys: [[0], [0.3, { all: [0, 0, 0, 0, -0.5, 0], hip: [0, -0.1, 0], chest: [0, 0.3, 0], neck: [0, 0.4, 0], tail: [0.1, 0.55, 0] }], [0.62, { all: [0, 0, 0.1, 0, 2.5, 0], hip: [0, -0.12, 0], chest: [0, -0.3, 0], neck: [0, -0.5, 0], tail: [0.05, -0.6, 0], fl: [0, 0, 0.12, 0, 0], br: [0, 0.05, -0.12, 0.4, 0] }, 'in'], [0.76, { all: [0, 0, 0.1, 0, 2.9, 0], tail: [0.05, 0.75, 0], neck: [0, 0.5, 0] }, 'out'], [1.3, { all: [0, 0, 0, 0, 0, 0], tail: [0, 0, 0], neck: [0, 0, 0], chest: [0, 0, 0] }], [1.5]] },
  breath: { hit: 0.72, spray: [0.66, 1.5], keys: [[0], [0.5, { hip: [0, -0.02, -0.14], hips: [-0.1, 0, 0], chest: [-0.12, 0, 0], neck: [-0.5, 0, 0], head: [0.45, 0, 0], jaw: [0.12], swell: [1], wing: [0.5, 0.6] }], [0.68, { hip: [0, -0.08, 0.1], hips: [0.02, 0, 0], chest: [0.06, 0, 0], neck: [0.25, 0.28, 0], head: [-0.2, 0.1, 0], jaw: [1], swell: [0.7], wing: [0.1, 0.8] }, 'in'], [1.45, { neck: [0.25, -0.28, 0], head: [-0.2, -0.1, 0], swell: [0] }, 'line'], [1.6, { jaw: [0.2], neck: [0.1, 0, 0] }], [2]] },
  spit: { hit: 0.42, keys: [[0], [0.28, { hip: [0, -0.02, -0.1], neck: [-0.4, 0, 0], head: [0.35, 0, 0], swell: [0.8], jaw: [0.05] }], [0.42, { hip: [0, -0.05, 0.12], neck: [0.3, 0, 0], head: [-0.25, 0, 0], jaw: [0.9], swell: [0] }, 'in'], [0.6, {}], [0.95]] },
  roar: { hit: 0.5, shout: [0.45, 1.2], keys: [[0], [0.28, { ...crouch, hip: [0, -0.2, -0.12], head: [0.4, 0, 0], neck: [0.25, 0, 0], swell: [1], tail: [0.3, 0, 0] }], [0.46, { hip: [0, -0.02, 0.06], hips: [-0.12, 0, 0], chest: [-0.2, 0, 0], neck: [-0.38, 0, 0], head: [-0.2, 0, 0], jaw: [1.1], swell: [0.4], tail: [-0.6, 0, 0], wing: [0.9, 1], fl: [0.1, 0, 0.14, 0, 0], fr: [0.1, 0, 0.14, 0, 0] }, 'out'], [0.66, { neck: [-0.2, 0.22, 0], head: [-0.3, 0.16, 0.14] }], [0.9, { neck: [-0.2, -0.22, 0], head: [-0.3, -0.16, -0.14] }], [1.15, { neck: [-0.25, 0, 0], head: [-0.2, 0, 0], jaw: [0.8] }], [1.6]] },
  howl: { hit: 0.6, shout: [0.5, 1.6], keys: [[0], [0.5, { hip: [0, -0.02, -0.04], chest: [-0.06, 0, 0], neck: [-0.5, 0, 0], head: [-0.75, 0, 0], jaw: [0.4], swell: [0.8] }], [1.5, { swell: [0], head: [-0.8, 0.06, 0] }], [2]] },
  buffet: { hit: 0.6, hits: [0.6, 1.05], keys: [[0], [0.4, { hip: [0, 0.02, -0.08], hips: [-0.3, 0, 0], neck: [0.2, 0, 0], wing: [1.1, 0.8], fl: [0, 0.1, 0.1, 0.5, 0.6], fr: [0, 0.1, 0.1, 0.5, 0.6] }], [0.6, { wing: [-0.75, 1], hip: [0, 0.03, -0.06] }, 'in'], [0.86, { wing: [1, 0.7] }], [1.06, { wing: [-0.75, 1] }, 'in'], [1.3, { hips: [0, 0, 0], ...landed, wing: [0.2, 0] }], [1.6]] },
  /** a spell: the creature gathers itself, then lets go */
  cast: { hit: 0.85, glow: [0.1, 0.9], keys: [[0], [0.45, { hip: [0, -0.02, -0.06], hips: [-0.08, 0, 0], neck: [-0.35, 0, 0], head: [0.1, 0, 0], jaw: [0.2], swell: [0.7], wing: [0.6, 0.6] }], [0.72, { neck: [-0.42, 0, 0], head: [0, 0, 0], wing: [0.8, 0.7] }], [0.86, { hip: [0, -0.07, 0.06], hips: [0, 0, 0], neck: [0.12, 0, 0], head: [-0.15, 0, 0], jaw: [0.8], swell: [0], wing: [-0.1, 1], fr: [0, 0, 0.12, 0, 0] }, 'in'], [1.1, {}], [1.5]] },
  shake: { keys: [[0], ...[1, -1, 1, -1, 1, -1].map((s, i) => [0.1 + i * 0.08, { hips: [0, 0, s * 0.12], chest: [0, 0, -s * 0.2], head: [0, 0, s * 0.4], tail: [0, s * 0.4, 0] }, 'line']), [0.8]] },
  dash: { hit: 0.2, keys: [[0], [0.12, { ...crouch }], [0.5, { hip: [0, -0.08, 0.1], neck: [0.2, 0, 0] }], [0.7]] },
  /** out of sight and back: into the ground, or gone */
  dig: { hold: 1, dust: [0.2, 1], keys: [[0], [0.25, { hips: [0.15, 0, 0], hip: [0, -0.05, 0], neck: [0.4, 0, 0], head: [0.3, 0, 0], fl: [0, 0, 0.1, 0.3, 0], fr: [0, 0.15, 0.15, 0.3, 0] }], [0.4, { fl: [0, 0.15, 0.15, 0.3, 0], fr: [0, 0, 0, 0.3, 0] }], [0.55, { fl: [0, 0, 0, 0.3, 0], fr: [0, 0.15, 0.15, 0.3, 0] }], [1.1, { all: [0, -1.7, 0.2, 0.7, 0, 0] }, 'in']] },
  emerge: { hit: 0.35, dust: [0, 0.5], keys: [[0, { all: [0, -1.7, 0, -0.5, 0, 0] }], [0.4, { ...flying, all: [0, 0.25, 0, -0.5, 0, 0], jaw: [1], neck: [-0.2, 0, 0] }, 'out'], [0.62, { ...landed, all: [0, 0, 0, 0, 0, 0], hip: [0, -0.16, 0], jaw: [0.3] }, 'in'], [1]] },
  // keeping safe
  guard: { loop: 1, keys: [[0, { hip: [0, -0.1, -0.06], chest: [0.1, 0, 0], neck: [0.12, 0, 0], head: [-0.05, 0, 0], jaw: [0.14], tail: [0.2, 0, 0], wing: [0.1, -0.4] }], [0.9, { hip: [0, -0.106, -0.06] }], [1.8, { hip: [0, -0.1, -0.06] }]] },
  block: { hit: 0.14, keys: [[0], [0.12, { hip: [0, -0.12, -0.12], chest: [0.12, 0, 0], neck: [0.2, 0.25, 0], head: [0.2, 0.2, 0] }, 'out'], [0.4, {}], [0.7]] },
  dodge: { keys: [[0], [0.08, { hip: [0, -0.2, 0], hips: [0, 0, -0.06], chest: [0.05, 0, 0] }], [0.24, { all: [-0.42, 0.24, -0.24, 0, 0.12, 0], hip: [0, 0, 0], hips: [0, 0, 0.2], chest: [0, 0.2, 0.16], neck: [0, 0.2, 0], fl: [0, 0.16, 0, 0.5, 1], fr: [0, 0.16, 0, 0.5, 1], bl: [0, 0.14, 0, 0.7, 1], br: [0, 0.14, 0, 0.7, 1], tail: [-0.3, 0.3, 0] }, 'out'], [0.38, { ...landed, all: [-0.56, 0, -0.3, 0, 0, 0], hip: [0, -0.26, 0], hips: [0, 0, 0], neck: [0.2, 0, 0] }, 'in'], [0.52, { hip: [0, -0.1, 0] }], [0.86]] },
  // being hit
  hurt: { keys: [[0], [0.09, { all: [0, 0, -0.08, 0, 0, 0], hip: [0, -0.06, -0.12], hips: [0, 0.1, 0.08], chest: [-0.14, 0.26, 0.14], neck: [-0.38, 0.45, 0.2], head: [-0.25, 0.3, 0.35], jaw: [0.9], tail: [0.5, -0.4, 0], fr: [0, 0.14, 0, 0.5, 0] }, 'out'], [0.25, { hip: [0, -0.17, -0.08], hips: [0, 0, 0], chest: [0.12, -0.06, 0], neck: [0.32, 0, 0], head: [0.15, 0, 0], jaw: [0.25], fr: [0, 0, 0, 0, 0] }], [0.36, {}], [0.65]] },
  heavy: { keys: [[0], [0.12, { all: [0, 0, -0.22, 0, 0, 0], hip: [0, 0, -0.1], hips: [-0.28, 0, 0.12], chest: [-0.2, 0.2, 0.14], neck: [-0.4, 0.4, 0.2], head: [-0.3, 0.3, 0.2], jaw: [0.9], fl: [0, 0.3, 0.16, 0.5, 0], fr: [0, 0.2, 0.1, 0.5, 0] }, 'out'], [0.36, { all: [0, 0, -0.34, 0, 0, 0], hip: [0, -0.24, -0.04], hips: [0.04, 0, 0], chest: [0.16, 0, 0], neck: [0.4, 0, 0], head: [0.2, 0, 0], jaw: [0.2], ...landed }], [0.62, { hip: [0, -0.2, -0.02] }], [1.05]] },
  stunned: { loop: 1, keys: [[0, { hip: [0.03, -0.1, 0], hips: [0, 0, 0.05], chest: [0.06, 0.06, 0], neck: [0.35, 0.2, 0.1], head: [0.1, 0.1, 0.25], jaw: [0.25], fl: [0.08, 0, 0.06, 0, 0], fr: [0.08, 0, -0.06, 0, 0], tail: [0.4, 0, 0] }], [0.8, { hip: [0, -0.12, 0.02], neck: [0.45, 0, 0], head: [0.2, 0, 0] }], [1.6, { hip: [-0.03, -0.1, 0], hips: [0, 0, -0.05], neck: [0.35, -0.2, -0.1], head: [0.1, -0.1, -0.25] }], [2.4, { hip: [0, -0.12, -0.02], neck: [0.45, 0, 0], head: [0.2, 0, 0] }], [3.2, { hip: [0.03, -0.1, 0], hips: [0, 0, 0.05], neck: [0.35, 0.2, 0.1], head: [0.1, 0.1, 0.25] }]] },
  afraid: { loop: 1, keys: [[0, { hip: [0, -0.2, -0.14], hips: [0.08, 0, 0], chest: [0.12, 0, 0], neck: [0.3, 0.2, 0], head: [-0.2, 0.1, 0], tail: [0.75, 0, 0], wing: [-0.2, -0.8] }], [0.07, { hip: [0.006, -0.2, -0.14] }, 'line'], [0.14, { hip: [-0.006, -0.2, -0.14] }, 'line'], [0.21, { hip: [0, -0.2, -0.14] }, 'line']] },
  held: { loop: 1, keys: [[0, { hip: [0, -0.16, 0], chest: [0.08, 0.1, 0.05], neck: [-0.1, 0.35, 0], head: [-0.1, 0.2, 0.1], jaw: [0.4] }], [0.3, { hip: [0, -0.1, 0.03], chest: [0, -0.12, -0.08], neck: [-0.2, -0.35, 0], head: [-0.1, -0.2, -0.1], jaw: [0.7] }], [0.55, { hip: [0, -0.17, -0.03], chest: [0.1, 0, 0], neck: [0.1, 0, 0], jaw: [0.2] }], [0.9, { hip: [0, -0.16, 0], chest: [0.08, 0.1, 0.05], neck: [-0.1, 0.35, 0], head: [-0.1, 0.2, 0.1], jaw: [0.4] }]] },
  sick: { loop: 1, keys: [[0, { hip: [0, -0.13, 0], chest: [0.1, 0, 0], neck: [0.5, 0, 0], head: [0.2, 0, 0.06], jaw: [0.3], tail: [0.45, 0, 0], swell: [0.4] }], [0.7, { hip: [0, -0.15, 0], head: [0.24, 0, 0.03], swell: [0] }], [1.4, { hip: [0, -0.13, 0], head: [0.2, 0, 0.06], swell: [0.4] }]] },
  // out of the fight
  die: { hold: 1, keys: [[0], [0.14, { hip: [0, -0.02, -0.08], hips: [-0.12, 0, 0.1], chest: [-0.1, 0.1, 0.1], neck: [-0.4, 0.3, 0.2], head: [-0.4, 0, 0.1], jaw: [0.9], tail: [-0.3, 0.3, 0] }, 'out'], [0.45, { hip: [0, -0.3, 0], hips: [0.05, 0, 0.12], chest: [0.05, 0, 0.1], neck: [0.3, 0, 0], head: [0.1, 0, 0], jaw: [0.4], tail: [0.3, 0, 0] }], [0.75, { ...curled, lie: [1], hip: [0, -0.2, 0], hips: [0, 0, 0], chest: [0, 0, 0], neck: [0.1, 0, -0.12], head: [0.12, 0, -0.1], tail: [0.1, 0, 0], jaw: [0.5], wing: [0.1, -0.5] }, 'in'], [0.85, { hip: [0, -0.18, 0], neck: [0.05, 0, 0.05] }, 'out'], [1.05, { hip: [0, -0.2, 0], neck: [0.1, 0, -0.16], jaw: [0.25] }]] },
  rise: { keys: [[0, { ...curled, lie: [1], hip: [0, -0.2, 0], neck: [0.1, 0, -0.16], jaw: [0.2] }], [0.5, { ...landed, lie: [0], hip: [0, -0.45, 0], hips: [0, 0, 0.1], neck: [-0.2, 0, 0] }], [0.9, { hip: [0, -0.2, 0], hips: [-0.1, 0, 0] }], [1.3]] },
  yield: { loop: 1, keys: [[0, { hip: [0, -0.42, 0], hips: [0, 0, 0], chest: [0.02, 0, 0], neck: [0.5, 0, 0], head: [-0.1, 0, 0], tail: [0.5, 0, 0], wing: [-0.2, -0.8], fl: [0, 0, 0.3, 0, 0], fr: [0, 0, 0.3, 0, 0] }], [1.2, { swell: [0.5] }], [2.4, { swell: [0] }]] },
  // everyday life
  eat: { loop: 1, keys: [[0, { hip: [0, -0.12, 0.04], hips: [0.06, 0, 0], chest: [0.16, 0, 0], neck: [0.75, 0, 0], head: [0.2, 0, 0], jaw: [0.1] }], [0.35, { jaw: [0.6], neck: [0.8, 0, 0] }], [0.6, { jaw: [0], neck: [0.68, 0.06, 0] }], [0.95, { jaw: [0.4] }], [1.2, { jaw: [0.1], neck: [0.75, 0, 0] }]] },
  sleep: { loop: 1, keys: [[0, { hip: [0, -0.55, 0], chest: [0.02, 0.1, 0], neck: [0.5, 0.6, 0], head: [0.1, 0.4, 0.1], tail: [0.4, 0.5, 0], wing: [-0.2, -1], fl: [0.02, 0, 0.36, 0.1, 0], fr: [0.02, 0, 0.3, 0.1, 0], bl: [0.05, 0, 0.3, 0, 0], br: [0.05, 0, 0.3, 0, 0], swell: [0] }], [1.8, { swell: [1] }], [3.8, { swell: [0] }]] },
};
/** eight feet: front pair, the rest */
const feet = (front, others = [0, 0, 0]) => { const a = []; for (let i = 0; i < 8; i++) a.push(...(i % 4 === 0 ? front : others)); return a; };
const curl = (k) => { const a = []; for (let i = 0; i < 8; i++) a.push(-0.75 * k, 0.5 * k, [-0.25, -0.05, 0.1, 0.3][i % 4] * k); return a; };
/** moves that only fit one kind of body */
const OWN = {
  many: {
    bite: { hit: 0.36, keys: [[0], [0.24, { hip: [0, 0.06, -0.16], hips: [-0.38, 0, 0], many: feet([-0.1, 0.62, 0.1]), jaw: [0.8] }], [0.36, { hip: [0, -0.12, 0.34], hips: [0.22, 0, 0], many: feet([-0.05, 0, 0.3]), jaw: [0] }, 'in'], [0.52, {}], [0.95]] },
    claw: { hit: 0.34, hits: [0.34, 0.54], keys: [[0], [0.22, { hip: [0, 0.06, -0.06], hips: [-0.3, 0, 0], many: feet([-0.1, 0.75, 0]) }], [0.35, { hip: [0, 0.02, 0.18], many: [-0.1, 0.05, 0.55, ...new Array(9).fill(0), -0.1, 0.75, 0.05, ...new Array(9).fill(0)] }, 'in'], [0.54, { many: [-0.1, 0.6, 0.2, ...new Array(9).fill(0), -0.1, 0.05, 0.55, ...new Array(9).fill(0)] }, 'in'], [0.95]] },
    pounce: { hit: 0.6, keys: [[0], [0.3, { hip: [0, -0.3, -0.15], hips: [-0.1, 0, 0] }], [0.46, { all: [0, 0.65, 0.35, -0.3, 0, 0], hip: [0, 0, 0], many: feet([-0.1, 0.5, 0.3], [-0.12, -0.15, -0.1]), jaw: [0.9] }, 'out'], [0.6, { all: [0, 0, 0.6, 0.15, 0, 0], hip: [0, -0.16, 0.05], many: feet([-0.1, 0.12, 0.3]), jaw: [0] }, 'in'], [0.85, { all: [0, 0, 0.5, 0, 0, 0], hip: [0, -0.05, 0], many: feet([0, 0, 0]) }], [1.25]] },
    /** turns its spinnerets on the foe and throws silk */
    web: { hit: 0.5, keys: [[0], [0.3, { hip: [0, 0.18, -0.02], hips: [0.42, 0, 0], tail: [1.15, 0, 0] }], [0.42, { tail: [0.9, 0, 0] }], [0.5, { tail: [1.75, 0, 0], hip: [0, 0.22, 0.06], hips: [0.5, 0, 0] }, 'in'], [0.8, {}], [1.2]] },
    roar: { hit: 0.4, shout: [0.3, 0.9], keys: [[0], [0.36, { hip: [0, 0.16, -0.1], hips: [-0.55, 0, 0], many: feet([0.05, 0.95, 0.05]), jaw: [1] }, 'out'], [0.6, { many: feet([0.05, 0.82, 0.1]), jaw: [0.4] }], [0.8, { many: feet([0.05, 0.95, 0.05]), jaw: [1] }], [1.25]] },
    cast: { hit: 0.85, glow: [0.1, 0.9], keys: [[0], [0.5, { hip: [0, 0.12, -0.05], hips: [-0.4, 0, 0], many: feet([-0.15, 0.75, 0.05]), jaw: [0.6] }], [0.72, { many: feet([-0.1, 0.8, 0]) }], [0.86, { hip: [0, -0.04, 0.12], hips: [0.06, 0, 0], many: feet([0, 0.2, 0.3]), jaw: [1] }, 'in'], [1.1, {}], [1.5]] },
    spit: { hit: 0.42, keys: [[0], [0.28, { hip: [0, 0.02, -0.12], hips: [-0.2, 0, 0], swell: [1], jaw: [0.2] }], [0.42, { hip: [0, 0.02, 0.1], hips: [-0.05, 0, 0], swell: [0], jaw: [1] }, 'in'], [0.6, {}], [0.95]] },
    guard: { loop: 1, keys: [[0, { hip: [0, -0.18, -0.08], many: feet([-0.12, 0.42, 0.05]) }], [0.8, { hip: [0, -0.19, -0.08] }], [1.6, { hip: [0, -0.18, -0.08] }]] },
    block: { hit: 0.14, keys: [[0], [0.12, { hip: [0, -0.16, -0.16], many: feet([-0.15, 0.6, 0]) }, 'out'], [0.4, {}], [0.7]] },
    hurt: { keys: [[0], [0.09, { hip: [0, -0.05, -0.16], hips: [-0.2, 0.15, 0.12], many: feet([0, 0.3, -0.1]), jaw: [1] }, 'out'], [0.24, { hip: [0, -0.16, -0.08], hips: [0.05, 0, 0], many: feet([0, 0, 0]) }], [0.55]] },
    stunned: { loop: 1, keys: [[0, { hip: [0.05, -0.26, 0], hips: [0, 0.05, 0.12] }], [0.8, { hip: [0, -0.3, 0.03], hips: [0.08, 0, 0] }], [1.6, { hip: [-0.05, -0.26, 0], hips: [0, -0.05, -0.12] }], [2.4, { hip: [0, -0.3, -0.02], hips: [-0.04, 0, 0] }], [3.2, { hip: [0.05, -0.26, 0], hips: [0, 0.05, 0.12] }]] },
    /** onto its back, legs drawn in */
    die: { hold: 1, keys: [[0], [0.16, { hip: [0, 0.05, -0.1], hips: [-0.35, 0, 0.2], many: feet([0, 0.5, 0]), jaw: [1] }, 'out'], [0.6, { all: [0, 0.95, 0, 0, 0, 2.6], hip: [0, 0, 0], hips: [0, 0, 0], many: curl(0.5) }], [0.78, { all: [0, 0.78, 0, 0, 0, 3.05], many: curl(0.62) }, 'in'], [1.15, { all: [0, 0.8, 0, 0, 0, 3.14], many: curl(0.76), jaw: [0.2] }]] },
    rise: { keys: [[0, { all: [0, 0.8, 0, 0, 0, 3.14], many: curl(0.76) }], [0.35, { all: [0, 1, 0, 0, 0, 1.6], many: curl(0.4) }], [0.6, { all: [0, 0, 0, 0, 0, 0], hip: [0, -0.3, 0], many: curl(0) }, 'in'], [1]] },
    sleep: { loop: 1, keys: [[0, { hip: [0, -0.42, 0], many: feet([-0.25, 0, -0.1], [-0.2, 0, 0]) }], [1.8, { swell: [0.6] }], [3.8, { swell: [0] }]] },
  },
  coil: {
    bite: { hit: 0.38, keys: [[0], [0.26, { reach: [0.12, -0.35, 0], head: [-0.15, 0, 0], jaw: [0.5], line: [0] }], [0.37, { reach: [-0.75, 1.5, 0], head: [-0.1, 0, 0], jaw: [1] }, 'in'], [0.42, { jaw: [0.05], reach: [-0.85, 1.55, 0] }], [0.56, {}], [1]] },
    spit: { hit: 0.42, keys: [[0], [0.3, { reach: [0.2, -0.3, 0], head: [-0.4, 0, 0], swell: [1], jaw: [0.2] }], [0.42, { reach: [-0.1, 0.45, 0], head: [0, 0, 0], swell: [0], jaw: [1] }, 'in'], [0.62, {}], [0.95]] },
    breath: { hit: 0.7, spray: [0.66, 1.5], keys: [[0], [0.5, { reach: [0.3, -0.35, 0], head: [-0.35, 0, 0], swell: [1] }], [0.68, { reach: [-0.05, 0.4, 0.15], head: [0.1, 0.25, 0], jaw: [1] }, 'in'], [1.45, { reach: [-0.05, 0.4, -0.15], head: [0.1, -0.25, 0], swell: [0] }, 'line'], [2]] },
    roar: { hit: 0.4, shout: [0.35, 1], keys: [[0], [0.4, { reach: [0.4, -0.05, 0], head: [-0.2, 0, 0], jaw: [1] }, 'out'], [0.9, { reach: [0.4, 0, 0.1] }], [1.4]] },
    /** throws its coils round somebody and squeezes */
    constrict: { hit: 0.55, hits: [0.55, 1, 1.4], keys: [[0], [0.25, { reach: [0.1, -0.3, 0.4] }], [0.55, { reach: [-0.45, 1.3, 0.5], head: [0, -0.5, 0], wave: [0, 0.6] }, 'in'], [1, { reach: [-0.35, 1.15, -0.45], head: [0, 0.7, 0], swell: [0.6], wave: [0.3, 0.9] }], [1.4, { swell: [0], wave: [0.6, 0.9] }], [1.9]] },
    cast: { hit: 0.85, glow: [0.1, 0.9], keys: [[0], [0.5, { reach: [0.4, -0.15, 0], head: [-0.2, 0, 0], jaw: [0.2], wave: [0.5, 1] }], [0.72, { reach: [0.45, -0.2, 0], wave: [0.8, 1] }], [0.86, { reach: [0, 0.4, 0], head: [0.05, 0, 0], jaw: [0.9] }, 'in'], [1.5]] },
    tailsweep: { hit: 0.5, keys: [[0], [0.25, { all: [0, 0, 0, 0, -0.6, 0], reach: [-0.3, 0, 0] }], [0.55, { all: [0, 0, 0.1, 0, 2.6, 0] }, 'in'], [0.75, { all: [0, 0, 0, 0, 6.283, 0] }, 'out'], [1.1, { reach: [0, 0, 0] }], [1.1001, { all: [0, 0, 0, 0, 0, 0] }], [1.2]] },
    guard: { loop: 1, keys: [[0, { reach: [-0.35, -0.3, 0], jaw: [0.12] }], [0.8, { reach: [-0.38, -0.3, 0.04] }], [1.6, { reach: [-0.35, -0.3, 0] }]] },
    block: { hit: 0.14, keys: [[0], [0.12, { reach: [-0.4, -0.4, 0.2] }, 'out'], [0.4, {}], [0.7]] },
    dodge: { keys: [[0], [0.18, { reach: [-0.3, -0.3, -1], head: [0, 0, 0.3] }, 'out'], [0.4, {}], [0.72]] },
    hurt: { keys: [[0], [0.09, { reach: [-0.05, -0.55, 0.3], head: [-0.5, 0.3, 0.2], jaw: [0.9] }, 'out'], [0.24, { reach: [-0.3, 0.1, 0], head: [0.3, 0, 0], jaw: [0.2] }], [0.55]] },
    heavy: { keys: [[0], [0.12, { all: [0, 0, -0.1, 0, 0, 0], reach: [0.15, -0.85, 0.4], head: [-0.7, 0.4, 0.3], jaw: [1] }, 'out'], [0.4, { reach: [-0.9, 0.3, -0.2], head: [0.4, 0, 0], jaw: [0.2] }], [0.7, {}], [1.05]] },
    stunned: { loop: 1, keys: [[0, { reach: [-0.3, 0, 0.35], head: [0.35, 0.1, 0.3], jaw: [0.2] }], [0.8, { reach: [-0.4, 0.15, 0], head: [0.5, 0, 0] }], [1.6, { reach: [-0.3, 0, -0.35], head: [0.35, -0.1, -0.3] }], [2.4, { reach: [-0.4, -0.12, 0], head: [0.3, 0, 0] }], [3.2, { reach: [-0.3, 0, 0.35], head: [0.35, 0.1, 0.3] }]] },
    afraid: { loop: 1, keys: [[0, { reach: [-0.65, -0.35, 0], head: [0.1, 0, 0] }], [0.07, { reach: [-0.65, -0.35, 0.03] }, 'line'], [0.14, { reach: [-0.65, -0.35, -0.03] }, 'line'], [0.21, { reach: [-0.65, -0.35, 0] }, 'line']] },
    sick: { loop: 1, keys: [[0, { reach: [-0.5, 0.1, 0.1], head: [0.5, 0, 0.1], jaw: [0.35], swell: [0.5] }], [0.8, { reach: [-0.55, 0.1, -0.1], swell: [0] }], [1.6, { reach: [-0.5, 0.1, 0.1], swell: [0.5] }]] },
    die: { hold: 1, keys: [[0], [0.18, { reach: [0.2, -0.5, 0.2], head: [-0.8, 0.2, 0.2], jaw: [1] }, 'out'], [0.7, { reach: [-3.05, 0.75, 0.45], head: [0.1, 0.5, 0.6], jaw: [0.5] }, 'in'], [0.8, { reach: [-2.9, 0.8, 0.48], head: [0, 0.5, 0.9] }, 'out'], [1, { reach: [-3.1, 0.8, 0.5], head: [0.06, 0.5, 1.1], jaw: [0.3] }]] },
    rise: { keys: [[0, { reach: [-3.1, 0.8, 0.5], head: [0.06, 0.5, 1.1] }], [0.6, { reach: [-0.6, 0, 0], head: [0, 0, 0] }], [1.1]] },
    sleep: { loop: 1, keys: [[0, { reach: [-2.9, -0.45, 0.2], head: [0.05, 0.4, 0] }], [1.8, { swell: [0.3] }], [3.8, { swell: [0] }]] },
  },
  blob: {
    bite: { hit: 0.44, keys: [[0], [0.26, { squash: [0.75], neck: [-0.2, 0, 0] }], [0.4, { all: [0, 0.35, 0.45, 0, 0, 0], squash: [-0.45], neck: [0.5, 0, 0] }, 'out'], [0.5, { all: [0, 0, 0.7, 0, 0, 0], squash: [0.7], neck: [0.2, 0, 0] }, 'in'], [0.66, { squash: [-0.2] }], [0.82, { all: [0, 0.2, 0.3, 0, 0, 0], squash: [-0.2] }], [0.95, { all: [0, 0, 0, 0, 0, 0], squash: [0.4] }, 'in'], [1.25]] },
    slam: { hit: 0.72, shake: 1, keys: [[0], [0.3, { squash: [0.9] }], [0.5, { all: [0, 0.85, 0.3, 0, 0, 0], squash: [-0.55] }, 'out'], [0.72, { all: [0, 0, 0.45, 0, 0, 0], squash: [1] }, 'in'], [0.9, { squash: [-0.3] }], [1.05, { squash: [0.2] }], [1.4]] },
    /** draws itself up like a wave and falls over somebody */
    engulf: { hit: 0.78, keys: [[0], [0.5, { squash: [-1.1], neck: [-0.35, 0, 0], all: [0, 0, 0.1, 0, 0, 0] }], [0.78, { all: [0, 0, 0.6, 0, 0, 0], squash: [0.5], neck: [0.9, 0, 0], chest: [0.4, 0, 0] }, 'in'], [1.05, { squash: [0.1], neck: [0.2, 0, 0], chest: [0, 0, 0], swell: [1] }], [1.3, { swell: [0.3] }], [1.7]] },
    split: { hit: 0.55, keys: [[0], [0.2, { squash: [-0.4], chest: [0, 0, 0.3] }], [0.38, { chest: [0, 0, -0.3] }], [0.55, { squash: [1], chest: [0, 0, 0] }, 'in'], [0.8, { squash: [-0.3] }], [1.1]] },
    spit: { hit: 0.42, keys: [[0], [0.28, { squash: [0.4], swell: [1], neck: [-0.3, 0, 0] }], [0.42, { squash: [-0.3], swell: [0], neck: [0.35, 0, 0] }, 'in'], [0.6, {}], [0.95]] },
    roar: { hit: 0.4, keys: [[0], [0.2, { squash: [0.5] }], [0.4, { squash: [-0.7], swell: [0.6] }, 'out'], [0.6, { squash: [-0.5], chest: [0, 0, 0.12] }], [0.75, { chest: [0, 0, -0.12] }], [1.15]] },
    cast: { hit: 0.85, glow: [0.1, 0.9], keys: [[0], [0.6, { squash: [-0.5], swell: [0.7], neck: [-0.2, 0, 0] }], [0.86, { squash: [0.6], swell: [0], neck: [0.2, 0, 0] }, 'in'], [1.1, { squash: [-0.15] }], [1.5]] },
    guard: { loop: 1, keys: [[0, { squash: [0.5] }], [0.8, { squash: [0.56] }], [1.6, { squash: [0.5] }]] },
    block: { hit: 0.14, keys: [[0], [0.12, { squash: [0.7] }, 'out'], [0.3, { squash: [-0.15] }], [0.6]] },
    dodge: { keys: [[0], [0.18, { all: [-0.5, 0.2, -0.1, 0, 0, 0], squash: [-0.3], chest: [0, 0, 0.3] }, 'out'], [0.34, { all: [-0.6, 0, -0.1, 0, 0, 0], squash: [0.5], chest: [0, 0, -0.1] }, 'in'], [0.8]] },
    hurt: { keys: [[0], [0.09, { hip: [0, 0, -0.12], squash: [0.35], neck: [-0.5, 0.2, 0] }, 'out'], [0.22, { neck: [0.3, 0, 0], squash: [-0.2] }], [0.36, { neck: [-0.12, 0, 0], squash: [0.1] }], [0.6]] },
    heavy: { keys: [[0], [0.12, { all: [0, 0.1, -0.3, 0, 0, 0], squash: [0.7], neck: [-0.7, 0.2, 0.2] }, 'out'], [0.34, { all: [0, 0, -0.45, 0, 0, 0], squash: [-0.3], neck: [0.4, 0, 0] }], [0.55, { squash: [0.3], neck: [-0.1, 0, 0] }], [1.05]] },
    stunned: { loop: 1, keys: [[0, { squash: [0.4], neck: [0.1, 0, 0], chest: [0, 0, 0.25] }], [0.8, { squash: [0.5], neck: [0.25, 0, 0], chest: [0, 0, 0] }], [1.6, { squash: [0.4], chest: [0, 0, -0.25] }], [2.4, { squash: [0.5], chest: [0, 0, 0] }], [3.2, { squash: [0.4], neck: [0.1, 0, 0], chest: [0, 0, 0.25] }]] },
    afraid: { loop: 1, keys: [[0, { squash: [0.6], hip: [0, 0, -0.1] }], [0.06, { hip: [0.012, 0, -0.1], squash: [0.64] }, 'line'], [0.12, { hip: [-0.012, 0, -0.1], squash: [0.6] }, 'line'], [0.18, { hip: [0, 0, -0.1] }, 'line']] },
    /** runs out into a puddle */
    die: { hold: 1, keys: [[0], [0.14, { squash: [-0.5], neck: [-0.3, 0, 0] }, 'out'], [0.4, { squash: [0.9], neck: [0, 0, 0] }, 'in'], [0.55, { squash: [0.7] }], [1.1, { squash: [1.62] }]] },
    rise: { keys: [[0, { squash: [1.62] }], [0.5, { squash: [-0.4] }], [0.75, { squash: [0.25] }], [1.1]] },
    sleep: { loop: 1, keys: [[0, { squash: [0.75] }], [1.8, { squash: [0.62] }], [3.8, { squash: [0.75] }]] },
  },
};
/** Bodies without legs that must not hop about like a slime. What has roots stays where it stands: it sways back and whips forward. */
export const ROOTED = {
  bite: { hit: 0.42, keys: [[0], [0.28, { chest: [-0.4, 0, 0.12], neck: [-0.5, 0.3, 0] }], [0.42, { chest: [0.62, 0, -0.06], neck: [0.8, -0.2, 0], squash: [-0.15] }, 'in'], [0.52, { chest: [0.72, 0, 0], neck: [0.95, 0, 0] }, 'out'], [0.7, { chest: [0.4, 0, 0], neck: [0.4, 0, 0] }], [1.2]] },
  slam: { hit: 0.6, shake: 1, keys: [[0], [0.36, { all: [0, 0, 0, 0, -0.75, 0], chest: [-0.2, 0, 0.4], neck: [-0.35, -0.6, 0], squash: [-0.12] }], [0.6, { all: [0, 0, 0, 0, 0.45, 0], chest: [0.6, 0, -0.35], neck: [0.75, 0.5, 0], squash: [0.1] }, 'in'], [0.72, { all: [0, 0, 0, 0, 0.8, 0], chest: [0.5, 0, -0.5], neck: [0.6, 0.8, 0] }, 'out'], [0.95, {}], [1.5]] },
  dodge: { keys: [[0], [0.18, { chest: [-0.2, 0, 0.6], neck: [-0.3, 0, 0], squash: [0.15] }, 'out'], [0.36, {}], [0.85]] },
};
/** it wilts */
ROOTED.die = { hold: 1, keys: [[0], [0.2, { chest: [-0.35, 0, 0.2], neck: [-0.4, 0, 0], squash: [-0.12] }, 'out'], [0.9, { chest: [0.85, 0, 0.1], neck: [1.1, 0.3, 0], squash: [0.35] }, 'in'], [1.05, { chest: [0.75, 0, 0.1], neck: [1, 0.3, 0] }, 'out'], [1.5, { chest: [0.95, 0, 0.12], neck: [1.35, 0.3, 0], squash: [0.62] }]] };
ROOTED.rise = { keys: [[0, { chest: [0.95, 0, 0.12], neck: [1.35, 0.3, 0], squash: [0.62] }], [0.7, { chest: [-0.15, 0, 0], neck: [-0.2, 0, 0], squash: [-0.1] }], [1.1]] };
/** something soft with a shape of its own: it sinks together, but is no puddle */
export const SAGGING = { die: { hold: 1, keys: [[0], [0.14, { squash: [-0.35], neck: [-0.3, 0, 0] }, 'out'], [0.5, { squash: [0.7], neck: [0.2, 0, 0.1] }, 'in'], [1.2, { squash: [1], neck: [0.35, 0.1, 0.25] }]] }, rise: { keys: [[0, { squash: [1], neck: [0.35, 0.1, 0.25] }], [0.5, { squash: [-0.3], neck: [0, 0, 0] }], [1]] } };
ROOTED.pounce = ROOTED.engulf = ROOTED.slam;
/** The same, for wood: it creaks over, it does not fold up. */
const stiffer = (moves, k) => Object.fromEntries(Object.entries(moves).filter(([name]) => name !== 'die' && name !== 'rise').map(([name, m]) => [name, { ...m, keys: m.keys.map(([t, q, how]) => [t, q && Object.fromEntries(Object.entries(q).map(([part, v]) => [part, part === 'all' ? v : v.map((n) => n * k)])), how]) }]));
export const WOODEN = stiffer(ROOTED, 0.5);
export const BUSHY = { ...WOODEN, die: ROOTED.die, rise: ROOTED.rise };
/** What floats comes at somebody and goes through them, trailing behind itself. */
export const DRIFTING = {
  bite: { hit: 0.42, keys: [[0], [0.28, { all: [0, 0.14, -0.32, -0.32, 0, 0], neck: [-0.25, 0, 0], squash: [0.12] }], [0.42, { all: [0, 0, 0.62, 0.5, 0, 0], neck: [0.1, 0, 0], squash: [-0.35] }, 'in'], [0.54, { all: [0, 0.02, 0.78, 0.25, 0, 0.1], squash: [0.05] }, 'out'], [0.85, { all: [0, 0.16, 0.3, -0.2, 0, 0] }], [1.2]] },
  slam: { hit: 0.62, keys: [[0], [0.36, { all: [0, 0.24, -0.15, -0.2, -0.9, 0], squash: [-0.25] }, 'out'], [0.62, { all: [0, -0.02, 0.55, 0.45, 4.6, 0], squash: [0.1], swell: [0.5] }, 'in'], [0.86, { all: [0, 0.08, 0.4, 0, TAU, 0], swell: [0] }, 'out'], [0.861, { all: [0, 0.08, 0.4, 0, 0, 0] }, 'line'], [1.35]] },
  dodge: { keys: [[0], [0.2, { all: [-0.55, 0.12, -0.1, 0, 0.5, 0.45], squash: [-0.2] }, 'out'], [0.4, {}], [0.85]] },
};
DRIFTING.pounce = DRIFTING.slam;
/** What was never quite there: it is drawn up into a thread and is gone. */
export const FADING = { ...DRIFTING,
  die: { hold: 1, keys: [[0], [0.18, { all: [0, 0, -0.2, -0.4, 0, 0.2], squash: [0.3] }, 'out'], [0.5, { all: [0, 0.2, -0.1, 0, 2.4, 0], squash: [-0.6] }], [1.15, { all: [0, 1.1, 0, 0, 9, 0], squash: [-3.3] }, 'in'], [1.16, { all: [0, 90, 0, 0, 9, 0] }, 'line']] },
  rise: { keys: [[0, { all: [0, 90, 0, 0, 9, 0], squash: [-3.3] }], [0.05, { all: [0, 1.1, 0, 0, 9, 0] }, 'line'], [0.6, { all: [0, 0.1, 0, 0, TAU, 0], squash: [-0.3] }, 'out'], [0.601, { all: [0, 0.1, 0, 0, 0, 0] }, 'line'], [1.1]] } };
/** What hung in the air drops, and lies as it fell. */
const DROPPED = { die: { hold: 1, keys: [[0], [0.14, { all: [0, 0.12, -0.15, -0.35, 0.3, 0.2] }, 'out'], [0.5, { all: [0, 0.2, -0.1, -1.25, 0.6, 0.15] }, 'in'], [0.64, { all: [0, 0.3, -0.12, -1.15, 0.7, 0.1] }, 'out'], [0.8, { all: [0, 0.18, -0.12, -1.42, 0.75, 0.1] }, 'in']] }, rise: { keys: [[0, { all: [0, 0.18, -0.12, -1.42, 0.75, 0.1] }], [0.7, { all: [0, 0.15, 0, 0.1, 0, 0] }], [1.1]] } };
export const HANGING = { ...DRIFTING, ...DROPPED };
/** Many small bodies: they spread, pour over somebody, go round them and come back. */
export const TEEMING = {
  bite: { hit: 0.42, hits: [0.42, 0.62], keys: [[0], [0.24, { all: [0, 0, -0.22, 0, 0, 0], squash: [-0.2] }], [0.42, { all: [0, 0.06, 0.6, 0, 0.7, 0], squash: [0.12] }, 'in'], [0.72, { all: [0, 0.04, 0.72, 0, 3.6, 0], squash: [-0.08] }, 'line'], [1, { all: [0, 0, 0.3, 0, TAU, 0], squash: [0.1] }, 'out'], [1.001, { all: [0, 0, 0.3, 0, 0, 0] }, 'line'], [1.35]] },
  slam: { hit: 0.62, keys: [[0], [0.36, { all: [0, 0.22, -0.1, 0, -1.2, 0], squash: [-0.55] }], [0.62, { all: [0, 0, 0.62, 0, 1, 0], squash: [0.3] }, 'in'], [0.8, { squash: [0.12] }], [1.35]] },
};
TEEMING.die = { hold: 1, keys: [[0], [0.16, { squash: [-0.35], all: [0, 0, -0.1, 0, 0.3, 0] }, 'out'], [0.6, { squash: [0.7], all: [0, 0, 0, 0, 0.9, 0] }, 'in'], [1.1, { squash: [1.15] }]] };
TEEMING.pounce = TEEMING.slam;
/** Something heavy with no give: it rocks back and drives its weight in. */
export const RAMMING = {
  bite: { hit: 0.42, keys: [[0], [0.28, { all: [0, 0, -0.2, -0.22, 0, 0], neck: [-0.15, 0, 0] }], [0.42, { all: [0, 0.03, 0.5, 0.34, 0, 0], neck: [0.2, 0, 0] }, 'in'], [0.52, { all: [0, 0, 0.44, -0.08, 0, 0] }, 'out'], [0.64, { all: [0, 0, 0.42, 0.04, 0, 0] }], [1.1]] },
  slam: { hit: 0.66, shake: 1, keys: [[0], [0.24, { all: [0, 0, -0.08, -0.12, -0.2, 0] }], [0.46, { all: [0, 0.42, 0.2, -0.3, 0.1, 0] }, 'out'], [0.66, { all: [0, 0, 0.42, 0.16, 0, 0] }, 'in'], [0.76, { all: [0, 0.03, 0.4, -0.06, 0, 0.05] }, 'out'], [0.88, { all: [0, 0, 0.38, 0, 0, 0] }], [1.35]] },
};
RAMMING.pounce = RAMMING.slam;
/** A sword nobody holds: it levels itself and stabs, or goes round in a cut. */
export const WIELDED = {
  bite: { hit: 0.42, keys: [[0], [0.28, { all: [0, 0.5, -0.2, -1.35, 0, 0], squash: [0] }], [0.42, { all: [0, 0.46, 0.95, -1.6, 0, 0] }, 'in'], [0.54, { all: [0, 0.46, 0.88, -1.56, 0, 0.3] }, 'out'], [0.72, { all: [0, 0.5, 0.3, -1.2, 0, 0] }], [1.15]] },
  slam: { hit: 0.56, keys: [[0], [0.32, { all: [0, 0.55, 0.05, -1.3, -1.3, 0] }], [0.56, { all: [0, 0.4, 0.5, -1.62, 0.3, 0] }, 'in'], [0.74, { all: [0, 0.45, 0.35, -1.5, 4.4, 0] }, 'line'], [0.92, { all: [0, 0.3, 0.1, -0.7, TAU, 0] }, 'out'], [0.921, { all: [0, 0.3, 0.1, -0.7, 0, 0] }, 'line'], [1.3]] },
  dodge: DRIFTING.dodge, ...DROPPED,
};
WIELDED.pounce = WIELDED.slam;
/** Guns on a mount: every shot knocks them back. */
export const FIRING = {
  spit: { hit: 0.32, hits: [0.32, 0.46, 0.6], keys: [[0], [0.24, { neck: [0.04, 0, 0] }], ...[0.32, 0.46, 0.6].flatMap((t) => [[t, { hip: [0, 0, 0], neck: [0.04, 0, 0] }], [t + 0.03, { hip: [0, 0, -0.07], neck: [-0.14, 0, 0] }, 'out']]), [0.85, { hip: [0, 0, 0], neck: [0, 0, 0] }], [1.05]] },
  bite: RAMMING.bite, slam: RAMMING.slam,
};
export const FLYING_GUN = { ...FIRING, ...DROPPED, dodge: DRIFTING.dodge, die: { hold: 1, keys: [[0], [0.16, { all: [0, 0.1, -0.2, -0.3, 0.4, 0.3] }, 'out'], [0.55, { all: [0, -0.24, 0, 0.35, 2.6, 0.4] }, 'in'], [0.68, { all: [0, -0.1, 0.06, 0.1, 3, 0.3] }, 'out'], [0.84, { all: [0, -0.27, 0.08, 0.2, 3.1, 0.42] }, 'in']] }, rise: { keys: [[0, { all: [0, -0.27, 0.08, 0.2, 3.1, 0.42] }], [0.7, { all: [0, 0.1, 0, 0, 0, 0] }], [1.1]] } };
/** What big winged beasts do instead: they sink onto their bellies */
const flat = { hip: [0, -0.42, 0], hips: [0.02, 0, 0.06], chest: [0.05, 0, -0.04], tail: [0.12, 0.1, 0], fl: [0.16, 0, 0.3, 0, 0], fr: [0.2, 0, 0.22, 0, 0], bl: [0.16, 0, -0.1, 0.2, 0], br: [0.14, 0, 0.12, 0, 0] };
export const HEAVY = {
  die: { hold: 1, shake: 1, hit: 0.8, keys: [[0], [0.25, { hip: [0, 0, -0.12], hips: [-0.2, 0, 0.06], chest: [-0.12, 0, 0], neck: [-0.5, 0.2, 0.1], head: [-0.5, 0.1, 0], jaw: [1], wing: [0.7, 0.6] }, 'out'], [0.8, { ...flat, neck: [0.5, 0.2, 0], head: [-0.1, 0, 0], wing: [-0.1, 0.4], jaw: [0.7] }, 'in'], [0.95, { hip: [0, -0.4, 0], neck: [0.42, 0.25, 0] }, 'out'], [1.35, { hip: [0, -0.43, 0], neck: [0.98, 0.3, 0.12], head: [-0.62, 0.1, 0.25], wing: [-0.42, 0.5], jaw: [0.35] }, 'in']] },
  rise: { keys: [[0, { ...flat, neck: [0.98, 0.3, 0.12], head: [-0.62, 0.1, 0.25], wing: [-0.42, 0.5] }], [0.6, { neck: [0, 0, 0], head: [0, 0, 0], wing: [0.3, 0.4] }], [1.3]] },
};
/** birds and bats: feet drawn up under them when they leave the ground */
const tucked = { fl: [0, 0.16, -0.14, 0.9, 1], fr: [0, 0.16, -0.14, 0.9, 1] }, down = { fl: [0, 0, 0, 0, 0], fr: [0, 0, 0, 0, 0] };
export const WINGED = {
  bite: { hit: 0.34, keys: [[0, { wing: [0, -1] }], [0.2, { hips: [-0.15, 0, 0], neck: [-0.4, 0, 0], jaw: [0.6], wing: [0.3, -0.3] }], [0.34, { hip: [0, -0.1, 0.14], hips: [0.4, 0, 0], neck: [0.55, 0, 0], head: [-0.3, 0, 0], jaw: [0], wing: [0.6, 0.2], fr: [0, 0, 0.2, 0, 0] }, 'in'], [0.5, { neck: [0.3, 0, 0] }], [0.95, { wing: [0, -1], hip: [0, 0, 0], hips: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0], ...down }]] },
  /** up into the air, feet first */
  claw: { hit: 0.62, keys: [[0, { wing: [0, -1] }], [0.18, { hip: [0, -0.18, 0], hips: [0.2, 0, 0], wing: [0.9, 0.4] }], [0.36, { ...tucked, all: [0, 0.75, 0.1, 0, 0, 0], hip: [0, 0, 0], hips: [-0.1, 0, 0], wing: [-0.6, 0.8] }, 'out'], [0.46, { all: [0, 0.85, 0.2, 0, 0, 0], hips: [-0.55, 0, 0], wing: [0.9, 0.7], neck: [0.3, 0, 0], jaw: [0.8] }], [0.62, { all: [0, 0.55, 0.6, 0, 0, 0], hips: [-0.75, 0, 0], neck: [0.5, 0, 0], wing: [-0.3, 0.9], fl: [0.05, 0.3, 0.42, -0.5, 1], fr: [0.05, 0.3, 0.46, -0.5, 1] }, 'in'], [0.8, { ...tucked, all: [0, 0.75, 0.4, 0, 0, 0], hips: [-0.1, 0, 0], neck: [0, 0, 0], jaw: [0], wing: [0.8, 0.6] }], [0.96, { all: [0, 0.45, 0.15, 0, 0, 0], wing: [-0.5, 0.8] }], [1.15, { ...down, all: [0, 0, 0, 0, 0, 0], hip: [0, -0.12, 0], hips: [0.1, 0, 0], wing: [0.5, 0.2] }], [1.4, { hip: [0, 0, 0], hips: [0, 0, 0], wing: [0, -1] }]] },
  /** climbs, folds its wings and falls on the foe */
  pounce: { hit: 0.78, keys: [[0, { wing: [0, -1] }], [0.14, { hip: [0, -0.18, 0], wing: [0.9, 0.4] }], [0.5, { ...tucked, all: [0, 1.5, -0.2, 0, 0, 0], hip: [0, 0, 0], hips: [-0.1, 0, 0], wing: [-0.6, 0.9] }, 'out'], [0.6, { all: [0, 1.5, -0.1, 0.5, 0, 0], wing: [0.6, -0.5] }], [0.78, { all: [0, 0.35, 0.8, 0.75, 0, 0], neck: [-0.3, 0, 0], jaw: [0.7], wing: [0.9, 0.1], fl: [0.05, 0.1, 0.3, -0.3, 1], fr: [0.05, 0.1, 0.34, -0.3, 1] }, 'in'], [1, { ...tucked, all: [0, 1, 0.5, -0.2, 0, 0], neck: [0, 0, 0], jaw: [0], wing: [-0.6, 0.9] }, 'out'], [1.2, { all: [0, 0.5, 0.2, 0, 0, 0], wing: [0.8, 0.6] }], [1.4, { ...down, all: [0, 0, 0, 0, 0, 0], hip: [0, -0.12, 0], wing: [0.2, 0.2] }], [1.65, { hip: [0, 0, 0], hips: [0, 0, 0], wing: [0, -1] }]] },
  roar: { hit: 0.4, shout: [0.35, 1], keys: [[0, { wing: [0, -1] }], [0.36, { hip: [0, 0.03, 0], hips: [-0.15, 0, 0], neck: [-0.15, 0, 0], head: [-0.15, 0, 0], jaw: [1], wing: [0.5, 0.8] }, 'out'], [0.7, { wing: [0.3, 0.9], jaw: [0.6] }], [0.85, { wing: [0.6, 0.8], jaw: [1] }], [1.4, { wing: [0, -1], hips: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0], jaw: [0], hip: [0, 0, 0] }]] },
  die: { hold: 1, keys: [[0, { wing: [0, -1] }], [0.14, { hips: [-0.4, 0, 0.1], neck: [-0.4, 0, 0], wing: [0.7, 0.6], jaw: [0.9] }, 'out'], [0.65, { all: [0, 0.27, 0.1, 1.35, 0, 0], hip: [0, -0.35, 0], hips: [0, 0, 0], neck: [-0.1, 0.4, 0], wing: [0.35, 0.3], ...tucked, jaw: [0.4] }, 'in'], [0.95, { all: [0, 0.2, 0.1, 1.5, 0, 0], neck: [-0.25, 0.7, 0], head: [0, 0.3, 0], wing: [0.1, 0.2] }, 'out']] },
  hurt: { keys: [[0, { wing: [0, -1] }], [0.09, { hip: [0, -0.04, -0.1], hips: [-0.35, 0, 0.1], neck: [-0.2, 0.3, 0], jaw: [0.8], wing: [0.6, 0.3] }, 'out'], [0.26, { hips: [0.2, 0, 0], neck: [0.2, 0, 0], wing: [0.3, 0] }], [0.55, { wing: [0, -1], hip: [0, 0, 0], hips: [0, 0, 0], neck: [0, 0, 0], jaw: [0] }]] },
};
/** What moves a person makes become, for a creature without hands */
/** eight legs in the air: onto the back, `top` heights up */
export const ONTO_BACK = (top) => ({ die: { hold: 1, keys: [[0], [0.16, { hip: [0, 0.05, -0.1], hips: [-0.35, 0, 0.2], many: feet([0, 0.5, 0]), jaw: [1] }, 'out'], [0.6, { all: [0, top + 0.15, 0, 0, 0, 2.6], hip: [0, 0, 0], hips: [0, 0, 0], many: curl(0.5) }], [0.78, { all: [0, top - 0.02, 0, 0, 0, 3.05], many: curl(0.62) }, 'in'], [1.15, { all: [0, top, 0, 0, 0, 3.14], many: curl(0.76), jaw: [0.2] }]] }, rise: { keys: [[0, { all: [0, top, 0, 0, 0, 3.14], many: curl(0.76) }], [0.35, { all: [0, top + 0.2, 0, 0, 0, 1.6], many: curl(0.4) }], [0.6, { all: [0, 0, 0, 0, 0, 0], many: curl(0) }, 'in'], [1]] } });
/** the tail does the work: it whips over the back, and falls behind the body at the end */
const SPLAYED = { hip: [0, -0.13, 0], hips: [0, 0, 0], many: feet([0.12, 0, 0]), tail: [0, 0.22, -4.6] };
export const STINGING = {
  sting: { hit: 0.44, keys: [[0], [0.27, { hip: [0, -0.04, -0.1], hips: [0.04, 0, 0], tail: [0.05, 0, -1.3], jaw: [0.7] }], [0.44, { all: [0, 0, 0.5, 0, 0, 0], hip: [0, 0.05, 0.12], hips: [0.16, 0, 0], tail: [-0.3, 0, 2.9], jaw: [0.2] }, 'in'], [0.56, { tail: [-0.28, 0, 2.7] }], [1.05]] },
  die: { hold: 1, keys: [[0], [0.18, { hip: [0, 0.06, -0.08], hips: [-0.22, 0.1, 0.08], many: feet([0, 0.4, 0]), tail: [-0.2, 0, 1.6], jaw: [1] }, 'out'], [0.5, { ...SPLAYED, tail: [0, 0.1, -1.5], jaw: [0.5] }, 'in'], [0.85, { tail: [0, 0.2, -4.7] }, 'in'], [0.95, { tail: [0, 0.21, -4.3] }, 'out'], [1.1, { tail: [0, 0.22, -4.6], jaw: [0.25] }, 'in']] },
  rise: { keys: [[0, SPLAYED], [0.5, { tail: [0, 0, 0.8] }], [1]] },
};
const ALIKE = { attack: 'bite', shoot: 'spit', bolt: 'cast', nova: 'roar', shout: 'roar', rally: 'howl', bless: 'cast', mend: 'cast', touch: 'cast', gather: 'cast', point: 'roar', fall: 'die', cheer: 'howl', drink: 'eat', punch: 'claw', slash: 'claw', smash: 'slam', throw: 'spit' };

const filled = new Map();
/** the moves of one kind of body: its own first, then the shared ones */
const moveOf = (rig, name) => rig.moves?.[name] ?? OWN[rig.kind]?.[name] ?? MOVES[name] ?? (ALIKE[name] ? OWN[rig.kind]?.[ALIKE[name]] ?? MOVES[ALIKE[name]] : null);
function lines(rig, name) { const move = moveOf(rig, name), id = move, had = filled.get(id); if (had) return had; const at = rest(), K = []; let now = rest(); for (const [t, q, how] of move.keys) { now = q ? put(mix(rest(), now, now, 0), q) : mix(rest(), at, at, 0); K.push([t, now, EASE[how ?? 'ease']]); } const L = { K, end: K.at(-1)[0], move }; filled.set(id, L); return L; }
export const beastLasts = (rig, name) => (moveOf(rig, name) ? lines(rig, name).end : 0);
/** The pose of a move, t seconds in. */
export function beastMoment(out, rig, name, t) {
  const { K, end, move } = lines(rig, name); if (move.loop) t %= end; t = min(t, end); let i = 1; while (i < K.length - 1 && K[i][0] < t) i++;
  const [t0, a] = K[i - 1], [t1, b, e] = K[i], u = clamp((t - t0) / max(1e-6, t1 - t0)); mix(out, a, b, e(u));
  for (const f of FEET) { const d = hypot(b[f][0] - a[f][0], b[f][2] - a[f][2]); if (d > 0.05 && a[f][1] < 0.04 && b[f][1] < 0.04 && !b[f][4]) out[f][1] += min(0.12, d * 0.35) * sin(PI * e(u)); }
  return out;
}

/** What is stiff topples instead of melting. What flies, swims or hovers: held off the ground (high, in heights), its feet drawn up, its wings beating (flap, beats a
 *  second), its tail swinging as it goes (swim). It comes down when it falls or sleeps. */
function aloft(p, rig, t, name, u = 1) {
  if (rig.stiff) { p.squash[0] *= 0.1; p.hip[1] *= 0.45; if (!rig.roots && (name === 'die' || name === 'rise')) { const k = name === 'die' ? min(1, u) ** 2 : 1 - min(1, u); p.all[1] += 0.2 * k; p.all[3] -= 1.42 * k; p.squash[0] = 0; } }
  const a = rig.air; if (!a) return p;
  const off = name === 'die' || name === 'sleep' ? min(1, u) ** 2 : name === 'rise' ? 1 - min(1, u) : 0, up = 1 - off;
  p.all[1] += up * (a.high + (a.bob ?? 0.05) * sin(t * (a.slow ?? 1.9)));
  if (rig.twoLegs && up > 0.3) for (const f of ['fl', 'fr']) if (!p[f][4]) p[f] = [0, 0.16 * up, -0.14 * up, 0.9 * up, 1];
  if (rig.kind === 'many') for (let i = 0; i < 24; i += 3) { p.many[i] -= 0.22 * up; p.many[i + 1] += (0.12 + 0.03 * sin(t * 3 + i)) * up; p.many[i + 2] -= 0.12 * up; }
  if (a.flap && up > 0.05) { const b = sin(t * a.flap * TAU); p.wing = [p.wing[0] * 0.5 + (0.15 + (a.sweep ?? 0.62) * b) * up, p.wing[1] * off + (0.45 - 0.25 * b) * up]; p.all[1] -= 0.035 * b * up; }
  if (a.swim) { p.wave = [t * a.swim, a.sway ?? 1]; p.hips[1] += 0.07 * sin(t * a.swim * TAU + 1.2) * up; p.head[1] -= 0.05 * sin(t * a.swim * TAU + 1.2) * up; }
  return p;
}
/** Drives one creature: how fast it goes, how it stands, and the move it is in the middle of. The same calls as motion.js Mover. */
/** What carries on when the rest stops, from the hips out to the tip of the tail: [how tight, how soon it settles]. */
const LOOSE = { hips: [32, 0.65], chest: [30, 0.6], neck: [26, 0.52], head: [28, 0.5], tail: [11, 0.34], swell: [16, 0.5], squash: [20, 0.3], reach: [24, 0.5], wing: [22, 0.55] };

export class BeastMover {
  constructor(rig) { this.rig = rig; this.held = 'none'; this.ready = false; this.t = Math.random() * 9; this.stride = 0; this.go = 0; this.run = 0; this.now = rest(); this.aim = rest(); this.pace = null; this.was = rest(); this.next = rest(); this.tmp = rest(); this.tmp2 = rest(); this.fade = 1; this.over = 0.12; this.move = null; this.rest = null; }
  has(name) { return !!moveOf(this.rig, name); }
  play(name, { speed = 1, after, hit, done, over = 0.1 } = {}) { const m = moveOf(this.rig, name); if (!m) return 0; mix(this.was, this.now, this.now, 0); this.fade = 0; this.over = over; this.move = { name, m, t: 0, speed, hit, done, hits: [...(m.hits ?? [m.hit ?? 1e9])] }; if (after !== undefined) this.rest = after; return beastLasts(this.rig, name) / speed; }
  keep(name) { if (this.rest === name) return; this.rest = name; if (!this.move) { mix(this.was, this.now, this.now, 0); this.fade = 0; this.over = 0.25; } }
  /** speed: how fast it goes over the ground, in its own unscaled size */
  update(dt, speed = 0) {
    this.t += dt; const P = this.next, { rig } = this, fast = speed > rig.h * 2.6;
    this.go += ((speed > 0.05 ? 1 : 0) - this.go) * min(1, dt * 11); this.run += ((fast ? 1 : 0) - this.run) * min(1, dt * 7);
    if (speed > 0.05) { const w = cycleOf(rig, 'walk'), r = cycleOf(rig, 'run'); this.stride += (speed * dt) / (w + (r - w) * this.run); }
    const X = this.move;
    if (X) { const before = X.t; X.t += dt * X.speed; while (X.hits.length && X.t >= X.hits[0] && before <= X.hits[0]) { X.hits.shift(); X.hit?.(); } beastMoment(P, rig, X.name, X.t); if (X.t >= beastLasts(rig, X.name) && !X.m.loop) { if (!X.m.hold || this.rest) this.move = null; X.done?.(); X.done = null; } }
    else if (this.rest && moveOf(rig, this.rest)) beastMoment(P, rig, this.rest, moveOf(rig, this.rest).loop ? this.t : 99);
    else IDLE[rig.kind](put(mix(P, REST, REST, 0), {}), this.t, rig);
    if (this.go > 0.01 && !X && !(this.rest && this.rest !== 'guard')) { const G = GO[rig.kind](mix(this.tmp, REST, REST, 0), rig, 'walk', this.stride); if (this.run > 0.01) mix(G, G, GO[rig.kind](mix(this.tmp2, REST, REST, 0), rig, 'run', this.stride), this.run); mix(P, P, G, soft(min(1, this.go))); }
    this.fade = min(1, this.fade + dt / this.over); if (rig.air || rig.stiff) { const m = X?.name ?? this.rest, len = X && beastLasts(rig, X.name); aloft(P, rig, this.t, m, X ? min(1, X.t / (len * 0.55)) : 1); } if (this.fade < 1) mix(this.aim, this.was, P, soft(this.fade)); else mix(this.aim, P, P, 0); const N = this.swing(dt); N.shut = [this.eyes(X?.name ?? this.rest, X?.t ?? 9)]; return N;
  }
  /** How far its eyes are closed. Snakes, insects and machines have no lids. */
  eyes(doing, t) { const { rig } = this; if (rig.stiff || rig.kind === 'many' || rig.kind === 'coil') return 0; return doing === 'die' ? min(1, t / 0.4) : doing === 'sleep' ? 1 : doing === 'hurt' ? (t < 0.35 ? 1 : 0) : doing === 'stunned' ? 0.45 : blink(this); }
  /** Follows the pose with some give, instead of being in it at once. Beating wings keep their own time, and what is made of iron does not bend. */
  swing(dt) {
    const N = this.now, A = this.aim, set = !this.pace || dt <= 0 || dt > 0.3 || this.rig.stiff; this.pace ??= Object.fromEntries(Object.keys(LOOSE).map((k) => [k, REST[k].map(() => 0)]));
    const n = Math.ceil(dt / 0.012), h = dt / n;
    for (const k of KEYS) {
      const a = A[k], o = N[k], L = k === 'wing' && this.rig.air ? null : LOOSE[k];
      if (set || !L) { for (let i = 0; i < o.length; i++) o[i] = a[i]; if (L) this.pace[k].fill(0); continue; }
      const v = this.pace[k], [w, z] = L;
      for (let i = 0; i < o.length; i++) for (let j = 0; j < n; j++) { v[i] += ((a[i] - o[i]) * w * w - 2 * z * w * v[i]) * h; o[i] += v[i] * h; }
    }
    return N;
  }
}
/** One picture out of a move (t in seconds), a gait (t: how far round) or standing still. */
export const beastPose = (rig, name, t) => aloft(GAITS[name] ? GO[rig.kind](rest(), rig, name, t) : moveOf(rig, name) ? beastMoment(rest(), rig, name, t) : IDLE[rig.kind](rest(), t, rig), rig, t, name, min(1, t / (0.55 * beastLasts(rig, name) || 1)));
export { Stand as BeastStand };

