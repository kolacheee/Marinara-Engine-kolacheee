// @ts-nocheck
// The haunted condition (kit variant 'haunted'): gothic horror over fantasy, small-town horror over modern.
// A graveyard outside every town (a mausoleum at the bigger ones), a gallows on the fantasy roads, dead woods and a
// grey dusk light (trees.js, scene.js).
import { box, gable, cyl, TD } from './kit.js';
import { boards } from './overgrown.js';

export const haunted = (data) => data?.variant === 'haunted';

/** A walled graveyard in frame F, w by d: rows of headstones and crosses, some leaning or fallen, a mausoleum if big.
 *  Sizes: a house is about half a unit wide, a headstone a few hundredths. */
export function graveyard(K, F, w, d, r, modern = false, big = false) {
  const wall = modern ? 'iron' : 'wallstone', wh = modern ? .12 : .12, wt = modern ? .015 : .07;
  // the wall (fantasy: low drystone; modern: an iron railing on a kerb), a gate gap in the front
  for (const [x, z, L, rot] of [[0, -d / 2, w, 0], [-w / 2, 0, d, 1], [w / 2, 0, d, 1]]) box(K, F, wall, L, wh, wt, x, 0, z, rot * Math.PI / 2);
  for (const side of [-1, 1]) box(K, F, wall, w * .38, wh, wt, side * w * .31, 0, d / 2);
  if (modern) { for (const [x, z, L, rot] of [[0, -d / 2, w, 0], [-w / 2, 0, d, 1], [w / 2, 0, d, 1]]) box(K, F, 'limestone#8a8a86', L, .02, .04, x, 0, z, rot * Math.PI / 2);
    for (const side of [-1, 1]) box(K, F, 'limestone#8a8a86', w * .38, .02, .04, side * w * .31, 0, d / 2); }
  for (const side of [-1, 1]) box(K, F, modern ? 'iron' : 'wallstone', .07, wh + .06, .07, side * w * .12, 0, d / 2);   // gate posts
  // the mausoleum at the back
  let back = -d / 2 + .1;
  if (big) { const mw = w * .26, md = .28; box(K, F, '#b0aca2', mw, .26, md, 0, 0, back + md / 2);
    gable(K, F.sub(0, 0, back + md / 2), 'roof_slate#7a7088', mw, md, .26, .9, .03, '#b0aca2'); box(K, F, '#1c1a18', mw * .34, .17, .01, 0, 0, back + md + .003);
    back += md + .08; }
  // rows of graves, front to back, leaving the path up the middle clear
  const rows = Math.max(2, Math.floor((d / 2 - back - .12) / .2)), cols = Math.max(2, Math.floor((w / 2 - .16) / .16));
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) for (const side of [-1, 1]) {
    if (r() < .18) continue;
    const x = side * (.15 + j * .16 + (r() - .5) * .02), z = back + .08 + i * .2, kind = r(), lean = (r() - .5) * (r() < .25 ? .6 : .12), fallen = r() < .06;
    const stone = `#${['b2aea4', 'a29e96', 'c0bcb2', '96948e'][Math.floor(r() * 4)]}`;
    const G = F.sub(x, 0, z, (r() - .5) * .15);
    if (fallen) { box(K, G, stone, .1, .03, .13, 0, 0, .05); continue; }
    if (kind < .55) { const S = G.sub(0, 0, 0); S.m.multiply(new (S.m.constructor)().makeRotationX(lean)); box(K, S, stone, .1, .12 + r() * .04, .045, 0, 0, 0); }
    else if (kind < .85) { box(K, G, stone, .03, .17, .03, 0, 0, 0); box(K, G, stone, .11, .03, .03, 0, .11, 0); }   // a cross
    else { box(K, G, stone, .08, .04, .08, 0, 0, 0); box(K, G, stone, .05, .16, .05, 0, .04, 0); }   // an obelisk on a plinth
    box(K, G, '#4a4a36', .1, .014, .14, 0, 0, .1);   // the grave's mound
  }
}

