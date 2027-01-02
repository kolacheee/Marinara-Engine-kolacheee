// @ts-nocheck
// gen2/town2.js: the second-generation town generator. A town starts from what it is (profile), places the
// buildings its institutions and trades need in the order towns grew, then cuts streets and plots around them.
// Engine code: culture-neutral. Building types, sizes, counts and social needs come from spec.grammar.
import { MW, MH, K, RANK, N4, N8, SIDE, rngOf, makeGrid, field, sat, frame, doorOut, isWater, isWay } from './grid.js';

const OPP = { n: 's', s: 'n', e: 'w', w: 'e' };
const ALLO = [{ f: 's', m: 0 }, { f: 's', m: 1 }, { f: 'e', m: 0 }, { f: 'e', m: 1 }, { f: 'w', m: 0 }, { f: 'w', m: 1 }, { f: 'n', m: 0 }, { f: 'n', m: 1 }];
const BASES = ['market', 'road', 'bridge', 'port', 'fishing', 'mining'];

export function profileOf(spec) {
  // a fishing place that has grown to a town is a port (town panel 2026-12-31: fishing rank 2 came out as rank 1)
  const basis0 = BASES.includes(spec.basis) ? spec.basis : 'market', basis = basis0 === 'fishing' && (spec.rank | 0) >= 2 ? 'port' : basis0, rank = Math.max(0, Math.min(3, spec.rank | 0));
  const r = rngOf((spec.seed | 0) * 31 + 5);
  // one map of a town at real density (spec.multi off), or the whole town at its real size over as many maps as it needs
  const pop = spec.pop || (spec.multi ? [200, 750, 2000, 3500][rank] * (.85 + r() * .3) | 0 : [150, 320, 250, 280][rank] + Math.round((r() - .5) * 40));
  const water = basis === "fishing" ? false : spec.water ?? (basis === "bridge" || basis === "port" || basis === "mining" || r() < .6);
  /* one salvage village in three never raised a fence: a camp strung along its ways (scrap panels r10-r16 2027-01-02: the three villages one walled plan) */
  return { basis, rank, pop, households: Math.round(pop / 4.75), planted: !!spec.planted, walled: spec.wallMode === 'none' ? false : spec.walled ?? ((spec.wallMode ? (spec.wallMode === 'ring' && rank >= 1) || (spec.wallMode === 'ring0' && !(rank === 0 && ((spec.seed | 0) % 3) === 1)) || (spec.wallMode === 'rect' && basis !== 'road' && (rank >= 2 || (rank === 1 && rngOf((spec.seed | 0) * 53 + 11)() < .4))) : rank >= 3 || (rank >= 2 && rngOf((spec.seed | 0) * 53 + 11)() < .75)) && basis !== 'fishing'), wallMode: spec.wallMode || null,
    // the setting (town panels 2026-12-31): a modern town's wall is long gone, its line a ring road (rank 2, or half the rank-1 towns)
    setting: spec.setting || null, blvd: spec.setting === 'modern' && rank >= 2,   // a market town's ring road ran through empty lawn on the old wall line (modern panels r5-r8 2027-01-01): cities only
    lord: spec.lord ?? (rank >= 2 && r() < .35), region: spec.region || 'en', spec: spec.specs || [], water, maps: spec.maps || (spec.multi ? mapsFor(pop, rank) : [1, 1]) };
}

// how many maps a town of this size needs: about 1,700 cells of town ground per map once streets, gardens and the edge are counted
export function mapsFor(pop, rank) { const need = pop / 4.75 * 12.5 + 600 * (rank + 1), n = Math.max(1, Math.ceil(need / 1700));
  return n <= 1 ? [1, 1] : n === 2 ? [2, 1] : n <= 4 ? [2, 2] : n <= 6 ? [3, 2] : [3, 3]; }

