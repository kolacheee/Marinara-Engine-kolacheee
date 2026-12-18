// Settlement landmarks and decorations, each piece by piece from the kit: churches, castles, halls, walls with towers and
// gates, palisades, market stalls, ports (quay, piers, moored boats, lighthouse), mills, mines, shrines, mage towers, ruins.
import * as THREE from 'three';
import { Frame, box, gable, hip, cyl, spire, windows } from './kit.js';
import { hash2 } from './noise.js';
import * as STY from './styles.js';
import { tagMarks } from './landmarks.js';

const ROOFW = (winter, k) => (winter ? 'roof_snow' : k);

export function church(K, F, w, d, big, rank, winter) {
  // nave along x, tower at the west end (x-), apse east
  const h = big ? .75 : .5, tw = big ? .42 : .3, th = big ? 1.5 : 1.0;
  box(K, F, 'limestone', w - tw, h, d, tw / 2, 0, 0);
  gable(K, F, ROOFW(winter, big ? 'roof_slate' : 'roof_brown'), w - tw, d, h - .02, 1.0, .04, 'limestone');
  // aisles on a cathedral: lower lean-tos either side
  if (big) for (const sz of [1, -1]) { box(K, F, 'limestone', w - tw - .2, h * .6, .22, tw / 2, 0, sz * (d / 2 + .1)); box(K, F, ROOFW(winter, 'roof_slate'), w - tw - .2, .04, .26, tw / 2, h * .6, sz * (d / 2 + .11)); }
  cyl(K, F, 'limestone', d * .5, d * .5, h * .9, w / 2, 0, 0, 8);                 // apse
  spire(K, F, ROOFW(winter, big ? 'roof_slate' : 'roof_brown'), d * .52, .3, w / 2, h * .9, 0, 8);
  box(K, F, 'limestone', tw, th, tw, -w / 2 + tw / 2, 0, 0);                       // tower
  box(K, F, 'wallstone', tw + .04, .05, tw + .04, -w / 2 + tw / 2, th, 0);
  spire(K, F, ROOFW(winter, 'roof_slate'), tw * .62, big ? 1.0 : .6, -w / 2 + tw / 2, th + .05, 0, 4);
  if (big) { box(K, F, 'limestone', tw * .9, th * .8, tw * .9, -w / 2 + tw / 2, 0, d / 2 - tw * .1); }
  // lancet windows down the nave
  const n = Math.round((w - tw) / .22);
  for (let i = 0; i < n; i++) for (const sz of [1, -1]) box(K, F, i % 3 ? '#2a2a34' : '#3a2e24!e', .05, h * .45, .02, -w / 2 + tw + (i + .5) * (w - tw) / n, h * .25, sz * (d / 2 + .005));
  box(K, F, '#2a2a34', .07, .14, .02, -w / 2 + tw / 2, th * .72, tw / 2 + .005);
}

export function hall(K, F, w, d, winter) {
  box(K, F, 'wallstone', w, .22, d, 0, -.05, 0);              // arcaded ground floor
  for (let i = 0; i < 4; i++) box(K, F, '#20202a', .12, .13, .02, -w / 2 + (i + .5) * w / 4, 0, d / 2 + .003);
  box(K, F, 'plaster_cream', w, .3, d, 0, .17, 0);
  for (const sx of [-1, 1]) box(K, F, 'beam', .04, .3, .04, sx * (w / 2 - .01), .17, d / 2 - .01);
  gable(K, F, ROOFW(winter, 'roof_terra'), w, d, .47, 1.0, .05, 'plaster_cream');
  box(K, F, 'plaster_cream', .18, .5, .18, 0, .45, 0);           // a little clock turret
  spire(K, F, ROOFW(winter, 'roof_slate'), .14, .3, 0, .95, 0, 4);
  windows(K, F, w, .17, 1, .3, d / 2 + .005, 4, 2);
}

export function castle(K, F, sz, big, rank, winter) {
  const half = sz / 2, wh = big ? .7 : .55;
  // curtain wall square with corner towers
  for (const [x, z, w, d] of [[0, -half, sz, .16], [0, half, sz, .16], [-half, 0, .16, sz], [half, 0, .16, sz]]) { box(K, F, 'wallstone', w, wh, d, x, 0, z); merlons(K, F, w, d, x, wh, z); }
  for (const sx of [-1, 1]) for (const sz2 of [-1, 1]) { cyl(K, F, 'wallstone', .2, .2, wh + .35, sx * half, 0, sz2 * half, 10); spire(K, F, ROOFW(winter, 'roof_slate'), .26, .4, sx * half, wh + .35, sz2 * half, 10); }
  // gatehouse on the south wall
  box(K, F, 'wallstone', .45, wh + .25, .3, 0, 0, half); box(K, F, '#1e1a18', .18, .26, .02, 0, 0, half + .155); merlons(K, F, .45, .3, 0, wh + .25, half);
  // keep: a tall block with a roof and a flag
  const kw = big ? .95 : .6, kh = big ? 1.7 : 1.2;
  box(K, F, 'wallstone', kw, kh, kw * .85, -.15, 0, -.15); merlons(K, F, kw, kw * .85, -.15, kh, -.15);
  if (big) { hip(K, F, ROOFW(winter, 'roof_slate'), kw * .7, kw * .6, kh + .02, .45); cyl(K, F, 'wallstone', .18, .18, kh + .5, .2, 0, -.45, 10); spire(K, F, ROOFW(winter, 'roof_slate'), .24, .55, .2, kh + .5, -.45, 10); }
  cyl(K, F, 'iron', .012, .012, .5, -.15, kh + (big ? .4 : 0), -.15, 4);
  box(K, F, rank >= 4 ? 'cloth_red' : 'cloth_teal', .22, .14, .01, -.04, kh + (big ? .7 : .3), -.15);
  // a great hall inside the court
  if (big) { box(K, F, 'limestone', .9, .45, .45, .3, 0, .35); gable(K, F, ROOFW(winter, 'roof_slate'), .9, .45, .43, 1, .04, 'limestone'); windows(K, F, .9, .0, 1, .4, .35 + .23, 4, 1); }
}
function merlons(K, F, w, d, x, y, z) {
  const along = w > d, L = along ? w : d, n = Math.floor(L / .14);
  for (let i = 0; i < n; i += 2) { const t = -L / 2 + (i + .5) * L / n; box(K, F, 'wallstone', along ? .07 : w + .01, .07, along ? d + .01 : .07, along ? x + t : x, y, along ? z : z + t); }
}

