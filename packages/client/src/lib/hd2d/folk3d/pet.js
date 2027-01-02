// @ts-nocheck
// The tamed beast that keeps to its tamer's side in towns, rooms, dungeons and on the map. Fights place theirs
// themselves (board3d/fighters.js).
import { assetPacksReady } from '../../asset-packs.js';
import * as THREE from 'three';

const { min, max, hypot, atan2, sin, cos } = Math;
const MARK = '#pet=';
/** A walk sheet's address and the beast that goes with whoever wears it ("name~family", see lib/tamed-beast.ts), or null. */
export function splitPet(sheet) { const i = sheet ? sheet.lastIndexOf(MARK) : -1; return i < 0 ? [sheet ?? null, null] : [sheet.slice(0, i), decodeURIComponent(sheet.slice(i + MARK.length))]; }

/** How large a body has to be drawn to be this long (or as tall, for those who stand up), and how far it then reaches from its middle. */
export function petSize(body, long) { const s = new THREE.Box3().setFromBufferAttribute(body.g.attributes.position).getSize(new THREE.Vector3()), k = long / max(s.z, s.y * .95, s.x * .6) / body.who.tall; return { k, reach: s.z * body.who.tall * k / 2, wide: s.x * body.who.tall * k, tall: s.y * body.who.tall * k }; }

/** size: how large it is next to a person of 1.78. close: how near it stays, where the ways are narrow. A pet named "=Werewolf" is its wearer in
 *  another shape, drawn where they stand; instead: takes the person away once the creature is there. */
export function follower(pet, { size = 1, close = 1, instead } = {}) {
  const shape = pet.startsWith('=') ? pet.slice(1) : null;
  const root = new THREE.Group(); let body = null, gone = false, unit = 1, side = .6, back = .2, x = null, z = 0, y = 0, yaw = 0, heading = 0, speed = 0, last = [0, 0];
  // the bestiary's bodies are only fetched by a party that has a beast
  Promise.all([import('../../board3d/casting.js'), assetPacksReady()]).then(([{ rolesFor, bodyOf }]) => { if (gone) return; const role = rolesFor(shape ? { name: shape, id: shape } : { pet }); body = role && !role.party && bodyOf(role, .5); if (!body) return;
    const s = petSize(body, (role.long ?? 1.5) * size); unit = shape && !role.beast ? size : s.k; if (shape) instead?.(); body.root.scale.setScalar(unit); side = (.3 * size + s.wide / 2 + .08) * close; back = max(.1, s.reach * .45); root.add(body.root); }).catch((e) => console.error('[pet]', pet, e));
  return { root,
    /** where its tamer is now, and how high the ground is there */
    step(dt, ox, oy, oz, shown = true) {
      root.visible = shown && !!body; const dx = ox - last[0], dz = oz - last[1], went = hypot(dx, dz); last = [ox, oz]; if (!body) return;
      if (went > .002 && went < 1) heading = atan2(dx, dz);
      if (shape) { const turn = atan2(sin(heading - yaw), cos(heading - yaw)); yaw += turn * min(1, max(0, dt) * 9); root.position.set(ox, oy, oz); root.rotation.y = yaw; body.update(max(0, dt), dt > 0 && went < 1 ? went / dt / unit : 0); return; }
      const tx = ox + cos(heading) * side - sin(heading) * back, tz = oz - sin(heading) * side - cos(heading) * back;
      if (x === null || hypot(tx - x, tz - z) > 4 * size + 1) { x = tx; z = tz; y = oy; yaw = heading; speed = 0; }
      if (dt <= 0) { root.position.set(x, y, z); root.rotation.y = yaw; return; }
      // it lets them go a little before it gets up, then keeps pace
      const far = hypot(tx - x, tz - z), near = .22 * size, want = far > near || speed > .3 && far > .04 ? min(far / dt, far * 5) : 0; speed += (want - speed) * min(1, dt * 9); const go = min(far, speed * dt);
      if (far > 1e-4) { x += (tx - x) / far * go; z += (tz - z) / far * go; } const v = go / dt, to = v > .25 ? atan2(tx - x, tz - z) : heading, turn = atan2(sin(to - yaw), cos(to - yaw)); if (v > .25 || Math.abs(turn) > .5) yaw += turn * min(1, dt * (v > .25 ? 9 : 3));
      y += (oy - y) * min(1, dt * 10); root.position.set(x, y, z); root.rotation.y = yaw; body.update(dt, v / unit); },
    drop() { gone = true; root.removeFromParent(); body?.dispose(); body = null; } };
}
