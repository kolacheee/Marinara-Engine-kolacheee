// @ts-nocheck
// shell3d.js: the outside of any planned building, raised from its interior plan (the same rooms the party walks
// inside), set down in the town facing whichever way the town generator turned it.
//   buildShell(b, pl, X) -> { door, entry } ; b: a gen2 building (x0,y0,w,d,f,m,type,role,...), pl: its interior plan,
//   X: the 3D builder's kit { THREE, cube, quad, tri, geo, V, group, solids, zone, day, snow, addLight, out(x,y) }
const GH = 1.8, UH = 1.42, SH_IN = 2.4;

import { sweptSlope, sweptGable, towerTop } from './extkits.js';
export function buildShell(b, pl, X) {
  const { THREE, cube, quad, tri, geo, V, solids, day, snow } = X;
  const w = b.w, d = b.d, Wi = pl.Wi, Di = pl.Di, sx = w / Wi, sy = d / Di;
  // local (u along the front from the left seen from outside, v back from the front) -> world x, z
  const T = (u, v) => { if (b.m) u = w - u; switch (b.f) { case 's': return [b.x0 + u, b.y0 + d - v]; case 'n': return [b.x0 + w - u, b.y0 + v]; case 'e': return [b.x0 + d - v, b.y0 + w - u]; default: return [b.x0 + v, b.y0 + u]; } };
  const P3 = (u, v, y) => { const [x, z] = T(u, v); return V(x, y, z); };
  const box = (key, u0, v0, y0, u1, v1, y1, skip = '') => { const [xa, za] = T(u0, v0), [xb, zb] = T(u1, v1); cube(key, Math.min(xa, xb), y0, Math.min(za, zb), Math.max(xa, xb), y1, Math.max(za, zb), 64, 64, skip); };
  // a face turned to look away from a reference point (so winding never depends on how the building was turned)
  const face = (key, pts, away) => { const [a, b1, c] = pts, n = new THREE.Vector3().subVectors(b1, a).cross(new THREE.Vector3().subVectors(c, a)), m = pts.reduce((s, p) => s.add(p), new THREE.Vector3()).multiplyScalar(1 / pts.length);
    const q = n.dot(new THREE.Vector3().subVectors(m, away)) < 0 ? [...pts].reverse() : pts; if (q.length === 4) quad(key, q[0], q[1], q[2], q[3], 64, 64); else tri(key, q[0], q[1], q[2], 64, 64); };
  const STONE_ROLE = new Set(['worship', 'stronghold', 'gate', 'mendicant', 'hall', 'tower', 'see', 'abbey', 'chapel', 'bridgechapel']), stoneAt = (f) => pl.stone === true || (Array.isArray(pl.stone) && pl.stone.includes(f)) || STONE_ROLE.has(b.role) && (f === 0 || b.role !== 'mendicant');
  const h0 = GH * (pl.wallH0 ? Math.max(1, pl.wallH0 / SH_IN) : 1), hOf = (t) => t <= 0 ? 0 : h0 + (t - 1) * UH;
  // how many storeys stand over each interior cell (an open court: none)
  const top = new Int8Array(Wi * Di);
  pl.floors.forEach((F, fi) => { for (const q of F.rooms) { if (q.open && fi === 0) continue; for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) if (x >= 0 && y >= 0 && x < Wi && y < Di) top[y * Wi + x] = Math.max(top[y * Wi + x], fi + 1); } });
  for (const q of pl.floors[0].rooms) if (q.open) for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) if (x >= 0 && y >= 0 && x < Wi && y < Di) top[y * Wi + x] = 0;
  // a lofty space with no floor in it (a great church's nave and quire, a clerestory over the aisles' roofs): the plan says how many storeys high it stands
  for (const q of pl.lift || []) for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) if (x >= 0 && y >= 0 && x < Wi && y < Di) top[y * Wi + x] = Math.max(top[y * Wi + x], q.t);
  // fill the wall lines between rooms (the plan leaves them out): a wall cell takes the taller of its neighbours
  for (let pass = 0; pass < 2; pass++) for (let y = 0; y < Di; y++) for (let x = 0; x < Wi; x++) { if (top[y * Wi + x]) continue; let n = 0, mx = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X2 = x + dx, Y2 = y + dy; if (X2 < 0 || Y2 < 0 || X2 >= Wi || Y2 >= Di) continue; const t = top[Y2 * Wi + X2]; if (t) { n++; mx = Math.max(mx, t); } }
    if (n >= 2 && !openAt(x, y)) top[y * Wi + x] = mx; }
  function openAt(x, y) { return pl.floors[0].rooms.some((q) => q.open && x >= q.x0 - 1 && x <= q.x1 + 1 && y >= q.y0 - 1 && y <= q.y1 + 1 && !(x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1) ? false : q.open && x >= q.x0 && x <= q.x1 && y >= q.y0 && y <= q.y1); }
  // rectangles of one height
  // rectangles of one height, the largest first (so a nave or a hall reads as one roof, not as strips)
  const used = new Uint8Array(Wi * Di), rects = [], hgt = new Int16Array(Wi);
  for (;;) { let best = null;
    for (const t of new Set(top)) { if (!t) continue; hgt.fill(0);
      for (let y = 0; y < Di; y++) { for (let x = 0; x < Wi; x++) hgt[x] = top[y * Wi + x] === t && !used[y * Wi + x] ? hgt[x] + 1 : 0;
        const st = []; for (let x = 0; x <= Wi; x++) { const hh = x < Wi ? hgt[x] : 0; let s0 = x;
          while (st.length && st[st.length - 1][1] >= hh) { const [sx0, sh] = st.pop(), area = sh * (x - sx0); if (sh && (!best || area > best.a)) best = { a: area, x0: sx0, x1: x - 1, y0: y - sh + 1, y1: y, t }; s0 = sx0; }
          st.push([s0, hh]); } } }
    if (!best || best.a < 2) break;
    for (let yy = best.y0; yy <= best.y1; yy++) for (let xx = best.x0; xx <= best.x1; xx++) used[yy * Wi + xx] = 1; rects.push(best); }
  const tall = Math.max(...rects.map((q) => q.t));
  // a dissolved house unroofed and quarried (England after 1538): its wall lines stand broken to uneven heights, a tower keeps its
  // lower stage, grass grows where the floors were, rubble lies about; no roof, no glass, no way in
  if (pl.ruin) { const ph = ((b.x0 | 0) * 7.13 + (b.y0 | 0) * 3.71) % 6.28, th = .36, rid = new Int16Array(Wi * Di).fill(-1);
    rects.forEach((q, n) => { for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) rid[y * Wi + x] = n; });
    const on = (x, y) => x >= 0 && y >= 0 && x < Wi && y < Di && top[y * Wi + x] > 0;
    // how much of the wall still stands: a slow swell along the outline (coherent, not a staircase), breaches where it dips low,
    // the gable ends of the long ranges standing nearly full height, a tower's lower stage
    const stand = (u, v, q, endWall) => { const Hh = hOf(q.t), n = .5 + .3 * Math.sin(u * .55 + ph) * Math.cos(v * .43 - ph) + .2 * Math.sin((u + v) * 1.7 + ph * 2);
      if (n < .2 && !endWall) return 0; const f = q.t >= 4 ? .55 + .3 * n : endWall ? .7 + .25 * n : .1 + .62 * n * n; return Math.max(.45, Hh * f); };
    for (const q of rects) { const u0 = q.x0 * sx, u1 = (q.x1 + 1) * sx, v0 = q.y0 * sy, v1 = (q.y1 + 1) * sy; box('turf', u0, v0, .004, u1, v1, .02, 'b');
      const [xa, za] = T(u0, v0), [xb, zb] = T(u1, v1); solids.push([Math.min(xa, xb), Math.min(za, zb), Math.max(xa, xb), Math.max(za, zb)]); }
    for (let y = 0; y < Di; y++) for (let x = 0; x < Wi; x++) { if (!on(x, y)) continue; const q = rects[rid[y * Wi + x]]; if (!q) continue;
      const long = (q.x1 - q.x0) >= (q.y1 - q.y0);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, out = !on(nx, ny);
        const u = (x + .5) * sx, v = (y + .5) * sy;
        if (out) { const endWall = long ? dx !== 0 : dy !== 0, hh = stand(u, v, q, endWall && (q.t >= 3)); if (!hh) continue;
          const ua = dx ? (dx > 0 ? (x + 1) * sx - th : x * sx) : x * sx, ub = dx ? ua + th : (x + 1) * sx, va = dy ? (dy > 0 ? (y + 1) * sy - th : y * sy) : y * sy, vb = dy ? va + th : (y + 1) * sy;
          // a tall stretch keeps its window: an opening between sill and head every few bays
          const along = dx ? y : x, win = hh > 3 && along % 9 >= 3 && along % 9 <= 5;
          if (win) { box('ashlar', ua, va, 0, ub, vb, 1.3, 'b'); if (hh > 3.4) box('ashlar', ua, va, hh - .7, ub, vb, hh, 'b'); }
          else box('ashlar', ua, va, 0, ub, vb, hh, 'b'); }
        else if ((dx > 0 || dy > 0) && rid[ny * Wi + nx] !== rid[y * Wi + x] && rects[rid[ny * Wi + nx]] && rects[rid[ny * Wi + nx]].t !== q.t && (dx ? y : x) % 6 === 1) {   // an arcade between two ranges: its piers' stumps
          const cu = dx ? (x + 1) * sx : u, cv = dy ? (y + 1) * sy : v, r0 = .26; box('ashlar', cu - r0, cv - r0, 0, cu + r0, cv + r0, Math.max(.4, hOf(q.t) * (.12 + .3 * (.5 + .5 * Math.sin(cu * 1.3 + cv + ph)))), 'b'); } } }
    // fallen stone
    let k = 0; const hs = () => { const x = Math.sin(++k * 12.9898 + ph * 78.233) * 43758.5453; return x - Math.floor(x); };
    for (const q of rects) for (let j = Math.round((q.x1 - q.x0) * (q.y1 - q.y0) / 70); j > 0; j--) { const cu = (q.x0 + 1 + hs() * (q.x1 - q.x0 - 1)) * sx, cv = (q.y0 + 1 + hs() * (q.y1 - q.y0 - 1)) * sy, r0 = .12 + hs() * .2; box('stone', cu - r0, cv - r0 * .8, 0, cu + r0, cv + r0 * .8, r0 * .8, 'b'); }
    return { entries: [], h0, top: tall }; }
  // which sides of a rectangle's ground storey stand open (a room with openSides: 1 = all round, or a string of sides 'f','b','l','r')
  const openOf = (q) => { const rs = pl.floors[0].rooms.filter((r) => r.openSides && r.x0 <= q.x1 && r.x1 >= q.x0 && r.y0 <= q.y1 && r.y1 >= q.y0); if (!rs.length) return null; const v = rs[0].openSides; return typeof v === 'string' ? v : true; };
  const openSide = (c) => { const v = pl.floors[0].rooms.find((r) => r.openSides)?.openSides; return v ? (typeof v === 'string' ? v.includes(c) : true) : false; };
  const rk = snow ? 'roof_snow' : X.kitName === 'modern' && b.role === 'store' ? ['lead', 'roof_terra', 'lead'][((b.x0 | 0) + (b.y0 | 0)) % 3] : b.role === 'worship' || b.role === 'see' || b.role === 'abbey' || b.role === 'chapel' || b.role === 'bridgechapel' || b.role === 'mint' || b.role === 'stronghold' || b.role === 'mendicant' || b.role === 'care' || b.role === 'seat' || b.role === 'hall' ? (b.role === 'worship' ? ['roof_slate', 'roof_slate', 'roof_terra', 'roof_slate', 'roof_brown'][(((b.x0 | 0) * 3 + (b.y0 | 0) * 7 + (X.sd | 0) * 2) % 5 + 5) % 5] : 'roof_slate') :   /* a parish church roofed in slate, clay tile or old brown tile (1920s rewrite panels 1-4, modern panel 2 2027-01-01: one church model everywhere) */ b.type === 'barn' || b.role === 'mill' ? 'roof_thatch' : b.role === 'noxious' || b.role === 'dye' || b.role === 'shaft' || b.role === 'smelt' || b.role === 'crane' ? 'roof_brown' : b.role === 'marketmark' ? ['roof_terra', 'roof_slate', 'roof_brown'][(((b.x0 | 0) * 7 + (b.y0 | 0) * 13) % 3 + 3) % 3] : 'roof_terra';   // each market house its own roof (1920s rewrite panels 2-3 2027-01-01: the same red roof in every town)
  const ridgeK = snow ? 'roof_snow' : rk.replace('roof_', 'ridge_');
  const bands = [], roofs = [], opens = [];   // timber-framed wall bands, roof tops (for chimneys), openings (windows, doors) the studs keep clear of
  let towered = false;
  // a parish church's massing (fantasy and 1920s panels r15-r20 2026-12-31: one square box roof with the chancel and porch stuck on at
  // the same height read as a stair-stepped block): a tall nave over the middle bays, aisles under lean-to roofs (a clerestory between),
  // or three parallel ridges (a hall church), or one aisle only; a lower, narrower chancel; a low porch whose ridge runs across the nave
  const M = pl.mass, CM = M && /worship/.test(b.role || '') && !X.paper && (!X.flat || X.era === 'twenties' || X.kitName === 'modern') && (!X.kitName || X.era === 'twenties' || X.kitName === 'modern'), caps = [];   /* most modern towns kept their old parish church (modern rewrite panel 1 2027-01-01: every church the same flat box) */
  if (CM) { const wb = (x0, y0, x1, y1) => { const [xa, za] = T(x0 * sx, y0 * sy), [xb, zb] = T((x1 + 1) * sx, (y1 + 1) * sy); return [Math.min(xa, xb), Math.min(za, zb), Math.max(xa, xb), Math.max(za, zb)]; };
    const uX = Math.abs(T(1, 0)[0] - T(0, 0)[0]) > .5, gk = ['ashlar', 'ashlar', 'ashlar_dark', 'brick'][(((b.x0 | 0) * 11 + (b.y0 | 0) * 5 + (X.sd | 0)) % 4 + 4) % 4], ov = .2, hs = (((b.id ?? 0) * 13 + (b.x0 | 0) * 7 + (b.y0 | 0) * 3 + (X.sd | 0) * 3) % 10 + 10) % 10;
    const style = !M.ail ? 'single' : pl.lift ? 'basilica' : hs < 4 ? 'basilica' : hs < 7 ? 'hall' : 'aisle1';
    const walls = (B, y1) => { cube(gk, B[0], 0, B[1], B[2], y1, B[3], 64, 64, 'b'); solids.push(B.slice()); caps.push({ B, top: y1 }); };
    const gable = (B, eave, rise, alongX, key = rk) => { const [X0, Z0, X1, Z1] = B, ey = eave - .1;
      if (alongX) { const mz = (Z0 + Z1) / 2; face(key, [V(X0 - ov, ey, Z1 + ov), V(X1 + ov, ey, Z1 + ov), V(X1 + ov, eave + rise, mz), V(X0 - ov, eave + rise, mz)], V((X0 + X1) / 2, eave, mz - 5)); face(key, [V(X1 + ov, ey, Z0 - ov), V(X0 - ov, ey, Z0 - ov), V(X0 - ov, eave + rise, mz), V(X1 + ov, eave + rise, mz)], V((X0 + X1) / 2, eave, mz + 5));
        face(gk, [V(X0, eave, Z0), V(X0, eave, Z1), V(X0, eave + rise, mz)], V(X0 + 1, eave, mz)); face(gk, [V(X1, eave, Z1), V(X1, eave, Z0), V(X1, eave + rise, mz)], V(X1 - 1, eave, mz)); cube(ridgeK, X0 - ov, eave + rise - .06, mz - .09, X1 + ov, eave + rise + .07, mz + .09, 32, 32, ''); }
      else { const mx = (X0 + X1) / 2; face(key, [V(X1 + ov, ey, Z0 - ov), V(X1 + ov, ey, Z1 + ov), V(mx, eave + rise, Z1 + ov), V(mx, eave + rise, Z0 - ov)], V(mx - 5, eave, (Z0 + Z1) / 2)); face(key, [V(X0 - ov, ey, Z1 + ov), V(X0 - ov, ey, Z0 - ov), V(mx, eave + rise, Z0 - ov), V(mx, eave + rise, Z1 + ov)], V(mx + 5, eave, (Z0 + Z1) / 2));
        face(gk, [V(X0, eave, Z0), V(X1, eave, Z0), V(mx, eave + rise, Z0)], V(mx, eave, Z0 + 1)); face(gk, [V(X1, eave, Z1), V(X0, eave, Z1), V(mx, eave + rise, Z1)], V(mx, eave, Z1 - 1)); cube(ridgeK, mx - .09, eave + rise - .06, Z0 - ov, mx + .09, eave + rise + .07, Z1 + ov, 32, 32, ''); } };
    // a lean-to against a higher wall: the slope rises from the outer eave to the wall on the side toward (tx, tz)
    const leanTo = (B, yLo, yHi, tx, tz, key = rk) => { const [X0, Z0, X1, Z1] = B, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, alongZ = Math.abs(tx - cx) * (Z1 - Z0) > Math.abs(tz - cz) * (X1 - X0), below = V(cx, yLo - 4, cz);
      if (alongZ) { const hi = tx > cx ? X1 : X0, lo = hi === X1 ? X0 : X1, lo2 = hi === X1 ? X0 - ov : X1 + ov; face(key, [V(lo2, yLo - .1, Z0 - ov), V(lo2, yLo - .1, Z1 + ov), V(hi, yHi, Z1 + ov), V(hi, yHi, Z0 - ov)], below);
        for (const z of [Z0, Z1]) face(gk, [V(lo, yLo, z), V(hi, yLo, z), V(hi, yHi, z)], V(cx, yLo, cz)); }
      else { const hi = tz > cz ? Z1 : Z0, lo = hi === Z1 ? Z0 : Z1, lo2 = hi === Z1 ? Z0 - ov : Z1 + ov; face(key, [V(X0 - ov, yLo - .1, lo2), V(X1 + ov, yLo - .1, lo2), V(X1 + ov, yHi, hi), V(X0 - ov, yHi, hi)], below);
        for (const x of [X0, X1]) face(gk, [V(x, yLo, lo), V(x, yLo, hi), V(x, yHi, hi)], V(cx, yLo, cz)); } };
    const Hg = hOf(1), lift = pl.lift ? UH : 0, sA = M.sA, nA = M.nA, Ha = Math.max(2.5, Hg * .74), Hn = (style === 'basilica' ? Hg + 1.3 : style === 'aisle1' ? Hg + .7 : Hg) + lift;
    const nave = style === 'single' ? wb(M.X0, sA[0], M.xC - 1, nA[1]) : style === 'aisle1' ? wb(M.X0, M.arcS, M.xC - 1, nA[1]) : wb(M.X0, M.arcS, M.xC - 1, M.arcN), nc = [(nave[0] + nave[2]) / 2, (nave[1] + nave[3]) / 2];
    const aisles = style === 'single' ? [] : style === 'aisle1' ? [wb(M.X0, sA[0], M.xC - 1, M.arcS - 1)] : [wb(M.X0, sA[0], M.xC - 1, M.arcS - 1), wb(M.X0, M.arcN + 1, M.xC - 1, nA[1])];
    const halfN = (uX ? nave[3] - nave[1] : nave[2] - nave[0]) / 2;
    walls(nave, Hn); gable(nave, Hn, Math.min(2.8, halfN * 1.05), uX);
    for (const A of aisles) { if (style === 'hall') { walls(A, Hn); gable(A, Hn, Math.min(1.9, (uX ? A[3] - A[1] : A[2] - A[0]) / 2 * 1.05), uX); }
      else { walls(A, Ha); leanTo(A, Ha, Hn - (style === 'basilica' ? .95 : .55), nc[0], nc[1], rk);   /* a clerestory church's aisles under low lead roofs, the clerestory windows above them */ }
      // buttresses on the bay lines of the aisle's outer wall
      const out = uX ? (Math.abs(A[1] - nc[1]) > Math.abs(A[3] - nc[1]) ? [A[1], -1] : [A[3], 1]) : (Math.abs(A[0] - nc[0]) > Math.abs(A[2] - nc[0]) ? [A[0], -1] : [A[2], 1]);
      for (let x = M.X0 + 2; x < M.xC - 1; x += 3) { const [px, pz] = T((x + .5) * sx, 0), t = .16, hb = (style === 'hall' ? Hn : Ha) - .35;
        if (uX) cube(gk, px - t, 0, Math.min(out[0], out[0] + out[1] * .35), px + t, hb, Math.max(out[0], out[0] + out[1] * .35), 32, 32, 'b'); else cube(gk, Math.min(out[0], out[0] + out[1] * .35), 0, pz - t, Math.max(out[0], out[0] + out[1] * .35), hb, pz + t, 32, 32, 'b'); } }
    // the clerestory: small windows in the nave wall above the aisle roofs
    if (style === 'basilica') for (const [z, n] of uX ? [[nave[1], -1], [nave[3], 1]] : [[nave[0], -1], [nave[2], 1]]) for (let x = M.X0 + 1; x < M.xC - 1; x += 3) { const [px, pz] = T((x + 1) * sx, 0), o = .02, y0 = Hn - .78, y1 = Hn - .3, hw = .2;
      if (uX) cube('stained', px - hw, y0, Math.min(z + n * o, z + n * (o + .015)), px + hw, y1, Math.max(z + n * o, z + n * (o + .015)), 16, 16, ''); else cube('stained', Math.min(z + n * o, z + n * (o + .015)), y0, pz - hw, Math.max(z + n * o, z + n * (o + .015)), y1, pz + hw, 16, 16, ''); }
    // the chancel: lower and narrower than the nave, its ridge below the nave's
    const chan = wb(M.xC, M.mid[0], Wi - 1, M.mid[1]), Hc = Math.min(Hn - .5, Hg) , halfC = (uX ? chan[3] - chan[1] : chan[2] - chan[0]) / 2;
    walls(chan, Hc); gable(chan, Hc, Math.min(2.2, halfC * 1.0, Hn + Math.min(2.8, halfN * 1.05) - Hc - .5), uX);
    // a small church ends east in a square chancel or a rounded apse (modern panels r6-r9 2027-01-01: one pitched church body in every village)
    const apse = !M.ail && X.kitName && ((((X.sd | 0) + (b.x0 | 0) + (b.y0 | 0) * 3) % 2) + 2) % 2 === 1;
    if (apse) { const [ex, ez] = T(Wi * sx, ((M.mid[0] + M.mid[1] + 1) / 2) * sy), cx0 = (chan[0] + chan[2]) / 2, cz0 = (chan[1] + chan[3]) / 2, dx = ex - cx0, dz = ez - cz0, a0 = Math.atan2(dx, dz) - Math.PI / 2, ra = halfC * .95;
      geo(gk, new THREE.CylinderGeometry(ra, ra, Hc, 8, 1, false, a0, Math.PI), new THREE.Matrix4().makeTranslation(ex, Hc / 2, ez));
      geo(rk, new THREE.ConeGeometry(ra + .15, Math.min(1.6, ra * 1.1), 8, 1, false, a0, Math.PI), new THREE.Matrix4().makeTranslation(ex, Hc + Math.min(1.6, ra * 1.1) / 2 - .05, ez));
      solids.push([ex - ra, ez - ra, ex + ra, ez + ra]); }
    else     for (const [x, y] of [[Wi - 1, M.mid[0]], [Wi - 1, M.mid[1]]]) { const [px, pz] = T((x + 1) * sx, (y + .5) * sy); cube(gk, px - .2, 0, pz - .2, px + .2, Hc - .5, pz + .2, 32, 32, 'b'); }   // angle buttresses at the east end
    // some churches grew a north chapel off the nave by the chancel arch, its ridge across the nave's (modern panel 2, 1920s panels 1-4 2027-01-01: one church body everywhere)
    if (!M.ail && (((b.x0 | 0) * 13 + (b.y0 | 0) * 3 + (X.sd | 0) * 5) % 3 + 3) % 3 === 0) { const tr = wb(M.xC - 7, Di, M.xC - 2, Di + 3), Ht = Math.max(1.6, Hc - .4), halfT = (uX ? tr[2] - tr[0] : tr[3] - tr[1]) / 2; walls(tr, Ht); gable(tr, Ht, Math.min(1.8, halfT * 1.0), !uX); }
    // the porch: low, its gable facing out
    const por = wb(M.px0, 0, M.px1, sA[0] - 1), Hp = Math.min(2.3, Ha - .1), halfP = (uX ? por[2] - por[0] : por[3] - por[1]) / 2;
    walls(por, Hp); gable(por, Hp, Math.min(1.6, halfP * 1.1), !uX); }
  for (const q of rects) {
    const u0 = q.x0 * sx, u1 = (q.x1 + 1) * sx, v0 = q.y0 * sy, v1 = (q.y1 + 1) * sy, Hh = hOf(q.t);
    if (CM && q.t < 3) continue;
    if (u1 - u0 < .2 || v1 - v0 < .2) continue;
    // walls: the ground storey in stone or plaster, upper storeys in plaster over timber where the plan is timber-framed
    // a market house of the last century is built in brick on brick piers, on cast-iron columns, or in stone (1920s panels r5-r6 2027-01-01: the same cream market house on green posts in every town)
    const mhv = b.role === 'marketmark' && X.kitName ? ((((X.sd | 0) + (b.x0 | 0)) % 3) + 3) % 3 : -1,   /* by the town's seed too: three towns in a row drew the same cream stone hall (1920s panel r7) */ PK = mhv === 0 ? 'brick' : mhv === 1 ? 'iron' : mhv === 2 ? 'ashlar' : 'beam', PW = mhv === 0 ? .17 : mhv === 1 ? .055 : mhv === 2 ? .14 : .09;
    // a modern town's hall shows its kind from the street too (modern panel r7: the same cream front behind every square): the old hall in brick, the
    // planted-roof hall in dark stone, the flat block as it was
    const mSeatW = X.kitName === 'modern' && b.role === 'seat' && !snow ? (((X.sd | 0) % 3) + 3) % 3 : -1;
    // and it has a civic door: a canopy over the street door with a flagpole either side (modern panels r6-r9 2027-01-01: the hall did not read as civic from the street)
    if (mSeatW >= 0 && !pl._mwD) { pl._mwD = 1; const dr = (pl.floors[0].doors || []).find((q) => q.street), [o, a1, b1] = dr ? String(dr.e).split(',').map((v, i) => i ? +v : v) : [];
      if (dr && (o === 'h' || o === 'v')) { const [px, pz] = o === 'h' ? T((a1 + .5) * sx, b1 * sy) : T(a1 * sx, (b1 + .5) * sy), [qx, qz] = o === 'h' ? T((a1 + .5) * sx, (b1 === 0 ? -1 : b1 + 1) * sy) : T((a1 === 0 ? -1 : a1 + 1) * sx, (b1 + .5) * sy);
        const L = Math.hypot(qx - px, qz - pz) || 1, nx = (qx - px) / L, nz = (qz - pz) / L, tx = -nz, tz = nx, hw = 1.1, dp = .9, cy = 2.3;
        const ca = [px + tx * hw, pz + tz * hw], cb = [px - tx * hw + nx * dp, pz - tz * hw + nz * dp];
        cube(mSeatW === 2 ? (day ? 'glass' : 'glass_lit') : 'iron', Math.min(ca[0], cb[0]), cy, Math.min(ca[1], cb[1]), Math.max(ca[0], cb[0]), cy + .12, Math.max(ca[1], cb[1]), 16, 16, '');
        for (const sgn of [1, -1]) { const fx = px + tx * (hw + .35) * sgn + nx * .12, fz = pz + tz * (hw + .35) * sgn + nz * .12;   /* on the building line, clear of the stalls (modern panel r10) */
          cube('iron', fx - .04, 0, fz - .04, fx + .04, 4.2, fz + .04, 8, 8, ''); cube(sgn > 0 ? 'fl_r' : 'fl_y', fx + tx * .05, 3.4, fz + tz * .05, fx + tx * .05 + nx * .02 + tx * .6, 4.05, fz + tz * .05 + nz * .02 + tz * .6, 8, 8, ''); } } }
    const gk = mhv >= 0 ? ['brick', 'plaster_cream', 'ashlar'][mhv] : mSeatW === 1 ? 'brick' : mSeatW === 2 ? 'ashlar_dark' : stoneAt(0) ? 'ashlar' : 'plaster_cream', uk = mhv >= 0 ? ['brick', 'plaster_white', 'ashlar'][mhv] : mSeatW === 1 ? 'brick' : mSeatW === 2 ? 'ashlar_dark' : stoneAt(1) ? 'ashlar' : 'plaster_white';
    const os = openOf(q), sideOpen = (c) => os === true || (typeof os === 'string' && os.includes(c));
    if (os) {   // open on posts (a shambles, a market house): posts round the edge, a thin wall only on the closed sides, a boarded ceiling under the roof
      const gy = Math.min(Hh, h0), L = [['f', u0, v0, u1, v0], ['b', u0, v1, u1, v1], ['l', u0, v0, u0, v1], ['r', u1, v0, u1, v1]];
      for (const [c, ua, va, ub, vb] of L) { const len = Math.hypot(ub - ua, vb - va), n = Math.max(1, Math.round(len / 1.3));
        if (sideOpen(c)) { for (let k = 0; k <= n; k++) { const uu = ua + (ub - ua) * k / n, vv = va + (vb - va) * k / n, [px, pz] = T(uu, vv); cube(PK, px - PW, 0, pz - PW, px + PW, gy, pz + PW, 32, 32, ''); }
          const [xa2, za2] = T(ua, va), [xb2, zb2] = T(ub, vb); cube(mhv === 1 ? 'iron' : mhv >= 0 ? gk : 'beam', Math.min(xa2, xb2) - .08, gy - .26, Math.min(za2, zb2) - .08, Math.max(xa2, xb2) + .08, gy, Math.max(za2, zb2) + .08, 32, 32, ''); }
        else { const t = .12, du = c === 'l' ? t : c === 'r' ? -t : 0, dv = c === 'f' ? t : c === 'b' ? -t : 0; box(gk, Math.min(ua, ua + du), Math.min(va, va + dv), 0, Math.max(ub, ub + du), Math.max(vb, vb + dv), gy, 'b'); } }
      box('beam', u0, v0, gy - .04, u1, v1, gy, '');
      for (const it of pl.floors[0].props || []) { const cu = (it.x + (it.w || 1) / 2) / Wi * w, cv = (it.y + (it.h || 1) / 2) / Di * d; if (cu < u0 || cu > u1 || cv < v0 || cv > v1) continue;
        const hu = (it.w || 1) * sx / 2 - .08, hv = (it.h || 1) * sy / 2 - .08, ht = /counter|tron|desk|table/.test(it.type) ? .8 : /rack/.test(it.type) ? 1.5 : /post/.test(it.type) ? gy : .5;
        box(/rack|post/.test(it.type) ? 'beam' : 'wood', cu - hu, cv - hv, 0, cu + hu, cv + hv, ht, 'b'); }
      if (Hh > h0) box(uk, u0, v0, h0, u1, v1, Hh, 'b');
    } else { box(gk, u0, v0, 0, u1, v1, Math.min(Hh, h0), 'b'); if (Hh > h0) box(uk, u0, v0, h0, u1, v1, Hh, 'b'); }
    if (!stoneAt(0) && pl.posts !== false && !X.plainWalls) for (const [uu, vv] of [[u0, v0], [u1, v0], [u0, v1], [u1, v1]]) { const [px, pz] = T(uu, vv); cube('beam', px - .06, 0, pz - .06, px + .06, Hh, pz + .06, 32, 32, ''); }
    if (Hh > h0 && !stoneAt(1) && !X.plainWalls) { const [xa, za] = T(u0, v0), [xb, zb] = T(u1, v1); cube('beam', Math.min(xa, xb) - .04, h0 - .06, Math.min(za, zb) - .04, Math.max(xa, xb) + .04, h0 + .06, Math.max(za, zb) + .04, 32, 32, ''); }
    solids.push((() => { const [xa, za] = T(u0, v0), [xb, zb] = T(u1, v1); return [Math.min(xa, xb), Math.min(za, zb), Math.max(xa, xb), Math.max(za, zb)]; })());
    // the roof: a tower gets a spire (a church) or battlements (a stronghold) or a pyramid; a range gets a gable along its length
    const [xa, za] = T(u0, v0), [xb, zb] = T(u1, v1), X0 = Math.min(xa, xb), X1 = Math.max(xa, xb), Z0 = Math.min(za, zb), Z1 = Math.max(za, zb), lx = X1 - X0, lz = Z1 - Z0;
    if (!stoneAt(0) && !os) bands.push({ X0, X1, Z0, Z1, ya: 0, yb: Math.min(Hh, h0), rail: .55 }); if (Hh > h0 && !stoneAt(1)) bands.push({ X0, X1, Z0, Z1, ya: h0, yb: Hh, rail: h0 + .38 });
    const tower = q.t >= 3 && (q.t === tall || q.t >= 4 && /worship|see|abbey/.test(b.role)) && (Math.max(lx, lz) <= 4.2 && rects.length > 1 || b.role === 'stronghold' || b.role === 'gate' || b.role === 'tower' || (b.role === 'worship' && Math.max(lx, lz) <= 10 && rects.length > 1));   // a parish church's west tower, broad as it is (town panel 2026-12-31: towns had no church towers)
    // most English parish towers of the time end in battlements and pinnacles, some in a spire
    const crenel = tower && b.role === 'worship' && !X.kitName && ((b.id ?? 0) * 7 + (b.x0 ?? 0)) % 5 < 3;   // a keep, a gatehouse or a tower house is a tower whatever its size
    if (tower && (b.role === 'stronghold' || b.role === 'gate' || b.role === 'tower') && X.kitName === 'eastern' && towerTop('tenshu', { THREE, geo, cube, poly: face }, Hh, (X0 + X1) / 2, (Z0 + Z1) / 2, lx / 2 + .1, lz / 2 + .1, snow)) { towered = true; continue; }   // an eastern keep is no crenellated tower
    if (tower && (b.role === 'stronghold' || b.role === 'gate' || b.role === 'tower' || crenel)) { if (crenel) for (const [px, pz] of [[X0, Z0], [X1 - .24, Z0], [X0, Z1 - .24], [X1 - .24, Z1 - .24]]) cube('ashlar', px, Hh, pz, px + .24, Hh + .95, pz + .24, 64, 64, 'b'); /* the pinnacles at the corners */ if (crenel) towered = true; if (crenel) cube(snow ? 'roof_snow' : 'stone', X0 + .2, Hh - .05, Z0 + .2, X1 - .2, Hh + .02, Z1 - .2, 64, 64, '');   // the lead flat behind the parapet
      if (X.flat) { cube('stone', X0 - .02, Hh, Z0 - .02, X1 + .02, Hh + .3, Z0 + .12, 32, 32, ''); cube('stone', X0 - .02, Hh, Z1 - .12, X1 + .02, Hh + .3, Z1 + .02, 32, 32, ''); cube('stone', X0 - .02, Hh, Z0, X0 + .12, Hh + .3, Z1, 32, 32, ''); cube('stone', X1 - .12, Hh, Z0, X1 + .02, Hh + .3, Z1, 32, 32, ''); continue; }
      for (let a = X0; a < X1 - .1; a += .5) for (const z of [Z0, Z1 - .2]) cube('ashlar', a, Hh, z, Math.min(X1, a + .28), Hh + .4, z + .2, 64, 64, 'b'); for (let a = Z0; a < Z1 - .1; a += .5) for (const x of [X0, X1 - .2]) cube('ashlar', x, Hh, a, x + .2, Hh + .4, Math.min(Z1, a + .28), 64, 64, 'b'); continue; }
    if (tower && /worship|see|abbey/.test(b.role) && X.kitName && towerTop(X.kitName, { THREE, geo, cube, poly: face }, Hh, (X0 + X1) / 2, (Z0 + Z1) / 2, lx / 2 + .1, lz / 2 + .1, snow)) continue;   // a setting's own crown
    if (tower) towered = true;
    if (tower && (b.role === 'worship' || b.role === 'see' || b.role === 'abbey') && Math.min(lx, lz) > 2.3) {   // a broad tower base seen from above read as a transept (1920s panel r9 2026-12-31): it ends in a lead flat and a narrower belfry stage rises from it, so the tower shows by its height and its long shadow
      const mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2, hs = Math.min(1.1, Math.min(lx, lz) * .36), Hb = Hh + 3.2;
      cube(snow ? 'roof_snow' : 'roof_flat', X0, Hh - .02, Z0, X1, Hh + .04, Z1, 64, 64, ''); cube('ashlar', X0 - .04, Hh, Z0 - .04, X1 + .04, Hh + .3, Z1 + .04, 32, 32, '');
      const tv2 = X.kitName ? ([...String(b.id ?? '')].reduce((a2, ch) => a2 * 31 + ch.charCodeAt(0), 7) + (b.x0 | 0) * 3 + (b.y0 | 0) + (X.sd | 0)) % 3 : 0, tm2 = tv2 === 1 ? 'brick' : 'ashlar';   /* three tower kinds (1920s and modern panels r24-r26 2026-12-31: the same cream tower and green spire on every church) */
      cube(tm2, mx - hs, Hh, mz - hs, mx + hs, Hb, mz + hs, 64, 64, 'b');
      for (const [ax, az, nx, nz] of [[mx, mz + hs, 0, 1], [mx, mz - hs, 0, -1], [mx - hs, mz, -1, 0], [mx + hs, mz, 1, 0]]) { const o = .015; if (nz) cube('dark', ax - .22, Hb - 1.1, Math.min(az, az + nz * o), ax + .22, Hb - .35, Math.max(az, az + nz * o), 16, 16, ''); else cube('dark', Math.min(ax, ax + nx * o), Hb - 1.1, az - .22, Math.max(ax, ax + nx * o), Hb - .35, az + .22, 16, 16, ''); }
      if (X.kitName) cube('plaster_white', mx - .22, Hb - 1.75, mz + hs + .005, mx + .22, Hb - 1.3, mz + hs + .02, 16, 16, '');   // a clock face
      if (tv2 === 1) { const e = .06, m = .2; cube(tm2, mx - hs - e, Hb - .12, mz - hs - e, mx + hs + e, Hb, mz + hs + e, 32, 32, '');
        for (const [px, pz] of [[mx - hs - e, mz - hs - e], [mx + hs + e - m, mz - hs - e], [mx - hs - e, mz + hs + e - m], [mx + hs + e - m, mz + hs + e - m]]) cube('ashlar', px, Hb, pz, px + m, Hb + .8, pz + m, 16, 16, '');
        for (const k of [-.5, .5]) { const f = k * hs; cube(tm2, mx + f - .08, Hb, mz - hs - e, mx + f + .08, Hb + .3, mz - hs - e + .12, 8, 8, ''); cube(tm2, mx + f - .08, Hb, mz + hs + e - .12, mx + f + .08, Hb + .3, mz + hs + e, 8, 8, ''); cube(tm2, mx - hs - e, Hb, mz + f - .08, mx - hs - e + .12, Hb + .3, mz + f + .08, 8, 8, ''); cube(tm2, mx + hs + e - .12, Hb, mz + f - .08, mx + hs + e, Hb + .3, mz + f + .08, 8, 8, ''); }
        geo('gold', new THREE.BoxGeometry(.04, .7, .04), new THREE.Matrix4().makeTranslation(mx, Hb + .35, mz)); towered = true; continue; }
      const sh = hs * (tv2 === 2 ? 5.8 : 4.6), apex = V(mx, Hb + sh, mz), c = [V(mx - hs - .06, Hb, mz - hs - .06), V(mx + hs + .06, Hb, mz - hs - .06), V(mx + hs + .06, Hb, mz + hs + .06), V(mx - hs - .06, Hb, mz + hs + .06)];
      for (let i = 0; i < 4; i++) face(X.kitName && !snow && tv2 !== 2 ? 'copper' : rk, [c[i], c[(i + 1) % 4], apex], V(mx, Hb, mz));
      geo('gold', new THREE.BoxGeometry(.05, .5, .05), new THREE.Matrix4().makeTranslation(mx, Hb + sh + .25, mz)); towered = true; continue; }
    if (tower) { const church = b.role === 'worship' || b.role === 'see' || b.role === 'abbey', sh = church ? Math.max(lx, lz) * (b.role === 'see' ? 1.6 : 2.2) : Math.max(lx, lz) * .8, mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2, apex = V(mx, Hh + sh, mz), c = [V(X0 - .1, Hh, Z0 - .1), V(X1 + .1, Hh, Z0 - .1), V(X1 + .1, Hh, Z1 + .1), V(X0 - .1, Hh, Z1 + .1)];
      for (let i = 0; i < 4; i++) face(rk, [c[i], c[(i + 1) % 4], apex], V(mx, Hh, mz));
      if (church) { geo('gold', new THREE.SphereGeometry(.12, 8, 6), new THREE.Matrix4().makeTranslation(mx, Hh + sh + .08, mz)); geo('gold', new THREE.BoxGeometry(.05, .5, .05), new THREE.Matrix4().makeTranslation(mx, Hh + sh + .35, mz));
        // belfry openings below the eaves
        for (const [ax, az, nx, nz] of [[mx, Z1, 0, 1], [mx, Z0, 0, -1], [X0, mz, -1, 0], [X1, mz, 1, 0]]) { const o = .015; if (nz) cube('dark', ax - .3, Hh - 1.1, Math.min(az, az + nz * o), ax + .3, Hh - .35, Math.max(az, az + nz * o), 16, 16, ''); else cube('dark', Math.min(ax, ax + nx * o), Hh - 1.1, az - .3, Math.max(ax, ax + nx * o), Hh - .35, az + .3, 16, 16, ''); } }
      continue; }
    const sHallK = X.kitName === 'scrap' && !snow && /worship|civic|hall/.test(b.role || '') && lx * lz > 18 ? [0, 1, 3][(((X.sd | 0) + (X.rank | 0)) % 3 + 3) % 3] : -1;   /* the bus-hull kind read as a shed with a bus parked by it (scrap panel r6): three kinds */   /* dealt round by seed (scrap panel r5 2027-01-01: the hangar won four towns of six) */   /* the town seed too (scrap panel r4 2027-01-01: seeds 54 and 69 had the same hall) */   // scrap halls: 0 hangar, 1 stacked containers, 2 bus hull, 3 the old pitched shed
    // a modern town's hall by the town (modern panel r5 2027-01-01: the same flat block with roof vents faced every square): the old pitched town hall
    // kept, the flat block, or a newer hall with a planted roof round a glazed atrium
    const mSeat = X.kitName === 'modern' && b.role === 'seat' && !snow ? (((X.sd | 0) % 3) + 3) % 3 : -1;
    if ((X.flat || (sHallK >= 0 && sHallK < 3)) && !(tower && /worship|see|abbey/.test(b.role)) && X.era !== 'twenties' && !CM && !(X.kitName === 'modern' && b.role === 'store') && mSeat !== 1) {   /* a village's farm store is a pitched steel shed, not a flat office block (modern panel 3 2027-01-01) */   // 1920s panel 2026-12-31: churches, chapels and the town hall keep pitched roofs   // a setting's flat roof behind a parapet
      cube(snow ? 'roof_snow' : 'roof_flat', X0, Hh - .02, Z0, X1, Hh + .03, Z1, 64, 64, '');
      for (const [a0, a1, c0, c1] of [[X0 - .02, X1 + .02, Z0 - .02, Z0 + .1], [X0 - .02, X1 + .02, Z1 - .1, Z1 + .02], [X0 - .02, X0 + .1, Z0, Z1], [X1 - .1, X1 + .02, Z0, Z1]]) if (sHallK !== 0) cube(X.flat ? 'parapet' : 'iron', a0, Hh, c0, a1, Hh + (X.flat ? .32 : .12), c1, 32, 32, '');
      // a big flat roof is busy (cyber panels r13-r14 2026-12-31: a huge low box with a bare walled roof read as an empty walled yard): plant boxes, tanks, skylights and a dish
      // a modern church's flat roof carries no plant: a glazed roof lantern runs along it and a tall steel cross stands at its end (modern panel 3 2027-01-01: flat churches read as office blocks, shop vents on the roof)
      if (X.kitName === 'modern' && /worship/.test(b.role || '') && !snow) { const along = lx >= lz, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, L2 = (along ? lx : lz) * .36, w2 = Math.min(.5, (along ? lz : lx) * .18);
        if (along) { cube('lead', cx - L2, Hh, cz - w2 - .08, cx + L2, Hh + .5, cz + w2 + .08, 32, 32, ''); cube(day ? 'glass' : 'glass_lit', cx - L2 + .05, Hh + .5, cz - w2, cx + L2 - .05, Hh + .9, cz + w2, 16, 16, ''); }
        else { cube('lead', cx - w2 - .08, Hh, cz - L2, cx + w2 + .08, Hh + .5, cz + L2, 32, 32, ''); cube(day ? 'glass' : 'glass_lit', cx - w2, Hh + .5, cz - L2 + .05, cx + w2, Hh + .9, cz + L2 - .05, 16, 16, ''); }
        if (!pl._mwC) { pl._mwC = 1; const ex = along ? X0 + .5 : cx, ez = along ? cz : Z0 + .5; cube('iron', ex - .07, Hh, ez - .07, ex + .07, Hh + 3.2, ez + .07, 16, 16, ''); if (along) cube('iron', ex - .07, Hh + 2.3, ez - .6, ex + .07, Hh + 2.44, ez + .6, 16, 16, ''); else cube('iron', ex - .6, Hh + 2.3, ez - .07, ex + .6, Hh + 2.44, ez + .07, 16, 16, ''); } }
      else if (mSeat === 2) { const cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2, along = lx >= lz, aw = Math.min(.7, (along ? lz : lx) * .2);
        cube('fl_g', X0 + .14, Hh + .03, Z0 + .14, X1 - .14, Hh + .12, Z1 - .14, 32, 32, '');
        if (along) { cube('lead', X0 + .5, Hh + .03, cz - aw - .06, X1 - .5, Hh + .3, cz + aw + .06, 32, 32, ''); cube(day ? 'glass' : 'glass_lit', X0 + .55, Hh + .3, cz - aw, X1 - .55, Hh + .75, cz + aw, 16, 16, ''); }
        else { cube('lead', cx - aw - .06, Hh + .03, Z0 + .5, cx + aw + .06, Hh + .3, Z1 - .5, 32, 32, ''); cube(day ? 'glass' : 'glass_lit', cx - aw, Hh + .3, Z0 + .55, cx + aw, Hh + .75, Z1 - .55, 16, 16, ''); } }
      else if (X.kitName && lx * lz > 18 && !snow && !(/^(space|scrap)$/.test(X.kitName || '') && /worship|civic|hall/.test(b.role || ''))) { let k = (b.id ?? 0) * 7 + 3; const nx = Math.max(1, Math.floor(lx / 2.6)), nz = Math.max(1, Math.floor(lz / 2.6));
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { k = (k * 31 + 7) % 97; const cx = X0 + (i + .5) * lx / nx, cz = Z0 + (j + .5) * lz / nz, t = k % 5;
          if (t === 0) cube('iron', cx - .45, Hh, cz - .35, cx + .45, Hh + .5, cz + .35, 32, 32, 'b');
          else if (t === 1) geo('lead', new THREE.CylinderGeometry(.35, .35, .7, 10), new THREE.Matrix4().makeTranslation(cx, Hh + .35, cz));
          else if (t === 2) cube(day ? 'glass' : 'glass_lit', cx - .6, Hh + .02, cz - .4, cx + .6, Hh + .12, cz + .4, 16, 16, '');
          else if (t === 3) { cube('iron', cx - .05, Hh, cz - .05, cx + .05, Hh + .6, cz + .05, 16, 16, ''); geo('plaster_white', new THREE.SphereGeometry(.32, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-1), new THREE.Matrix4().makeTranslation(cx, Hh + .65, cz)); } } }
      // the corporation's hall rises as a branded tower over its low hall (cyber rewrite panels 1-2 2027-01-01: the hall was a plain flat box, never a landmark):
      // a slab at one end with glass bands, neon edges, a lit logo board on its roof and a lit canopy over the door
      if (X.kitName === 'cyber' && !snow && /worship|civic|hall/.test(b.role || '') && lx * lz > 9 && !pl._cyTw) { pl._cyTw = 1; const hv = (((b.id ?? 0) * 13 + (b.x0 | 0) * 7 + (b.y0 | 0) * 3) % 97 + 97) % 97, along = lx >= lz, tw = Math.min(3.2, (along ? lz : lx) * .8), tl = Math.min(3.2, (along ? lx : lz) * .35), hi = hv % 2, TH = Hh + 5 + (hv % 3) * 1.5, NK = ['neon_cloth_teal', 'neon_cloth_red', 'neon_cloth_ochre'][hv % 3];
        const a0 = along ? (hi ? X1 - tl : X0) : (X0 + X1) / 2 - tw / 2, a1 = along ? a0 + tl : a0 + tw, c0 = along ? (Z0 + Z1) / 2 - tw / 2 : (hi ? Z1 - tl : Z0), c1 = along ? c0 + tw : c0 + tl;
        cube('ashlar_dark', a0, Hh, c0, a1, TH, c1, 64, 64, 'b'); for (let y = Hh + .6; y < TH - .3; y += .9) cube(day ? 'glass' : 'glass_lit', a0 - .01, y, c0 - .01, a1 + .01, y + .45, c1 + .01, 32, 32, '');
        for (const [px, pz] of [[a0, c0], [a1, c0], [a0, c1], [a1, c1]]) cube(NK, px - .04, Hh, pz - .04, px + .04, TH, pz + .04, 16, 16, '');
        cube('iron', a0 + .2, TH, (c0 + c1) / 2 - .05, a1 - .2, TH + 1.3, (c0 + c1) / 2 + .05, 16, 16, ''); cube(NK, a0 + .25, TH + .2, (c0 + c1) / 2 + .051, a1 - .25, TH + 1.1, (c0 + c1) / 2 + .07, 16, 16, ''); cube(NK, a0 + .25, TH + .2, (c0 + c1) / 2 - .07, a1 - .25, TH + 1.1, (c0 + c1) / 2 - .051, 16, 16, '');
        X.addLight?.((a0 + a1) / 2, TH + .8, (c0 + c1) / 2, 2.2, 9, 0x60e0ff); }
      // a salvage hall of its own make (scrap rewrite panel 1 2027-01-01: the same long corrugated hall in every seed): a curved hangar roof, containers
      // stacked on the roof with a lookout, or a grounded bus hull bolted along one side
      if (sHallK >= 0 && sHallK < 3) { const hv = (((b.id ?? 0) * 13 + (b.x0 | 0) * 7 + (b.y0 | 0) * 3 + (X.sd | 0) * 29) % 97 + 97) % 97, kind = sHallK, M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2;
        if (kind === 0) { const along = lx >= lz, L = (along ? lx : lz) + .1, R2 = (along ? lz : lx) / 2 + .05, g = new THREE.CylinderGeometry(R2, R2, L, 18, 1, true); if (along) g.rotateZ(Math.PI / 2); else g.rotateX(Math.PI / 2); g.scale(1, .5, 1); geo('roof_terra', g, M4(mx, Hh, mz));
          // a vault of corrugated sheet, not a smooth tank (scrap panel r5 2027-01-01): ribs over it, arched end walls of plank with a big sliding door in one
          for (let t = .6; t < L - .3; t += .75) { const rb = new THREE.TorusGeometry(R2 + .02, .035, 4, 14, Math.PI); if (along) rb.rotateY(Math.PI / 2); rb.scale(along ? 1 : 1, .5, along ? 1 : 1); if (along) geo('dark', rb, M4(X0 - .05 + t, Hh, mz)); else geo('dark', rb, M4(mx, Hh, Z0 - .05 + t)); }
          for (const e of [0, 1]) { const ew = new THREE.CircleGeometry(R2, 14, 0, Math.PI); ew.scale(1, .5, 1); if (along) ew.rotateY(e ? Math.PI / 2 : -Math.PI / 2); else if (!e) ew.rotateY(Math.PI); const ep = along ? [e ? X1 + .06 : X0 - .06, Hh, mz] : [mx, Hh, e ? Z1 + .06 : Z0 - .06]; geo('wood', ew, M4(...ep));
            if (e === hv % 2) { if (along) cube('dark', ep[0] - .01, Hh, mz - R2 * .45, ep[0] + .01, Hh + R2 * .32, mz + R2 * .45, 16, 16, ''); else cube('dark', mx - R2 * .45, Hh, ep[2] - .01, mx + R2 * .45, Hh + R2 * .32, ep[2] + .01, 16, 16, ''); } }
          for (let i = 0; i < 3; i++) { const t = ((hv * (i + 2)) % 70) / 100 + .15, c = along ? X0 + t * lx : Z0 + t * lz; cube('roof_terra', along ? c - .35 : mx - R2 * .5, Hh + R2 * .5 - .05, along ? mz - R2 * .5 : c - .35, along ? c + .35 : mx + R2 * .5, Hh + R2 * .5 + .02, along ? mz + R2 * .5 : c + .35, 16, 16, ''); } }
        else if (kind === 1) { const n2 = 1 + (hv >> 2) % 3, atB = (hv >> 4) % 2, CK = ['boat_r', 'boat_b', 'boat_g', 'iron', 'copper', 'boat_w']; for (let i = 0; i < n2; i++) { const cx2 = X0 + .3 + ((hv >> 3) % 2) * .8 + i * 2.2; if (cx2 + 2 > X1) break; const za = atB ? Z1 - 1 : Z0 + .2, st = i === 0 && (hv >> 5) % 2 ? 2 : 1; for (let k = 0; k < st; k++) cube(CK[(hv * 7 + i * 5 + k * 3) % 6], cx2 + k * .15, Hh + k * .85, za, cx2 + 2 + k * .15, Hh + .85 + k * .85, za + .8, 32, 32, 'b'); }
          const lxp = X1 - .6, lzp = Z1 - .6; for (const [a2, c2] of [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]]) cube('iron', lxp + a2 - .03, Hh, lzp + c2 - .03, lxp + a2 + .03, Hh + 1.6, lzp + c2 + .03, 16, 16, ''); cube('wood', lxp - .45, Hh + 1.6, lzp - .45, lxp + .45, Hh + 1.68, lzp + .45, 32, 32, ''); cube('roof_terra', lxp - .5, Hh + 2.3, lzp - .5, lxp + .5, Hh + 2.36, lzp + .5, 16, 16, ''); for (const [a2, c2] of [[-.42, -.42], [.42, -.42], [-.42, .42], [.42, .42]]) cube('iron', lxp + a2 - .02, Hh + 1.68, lzp + c2 - .02, lxp + a2 + .02, Hh + 2.3, lzp + c2 + .02, 16, 16, ''); }
        else { const along = lx >= lz, bl = Math.min(4.2, (along ? lx : lz) - .4), z1 = along ? Z1 + .05 : 0;
          // the hull reads as a bus (scrap panel r4 2027-01-01): wheels on the outer side, a dark windscreen and a folding door at the front end, a route board over it
          const busBits = (ax, a0, c0, L) => { const out = c0 + .9, fr = hv % 2 ? a0 + L : a0, sg = hv % 2 ? -1 : 1, P3 = (u, y, v) => ax ? [u, y, v] : [v, y, u];
            for (const u of [a0 + .7, a0 + L - .7]) { const g = new THREE.CylinderGeometry(.26, .26, .14, 12).rotateX(Math.PI / 2); if (!ax) g.rotateY(Math.PI / 2); const [x, y, z] = P3(u, .26, out + .02); geo('dark', g, M4(x, y, z)); }
            const W1 = (u0, u1, y0, y1, v0, v1, k) => { const [a, y, c] = P3(Math.min(u0, u1), y0, Math.min(v0, v1)), [b2, y2, d] = P3(Math.max(u0, u1), y1, Math.max(v0, v1)); cube(k, a, y, c, b2, y2, d, 16, 16, ''); };
            W1(fr - sg * .01, fr + sg * .01, .62, 1.12, c0 + .1, c0 + .8, 'dark'); W1(fr + sg * .25, fr + sg * .7, .05, 1.1, out, out + .012, 'dark'); W1(fr + sg * .46, fr + sg * .48, .05, 1.1, out + .012, out + .02, 'iron'); W1(fr - sg * .012, fr - sg * .02, 1.14, 1.24, c0 + .2, c0 + .7, 'lamp'); }; if (along) { const x0 = mx - bl / 2; cube('boat_w', x0, 0, Z1 + .05, x0 + bl, 1.25, Z1 + .95, 32, 32, 'b'); cube('cloth_ochre', x0, .3, Z1 + .05, x0 + bl, .45, Z1 + .96, 16, 16, ''); for (let w = x0 + .3; w < x0 + bl - .3; w += .55) cube('glass', w, .7, Z1 + .951, w + .4, 1.05, Z1 + .96, 16, 16, ''); cube('iron', x0 + .1, 1.25, Z1 + .1, x0 + bl - .1, 1.32, Z1 + .9, 16, 16, ''); busBits(true, x0, Z1 + .05, bl); solids.push([x0, Z1 + .05, x0 + bl, Z1 + .95]); }
          else { const z0 = mz - bl / 2; cube('boat_w', X1 + .05, 0, z0, X1 + .95, 1.25, z0 + bl, 32, 32, 'b'); cube('cloth_ochre', X1 + .05, .3, z0, X1 + .96, .45, z0 + bl, 16, 16, ''); for (let w = z0 + .3; w < z0 + bl - .3; w += .55) cube('glass', X1 + .951, .7, w, X1 + .96, 1.05, w + .4, 16, 16, ''); cube('iron', X1 + .1, 1.25, z0 + .1, X1 + .9, 1.32, z0 + bl - .1, 16, 16, ''); busBits(false, z0, X1 + .05, bl); solids.push([X1 + .05, z0, X1 + .95, z0 + bl]); } void z1; } }
      if (X.kitName === 'space' && !snow) { const hv = (((b.id ?? 0) * 13 + (b.x0 | 0) * 7 + (b.y0 | 0) * 3) % 97 + 97) % 97, M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), mx = (X0 + X1) / 2, mz = (Z0 + Z1) / 2;
        // the colony's wear (space panels r24-r30, rewrite panel 1 2027-01-01: hulls factory-new): a band of dust up the foot of every wall, riveted patch panels, soot above a vent
        for (const [a0, a1, c0, c1] of [[X0 - .03, X1 + .03, Z0 - .03, Z0], [X0 - .03, X1 + .03, Z1, Z1 + .03], [X0 - .03, X0, Z0, Z1], [X1, X1 + .03, Z0, Z1]]) { cube('dust', a0, 0, c0, a1, .45 + (hv % 3) * .12, c1, 16, 16, ''); }
        for (let q = 0; q < 1 + hv % 3; q++) { const t = ((hv * (q + 3) * 17) % 80) / 100 + .1, y0 = .5 + ((hv * (q + 1)) % 5) * .22, onZ = (hv + q) % 2 === 0, pw = .45 + (q % 2) * .25;
          if (onZ) { const x = X0 + t * (lx - pw), z = q % 2 ? Z1 + .02 : Z0 - .02; cube('dark', x - .03, y0 - .03, z - .008, x + pw + .03, y0 + .41, z + .008, 16, 16, ''); cube('iron', x, y0, z - .014, x + pw, y0 + .38, z + .014, 16, 16, ''); for (let rv = 0; rv < 4; rv++) cube('dark', x + .05 + rv * (pw - .1) / 3 - .015, y0 + .04, z - .02, x + .05 + rv * (pw - .1) / 3 + .015, y0 + .07, z + .02, 16, 16, ''); } else { const z = Z0 + t * (lz - pw), x = q % 2 ? X1 + .02 : X0 - .02; cube('dark', x - .008, y0 - .03, z - .03, x + .008, y0 + .41, z + pw + .03, 16, 16, ''); cube('iron', x - .014, y0, z, x + .014, y0 + .38, z + pw, 16, 16, ''); for (let rv = 0; rv < 4; rv++) cube('dark', x - .02, y0 + .04, z + .05 + rv * (pw - .1) / 3 - .015, x + .02, y0 + .07, z + .05 + rv * (pw - .1) / 3 + .015, 16, 16, ''); } }
        { const sx2 = hv % 2 ? X1 + .012 : X0 - .012, sz2 = Z0 + (hv % 7 + 1) / 8 * lz; cube('dark', sx2 - .01, Hh - 1.5, sz2 - .2, sx2 + .01, Hh - .05, sz2 + .2, 16, 16, ''); cube('dark', sx2 - .012, Hh - .5, sz2 - .32, sx2 + .012, Hh - .05, sz2 + .32, 16, 16, ''); }
        // a hall of its own shape (space rewrite panel 1: the same flat block in every seed): a low dome with a lit ring, a ribbed vault, or a comms roof with dish and radiator fins
        if (/worship|civic|hall/.test(b.role || '') && lx * lz > 18) { const kind = hv % 3, rr = Math.min(lx, lz) / 2 - .3;
          if (kind === 0) { geo('plaster_white', new THREE.SphereGeometry(rr, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(lx >= lz ? Math.min(1.6, lx / lz) : 1, .55, lz > lx ? Math.min(1.6, lz / lx) : 1), M4(mx, Hh, mz)); geo('lamp', new THREE.TorusGeometry(rr * .45, .05, 6, 20).rotateX(Math.PI / 2), M4(mx, Hh + rr * .45, mz)); geo('iron', new THREE.CylinderGeometry(.04, .06, 1.6, 6), M4(mx, Hh + rr * .55 + .8, mz)); geo('cloth_red', new THREE.SphereGeometry(.08, 8, 6), M4(mx, Hh + rr * .55 + 1.62, mz)); }
          else if (kind === 1) { const along = lx >= lz, n = Math.max(3, Math.floor((along ? lx : lz) / 1.3)), L = (along ? lx : lz) - .3, R2 = (along ? lz : lx) / 2 - .15; for (let i = 0; i < n; i++) { const c = (along ? X0 : Z0) + .15 + (i + .5) * L / n, g = new THREE.CylinderGeometry(R2, R2, L / n - .06, 16); if (along) g.rotateZ(Math.PI / 2); else g.rotateX(Math.PI / 2); g.scale(1, .45, 1); geo(i % 2 ? 'plaster_white' : 'panel', g, M4(along ? c : mx, Hh, along ? mz : c)); } }
          else { const dx = X0 + lx * .3, dz = Z0 + lz * .4; geo('iron', new THREE.CylinderGeometry(.06, .08, .9, 6), M4(dx, Hh + .45, dz)); geo('plaster_white', new THREE.SphereGeometry(.75, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2.4).rotateX(-.9), M4(dx, Hh + 1.0, dz));
            for (let i = 0; i < 5; i++) cube('panel', X1 - 1.6 + i * .28, Hh, Z0 + .4, X1 - 1.52 + i * .28, Hh + .9, Z1 - .4, 16, 16, ''); geo('iron', new THREE.CylinderGeometry(.04, .05, 2.6, 6), M4(X0 + .5, Hh + 1.3, Z1 - .5)); geo('lamp', new THREE.SphereGeometry(.1, 8, 6), M4(X0 + .5, Hh + 2.65, Z1 - .5)); } } }
      roofs.push({ X0, X1, Z0, Z1, Hh, top: () => Hh }); continue; }
    if (X.kitName === 'scrap' && !snow && lx * lz > 12) { const hv = (((b.id ?? 0) * 13 + (b.x0 | 0) * 7 + (b.y0 | 0) * 3 + (X.sd | 0) * 5) % 97 + 97) % 97, PK = ['roof_terra', 'iron', 'wood', 'boat_r', 'boat_g'];
      // a big shed patched over the years (scrap panels r4-r6 2027-01-01: the biggest buildings were pristine warehouses): odd sheets riveted over holes, rust runs under the eaves, a boarded bay
      for (let q = 0; q < 2 + hv % 3; q++) { const side = (hv + q * 3) % 4, t = ((hv * (q + 2) * 13) % 70) / 100 + .1, pw = .5 + ((hv + q) % 3) * .3, y0 = .3 + ((hv * (q + 1)) % 4) * .35, ph = .45 + (q % 2) * .35, k = PK[(hv + q * 7) % 5];
        if (side < 2) { const x = X0 + t * Math.max(.1, lx - pw), z = side ? Z1 + .015 : Z0 - .015; cube(k, x, y0, z - .012, x + pw, Math.min(Hh - .1, y0 + ph), z + .012, 16, 16, ''); }
        else { const z = Z0 + t * Math.max(.1, lz - pw), x = side === 3 ? X1 + .015 : X0 - .015; cube(k, x - .012, y0, z, x + .012, Math.min(Hh - .1, y0 + ph), z + pw, 16, 16, ''); } }
      for (let q = 0; q < 3; q++) { const t = ((hv * (q + 5) * 7) % 90) / 100 + .05, hz = (hv + q) % 2, L2 = .5 + ((hv + q) % 3) * .35; if (hz) { const x = X0 + t * lx, z = q % 2 ? Z1 + .02 : Z0 - .02; cube('dark', x, Hh - .1 - L2, z - .006, x + .05, Hh - .1, z + .006, 8, 8, ''); } else { const z = Z0 + t * lz, x = q % 2 ? X1 + .02 : X0 - .02; cube('dark', x - .006, Hh - .1 - L2, z, x + .006, Hh - .1, z + .05, 8, 8, ''); } } }
    if (sHallK === 3) { // the meeting shed marks itself off the warehouses by it (scrap panel r7 2027-01-01: the s58 hall was a twin of the warehouse beside it): a big painted board under the eaves on
      // both long sides, a string of bulbs along it, and a gable painted a colour of its own
      const alongB = lx >= lz, PC = ['cloth_red', 'cloth_teal', 'cloth_ochre'][(X.sd | 0) % 3];
      for (const sg of [0, 1]) { if (alongB) { const z = sg ? Z1 + .03 : Z0 - .03; cube(PC, X0 + lx * .2, Hh - .75, z - .015, X1 - lx * .2, Hh - .2, z + .015, 16, 16, ''); for (let t = X0 + lx * .22; t < X1 - lx * .2; t += .35) cube('lamp', t, Hh - .12, z - .02, t + .07, Hh - .06, z + .02, 8, 8, ''); }
        else { const x = sg ? X1 + .03 : X0 - .03; cube(PC, x - .015, Hh - .75, Z0 + lz * .2, x + .015, Hh - .2, Z1 - lz * .2, 16, 16, ''); for (let t = Z0 + lz * .22; t < Z1 - lz * .2; t += .35) cube('lamp', x - .02, Hh - .12, t, x + .02, Hh - .06, t + .07, 8, 8, ''); } } }
    // odd sheets over holes in a scrap roof, laid on its slope (scrap panel r7 2027-01-01: the warehouses' roofs were one clean sheet; no patch could be seen from above)
    const scrapRoof = (R) => { if (X.kitName !== 'scrap' || snow || lx * lz <= 12) return; const hv = (((b.id ?? 0) * 17 + (b.x0 | 0) * 5 + (b.y0 | 0) * 11 + (X.sd | 0) * 3) % 89 + 89) % 89;
      for (let q = 0; q < 2 + hv % 3; q++) { const u = ((hv * (q + 3) * 7) % 70) / 100 + .1, v = ((hv * (q + 1) * 11) % 60) / 100 + .15, pw = .55 + ((hv + q) % 3) * .3, pd = .45 + (q % 2) * .35, x0 = X0 + u * Math.max(.2, lx - pw), z0 = Z0 + v * Math.max(.2, lz - pd), x1 = x0 + pw, z1 = z0 + pd, k = ['roof_terra', 'iron', 'wood', 'boat_r', 'lead'][(hv + q * 3) % 5];
        face(k, [V(x0, R.top(x0, z0) + .03, z0), V(x0, R.top(x0, z1) + .03, z1), V(x1, R.top(x1, z1) + .03, z1), V(x1, R.top(x1, z0) + .03, z0)], V((x0 + x1) / 2, Hh + 50, (z0 + z1) / 2)); } };
    const alongX = lx >= lz, half = (alongX ? lz : lx) / 2, rise = Math.min(b.role === 'see' || b.role === 'abbey' ? 3.4 : 2.6, half * (b.role === 'worship' || b.role === 'see' || b.role === 'abbey' ? 1.0 : .85)), ov = .22, ey = Hh - .12;
    if (alongX) { const mz = (Z0 + Z1) / 2, a = V(X0 - ov, ey, Z1 + ov), bb = V(X1 + ov, ey, Z1 + ov), c = V(X1 + ov, Hh + rise, mz), dd = V(X0 - ov, Hh + rise, mz), e = V(X1 + ov, ey, Z0 - ov), f = V(X0 - ov, ey, Z0 - ov);
      if (X.paper) { sweptSlope((p0, p1, p2, p3) => { face(rk, [p0, p1, p2, p3], V((X0 + X1) / 2, Hh, mz - 5)); const dn = V(0, -.03, 0); face('beam', [p0, p1, p2, p3].map((q) => q.clone().add(dn)), V(0, 99, 0)); }, a, bb, c, dd, { vw: ov / (half + ov) }); sweptSlope((p0, p1, p2, p3) => { face(rk, [p0, p1, p2, p3], V((X0 + X1) / 2, Hh, mz + 5)); const dn = V(0, -.03, 0); face('beam', [p0, p1, p2, p3].map((q) => q.clone().add(dn)), V(0, 99, 0)); }, e, f, dd, c, { vw: ov / (half + ov) }); }
      else { face(rk, [a, bb, c, dd], V((X0 + X1) / 2, Hh, mz - 5)); face(rk, [e, f, dd, c], V((X0 + X1) / 2, Hh, mz + 5)); }
      if (X.paper) { const vw = ov / (half + ov), gq = Hh > h0 ? uk : gk; sweptGable((cc, p, q) => face(gq, [cc, p, q], V(X0 + 1, Hh, mz)), V(X0, Hh, Z0), V(X0, Hh, Z1), V(X0, Hh + rise, mz), vw, vw, rise + .12); sweptGable((cc, p, q) => face(gq, [cc, p, q], V(X1 - 1, Hh, mz)), V(X1, Hh, Z1), V(X1, Hh, Z0), V(X1, Hh + rise, mz), vw, vw, rise + .12); } else { face(Hh > h0 ? uk : gk, [V(X0, Hh, Z0), V(X0, Hh, Z1), V(X0, Hh + rise, mz)], V(X0 + 1, Hh, mz)); face(Hh > h0 ? uk : gk, [V(X1, Hh, Z1), V(X1, Hh, Z0), V(X1, Hh + rise, mz)], V(X1 - 1, Hh, mz)); }
      cube(ridgeK, X0 - ov, Hh + rise - .06, mz - .09, X1 + ov, Hh + rise + .07, mz + .09, 32, 32, ''); roofs.push({ X0, X1, Z0, Z1, Hh, top: (x, z) => Hh + rise * (1 - Math.abs(z - mz) / half) }); scrapRoof(roofs[roofs.length - 1]); }
    else { const mx = (X0 + X1) / 2, a = V(X1 + ov, ey, Z0 - ov), bb = V(X1 + ov, ey, Z1 + ov), c = V(mx, Hh + rise, Z1 + ov), dd = V(mx, Hh + rise, Z0 - ov), e = V(X0 - ov, ey, Z1 + ov), f = V(X0 - ov, ey, Z0 - ov);
      if (X.paper) { sweptSlope((p0, p1, p2, p3) => { face(rk, [p0, p1, p2, p3], V(mx - 5, Hh, (Z0 + Z1) / 2)); const dn = V(0, -.03, 0); face('beam', [p0, p1, p2, p3].map((q) => q.clone().add(dn)), V(0, 99, 0)); }, a, bb, c, dd, { vw: ov / (half + ov) }); sweptSlope((p0, p1, p2, p3) => { face(rk, [p0, p1, p2, p3], V(mx + 5, Hh, (Z0 + Z1) / 2)); const dn = V(0, -.03, 0); face('beam', [p0, p1, p2, p3].map((q) => q.clone().add(dn)), V(0, 99, 0)); }, e, f, dd, c, { vw: ov / (half + ov) }); }
      else { face(rk, [a, bb, c, dd], V(mx - 5, Hh, (Z0 + Z1) / 2)); face(rk, [e, f, dd, c], V(mx + 5, Hh, (Z0 + Z1) / 2)); }
      if (X.paper) { const vw = ov / (half + ov), gq = Hh > h0 ? uk : gk; sweptGable((cc, p, q) => face(gq, [cc, p, q], V(mx, Hh, Z0 + 1)), V(X0, Hh, Z0), V(X1, Hh, Z0), V(mx, Hh + rise, Z0), vw, vw, rise + .12); sweptGable((cc, p, q) => face(gq, [cc, p, q], V(mx, Hh, Z1 - 1)), V(X1, Hh, Z1), V(X0, Hh, Z1), V(mx, Hh + rise, Z1), vw, vw, rise + .12); } else { face(Hh > h0 ? uk : gk, [V(X0, Hh, Z0), V(X1, Hh, Z0), V(mx, Hh + rise, Z0)], V(mx, Hh, Z0 + 1)); face(Hh > h0 ? uk : gk, [V(X1, Hh, Z1), V(X0, Hh, Z1), V(mx, Hh + rise, Z1)], V(mx, Hh, Z1 - 1)); }
      cube(ridgeK, mx - .09, Hh + rise - .06, Z0 - ov, mx + .09, Hh + rise + .07, Z1 + ov, 32, 32, ''); roofs.push({ X0, X1, Z0, Z1, Hh, top: (x, z) => Hh + rise * (1 - Math.abs(x - mx) / half) }); scrapRoof(roofs[roofs.length - 1]); }
  }
  // a church whose plan has no tower storey still gets one (1920s panel r3 2026-12-31: the church was a plain box, no town landmark): a square west tower and spire
  // at one short end of its main range, for the settings that draw European churches
  if (!towered && pl.bellcote && pl.mass && (!X.kitName || (X.era === 'twenties' && X.rank === 0 && (b.id | 0) % 2 === 0))) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), [wx, wz] = T(pl.mass.X0 * sx + .15, Di * sy / 2), hw = Di * sy / 2, yb = hOf(1) + Math.min(2.6, hw) - .35;
    // the bellcote: two piers and a little gable over one bell, standing on the west gable's apex
    const [ax, az] = T(pl.mass.X0 * sx + .15, Di * sy / 2 - .35), [bx2, bz2] = T(pl.mass.X0 * sx + .15, Di * sy / 2 + .35), ux = (bx2 - ax) / .7, uz = (bz2 - az) / .7;
    for (const s2 of [-1, 1]) { const px = wx + ux * s2 * .3, pz = wz + uz * s2 * .3; cube('ashlar', px - .09, yb, pz - .09, px + .09, yb + .9, pz + .09, 64, 64, 'b'); }
    cube('ashlar', wx - .2 - Math.abs(ux) * .25, yb + .9, wz - .2 - Math.abs(uz) * .25, wx + .2 + Math.abs(ux) * .25, yb + 1.02, wz + .2 + Math.abs(uz) * .25, 64, 64, '');
    geo(rk, new THREE.ConeGeometry(.42, .35, 4).rotateY(Math.PI / 4), M4(wx, yb + 1.2, wz)); geo('gold', new THREE.CylinderGeometry(.06, .12, .2, 8), M4(wx, yb + .6, wz)); towered = true; }
  if (!towered && /worship|chapel/.test(b.role) && rects.length && (!X.kitName || X.era === 'twenties' || X.kitName === 'modern')) {
    const q = rects[0], [xa, za] = T(q.x0 * sx, q.y0 * sy), [xb, zb] = T((q.x1 + 1) * sx, (q.y1 + 1) * sy), X0 = Math.min(xa, xb), X1 = Math.max(xa, xb), Z0 = Math.min(za, zb), Z1 = Math.max(za, zb);
    const alongX = X1 - X0 >= Z1 - Z0, tw = Math.min(b.role === 'chapel' ? 1.3 : 1.7, (alongX ? Z1 - Z0 : X1 - X0) * .55), Hh = hOf(q.t), th = Hh + (b.role === 'chapel' ? 5 : 8.5);   // (1920s panel r8 2026-12-31: seen from above a broad, low tower read as a transept)
    const wE = pl.mass ? T(0, Di * sy / 2) : null;   // a parish church's tower stands at the west end, away from the chancel (1920s rewrite panel 1 2027-01-01: towers beyond the chancel at the east end)
    const hiEnd = wE ? (alongX ? wE[0] > (X0 + X1) / 2 : wE[1] > (Z0 + Z1) / 2) : X.focus ? (alongX ? X.focus[0] > (X0 + X1) / 2 : X.focus[1] > (Z0 + Z1) / 2) : alongX ? b.f === 'e' : b.f !== 'n', cx = alongX ? (hiEnd ? X1 - tw / 2 - .05 : X0 + tw / 2 + .05) : X.focus ? (X.focus[0] > (X0 + X1) / 2 ? X1 - tw / 2 - .05 : X0 + tw / 2 + .05) : (X0 + X1) / 2, cz = alongX ? (X.focus ? (X.focus[1] > (Z0 + Z1) / 2 ? Z1 - tw / 2 - .05 : Z0 + tw / 2 + .05) : (Z0 + Z1) / 2) : (hiEnd ? Z1 - tw / 2 - .05 : Z0 + tw / 2 + .05);
    // the tower stands clear of the nave on its own ground, at the end toward the square, where that ground is open (1920s panels r14-r15 2026-12-31: the spire rose out of the nave roof)
    let tcx = cx, tcz = cz; { const o = tw / 2 + .02, ox2 = alongX ? (cx > (X0 + X1) / 2 ? X1 + o : X0 - o) : cx, oz2 = alongX ? cz : (cz > (Z0 + Z1) / 2 ? Z1 + o : Z0 - o);
      if (X.kitName && X.out && [[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([a, c]) => { const px = ox2 + a * (tw / 2 - .05), pz = oz2 + c * (tw / 2 - .05); return X.out(px, pz) || (b.x0 != null && px > b.x0 && px < b.x0 + b.W && pz > b.y0 && pz < b.y0 + b.H); })) { tcx = ox2; tcz = oz2; } }
    // some towers stand beside the west bay, on the north side of the nave, not on its axis (modern panels r3-r4, 1920s panel r5 2027-01-01: every church the same shape)
    if (pl.mass && X.kitName && ((((b.x0 | 0) * 3 + (b.y0 | 0) * 7 + (b.id | 0) + (X.sd | 0) * 3) % 5 + 5) % 5) < 2) { const sx2 = alongX ? cx : (X0 + X1) / 2 < cx ? X1 + tw / 2 - .35 : X0 - tw / 2 + .35, sz2 = alongX ? Z0 - tw / 2 + .35 : cz, nx2 = alongX ? (cx > (X0 + X1) / 2 ? X1 - tw / 2 - .4 : X0 + tw / 2 + .4) : sx2, nz2 = alongX ? sz2 : (cz > (Z0 + Z1) / 2 ? Z1 - tw / 2 - .4 : Z0 + tw / 2 + .4);
      if (!X.out || [[-1, -1], [1, -1], [-1, 1], [1, 1]].every(([a2, c2]) => X.out(nx2 + a2 * (tw / 2 - .05), nz2 + c2 * (tw / 2 - .05)))) { tcx = nx2; tcz = nz2; } }
    const t0x = tcx - tw / 2, t1x = tcx + tw / 2, t0z = tcz - tw / 2, t1z = tcz + tw / 2;
    /* three kinds of tower by building (1920s panel r24 2026-12-31: the same cream tower and green spire on every church): a copper spire, a brick tower
       with battlements and corner pinnacles, or a tall slate broach spire */
    const tv = b.role === 'chapel' ? 0 : ([...String(b.id ?? '')].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) + (b.x0 | 0) * 3 + (b.y0 | 0) + (X.sd | 0)) % 4   /* by the town's seed too (modern panel r6: towns 56 and 71 built the same church); a fourth kind, a dark stone tower with an open lantern (modern panel r7: tower kinds repeated) */, tm = tv === 1 ? 'brick' : tv === 3 ? 'ashlar_dark' : 'ashlar';
    cube(tm, t0x, 0, t0z, t1x, th, t1z, 64, 64, 'b'); cube(tm, t0x - .06, th - .12, t0z - .06, t1x + .06, th, t1z + .06, 32, 32, '');
    for (const [ax, az, nx, nz] of [[tcx, t1z, 0, 1], [tcx, t0z, 0, -1], [t0x, tcz, -1, 0], [t1x, tcz, 1, 0]]) { const o = .015; if (nz) cube('dark', ax - .22, th - 1, Math.min(az, az + nz * o), ax + .22, th - .35, Math.max(az, az + nz * o), 16, 16, ''); else cube('dark', Math.min(ax, ax + nx * o), th - 1, az - .22, Math.max(ax, ax + nx * o), th - .35, az + .22, 16, 16, ''); }
    if (X.era === 'twenties' || X.kitName === 'modern') cube('plaster_white', tcx - .25, th - 1.7, t1z + .005, tcx + .25, th - 1.2, t1z + .02, 16, 16, '');   // a clock face
    if (tv === 1) { const e = .06, m = .2;
      for (const [px, pz] of [[t0x - e, t0z - e], [t1x + e - m, t0z - e], [t0x - e, t1z + e - m], [t1x + e - m, t1z + e - m]]) cube('ashlar', px, th, pz, px + m, th + .85, pz + m, 16, 16, '');   // corner pinnacles
      for (let k = 1; k < 4; k++) { const fx = t0x + (t1x - t0x) * k / 4, fz = t0z + (t1z - t0z) * k / 4;   // merlons along each parapet
        cube(tm, fx - .08, th, t0z - e, fx + .08, th + .32, t0z - e + .12, 8, 8, ''); cube(tm, fx - .08, th, t1z + e - .12, fx + .08, th + .32, t1z + e, 8, 8, '');
        cube(tm, t0x - e, th, fz - .08, t0x - e + .12, th + .32, fz + .08, 8, 8, ''); cube(tm, t1x + e - .12, th, fz - .08, t1x + e, th + .32, fz + .08, 8, 8, ''); }
      geo('gold', new THREE.BoxGeometry(.04, .7, .04), new THREE.Matrix4().makeTranslation(tcx, th + .35, tcz)); }   // a flagpole on the lead flat
    else if (tv === 3) { const lw = Math.min(.42, (t1x - t0x) * .3), lh = 1.1, pc = [V(t0x - .06, th, t0z - .06), V(t1x + .06, th, t0z - .06), V(t1x + .06, th, t1z + .06), V(t0x - .06, th, t1z + .06)], ap = V(tcx, th + .55, tcz);
      for (let i = 0; i < 4; i++) face(rk, [pc[i], pc[(i + 1) % 4], ap], V(tcx, th, tcz));   // a low pyramid cap
      for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cube('plaster_white', tcx + dx * lw - .05, th + .3, tcz + dz * lw - .05, tcx + dx * lw + .05, th + .3 + lh, tcz + dz * lw + .05, 8, 8, '');   // the open lantern's posts
      cube('plaster_white', tcx - lw - .08, th + .3 + lh, tcz - lw - .08, tcx + lw + .08, th + .45 + lh, tcz + lw + .08, 16, 16, '');
      geo('copper', new THREE.SphereGeometry(lw + .04, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.Matrix4().makeTranslation(tcx, th + .45 + lh, tcz));
      geo('gold', new THREE.BoxGeometry(.04, .5, .04), new THREE.Matrix4().makeTranslation(tcx, th + .45 + lh + lw + .25, tcz)); }
    else { const sh = b.role === 'chapel' ? 1.6 : tw * (tv === 2 ? 3.4 : 2.6), apex = V(tcx, th + sh, tcz), c = [V(t0x - .06, th, t0z - .06), V(t1x + .06, th, t0z - .06), V(t1x + .06, th, t1z + .06), V(t0x - .06, th, t1z + .06)];
      for (let i = 0; i < 4; i++) face(tv === 2 ? rk : 'copper', [c[i], c[(i + 1) % 4], apex], V(tcx, th, tcz));   // a green copper spire: seen from above a slate spire read as one more roof (1920s panel r9 2026-12-31), so the slate one is taller
      geo('gold', new THREE.BoxGeometry(.05, .45, .05), new THREE.Matrix4().makeTranslation(tcx, th + sh + .22, tcz)); }
    solids.push([t0x, t0z, t1x, t1z]); }
  // a 1920s town hall carries a clock turret on its ridge (1920s panel r7 2026-12-31: the hall at the head of the market street had no clock)
  if (/^(seat|hall|guild|care|mint)$/.test(b.role || '') && X.era === 'twenties' && roofs.length && !(X.turrets > 1)) { X.turrets = (X.turrets || 0) + 1;   // (1920s panel r11 2026-12-31: a town map with no church had nothing above its roofs): a hall, an exchange or an infirmary carries the clock where the town hall is elsewhere
    const r0 = roofs.reduce((a, c) => ((c.X1 - c.X0) * (c.Z1 - c.Z0) > (a.X1 - a.X0) * (a.Z1 - a.Z0) ? c : a)), cx = (r0.X0 + r0.X1) / 2, cz = (r0.Z0 + r0.Z1) / 2, y0 = r0.top(cx, cz) - .3, h = .45;
    cube('plaster_white', cx - h, y0, cz - h, cx + h, y0 + 1.5, cz + h, 32, 32, 'b');
    for (const [nx, nz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const fx = cx + nx * (h + .01), fz = cz + nz * (h + .01); cube('dark', fx - (nz ? .26 : .01), y0 + .75, fz - (nx ? .26 : .01), fx + (nz ? .26 : .01), y0 + 1.27, fz + (nx ? .26 : .01), 16, 16, ''); }
    const apex = V(cx, y0 + 2.4, cz), c = [V(cx - h - .08, y0 + 1.5, cz - h - .08), V(cx + h + .08, y0 + 1.5, cz - h - .08), V(cx + h + .08, y0 + 1.5, cz + h + .08), V(cx - h - .08, y0 + 1.5, cz + h + .08)];
    for (let i = 0; i < 4; i++) face(rk, [c[i], c[(i + 1) % 4], apex], V(cx, y0 + 1.5, cz));
    geo('gold', new THREE.BoxGeometry(.04, .4, .04), new THREE.Matrix4().makeTranslation(cx, y0 + 2.6, cz)); }
  // an open court laid to grass (a cloister garth, a garden) shows turf, not the building's paving
  for (const q of pl.floors[0].rooms) if (q.open && (/grass|garden/.test(q.floor || '') || /worship|chapel/.test(b.role))) { box('turf', q.x0 * sx, q.y0 * sy, .004, (q.x1 + 1) * sx, (q.y1 + 1) * sy, .02, 'b');
    // a temple court (eastern rewrite panels 3-5 2027-01-01: every court plain grass): a paved walk on the axis, a stone lantern each side of it and a bronze
    // burner on it before the main hall, and a pair of trimmed pines in the far corners when the court is deep enough
    if (X.kitName === 'eastern' && /worship/.test(b.role) && q.x1 - q.x0 >= 2 && q.y1 - q.y0 >= 1) { const mid = (q.x0 + q.x1 + 1) / 2, yb = q.y0 + .8, ya = q.y1 + .2;
      box('path', (mid - .5) * sx, q.y0 * sy, .02, (mid + .5) * sx, (q.y1 + 1) * sy, .04, 'b');
      for (const dx of [-1.3, 1.3]) { const u = (mid + dx) * sx, v = ((q.y0 + q.y1 + 1) / 2) * sy; box('stone', u - .2, v - .2, 0, u + .2, v + .2, .12, 'b'); box('stone', u - .07, v - .07, .12, u + .07, v + .07, .7, 'b'); box('lamp', u - .15, v - .15, .7, u + .15, v + .15, .98, 'b'); box('roof_slate', u - .24, v - .24, .98, u + .24, v + .24, 1.08, 'b'); }
      { const u = mid * sx, v = ((q.y0 + q.y1 + 1) / 2) * sy; box('iron', u - .26, v - .26, .3, u + .26, v + .26, .62, 'b'); for (const [ex, ez] of [[-.18, -.18], [.14, -.18], [-.02, .14]]) box('iron', u + ex, v + ez, 0, u + ex + .05, v + ez + .05, .3, 'b'); box('iron', u - .1, v - .1, .62, u + .1, v + .1, .85, 'b'); }
      if (q.y1 - q.y0 >= 2 && q.x1 - q.x0 >= 4) for (const cx2 of [q.x0 + .6, q.x1 + .4]) { const u = cx2 * sx, v = (q.y0 + .6) * sy; box('wood', u - .05, v - .05, 0, u + .05, v + .05, 1.1, 'b'); for (let t = 0; t < 3; t++) box(t % 2 ? 'fl_g' : 'elsteel', u - .32 + t * .08, v - .32 + t * .08, .9 + t * .55, u + .32 - t * .08, v + .32 - t * .08, 1.35 + t * .55, 'b'); } }
    // a church's open ground is its churchyard (fantasy panel r5 2026-12-31: paved platforms, no graves): headstones in rows, a path left clear down the middle
    if (/worship|chapel/.test(b.role) && (!X.kitName || X.era === 'twenties' || X.kitName === 'modern')) { const mid = (q.x0 + q.x1) / 2;
      for (let y = q.y0; y <= q.y1; y += 2) for (let x = q.x0; x <= q.x1; x++) { if (Math.abs(x - mid) < 1 || (x * 7 + y * 3) % 5 === 0) continue; const u = (x + .3) * sx, v = (y + .4) * sy; box('ashlar_dark', u, v, 0, u + .4 * sx, v + .1 * sy, .55); } } }
  // windows from the plan, on outside walls only, floor by floor
  const outward = (side) => { const [ax, az] = T(w / 2, d / 2), [bx, bz] = side === 'f' ? T(w / 2, 0) : side === 'b' ? T(w / 2, d) : side === 'l' ? T(0, d / 2) : T(w, d / 2); const dx = bx - ax, dz = bz - az; return Math.abs(dx) > Math.abs(dz) ? [Math.sign(dx), 0] : [0, Math.sign(dz)]; };
  pl.floors.forEach((F, fi) => { for (const wn of F.windows || []) { if (wn.e || !wn.side) continue; const s = wn.side, i = wn.i; if (fi === 0 && openSide(s)) continue;
      const [u, v] = s === 'f' ? [(i + .5) * sx, 0] : s === 'b' ? [(i + .5) * sx, d] : s === 'l' ? [0, (i + .5) * sy] : [w, (i + .5) * sy];
      const ix = s === 'f' || s === 'b' ? i : s === 'l' ? 0 : Wi - 1, iy = s === 'f' ? 0 : s === 'b' ? Di - 1 : i; if (ix < 0 || iy < 0 || ix >= Wi || iy >= Di || top[iy * Wi + ix] <= fi) continue;
      const [nx, nz] = outward(s), [px, pz] = T(u, v); if (X.out && !X.out(px + nx * .5, pz + nz * .5)) continue;
      const y0 = fi === 0 ? .7 : hOf(fi) + .45, lancet = wn.kind === 'lancet', loop = wn.kind === 'loop', cap = caps.find((c) => px >= c.B[0] - .05 && px <= c.B[2] + .05 && pz >= c.B[1] - .05 && pz <= c.B[3] + .05), hh = lancet ? Math.min(h0 - 1.2, 2.2, cap ? cap.top - 1.2 - .4 - .25 : 9) : loop ? .7 : .62, hw = loop ? .06 : lancet ? .22 : .24;
      const key = lancet ? 'stained' : loop || wn.kind === 'grate' || wn.kind === 'louvre' ? 'dark' : wn.kind === 'shut' || wn.kind === 'shutters' ? 'shutter_g' : X.paper ? (day ? 'shoji' : 'shoji_lit') : day ? 'glass' : 'glass_lit';
      const o = .02, ax = nx ? px + nx * o : px - hw, bx = nx ? px + nx * (o + .015) : px + hw, az = nz ? pz + nz * o : pz - hw, bz = nz ? pz + nz * (o + .015) : pz + hw;
      opens.push({ px, pz, hw: hw + .08, y0: y0 + (lancet ? .5 : 0) - .1, y1: y0 + hh + (lancet ? .5 : 0) + .05 });
      cube(key, Math.min(ax, bx), y0 + (lancet ? .5 : 0), Math.min(az, bz), Math.max(ax, bx), y0 + hh + (lancet ? .5 : 0), Math.max(az, bz), 16, 16, '');
      if (!loop && !lancet) { const sa = nx ? px + nx * o : px - hw - .06, sb = nx ? px + nx * (o + .1) : px + hw + .06, za2 = nz ? pz + nz * o : pz - hw - .06, zb2 = nz ? pz + nz * (o + .1) : pz + hw + .06; cube('stone', Math.min(sa, sb), y0 - .08, Math.min(za2, zb2), Math.max(sa, sb), y0, Math.max(za2, zb2), 32, 32, ''); } } });
  // street doors: one doorway per run of door cells
  const dr = (pl.floors[0].doors || []).filter((q) => q.street).map((q) => { const [o, a, c] = String(q.e).split(',').map((v, k) => k ? +v : v); return { o, a, c }; }).sort((p, q) => p.a - q.a);
  const runs = []; for (const q of dr) { const L = runs[runs.length - 1]; if (L && L.o === q.o && L.c === q.c && q.a === L.a1 + 1) L.a1 = q.a; else runs.push({ o: q.o, c: q.c, a0: q.a, a1: q.a }); }
  const entries = [];
  for (const R of runs) { const s = R.o === 'h' ? (R.c === 0 ? 'f' : 'b') : (R.c === 0 ? 'l' : 'r'), mid = (R.a0 + R.a1 + 1) / 2, wid = Math.max(.75, (R.a1 - R.a0 + 1) * (R.o === 'h' ? sx : sy) * .9);
    const [u, v] = s === 'f' ? [mid * sx, 0] : s === 'b' ? [mid * sx, d] : s === 'l' ? [0, mid * sy] : [w, mid * sy], [nx, nz] = outward(s), [px, pz] = T(u, v), hw = Math.min(wid, 1.6) / 2, dh = Math.min(1.85, h0 - .1);
    const o = .02; if (!openSide(s)) if (nx) cube('door', Math.min(px + nx * o, px + nx * (o + .03)), .06, pz - hw, Math.max(px + nx * o, px + nx * (o + .03)), dh, pz + hw, 32, 32, ''); else cube('door', px - hw, .06, Math.min(pz + nz * o, pz + nz * (o + .03)), px + hw, dh, Math.max(pz + nz * o, pz + nz * (o + .03)), 32, 32, '');
    // a dressed-stone frame round the doorway: two jambs and a lintel (never a slab over the door)
    if (stoneAt(0)) for (const [a0, a1, y0, y1] of [[-hw - .12, -hw, .06, dh + .14], [hw, hw + .12, .06, dh + .14], [-hw - .12, hw + .12, dh, dh + .14]]) {
      if (nx) cube('ashlar', Math.min(px, px + nx * .07), y0, pz + a0, Math.max(px, px + nx * .07), y1, pz + a1, 32, 32, ''); else cube('ashlar', px + a0, y0, Math.min(pz, pz + nz * .07), px + a1, y1, Math.max(pz, pz + nz * .07), 32, 32, ''); }
    opens.push({ px, pz, hw: hw + .1, y0: 0, y1: dh + .1 });
    entries.push({ side: s, at: [px + nx * .35, pz + nz * .35], n: [nx, nz] }); }
  // a setting's plain walls: a long blank run of outside wall gets windows of its own (the plan lights only its rooms' needs, and
  // a flank of four bare cells on a street reads as a dead slab: town audit #6); never across a door, a window or a party wall
  if (X.kitName && X.plainWalls && !X.paper && !/worship|chapel|see|abbey/.test(b.role || "")) pl.floors.forEach((F, fi) => { const have = new Set((F.windows || []).filter((wn) => !wn.e && wn.side).map((wn) => wn.side + wn.i));
    const fill = (s, i) => { const [u, v] = s === 'f' ? [(i + .5) * sx, 0] : s === 'b' ? [(i + .5) * sx, d] : s === 'l' ? [0, (i + .5) * sy] : [w, (i + .5) * sy];
      const ix = s === 'f' || s === 'b' ? i : s === 'l' ? 0 : Wi - 1, iy = s === 'f' ? 0 : s === 'b' ? Di - 1 : i; if (top[iy * Wi + ix] <= fi) return;
      const [nx, nz] = outward(s), [px, pz] = T(u, v); if (X.out && !X.out(px + nx * .5, pz + nz * .5)) return;
      const y0 = fi === 0 ? .7 : hOf(fi) + .45, hh = .62, hw = .24; if (opens.some((q) => Math.hypot(q.px - px, q.pz - pz) < q.hw + hw + .1 && q.y0 < y0 + hh && q.y1 > y0)) return;
      const o = .02, ax = nx ? px + nx * o : px - hw, bx = nx ? px + nx * (o + .015) : px + hw, az = nz ? pz + nz * o : pz - hw, bz = nz ? pz + nz * (o + .015) : pz + hw;
      opens.push({ px, pz, hw: hw + .08, y0: y0 - .1, y1: y0 + hh + .05 }); cube(day ? 'glass' : 'glass_lit', Math.min(ax, bx), y0, Math.min(az, bz), Math.max(ax, bx), y0 + hh, Math.max(az, bz), 16, 16, '');
      const sa = nx ? px + nx * o : px - hw - .06, sb = nx ? px + nx * (o + .1) : px + hw + .06, za2 = nz ? pz + nz * o : pz - hw - .06, zb2 = nz ? pz + nz * (o + .1) : pz + hw + .06; cube('stone', Math.min(sa, sb), y0 - .08, Math.min(za2, zb2), Math.max(sa, sb), y0, Math.max(za2, zb2), 32, 32, ''); };
    for (const s of ['f', 'b', 'l', 'r']) { if (fi === 0 && openSide(s)) continue; const n = s === 'f' || s === 'b' ? Wi : Di; let run = [];
      const flush = () => { if (run.length >= 3) for (let k = 1; k < run.length - 1; k += 2) fill(s, run[k]); run = []; };
      for (let i = 0; i < n; i++) { if (have.has(s + i)) flush(); else run.push(i); } flush(); } });
  // chimneys: a brick stack over every hearth, copper or oven in the plan, standing clear of the roof above it
  const HEARTH = /fireplace|hearth|copper|oven|kiln|forge|furnace/;
  for (const F of pl.floors) for (const it of F.props || []) { if (!HEARTH.test(it.type)) continue;
    const [px, pz] = T((it.x + (it.w || 1) / 2) * sx, (it.y + (it.h || 1) / 2) * sy), R0 = roofs.find((r) => px >= r.X0 - .01 && px <= r.X1 + .01 && pz >= r.Z0 - .01 && pz <= r.Z1 + .01); if (!R0) continue;
    const cx = Math.min(R0.X1 - .25, Math.max(R0.X0 + .25, px)), cz = Math.min(R0.Z1 - .25, Math.max(R0.Z0 + .25, pz)), topY = R0.top(cx, cz) + .5;
    if (X.chimney === 'none') continue;
    if (X.chimney === 'plant') { cube('plant', cx - .25, R0.Hh, cz - .2, cx + .25, R0.Hh + .4, cz + .2, 32, 32, ''); cube('plantD', cx - .18, R0.Hh + .07, cz - .21, cx + .18, R0.Hh + .33, cz - .2, 16, 16, ''); continue; }
    if (X.chimney === 'pipe') { cube('iron', cx - .06, R0.Hh - .3, cz - .06, cx + .06, topY + .3, cz + .06, 16, 16, ''); cube('iron', cx - .11, topY + .3, cz - .11, cx + .11, topY + .36, cz + .11, 16, 16, ''); continue; }
    cube('brick', cx - .22, R0.Hh - .3, cz - .22, cx + .22, topY, cz + .22, 32, 32, 'b'); cube('stone', cx - .27, topY, cz - .27, cx + .27, topY + .08, cz + .27, 32, 32, ''); cube('dark', cx - .13, topY + .081, cz - .13, cx + .13, topY + .085, cz + .13, 16, 16, ''); }
  // close studding on the timber-framed walls: posts at an even spacing and a rail, kept clear of windows and doors
  if (X.plainWalls) bands.length = 0;
  for (const B of bands) for (const [axis, at, nrm] of [['z', B.Z0, -1], ['z', B.Z1, 1], ['x', B.X0, -1], ['x', B.X1, 1]]) {
    const a0 = axis === 'z' ? B.X0 : B.Z0, a1 = axis === 'z' ? B.X1 : B.Z1, L = a1 - a0, n = Math.max(1, Math.round(L / .62)), sp = L / n;
    const hit = (t, hw, y0, y1) => opens.some((o) => Math.abs((axis === 'z' ? o.pz : o.px) - at) < .08 && Math.abs((axis === 'z' ? o.px : o.pz) - t) < o.hw + hw && o.y1 > y0 && o.y0 < y1);
    const put = (t0, t1, y0, y1) => { const f0 = Math.min(at, at + nrm * .025), f1 = Math.max(at, at + nrm * .025); if (axis === 'z') cube('beam', t0, y0, f0, t1, y1, f1, 32, 32, ''); else cube('beam', f0, y0, t0, f1, y1, t1, 32, 32, ''); };
    for (let k = 1; k < n; k++) { const t = a0 + k * sp; if (!hit(t, .04, B.ya, B.yb)) put(t - .04, t + .04, B.ya, B.yb); }
    for (let k = 0; k < n; k++) { const t0 = a0 + k * sp, t1 = t0 + sp; if (!hit((t0 + t1) / 2, sp / 2, B.rail - .04, B.rail + .04)) put(t0, t1, B.rail - .04, B.rail + .04); } }
  // trade marks: the mill's wheel on its water face
  if (b.role === 'mill') { const [px, pz] = T(w / 2, d), [nx, nz] = outward('b'), wx = px + nx * .25, wz = pz + nz * .25, rot = nx ? 0 : Math.PI / 2;
    geo('wood', new THREE.TorusGeometry(.95, .07, 4, 16).rotateY(rot + Math.PI / 2), new THREE.Matrix4().makeTranslation(wx, .45, wz));
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, m = new THREE.Matrix4().makeRotationY(rot).multiply(new THREE.Matrix4().makeRotationX(a)); m.setPosition(wx + (nx ? 0 : 0), .45 + Math.sin(a) * .95, wz); const pp = new THREE.Vector3(0, 0, Math.cos(a) * .95).applyAxisAngle(new THREE.Vector3(0, 1, 0), rot); m.setPosition(wx + pp.x, .45 + Math.sin(a) * .95, wz + pp.z); geo('beam', new THREE.BoxGeometry(.45, .08, .28), m); } }
  if (b.role === 'crane') { const [px, pz] = T(w / 2, d), [nx, nz] = outward('b'); const a = V(px, 1.4, pz), c = V(px + nx * 2.2, 3.0, pz + nz * 2.2); const len = a.distanceTo(c), mid = a.clone().add(c).multiplyScalar(.5), m = new THREE.Matrix4().lookAt(a, c, V(0, 1, 0)); m.setPosition(mid); geo('beam', new THREE.BoxGeometry(.14, .14, len), m); cube('dark', px + nx * 2.2 - .02, 1.0, pz + nz * 2.2 - .02, px + nx * 2.2 + .02, 3.0, pz + nz * 2.2 + .02, 16, 16, ''); }
  // the post mill's sails: four stocks across the front gable, each with its lattice of sail bars, turned a little off square
  if (b.role === 'windmill') { const [px, pz] = T(w / 2, 0), [nx, nz] = outward('f'), cx = px + nx * .35, cz = pz + nz * .35, cy = hOf(tall) + .1, L = 3.4, rot = nx ? Math.PI / 2 : 0;
    geo('beam', new THREE.CylinderGeometry(.12, .12, .5, 8).rotateX(Math.PI / 2).rotateY(rot), new THREE.Matrix4().makeTranslation(cx, cy, cz));
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + .35, m = new THREE.Matrix4().makeRotationY(rot).multiply(new THREE.Matrix4().makeRotationZ(a));
      const stock = new THREE.BoxGeometry(.1, L, .08).translate(0, L / 2 + .1, 0).applyMatrix4(m); geo('beam', stock, new THREE.Matrix4().makeTranslation(cx, cy, cz));
      const sail = new THREE.BoxGeometry(.62, L * .8, .02).translate(.36, L * .55 + .1, -.05).applyMatrix4(m); geo('cloth_linen', sail, new THREE.Matrix4().makeTranslation(cx, cy, cz)); }
    const [bx, bz] = T(w / 2, d); cube('beam', bx - .06, 0, bz - .06, bx + .06, hOf(1) * .9, bz + .06, 32, 32, ''); }
  // a market house's roof carries a clock cupola or a bell turret, or nothing (1920s rewrite panels 2-3 2027-01-01: one market-house model in every town)
  if (b.role === 'marketmark' && !snow && roofs.length) { const mv = (((b.x0 | 0) * 5 + (b.y0 | 0) * 11) % 3 + 3) % 3, R0 = roofs.reduce((a, q) => (q.X1 - q.X0) * (q.Z1 - q.Z0) > (a.X1 - a.X0) * (a.Z1 - a.Z0) ? q : a), cx = (R0.X0 + R0.X1) / 2, cz = (R0.Z0 + R0.Z1) / 2, ty = R0.top(cx, cz) - .1, M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    if (mv === 1) { cube('wood', cx - .32, ty, cz - .32, cx + .32, ty + .75, cz + .32, 32, 32, 'b'); for (const [nx, nz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { geo('plaster_white', new THREE.CylinderGeometry(.18, .18, .02, 14).rotateX(Math.PI / 2).rotateY(nx ? Math.PI / 2 : 0), M4(cx + nx * .33, ty + .45, cz + nz * .33)); }
      geo(rk, new THREE.ConeGeometry(.5, .6, 4).rotateY(Math.PI / 4), M4(cx, ty + 1.05, cz)); geo('gold', new THREE.CylinderGeometry(.015, .015, .45, 6), M4(cx, ty + 1.55, cz)); towered = true; }
    else if (mv === 2) { for (const [a2, c2] of [[-.25, -.25], [.25, -.25], [-.25, .25], [.25, .25]]) cube('wood', cx + a2 - .04, ty, cz + c2 - .04, cx + a2 + .04, ty + .7, cz + c2 + .04, 16, 16, ''); geo('iron', new THREE.SphereGeometry(.14, 10, 8), M4(cx, ty + .5, cz));
      geo(rk, new THREE.CylinderGeometry(0, .45, .5, 8), M4(cx, ty + .95, cz)); geo('gold', new THREE.BoxGeometry(.3, .02, .06), M4(cx, ty + 1.3, cz)); towered = true; } }
  return { entries, h0, top: tall };
}

// a market cross: stepped base, shaft and head (no inside)
export function buildCross(b, X) {
  const { cube, geo, THREE, solids } = X, cx = b.x0 + b.W / 2, cz = b.y0 + b.H / 2;
  const k = X.kitName;
  if (X.era === 'twenties') { // the war memorial (1920s panel 2026-12-31: every town of 1920-25 raised one on its square): three steps, a tall pier, a cross on top, wreaths
    for (let s2 = 0; s2 < 3; s2++) { const r = 1.05 - s2 * .25; cube('ashlar', cx - r, s2 * .16, cz - r, cx + r, (s2 + 1) * .16, cz + r, 64, 64, 'b'); }
    cube('ashlar', cx - .34, .48, cz - .34, cx + .34, 1.1, cz + .34, 64, 64, 'b'); cube('stone', cx - .4, 1.1, cz - .4, cx + .4, 1.2, cz + .4, 32, 32, '');
    cube('ashlar', cx - .2, 1.2, cz - .2, cx + .2, 3.1, cz + .2, 64, 64, 'b'); cube('ashlar', cx - .06, 3.1, cz - .06, cx + .06, 3.75, cz + .06, 64, 64, ''); cube('ashlar', cx - .24, 3.42, cz - .06, cx + .24, 3.54, cz + .06, 64, 64, '');
    for (const [dx, dz] of [[0, -.35], [0, .35], [-.35, 0], [.35, 0]]) geo('cloth_red', new THREE.TorusGeometry(.11, .04, 5, 10), new THREE.Matrix4().makeTranslation(cx + dx * 1.01, .8, cz + dz * 1.01));
    solids.push([cx - 1.1, cz - 1.1, cx + 1.1, cz + 1.1]); return; }
  // the Viking north, Arabian Nights and the Pirate Isles raise no market cross (Pixelforge round 14: a stone cross by an Arabian bazaar):
  // a carved rune stone on a low cairn, a sabil (a public fountain under a little dome), a pillory on a plank stage
  if (k === 'norse') { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    for (const [dx, dz, r] of [[-.35, -.2, .32], [.3, -.25, .28], [-.2, .3, .26], [.35, .28, .3], [0, 0, .36]]) geo('stone', new THREE.DodecahedronGeometry(r, 0).scale(1, .55, 1), M4(cx + dx, r * .4, cz + dz));
    geo('stone', new THREE.BoxGeometry(.62, 2.1, .26), M4(cx, 1.3, cz)); geo('stone', new THREE.SphereGeometry(.31, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .5, .42), M4(cx, 2.35, cz));
    for (const sg of [-1, 1]) { const z = cz + sg * .132;   // the runic serpent band cut round each face, painted red as they were
      cube('cloth_red', cx - .25, .5, z - .006, cx - .19, 2.2, z + .006, 8, 8, ''); cube('cloth_red', cx + .19, .5, z - .006, cx + .25, 2.2, z + .006, 8, 8, ''); cube('cloth_red', cx - .25, 2.14, z - .006, cx + .25, 2.2, z + .006, 8, 8, ''); cube('cloth_red', cx - .1, .9, z - .006, cx + .1, .95, z + .006, 8, 8, ''); }
    solids.push([cx - .7, cz - .7, cx + .7, cz + .7]); return; }
  if (k === 'arabian') { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    cube('plaster_white', cx - .8, 0, cz - .8, cx + .8, 1.9, cz + .8, 64, 64, 'b'); cube('parapet', cx - .88, 1.9, cz - .88, cx + .88, 2.0, cz + .88, 32, 32, '');
    geo('plaster_white', new THREE.CylinderGeometry(.62, .78, .25, 8), M4(cx, 2.12, cz)); geo('plaster_white', new THREE.SphereGeometry(.62, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), M4(cx, 2.24, cz)); geo('lead', new THREE.ConeGeometry(.05, .4, 6), M4(cx, 3.0, cz));
    for (const [fx, fz, al] of [[0, -.81, 1], [0, .81, 1], [-.81, 0, 0], [.81, 0, 0]]) { const w = al ? .3 : .02, d = al ? .02 : .3;   // on each face a pointed arch with a bronze spout and a stone basin below it
      cube('dark', cx + fx - w, .55, cz + fz - d, cx + fx + w, 1.35, cz + fz + d, 16, 16, ''); geo('dark', new THREE.CylinderGeometry(.3, .3, .04, 10, 1, false, 0, Math.PI).rotateX(Math.PI / 2).rotateY(al ? 0 : Math.PI / 2), M4(cx + fx, 1.35, cz + fz));
      cube('lead', cx + fx * 1.03 - .03, .9, cz + fz * 1.03 - .03, cx + fx * 1.03 + .03, .96, cz + fz * 1.03 + .03, 8, 8, '');
      const ox = fx * 1.28, oz = fz * 1.28; cube('ashlar', cx + ox - (al ? .34 : .16), 0, cz + oz - (al ? .16 : .34), cx + ox + (al ? .34 : .16), .42, cz + oz + (al ? .16 : .34), 32, 32, 'b');
      cube('glass', cx + ox - (al ? .28 : .1), .41, cz + oz - (al ? .1 : .28), cx + ox + (al ? .28 : .1), .43, cz + oz + (al ? .1 : .28), 16, 16, ''); }
    solids.push([cx - 1.5, cz - 1.5, cx + 1.5, cz + 1.5]); return; }
  if (k === 'pirate') {
    cube('wood', cx - .9, 0, cz - .6, cx + .9, .3, cz + .6, 32, 32, 'b');   // a plank stage, the pillory's two posts and its hinged board with three holes, a whipping post beside it
    for (const dx of [-.55, .55]) cube('beam', cx + dx - .06, .3, cz - .06, cx + dx + .06, 2.0, cz + .06, 16, 16, '');
    cube('beam', cx - .7, 1.45, cz - .07, cx + .7, 1.75, cz + .07, 16, 16, ''); for (const dx of [-.3, 0, .3]) cube('dark', cx + dx - .06, 1.55, cz - .075, cx + dx + .06, 1.65, cz + .075, 8, 8, '');
    cube('beam', cx - .65, 2.0, cz - .08, cx + .65, 2.1, cz + .08, 16, 16, ''); cube('beam', cx + .72, .3, cz + .3, cx + .82, 1.5, cz + .4, 16, 16, ''); cube('iron', cx + .7, 1.2, cz + .28, cx + .84, 1.25, cz + .42, 8, 8, '');
    solids.push([cx - 1, cz - .7, cx + 1, cz + .7]); return; }
  // Joseon Korea: a pair of jangseung, the carved village guardian posts (the grim general in black, his consort in white),
  // each under a painted hat, a tall sotdae pole with a wooden bird beside them, a heap of offering stones at their feet
  if (k === 'korean') { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    for (const [dx, face] of [[-.42, 'dark'], [.42, 'plaster_white']]) {
      geo('wood', new THREE.CylinderGeometry(.17, .2, 2.3, 8), M4(cx + dx, 1.15, cz));
      cube(face, cx + dx - .16, 1.35, cz + .12, cx + dx + .16, 1.85, cz + .19, 16, 16, '');   // the painted face band
      cube('cloth_red', cx + dx - .1, 1.5, cz + .19, cx + dx + .1, 1.56, cz + .21, 8, 8, ''); cube('cloth_red', cx + dx - .06, 1.38, cz + .19, cx + dx + .06, 1.43, cz + .21, 8, 8, '');   // eyes and mouth
      geo('dark', new THREE.CylinderGeometry(.13, .26, .32, 8), M4(cx + dx, 2.44, cz)); }
    geo('wood', new THREE.CylinderGeometry(.04, .05, 3.6, 6), M4(cx + .05, 1.8, cz - .55)); cube('wood', cx - .12, 3.6, cz - .58, cx + .22, 3.7, cz - .52, 8, 8, ''); cube('wood', cx + .16, 3.66, cz - .57, cx + .24, 3.78, cz - .53, 8, 8, '');   // the sotdae and its bird
    for (const [dx, dz, r] of [[-.1, .45, .16], [.12, .5, .14], [0, .62, .12], [.02, .5, .1]]) geo('stone', new THREE.DodecahedronGeometry(r, 0), M4(cx + dx, r * .6, cz + dz));
    solids.push([cx - .7, cz - .7, cx + .7, cz + .7]); return; }
  // eastern: a stone lantern on its own low grey pedestal, not a white stepped plinth (eastern panel r7 2026-12-31)
  const ev = k === 'eastern' ? (((b.sd | 0) % 3) + 3) % 3 : 0;   /* dealt by the town seed (eastern panel r6 2027-01-01: the old tree in four squares of six, the lantern in none) */   // eastern rewrite panel 2 2027-01-01: the same lantern post in every square
  if (k === 'eastern' && ev === 1) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);   // a well: a square stone kerb, a windlass on two posts under a little tile roof, a bucket on the rim
    cube('stone', cx - .55, 0, cz - .55, cx + .55, .5, cz + .55, 32, 32, 'b'); cube('dark', cx - .38, .49, cz - .38, cx + .38, .51, cz + .38, 16, 16, '');
    for (const dx of [-.5, .5]) cube('beam', cx + dx - .04, .5, cz - .04, cx + dx + .04, 1.7, cz + .04, 16, 16, ''); geo('wood', new THREE.CylinderGeometry(.08, .08, 1, 8).rotateZ(Math.PI / 2), M4(cx, 1.25, cz));
    geo('roof_slate', new THREE.ConeGeometry(.95, .4, 4, 1).rotateY(Math.PI / 4).scale(1, 1, .7), M4(cx, 1.9, cz)); geo('wood', new THREE.CylinderGeometry(.13, .11, .22, 8), M4(cx + .42, .61, cz + .42));
    solids.push([cx - .7, cz - .7, cx + .7, cz + .7]); return; }
  if (k === 'eastern' && ev === 2) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);   // an old tree on a raised stone bed, a bronze incense burner on three legs before it
    cube('stone', cx - .9, 0, cz - .9, cx + .9, .4, cz + .9, 32, 32, 'b'); geo('wood', new THREE.CylinderGeometry(.18, .28, 1.8, 8), M4(cx, 1.3, cz - .1));
    for (const [dx, dy, dz, r] of [[0, 2.5, -.1, .9], [-.5, 2.2, .2, .6], [.5, 2.3, -.3, .65]]) geo(r > .7 ? 'fl_g' : 'boat_g', new THREE.IcosahedronGeometry(r, 1), M4(cx + dx, dy, cz + dz));
    for (const a of [0, 2.1, 4.2]) cube('iron', cx + Math.cos(a) * .15 - .02, .4, cz + 1.25 + Math.sin(a) * .15 - .02, cx + Math.cos(a) * .15 + .02, .62, cz + 1.25 + Math.sin(a) * .15 + .02, 16, 16, ''); geo('iron', new THREE.CylinderGeometry(.24, .18, .26, 10), M4(cx, .75, cz + 1.25));
    // (eastern panel r6: the burner read as a stool) a bronze ding: a deep round bowl, loop handles up from the rim, a domed lid with a knob, embers glowing, a stone step before it
    geo('iron', new THREE.CylinderGeometry(.34, .26, .42, 12), M4(cx, .95, cz + 1.25)); for (const sg of [-1, 1]) geo('gold', new THREE.TorusGeometry(.09, .025, 5, 10).rotateY(Math.PI / 2), M4(cx + sg * .28, 1.24, cz + 1.25));
    geo('iron', new THREE.SphereGeometry(.3, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .5, 1), M4(cx, 1.18, cz + 1.25)); geo('gold', new THREE.SphereGeometry(.06, 8, 6), M4(cx, 1.36, cz + 1.25)); geo('lamp', new THREE.CylinderGeometry(.27, .27, .02, 12), M4(cx, 1.165, cz + 1.25));
    cube('stone', cx - .45, 0, cz + 1.7, cx + .45, .12, cz + 1.95, 16, 16, ''); X.addLight?.(cx, 1.3, cz + 1.25, X.day ? 0 : 1.6, 4, 0xff9040, 1);
    solids.push([cx - 1, cz - 1, cx + 1, cz + 1.7]); return; }
  if (k === 'eastern') { cube('stone', cx - .5, 0, cz - .5, cx + .5, .14, cz + .5, 32, 32, 'b'); cube('stone', cx - .3, .14, cz - .3, cx + .3, .54, cz + .3, 32, 32, 'b'); }
  else if (!k) for (let s2 = 0; s2 < 3; s2++) { const r = 1 - s2 * .25; cube('ashlar', cx - r, s2 * .18, cz - r, cx + r, (s2 + 1) * .18, cz + r, 64, 64, 'b'); }
  // a modern square's centre: a fountain, a raised planter with a tree and benches round it, a statue on a plinth, or jets set flush in the paving (modern panels r3-r4 2027-01-01: the same basin in every square)
  else if (k === 'modern' && ((((b.x0 | 0) * 7 + (b.y0 | 0) * 13) % 4 + 4) % 4) === 1) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    cube('parapet', cx - 1.2, 0, cz - 1.2, cx + 1.2, .45, cz + 1.2, 32, 32, 'b'); cube('soil', cx - 1.08, .45, cz - 1.08, cx + 1.08, .5, cz + 1.08, 32, 32, '');
    geo('beam', new THREE.CylinderGeometry(.1, .14, 1.6, 8), M4(cx, 1.3, cz)); geo('fl_g', new THREE.SphereGeometry(.95, 10, 8), M4(cx, 2.4, cz)); geo('fl_g', new THREE.SphereGeometry(.6, 8, 6), M4(cx + .4, 2.9, cz - .2));
    for (const [dx, dz, al] of [[0, -1.55, 1], [0, 1.55, 1], [-1.55, 0, 0], [1.55, 0, 0]]) { const w = al ? .6 : .18, d = al ? .18 : .6; cube('wood', cx + dx - w, .32, cz + dz - d, cx + dx + w, .4, cz + dz + d, 16, 16, ''); cube('iron', cx + dx - w, 0, cz + dz - d, cx + dx + w, .32, cz + dz + d, 16, 16, ''); }
    solids?.push([cx - 1.3, cz - 1.3, cx + 1.3, cz + 1.3]); return; }
  else if (k === 'modern' && ((((b.x0 | 0) * 7 + (b.y0 | 0) * 13) % 4 + 4) % 4) === 2) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    cube('ashlar', cx - .55, 0, cz - .55, cx + .55, 1.1, cz + .55, 64, 64, 'b'); cube('ashlar', cx - .62, 1.1, cz - .62, cx + .62, 1.2, cz + .62, 32, 32, '');
    geo('copper', new THREE.CylinderGeometry(.16, .22, .9, 8), M4(cx, 1.65, cz)); geo('copper', new THREE.SphereGeometry(.13, 8, 6), M4(cx, 2.25, cz)); geo('copper', new THREE.BoxGeometry(.5, .12, .12), M4(cx, 1.95, cz));
    solids?.push([cx - .65, cz - .65, cx + .65, cz + .65]); return; }
  else if (k === 'modern' && ((((b.x0 | 0) * 7 + (b.y0 | 0) * 13) % 4 + 4) % 4) === 3) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
    cube('parapet', cx - 1.5, 0, cz - 1.5, cx + 1.5, .03, cz + 1.5, 32, 32, ''); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = cx - 1.1 + i * .73, z = cz - 1.1 + j * .73; geo('iron', new THREE.CylinderGeometry(.08, .08, .04, 8), M4(x, .04, z)); if ((i + j) % 2 === 0) geo('ice', new THREE.CylinderGeometry(.03, .06, .6 + ((i * 3 + j) % 3) * .25, 6), M4(x, .4, z)); } return; }
  else if (k === 'modern') { const M4 = (y) => new THREE.Matrix4().makeTranslation(cx, y, cz);   // a fountain: a round basin, a stem, a bowl and its jet
    geo('stone', new THREE.CylinderGeometry(1.35, 1.4, .42, 24), M4(.21)); geo('parapet', new THREE.TorusGeometry(1.32, .08, 6, 24).rotateX(Math.PI / 2), M4(.43)); geo('glass', new THREE.CylinderGeometry(1.22, 1.22, .04, 24), M4(.36));
    geo('stone', new THREE.CylinderGeometry(.14, .2, 1.1, 10), M4(.9)); geo('stone', new THREE.CylinderGeometry(.55, .18, .2, 16), M4(1.5)); geo('glass', new THREE.CylinderGeometry(.5, .5, .03, 16), M4(1.58));
    geo('ice', new THREE.CylinderGeometry(.025, .05, .7, 6), M4(1.95)); for (let a = 0; a < 6; a++) { const t = a * Math.PI / 3; geo('ice', new THREE.SphereGeometry(.05, 6, 4), new THREE.Matrix4().makeTranslation(cx + Math.cos(t) * .34, 1.66, cz + Math.sin(t) * .34)); } solids?.push([cx - 1.4, cz - 1.4, cx + 1.4, cz + 1.4]); return; }
  else { cube('stone', cx - .7, 0, cz - .7, cx + .7, .54, cz + .7, 32, 32, 'b'); cube('parapet', cx - .75, .5, cz - .75, cx + .75, .56, cz + .75, 32, 32, ''); }   // a plain plinth: the stepped market-cross base is a medieval thing   // the square's mark in a setting: a clock post, a neon pylon, a light obelisk, a salvage totem, a stone lantern
  if (k === 'modern') { cube('iron', cx - .08, .54, cz - .08, cx + .08, 2.9, cz + .08, 16, 16, ''); cube('iron', cx - .34, 2.9, cz - .14, cx + .34, 3.55, cz + .14, 16, 16, '');
    cube('plaster_white', cx - .3, 2.95, cz - .15, cx + .3, 3.5, cz + .15, 32, 32, ''); cube('iron', cx - .02, 3.2, cz + .15, cx + .02, 3.42, cz + .16, 16, 16, ''); cube('iron', cx - .02, 3.2, cz - .16, cx + .02, 3.42, cz - .15, 16, 16, ''); }
  else if (k === 'cyber') { cube('ashlar_dark', cx - .2, .54, cz - .2, cx + .2, 3.6, cz + .2, 64, 64, 'b'); for (const [dx, dz] of [[-.21, -.21], [.17, -.21], [-.21, .17], [.17, .17]]) cube('neon_cloth_teal', cx + dx, .7, cz + dz, cx + dx + .04, 3.5, cz + dz + .04, 16, 16, '');
    cube('iron', cx - .3, 3.6, cz - .3, cx + .3, 3.74, cz + .3, 16, 16, ''); cube('neon_cloth_red', cx - .31, 3.64, cz - .31, cx + .31, 3.68, cz + .31, 16, 16, ''); X.addLight?.(cx, 3.2, cz, X.day ? 0 : 3.5, 7, 0x40e8ff, 2); }
  else if (k === 'space' && ((b.x0 | 0) * 5 + (b.y0 | 0) * 11) % 3 === 1) { const M4 = (y) => new THREE.Matrix4().makeTranslation(cx, y, cz);   // a comms dish on its pedestal (space rewrite panel 2 2027-01-01: the same beacon in every plaza)
    geo('iron', new THREE.CylinderGeometry(.12, .16, 1.6, 8), M4(.54 + .8)); geo('plaster_white', new THREE.SphereGeometry(.85, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.5).rotateX(-.8), M4(2.35)); geo('iron', new THREE.CylinderGeometry(.03, .03, .8, 6).rotateX(-.8), new THREE.Matrix4().makeTranslation(cx, 2.55, cz + .25)); X.addLight?.(cx, 2.4, cz, X.day ? 0 : 2, 5, 0xff5040, 1); }
  else if (k === 'space' && ((b.x0 | 0) * 5 + (b.y0 | 0) * 11) % 3 === 2) { const M4 = (y) => new THREE.Matrix4().makeTranslation(cx, y, cz);   // the founders' memorial: a slab of hull plate on end, names cut in it, a ring of lamps
    cube('iron', cx - .45, .54, cz - .1, cx + .45, 2.6, cz + .1, 32, 32, 'b'); cube('lamp', cx - .35, 1.0, cz + .101, cx + .35, 2.2, cz + .11, 16, 16, ''); for (let a = 0; a < 6; a++) { const t = a * Math.PI / 3; X.geo('lamp', new THREE.SphereGeometry(.06, 6, 4), new THREE.Matrix4().makeTranslation(cx + Math.cos(t) * .85, .6, cz + Math.sin(t) * .85)); } }
  else if (k === 'space') { const { THREE: T3 } = X, M4 = (y) => new T3.Matrix4().makeTranslation(cx, y, cz);   // a holo beacon: a slim mast with lit rings and a glowing core
    X.geo('iron', new T3.CylinderGeometry(.06, .1, 3.4, 8), M4(.54 + 1.7)); for (const y of [1.4, 2.2, 3.0]) X.geo('lamp', new T3.TorusGeometry(.3 - y * .05, .03, 4, 16).rotateX(Math.PI / 2), M4(y)); X.geo('cloth_teal', new T3.SphereGeometry(.2, 12, 8), M4(4.05)); X.geo('glass', new T3.SphereGeometry(.3, 12, 8), M4(4.05)); X.addLight?.(cx, 3.4, cz, X.day ? 0 : 3.5, 7, 0xc8ecff, 2); }
  else if (k === 'scrap' && (X.sd | 0) % 3 === 1) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);   // the town's alarm (scrap panel r4 2027-01-01: the same signpost at the heart of every market): a gas bottle hung
    // as a gong from a girder gantry, a striker bar on a chain, a lamp on top, sandbags round the feet
    for (const sg of [-1, 1]) { cube('iron', cx + sg * .8 - .06, .54, cz - .06, cx + sg * .8 + .06, 2.7, cz + .06, 16, 16, ''); cube('iron', cx + sg * .8 - .06, .54, cz - .4, cx + sg * .8 + .06, .62, cz + .4, 16, 16, ''); }
    cube('iron', cx - .95, 2.7, cz - .08, cx + .95, 2.86, cz + .08, 16, 16, ''); cube('dark', cx - .02, 2.2, cz - .02, cx + .02, 2.7, cz + .02, 8, 8, '');
    geo('boat_r', new THREE.CylinderGeometry(.2, .2, 1.0, 12), M4(cx, 1.7, cz)); geo('boat_r', new THREE.SphereGeometry(.2, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M4(cx, 2.2, cz)); cube('dark', cx - .21, 1.5, cz - .21, cx + .21, 1.56, cz + .21, 8, 8, '');
    cube('iron', cx + .35, 1.4, cz - .03, cx + .4, 2.1, cz + .03, 8, 8, ''); cube('lamp', cx - .1, 2.86, cz - .1, cx + .1, 3.0, cz + .1, 16, 16, ''); X.addLight?.(cx, 3.1, cz, X.day ? 0 : 2.4, 5, 0xffa040, 2);
    for (const [dx, dz] of [[-1.2, .5], [-1.2, -.5], [1.2, .5], [1.2, -.5], [-.6, .85]]) cube('cloth_ochre', cx + dx - .25, 0, cz + dz - .15, cx + dx + .25, .28, cz + dz + .15, 16, 16, 'b'); }
  else if (k === 'scrap' && (X.sd | 0) % 3 === 2) { const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);   // the founders' totem: wheels, hubcaps and a car door welded up a pole, a steering wheel on top, rags tied on
    cube('iron', cx - .07, .54, cz - .07, cx + .07, 3.6, cz + .07, 16, 16, '');
    for (let i = 0; i < 4; i++) { const y = 1.0 + i * .6, g = new THREE.CylinderGeometry(.34 - i * .04, .34 - i * .04, .14, 12); if (i % 2) g.rotateX(Math.PI / 2); geo(i % 2 ? 'dark' : 'iron', g, M4(cx, y, cz)); }
    cube(['boat_b', 'boat_g', 'boat_r'][((b.x0 | 0) + (b.y0 | 0)) % 3], cx + .08, 1.2, cz - .3, cx + .14, 1.9, cz + .35, 16, 16, ''); geo('dark', new THREE.TorusGeometry(.28, .04, 6, 14).rotateX(Math.PI / 2), M4(cx, 3.62, cz));
    for (const [y, kk] of [[3.0, 'cloth_red'], [2.4, 'cloth_teal'], [1.6, 'cloth_ochre']]) cube(kk, cx + .07, y, cz - .02, cx + .5, y + .12, cz + .02, 16, 16, '');
    const bx = cx + 1.2, bz = cz - .6; geo('iron', new THREE.CylinderGeometry(.26, .24, .62, 12, 1, true), M4(bx, .31, bz)); geo('lamp', new THREE.CylinderGeometry(.24, .24, .02, 12), M4(bx, .58, bz)); X.addLight?.(bx, .9, bz, X.day ? 0 : 2.4, 5, 0xffa040, 2); }
  else if (k === 'scrap') { cube('iron', cx - .08, .54, cz - .08, cx + .08, 3.4, cz + .08, 16, 16, ''); for (const [y, dx, w, kk] of [[2.9, .1, .9, 'cloth_ochre'], [2.5, -.95, .85, 'cloth_red'], [2.1, .1, .7, 'cloth_teal']]) { cube(kk, cx + dx, y, cz - .03, cx + dx + w, y + .26, cz + .03, 32, 32, ''); cube('dark', cx + dx + .1, y + .1, cz + .03, cx + dx + w - .15, y + .15, cz + .04, 16, 16, ''); }   /* painted arms with a lettered stripe, not blank boards */
    cube('lamp', cx - .1, 3.4, cz - .1, cx + .1, 3.55, cz + .1, 16, 16, '');
    const M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), bx = cx + 1.25, bz = cz + .5;   // a burn barrel beside it, and tyres stacked round the foot
    geo('iron', new THREE.CylinderGeometry(.26, .24, .62, 12, 1, true), M4(bx, .31, bz)); geo('lamp', new THREE.CylinderGeometry(.24, .24, .02, 12), M4(bx, .58, bz)); X.addLight?.(bx, .9, bz, X.day ? 0 : 2.4, 5, 0xffa040, 2);
    // round the foot, by the town: oil drums and a crate, a water tank on a stand, or a salvaged car seat bench (scrap panels r19-r21 2026-12-31: the same ring of tyres round every signpost)
    const v = ((b.x0 | 0) * 7 + (b.y0 | 0) * 13) % 3;
    if (v === 0) { for (const [dx, dz, k] of [[-1.1, -.5, 'iron'], [-1.05, .2, 'cloth_red'], [-.4, -1.0, 'iron']]) geo(k, new THREE.CylinderGeometry(.22, .22, .62, 10), M4(cx + dx, .31, cz + dz)); cube('wood', cx + .7, 0, cz - 1.2, cx + 1.25, .5, cz - .7, 32, 32, 'b'); }
    else if (v === 1) { for (const [dx, dz] of [[-.95, -.95], [-.35, -.95], [-.95, -.35], [-.35, -.35]]) cube('iron', cx + dx - .03, 0, cz + dz - .03 - .4, cx + dx + .03, .7, cz + dz + .03 - .4, 16, 16, ''); geo('lead', new THREE.CylinderGeometry(.42, .42, .7, 12), M4(cx - .65, 1.05, cz - 1.05)); }
    else { cube('beam', cx - 1.4, 0, cz + .7, cx - 1.3, .4, cz + .8, 16, 16, ''); cube('beam', cx - .4, 0, cz + .7, cx - .3, .4, cz + .8, 16, 16, ''); cube('cloth_ochre', cx - 1.45, .4, cz + .6, cx - .25, .52, cz + 1.0, 32, 32, ''); cube('cloth_ochre', cx - 1.45, .52, cz + .95, cx - .25, .95, cz + 1.05, 32, 32, ''); } }
  else if (k === 'eastern') { cube('stone', cx - .12, .54, cz - .12, cx + .12, 1.6, cz + .12, 32, 32, ''); cube('stone', cx - .38, 1.6, cz - .38, cx + .38, 1.75, cz + .38, 32, 32, '');
    cube('lamp', cx - .22, 1.75, cz - .22, cx + .22, 2.2, cz + .22, 16, 16, ''); for (const [dx, dz] of [[-.26, -.26], [.18, -.26], [-.26, .18], [.18, .18]]) cube('stone', cx + dx, 1.75, cz + dz, cx + dx + .08, 2.2, cz + dz + .08, 32, 32, '');
    cube('roof_slate', cx - .52, 2.2, cz - .52, cx + .52, 2.36, cz + .52, 32, 32, ''); cube('roof_slate', cx - .3, 2.36, cz - .3, cx + .3, 2.5, cz + .3, 32, 32, ''); cube('stone', cx - .07, 2.5, cz - .07, cx + .07, 2.72, cz + .07, 32, 32, ''); }
  else { cube('ashlar', cx - .16, .54, cz - .16, cx + .16, 3.0, cz + .16, 64, 64, 'b'); cube('stone', cx - .26, 3.0, cz - .26, cx + .26, 3.18, cz + .26, 32, 32, '');
    cube('ashlar', cx - .07, 3.18, cz - .07, cx + .07, 3.75, cz + .07, 64, 64, ''); cube('ashlar', cx - .25, 3.42, cz - .07, cx + .25, 3.54, cz + .07, 64, 64, ''); }
  solids.push([cx - 1, cz - 1, cx + 1, cz + 1]);
}

