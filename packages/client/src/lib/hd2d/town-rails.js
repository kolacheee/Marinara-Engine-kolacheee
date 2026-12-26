// @ts-nocheck
// town-rails.js: a real city's elevated railway in the 3D town: the track on its posts over the streets, the stations, and the
// trains that run along it. gen2/cityrail.js laid the lines over the drawn city; adapt.js hands each map the pieces on it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TRACK = .38, HALF = .8;   // each track's middle from the line's, and half the width of the deck

/** Raises the track, posts and stations of one map. `X` is the town builder's kit (cube, geo, group and the rest). */
export function buildRails(P, X) {
  const R = P.rails, { geo, group, hAt, at, busy, day } = X, lit = new THREE.Vector3(); if (!R) return [];
  const way = (x, z) => ['main', 'street', 'road', 'square', 'alley', 'lane', 'bridge', 'quay'].includes(at(Math.floor(x), Math.floor(z))), wet = (x, z) => ['river', 'sea', 'stream'].includes(at(Math.floor(x), Math.floor(z)));
  // a box in the line's own directions: u along it, v up, w to its right; its texture keeps the town's grain
  const frame = (a, b, ya, yb) => { const o = new THREE.Vector3(a[0], ya, a[1]), d = new THREE.Vector3(b[0] - a[0], yb - ya, b[1] - a[1]), len = d.length(); d.normalize(); const side = new THREE.Vector3(-d.z, 0, d.x).normalize(), up = new THREE.Vector3().crossVectors(side, d).normalize(); return { o, len, side, m: new THREE.Matrix4().makeBasis(d, up, side).setPosition(o) }; };
  const boxIn = (F, key, u0, v0, w0, u1, v1, w1) => { const L = u1 - u0, H = v1 - v0, W = w1 - w0, g = new THREE.BoxGeometry(L, H, W), uv = g.attributes.uv; [[W, H], [W, H], [L, W], [L, W], [L, H], [L, H]].forEach(([p, q], f) => { for (let i = f * 4; i < f * 4 + 4; i++) uv.setXY(i, uv.getX(i) * p * .5, uv.getY(i) * q * .5); });
    geo(key, g, F.m.clone().multiply(new THREE.Matrix4().makeTranslation((u0 + u1) / 2, (v0 + v1) / 2, (w0 + w1) / 2))); };
  const post = (key, x, z, top, r, foot) => { const y0 = hAt(x, z) - (wet(x, z) ? 1.2 : .1); if (top - y0 < .5) return; const g = new THREE.BoxGeometry(r * 2, top - y0, r * 2); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r, uv.getY(i) * (top - y0) * .5);
    group(() => { geo(key, g, new THREE.Matrix4().makeTranslation(x, (top + y0) / 2, z)); if (foot) geo('stone', new THREE.BoxGeometry(r * 2 + .12, .24, r * 2 + .12), new THREE.Matrix4().makeTranslation(x, y0 + .2, z)); });
    if (!wet(x, z)) X.solids.push([x - r, z - r, x + r, z + r]); };
  X.setLift(0);
  for (const t of R.track) { const ya = R.deck(t.a[0], t.a[1]), yb = R.deck(t.b[0], t.b[1]), F = frame(t.a, t.b, ya, yb), L = F.len, brick = t.kind === 'brick', steel = t.kind === 'steel', body = steel ? 'elsteel' : brick ? 'brick_old' : 'stone';
    if (steel) { // open to the sky between the ties, as those lines were: the street below lies in stripes of light
      for (let u = .12; u < L; u += .42) boxIn(F, 'eltie', u, -.06, -HALF, Math.min(L, u + .22), 0, HALF);
      for (const w of [-HALF - .06, HALF]) { boxIn(F, body, 0, -.42, w, L, .06, w + .06); boxIn(F, body, 0, -.45, w - .05, L, -.41, w + .11); }
      for (const w of [-TRACK, TRACK]) boxIn(F, body, 0, -.3, w - .04, L, -.06, w + .04); }
    else { boxIn(F, body, -.02, -.36, -HALF - .1, L + .02, 0, HALF + .1); for (const w of [-HALF - .1, HALF - .02]) boxIn(F, body, -.02, 0, w, L + .02, .3, w + .12);
      boxIn(F, 'path', 0, 0, -HALF, L, .03, HALF - .02); for (let u = .12; u < L; u += .5) for (const w of [-TRACK, TRACK]) boxIn(F, 'eltie', u, .03, w - .3, Math.min(L, u + .16), .05, w + .3); }
    for (const w of [-TRACK - .21, -TRACK + .18, TRACK - .21, TRACK + .18]) boxIn(F, 'iron', 0, steel ? 0 : .05, w, L, steel ? .05 : .1, w + .03);
    // the posts at the street's edges, one pair at the near end of every piece, never inside a house
    const off = Math.min(HALF - .02, Math.max(.45, t.free - .16)), r = steel ? .08 : .2, end = t.a, spots = [-1, 1].map((s) => [end[0] + F.side.x * off * s, end[1] + F.side.z * off * s]);
    spots.forEach(([x, z]) => { if ((way(x, z) || wet(x, z)) && !busy(x, z)) post(body, x, z, ya - .36, r, steel); });
    if (steel) boxIn(F, body, -.07, -.52, -HALF - .06, .07, -.3, HALF + .06);
    if (brick && L > 2) { // an arch from pier to pier on either side
      const s = new THREE.Shape(), n = 10, half = L / 2 - .2, rise = 1.1; s.moveTo(0, 0); s.lineTo(L, 0); s.lineTo(L, -rise - .36); s.lineTo(L - .2, -rise - .36); for (let i = 1; i < n; i++) { const q = i / n * Math.PI; s.lineTo(L / 2 + Math.cos(q) * half, -rise - .36 + Math.sin(q) * rise); } s.lineTo(.2, -rise - .36); s.lineTo(0, -rise - .36);
      for (const w of [-HALF - .1, HALF - .06]) { const g = new THREE.ExtrudeGeometry(s, { depth: .16, bevelEnabled: false }), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .5, uv.getY(i) * .5); geo(body, g, F.m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, w))); } } }
  const names = [];
  for (const s of R.stops) { const h = 3.4, a = [s.x - s.dx * h, s.y - s.dy * h], b = [s.x + s.dx * h, s.y + s.dy * h], F = frame(a, b, R.deck(...a), R.deck(...b)), L = F.len, wide = Math.min(1.36, Math.max(1.02, s.free - .04)), edge = TRACK + .32, steel = s.kind === 'steel';
    for (const sd of [-1, 1]) { const w = (p, q) => sd > 0 ? [p, q] : [-q, -p], [p0, p1] = w(edge, wide), [r0, r1] = w(wide - .05, wide);
      boxIn(F, 'floor', .2, .06, p0, L - .2, .22, p1); boxIn(F, steel ? 'elsteel' : 'stone', .2, -.2, p0, L - .2, .06, p1);
      for (const v of [.42, .62]) boxIn(F, 'elsteel', .2, v, r0, L - .2, v + .04, r1);   // the railing toward the street
      for (let u = .22; u < L; u += .9) boxIn(F, 'elsteel', u, .2, r0, Math.min(L, u + .04), .66, r1);
      group(() => { for (const u of [1.5, L / 2, L - 1.5]) { const [c0, c1] = w(wide - .1, wide - .03); boxIn(F, 'elsteel', u - .035, .2, c0, u + .035, 1.62, c1); } });
      { const [c0, c1] = w(edge - .06, wide + .1); boxIn(F, 'elroof', 1.1, 1.62, c0, L - 1.1, 1.7, c1); const [d0, d1] = w(edge - .08, edge - .04); boxIn(F, 'plaster_cream', 1.1, 1.52, d0, L - 1.1, 1.62, d1); }   // the canopy and its edge
      for (const u of [1.9, L - 1.9]) { const [c0, c1] = w((edge + wide) / 2 - .05, (edge + wide) / 2 + .05); boxIn(F, 'lamp', u - .05, 1.5, c0, u + .05, 1.6, c1); if (!day) { lit.set(u, 1.3, (c0 + c1) / 2).applyMatrix4(F.m); X.addLight(lit.x, lit.y, lit.z, 2.4, 5, undefined, 2); } } }
    // the stairs: from a platform's end down along the curb, at whichever corner there is a street under them and no door
    let best = null; for (const sd of [-1, 1]) for (const e of [-1, 1]) { const ends = [], n = 4.2; let bad = 0; for (let k = 0; k <= 6; k++) { const u = L / 2 + e * (L / 2 - .2 + n * k / 6), w = sd * ((edge + wide) / 2 + .06), x = a[0] + s.dx * u + F.side.x * w, z = a[1] + s.dy * u + F.side.z * w; ends.push([x, z]); if (!way(x, z)) bad += 4; if (busy(x, z)) bad += k > 2 ? 3 : 1; } if (!best || bad < best.bad) best = { bad, sd, e, ends }; }
    if (best.bad < 8) { const [t0, t1] = [best.ends[0], best.ends[6]], y0 = R.deck(...t0) + .2, y1 = hAt(...t1), G = frame(t0, t1, y0, y0), n = 14, rise = (y0 - y1) / n, run = G.len / n;
      group(() => { for (let i = 0; i < n; i++) boxIn(G, 'eltie', i * run, -(i + 1) * rise, -.17, (i + 1) * run + .04, -(i + 1) * rise + .06, .17); });
      const slope = frame(t0, t1, y0, y1); group(() => { for (const w of [-.2, .17]) { boxIn(slope, 'elsteel', 0, -.14, w, slope.len, .04, w + .03); boxIn(slope, 'elsteel', 0, .5, w, slope.len, .54, w + .03); for (let u = .1; u < slope.len; u += .85) boxIn(slope, 'elsteel', u, 0, w, u + .03, .52, w + .03); } });
      { const mid = best.ends[3]; X.solids.push([Math.min(mid[0], t1[0]) - .17, Math.min(mid[1], t1[1]) - .17, Math.max(mid[0], t1[0]) + .17, Math.max(mid[1], t1[1]) + .17]); }
      names.push({ x: t1[0] - s.dx * -best.e * .6, y: t1[1] - s.dy * -best.e * .6, name: s.name }); }
    // its name over the street on both sides, white on dark, and over the platforms
    const sign = nameBoard(s.name); for (const sd of [-1, 1]) { for (const f of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(sign.w, .3), sign.m); m.position.set(L / 2, .42, sd * (wide + .03) + sd * f * .01).applyMatrix4(F.m); m.rotation.y = Math.atan2(F.side.x * sd * f, F.side.z * sd * f); X.props(m); } }
    names.push({ x: s.x, y: s.y, name: s.name }); }
  X.setLift(null);
  return names;
}

