// @ts-nocheck
// Samurai Japan (kit variant 'japanese', over the wuxia family): a castle town below a white keep on battered stone walls,
// machiya rows along the street (dark lattice fronts, a low upper storey, a pent roof between the storeys, grey kawara
// gables), plastered townhouses under hip-and-gable roofs behind them, thatched farmhouses at the edge, a temple hall
// behind a vermilion torii, a roofed well and notice board on the square, and no town wall (castle towns had none).
import { box, gable, cyl, TD } from './kit.js';
import { frustum } from './styles.js';

const KAWARA = 'roof_etile_dark', THATCH = 'roof_thatch', WOOD = '#4a3a2e', WOOD_D = '#2e241e', PLASTER = '#e6e2d8', STONE = '#8e8a80', TORII = '#c8442c';
const SNOW = (winter, k) => (winter ? 'roof_snow' : k);
const SH = .2;   // a storey (the machiya's upper floor is lower still)

/** Hip-and-gable (irimoya): a hipped skirt from the eaves, a small gable on top with a dark wooden gable face. */
export function jRoof(K, F, key, w, d, y, winter, o = .05) {
  const turn = d > w * 1.02, RF = turn ? F.sub(0, 0, 0, Math.PI / 2) : F, W = turn ? d : w, D = turn ? w : d, k = SNOW(winter, key);
  const r1 = D * .2, tw = W * .78, td = D * .46;
  frustum(K, RF, k, W + o * 2, D + o * 2, tw, td, y, y + r1);
  gable(K, RF, k, tw, td, y + r1, 1.15, .02, WOOD_D);
  box(K, RF, '#34363a', tw + .02, .02, .025, 0, y + r1 + td / 2 * 1.15 - .008, 0);   // the ridge
}

/** A pent roof (hisashi) along one face: a thin slope of tile from the wall out over the street. */
function pent(K, F, key, w, y, z, winter, out = .07) {
  const g = frustum; g(K, F.sub(0, 0, z + out / 2), SNOW(winter, key), w + .02, out, w + .02, .004, y, y + .035);
}

/** Machiya on the street, plastered townhouses behind, thatched farmhouses (minka) at the edge. Front +z. */
function house(K, F, w, d, storeys, c) {
  const R = c.R, zone = c.zone ?? 1, z = d / 2;
  box(K, F, STONE, w + .02, .03, d + .02, 0, -.04, 0);   // the stone footing
  if (zone === 0) {   // machiya: long and narrow, gable to the side (hirairi), dark lattice front
    const up = storeys >= 2 || R() < .6, h = SH + (up ? SH * .62 : 0);
    box(K, F, WOOD, w, SH, d, 0, -.01, 0);
    const n = Math.max(6, Math.round(w / .025));
    for (let i = 0; i < n; i++) box(K, F, '#6a5240', .008, SH * .72, .008, -w / 2 + (i + .5) * w / n, .0, z + .004);   // koshi lattice
    box(K, F, WOOD_D, w, .02, .012, 0, SH * .72, z + .004);
    box(K, F, c.seed % 3 ? '#2a3a5a' : '#6a2a22', w * .22, SH * .38, .006, w * (c.seed % 2 ? .25 : -.25), SH * .34, z + .012);   // the noren over the shop door
    if (up) {
      box(K, F, PLASTER, w, SH * .62, d * .9, 0, SH - .01, -d * .05);
      for (let i = 0; i < 3; i++) box(K, F, WOOD_D, w * .16, SH * .22, .006, -w * .3 + i * w * .3, SH + SH * .2, z - d * .05 + .004);   // mushiko slits
      pent(K, F, KAWARA, w, SH - .02, z, c.winter);
      gable(K, F, SNOW(c.winter, KAWARA), w, d * .9, h - .01, .55, .04, PLASTER);
    } else gable(K, F, SNOW(c.winter, KAWARA), w, d, SH - .01, .6, .05, PLASTER);
    return;
  }
  if (zone === 2 && R() < .65) {   // minka: dark timber walls under a steep, deep thatched hip with a smoke gable
    const h = SH * 1.05;
    box(K, F, WOOD, w * .92, h, d * .9, 0, -.01, 0);
    for (const sx of [-1, 1]) box(K, F, PLASTER, w * .3, h * .5, .006, sx * w * .24, h * .3, d * .45 + .004);
    box(K, F, WOOD_D, w * .18, h * .8, .008, 0, -.01, d * .45 + .005);
    jRoof(K, F, THATCH, w * .92, d * .9, h - .01, c.winter, .08);
    if (R() < .5) for (let i = 0; i < 3; i++) box(K, F, '#a8a060', .12, .004, .4, w * .7 + i * .13, -.035, 0);   // a strip of paddy beside it
    return;
  }
  // a plastered townhouse: white walls on a dark timber skirt, a hip-and-gable roof, some behind a low wall
  const two = storeys >= 2 && R() < .4, h = SH * (two ? 1.75 : 1.05);
  box(K, F, PLASTER, w * .9, h, d * .85, 0, -.01, 0);
  box(K, F, WOOD, w * .9 + .006, h * .35, d * .85 + .006, 0, -.01, 0);
  for (const sx of [-1, 0, 1]) box(K, F, WOOD_D, .012, h, .012, sx * (w * .45 - .006), -.01, d * .425 + .002);
  box(K, F, '#d8d0bc', w * .3, SH * .5, .006, -w * .16, .04, d * .425 + .004); box(K, F, WOOD_D, w * .14, SH * .7, .008, w * .22, -.01, d * .425 + .004);
  if (two) pent(K, F, KAWARA, w * .9, SH, d * .425, c.winter, .05);
  jRoof(K, F, KAWARA, w * .9, d * .85, h - .01, c.winter, .05);
}

