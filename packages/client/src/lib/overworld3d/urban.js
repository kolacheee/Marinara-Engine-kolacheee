// Urban fabric outside the named settlements: the map's city, slums and industry looks built up as 2x2-unit blocks on a
// street grid (asphalt streets with kerbs in the ground, blocks from the world style's urbanBlock). Plans before the
// ground is made (the streets go into W.street); W.urb marks built units so trees and props keep off them.
import * as THREE from 'three';
import { S } from './worldmap.js';
import { rng, vnoise } from './noise.js';
import { Kit, Frame, matFor, box } from './kit.js';
import { STYLES, styleOf } from './styles.js';

const KINDS = new Set(['city', 'slums', 'industry']);
export function prepare(W) {
  const ST = STYLES[styleOf(W.data.family)]; W.urb = new Uint8Array(W.UW * W.UH); W.urbBlocks = [];
  if (!ST?.urbanBlock) return;
  const byIdx = new Map((W.settlements || []).map((s) => [s.index, s]));
  const inRect = (x, z, r, pad) => { const ca = Math.cos(r.ang), sa = Math.sin(r.ang), dx = x - r.x, dz = z - r.z, u = dx * ca + dz * sa, v = -dx * sa + dz * ca; return Math.abs(u) <= r.w / 2 + pad && Math.abs(v) <= r.d / 2 + pad; };
  const unitKind = (ux, uz) => { const x = ux + .5, z = uz + .5, o = W.own[uz * W.UW + ux];
    if (W.isWater(x, z) || W.riverDist(x, z) < .5) return null;
    if (o >= 0) {   // a grid-built town (cyberpunk): its units become city blocks, round its square and landmarks
      const s = byIdx.get(o); if (!ST.gridTown || !s?.plan) return null; const P = s.plan;
      for (const [cx, cz] of [[ux, uz], [ux + 1, uz], [ux, uz + 1], [ux + 1, uz + 1], [x, z]]) if (Math.hypot(cx - P.M[0], cz - P.M[1]) < P.plazaR + .35 || P.reserved.some((r) => inRect(cx, cz, r, .25))) return null;
      return s.rank >= 2 ? 'city' : s.rank === 1 ? 'city' : 'slums'; }
    const k = W.lookName(x, z); if (KINDS.has(k)) return k;
    if (ST.gridTown && W.ownDist && !['mountains', 'marsh', 'sea', 'lake'].includes(k)) { const od = W.ownDist(x, z);
      if (od < 3) return 'city';   // the sprawl closes round a grid-built town
      // and runs on past it as slums and industrial blocks, a ragged edge that reaches further in some directions
      const bx = Math.floor(x / 2) * 2 + 1, bz = Math.floor(z / 2) * 2 + 1;
      if (od < 11 + 13 * vnoise(bx * .11, bz * .11, 417)) return vnoise(bx * .07, bz * .07, 418) > .63 ? 'industry' : 'slums'; }
    return null; };
  for (let bz = 2; bz < W.UH - 3; bz += 2) for (let bx = 2; bx < W.UW - 3; bx += 2) {
    const ks = [unitKind(bx, bz), unitKind(bx + 1, bz), unitKind(bx, bz + 1), unitKind(bx + 1, bz + 1)];
    if (ks.some((k) => !k)) {   // a grid-built town's own units left open (its square, a way through, a landmark): dress them as a lit plaza
      if (ST.gridTown) for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const ux = bx + dx, uz = bz + dz, o = W.own[uz * W.UW + ux];
        if (o >= 0 && byIdx.get(o)?.plan && !W.isWater(ux + .5, uz + .5)) (W.urbOpen ||= []).push([ux + .5, uz + .5]); }
      continue; }
    // the ground under the block's streets (all four units), buildings only clear of the overworld's ways
    for (let j = bz * S; j < (bz + 2) * S; j++) for (let i = bx * S; i < (bx + 2) * S; i++) {
      const x = (i + .5) / S, z = (j + .5) / S, fx = x % 2, fz = z % 2, d = Math.min(fx, 2 - fx, fz, 2 - fz);
      W.street[j * W.NW + i] = Math.min(W.street[j * W.NW + i], d < .45 ? d : 3.85); }
    const cx = bx + 1, cz = bz + 1;
    if (W.roadDist(cx, cz) < (W.own[bz * W.UW + bx] >= 0 ? .55 : 1.15)) continue;
    for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) W.urb[(bz + dz) * W.UW + bx + dx] = 1;
    // height: a downtown of tall towers round a big town's square, falling off with distance
    let tall = 0; for (const s of W.settlements || []) if (s.plan && s.rank >= 2) { const d = Math.hypot(cx - s.plan.M[0], cz - s.plan.M[1]), r = 2.5 + s.rank * 1.6; if (d < r) tall = Math.max(tall, (1 - d / r) * s.rank / 4); }
    W.urbBlocks.push({ x: cx, z: cz, kind: ks[0], tall });
  }
}
export async function build(W, o) {
  const ST = STYLES[styleOf(W.data.family)];
  if (!ST?.urbanBlock || !W.urbBlocks.length) return null;
  const K = new Kit({ low: W.low }), group = new THREE.Group();
  for (const b of W.urbBlocks) { const R = rng((b.x * 7919) ^ (b.z * 104729) ^ W.seed); ST.urbanBlock(K, new Frame(b.x, W.heightAt(b.x, b.z), b.z, 0), b.kind, R, b.tall); }
  for (const [x, z] of W.urbOpen || []) { const R = rng((x * 131) ^ (z * 977) ^ W.seed), y = W.heightAt(x, z);
    if (W.roadDist(x, z) < .3) continue;
    const s = (W.settlements || []).find((q) => q.plan && Math.hypot(x - q.plan.M[0], z - q.plan.M[1]) < q.plan.plazaR + .6); if (s) continue;
    if (ST.lamp) for (const [lx, lz] of [[-.35, -.35], [.35, .35]]) if (W.roadDist(x + lx, z + lz) > .2) ST.lamp(K, new Frame(x + lx, y, z + lz, R() * 6.28));
    if (ST.marketFill) for (let i = 0; i < 3; i++) { const px = x + (R() - .5) * .6, pz = z + (R() - .5) * .6; if (W.roadDist(px, pz) > .25) ST.marketFill(K, new Frame(px, y + .05, pz, R() * 6.28), i, R); }
  }
  if (ST.skyway) skyways(W, K);
  group.add(K.mesh((key) => matFor(key, o.night)));
  console.log('urban blocks', W.urbBlocks.length);
  return { group };
}

