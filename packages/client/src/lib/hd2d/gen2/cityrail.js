// @ts-nocheck
// gen2/cityrail.js: a real city's elevated railways laid over its drawn streets, station to station (the lines are in shared
// world/real-city-rails.ts). What comes out is plain data on the skeleton: S.rails = [{ name, kind, pts, stops }], the
// points in cells, each on the middle of the street the track runs over.
import { K, isWay, isWater } from './grid.js';

export const DECK = 3.45;   // how high the track lies over the street, well over a head and a street lamp
const N = [[1, 0], [0, 1], [-1, 0], [0, -1]];

/** The way over the streets from one cell to another, or null: along wide streets for choice, over water where it must, with
 *  as few turns as it can. `laid` cells hold a track already, which another line shares. */
function route(G, laid, from, to) {
  const pad = 40, x0 = Math.max(0, Math.min(from[0], to[0]) - pad), y0 = Math.max(0, Math.min(from[1], to[1]) - pad), x1 = Math.min(G.W - 1, Math.max(from[0], to[0]) + pad), y1 = Math.min(G.H - 1, Math.max(from[1], to[1]) + pad), w = x1 - x0 + 1, h = y1 - y0 + 1;
  const cost = new Float32Array(w * h); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = G.I(x, y), k = G.k[i];
    let c = Infinity; if (k === K.MAIN || k === K.ROAD || k === K.BRIDGE) c = 1; else if (k === K.STREET) c = 1.25; else if (k === K.QUAY) c = 2; else if (k === K.SQUARE) c = 2.5; else if (isWay(k)) c = 4; else if (isWater(k)) c = 3; else if (k === K.OUT && G.prc[i] < 0) c = 2;   // ground nobody has built on yet: the line brings a street of its own
    if (c < Infinity && isWay(k) && !(G.in(x - 1, y) && isWay(G.k[i - 1]) && isWay(G.k[Math.min(G.n - 1, i + 1)])) && !(isWay(G.k[Math.max(0, i - G.W)]) && isWay(G.k[Math.min(G.n - 1, i + G.W)]))) c += 1;
    cost[(y - y0) * w + x - x0] = laid.has(i) ? c * .5 : c; }
  const at = (p) => (p[1] - y0) * w + p[0] - x0, S = at(from), E = at(to), best = new Float32Array(w * h * 4).fill(Infinity), prev = new Int32Array(w * h * 4).fill(-1), heap = [];
  const push = (f, s) => { let i = heap.push([f, s]) - 1; while (i && heap[(i - 1) >> 1][0] > f) { heap[i] = heap[(i - 1) >> 1]; i = (i - 1) >> 1; } heap[i] = [f, s]; };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= last[0]) break; heap[i] = heap[c]; i = c; } heap[i] = last; } return top; };
  const far = (c) => (Math.abs(c % w - (E % w)) + Math.abs(((c / w) | 0) - ((E / w) | 0))) * .5;
  for (let d = 0; d < 4; d++) { best[S * 4 + d] = 0; push(far(S), S * 4 + d); }
  while (heap.length) { const [f, s] = pop(), c = s >> 2, d = s & 3; if (f > best[s] + far(c) + 1e-3) continue;
    if (c === E) { const out = []; for (let q = s; q >= 0; q = prev[q]) { const p = q >> 2; out.push([p % w + x0, ((p / w) | 0) + y0]); } return out.reverse(); }
    const cx = c % w, cy = (c / w) | 0;
    for (let e = 0; e < 4; e++) { if (e === ((d + 2) & 3)) continue; const nx = cx + N[e][0], ny = cy + N[e][1]; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue; const j = ny * w + nx, g = best[s] + cost[j] + (e === d ? 0 : 5); if (g < best[j * 4 + e] - 1e-4) { best[j * 4 + e] = g; prev[j * 4 + e] = s; push(g + far(j), j * 4 + e); } } }
  return null;
}

