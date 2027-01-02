// @ts-nocheck
// Walls and floors of the planned buildings (manor, keep, temple) in every setting: each wall is one small pixel picture,
// two cells wide and as tall as the wall, so skirting, panels and friezes sit where they should; floors repeat every four.
import * as THREE from 'three';
import { setKitPeriod } from '../hd2d/kits.js';

/** The interior kit a world kit's rooms are furnished with (null: the medieval one). */
export const HOUSE_KIT = { modern_day: 'modern', modern_supernatural: 'modern', the_1920s: 'modern', cyberpunk: 'cyber', space_opera: 'space', post_apocalyptic: 'scrap', zombie_outbreak: 'modern', nuclear_winter: 'modern', drowned_world: 'modern', wuxia_xianxia: 'eastern', wuxia: 'eastern' };
export const houseKit = (setting) => (Object.hasOwn(HOUSE_KIT, setting || '') ? HOUSE_KIT[setting] : null);

const cache = new Map();
function draw(key, W, H, fn) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  let sd = 7; for (const ch of key) sd = (sd * 31 + ch.charCodeAt(0)) % 2147483647;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, px = (col, X, Y, w = 1, h = 1) => { x.fillStyle = col; x.fillRect(Math.round(X), Math.round(Y), Math.round(w), Math.round(h)); };
  fn(px, rnd);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  cache.set(key, t); return t;
}
const shade = (hex, k) => '#' + new THREE.Color(hex).multiplyScalar(k).getHexString();
const speck = (px, rnd, W, y0, y1, cols, n) => { for (let i = 0; i < n; i++) px(cols[Math.floor(rnd() * cols.length)], Math.floor(rnd() * W), y0 + Math.floor(rnd() * (y1 - y0))); };
/** Coursed blocks between two heights: each block lit along its top and dark at its joints. */
function blocks(px, rnd, W, y0, y1, bw, bh, cols, joint) {
  px(joint, 0, y0, W, y1 - y0);
  for (let r = 0, y = y0; y < y1; r++, y += bh) for (let i = -1; i < W / bw + 1; i++) { const x = i * bw + (r % 2) * bw / 2, c = cols[(((i + W / bw) % (W / bw)) * 7 + r * 3) % cols.length], h = Math.min(bh, y1 - y) - 1; if (h < 1) continue;
    px(c, x, y, bw - 1, h); px(shade(c, 1.35), x, y, bw - 1, 1); px(shade(c, .72), x, y + h - 1, bw - 1, 1); for (let k = 0; k < bw / 3; k++) px(shade(c, k % 2 ? .85 : 1.15), x + 1 + rnd() * (bw - 3), y + 1 + rnd() * (h - 2)); } }
/** Sunk panels: a frame lit on its lower edge, dark on its upper. */
function panels(px, W, y0, y1, pw, face, frame, inset = 3) { px(frame, 0, y0, W, y1 - y0); px(shade(frame, 1.35), 0, y0, W, 1); px(shade(frame, .55), 0, y1 - 1, W, 1);
  for (let x = 0; x < W; x += pw) { px(face, x + inset, y0 + inset, pw - inset * 2, y1 - y0 - inset * 2); px(shade(frame, .5), x + inset, y0 + inset, pw - inset * 2, 1); px(shade(frame, .5), x + inset, y0 + inset, 1, y1 - y0 - inset * 2); px(shade(frame, 1.5), x + inset, y1 - inset - 1, pw - inset * 2, 1); } }