// a tenter ground: rows of tenter frames (two rails on posts, the cloth hooked between them to dry stretched to size), gaps left
// between the frames and between the rows so the ground stays walkable; the tenterer's open drying shed on the building's own cells
export function buildTenter(b, X, cells) {
  const { cube, solids, snow } = X, has = new Set(cells.map(([x, y]) => x + ',' + y));
  const x0 = b.x0, z0 = b.y0, x1 = b.x0 + b.W, z1 = b.y0 + b.H;
  for (const [px, pz] of [[x0 + .1, z0 + .1], [x1 - .1, z0 + .1], [x0 + .1, z1 - .1], [x1 - .1, z1 - .1]]) cube('beam', px - .07, 0, pz - .07, px + .07, 1.6, pz + .07, 32, 32, '');
  cube(snow ? 'roof_snow' : 'roof_thatch', x0 - .15, 1.6, z0 - .15, x1 + .15, 1.78, z1 + .15, 64, 64, ''); cube('wood', x0 + .15, .9, z0 + .1, x1 - .15, 1.0, z0 + .2, 32, 32, '');
  solids.push([x0, z0, x1, z1]);
  if (!cells.length) return;
  const xs = cells.map((c) => c[0]), ys = cells.map((c) => c[1]), mx = Math.min(...xs), my = Math.min(...ys), MX = Math.max(...xs), MY = Math.max(...ys);
  const along = MX - mx >= MY - my, CL = ['cloth_linen', 'cloth_blue', 'cloth_red', 'cloth_linen', 'cloth_green', 'cloth_ochre'];
  const near = (x, y) => x >= x0 - 1 && x <= x1 && y >= z0 - 1 && y <= z1;   // keep the shed's sides clear
  const lines = along ? [...Array(MY - my + 1).keys()].map((k) => my + k).filter((y) => (y - my) % 2 === 1) : [...Array(MX - mx + 1).keys()].map((k) => mx + k).filter((x) => (x - mx) % 2 === 1);
  let ci = (b.id * 7) % CL.length;
  for (const L of lines) { let run = [];
    const flush = () => { if (run.length >= 2) { const a = run[0], e = run[run.length - 1] + 1, c = CL[ci++ % CL.length];
        if (along) { const z = L + .5; for (let t = a; t <= e; t++) cube('beam', t - .05, 0, z - .05, t + .05, 1.35, z + .05, 32, 32, ''); cube('beam', a, 1.25, z - .04, e, 1.35, z + .04, 32, 32, ''); cube('beam', a, .3, z - .04, e, .38, z + .04, 32, 32, ''); cube(c, a + .05, .38, z - .015, e - .05, 1.25, z + .015, 32, 32, ''); solids.push([a, z - .08, e, z + .08]); }
        else { const x = L + .5; for (let t = a; t <= e; t++) cube('beam', x - .05, 0, t - .05, x + .05, 1.35, t + .05, 32, 32, ''); cube('beam', x - .04, 1.25, a, x + .04, 1.35, e, 32, 32, ''); cube('beam', x - .04, .3, a, x + .04, .38, e, 32, 32, ''); cube(c, x - .015, .38, a + .05, x + .015, 1.25, e - .05, 32, 32, ''); solids.push([x - .08, a, x + .08, e]); } }
      run = []; };
    const lo = along ? mx : my, hi = along ? MX : MY;
    for (let t = lo; t <= hi + 1; t++) { const x = along ? t : L, y = along ? L : t, ok = t <= hi && has.has(x + ',' + y) && !near(x, y) && (t - lo) % 5 !== 4;   // a gap every fifth cell to walk through
      if (ok) run.push(t); else flush(); } }
}
