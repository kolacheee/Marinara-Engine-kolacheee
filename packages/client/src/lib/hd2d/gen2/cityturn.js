// @ts-nocheck
// gen2/cityturn.js: a real city's plan turned so its shore or river is on the side it really is, and its quarters and
// landmarks put where they really lie from its middle (the positions are in shared world/real-city-plans.ts).

/** Turn a finished skeleton (planned with its water to the south) so the water is to the given side: N flips it, E and W
 *  lay it on its side. The outline of every map stays whole: a quarter turn is planned on maps lying on their side. */
export function turnCity(S, side) {
  if (side === 'S') return;
  const G = S.G, W = G.W, H = G.H, lie = side === 'E' || side === 'W', W2 = lie ? H : W, H2 = lie ? W : H;
  // where a cell goes: E swaps its two numbers, W swaps them and mirrors, N mirrors top to bottom
  const cell = (x, y) => side === 'N' ? [x, H - 1 - y] : side === 'E' ? [y, x] : [H - 1 - y, x];
  const point = (x, y) => side === 'N' ? [x, H - y] : side === 'E' ? [y, x] : [H - y, x];   // a middle, measured between cells
  const way = (x, y) => side === 'N' ? [x, -y] : side === 'E' ? [y, x] : [-y, x];
  const to = new Int32Array(G.n); for (let i = 0; i < G.n; i++) { const [x, y] = cell(i % W, (i / W) | 0); to[i] = y * W2 + x; }
  for (const key of Object.keys(G)) { const a = G[key]; if (!ArrayBuffer.isView(a) || a.length !== G.n) continue; const b = a.slice(); for (let i = 0; i < G.n; i++) a[to[i]] = b[i]; }
  G.W = W2; G.H = H2;
  G.I = (x, y) => y * W2 + x; G.in = (x, y) => x >= 0 && y >= 0 && x < W2 && y < H2;
  G.at = (x, y) => G.k[G.I(Math.max(0, Math.min(W2 - 1, x)), Math.max(0, Math.min(H2 - 1, y)))];
  G.set = (x, y, v) => { if (G.in(x, y)) G.k[G.I(x, y)] = v; };
  const box = (o) => { const [ax, ay] = cell(o.x0, o.y0), [bx, by] = cell(o.x0 + o.w - 1, o.y0 + o.h - 1); o.x0 = Math.min(ax, bx); o.y0 = Math.min(ay, by); if (lie) [o.w, o.h] = [o.h, o.w]; [o.cx, o.cy] = point(o.cx, o.cy); };
  S.markets.forEach(box); S.precincts.forEach((p) => { box(p); if (lie && p.core) p.core = [p.core[1], p.core[0]]; });
  for (const g of S.gates) [g.cx, g.cy] = cell(g.cx, g.cy);
  S.core = cell(...S.core); S.flow = way(...S.flow); S.bars = S.bars.map((b) => cell(...b)); S.towers = S.towers.map((b) => cell(...b)); S.villages = S.villages.map((b) => cell(...b));
  for (const a of S.access || []) a.at = cell(...a.at);
  for (const w of S.wards) { if (w.seed) w.seed = cell(...w.seed); if (w.x1 < 0) continue; const [ax, ay] = cell(w.x0, w.y0), [bx, by] = cell(w.x1, w.y1); w.x0 = Math.min(ax, bx); w.x1 = Math.max(ax, bx); w.y0 = Math.min(ay, by); w.y1 = Math.max(ay, by); }
  S.seaY = -1; S.planned = null;
}

const SIDES = [['North', 0, -1], ['South', 0, 1], ['West', -1, 0], ['East', 1, 0]];
/** Name every ward by the real quarter that lies where it does, and put the landmarks at their spots. The city is drawn
 *  smaller than it is, so what counts is the bearing from the middle and the order outward; a ward left over takes its
 *  nearest quarter's name with the side of it it is on. */