const W = 64, H = 74;
const WALLS = {
  manor: {
    medieval: (px, r) => { px('#d2bf98', 0, 0, W, 46); speck(px, r, W, 0, 46, ['#c6b189', '#dccba8', '#bda87f'], 190); for (const x of [0, 32]) for (let y = 8; y < 42; y += 11) { px('#a86a4c', x + 14, y, 3, 1); px('#a86a4c', x + 15, y - 1, 1, 3); px('#8a9468', x + 30, y + 5, 1, 2); }
      px('#4c3220', 0, 0, W, 4); px('#7a5638', 0, 4, W, 1); px('#8a6240', 0, 44, W, 2); px('#3a2416', 0, 46, W, 1); panels(px, W, 47, 70, 16, '#6e4a2e', '#7e5838'); px('#4c3220', 0, 70, W, 4); },
    modern: (px, r) => { px('#a9b49e', 0, 0, W, 48); for (let x = 0; x < W; x += 8) { px('#9ba892', x, 0, 3, 48); px('#b8c2ac', x + 5, 0, 1, 48); } px('#e8e4d8', 0, 0, W, 5); px('#bdb8ac', 0, 5, W, 1); px('#ece8dc', 0, 46, W, 2); px('#a8a498', 0, 48, W, 1); panels(px, W, 49, 69, 32, '#dcd8cc', '#e6e2d6', 4); px('#f0ece0', 0, 69, W, 5); px('#a8a498', 0, 69, W, 1); },
    cyber: (px, r) => { px('#343a50', 0, 0, W, H); speck(px, r, W, 0, H, ['#2e3448', '#3b4260'], 200); for (const x of [0, 32]) { px('#1e2232', x, 0, 1, H); px('#4a5270', x + 1, 0, 1, H); } panels(px, W, 46, 70, 32, '#262a3c', '#3c435c', 3); px('#e040a8', 0, 43, W, 1); px('#7a2a66', 0, 44, W, 1); px('#1a1c28', 0, 70, W, 4); px('#50e0f0', 38, 10, 14, 1); px('#50e0f0', 38, 13, 9, 1); },
    space: (px, r) => { px('#ccd3d9', 0, 0, W, H); for (const x of [0, 32]) { px('#8f99a3', x, 0, 1, H); px('#e6ebef', x + 1, 0, 1, H); for (const y of [8, 38, 60]) { px('#8f99a3', x + 4, y, 1, 1); px('#8f99a3', x + 28, y, 1, 1); } } px('#5a88b0', 0, 40, W, 3); px('#dfe5ea', 0, 39, W, 1); px('#99a3ad', 0, 24, W, 1); px('#7a848e', 0, 66, W, 8); px('#b0bac4', 0, 66, W, 1); },
    scrap: (px, r) => { px('#a3957a', 0, 0, W, H); speck(px, r, W, 0, H, ['#94866c', '#b0a286', '#887a62'], 320); for (const [x, y, w, h] of [[6, 10, 15, 14], [40, 30, 18, 12], [24, 56, 12, 14]]) { for (let k = 0; k < h; k += 4) for (let j = 0; j < w; j += 6) px(['#8a5440', '#7a4836', '#96604a'][(k + j) % 3], x + j + (k % 8 ? 2 : 0), y + k, 5, 3); px('#6a5c46', x - 1, y, 1, h); px('#c0b296', x, y - 1, w, 1); } px('#6a4a30', 0, 48, W, 2); for (let x = 0; x < W; x += 9) px('#5a4a36', x + r() * 5, 50, 1, 6 + r() * 12); px('#54422e', 0, 70, W, 4); },
    eastern: (px, r) => { px('#dcd4c0', 0, 0, W, H); speck(px, r, W, 0, H, ['#d0c7b2', '#e6dfcc'], 140); px('#54342a', 0, 0, W, 5); px('#7a4c3a', 0, 5, W, 1); for (const x of [0, 32]) { px('#5e3a2c', x, 0, 4, H); px('#8a5a44', x + 3, 0, 1, H); } px('#5e3a2c', 0, 42, W, 3); for (const x of [4, 36]) { px('#e8dfc8', x, 45, 28, 24); for (let k = 0; k <= 28; k += 5) px('#5e3a2c', x + k, 45, 1, 24); for (let k = 0; k <= 24; k += 6) px('#5e3a2c', x, 45 + k, 28, 1); } px('#54342a', 0, 69, W, 5); },
  },
  keep: {
    medieval: (px, r) => { blocks(px, r, W, 0, H, 16, 11, ['#8c867c', '#7e796f', '#968f82', '#857c70'], '#4a453e'); px('#6a6258', 0, 66, W, 8); px('#a49c8e', 0, 66, W, 1); },
    modern: (px, r) => { blocks(px, r, W, 0, 40, 16, 8, ['#c3c6ba', '#bcc0b3', '#c9ccc1'], '#9a9e92'); blocks(px, r, W, 40, H, 16, 8, ['#5e7466', '#586e60', '#647a6c'], '#3e5046'); px('#d8b840', 0, 39, W, 2); px('#2e3a34', 0, 71, W, 3); },
    cyber: (px, r) => { panels(px, W, 0, 34, 32, '#3e4456', '#4e556a', 2); panels(px, W, 34, H, 32, '#353a4a', '#474d60', 2); for (let x = 0; x < W; x += 8) { px('#c8a030', x, 34, 4, 3); px('#1c1e26', x + 4, 34, 4, 3); } for (const x of [3, 28, 35, 60]) for (const y of [3, 30, 41, 70]) px('#8a92a8', x, y, 1, 1); },
    space: (px, r) => { panels(px, W, 0, 37, 16, '#8a949e', '#a0aab4', 2); panels(px, W, 37, H, 32, '#76808a', '#929ca6', 2); px('#c8503a', 0, 35, W, 2); for (let x = 2; x < W; x += 8) px('#d8dee4', x, 72, 1, 1); },
    scrap: (px, r) => { px('#8a857a', 0, 0, W, H); speck(px, r, W, 0, H, ['#7c776c', '#989286', '#6e695f'], 420); for (const y of [24, 49]) { px('#5e5a50', 0, y, W, 1); px('#a09a8c', 0, y + 1, W, 1); } for (let i = 0; i < 6; i++) px('#7a4e34', 4 + i * 10 + r() * 5, 2 + r() * 20, 2, 10 + r() * 22); for (let x = 34; x < 56; x += 4) { px('#8a5a3a', x, 28, 2, 42); px('#5e3c28', x + 2, 28, 2, 42); } px('#4a3426', 33, 28, 24, 1); px('#4a3426', 33, 69, 24, 1); px('#5e5a50', 0, 71, W, 3); },
    eastern: (px, r) => { blocks(px, r, W, 0, H, 16, 6, ['#80827e', '#767874', '#8a8c86'], '#565854'); px('#5e2e26', 0, 0, W, 6); px('#c09848', 0, 6, W, 1); px('#5c5e5a', 0, 66, W, 8); },
  },
  temple: {
    medieval: (px, r) => { blocks(px, r, W, 12, 64, 32, 13, ['#d0c2a2', '#c6b898', '#d8caac'], '#9a8c70'); px('#c4b48e', 0, 0, W, 12); px('#8a7a5a', 0, 11, W, 1); px('#e2d4b4', 0, 0, W, 2); for (let x = 0; x < W; x += 16) { px('#8a7a5a', x + 5, 3, 6, 1); px('#8a7a5a', x + 4, 4, 1, 5); px('#8a7a5a', x + 11, 4, 1, 5); px('#a07040', x + 7, 5, 2, 4); } px('#a89a7a', 0, 64, W, 10); px('#e2d4b4', 0, 64, W, 1); },
    modern: (px, r) => { px('#dcd6c8', 0, 0, W, 46); speck(px, r, W, 0, 46, ['#d2ccbc', '#e4dfd2'], 120); px('#b49a5a', 0, 6, W, 1); for (const x of [0, 32]) { px('#cbc4b2', x, 7, 3, 39); px('#eae5d8', x + 3, 7, 1, 39); } blocks(px, r, W, 46, 70, 32, 12, ['#a89478', '#9e8a6e', '#b09c80'], '#7a6a54'); px('#7a5a3c', 0, 44, W, 2); px('#6a5642', 0, 70, W, 4); },
    cyber: (px, r) => { px('#2e2842', 0, 0, W, H); speck(px, r, W, 0, H, ['#292338', '#352e4c'], 200); for (const x of [0, 32]) { px('#c09848', x + 15, 8, 2, 50); px('#c09848', x + 9, 20, 6, 1); px('#c09848', x + 9, 20, 1, 12); px('#c09848', x + 17, 32, 7, 1); px('#c09848', x + 23, 32, 1, 10); px('#7af0ff', x + 8, 31, 3, 3); px('#7af0ff', x + 22, 41, 3, 3); px('#191626', x, 0, 1, H); } px('#c060ff', 0, 4, W, 1); px('#1c1828', 0, 66, W, 8); },
    space: (px, r) => { px('#dcdfe0', 0, 0, W, H); for (const x of [0, 32]) { px('#a8aeb2', x, 0, 1, H); for (let k = 0; k < 14; k++) { px('#b8a468', x + 16 - k, 12 + k, 1, 26 - k); px('#c8b478', x + 16 + k, 12 + k, 1, 26 - k); } for (let k = 0; k < 10; k++) px('#e8ecee', x + 16 - k, 18 + k, k * 2 + 1, 1); } px('#4a6ea0', 0, 48, W, 4); px('#b8a468', 0, 52, W, 1); px('#8a949c', 0, 67, W, 7); },
    scrap: (px, r) => { px('#93897a', 0, 0, W, H); speck(px, r, W, 0, H, ['#857b6c', '#a0968a', '#766d60'], 360); for (const [x, c] of [[4, '#b0522e'], [20, '#d0a040'], [36, '#4a7a78'], [52, '#b0522e']]) { px(c, x + 1, 24, 6, 6); for (let k = 0; k < 4; k++) px(c, x + k * 2, 18 + (k === 0 || k === 3 ? 2 : 0), 1, 6); px(c, x + 7, 26, 2, 1); } px('#b0522e', 0, 38, W, 1); for (let x = 0; x < W; x += 6) px('#d0a040', x, 41, 3, 2); px('#5e5548', 0, 68, W, 6); },
    eastern: (px, r) => { px('#e0d8c4', 0, 0, W, H); speck(px, r, W, 0, H, ['#d4ccb6', '#eae3d2'], 120); px('#2e5a4e', 0, 0, W, 10); px('#c09848', 0, 10, W, 1); for (let x = 0; x < W; x += 16) { px('#c09848', x + 4, 3, 8, 1); px('#c09848', x + 6, 5, 4, 2); px('#a8382c', x + 1, 2, 2, 6); } for (const x of [0, 32]) { px('#8e2e24', x, 11, 6, H - 11); px('#b84c3a', x + 4, 11, 1, H - 11); px('#7a7c78', x - 1, 68, 8, 6); } px('#8e2e24', 0, 50, W, 2); blocks(px, r, W, 52, H, 16, 6, ['#84867f', '#7a7c76', '#8e9088'], '#5a5c58'); for (const x of [0, 32]) { px('#8e2e24', x, 52, 6, 16); px('#a4a69e', x, 68, 7, 6); } },
  },
};
const planks = (cols, joint, w = 8) => (px, rnd) => { for (let i = 0; i < 128 / w; i++) { let y = -Math.floor(rnd() * 40); while (y < 128) { const L = 38 + Math.floor(rnd() * 30), c = cols[Math.floor(rnd() * cols.length)]; px(c, i * w, y, w, L); for (let k = 0; k < 7; k++) px(shade(c, k % 2 ? .82 : 1.16), i * w + 1 + rnd() * (w - 2), y + rnd() * L, 1, 5 + rnd() * 12); px(joint, i * w, y, w, 1); px(shade(c, .5), i * w + 2, y + 2); px(shade(c, .5), i * w + w - 3, y + 2); y += L; } px(joint, i * w, 0, 1, 128); } };
const flags = (cols, joint) => (px, rnd) => { px(joint, 0, 0, 128, 128); for (let y = 0; y < 128; y += 32) { let x = 0; while (x < 128) { const w = Math.min(128 - x, [24, 32, 40][Math.floor(rnd() * 3)]), ww = 128 - x - w < 16 ? 128 - x : w, split = rnd() < .3; for (const [yy, hh] of split ? [[0, 16], [16, 16]] : [[0, 32]]) { const c = cols[Math.floor(rnd() * cols.length)]; px(c, x, y + yy, ww - 1, hh - 1); px(shade(c, 1.22), x, y + yy, ww - 1, 1); px(shade(c, .8), x, y + yy + hh - 2, ww - 1, 1); for (let k = 0; k < 16; k++) px(shade(c, k % 2 ? .88 : 1.1), x + 1 + rnd() * (ww - 4), y + yy + 1 + rnd() * (hh - 4), 1 + (k % 3 === 0), 1); } x += ww; } } };
const tiles = (a, b, joint, s = 16, inlay) => (px, rnd) => { for (let y = 0; y < 128; y += s) for (let x = 0; x < 128; x += s) { const k = (x + y) / s % 2, c = k ? a : b, q = .94 + rnd() * .12; px(joint, x, y, s, s); px(shade(c, q), x, y, s - 1, s - 1); px(shade(c, q * 1.18), x, y, s - 1, 1); if (inlay && k) { const m = s / 2 - 2; px(inlay, x + m, y + m - 2, 3, 7); px(inlay, x + m - 2, y + m, 7, 3); } for (let j = 0; j < 3; j++) px(shade(c, .86), x + rnd() * (s - 2), y + rnd() * (s - 2)); } };
const FLOORS = {
  manor: { medieval: planks(['#8a6442', '#7e5a3a', '#96704c'], '#4a3220'), modern: planks(['#a87850', '#9c6e48', '#b2845c'], '#6a4628', 6), cyber: tiles('#474d62', '#3e4458', '#2a2e3c', 32), space: tiles('#a8b2bc', '#9ca6b0', '#6e7882', 32), scrap: planks(['#7a6450', '#6c5844', '#86705a'], '#3a2c20'), eastern: planks(['#7a5640', '#704e3a', '#845e46'], '#3e2a1e', 12) },
  keep: { medieval: flags(['#857c70', '#79715f', '#8e8678', '#7c766e'], '#423c34'), modern: tiles('#8e948c', '#848a82', '#666c64', 32), cyber: tiles('#4e5464', '#474d5c', '#2c303c', 32), space: tiles('#7e8892', '#747e88', '#525c66', 32), scrap: flags(['#7e786c', '#746e62', '#888276'], '#48433a'), eastern: flags(['#7e807a', '#747670', '#868882'], '#4a4c48') },
  temple: { medieval: tiles('#a4583e', '#c8b088', '#6e5540', 16, '#d8b46a'), modern: tiles('#d2cab8', '#8a5a48', '#a09480', 32), cyber: tiles('#3e3658', '#352e4c', '#c09848', 32, '#7af0ff'), space: tiles('#d2d8dc', '#b8c2ca', '#94a0aa', 32, '#4a6ea0'), scrap: tiles('#8a7c68', '#6e7a72', '#4a443a', 16), eastern: tiles('#8a8c86', '#7e807a', '#5a5c58', 32) },
};
const AMB = {   // sky and ground of the fill light, its strength; the lamps' colour; the dark beyond
  medieval: { amb: [0xa89880, 0x2a1e14, .75], lamp: 0xffb870, fog: 0x080605, cap: 0x8a7a68 },
  modern: { trim: 0xd8d4c8, amb: [0xb8bcc0, 0x3a3228, .75], lamp: 0xffe0b0, fog: 0x08080a, cap: 0x5a564e, fixture: 'lamp' },
  cyber: { trim: 0x3c4258, amb: [0xb0b4d8, 0x3a2a44, 1.5], lamp: 0xff90d8, fog: 0x07060c, cap: 0x23263a, fixture: 'neon' },
  space: { trim: 0x7a858f, amb: [0xb8c8d8, 0x2a3038, .7], lamp: 0xe8f4ff, fog: 0x07090c, cap: 0x4a545e, fixture: 'panel' },
  scrap: { trim: 0x5a4c3c, amb: [0xa89c88, 0x2a2018, 1.2], lamp: 0xffc070, fog: 0x080705, cap: 0x4a4236, fixture: 'scrap' },
  eastern: { trim: 0x5a3024, amb: [0xb0a898, 0x2a2420, .75], lamp: 0xffbd73, fog: 0x080605, cap: 0x32231e, fixture: 'lantern' },
};
/** Medieval manor walls by the building's seed (dungeon panel 2026-12-31: the stencilled paper read Victorian):
 *  limewash over a timber frame, limewash painted with red false-ashlar lines, and a painted cloth hung above a
 *  plank dado. Index 0 is the stencilled plaster above. */
