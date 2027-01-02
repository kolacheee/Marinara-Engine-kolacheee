// @ts-nocheck
// Joseon Korea (kit variant 'korean', over the wuxia family): hanok houses of one storey on a raised stone plinth,
// white plastered panels framed in brown timber under grey giwa roofs with a gentle lift at the corners, L-shaped
// houses round a yard behind a low stone wall, thatched choga farmhouses with rounded roofs at the edge, a temple hall
// with painted (dancheong) eaves beside a stone pagoda, the magistrate's office (dongheon), jangseung posts on the square,
// and a stone town wall with a two-storey gate pavilion. The eastern lamps, stalls, piers and boats stay.
import { box, gable, cyl } from './kit.js';
import { frustum } from './styles.js';
import { jRoof } from './japanese.js';

const GIWA = 'roof_etile', THATCH = 'roof_thatch', WOOD = '#6a4a32', WOOD_D = '#3e2c20', PLASTER = '#ece8dc', STONE = '#9a968c', HANJI = '#e8dcc0',
  DAN_G = '#3a7a5a', DAN_R = '#a83a2a';
const SNOW = (winter, k) => (winter ? 'roof_snow' : k);
const SH = .2;

/** A hanok wing: stone plinth, white panels between brown posts, a hanji lattice door, a giwa roof with lifted corners. */
function wing(K, F, w, d, c, key = GIWA) {
  box(K, F, STONE, w + .04, .05, d + .04, 0, -.04, 0);
  box(K, F, PLASTER, w, SH, d, 0, .01, 0);
  const n = Math.max(2, Math.round(w / .12));
  for (let i = 0; i <= n; i++) box(K, F, WOOD, .018, SH, .018, -w / 2 + i * w / n, .01, d / 2 + .002);
  box(K, F, WOOD, w + .01, .02, d + .01, 0, SH * .82, 0);   // the lintel band
  for (let i = 0; i < n; i++) if ((i + c.seed) % 3 !== 1) box(K, F, ((i + c.seed) % 4) ? HANJI + '!e' : HANJI, w / n * .62, SH * .5, .006, -w / 2 + (i + .5) * w / n, .04, d / 2 + .005);
  box(K, F, '#5a4030', w * .9, .012, .05, 0, .035, d / 2 + .03);   // the maru step
  jRoof(K, F, SNOW(c.winter, key), w, d, SH + .01, c.winter, .07);
  if (!c.winter && key === GIWA) for (const sx of [-1, 1]) box(K, F, '#6a6c70', .02, .03, .02, sx * (w / 2 + .05), SH + .02, 0);   // lifted corner tiles
}

/** A choga: a low mud-walled farmhouse under a thick, rounded rice-straw roof tied down with rope. */
function choga(K, F, w, d, c) {
  box(K, F, STONE, w + .03, .04, d + .03, 0, -.04, 0);
  box(K, F, '#c8b48e', w, SH * .9, d, 0, 0, 0);
  for (const sx of [-1, 0, 1]) box(K, F, WOOD, .016, SH * .9, .016, sx * (w / 2 - .008), 0, d / 2 + .002);
  box(K, F, HANJI, w * .24, SH * .45, .006, -w * .2, .03, d / 2 + .004); box(K, F, WOOD_D, w * .14, SH * .65, .008, w * .2, 0, d / 2 + .004);
  // the roof: a low, rounded mound of rice straw (a dome of five soft steps, not a pitched hip), eaves hanging past the walls
  // plain straw colours, no plank-like texture; each step a shade lighter towards the sun-bleached crown
  const SHADE = ['#7e6a44', '#8c774c', '#9a8454', '#a6905c', '#b09a64', '#b8a26c'], y0 = SH * .9 - .015, W = w + .1, D = d + .1, H = .15, N = 6;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * Math.PI / 2, a1 = (i + 1) / N * Math.PI / 2, s0 = Math.cos(a0), s1 = Math.max(.06, Math.cos(a1)), k = c.winter ? 'roof_snow' : SHADE[i];
    frustum(K, F, k, W * (.45 + .55 * s0), D * (.12 + .88 * s0), W * (.45 + .55 * s1), D * (.12 + .88 * s1), y0 + H * Math.sin(a0), y0 + H * Math.sin(a1));
  }
  if (!c.winter) for (let i = 0; i < 4; i++) { const x = -w * .33 + i * w * .22; box(K, F, '#5e4a2e', .006, .01, D * .75, x, y0 + H * .8, 0); }   // the straw ropes over the crown
  if (c.R() < .5) for (let i = 0; i < 3; i++) box(K, F, '#8a5a2a', .04, .05, .04, w / 2 + .06 + i * .05, -.04, d / 2 - .04);   // onggi jars on the jangdokdae
}

