// @ts-nocheck
// The haunted condition (kit variant 'haunted'): gothic horror over fantasy, small-town horror over modern.
// A graveyard outside every town (a mausoleum at the bigger ones), a gallows on the fantasy roads, dead woods and a
// grey dusk light (trees.js, scene.js).
import { box, gable, cyl } from './kit.js';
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
export function shutTownStyle(MODERN) {
  const house = (K, F, w, d, storeys, c) => { MODERN.house(K, F, w, d, storeys, c); const R = c.R;
    if (R() < .34) { boards(K, F, w * .7, .16, 0, -.03, d / 2 + .012, R);   // the shut front
      if (R() < .5) box(K, F, '#e8e4d8', .05, .06, .004, w * .3, .06, d / 2 + .016); } };   // a poster on the boards
  const lamp = (K, F) => { cyl(K, F, 'iron', .008, .006, .28, 0, -.05, 0, 4); box(K, F, 'iron', .012, .01, .07, 0, .22, .03);
    const e = F.m.elements, lit = Math.abs(Math.sin(e[12] * 12.9898 + e[14] * 78.233) * 43758.5453) % 1 < .25;   // the same lamps dead on every build
    box(K, F, lit ? '#c8dcf0!e' : '#2a2c30', .03, .012, .03, 0, .21, .06); };
  return { ...MODERN, name: 'hauntedmodern', house, lamp, turbine: null };
}
