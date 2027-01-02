// Build mode colours (owner 2027-01-02): the player picks a colour from a palette for a piece of furniture, a floor or a
// room's walls. A model is recoloured by giving its materials the picked hue and saturation while each part keeps some
// of its own lightness, so a chair's seat and legs stay told apart; metal fittings and lamps keep their own colours.
import * as THREE from 'three';

const made = new Map();
const hsl = { h: 0, s: 0, l: 0 }, want = { h: 0, s: 0, l: 0 };

/** The colour channels a piece's parts fall into (owner 2027-01-02: a recoloured bed must not turn one dark square):
 *  `frame` the wood, stone or body, `fabric` the main cloth (a coverlet, a seat), `fabric2` the pale cloth beside it
 *  (pillows, sheets, linen), `trim` metal fittings and gilt or painted stripes. Lamps and glowing parts
 *  belong to none and keep their colour. */
export const CHANNELS = ['frame', 'fabric', 'fabric2', 'trim'];
const FABRIC = /cloth|linen|sack|silk|felt|fur|carpet|rug|wool|leather|straw|rush/i, FRAME = /wood|board|beam|plank|oak|stone|ashlar|brick|plaster|clay|pave|wall/i;
export function channelOf(mat) {
  if (!mat) return null;
  if ((mat.emissiveIntensity ?? 0) > .4 && mat.emissive?.getHex?.()) return null;
  if ((mat.metalness ?? 0) > .35) return 'trim';
  if (mat.opacity < .9) return null;   // glass
  const name = mat.map?.__name || mat.map?.name || '';
  const c = seen(mat); c.getHSL(hsl);
  // pale, lightly coloured cloth (sheets, a mattress tick, pillows) is the second fabric; measured as HSV (HSL
  // saturation runs away near white)
  const sr = [c.r, c.g, c.b].map((v) => (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055));   // as seen on screen
  const hi = Math.max(...sr), lo = Math.min(...sr), pale = hi > .6 && (hi - lo) / hi < .32;
  if (FABRIC.test(name)) return pale || /linen/.test(name) && hsl.s < .2 ? 'fabric2' : 'fabric';
  if (FRAME.test(name)) return 'frame';
  // untextured parts: browns and near-blacks are the frame, pale cloth is the second fabric, gold and bright yellow
  // stripes are trim, anything else coloured is the main cloth
  if (hsl.h > .1 && hsl.h < .17 && hsl.s > .5 && hsl.l > .4) return 'trim';
  if (hsl.l < .14 || (hsl.h > .02 && hsl.h < .14 && hsl.s < .8 && hsl.l < .62)) return 'frame';
  return pale ? 'fabric2' : 'fabric';
}

/** A texture's grain as light greys around one brightness, so a colour multiplied over it comes out as itself (a brown
 *  wood texture times white stays brown, times blue goes near black: owner 2027-01-02, "one dark blue square"). */
const GREY = new Map();
function greyMap(tex) {
  const img = tex?.image; if (!img || !img.width) return null;
  let g = GREY.get(tex.uuid); if (g) return g;
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), px = d.data; let sum = 0; const n = px.length / 4;
  for (let i = 0; i < px.length; i += 4) sum += px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11;
  const avg = Math.max(1, sum / n);
  for (let i = 0; i < px.length; i += 4) { const v = Math.max(0, Math.min(255, Math.round(((px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11) / avg) * 215))); px[i] = px[i + 1] = px[i + 2] = v; }
  x.putImageData(d, 0, 0);
  g = new THREE.CanvasTexture(c); for (const k of ['wrapS', 'wrapT', 'magFilter', 'minFilter', 'colorSpace', 'generateMipmaps', 'flipY']) g[k] = tex[k]; g.repeat.copy(tex.repeat); g.offset.copy(tex.offset); g.__name = tex.__name;
  GREY.set(tex.uuid, g); return g;
}

/** The colour a material shows: its colour, times its texture's average when it has one (a toned texture's colour is
 *  a ratio to that average, not the colour seen). */
