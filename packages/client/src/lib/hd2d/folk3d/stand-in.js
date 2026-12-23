// @ts-nocheck
// The 3D figure that stands in for a party member without a sprite of their own: in towns, rooms, dungeons and on the map.
import * as THREE from 'three';
import { castFigure } from './cast.js';
import { Mover, poseAt, stand } from './motion.js';
import { PARTIES, partyFigure } from './party.js';

const STOCK = /party-sprites\/(\w+)\/([0-3])\.png$/;
/** what the fantasy four hold: a lance, a book, a sword that stays at the hip until it is needed, a staff */
const HOLD = ['spear', 'book', 'one', 'staff'];

/** One of the fantasy four with the same ways to move as everyone made of parts (folk.js Solo). */
export class Cast {
  constructor(i) { this.root = new THREE.Group(); this.figure = castFigure(i); this.root.add(this.figure); this.mover = new Mover(HOLD[i % 4], { small: [1, .55, 1, .6][i % 4], sheathed: i % 4 === 2 }); this.who = { tall: 1 }; this.update(0); }
  update(dt, speed = 0) { this.show(this.mover.update(dt, speed), Math.min(1, speed * .4), this.mover.stride); }
  show(P, wind = 0, phase = 0) { const f = this.figure, J = f.userData.J, M = this.mover; stand(f, P); if (J.gripR) J.gripR.scale.setScalar(M.ready || M.move ? 1 : .001); f.position.copy(f.userData.rig.all); f.quaternion.copy(f.userData.rig.q); f.userData.wind = [0, -.05 - .2 * wind, .18 + .55 * wind, wind > .3 ? phase % 1 : this.mover.t * .25]; }
  /** where a joint is just now, in the figure's own space */
  spot(name, out = new THREE.Vector3()) { const j = this.figure.userData.J[name]; if (!j) return null; let m = j; out.set(0, 0, 0); while (m && m !== this.root) { m.updateMatrix(); out.applyMatrix4(m.matrix); m = m.parent; } return out; }
  /** t seconds into a move, or t of the way round a gait: for pictures */
  at(name, t) { this.mover.ready = true; this.show(poseAt(this.mover, name, t)); }
  dispose() { this.root.removeFromParent(); this.figure.userData.skeleton.dispose(); }
}

/** png: the member's walk sheet. Null when it is their own drawing, or none. */
export function standIn(png) {
  const m = png && STOCK.exec(png); if (!m || !(m[1] === 'high_fantasy' || PARTIES[m[1]])) return null;
  const F = m[1] === 'high_fantasy' ? new Cast(+m[2]) : partyFigure(m[1], +m[2]), root = F.root, I = { root, figure: F, turn: 0, speed: 0 };
  /** dx, dz: how far they went since the last step, in the figure's own size */
  I.step = (dt, dx, dz) => { const d = Math.hypot(dx, dz), walks = d > 1e-6 && d < 1; if (dt <= 0) return;
    if (walks) { const to = Math.atan2(dx, dz) - I.turn; I.turn += Math.atan2(Math.sin(to), Math.cos(to)) * Math.min(1, dt * 12); }
    I.speed += ((walks ? d / dt : 0) - I.speed) * Math.min(1, dt * 14); root.rotation.y = I.turn; F.update(dt, I.speed); };
  I.drop = () => F.dispose();
  return I;
}
