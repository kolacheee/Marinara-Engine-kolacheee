// Build mode colours (owner 2027-01-02): the player picks a colour from a palette for a piece of furniture, a floor or a
// room's walls. A model is recoloured by giving its materials the picked hue and saturation while each part keeps some
// of its own lightness, so a chair's seat and legs stay told apart; metal fittings and lamps keep their own colours.
import * as THREE from 'three';

const made = new Map();
const hsl = { h: 0, s: 0, l: 0 }, want = { h: 0, s: 0, l: 0 };

/** The material recoloured to `hex` ("#rrggbb"), made once per material and colour. */
export function tinted(mat, hex) {
  if (!mat || !hex || (mat.metalness ?? 0) > .35 || ((mat.emissiveIntensity ?? 0) > .4 && mat.emissive?.getHex?.())) return mat;
  const key = mat.uuid + hex; let out = made.get(key); if (out) return out;
  out = mat.clone(); new THREE.Color(hex).getHSL(want); mat.color.getHSL(hsl);
  // a textured face is multiplied by its colour, so it takes the hue light enough for the grain to show through
  const l = mat.map ? Math.min(.92, .38 + want.l * .62) : Math.min(.95, hsl.l * .35 + want.l * .65);
  out.color.setHSL(want.h, want.s, l); made.set(key, out); return out;
}

/** Recolours every part of a model (a group) to `hex`. */
export function tintModel(m, hex) {
  if (!m || !hex) return m;
  m.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map((q) => tinted(q, hex)) : tinted(o.material, hex); });
  return m;
}

/** A wall finish's picture: light greys a colour multiplies, drawn in the game's pixel size (32 to a cell). */
const FINISH = {};
export function wallFinish(kind) {
  if (FINISH[kind] !== undefined) return FINISH[kind];
  if (!kind) return null;
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const px = (v, a, b, w = 1, h = 1) => { x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(a, b, w, h); };
  px(236, 0, 0, 32, 32);
  if (kind === 'plaster') for (let i = 0; i < 120; i++) px(220 + Math.floor(rnd() * 30), Math.floor(rnd() * 32), Math.floor(rnd() * 32));
  else if (kind === 'stripes') for (let a = 0; a < 32; a += 8) { px(205, a, 0, 3, 32); px(250, a + 3, 0, 1, 32); }
  else if (kind === 'pattern') { for (let y = 0; y < 32; y += 16) for (let a = 0; a < 32; a += 16) for (const [dx, dy] of [[0, 6], [1, 5], [2, 4], [3, 3], [4, 4], [5, 5], [6, 6], [5, 7], [4, 8], [3, 9], [2, 8], [1, 7]]) px(200, a + dx + 4, y + dy, 1, 1); for (let a = 0; a < 32; a += 16) { px(215, a + 7, 6, 1, 1); px(215, a + 15, 14, 1, 1); } }
  else if (kind === 'panelling') for (let a = 0; a < 32; a += 8) { px(214, a, 0, 8, 32); px(170, a, 0, 1, 32); px(246, a + 1, 0, 1, 32); for (let i = 0; i < 6; i++) px(200, a + 2 + Math.floor(rnd() * 5), Math.floor(rnd() * 32), 1, 3); }
  else if (kind === 'brick') { px(160, 0, 0, 32, 32); for (let y = 0; y < 32; y += 8) for (let a = (y / 8) % 2 ? -8 : 0; a < 32; a += 16) { px(214 + Math.floor(rnd() * 24), a + 1, y + 1, 14, 6); px(238, a + 1, y + 1, 14, 1); } }
  else if (kind === 'tiles') for (let y = 0; y < 32; y += 8) for (let a = 0; a < 32; a += 8) { px(190, a, y, 8, 8); px(246, a + 1, y + 1, 6, 6); px(255, a + 1, y + 1, 2, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (FINISH[kind] = t);
}
/** The colour a finish has when the player picked none. */
export const FINISH_COLOUR = { plaster: 0xece4d2, stripes: 0xc8b890, pattern: 0xa8b8a0, panelling: 0x9a6a44, brick: 0xb0654a, tiles: 0xe8e4dc };
