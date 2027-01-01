// Settlements as 3D models: each grown on its own footprint (worldmap), planned from its rank and tags: main streets
// where its ways come in, meeting at a market; a street grid through towns and cities; houses fronting the streets,
// built piece by piece (body, timber, gable roof, chimney, windows) so no two read alike; church, walls with towers and
// gates, a keep or castle; and decorations by kind (ports, mills, mines, temples...) from decor.js.
import * as THREE from 'three';
import { S, C } from './worldmap.js';
import { hash2, vnoise, rng, strSeed } from './noise.js';
import { Kit, Frame, box, gable, hip, cyl, spire, windows, matFor } from './kit.js';
import * as decor from './decor.js';
import { STYLES, styleOf, townStyleOf } from './styles.js';
import { planOf, fitPlan, PK } from './townplan.js';

const DISTRICT_ROOFS = ['roof_slate', 'roof_thatch', 'roof_brown#a6a2a0', 'roof_terra'];

const PLASTER = ['plaster_cream', 'plaster_white', 'plaster_ochre', 'plaster_rose'];

// ---------------- planning (runs before the ground is built: streets go into the ground's fields)
export function prepare(W) {
  W.street = new Float32Array(W.NW * W.NH).fill(9);
  // spots claimed by models outside footprints (mills, towers, lighthouses...): later props keep clear
  W.taken = []; W.isTaken = (x, z, r = 0) => W.taken.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + r);
  // one town plan: a settlement whose game opens it as an HD-2D town is built from that town's own plan
  // (W.townPlans: made ahead, in a worker; else here)
  const specs = new Map((W.data.places || []).filter((p) => p.town).map((p) => [p.id, p.town]));
  for (const s of W.settlements) { const spec = specs.get(s.id); if (!spec || !s.units.length || s.ruined) continue;
    try { s.cp = W.townPlans ? W.townPlans[s.id] : planOf(spec); } catch (err) { console.warn('town plan', s.name, err); } }
  for (const s of W.settlements) if (s.units.length) planOne(W, s);
}

// a town from its HD-2D plan claims the ground its plan covers (free land next to its footprint), levelled like the rest
function growToPlan(W, s) {
  const tf = s.tf = fitPlan(W, s, s.cp), cp = s.cp, add = [];
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  for (const [px, py] of [[0, 0], [cp.w, 0], [0, cp.h], [cp.w, cp.h]]) { const [x, z] = tf.to(px, py); x0 = Math.min(x0, x); z0 = Math.min(z0, z); x1 = Math.max(x1, x); z1 = Math.max(z1, z); }
  for (let uz = Math.max(1, Math.floor(z0)); uz <= Math.min(W.UH - 2, Math.floor(z1)); uz++) for (let ux = Math.max(1, Math.floor(x0)); ux <= Math.min(W.UW - 2, Math.floor(x1)); ux++) {
    const k = uz * W.UW + ux; if (W.own[k] >= 0) continue;
    let n = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const [px, py] = tf.from(ux + (i + .5) / 4, uz + (j + .5) / 4), a = Math.floor(px), b = Math.floor(py);
      if (a >= 0 && b >= 0 && a < cp.w && b < cp.h) { const v = cp.k[b * cp.w + a]; if (v !== PK.OPEN && v !== PK.WATER) n++; } }
    if (n < 6 || W.isWater(ux + .5, uz + .5) || W.riverDist(ux + .5, uz + .5) < .6) continue;
    add.push([ux, uz]); }
  if (!add.length) return;
  for (const [ux, uz] of add) { W.own[uz * W.UW + ux] = s.index; s.units.push([ux, uz]); }
  // level the new ground to the town's (soft edge, as the world map levels every footprint)
  const NW = W.NW, H = W.height, r = 3, ax = Math.max(0, Math.floor(x0 * S) - 8), az = Math.max(0, Math.floor(z0 * S) - 8), bx = Math.min(NW - 1, Math.ceil(x1 * S) + 8), bz = Math.min(W.NH - 1, Math.ceil(z1 * S) + 8), lw = bx - ax + 1, lh = bz - az + 1;
  const m = new Float32Array(lw * lh); for (const [ux, uz] of add) for (let j = uz * S; j < (uz + 1) * S; j++) for (let i = ux * S; i < (ux + 1) * S; i++) if (i >= ax && j >= az && i <= bx && j <= bz) m[(j - az) * lw + i - ax] = 1;
  const bm = new Float32Array(lw * lh); for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) { let t = 0, c = 0; for (let q = -r; q <= r; q++) for (let p = -r; p <= r; p++) { const a = i + p, b = j + q; if (a < 0 || b < 0 || a >= lw || b >= lh) continue; t += m[b * lw + a]; c++; } bm[j * lw + i] = t / c; }
  for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) { const w = Math.min(1, bm[j * lw + i] * 1.6); if (w <= 0) continue; const k = (j + az) * NW + i + ax; if (H[k] < 0) continue; H[k] += (s.ground - H[k]) * w; }
}

