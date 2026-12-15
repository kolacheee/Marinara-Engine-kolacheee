// The overworld as 3D ground: from a compiled world (cells of looks, places, ways, rivers) to the fields the scene is
// built from: a warped look map (organic edges between looks, squares kept for fields), a height field (mountains,
// hills, craters, dunes and coasts moulded into the ground), road and river distance fields, and settlement footprints.
import { fbm, ridged, vnoise, hash2, rng, strSeed } from './noise.js';

export const C = 4;        // world units per map cell
export const S = 4;        // samples per world unit (height, look and distance fields)
export const PAD = 3;      // cells of land drawn past the map's edge
export const LOOKS = ['grass', 'plains', 'farmland', 'forest', 'hills', 'marsh', 'paddies', 'bamboo', 'scrub', 'desert', 'snow', 'suburb', 'city', 'industry',
  'slums', 'wasteland', 'ruins', 'dead_forest', 'space', 'nebula', 'asteroids', 'sea', 'lake', 'toxic_water', 'mountains', 'craters', 'gravity_well',
  'conifer_forest', 'autumn_forest', 'jungle'];
export const LID = Object.fromEntries(LOOKS.map((l, i) => [l, i]));
const SQUARE = new Set(['farmland', 'suburb', 'city', 'industry', 'slums', 'paddies']);
export const WOODED = { forest: 'broadleaf', conifer_forest: 'conifer', autumn_forest: 'autumn', jungle: 'jungle', bamboo: 'bamboo', dead_forest: 'dead' };
// ground height of each look (world units), before the hills', mountains' and dunes' own shapes
const BASE_H = { grass: .35, plains: .3, farmland: .3, forest: .45, conifer_forest: .55, autumn_forest: .45, jungle: .4, bamboo: .35, dead_forest: .4,
  hills: .9, mountains: 1.8, marsh: .12, paddies: .2, desert: .45, snow: .6, scrub: .4, wasteland: .35, ruins: .4, craters: .45 };
// a settlement's ground in square units by rank (hamlet .. capital)
export const AREA = [10, 26, 48, 88, 150];

