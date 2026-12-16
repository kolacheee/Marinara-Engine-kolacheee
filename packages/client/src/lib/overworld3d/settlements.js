// Settlements as 3D models: each grown on its own footprint (worldmap), planned from its rank and tags: main streets
// where its ways come in, meeting at a market; a street grid through towns and cities; houses fronting the streets,
// built piece by piece (body, timber, gable roof, chimney, windows) so no two read alike; church, walls with towers and
// gates, a keep or castle; and decorations by kind (ports, mills, mines, temples...) from decor.js.
import * as THREE from 'three';
import { S, C } from './worldmap.js';
import { hash2, vnoise, rng, strSeed } from './noise.js';
import { Kit, Frame, box, gable, hip, cyl, spire, windows, matFor } from './kit.js';
import * as decor from './decor.js';
import { STYLES, styleOf } from './styles.js';

const PLASTER = ['plaster_cream', 'plaster_white', 'plaster_ochre', 'plaster_rose'];

// ---------------- planning (runs before the ground is built: streets go into the ground's fields)
export function prepare(W) {
  W.street = new Float32Array(W.NW * W.NH).fill(9);
  // spots claimed by models outside footprints (mills, towers, lighthouses...): later props keep clear
  W.taken = []; W.isTaken = (x, z, r = 0) => W.taken.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + r);
  for (const s of W.settlements) if (s.units.length) planOne(W, s);
}