const MANOR_OLD = [
  null,
  (px, r) => { px('#e2dccb', 0, 0, W, H); speck(px, r, W, 0, H, ['#d8d1be', '#ebe6d6', '#cfc7b2'], 260);
    for (const x of [0, 31]) { px('#5a3c26', x, 0, 5, H); px('#7a5638', x + 1, 0, 1, H); px('#3e2818', x + 4, 0, 1, H); }
    px('#5a3c26', 0, 30, W, 4); px('#7a5638', 0, 30, W, 1); px('#3e2818', 0, 33, W, 1);
    for (let k = 0; k < 14; k++) { px('#5a3c26', 6 + k * 1.7, 34 + k * 2.6, 3, 3); px('#5a3c26', 56 - k * 1.7, 34 + k * 2.6, 3, 3); }
    px('#4c3220', 0, 0, W, 3); px('#3a2416', 0, 70, W, 4); },
  (px, r) => { px('#e6dcc4', 0, 0, W, H); speck(px, r, W, 0, H, ['#dcd2b8', '#ece4ce'], 220);
    for (let y = 9; y < 62; y += 13) { px('#a8503a', 0, y, W, 1); const o = (Math.floor(y / 13) % 2) * 16; for (let x = o; x < W; x += 32) px('#a8503a', x, y + 1, 1, 12); }
    for (let x = 4; x < W; x += 16) { px('#a8503a', x + 3, 66, 2, 2); }
    px('#8a3a2a', 0, 0, W, 3); px('#6a4a32', 0, 62, W, 8); px('#8a6646', 0, 62, W, 1); px('#3a2416', 0, 70, W, 4); },
  (px, r) => { px('#d8cfb8', 0, 0, W, 8); speck(px, r, W, 0, 8, ['#cec4ac'], 30);
    px('#6a2e28', 0, 8, W, 36); speck(px, r, W, 8, 44, ['#5e2822', '#763630', '#62302a'], 260);
    for (let x = 4; x < W; x += 16) { px('#c49a4a', x + 4, 18, 4, 4); px('#c49a4a', x + 5, 16, 2, 8); px('#c49a4a', x + 3, 19, 6, 2); px('#2e4a3a', x + 12, 32, 3, 3); }
    px('#c49a4a', 0, 9, W, 1); px('#c49a4a', 0, 42, W, 1); for (let x = 2; x < W; x += 5) px('#4a1e1a', x, 44, 2, 2);
    for (let x = 0; x < W; x += 8) { px('#6e4a2e', x, 47, 8, 23); px('#86603c', x, 47, 1, 23); px('#4a3020', x + 7, 47, 1, 23); }
    px('#4c3220', 0, 45, W, 2); px('#3a2416', 0, 70, W, 4); },
];
const MANOR_OLD_FLOOR = [null, null, tiles('#9a4a32', '#c8a878', '#5e4634', 16), planks(['#7a5a3c', '#6e5034', '#86664a'], '#3e2a1a', 10)];
const FAMILY = { building_manor: 'manor', building_keep: 'keep', building_temple: 'temple' };
/** 1920s walls (dungeon panel 2026-12-31: the 1920s and today looked the same): damask over oak wainscot in oxblood,
 *  jade or mustard; an institution's glazed brick over a green, oxblood or brown dado; a church's limestone over oak. */
