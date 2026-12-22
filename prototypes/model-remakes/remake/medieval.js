// Opus 5.6 remakes, medieval: castle, cathedral, windmill, ruined abbey. Same signatures and footprints as the originals.
import { THREE, PI, at, box, cyl, spire, solid, lathe, bar, lerp3, wall, lancet, surround, slab, roof, flag, lump } from './kit6.js';
const R_ = (w, k) => (w ? 'roof_snow' : k), GLASS = '#26303e', LIT = '#4a3a28!e', DARK = '#15131a';

// ---------------------------------------------------------------- castle
// a round tower: battered foot, shaft, corbelled fighting top with merlons, a flared cone set inside them
function drum(K, F, x, z, r, h, winter, { roofed = true, slits = 0, face = 0 } = {}) {
  const f = at(F, x, 0, z);
  lathe(K, f, 'towerstone', [[r * 1.28, -.06], [r * 1.04, .16], [r, .18], [r * .97, h - .1]], 14);
  lathe(K, f, 'limestone', [[r * .97, h * .56], [r * 1.05, h * .56 + .012], [r * 1.05, h * .56 + .03], [r * .97, h * .56 + .04]], 14);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; box(K, at(f, 0, 0, 0, 0, a), 'limestone', .028, .06, .06, 0, h - .13, r * 1.02); }
  lathe(K, f, 'wallstone', [[r * .97, h - .08], [r * 1.24, h - .07], [r * 1.24, h + .05], [r * 1.08, h + .05], [r * 1.08, h - .02], [0, h - .02]], 14);
  for (let i = 0; i < 9; i++) box(K, at(f, 0, 0, 0, 0, i / 9 * 2 * PI), 'wallstone', r * .42, .065, r * .17, 0, h + .05, r * 1.15);
  if (roofed) { lathe(K, f, R_(winter, 'roof_slate'), [[r * 1.1, h + .07], [r * .84, h + .17], [r * .4, h + .4], [0, h + .68]], 14); cyl(K, f, 'iron', .008, .005, .13, 0, h + .65, 0, 4); lathe(K, f, '#c8a848', [[0, -.018], [.018, 0], [0, .018]], 6, 0, 0, 0, h + .71); }
  for (let i = 0; i < slits; i++) box(K, at(f, 0, 0, 0, 0, face + (i - (slits - 1) / 2) * .8), DARK, .022, .1, .02, 0, h * .66, r * .975);
}
// a stretch of curtain wall along x, outside to +z: sloped foot, parapet with loops on the outer edge, a planked walk behind
function curtain(K, F, L, h) {
  slab(K, F, 'wallstone', [-L / 2, -.06, .15], [L / 2, -.06, .15], [L / 2, .17, .085], [-L / 2, .17, .085], .06);
  box(K, F, 'wallstone', L, h + .05, .17, 0, -.05, 0); box(K, F, 'limestone', L, .022, .2, 0, h - .03, 0);
  box(K, F, 'wallstone', L, .06, .045, 0, h, .07); box(K, F, 'board', L, .012, .16, 0, h, -.05);
  const n = Math.max(2, Math.round(L / .15)); for (let i = 0; i < n; i++) { const x = -L / 2 + (i + .5) * L / n; box(K, F, 'wallstone', L / n * .56, .075, .045, x, h + .06, .07); box(K, F, 'limestone', L / n * .62, .012, .055, x, h + .135, .07); }
  for (let i = 0; i < Math.floor(L / .4); i++) box(K, F, DARK, .02, .09, .01, -L / 2 + (i + .5) * L / Math.floor(L / .4), h * .48, .086);
}
export function castle(K, F, sz, big, rank, winter) {
  // on a small plot the whole castle shrinks, so its towers and gate keep their proportions
  if (sz < 1.5) return castle(K, at(F, 0, 0, 0, 0, 0, 0, sz / 1.7), 1.7, big, rank, winter);
  const H = sz / 2, wh = big ? .6 : .48, tr = big ? .2 : .16, gw = big ? .2 : .16, slate = R_(winter, 'roof_slate');
  // the ward: worn paving inside the walls
  box(K, F, winter ? 'roof_snow' : 'cobble', sz - .1, .03, sz - .1, 0, -.03, 0);
  const seg = H - gw * 1.9;
  curtain(K, at(F, -(H + gw * 1.9) / 2, 0, H), seg, wh); curtain(K, at(F, (H + gw * 1.9) / 2, 0, H), seg, wh);
  curtain(K, at(F, H, 0, 0, 0, PI / 2), sz, wh); curtain(K, at(F, -H, 0, 0, 0, -PI / 2), sz, wh); curtain(K, at(F, 0, 0, -H, 0, PI), sz, wh);
  drum(K, F, -H, H, tr, wh + .26, winter, { slits: 2, face: -.4 }); drum(K, F, H, H, tr, wh + .26, winter, { slits: 2, face: .4 });
  drum(K, F, -H, -H, tr * 1.05, wh + .5, winter, { slits: 1, face: -.6 }); drum(K, F, H, -H, tr * 1.05, wh + .4, winter, { slits: 1, face: .6 });
  // gatehouse: twin drums, a deep pointed gate with its portcullis half up, a chamber over it
  const G = at(F, 0, 0, H), gh = wh + .22;
  for (const s of [-1, 1]) drum(K, G, s * gw * 1.25, .05, gw * .72, gh + .1, winter, { roofed: false, slits: 1, face: s * .3 });
  wall(K, at(G, 0, 0, .0), 'wallstone', [[-gw, gh], [gw, gh]], .3, [{ x: 0, y: -.03, w: gw * 1.15, h: wh * .62 }], -.05);
  surround(K, G, 'limestone', 0, -.03, .15, gw * 1.15, wh * .62, .025, .02); box(K, G, DARK, gw * 1.2, wh * .62, .02, 0, -.03, -.1);
  for (let i = -2; i <= 2; i++) box(K, G, 'iron', .012, wh * .4, .012, i * gw * .22, wh * .2, .09); for (let i = 0; i < 3; i++) box(K, G, 'iron', gw * 1.1, .01, .01, 0, wh * (.24 + i * .12), .092);
  for (let i = 0; i < 3; i++) box(K, G, 'wallstone', gw * .4, .075, .05, (i - 1) * gw * .72, gh, .13);
  box(K, G, rank >= 4 ? 'cloth_red' : 'cloth_teal', gw * .55, .2, .012, 0, wh * .72, .158); box(K, G, '#d8b850', gw * .22, .06, .008, 0, wh * .72 + .07, .166);
  box(K, G, 'cobble', gw * 1.5, .02, .34, 0, -.008, .3);   // a cobbled apron before the gate
  // the keep: clasping corner turrets, string courses, tall windows, a steep roof behind the parapet
  const kw = big ? .82 : .55, kd = kw * .86, kh = big ? 1.5 : 1.05, k = at(F, big ? -.2 : -.1, 0, big ? -.26 : -.15);
  slab(K, k, 'wallstone', [-kw / 2 - .1, -.05, kd / 2 + .1], [kw / 2 + .1, -.05, kd / 2 + .1], [kw / 2, .24, kd / 2], [-kw / 2, .24, kd / 2], .08);
  for (const s of [-1, 1]) slab(K, at(k, 0, 0, 0, 0, s * PI / 2), 'wallstone', [-kd / 2 - .1, -.05, kw / 2 + .1], [kd / 2 + .1, -.05, kw / 2 + .1], [kd / 2, .24, kw / 2], [-kd / 2, .24, kw / 2], .08);
  box(K, k, 'wallstone', kw, kh + .05, kd, 0, -.05, 0);
  for (const y of [.42, kh - .2]) box(K, k, 'limestone', kw + .03, .022, kd + .03, 0, kh * (y < 1 && y === .42 ? .4 : 1) - (y === .42 ? 0 : .16), 0);
  box(K, k, 'wallstone', kw + .09, .1, kd + .09, 0, kh - .04, 0); for (let s = 0; s < 4; s++) { const e = at(k, 0, 0, 0, 0, s * PI / 2), l = s % 2 ? kd : kw, dd = (s % 2 ? kw : kd) / 2 + .03, n = 5; for (let i = 0; i < n; i++) box(K, e, 'wallstone', l / n * .55, .075, .045, -l / 2 + (i + .5) * l / n, kh + .06, dd); for (let i = 0; i < 9; i++) box(K, e, 'limestone', .024, .045, .04, -l / 2 + (i + .5) * l / 9, kh - .085, dd - .01); }
  for (const sx of [-1, 1]) for (const s2 of [-1, 1]) { const x = sx * kw / 2, z = s2 * kd / 2, t = kh + (sx < 0 && s2 < 0 ? .42 : .14); box(K, k, 'wallstone', .17, t + .05, .17, x, -.05, z); box(K, k, 'limestone', .2, .025, .2, x, t, z);
    lathe(K, k, slate, [[.15, t + .02], [.1, t + .1], [0, t + .34]], 4, x, z, PI / 4); lathe(K, k, '#c8a848', [[0, -.016], [.014, 0], [0, .03]], 5, x, z, 0, t + .35); }
  roof(K, k, slate, kw * .8, kd * .8, kh + .04, big ? .36 : .26, .01, 'wallstone');
  for (let row = 0; row < (big ? 3 : 2); row++) for (let i = 0; i < 2; i++) { const x = (i - .5) * kw * .42, y = kh * (.2 + row * .25), lit = (row + i) % 2; for (const [e, dd] of [[k, kd / 2], [at(k, 0, 0, 0, 0, PI / 2), kw / 2]]) { lancet(K, e, lit ? LIT : GLASS, x, y, dd - .004, .06, .15); surround(K, e, 'limestone', x, y, dd - .002, .06, .15, .014, .018); } }
  // forebuilding: a covered stair up to the keep's door
  const fb = at(k, kw * .1, 0, kd / 2 + .11); for (let i = 0; i < 6; i++) box(K, fb, 'limestone', .05, .05 + i * .042, .14, .28 - i * .05, -.04, 0); box(K, fb, 'wallstone', .17, .42, .19, -.09, -.04, 0); roof(K, at(fb, -.09, 0, 0, 0, PI / 2), slate, .2, .18, .38, .12, .02, 'wallstone'); lancet(K, at(fb, -.09, 0, 0, 0, 0), DARK, 0, .2, .094, .07, .14);
  // the flag flies from the tall turret
  const fy = kh + .42 + .34; cyl(K, k, 'iron', .009, .006, .42, -kw / 2, fy - .02, -kd / 2, 5); flag(K, k, rank >= 4 ? 'cloth_red' : 'cloth_teal', -kw / 2, fy + .3, -kd / 2, .3, .16);
  if (!big) return;
  // great hall along the east wall: buttresses, tall lit windows, a louvre and a chimney
  const g = at(F, H - .36, 0, .06, 0, PI / 2), hl = .98, hd = .4, hh = .36; box(K, g, 'limestone', hl, hh + .05, hd, 0, -.05, 0); roof(K, g, slate, hl, hd, hh, .32, .04, 'limestone');
  const inn = at(g, 0, 0, 0, 0, PI); for (let i = 0; i < 4; i++) { const x = -hl / 2 + (i + .5) * hl / 4; lancet(K, inn, i === 1 ? DARK : LIT, x, i === 1 ? 0 : .09, hd / 2 - .004, .09, .22); surround(K, inn, 'ashlar', x, i === 1 ? 0 : .09, hd / 2 - .002, .09, .22, .014, .016); } for (let i = 0; i <= 4; i++) box(K, inn, 'ashlar', .04, hh * .82, .06, -hl / 2 + i * hl / 4, -.04, hd / 2 + .02);
  box(K, g, 'brick_a', .1, .5, .1, hl * .3, .34, -.1); box(K, g, 'limestone', .12, .02, .12, hl * .3, .83, -.1); box(K, g, 'board', .1, .1, .1, -.1, .64, 0); lathe(K, g, slate, [[.09, .73], [0, .83]], 4, -.1, 0, PI / 4);
  // stable lean-to on the west wall, hay, carts and the well
  const st = at(F, -H + .2, 0, .42, 0, PI / 2); slab(K, st, R_(winter, 'roof_brown'), [-.3, .2, .16], [.3, .2, .16], [.3, .33, -.1], [-.3, .33, -.1], .02); for (let i = 0; i < 4; i++) box(K, st, 'beam', .025, .23, .025, -.28 + i * .187, -.03, .13); box(K, st, 'wood', .58, .1, .02, 0, -.02, .1); box(K, st, '#c8a24a', .2, .08, .1, .1, -.02, 0);
  const w = at(F, .22, 0, .56); lathe(K, w, 'towerstone', [[.085, -.03], [.085, .07], [.06, .07], [.06, .03], [0, .03]], 8); for (const s of [-1, 1]) box(K, w, 'beam', .018, .2, .018, s * .08, -.02, 0); roof(K, w, R_(winter, 'roof_brown'), .2, .14, .17, .07, .01, null);
}

