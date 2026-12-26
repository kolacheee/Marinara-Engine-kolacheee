// Danger view (region spawns): the land's level bands as a stepped wash over the map, one colour a band, with a
// darker line where bands meet. A sheet over the land like the exploration fog's; its colour per cell comes
// from a small texture of the cells' band low levels (nearest filtered: bands have edges, never a blur).
import * as THREE from 'three';

// band low level -> colour: easy land green, then yellow, orange, red, the deepest violet (the map's key in
// WorldOverworld.tsx, DANGER_KEY, keeps the same steps)
const STEPS = [[1, [70, 170, 90]], [5, [190, 190, 70]], [10, [220, 140, 50]], [16, [200, 70, 60]], [24, [150, 70, 170]]];
export const dangerColour = (low) => { let c = STEPS[0][1]; for (const [at, rgb] of STEPS) if (low >= at) c = rgb; return c; };

export function buildDanger(W, C, PAD, day = true) {
  const w = W.GW - PAD * 2, h = W.GH - PAD * 2;
  const K = 4, tw = w * K, th = h * K;
  const data = new Uint8Array(tw * th * 4);
  const tex = new THREE.DataTexture(data, tw, th, THREE.RGBAFormat);
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.needsUpdate = true;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 1 });
  mat.visible = false;
  // unlit, so at night it is dimmed to the dark land's light (Sonnet company playtest, 2026-12-23: a bright flat wash
  // over a night map left every house and tree a black cut-out)
  if (!day) mat.color.setScalar(.38);
  const g = new THREE.PlaneGeometry(w * C, h * C, Math.round(w * C / 1.5), Math.round(h * C / 1.5)); g.rotateX(-Math.PI / 2);
  g.translate((PAD + w / 2) * C, 0, (PAD + h / 2) * C);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i); let top = 0;
    for (const [dx, dz] of [[0, 0], [.8, 0], [-.8, 0], [0, .8], [0, -.8]]) top = Math.max(top, W.heightAt(x + dx, z + dz));
    pos.setY(i, top + .35); }
  const mesh = new THREE.Mesh(g, mat); mesh.renderOrder = 6; mesh.name = 'danger';
  return {
    mesh,
    on: () => mat.visible,
    // levels: per map cell (y * width + x) the band's low level, 0 for none; null hides the view
    // (`colours`: a colour for each cell instead, by its index: a world maker's painted ground)
    set(width, height, levels, colours) {
      if (!levels || width !== w || height !== h) { mat.visible = false; return; }
      const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : levels[y * w + x]);
      for (let ty = 0; ty < th; ty++) for (let tx = 0; tx < tw; tx++) {
        const cx = Math.floor(tx / K), cy = Math.floor(ty / K), v = at(cx, cy), o = ((th - 1 - ty) * tw + tx) * 4;
        if (!v) { data[o + 3] = 0; continue; }
        // the cell's edge texels where the next cell is another band: a darker line
        const ex = tx % K, ey = ty % K, edge = (ex === 0 && at(cx - 1, cy) > 0 && at(cx - 1, cy) !== v) || (ex === K - 1 && at(cx + 1, cy) > 0 && at(cx + 1, cy) !== v)
          || (ey === 0 && at(cx, cy - 1) > 0 && at(cx, cy - 1) !== v) || (ey === K - 1 && at(cx, cy + 1) > 0 && at(cx, cy + 1) !== v);
        const [r, gg, b] = colours?.get(cy * w + cx) ?? dangerColour(v), k = edge ? .45 : 1;
        data[o] = r * k; data[o + 1] = gg * k; data[o + 2] = b * k; data[o + 3] = colours ? 150 : edge ? 200 : 105;
      }
      tex.needsUpdate = true; mat.visible = true;
    },
  };
}
