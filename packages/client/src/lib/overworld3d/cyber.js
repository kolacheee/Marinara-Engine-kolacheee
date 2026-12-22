// Cyberpunk style (scifi family on the ground, not the space map): megablocks of lit windows with neon signs and
// rooftop hardware, container-stack towers, squats of container shacks under tarps, an arcology pyramid, factories
// with stacks and tanks; wet asphalt streets with cyan lamps; holographic ads. Textures from Codex (codex/cyber,
// copied into assets/m as cyber_*.png); '!n' keys glow with their own texture (kit.matFor).
import * as THREE from 'three';
import { box, cyl } from './kit.js';
import { panel } from './modern.js';
import { rng } from './noise.js';
import { arcology } from './grand-settings.js';
import { squat, factory, holoTower, capsuleHotel } from './refined-new.js';
export { squat, factory };
const fR = (F) => rng((Math.floor(F.m.elements[12] * 97) * 7919) ^ Math.floor(F.m.elements[14] * 89));

const NEON = ['cyber_neon_pink', 'cyber_neon_cyan', 'cyber_neon_amber', 'cyber_neon_green', 'cyber_neon_violet', 'cyber_neon_red'];
const HOLO = ['cyber_holo_ad_face', 'cyber_holo_ad_bottle', 'cyber_holo_ad_shoe'];
const SH = .267;
// shift the UVs of the piece just pushed (so towers sharing a facade texture light different windows)
const uvShift = (K, key, du, dv) => { const g = K.b.get(key)?.at(-1); if (!g) return; const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) + du, uv.getY(i) + dv); };
const sign = (K, F, R, x, y, z, ry = 0, s = 1) => panel(K, F, NEON[Math.floor(R() * NEON.length)] + '!n', .44 * s, .22 * s, .012, x, y, z, ry);
const TINT = ['', '', '#b8c8e8', '#e8d0c0', '#b8e0d8', '#d0c0e8'];
const mega = (R) => 'cyber_facade_mega' + TINT[Math.floor(R() * TINT.length)];
// a vertical blade sign hanging off a corner
const blade = (K, F, R, x, y, z) => { const g = F.sub(x, y, z, Math.PI / 2); panel(K, g, NEON[Math.floor(R() * NEON.length)] + '!n', .36, .14, .012, 0, 0, 0, 0); };
const holo = (K, F, R, x, y, z, s = 1) => { box(K, F, 'iron', .02, .1 * s, .02, x, y, z); panel(K, F, HOLO[Math.floor(R() * 3)] + '!n', .32 * s, .48 * s, .008, x, y + .1 * s, z); };

