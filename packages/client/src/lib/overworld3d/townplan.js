// @ts-nocheck
// ──────────────────────────────────────────────
// One town plan: a settlement on the 3D map is built from the same plan the HD-2D town is walked in (the gen2
// town generator, lib/hd2d), drawn in miniature. A town keeps its streets, square, walls, gates, towers,
// landmark buildings and every house lot; a city (thousands of lots) keeps its skeleton (walls, gates, main
// streets, square, precincts and their great buildings) and its blocks are filled at map scale.
// planOf turns a spec into a compact plan (plain arrays, so a worker can make it); fitPlan lays a plan over a
// settlement's footprint on the map (turned and mirrored so its water and gates meet the real ones).
// ──────────────────────────────────────────────
import { townOf } from '../hd2d/gen2/adapt.js';
import { g2specOf } from '../hd2d/town-index.js';
import { K } from '../hd2d/gen2/grid.js';
import { landmarks } from '../hd2d/gen2/citynav.js';
import { CITY_LATIN } from '../hd2d/gen2/city-latin.js';

/** Bump when the plan's shape or the town generator changes: cached plans from older code are made again. */
export const PLAN_VERSION = 'p1';

// what a cell is, for the map: 0 open, 1 street, 2 main street / square, 3 built ground, 4 water, 5 wall, 6 green, 7 precinct
export const PK = { OPEN: 0, STREET: 1, MAIN: 2, BUILT: 3, WATER: 4, WALL: 5, GREEN: 6, PRECINCT: 7 };
const kindOf = (k, city) => {
  if (k === K.RIVER || k === K.SEA || k === K.STREAM || k === K.DITCH) return PK.WATER;
  if (k === K.MAIN || k === K.SQUARE || k === K.BRIDGE || k === K.QUAY || k === K.GATE) return PK.MAIN;
  if (k === K.STREET || k === K.LANE || k === K.ROAD || k === K.TRACK || (!city && k === K.ALLEY) || k === K.PIER) return PK.STREET;   // roads too: suburbs line them
  if (k === K.WALL) return PK.WALL;
  if (k === K.GREEN || k === K.GARDEN) return PK.GREEN;
  if (k === K.APRON || k === K.COURT) return city ? PK.PRECINCT : PK.BUILT;
  if (k === K.BLD || k === K.HOUSE || k === K.SPOIL || k === K.ALLEY) return PK.BUILT;
  if (city && k === K.OUT) return PK.BUILT;   // a city skeleton's wards and suburbs: built ground not yet filled
  return PK.OPEN;   // fields, roads out of town, beach
};

/** A settlement's plan from its HD-2D town spec (worldTownHd2dSpec). */
export function planOf(spec) {
  const T = townOf(g2specOf(spec)), { Q } = T, G = Q.G, city = !!T.L;
  const k = new Uint8Array(G.n);
  for (let i = 0; i < G.n; i++) k[i] = kindOf(G.k[i], city);
  // the town's own box (built ground, streets, walls), with a margin: the rest is fields the map has its own of
  let x0 = G.W, y0 = G.H, x1 = -1, y1 = -1;
  for (let y = 0; y < G.H; y++) for (let x = 0; x < G.W; x++) { const v = k[y * G.W + x]; if (v === PK.OPEN || v === PK.WATER) continue; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(G.W - 1, x1 + 2); y1 = Math.min(G.H - 1, y1 + 2);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, kc = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) kc[y * w + x] = k[(y + y0) * G.W + x + x0];
  const at = (x, y) => [x - x0, y - y0];
  const P = { v: PLAN_VERSION, city, w, h, k: Array.from(kc), walled: !!Q.pf.walled, lots: [], blds: [], towers: [], gates: [], pop: Q.pf.pop };
  const mk = Q.market; P.market = mk ? [...at(mk.cx, mk.cy), Math.max(2, Math.sqrt((mk.x1 - mk.x0 + 1) * (mk.y1 - mk.y0 + 1)) / 2)] : [w / 2, h / 2, 0];
  for (const L of T.lots) { const [x, y] = at(L.x, L.y); P.lots.push([x, y, L.w, L.d, L.f, L.dist === 'rich' ? 2 : L.dist === 'poor' ? 0 : 1]); }
  for (const t of T.towers) P.towers.push(at(t.x + .5, t.y + .5));
  if (city) {
    const S = Q.city.S;
    for (const g of S.gates) P.gates.push(at(g.cx, g.cy));
    for (const p of S.precincts || []) { const [x, y] = at(p.x0, p.y0); P.blds.push({ x, y, w: p.w, h: p.h, kind: precinctKind(p.type), label: p.type }); }
    P.marks = landmarks(S, T.L, CITY_LATIN).map((l) => ({ at: at(l.x, l.y), kind: l.kind, h: l.h }));
  } else {
    for (const g of Q.gates) if (!g.water) P.gates.push(at(g.cx, g.cy));
    for (const b of Q.buildings) { if (b.role === 'gate' || b.role === 'walltower' || b.role === 'marketmark') continue; const [x, y] = at(b.x0, b.y0);
      P.blds.push({ x, y, w: b.W, h: b.H, kind: buildingKind(b), label: b.type, storeys: b.storeys || 2, f: b.f }); }
  }
  return P;
}
const precinctKind = (t) => /castle|keep|tower/.test(t) ? 'castle' : /cathedral|great church|abbey|priory|friary|minster|parish|church|chapel|monaster/.test(t) ? (/cathedral|great|abbey|minster/.test(t) ? 'cathedral' : 'church') : 'hall';
const buildingKind = (b) => {
  const t = (b.type || '') + ' ' + (b.role || '');
  if (/castle|keep|towerhouse/.test(t)) return 'castle';
  if (/cathedral|abbey|minster/.test(t)) return 'cathedral';
  if (/parish|church|chapel|friary|priory|worship|monaster/.test(t)) return 'church';
  if (/townhall|guildhall|hall|seat|clothhall|bourse/.test(t)) return 'hall';
  if (/windmill/.test(t)) return 'windmill';
  if (/mill/.test(t)) return 'mill';
  return 'building';
};

