// Resolved TilePack surfaces shared by the two 3D views. No fetching/selection of packs here.
import * as THREE from 'three';
import { tilePackPixels } from '@marinara-engine/shared';

/** Each slot lists preferred tile IDs. Keep native pixels: a multi-cell pattern is never squeezed to one cell.
 * Images and GPU resources belong to this build, so replacements cannot reuse an atlas by id/version alone. */
export async function loadTileSurfaces(pack, slots) {
  if (!pack) return null;
  const size = pack.tilePackVersion === 2 ? pack.tileSize : 16;
  const sheets = new Map();
  const imageOf = (id) => {
    if (!sheets.has(id)) sheets.set(id, new Promise((resolve) => {
      const sheet = pack.sheets?.find((s) => s.id === id);
      if (!sheet) return resolve(null);
      const image = new Image();
      image.onload = () => resolve(image.width === sheet.width && image.height === sheet.height ? image : null);
      image.onerror = () => resolve(null);
      image.src = sheet.png;
    }));
    return sheets.get(id);
  };
  const entries = [];
  for (const ids of slots) {
    let variants = [];
    for (const id of ids) {
      const source = pack.tiles[id];
      if (!source?.length) continue;
      // Same pattern preference as the flat view; otherwise deterministic variants per cell.
      const pattern = pack.tilePackVersion === 2 && source.find((r) => (r.w ?? 1) > 1 || (r.h ?? 1) > 1);
      const selected = pattern ? [pattern] : source;
      variants = (await Promise.all(selected.map(async (r) => {
        const w = pack.tilePackVersion === 2 ? r.w ?? 1 : 1, h = pack.tilePackVersion === 2 ? r.h ?? 1 : 1;
        const canvas = document.createElement('canvas'); canvas.width = w * size; canvas.height = h * size;
        const ctx = canvas.getContext('2d');
        if (pack.tilePackVersion === 2) {
          const image = await imageOf(r.sheet);
          if (!image || (r.x + w) * size > image.width || (r.y + h) * size > image.height) return null;
          ctx.drawImage(image, r.x * size, r.y * size, w * size, h * size, 0, 0, w * size, h * size);
        } else ctx.putImageData(new ImageData(tilePackPixels(pack, r), 16, 16), 0, 0);
        return { w, h, pixels: ctx.getImageData(0, 0, w * size, h * size).data };
      }))).filter(Boolean);
      if (variants.length) break;
    }
    entries.push(variants);
  }
  const all = entries.flat();
  if (!all.length) return null;
  const width = Math.max(...all.map((e) => e.w)) * size, height = Math.max(...all.map((e) => e.h)) * size;
  // ponytail: bounded texture-array allocation; oversized custom packs keep built-ins. Page the atlas if needed.
  if (all.length > 256 || width * height * all.length * 4 > 64 * 1024 * 1024) {
    console.warn('[tilepack3d] Surface atlas exceeds 64 MiB / 256 layers; keeping built-in surfaces.');
    return null;
  }
  const pixels = new Uint8Array(width * height * all.length * 4), rects = new Float32Array(slots.length * 8 * 4);
  let layer = 0;
  entries.forEach((variants, slot) => variants.forEach((e, v) => {
    for (let y = 0; y < e.h * size; y++) pixels.set(e.pixels.subarray(y * e.w * size * 4, (y + 1) * e.w * size * 4), (layer * width * height + y * width) * 4);
    rects.set([layer++, e.w, e.h, variants.length], (slot * 8 + v) * 4);
  }));
  const texture = new THREE.DataArrayTexture(pixels, width, height, all.length);
  texture.colorSpace = THREE.SRGBColorSpace;
  const table = new THREE.DataTexture(rects, 8, slots.length, THREE.RGBAFormat, THREE.FloatType);
  for (const t of [texture, table]) { t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; }
  return { texture, table, entries, uniforms: { tPack: { value: texture }, tPackRects: { value: table }, uPackSize: { value: size } },
    dispose() { texture.dispose(); table.dispose(); } };
}

// p is in map cells, with north at decreasing y. texelFetch avoids both padding bleed and vertical flips.
export const tileSurfaceGLSL = `
precision highp sampler2DArray;
uniform sampler2DArray tPack;
uniform sampler2D tPackRects;
uniform float uPackSize;
vec4 tileSurface(int slot, vec2 p) {
  vec4 first = texelFetch(tPackRects, ivec2(0, slot), 0);
  if (first.w < .5) return vec4(0.);
  vec2 cell = floor(p);
  float pick = mod(mod(cell.x * 17. + cell.y * 31., first.w) + first.w, first.w);
  vec4 rect = texelFetch(tPackRects, ivec2(int(pick), slot), 0);
  vec2 pixel = floor(mod(p, rect.yz) * uPackSize);
  return texelFetch(tPack, ivec3(ivec2(pixel), int(rect.x)), 0);
}
`;