export function placeQuarters(S, place) {
  const G = S.G, mid = S.markets[0] ? [S.markets[0].cx, S.markets[0].cy] : S.core, sum = new Map();
  for (let i = 0; i < G.n; i++) { const w = G.ward[i]; if (w < 0) continue; const s = sum.get(w) || [0, 0, 0]; s[0] += i % G.W; s[1] += (i / G.W) | 0; s[2]++; sum.set(w, s); }
  const wards = S.wards.filter((w) => w.cells > 0 && sum.has(w.id)).map((w) => { const s = sum.get(w.id); return { w, x: s[0] / s[2] - mid[0], y: s[1] / s[2] - mid[1] }; });
  if (!wards.length) return null;
  const mean = (list) => list.reduce((a, q) => a + Math.hypot(q.x, q.y), 0) / Math.max(1, list.length);
  // distances drawn in: a far suburb stands at the edge, the middle keeps its room
  const near = place.quarters.slice().sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)).slice(0, wards.length);
  const pull = (q) => { const d = Math.hypot(q.x, q.y) || 1e-6, f = Math.pow(d, .7) / d; return { name: q.name, kind: q.kind, x: q.x * f, y: -q.y * f }; };
  const drawn = near.map((q) => ({ ...pull(q), over: !!q.over })), k = mean(wards) / (mean(drawn) || 1); for (const q of drawn) { q.x *= k; q.y *= k; }
  const wet = place.quarters.some((q) => q.over), wide = 9 * mean(wards) ** 2, far = (a, q) => (q ? (a.x - q.x) ** 2 + (a.y - q.y) ** 2 + (wet && !!a.w.over !== q.over ? wide : 0) : 0);   // over the river is over the river
  // a city seen from one of its quarters (its plan puts that one right in the middle): the market stands in it
  const home = drawn.find((q) => !q.x && !q.y), core = home && wards.find((a) => a.w.id === G.ward[G.I(Math.floor(mid[0]), Math.floor(mid[1]))]);
  const pairs = []; for (const a of wards) for (const q of drawn) pairs.push([(core && a === core) !== (core && q === home) ? Infinity : far(a, q), a, q]);
  pairs.sort((a, b) => (a[0] === b[0] ? 0 : a[0] - b[0]));
  // each quarter its nearest ward still free, then swaps while two of them would both be nearer the other way round
  const has = new Map(), of = new Map(); for (const [d, a, q] of pairs) if (d < Infinity && !has.has(a) && !of.has(q)) { has.set(a, q); of.set(q, a); }
  for (let again = true, n = 0; again && n < 40; n++) { again = false; for (const a of wards) for (const b of wards) { if (a === b || (core && (a === core || b === core))) continue; const p = has.get(a), q = has.get(b); if (!p && !q) continue; if (far(a, q) + far(b, p) + 1e-6 < far(a, p) + far(b, q)) { q ? has.set(a, q) : has.delete(a); p ? has.set(b, p) : has.delete(b); again = true; } } }
  const taken = new Set([...has.values()].map((q) => q.name));
  for (const [a, q] of has) a.w.name = q.name;
  const named = [...has.entries()];
  for (const a of wards) { if (has.has(a)) continue; const off = (b) => Math.hypot(b.x - a.x, b.y - a.y) + (!!a.w.over !== !!b.w.over ? 1e4 : 0), [b, q] = named.slice().sort((m, n) => off(m[0]) - off(n[0]))[0];
    const by = SIDES.slice().sort((m, n) => (n[1] * (a.x - b.x) + n[2] * (a.y - b.y)) - (m[1] * (a.x - b.x) + m[2] * (a.y - b.y))), bare = q.name.replace(/^The /, '');
    const name = [...by.slice(0, 2).map((s) => `${s[0]} ${bare}`), `Upper ${bare}`, `Lower ${bare}`, `Outer ${bare}`, `${by[2][0]} ${bare}`, `${by[3][0]} ${bare}`, `New ${bare}`].find((n) => !taken.has(n)) || bare;
    taken.add(name); a.w.name = name; }
  S.marks = place.marks.map((m) => { const q = pull(m); let x = mid[0] + q.x * k, y = mid[1] + q.y * k;
    // drawn in to the town's own ground: the nearest cell a ward holds
    let best = null; for (const { w } of wards) { const cx = Math.max(w.x0, Math.min(w.x1, x)), cy = Math.max(w.y0, Math.min(w.y1, y)), d = Math.hypot(cx - x, cy - y); if (!best || d < best[0]) best = [d, cx, cy]; }
    // one standing well outside the town (a district's view of the whole city: the cathedral downtown, seen from Santa Monica)
    // is still known by its way, but no church here takes its name
    const away = m.far || best[0] > 8; [x, y] = [best[1], best[2]]; return { name: m.name, kind: m.kind, x, y, ...(away ? { far: true } : {}) }; });
  if (S.markets[0]) S.markets[0].name = place.square;
  return (spot) => { const q = pull(spot); return { x: mid[0] + q.x * k, y: mid[1] + q.y * k }; };   // where a place's kilometers lie on the drawn city
}

const bare = (t) => String(t || '').toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/^\s*the\s+/u, '').replace(/\s+/g, ' ').trim();
/** A station's name with the word itself, unless it has it already. */
export const stationName = (name) => (/station|bahnhof|junction/iu.test(name) ? name : `${name} station`);
/** A park the story names, and no street, house or station called after one. */
const PARK = / (park|gardens?|common|commons|woods|grove|caern)(?! (street|avenue|road|lane|place|row|drive|hotel|house|apartments?|flats?|tower|station|police|hospital|school|church|museum|library|theat(re|er)|cafe|diner|bar|pub)) /u;
/** Where in a real city a place's name says it is: the landmark it names, else the middle of the quarter it names. */
export function realSpot(S, words) {
  const text = ` ${bare(words)} `, said = (name) => text.includes(` ${bare(name)} `);
  // a park: the drawn park nearest to it, for its grass, and not the houses beside it (Sonnet Werewolf playtest, 2026-12-28)
  const inPark = (at) => { if (!PARK.test(text)) return at; let best = null; for (const p of S.precincts ?? []) { if (p.type !== 'park') continue; const d = Math.hypot(p.cx - at.x, p.cy - at.y); if (!best || d < best[0]) best = [d, p]; } return best ? { x: best[1].cx, y: best[1].cy, open: true } : at; };
  const longest = (list) => list.filter((each) => said(each.name)).sort((a, b) => b.name.length - a.name.length)[0];
  // "the station at Clark and Lake", "the Halsted stop": the elevated line's own, before a landmark whose name is part of it
  const stop = longest(S.stations ?? []); if (stop && ((/ (station|stop|platform|elevated|the el|the l|train|trains|s-bahn|u-bahn|metro) /u.test(text) && !/ (police|fire|gas|petrol|power|bus|radio) station /u.test(text)) || / and /u.test(` ${bare(stop.name)} `))) return { x: stop.x, y: stop.y, stop: stop.name };
  const mark = longest(S.marks); if (mark) return inPark({ x: mark.x, y: mark.y });
  const w = longest(S.wards.filter((each) => each.cells > 0)); if (w) return inPark({ x: (w.x0 + w.x1) / 2, y: (w.y0 + w.y1) / 2 }); return stop && bare(words) === bare(stop.name) ? { x: stop.x, y: stop.y, stop: stop.name } : null;   // ("Western" is a station, "the western docks" are not)
}