/** Where a plan lies on the map: turned (0-3 quarter turns), mirrored, scaled to the footprint's area and moved so
 *  its built ground covers the footprint, its buildings keep off real water and its gates meet the real ways. */
export function fitPlan(W, s, P) {
  let built = 0; for (const v of P.k) if (v !== PK.OPEN && v !== PK.WATER) built++;
  const sc = Math.sqrt(s.units.length / Math.max(1, built)) * 1.04;
  // the plan's built centroid is pinned near the footprint's
  let px = 0, py = 0, n = 0; for (let y = 0; y < P.h; y += 2) for (let x = 0; x < P.w; x += 2) { const v = P.k[y * P.w + x]; if (v !== PK.OPEN && v !== PK.WATER) { px += x; py += y; n++; } }
  px /= n || 1; py /= n || 1;
  let fx = 0, fz = 0; for (const [ux, uz] of s.units) { fx += ux + .5; fz += uz + .5; } fx /= s.units.length; fz /= s.units.length;
  const mine = (x, z) => W.own[Math.floor(z) * W.UW + Math.floor(x)] === s.index;
  const sample = []; const step = Math.max(1, Math.round(.35 / sc));
  for (let y = 0; y < P.h; y += step) for (let x = 0; x < P.w; x += step) sample.push([x + .5, y + .5, P.k[y * P.w + x]]);
  let best = null;
  for (let o = 0; o < 8; o++) {
    const tf = makeTf(o, sc, px, py, 0, 0);
    for (let dz = -1.5; dz <= 1.5; dz += .5) for (let dx = -1.5; dx <= 1.5; dx += .5) {
      tf.ox = fx + dx; tf.oz = fz + dz; let v = 0;
      for (const [x, y, k] of sample) { const [wx, wz] = tf.to(x, y);
        if (k === PK.WATER) { if (W.isWater(wx, wz) || W.riverDist(wx, wz) < .4) v += .6; continue; }
        if (k === PK.OPEN) continue;
        const wet = W.isWater(wx, wz) || W.riverDist(wx, wz) < .15;
        v += wet ? -3 : mine(wx, wz) ? 1 : -.4; }
      for (const [gx, gy] of P.gates) { const [wx, wz] = tf.to(gx, gy); if (W.roadDist(wx, wz) < .6) v += 6; }
      if (!best || v > best.v) best = { v, o, ox: tf.ox, oz: tf.oz }; }
  }
  return makeTf(best.o, sc, px, py, best.ox, best.oz);
}
function makeTf(o, sc, px, py, ox, oz) {
  const r = o & 3, m = o >> 2, c = [1, 0, -1, 0][r], sn = [0, 1, 0, -1][r];
  const tf = { o, sc, px, py, ox, oz,
    to(x, y) { let u = x - px, v = y - py; if (m) u = -u; return [tf.ox + (u * c - v * sn) * sc, tf.oz + (u * sn + v * c) * sc]; },
    from(X, Z) { const a = (X - tf.ox) / sc, b = (Z - tf.oz) / sc; let u = a * c + b * sn, v = -a * sn + b * c; if (m) u = -u; return [u + px, v + py]; },
    /** a plan direction (dx, dy) on the map */
    dir(dx, dy) { if (m) dx = -dx; return [dx * c - dy * sn, dx * sn + dy * c]; } };
  return tf;
}