export function buildWorldMap(data) {
  const seed = data.seed | 0;
  const GW = data.width + 2 * PAD, GH = data.height + 2 * PAD;   // padded cell grid
  const UW = GW * C, UH = GH * C;                                 // world size in units
  const NW = UW * S, NH = UH * S;                                 // samples
  const at = (x, y) => Math.max(0, Math.min(data.height - 1, y)) * data.width + Math.max(0, Math.min(data.width - 1, x));
  // ---- cells (padded: past the edge the border cell repeats, so land and sea run on)
  const cellLook = new Uint8Array(GW * GH), cellWet = new Uint8Array(GW * GH);
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    const i = at(x - PAD, y - PAD); cellLook[y * GW + x] = LID[data.look[i]] ?? 0; cellWet[y * GW + x] = data.wet[i];
  }
  const cl = (cx, cy) => cellLook[Math.max(0, Math.min(GH - 1, cy)) * GW + Math.max(0, Math.min(GW - 1, cx))];
  const cw = (cx, cy) => cellWet[Math.max(0, Math.min(GH - 1, cy)) * GW + Math.max(0, Math.min(GW - 1, cx))];
  // world position of a map cell's centre
  const cellPos = (x, y) => [(x + PAD + .5) * C, (y + PAD + .5) * C];

  // ---- the warped look map: each sample takes the look of the cell a noise-warped point falls in; squares stay squares
  const look = new Uint8Array(NW * NH);
  const WARP = 1.7, WF = .2;
  for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) {
    const px = (i + .5) / S, pz = (j + .5) / S;
    const ox = Math.floor(px / C), oz = Math.floor(pz / C), own = cl(ox, oz);
    let v = own;
    if (!SQUARE.has(LOOKS[own])) {
      const wx = px + (fbm(px * WF, pz * WF, seed + 1, 3) - .5) * 2 * WARP, wz = pz + (fbm(px * WF, pz * WF, seed + 2, 3) - .5) * 2 * WARP;
      const n = cl(Math.floor(wx / C), Math.floor(wz / C));
      if (!SQUARE.has(LOOKS[n])) v = n;
    }
    look[j * NW + i] = v;
  }
  const lookAt = (x, z) => look[Math.max(0, Math.min(NH - 1, Math.floor(z * S))) * NW + Math.max(0, Math.min(NW - 1, Math.floor(x * S)))];

  // ---- smooth fields of cell indicators (bilinear over cell centres)
  function cellField(fn) {
    const f = new Float32Array(NW * NH);
    for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) {
      const gx = (i + .5) / S / C - .5, gz = (j + .5) / S / C - .5, x0 = Math.floor(gx), z0 = Math.floor(gz), fx = gx - x0, fz = gz - z0;
      const a = fn(x0, z0), b = fn(x0 + 1, z0), c = fn(x0, z0 + 1), d = fn(x0 + 1, z0 + 1);
      f[j * NW + i] = (a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz;
    }
    return f;
  }
  function blur(f, r) {  // box blur, r samples, twice (near gaussian)
    const t = new Float32Array(f.length), o = new Float32Array(f.length);
    for (let pass = 0; pass < 2; pass++) {
      const src = pass ? o : f;
      for (let j = 0; j < NH; j++) { let s = 0; const row = j * NW;
        for (let i = -r; i <= r; i++) s += src[row + Math.max(0, Math.min(NW - 1, i))];
        for (let i = 0; i < NW; i++) { t[row + i] = s / (2 * r + 1); s += src[row + Math.min(NW - 1, i + r + 1)] - src[row + Math.max(0, i - r)]; } }
      for (let i = 0; i < NW; i++) { let s = 0;
        for (let j = -r; j <= r; j++) s += t[Math.max(0, Math.min(NH - 1, j)) * NW + i];
        for (let j = 0; j < NH; j++) { o[j * NW + i] = s / (2 * r + 1); s += t[Math.min(NH - 1, j + r + 1) * NW + i] - t[Math.max(0, j - r) * NW + i]; } }
    }
    return o;
  }
  // ---- water: where the ground drops under the sea (organic coast from the blurred wet cells, a noise along it)
  const wetF = blur(cellField((x, z) => cw(x, z)), 3);
  const coast = new Float32Array(NW * NH);
  for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) {
    const px = i / S, pz = j / S, k = j * NW + i;
    coast[k] = wetF[k] + (fbm(px * .16, pz * .16, seed + 7, 4) - .5) * .42;
  }
  const isWater = (x, z) => { const i = Math.floor(x * S), j = Math.floor(z * S); return i < 0 || j < 0 || i >= NW || j >= NH ? true : coast[j * NW + i] > .5; };

  // ---- ways: polylines along each link's cells, smoothed
  const chaikin = (pts, n = 2) => { for (let k = 0; k < n; k++) { const o = [pts[0]]; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; o.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } o.push(pts[pts.length - 1]); pts = o; } return pts; };
  const placeById = new Map(data.places.map((p) => [p.id, p]));
  const roads = [];
  const seen = new Set();
  for (const L of data.links) {
    if (!L.path || L.path.length < 2) continue;
    const key = [L.from, L.to].sort().join('|'); if (seen.has(key)) continue; seen.add(key);
    let pts = L.path.map((c) => cellPos(c % data.width, Math.floor(c / data.width)));
    // a step's jitter so ways don't run on the cell grid's centre lines
    pts = pts.map(([x, z], k) => k === 0 || k === pts.length - 1 ? [x, z] : [x + (hash2(x, z, seed + 3) - .5) * 1.2, z + (hash2(z, x, seed + 4) - .5) * 1.2]);
    roads.push({ pts: chaikin(pts, 3), way: L.way, from: L.from, to: L.to });
  }
  // ---- rivers: meandering polylines with their widths
  const rivers = [];
  for (const R of data.rivers || []) {
    if (!R.path || R.path.length < 2) continue;
    let pts = R.path.map((c) => cellPos(c % data.width, Math.floor(c / data.width)));
    // carry on into the water it ends in
    const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]]; pts.push([b[0] + (b[0] - a[0]) * .8, b[1] + (b[1] - a[1]) * .8]);
    pts = pts.map(([x, z], k) => k === 0 ? [x, z] : [x + (vnoise(x * .3, z * .3, seed + 5) - .5) * 1.6, z + (vnoise(z * .3, x * .3, seed + 6) - .5) * 1.6]);
    const sm = chaikin(pts, 4);
    const wd = sm.map((_, k) => { const t = k / (sm.length - 1), w = R.width?.[Math.min(R.width.length - 1, Math.floor(t * R.width.length))] ?? 1; return (.27 + .19 * w + t * .2) * Math.min(1, .25 + t * 6) * (.78 + .44 * vnoise(k * .045, 3.7, seed + 7)); });   // width breathes along the course
    rivers.push({ pts: sm, w: wd });
  }
  // ---- distance fields (samples): to the nearest road, to the nearest river (and that river's half width there)
  function distField(lines, R, wOf) {
    const d = new Float32Array(NW * NH).fill(99), w = new Float32Array(NW * NH), id = new Int16Array(NW * NH).fill(-1);
    lines.forEach((L, li) => { const P = L.pts;
      for (let k = 0; k < P.length - 1; k++) {
        const [ax, az] = P[k], [bx, bz] = P[k + 1], wa = wOf ? wOf(L, k) : 0, wb = wOf ? wOf(L, k + 1) : 0, rr = R + Math.max(wa, wb);
        const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - rr) * S)), i1 = Math.min(NW - 1, Math.ceil((Math.max(ax, bx) + rr) * S));
        const j0 = Math.max(0, Math.floor((Math.min(az, bz) - rr) * S)), j1 = Math.min(NH - 1, Math.ceil((Math.max(az, bz) + rr) * S));
        const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-6;
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
          const px = (i + .5) / S, pz = (j + .5) / S; let t = ((px - ax) * dx + (pz - az) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
          const ww = wa + (wb - wa) * t, dd = Math.hypot(px - ax - dx * t, pz - az - dz * t) - ww, q = j * NW + i;
          if (dd < d[q]) { d[q] = dd; w[q] = ww; id[q] = li; }
        }
      } });
    return { d, w, id };
  }
  const riverF = distField(rivers, 4, (L, k) => L.w[k]);
  const roadF = distField(roads, 2.5);
  const sample = (f, x, z) => f[Math.max(0, Math.min(NH - 1, Math.floor(z * S))) * NW + Math.max(0, Math.min(NW - 1, Math.floor(x * S)))];

  // ---- settlements: footprints on a 1-unit grid, grown from the place's centre over open land, biggest first
  const own = new Int16Array(UW * UH).fill(-1);
  const settlements = data.places.filter((p) => p.rank !== undefined).map((p) => ({ ...p, pos: cellPos(p.at.x, p.at.y) }))
    .sort((a, b) => b.rank - a.rank || a.id.localeCompare(b.id));
  const unitOk = (ux, uz) => {
    if (ux < 1 || uz < 1 || ux >= UW - 1 || uz >= UH - 1) return false;
    const x = ux + .5, z = uz + .5, L = LOOKS[lookAt(x, z)];
    if (L === 'mountains' || isWater(x, z)) return false;
    for (const [ox, oz] of [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45]]) if (isWater(x + ox, z + oz)) return false;
    if (sample(riverF.d, x, z) < .75) return false;
    return own[uz * UW + ux] < 0;
  };
  settlements.forEach((s, si) => {
    s.index = si;
    let [cx, cz] = s.pos.map(Math.floor);
    // a centre on water or claimed ground moves to the nearest open land
    if (!unitOk(cx, cz)) { let best = null;
      for (let r = 1; r < 10 && !best; r++) for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) if (Math.max(Math.abs(dx), Math.abs(dz)) === r && unitOk(cx + dx, cz + dz)) { const d = Math.hypot(dx, dz); if (!best || d < best[2]) best = [cx + dx, cz + dz, d]; }
      if (best) [cx, cz] = best; }
    // modern towns sprawl: each named neighbourhood adds ground (suburbs), up to three times the usual footprint
    const kids = data.family === 'modern' || data.family === 'scifi' ? data.places.filter((p) => p.parentId === s.id && p.rank === undefined && !p.site).length : 0;
    const want = Math.round(AREA[Math.min(4, s.rank)] * Math.min(3, 1 + kids * .28)), units = [], heap = [[0, cx, cz]], done = new Set();
    const r0 = rng(strSeed(s.id) ^ seed);
    const wob = (ux, uz) => vnoise(ux * .35, uz * .35, strSeed(s.id)) * 1.6;
    while (heap.length && units.length < want) {
      heap.sort((a, b) => a[0] - b[0]); const [, ux, uz] = heap.shift(); const k = uz * UW + ux;
      if (done.has(k)) continue; done.add(k);
      if (!unitOk(ux, uz)) continue;
      units.push([ux, uz]); own[k] = si;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = ux + dx, nz = uz + dz; if (!done.has(nz * UW + nx)) heap.push([Math.hypot(nx - cx, nz - cz) + wob(nx, nz), nx, nz]); }
    }
    s.units = units; s.centre = [cx + .5, cz + .5]; s.rand = r0;
    // which side the water is on (for ports): the mean direction to water units round the footprint
    let wx = 0, wz = 0, wn = 0;
    for (const [ux, uz] of units) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (isWater(ux + .5 + dx, uz + .5 + dz)) { wx += dx; wz += dz; wn++; }
    s.shore = wn ? { n: wn, dir: [wx / wn, wz / wn] } : null;
    s.river = units.some(([ux, uz]) => sample(riverF.d, ux + .5, uz + .5) < 2.2);
  });
  // ways whose end lies outside its settlement (its footprint grew elsewhere when the ground was taken) are carried on
  // straight to the nearest edge of that footprint, unless that crosses water
  { const byId = new Map(settlements.map((s) => [s.id, s])); let moved = false;
    for (const r of roads) for (const end of [0, 1]) { const s = byId.get(end ? r.to : r.from); if (!s?.units.length) continue;
      const P = r.pts, p = end ? P[P.length - 1] : P[0]; if (own[Math.floor(p[1]) * UW + Math.floor(p[0])] === s.index) continue;
      let best = null, bd = 8; for (const [ux, uz] of s.units) { const d = Math.hypot(ux + .5 - p[0], uz + .5 - p[1]); if (d < bd) { bd = d; best = [ux + .5, uz + .5]; } }
      if (!best) continue; let wet = false; for (let t = 0; t <= 1; t += .05) if (isWater(p[0] + (best[0] - p[0]) * t, p[1] + (best[1] - p[1]) * t)) wet = true;
      if (wet) continue; const mid = [(p[0] + best[0]) / 2, (p[1] + best[1]) / 2]; if (end) P.push(mid, best); else P.unshift(best, mid); moved = true; }
    if (moved) Object.assign(roadF, distField(roads, 2.5)); }

  // ---- heights
  const baseF = blur(cellField((x, z) => BASE_H[LOOKS[cl(x, z)]] ?? .35), 6);
  const ind = (name, r) => blur(cellField((x, z) => (LOOKS[cl(x, z)] === name ? 1 : 0)), r);
  const hillF = ind('hills', 4), mtnF = ind('mountains', 3), dunesF = ind('desert', 4), craterF = ind('craters', 3), marshF = ind('marsh', 3);
  // how deep each sample lies inside the mountains (cells), for peaks rising toward a range's heart
  const mDepth = new Float32Array(GW * GH);
  { const q = []; for (let k = 0; k < GW * GH; k++) { if (LOOKS[cellLook[k]] !== 'mountains') { mDepth[k] = 0; q.push(k); } else mDepth[k] = 1e9; }
    for (let h = 0; h < q.length; h++) { const k = q[h], x = k % GW, y = (k / GW) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const n = ny * GW + nx; if (mDepth[n] > mDepth[k] + 1) { mDepth[n] = mDepth[k] + 1; q.push(n); } } } }
  const mDepthF = blur(cellField((x, z) => Math.min(4, mDepth[Math.max(0, Math.min(GH - 1, z)) * GW + Math.max(0, Math.min(GW - 1, x))])), 4);
  const height = new Float32Array(NW * NH);
  for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) {
    const k = j * NW + i, x = i / S, z = j / S;
    let h = baseF[k] + (fbm(x * .06, z * .06, seed + 11, 3) - .5) * .9 + (fbm(x * .2, z * .2, seed + 10, 2) - .5) * .18;
    // hills: rolling swells
    if (hillF[k] > .01) h += hillF[k] * (fbm(x * .22, z * .22, seed + 12, 3) * 1.5 + ridged(x * .1, z * .1, seed + 13, 2) * .6 - .2);
    // mountains: ridged peaks rising toward the range's heart, crags on top
    if (mtnF[k] > .01) { const m = Math.pow(mtnF[k], 1.3), d = mDepthF[k];
      const wx = x + (fbm(x * .05, z * .05, seed + 18, 2) - .5) * 9, wz = z + (fbm(x * .05, z * .05, seed + 19, 2) - .5) * 9;
      const r = ridged(wx * .075, wz * .075, seed + 14, 5), peak = Math.pow(r, 1.6);
      h += m * ((1.4 + d * 2.3) * (peak * 1.35 + .1) + fbm(x * .45, z * .45, seed + 15, 2) * .55); }
    // dunes: long ridges across the sand
    if (dunesF[k] > .01) { const r = Math.abs(Math.sin((x * .9 + z * .35 + fbm(x * .1, z * .1, seed + 16, 2) * 8) * .6)); h += dunesF[k] * (1 - r) * .55; }
    // marsh: low and flat
    if (marshF[k] > .01) h = h * (1 - marshF[k] * .6);
    // craters: bowls with a raised rim, one per crater cell, centre jittered
    if (craterF[k] > .01) { const cx = Math.floor(x / C), cz = Math.floor(z / C); let best = 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const gx = cx + dx, gz = cz + dz; if (LOOKS[cl(gx, gz)] !== 'craters') continue;
        const ccx = (gx + .3 + .4 * hash2(gx, gz, seed + 20)) * C, ccz = (gz + .3 + .4 * hash2(gz, gx, seed + 21)) * C, rr = C * (.45 + .25 * hash2(gx, gz, seed + 22)), d = Math.hypot(x - ccx, z - ccz) / rr;
        const p = d < 1 ? -(1 - d * d) * .55 + .3 * d * d : d < 1.5 ? .3 * (1 - (d - 1) / .5) ** 2 : 0; if (Math.abs(p) > Math.abs(best)) best = p; }
      h = Math.max(h + best, .1 + Math.max(0, h) * .2); }
    // coast: a beach shelving into the sea
    const c = coast[k];
    if (c > .36) { const t = Math.min(1, (c - .36) / .3); const beach = Math.min(h, .12 + (1 - t) * .25);
      h = c < .5 ? h + (beach - h) * Math.min(1, (c - .36) / .14) : -.15 - (c - .5) * 4.2 - fbm(x * .2, z * .2, seed + 17, 2) * .6; }
    height[k] = h;
  }
  // settlements: their ground levelled toward its mean (a terrace), fading out a little past the edge
  for (const s of settlements) {
    if (!s.units.length) continue;
    let m = 0; for (const [ux, uz] of s.units) m += height[Math.floor((uz + .5) * S) * NW + Math.floor((ux + .5) * S)]; m /= s.units.length;
    s.ground = Math.max(.15, m);
  }
  { const fl = new Float32Array(NW * NH), tgt = new Float32Array(NW * NH);
    for (const s of settlements) for (const [ux, uz] of s.units) for (let j = uz * S; j < (uz + 1) * S; j++) for (let i = ux * S; i < (ux + 1) * S; i++) { fl[j * NW + i] = 1; tgt[j * NW + i] = s.ground; }
    const flB = blur(fl, 3), tB = blur(tgt, 3);
    for (let k = 0; k < NW * NH; k++) if (flB[k] > .001) { const w = Math.min(1, flB[k] * 1.6), t = tB[k] / Math.max(flB[k], 1e-3); height[k] += (t - height[k]) * w; }
  }
  // rivers: each a water level falling from source to mouth; its bed cut below, banks eased
  rivers.forEach((R) => {
    // the level follows the valley floor (lowest ground across the channel), never rising downstream
    let lvl = 99; R.level = R.pts.map(([x, z], k) => { let h = 99; for (const [ox, oz] of [[0, 0], [.5, 0], [-.5, 0], [0, .5], [0, -.5]]) h = Math.min(h, sample(height, x + ox, z + oz)); lvl = Math.min(lvl, h - .12); return Math.max(.0, lvl); });
    R.level[R.level.length - 1] = 0;
  });
  for (let k = 0; k < NW * NH; k++) {
    const d = riverF.d[k]; if (d > 3.8) continue;
    const R = rivers[riverF.id[k]]; if (!R) continue;
    // the nearest point's level
    const i = k % NW, j = (k / NW) | 0, x = (i + .5) / S, z = (j + .5) / S; let best = 1e9, lv = 0;
    for (let p = 0; p < R.pts.length; p += 1) { const dd = (R.pts[p][0] - x) ** 2 + (R.pts[p][1] - z) ** 2; if (dd < best) { best = dd; lv = R.level[p]; } }
    // one continuous profile: the bed shelves down from the water's edge (at d ~ .12), the banks rise gently into a
    // broad valley, so no step follows the sample grid
    const p = d < 0 ? lv - .06 - Math.min(.3, -d * .9) : lv - .06 + d * .45 + d * d * .12;
    const blend = d < 2.8 ? 1 : 1 - (d - 2.8);
    height[k] = Math.min(height[k], height[k] + (p - height[k]) * blend);
  }
  // caves: each cave site gets a rock face to open in. On a steep slope already facing the viewer (south) the mouth
  // goes there; on gentle ground a rocky knoll is raised, steep on its south side, and the mouth cut into that face.
  const caves = [];
  for (const p of data.places || []) { if (!p.site || !/cave|cavern|grotto|lair|den/i.test(p.name)) continue;
    const freeAt = (x, z) => { for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) { const ux = Math.floor(x) + dx, uz = Math.floor(z) + dz; if (ux >= 0 && uz >= 0 && ux < UW && uz < UH && own[uz * UW + ux] >= 0) return false; } return !isWater(x, z) && !isWater(x, z - 2) && !['farmland', 'paddies'].includes(LOOKS[lookAt(x, z)]) && !['farmland', 'paddies'].includes(LOOKS[lookAt(x, z - 1.5)]) && sample(roadF.d, x, z) > .8 && sample(riverF.d, x, z) > 1; };
    let [cx, cz] = cellPos(p.at.x, p.at.y); let best = null, bv = .35;
    // a site inside a town or on a road: move it out to the nearest clear ground
    if (!freeAt(cx, cz)) { let ok = false; for (let t = 0; t < 2500 && !ok; t++) { const a = t * 2.39996, r = 1 + Math.sqrt(t / 2500) * 16, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (freeAt(x, z)) { cx = x; cz = z; ok = true; } }
      if (!ok) continue; }   // nowhere clear nearby: no cave model (the site still exists for the GM)
    for (let t = 0; t < 160; t++) { const a = t * 2.39996, r = Math.sqrt(t / 160) * 2.4, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      if (!freeAt(x, z)) continue; const gx = (sample(height, x + .25, z) - sample(height, x - .25, z)) / .5, gz = (sample(height, x, z + .25) - sample(height, x, z - .25)) / .5;
      const v = -gz - Math.abs(gx) * .5;   // rising away from the viewer, i.e. a face turned to the camera
      if (v > bv) { bv = v; best = [x, z, Math.atan2(-gx, -gz)]; } }
    if (!best) { // raise a knoll: centre a little north of the site, its face on the site
      const kx = cx, kz = cz - 1.0, H = 1.9;
      for (let j = Math.floor((kz - 2.6) * S); j <= Math.ceil((kz + 2.6) * S); j++) for (let i = Math.floor((kx - 2.6) * S); i <= Math.ceil((kx + 2.6) * S); i++) {
        if (i < 0 || j < 0 || i >= NW || j >= NH) continue; const x = (i + .5) / S, z = (j + .5) / S, dx = (x - kx) / 2.0, dz = (z - kz) / (z > kz ? 1.05 : 2.0);
        const dd = Math.hypot(dx, dz) + (vnoise(x * 1.3, z * 1.3, seed + 41) - .5) * .25; if (dd < 1) { height[j * NW + i] += H * (1 - dd * dd) ** 1.5; look[j * NW + i] = LID[dd < .72 ? 'mountains' : 'hills']; } }
      best = [cx, cz - .05, 0, 1]; }
    caves.push({ x: best[0], z: best[1], ang: best[2], knoll: !!best[3], id: p.id, name: p.name });
  }
  // roads: smoothed a little where they run (no ruts across the ground's noise)
  const hS = blur(height, 2);
  for (let k = 0; k < NW * NH; k++) { const d = roadF.d[k]; if (d < 1.2 && riverF.d[k] > .6) { const w = 1 - Math.max(0, d - .5) / .7; height[k] += (hS[k] - height[k]) * w * .8; } }

  const heightAt = (x, z) => { const gx = x * S - .5, gz = z * S - .5, i0 = Math.max(0, Math.min(NW - 2, Math.floor(gx))), j0 = Math.max(0, Math.min(NH - 2, Math.floor(gz))), fx = Math.max(0, Math.min(1, gx - i0)), fz = Math.max(0, Math.min(1, gz - j0));
    const a = height[j0 * NW + i0], b = height[j0 * NW + i0 + 1], c = height[(j0 + 1) * NW + i0], d = height[(j0 + 1) * NW + i0 + 1]; return (a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz; };
  return { data, seed, GW, GH, UW, UH, NW, NH, look, lookAt, height, heightAt, coast, isWater, roads, rivers, roadF, riverF, settlements, own, cellPos, cl, caves,
    lookName: (x, z) => LOOKS[lookAt(x, z)], roadDist: (x, z) => sample(roadF.d, x, z), riverDist: (x, z) => sample(riverF.d, x, z) };
}
