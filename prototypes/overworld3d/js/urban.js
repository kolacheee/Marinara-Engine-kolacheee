// Urban fabric outside the named settlements: the map's city, slums and industry looks built up as 2x2-unit blocks on a
// street grid (asphalt streets with kerbs in the ground, blocks from the world style's urbanBlock). Plans before the
// ground is made (the streets go into W.street); W.urb marks built units so trees and props keep off them.
import * as THREE from 'three';
import { S } from './worldmap.js';
import { rng } from './noise.js';
import { Kit, Frame, matFor } from './kit.js';
import { STYLES, styleOf } from './styles.js';

const KINDS = new Set(['city', 'slums', 'industry']);
export function prepare(W) {
  const ST = STYLES[styleOf(W.data.family)]; W.urb = new Uint8Array(W.UW * W.UH); W.urbBlocks = [];
  if (!ST?.urbanBlock) return;
  const unitKind = (ux, uz) => { const x = ux + .5, z = uz + .5, k = W.lookName(x, z); if (!KINDS.has(k) || W.own[uz * W.UW + ux] >= 0 || W.isWater(x, z) || W.riverDist(x, z) < .5) return null; return k; };
  for (let bz = 2; bz < W.UH - 3; bz += 2) for (let bx = 2; bx < W.UW - 3; bx += 2) {
    const ks = [unitKind(bx, bz), unitKind(bx + 1, bz), unitKind(bx, bz + 1), unitKind(bx + 1, bz + 1)];
    if (ks.some((k) => !k)) continue;
    // the ground under the block's streets (all four units), buildings only clear of the overworld's ways
    for (let j = bz * S; j < (bz + 2) * S; j++) for (let i = bx * S; i < (bx + 2) * S; i++) {
      const x = (i + .5) / S, z = (j + .5) / S, fx = x % 2, fz = z % 2, d = Math.min(fx, 2 - fx, fz, 2 - fz);
      W.street[j * W.NW + i] = Math.min(W.street[j * W.NW + i], d < .45 ? d : 3.85); }
    const cx = bx + 1, cz = bz + 1;
    if (W.roadDist(cx, cz) < 1.15) continue;
    for (const [dx, dz] of [[0, 0], [1, 0], [0, 1], [1, 1]]) W.urb[(bz + dz) * W.UW + bx + dx] = 1;
    W.urbBlocks.push({ x: cx, z: cz, kind: ks[0] });
  }
}
export async function build(W, o) {
  const ST = STYLES[styleOf(W.data.family)];
  if (!ST?.urbanBlock || !W.urbBlocks.length) return null;
  const K = new Kit(), group = new THREE.Group();
  for (const b of W.urbBlocks) { const R = rng((b.x * 7919) ^ (b.z * 104729) ^ W.seed); ST.urbanBlock(K, new Frame(b.x, W.heightAt(b.x, b.z), b.z, 0), b.kind, R); }
  group.add(K.mesh((key) => matFor(key, o.night)));
  console.log('urban blocks', W.urbBlocks.length);
  return { group };
}