/** A run of cells as the points of a line on the middle of the street under it, its small steps drawn straight. */
function middle(G, cells) {
  const pts = [], run = (a, b) => { // cells a..b lie on one row or column: the middle of the street's width there
    const [x, y] = cells[a], along = cells[b][0] !== x ? [1, 0] : [0, 1], side = [along[1], along[0]], mids = [];
    for (let i = a; i <= b; i++) { const [cx, cy] = cells[i], reach = (s) => { let n = 0; while (n < 4 && G.in(cx + side[0] * s * (n + 1), cy + side[1] * s * (n + 1)) && isWay(G.at(cx + side[0] * s * (n + 1), cy + side[1] * s * (n + 1)))) n++; return n; }; const l = reach(-1), m = reach(1); if (l + m <= 3) mids.push((m - l) / 2); }
    mids.sort((p, q) => p - q); const off = mids.length ? mids[mids.length >> 1] : 0; return { a, b, x: x + .5 + side[0] * off, y: y + .5 + side[1] * off, along };
  };
  if (cells.length < 2) return cells.map(([x, y]) => [x + .5, y + .5]);
  const runs = []; for (let a = 0; a < cells.length - 1;) { const dx = cells[a + 1][0] - cells[a][0], dy = cells[a + 1][1] - cells[a][1]; let b = a + 1; while (b + 1 < cells.length && cells[b + 1][0] - cells[b][0] === dx && cells[b + 1][1] - cells[b][1] === dy) b++; runs.push(run(a, b)); a = b; }
  const on = (r, [x, y]) => r.along[0] ? [x + .5, r.y] : [r.x, y + .5];
  pts.push(on(runs[0], cells[0])); for (let i = 1; i < runs.length; i++) { const p = runs[i - 1], q = runs[i]; pts.push(p.along[0] ? [q.x, p.y] : [p.x, q.y]); } pts.push(on(runs.at(-1), cells.at(-1)));
  // the steps of a street that wanders become a slant (Douglas and Peucker)
  const keep = (a, b) => { const [ax, ay] = pts[a], [bx, by] = pts[b], L = Math.hypot(bx - ax, by - ay); let far = 0, at = -1; for (let i = a + 1; i < b; i++) { const d = L < 1 ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs((bx - ax) * (pts[i][1] - ay) - (by - ay) * (pts[i][0] - ax)) / L;   // (a ring ends where it began)
      if (d > far) { far = d; at = i; } } return far > 1.1 ? [...keep(a, at), ...keep(at, b)] : [b]; };
  return [pts[0], ...keep(0, pts.length - 1).map((i) => pts[i])];
}