/** A station's enameled name board, drawn small and sharp like the town's other lettering. */
function nameBoard(name) { const c = document.createElement('canvas'), font = '700 13px "Arial Narrow", Arial, sans-serif'; let g = c.getContext('2d'); g.font = font; const w = Math.ceil(g.measureText(name.toUpperCase()).width) + 12; c.width = w; c.height = 20; g = c.getContext('2d'); g.fillStyle = '#e8e4d8'; g.fillRect(0, 0, w, 20); g.fillStyle = '#1c2a44'; g.fillRect(1, 1, w - 2, 18); g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f4f0e4'; g.fillText(name.toUpperCase(), w / 2, 11);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; return { w: w / 20 * .3, m: new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25, alphaTest: .01, roughness: .6 }) }; }

// ---------- the trains ----------
const CAR = 2.7, GAP = .14, CARS = 3, LONG = CARS * (CAR + GAP), SPEED = 6.5, DWELL = 6, RAMP = 1.6;
const LIVERY = { berlin: [0xb03c30, 0xf0c050], london: [0x8a4438, 0xe8d8b0], paris: [0x5a8464, 0xf0e8c8], tokyo: [0xb8bcc0, 0xc85a2c], osaka: [0xb8bcc0, 0xc04038], old: [0x7a6c3c, 0xe0c890], new: [0xb4b8bc, 0x3c5c94] };

/** The trains of the city's lines, for whichever map the party is on: they keep a timetable, so what passes overhead comes
 *  from somewhere and goes on past the edge of the picture. */
export function railTraffic({ seeThrough }) {
  let made = null, key = null; const pool = [], running = new Map();
  const plan = (R) => { made = []; R.lines.forEach((line, n) => { for (const back of [false, true]) { const pts = back ? line.pts.slice().reverse() : line.pts, cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const total = cum.at(-1); if (total < LONG * 2) continue;
      const along = (s) => { let best = [1e9, 0]; for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], l = cum[i] - cum[i - 1] || 1, ux = (pts[i][0] - ax) / l, uy = (pts[i][1] - ay) / l, t = Math.min(l, Math.max(0, (s.x - ax) * ux + (s.y - ay) * uy)), d = Math.hypot(ax + ux * t - s.x, ay + uy * t - s.y); if (d < best[0]) best = [d, cum[i - 1] + t]; } return best[1]; };
      const halts = line.stops.map(along).map((s) => Math.min(total, s + LONG / 2)).sort((a, b) => a - b).filter((s, i, all) => !i || s - all[i - 1] > LONG), legs = []; let t = 0, s0 = 0;
      for (const s1 of [...halts.filter((s) => s > 2 && s < total - 2), total]) { const D = s1 - s0, r = Math.min(RAMP, D / SPEED), T = D / SPEED + r; legs.push({ t, T, s0, D, r }); t += T + DWELL; s0 = s1; }
      made.push({ id: n + (back ? 'b' : 'a'), pts, cum, total, legs, time: t - DWELL, every: 75, phase: (n * 31 + (back ? 37 : 0)) % 75 }); } }); };
  const headAt = (L, t) => { let q = L.legs[0]; for (const leg of L.legs) if (leg.t <= t) q = leg; const u = Math.min(q.T, t - q.t), v = q.D / Math.max(.01, q.T - q.r); return q.s0 + (u < q.r ? v * u * u / (2 * q.r) : u < q.T - q.r ? v * (u - q.r / 2) : q.D - v * (q.T - u) ** 2 / (2 * q.r)); };
  const spot = (L, s) => { let i = 1; while (i < L.cum.length - 1 && L.cum[i] < s) i++; const k = (s - L.cum[i - 1]) / (L.cum[i] - L.cum[i - 1] || 1); return [L.pts[i - 1][0] + (L.pts[i][0] - L.pts[i - 1][0]) * k, L.pts[i - 1][1] + (L.pts[i][1] - L.pts[i - 1][1]) * k]; };
  let kit = null; const dress = (R) => { const [body, band] = LIVERY[R.city] && (R.year >= 1950) === ['tokyo', 'osaka'].includes(R.city) ? LIVERY[R.city] : LIVERY[R.year < 1950 ? 'old' : 'new'], old = R.year < 1950;
    const M = (c, o = {}) => seeThrough(new THREE.MeshStandardMaterial({ color: c, roughness: old ? .75 : .4, metalness: old ? .05 : .35, ...o })), parts = { body: [], band: [], glass: [], dark: [], lamp: [] };
    const box = (k, x, y, z, w, h, d) => parts[k].push(new THREE.BoxGeometry(w, h, d).translate(x, y, z)), W = .6;
    box('dark', 0, .12, 0, CAR - .1, .12, W - .12); for (const x of [-CAR / 2 + .5, CAR / 2 - .5]) box('dark', x, .09, 0, .6, .14, W - .04);
    box('body', 0, .36, 0, CAR, .36, W); box('band', 0, .555, 0, CAR + .01, .04, W + .015); box('body', 0, .93, 0, CAR, .1, W); for (const x of [-CAR / 2 + .03, CAR / 2 - .03]) box('body', x, .7, 0, .06, .4, W);
    box('glass', 0, .72, 0, CAR - .12, .34, W - .05); for (let i = 0; i <= 8; i++) box('body', -CAR / 2 + .06 + i * (CAR - .12) / 8, .72, 0, i % 4 === 0 ? .14 : .05, .34, W - .01);
    box('dark', 0, 1.0, 0, CAR + .06, .05, W + .06); if (old) { box('body', 0, 1.06, 0, CAR - .5, .09, W * .5); box('dark', 0, 1.12, 0, CAR - .4, .03, W * .58); } else for (const x of [-.7, .7]) box('dark', x, 1.06, 0, .5, .08, W * .6);
    for (const z of [-.16, .16]) box('lamp', CAR / 2 + .01, .3, z, .02, .07, .07);
    kit = { mat: { body: M(body), band: M(band), glass: M(0x3a4a60, { emissive: 0xffc070, emissiveIntensity: 0, roughness: .2 }), dark: M(old ? 0x5a4e48 : 0x5c6068), lamp: M(0xffe8b0, { emissive: 0xffe0a0, emissiveIntensity: 1.5 }) }, geo: Object.fromEntries(Object.entries(parts).map(([k, g]) => [k, mergeGeometries(g)])) }; };
  const train = () => { const free = pool.find((t) => !t.used); if (free) { free.used = true; return free; } const cars = Array.from({ length: CARS }, (_, i) => { const g = new THREE.Group(); for (const k of Object.keys(kit.geo)) if (k !== 'lamp' || i === 0) { const m = new THREE.Mesh(kit.geo[k], kit.mat[k]); m.receiveShadow = true; g.add(m); } return g; }); const t = { cars, used: true }; pool.push(t); return t; };
  const drop = (id) => { const t = running.get(id); running.delete(id); if (t?.set) { t.set.used = false; for (const c of t.set.cars) c.removeFromParent(); } };
  const clear = () => { for (const id of [...running.keys()]) drop(id); };
  return {
    /** Moves the trains to where the timetable has them at `clock` seconds; W is the map the party is on. */
    tick(W, clock, hour) { const R = W?.P?.rails; if (!R) { if (running.size) clear(); return; }
      if (key !== R.key) { clear(); pool.length = 0; plan(R); dress(R); key = R.key; }
      kit.mat.glass.emissiveIntensity = W.day ? .05 : 1.5; const px = W.lead.pos.x + R.ox, py = W.lead.pos.y + R.oy, near = (p, d) => Math.hypot(p[0] - px, (p[1] - py) * 1.3) < d, late = hour < 5;
      for (const L of made) { const now = clock + L.phase, first = Math.floor((now - L.time) / L.every); for (let k = Math.max(0, first); k * L.every <= now; k++) { const t = now - k * L.every, id = L.id + k; if (t > L.time) { drop(id); continue; }
          const s = headAt(L, t), here = [s, s - LONG].some((q) => near(spot(L, Math.min(L.total, Math.max(0, q))), 32)); let run = running.get(id); if (!here) { if (run) drop(id); continue; }
          if (!run) { const p = spot(L, s); // two lines on one track: the one that would run into the train before it stays away
            run = { head: p, set: (late && k % 3) || [...running.values()].some((o) => o.set && Math.hypot(o.head[0] - p[0], o.head[1] - p[1]) < LONG * 1.6 && o.way === L.id.at(-1)) ? null : train(), way: L.id.at(-1) }; running.set(id, run); }
          run.head = spot(L, s); if (!run.set) continue;
          run.set.cars.forEach((car, i) => { const f = s - i * (CAR + GAP), b = f - CAR; if (b < 0) { car.visible = false; return; } const A = spot(L, f), B = spot(L, b), dx = A[0] - B[0], dy = A[1] - B[1], l = Math.hypot(dx, dy) || 1, x = (A[0] + B[0]) / 2 - dy / l * TRACK - R.ox, y = (A[1] + B[1]) / 2 + dx / l * TRACK - R.oy, ya = R.deck(A[0] - R.ox, A[1] - R.oy), yb = R.deck(B[0] - R.ox, B[1] - R.oy);
            car.visible = true; if (car.parent !== W.root) W.root.add(car); car.position.set(x, (ya + yb) / 2 + .06, y); car.rotation.set(0, Math.atan2(-dy, dx), Math.atan2(ya - yb, l), 'YXZ'); }); } } },
    clear, get running() { return [...running.values()].filter((t) => t.set).map((t) => t.head); },
  };
}