// ---------------------------------------------------------------- cathedral
const pinnacle = (K, F, x, y, z, s = .05, h = .16) => { box(K, F, 'limestone', s, h * .5, s, x, y, z); lathe(K, F, 'limestone', [[s * .85, 0], [0, h * .75]], 4, x, z, PI / 4, y + h * .5); };
function rose(K, F, y, z, r) { // a wheel window: glass, a stone ring and twelve spokes
  const f = at(F, 0, y, z, PI / 2); lathe(K, f, '#5a3a5e!e', [[r, 0], [r, .012], [0, .012]], 16); lathe(K, f, 'limestone', [[r * 1.18, 0], [r * 1.18, .03], [r * .96, .03], [r * .96, 0]], 16); lathe(K, f, 'limestone', [[r * .28, 0], [r * .28, .024], [0, .024]], 8);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI; bar(K, f, 'limestone', [Math.cos(a) * r * .25, .016, Math.sin(a) * r * .25], [Math.cos(a) * r, .016, Math.sin(a) * r], .01); }
}
export function church(K, F, w, d, big, rank, winter) {
  if (!big) return parish(K, F, w, d, winter);
  if (w < 1.1) return parish(K, F, w, d, winter, 'roof_slate');   // too small a plot for the full church to read on the map
  if (w < 1.5) { const k = w / 1.5; return church(K, at(F, 0, 0, 0, 0, 0, 0, k), 1.5, Math.max(.52, Math.min(.66, d / k)), true, rank, winter); }
  const S = 'limestone', slate = R_(winter, 'roof_slate'), nd = d * .5, ad = d * .27, nh = .82, ah = .4, tw = d * .4, x0 = -w / 2 + tw, x1 = w / 2 - .16, L = x1 - x0, cx = x0 + L * .62;
  box(K, F, 'pave', w + .1, .05, d + .22, 0, -.05, 0);
  // nave, aisles under real lean-to roofs
  box(K, F, S, L, nh + .05, nd, (x0 + x1) / 2, -.05, 0); roof(K, at(F, (x0 + x1) / 2, 0, 0), slate, L, nd, nh, .34, .03, S);
  for (const s of [-1, 1]) { const f = at(F, (x0 + x1) / 2, 0, 0, 0, s < 0 ? PI : 0), zz = nd / 2 + ad; box(K, f, S, L, ah + .05, ad, 0, -.05, nd / 2 + ad / 2); slab(K, f, slate, [-L / 2, ah - .01, zz + .03], [L / 2, ah - .01, zz + .03], [L / 2, ah + .15, nd / 2 - .005], [-L / 2, ah + .15, nd / 2 - .005]);
    box(K, f, 'ashlar', L + .01, .04, ad + .04, 0, -.02, nd / 2 + ad / 2); box(K, f, 'ashlar', L, .018, .02, 0, nh - .03, nd / 2 + .005);
    const n = Math.max(4, Math.round(L / .2)); for (let i = 0; i <= n; i++) { const x = -L / 2 + i * L / n, wx = x * (s < 0 ? -1 : 1) + (x0 + x1) / 2; if (Math.abs(wx - cx) < .17) continue;
      // pier, pinnacle and flying buttress up to the clerestory
      box(K, f, S, .05, ah + .16, .08, x, -.05, zz + .035); pinnacle(K, f, x, ah + .1, zz + .035, .046, .15); bar(K, f, S, [x, ah + .1, zz + .02], [x, nh - .1, nd / 2], .028, .04);
      if (i === n || Math.abs(wx + (s < 0 ? -1 : 1) * L / n / 2 - cx) < .17) continue; const m = x + L / n / 2; lancet(K, f, i % 3 ? GLASS : LIT, m, .08, zz - .004, .075, .24); surround(K, f, 'ashlar', m, .08, zz - .002, .075, .24, .012, .014); lancet(K, f, i % 3 === 1 ? LIT : GLASS, m, ah + .2, nd / 2 - .004, .07, .19); surround(K, f, 'ashlar', m, ah + .2, nd / 2 - .002, .07, .19, .012, .014); } }
  // transept with a rose in each gable, the fleche over the crossing
  const tl = d + .16, td = .3; box(K, F, S, td, nh + .05, tl, cx, -.05, 0); const T = at(F, cx, 0, 0, 0, PI / 2); roof(K, T, slate, tl, td, nh, .34, .03, S);
  for (const s of [0, PI]) { const f = at(F, cx, 0, 0, 0, s), z = tl / 2; rose(K, f, nh * .72, z, .095); lancet(K, f, '#4a2c1c', 0, -.02, z - .004, .11, .24); surround(K, f, 'ashlar', 0, -.02, z - .002, .11, .24, .025, .03); for (const q of [-1, 1]) { box(K, f, S, .055, nh + .03, .055, q * td / 2, -.05, z); pinnacle(K, f, q * td / 2, nh - .02, z, .055, .22); } cyl(K, f, '#c8a848', .006, .006, .08, 0, nh + .34, z - .02, 4); }
  box(K, F, S, .16, .12, .16, cx, nh + .24, 0); lathe(K, F, slate, [[.13, 0], [.075, .08], [.03, .42], [0, .66]], 8, cx, 0, PI / 8, nh + .36); bar(K, F, '#d8b850', [cx, nh + 1.0, 0], [cx, nh + 1.12, 0], .01); bar(K, F, '#d8b850', [cx - .03, nh + 1.08, 0], [cx + .03, nh + 1.08, 0], .01);
  // apse: seven-sided, ringed with buttresses, a low ambulatory round it
  const ar = nd / 2; lathe(K, F, S, [[ar + ad * .75, -.05], [ar + ad * .75, ah * .82]], 12, x1, 0); lathe(K, F, slate, [[ar + ad * .75 + .025, ah * .8], [ar - .01, ah + .12]], 12, x1, 0); lathe(K, F, S, [[ar, .1], [ar, nh]], 12, x1, 0); lathe(K, F, slate, [[ar + .03, nh - .02], [0, nh + .33]], 12, x1, 0);
  for (let i = 0; i <= 6; i++) { const a = i / 6 * PI, f = at(F, x1, 0, 0, 0, a), r1 = ar + ad * .75; box(K, f, S, .045, ah + .08, .06, 0, -.05, r1 + .015); pinnacle(K, f, 0, ah + .03, r1 + .015, .04, .13); bar(K, f, S, [0, ah + .04, r1], [0, nh - .12, ar], .024, .034); if (i < 6) { const e = at(F, x1, 0, 0, 0, a + PI / 12); lancet(K, e, i % 2 ? LIT : GLASS, 0, .08, r1 * .965 - .002, .07, .19); lancet(K, e, GLASS, 0, ah + .2, ar * .965 - .002, .055, .17); } }
  // west front: twin towers with louvred belfries, corner pinnacles and stone spires, three portals under a rose
  const th = 1.12, tz = d / 2 - tw * .32; for (const s of [-1, 1]) { const f = at(F, -w / 2 + tw / 2, 0, s * tz), hh = th + (s > 0 ? 0 : .08); box(K, f, S, tw * .84, hh + .05, tw * .84, 0, -.05, 0);
    for (const y of [ah + .02, nh, hh - .02]) box(K, f, 'ashlar', tw * .84 + .035, .022, tw * .84 + .035, 0, y, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) { box(K, f, S, .055, hh, .055, a * tw * .42, -.05, b * tw * .42); pinnacle(K, f, a * tw * .42, hh - .04, b * tw * .42, .05, .2); }
    for (let i = 0; i < 4; i++) { const e = at(f, 0, 0, 0, 0, i * PI / 2); for (const q of [-1, 1]) { lancet(K, e, DARK, q * .045, nh + .05, tw * .42 - .004, .055, .2); for (let j = 0; j < 3; j++) box(K, e, 'ashlar', .055, .01, .012, q * .045, nh + .075 + j * .04, tw * .42); } lancet(K, e, GLASS, 0, ah + .1, tw * .42 - .004, .06, .22); surround(K, e, 'ashlar', 0, ah + .1, tw * .42 - .002, .06, .22, .012, .014); }
    lathe(K, f, slate, [[tw * .47, 0], [tw * .34, .1], [0, .78]], 8, 0, 0, PI / 8, hh); bar(K, f, '#d8b850', [0, hh + .76, 0], [0, hh + .87, 0], .009); }
  const W = at(F, -w / 2 + tw * .12, 0, 0, 0, -PI / 2); wall(K, W, S, [[-tz, nh + .02], [0, nh + .26], [tz, nh + .02]], .06, [], -.05); rose(K, W, nh * .78, .03, .1); for (const s of [-1, 0, 1]) { const x = s * tz, h = s ? .24 : .32, z = s ? .055 : .035; lancet(K, W, '#4a2c1c', x, -.02, z, s ? .09 : .13, h); surround(K, W, 'ashlar', x, -.02, z, s ? .09 : .13, h, .03, .035); }
  for (let i = 0; i < 3; i++) box(K, F, 'pave', .05, .015 * (3 - i), d * .9, -w / 2 - .025 - i * .04, -.04, 0);
}
function parish(K, F, w, d, winter, tiles = 'roof_brown') {
  const S = 'limestone', r = R_(winter, tiles), tw = .28, L = w - tw - .16, X = -w / 2 + tw + L / 2, h = .38;
  box(K, F, S, L, h + .05, d, X, -.05, 0); roof(K, at(F, X, 0, 0), r, L, d, h, d * .52, .04, S); box(K, F, S, .22, h * .8, d * .66, w / 2 - .08, -.05, 0); roof(K, at(F, w / 2 - .08, 0, 0), r, .22, d * .66, h * .72, d * .34, .03, S);
  for (const s of [0, PI]) { const f = at(F, s ? -X : X, 0, 0, 0, s), g = s ? at(F, X, 0, 0, 0, PI) : at(F, X, 0, 0), n = 3; for (let i = 0; i < n; i++) { const x = -L / 2 + (i + .5) * L / n; lancet(K, g, i % 2 ? GLASS : LIT, x, .1, d / 2 - .004, .06, .19); surround(K, g, 'ashlar', x, .1, d / 2 - .002, .06, .19, .012, .014); } for (let i = 0; i <= n; i++) box(K, g, S, .04, h * .8, .06, -L / 2 + i * L / n, -.05, d / 2 + .02); }
  const t = at(F, -w / 2 + tw / 2, 0, 0); box(K, t, S, tw, .95, tw, 0, -.05, 0); for (const y of [.45, .86]) box(K, t, 'ashlar', tw + .03, .02, tw + .03, 0, y, 0); for (let i = 0; i < 4; i++) { const e = at(t, 0, 0, 0, 0, i * PI / 2); lancet(K, e, DARK, 0, .6, tw / 2 - .004, .08, .18); surround(K, e, 'ashlar', 0, .6, tw / 2 - .002, .08, .18, .012, .014); }
  lathe(K, t, R_(winter, 'roof_slate'), [[tw * .78, 0], [tw * .5, .1], [0, .6]], 4, 0, 0, PI / 4, .9); lancet(K, t, '#4a2c1c', 0, -.02, tw / 2 - .002, .1, .19);
}