function techRoof(K, F, w, d, y, R) {
  box(K, F, 'cyber_roof_tech', w + .02, .03, d + .02, 0, y, 0);
  if (R() < .5) cyl(K, F, 'iron', .006, .006, .3 + R() * .3, (R() - .5) * w * .6, y, (R() - .5) * d * .6, 4);
  if (R() < .35) { const g = new THREE.SphereGeometry(.06, 8, 4, 0, 6.283, 0, 1.2); g.rotateX(-.6); g.translate((R() - .5) * w * .5, y + .05, (R() - .5) * d * .5); K.push('#c8ccd0', F.apply(g)); }
}
// a megablock tower: facade of lit windows, a plinth of shopfronts and neon, sometimes a skybridge stub or a setback
export function megablock(K, F, w, d, storeys, R) {
  const h = storeys * SH, fk = mega(R); box(K, F, '#2a3038', w + .02, SH * .9, d + .02, 0, -.05, 0);
  box(K, F, fk, w, h, d, 0, SH * .85 - .05, 0); uvShift(K, fk, Math.floor(R() * 8) / 8, Math.floor(R() * 10) / 10);   // each tower shows another part of the facade
  techRoof(K, F, w, d, h + SH * .85 - .05, R);
  for (const sz of [1, -1]) if (R() < .85) sign(K, F, R, (R() - .5) * w * .5, .02, sz * (d / 2 + .02), sz < 0 ? Math.PI : 0, .9 + R() * .3);
  for (let k = 0; k < 1 + Math.floor(R() * 3); k++) if (R() < .7) blade(K, F, R, (R() < .5 ? 1 : -1) * (w / 2 + .02), SH + h * R() * .6, d / 2 - .1 - R() * d * .5);
  if (R() < .5) sign(K, F, R, (R() - .5) * w * .3, SH + h * (.2 + R() * .5), d / 2 + .012, 0, 1.1);
  if (storeys > 8 && R() < .5) { const s2 = 2 + Math.floor(R() * 4), top = h + SH * .85 - .05; box(K, F, fk, w * .6, s2 * SH, d * .6, 0, top, 0); techRoof(K, F, w * .6, d * .6, top + s2 * SH, R); if (R() < .6) holo(K, F, R, w * .3, top, d * .3); }
  else if (R() < .3) holo(K, F, R, 0, h + SH * .85 - .02, 0, 1.2);
  // silhouette (QC r3: "near-black boxes with no variety"): a lit crown band, a mast with a warning light, a rooftop
  // billboard frame; each tower its own mix
  const top = h + SH * .85 - .05, C = ['#ff3aa0!e', '#30e8ff!e', '#ffb030!e', '#9a6aff!e'][Math.floor(R() * 4)];
  if (R() < .6) { const y = top - SH * (.3 + R() * .4); box(K, F, C, w + .03, .012, .012, 0, y, d / 2 + .01); box(K, F, C, w + .03, .012, .012, 0, y, -d / 2 - .01); box(K, F, C, .012, .012, d + .03, w / 2 + .01, y, 0); box(K, F, C, .012, .012, d + .03, -w / 2 - .01, y, 0); }
  if (storeys > 6 && R() < .45) { const mx = (R() - .5) * w * .4, mz = (R() - .5) * d * .4, mh = .25 + R() * .45; box(K, F, '#3a4048', .025, mh, .025, mx, top, mz); box(K, F, '#ff2a2a!e', .04, .04, .04, mx, top + mh, mz); }
  else if (R() < .35) { const bw = Math.min(.5, w * .8), bz = (R() - .5) * d * .3; box(K, F, '#2a2e36', .02, .14, .02, -bw * .4, top, bz); box(K, F, '#2a2e36', .02, .14, .02, bw * .4, top, bz); box(K, F, '#1e1a2a', bw, .16, .02, 0, top + .14, bz); box(K, F, C, bw, .012, .024, 0, top + .14, bz); box(K, F, C, bw, .012, .024, 0, top + .288, bz); box(K, F, C, bw * .5, .03, .024, -bw * .15, top + .21, bz); }
}
// container-stack tower: stacked container homes on a steel frame, stairs zigzag, laundry and tarps
export function stackTower(K, F, w, d, storeys, R) {
  const h = storeys * SH; box(K, F, 'cyber_facade_stack', w, h, d, 0, -.05, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(K, F, 'iron', .02, h + .1, .02, sx * (w / 2 + .01), -.05, sz * (d / 2 + .01));
  for (let s = 1; s < storeys; s += 2) box(K, F, 'iron', w + .04, .01, .06, 0, -.05 + s * SH, d / 2 + .03);
  box(K, F, 'corr_rust', w * .5, .02, d * .6, (R() - .5) * w * .3, h - .05, 0); if (R() < .5) box(K, F, R() < .5 ? 'cloth_teal' : 'cloth_red', w * .4, .015, d * .4, w * .1, h - .02, -d * .1);
  if (R() < .7) sign(K, F, R, 0, .05 + Math.floor(R() * storeys) * SH, d / 2 + .04, 0, .8);
}
const CONT = ['modern_container_red', 'modern_container_blue', 'modern_container_green', 'corr_rust', 'corr_grey'];
function centre(K, F) {   // a holo column in the plaza
  box(K, F, '#2a3038', .26, .06, .26, 0, -.05, 0); cyl(K, F, 'iron', .02, .02, .5, 0, 0, 0, 6);
  for (let i = 0; i < 4; i++) { const g = F.sub(0, 0, 0, i * Math.PI / 2); panel(K, g, NEON[i] + '!n', .24, .12, .006, 0, .3, .03); }
}
// night market: street-food kiosks (a steel box with a lit counter, a hinged awning, a small neon sign, stools), vending
// machines and steaming carts between them
function kiosk(K, F, i, R) {
  box(K, F, i % 2 ? '#2a3038' : '#3a2a34', .26, .15, .14, 0, -.05, -.02);
  box(K, F, '#7affff!c', .24, .012, .01, 0, .07, .052); box(K, F, 'iron', .28, .012, .06, 0, .09, .06);
  box(K, F, 'corr_grey', .3, .012, .14, 0, .2, .07, 0); for (const sx of [-1, 1]) box(K, F, 'iron', .01, .25, .01, sx * .13, -.05, .13);
  panel(K, F, NEON[(i + Math.floor(R() * 3)) % NEON.length] + '!n', .2, .08, .01, 0, .21, -.02);
  for (const sx of [-1, 1]) if (R() < .7) { cyl(K, F, 'iron', .006, .006, .06, sx * .07, -.05, .14, 4); cyl(K, F, '#8a2a3a', .02, .02, .012, sx * .07, .01, .14, 6); }
}
function marketFill(K, F, i, R) {
  if (i % 2 === 0) { box(K, F, '#c8ccd0', .08, .18, .06, 0, -.05, 0); box(K, F, (R() < .5 ? '#ff4aa0' : '#4affc0') + '!c', .06, .1, .005, 0, .03, .031); }
  else { box(K, F, 'iron', .12, .07, .08, 0, -.02, 0); for (const sx of [-1, 1]) cyl(K, F, '#1a1a1c', .02, .02, .01, sx * .05, -.05, .045, 6); box(K, F, '#ff8a3a!c', .05, .01, .05, 0, .05, 0); }
}
function lamp(K, F) { cyl(K, F, 'iron', .007, .005, .3, 0, -.05, 0, 4); box(K, F, 'iron', .01, .01, .08, 0, .24, .035); box(K, F, '#7affff!c', .03, .01, .03, 0, .23, .07); }

function nHouse(K, F, w, d, storeys, c) {
  const R = c.R;
  if (c.rank <= 0) return squat(K, F, w, d, R, true);
  if (c.rank === 1) return R() < .7 ? stackTower(K, F, w, d, 3 + Math.floor(R() * 5), R) : squat(K, F, w, d, R, true);
  return R() < .75 ? megablock(K, F, w, d, 4 + Math.floor(R() * (c.rank >= 3 ? 8 : 6)), R) : stackTower(K, F, w, d, 3 + Math.floor(R() * 5), R);
}
// urban fill outside the named blocks (urban.js): one 2x2-unit city block at a time
export function urbanBlock(K, F, kind, R, tall = 0) {
  if (kind === 'city') { const n = R() < .5 + tall * .4 ? 1 : 2, up = Math.round(tall * (8 + R() * 8));   // downtown: one tall tower per block
    if (n === 1) { const w = 1.1 + R() * .4; megablock(K, F, w, w * (.8 + R() * .3), 3 + Math.floor(R() * 6) + up, R); }
    else for (const sx of [-1, 1]) { const w = .62 + R() * .15; (R() < .7 ? megablock : stackTower)(K, F.sub(sx * .4, 0, (R() - .5) * .3, 0), w, .7 + R() * .4, 2 + Math.floor(R() * 6) + Math.round(up * .6), R); }
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) if (R() < .6) lamp(K, F.sub(x * .78, 0, z * .78, Math.atan2(x, z)));
  } else if (kind === 'slums') { for (let i = 0; i < 4; i++) squat(K, F.sub(((i & 1) - .5) * .8, 0, ((i >> 1) - .5) * .8, R() * .4), .7, .7, R); if (R() < .4) stackTower(K, F.sub(0, 0, 0, R()), .5, .4, 3 + Math.floor(R() * 3), R); }
  else if (kind === 'industry') { factory(K, F.sub(0, 0, -.25, 0), 1.3, .6, R); if (R() < .6) for (let i = 0; i < 3; i++) panel(K, F, CONT[i % 3], .3, .08, .08, -.4 + i * .32, -.05, .5); }
}
export const CYBER = {
  name: 'neon', roofs: () => 'cyber_roof_tech', house: nHouse, hW: [.55, .5, .55, .6, .62], hD: [.55, .5, .6, .62, .64], gridTown: true, noWalls: true, stalls: 'market', stall: kiosk, stallSize: [.3, .22], marketFill, skyway: true,
  castle: (K, F, sz, big, rank) => arcology(K, F, sz, big, fR(F)),
  church: (K, F, w, d, big, rank, winter) => holoTower(K, F, w, d, big, rank, winter),
  hall: (K, F, w, d, winter) => capsuleHotel(K, F, w, d, winter, fR(F)),
  centre, lamp, windmill: false, watermill: false, lighthouse: false, stoneKey: 'concrete_dark', millRoof: 'corr_grey', urbanBlock,
};
