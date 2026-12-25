// @ts-nocheck
// ──────────────────────────────────────────────
// What of a town's streets the tunnels under it follow (shared world/town-sewer.ts carves the map from this): a coarse
// plan of its main streets and squares, and the ways down in them. Whole-town places, so every map of a large town
// knows which of them stand in it. A city's ward lanes are filled in as they are walked, so only its main streets count.
// ──────────────────────────────────────────────
import { K } from './grid.js';
import { MW, MH } from '../towngen.js';

const MAX_W = 60, MAX_H = 44, WAYS = 24;
const PLANS = new WeakMap();

/** { w, h, k, across, ways: [{ x, y, c, tx, ty, near }] }: k a character a cell ('.' none, 'm' main street, 's' square, 'd' a side street's drain);
 *  a way's cell of the plan, its map of the town and where on that map it stands, and what it stands by. */
export function streetsBelow(T) {
  if (PLANS.has(T.Q)) return PLANS.get(T.Q);
  const G = T.Q.G, city = !!T.L, main = (k) => k === K.MAIN || k === K.GATE, square = (k) => k === K.SQUARE, street = (k) => !city && (k === K.STREET || k === K.LANE);
  let x0 = G.W, y0 = G.H, x1 = -1, y1 = -1; const on = (k) => main(k) || square(k) || street(k);
  for (let y = 0; y < G.H; y++) for (let x = 0; x < G.W; x++) if (on(G.k[y * G.W + x])) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  if (x1 < 0) return null;
  const b = Math.max(1, Math.ceil(Math.max((x1 - x0 + 1) / (MAX_W - 4), (y1 - y0 + 1) / (MAX_H - 4))));
  // a margin of two cells, and room for the chambers dug beside a small town's few streets
  const w = Math.min(MAX_W, Math.max(28, Math.ceil((x1 - x0 + 1) / b) + 8)), h = Math.min(MAX_H, Math.max(22, Math.ceil((y1 - y0 + 1) / b) + 8));
  const ox = Math.floor((w - Math.ceil((x1 - x0 + 1) / b)) / 2), oy = Math.floor((h - Math.ceil((y1 - y0 + 1) / b)) / 2);
  const n = new Int16Array(w * h), sq = new Int16Array(w * h), side = new Int16Array(w * h), cellOf = (x, y) => [Math.floor((x - x0) / b) + ox, Math.floor((y - y0) / b) + oy];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const k = G.k[y * G.W + x]; if (!on(k)) continue; const [cx, cy] = cellOf(x, y); const i = cy * w + cx; if (street(k)) side[i]++; else n[i]++; if (square(k)) sq[i]++; }
  let k = ''; for (let i = 0; i < w * h; i++) k += sq[i] * 2 >= b * b ? 's' : n[i] >= Math.max(1, b * .8) ? 'm' : n[i] + side[i] >= Math.max(1, b * .8) ? 'd' : '.';
  // the ways down: spread over the town, the first by its market
  const mk = T.Q.market, from = mk ? [mk.cx, mk.cy] : [(x0 + x1) / 2, (y0 + y1) / 2], open = [];
  for (let y = Math.max(1, y0); y < Math.min(G.H - 1, y1); y++) for (let x = Math.max(1, x0); x < Math.min(G.W - 1, x1); x++) { const u = x % MW, v = y % MH;
    if (u < 5 || v < 5 || u > MW - 6 || v > MH - 6) continue; let ok = !square(G.k[y * G.W + x]); for (let dy = -1; dy <= 1 && ok; dy++) for (let dx = -1; dx <= 1; dx++) if (!on(G.k[(y + dy) * G.W + x + dx])) { ok = false; break; } if (ok) open.push([x, y]); }
  const ways = [], far = open.map(() => 1e9), take = (i) => { const [x, y] = open[i]; ways.push([x, y]); open.forEach(([a, c], j) => { far[j] = Math.min(far[j], Math.hypot(a - x, c - y)); }); };
  if (open.length) { let best = 0; open.forEach(([x, y], i) => { if (Math.hypot(x - from[0], y - from[1]) < Math.hypot(open[best][0] - from[0], open[best][1] - from[1])) best = i; }); take(best); }
  while (ways.length && ways.length < WAYS) { let best = 0; for (let i = 1; i < far.length; i++) if (far[i] > far[best]) best = i; if (far[best] < 20) break; take(best); }
  const across = T.maps[0], marks = [...(mk ? [[mk.cx, mk.cy, 'the market square']] : []), ...(T.Q.gates || []).map((g) => [g.cx, g.cy, 'a gate']), ...(city ? T.Q.city.S.gates.map((g) => [g.cx, g.cy, 'a gate']) : []), ...(city ? T.Q.city.S.precincts || [] : []).map((q) => [q.x0 + q.w / 2, q.y0 + q.h / 2, `the ${q.type}`]), ...(city ? [] : T.Q.buildings).filter((q) => q.type && q.role !== 'gate' && q.role !== 'walltower' && q.role !== 'marketmark').map((q) => [q.cx, q.cy, `the ${q.type}`])];
  const nearOf = (x, y) => { let best = null; for (const [a, c, word] of marks) { const d = Math.hypot(a - x, c - y); if (d < (city ? 26 : 16) && (!best || d < best[0])) best = [d, word]; } return best ? best[1].slice(0, 60) : ''; };
  const plan = { w, h, k, across, ways: ways.map(([x, y]) => { const [cx, cy] = cellOf(x, y); return { x: cx, y: cy, c: Math.floor(y / MH) * across + Math.floor(x / MW), tx: x % MW + .5, ty: y % MH + .5, near: nearOf(x, y) }; }) };
  PLANS.set(T.Q, plan); return plan;
}