const damask = (ground, figure, wood) => (px, r) => { px(ground, 0, 0, W, 46); speck(px, r, W, 0, 46, [shade(ground, .92), shade(ground, 1.06)], 160);
  for (let y = 4; y < 44; y += 12) for (let x = (y / 12 % 2) * 8; x < W; x += 16) { px(figure, x + 3, y + 2, 3, 6); px(figure, x + 1, y + 4, 7, 2); px(figure, x + 4, y, 1, 10); }
  px('#c8a24a', 0, 0, W, 2); px('#c8a24a', 0, 45, W, 1); panels(px, W, 46, 70, 16, shade(wood, .9), wood); px(shade(wood, .6), 0, 70, W, 4); };
const glazed = (face, dado) => (px, r) => { blocks(px, r, W, 0, 44, 16, 6, [face, shade(face, .97), shade(face, 1.03)], shade(face, .82)); blocks(px, r, W, 44, H, 16, 6, [dado, shade(dado, .94), shade(dado, 1.06)], shade(dado, .7)); px('#2a2522', 0, 43, W, 1); px(shade(dado, .55), 0, 71, W, 3); };
const TW_WALLS = {
  manor: [damask('#6e1e24', '#8a3038', '#5a3a22'), damask('#3f6f5e', '#4f8370', '#5a3a22'), damask('#c9a43b', '#d8b856', '#4a2e1a'), damask('#f1e7d0', '#c8a24a', '#141414')],
  keep: [glazed('#e8e0c8', '#2f5a46'), glazed('#f2f0ea', '#5c2a26'), glazed('#e8e0c8', '#6b4a2f')],
  temple: [(px, r) => { blocks(px, r, W, 0, 50, 32, 10, ['#c9bfa8', '#c0b69e', '#d2c8b2'], '#9a907a'); panels(px, W, 50, 70, 16, '#5e4024', '#6a4a2a'); px('#4a3018', 0, 70, W, 4); },
    (px, r) => { blocks(px, r, W, 0, 50, 32, 10, ['#6b4a3a', '#634434', '#755242'], '#4a3226'); panels(px, W, 50, 70, 16, '#5e4024', '#6a4a2a'); px('#4a3018', 0, 70, W, 4); }],
};
const TW_FLOORS = () => ({ manor: [planks(['#6a4a2a', '#5e4224', '#76542e'], '#3a2814', 6), tiles('#141414', '#f1e7d0', '#6a6458', 16)], keep: [tiles('#d8d0bc', '#d8d0bc', '#a8a08c', 8), tiles('#8c3a2a', '#d9c39a', '#5a4a3a', 16)], temple: [tiles('#8c3a2a', '#d9c39a', '#2a2522', 16)] });
/** Below ground in a 1920s or modern building: the service kit, whitewashed or raw brick and concrete. */
const SERVICE_WALLS = [(px, r) => blocks(px, r, W, 0, H, 16, 6, ['#e3ddd0', '#dad4c6', '#ebe5d8'], '#b8b0a0'), (px, r) => blocks(px, r, W, 0, H, 16, 6, ['#7e3b2a', '#743626', '#8a4430'], '#9a8f7e')];
const SERVICE_FLOOR = (px, rnd) => { px('#8e8c86', 0, 0, 128, 128); speck(px, rnd, 128, 0, 128, ['#86847e', '#96948e', '#7a7872'], 900); for (const y of [0, 64]) px('#6e6c66', 0, y, 128, 1); for (const x of [0, 64]) px('#6e6c66', x, 0, 1, 128); };
/** Today's buildings are derelict: the same walls stained with water and mould, the paper peeling off. */
const derelict = (fn) => (px, r) => { fn(px, r);
  for (let i = 0; i < 5; i++) { const x = r() * W, w = 6 + r() * 12; for (let y = 0; y < 30 + r() * 30; y++) px(r() < .5 ? '#7a6a48' : '#6e6040', x + Math.sin(y * .3) * 2, y, w * (1 - y / 70), 1); }
  for (let i = 0; i < 40; i++) px(r() < .5 ? '#3e4a2c' : '#4a5434', r() * W, 50 + r() * 22, 1 + r() * 3, 1 + r() * 2);
  for (let i = 0; i < 4; i++) { const x = r() * W, y = r() * 40; px('#bab4a4', x, y, 4 + r() * 8, 3 + r() * 9); px('#8a8474', x, y, 1, 4); } };