/** A gallows: two posts, a beam, a brace and a rope with its noose, on a low platform. */
export function gallows(K, F) {
  box(K, F, 'board', .4, .07, .26, 0, 0, 0);
  for (const s of [-1, 1]) box(K, F, 'wood', .04, .46, .04, s * .16, .07, 0);
  box(K, F, 'wood', .42, .04, .045, 0, .53, 0);
  const B = F.sub(-.1, .4, 0, 0); B.m.multiply(new (B.m.constructor)().makeRotationZ(Math.PI / 4)); box(K, B, 'wood', .025, .2, .025, 0, -.05, 0);
  box(K, F, '#8a7a56', .008, .13, .008, .06, .4, 0);
  box(K, F, '#8a7a56', .03, .03, .008, .06, .37, 0);
}

/** Small-town horror's town: the modern town with a third of its street fronts shut and boarded, a missing-poster here and
 *  there, and most streetlights dead (the few that work burn a cold blue-white). */
const CLAP = ['#d8d4c8', '#c8ccc4', '#b4bcc0', '#d0c4a8', '#a8b4a8', '#c4b0a4'];
/** A small-town house: clapboard under a grey shingle gable, a front porch on posts, a picket fence at the street. */
function clapHouse(K, F, w, d, storeys, c) {
  const R = c.R, SH = 7 / TD, key = CLAP[Math.floor(R() * CLAP.length)], W = w * .68, D = d * .56, z0 = -d * .06, h = SH * (storeys >= 2 && R() < .5 ? 1.8 : 1.1);
  box(K, F, key, W, h, D, 0, -.03, z0); gable(K, F, c.winter ? 'roof_snow' : '#4a4a50', W, D, h - .02, .85, .04, key);
  box(K, F, '#2a2c30', .04, SH * .6, .006, 0, -.03, z0 + D / 2 + .003);
  for (const s of [-1, 1]) box(K, F, '#2a2c30', .04, .035, .006, s * W * .3, SH * .35, z0 + D / 2 + .003);
  box(K, F, '#6a6a68', W * .84, .012, .08, 0, SH * .72, z0 + D / 2 + .04); for (const x of [-W * .4, W * .4]) box(K, F, '#e8e4dc', .01, SH * .75, .01, x, -.03, z0 + D / 2 + .075);   // the porch
  if (R() < .65) box(K, F, '#e8e4dc', w * .9, .03, .006, 0, -.03, d * .46);   // the picket fence
}
export function shutTownStyle(MODERN, WESTERN, VICTORIAN) {
  // a small town, not a city: shops two storeys at most on the main street, clapboard houses behind it, a white steepled
  // church, a water tower on the square and the closed mill where a city would have its capitol (panel 2027-01-01)
  const house = (K, F, w, d, storeys, c) => { const R = c.R;
    if ((c.zone ?? 1) > 0) { clapHouse(K, F, w, d, storeys, c); if (R() < .2) boards(K, F, w * .3, .08, 0, -.03, d * .2, R); return; }
    MODERN.house(K, F, w, d, Math.min(2, storeys), c);
    if (R() < .34) { boards(K, F, w * .7, .16, 0, -.03, d / 2 + .012, R);   // the shut front
      if (R() < .5) box(K, F, '#e8e4d8', .05, .06, .004, w * .3, .06, d / 2 + .016); } };   // a poster on the boards
  const lamp = (K, F) => { cyl(K, F, 'iron', .008, .006, .28, 0, -.05, 0, 4); box(K, F, 'iron', .012, .01, .07, 0, .22, .03);
    const e = F.m.elements, lit = Math.abs(Math.sin(e[12] * 12.9898 + e[14] * 78.233) * 43758.5453) % 1 < .25;   // the same lamps dead on every build
    box(K, F, lit ? '#c8dcf0!e' : '#2a2c30', .03, .012, .03, 0, .21, .06); };
  return { ...MODERN, name: 'hauntedmodern', house, lamp, turbine: null, ...(WESTERN ? { church: WESTERN.church, centre: WESTERN.centre } : {}), ...(VICTORIAN ? { castle: VICTORIAN.castle, hall: VICTORIAN.hall } : {}) };
}