// Elevated highways over the longest street lines of the urban fabric (one each way): a deck on pillars set in the
// street, glowing edge strips, lane lights and traffic. Only over runs where a built block borders the street.
function skyways(W, K) {
  const urb = (x, z) => x >= 0 && z >= 0 && x < W.UW && z < W.UH && W.urb[z * W.UW + x];
  const runs = [];
  for (const axis of [0, 1]) {
    const N = axis ? W.UH : W.UW, M = axis ? W.UW : W.UH;
    for (let c = 2; c < M - 2; c += 2) {
      let a = -1;
      for (let t = 0; t <= N; t++) {
        const on = t < N && (axis ? urb(c - 1, t) || urb(c, t) : urb(t, c - 1) || urb(t, c));
        if (on && a < 0) a = t;
        if (!on && a >= 0) { if (t - a >= 8) runs.push({ axis, c, a, b: t }); a = -1; }
      }
    }
  }
  const byLen = (ax) => runs.filter((r) => r.axis === ax).sort((p, q) => (q.b - q.a) - (p.b - p.a));
  const pick = [0, 1].map((ax) => byLen(ax)[0]).filter(Boolean);
  // a monorail on the next-longest lines (not beside a highway)
  for (const ax of [0, 1]) { const m = byLen(ax).find((r) => !pick.some((q) => q.axis === r.axis && Math.abs(q.c - r.c) < 6)); if (m) monorail(W, K, m); }
  for (const r of pick) {
    const at = (t) => r.axis ? [r.c, t] : [t, r.c];
    let top = 0; for (let t = r.a; t <= r.b; t += .5) { const [x, z] = at(t); top = Math.max(top, W.heightAt(x, z)); }
    const y = top + 1.5;
    const seg = (t0, t1, key, w, h, dy, off = 0) => { const [x0, z0] = at(t0), [x1, z1] = at(t1);
      box(K, new Frame((x0 + x1) / 2 + (r.axis ? off : 0), 0, (z0 + z1) / 2 + (r.axis ? 0 : off), r.axis ? Math.PI / 2 : 0), key, Math.abs(t1 - t0), h, w, 0, y + dy, 0); };
    seg(r.a, r.b, '#30303a', .46, .07, -.07);
    seg(r.a, r.b, '#1c1c24', .5, .025, -.1);
    for (const s of [-1, 1]) { seg(r.a, r.b, '#4a4a56', .02, .05, 0, s * .23);
      for (let t = r.a + .1; t < r.b - .1; t += .3) seg(t, t + .06, s < 0 ? '#c02aa0!c' : '#2ac0d0!c', .014, .012, .05, s * .23); }
    seg(r.a, r.b, '#e8e0a0', .012, .003, 0, 0);
    for (let t = r.a + .5; t < r.b; t += 1.25) { const [x, z] = at(t), g = W.heightAt(x, z);
      box(K, new Frame(x, 0, z, 0), '#3a3a44', .12, y - .07 - g + .1, .12, 0, g - .1, 0);
      box(K, new Frame(x, 0, z, r.axis ? Math.PI / 2 : 0), '#3a3a44', .2, .06, .5, 0, y - .13, 0); }
    // traffic: car bodies with head/tail lights, both directions
    const R = rng(r.c * 131 + r.a * 17 + W.seed);
    for (let t = r.a + .3; t < r.b - .3; t += .35 + R() * .9) for (const s of [-1, 1]) { if (R() < .45) continue;
      const tt = t + R() * .3, [x, z] = at(tt), off = s * .11, cf = new Frame(x + (r.axis ? off : 0), 0, z + (r.axis ? 0 : off), r.axis ? Math.PI / 2 : 0);
      box(K, cf, ['#5a5a6a', '#2a2a36', '#8a2a4a', '#d8d8e0'][Math.floor(R() * 4)], .12, .035, .06, 0, y, 0);
      box(K, cf, '#fff0c0!c', .012, .014, .052, s * .062, y + .01, 0); box(K, cf, '#ff3020!c', .012, .014, .052, -s * .062, y + .01, 0); }
    console.log('skyway', r.axis ? 'n-s' : 'e-w', 'at', r.c, r.a, r.b);
  }
}