// ---- walls round a town: the footprint's outline, smoothed and set in, towers along it, gates where streets cross
function outline(W, s, inset, square = false) {
  const own = W.own, UW = W.UW, idx = s.index;
  // drop one-unit arms (units with at most one footprint neighbour), so the wall doesn't run out round a spur
  const keep = new Set(s.units.map(([x, z]) => x + ',' + z));
  for (let it = 0; it < 4; it++) for (const k of [...keep]) { const [x, z] = k.split(',').map(Number);
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dz]) => keep.has((x + dx) + ',' + (z + dz))).length <= 1) keep.delete(k); }
  const inS = (x, z) => keep.has(x + ',' + z) && own[z * UW + x] === idx;
  if (square) {   // eastern towns: one rectangle, if it hugs the footprint and holds no water or other town
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (const k of keep) { const [x, z] = k.split(',').map(Number); x0 = Math.min(x0, x); z0 = Math.min(z0, z); x1 = Math.max(x1, x + 1); z1 = Math.max(z1, z + 1); }
    // water inside the rectangle is fine (the wall stops at the shore and starts again: QC r3, a ragged outline
    // fallback zig-zagged through the houses); another town inside it is not
    let ok = keep.size >= (x1 - x0) * (z1 - z0) * .55, wet = 0;
    for (let z = z0; ok && z < z1; z++) for (let x = x0; x < x1; x++) { const o2 = own[z * UW + x]; if (o2 >= 0 && o2 !== idx) { ok = false; break; } if (W.isWater(x + .5, z + .5)) wet++; }
    if (ok && wet > (x1 - x0) * (z1 - z0) * .35) ok = false;
    if (ok) { const i = Math.min(inset, .06), R = [[x0 + i, z0 + i], [x1 - i, z0 + i], [x1 - i, z1 - i], [x0 + i, z1 - i]]; s._square = [x0, z0, x1, z1]; return R; }
  }
  // eastern towns that cannot take a rectangle: the footprint closed twice over (bays and notches two units deep
  // filled, on free dry land), so the wall runs in long straight stretches round the houses rather than in and out
  // between them (QC r3)
  let inK = inS;
  if (square) {
    const free = (x, z) => { const o2 = own[z * UW + x]; return (o2 < 0 || o2 === idx) && !W.isWater(x + .5, z + .5); };
    let cur = new Set([...keep].filter((k) => { const [x, z] = k.split(',').map(Number); return own[z * UW + x] === idx; }));
    const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let it = 0; it < 2; it++) { const nx = new Set(cur); for (const k of cur) { const [x, z] = k.split(',').map(Number); for (const [dx, dz] of N4) if (free(x + dx, z + dz)) nx.add((x + dx) + ',' + (z + dz)); } cur = nx; }
    for (let it = 0; it < 2; it++) { const nx = new Set(); for (const k of cur) { const [x, z] = k.split(',').map(Number); if (N4.every(([dx, dz]) => cur.has((x + dx) + ',' + (z + dz)) || !free(x + dx, z + dz))) nx.add(k); } cur = nx; }
    for (const k of keep) { const [x, z] = k.split(',').map(Number); if (own[z * UW + x] === idx) cur.add(k); }
    keep.clear(); for (const k of cur) keep.add(k); inK = (x, z) => keep.has(x + ',' + z);
  }
  const edges = new Map();
  for (const k of keep) { const [x, z] = k.split(',').map(Number);
    if (!inK(x, z - 1)) edges.set(`${x},${z}`, [x + 1, z]);            // north edge, west->east
    if (!inK(x + 1, z)) edges.set(`${x + 1},${z}`, [x + 1, z + 1]);
    if (!inK(x, z + 1)) edges.set(`${x + 1},${z + 1}`, [x, z + 1]);
    if (!inK(x - 1, z)) edges.set(`${x},${z + 1}`, [x, z]);
  }
  // chain into loops (a vertex shared by two edges: pick any), keep the longest
  let bestLoop = [];
  const used = new Set();
  for (const k of edges.keys()) { if (used.has(k)) continue; const loop = []; let cur = k;
    while (!used.has(cur) && edges.has(cur)) { used.add(cur); const [x, z] = cur.split(',').map(Number); loop.push([x, z]); const nx = edges.get(cur); cur = `${nx[0]},${nx[1]}`; }
    if (loop.length > bestLoop.length) bestLoop = loop; }
  let P = bestLoop;
  for (let it = 0; it < (square ? 1 : 3); it++) { const o = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } P = o; }
  // inset toward the inside (loop runs with the inside on the right in x-east z-south: normal = (-dz, dx))
  return P.map((p, i) => { const a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; return [p[0] - tz * inset, p[1] + tx * inset]; });
}
function resample(P, step) {
  const out = []; let acc = 0;
  for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (acc <= L) { const t = acc / L; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); acc += step; } acc -= L; }
  return out;
}
export function walls(W, s, K, o) {
  const P = resample(o.ring ? o.ring : outline(W, s, .32, !!o.style?.squareWalls), .25), F = new Frame(0, o.y0, 0, 0), n = P.length;
  if (n < 8) return;
  // gates: where a main street crosses the wall (a town from its HD-2D plan: the plan's own gates, and where a way comes in)
  const gates = [];
  const gateNear = (x, z, lim) => { let bi = -1, bd = lim; P.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < bd) { bd = d; bi = i; } }); if (bi >= 0 && !gates.some((g) => Math.min(Math.abs(g - bi), n - Math.abs(g - bi)) < 6)) gates.push(bi); };
  for (const [x, z] of o.gatesAt || []) gateNear(x, z, 1);
  // a way that crosses the wall gets a gate where it crosses (inside: ray test against the ring)
  const inRing = (x, z) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  if (o.ring) for (const r of W.roads) for (let i = 0; i < r.pts.length - 1; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1]; if (inRing(ax, az) !== inRing(bx, bz)) gateNear((ax + bx) / 2, (az + bz) / 2, .6); }
  if (!o.ring) for (const st of s.plan.streets) { if (!st.main) continue; const end = st.pts[st.pts.length - 1];
    let bi = -1, bd = 9; P.forEach((p, i) => { const d = Math.hypot(p[0] - end[0], p[1] - end[1]); if (d < bd) { bd = d; bi = i; } });
    // walking in from the street's outer end, the first place it meets the wall (where it crosses, not where it runs alongside)
    walk: for (let j = st.pts.length - 1; j > 0; j--) { const [ax, az] = st.pts[j], [bx, bz] = st.pts[j - 1], L = Math.hypot(bx - ax, bz - az);
      for (let t = 0; t <= L; t += .08) { const qx = ax + (bx - ax) * t / L, qz = az + (bz - az) * t / L;
        let ci = -1, cd = 9; P.forEach((p, i) => { const d = Math.hypot(p[0] - qx, p[1] - qz); if (d < cd) { cd = d; ci = i; } });
        if (cd < .3) { bi = ci; bd = cd; break walk; } } }
    if (bi >= 0 && bd < 1.2 && !gates.some((g) => Math.min(Math.abs(g - bi), n - Math.abs(g - bi)) < 6)) gates.push(bi); }
  // any street or way that still crosses the wall where no gate stands gets one (a lane through a wall reads as a bug)
  const crossings = [...(s.plan?.streets || []).map((st) => st.pts), ...(o.ring ? [] : W.roads.map((r) => r.pts))];
  for (const pts of crossings) for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    if (inRing(ax, az) !== inRing(bx, bz)) gateNear((ax + bx) / 2, (az + bz) / 2, .8); }
  s._gates = gates.map((g) => P[g]);
  const nearGate = (i) => gates.some((g) => Math.min(Math.abs(g - i), n - Math.abs(g - i)) <= 2);
  if (o.style?.walls) return o.style.walls(W, s, K, o, P, gates, nearGate);
  const wh = o.rank >= 3 ? .62 : .48, th = .15, key = o.rank >= 3 ? 'wallstone' : 'towerstone';
  for (let i = 0; i < n; i++) { if (nearGate(i)) continue; const a = P[i], b = P[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) + .02, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const y = Math.min(W.heightAt(a[0], a[1]), W.heightAt(b[0], b[1])) - o.y0;
    const f = new Frame((a[0] + b[0]) / 2, o.y0 + y - .05, (a[1] + b[1]) / 2, -ang); box(K, f, key, L, wh + .05, th, 0, 0, 0);
    if (i % 2 === 0) box(K, f, key, .08, .07, th + .02, 0, wh + .05, 0); }
  // towers every ~2.25 units and at the gates
  const every = 9;
  for (let i = 0; i < n; i += every) { if (nearGate(i)) continue; const [x, z] = P[i], f = new Frame(x, W.heightAt(x, z) - .05, z, 0);
    cyl(K, f, key, .2, .19, wh + .3, 0, 0, 0, 10); spire(K, f, ROOFW(o.winter, 'roof_slate'), .25, .36, 0, wh + .3, 0, 10); }
  for (const g of gates) { const a = P[(g - 2 + n) % n], b = P[(g + 2) % n], [x, z] = P[g], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), f = new Frame(x, W.heightAt(x, z) - .05, z, -ang);
    for (const sx of [-1, 1]) { box(K, f, key, .32, wh + .45, .34, sx * .32, 0, 0); hip(K, f, ROOFW(o.winter, 'roof_slate'), .32, .34, wh + .45, .24); }
    box(K, f, key, .36, .22, .3, 0, wh + .05, 0); box(K, f, '#1c1816', .3, .02, .3, 0, 0, 0); }
}
export function palisade(W, s, K, o) {
  const P = resample(outline(W, s, .18), .12), n = P.length;
  for (let i = 0; i < n; i++) { const [x, z] = P[i]; if (W.roadDist(x, z) < .1 || (s.plan && s.plan.sd && s.plan.sd[s.plan.li(x, z)] < .25)) continue;
    const f = new Frame(x, W.heightAt(x, z) - .05, z, 0); cyl(K, f, 'bark', .045, .04, .42 + hash2(i, 3, 9) * .08, 0, 0, 0, 5); }
}