function planOne(W, s) {
  const R = rng(strSeed(s.id) ^ (W.seed * 7)), rank = Math.min(4, s.rank);
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  for (const [ux, uz] of s.units) { x0 = Math.min(x0, ux); z0 = Math.min(z0, uz); x1 = Math.max(x1, ux + 1); z1 = Math.max(z1, uz + 1); }
  x0 -= 2; z0 -= 2; x1 += 2; z1 += 2;
  const L = { x0, z0, w: (x1 - x0) * S, h: (z1 - z0) * S };
  const N = L.w * L.h, inside = new Uint8Array(N);
  const li = (x, z) => { const i = Math.floor((x - x0) * S), j = Math.floor((z - z0) * S); return i < 0 || j < 0 || i >= L.w || j >= L.h ? -1 : j * L.w + i; };
  for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const x = x0 + (i + .5) / S, z = z0 + (j + .5) / S; inside[j * L.w + i] = W.own[Math.floor(z) * W.UW + Math.floor(x)] === s.index ? 1 : 0; }
  // distance inside the footprint to its edge (units), two-pass chamfer
  const dIn = new Float32Array(N); for (let k = 0; k < N; k++) dIn[k] = inside[k] ? 99 : 0;
  const a = 1 / S, b = 1.414 / S;
  for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const k = j * L.w + i; if (!dIn[k]) continue; let v = dIn[k];
    if (i > 0) v = Math.min(v, dIn[k - 1] + a); if (j > 0) { v = Math.min(v, dIn[k - L.w] + a); if (i > 0) v = Math.min(v, dIn[k - L.w - 1] + b); if (i < L.w - 1) v = Math.min(v, dIn[k - L.w + 1] + b); } dIn[k] = v; }
  for (let j = L.h - 1; j >= 0; j--) for (let i = L.w - 1; i >= 0; i--) { const k = j * L.w + i; if (!dIn[k]) continue; let v = dIn[k];
    if (i < L.w - 1) v = Math.min(v, dIn[k + 1] + a); if (j < L.h - 1) { v = Math.min(v, dIn[k + L.w] + a); if (i < L.w - 1) v = Math.min(v, dIn[k + L.w + 1] + b); if (i > 0) v = Math.min(v, dIn[k + L.w - 1] + b); } dIn[k] = v; }
  const din = (x, z) => { const k = li(x, z); return k < 0 ? 0 : dIn[k]; };
  // the market: the most inward point near the centre
  let M = s.centre, best = -1;
  for (let j = 0; j < L.h; j += 2) for (let i = 0; i < L.w; i += 2) { const k = j * L.w + i; if (!inside[k]) continue; const x = x0 + (i + .5) / S, z = z0 + (j + .5) / S;
    const v = Math.min(dIn[k], 2.2 + rank * .4) - Math.hypot(x - s.centre[0], z - s.centre[1]) * .25; if (v > best) { best = v; M = [x, z]; } }
  const ST = STYLES[styleOf(W.data.family)];
  // a town pressed against a bigger walled one doesn't wall itself (two walls side by side read as one broken fort)
  const byIdx = new Map(W.settlements.map((q) => [q.index, q]));
  let crowded = false;
  for (const [ux, uz] of s.units) { for (let dz = -2; dz <= 2 && !crowded; dz++) for (let dx = -2; dx <= 2; dx++) { const o = W.own[(uz + dz) * W.UW + ux + dx], q = o >= 0 && o !== s.index ? byIdx.get(o) : null;
    if (q && (q.rank > s.rank || (q.rank === s.rank && q.units.length > s.units.length))) { crowded = true; break; } } if (crowded) break; }
  const walled = !ST?.noWalls && rank >= 2 && s.units.length >= 30 && !crowded, walledPre = walled;
  const margin = walled ? .55 : .12;
  // ---- main streets: each way that ends here comes in from the footprint's edge to the market
  const streets = [];
  const entries = [];
  // ways from here outward: those that end here, and those that pass through (split at the point nearest the market)
  const outs = [];
  for (const road of W.roads) {
    if (road.from === s.id || road.to === s.id) { outs.push(road.from === s.id ? road.pts : [...road.pts].reverse()); continue; }
    if (!road.pts.some((p) => din(p[0], p[1]) > .2)) continue;
    let m = 0; road.pts.forEach((p, i) => { if (Math.hypot(p[0] - M[0], p[1] - M[1]) < Math.hypot(road.pts[m][0] - M[0], road.pts[m][1] - M[1])) m = i; });
    outs.push(road.pts.slice(m), road.pts.slice(0, m + 1).reverse());
  }
  for (const pts of outs) {
    if (pts.length < 2) continue;
    // the gate goes where the way LAST leaves the footprint (a way can wander in and out along the edge)
    let k = 0; for (let i = 0; i < pts.length - 1; i++) if (din(pts[i][0], pts[i][1]) > 0 || Math.hypot(pts[i][0] - M[0], pts[i][1] - M[1]) < 1) k = i;
    if (k > 0 && din(pts[k][0], pts[k][1]) <= 0) k = Math.max(0, k - 1);
    const out = pts[Math.min(pts.length - 1, k + 1)];
    const inner = pts.slice(0, k + 2).filter((p, i) => i > 0 && din(p[0], p[1]) > .3);
    const path = [M, ...inner.filter((p) => Math.hypot(p[0] - M[0], p[1] - M[1]) > 1.2)];
    for (let i = Math.max(1, k - 3); i <= k; i++) if (!path.includes(pts[i]) && Math.hypot(pts[i][0] - M[0], pts[i][1] - M[1]) > 1.2) path.push(pts[i]);   // the way's own last stretch, so the gate sits where it is drawn
    path.push(out);
    // the way itself (outside) then runs into this street; only one street per direction
    const ang = Math.atan2(out[1] - M[1], out[0] - M[0]);
    if (entries.some((e) => Math.abs(((e.ang - ang + 9.42) % 6.28) - 3.14) < .5)) continue;
    entries.push({ ang, at: out }); streets.push({ pts: path, hw: rank >= 2 ? .22 : .18, main: true });
  }
  if (!streets.length) { const ang = R() * 3.14; const r = 1 + rank; streets.push({ pts: [[M[0] - Math.cos(ang) * r, M[1] - Math.sin(ang) * r], M, [M[0] + Math.cos(ang) * r, M[1] + Math.sin(ang) * r]], hw: .2, main: true }); }
  // ---- a harbour street (modern ports): from the centre straight to the waterfront, where the first wharf goes
  let harbourEnd = null;
  if (ST?.harbour && s.shore && ((s.tags || []).includes('harbor') || (s.tags || []).includes('port'))) {
    const [hx, hz] = s.shore.dir, l = Math.hypot(hx, hz) || 1, ux = hx / l, uz = hz / l; let t = 0;
    while (t < 20 && din(M[0] + ux * (t + .5), M[1] + uz * (t + .5)) > .2) t += .5;
    if (t > 1) { harbourEnd = [M[0] + ux * (t + .3), M[1] + uz * (t + .3)]; streets.push({ pts: [M, harbourEnd], hw: .22, main: true }); } }
  // ---- landmark sites reserved before the grid, so streets run round them: a castle off the centre, a church by the market
  const tags = new Set(s.tags || []), reserved = [];
  const inRect = (x, z, r, pad = 0) => { const ca = Math.cos(r.ang), sa = Math.sin(r.ang), dx = x - r.x, dz = z - r.z, u = dx * ca + dz * sa, v = -dx * sa + dz * ca; return Math.abs(u) <= r.w / 2 + pad && Math.abs(v) <= r.d / 2 + pad; };
  const mainD = (x, z) => { let d = 9; for (const st of streets) for (let q = 0; q < st.pts.length - 1; q++) { const [ax, az] = st.pts[q], [bx, bz] = st.pts[q + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-6; let t = ((x - ax) * dx + (z - az) * dz) / l2; t = Math.max(0, Math.min(1, t)); d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t) - st.hw); } return d; };
  const siteOk = (x, z, w, d, ang, edge) => { const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let u = -w / 2; u <= w / 2 + 1e-6; u += .2) for (let v = -d / 2; v <= d / 2 + 1e-6; v += .2) { const px = x + ca * u - sa * v, pz = z + sa * u + ca * v;
      if (din(px, pz) < edge || mainD(px, pz) < .12 || Math.hypot(px - M[0], pz - M[1]) < plazaR0 + .1 || W.isWater(px, pz) || W.riverDist(px, pz) < .3 || reserved.some((r) => inRect(px, pz, r, .25))) return false; }
    return true; };
  const plazaR0 = (rank >= 2 ? .7 + rank * .14 : rank === 1 ? .45 : 0) * (ST?.gridTown ? .55 : 1);
  const mainAng0 = Math.atan2(streets[0].pts[streets[0].pts.length - 1][1] - M[1], streets[0].pts[streets[0].pts.length - 1][0] - M[0]);
  if (rank >= 3 || ((tags.has('keep') || tags.has('border_fort')) && rank >= 1)) {
    const sz = rank === 4 ? 2.3 : rank === 3 ? 1.9 : 1.3; let best = null, bv = -1;
    for (let t = 0; t < 600; t++) { const a = R() * 6.283, r = 1.5 + R() * 7, x = M[0] + Math.cos(a) * r, z = M[1] + Math.sin(a) * r; if (!siteOk(x, z, sz + .3, sz + .3, 0, walledPre ? .5 : .2)) continue; const v = Math.min(r, 4) * .4 + din(x, z) * .3 + R() * .2; if (v > bv) { bv = v; best = [x, z]; } }
    if (best) reserved.push({ kind: 'castle', x: best[0], z: best[1], w: sz, d: sz, ang: 0 });
  }
  const snapA = (a) => (ST?.lot || ST?.squareWalls || ST?.gridTown) ? mainAng0 + Math.round((a - mainAng0) / (Math.PI / 2)) * (Math.PI / 2) : a;   // grid towns: landmarks square to the streets
  if (rank >= 1) { const big = rank >= 3, w = big ? 1.9 : rank === 2 ? 1.25 : .95, d = big ? .8 : .55;
    for (let t = 0; t < 500; t++) { const a = R() * 6.283, r = plazaR0 + d / 2 + .25 + (t / 500) * 4, x = M[0] + Math.cos(a) * r, z = M[1] + Math.sin(a) * r;
      // long side to the market
      const ang = snapA(Math.atan2(M[1] - z, M[0] - x) + Math.PI / 2);
      if (siteOk(x, z, w + .2, d + .2, ang, walledPre ? .5 : .15)) { reserved.push({ kind: 'church', x, z, w, d, ang, big }); break; } } }
  if (rank >= 2) { for (let t = 0; t < 400; t++) { const a = R() * 6.283, r = plazaR0 + .45 + (t / 400) * 2, x = M[0] + Math.cos(a) * r, z = M[1] + Math.sin(a) * r, ang = snapA(Math.atan2(M[1] - z, M[0] - x) + Math.PI / 2);
    if (siteOk(x, z, 1.05, .7, ang, .5)) { reserved.push({ kind: 'hall', x, z, w: .95, d: .6, ang }); break; } } }
  // ---- grid streets (towns and cities): lines on the main street's bearing, every `sp` units, where the footprint is wide enough
  const mainAng = Math.atan2(streets[0].pts[streets[0].pts.length - 1][1] - M[1], streets[0].pts[streets[0].pts.length - 1][0] - M[0]);
  if (rank >= 1) {
    const sp = [0, 3.2, 2.5, 2.15, 2.05][rank], ca = Math.cos(mainAng), sa = Math.sin(mainAng), ext = Math.max(L.w, L.h) / S;
    for (const dir of [0, 1]) for (let o = -ext; o <= ext; o += sp) {
      if (Math.abs(o) < .5) continue;
      const off = o + (hash2(Math.round(o * 10), dir, strSeed(s.id)) - .5) * .5;
      // a line through M offset by `off` across, running along (dir 0: along the main bearing, 1: across it)
      const ux = dir ? -sa : ca, uz = dir ? ca : sa, nx = -uz, nz = ux;
      let run = [];
      const flush = () => { if (run.length > 1 && Math.hypot(run[0][0] - run[run.length - 1][0], run[0][1] - run[run.length - 1][1]) > 1.8) streets.push({ pts: run, hw: rank >= 3 ? .15 : .14 }); run = []; };
      for (let t = -ext; t <= ext; t += .5) { const x = M[0] + nx * off + ux * t, z = M[1] + nz * off + uz * t;
        if (din(x, z) > margin + .45 && !W.isWater(x, z) && !reserved.some((r) => inRect(x, z, r, .35))) run.push([x, z]); else flush(); }
      flush();
      if (rank === 1 && streets.length > 4) break;
    }
  }
  // ---- the street field (local), then into the world's
  if (ST?.gridTown) streets.length = 0;   // the town is built on the city grid (urban.js); here only its square and landmarks
  const sd = new Float32Array(N).fill(9);
  const plazaR = (rank >= 2 ? .7 + rank * .14 : rank === 1 ? .45 : 0) * (ST?.gridTown ? .55 : 1);
  for (const st of streets) for (let q = 0; q < st.pts.length - 1; q++) {
    const [ax, az] = st.pts[q], [bx, bz] = st.pts[q + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-6;
    const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - 1 - x0) * S)), i1 = Math.min(L.w - 1, Math.ceil((Math.max(ax, bx) + 1 - x0) * S));
    const j0 = Math.max(0, Math.floor((Math.min(az, bz) - 1 - z0) * S)), j1 = Math.min(L.h - 1, Math.ceil((Math.max(az, bz) + 1 - z0) * S));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const px = x0 + (i + .5) / S, pz = z0 + (j + .5) / S; let t = ((px - ax) * dx + (pz - az) * dz) / l2; t = Math.max(0, Math.min(1, t));
      const d = Math.hypot(px - ax - dx * t, pz - az - dz * t) - st.hw, k = j * L.w + i; if (d < sd[k]) sd[k] = d; }
  }
  if (plazaR) for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const px = x0 + (i + .5) / S, pz = z0 + (j + .5) / S, d0 = Math.hypot(px - M[0], pz - M[1]) - plazaR, d = ST?.plaza === 'paved' ? Math.max(d0, .03) : d0; const k = j * L.w + i; if (d < sd[k]) sd[k] = d; }
  // paved streets in towns and cities; earth lanes in villages and hamlets (drawn as roads)
  for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const k = j * L.w + i, gi = Math.floor((x0 + (i + .5) / S) * S), gj = Math.floor((z0 + (j + .5) / S) * S); if (gi < 0 || gj < 0 || gi >= W.NW || gj >= W.NH) continue;
    const gk = gj * W.NW + gi, d = sd[k] + .22;   // ground shader draws setts where street < .22
    if (!inside[k] && sd[k] > 0) continue;
    if (inside[k] && !(ST?.lot && sd[k] > 1.0)) W.street[gk] = Math.min(W.street[gk], 3);
    if (rank >= 2) W.street[gk] = Math.min(W.street[gk], d); else W.roadF.d[gk] = Math.min(W.roadF.d[gk], sd[k] + .3 - .02);
    // downtown (modern): paved and parking between the blocks, past the sidewalk
    if (inside[k] && ST?.zoneOf && W.street[gk] >= .3 && ST.zoneOf(Math.hypot(x0 + (i + .5) / S - M[0], z0 + (j + .5) / S - M[1]), rank) < 2) W.street[gk] = 3.85; }
  s.plan = { harbourEnd, reserved, L, inside, dIn, din, sd, M, streets, walled, margin, plazaR, mainAng, entries, R, li };
}