// ---------------------------------------------------------------- windmill
export function windmill(K, x, y, z, ang, winter) {
  const F0 = { m: new THREE.Matrix4().makeTranslation(x, y - .05, z), apply(g) { g.applyMatrix4(this.m); return g; } }, f = at(F0, 0, 0, 0, 0, ang), TH = R_(winter, 'roof_thatch');
  // stone base, a tapering eight-sided plastered smock with corner posts, a gallery on braces round it
  lathe(K, f, 'towerstone', [[.27, 0], [.25, .2], [.235, .22]], 8, 0, 0, PI / 8); lathe(K, f, 'plaster_white', [[.225, .22], [.15, .8]], 8, 0, 0, PI / 8);
  const P = (r, i) => { const a = PI / 8 + i / 8 * 2 * PI; return [Math.sin(a) * r, Math.cos(a) * r]; };
  for (let i = 0; i < 8; i++) { const [ax, az] = P(.226, i), [bx, bz] = P(.152, i), [gx, gz] = P(.36, i), [hx, hz] = P(.36, i + 1); bar(K, f, 'beam', [ax, .22, az], [bx, .8, bz], .018); bar(K, f, 'beam', [ax * 1.04, .1, az * 1.04], [gx * .94, .25, gz * .94], .016); bar(K, f, 'wood', [gx * .97, .26, gz * .97], [gx * .97, .36, gz * .97], .013); bar(K, f, 'wood', [gx * .97, .355, gz * .97], [hx * .97, .355, hz * .97], .012); bar(K, f, 'wood', [gx * .97, .31, gz * .97], [hx * .97, .31, hz * .97], .008); }
  lathe(K, f, 'board', [[.2, .245], [.365, .245], [.365, .265], [.2, .265]], 8, 0, 0, PI / 8);
  // door with steps, windows up the sides
  box(K, f, '#5a3620', .1, .16, .02, 0, 0, .245); box(K, f, 'beam', .13, .018, .03, 0, .16, .243); box(K, f, 'limestone', .15, .03, .08, 0, 0, .28);
  for (const [a, h] of [[0, .42], [PI / 4, .55], [-PI / 4, .4], [PI / 2, .42], [-PI / 2, .56]]) { const r = .225 - (h - .22) * .13, e = at(f, 0, 0, 0, 0, a); box(K, e, 'beam', .066, .09, .016, 0, h - .01, r * .924 - .005); box(K, e, a === 0 || a > .9 ? LIT : GLASS, .044, .066, .02, 0, h + .002, r * .924 - .005); }
  // the cap: a boat-shaped thatched hood over a timber curb, gable to the wind
  lathe(K, f, 'beam', [[.165, .79], [.175, .8], [.175, .835], [0, .835]], 8, 0, 0, PI / 8);
  const cap = new THREE.SphereGeometry(.182, 8, 5, 0, 2 * PI, 0, PI / 2); { const p = cap.attributes.position; for (let i = 0; i < p.count; i++) { const Z = p.getZ(i); p.setX(i, p.getX(i) * .92); p.setY(i, p.getY(i) * 1.4 + (Z > 0 ? Z * .22 : -Z * .05)); p.setZ(i, Z * 1.2); } } cap.translate(0, .825, 0); solid(K, f, TH, cap); box(K, f, 'wood_v', .15, .13, .03, 0, .835, .205); box(K, f, 'beam', .19, .018, .05, 0, .955, .215);
  // sails: a raked wheel of four lattice frames, canvas set on part of each, twisted a little to the wind
  const hub = at(f, 0, .9, .27, -.1); { const g = new THREE.CylinderGeometry(.026, .03, .15, 7); g.rotateX(PI / 2); g.translate(0, 0, -.03); solid(K, hub, 'beam', g); } box(K, hub, 'iron', .06, .06, .03, 0, -.03, .035);
  for (let i = 0; i < 4; i++) { const s = at(hub, 0, 0, .035, 0, 0, i * PI / 2 + .42), v = at(s, 0, 0, 0, 0, .22); bar(K, s, 'wood', [0, 0, 0], [0, .62, 0], .02);
    for (const e of [.022, .125]) bar(K, v, 'wood', [e, .12, 0], [e, .61, 0], .008); bar(K, v, 'wood', [-.045, .12, 0], [-.045, .61, 0], .008); for (let j = 0; j < 9; j++) bar(K, v, 'wood', [-.045, .125 + j * .06, 0], [.125, .125 + j * .06, 0], .007);
    const g = new THREE.BoxGeometry(.105, i % 2 ? .47 : .36, .006); g.translate(.072, .61 - (i % 2 ? .235 : .18), .009); solid(K, v, 'cloth_linen', g); bar(K, v, 'cloth_red', [.02, .612, .008], [.126, .612, .008], .018); }
  // tail pole and winch behind, sacks and a millstone by the door
  bar(K, f, 'beam', [0, .84, -.2], [0, .29, -.46], .022); for (const s of [-1, 1]) bar(K, f, 'wood', [s * .12, .84, -.14], [0, .33, -.44], .011);
  for (const [a, b, c] of [[.17, 0, .33], [.22, 0, .27], [.19, .05, .3]]) { const g = new THREE.IcosahedronGeometry(.036, 0); g.scale(1, .85, .8); g.translate(a, .025 + b, c); solid(K, f, 'cloth_linen', g); }
  { const g = new THREE.CylinderGeometry(.065, .065, .025, 10); g.rotateX(PI / 2 - .25); g.translate(-.17, .06, .29); solid(K, f, 'towerstone', g); }
}