function zoneOf(dist, rank) { return dist < .5 + rank * .5 ? 0 : dist < 1.4 + rank * .7 ? 1 : 2; }
function lot(dist, rank, R) {
  const zone = zoneOf(dist, rank);
  return { zone, w: zone === 0 ? .26 + R() * .06 : .36 + R() * .1, d: zone === 0 ? .5 + R() * .1 : .42 + R() * .1, storeys: zone === 2 ? 1 : 1 + (R() < .5 ? 1 : 0),
    gap: zone === 0 ? .004 : zone === 1 ? .07 : .2, back: .03 };
}

/** The keep (tenshu) on a battered stone base, stacked white storeys each under its own dark roof, golden fish on the ridge,
 *  a corner turret (yagura) or two on the walls, the stone walls in a square about it. */
function castle(K, F, sz, big, rank, winter) {
  const s = sz * (big ? .62 : .5), bh = .2 + (big ? .08 : 0);
  // the outer walls: battered stone topped with white plaster walls under tile
  const L = Math.min(sz * .98, s * 1.9), wt = .06;
  for (const [x, z, w, d] of [[0, -L / 2, L, wt], [0, L / 2, L, wt], [-L / 2, 0, wt, L], [L / 2, 0, wt, L]]) {
    frustum(K, F.sub(x, 0, z), STONE, w + .06, d + .06, w, d, -.04, .12);
    box(K, F, PLASTER, w, .06, d, x, .12, z); frustum(K, F.sub(x, 0, z), SNOW(winter, KAWARA), w + .03, d + .03, w, .01, .18, .2);
  }
  box(K, F, STONE, .16, .16, wt + .04, 0, -.04, L / 2); box(K, F, WOOD_D, .1, .12, wt + .06, 0, -.04, L / 2);   // the gate
  for (const [x, z] of [[-L / 2, -L / 2], [L / 2, L / 2]]) { frustum(K, F.sub(x, 0, z), STONE, .3, .3, .24, .24, -.04, .16); box(K, F, PLASTER, .2, .14, .2, x, .16, z); jRoof(K, F.sub(x, 0, z), KAWARA, .2, .2, .3, winter, .04); }
  // the keep
  frustum(K, F, STONE, s + .12, s + .12, s * .82, s * .82, -.04, bh);
  let w = s * .8, y = bh; const tiers = big ? 4 : 3;
  for (let i = 0; i < tiers; i++) {
    const h = i === 0 ? .26 : .2;
    box(K, F, PLASTER, w, h, w * .86, 0, y, 0);
    for (const sz2 of [-1, 1]) for (let k = 0; k < 3; k++) box(K, F, WOOD_D, w * .12, h * .3, .006, -w * .3 + k * w * .3, y + h * .45, sz2 * (w * .43 + .002));
    if (i < tiers - 1) { frustum(K, F, SNOW(winter, KAWARA), w + .07, w * .86 + .07, w * .78, w * .66, y + h, y + h + .05);
      if (i % 2 === 0) gable(K, F.sub(0, 0, w * .4), SNOW(winter, KAWARA), w * .4, .14, y + h + .02, 1.2, .02, PLASTER);   // a gable on the roof's face (chidori)
      y += h + .04; w *= .78; }
    else { jRoof(K, F, KAWARA, w, w * .86, y + h, winter, .06); y += h; }
  }
  const top = y + w * .86 * .2 + w * .86 * .46 / 2 * 1.15;
  for (const sx of [-1, 1]) box(K, F, '#d8b040', .025, .04, .012, sx * w * .39, top - .01, 0);   // the golden fish (shachihoko)
}