/** A low stone wall (dam) with a tiled coping. */
function dam(K, F, w, d, winter, gate = .1) {
  const t = .025, h = .07;
  for (const [x, z, a, b] of [[0, -d / 2, w, t], [-w / 2, 0, t, d], [w / 2, 0, t, d]]) { box(K, F, STONE, a, h, b, x, -.04, z); box(K, F, SNOW(winter, GIWA), a + .012, .012, b + .012, x, h - .04, z); }
  for (const sx of [-1, 1]) { const a = (w - gate) / 2; box(K, F, STONE, a, h, t, sx * (gate / 2 + a / 2), -.04, d / 2); box(K, F, SNOW(winter, GIWA), a + .012, .012, t + .012, sx * (gate / 2 + a / 2), h - .04, d / 2); }
}

/** Hanok on the street (a shop wing along it), L-shaped houses behind yard walls, choga at the edge. Front +z. */
function house(K, F, w, d, storeys, c) {
  const R = c.R, zone = c.zone ?? 1;
  if (zone === 2) {   // farmhouses: one choga, or a main house and a byre at right angles, no tiled wings
    if (R() < .55) return choga(K, F, w * .8, d * .7, c);
    choga(K, F.sub(0, 0, -d * .18), w * .78, d * .42, c);
    choga(K, F.sub((c.seed % 2 ? 1 : -1) * w * .3, 0, d * .22, Math.PI / 2), d * .36, w * .3, c);
    return;
  }
  if (zone === 0) return wing(K, F, w, d * .8, c);
  // an L (giyeok) house: the main hall across the back, a wing down one side, a walled yard in front
  const mw = w * .86, md = d * .4, side = c.seed % 2 ? 1 : -1;
  wing(K, F.sub(0, 0, -d / 2 + md / 2 + .02), mw, md, c);
  wing(K, F.sub(side * (mw / 2 - md * .45), 0, md * .3, Math.PI / 2), d * .45, md * .9, c);
  dam(K, F, w, d, c.winter);
}

function zoneOf(dist, rank) { return dist < .45 + rank * .45 ? 0 : dist < 1.4 + rank * .7 ? 1 : 2; }
function lot(dist, rank, R) {
  const zone = zoneOf(dist, rank);
  return { zone, w: zone === 0 ? .34 + R() * .08 : .44 + R() * .1, d: zone === 0 ? .34 + R() * .06 : .46 + R() * .1, storeys: 1,
    gap: zone === 0 ? .02 : zone === 1 ? .06 : .18, back: .03 };
}

/** A five-day market (jangteo) stall: a white cotton awning on four poles over straw mats of goods, onggi jars, baskets. */
function stall(K, F, i, R, winter) {
  box(K, F, 'roof_thatch#c8b08a', .3, .008, .24, 0, -.045, 0);   // the straw mat
  if (i % 3 === 0) { for (let k = 0; k < 4; k++) cyl(K, F, 'wood#6a3a22', .03, .036, .07 + (k % 2) * .03, -.1 + k * .065, -.04, -.04 + (k % 2) * .06, 8); }   // onggi jars
  else for (let k = 0; k < 3; k++) { cyl(K, F, 'wood#b89a60', .04, .032, .03, -.08 + k * .08, -.04, .02, 8); box(K, F, ['#b86a30', '#6a8a3a', '#e8e2d2', '#8a3a2a', '#c8b040'][Math.floor(R() * 5)], .05, .02, .05, -.08 + k * .08, -.01, .02); }   // baskets of goods
  if (i % 3 === 2) return;   // many peddlers sat in the open by their mats
  // a woven straw-mat awning (ttajip) on two poles at the back and two shorter at the front, small enough to show the goods
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, 'wood#5a4030', .01, sz < 0 ? .22 : .17, .01, sx * .12, -.04, sz * .09);
  const cl = SNOW(winter, i % 2 ? '#a8935e' : '#b8a472');
  box(K, F, cl, .28, .01, .1, 0, .17, -.045); box(K, F, cl, .28, .01, .1, 0, .145, .045);   // the mat, stepped down to the front
}
function marketFill(K, F, i, R) {
  if (i % 2 === 0) { for (let k = 0; k < 3; k++) cyl(K, F, 'wood#6a3a22', .035, .04, .08 + k * .01, (k - 1) * .07, -.04, (k % 2) * .05, 8); }   // onggi jars for sale
  else { box(K, F, 'wood#7a5a3a', .12, .05, .07, 0, -.04, 0); box(K, F, '#8a7448', .14, .012, .02, 0, .01, .05); cyl(K, F, 'wood#b89a60', .03, .025, .04, .09, -.04, -.03, 7); }   // a jige A-frame load and a basket
}
/** The market's way in: two plain posts and a signboard under a small giwa roof, no painted paifang. */
function marketGate(K, F, winter, hw = .34) {
  const px = Math.max(.16, Math.min(.3, hw - .05));
  for (const sx of [-1, 1]) { cyl(K, F, WOOD, .018, .02, .4, sx * px, -.04, 0, 8); box(K, F, STONE, .06, .04, .06, sx * px, -.05, 0); }
  box(K, F, WOOD_D, px * 2 + .06, .025, .03, 0, .32, 0); box(K, F, '#d8ccb0', Math.min(.18, px * .8), .06, .012, 0, .24, .012);
  jRoof(K, F, SNOW(winter, GIWA), px * 2 + .12, .08, .345, winter, .04);
}