const AVG = new Map(), seenC = new THREE.Color();
function texAvg(tex) {
  const img = tex?.image; if (!img || !img.width) return null;
  let a = AVG.get(tex.uuid); if (a) return a;
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const px = x.getImageData(0, 0, c.width, c.height).data; let r = 0, g = 0, b = 0; const n = px.length / 4;
  for (let i = 0; i < px.length; i += 4) { r += px[i]; g += px[i + 1]; b += px[i + 2]; }
  a = new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace); AVG.set(tex.uuid, a); return a;
}
function seen(mat) { seenC.copy(mat.color); const a = mat.map ? texAvg(mat.map) : null; if (a) seenC.multiply(a); seenC.r = Math.min(1, seenC.r); seenC.g = Math.min(1, seenC.g); seenC.b = Math.min(1, seenC.b); return seenC; }

/** The material recoloured to `hex` ("#rrggbb"), made once per material and colour. */
export function tinted(mat, hex) {
  if (!mat || !hex) return mat;
  const key = mat.uuid + hex; let out = made.get(key); if (out) return out;
  out = mat.clone(); new THREE.Color(hex).getHSL(want); mat.color.getHSL(hsl);
  // a textured face gets its grain in greys and the picked colour itself over it; a plain part keeps a little of its
  // own lightness so parts of one colour stay told apart
  const grey = mat.map ? greyMap(mat.map) : null;
  if (grey) { out.map = grey; out.color.setHSL(want.h, want.s, Math.min(.98, want.l * 1.15 + .05)); }
  else out.color.setHSL(want.h, want.s, Math.min(.95, hsl.l * .25 + want.l * .75));
  made.set(key, out); return out;
}

/** Recolours a model (a group). `tint` is { frame, fabric, trim } colours by channel; an old single colour
 *  ("#rrggbb") stands for the frame and fabric both. */
export function tintModel(m, tint) {
  if (!m || !tint) return m;
  const by = typeof tint === 'string' ? { frame: tint, fabric: tint, fabric2: tint } : tint;
  const one = (q) => { const ch = channelOf(q); return ch && by[ch] ? tinted(q, by[ch]) : q; };
  m.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material); });
  return m;
}

/** Which channels a model has parts in, in CHANNELS order. */
export function channelsIn(m) {
  const got = new Set(); m?.traverse((o) => { if (o.isMesh) for (const q of [o.material].flat()) { const ch = channelOf(q); if (ch) got.add(ch); } });
  return CHANNELS.filter((c) => got.has(c));
}

