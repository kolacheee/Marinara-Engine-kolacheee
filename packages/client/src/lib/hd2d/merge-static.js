// @ts-nocheck
// Joins a room's hundreds of small still pieces into a few meshes, so a floor draws in tens of calls, not hundreds.
// Pieces that differ only in colour share one material: the colour moves into the vertices.
import * as THREE from 'three';

const still = (o) => o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !o.customDepthMaterial && o.geometry.attributes.normal && [].concat(o.material).every((m) => m.isMeshStandardMaterial && !m.transparent);
const shared = new Map(), LIFT = 4;   // colours are stored at a quarter: a tint may brighten its texture past 1
const keyOf = (m) => [m.map ? m.map.id : 0, Math.round(m.roughness * 5), Math.round(m.metalness * 5), m.flatShading ? 1 : 0, m.side, m.alphaTest, m.emissiveMap ? m.emissiveMap.id : 0, m.emissive.getHex() && m.emissiveIntensity ? m.emissive.getHex() + '*' + m.emissiveIntensity : 0, ...[m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap].map((t) => (t ? t.id : 0))].join();
function materialFor(m) { const k = keyOf(m); if (shared.has(k)) return shared.get(k); const c = m.clone(); c.color.setScalar(LIFT); c.vertexColors = true; c.roughness = Math.round(m.roughness * 5) / 5; c.metalness = Math.round(m.metalness * 5) / 5; shared.set(k, c); return c; }

/** Merge every still mesh under `root`, except inside the groups in `skip`, into meshes added to `into` (whose frame they take). */
export function mergeStill(root, into, skip) {
  into.updateWorldMatrix(true, false); const inv = into.matrixWorld.clone().invert(), bins = new Map(), gone = [];
  const walk = (o) => { if (skip && skip.has(o)) return; if (o !== root && !o.visible) { if (o.isMesh) gone.push(o); return; } if (still(o)) {
    const mats = [].concat(o.material), geo = o.geometry, all = geo.index ? geo.index.count : geo.attributes.position.count, parts = Array.isArray(o.material) ? geo.groups.map((q) => [mats[q.materialIndex], q.start, q.count]) : [[mats[0], 0, all]];
    o.updateWorldMatrix(true, false); const mx = inv.clone().multiply(o.matrixWorld);
    for (const [m, start, count] of parts) { if (!m) continue; const k = keyOf(m) + (o.castShadow ? '/s' : '/') + (o.receiveShadow ? 'r' : ''); if (!bins.has(k)) bins.set(k, { m: materialFor(m), cast: o.castShadow, recv: o.receiveShadow, list: [], nv: 0, ni: 0 }); const b = bins.get(k); b.list.push([geo, mx, m, start, count]); b.nv += geo.index && parts.length === 1 ? geo.attributes.position.count : count; b.ni += count; }
    gone.push(o); }
    for (const c of o.children) walk(c); };
  walk(root);
  const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const b of bins.values()) { const pos = new Float32Array(b.nv * 3), nor = new Int16Array(b.nv * 3), uv = new Float32Array(b.nv * 2), col = new Uint16Array(b.nv * 3), idx = b.nv > 65535 ? new Uint32Array(b.ni) : new Uint16Array(b.ni); let p = 0, i = 0;
    for (const [geo, mx, m, start, count] of b.list) { const A = geo.attributes, ix = geo.index, whole = ix && count === ix.count, n = whole ? A.position.count : count, flip = mx.determinant() < 0; nm.getNormalMatrix(mx);
      for (let k = 0; k < n; k++) { const s = whole ? k : ix ? ix.getX(start + k) : start + k, q = (p + k) * 3; v.fromBufferAttribute(A.position, s).applyMatrix4(mx); pos[q] = v.x; pos[q + 1] = v.y; pos[q + 2] = v.z; v.fromBufferAttribute(A.normal, s).applyMatrix3(nm).normalize(); nor[q] = v.x * 32767; nor[q + 1] = v.y * 32767; nor[q + 2] = v.z * 32767;
        if (A.uv) { uv[(p + k) * 2] = A.uv.getX(s); uv[(p + k) * 2 + 1] = A.uv.getY(s); } const vc = m.vertexColors && A.color; const c = (x, a) => Math.min(65535, x * a / LIFT * 65535); col[q] = c(m.color.r, vc ? vc.getX(s) : 1); col[q + 1] = c(m.color.g, vc ? vc.getY(s) : 1); col[q + 2] = c(m.color.b, vc ? vc.getZ(s) : 1); }
      for (let k = 0; k < count; k++) { const t = flip ? k - k % 3 + (2 - k % 3) : k; idx[i++] = p + (whole ? ix.getX(t) : t); } p += n; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3, true)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    const m = new THREE.Mesh(g, b.m); m.castShadow = b.cast; m.receiveShadow = b.recv; m.matrixAutoUpdate = false; into.add(m); }
  for (const o of gone) { const keep = o.children.filter((c) => !gone.includes(c)); for (const c of keep) o.parent.attach(c); o.removeFromParent(); }
}

/** One level: its fixed pieces together, and the walls that drop together (same z) together. A tall piece of furniture (`over`)
 *  drops on its own. */
export function mergeLevel(g, cut, keep) {
  g.updateMatrixWorld(true); const skip = new Set(keep || []), byZ = new Map(); for (const c of cut) { const z = c.over ? 'o' + c.over.join() : c.z.toFixed(2); if (!byZ.has(z)) byZ.set(z, []); byZ.get(z).push(c); if (c.full) skip.add(c.full); if (c.low) skip.add(c.low); }
  mergeStill(g, g, skip); const out = [];
  for (const cs of byZ.values()) { const full = new THREE.Group(), low = new THREE.Group(); g.add(full, low); low.visible = false;
    for (const [k, into] of [['full', full], ['low', low]]) { const holder = new THREE.Group(); g.add(holder); for (const c of cs) if (c[k]) { c[k].visible = true; holder.attach(c[k]); } mergeStill(holder, into); for (const o of [...holder.children]) { let live = false; o.traverse((q) => { if (q.isMesh || q.isSprite || q.isLight) live = true; }); if (live) into.attach(o); } holder.removeFromParent(); }
    out.push({ z: cs[0].z, over: cs[0].over, full, low }); }
  return out;
}
