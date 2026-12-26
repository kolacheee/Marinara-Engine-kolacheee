// More than one season on one map: a story holds places at a season of their own (a valley kept at harvest, a ridge
// under forty winters), and each stretch of land is drawn in its nearest place's.
import * as THREE from 'three';
import { C, PAD } from './worldmap.js';

const PX = 4;   // points of the season picture a unit
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };

/** The seasons a map is drawn in: `cells` one a map cell, row by row (0 spring to 3 winter, null as `main`, the day's).
 *  Null when the whole map has one. Where two meet, the line between them runs a little uneven. */
export function seasonMap(W, cells, main) {
  if (!cells) return null;
  const { width, height } = W.data, of = (x, y) => cells[Math.max(0, Math.min(height - 1, y)) * width + Math.max(0, Math.min(width - 1, x))] ?? main;
  const list = [...new Set(cells.map((s) => s ?? main))]; if (list.length < 2) return null;
  const w = Math.round(W.UW * PX), h = Math.round(W.UH * PX), data = new Uint8Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = (i + .5) / PX, z = (j + .5) / PX, cx = x / C - PAD - .5, cy = z / C - PAD - .5, x0 = Math.floor(cx), y0 = Math.floor(cy);
    const near = [of(x0, y0), of(x0 + 1, y0), of(x0, y0 + 1), of(x0 + 1, y0 + 1)];
    if (near.every((s) => s === near[0])) { data[j * w + i] = near[0]; continue; }
    // the season with the most of the four cells round this point, by how near each is
    const u = cx - x0 + (noise(x * .55, z * .55) - .5) * .5, v = cy - y0 + (noise(x * .55 + 40, z * .55 + 17) - .5) * .5, part = [0, 0, 0, 0];
    [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v].forEach((k, n) => (part[near[n]] += k)); data[j * w + i] = part.indexOf(Math.max(...part)); }
  const tex = new THREE.DataTexture(data, w, h, THREE.RedFormat); tex.needsUpdate = true;
  const at = (x, z) => data[Math.max(0, Math.min(h - 1, Math.floor(z * PX))) * w + Math.max(0, Math.min(w - 1, Math.floor(x * PX)))];
  /** A material that reads one season for the whole map reads it from the picture instead. */
  const paint = (mat, swap) => { const prev = mat.onBeforeCompile; mat.customProgramCacheKey = () => `seasons ${mat.uuid}`; mat.onBeforeCompile = (sh, r) => { prev.call(mat, sh, r); sh.uniforms.tSeason = { value: tex }; sh.uniforms.uSeasonSize = { value: new THREE.Vector2(W.UW, W.UH) }; swap(sh, 'int(texture2D(tSeason, vWP.xz / uSeasonSize).r * 255. + .5)', 'uniform sampler2D tSeason; uniform vec2 uSeasonSize;'); }; };
  return { list, at, paint };
}

const V = new THREE.Vector3(), M = new THREE.Matrix4();
/** Of models built for the whole map in one season, only those standing where it is that season. */
export function keepSeason(group, map, season) {
  group.updateMatrixWorld(true); const gone = [];
  group.traverse((o) => {
    if (o.isInstancedMesh) { let n = 0; for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); V.setFromMatrixPosition(M).applyMatrix4(o.matrixWorld); if (map.at(V.x, V.z) !== season) continue;
        if (n !== i) { o.setMatrixAt(n, M); if (o.instanceColor) o.instanceColor.array.copyWithin(n * 3, i * 3, i * 3 + 3); } n++; }
      o.count = n; o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; if (!n) gone.push(o); return; }
    if (!o.isMesh && !o.isSprite && !o.isLight) return;
    const pos = o.geometry?.attributes?.position;
    // a small model moved as one stands where its middle is; a merged one is sorted face by face
    if (!pos || o.isSprite || !(o.position.x === 0 && o.position.z === 0)) { V.setFromMatrixPosition(o.matrixWorld); if (map.at(V.x, V.z) !== season) gone.push(o); return; }
    const index = o.geometry.index, count = index ? index.count : pos.count, keep = [];
    for (let i = 0; i < count; i += 3) { let x = 0, z = 0; for (let k = 0; k < 3; k++) { V.fromBufferAttribute(pos, index ? index.getX(i + k) : i + k).applyMatrix4(o.matrixWorld); x += V.x; z += V.z; }
      if (map.at(x / 3, z / 3) === season) for (let k = 0; k < 3; k++) keep.push(index ? index.getX(i + k) : i + k); }
    if (!keep.length) gone.push(o); else if (keep.length < count) { o.geometry = o.geometry.clone(); o.geometry.setIndex(keep); o.geometry.clearGroups(); } });
  for (const o of gone) o.removeFromParent();
  return group;
}