function monorail(W, K, r) {
  const at = (t) => r.axis ? [r.c, t] : [t, r.c], rot = r.axis ? Math.PI / 2 : 0;
  let top = 0; for (let t = r.a; t <= r.b; t += .5) { const [x, z] = at(t); top = Math.max(top, W.heightAt(x, z)); }
  const y = top + 2.4; console.log('monorail', r.axis ? 'n-s' : 'e-w', 'at', r.c, r.a, r.b);
  const seg = (t0, t1, key, w, h, dy) => { const [x0, z0] = at(t0), [x1, z1] = at(t1); box(K, new Frame((x0 + x1) / 2, 0, (z0 + z1) / 2, rot), key, Math.abs(t1 - t0), h, w, 0, y + dy, 0); };
  seg(r.a, r.b, '#9aa4b4', .09, .08, -.08);
  for (let t = r.a + .2; t < r.b - .2; t += .5) seg(t, t + .1, '#5affc0!c', .1, .01, -.085);
  for (let t = r.a + .6; t < r.b; t += 1.9) { const [x, z] = at(t), g = W.heightAt(x, z);
    box(K, new Frame(x, 0, z, 0), '#6a7080', .08, y - .08 - g + .1, .08, 0, g - .1, 0); box(K, new Frame(x, 0, z, rot), '#6a7080', .1, .05, .26, 0, y - .13, 0); }
  // a train: three cars with a lit window strip
  const R = rng(r.c * 977 + W.seed), t0 = r.a + 1 + R() * Math.max(1, r.b - r.a - 4);
  for (let i = 0; i < 3; i++) { const [x, z] = at(t0 + i * .5), F = new Frame(x, 0, z, rot);
    box(K, F, '#e8ecf0', .46, .13, .13, 0, y, 0); for (const s of [-1, 1]) box(K, F, '#7affff!c', .38, .03, .005, 0, y + .07, s * .066); }
}