export function generate(spec) {
  const gm = spec.grammar, seed = spec.seed | 0, B0 = spec.base || null, pf = B0 ? B0.pf : profileOf(spec);   // spec.base: fill one ward of a city skeleton (its grid window, ground, market, gates)
  const r = rngOf(seed * 7919 + BASES.indexOf(pf.basis) * 131 + pf.rank * 17 + (pf.planted ? 7 : 0) + 1);
  // the first draw of rngOf on a small seed is never low (seeds 1-8 all gave .37 or more, so no town was ever a T): a third draw of a spread seed
  const seedPick = (k) => { const f = rngOf(seed * 7907 + k * 104729); f(); f(); return f(); };
  const ri = (a, b) => a + Math.floor(r() * (b - a + 1)), pick = (a) => a[Math.floor(r() * a.length)], cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const G = B0 ? B0.G : makeGrid(spec.W || MW * pf.maps[0], spec.H || MH * pf.maps[1]), { W, H, I } = G, k = G.k;
  // positions are laid out for one 52x48 map and stretched to the town's size; sizes (widths, depths) are not
  const X = (v) => Math.round(v * W / MW), Y = (v) => Math.round(v * H / MH), rx = (a, b) => X(ri(a, b)), ry = (a, b) => Y(ri(a, b));
  // seams between maps: no building or house straddles one (each map builds its own)
  const ox = B0 ? B0.ox : 0, oy = B0 ? B0.oy : 0;   // a ward's window sits at (ox, oy) in the city: seams fall on the city's map lines
  const seamX = (x0, w) => Math.floor((x0 + ox) / MW) !== Math.floor((x0 + ox + w - 1) / MW), seamY = (y0, h) => Math.floor((y0 + oy) / MH) !== Math.floor((y0 + oy + h - 1) / MH);
  const nMaps = pf.maps[0] * pf.maps[1], mapOf = (i) => Math.floor((i % W + ox) / MW) + Math.floor((((i / W) | 0) + oy) / MH) * 64, crossSeam = (x0, y0, w, h) => Math.floor((x0 + ox) / MW) !== Math.floor((x0 + ox + w - 1) / MW) || Math.floor((y0 + oy) / MH) !== Math.floor((y0 + oy + h - 1) / MH);
  const T0 = performance.now(), report = [], B = [];
  const note = (s) => report.push(s);
  const P = { G, pf, grammar: gm.id, seed, buildings: B, plots: [], gates: [], towers: [], report, market: null, start: null, flow: [1, 0], wind: spec.wind || [0.92, -0.38] };
  if (B0) { P.gates = B0.gates.map((g) => ({ ...g })); P.flow = B0.flow || P.flow; }

  // ---------------- terrain: ground height, water ----------------
  if (!B0) { const n = (s) => { const gw = Math.ceil(W / s) + 2, gh = Math.ceil(H / s) + 2, v = Float32Array.from({ length: gw * gh }, r), sm = (t) => t * t * (3 - 2 * t);
      return (x, y) => { const fx = x / s, fy = y / s, ix = Math.floor(fx), iy = Math.floor(fy), tx = sm(fx - ix), ty = sm(fy - iy), a = (i, j) => v[(iy + j) * gw + ix + i];
        return (a(0, 0) * (1 - tx) + a(1, 0) * tx) * (1 - ty) + (a(0, 1) * (1 - tx) + a(1, 1) * tx) * ty; }; };
    const n1 = n(14), n2 = n(6), north = pf.basis === 'mining' ? 1.4 : .5;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) G.h[I(x, y)] = n1(x, y) * .7 + n2(x, y) * .25 + (1 - y / H) * north; }
  // a canal of our own day runs straight, its banks engineered (modern panels r5-r10 2027-01-01: the canal stepped sideways); the draw is still made so the town is laid the same
  const canal = /^(modern|cyber|space)$/.test(pf.setting || ''), wob = () => { if (pf.planted) return 0; const v = r() < .5 ? 0 : pick([-1, 1]); return canal ? 0 : v; };
  let riverY = -1, streamX = -1, seaY = -1;
  if (B0) { /* the skeleton has the water */ } else if (pf.basis === 'bridge') { riverY = H - 18 + ri(0, 3); let o = 0; for (let x = 0; x < W; x++) { if (x % 9 === 0) o = cl(o + wob(), -1, 1); for (let j = 0; j < 3; j++) G.set(x, riverY + o + j, K.RIVER); } P.flow = [1, 0]; }
  else if (pf.basis === 'port' || pf.basis === 'fishing') { seaY = H - 7; for (let y = seaY; y < H; y++) for (let x = 0; x < W; x++) G.set(x, y, K.SEA);
    for (let y = seaY - 2; y < seaY; y++) for (let x = 0; x < W; x++) G.set(x, y, K.BEACH); P.flow = [0, 1];
    if (pf.water && pf.basis === 'port') { streamX = r() < .5 ? ri(5, 9) : W - 10 + ri(0, 4); let o = 0; for (let y = 0; y < seaY; y++) { if (y % 8 === 0) o = cl(o + wob(), -1, 1); G.set(streamX + o, y, K.STREAM); G.set(streamX + o + 1, y, K.STREAM); } } }
  else if (pf.water) { // a stream: across the bottom third (flowing east) or down one side (flowing south)
    if (pf.basis === 'mining' || r() < .45) { streamX = pf.basis === 'mining' ? W - 10 + ri(0, 3) : pick([ri(5, 8), W - 9 + ri(0, 3)]); let o = 0; const fw = !canal && !pf.planted && (!pf.setting || pf.setting === 'fantasy'), mA = fw ? 1.3 + r() * 1.2 : 0, mP = fw ? 5 + r() * 4 : 0, mPh = fw ? r() * 6.28 : 0;   /* fantasy only, and the dice are thrown only there, so other settings' towns keep their layout (modern/1920s/cyber panels 2027-01-02: towns re-laid, a house on the canal) */   /* a brook winds, a slow curve of a cell or two either side (fantasy panels r5-r7 2027-01-01: the town stream still a straight canal) */
      for (let y = 0; y < H; y++) { const o0 = o; if (mA) o = Math.round(mA * Math.sin(y / mP + mPh)); else if (y % 8 === 0) o = cl(o + wob(), -1, 1); if (o !== o0 && y > 0) for (const yy of [y - 1, y]) for (let x = Math.min(o, o0); x <= Math.max(o, o0) + 1; x++) G.set(streamX + x, yy, K.STREAM); G.set(streamX + o, y, K.STREAM); G.set(streamX + o + 1, y, K.STREAM); if (!canal && (y + streamX) % 13 < 4) G.set(streamX + o + ((((y + streamX) / 13) | 0) % 2 ? 2 : -1), y, K.STREAM); } P.flow = [0, 1]; }   // the bends eased over two rows and the width varying a little (fantasy panels r27-r30 2026-12-31: a straight canal with a square step)
    else { riverY = H - 13 + ri(0, 4); let o = 0; for (let x = 0; x < W; x++) { if (x % 8 === 0) { const w2 = wob(); const oP = o; if (Math.abs(x - W / 2) > 9) o = cl(o + w2, -1, 1); if (o !== oP && x > 0) for (const xx of [x - 1, x]) for (let yy = Math.min(o, oP); yy <= Math.max(o, oP) + 1; yy++) G.set(xx, riverY + yy, K.STREAM); }   /* no jog where the north road crosses (modern panel r29 2026-12-31: the canal halves either side of the bridge did not line up) */ G.set(x, riverY + o, K.STREAM); G.set(x, riverY + o + 1, K.STREAM); } P.flow = [1, 0]; } }
  P.water = { riverY, streamX, seaY };

  // ---------------- through roads and the crossing ----------------
  const ways = gm.ways, mw = ways.main;
  let cx = B0 ? B0.cross[0] : rx(23, 26), cy = B0 ? B0.cross[1] : ry(26, 30); const ns = {};
  if (!B0) {
  if (pf.basis === 'bridge') cy = riverY - ri(9, 12) - (H - MH) / 2 | 0;
  if (pf.basis === 'port') cy = seaY - 15 + ri(0, 3) - (H - MH) / 2 | 0;
  if (pf.basis === 'fishing') cy = seaY - 4;
  if (pf.basis === 'mining') cy = ry(28, 32);
  if (streamX >= 0 && Math.abs(cx - streamX) < 10) cx = streamX < W / 2 ? streamX + X(14) : streamX - X(14);
  // the through roads keep clear of the seams between maps, so the gatehouses where they leave the town stand whole on one map
  // and the market place at the crossing (north of the cross road, astride the north road) stands whole on one map, with room for the buildings round it
  { const near = (lo, hi, M, n) => { for (let s0 = M; s0 < n; s0 += M) if (s0 > lo && s0 <= hi) return s0; return -1; };
    const sx0 = near(cx + 1 - 13, cx + 1 + 13, MW, W); if (sx0 >= 0) cx = cx + 1 < sx0 ? sx0 - 15 : sx0 + 13;
    const sy0 = near(cy - 16, cy + 8, MH, H); if (sy0 >= 0 && pf.basis !== 'fishing') cy = cy - 4 < sy0 ? Math.min(sy0 - 9, seaY > 0 ? seaY - 4 : 1e4, riverY > 0 ? riverY - 6 : 1e4) : sy0 + 17; }
  // the north-south road: a grown town's wanders a cell now and then (never across the market rows)
  // an eastern post town (eastern panel 2026-12-31): one long street with a right-angle kink at each end, where the highway entered
  const kinks = pf.setting === 'eastern' && pf.basis === 'road' ? [H - 10, 9] : [];
  // panels r6-r8 2026-12-31 (every setting: straight streets meeting at right angles): a grown town's north road bends once each side of the market,
  // three cells over three rows well clear of it, and comes back to the crossing where the plan put it
  const bendRows = new Map(); let bendS = 0, off0 = 0;
  // streets r19 2026-12-31 (every setting's panels, nineteen rounds: straight streets, then square jogs): a grown town's road meanders, a slow wave of two or three
  // cells either side, still and straight through the market rows, easing in beyond them; a step of a cell a row draws on the slant
  const engineered = /^(modern|cyber|space)$/.test(pf.setting || '');   /* a road of our own day or later is engineered straight (modern panels r24-r25 2026-12-31: the village road jogged sideways and ran into a house) */
  if (!pf.planted && !kinks.length && pf.walled && pf.setting !== 'scrap') {   /* a scrap fence went up round roads already worn crooked (scrap panels r4-r9 2027-01-01: straight crossroads) */ const sb = rngOf(seed * 71 + 3); const bo = () => (pf.rank | 0) === 0 ? 10 + Math.floor(sb() * 3) : 12 + Math.floor(sb() * 6);   /* a walled town keeps its old single bends: a wandering road met its wall outside a gate passage */
    for (const [y0, side] of [[cy - bo(), 'n'], [cy + bo(), 's']]) { const d = sb() < .5 ? -1 : 1;
      if (y0 < 6 || y0 > H - 6 || (seaY > 0 && y0 >= seaY - 6) || (riverY > 0 && Math.abs(y0 - riverY) < 7)) continue; if (side === 's') bendS = d; for (let t = 0; t < 3; t++) bendRows.set(y0 - t, d); } }
  else if (!pf.planted && !kinks.length && !engineered) { const sb = rngOf(seed * 71 + 3), scr = pf.setting === 'scrap', A = (pf.rank | 0) === 0 ? 1.6 + sb() * 1.2 + (scr ? 1 : 0) : 2 + sb() * 1.6, Pd = (scr ? 4 : 6) + sb() * 5, ph = sb() * 6.28, dzN = scr ? 5 : 11, dzS = scr ? 4 : 6;   /* a scrap street bends close to its market too */
    const wetR = (y) => (seaY > 0 && y >= seaY - 6) || (riverY > 0 && Math.abs(y - riverY) < 7);
    const off = (y) => { const d = y - cy, dz = d < 0 ? dzN : dzS, r = Math.max(0, Math.min(1, (Math.abs(d) - dz) / 6)); return wetR(y) ? null : Math.round(A * r * Math.sin(d / Pd + ph)); };
    const oy = []; for (let y = 0; y < H; y++) oy.push(off(y));   // a step aside that comes back within three rows is smoothed out (fantasy panels r7-r8 2027-01-01)
    for (let pass = 0; pass < 2; pass++) for (let i = 1; i < H;) { if (oy[i] === null) { i++; continue; } let j = i; while (j < H && oy[j] === oy[i]) j++; if (oy[i - 1] !== null && oy[i] !== oy[i - 1] && j < H && oy[j] === oy[i - 1] && j - i < 3) for (let t = i; t < j; t++) oy[t] = oy[i - 1]; i = j; }
    let prev = null; for (let y = H - 1; y >= 0; y--) { const o = oy[y]; if (o === null) continue; if (prev === null) { off0 = o; prev = o; continue; } if (o !== prev) bendRows.set(y, o - prev); prev = o; } }
  { let x = cl(cx + off0 - 3 * bendS, 6, W - 7 - mw); for (let y = H - 1; y >= 0; y--) { if (bendRows.has(y)) { const nx = cl(x + bendRows.get(y), 6, W - 7 - mw); G.line(Math.min(x, nx), y, Math.max(x, nx) + mw - 1, y, 1, K.MAIN); x = nx; } else if (kinks.includes(y)) { const nx = cl(x + (y === kinks[0] ? 8 : -8), 6, W - 7 - mw); G.line(Math.min(x, nx), y - mw + 1, Math.max(x, nx) + mw - 1, y - mw + 1, mw, K.MAIN); x = nx; } else if (!pf.planted && Math.abs(y - cy) > 10 && y > 12 && y < H - 12 && y % 7 === 0 && r() < .5 && !engineered && !(seaY > 0 && y >= seaY - 4) && !(riverY > 0 && Math.abs(y - riverY) < 5)) { const nx = cl(x + pick([-1, 1]), 6, W - 7 - mw); G.line(Math.min(x, nx), y, Math.max(x, nx) + mw - 1, y, 1, K.MAIN); x = nx; }
      ns[y] = x; if (pf.basis === 'fishing' && y > cy) continue; if (pf.basis === 'port' && y >= seaY - 2) continue; for (let j = 0; j < mw; j++) G.lay(x + j, y, K.MAIN); } }
  // panel round 3 (2026-12-31: every seed was the same crossroads): one village in three is a street village, its green on the one street
  const scrapShape = (pf.setting === 'scrap' || (pf.setting === 'eastern' && pf.rank === 0)) && !pf.planted && pf.basis === 'market' ? seed % 3 : -1;   /* eastern villages too (eastern panels r9-r16 2027-01-02: villages 69 and 73 the same plan) */   /* scrap villages dealt a shape by seed: crossroads, a T, or one street (scrap panels r4-r9 2027-01-01: all three villages one crossroads) */
  const streetVillage = scrapShape >= 0 ? scrapShape === 2 && pf.rank === 0 : !pf.planted && pf.basis === 'market' && pf.rank === 0 && seedPick(2) < .45;   /* (cyber panels r19-r21 2026-12-31: villages kept coming out as the same crossroads) */ P.streetVillage = streetVillage;
  const ew = pf.basis === 'road' || streetVillage ? null : pf.basis === 'fishing' ? 2 : pf.rank >= 1 ? 2 : 2;
  // the plan's shape by seed (town panel 2026-12-31: every town was the same crossroads): a market or mining town is a
  // T where the cross road ends at the north road one time in three, coming in from the west or the east
  const tee = !pf.planted && (pf.basis === 'market' || pf.basis === 'mining') && (scrapShape >= 0 ? scrapShape === 1 || (scrapShape === 2 && pf.rank > 0) : seedPick(4) < (pf.rank === 0 || pf.setting === 'cyber' ? .5 : .36)) ? (rngOf(seed * 67 + 5)() < .5 ? 'w' : 'e') : null; P.tee = tee;
  // the cross road steps aside two cells some way out on each side the same way (panels r6-r8 2026-12-31)
  if (ew) { const cxx = ns[cy] ?? cx, kk = pf.basis === 'fishing' ? K.STREET : K.MAIN, sw = rngOf(seed * 73 + 11), wet = (y) => (seaY > 0 && y >= seaY - 5) || (riverY > 0 && Math.abs(y - riverY) < 5);
    const oW = pf.planted || engineered || pf.basis === 'fishing' || pf.basis === 'port' ? 0 : sw() < .5 ? -2 : 2, oE = pf.planted || engineered || pf.basis === 'fishing' || pf.basis === 'port' ? 0 : sw() < .5 ? -2 : 2;
    const bxW = Math.max(4, cxx - 12 - Math.floor(sw() * 6)), bxE = Math.min(W - 6, cxx + mw + 11 + Math.floor(sw() * 6));
    const arm = (x0, x1, o, bx, west) => { if (!o || wet(cy + o) || cy + o < 4 || cy + o > H - 5) { G.line(x0, cy, x1, cy, ew, kk); return; }
      if (west) { G.line(0, cy + o, bx, cy + o, ew, kk); G.line(bx, Math.min(cy, cy + o), bx, Math.max(cy, cy + o), ew, kk); G.line(bx, cy, x1, cy, ew, kk); }
      else { G.line(x0, cy, bx, cy, ew, kk); G.line(bx, Math.min(cy, cy + o), bx, Math.max(cy, cy + o), ew, kk); G.line(bx, cy + o, W - 1, cy + o, ew, kk); } };
    /* the cross road meanders too (streets r19 2026-12-31), still at the crossing, a slow wave beyond it; a planted, fishing or port town keeps it straight */
    const wave = !(pf.planted || engineered || (pf.walled && pf.setting !== 'scrap') || pf.basis === 'fishing' || pf.basis === 'port'), A2 = (pf.rank | 0) === 0 ? 1.4 + sw() * 1.2 : 1.8 + sw() * 1.6, P2 = 6 + sw() * 5, ph2 = sw() * 6.28;
    const yOff = (x) => { const d = Math.abs(x - (cxx + mw / 2)) - 9, r = Math.max(0, Math.min(1, d / 6)), o = Math.round(A2 * r * Math.sin((x - cxx) / P2 + ph2)); return wet(cy + o) || wet(cy + o + ew) || cy + o < 4 || cy + o > H - 5 ? 0 : o; };
    /* a step aside that comes back within three cells is no bend, only a bulge (fantasy panels r7-r8 2027-01-01): such a short run takes the level of the road round it */
    const offs = (x0, x1) => { const o = []; for (let x = x0; x <= x1; x++) o.push(yOff(x)); for (let pass = 0; pass < 2; pass++) for (let i = 1; i < o.length;) { let j = i; while (j < o.length && o[j] === o[i]) j++; if (o[i] !== o[i - 1] && j < o.length && o[j] === o[i - 1] && j - i < 3) for (let t = i; t < j; t++) o[t] = o[i - 1]; i = j; } return o; };
    const armW = (x0, x1) => { let py = null; const oo = offs(x0, x1); for (let x = x0; x <= x1; x++) { const y = cy + oo[x - x0]; G.line(x, Math.min(y, py ?? y), x, Math.max(y, py ?? y) + ew - 1, 1, kk); py = y; } };
    if (wave) { if (tee !== 'e') armW(0, cxx + mw - 1); if (tee !== 'w') armW(cxx, W - 1); }
    else {
    if (tee !== 'e') arm(0, cxx + mw - 1, oW, bxW, true);
    if (tee !== 'w') arm(cxx, W - 1, oE, bxE, false); } }
  if (pf.basis === 'port') G.line(0, seaY - 3, W - 1, seaY - 3, 1, K.QUAY), G.line(0, seaY - 2, W - 1, seaY - 2, 2, K.QUAY);
  cx = ns[cy]; }
  P.cross = [cx + 1, cy];

  // ---------------- the town's ground: grown out from the crossing along its roads to the area it needs ----------------
  // a setting's own building list (town panels 2026-12-31: every setting had two parishes, a friary, almshouses and five brewhouses,
  // only renamed): past the medieval settings, one place of worship, one brewery, one almshouse; no friary or shambles in the
  // industrial and later settings; the colony and the stacks keep no mills or barns
  const CAP = { twenties: { parish: 1, brewhouse: 1, almshouse: 1, friary: 0, shambles: 0, tannery: 1, courtinn: 2 }, modern: { parish: 1, brewhouse: 1, almshouse: 1, friary: 0, shambles: 0, tannery: 0, barn: 1, courtinn: 2 },
    cyber: { parish: 1, brewhouse: 1, almshouse: 1, friary: 0, shambles: 0, tannery: 1, mill: 1, barn: 0, courtinn: 2 }, space: { parish: 1, brewhouse: 1, almshouse: 0, friary: 0, shambles: 0, tannery: 0, mill: 0, barn: 0, courtinn: 2 },
    scrap: { parish: 1, brewhouse: 1, almshouse: 0, friary: 0, shambles: 1, tannery: 1, courtinn: 1 }, eastern: { parish: 2, brewhouse: 2, almshouse: 1 } }[pf.setting];
  const capped = (list) => { if (!CAP) return list; const n = {}; return list.filter((b) => { const c = CAP[b.type]; if (c === undefined) return true; n[b.type] = (n[b.type] || 0) + 1; return n[b.type] <= c; }); };
  // every 1920s village raised a war memorial too (1920s panel r3 2026-12-31): the market cross slot carries it at rank 0
  const withMemorial = (list) => pf.setting !== 'twenties' ? list : pf.rank >= 1 ? list.map((b) => b.type === 'marketcross' ? { ...b, type: 'markethouse' } : b) : !list.some((b) => b.type === 'marketcross') ? [...list, { type: 'marketcross' }] : list;   /* a 1920s town keeps its market house; the memorial is a village's (1920s panel r27 2026-12-31: the town market copied the village's cross) */
  /* an eastern market street keeps open ground round a stone lantern (eastern panels r20-r22 2026-12-31: a market house on posts split the market in two) */
  /* most cyber villages have no megachurch (cyber panels r19-r23 2026-12-31: the same vented hall in its forecourt in every village) */
  const cyberVil = (list) => pf.setting === 'cyber' && pf.rank === 0 && seedPick(41) < .65 ? list.filter((b) => b.type !== 'parish') : list;
  const eastMark = (list) => pf.setting === 'eastern' || pf.setting === 'modern' ?   /* (modern panel r26 2026-12-31: a doorless block on stilts in the square) */ list.map((b) => b.type === 'markethouse' ? { ...b, type: 'marketcross' } : b) : list;
  /* a scrap hall is whatever size its builders found (scrap rewrite panel 2 2027-01-01: the same twelve-by-five hall in every seed) */
  const scrapHall = (list) => pf.setting !== 'scrap' ? list : list.map((b) => b.type === 'parish' ? { ...b, variant: seedPick(44) < .5 ? 'S' : 'M' } : b);
  const specs = (spec.buildings || scrapHall(cyberVil(eastMark(withMemorial(capped(gm.counts(pf, r))))))).map((b) => gm.spec(b.type, b.variant));
  // What the story says stands beside what (fork, a world `stands` fact: "the inn by the church"): that building
  // gets a strong need to stand by the other's role (its own spread-out need dropped), placed no earlier than the
  // other; the town gets one if its plan had none. A town's ward of a city keeps its plan (the 3D town still gives
  // the world's place the house nearest).
  if (!B0) for (const w of (spec.wish || []).slice(0, 8)) {
    let i = specs.findIndex((s) => s.type === w.type && !s.wished);
    if (i < 0) { let s1 = null; try { s1 = gm.spec(w.type); } catch { s1 = null; } if (!s1) continue; specs.push(s1); i = specs.length - 1; }
    if (!w.role) { specs[i] = { ...specs[i], wished: 1 }; continue; }
    const s0 = specs[i]; let after = 1; try { after = w.anchor ? gm.spec(w.anchor).phase : 1; } catch { after = 1; }
    specs[i] = { ...s0, wished: 1, phase: Math.max(s0.phase, after), req: [...s0.req.filter((q) => !(q.t === 'far' && q.role === s0.role) && q.t !== 'market' && q.t !== 'gate'), { t: 'near', role: w.role, w: 12 }] };
  }
  const apA = (s) => (s.w + (s.apron ? s.apron.l + s.apron.r : 0)) * (s.d + (s.apron ? s.apron.f + s.apron.b : 0));
  const instA = specs.filter((s) => !s.req.some((q) => q.t === 'outside') && s.mode !== 'wall').reduce((a, s) => a + apA(s), 0);
  const need = Math.round(pf.households * 9.5 / (1 - .24) + instA);
  const guard = pf.walled ? 6 : 3;
  const R = B0 ? B0.R : new Uint8Array(G.n);
  if (!B0) { const dWay = field(G, [...Array(G.n).keys()].filter((i) => k[i] === K.MAIN), (kk) => !isWater(kk));
    const cost = (i) => (dWay[i] <= 9 ? 1 : 1.9) + (k[i] === K.BEACH ? 9 : 0) + (riverY > 0 && ((i / W) | 0) > riverY + 1 ? 1.5 : 0);
    const D = new Float64Array(G.n).fill(1e9), heap = [], push = (d, i) => { heap.push([d, i]); let j = heap.length - 1; while (j) { const p = (j - 1) >> 1; if (heap[p][0] <= heap[j][0]) break; [heap[p], heap[j]] = [heap[j], heap[p]]; j = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let j = 0; for (;;) { const a = 2 * j + 1, b = a + 1; let m = j; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === j) break; [heap[m], heap[j]] = [heap[j], heap[m]]; j = m; } } return top; };
    const c0 = I(cx + 1, cy - 2); D[c0] = 0; push(0, c0); let got = 0;
    const okc = (x, y) => x >= guard && y >= guard && x < W - guard && y < H - guard && !isWater(G.at(x, y)) && G.at(x, y) !== K.BEACH && !(seaY > 0 && y >= seaY - 3);
    while (heap.length && got < need) { const [d, i] = pop(); if (d > D[i] || R[i]) continue; R[i] = 1; if (k[i] === K.OUT) got++; const x = i % W, y = (i / W) | 0;
      for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!okc(nx, ny)) continue; const j = I(nx, ny), nd = d + cost(j); if (nd < D[j]) { D[j] = nd; push(nd, j); } } }
    if (got < need) note(`town ground short: ${got} of ${need} cells (map too small for ${pf.pop} people)`);
    // smooth: fill notches, drop spurs
    for (let pass = 0; pass < 3; pass++) { const add = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = I(x, y); if (R[i] || !okc(x, y)) continue; let n8 = 0; for (const [dx, dy] of N8) n8 += R[I(x + dx, y + dy)]; if (n8 >= 5) add.push(i); } for (const i of add) R[i] = 1; }
    for (let pass = 0; pass < 2; pass++) { const del = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = I(x, y); if (!R[i]) continue; let n4 = 0; for (const [dx, dy] of N4) n4 += R[I(x + dx, y + dy)]; if (n4 <= 1) del.push(i); } for (const i of del) R[i] = 0; } }
  G.town = R;

  // ---------------- the market place ----------------
  // and a market town one time in three holds its market in a widened main street (the English street market), not a square off the crossing;
  // an eastern town always does (eastern panel r3 2026-12-31: no piazza; stalls under the eaves of a widened market street, the drum tower at the crossing)
  const M0 = gm.market(pf), M = !pf.planted && pf.basis === 'market' && pf.rank >= 1 && !B0 && (pf.setting === 'eastern' || pf.setting === 'scrap' || pf.setting === 'twenties' ? seedPick(3) < .5 : seedPick(3) < .35) ? { shape: 'lens', len: [12, 14, 16, 18][pf.rank], wmax: [7, 9, 11, 13][pf.rank] } : M0;
  // a scrap town's square is whatever ground was cleared (scrap rewrite panels 1-2 2027-01-01: the same fourteen-by-eight square in every small town)
  // a 1920s market place is the old town's: a broad rectangle, a near-square, a long strip or a triangle where roads meet (1920s rewrite panel 1 2027-01-01: the same market in every town)
  if ((pf.setting === 'modern' || pf.setting === 'cyber') && M.shape === 'square' && !pf.planted && !B0) { const dm = [[14, 8], [10, 10], [16, 7], [9, 12], [12, 6]][Math.floor(seedPick(31) * 5)]; Object.assign(M, { w: dm[0], d: dm[1] }); }   // (modern rewrite panel 1 2027-01-01: the same square in every town)
  if (pf.setting === 'twenties' && M.shape === 'square' && !pf.planted && !B0) { const dm = [[15, 9], [12, 12], [18, 7], [11, 10]][Math.floor(seedPick(30) * 4)]; Object.assign(M, { w: dm[0], d: dm[1] }); if (seedPick(29) < .35) M.gk = 'tri'; }
  if (pf.setting === 'scrap' && M.shape === 'square' && !pf.planted && !B0) { const dm = [[14, 8], [10, 10], [16, 6], [9, 12]][Math.floor(seedPick(30) * 4)]; Object.assign(M, { w: dm[0], d: dm[1] }); if (seedPick(29) < .4) M.gk = 'tri'; }
  if (M.shape === 'green' && !pf.planted) { const gp = seedPick(27); M.gk = gp < .25 ? 'strip' : gp < .45 ? 'big' : gp < .7 ? 'tri' : 'plain'; if (M.gk === 'strip') Object.assign(M, { w: 6, d: 11 }); else if (M.gk === 'big') Object.assign(M, { w: 12, d: 8 }); else if (M.gk === 'tri') Object.assign(M, { w: 11, d: 8 }); }   // a long green down the street, a wide common, a triangle, or the plain one (fantasy rewrite panel 1 2027-01-01: villages 69 and 73 the same plan)
  if (B0) P.market = B0.market; else
  { let x0, y0, x1, y1;
    if (M.shape === 'lens') { const L = M.len; y0 = cl(cy - (L >> 1), guard + 2, H - guard - L - 2); { const up = cl(cy - L + 2, guard + 2, H - guard - L - 2); let ok = !pf.planted && seedPick(26) >= .5; for (let y = up; ok && y < up + L; y++) if (ns[y] == null) ok = false; if (ok) y0 = up; }   // half the street markets run up the north street from the crossing rather than across it (1920s panel r12 2026-12-31)
      y1 = y0 + L - 1; x0 = 1e4; x1 = -1;
      for (let y = y0; y <= y1; y++) { const t = (y - y0) / (L - 1), w = Math.round(mw + (M.wmax - mw) * (pf.planted ? 1 : Math.sin(Math.PI * t))), c = ns[y] + mw / 2, a = Math.round(c - w / 2), b = a + w - 1; for (let x = a; x <= b; x++) if (!isWater(G.at(x, y))) G.set(x, y, K.SQUARE); x0 = Math.min(x0, a); x1 = Math.max(x1, b); } }
    else if (M.shape === 'strand') { y1 = cy - 1; y0 = y1 - M.d + 1; x0 = cl(cx + 1 - (M.w >> 1), 3, W - M.w - 3); x1 = x0 + M.w - 1; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) G.set(x, y, K.SQUARE); }
    else { // a square on the north side of the crossing, astride the north road (a green in a village); or south of it, or off to one side of the north road
      // (1920s and fantasy panels r8-r9 2026-12-31: every seed put the square in the same place, just north of the crossing)
      const sp = pf.planted ? 0 : seedPick(23), southOK = seaY < 0 && (riverY < 0 || riverY > cy + 4 + M.d + 4) && cy + 2 + M.d < H - guard - 2, south = sp > .2 && sp < .55 && seaY < 0 && (riverY < 0 || riverY > cy + 4 + M.d + 4) && cy + 2 + M.d < H - guard - 2, side = ((sp >= .5 || (pf.setting === 'cyber' && pf.rank >= 1)) && sp < .75) || (pf.setting === 'modern' && !pf.planted) || (sp > .2 && sp < .55 && !southOK) ?   /* a town that can't hold its market south of the crossing sets it beside the north road instead (market-frame pass 2027-01-01: most seeds fell back to the same square astride the north road) */ (seedPick(24) < .5 ? -1 : 1) : 0;   /* a modern square stands beside the through road, never on its line (modern rewrite panel 1 2027-01-01: roads stopped dead at the square) */   /* a stack town's plaza opens off its street, not on the junction (cyber panels r25-r28 2026-12-31: four town seeds with the market where the streets meet) */
      // (1920s panel r12 2026-12-31: both seeds again had the square on the crossing) a quarter of towns hold their market up the north street, set back from the crossing
      // a modern square is as often set back up its street, away from the crossing, as at the corner (modern panels r3-r4 2027-01-01: three towns, the same square in the same road corner)
      // so is a cyber plaza, off the through road among the blocks (cyber panel r4 2027-01-01: a car street along the south of every square)
      const back = (pf.setting === 'modern' || (pf.setting === 'cyber' && pf.rank >= 1)) && !pf.planted ? (seedPick(26) < .6 ? 4 + Math.floor(seedPick(25) * 4) : 0) : sp >= .75 ? 4 + Math.floor(seedPick(25) * 3) : 0;
      if (south) { y0 = cy + 2 + (cy + 2 + back + M.d < H - guard - 2 ? back : 0); y1 = y0 + M.d - 1; } else { y1 = cy - 1 - back; y0 = y1 - M.d + 1; if (y0 < guard + 3) { y0 = guard + 3; y1 = Math.max(y0 + M.d - 1, Math.min(cy - 1, y0 + M.d - 1)); } }
      const rx0 = ns[south ? y0 : y1] ?? cx;
      x0 = side > 0 ? cl(rx0 + mw, guard + 1, W - guard - M.w - 1) : side < 0 ? cl(rx0 - M.w, guard + 1, W - guard - M.w - 1) : cl(cx + 1 - (M.w >> 1) + ri(-2, 2), guard + 1, W - guard - M.w - 1); x1 = x0 + M.w - 1;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!isWater(G.at(x, y))) G.set(x, y, K.SQUARE);
      if (M.gk === 'tri') { const mid = (x0 + x1 + 1) / 2, pn = seedPick(28) < .5; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const t = pn ? (y - y0 + 1) / M.d : (y1 - y + 1) / M.d; if (Math.abs(x + .5 - mid) > (M.w / 2) * t + .5 && Math.abs(x - cx - 1) > 2 && G.at(x, y) === K.SQUARE) G.set(x, y, K.OUT); } }
      if (!pf.planted && M.shape === 'square') for (const c of [0, 1]) if (r() < .5) { const nx = ri(2, 3), ny = ri(2, 3); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = c ? x1 - i : x0 + i, y = y0 + j; if (G.at(x, y) === K.SQUARE && Math.abs(x - cx - 1) > 2) G.set(x, y, K.OUT); } } }
    P.market = { x0, y0, x1, y1, shape: M.shape, cx: (x0 + x1 + 1) / 2, cy: (y0 + y1 + 1) / 2 };
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (G.in(x, y)) R[I(x, y)] = 1; }

  // ---------------- distance fields the placement scores read ----------------
  const cells = (pred) => { const o = []; for (let i = 0; i < G.n; i++) if (pred(k[i], i)) o.push(i); return o; };
  const F = {};
  const refields = () => {
    F.mkt = field(G, cells((kk) => kk === K.SQUARE), (kk) => !isWater(kk));
    F.water = field(G, cells((kk) => isWater(kk) && kk !== K.DITCH), () => true);
    F.cross = field(G, cells((kk) => kk === K.BRIDGE), () => true);
    const gs = P.gates.length ? P.gates.map((g) => I(g.cx | 0, g.cy | 0)) : cells((kk, i) => (kk === K.MAIN || kk === K.ROAD) && R[i] && N4.some(([dx, dy]) => { const x = i % W + dx, y = ((i / W) | 0) + dy; return G.in(x, y) && !R[I(x, y)]; }));
    F.gate = field(G, gs, () => true);
    F.edge = field(G, cells((kk, i) => !R[i]), () => true);
  };
  refields();
  let hmin = 1e9, hmax = -1e9; for (const v of G.h) { if (v < hmin) hmin = v; if (v > hmax) hmax = v; }
  const roleAt = (role) => B.filter((b) => b.role === role);

  // ---------------- placing one building ----------------
  // blocked: anything already used, the map's guard strip for buildings, and the other side of water
  const isFree = (kk) => kk === K.OUT;
  const onQuayOK = (sp) => sp.req.some((q) => q.t === 'quay');
  const LOOSE = new Set(['near', 'far', 'edge', 'south', 'high', 'back']);
  const placeOne = (sp0, phaseNote) => {
    // a Chinese temple faces south down its axis (eastern panels r9-r20 2026-12-31: the village temple's gate hall faced north, away from the square)
    if (pf.setting === 'twenties' && sp0.role === 'worship' && sp0.apron && !sp0.yardVar) { const A = sp0.apron, v = Math.floor(seedPick(45) * 4); sp0 = { ...sp0, yardVar: 1, apron: { ...A, b: A.b + 3, l: A.l + 3, r: A.r + 3 } }; void v; }   /* room for the scene to deepen one side of it */   // each churchyard its own size and lean (1920s rewrite panel 1 2027-01-01: the same rectangle round every church)
    if (pf.setting === 'space' && sp0.role === 'worship' && sp0.apron && !sp0.foreYard) sp0 = { ...sp0, apron: { ...sp0.apron, f: Math.max(sp0.apron.f || 0, 8) }, foreYard: 1 };   // the colony hall keeps open ground before its door, so no block stands across it (space panels r6-r8 2027-01-02: S56's school right in front of the hall door)
    if (pf.setting === 'eastern' && sp0.role === 'worship' && pf.rank === 0 && sp0.apron && !sp0.smallYard) sp0 = { ...sp0, w: Math.min(sp0.w, 8), doors: (sp0.doors || []).map((d) => d.side === 'f' ? { ...d, at: Math.floor(Math.min(sp0.w, 8) / 2) } : d), apron: { ...sp0.apron, f: 4, b: 1, l: 1, r: 1 }, smallYard: 1 };   /* no wider than the village green, its door on the axis, a forecourt before it (eastern panels r18-r20 2027-01-02: a compound wider than the square, no forecourt) */   // a village shrine's yard, not a monastery's (eastern panels r20-r30, rewrite panel 1 2027-01-01: the compound twice the square's width)
    if (pf.setting === 'eastern' && sp0.role === 'worship' && !sp0.southTried) { const f0 = pf.rank === 0 ? ['s', 's', 'w'][seed % 3] : 's'; const r0 = placeOne({ ...sp0, orient: [{ f: f0, m: 0 }, { f: f0, m: 1 }], southTried: 1 }, phaseNote);   /* a village temple faces south, east or west by seed (eastern panels r21-r25 2027-01-02: every village temple the same way round) */ if (r0) return r0; sp0 = { ...sp0, southTried: 1 }; }
    // a scrap town's hall turns to its own side (scrap rewrite panel 2 2027-01-01: the same east-west hall facing south in every seed)
    if (pf.setting === 'scrap' && sp0.role === 'worship' && !sp0.onSq) sp0 = { ...sp0, onSq: 1, req: sp0.req.map((q) => q.t === 'market' ? { ...q, w: (q.w || 1) * 3 } : q) };   /* the boss's hall stands on the square (scrap panels r10-r18 2027-01-02: the hall apart from the square) */
    if (pf.setting === 'scrap' && sp0.role === 'worship' && !sp0.sideTried) { const f0 = ['e', 'w', 'n', 's'][Math.floor(seedPick(43) * 4)]; const r0 = placeOne({ ...sp0, orient: [{ f: f0, m: 0 }, { f: f0, m: 1 }], sideTried: 1 }, phaseNote); if (r0) return r0; sp0 = { ...sp0, sideTried: 1 }; }
    const sp = B0 && B0.loose ? { ...sp0, req: sp0.req.filter((q) => LOOSE.has(q.t)) } : sp0;   // inside a precinct: the town's social needs (market, main street, gate) do not apply
    let nCand = 0, nBlk = 0, nApr = 0, nSeam = 0; const rolesNow = new Map(), roleNow = (q) => { if (!rolesNow.has(q)) rolesNow.set(q, roleAt(q)); return rolesNow.get(q); };   // nothing is placed during the search; the commonest rejections are counted without the report's string keys
    const ap = sp.apron, opts = sp.orient || ALLO, cands = [], quayOK = !B0 && onQuayOK(sp), why = {};
    const no = (w) => { why[w] = (why[w] || 0) + 1; };
    const freeMask = new Uint8Array(G.n), sqMask = new Uint8Array(G.n), outR = new Uint8Array(G.n);
    for (let i = 0; i < G.n; i++) { const x = i % W, y = (i / W) | 0, edge = x < 2 || y < 2 || x >= W - 2 || y >= H - 2; freeMask[i] = (isFree(k[i]) || (quayOK && k[i] === K.QUAY && y >= P.water.seaY - 2)) && !edge ? 0 : 1; sqMask[i] = k[i] === K.SQUARE ? 0 : 1; outR[i] = R[i] ? 0 : 1; }
    const blk = sat(G, freeMask), blkSq = sat(G, sqMask), outS = sat(G, outR);
    const hardIn = sp.req.some((q) => q.t === 'inside' && q.hard), hardOut = sp.req.some((q) => q.t === 'outside' && q.hard);
    const mk = P.market;
    for (const o of opts) {
      const F0 = frame(0, 0, sp.w, sp.d, o.f, o.m), lw = (() => { const a = F0.cell(-1, 0), b = F0.cell(0, 0), d = [a[0] - b[0], a[1] - b[1]]; return Object.keys(SIDE).find((s) => SIDE[s][0] === d[0] && SIDE[s][1] === d[1]); })();
      const aw = { n: 0, e: 0, s: 0, w: 0 }; if (ap) { aw[o.f] = ap.f; aw[OPP[o.f]] = ap.b; aw[lw] = ap.l; aw[OPP[lw]] = ap.r; }
      const bw = F0.W + aw.w + aw.e, bh = F0.H + aw.n + aw.s;
      const doors = sp.doors.map((d) => { const c = doorOut(F0, d.side, d.at), side = d.side === 'f' ? o.f : d.side === 'b' ? OPP[o.f] : d.side === 'l' ? lw : OPP[lw]; return { c, side, ap: aw[side] > 0, d }; });
      const wcells = sp.water ? [...Array(sp.w).keys()].map((u) => F0.cell(u, sp.d)) : null;
      for (let by = 0; by + bh <= H; by++) for (let bx = 0; bx + bw <= W; bx++) {
        const x0 = bx + aw.w, y0 = by + aw.n;
        // the cheap O(1) tests first (the reasons are only counted for the report; any order gives the same sites)
        if (sp.mode === 'island') { if (blkSq(bx, by, bw, bh)) continue; }
        else { if (blk(x0, y0, F0.W, F0.H)) { nBlk++; continue; } if (ap && blk(bx, by, bw, bh)) { nApr++; continue; } }
        if (nMaps > 1 && (seamX(x0 - 2, F0.W + 4) || seamY(y0 - 2, F0.H + 4) || ap && (seamX(bx - 1, bw + 2) || seamY(by - 1, bh + 2)))) { nSeam++; continue; }   // a precinct (ward, close, yard) never runs over onto the next map either; two cells clear of a seam: the door and its step stand on the building's own map
        if (ap && sp.mode !== 'island' && by + bh > H - 4) { no('south'); continue; }   // precinct walls never along the south edge (the camera looks over it)
        if (hardIn && pf.walled && (bx < guard - 1 || by < guard - 1 || bx + bw > W - guard + 1 || by + bh > H - guard + 1)) { no('wall room'); continue; }
        if (hardIn && !R[I(cl(Math.round(bx + bw / 2), 0, W - 1), cl(Math.round(by + bh / 2), 0, H - 1))]) { no('outside town'); continue; }
        if (hardOut && outS(x0, y0, F0.W, F0.H) < F0.W * F0.H) continue;
        let ok = true, onM = false, onMain = false, onQuay = false, dc = null, nF = 0, sqF = 0;
        for (const D of doors) { const x = x0 + D.c[0], y = y0 + D.c[1]; if (!G.in(x, y)) { ok = false; break; } const kk = k[I(x, y)];
          if (D.d.side === sp.water) { if (!isWater(kk)) { ok = false; break; } continue; }
          if (!D.ap && !(isFree(kk) || isWay(kk))) { ok = false; break; } if (D.d.side === 'f' && !dc) dc = [x, y]; if (D.d.side === 'f') { nF++; if (kk === K.SQUARE) sqF++; } if (kk === K.SQUARE) onM = true; if (kk === K.MAIN || kk === K.SQUARE || kk === K.ROAD) onMain = true; if (kk === K.QUAY) onQuay = true; }
        if (!ok) { no('door'); continue; }
        if (nF > 1 && sqF * 4 < nF * 3) onM = false;   // on the market means the front on it, not one door at a corner
        if (!dc) dc = [x0 + (F0.W >> 1), y0 + (F0.H >> 1)];
        if (wcells) { let wet = 0; for (const [u, v] of wcells) { const kk = G.at(x0 + u, y0 + v); if (isWater(kk) && kk !== K.DITCH || kk === K.BEACH) wet++; } if (wet < Math.ceil(sp.w / 2)) continue;
          if (sp.req.some((q) => q.t === 'quay') && !doors.some((D) => G.at(x0 + D.c[0], y0 + D.c[1]) === K.QUAY)) continue; }
        // score
        const ccx = bx + bw / 2, ccy = by + bh / 2, di = I(dc[0], dc[1]), ci = I(cl(Math.round(ccx), 0, W - 1), cl(Math.round(ccy), 0, H - 1));
        let s = 0, hard = true;
        for (const q of sp.req) { const w = q.w || 0; if (q.first && roleNow(sp.role).length) continue;   // a need only the first of its kind has
          switch (q.t) {
            case 'onMarket': if (!onM) hard = false; break;
            case 'offMarket': if (onM) hard = false; break;
            case 'main': if (q.hard && !onMain) hard = false; else s += onMain ? w : 0; break;
            case 'quay': if (!onQuay) hard = false; break;
            case 'inMarket': break;
            case 'marketMid': s -= w * Math.hypot(ccx - mk.cx, ccy - mk.cy) / 6; break;
            case 'market': s -= w * Math.min(F.mkt[di], 60) / 20; break;
            case 'gate': s -= w * Math.min(F.gate[di], 60) / 20; break;
            case 'gateOrCrossing': s -= w * Math.min(F.gate[di], F.cross[di], 60) / 20; break;
            case 'edge': s -= w * Math.min(F.edge[ci], 30) / 12; break;
            case 'downstream': s += w * ((ccx - cx) * P.flow[0] + (ccy - cy) * P.flow[1]) / 25; break;
            case 'upstream': s -= w * ((ccx - cx) * P.flow[0] + (ccy - cy) * P.flow[1]) / 25; break;
            case 'downwind': s += w * ((ccx - cx) * P.wind[0] + (ccy - cy) * P.wind[1]) / 25; break;
            case 'high': s += w * (G.h[ci] - hmin) / (hmax - hmin + 1e-6); break;
            case 'waterNear': s -= w * Math.min(F.water[ci], 30) / 15; break;
            case 'back': s += onMain ? 0 : w; break;
            case 'south': s += w * Math.min(H - (by + bh), 12) / 12; break;
            case 'near': case 'far': { const rs = roleNow(q.role === 'market' ? '_' : q.role); let dm = null; if (q.role === 'market') dm = Math.hypot(ccx - mk.cx, ccy - mk.cy); else for (const b of rs) { const dd = Math.hypot(ccx - b.cx, ccy - b.cy); if (dm === null || dd < dm) dm = dd; }
              if (dm == null) break; if (q.t === 'near') s -= w * Math.min(dm, 40) / 15; else s += w * Math.min(dm, 25 * Math.max(1, W / MW)) / 25; break; }
          } if (!hard) break; }
        if (!hard) { no('hard need'); continue; }
        if (o.f === 'n' && sp.doors.length) s -= .35;                   // doors face the camera or the side where they can
        if ((sp.storeys || 1) >= 2 || sp.apron) s += o.f === 's' ? .3 : o.f === 'n' ? 0 : .1;   // tall fronts stand north of the space they face
        s += r() * .25;
        if ((pf.setting === 'eastern' || pf.rank === 0) && sp.role === 'worship' && !B0) { const sd = pf.setting === 'eastern' && pf.rank === 0 ? [.2, .6, .9][seed % 3] : seedPick(41);   /* a village's temple west, east or north of the green by seed (eastern panels r21-r24 2027-01-02: two villages the same placement) */ s += (sd < .4 ? -1 : sd < .8 ? 1 : 0) * Math.max(-3, Math.min(3, (ccx - mk.cx) / 4)) + (seedPick(42) < .5 ? 0 : -Math.max(0, Math.min(1.2, (mk.cy - ccy) / 8))); }   // the temple east, west or north of the square by seed, near or off it (eastern rewrite panel 1 2027-01-01: always north-west)
        if (sp.type === 'barn' && (!pf.setting || pf.setting === 'fantasy')) { const ch = roleNow('worship')[0]; if (ch) { const a = seedPick(45) * Math.PI * 2, dd = Math.hypot(ccx - ch.cx, ccy - ch.cy) || 1; s += 1.4 * ((ccx - ch.cx) * Math.cos(a) + (ccy - ch.cy) * Math.sin(a)) / dd; } }   // the tithe barn on its own side of the church by seed (fantasy panel r7 2027-01-01: the barn north of every churchyard)
        // only the best 40 are ever tried: kept in order as they come (a stable sort's first 40, ties in arrival order)
        if (cands.length < 40 || s > cands[cands.length - 1].s) { let lo = 0, hi = cands.length; while (lo < hi) { const md = (lo + hi) >> 1; if (cands[md].s >= s) lo = md + 1; else hi = md; }
          cands.splice(lo, 0, { s, o, x0, y0, bx, by, bw, bh, F0, doors, aw, lw }); if (cands.length > 40) cands.pop(); } nCand++;
      }
    }
    if (nBlk) why.blocked = nBlk; if (nApr) why['apron blocked'] = nApr; if (nSeam) why.seam = nSeam;
    for (let t = 0; t < Math.min(cands.length, 40); t++) { const c = cands[t]; const b = commit(sp, c); if (b) return b; }
    note(`${phaseNote}: no site for ${sp.type}${sp.variant ? ' ' + sp.variant : ''} (${nCand} candidates; ${Object.entries(why).map(([a, b]) => a + ' ' + b).join(', ')})`); return null;
  };

  // set a building down; lay the paths its doors need; undo if a door can't be reached
  const commit = (sp, c) => {
    const snap = { k: k.slice(), bid: G.bid.slice(), apr: G.apr.slice() }, id = B.length;
    const { x0, y0, F0 } = c, Fw = frame(x0, y0, sp.w, sp.d, c.o.f, c.o.m);
    if (sp.apron) for (let y = c.by; y < c.by + c.bh; y++) for (let x = c.bx; x < c.bx + c.bw; x++) { const i = I(x, y); if (sp.mode === 'island') continue; k[i] = K.APRON; G.apr[i] = id; }
    for (let v = 0; v < sp.d; v++) for (let u = 0; u < sp.w; u++) { const [x, y] = Fw.cell(u, v), i = I(x, y); k[i] = K.BLD; G.bid[i] = id; }
    for (const ct of sp.courts || []) for (let v = ct.v; v < ct.v + ct.d; v++) for (let u = ct.u; u < ct.u + ct.w; u++) { if (u >= sp.w || v >= sp.d) continue; const [x, y] = Fw.cell(u, v); k[I(x, y)] = K.COURT; }
    const doors = [];
    for (const D of c.doors) { const x = x0 + D.c[0], y = y0 + D.c[1]; doors.push({ x, y, side: D.side, local: D.d.side, at: D.d.at, water: D.d.side === sp.water });
      if (D.d.side === sp.water) continue;
      let from = I(x, y);
      if (D.ap) { // the door opens on the building's own ground: that ground needs a way out
        if (apronLinked(id)) continue; from = apronExit(id, c, D); if (from < 0) { restore(snap); return null; } }
      if (!link(from, sp)) { restore(snap); return null; } }
    if (sp.mode === 'island' && sp.apron) { /* the ring stays market ground */ }
    if (sp.apron && sp.mode !== 'island' && !apronLinked(id) && !link(apronExit(id, c, null), sp)) { restore(snap); return null; }
    const b = { id, type: sp.type, variant: sp.variant, role: sp.role, monument: sp.monument, proxy: sp.proxy, x0, y0, W: F0.W, H: F0.H, w: sp.w, d: sp.d, f: c.o.f, m: c.o.m, doors,
      box: { x0: c.bx, y0: c.by, w: c.bw, h: c.bh }, apron: sp.apron ? sp.apron.kind : null, courts: sp.courts || [], storeys: sp.storeys, cx: c.bx + c.bw / 2, cy: c.by + c.bh / 2 };
    B.push(b); for (const t of sp.inner || []) if (!placeInner(b, gm.spec(t))) note(`no room for ${t} inside ${sp.type}`);
    if (sp.req.some((q) => q.t === 'inside')) for (let y = c.by; y < c.by + c.bh; y++) for (let x = c.bx; x < c.bx + c.bw; x++) R[I(x, y)] = 1;
    return b;
  };
  const restore = (s) => { k.set(s.k); G.bid.set(s.bid); G.apr.set(s.apr); };
  // a building set inside a host's precinct, on its own ground: footprint and the row before its door all precinct, a cell clear of the host
  // and of its doors, as far from the host as it can stand (against the curtain); the precinct must still join every door to its way out
  const placeInner = (host, sp) => {
    const own = (x, y) => G.in(x, y) && G.apr[I(x, y)] === host.id && k[I(x, y)] === K.APRON, hb = { x0: host.x0, y0: host.y0, x1: host.x0 + host.W, y1: host.y0 + host.H };
    const hostDoor = new Set(host.doors.map((d) => I(d.x, d.y))); let best = null;
    for (const o of ALLO) for (let y0 = host.box.y0; y0 < host.box.y0 + host.box.h; y0++) for (let x0 = host.box.x0; x0 < host.box.x0 + host.box.w; x0++) {
      const F0 = frame(x0, y0, sp.w, sp.d, o.f, o.m); let ok = true;
      for (let yy = y0 - 1; yy <= y0 + F0.H && ok; yy++) for (let xx = x0 - 1; xx <= x0 + F0.W && ok; xx++) { const inF = xx >= x0 && xx < x0 + F0.W && yy >= y0 && yy < y0 + F0.H;
        if (inF && !own(xx, yy)) ok = false; else if (!inF && (hostDoor.has(I(xx, yy)) || xx >= hb.x0 && xx < hb.x1 && yy >= hb.y0 && yy < hb.y1)) ok = false; }
      if (!ok) continue;
      const doors = sp.doors.map((d) => { const c = doorOut(F0, d.side, d.at); return { x: c[0], y: c[1], side: d.side === 'f' ? o.f : d.side, local: d.side, at: d.at, water: false }; });
      if (!doors.every((d) => own(d.x, d.y) && !hostDoor.has(I(d.x, d.y)))) continue;
      const dist = Math.min(Math.abs(x0 + F0.W / 2 - (hb.x0 + hb.x1) / 2) - (F0.W + hb.x1 - hb.x0) / 2, Math.abs(y0 + F0.H / 2 - (hb.y0 + hb.y1) / 2) - (F0.H + hb.y1 - hb.y0) / 2);
      const faces = Math.sign(((hb.x0 + hb.x1) / 2 - (x0 + F0.W / 2)) * SIDE[o.f][0] + ((hb.y0 + hb.y1) / 2 - (y0 + F0.H / 2)) * SIDE[o.f][1]) > 0 ? 1 : 0;   // its door toward the keep
      const s = dist + faces * 3 + (o.f === 's' ? .5 : 0) + r() * .2; if (!best || s > best.s) best = { s, o, x0, y0, F0, doors }; }
    if (!best) return null;
    const id = B.length, Fw = frame(best.x0, best.y0, sp.w, sp.d, best.o.f, best.o.m), snap = { k: k.slice(), bid: G.bid.slice(), apr: G.apr.slice() };
    for (let v = 0; v < sp.d; v++) for (let u = 0; u < sp.w; u++) { const [x, y] = Fw.cell(u, v), i = I(x, y); k[i] = K.BLD; G.bid[i] = id; G.apr[i] = -1; }
    // every door of host and hall still reaches the precinct's way out over precinct ground
    const seen = new Uint8Array(G.n), q = []; for (let i = 0; i < G.n; i++) if (own(i % W, (i / W) | 0) && N4.some(([dx, dy]) => { const x = i % W + dx, y = ((i / W) | 0) + dy; return G.in(x, y) && G.apr[I(x, y)] !== host.id && isWay(k[I(x, y)]); })) { seen[i] = 1; q.push(i); }
    for (let h = 0; h < q.length; h++) { const c0 = q[h]; for (const [dx, dy] of N4) { const x = c0 % W + dx, y = ((c0 / W) | 0) + dy; if (!own(x, y) || seen[I(x, y)]) continue; seen[I(x, y)] = 1; q.push(I(x, y)); } }
    if (![...host.doors, ...best.doors].every((d) => seen[I(d.x, d.y)])) { restore(snap); return null; }
    const b = { id, type: sp.type, variant: sp.variant, role: sp.role, monument: false, proxy: sp.proxy, x0: best.x0, y0: best.y0, W: best.F0.W, H: best.F0.H, w: sp.w, d: sp.d, f: best.o.f, m: best.o.m, doors: best.doors,
      box: { x0: best.x0, y0: best.y0, w: best.F0.W, h: best.F0.H }, apron: null, courts: [], storeys: sp.storeys, cx: best.x0 + best.F0.W / 2, cy: best.y0 + best.F0.H / 2, host: host.id };
    B.push(b); return b; };
  const apronLinked = (id) => { for (let i = 0; i < G.n; i++) if (G.apr[i] === id && k[i] === K.APRON) { const x = i % W, y = (i / W) | 0; for (const [dx, dy] of N4) { const kk = G.at(x + dx, y + dy); if (G.in(x + dx, y + dy) && isWay(kk)) return true; } } return false; };
  const apronExit = (id, c, D) => { // the apron cell nearest a way (front side first)
    let best = -1, bd = 1e9; const tgt = D ? [c.x0 + D.c[0], c.y0 + D.c[1]] : [c.bx + c.bw / 2, c.by + c.bh];
    for (let i = 0; i < G.n; i++) if (G.apr[i] === id && k[i] === K.APRON) { const x = i % W, y = (i / W) | 0; if (!N4.some(([dx, dy]) => G.in(x + dx, y + dy) && G.apr[I(x + dx, y + dy)] !== id && (k[I(x + dx, y + dy)] === K.OUT || isWay(k[I(x + dx, y + dy)])))) continue;
      const d = F.mkt[i] * .5 + Math.hypot(x - tgt[0], y - tgt[1]); if (d < bd) { bd = d; best = i; } }
    return best; };
  // a path from cell `from` over open ground to the nearest way; laid as a lane (a track outside the town)
  const link = (from, sp) => {
    if (from < 0) return false; if (isWay(k[from])) return true;
    const prev = new Int32Array(G.n).fill(-2), q = [from]; prev[from] = -1; let hit = -1;
    for (let h = 0; h < q.length && hit < 0; h++) { const c0 = q[h], x = c0 % W, y = (c0 / W) | 0; if (h > 1600 * nMaps) break;
      for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny); if (prev[j] !== -2) continue; const kk = k[j];
        if (isWay(kk) && kk !== K.BEACH) { prev[j] = c0; hit = j; break; } if (kk !== K.OUT && !(kk === K.APRON && G.apr[j] === G.apr[from] && G.apr[from] >= 0)) continue; prev[j] = c0; q.push(j); } }
    if (hit < 0) return false;
    let n = 0; for (let c0 = prev[hit]; c0 >= 0; c0 = prev[c0]) { if (k[c0] === K.OUT || c0 === from && k[c0] !== K.APRON) { k[c0] = R[c0] ? K.LANE : K.TRACK; n++; } }
    return n < 40 * Math.sqrt(nMaps);
  };

  // ---------------- phases: market buildings, worship and the lord, water works, walls, edge, frontage ----------------
  // within a phase: what must stand on the market first (it has the least choice), then the biggest
  const onMk = (s) => s.req.some((q) => q.t === 'onMarket' || q.t === 'inMarket') ? 1 : 0;
  const byPhase = (p) => specs.filter((s) => s.phase === p).sort((a, b) => (B0 && B0.loose ? 0 : onMk(b) - onMk(a)) || b.w * b.d - a.w * a.d);   // in a precinct the biggest first: the great church before its lesser buildings
  // a building that finds no site tries its grammar's smaller variant before it is dropped
  const place = (sp, ph) => { let cur = sp; for (;;) { const b = placeOne(cur, ph); if (b) return b; const v = gm.smaller && gm.smaller(cur.type, cur.variant, !!B0); if (!v) return null; if ((pf.setting === 'eastern' || pf.setting === 'modern') && v.type === 'markethouse') return null;   /* a town hall that does not fit never shrinks into a hall in the eastern market (eastern panel r24 2026-12-31) */ cur = gm.spec(v.type, v.variant); note(`${ph}: trying ${cur.type} ${cur.variant}`); } };
  for (const sp of byPhase(1)) place(sp, 'market');
  for (const sp of byPhase(2)) place(sp, 'worship/lord');
  refields();
  for (const sp of byPhase(3)) place(sp, 'water works');
  if (pf.walled) { walls(); refields(); } else if (pf.blvd) walls(false, true); else if (pf.wallMode === 'old' && pf.rank >= 2) walls(true);   // a setting whose towns outgrew their walls: only the old town keeps a ring, no ditch
  for (const sp of byPhase(5)) place(sp, 'edge');
  for (const sp of byPhase(6)) place(sp, 'frontage');

  // ---------------- walls: a ring just outside the town ground, gates where roads cross, a lane inside ----------------
  function walls(old = false, blvd = false) {
    const In = new Uint8Array(G.n); for (let i = 0; i < G.n; i++) In[i] = R[i];
    for (const b of B) if (R[I(b.cx | 0, b.cy | 0)]) for (let y = b.box.y0; y < b.box.y0 + b.box.h; y++) for (let x = b.box.x0; x < b.box.x0 + b.box.w; x++) In[I(x, y)] = 1;
    // straighten: rows in bands of like extent, each band one rectangle, so the wall runs in long straight lengths
    { let y0 = -1, y1 = -1; const Lx = [], Rx = []; for (let y = 0; y < H; y++) { let a = 1e4, b = -1; for (let x = 0; x < W; x++) if (In[I(x, y)]) { a = Math.min(a, x); b = Math.max(b, x); } Lx[y] = a; Rx[y] = b; if (b >= 0) { if (y0 < 0) y0 = y; y1 = y; } }
      const roadRow = (y) => { let n = 0; for (let x = 0; x < W; x++) if (k[I(x, y)] === K.MAIN || k[I(x, y)] === K.ROAD) n++; return n > W / 3; };
      const bands = []; let s = y0;
      while (s <= y1) { let e = s, la = Lx[s] < 1e4 ? Lx[s] : 1e4, lb = Lx[s], ra = Rx[s], rb = Rx[s];
        while (e + 1 <= y1) { const L2 = Lx[e + 1], R2 = Rx[e + 1]; if (R2 < 0) break; const na = Math.min(la, L2), nb = Math.max(lb, L2), nra = Math.min(ra, R2), nrb = Math.max(rb, R2);
          if (e - s + 1 >= 9 && (nb - na > 6 || nrb - nra > 6) && !roadRow(e + 1) && !roadRow(e) && !roadRow(e + 2)) break; la = na; lb = nb; ra = nra; rb = nrb; e++; }
        bands.push([s, e, la, rb]); s = e + 1; }
      for (const [a, b, l, rr] of bands) for (let y = a; y <= b; y++) for (let x = l; x <= rr; x++) if (!isWater(k[I(x, y)]) && k[I(x, y)] !== K.BEACH) In[I(x, y)] = 1; }
    if (pf.setting === 'scrap' && !blvd && !old) { // a scrap fence goes where there was something to lean it on (scrap panel r4 2027-01-01: the rampart read as a ruled rectangle): edge blocks
      // of two or three cells bulge out round a heap or a shack that was there first, so the line steps in and out
      const sd0 = (spec.seed | 0) >>> 0, hb = (a, b) => ((((a * 73856093) ^ (b * 19349663) ^ (sd0 * 83492791)) >>> 0) % 1000) / 1000;
      // (scrap panel r5: equal blocks read as a staircase) blocks of uneven size, set off the grid, some only one deep
      for (const S2 of [4, 3, 2]) { const add = []; for (let by = 1 + (sd0 + S2) % S2; by < H - 1; by += S2) for (let bx = 1 + ((sd0 >> 2) + S2) % S2; bx < W - 1; bx += S2) { let a = 0, o = 0; for (let y = by; y < Math.min(H - 1, by + S2); y++) for (let x = bx; x < Math.min(W - 1, bx + S2); x++) In[I(x, y)] ? a++ : o++;
        if (a && o && hb(bx * 3 + S2, by * 5 + S2) < (S2 === 4 ? .45 : .55)) { const w2 = 1 + Math.floor(hb(bx, by + 7) * S2), h2 = 1 + Math.floor(hb(bx + 3, by) * S2); add.push([bx, by, Math.max(w2, 2), Math.max(h2, 1)]); } }
        for (const [bx, by, w2, h2] of add) for (let y = by; y < Math.min(H - 3, by + h2); y++) for (let x = bx; x < Math.min(W - 3, bx + w2); x++) if (x > 2 && y > 2 && !isWater(k[I(x, y)]) && k[I(x, y)] !== K.BEACH) In[I(x, y)] = 1; } }
    if (pf.wallMode === 'rect') { // eastern (panel 2026-12-31): a county seat's wall is one rectangle squared to the compass, gates where the
      // avenues meet it, not a line following the ground; water and the beach stay outside
      let x0 = 1e4, x1 = -1, y0 = 1e4, y1 = -1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (In[I(x, y)]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      x0 = Math.max(2, x0); y0 = Math.max(2, y0); x1 = Math.min(W - 3, x1); y1 = Math.min(H - 3, y1);
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!isWater(k[I(x, y)]) && k[I(x, y)] !== K.BEACH) In[I(x, y)] = 1; }
    if (old) { // the old town: only the core round the market cross stays inside the ring (an oval about half the town's span)
      let x0 = 1e4, x1 = -1, y0 = 1e4, y1 = -1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (In[I(x, y)]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const [ccx, ccy] = P.cross, rx = Math.max(7, (x1 - x0) * .2), ry = Math.max(6, (y1 - y0) * .2);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = I(x, y); if (In[i] && Math.max(Math.abs(x - ccx) / rx, Math.abs(y - ccy) / ry) > 1) In[i] = 0; } }
    // a building outside that stands hard against the line (within two cells) is taken inside: the wall never squeezes past its door
    for (let pass = 0; pass < 2; pass++) for (const b of B) { const bx = b.box; let near = false, all = true;
      for (let y = bx.y0 - 2; y < bx.y0 + bx.h + 2; y++) for (let x = bx.x0 - 2; x < bx.x0 + bx.w + 2; x++) { if (!G.in(x, y)) continue; const inside = x >= bx.x0 && y >= bx.y0 && x < bx.x0 + bx.w && y < bx.y0 + bx.h; if (inside) { if (!In[I(x, y)]) all = false; } else if (In[I(x, y)]) near = true; }
      if (near && !all) for (let y = bx.y0 - 1; y <= bx.y0 + bx.h; y++) for (let x = bx.x0 - 1; x <= bx.x0 + bx.w; x++) if (G.in(x, y) && x > 0 && y > 0 && x < W - 1 && y < H - 1 && !isWater(k[I(x, y)])) In[I(x, y)] = 1; }
    const ring = []; for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = I(x, y); if (In[i]) continue; if (N8.some(([dx, dy]) => In[I(x + dx, y + dy)])) ring.push(i); }
    const runs = [], onRing = new Uint8Array(G.n); for (const i of ring) onRing[i] = 1; const onRing0 = (j) => !!onRing[j];
    const doorAt = new Uint8Array(G.n); for (const b of B) for (const d of b.doors) if (G.in(d.x, d.y)) doorAt[I(d.x, d.y)] = 1;
    if (blvd) { // the wall's line as a ring road (modern panel 2026-12-31): where it ran, the road; the gates junctions; no ditch, towers or gatehouses
      const lay = (i) => { const kk = k[i]; if (isWater(kk) || kk === K.BEACH || kk === K.QUAY || kk === K.BLD || kk === K.APRON || kk === K.COURT || kk === K.BRIDGE || doorAt[i]) return; k[i] = K.ROAD; };
      for (const i of ring) { lay(i); const x = i % W, y = (i / W) | 0; for (const [dx, dy] of N4) { const x2 = x + dx, y2 = y + dy; if (G.in(x2, y2) && x2 > 0 && y2 > 0 && x2 < W - 1 && y2 < H - 1 && !In[I(x2, y2)] && !onRing[I(x2, y2)]) lay(I(x2, y2)); } }   // two lanes wide
      for (let i = 0; i < G.n; i++) G.ins[i] = In[i]; return; }
    // scrap (panels 2026-12-31): one way in (two at rank 2), the gate nearest the market on the main roads; the other roads stop at the fence
    let keepGate = null; if (pf.setting === 'scrap') { const seen0 = new Uint8Array(G.n), runs0 = [];
      for (const i of ring) { if (seen0[i] || !(k[i] === K.MAIN || k[i] === K.ROAD || k[i] === K.STREET || k[i] === K.BRIDGE)) continue; const q = [i], run = []; seen0[i] = 1;
        while (q.length) { const j = q.pop(); run.push(j); for (const [dx, dy] of N8) { const x2 = j % W + dx, y2 = ((j / W) | 0) + dy, j2 = I(x2, y2); if (G.in(x2, y2) && onRing0(j2) && !seen0[j2] && (k[j2] === K.MAIN || k[j2] === K.ROAD || k[j2] === K.STREET || k[j2] === K.BRIDGE)) { seen0[j2] = 1; q.push(j2); } } }
        const main = run.some((j) => k[j] === K.MAIN || k[j] === K.ROAD), cx = run.reduce((a, j) => a + j % W, 0) / run.length, cy = run.reduce((a, j) => a + ((j / W) | 0), 0) / run.length;
        runs0.push({ run, score: (main ? 0 : 1000) + Math.hypot(cx - P.cross[0], cy - P.cross[1]) }); }
      runs0.sort((a, b) => a.score - b.score); keepGate = new Set(runs0.slice(0, pf.rank >= 2 ? 2 : 1).flatMap((g) => g.run)); }
    for (const i of ring) { const kk = k[i]; if (isWater(kk) || kk === K.BEACH || kk === K.QUAY) continue; if (kk === K.BLD || kk === K.APRON || kk === K.COURT) continue;
      if (keepGate && !keepGate.has(i) && !doorAt[i]) { k[i] = K.WALL; continue; }
      if (doorAt[i]) { k[i] = K.GATE; G.apr[i] = -2; continue; }   // a building already standing where the wall runs keeps its door: a postern
      if (kk === K.MAIN || kk === K.ROAD || kk === K.STREET || kk === K.BRIDGE) { k[i] = K.GATE; continue; } if (kk === K.LANE || kk === K.TRACK) { // a postern only where the lane really passes through (a way inside and a way outside); a lane running along the wall line is walled over
        const x = i % W, y = (i / W) | 0, thr = (want) => N4.some(([dx, dy]) => { const j = I(x + dx, y + dy); return G.in(x + dx, y + dy) && !!In[j] === want && isWay(k[j]) && (want || !onRing[j]); });
        if (thr(true) && thr(false)) { k[i] = K.GATE; G.apr[i] = -2; continue; } } k[i] = K.WALL; }
    for (let i = 0; i < G.n; i++) G.ins[i] = In[i];
    // ditch four cells out (a berm between, where the gatehouses stand); ways cross it on bridges
    if (!old) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = I(x, y); if (In[i] || k[i] === K.WALL || k[i] === K.GATE) continue; let d = 9; for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) if (G.in(x + dx, y + dy) && In[I(x + dx, y + dy)]) d = Math.min(d, Math.max(Math.abs(dx), Math.abs(dy)));
      if (d !== 4 || y >= H - 2) continue; const kk = k[i]; if (isWay(kk) && kk !== K.QUAY && kk !== K.BEACH) k[i] = K.BRIDGE; else if (kk === K.OUT) k[i] = K.DITCH; }
    // the lane inside the wall
    if (gm.wallLane) for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = I(x, y); if (!In[i] || k[i] !== K.OUT) continue; if (N8.some(([dx, dy]) => k[I(x + dx, y + dy)] === K.WALL || k[I(x + dx, y + dy)] === K.GATE)) k[i] = K.LANE; }
    // gatehouses where main roads pass: a building astride the passage, passage cells stay open
    const seen = new Set(), gsp = gm.types.gate ? gm.spec('gate') : null;
    for (const i of ring) { if (k[i] !== K.GATE || G.apr[i] === -2 || seen.has(i)) continue; const x = i % W, y = (i / W) | 0;
      const horiz = k[I(x + 1, y)] === K.GATE || k[I(x - 1, y)] === K.GATE || (k[I(x, y - 1)] !== K.GATE && k[I(x, y + 1)] !== K.GATE && (In[I(x, y - 1)] || In[I(x, y + 1)]));
      const run = []; for (let u = horiz ? x : y; ; u++) { const j = horiz ? I(u, y) : I(x, u); if (k[j] !== K.GATE || G.apr[j] === -2) break; run.push(j); seen.add(j); }
      for (let u = (horiz ? x : y) - 1; ; u--) { const j = horiz ? I(u, y) : I(x, u); if (k[j] !== K.GATE || G.apr[j] === -2) break; run.unshift(j); seen.add(j); }
      const inDir = horiz ? (In[I(x, y - 1)] ? 'n' : 's') : (In[I(x - 1, y)] ? 'w' : 'e');
      const g = { dir: OPP[inDir], line: horiz ? y : x, u: horiz ? run[0] % W : (run[0] / W) | 0, wide: run.length, cx: horiz ? (run[0] % W) + run.length / 2 : x + .5, cy: horiz ? y + .5 : ((run[0] / W) | 0) + run.length / 2, inDir };
      P.gates.push(g);
      if (gsp) { // towers either side of the passage, one cell each way across the wall line
        const span = gsp.w, a0 = g.u - Math.floor((span - run.length) / 2), id = B.length, cells = [];
        const od = SIDE[g.dir], inPass = (xx, yy) => horiz ? xx >= g.u && xx < g.u + run.length : yy >= g.u && yy < g.u + run.length;
        const flank = (t) => { const xx = horiz ? t : x, yy = horiz ? y : t; return G.in(xx, yy) && k[I(xx, yy)] === K.WALL; };
        if (!flank(g.u - 1) || !flank(g.u + run.length)) { g.water = true; continue; }   // an opening beside water: no gatehouse
        // the gatehouse: three rows from the wall outward, or one inside and one outside where water presses on the wall
        // centred on the passage if it fits, else slid along the wall (a precinct or a jog in the wall line beside the gate)
        const shifts = [0]; for (let d = 1; d <= span - run.length - Math.floor((span - run.length) / 2) || d <= Math.floor((span - run.length) / 2); d++) shifts.push(-d, d);
        const tries = []; for (const sh of shifts) { const a = a0 + sh; if (a > g.u || a + span < g.u + run.length) continue; for (const os of [[0, 1, 2], [-1, 0, 1]]) tries.push([a, os]); }
        for (const [a, os] of tries) { cells.length = 0;
          for (let t = 0; t < span; t++) for (const o of os) { const xx = horiz ? a + t : x + od[0] * o, yy = horiz ? y + od[1] * o : a + t; cells.push([xx, yy]); }
          if (!cells.every(([xx, yy]) => { if (!G.in(xx, yy) || doorAt[I(xx, yy)]) return false; const kk = k[I(xx, yy)]; return inPass(xx, yy) ? isWay(kk) || kk === K.GATE : kk === K.WALL || kk === K.OUT || kk === K.TRACK || (os[0] < 0 && kk === K.LANE); })) continue;   // a field track along the wall foot gives way to the gatehouse
          for (const [xx, yy] of cells) { const j = I(xx, yy); G.bid[j] = id; if (k[j] !== K.GATE && !inPass(xx, yy)) k[j] = K.BLD; else k[j] = K.GATE; }
          const f = inDir, xs = cells.map((c) => c[0]), ys = cells.map((c) => c[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
          B.push({ id, type: 'gate', role: 'gate', x0, y0, W: horiz ? span : 3, H: horiz ? 3 : span, w: span, d: 3, f, m: 0, doors: [], box: { x0, y0, w: horiz ? span : 3, h: horiz ? 3 : span }, apron: null, courts: [], storeys: gsp.storeys, cx: g.cx, cy: g.cy, gate: g }); break; } } }
    // towers at the corners first, then on long straight runs about every 25 cells (30 m), clear of gates; they stand out
    // from the wall, their doors on the lane (town panel 2026-12-31: a tower every ten cells made 30-40 on a small town)
    const tsp = gm.types.walltower ? gm.spec('walltower') : null;
    if (tsp) { const fin = [], isW = (x, y) => G.in(x, y) && (k[I(x, y)] === K.WALL || k[I(x, y)] === K.BLD && B[G.bid[I(x, y)]]?.role === 'walltower');
      const corner = (i) => { const x = i % W, y = (i / W) | 0; return (isW(x - 1, y) || isW(x + 1, y)) && (isW(x, y - 1) || isW(x, y + 1)); };
      const order = [...ring.filter(corner), ...ring.filter((i) => !corner(i))];
      for (const i of order) { if (k[i] !== K.WALL) continue; const x = i % W, y = (i / W) | 0;
        if (P.gates.some((g) => Math.hypot(x + .5 - g.cx, y + .5 - g.cy) < 7) || fin.some(([a, b]) => Math.max(Math.abs(a - x), Math.abs(b - y)) < (corner(i) ? 12 : 25))) continue;
        for (const [dx, dy, out] of [[1, 0, null], [0, 1, null]]) { const x2 = x + dx, y2 = y + dy; if (G.at(x2, y2) !== K.WALL) continue;
          const o = dx ? (In[I(x, y - 1)] ? [0, 1] : In[I(x, y + 1)] ? [0, -1] : null) : (In[I(x - 1, y)] ? [1, 0] : In[I(x + 1, y)] ? [-1, 0] : null); if (!o) continue;
          const c4 = [[x, y], [x2, y2], [x + o[0], y + o[1]], [x2 + o[0], y2 + o[1]]]; if (!c4.every(([a, b]) => G.in(a, b) && !doorAt[I(a, b)] && (k[I(a, b)] === K.WALL || k[I(a, b)] === K.OUT || k[I(a, b)] === K.DITCH))) continue;
          const id = B.length; for (const [a, b] of c4) { k[I(a, b)] = K.BLD; G.bid[I(a, b)] = id; } fin.push([x, y]);
          const f = o[1] === 1 ? 'n' : o[1] === -1 ? 's' : o[0] === 1 ? 'w' : 'e', bx = Math.min(...c4.map((c) => c[0])), by = Math.min(...c4.map((c) => c[1]));
          B.push({ id, type: 'walltower', role: 'walltower', x0: bx, y0: by, W: 2, H: 2, w: 2, d: 2, f, m: 0, doors: [], box: { x0: bx, y0: by, w: 2, h: 2 }, apron: null, courts: [], storeys: tsp.storeys, cx: bx + 1, cy: by + 1 }); P.towers.push({ x: bx, y: by }); break; } } }
  }

  // ---------------- streets and plots ----------------
  const inTown = (i) => B0 ? B0.inner[i] === 1 : pf.walled ? G.ins[i] === 1 : R[i] === 1;
  // suburbs: along the roads out of the gates (walled) or out of the town (open), a plot deep either side
  const sub = B0 ? B0.sub : new Uint8Array(G.n);
  if (!B0) { const ways0 = cells((kk) => kk === K.MAIN || kk === K.ROAD); const d = field(G, ways0, (kk) => kk === K.OUT, 7);
    // a modern ring road has no gates: the suburbs start where the main roads cross it (modern panel 2026-12-31: houses with gardens past the ring road)
    const dIn = pf.blvd ? field(G, cells((kk, i) => G.ins[i] === 1), () => true, 4) : null;
    const gd = field(G, pf.blvd ? cells((kk, i) => kk === K.MAIN && !inTown(i) && dIn[i] <= 3) : P.gates.length ? P.gates.map((g) => I(g.cx | 0, g.cy | 0)) : cells((kk, i) => R[i] && (kk === K.MAIN)), () => true);
    const len = pf.rank >= 2 ? 14 : pf.rank === 1 ? 9 : 5;
    for (let i = 0; i < G.n; i++) if (!inTown(i) && k[i] === K.OUT && d[i] <= 6 && gd[i] <= len && !N8.some(([dx, dy]) => { const x = i % W + dx, y = ((i / W) | 0) + dy; return G.in(x, y) && (k[I(x, y)] === K.DITCH || k[I(x, y)] === K.WALL); })) sub[i] = 1; }
  const land = (i) => k[i] === K.OUT && (inTown(i) || sub[i]);
  const plotKind = (wk, i) => !inTown(i) ? 'edge' : wk === K.SQUARE ? 'market' : wk === K.MAIN || wk === K.ROAD || wk === K.QUAY ? 'main' : wk === K.STREET ? 'side' : 'back';
  const tailCand = new Set();
  const frontage = (kinds, back) => {
    // frontage cells: open land with a way of the given kinds on one side; runs along each street side
    const fr = new Map(); // key dir|line -> [{u, i, wk}]
    for (let i = 0; i < G.n; i++) { if (!land(i)) continue; const x = i % W, y = (i / W) | 0;
      for (const [s, [dx, dy]] of Object.entries(SIDE)) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const wk = k[I(nx, ny)]; if (!kinds.includes(wk)) continue;
        const key = s + '|' + (dx ? x : y), u = dx ? y : x; if (!fr.has(key)) fr.set(key, []); fr.get(key).push({ u, i, wk }); break; } }
    const md = (key) => Math.min(...fr.get(key).map((c) => F.mkt[c.i]));
    const keys = [...fr.keys()].sort((a, b) => ((RANK[fr.get(b)[0].wk] || 0) - (RANK[fr.get(a)[0].wk] || 0)) * 4 + (md(a) - md(b)) / 6);
    for (const key of keys) { const [s] = key.split('|'), list = fr.get(key).sort((a, b) => a.u - b.u), [fx, fy] = SIDE[s]; // fx,fy points from the plot to the street
      let run = []; const flush = () => { if (run.length) cutRun(run, s, fx, fy); run = []; };
      for (const c of list) { if (run.length && (c.u !== run[run.length - 1].u + 1 || c.wk !== run[0].wk)) flush(); run.push(c); } flush(); }
  };
  let housed = 0;
  const cutRun = (run, s, fx, fy) => {
    if (housed >= pf.households) return;
    const i0 = run[0].i, cls = plotKind(run[0].wk, i0), pc = (B0 && B0.plots || gm.plots)[cls], D = ri(pc.d[0], pc.d[1]), every = ri(gm.crossLaneEvery[0], gm.crossLaneEvery[1]);
    let n = 0;
    for (let a = 0; a < run.length;) {
      let w = ri(pc.w[0], pc.w[1]); if (r() < gm.merge && cls !== 'edge') w += 1;
      /* a village house stands on its own with a side yard beside it (fantasy panels r19-r22 2026-12-31: villages were built of joined town rows) */
      const detach = !B0 && pf.rank === 0 && (cls !== 'market' || n % 2 === 1 || !pf.setting || pf.setting === 'fantasy');   /* a fantasy village's houses all stand apart (fantasy panel r9 2027-01-01: rows of three and four still on the green) */   // round the green at most a pair joined (fantasy rewrite panels 1-3 2027-01-01: long joined rows on the green)
      if (detach && (!pf.setting || pf.setting === 'fantasy')) w = Math.max(w, 2) + (w < 3 ? 1 : 0);   // the side yard takes a cell of its own, so the house keeps its width (fantasy panel r7 2027-01-01: rows still joined: this widening sat inside the comment above)
      w = Math.min(w, run.length - a);
      let cols = run.slice(a, a + w).map((c) => c.i);
      if (!cols.every(land)) { a++; continue; }
      { const m0 = mapOf(cols[0]), cut = cols.findIndex((c) => mapOf(c) !== m0); if (cut > 0) { cols = cols.slice(0, cut); w = cut; } }
      // a cross lane every so often on the main streets: an alley back to the back lane
      if ((cls === 'main' || cls === 'market') && n > 0 && n % every === 0 && gm.backLanes) { const c = cols[0]; let x = c % W, y = (c / W) | 0; for (let j = 0; j <= D; j++) { const ii = I(x, y); if (!G.in(x, y) || !(k[ii] === K.OUT)) break; k[ii] = K.ALLEY; x -= fx; y -= fy; } n++; a += 1; continue; }
      let dep = D; for (const c of cols) { let x = c % W, y = (c / W) | 0, j = 0; while (j < dep && G.in(x, y) && land(I(x, y)) && mapOf(I(x, y)) === mapOf(c)) { j++; x -= fx; y -= fy; } dep = Math.min(dep, j); }
      if (dep < 2) { a += w; continue; }
      if (housed >= pf.households) return;
      const id = P.plots.length, hd = Math.min(dep, ri(pc.house[0], pc.house[1])), vacant = r() < pc.gap; if (!vacant) housed += (B0 && B0.hhPerHouse || gm.hhPerHouse)[cls] || 1;
      let xs = [], ys = [];
      const sideC = detach && cols.length >= 2 ? cols[cols.length - 1] : -1;
      /* and where the plot's other end meets a hall, a barn or a forge, a yard cell stands between them too (fantasy panels r8-r11 2027-01-01: village houses touching the red-tiled buildings) */
      const step = fy ? 1 : W, c0 = cols[0], before = c0 - step * Math.sign(cols.length > 1 ? cols[1] - c0 : 1), sideA = detach && (!pf.setting || pf.setting === 'fantasy') && cols.length >= 3 && before >= 0 && before < G.n && k[before] === K.BLD ? c0 : -1;
      for (const c of cols) { let x = c % W, y = (c / W) | 0; for (let j = 0; j < dep; j++) { const ii = I(x, y); k[ii] = vacant ? K.GREEN : j < hd && c !== sideC && c !== sideA ? K.HOUSE : K.GARDEN; G.pid[ii] = id; xs.push(x); ys.push(y); if (j === dep - 1 && dep === D) { const tx = x - fx, ty = y - fy; if (G.in(tx, ty) && land(I(tx, ty))) tailCand.add(I(tx, ty)); } x -= fx; y -= fy; } }
      const hx = [], hy = []; for (const c of cols) { if (c === sideC || c === sideA) continue; let x = c % W, y = (c / W) | 0; for (let j = 0; j < hd; j++) { hx.push(x); hy.push(y); x -= fx; y -= fy; } }
      P.plots.push({ id, cls, dist: gm.district(F.mkt[cols[0]], F.water[cols[0]] <= 3, !inTown(cols[0])), f: s, x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs) + 1, d: Math.max(...ys) - Math.min(...ys) + 1, street: run[0].wk, vacant,
        house: vacant ? null : { x: Math.min(...hx), y: Math.min(...hy), w: Math.max(...hx) - Math.min(...hx) + 1, d: Math.max(...hy) - Math.min(...hy) + 1 } });
      a += w; n++; }
  };
  // back lanes along the tails of the deep plots, joined to the streets at their ends
  const backLanes = () => { const set = [...tailCand].filter((i) => k[i] === K.OUT); for (const i of set) k[i] = K.LANE; tailCand.clear();
    for (const i of set) { const x = i % W, y = (i / W) | 0; const n = N4.filter(([dx, dy]) => k[I(cl(x + dx, 0, W - 1), cl(y + dy, 0, H - 1))] === K.LANE).length; if (n !== 1) continue;
      const [dx, dy] = N4.find(([dx, dy]) => k[I(cl(x - dx, 0, W - 1), cl(y - dy, 0, H - 1))] === K.LANE) || [0, 0]; if (!dx && !dy) continue;
      let xx = x + dx, yy = y + dy, path = []; for (let s = 0; s < 14 && G.in(xx, yy); s++) { const kk = k[I(xx, yy)]; if (isWay(kk) || kk === K.GATE) { for (const j of path) k[j] = K.LANE; break; } if (kk !== K.OUT) break; path.push(I(xx, yy)); xx += dx; yy += dy; } } };
  // side streets through any big piece of land the frontages left
  const noLine = new Uint8Array(G.n);
  const sideStreets = (min, kind, wd) => { let added = 0;
    for (let iter = 0; iter < (B0 ? 40 : 14); iter++) { const comp = new Int32Array(G.n).fill(-1), comps = [];
      for (let i = 0; i < G.n; i++) { if (comp[i] >= 0 || !land(i)) continue; const q = [i]; comp[i] = comps.length; const c = { n: 0, x0: 1e4, y0: 1e4, x1: -1, y1: -1, skip: noLine[i] };
        for (let h = 0; h < q.length; h++) { const j = q[h], x = j % W, y = (j / W) | 0; c.n++; c.x0 = Math.min(c.x0, x); c.x1 = Math.max(c.x1, x); c.y0 = Math.min(c.y0, y); c.y1 = Math.max(c.y1, y);
          for (let e = 0; e < 4; e++) { let jj; if (e === 0) { if (x + 1 >= W) continue; jj = j + 1; } else if (e === 1) { if (x < 1) continue; jj = j - 1; } else if (e === 2) { if (y + 1 >= H) continue; jj = j + W; } else { if (y < 1) continue; jj = j - W; } if (comp[jj] < 0 && land(jj)) { comp[jj] = comp[i]; q.push(jj); } } } comps.push(c); }
      const big = comps.map((c, id) => ({ ...c, id })).filter((c) => !c.skip && c.n >= min && Math.min(c.x1 - c.x0, c.y1 - c.y0) >= 6).sort((a, b) => b.n - a.n);
      if (!big.length) break; const c = big[0], vert = (c.y1 - c.y0) >= (c.x1 - c.x0);
      // the line through the middle, run out both ways to the first way it meets
      // a line through the middle, run out both ways to the first way it meets; it may cut across plot backs, never a house
      let done = false;
      const tries = []; for (const v2 of [vert, !vert]) { const span = v2 ? c.x1 - c.x0 : c.y1 - c.y0; for (let o = 0; o <= span / 2 - 3; o += 2) { tries.push([v2, o, o + (v2 === vert ? 0 : 1)]); if (o) tries.push([v2, -o, o + (v2 === vert ? 0 : 1)]); } }
      tries.sort((p, q) => p[2] - q[2]);
      for (const [v2, off] of tries) {
        const mid = (v2 ? Math.round((c.x0 + c.x1) / 2) : Math.round((c.y0 + c.y1) / 2)) + off + (pf.planted ? 0 : ri(-1, 1));
        const run = (from, step) => { const cellsL = []; for (let u = from; u >= 0 && u < (v2 ? H : W); u += step) { let stop = false, ok = true;
            for (let j = 0; j < wd; j++) { const x = v2 ? mid + j : u, y = v2 ? u : mid + j; if (!G.in(x, y)) { ok = false; break; } const ii = I(x, y), kk = k[ii];
              if (isWay(kk) || kk === K.GATE) stop = true; else if (!((kk === K.OUT || kk === K.GARDEN || kk === K.GREEN) && (inTown(ii) || sub[ii]))) ok = false; }
            if (stop) return cellsL; if (!ok) return null; for (let j = 0; j < wd; j++) cellsL.push(v2 ? I(mid + j, u) : I(u, mid + j)); } return null; };
        const st = v2 ? Math.round((c.y0 + c.y1) / 2) : Math.round((c.x0 + c.x1) / 2);
        if (!(v2 ? st >= c.y0 && st <= c.y1 : st >= c.x0 && st <= c.x1)) continue;
        const ii0 = v2 ? I(mid, st) : I(st, mid); if (!G.in(v2 ? mid : st, v2 ? st : mid) || comp[ii0] !== c.id) continue;
        const a0 = run(st, -1), b0 = run(st + 1, 1), a = a0 && a0.length ? a0 : null, b = b0 && b0.length ? b0 : null; if (!a && !b) continue;
        // never alongside a way already there: two streets side by side make a wide bare strip, not a street
        { const all = [...(a || []), ...(b || [])]; let par = 0; for (const j of all) { const x = j % W, y = (j / W) | 0;
            for (const t of [-2, -1, wd, wd + 1]) { const xx = v2 ? x - (x - mid) + t : x, yy = v2 ? y : y - (y - mid) + t; if (G.in(xx, yy) && isWay(k[I(xx, yy)])) { par++; break; } } }
          if (par > all.length / wd * .3) continue; }
        if (globalThis.DBGSS) console.log("  lay", v2, mid, st, (a || []).length, (b || []).length);
        for (const j of [...(a || []), ...(b || [])]) { k[j] = kind; G.pid[j] = -1; } done = true; break; }
      if (globalThis.DBGSS) console.log("ss", kind, c.n, c.x0, c.y0, c.x1, c.y1, done);
      // in a city ward a piece may lie between wall and river with its only way at one corner: no straight line through
      // its middle meets a way, so a street runs from its middle by the shortest way over its own ground to the nearest way
      if (!done && B0) { const prev = new Int32Array(G.n).fill(-2), q = [];
        for (let i = 0; i < G.n; i++) if (comp[i] === c.id) { const x = i % W, y = (i / W) | 0; if (N4.some(([dx, dy]) => G.in(x + dx, y + dy) && (isWay(k[I(x + dx, y + dy)]) || k[I(x + dx, y + dy)] === K.GATE))) { prev[i] = -1; q.push(i); } }
        for (let h = 0; h < q.length; h++) { const cc = q[h], x = cc % W, y = (cc / W) | 0; for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny); if (prev[j] === -2 && comp[j] === c.id) { prev[j] = cc; q.push(j); } } }
        // the deepest cell of the piece, and the shortest way from it back out: the new street reaches into the middle
        if (q.length) { let n = 0; for (let cc = q[q.length - 1]; cc >= 0; cc = prev[cc]) { for (let j = 0; j < wd; j++) { const ii = j ? (vert ? cc + 1 : cc + W) : cc; if (ii < G.n && comp[ii] === c.id) { k[ii] = kind; G.pid[ii] = -1; } } n++; } done = n > 2; } if (globalThis.DBGSS) console.log("  fallback", q.length, done); }
      if (!done) { for (let i = 0; i < G.n; i++) if (comp[i] === c.id) noLine[i] = 1; } else added++; }   // left open: later frontages may still plot it; what stays empty turns green at the end
    return added; };

  // planted towns: the grid first, stopped short where a building stands
  if (!B0 && pf.planted && pf.rank >= 1) { const sp = 2 * ri(7, 9) + 1, sx = ri(15, 19);
    for (let x = cx + 1 + sp; x < W - 2; x += sp) for (let y = 0; y < H; y++) if (k[I(x, y)] === K.OUT && inTown(I(x, y))) { k[I(x, y)] = K.STREET; if (k[I(x + 1, y)] === K.OUT && inTown(I(x + 1, y))) k[I(x + 1, y)] = K.STREET; }
    for (let x = cx + 1 - sp; x > 1; x -= sp) for (let y = 0; y < H; y++) if (k[I(x, y)] === K.OUT && inTown(I(x, y))) { k[I(x, y)] = K.STREET; if (k[I(x + 1, y)] === K.OUT && inTown(I(x + 1, y))) k[I(x + 1, y)] = K.STREET; }
    for (let y = cy - sx; y > 1; y -= sx) for (let x = 0; x < W; x++) if (k[I(x, y)] === K.OUT && inTown(I(x, y))) { k[I(x, y)] = K.STREET; if (k[I(x, y + 1)] === K.OUT && inTown(I(x, y + 1))) k[I(x, y + 1)] = K.STREET; }
    for (let y = cy + sx; y < H - 2; y += sx) for (let x = 0; x < W; x++) if (k[I(x, y)] === K.OUT && inTown(I(x, y))) { k[I(x, y)] = K.STREET; if (k[I(x, y + 1)] === K.OUT && inTown(I(x, y + 1))) k[I(x, y + 1)] = K.STREET; } }

  frontage([K.SQUARE, K.MAIN, K.ROAD, K.QUAY]);
  if (gm.backLanes) backLanes();
  sideStreets(B0 && B0.sideMin ? B0.sideMin[0] : 90, K.STREET, ways.side);
  frontage([K.STREET]);
  sideStreets(B0 && B0.sideMin ? B0.sideMin[1] : 40, K.LANE, 1);
  frontage([K.LANE, K.ALLEY, K.TRACK]);
  frontage([K.STREET, K.LANE, K.ALLEY]);

  // ---------------- one street network: join stray pieces (back lanes, alleys) by the shortest way over open ground ----------------
  { const walk = (kk) => isWay(kk) && kk !== K.BEACH || kk === K.APRON || kk === K.GATE; let baseWay = null;
    const gave = new Uint8Array(G.n);
    for (let pass = 0; pass < 80; pass++) {
      const seen = new Uint8Array(G.n), q = [I(P.start ? P.start[0] : cx + 1, P.start ? P.start[1] : H - 1)];
      { let s0 = -1; for (let y = H - 1; y >= 0 && s0 < 0; y--) for (let x = 0; x < W; x++) if (k[I(x, y)] === K.MAIN || k[I(x, y)] === K.ROAD) { s0 = I(x, y); break; } q[0] = s0 >= 0 ? s0 : I(cx + 1, cy); }
      seen[q[0]] = 1; if (B0) { if (!baseWay) { baseWay = []; for (let i = 0; i < G.n; i++) if (B0.G0k ? isWay(B0.G0k[i]) : false) baseWay.push(i); } for (const i of baseWay) if (!seen[i] && walk(k[i])) { seen[i] = 1; q.push(i); } }   // a ward: the city's own ways all join beyond the window
      for (let h = 0; h < q.length; h++) { const c0 = q[h], x = c0 % W, y = (c0 / W) | 0; for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny); if (seen[j] || !walk(k[j])) continue; seen[j] = 1; q.push(j); } }
      const stray = []; for (let i = 0; i < G.n; i++) if (walk(k[i]) && !seen[i] && !gave[i] && k[i] !== K.QUAY && k[i] !== K.PIER) stray.push(i);
      if (!stray.length) break;
      // grow from the stray piece over open ground (and plot backs, never houses) to the network
      const comp = new Set([stray[0]]), cq = [stray[0]]; for (let h = 0; h < cq.length; h++) { const c0 = cq[h], x = c0 % W, y = (c0 / W) | 0; for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny); if (comp.has(j) || !walk(k[j]) || seen[j]) continue; comp.add(j); cq.push(j); } }
      let prev, hit = -1;
      for (const thru of [false, true, 2]) { // second try: an entry through a house (a covered passage), as old towns had; last: a footbridge over the ditch or a postern in the wall
        prev = new Int32Array(G.n).fill(-2); const bq = [...comp]; for (const c0 of bq) prev[c0] = -1; hit = -1;
        for (let h = 0; h < bq.length && hit < 0; h++) { const c0 = bq[h], x = c0 % W, y = (c0 / W) | 0; for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny); if (prev[j] !== -2) continue;
            if (seen[j]) { prev[j] = c0; hit = j; break; } const kk = k[j]; if (!(kk === K.OUT || kk === K.GREEN || kk === K.GARDEN || kk === K.FIELD || (thru && kk === K.HOUSE) || (thru === 2 && (kk === K.DITCH || kk === K.WALL)))) continue; prev[j] = c0; bq.push(j); } }
        if (hit >= 0) break; }
      if (hit < 0) { for (const j of comp) { gave[j] = 1; if (k[j] === K.LANE || k[j] === K.ALLEY || k[j] === K.TRACK || k[j] === K.STREET) k[j] = K.GREEN; } continue; }
      for (let c0 = prev[hit]; c0 >= 0 && prev[c0] !== -1 || (c0 >= 0 && !comp.has(c0)); c0 = prev[c0]) { if (comp.has(c0)) break; if (k[c0] === K.HOUSE) P.entries = (P.entries || 0) + 1; k[c0] = k[c0] === K.DITCH ? K.BRIDGE : k[c0] === K.WALL ? (G.apr[c0] = -2, K.GATE) : inTown(c0) ? K.ALLEY : K.TRACK; G.pid[c0] = -1; } } }

  // ---------------- what is left: orchards and closes in the town, fields beyond ----------------
  for (let i = 0; i < G.n; i++) if (k[i] === K.OUT) { if (inTown(i)) k[i] = K.GREEN; }
  // a field is a whole strip or none (panels r6-r8 2026-12-31: field edges stepped like stairs round the town's ragged edge): a block is ploughed only
  // where all of it lies clear of the town; what is left over is meadow
  { const fw = ri(5, 7), fh = ri(3, 5), clear = (x, y) => { if (G.at(x, y) !== K.OUT) return false; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const kk = G.at(x + dx, y + dy); if (kk !== K.OUT && kk !== K.FIELD) return false; } return true; };
    for (let by = 0; by * fh < H; by++) for (let bx = 0; bx * fw < W; bx++) { if (rngOf(bx * 73 + by * 191 + seed * 7)() >= .6) continue; const x0 = bx * fw, y0 = by * fh, x1 = Math.min(W, x0 + fw), y1 = Math.min(H, y0 + fh); let all = true;
      for (let y = y0; y < y1 && all; y++) for (let x = x0; x < x1 && all; x++) if (!clear(x, y)) all = false;
      if (all) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) k[I(x, y)] = K.FIELD; } }

  // a lane of our own day runs only where something stands along it (modern panels r5-r7 2027-01-01: lanes looped through empty lawn): lane and track
  // cells with no house, garden, building or plot within two cells go back to green, unless that would cut a house off from the town's ways
  if (/^(modern|cyber|space)$/.test(pf.setting || '')) { const built = new Set(P.plots.filter((p) => p.house).map((p) => p.id)), bare = (i) => { const x = i % W, y = (i / W) | 0; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny), kk = k[j]; if (kk === K.HOUSE || kk === K.GARDEN || kk === K.BLD || kk === K.COURT || kk === K.APRON || kk === K.GATE || kk === K.SQUARE || (G.pid[j] >= 0 && built.has(G.pid[j]))) return false; } return true; };
    const cand = []; for (let i = 0; i < G.n; i++) if ((k[i] === K.LANE || k[i] === K.TRACK || k[i] === K.STREET) && bare(i)) cand.push(i);
    if (cand.length) { const was = cand.map((i) => k[i]); for (const i of cand) k[i] = inTown(i) ? K.GREEN : K.OUT;
      const walk = (kk) => isWay(kk) && kk !== K.BEACH || kk === K.APRON || kk === K.GATE, seen = new Uint8Array(G.n), q = [];
      for (let i = 0; i < G.n; i++) if (k[i] === K.MAIN || k[i] === K.ROAD) { seen[i] = 1; q.push(i); }
      for (let h = 0; h < q.length; h++) { const c0 = q[h], x = c0 % W, y = (c0 / W) | 0; for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!G.in(nx, ny)) continue; const j = I(nx, ny); if (seen[j] || !walk(k[j])) continue; seen[j] = 1; q.push(j); } }
      // every house that had a way at its door still has one joined to the town
      let cut = false; for (const p of P.plots) { const h = p.house; if (!h || cut) continue; let had = false, has = false;
        for (let y = h.y - 1; y <= h.y + h.d; y++) for (let x = h.x - 1; x <= h.x + h.w; x++) { if (!G.in(x, y) || (x < h.x || x >= h.x + h.w) === (y < h.y || y >= h.y + h.d)) continue; const j = I(x, y), kk = k[j], ci = cand.indexOf(j); if (ci >= 0 || walk(kk)) had = true; if (walk(kk) && seen[j]) has = true; }
        if (had && !has) cut = true; }
      if (cut) cand.forEach((i, n) => { k[i] = was[n]; }); } }
  // a house cut off from every way (its lane could not be joined to the town and went back to green) is not built: its plot stays a garden
  for (const p of P.plots) { const h = p.house; if (!h) continue; let ok = false;
    for (let y = h.y - 1; y <= h.y + h.d && !ok; y++) for (let x = h.x - 1; x <= h.x + h.w && !ok; x++) { if (!G.in(x, y) || (x < h.x || x >= h.x + h.w) === (y < h.y || y >= h.y + h.d)) continue; const kk = k[I(x, y)]; if (isWay(kk) && kk !== K.BEACH || kk === K.APRON || kk === K.GATE) ok = true; }
    if (!ok) { for (let y = h.y; y < h.y + h.d; y++) for (let x = h.x; x < h.x + h.w; x++) if (k[I(x, y)] === K.HOUSE && G.pid[I(x, y)] === p.id) k[I(x, y)] = K.GARDEN; p.house = null; } }
  /* a village house built against a hall, barn or forge placed after it steps back a cell from it, corners too (fantasy panels r11-r13 2027-01-02: a house running into the barn's end, a cottage against the red building) */
  if (!B0 && pf.rank === 0 && (!pf.setting || pf.setting === 'fantasy')) for (const p of P.plots) { const h = p.house; if (!h) continue;
    const hit = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (G.in(x, y) && k[I(x, y)] === K.BLD) return true; return false; };
    const clear = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (G.in(x, y) && k[I(x, y)] === K.HOUSE && G.pid[I(x, y)] === p.id) k[I(x, y)] = K.GARDEN; };
    if (h.w >= 3 && hit(h.x - 1, h.y - 1, h.x - 1, h.y + h.d)) { clear(h.x, h.y, h.x, h.y + h.d - 1); h.x++; h.w--; }
    if (h.w >= 3 && hit(h.x + h.w, h.y - 1, h.x + h.w, h.y + h.d)) { clear(h.x + h.w - 1, h.y, h.x + h.w - 1, h.y + h.d - 1); h.w--; }
    if (h.d >= 3 && hit(h.x - 1, h.y - 1, h.x + h.w, h.y - 1)) { clear(h.x, h.y, h.x + h.w - 1, h.y); h.y++; h.d--; }
    if (h.d >= 3 && hit(h.x - 1, h.y + h.d, h.x + h.w, h.y + h.d)) { clear(h.x, h.y + h.d - 1, h.x + h.w - 1, h.y + h.d - 1); h.d--; }
    /* a small house still against one (corners too) is not built: its plot stays a garden */
    if (hit(h.x - 1, h.y - 1, h.x + h.w, h.y + h.d)) { clear(h.x, h.y, h.x + h.w - 1, h.y + h.d - 1); p.house = null; } }
  // ---------------- households, start, report ----------------
  const hh = P.plots.reduce((a, p) => a + (p.house ? (B0 && B0.hhPerHouse || gm.hhPerHouse)[p.cls] || 1 : 0), 0);
  P.households = { want: pf.households, got: Math.round(hh), houses: P.plots.filter((p) => p.house).length, cut: Math.round(housed) };
  { let best = null; for (let y = H - 1; y >= H - 8 && !best; y--) for (let x = 0; x < W; x++) if (k[I(x, y)] === K.MAIN || k[I(x, y)] === K.ROAD) { best = [x, y]; break; } P.start = best || [cx + 1, cy]; }
  P.rng = r; P.ri = ri; P.pick = pick;
  P.ms = performance.now() - T0;
  return P;
}