// ---------------------------------------------------------------- ruined abbey
export function abbey(K, f, r) {
  const A = 'ashlar', L = 2.2, W = .9, z0 = -.2, IVY = ['#3e5a2c', '#4c6c34', '#2f4826'];
  const ivy = (F, x, y, h, w = .16) => { for (let i = 0; i < 22; i++) { const t = i / 22; lump(K, F, IVY[i % 3], x + (r() - .5) * w * (1.5 - t), y + t * h, .058, .034 + r() * .022, r, 1.2, 1.1, .3, 0); } };
  // the floor, grass coming through where slabs are gone
  for (let i = 0; i < 5; i++) for (let j = 0; j < 12; j++) if (r() < .62) box(K, f, 'pave', W / 5 - .012, .012, L / 12 - .012, -W / 2 + (i + .5) * W / 5, r() * .008 - .006, z0 - L / 2 + (j + .5) * L / 12);
  // nave walls: one run of masonry with open lancets, the broken top falling away to the west; the near side lies lower
  const side = (s) => { const F = at(f, s * W / 2, 0, z0, 0, s * PI / 2), tops = [], holes = [], n = 7, u = (t) => (s > 0 ? 1 - t : t);
    // x along the wall: the east end is at -s ... t runs 0 (east) to 1 (west)
    const prof = s > 0 ? [.92, .95, .9, .62, .66, .5, .24, .3, .2, .1, .14] : [.95, 1, .98, .96, 1, .8, .55, .62, .4, .42, .2]; const pts = [];
    for (let i = 0; i <= 28; i++) { const t = i / 28, k = t * 10, a = Math.floor(k), h = prof[a] + ((prof[a + 1] ?? prof[a]) - prof[a]) * (k - a); pts.push([(u(t) - .5) * L, Math.max(.06, h + (r() - .5) * .1 * (i % 2 ? 1 : .3))]); }
    pts.sort((a, b) => a[0] - b[0]); const hAt = (x) => { let m = 9; for (const [px, py] of pts) if (Math.abs(px - x) < .13) m = Math.min(m, py); return m; };
    for (let i = 0; i < n; i++) { const x = -L / 2 + (i + .5) * L / n, m = hAt(x); if (m > .72) holes.push({ x, y: .24, w: .14, h: .42 }); else if (m > .4) { for (const p of pts) if (Math.abs(p[0] - x) < .06) p[1] = .24 + r() * .03; } }
    wall(K, F, A, pts, .1, holes); for (const h of holes) { surround(K, F, 'limestone', h.x, h.y, .045, h.w, h.h, .022, .02); bar(K, F, 'limestone', [h.x, h.y, 0], [h.x, h.y + h.h - .04, 0], .014); bar(K, F, 'limestone', [h.x, h.y + h.h * .62, 0], [h.x - .05, h.y + h.h * .86, 0], .011); bar(K, F, 'limestone', [h.x, h.y + h.h * .62, 0], [h.x + .05, h.y + h.h * .86, 0], .011); }
    for (let i = 0; i <= n; i++) { const x = -L / 2 + i * L / n, h = Math.min(hAt(x) * .8, .62); if (h > .12) { box(K, F, A, .08, h, .12, x, 0, .09); slab(K, F, 'limestone', [x - .045, h - .01, .155], [x + .045, h - .01, .155], [x + .045, h + .07, .05], [x - .045, h + .07, .05], .015); } }
    ivy(F, -L * .1, .05, .4); ivy(F, L * .28, 0, .3); };
  side(1); side(-1);
  // the east gable, still whole to its cross: the great window with its tracery, nothing behind it but sky
  const e = at(f, 0, 0, z0 - L / 2); wall(K, e, A, [[-W / 2 - .06, .98], [-.3, 1.16], [-.12, 1.42], [0, 1.53], [.1, 1.42], [.2, 1.36], [.27, 1.18], [.38, 1.06], [W / 2 + .06, .84]], .12, [{ x: 0, y: .3, w: .5, h: .86 }]);
  surround(K, e, 'limestone', 0, .3, .05, .5, .86, .035, .03); for (const x of [-.125, 0, .125]) bar(K, e, 'limestone', [x, .3, 0], [x, .3 + (x ? .52 : .56), 0], .022); for (const x of [-.1875, -.0625, .0625, .1875]) for (const s of [-1, 1]) bar(K, e, 'limestone', [x + s * .0625, .74, 0], [x, .84, 0], .018);
  { const g = new THREE.TorusGeometry(.085, .013, 4, 12); g.translate(0, .97, 0); solid(K, e, 'limestone', g); } for (const s of [-1, 1]) { const g = new THREE.TorusGeometry(.05, .011, 4, 8); g.translate(s * .12, .87, 0); solid(K, e, 'limestone', g); box(K, e, A, .13, s < 0 ? .98 : .8, .16, s * (W / 2 + .06), 0, 0); } lathe(K, e, 'limestone', [[.09, 0], [0, .28]], 4, -W / 2 - .06, 0, PI / 4, .98); bar(K, e, 'limestone', [0, 1.5, 0], [0, 1.68, 0], .025); bar(K, e, 'limestone', [-.05, 1.62, 0], [.05, 1.62, 0], .025); ivy(e, .4, 0, .75, .2);
  // the west tower: a square stump broken on the diagonal, its arch and stair corner showing
  const T = at(f, -W / 2 - .12, 0, z0 + L / 2 + .12), q = .27; const jag = (a, b) => Array.from({ length: 9 }, (_, i) => [-q + i * q / 4, a + (b - a) * i / 8 + (i % 2 ? .035 : -.02) * (r() + .4)]);
  wall(K, at(T, 0, 0, q), 'towerstone', jag(.42, .95), .1, [{ x: .03, y: 0, w: .2, h: .36 }]); surround(K, at(T, 0, 0, q), 'limestone', .03, 0, .045, .2, .36, .025, .02); wall(K, at(T, q, 0, 0, 0, PI / 2), 'towerstone', jag(.95, 1.5), .1, [{ x: .02, y: .55, w: .12, h: .3 }]); wall(K, at(T, 0, 0, -q, 0, PI), 'towerstone', jag(1.5, .8), .1, []); wall(K, at(T, -q, 0, 0, 0, -PI / 2), 'towerstone', jag(.8, .42), .1, []);
  box(K, T, 'towerstone', .15, 1.42, .15, q, 0, -q); box(K, T, 'limestone', .17, .02, .17, q, .7, -q); box(K, T, 'board', .5, .02, .03, 0, .62, -.05, .2); ivy(at(T, 0, 0, q), -.19, 0, .36);
  // the cloister walk: paired shafts under pointed arches, two bays still up, the rest down in the grass
  const cxl = W / 2 + .55, bay = .32, C = at(f, cxl, 0, z0, 0, PI / 2); box(K, C, 'limestone', bay * 6 + .1, .05, .13, 0, -.01, 0);
  for (let i = 0; i <= 6; i++) { const x = (i - 3) * bay, up = i >= 2 && i <= 5, h = up ? .3 : .05 + r() * .16; for (const s of [-1, 1]) lathe(K, C, 'limestone', [[.032, .04], [.02, .06], [.02, h - .02], [.032, h]], 6, x, s * .035); if (up) box(K, C, 'limestone', .09, .03, .13, x, h, 0); }
  wall(K, C, A, [[-bay - .05, .56], [-bay * .4, .6], [0, .57], [bay, .6], [bay * 1.5, .58], [bay * 1.7, .45], [bay * 2.1, .4]], .09, [-.5, .5, 1.5].map((k) => ({ x: k * bay, y: .325, w: bay - .08, h: .19 })).slice(0, 2), .32);
  // what has come down: drums in a line where a column fell, heaps against the walls, a slab grave and headstones in long grass
  for (let i = 0; i < 4; i++) { const g = new THREE.CylinderGeometry(.052, .052, .1, 9); g.rotateZ(PI / 2); g.rotateY(.5 + (r() - .5) * .4); g.translate(-.2 + i * .13, .045, z0 + .55 + i * -.07); solid(K, f, 'limestone', g); }
  for (const [x, z, n] of [[W / 2 + .12, z0 + .5, 9], [-W / 2 + .15, z0 + .75, 8], [.1, z0 + L / 2 + .15, 7], [cxl, z0 - .75, 5], [.25, z0 - .85, 4], [-.62, z0 + L / 2 + .5, 6]]) for (let i = 0; i < n; i++) lump(K, f, i % 3 ? 'ashlar' : 'rubble', x + (r() - .5) * .34, .015, z + (r() - .5) * .3, .028 + r() * .045, r, 1.3, .8, 1, 0);
  for (let i = 0; i < 26; i++) { const x = (r() - .5) * 2.6, z = (r() - .5) * 2.9; lump(K, f, ['#5a7a34', '#6a8a3c', '#4a6a2e'][i % 3], x, .005, z, .03 + r() * .03, r, 1.2, .8, 1, 0); }
  for (const [x, z, t] of [[.72, .95, .1], [.95, .8, -.12], [.85, 1.12, .05], [.55, 1.15, -.06]]) { const h = at(f, x, 0, z, 0, t, t); wall(K, h, 'towerstone', [[-.045, .11], [-.025, .14], [.025, .14], [.045, .11]], .025, [], -.03); }
}