// ---------------- building
export async function build(W, o) {
  const night = !!o.night, group = new THREE.Group(), stats = [];
  for (const s of W.settlements) {
    if (!s.plan) continue;
    const K = new Kit();
    const n = buildOne(W, s, K, o);
    const g = K.mesh((key) => matFor(key, night)); g.name = s.name; group.add(g); stats.push(`${s.name}:${s.size}:${n}`);
  }
  console.log('settlements', stats.join(' '));
  return { group };
}

function buildOne(W, s, K, o) {
  const P = s.plan, { L, din, sd, M, R } = P, rank = Math.min(4, s.rank), y0 = s.ground, ST = STYLES[styleOf(W.data.family)];
  const sdAt = (x, z) => { const k = P.li(x, z); return k < 0 ? 9 : sd[k]; };
  // what is built so far: oriented rectangles in a coarse hash, tested by separating axes (exact, so terraces can touch)
  const rects = new Map(), hk = (x, z) => Math.floor(x) + ',' + Math.floor(z);
  const corners = (cx, cz, w, d, ang) => { const ca = Math.cos(ang), sa = Math.sin(ang); return [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [cx + ca * u - sa * v, cz + sa * u + ca * v]); };
  const sep = (A, B) => { for (const P of [A, B]) for (let i = 0; i < 4; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % 4], nx = az - bz, nz = bx - ax;
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const [x, z] of A) { const p = x * nx + z * nz; a0 = Math.min(a0, p); a1 = Math.max(a1, p); } for (const [x, z] of B) { const p = x * nx + z * nz; b0 = Math.min(b0, p); b1 = Math.max(b1, p); }
    if (a1 <= b0 + 1e-6 || b1 <= a0 + 1e-6) return true; } return false; };
  const overlaps = (Q) => { const xs = Q.map((p) => p[0]), zs = Q.map((p) => p[1]); for (let x = Math.floor(Math.min(...xs)) - 1; x <= Math.floor(Math.max(...xs)) + 1; x++) for (let z = Math.floor(Math.min(...zs)) - 1; z <= Math.floor(Math.max(...zs)) + 1; z++) for (const r of rects.get(x + ',' + z) || []) if (!sep(Q, r)) return true; return false; };
  const fits = (cx, cz, w, d, ang, pad = .03, streetPad = .04, edge = P.margin) => {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let u = -w / 2; u <= w / 2 + 1e-6; u += Math.min(.2, w / 2)) for (let v = -d / 2; v <= d / 2 + 1e-6; v += Math.min(.2, d / 2)) {
      const x = cx + ca * u - sa * v, z = cz + sa * u + ca * v, k = P.li(x, z);
      if (k < 0 || din(x, z) < edge || sdAt(x, z) < streetPad || W.isWater(x, z) || W.riverDist(x, z) < .2 || W.roadDist(x, z) < .16) return false;
      if (P.harbourEnd && s.shore) { const [hx, hz] = s.shore.dir, l = Math.hypot(hx, hz) || 1; if (W.isWater(x + hx / l * .8, z + hz / l * .8)) return false; }   // keep the quay strip free for the wharves
    }
    return !overlaps(corners(cx, cz, w + 2 * pad, d + 2 * pad, ang));
  };
  const mark = (cx, cz, w, d, ang, pad = .06) => { const Q = corners(cx, cz, w + 2 * pad, d + 2 * pad, ang); const xs = Q.map((p) => p[0]), zs = Q.map((p) => p[1]);
    for (let x = Math.floor(Math.min(...xs)); x <= Math.floor(Math.max(...xs)); x++) for (let z = Math.floor(Math.min(...zs)); z <= Math.floor(Math.max(...zs)); z++) { const k = x + ',' + z; if (!rects.has(k)) rects.set(k, []); rects.get(k).push(Q); } };
  const roofKey = () => { const p = R(); if (rank <= 1) return p < .8 ? 'roof_thatch' : 'roof_brown'; if (rank === 2) return p < .3 ? 'roof_thatch' : p < .7 ? 'roof_terra' : p < .85 ? 'roof_brown' : 'roof_slate'; return p < .55 ? 'roof_terra' : p < .75 ? 'roof_slate' : 'roof_brown'; };
  const winter = o.season === 3;
  // a house: body (plaster or timber), corner posts and a beam (timber-framed), gable roof, chimney, windows
  let houses = 0;
  // a town the story ruined: each house a burnt shell (broken walls to uneven heights, no roof, a charred beam
  // or two fallen across, rubble round it), in the style's own stone or concrete, darkened by fire
  const fallen = !!s.ruined, modernish = /modern|cyber|scrap|space/.test(styleOf(W.data.family) || '');
  const shellWall = modernish ? 'concrete#9a958f' : 'wallstone#b0a49a', shellRubble = modernish ? 'concrete_dark' : 'rubble';
  const shell = (cx, cz, ang, w, d, storeys) => {
    const F = new Frame(cx, y0, cz, -ang), top = Math.max(.16, storeys * .22);
    box(K, F, shellRubble, w + .04, .025, d + .04, 0, -.04, 0);   // the burnt floor
    for (const [x, z, L, side] of [[0, -d / 2, w, 0], [0, d / 2, w, 0], [-w / 2, 0, d, 1], [w / 2, 0, d, 1]]) {
      const n = Math.max(2, Math.round(L / .12));
      for (let i = 0; i < n; i++) {
        if (R() < .2) continue;   // gaps where the wall fell
        const t = -L / 2 + (i + .5) * L / n, h = .05 + R() * top * (1 - .6 * Math.abs(i / n - .5));
        box(K, F, shellWall, side ? .08 : L / n + .004, h, side ? L / n + .004 : .08, side ? x : x + t, -.05, side ? z + t : z);
      }
    }
    if (!modernish && R() < .7) { const a = R() * Math.PI, l = Math.min(w, d) * 1.1; box(K, F, 'beam#4a3a30', l, .035, .035, 0, .02 + R() * .08, 0, a); }
    for (let i = 0; i < 3; i++) box(K, F, shellRubble, .06 + R() * .07, .035, .05 + R() * .05, (R() - .5) * (w + .3), -.03, (R() - .5) * (d + .3), R() * 3);
  };
  const house = (cx, cz, ang, w, d, storeys, rk = roofKey(), seed = 0) => {
    if (ST?.gridTown && !fallen) return;
    if (Math.hypot(cx - M[0], cz - M[1]) < P.plazaR + Math.min(w, d) / 2) return;   // the square stays open
    (s._houses ||= []).push([cx, cz, w, d, ang]);
    if (fallen) { shell(cx, cz, ang, w, d, storeys); houses++; return; }
    if (ST) { ST.house(K, new Frame(cx, y0, cz, -ang), w, d, storeys, { R, winter, seed, roof: ST.roofs(), rank, zone: ST.zoneOf?.(Math.hypot(cx - M[0], cz - M[1]), rank) }); houses++; return; }
    const F = new Frame(cx, y0, cz, -ang), sh = .26, h = storeys * sh + .06;
    const wall = PLASTER[Math.floor(R() * PLASTER.length)], timber = R() < (rank >= 3 ? .35 : .55);
    box(K, F, wall, w, h, d, 0, -.05, 0);
    if (timber) { const bk = 'beam'; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, bk, .045, h, .045, sx * (w / 2 - .01), -.05, sz * (d / 2 - .01));
      for (let st = 1; st <= storeys; st++) { box(K, F, bk, w + .01, .035, .02, 0, st * sh - .06, d / 2); box(K, F, bk, w + .01, .035, .02, 0, st * sh - .06, -d / 2); } }
    const pitch = rk === 'roof_thatch' ? 1.15 : .95;
    gable(K, F, winter ? 'roof_snow' : rk, w, d, h - .05, pitch, rk === 'roof_thatch' ? .08 : .05, wall);
    if (R() < .7) box(K, F, 'wallstone', .07, .2, .07, (R() - .5) * w * .6, h - .05 + d / 2 * pitch * .5, -d * .15);
    windows(K, F, w, -.05, storeys, sh, d / 2 + .005, Math.max(1, Math.round(w / .22)), seed);
    windows(K, F, w, -.05, storeys, sh, -d / 2 - .005, Math.max(1, Math.round(w / .26)), seed + 3);
    houses++;
  };
  // ---- landmark buildings first, so the houses fill round them
  const placeNear = (w, d, prefer, tries = 400, edge = P.margin + .05) => {
    for (let t = 0; t < tries; t++) {
      const r = (t / tries) * 6 + .3, a = R() * 6.283, cx = prefer[0] + Math.cos(a) * r, cz = prefer[1] + Math.sin(a) * r;
      // face the nearest street
      let bestA = 0, bd = 9; for (let q = 0; q < 8; q++) { const qa = q * Math.PI / 4, v = sdAt(cx + Math.cos(qa) * (d / 2 + .3), cz + Math.sin(qa) * (d / 2 + .3)); if (v < bd) { bd = v; bestA = qa; } }
      const ang = bestA - Math.PI / 2;
      if (fits(cx, cz, w, d, ang, .05, .06, edge)) { mark(cx, cz, w, d, ang, .12); return [cx, cz, ang]; }
    }
    return null;
  };
  const tags = new Set(s.tags || []);
  for (const r of P.reserved) {
    mark(r.x, r.z, r.w, r.d, r.ang, .12);
    if (fallen) { decor.ruinTower(K, new Frame(r.x, y0, r.z, -r.ang), R); shell(r.x, r.z, r.ang, r.w * .8, r.d * .8, 3); }
    else if (ST) ST[r.kind](K, new Frame(r.x, y0, r.z, r.kind === 'castle' ? 0 : -r.ang), ...(r.kind === 'castle' ? [r.w, rank >= 3, rank, winter] : r.kind === 'church' ? [r.w, r.d, r.big, rank, winter] : [r.w, r.d, winter]));
    else if (r.kind === 'castle') decor.castle(K, new Frame(r.x, y0, r.z, 0), r.w, rank >= 3, rank, winter);
    else if (r.kind === 'church') decor.church(K, new Frame(r.x, y0, r.z, -r.ang), r.w, r.d, r.big, rank, winter);
    else if (r.kind === 'hall') decor.hall(K, new Frame(r.x, y0, r.z, -r.ang), r.w, r.d, winter);
  }
  // tag decorations that sit inside the footprint
  if (!fallen) decor.inside(W, s, K, { y0, fits, mark, placeNear, R, rank, winter, tags, M, style: ST });
  // ---- houses along every street, both sides, fronts to the street
  const hW = (ST?.hW || [.5, .48, .44, .42, .4])[rank], hD = (ST?.hD || [.46, .48, .52, .56, .58])[rank];
  const storeysOf = () => rank <= 1 ? 1 : rank === 2 ? (R() < .55 ? 1 : 2) : R() < .25 ? 1 : R() < .8 ? 2 : 3;
  const order = [...P.streets].sort((a, b) => (b.main ? 1 : 0) - (a.main ? 1 : 0));
  for (const st of order) for (let q = 0; q < st.pts.length - 1; q++) {
    const [ax, az] = st.pts[q], [bx, bz] = st.pts[q + 1], len = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bz - az, bx - ax);
    for (const side of [1, -1]) { let t = .1;
      while (t < len) {
        const lt = ST?.lot?.(Math.hypot(ax + (bx - ax) * t / len - M[0], az + (bz - az) * t / len - M[1]), rank, R);
        const w = lt ? lt.w : hW * (.8 + R() * .55), d = lt ? lt.d : hD * (.85 + R() * .35), back = st.hw + (lt ? lt.back : .06) + d / 2;
        const px = ax + (bx - ax) * (t + w / 2) / len, pz = az + (bz - az) * (t + w / 2) / len;
        const nx = -Math.sin(ang) * side, nz = Math.cos(ang) * side, cx = px + nx * back, cz = pz + nz * back;
        // the front faces the street: local +z points toward it
        const face = Math.atan2(-nz, -nx) - Math.PI / 2;
        if (rank === 0 && R() < .3) { t += w * .9; continue; }            // villages lie loose
        if (fits(cx, cz, w, d, face, lt ? .004 : rank >= 2 ? .005 : .03, lt ? .02 : .04)) { mark(cx, cz, w, d, face, lt ? .004 : rank >= 2 ? .02 : .07); house(cx, cz, face, w, d, lt ? lt.storeys : storeysOf(), undefined, Math.floor(R() * 9)); t += w + (lt ? lt.gap : rank >= 3 ? .015 : rank === 2 ? .03 + R() * .08 : .08 + R() * .18); }
        else t += .12;
      } }
  }
  // back-fill: cities fill their blocks' insides with smaller buildings; villages get a few farmsteads
  if (rank >= 2) for (let k = 0; k < (rank - 1) * 260; k++) {
    const a = R() * 6.283, r = R() * 7, cx = M[0] + Math.cos(a) * r, cz = M[1] + Math.sin(a) * r, w = hW * (.7 + R() * .4), d = hD * (.7 + R() * .3), ang = P.mainAng + (R() < .5 ? 0 : Math.PI / 2);
    if (ST?.lot && ST.zoneOf(Math.hypot(cx - M[0], cz - M[1]), rank) === 2) continue;
    if (fits(cx, cz, w, d, ang, .02, .1)) { mark(cx, cz, w, d, ang, .02); house(cx, cz, ang, w, d, Math.max(1, storeysOf() - 1)); }
  }
  if (rank <= 1) for (let k = 0; k < (rank + 1) * 80; k++) {
    const a = R() * 6.283, r = R() * 4, cx = M[0] + Math.cos(a) * r, cz = M[1] + Math.sin(a) * r, w = hW * (.8 + R() * .4), d = hD * (.85 + R() * .3);
    let bestA = 0, bd = 9; for (let q = 0; q < 8; q++) { const qa = q * Math.PI / 4, v = sdAt(cx + Math.cos(qa) * .6, cz + Math.sin(qa) * .6); if (v < bd) { bd = v; bestA = qa; } }
    if (bd > 1.2) continue; const ang = bestA - Math.PI / 2;
    if (fits(cx, cz, w, d, ang, .12, .08)) { mark(cx, cz, w, d, ang, .12); house(cx, cz, ang, w, d, 1); }
  }
  // street furniture along every street (modern: lamp posts on the sidewalk)
  const lamps = [];
  if (ST?.lamp && !fallen) for (const st of P.streets) for (let q = 0; q < st.pts.length - 1; q++) {
    const [ax, az] = st.pts[q], [bx, bz] = st.pts[q + 1], len = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bz - az, bx - ax);
    for (let t = .4; t < len; t += 1.1) for (const side of [1, -1]) { const nx = -Math.sin(ang) * side, nz = Math.cos(ang) * side, x = ax + (bx - ax) * t / len + nx * (st.hw + .05), z = az + (bz - az) * t / len + nz * (st.hw + .05);
      if (din(x, z) < .1 || W.isWater(x, z) || overlaps(corners(x, z, .05, .05, 0)) || sdAt(x, z) < .03 || Math.hypot(x - M[0], z - M[1]) < P.plazaR + .1 || lamps.some(([lx, lz]) => Math.hypot(lx - x, lz - z) < .8)) continue; lamps.push([x, z]); ST.lamp(K, new Frame(x, y0, z, -Math.atan2(-nz, -nx))); }
  }
  // the walls with their towers and gates
  // a ruined town's walls stand broken: roofs gone, about a fifth of every piece fallen
  const soot = (key) => { if (key.includes('!')) return null; const [n, h] = key.split('#'); const c = parseInt(h || 'ffffff', 16), f = (v) => Math.round(v * .68).toString(16).padStart(2, '0');
    return n + '#' + f(c >> 16) + f((c >> 8) & 255) + f(c & 255); };   // smoke-blackened stone; lit things (lamps, windows) gone
  const KW = fallen ? { push: (key, g) => { if (key.startsWith('roof') || R() < .3) return; const k = soot(key); if (k) K.push(k, g); } } : K;
  if (P.walled) decor.walls(W, s, KW, { y0, rank, winter, style: ST });
  else if (rank === 1 && (tags.has('border_fort') || tags.has('keep'))) decor.palisade(W, s, K, { y0 });
  // what stands outside the footprint (ports on the water, mills, mines, fields' barns...)
  if (!fallen) decor.outside(W, s, K, { y0, R, rank, winter, tags, M, style: ST });
  return houses;
}