export const HOUSE_SETS = Object.keys(FAMILY);
/** The look of a planned building's set in a setting (the shape of scene.js lookOf's entries). */
export function houseLook(set, setting, { below = false, wallTint = 0xffffff, floorTint = 0xffffff, variant = 0 } = {}) {
  setKitPeriod(setting);
  const kind = FAMILY[set], kit = houseKit(setting), k = kit || 'medieval';
  // below ground every building is its keep's coursed stone and flagged floor: no wallpaper or parquet in a cellar
  // or a family crypt (dungeon panel 2026-12-31)
  const fk = below ? 'keep' : kind;
  const old = fk === 'manor' && k === 'medieval' ? 1 + variant % (MANOR_OLD.length - 1) : 0;   // never the stencilled paper in a fantasy manor
  const twenties = k === 'modern' && setting === 'the_1920s', today = k === 'modern' && !twenties;
  if (k === 'modern') {   // the 1920s and today apart: period papers and tungsten light, or the derelict building lit cold
    const pick = (list) => list[variant % list.length];
    const wf = below ? pick(SERVICE_WALLS) : twenties ? pick(TW_WALLS[kind]) : derelict(WALLS[fk][k]);
    const ff = below ? SERVICE_FLOOR : twenties ? pick(TW_FLOORS()[kind]) : FLOORS[fk][k];
    const key = `${kind}-${below ? 'b' : twenties ? 't' : 'm'}-${variant}`;
    return { cave: false, house: { kind, kit, period: twenties, derelict: today, below }, wall: () => draw(`house-wall-${key}`, W, H, wf), wallTint: twenties || below ? 0xffffff : wallTint,
      floor: () => draw(`house-floor-${key}`, 128, 128, ff), floorTint: twenties || below ? 0xffffff : floorTint, liquid: 0x2a4650, sconces: true,
      ...AMB.modern, ...(twenties ? { lamp: 0xffc074, amb: [0xb8a890, 0x3a2c1e, .8] } : { lamp: 0xe8f4ff, amb: [0x9aa4b0, 0x22262a, 1.05], cap: 0x3e3c38 }) };
  }
  // a wasteland's buildings are the old world's, ruined and squatted (wasteland panel 2026-12-31): stained, debris, tags
  const scrap = k === 'scrap';
  const floor = () => draw(`house-floor-${fk}-${k}-${old}`, 128, 128, MANOR_OLD_FLOOR[old] || FLOORS[fk][k]);
  const wall = () => draw(`house-wall-${fk}-${k}-${old}${scrap ? '-d' : ''}`, W, H, scrap ? derelict(WALLS[fk][k]) : MANOR_OLD[old] || WALLS[fk][k]);
  return { cave: false, house: { kind, kit, period: setting === 'the_1920s', below, plain: old > 0, ...(scrap && !below ? { derelict: true } : {}) }, wall, wallTint, floor, floorTint,
    liquid: 0x2a4650, sconces: true, ...AMB[k] };
}

/** A mausoleum's marble (1920s and modern crypts, round-2 panel): veined slabs over a dark skirting, a chequer floor. */
export const marbleWall = () => draw('mausoleum-wall', W, H, (px, r) => {
  for (let y = 0; y < 66; y += 22) for (let x = 0; x < W; x += 32) { px('#bcb8ae', x, y, 32, 22); px('#e8e5de', x + 1, y + 1, 30, 20); speck(px, r, 30, y + 1, y + 21, ['#dcd8d0', '#f0eee8'], 60);
    let vx = x + 4 + r() * 20; for (let k = 0; k < 20; k++) { px('#a8a49a', vx, y + 1 + k, 1, 1); vx += (r() - .5) * 2.2; } }
  px('#3a3632', 0, 66, W, 8); px('#6a6660', 0, 66, W, 1); });
export const marbleFloor = () => draw('mausoleum-floor', 128, 128, tiles('#e6e4de', '#6a6660', '#9a968e', 32));
/** A lab's white floor tiles, grouted grey (sci-fi panel 2026-12-31: the lab floor read as castle flagstones). */
export const labFloor = () => draw('lab-floor', 128, 128, tiles('#e8ecee', '#dfe4e8', '#a8b0b6', 16));
