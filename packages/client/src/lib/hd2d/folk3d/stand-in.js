// @ts-nocheck
// The 3D figure that stands in for a party member without a sprite of their own: in towns, rooms, dungeons and on the map.
import { castFigure } from './cast.js';
import { breathe, pose } from './anime.js';

// (only the settings the figures are dressed for; the others keep their drawn sheets)
const STOCK = /party-sprites\/high_fantasy\/(\d)\.png$/;

/** png: the member's walk sheet. Null when it is their own drawing, or none. */
export function standIn(png) {
  const m = png && STOCK.exec(png); if (!m) return null;
  const root = castFigure(+m[1]), I = { root, turn: 0, stride: 0, going: 0 }; pose(root, 0, 0);
  /** dx, dz: how far they went since the last step */
  I.step = (dt, dx, dz, clock) => { const d = Math.hypot(dx, dz), walks = d > 1e-6 && d < 1;
    if (walks) { const to = Math.atan2(dx, dz) - I.turn; I.turn += Math.atan2(Math.sin(to), Math.cos(to)) * Math.min(1, dt * 12); I.stride += d * .6; }
    I.going += ((walks ? 1 : 0) - I.going) * Math.min(1, dt * 10); root.rotation.y = I.turn; pose(root, I.stride % 1, I.going * .9); breathe(root, clock, 1 - I.going); };
  I.drop = () => { root.removeFromParent(); root.userData.skeleton.dispose(); };
  return I;
}
