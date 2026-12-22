// @ts-nocheck
// The people of a town as 3D figures: who they are, which way they turn, how far along their step they are.
import * as THREE from 'three';
import { Crowd, OUTFITS, person } from './folk.js';
import './wardrobe.js';

/** Settings whose clothes are made for the 3D figures; the others still wear the drawn people. */
const DRESSED = new Set(['medieval', ...Object.keys(OUTFITS)]);
export const has3dFolk = (set) => DRESSED.has(set);

const near = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

/** list: [{ seed, kid, role }]. place() them between begin() and end(), each by its number in the list. */
export function townFolk(list, { q = .3, set } = {}) {
  const who = list.map((p) => person(p.seed, { ...p, set })), C = new Crowd(who, { q }), n = who.length;
  const x = new Float32Array(n).fill(NaN), z = new Float32Array(n), turn = new Float32Array(n), step = new Float32Array(n), go = new Float32Array(n);
  const box = new THREE.Frustum(), M = new THREE.Matrix4(), at = new THREE.Sphere(new THREE.Vector3(), 1.6); let seen = null;
  who.forEach((_, i) => { turn[i] = list[i].turn ?? Math.sin(i * 7.3) * 1.3; step[i] = (i * .377) % 1; });
  return {
    group: C.group,
    tall: (i) => who[i].tall,
    get shown() { return C.shown; },
    begin(cam) { C.begin(); seen = null; if (cam && C.group.parent) { cam.updateMatrixWorld(); C.group.updateWorldMatrix(true, false); box.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(C.group.matrixWorld)); seen = box; } },
    /** look: a point they turn to while they stand */
    place(i, px, y, pz, dt, look) { if (Number.isNaN(x[i])) { x[i] = px; z[i] = pz; }
      const dx = px - x[i], dz = pz - z[i], d = Math.hypot(dx, dz), walks = dt > 0 && d / dt > .3 && d < 1; x[i] = px; z[i] = pz;
      go[i] += ((walks ? 1 : 0) - go[i]) * Math.min(1, dt * 9);
      if (walks) { turn[i] = near(turn[i], Math.atan2(dx, dz), Math.min(1, dt * 9)); step[i] += d * .62 / who[i].tall; }
      else { step[i] += dt * .3; if (look) turn[i] = near(turn[i], Math.atan2(look.x - px, look.y - pz), Math.min(1, dt * 4)); }
      at.center.set(px, y + .8, pz); if (seen && !seen.intersectsSphere(at)) return;
      C.put(i, px, y, pz, turn[i], step[i], go[i] > .5); },
    end() { C.end(); },
  };
}