/** Lay the lines of `place` over the skeleton's streets; `spot` puts a place's kilometers on the drawn city. */
export function layRails(S, place, spot) {
  const G = S.G, laid = new Set(), stations = new Map(); S.rails = [];
  // the street cell a station stands over: the widest near its spot
  const near = (x, y, most) => { let best = null; for (let r = 0; r <= most && (!best || r < best[0] + 3); r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const cx = Math.round(x) + i, cy = Math.round(y) + j; if (!G.in(cx, cy) || cx < 3 || cy < 3 || cx > G.W - 4 || cy > G.H - 4) continue; const k = G.at(cx, cy); if (k !== K.MAIN && k !== K.STREET && k !== K.ROAD && !(k === K.OUT && G.prc[G.I(cx, cy)] < 0)) continue;
    const d = Math.hypot(i, j) + (k === K.STREET ? 3 : k === K.OUT ? 6 : 0) - (laid.has(G.I(cx, cy)) ? 4 : 0); if (!best || d < best[0]) best = [d, cx, cy]; } return best && [best[1], best[2]]; };
  for (const line of place.rails || []) {
    let last = null, cells = [], legs = [];
    const close = () => { if (cells.length > 6) legs.push(cells); cells = []; };
    const stops = [];
    for (const stop of line.stops) { let at = stop.name ? stations.get(stop.name) : null;
      if (!at) { const q = spot(stop); at = near(q.x, q.y, 14); if (!at) { close(); last = null; continue; }
        // two stations closer than their platforms are long would run into one another: this one bends the line and no more
        if (stop.name) { if ([...stations.values()].some((o) => Math.hypot(o[0] - at[0], o[1] - at[1]) < 14)) { if (last && Math.hypot(last[0] - at[0], last[1] - at[1]) < 3) continue; } else { stations.set(stop.name, at); } } }
      if (last) { if (last[0] === at[0] && last[1] === at[1]) continue; const leg = route(G, laid, last, at); if (leg) for (const c of cells.length ? leg.slice(1) : leg) { const b = cells.at(-2); if (b && b[0] === c[0] && b[1] === c[1]) cells.pop(); else cells.push(c); }   // (never up a side street to a station and back again: that one stands at the corner)
         else close(); }
      if (stop.name && stations.get(stop.name) === at) stops.push({ name: stop.name, x: at[0] + .5, y: at[1] + .5 });
      last = at; }
    close();
    legs.forEach((leg, n) => { for (const [x, y] of leg) { laid.add(G.I(x, y)); if (G.at(x, y) === K.OUT) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (G.in(x + i, y + j) && G.at(x + i, y + j) === K.OUT && G.prc[G.I(x + i, y + j)] < 0) G.set(x + i, y + j, K.STREET); } const pts = middle(G, leg), over = (s) => { let best = null; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], L2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1, t = Math.max(0, Math.min(1, ((s.x - ax) * (bx - ax) + (s.y - ay) * (by - ay)) / L2)), x = ax + (bx - ax) * t, y = ay + (by - ay) * t, d = Math.hypot(x - s.x, y - s.y); if (!best || d < best.d) best = { d, x, y }; } return best; };
      const mine = []; for (const s of stops) { const o = over(s); if (!o || o.d > 14 || mine.some((m) => m.name === s.name || Math.hypot(m.x - o.x, m.y - o.y) < 14)) continue; mine.push({ name: s.name, x: o.x, y: o.y }); stations.set(s.name, [Math.floor(o.x), Math.floor(o.y)]); }
      S.rails.push({ name: line.name, kind: line.kind, from: line.from, part: n, pts, stops: mine }); });
  }
  // the track itself, once where lines share it, in pieces from post to post; and each station once, with the lines that call there
  const free = (x, y, nx, ny) => { let least = 2; for (const s of [1, -1]) { let d = 0; while (d < 2 && G.in(Math.floor(x + nx * s * (d + .1)), Math.floor(y + ny * s * (d + .1))) && (isWay(G.at(Math.floor(x + nx * s * (d + .1)), Math.floor(y + ny * s * (d + .1)))) || isWater(G.at(Math.floor(x + nx * s * (d + .1)), Math.floor(y + ny * s * (d + .1)))))) d += .1; least = Math.min(least, d); } return least; };
  // where each station really stands, in kilometers: the town draws the city in, a ride takes the time of the real way
  const km = new Map(); for (const line of place.rails || []) for (const stop of line.stops) if (stop.name && !km.has(stop.name)) km.set(stop.name, [stop.x, stop.y]);
  S.track = []; S.stations = []; const laidAt = new Map(), cell = (x, y) => Math.floor(x / 4) + ',' + Math.floor(y / 4);
  for (const line of S.rails) { for (let i = 1; i < line.pts.length; i++) { const [ax, ay] = line.pts[i - 1], [bx, by] = line.pts[i], len = Math.hypot(bx - ax, by - ay); if (len < .05) continue; const n = Math.max(1, Math.round(len / 4)), dx = (bx - ax) / len, dy = (by - ay) / len;
      for (let k = 0; k < n; k++) { const a = [ax + dx * len * k / n, ay + dy * len * k / n], b = [ax + dx * len * (k + 1) / n, ay + dy * len * (k + 1) / n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; let had = false;
        for (let j = -1; j <= 1 && !had; j++) for (let h = -1; h <= 1 && !had; h++) for (const t of laidAt.get(cell(mx + h * 4, my + j * 4)) || []) { const u = (mx - t.a[0]) * t.dx + (my - t.a[1]) * t.dy, off = Math.abs((mx - t.a[0]) * t.dy - (my - t.a[1]) * t.dx); if (u > -.6 && u < t.len + .6 && off < 1 && Math.abs(t.dx * dx + t.dy * dy) > .8) { had = true; break; } }
        if (had) continue; const t = { a, b, kind: line.kind, free: free(a[0], a[1], -dy, dx), dx, dy, len: len / n }; S.track.push(t); const key = cell(mx, my); if (!laidAt.has(key)) laidAt.set(key, []); laidAt.get(key).push(t); } }
    for (const s of line.stops) { const had = S.stations.find((o) => o.name === s.name); if (had) { if (!had.lines.includes(line.name)) had.lines.push(line.name); continue; }
      let best = null; for (let i = 1; i < line.pts.length; i++) { const [ax, ay] = line.pts[i - 1], [bx, by] = line.pts[i], len = Math.hypot(bx - ax, by - ay) || 1, dx = (bx - ax) / len, dy = (by - ay) / len, u = Math.min(len, Math.max(0, (s.x - ax) * dx + (s.y - ay) * dy)), d = Math.hypot(ax + dx * u - s.x, ay + dy * u - s.y); if (!best || d < best.d - .1 || (d < best.d + .1 && len > best.len)) best = { d, ax, ay, dx, dy, len, u }; }
      // the platforms lie on a straight, not round a corner
      const u = best.len > 7.4 ? Math.min(best.len - 3.7, Math.max(3.7, best.u)) : best.len / 2, x = best.ax + best.dx * u, y = best.ay + best.dy * u; Object.assign(s, { x, y }); S.stations.push({ name: s.name, x, y, dx: best.dx, dy: best.dy, kind: line.kind, free: free(x, y, -best.dy, best.dx), lines: [line.name], ...(km.has(s.name) ? { km: km.get(s.name) } : {}) }); } }
  S.railCity = String(place.name || '').toLowerCase();
}
