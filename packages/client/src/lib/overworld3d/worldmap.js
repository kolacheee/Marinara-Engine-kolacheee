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
  // ---- cells (padded: past the edge the Engine's land past the edge (data.beyond), else the border cell repeats)
  const cellLook = new Uint8Array(GW * GH), cellWet = new Uint8Array(GW * GH);
  const B = data.beyond?.pad === PAD ? data.beyond : null;
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
    if (B) { const j = y * GW + x; cellLook[j] = LID[B.look[j]] ?? 0; cellWet[j] = B.wet[j]; continue; }
    const i = at(x - PAD, y - PAD); cellLook[y * GW + x] = LID[data.look[i]] ?? 0; cellWet[y * GW + x] = data.wet[i];
  }
  // the sides (west, east, north, south) where land runs on past the map (terrain.js skirt); the others end in a coast
  const landSides = B?.land || [false, false, false, false], [west, east, north, south] = landSides;
  const cl = (cx, cy) => cellLook[Math.max(0, Math.min(GH - 1, cy)) * GW + Math.max(0, Math.min(GW - 1, cx))];
  const cw = (cx, cy) => cellWet[Math.max(0, Math.min(GH - 1, cy)) * GW + Math.max(0, Math.min(GW - 1, cx))];
  // world position of a map cell's centre
  const cellPos = (x, y) => [(x + PAD + .5) * C, (y + PAD + .5) * C];

  // ---- the warped look map: each sample takes the look of the cell a noise-warped point falls in; squares stay squares
  const look = new Uint8Array(NW * NH);
  const WARP = 1.7, WF = .2;
  const lookRect = (i0, j0, i1, j1) => { for (let j = Math.max(0, j0); j < Math.min(NH, j1); j++) for (let i = Math.max(0, i0); i < Math.min(NW, i1); i++) {
    const px = (i + .5) / S, pz = (j + .5) / S;
    const ox = Math.floor(px / C), oz = Math.floor(pz / C), own = cl(ox, oz);
    let v = own;
    if (!SQUARE.has(LOOKS[own])) {
      const wx = px + (fbm(px * WF, pz * WF, seed + 1, 3) - .5) * 2 * WARP, wz = pz + (fbm(px * WF, pz * WF, seed + 2, 3) - .5) * 2 * WARP;
      const n = cl(Math.floor(wx / C), Math.floor(wz / C));
      if (!SQUARE.has(LOOKS[n])) v = n;
    }
    look[j * NW + i] = v;
  } };
  lookRect(0, 0, NW, NH);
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
    // Finish only the decorative padding as a coast, on the sides where the sea is. Even the widest inlet stays outside the playable cells.
    const edge = Math.min(west ? 1e9 : px, east ? 1e9 : UW - px, north ? 1e9 : pz, south ? 1e9 : UH - pz);
    const shore = 8 + (vnoise(px * .18, pz * .18, seed + 83) - .5) * 4;
    const sea = Math.max(0, Math.min(1, (shore - edge) / 5));
    if (sea > 0 && sea > coast[k]) { coast[k] = sea; if (sea > .5) look[k] = LID.sea; }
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
  // ---- ways the links leave out: an island town (no way out) gets arterials to the map's edge (modern), the wasteland
  // an old highway running past its main town, with a road from the town's south side down to it
  extraWays(data, roads, cellPos, chaikin, seed);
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
    // estuary: the last stretch before open water opens into a funnel (banks splaying apart, wider out into the sea);
    // a course that never reaches water but ends at the map's edge runs on off the map instead of stopping on dry land
    let km = sm.findIndex(([x, z]) => isWater(x, z)), mouth = null;
    if (km < 0) { const a = sm[sm.length - 2], b = sm[sm.length - 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
      if (Math.min(b[0], b[1], UW - b[0], UH - b[1]) < PAD * C + 2) { let [x, z] = b; const wl = wd[wd.length - 1];
        while (x > -2 && z > -2 && x < UW + 2 && z < UH + 2) { x += dx / l * .5; z += dz / l * .5; sm.push([x, z]); wd.push(wl); } } }
    km = sm.findIndex(([x, z]) => isWater(x, z));
    if (km > 2) {
      let j = km, acc = 0; while (j > 0 && acc < 3) { acc += Math.hypot(sm[j][0] - sm[j - 1][0], sm[j][1] - sm[j - 1][1]); j--; }
      let dx = sm[km][0] - sm[j][0], dz = sm[km][1] - sm[j][1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const w0 = wd[km], L = 6 + w0 * 5, FW = 2.3;
      const est = sm.map(() => 0); let s = 0;
      for (let k = km; k >= 0 && s < L; k--) { if (k < km) s += Math.hypot(sm[k + 1][0] - sm[k][0], sm[k + 1][1] - sm[k][1]); est[k] = Math.pow(Math.max(0, 1 - s / L), 1.6); }
      for (let k = km + 1; k < sm.length; k++) est[k] = 1;
      for (let k = 0; k < sm.length; k++) wd[k] *= 1 + (FW - 1) * est[k];
      // past the mouth the channel runs straight on out to sea (no bend back over the shore)
      const last = sm.length - 1; for (let k = km + 1; k <= last; k++) { const t = Math.hypot(sm[k][0] - sm[km][0], sm[k][1] - sm[km][1]); sm[k] = [sm[km][0] + dx * t, sm[km][1] + dz * t]; }
      mouth = { x: sm[km][0], z: sm[km][1], dx, dz, w: w0 * FW, est };
    }
    rivers.push({ pts: sm, w: wd, mouth });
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
  const roadW = (L) => L.hw || 0;
  const roadF = distField(roads, 2.5, roadW);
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
  // walled towns (old worlds) give up the bank where a way crosses the river toward them: a strip of open ground between
  // the water and the wall, so the bridge lands before the gate rather than on the wall
  if (data.family !== 'modern' && data.family !== 'scifi') { const cross = [];
    for (const r of roads) { let inR = false; for (let k = 0; k < r.pts.length - 1; k++) { const [ax, az] = r.pts[k], [bx, bz] = r.pts[k + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / .2));
      for (let i = 0; i < n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n, wet = sample(riverF.d, x, z) < 0; if (wet && !inR) cross.push([x, z]); inR = wet; } } }
    for (const s of settlements) { if (s.rank < 2 || s.units.length < 30 || !cross.length) continue;
      s.units = s.units.filter(([ux, uz]) => { const x = ux + .5, z = uz + .5; if ((x === s.centre[0] && z === s.centre[1]) || sample(riverF.d, x, z) > 1.9 || !cross.some(([cx, cz]) => Math.hypot(cx - x, cz - z) < 3)) return true; own[uz * UW + ux] = -1; return false; }); } }
  // ways whose end lies outside its settlement (its footprint grew elsewhere when the ground was taken) are carried on
  // straight to the nearest edge of that footprint, unless that crosses water
  { const byId = new Map(settlements.map((s) => [s.id, s])); let moved = false;
    for (const r of roads) for (const end of [0, 1]) { const s = byId.get(end ? r.to : r.from); if (!s?.units.length) continue;
      const P = r.pts; let p = end ? P[P.length - 1] : P[0]; if (own[Math.floor(p[1]) * UW + Math.floor(p[0])] === s.index) continue;
      // a place whose cell lies in a river: the way stops at the bank it comes from (no spur into the water and back)
      if (sample(riverF.d, p[0], p[1]) < .3) { while (P.length > 2 && sample(riverF.d, ...(end ? P[P.length - 1] : P[0])) < .3) end ? P.pop() : P.shift(); p = end ? P[P.length - 1] : P[0]; moved = true;
        if (own[Math.floor(p[1]) * UW + Math.floor(p[0])] === s.index) continue; }
      let best = null, bd = 8; for (const [ux, uz] of s.units) { const d = Math.hypot(ux + .5 - p[0], uz + .5 - p[1]); if (d < bd) { bd = d; best = [ux + .5, uz + .5]; } }
      if (!best) continue; let wet = false; for (let t = 0; t <= 1; t += .05) if (isWater(p[0] + (best[0] - p[0]) * t, p[1] + (best[1] - p[1]) * t)) wet = true;
      if (wet) continue; const mid = [(p[0] + best[0]) / 2, (p[1] + best[1]) / 2]; if (end) P.push(mid, best); else P.unshift(best, mid); moved = true; }
    // walled places (towns and up, old worlds): within ~1.5 units of the footprint a way heads straight in, square to the
    // wall, rather than running along it (its gate, and any bridge just outside, then face the way)
    if (data.family !== 'modern' && data.family !== 'scifi') for (const r of roads) for (const end of [0, 1]) { const s = byId.get(end ? r.to : r.from); if (!s || s.rank < 2 || s.units.length < 30) continue;
      const P = end ? r.pts : [...r.pts].reverse(), fd = (x, z) => { let d = 1e9; for (const [ux, uz] of s.units) { const ax = Math.max(0, Math.abs(x - ux - .5) - .5), az = Math.max(0, Math.abs(z - uz - .5) - .5), q = ax * ax + az * az; if (q < d) d = q; } return Math.sqrt(d); };
      let k = 1; while (k < P.length && fd(P[k][0], P[k][1]) > 1.5) k++;
      if (k >= P.length - 1) continue;
      // a river just outside: the straight run starts on its far bank, so the bridge too crosses square on
      { let k2 = 1; while (k2 < k && fd(P[k2][0], P[k2][1]) > 3.4) k2++; for (let i = k2; i < k; i++) if (sample(riverF.d, P[i][0], P[i][1]) < 0) { k = k2; break; } }
      // the point on the way 1.5 units out, and the nearest footprint unit to it
      const q = P[k]; let e = null, ed = 1e9; for (const [ux, uz] of s.units) { const d = Math.hypot(ux + .5 - q[0], uz + .5 - q[1]); if (d < ed) { ed = d; e = [ux + .5, uz + .5]; } }
      let wet = false; for (let t = 0; t <= 1; t += .05) if (isWater(q[0] + (e[0] - q[0]) * t, q[1] + (e[1] - q[1]) * t)) wet = true;
      if (wet) continue;
      const tail = P[P.length - 1], np = [...P.slice(0, k + 1)], L = Math.hypot(e[0] - q[0], e[1] - q[1]), n = Math.max(2, Math.ceil(L / .4));
      for (let i = 1; i <= n; i++) np.push([q[0] + (e[0] - q[0]) * i / n, q[1] + (e[1] - q[1]) * i / n]);
      // on inside to the place's own point (streets take over there)
      if (Math.hypot(tail[0] - e[0], tail[1] - e[1]) > .3) { const m = Math.max(1, Math.ceil(Math.hypot(tail[0] - e[0], tail[1] - e[1]) / .5)); for (let i = 1; i <= m; i++) np.push([e[0] + (tail[0] - e[0]) * i / m, e[1] + (tail[1] - e[1]) * i / m]); }
      r.pts = end ? np : np.reverse(); moved = true; }
    if (moved) Object.assign(roadF, distField(roads, 2.5, roadW)); }
  // the old highway: buried under drifts for stretches, its edges crumbling
  if (roads.some((r) => r.broken)) for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) { const q = j * NW + i, r = roads[roadF.id[q]]; if (!r?.broken || roadF.d[q] > 2) continue;
    const x = (i + .5) / S, z = (j + .5) / S, n = vnoise(x * .11, z * .11, seed + 51);
    // drifts narrow the carriageway to a broken track but never cut it, so the route still reads end to end
    const bury = Math.min(1, Math.max(0, (n - .55) * 3.5)), gap = vnoise(x * .9, z * .9, seed + 53);
    roadF.d[q] += bury * (.34 + Math.max(0, gap - .55) * .9) + (vnoise(x * 1.4, z * 1.4, seed + 52) - .5) * .22; }

  // ---- farmland only round the settlements (a ring scaled by rank) and where a maker painted it; further out it lies as meadow
  // (footprint distance in units on the unit grid, with the nearest settlement's index: a two-pass chamfer)
  const ownD = new Float32Array(UW * UH).fill(1e9), ownN = new Int16Array(UW * UH).fill(-1);
  for (let k = 0; k < UW * UH; k++) if (own[k] >= 0) { ownD[k] = 0; ownN[k] = own[k]; }
  { const D2 = Math.SQRT2, pass = (fw) => { const ys = fw ? [0, UH, 1] : [UH - 1, -1, -1], xs = fw ? [0, UW, 1] : [UW - 1, -1, -1], nb = fw ? [[-1, 0, 1], [0, -1, 1], [-1, -1, D2], [1, -1, D2]] : [[1, 0, 1], [0, 1, 1], [1, 1, D2], [-1, 1, D2]];
      for (let z = ys[0]; z !== ys[1]; z += ys[2]) for (let x = xs[0]; x !== xs[1]; x += xs[2]) { const k = z * UW + x;
        for (const [dx, dz, c] of nb) { const nx = x + dx, nz = z + dz; if (nx < 0 || nz < 0 || nx >= UW || nz >= UH) continue; const n = nz * UW + nx; if (ownD[n] + c < ownD[k]) { ownD[k] = ownD[n] + c; ownN[k] = ownN[n]; } } } };
    pass(true); pass(false); }
  const ownDist = (x, z) => { const ux = Math.floor(x), uz = Math.floor(z); return ux < 0 || uz < 0 || ux >= UW || uz >= UH ? 1e9 : ownD[uz * UW + ux]; };
  { const KEEP = [1.4, 2.2, 3, 3.8, 4.6], QUOTA = [1, 2, 4, 6, 10], FARM = LID.farmland, cand = [], kept = new Map(), byHand = new Set(data.painted); let n = 0;
    for (let cy = 0; cy < GH; cy++) for (let cx = 0; cx < GW; cx++) { const k = cy * GW + cx; if (cellLook[k] !== FARM || byHand.has((cy - PAD) * data.width + cx - PAD)) continue;
      // the cell's nearest point to a footprint (its centre and corners)
      let best = 1e9, si = -1; for (const [ox, oz] of [[2, 2], [.5, .5], [3.5, .5], [.5, 3.5], [3.5, 3.5]]) { const u = Math.floor(cy * C + oz) * UW + Math.floor(cx * C + ox), d = ownD[u] + (ox === 2 ? 0 : 1.2); if (d < best) { best = d; si = ownN[u]; } }
      cand.push([k, cx, cy, best + hash2(cx, cy, seed + 31) * .3, si]); }
    // nearest first, each settlement up to its quota of field cells
    cand.sort((a, b) => a[3] - b[3]);
    for (const [k, cx, cy, d, si] of cand) { const s = settlements[si], q = kept.get(si) || 0;
      if (s && d <= KEEP[Math.min(4, s.rank)] && q < QUOTA[Math.min(4, s.rank)]) { kept.set(si, q + 1); continue; }
      cellLook[k] = LID.grass; n++; lookRect((cx - 1) * C * S, (cy - 1) * C * S, (cx + 2) * C * S, (cy + 2) * C * S); }
    if (n) console.log('farmland trimmed to meadow:', n, 'cells'); }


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
    if (hillF[k] > .01) h += hillF[k] * (fbm(x * .2, z * .2, seed + 12, 3) * 2.5 + ridged(x * .09, z * .09, seed + 13, 2) * 1.1 - .55);   // swells high enough to read from the map's view
    // mountains: ridged peaks rising toward the range's heart, crags on top
    if (mtnF[k] > .01) { const m = Math.pow(mtnF[k], 1.3), d = mDepthF[k];
      const wx = x + (fbm(x * .05, z * .05, seed + 18, 2) - .5) * 9, wz = z + (fbm(x * .05, z * .05, seed + 19, 2) - .5) * 9;
      const r = ridged(wx * .075, wz * .075, seed + 14, 5), peak = Math.pow(r, 1.6);
      if (data.family === 'wuxia') {   // karst: clustered sheer limestone pillars with rounded green crowns over low jungle hills
        let pk = 0; const G2 = 2.9, gx = Math.floor(x / G2), gz = Math.floor(z / G2);
        for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const cx = gx + dx, cz = gz + dz, hs = hash2(cx, cz, seed + 61);
          if (hs < .42) continue;
          const px = (cx + .15 + .7 * hash2(cx, cz, seed + 62)) * G2, pz = (cz + .15 + .7 * hash2(cz, cx, seed + 63)) * G2, r = .8 + .6 * hash2(cx, cz, seed + 64);
          const t = Math.hypot(x - px, z - pz) / r + (vnoise(x * 2.2, z * 2.2, seed + 65) - .5) * .18; if (t >= 1) continue;
          const Hp = (2.6 + 6 * (hs - .42) / .58) * (.45 + .55 * Math.min(1, d / 2.2)) * Math.min(1, m * 1.4);
          pk = Math.max(pk, Hp * Math.pow(1 - Math.pow(t, 6), .22) * (1 - .08 * vnoise(x * 1.5, z * 1.5, seed + 66))); }
        h += m * (.5 + fbm(x * .3, z * .3, seed + 15, 3) * 1.1) + pk; }
      else h += m * ((1.4 + d * 2.3) * (peak * 1.35 + .1) + fbm(x * .45, z * .45, seed + 15, 2) * .55); }
    // dunes: long ridges across the sand
    if (dunesF[k] > .01) { const r = Math.abs(Math.sin((x * .9 + z * .35 + fbm(x * .1, z * .1, seed + 16, 2) * 8) * .6)); h += dunesF[k] * (1 - r) * .55; }
    // marsh: low and flat
    if (marshF[k] > .01) { h = h * (1 - marshF[k] * .6);
      // bog pools: still water in hollows, many small ones toward the marsh's heart, ragged edged
      const pn = fbm(x * .55, z * .55, seed + 71, 3) + (vnoise(x * 2.1, z * 2.1, seed + 72) - .5) * .12;
      if (marshF[k] > .55 && pn > .61 - (marshF[k] - .55) * .1) h = Math.min(h, .05 - (pn - .55) * 1.4); }
    // craters: bowls with a raised rim, one per crater cell, centre jittered
    if (craterF[k] > .01) { const cx = Math.floor(x / C), cz = Math.floor(z / C); let best = 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const gx = cx + dx, gz = cz + dz; if (LOOKS[cl(gx, gz)] !== 'craters' || hash2(gx, gz, seed + 23) < .3) continue;   // not every cell took a hit: no grid of pits
        const hs = hash2(gx, gz, seed + 22), ccx = (gx + .2 + .6 * hash2(gx, gz, seed + 20)) * C, ccz = (gz + .2 + .6 * hash2(gz, gx, seed + 21)) * C, rr = C * (.22 + .55 * hs * hs), d = Math.hypot(x - ccx, z - ccz) / rr;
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
  const estF = new Float32Array(NW * NH);   // how much of an estuary each sample is in (sand flats and bars)
  for (let k = 0; k < NW * NH; k++) {
    const d = riverF.d[k]; if (d > 3.8) continue;
    const R = rivers[riverF.id[k]]; if (!R) continue;
    // the nearest point's level
    const i = k % NW, j = (k / NW) | 0, x = (i + .5) / S, z = (j + .5) / S; let best = 1e9, lv = 0;
    let bi = 0; for (let p = 0; p < R.pts.length; p += 1) { const dd = (R.pts[p][0] - x) ** 2 + (R.pts[p][1] - z) ** 2; if (dd < best) { best = dd; lv = R.level[p]; bi = p; } }
    // one continuous profile: the bed shelves down from the water's edge (at d ~ .12), the banks rise gently into a
    // broad valley, so no step follows the sample grid
    // toward an estuary the banks flatten into low mud and sand flats
    const fl = R.mouth ? R.mouth.est[bi] : 0; { const e = fl * Math.max(0, Math.min(1, 1 - (d - .5) / 1.1)); if (e > estF[k]) estF[k] = e; }
    const p = d < 0 ? lv - .06 - Math.min(.3, -d * .9) * (1 - fl * .4) : lv - .06 + (d * .45 + d * d * .12) * (1 - fl * .75);
    const blend = d < 2.8 ? 1 : 1 - (d - 2.8);
    height[k] = Math.min(height[k], height[k] + (p - height[k]) * blend);
  }
  // estuary bars: silt dropped where the river slows: a spit off each bank at the mouth and a bar out in the sea that
  // splits the channel, low and sandy (just above the water), kept clear of towns and their harbours
  for (const R of rivers) { const M = R.mouth; if (!M) continue;
    const nx = -M.dz, nz = M.dx, r = rng(strSeed('bar' + M.x.toFixed(1) + M.z.toFixed(1)));
    const bars = [[M.w * .55, M.w * .95, .9 + M.w * .45, .32 + M.w * .12], [M.w * .55, -M.w * .95, .9 + M.w * .45, .32 + M.w * .12],
      [M.w * 1.6 + 1.6, (r() - .5) * M.w * .5, .8 + M.w * .4, .3 + M.w * .16]];
    if (r() > .4) bars.push([M.w * 2.4 + 2.4, (r() > .5 ? 1 : -1) * M.w * (.8 + r() * .5), .6 + M.w * .25, .25 + M.w * .1]);
    for (let [a, b, ra, rb] of bars) { ra *= .8; rb *= .7;
      const cx = M.x + M.dx * a + nx * b, cz = M.z + M.dz * a + nz * b;
      let clear = true; for (let dz = -3; dz <= 3 && clear; dz++) for (let dx = -3; dx <= 3; dx++) { const ux = Math.floor(cx) + dx, uz = Math.floor(cz) + dz; if (ux >= 0 && uz >= 0 && ux < UW && uz < UH && own[uz * UW + ux] >= 0) { clear = false; break; } }
      if (!clear) continue;
      const R0 = Math.max(ra, rb) * 1.9 + .6;
      if (Math.min(cx, cz, UW - cx, UH - cz) < R0 + 1) continue;   // keep sandbars clear of the mesh boundary
      for (let j = Math.floor((cz - R0) * S); j <= Math.ceil((cz + R0) * S); j++) for (let i = Math.floor((cx - R0) * S); i <= Math.ceil((cx + R0) * S); i++) {
        if (i < 0 || j < 0 || i >= NW || j >= NH) continue;
        const x = (i + .5) / S - cx, z = (j + .5) / S - cz, u = (x * M.dx + z * M.dz) / ra, v = (x * nx + z * nz) / rb;
        const q = u * u + v * v + (fbm((i / S) * .9, (j / S) * .9, seed + 31, 2) - .5) * .8; if (q > 3.2) continue;
        const k = j * NW + i, t = q < 1 ? .03 + .06 * Math.sqrt(1 - q) : .03 - (q - 1) * .2;   // shelving gently under the water all round
        if (height[k] < t) height[k] = t; if (q < 1.3) estF[k] = 1;
      } } }
  // a river that ends inland (no sea, lake or map edge at its last point) runs into a pool there, not a blunt tip on dry ground
  const pools = [];
  for (const R of rivers) { if (R.mouth) continue; const [ex, ez] = R.pts[R.pts.length - 1], w = R.w ? R.w[R.w.length - 1] || .3 : .3;
    if (ex < 2 || ez < 2 || ex > UW - 2 || ez > UH - 2) continue; let wet = false; for (let t = 0; t < 40 && !wet; t++) { const a = t * 2.39996, r = Math.sqrt(t / 40) * 2.2; if (isWater(ex + Math.cos(a) * r, ez + Math.sin(a) * r)) wet = true; } if (wet) continue;
    const [px, pz] = R.pts[Math.max(0, R.pts.length - 3)], dl = Math.hypot(ex - px, ez - pz) || 1, cx = ex + (ex - px) / dl * .5, cz = ez + (ez - pz) / dl * .5, rad = 1.1 + w * 1.6; pools.push({ x: cx, z: cz, r: rad });
    for (let j = Math.floor((cz - rad * 1.8) * S); j <= Math.ceil((cz + rad * 1.8) * S); j++) for (let i = Math.floor((cx - rad * 1.8) * S); i <= Math.ceil((cx + rad * 1.8) * S); i++) {
      if (i < 0 || j < 0 || i >= NW || j >= NH) continue; const x = (i + .5) / S, z = (j + .5) / S, q = Math.hypot(x - cx, z - cz) / rad + (vnoise(x * 1.7, z * 1.7, seed + 77) - .5) * .35, k = j * NW + i;
      if (q < 1) height[k] = Math.min(height[k], -.12 - .3 * (1 - q * q)); else if (q < 1.8) height[k] = Math.min(height[k], height[k] + ((.04 + (q - 1) * .3) - height[k]) * (1 - (q - 1) / .8)); } }
  // caves: each cave site gets a rock face to open in. On a steep slope already facing the viewer (south) the mouth
  // goes there; on gentle ground a rocky knoll is raised, steep on its south side, and the mouth cut into that face.
  const caves = [];
  for (const p of data.places || []) { if (!p.site || !/cave|cavern|grotto|lair|den/i.test(p.words ?? p.name)) continue;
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
  return { data, seed, landSides, GW, GH, UW, UH, NW, NH, look, lookAt, height, heightAt, coast, isWater, roads, rivers, roadF, riverF, estF, pools, settlements, own, cellPos, cl, caves,
    ownDist, lookName: (x, z) => LOOKS[lookAt(x, z)], roadDist: (x, z) => sample(roadF.d, x, z), riverDist: (x, z) => sample(riverF.d, x, z) };
}

// ---- extra ways (cells of the unpadded map): a cheapest path over land (Dijkstra, 8 ways), costs by look; water
// impassable, settlements other than the way's own kept at a distance; then straightened where the straight line
// stays on good ground, and smoothed
const COST = { mountains: 9, hills: 1.7, marsh: 3, craters: 4, toxic_water: 99, forest: 1.3, conifer_forest: 1.35, autumn_forest: 1.3, jungle: 1.7, dead_forest: 1.25, bamboo: 1.5, ruins: 1.15, snow: 2, desert: 1.3 };
function extraWays(data, roads, cellPos, chaikin, seed) {
  const fam = data.family, W = data.width, H = data.height, N = W * H, towns = data.places.filter((p) => p.rank !== undefined);
  if (!towns.length || (fam !== 'modern' && fam !== 'wasteland')) return;
  const linksOf = (id) => data.links.filter((L) => (L.from === id || L.to === id) && L.path?.length > 1).length;
  const base = new Float32Array(N);
  for (let i = 0; i < N; i++) base[i] = data.wet[i] ? Infinity : COST[data.look[i]] ?? 1;
  const costWith = (keep, near = null) => { const c = base.slice();
    for (const t of towns) { if (keep.includes(t.id)) continue; const r = t.id === near ? 2.1 : 1.6 + t.rank * .35;
      for (let y = Math.floor(t.at.y - r); y <= t.at.y + r; y++) for (let x = Math.floor(t.at.x - r); x <= t.at.x + r; x++) { if (x < 0 || y < 0 || x >= W || y >= H) continue; const d = Math.hypot(x - t.at.x, y - t.at.y); if (d <= r) c[y * W + x] += d < 1 ? 60 : 14; } }
    return c; };
  const dijkstra = (cost, src) => { const dist = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), done = new Uint8Array(N), open = [];
    for (const s of src) { dist[s] = 0; open.push(s); }
    while (open.length) { let bi = 0; for (let k = 1; k < open.length; k++) if (dist[open[k]] < dist[open[bi]]) bi = k; const u = open[bi]; open[bi] = open[open.length - 1]; open.pop(); if (done[u]) continue; done[u] = 1;
      const ux = u % W, uy = (u / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const nx = ux + dx, ny = uy + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const v = ny * W + nx;
        if (done[v] || !isFinite(cost[v])) continue; if (dx && dy && (!isFinite(cost[uy * W + nx]) || !isFinite(cost[ny * W + ux]))) continue;   // no squeezing past water corners
        const nd = dist[u] + (cost[u] + cost[v]) / 2 * (dx && dy ? 1.414 : 1); if (nd < dist[v]) { dist[v] = nd; prev[v] = u; open.push(v); } } }
    return { dist, prev }; };
  const back = (D, c) => { const p = []; for (let u = c; u >= 0; u = D.prev[u]) p.push(u); return p; };   // from c back to the source
  const side = (c) => { const x = c % W, y = (c / W) | 0; return x === 0 ? 'w' : x === W - 1 ? 'e' : y === 0 ? 'n' : y === H - 1 ? 's' : null; };
  const OUT = { w: [-1, 0], e: [1, 0], n: [0, -1], s: [0, 1] };
  const edgeCells = (sd) => { const o = []; for (let i = 0; i < N; i++) if (side(i) === sd) o.push(i); return o; };
  // straighten (keep a point only where the line past it would cross poor ground), cells -> world points, run off the edge
  const toWay = (cells, cost, edge) => {
    const pt = (c) => [c % W, (c / W) | 0], ok = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 4);
      for (let k = 0; k <= n; k++) { const x = Math.round(a[0] + (b[0] - a[0]) * k / n), y = Math.round(a[1] + (b[1] - a[1]) * k / n); if (cost[y * W + x] > 2.2) return false; } return true; };
    const P = cells.map(pt), keep = [P[0]]; let a = 0;
    while (a < P.length - 1) { let b = Math.min(P.length - 1, a + 7); while (b > a + 1 && !ok(P[a], P[b])) b--; keep.push(P[b]); a = b; }
    let pts = keep.map(([x, y]) => cellPos(x, y));
    pts = pts.map(([x, z], k) => k === 0 || k === pts.length - 1 ? [x, z] : [x + (hash2(x, z, seed + 61) - .5) * 1.4, z + (hash2(z, x, seed + 62) - .5) * 1.4]);
    if (edge) { const [ox, oz] = OUT[edge], l = pts[pts.length - 1]; pts.push([l[0] + ox * C * 1.5, l[1] + oz * C * 1.5], [l[0] + ox * C * 4, l[1] + oz * C * 4]); }
    return chaikin(pts, 3); };
  if (fam === 'modern') {
    for (const t of [...towns].sort((a, b) => b.rank - a.rank)) { const want = Math.min(2, t.rank) - linksOf(t.id); if (t.rank < 2 || want <= 0) continue;
      const cost = costWith([t.id]), D = dijkstra(cost, [t.at.y * W + t.at.x]), sides = [];
      for (const sd of 'wens') { let best = -1; for (const c of edgeCells(sd)) if (isFinite(D.dist[c]) && (best < 0 || D.dist[c] < D.dist[best])) best = c;
        const far = sd === 'w' ? t.at.x : sd === 'e' ? W - 1 - t.at.x : sd === 'n' ? t.at.y : H - 1 - t.at.y; if (best >= 0 && far >= 3) sides.push([D.dist[best], sd, best, far]); }
      // the highway takes the longest reach into the map that isn't a great detour; a road the cheapest other way out
      sides.sort((a, b) => a[0] - b[0]); const hi = sides.filter((q) => q[0] < q[3] * 2.6).sort((a, b) => b[3] - a[3])[0];
      if (hi) { sides.splice(sides.indexOf(hi), 1); sides.unshift(hi); }
      sides.slice(0, want).forEach(([, sd, c], k) => roads.push({ pts: toWay(back(D, c).reverse(), cost, sd), way: k ? 'road' : 'highway', hw: k ? .06 : .16, from: t.id, to: 'edge:' + sd, extra: true }));
    }
  } else {
    // the main town; the highway comes in from the side farthest from it and leaves by the nearest side not opposite
    const m = [...towns].sort((a, b) => b.rank - a.rank)[0], far = { w: m.at.x, e: W - 1 - m.at.x, n: m.at.y, s: H - 1 - m.at.y }, opp = { w: 'e', e: 'w', n: 's', s: 'n' };
    const sides = Object.keys(far).sort((a, b) => far[b] - far[a]), a = sides[0], b = sides.slice().reverse().find((sd) => sd !== opp[a] && sd !== a);
    const cost = costWith([], m.id), A = dijkstra(cost, edgeCells(a).filter((c) => isFinite(cost[c]))), B = dijkstra(cost, edgeCells(b).filter((c) => isFinite(cost[c])));
    let wp = -1; for (let i = 0; i < N; i++) { const x = i % W, y = (i / W) | 0, d = Math.hypot(x - m.at.x, y - m.at.y); if (d < 2.6 || d > 3.5) continue; if (wp < 0 || A.dist[i] + B.dist[i] < A.dist[wp] + B.dist[wp]) wp = i; }
    if (wp < 0 || !isFinite(A.dist[wp] + B.dist[wp])) return;
    const cells = [...back(A, wp).reverse(), ...back(B, wp).slice(1)];
    roads.push({ pts: toWay(cells.slice().reverse(), cost, a).reverse().concat([]), way: 'old_highway', hw: .2, broken: true, from: 'hwy:' + a, to: 'hwy:' + b, extra: true });
    // (run off both edges: the path's two ends)
    { const r = roads[roads.length - 1], [ox, oz] = OUT[b], l = r.pts[r.pts.length - 1]; r.pts.push([l[0] + ox * C * 1.5, l[1] + oz * C * 1.5], [l[0] + ox * C * 4, l[1] + oz * C * 4]); }
    // a road from the town's south side to the highway (or the south edge)
    const hw = new Set(cells), cs = costWith([m.id]);
    for (let y = m.at.y - 2; y <= m.at.y + 1; y++) for (let x = m.at.x - 3; x <= m.at.x + 3; x++) if (x >= 0 && y >= 0 && x < W && y < H && !(y === m.at.y && x === m.at.x)) cs[y * W + x] += 30;   // leave southward
    const S0 = dijkstra(cs, [m.at.y * W + m.at.x]); let g = -1;
    for (const c of hw) if (((c / W) | 0) > m.at.y + 1 && isFinite(S0.dist[c]) && (g < 0 || S0.dist[c] < S0.dist[g])) g = c;
    let edge = null; if (g < 0) { for (const c of edgeCells('s')) if (isFinite(S0.dist[c]) && (g < 0 || S0.dist[c] < S0.dist[g])) g = c; edge = 's'; }
    if (g >= 0) { const pts = toWay(back(S0, g).reverse(), cs, edge);
      // join the highway's drawn line (its straightened, jittered course misses the cell centre the path ended on)
      if (!edge) { const H = roads.find((r) => r.broken).pts, l = pts[pts.length - 1]; let bp = null, bd = 1e9;
        for (let k = 0; k < H.length - 1; k++) { const [ax, az] = H[k], [bx, bz] = H[k + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-6; let t = ((l[0] - ax) * dx + (l[1] - az) * dz) / l2; t = Math.max(0, Math.min(1, t));
          const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(px - l[0], pz - l[1]); if (d < bd) { bd = d; bp = [px, pz]; } }
        if (bp && bd > .05) { const n = Math.ceil(bd / .4); for (let i = 1; i <= n; i++) pts.push([l[0] + (bp[0] - l[0]) * i / n, l[1] + (bp[1] - l[1]) * i / n]); } }
      roads.push({ pts, way: 'road', hw: .04, from: m.id, to: edge ? 'edge:s' : 'hwy', extra: true }); }
  }
}