/** A gate pavilion: a stone arch in the wall with a two-storey timber pavilion on top, painted eaves. */
function gatePavilion(K, F, winter, s = 1) {
  box(K, F, STONE, .42 * s, .16 * s, .16 * s, 0, -.04, 0); box(K, F, '#2a2420', .1 * s, .11 * s, .17 * s, 0, -.04, 0);
  box(K, F, DAN_R, .32 * s, .1 * s, .12 * s, 0, .12 * s, 0);
  box(K, F, DAN_G, .34 * s, .018 * s, .14 * s, 0, .21 * s, 0);
  jRoof(K, F, SNOW(winter, GIWA), .34 * s, .14 * s, .22 * s, winter, .06 * s);
  box(K, F, DAN_R, .24 * s, .07 * s, .09 * s, 0, .3 * s, 0); box(K, F, DAN_G, .26 * s, .014 * s, .1 * s, 0, .37 * s, 0);
  jRoof(K, F, SNOW(winter, GIWA), .26 * s, .1 * s, .375 * s, winter, .05 * s);
}

/** The palace or governor's seat (gamyeong): a walled court, a great hall on a two-step stone terrace, a gate pavilion. */
function castle(K, F, sz, big, rank, winter) {
  const L = sz * (big ? .95 : .8), wt = .04;
  for (const [x, z, w, d] of [[0, -L / 2, L, wt], [-L / 2, 0, wt, L], [L / 2, 0, wt, L]]) { box(K, F, '#b0a894', w, .1, d, x, -.04, z); box(K, F, SNOW(winter, GIWA), w + .02, .015, d + .02, x, .06, z); }
  for (const sx of [-1, 1]) { const a = L / 2 - .24; box(K, F, '#b0a894', a, .1, wt, sx * (.24 + a / 2), -.04, L / 2); }
  gatePavilion(K, F.sub(0, 0, L / 2), winter, .9);
  const W = L * .5, D = W * .5;
  box(K, F, STONE, W + .2, .04, D + .2, 0, -.04, -L * .1); box(K, F, STONE, W + .1, .04, D + .1, 0, 0, -L * .1);
  box(K, F, DAN_R, W, .2, D, 0, .04, -L * .1);
  for (let i = 0; i <= 6; i++) cyl(K, F, DAN_R, .014, .014, .2, -W / 2 + i * W / 6, .04, -L * .1 + D / 2 + .02, 6);
  box(K, F, DAN_G, W + .04, .02, D + .04, 0, .22, -L * .1);
  jRoof(K, F.sub(0, 0, -L * .1), SNOW(winter, GIWA), W, D, .24, winter, .1);
  if (big) { box(K, F, DAN_G, W * .7, .018, D * .8, 0, .36, -L * .1); jRoof(K, F.sub(0, 0, -L * .1), SNOW(winter, GIWA), W * .7, D * .75, .38, winter, .06); }
  box(K, F, '#c8c2b0', .08, .004, L * .4, 0, -.035, L * .24);   // the stone path through the court
}