/** The temple hall behind its torii: a broad irimoya roof on a raised floor, a veranda, a stone lantern pair. */
function church(K, F, w, d, big, rank, winter) {
  const W = Math.min(w * .7, big ? .9 : .7), D = W * .8, h = big ? .28 : .22;
  box(K, F, STONE, W + .14, .05, D + .14, 0, -.04, 0); box(K, F, '#6a5240', W + .06, .015, D + .06, 0, .01, 0);
  box(K, F, WOOD, W, h, D, 0, .02, 0);
  const n = Math.round(W / .09);
  for (let i = 0; i <= n; i++) cyl(K, F, '#7a3a28', .012, .012, h, -W / 2 + i * W / n, .02, D / 2 + .02, 6);
  box(K, F, '#d8d0bc', W * .8, h * .6, .006, 0, .05, D / 2 + .003);
  jRoof(K, F, big ? KAWARA : 'roof_brown', W, D, h + .02, winter, .12);
  // the torii and the approach
  const tz = D / 2 + .3, tw = .26;
  for (const sx of [-1, 1]) cyl(K, F, TORII, .014, .016, .24, sx * tw / 2, -.04, tz, 8);
  box(K, F, TORII, tw + .02, .02, .025, 0, .14, tz); box(K, F, '#2a2420', tw + .12, .025, .035, 0, .2, tz);
  box(K, F, STONE, .08, .006, .3, 0, -.036, D / 2 + .16);
  for (const sx of [-1, 1]) { box(K, F, STONE, .03, .06, .03, sx * .1, -.04, D / 2 + .1); box(K, F, STONE, .05, .02, .05, sx * .1, .02, D / 2 + .1); box(K, F, '#f0c878!e', .02, .018, .02, sx * .1, .04, D / 2 + .1); }
}

/** The magistrate's office (jin'ya): a long white hall with a dark skirt behind a roofed gate. */
function hall(K, F, w, d, winter) {
  const W = w * .8, D = d * .6, h = .24;
  box(K, F, STONE, W + .08, .04, D + .08, 0, -.04, 0);
  box(K, F, PLASTER, W, h, D, 0, 0, 0); box(K, F, WOOD, W + .006, h * .4, D + .006, 0, 0, 0);
  jRoof(K, F, KAWARA, W, D, h, winter, .08);
  const gz = d / 2 - .04; for (const sx of [-1, 1]) box(K, F, WOOD_D, .03, .16, .03, sx * .08, -.04, gz);
  gable(K, F.sub(0, 0, gz), SNOW(winter, KAWARA), .24, .08, .16, 1, .02);
}

/** The square: a well under a little roof and the notice board (kosatsu) of the lord's edicts. */
function centre(K, F, winter) {
  cyl(K, F, STONE, .06, .06, .06, -.1, -.04, 0, 10); cyl(K, F, '#2a3a4a', .045, .045, .005, -.1, .02, 0, 10);
  for (const sx of [-1, 1]) box(K, F, WOOD, .012, .16, .012, -.1 + sx * .06, -.04, 0);
  gable(K, F.sub(-.1, 0, 0), SNOW(winter, KAWARA), .16, .1, .12, 1, .02);
  for (const sx of [-1, 1]) box(K, F, WOOD_D, .012, .16, .012, .14 + sx * .07, -.04, .02);
  box(K, F, '#d8ccb0', .14, .06, .01, .14, .07, .02); gable(K, F.sub(.14, 0, .02), SNOW(winter, KAWARA), .18, .05, .13, 1.1, .015);
}

/** A ward gate (kido) where a street leaves town: two posts, a cross beam, a small tiled roof. */
function streetGate(K, F, winter, hw) {
  const w = Math.max(.2, hw * 2);
  for (const sx of [-1, 1]) box(K, F, WOOD_D, .03, .2, .03, sx * w / 2, -.04, 0);
  box(K, F, WOOD, w + .04, .025, .03, 0, .14, 0); gable(K, F, SNOW(winter, KAWARA), w + .06, .08, .17, 1, .02);
}

export const JAPANESE = {
  paveCore: false, name: 'japanese', roofs: () => KAWARA, house, lot, zoneOf, hW: [.3, .34, .38, .42, .44], hD: [.44, .46, .5, .52, .56],
  castle, church, hall, centre, streetGate, walls: null, noWalls: true, squareWalls: false, windmill: false, stoneKey: 'greybrick', millRoof: KAWARA,
};