function planOne(W, s) {
  if (s.cp) growToPlan(W, s);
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
  if (s.cp) { planTown(W, s, { R, rank, L, N, inside, dIn, din, li }); return; }
  // the market: the most inward point near the centre
  let M = s.centre, best = -1;
  for (let j = 0; j < L.h; j += 2) for (let i = 0; i < L.w; i += 2) { const k = j * L.w + i; if (!inside[k]) continue; const x = x0 + (i + .5) / S, z = z0 + (j + .5) / S;
    const v = Math.min(dIn[k], 2.2 + rank * .4) - Math.hypot(x - s.centre[0], z - s.centre[1]) * .25; if (v > best) { best = v; M = [x, z]; } }
  const ST = STYLES[townStyleOf(W.data)];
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
  if (ST?.harbour && s.shore && (s.tags || []).some((t) => /^(port|docks)$|harbou?r/.test(t))) {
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
    if (inside[k] && ST?.zoneOf && W.street[gk] >= .3 && ST.zoneOf(Math.hypot(x0 + (i + .5) / S - M[0], z0 + (j + .5) / S - M[1]), rank) < 2) W.street[gk] = ST.paveCore === false ? Math.min(W.street[gk], 3) : 3.85; }   // the old towns' inner wards are yards and gardens, not the raw ground (a Korean town stood in rice paddies, 2027-01-01)
  s.plan = { harbourEnd, reserved, L, inside, dIn, din, sd, M, streets, walled, margin, plazaR, mainAng, entries, R, li };
}