/** A temple hall with painted eaves on a stone terrace, a stone pagoda before it, an iljumun gate on the path. */
function church(K, F, w, d, big, rank, winter) {
  const W = Math.min(w * .6, big ? .7 : .52), D = W * .6, h = .22;
  box(K, F, STONE, W + .12, .05, D + .12, 0, -.04, 0);
  box(K, F, '#8a5a3a', W, h, D, 0, .01, 0);
  for (let i = 0; i <= 4; i++) cyl(K, F, DAN_R, .014, .014, h, -W / 2 + i * W / 4, .01, D / 2 + .01, 6);
  for (let i = 0; i < 4; i++) box(K, F, '#c8a870', W / 4 * .7, h * .6, .006, -W / 2 + (i + .5) * W / 4, .04, D / 2 + .004);
  box(K, F, DAN_G, W + .03, .025, D + .03, 0, h, 0);
  jRoof(K, F, SNOW(winter, GIWA), W, D, h + .02, winter, .12);
  // the stone pagoda (seoktap): a plinth, three storeys of body stone under thin roof slabs, a finial
  const pz = D / 2 + .22; let y = -.04;
  box(K, F, '#a8a49a', .12, .06, .12, 0, y, pz); y += .06;
  for (let i = 0; i < (big ? 5 : 3); i++) { const s = .08 - i * .01; box(K, F, '#b0aca2', s * .7, .045, s * .7, 0, y, pz); y += .045; box(K, F, '#a09c92', s + .03, .012, s + .03, 0, y, pz); y += .012; }
  cyl(K, F, '#8a8680', .006, .006, .05, 0, y, pz, 6);
  const gz = D / 2 + .48;
  for (const sx of [-1, 1]) cyl(K, F, DAN_R, .012, .012, .16, sx * .09, -.04, gz, 6);
  jRoof(K, F.sub(0, 0, gz), SNOW(winter, GIWA), .24, .08, .12, winter, .04);
}

/** The magistrate's office (dongheon): a long hall with an open wooden floor, behind a gate with a red spiked gate (hongsalmun). */
function hall(K, F, w, d, winter) {
  const W = w * .78, D = d * .48, h = .2;
  box(K, F, STONE, W + .08, .05, D + .08, 0, -.04, -d * .1);
  box(K, F, PLASTER, W, h, D * .6, 0, .01, -d * .1 - D * .2);
  box(K, F, '#7a5a3a', W, .014, D, 0, .04, -d * .1);   // the daecheong floor
  for (let i = 0; i <= 6; i++) cyl(K, F, WOOD, .012, .012, h, -W / 2 + i * W / 6, .01, -d * .1 + D / 2, 6);
  jRoof(K, F.sub(0, 0, -d * .1), SNOW(winter, GIWA), W, D, h + .01, winter, .08);
  const gz = d / 2 - .04;   // the hongsalmun: two red posts, a beam, a row of red spikes
  for (const sx of [-1, 1]) cyl(K, F, DAN_R, .012, .012, .22, sx * .11, -.04, gz, 6);
  box(K, F, DAN_R, .26, .016, .016, 0, .14, gz);
  for (let i = 0; i < 9; i++) box(K, F, DAN_R, .006, .06, .006, -.1 + i * .025, .15, gz);
}

/** The square: a pair of carved jangseung posts and a roofed well. */
function centre(K, F, winter) {
  for (const [x, top] of [[-.06, '#2a2420'], [.06, '#d8cdb4']]) {
    cyl(K, F, '#8a6a4a', .018, .02, .22, x, -.04, .06, 8);
    box(K, F, top, .04, .03, .006, x, .12, .08);   // the painted face band
    box(K, F, '#2a2420', .044, .012, .044, x, .18, .06);   // the hat
  }
  cyl(K, F, STONE, .05, .05, .05, 0, -.04, -.1, 10); cyl(K, F, '#2a3a4a', .038, .038, .005, 0, .01, -.1, 10);
  for (const sx of [-1, 1]) box(K, F, WOOD, .01, .14, .01, sx * .05, -.04, -.1);
  gable(K, F.sub(0, 0, -.1), SNOW(winter, GIWA), .14, .09, .1, 1, .02);
}


export const KOREAN = {
  paveCore: false, name: 'korean', roofs: () => GIWA, house, lot, zoneOf, hW: [.36, .4, .42, .44, .46], hD: [.36, .4, .46, .5, .54],
  castle, church, hall, centre, streetGate: (K, F, winter, hw) => gatePavilion(K, F, winter, Math.max(.6, hw * 2 / .42)), squareWalls: false, windmill: false, stoneKey: 'greybrick', millRoof: GIWA,
  stall, stallSize: [.34, .28], marketFill, marketGate,
};