/** A wall finish's picture: light greys a colour multiplies, drawn in the game's pixel size (32 to a cell). */
function finishCanvas(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d');
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const px = (v, a, b, w = 1, h = 1) => { x.fillStyle = typeof v === 'string' ? v : `rgb(${v},${v},${v})`; x.fillRect(a, b, w, h); };
  px(236, 0, 0, 32, 32);
  if (kind === 'plaster') for (let i = 0; i < 120; i++) px(220 + Math.floor(rnd() * 30), Math.floor(rnd() * 32), Math.floor(rnd() * 32));
  else if (kind === 'stripes') for (let a = 0; a < 32; a += 8) { px(205, a, 0, 3, 32); px(250, a + 3, 0, 1, 32); }
  else if (kind === 'pattern') { for (let y = 0; y < 32; y += 16) for (let a = 0; a < 32; a += 16) for (const [dx, dy] of [[0, 6], [1, 5], [2, 4], [3, 3], [4, 4], [5, 5], [6, 6], [5, 7], [4, 8], [3, 9], [2, 8], [1, 7]]) px(200, a + dx + 4, y + dy, 1, 1); for (let a = 0; a < 32; a += 16) { px(215, a + 7, 6, 1, 1); px(215, a + 15, 14, 1, 1); } }
  else if (kind === 'panelling') for (let a = 0; a < 32; a += 8) { px(214, a, 0, 8, 32); px(170, a, 0, 1, 32); px(246, a + 1, 0, 1, 32); for (let i = 0; i < 6; i++) px(200, a + 2 + Math.floor(rnd() * 5), Math.floor(rnd() * 32), 1, 3); }
  else if (kind === 'brick') { px(160, 0, 0, 32, 32); for (let y = 0; y < 32; y += 8) for (let a = (y / 8) % 2 ? -8 : 0; a < 32; a += 16) { px(214 + Math.floor(rnd() * 24), a + 1, y + 1, 14, 6); px(238, a + 1, y + 1, 14, 1); } }
  else if (kind === 'tiles') for (let y = 0; y < 32; y += 8) for (let a = 0; a < 32; a += 8) { px(190, a, y, 8, 8); px(246, a + 1, y + 1, 6, 6); px(255, a + 1, y + 1, 2, 1); }
  // floors, in their own colours as the 3D room lays them (room-flair.js roomfloor)
  else if (kind === 'boards') for (let a = 0; a < 32; a += 8) { px(a % 16 ? '#7a5436' : '#8a6240', a, 0, 8, 32); px('#5a3c26', a, 0, 1, 32); px('#5a3c26', a + 1, (a * 7) % 32, 6, 1); }
  else if (kind === 'flagstone') { px('#5e5a56', 0, 0, 32, 32); for (const [a, b, w, h, c] of [[1, 1, 14, 9, '#8a8680'], [16, 1, 15, 13, '#9a948a'], [1, 11, 9, 12, '#7e7a76'], [11, 11, 4, 20, '#9a948a'], [16, 15, 15, 8, '#8a8680'], [1, 24, 9, 7, '#9a948a'], [16, 24, 15, 7, '#7e7a76']]) px(c, a, b, w, h); }
  else if (kind === 'tile') for (let y = 0; y < 32; y += 16) for (let a = 0; a < 32; a += 16) { px((a + y) % 32 ? '#e0d4bc' : '#b85a3a', a, y, 16, 16); px('#6a4a3a', a, y, 16, 1); px('#6a4a3a', a, y, 1, 16); }
  else if (kind === 'carpet') { px('#7a2f2f', 0, 0, 32, 32); px('#a04040', 4, 4, 24, 24); px('#c8a050', 8, 8, 16, 1); px('#c8a050', 8, 23, 16, 1); }
  else if (kind === 'rushes') { px('#c8b070', 0, 0, 32, 32); for (let i = 0; i < 40; i++) px(i % 2 ? '#a08850' : '#d8c080', Math.floor(rnd() * 30), Math.floor(rnd() * 32), 3, 1); }
  return c;
}
const FINISH = {};
export function wallFinish(kind) {
  if (!kind) return null;
  if (FINISH[kind] !== undefined) return FINISH[kind];
  const t = new THREE.CanvasTexture(finishCanvas(kind)); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (FINISH[kind] = t);
}
/** A card picture of a wall finish or a floor (`kind` null: a plain painted wall), in `hex` when a colour was picked:
 *  a wall's greys are multiplied by it as in the room, a floor keeps its shading and takes the colour's hue. */
export function surfacePicture(kind, hex, size = 64) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  const src = finishCanvas(kind || 'none'); x.drawImage(src, 0, 0, 32, 32, 0, 0, size, size);
  const floor = /^(boards|flagstone|tile|carpet|rushes)$/.test(kind || '');
  const colour = hex || (!floor ? '#' + (FINISH_COLOUR[kind] ?? 0xe8e0d0).toString(16).padStart(6, '0') : null);
  if (colour) { x.globalCompositeOperation = floor ? 'color' : 'multiply'; x.fillStyle = colour; x.fillRect(0, 0, size, size); }
  return c.toDataURL('image/png');
}
/** The colour a finish has when the player picked none. */
export const FINISH_COLOUR = { plaster: 0xece4d2, stripes: 0xc8b890, pattern: 0xa8b8a0, panelling: 0x9a6a44, brick: 0xb0654a, tiles: 0xe8e4dc };