// ---------------- a town from its HD-2D plan (townplan.js): the plan laid over the footprint; its streets go into the
// ground's fields (paved in towns, earth lanes in villages), the world's ways stop at the town's edge
function chamfer(k, w, h, src) {
  const d = new Float32Array(w * h); for (let i = 0; i < d.length; i++) d[i] = src(k[i]) ? 0 : 1e4;
  const a = 1, b = 1.414;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; let v = d[i]; if (!v) continue;
    if (x > 0) v = Math.min(v, d[i - 1] + a); if (y > 0) { v = Math.min(v, d[i - w] + a); if (x > 0) v = Math.min(v, d[i - w - 1] + b); if (x < w - 1) v = Math.min(v, d[i - w + 1] + b); } d[i] = v; }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; let v = d[i]; if (!v) continue;
    if (x < w - 1) v = Math.min(v, d[i + 1] + a); if (y < h - 1) { v = Math.min(v, d[i + w] + a); if (x < w - 1) v = Math.min(v, d[i + w + 1] + b); if (x > 0) v = Math.min(v, d[i + w - 1] + b); } d[i] = v; }
  return d;
}
function planTown(W, s, o) {
  const { R, rank, L, N, inside, din, li } = o, cp = s.cp, tf = s.tf, sc = tf.sc, pw = cp.w, ph = cp.h;
  const isSt = (v) => v === PK.STREET || v === PK.MAIN, dS = chamfer(cp.k, pw, ph, isSt), dM = chamfer(cp.k, pw, ph, (v) => v === PK.MAIN);
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const bil = (d, px, py) => { const x = px - .5, y = py - .5, i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, g = (a, b) => d[cl(b, 0, ph - 1) * pw + cl(a, 0, pw - 1)];
    return (g(i, j) * (1 - fx) + g(i + 1, j) * fx) * (1 - fy) + (g(i, j + 1) * (1 - fx) + g(i + 1, j + 1) * fx) * fy; };
  const kAt = (px, py) => { const i = Math.floor(px), j = Math.floor(py); return i < 0 || j < 0 || i >= pw || j >= ph ? PK.OPEN : cp.k[j * pw + i]; };
  // a street a cell or two wide is narrower than a ground sample: widened a little so it still shows
  const hwS = .5 * sc + (cp.city ? .06 : .03), hwM = .5 * sc + (cp.city ? .1 : .06), sd = new Float32Array(N).fill(9), town = new Uint8Array(N);
  for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const x = L.x0 + (i + .5) / S, z = L.z0 + (j + .5) / S, [px, py] = tf.from(x, z), k = j * L.w + i, v = kAt(px, py);
    sd[k] = Math.min(bil(dS, px, py) * sc - hwS, bil(dM, px, py) * sc - hwM); if (v !== PK.OPEN && v !== PK.WATER) town[k] = 1; }
  for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const k = j * L.w + i; if (!inside[k]) continue;
    const gi = Math.floor((L.x0 + (i + .5) / S) * S), gj = Math.floor((L.z0 + (j + .5) / S) * S); if (gi < 0 || gj < 0 || gi >= W.NW || gj >= W.NH) continue;
    const gk = gj * W.NW + gi, deep = o.dIn[k] > .35;
    if (town[k]) W.street[gk] = Math.min(W.street[gk], 3);
    if (deep) W.roadF.d[gk] = Math.max(W.roadF.d[gk], 2);   // the world's ways end at the town's edge
    if (rank >= 2) W.street[gk] = Math.min(W.street[gk], sd[k] + .22); else W.roadF.d[gk] = Math.min(W.roadF.d[gk], sd[k] + .3 - .02); }
  // the wall's line: its cells round the town, in order of bearing from the middle, smoothed
  let ring = null;
  if (cp.walled) { const pts = []; let cx = 0, cz = 0;
    for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) if (cp.k[y * pw + x] === PK.WALL) { const p = tf.to(x + .5, y + .5); pts.push(p); cx += p[0]; cz += p[1]; }
    if (pts.length > 12) { cx /= pts.length; cz /= pts.length; pts.sort((a, b) => Math.atan2(a[1] - cz, a[0] - cx) - Math.atan2(b[1] - cz, b[0] - cx));
      const n = pts.length, k = Math.max(2, Math.round(.3 / sc)); ring = [];
      for (let i = 0; i < n; i += Math.max(1, Math.round(.12 / sc))) { let sx = 0, sz = 0; for (let q = -k; q <= k; q++) { const p = pts[(i + q + n) % n]; sx += p[0]; sz += p[1]; } ring.push([sx / (2 * k + 1), sz / (2 * k + 1)]); } } }
  const [mx, my, mr] = cp.market, M = tf.to(mx, my), [ax, az] = tf.dir(1, 0);
  s.plan = { harbourEnd: null, reserved: [], L, inside, dIn: o.dIn, din, sd, M, streets: [], walled: !!ring, ring, gatesAt: cp.gates.map(([x, y]) => tf.to(x, y)), margin: .05, plazaR: Math.min(1.2, mr * sc * .8),
    mainAng: Math.atan2(az, ax), entries: [], R, li, tf, town, dS, kAt, bil };
}

// ---------------- building
export async function build(W, o) {
  const night = !!o.night, group = new THREE.Group(), stats = [];
  // Linear colour gains lift the existing texels without emission or changing shared style materials.
  const roofGains = STYLES[townStyleOf(W.data)] ? {} : { roof_slate: [2, 2.5, 3], roof_thatch: [3.1, 2.7, 1.7] };
  const roofMaterials = new Map();
  const material = (key) => {
    if (!roofGains[key]) return matFor(key, night);
    if (!roofMaterials.has(key)) {
      const m = matFor(key, night).clone(); m.color.setRGB(...roofGains[key]); roofMaterials.set(key, m);
    }
    return roofMaterials.get(key);
  };
  for (const s of W.settlements) {
    if (!s.plan) continue;
    const K = new Kit({ low: W.low });
    const n = buildOne(W, s, K, o);
    const g = K.mesh(material); g.name = s.name; group.add(g); stats.push(`${s.name}:${s.size}:${n}`);
  }
  console.log('settlements', stats.join(' '));
  return { group };
}