// ---- inside the footprint: market stalls, wells, inns
// a medieval stall: a wooden counter, two posts, a cloth awning (red, teal or linen by i)
function medStall(K, f, i) {
  box(K, f, 'wood', .26, .1, .16, 0, 0, 0); for (const sx of [-1, 1]) box(K, f, 'wood', .02, .22, .02, sx * .12, 0, -.07);
  box(K, f, ['cloth_red', 'cloth_teal', 'cloth_linen'][i % 3], .3, .025, .22, 0, .22, -.02);
}
export function inside(W, s, K, o) {
  const { M, R } = o, ST = o.style || {};
  s._dec = { fits: o.fits, mark: o.mark };   // kept for the pass outside (after the houses), which fills leftover ground
  // a ring of stalls round the square; each style brings its own stall (style.stall) and what stands between (style.marketFill)
  const mk = o.tags.has('market') || o.tags.has('night_market');
  if (ST.stalls === 'market' ? mk : ST.stalls !== false && (o.rank >= 2 || mk)) {
    const n = o.rank >= 2 ? 4 + o.rank * 2 : 3, stall = ST.stall || medStall, pr = s.plan.plazaR || .7, [sw, sd] = ST.stallSize || [.32, .26];
    const free = (x, z, a, w, d) => !o.fits || o.fits(x, z, w, d, a, .01, -9);
    for (let i = 0; i < n; i++) { let a = i / n * 6.283 + R() * .3, r = pr * (.45 + R() * .35), x = M[0] + Math.cos(a) * r, z = M[1] + Math.sin(a) * r;
      // clear of the landmarks on the square: nudge round the ring, else leave the stall out
      let k = 0; while (k < 6 && !free(x, z, a, sw, sd)) { k++; a += (k % 2 ? 1 : -1) * k * .12; r = pr * (.5 + (k % 3) * .15); x = M[0] + Math.cos(a) * r; z = M[1] + Math.sin(a) * r; }
      if (k >= 6) continue;
      o.mark?.(x, z, sw, sd, a, .01); stall(K, new Frame(x, o.y0, z, -a), i, R, o.winter);
      if (ST.marketFill) { const b = a + 3.1416 / n, q = r * (.9 + (i % 2) * .25), fx = M[0] + Math.cos(b) * q, fz = M[1] + Math.sin(b) * q;
        if (free(fx, fz, b, .14, .14)) { o.mark?.(fx, fz, .14, .14, b, .01); ST.marketFill(K, new Frame(fx, o.y0, fz, -b), i, R, o.winter); } }
    }
  }
  // the market gate (or a street gate where there's no market) goes up after the houses, where a main street enters the square
  if (ST.marketGate) s._mouthGate = mk ? 'marketGate' : ST.streetGate ? 'streetGate' : null;
  // the market cross or a well in the middle
  { const f = new Frame(M[0], o.y0, M[1], 0); if (o.style?.centre) o.style.centre(K, new Frame(M[0], o.y0, M[1], -(s.plan.mainAng || 0)), o.winter); else if (o.rank >= 2) { box(K, f, 'wallstone', .22, .06, .22, 0, 0, 0); box(K, f, 'wallstone', .06, .36, .06, 0, .06, 0); box(K, f, 'wallstone', .18, .05, .05, 0, .3, 0); }
    else { cyl(K, f, 'wallstone', .1, .1, .1, 0, 0, 0, 8); for (const sx of [-1, 1]) box(K, f, 'wood', .02, .22, .02, sx * .08, 0, 0); box(K, f, ROOFW(o.winter, 'roof_thatch'), .22, .03, .16, 0, .22, 0); } }
}

