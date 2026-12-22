// @ts-nocheck
// The 3D figure that stands in for a party member without a sprite of their own: in towns, rooms, dungeons and on the map.
import { castFigure } from './cast.js';
import { breathe, pose } from './anime.js';
import { PARTIES, partyFigure } from './party.js';

const STOCK = /party-sprites\/(\w+)\/([0-3])\.png$/;

/** png: the member's walk sheet. Null when it is their own drawing, or none. */
export function standIn(png) {
  const m = png && STOCK.exec(png); if (!m || !(m[1] === 'high_fantasy' || PARTIES[m[1]])) return null;
  const solo = m[1] === 'high_fantasy' ? null : partyFigure(m[1], +m[2]), root = solo ? solo.root : castFigure(+m[2]), I = { root, turn: 0, stride: 0, going: 0 }; if (!solo) pose(root, 0, 0);
  /** dx, dz: how far they went since the last step */
  I.step = (dt, dx, dz, clock) => { const d = Math.hypot(dx, dz), walks = d > 1e-6 && d < 1;
    if (walks) { const to = Math.atan2(dx, dz) - I.turn; I.turn += Math.atan2(Math.sin(to), Math.cos(to)) * Math.min(1, dt * 12); I.stride += d * .6; }
    I.going += ((walks ? 1 : 0) - I.going) * Math.min(1, dt * 10); root.rotation.y = I.turn;
    if (solo) solo.step(I.stride, clock * .3, I.going); else { pose(root, I.stride % 1, I.going * .9); breathe(root, clock, 1 - I.going); } };
  I.drop = () => { if (solo) { solo.dispose(); return; } root.removeFromParent(); root.userData.skeleton.dispose(); };
  return I;
}