function buildOne(W, s, K, o) {
  const P = s.plan, { L, din, sd, M, R } = P, rank = Math.min(4, s.rank), y0 = s.ground, ST = STYLES[townStyleOf(W.data)];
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
  // Retain the legacy draw: skipping it would shift every subsequent placement RNG value.
  const roofKey = () => { const p = R(); if (rank <= 1) return p < .8 ? 'roof_thatch' : 'roof_brown'; if (rank === 2) return p < .3 ? 'roof_thatch' : p < .7 ? 'roof_terra' : p < .85 ? 'roof_brown' : 'roof_slate'; return p < .55 ? 'roof_terra' : p < .75 ? 'roof_slate' : 'roof_brown'; };
  const winter = o.season === 3;
  // Street-aligned neighbourhoods share a roof material and a low/high skyline. This is drawing data only:
  // never use the placement RNG here; its next value still chooses the next lot or decoration.
  const roofSeed = strSeed(s.id), ca = Math.cos(P.mainAng), sa = Math.sin(P.mainAng);
  // (the maker's own choice of houses, when there is one, for four roofs in five)
  const made = { thatch: 'roof_thatch', stone: 'roof_slate', brick: 'roof_terra' }[(W.data.places || []).find((p) => p.id === s.id)?.town?.houses];
  const roofscape = (x, z) => {
    const dx = x - M[0], dz = z - M[1];
    const u = dx * ca + dz * sa, v = -dx * sa + dz * ca;
    const palette = hash2(Math.floor(u / 3.2), Math.floor(v / 3.2), roofSeed), district = Math.floor(palette * 4);
    const detail = hash2(Math.round(x * 80), Math.round(z * 80), roofSeed + 19);
    // the haunted country (gothic horror): dark slate and blackened thatch, never cheerful red tile (panel 2027-01-01)
    if (W.data?.variant === 'haunted') return { district, roof: detail < .75 ? 'roof_slate' : detail < .88 ? 'roof_thatch#b0a488' : 'roof_brown#a09a98', turn: (district % 2 === 0) !== (detail < .18), hip: detail > .72, height: [.9, 1, 1.22, 1.1][district] + detail * .16 };
    return { district, roof: made && hash2(Math.round(x * 40), Math.round(z * 40), roofSeed + 7) < .8 ? made : palette < .6 ? 'roof_terra' : palette < .7 ? 'roof_slate' : palette < .875 ? 'roof_thatch' : 'roof_brown#a6a2a0',
      turn: (district % 2 === 0) !== (detail < .18), hip: detail > .72,
      height: [.82, .9, 1.12, 1][district] + detail * .12 };
  };
  // a house: body (plaster or timber), corner posts and a beam (timber-framed), gable roof, chimney, windows
  let houses = 0;
  // a town the story ruined: each house a burnt shell (broken walls to uneven heights, no roof, a charred beam
  // or two fallen across, rubble round it), in the style's own stone or concrete, darkened by fire
  const fallen = !!s.ruined, modernish = /modern|cyber|scrap|space|overgrown/.test(townStyleOf(W.data) || '');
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
    const mass = roofscape(cx, cz);
    if (ST) { ST.house(K, new Frame(cx, y0, cz, -ang), w, d, storeys, { R, winter, seed, mass, roof: ST.roofs(), rank, zone: ST.zoneOf?.(Math.hypot(cx - M[0], cz - M[1]), rank) }); houses++; return; }
    rk = rank <= 1 ? (mass.district === 0 ? 'roof_brown#a6a2a0' : 'roof_thatch') : DISTRICT_ROOFS[mass.district];
    // Keep the original roof's pitch, eaves and silhouette; only its surface material changes.
    const surface = winter ? 'roof_snow' : rank <= 1 ? rk : mass.roof;
    const F = new Frame(cx, y0, cz, -ang), sh = .26 * mass.height, h = storeys * sh + .06;
    const wall = PLASTER[Math.floor(R() * PLASTER.length)], timber = R() < (rank >= 3 ? .35 : .55);
    box(K, F, wall, w, h, d, 0, -.05, 0);
    if (timber) { const bk = 'beam'; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, bk, .045, h, .045, sx * (w / 2 - .01), -.05, sz * (d / 2 - .01));
      for (let st = 1; st <= storeys; st++) { box(K, F, bk, w + .01, .035, .02, 0, st * sh - .06, d / 2); box(K, F, bk, w + .01, .035, .02, 0, st * sh - .06, -d / 2); } }
    const pitch = rk === 'roof_thatch' ? 1.15 : .95;
    const RF = mass.turn ? F.sub(0, 0, 0, Math.PI / 2) : F, rw = mass.turn ? d : w, rd = mass.turn ? w : d;
    // Small city lots need small eaves too, or neighbouring roofs join over their lanes.
    const overhang = Math.min(rk === 'roof_thatch' ? .06 : .04, Math.min(w, d) * .065);
    if (mass.hip && rk !== 'roof_thatch') hip(K, RF, surface, rw, rd, h - .05, rd * .36, overhang);
    else gable(K, RF, surface, rw, rd, h - .05, pitch, overhang, wall);
    if (R() < .4) box(K, F, 'wallstone#8a8078', .07, .16, .07, (R() - .5) * w * .6, h - .05 + (mass.hip ? rd * .36 : rd / 2 * pitch) * .5, -d * .15);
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
  // ---- a town from its HD-2D plan: the plan's great buildings, then a house on every lot (a city: its blocks filled)
  if (P.tf) {
    const cp = s.cp, tf = P.tf, sc = tf.sc, DIR = { N: [0, -1], S: [0, 1], E: [1, 0], W: [-1, 0] };
    const angTo = (dx, dy) => { const [fx, fz] = tf.dir(dx, dy); return Math.atan2(fz, fx) - Math.PI / 2; };   // front toward plan direction (dx, dy)
    const angX = P.mainAng;
    const okAt = (x, z) => din(x, z) > 0 && !W.isWater(x, z) && W.riverDist(x, z) > .14;
    const free = (cx, cz, w, d, ang, pad = .004) => { const Q = corners(cx, cz, w, d, ang); if (!Q.every(([x, z]) => okAt(x, z) && offStreet(x, z)) || !okAt(cx, cz)) return false; return !overlaps(corners(cx, cz, w + 2 * pad, d + 2 * pad, ang)); };
    const offStreet = (x, z) => { const [px, py] = tf.from(x, z); return cp.city ? sdAt(x, z) > -.01 : (P.bil(P.dS, px, py) - .5) * sc > -.012; };   // the plan's streets, not the widened ground
    // a city shows its landmarks (castle, great church, abbeys); its other precincts stay open yards
    const blds = cp.city ? cp.blds.filter((b) => (cp.marks || []).some((m) => m.at[0] >= b.x && m.at[0] <= b.x + b.w && m.at[1] >= b.y && m.at[1] <= b.y + b.h)) : cp.blds;
    for (const b of blds) {
      const [cx, cz] = tf.to(b.x + b.w / 2, b.y + b.h / 2), w = b.w * sc, d = b.h * sc;
      if (!okAt(cx, cz)) continue;
      if (b.kind === 'castle') { const sz = Math.max(.9, Math.min(2.3, Math.min(w, d) * (cp.city ? .7 : .95))); P.reserved.push({ kind: 'castle', x: cx, z: cz, w: sz, d: sz, ang: 0 }); }
      else if (b.kind === 'cathedral' || b.kind === 'church') { const big = b.kind === 'cathedral' || rank >= 3, cw = Math.max(.75, Math.min(1.9, Math.max(w, d) * (cp.city ? .55 : .9))), cd = Math.max(.45, Math.min(.85, Math.min(w, d) * (cp.city ? .5 : .9)));
        P.reserved.push({ kind: 'church', x: cx, z: cz, w: cw, d: cd, ang: w >= d ? angX : angX + Math.PI / 2, big }); }
      else if (b.kind === 'hall') P.reserved.push({ kind: 'hall', x: cx, z: cz, w: Math.max(.6, Math.min(1.2, Math.max(w, d) * (cp.city ? .5 : .9))), d: Math.max(.4, Math.min(.7, Math.min(w, d) * .9)), ang: w >= d ? angX : angX + Math.PI / 2 });
      else if (b.kind === 'windmill') { mark(cx, cz, .3, .3, 0, .05); decor.windmill(K, cx, y0, cz, angX, winter); }
      else { const bw = Math.max(.2, w * .95), bd = Math.max(.2, d * .95), ang = b.f && DIR[b.f.toUpperCase?.()] ? angTo(...DIR[b.f.toUpperCase()]) : angX;
        const [ww, dd] = b.f && /[ew]/i.test(b.f) ? [bd, bw] : [bw, bd];
        if (free(cx, cz, ww, dd, ang)) { mark(cx, cz, ww, dd, ang, .004); house(cx, cz, ang, ww, dd, Math.max(1, Math.min(3, b.storeys || 2))); } }
    }
    for (const r of P.reserved) {
      mark(r.x, r.z, r.w, r.d, r.ang, .06);
      if (fallen) { decor.ruinTower(K, new Frame(r.x, y0, r.z, -r.ang), R); shell(r.x, r.z, r.ang, r.w * .8, r.d * .8, 3); }
      else if (ST) ST[r.kind](K, new Frame(r.x, y0, r.z, r.kind === 'castle' ? 0 : -r.ang), ...(r.kind === 'castle' ? [r.w, rank >= 3, rank, winter] : r.kind === 'church' ? [r.w, r.d, r.big, rank, winter] : [r.w, r.d, winter]));
      else if (r.kind === 'castle') decor.castle(K, new Frame(r.x, y0, r.z, 0), r.w, rank >= 3, rank, winter);
      else if (r.kind === 'church') decor.church(K, new Frame(r.x, y0, r.z, -r.ang), r.w, r.d, r.big, rank, winter);
      else { const f = new Frame(r.x, y0, r.z, -r.ang); f.m.scale(new THREE.Vector3(1, 1.3, 1)); decor.hall(K, f, r.w, r.d, winter); }
    }
    const storeys = (dist) => dist === 2 ? (R() < .5 ? 2 : 3) : dist === 0 ? 1 : rank <= 1 ? 1 : R() < .6 ? 2 : 1;
    // town: every lot's house, its front on the lot's street side
    // lots narrower than a map house are joined with their neighbours in the row (same street side and depth) into one
    // house front, so a terrace reads as a row of roofs, not a fence of thin towers
    const minW = .2 / sc, rows = new Map(), lots = [];
    for (const L of cp.lots) { const ns = L[4] === 'N' || L[4] === 'S', key = L[4] + (ns ? L[1] + ':' + L[3] : L[0] + ':' + L[2]); if (!rows.has(key)) rows.set(key, []); rows.get(key).push(L); }
    for (const row of rows.values()) { const ns = row[0][4] === 'N' || row[0][4] === 'S'; row.sort((a, b) => (ns ? a[0] - b[0] : a[1] - b[1]));
      let cur = null; for (const L of row) { const a = ns ? L[0] : L[1], w = ns ? L[2] : L[3];
        if (cur && (ns ? cur[0] + cur[2] : cur[1] + cur[3]) === a && (ns ? cur[2] : cur[3]) < minW) { if (ns) cur[2] += w; else cur[3] += w; cur[5] = Math.max(cur[5], L[5]); }
        else { if (cur) lots.push(cur); cur = [...L]; } } if (cur) lots.push(cur); }
    for (const [x, y, lw, ld, f, dist] of lots) {
      const dv = DIR[f] || [0, 1], along = dv[0] ? ld : lw, deep = dv[0] ? lw : ld, [cx, cz] = tf.to(x + lw / 2, y + ld / 2);
      const w = Math.max(.13, along * sc * .97), d = Math.max(.13, deep * sc * .97), ang = angTo(dv[0], dv[1]);
      if (free(cx, cz, w, d, ang, .001)) { mark(cx, cz, w, d, ang, .001); house(cx, cz, ang, w, d, Math.min(storeys(dist), Math.max(1, Math.floor(Math.min(w, d) / .14))), undefined, Math.floor(R() * 9)); }
    }
    // city: its wards' blocks filled at map scale, fronts to the nearest street (down the street field's slope)
    if (cp.city) { const step = .26;
      // outside the wall the suburbs knot up (QC r3: one-house "centipedes" down every road): where a slow noise
      // runs high, houses stand two and three deep off the road; between the knots the ribbon thins to gaps
      const ring = P.ring, inRing = (x, z) => { if (!ring) return true; let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
      for (let z = P.L.z0; z < P.L.z0 + P.L.h / S; z += step) for (let x = P.L.x0; x < P.L.x0 + P.L.w / S; x += step) {
        const [px, py] = tf.from(x, z), pk = P.kAt(px, py), out = ring && !inRing(x, z);
        const knot = out ? vnoise(x * .9, z * .9, 307) : 1;
        if (pk !== PK.BUILT) { if (!out || pk !== PK.OPEN || knot < .56 || W.isWater(x, z) || P.bil(P.dS, px, py) * sc > 1.3 || hash2(Math.round(x * 40), Math.round(z * 40), 311) < .3) continue; }
        else if (out && knot < .45 && hash2(Math.round(x * 40), Math.round(z * 40), 313) < .62) continue;
        const e = .7, gx = P.bil(P.dS, px + e, py) - P.bil(P.dS, px - e, py), gy = P.bil(P.dS, px, py + e) - P.bil(P.dS, px, py - e);
        const near = P.bil(P.dS, px, py) * sc;
        const dx = Math.abs(gx) > Math.abs(gy) ? -Math.sign(gx) : 0, dy = dx ? 0 : -Math.sign(gy) || 1, ang = angTo(dx, dy);
        // terraces: houses a step wide, side by side; the backs of the blocks lower and set back
        const front = near < .55, w = step - .012, d = front ? step - .012 : step * .78;
        if (free(x, z, w, d, ang, .003)) { mark(x, z, w, d, ang, .003); house(x, z, ang, w, d, front ? (R() < .45 ? 2 : 1) + (rank >= 4 && near < .3 && R() < .3 ? 1 : 0) : 1, undefined, Math.floor(R() * 9)); } } }
    if (!fallen) decor.inside(W, s, K, { y0, fits, mark, placeNear, R, rank, winter, tags, M, style: ST });
    const soot = (key) => { if (key.includes('!')) return null; const [n, h] = key.split('#'); const c = parseInt(h || 'ffffff', 16), f = (v) => Math.round(v * .68).toString(16).padStart(2, '0'); return n + '#' + f(c >> 16) + f((c >> 8) & 255) + f(c & 255); };
    const KW = fallen ? { push: (key, g) => { if (key.startsWith('roof') || R() < .3) return; const k = soot(key); if (k) K.push(k, g); } } : K;
    if (P.ring && !ST?.noWalls) decor.walls(W, s, KW, { y0, rank, winter, style: ST, ring: P.ring, gatesAt: P.gatesAt });
    if (!fallen) decor.outside(W, s, K, { y0, R, rank, winter, tags, M, style: ST });
    return houses;
  }
  for (const r of P.reserved) {
    mark(r.x, r.z, r.w, r.d, r.ang, .12);
    if (fallen) { decor.ruinTower(K, new Frame(r.x, y0, r.z, -r.ang), R); shell(r.x, r.z, r.ang, r.w * .8, r.d * .8, 3); }
    else if (ST) ST[r.kind](K, new Frame(r.x, y0, r.z, r.kind === 'castle' ? 0 : -r.ang), ...(r.kind === 'castle' ? [r.w, rank >= 3, rank, winter] : r.kind === 'church' ? [r.w, r.d, r.big, rank, winter] : [r.w, r.d, winter]));
    else if (r.kind === 'castle') decor.castle(K, new Frame(r.x, y0, r.z, 0), r.w, rank >= 3, rank, winter);
    else if (r.kind === 'church') decor.church(K, new Frame(r.x, y0, r.z, -r.ang), r.w, r.d, r.big, rank, winter);
    else if (r.kind === 'hall') { const f = new Frame(r.x, y0, r.z, -r.ang); f.m.scale(new THREE.Vector3(1, 1.3, 1)); decor.hall(K, f, r.w, r.d, winter); }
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
      if (din(x, z) < .1 || W.isWater(x, z) || overlaps(corners(x, z, .05, .05, 0)) || sdAt(x, z) < .03 || Math.hypot(x - M[0], z - M[1]) < P.plazaR + .1 || lamps.some(([lx, lz]) => Math.hypot(lx - x, lz - z) < .8)) continue; lamps.push([x, z]); ST.lamp(K, new Frame(x, y0, z, -Math.atan2(-nz, -nx))); (W.lampPts ||= []).push([x - nx * .06, z - nz * .06, ST.name === 'neon' ? 0x40e0ff : ST.name === 'eastern' ? 0xff9a50 : 0xffc070]); }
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