// ---- outside the footprint: ports, mills, mines, shrines, towers, ruins
function boatHull(len, beam, depth) {
  const sh = new THREE.Shape(); sh.moveTo(-len / 2, -beam * .35); sh.quadraticCurveTo(-len * .1, -beam * .55, len * .25, -beam * .45); sh.quadraticCurveTo(len * .45, -beam * .2, len / 2, 0);
  sh.quadraticCurveTo(len * .45, beam * .2, len * .25, beam * .45); sh.quadraticCurveTo(-len * .1, beam * .55, -len / 2, beam * .35); sh.lineTo(-len / 2, -beam * .35);
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, depth, 0);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < depth / 2) { p.setX(i, p.getX(i) * .82); p.setZ(i, p.getZ(i) * .6); }
  g.computeVertexNormals(); return g;
}
export function boat(K, x, z, ang, size = 1, sail = true, seed = 0) {
  const F = new Frame(x, -.03, z, -ang), g = boatHull(.55 * size, .2 * size, .1 * size); K.push('wood', F.apply(g));
  const d = new THREE.BoxGeometry(.4 * size, .01, .13 * size); d.translate(0, .1 * size, 0); K.push('board', F.apply(d));
  if (sail) { const m = new THREE.CylinderGeometry(.008, .01, .5 * size, 4); m.translate(0, .1 * size + .25 * size, 0); K.push('wood', F.apply(m));
    const s = new THREE.BoxGeometry(.012, .3 * size, .22 * size); s.rotateY(.2); s.translate(.03, .12 * size + .26 * size, 0); K.push(seed % 3 === 0 ? 'cloth_red' : 'cloth_linen', F.apply(s)); }
}
// where a main street leaves the square: walking out along each main street (the one on the town's main axis first), the
// first place both its sides are built up (a house, a wall or the town's edge within reach); half the street's clear
// width there comes back as hw, so a gate can be sized to stand in the street, not in the houses
function streetMouth(W, s, M, fits) {
  const P = s.plan, pr = P.plazaR || .7, ma = P.mainAng || 0, dA = (a) => Math.abs(Math.atan2(Math.sin(a - ma), Math.cos(a - ma)));
  const occ = (x, z, ang) => W.roadDist(x, z) > .2 && W.riverDist(x, z) > .25 && !W.isWater(x, z) && !fits(x, z, .06, .06, ang, 0, -9, -9);   // a house, a wall or the edge: not just a road or the river
  const mains = P.streets.filter((t) => t.main && t.pts.length > 1).map((t) => ({ t, a: Math.atan2(t.pts[1][1] - t.pts[0][1], t.pts[1][0] - t.pts[0][0]) })).sort((a, b) => dA(a.a) - dA(b.a));
  for (const { t } of mains) {
    let run = 0, first = null;
    for (let q = 0; q < t.pts.length - 1; q++) { const [ax, az] = t.pts[q], [bx, bz] = t.pts[q + 1], L = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bz - az, bx - ax), nx = -Math.sin(ang), nz = Math.cos(ang);
      for (let u = 0; u < L; u += .05) { const x = ax + (bx - ax) * u / L, z = az + (bz - az) * u / L, r = Math.hypot(x - M[0], z - M[1]);
        if (r < pr + .25) continue; if (r > pr + 2.2) break;
        const side = (sg) => { for (const off of [.16, .22, .3, .38, .46, .56, .66]) if (occ(x + nx * sg * off, z + nz * sg * off, ang)) return off; return 0; };
        const a = side(1), b = side(-1);
        // built up on both sides for a stretch (not one corner poking in), with room for the posts: the gate stands at its start
        if (a && b && Math.min(a, b) >= .3) { if (!run) first = { x, z, ang, hw: Math.min(a, b) }; else first.hw = Math.min(first.hw, a, b); if (++run >= 4) { const back = .1; return { ...first, x: first.x - Math.cos(ang) * back, z: first.z - Math.sin(ang) * back }; } }
        else run = 0; } } }
  // nowhere built up close enough: on the main street at the square's edge, square to the street
  const t = mains[0]?.t; if (!t) return null;
  const [ax, az] = t.pts[0], [bx, bz] = t.pts[1], ang = Math.atan2(bz - az, bx - ax);
  return { x: M[0] + Math.cos(ang) * (pr + .15), z: M[1] + Math.sin(ang) * (pr + .15), ang, hw: .4 };
}
export function outside(W, s, K, o) {
  const { R, tags } = o;
  const port = (tags.has('port') || tags.has('harbor') || tags.has('river_port')) && s.shore;
  // keep boats and mills off the walls: a walled town's footprint (its wall stands just inside it) or any footprint
  const ownAt = (x, z) => W.own[Math.floor(z) * W.UW + Math.floor(x)];
  const nearOwn = (x, z, r, walledOnly) => { for (let dx = -r; dx <= r + 1e-6; dx += .25) for (let dz = -r; dz <= r + 1e-6; dz += .25) { if (dx * dx + dz * dz > r * r) continue; const k = ownAt(x + dx, z + dz);
    if (k >= 0 && (!walledOnly || W.settlements?.find((q) => q.index === k)?.plan?.walled)) return true; } return false; };
  // a hull of length len at (x, z) heading ang sits wholly on open water, clear of any town wall
  const afloat = (x, z, ang, len, beam = .2) => { const ca = Math.cos(ang), sa = Math.sin(ang);
    for (const t of [-.5, -.25, 0, .25, .5]) for (const q of [-.5, .5]) { const px = x + ca * t * len - sa * q * beam, pz = z + sa * t * len + ca * q * beam; if (!W.isWater(px, pz) || W.heightAt(px, pz) > -.06) return false; }
    return !nearOwn(x, z, .45, true); };
  const boatFn = o.style?.boat || boat;
  if (port) {
    // piers from the footprint's waterside units straight out over the water
    const cands = [];
    for (const [ux, uz] of s.units) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (W.own[(uz + dz) * W.UW + ux + dx] === s.index) continue;
      // walk out from the footprint's edge over the shore to the water
      let x = ux + .5 + dx * .5, z = uz + .5 + dz * .5, k = 0; while (k < 12 && !(W.isWater(x, z) && W.heightAt(x, z) < -.05)) { x += dx * .2; z += dz * .2; k++; }
      if (k >= 12) continue;
      let L = 0; while (L < 2.6 && W.isWater(x + dx * (L + .3), z + dz * (L + .3)) && W.heightAt(x + dx * (L + .3), z + dz * (L + .3)) < -.15) L += .2;
      if (L >= 1) cands.push([x - dx * .25, z - dz * .25, dx, dz, L, k * .2]);
    }
    // quay: a stone edge along every waterside unit
    // piers only where the town meets the water directly, all of one length per town
    const PL = 1.1 + o.rank * .3, pc = cands.filter((c) => c[5] <= (s.plan?.walled ? 1.2 : .5) && c[4] >= PL * .8);
    const want = Math.min(pc.length, 1 + o.rank), piers = [];
    const he = s.plan?.harbourEnd; if (he && pc.length) piers.push(pc.reduce((a, b) => (Math.hypot(b[0] - he[0], b[1] - he[1]) < Math.hypot(a[0] - he[0], a[1] - he[1]) ? b : a)));   // the harbour street's wharf first
    for (let t = 0; t < pc.length * 3 && piers.length < want; t++) { const c = pc[Math.floor(R() * pc.length)]; if (piers.some((p) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 2)) continue; piers.push(c); }
    // a harbour's first wharf lines up with the harbour street's end (slid along the quay, within its unit)
    if (he && piers.length && o.style?.harbour) { const [x, z, dx, dz] = piers[0], off = Math.max(-.38, Math.min(.38, (he[0] - x) * -dz + (he[1] - z) * dx)); piers[0] = [x - dz * off, z + dx * off, ...piers[0].slice(2), piers[0]]; }
    // quay: a stone edge along every waterside unit (modern quays flush with the ground; where a wharf's road crosses, a gap)
    for (const c of cands) { const [x, z, dx, dz, , gap] = c; if (gap > .5) continue; const f = new Frame(x, -.25, z, dx ? Math.PI / 2 : 0), hgt = (o.style?.harbour ? .27 : .45) + W.heightAt(x - dx * .3, z - dz * .3), key = o.style?.stoneKey || 'wallstone';
      const pw = o.style?.harbour ? piers.find((p) => p === c || p[6] === c) : null;
      if (!pw) { box(K, f, key, 1.02, hgt, .14, 0, 0, 0); continue; }
      const off = (pw[0] - x) * -dz + (pw[1] - z) * dx, lx = dx ? -dx * off : -dz * off;   // the wharf's place along the quay, in the quay frame's x
      for (const [u0, u1] of [[-.51, lx - .47], [lx + .47, .51]]) if (u1 - u0 > .03) box(K, f, key, u1 - u0, hgt, .14, (u0 + u1) / 2, 0, 0); }
    piers.forEach(([x, z, dx, dz, L], i) => {
      L = Math.min(L, PL); const ang = Math.atan2(dz, dx), f = new Frame(x, 0, z, -ang), back = (piers[i][5] || 0) + .3;
      if (o.style?.harbour) { o.style.harbour(K, f, L, back, R, o.rank, i, W.heightAt(x - dx * (back + .4), z - dz * (back + .4))); return; }
      if (o.style?.pier) o.style.pier(K, f, L, back, R, o.rank, i, o.winter);
      else { box(K, f, 'board', L + back, .04, .22, (L - back) / 2, .1, 0);
        for (let t = .2; t < L; t += .35) for (const sz of [-1, 1]) cyl(K, f, 'wood', .022, .022, .55, t, -.4, sz * .1, 5); }
      // boats moored along it, on open water and clear of the walls (slid out along the pier until they are)
      for (const sz of [1, -1]) if (R() < .8) { const size = .8 + o.rank * .12, len = .55 * size, t0 = .4 + R() * .4, sail = o.rank >= 2 || R() < .5;
        for (let t = t0; t <= 1.05; t += .1) { const bx = x + dx * (L * t) - dz * sz * .26, bz = z + dz * (L * t) + dx * sz * .26;
          if (afloat(bx, bz, ang, len + .1, .2 * size)) { boatFn(K, bx, bz, ang, size, sail, i + (sz > 0 ? 1 : 0)); break; } } }
    });
    // ships at anchor off a city's port, a lighthouse on its point
    // (clear of the piers, the boats on them and each other: a ship is ~1.4 long)
    const PL2 = 1.1 + o.rank * .3, ships = [], offPiers = (x, z, r) => piers.every(([px, pz, dx, dz]) => { const t = Math.max(0, Math.min(PL2, (x - px) * dx + (z - pz) * dz)); return Math.hypot(x - px - dx * t, z - pz - dz * t) > r; });
    if (o.rank >= 2 && cands.length) for (let k = 0; k < o.rank - 1; k++) { const c = cands[Math.floor(R() * cands.length)], dist = 2.5 + R() * 1.5, bx = c[0] + c[2] * dist + (R() - .5), bz = c[1] + c[3] * dist + (R() - .5), ba = R() * 6.28, bs = R();
      if (W.isWater(bx, bz) && W.heightAt(bx, bz) < -.4 && !nearOwn(bx, bz, .9, false) && offPiers(bx, bz, 1.1) && ships.every(([x, z]) => Math.hypot(x - bx, z - bz) > 1.5) && afloat(bx, bz, ba, 1.3, .35)) {
        ships.push([bx, bz]); if (o.style?.ship) o.style.ship(K, bx, bz, ba, .9 + bs * .3); else boat(K, bx, bz, ba, 1.6 + bs * .4, true, k); } }
    if (o.rank >= 3 && cands.length && o.style?.lighthouse !== false) { const c = cands.reduce((a, b) => (b[4] > a[4] ? b : a)); const f = new Frame(c[0] - c[2] * .4, o.y0, c[1] - c[3] * .4, 0);
      W.taken.push([c[0] - c[2] * .4, c[1] - c[3] * .4, .4]); if (typeof o.style?.lighthouse === 'function') o.style.lighthouse(K, f, o.winter); else { cyl(K, f, 'plaster_white', .2, .15, 1.3, 0, 0, 0, 10); cyl(K, f, 'cloth_red', .205, .19, .18, 0, .45, 0, 10); cyl(K, f, '#3a2e24!e', .13, .13, .16, 0, 1.3, 0, 8); spire(K, f, 'cloth_red', .18, .2, 0, 1.46, 0, 10); } }
    if (o.style?.yard && s._dec) o.style.yard(W, s, K, o, s._dec, cands, piers);
  }
  // salvage and gardens in what ground the houses left inside the fence
  if (o.style?.fill && s._dec?.fits) o.style.fill(W, s, K, o, s._dec);
  if (s._mouthGate && s._dec?.fits) { const m = streetMouth(W, s, o.M, s._dec.fits); if (m) o.style[s._mouthGate](K, new Frame(m.x, o.y0, m.z, -(m.ang + Math.PI / 2)), o.winter, m.hw); }
  // a watermill on the river
  if (s.river && o.style?.watermill !== false && R() < .8) {
    let best = null; for (let t = 0; t < 200 && !best; t++) { const a = R() * 6.28, r = 1 + R() * 4, x = o.M[0] + Math.cos(a) * r, z = o.M[1] + Math.sin(a) * r; const d = W.riverDist(x, z); if (d > .25 && d < .6 && W.own[Math.floor(z) * W.UW + Math.floor(x)] < 0 && !nearOwn(x, z, .6, true) && !W.isTaken(x, z, .5)) best = [x, z]; }
    if (best) { const [x, z] = best; W.taken.push([x, z, .5]); let gx = W.riverDist(x + .1, z) - W.riverDist(x - .1, z), gz = W.riverDist(x, z + .1) - W.riverDist(x, z - .1); const ang = Math.atan2(gz, gx), y = W.heightAt(x, z), f = new Frame(x, y - .05, z, -ang + Math.PI / 2);
      if (o.style?.name === 'eastern') { box(K, f, 'plaster_white', .55, .3, .45, 0, 0, 0); STY.eRoof(K, f, 'roof_etile', .55, .45, .3, o.winter, .08); }
      else if (o.style?.name === 'scrap') { box(K, f, 'corr_rust', .5, .3, .4, 0, 0, 0); STY.leanto(K, f, 'corr_grey', .56, .46, .25, .06); }
      else { box(K, f, 'rubble', .55, .32, .45, 0, 0, 0); gable(K, f, ROOFW(o.winter, 'roof_thatch'), .55, .45, .27, 1.1, .06, 'rubble'); }
      const wheel = new THREE.CylinderGeometry(.22, .22, .06, 12); wheel.rotateX(Math.PI / 2); wheel.rotateY(Math.PI / 2); wheel.translate(0, .08, -.28); K.push('wood', f.apply(wheel)); }
  }
  // windmill among the fields
  if (o.style?.turbine) for (let n = 0, t = 0; t < 400 && n < 2 + o.rank; t++) { const a = R() * 6.28, r = 3 + R() * 4, x = o.M[0] + Math.cos(a) * r, z = o.M[1] + Math.sin(a) * r;
    if (W.own[Math.floor(z) * W.UW + Math.floor(x)] >= 0 || W.isWater(x, z) || W.roadDist(x, z) < .5 || W.riverDist(x, z) < .5 || W.isTaken(x, z, .5)) continue;
    if (!['farmland', 'grass', 'plains', 'hills'].includes(W.lookName(x, z))) continue; W.taken.push([x, z, .5]); o.style.turbine(K, x, W.heightAt(x, z), z, R() * .5); n++; }
  if (o.style?.windmill !== false && (tags.has('farmland') || o.rank === 1 && R() < .5)) {
    for (let t = 0; t < 300; t++) { const a = R() * 6.28, r = 2 + R() * 3, x = o.M[0] + Math.cos(a) * r, z = o.M[1] + Math.sin(a) * r;
      if (W.own[Math.floor(z) * W.UW + Math.floor(x)] >= 0 || W.isWater(x, z) || W.roadDist(x, z) < .6 || W.riverDist(x, z) < .6 || W.isTaken(x, z, .6) || nearOwn(x, z, 1.1, false)) continue;   // blades sweep ~.7 round the tower: keep a wall's width clear
      const lk = W.lookName(x, z); if (!['farmland', 'grass', 'plains', 'hills'].includes(lk)) continue;
      W.taken.push([x, z, .6]); windmill(K, x, W.heightAt(x, z), z, R() * .6 - .3, o.winter); break; }
  }
  // a mine in the nearest hill or mountainside
  if (tags.has('mine')) {
    for (let t = 0; t < 400; t++) { const a = R() * 6.28, r = 1.5 + R() * 5, x = o.M[0] + Math.cos(a) * r, z = o.M[1] + Math.sin(a) * r, lk = W.lookName(x, z);
      if ((lk !== 'hills' && lk !== 'mountains') || W.own[Math.floor(z) * W.UW + Math.floor(x)] >= 0 || W.isTaken(x, z, .7)) continue;
      const y = W.heightAt(x, z), gx = W.heightAt(x + .3, z) - W.heightAt(x - .3, z), gz = W.heightAt(x, z + .3) - W.heightAt(x, z - .3); if (Math.hypot(gx, gz) < .15) continue;
      W.taken.push([x, z, .7]); const ang = Math.atan2(-gz, -gx), f = new Frame(x, y - .1, z, -ang + Math.PI / 2);
      box(K, f, 'beam', .05, .32, .05, -.14, 0, 0); box(K, f, 'beam', .05, .32, .05, .14, 0, 0); box(K, f, 'beam', .36, .05, .06, 0, .3, 0); box(K, f, '#121014', .24, .27, .02, 0, 0, -.01);
      const heap = new THREE.ConeGeometry(.35, .22, 7); heap.translate(.55, .11, .3); K.push('#6a6058', f.apply(heap));
      box(K, f, 'wood', .16, .08, .1, -.45, 0, .35); break; }
  }
  // a mage's tower, a ruined tower, a wayside shrine
  // rad: the footprint's half-size, kept clear of water, the streets of built-up ground, roads and towns all round
  const near = (fn, rMin = 2, rMax = 5, rad = .6) => { const ring = [[0, 0], [rad, 0], [-rad, 0], [0, rad], [0, -rad]];
    const bad = (x, z) => ring.some(([dx, dz]) => { const px = x + dx, pz = z + dz, u = Math.floor(pz) * W.UW + Math.floor(px); return W.own[u] >= 0 || W.isWater(px, pz) || W.roadDist(px, pz) < .5; });
    for (let t = 0; t < 300; t++) { const a = R() * 6.28, r = rMin + R() * (rMax - rMin); let x = o.M[0] + Math.cos(a) * r, z = o.M[1] + Math.sin(a) * r;
    // on built-up ground (cyberpunk sprawl) the landmark takes a whole block, centred between its streets, in place of the block's building
    if (W.urb?.[Math.floor(z) * W.UW + Math.floor(x)]) { const bx = Math.floor((x - 2) / 2) * 2 + 3, bz = Math.floor((z - 2) / 2) * 2 + 3, k = (W.urbBlocks || []).findIndex((b) => b.x === bx && b.z === bz);
      if (k < 0 || W.isTaken(bx, bz, .9)) continue; x = bx; z = bz; W.urbBlocks.splice(k, 1); W.taken.push([x, z, .6]); fn(x, W.heightAt(x, z), z); return; }
    if (bad(x, z) || W.own[Math.floor(z) * W.UW + Math.floor(x)] >= 0 || W.isWater(x, z) || W.roadDist(x, z) < .6 || W.riverDist(x, z) < .5 || W.lookName(x, z) === 'mountains' || W.isTaken(x, z, .6)) continue; W.taken.push([x, z, .6]); fn(x, W.heightAt(x, z), z); return; } };
  if (tags.has('mage_tower')) near((x, y, z) => { const f = new Frame(x, y - .05, z, 0); cyl(K, f, 'limestone', .22, .17, 1.7, 0, 0, 0, 8); cyl(K, f, 'limestone', .26, .26, .12, 0, 1.4, 0, 8); spire(K, f, '#4a3a7a', .26, .7, 0, 1.7, 0, 8); box(K, f, '#3a2e24!e', .06, .1, .02, 0, 1.2, .18); });
  if (tags.has('ruin')) near((x, y, z) => { const f = new Frame(x, y - .05, z, R() * 6); ruinTower(K, f, R); });
  if (tags.has('holy_site') || tags.has('temple') && o.rank === 0) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; box(K, f, 'rubble', .1, .3 + (i % 3) * .05, .07, Math.cos(a) * .45, 0, Math.sin(a) * .45, -a); } box(K, f, 'rubble', .22, .08, .14, 0, 0, 0); }, 1.5, 3);
  if (tags.has('crossroads')) near((x, y, z) => { const f = new Frame(x, y - .03, z, 0); box(K, f, 'wallstone', .12, .05, .12, 0, 0, 0); box(K, f, 'wood', .035, .32, .035, 0, .05, 0); box(K, f, 'wood', .16, .03, .03, 0, .28, 0); }, 1.2, 2.5);
  if (tags.has('forest_edge')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 3); for (let i = 0; i < 5; i++) { const g = new THREE.CylinderGeometry(.04, .04, .5, 6); g.rotateZ(Math.PI / 2); g.translate(0, .04 + (i > 2 ? .07 : 0), (i % 3 - 1) * .08); K.push('bark', f.apply(g)); } box(K, f, 'wood', .5, .2, .35, .7, 0, 0); gable(K, f, ROOFW(o.winter, 'roof_brown'), .5, .35, .2, .9, .05, 'wood'); }, 1.5, 3.5);
  tagMarks(K, W, o, tags, R, near);
}
export function windmill(K, x, y, z, ang, winter) {
  const f = new Frame(x, y - .05, z, ang);
  cyl(K, f, 'plaster_white', .22, .16, .8, 0, 0, 0, 8); spire(K, f, winter ? 'roof_snow' : 'roof_thatch', .22, .28, 0, .8, 0, 8);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .4, g = new THREE.BoxGeometry(.06, .55, .01); g.translate(0, .3, 0); g.rotateZ(a); g.translate(0, .72, .2); K.push('cloth_linen', f.apply(g));
    const sp = new THREE.BoxGeometry(.015, .6, .015); sp.translate(0, .3, 0); sp.rotateZ(a); sp.translate(0, .72, .21); K.push('wood', f.apply(sp)); }
}
export function ruinTower(K, f, R) {
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, h = .2 + R() * .7; if (R() < .2) continue; box(K, f, 'rubble', .2, h, .1, Math.cos(a) * .3, 0, Math.sin(a) * .3, -a + Math.PI / 2); }
  for (let i = 0; i < 4; i++) box(K, f, 'rubble', .1 + R() * .08, .06, .08 + R() * .05, (R() - .5) * 1, 0, (R() - .5) * 1, R() * 3);
}
