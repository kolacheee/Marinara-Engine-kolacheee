// @ts-nocheck
// The people of a town: drawn figures (standing, breathing, blinking, walking; from the front, the side and behind)
// kept as palette numbers, so every person picks their own skin, hair and cloth. All of a crowd is one instanced draw.
// A look's file holds 7 columns x 3 rows of 128 x 216 cells, one byte a pixel: 0 nothing, else class * 5 + shade + 1.
import * as THREE from 'three';
import { hd2dAsset } from './models.js';

export const CELL_W = 128, CELL_H = 216, COLS = 7, ROWS = 3;
/** World units a drawn pixel stands for: a grown person (about 172 pixels) is 1.41 tall. */
export const PX = 2.1 / 256;
const SW = CELL_W * COLS, SH = CELL_H * ROWS;
/** Children are drawn as children and stand a little smaller still. */
export const KID_SCALE = .8;

// ---------- colours ----------
const NAT = ['#f6d5b8', '#efc49e', '#e3ad82', '#d09a6a', '#b98556', '#9a5f3a', '#7a4a2e', '#5a3524'];
const EYES = ['#6e3e24', '#a86230', '#eca42c', '#40c460', '#30ccbe', '#408cfa', '#aab8cc', '#785ac8'];
const HAIR = ['#2e2a33', '#4a3428', '#6b4a2f', '#8a5a34', '#b8432a', '#c9a24a', '#5a2f3a', '#1e1a22', '#d8b878'];
const GREY = ['#b8b8c0', '#d8d4d0', '#8f8c96', '#e8e4de'];
const DYE = ['#e0489a', '#38b8c8', '#7a4ad8', '#58c858', '#e8e0f0', '#e8603a'];
// cloth by setting: main, second, accent, leather
const CLOTH = {
  medieval: [['#7a4a3a', '#5f7a4a', '#3f5f7a', '#8a6a3a', '#6a4a6a', '#9a4a3a', '#4a6a6a', '#a8884a', '#55607a', '#7a2f3a', '#3a5a4a', '#8a5a6a'], ['#4a4352', '#5a4a3e', '#3a3a4e', '#6b5a48', '#34507a', '#3f3530', '#586048', '#70584a'], ['#c9562e', '#d1a038', '#5f7a3a', '#2f6e68', '#b84a32', '#e3d9c0', '#8a2f3a', '#3f5f9a'], ['#6b4630', '#5a3d2c', '#4a3428', '#3f3640']],
};
// skins, horn colours and eyes of the peoples that differ from humans
const RACE = {
  elf: { skin: NAT.slice(0, 5) },
  orc: { skin: ['#7fa65a', '#4f7a4a', '#8a9a6a', '#9aa47a', '#6b7a5a'] },
  tiefling: { skin: ['#c8503c', '#b49ad8', '#8a3a4a', '#3f5a9a', ...NAT.slice(2, 6)], horn: ['#2e2a33', '#4a3a4a', '#d8cbb0', '#5a2f3a'] },
  goblin: { skin: ['#7fa65a', '#9aa45a', '#6b8a4a'] },
  fae: { skin: [...NAT.slice(0, 6), '#a8c8a0'], horn: ['#8a6a48', '#d8cbb0', '#6b4a2f'] },
};
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v * (1 - t) + b[i] * t));
function toHsv([r, g, b]) { r /= 255; g /= 255; b /= 255; const v = Math.max(r, g, b), d = v - Math.min(r, g, b); let h = 0;
  if (d) h = v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h / 6, v ? d / v : 0, v]; }
function toRgb(h, s, v) { const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f));
  return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6].map((c) => Math.round(c * 255)); }
/** One colour as an outline and four shades: shadows lean to violet, the light to amber. */
export function ramp(hex, sat = 1) { const [h, s, v] = toHsv(rgbOf(hex)), toward = (to, by) => { const d = ((((to - h + .5) % 1) + 1) % 1) - .5; return (((h + d * by) % 1) + 1) % 1; };
  return [[.25, .15, 1], [.22, .46, 1.15], [.12, .72, 1.1], [0, 1, 1], [.16, 1.2, .75]].map(([hs, vs, ss], i) => toRgb(i === 3 ? h : toward(i === 4 ? .12 : .72, hs), Math.min(1, s * ss * sat), Math.min(1, i === 4 ? v + (1 - v) * .42 : v * vs))); }
/** The 256 colours of one person, RGBA. */
export function palette({ skin, hair, main, second, accent, leather, metal = '#d9a93f', white = '#e9e2d0', horn = '#d8cbb0', eye }) {
  const out = new Uint8Array(256 * 4), set = (i, c) => { out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255; };
  const sk = ramp(skin, .95), E = rgbOf(eye);
  for (const [k, r] of Object.entries({ 1: sk, 2: ramp(hair), 3: ramp(main), 4: ramp(second), 5: ramp(accent), 6: ramp(leather), 7: ramp(metal), 8: ramp(white), 13: ramp(horn) })) r.forEach((c, t) => set(k * 5 + t + 1, c));
  set(71, [36, 22, 31]); set(72, mix(E, [30, 22, 30], .3)); set(73, E); set(74, mix(sk[1], [150, 50, 60], .45)); set(75, [250, 247, 242]);
  return out; }

// ---------- the drawings ----------
let listing = null; const sheets = new Map();
const catalogue = () => (listing ??= fetch(hd2dAsset('people/people.json')).then((r) => { if (!r.ok) throw new Error('people ' + r.status); return r.json(); }).catch((e) => { listing = null; throw e; }));
function sheet(set, id) { const key = set + '/' + id; if (!sheets.has(key)) { const p = fetch(hd2dAsset('people/' + key + '.bin')).then(async (r) => { if (!r.ok) throw new Error(key + ' ' + r.status);
  const b = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()); if (b.length !== SW * SH) throw new Error(key + ' size'); return b; }); p.catch(() => sheets.delete(key)); sheets.set(key, p); } return sheets.get(key); }

const rngOf = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pickOf = (r, xs) => xs[Math.floor(r() * xs.length)];
/** A shuffled deck: every card comes up before any comes up twice. */
const deck = (r, xs) => { let d = []; return () => { if (!d.length) { d = [...xs]; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } } return d.pop(); }; };

/** The colours one person of a look wears. */
export function dress(look, set, r) {
  const C = CLOTH[set] || CLOTH.medieval, R = { ...RACE[look.race], ...look.colours }, main = pickOf(r, R.main || C[0]);
  const hair = look.old ? pickOf(r, GREY) : pickOf(r, R.hair || (C[4] && r() < C[4] ? DYE : HAIR));
  return palette({ skin: pickOf(r, R.skin || NAT.slice(1)), hair, main, second: pickOf(r, (R.second || C[1]).filter((c) => c !== main)), accent: pickOf(r, R.accent || C[2]), leather: pickOf(r, R.leather || C[3]),
    ...(R.metal || C[5] ? { metal: pickOf(r, R.metal || C[5]) } : {}), ...(R.white ? { white: pickOf(r, R.white) } : {}), ...(R.horn ? { horn: pickOf(r, R.horn) } : {}), eye: pickOf(r, R.eye || EYES) }); }

/** Which looks a town draws from: people of its setting, some of them of other peoples; `share` is how many are not human
 *  (0 to 1), `races` which ones (null = those the setting has). */
async function cast(set, seed, { share, races = null, grown = 22, small = 6 } = {}) {
  const all = await catalogue(), name = all[set] ? set : 'medieval', L = all[name].looks, r = rngOf(seed * 97 + 5), other = share ?? all[name].share ?? 0;
  const take = (xs, n) => { const d = deck(r, xs), out = []; for (let i = 0; i < Math.min(n, xs.length); i++) out.push(d()); return out; };
  const plain = L.filter((l) => !l.kid && !l.role && l.race === 'human'), odd = L.filter((l) => !l.kid && !l.role && l.race !== 'human' && (!races || races.includes(l.race)));
  const nOdd = odd.length ? Math.min(odd.length, Math.round(grown * other)) : 0;
  const women = plain.filter((l) => l.sex === 'f'), men = plain.filter((l) => l.sex !== 'f'), half = Math.ceil((grown - nOdd) / 2);
  return { name, looks: [...take(women, half), ...take(men, half), ...take(odd, nOdd), ...take(L.filter((l) => l.kid), small)], all: L }; }

// ---------- one figure on its own (a stall's keeper, a guard) ----------
/** A person standing: their texture shows the front, breathing and blinking (`blink(clock)`). */
export async function standing(set, seed, role = null) {
  const all = await catalogue(), name = all[set] ? set : 'medieval', r = rngOf(seed), L = all[name].looks, mine = role ? L.filter((l) => l.role === role) : [];
  const look = pickOf(r, mine.length ? mine : L.filter((l) => !l.kid && !l.role && !l.aid)), ix = await sheet(name, look.id), pal = dress(look, name, r);
  const c = document.createElement('canvas'); c.width = CELL_W * 3; c.height = CELL_H; const g = c.getContext('2d'), im = g.createImageData(c.width, c.height);
  for (let y = 0; y < CELL_H; y++) for (let x = 0; x < c.width; x++) { const k = ix[y * SW + x]; if (k) for (let j = 0; j < 4; j++) im.data[(y * c.width + x) * 4 + j] = pal[k * 4 + j]; }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(1 / 3, 1);
  const ph = r() * 40; t.userData = { look: look.id, breathe: (clock) => { t.offset.x = ((clock * .9 + ph) % 4 < .16 ? 2 : Math.floor(clock * 1.3 + ph) % 2) / 3; } };
  return t; }

// ---------- a crowd ----------
const PAL_ROWS = 2048;
/** `who[i]` = { kid, home } for each person (home: a number shared by a household, which is of one people). Returns the
 *  instanced mesh (hidden until its drawings are in) and `pose(i, row, frame, flip)`. */
export function crowdOf(set, seed, who, opt = {}) {
  const n = Math.max(1, who.length), cell = new Float32Array(n * 4), geo = new THREE.PlaneGeometry(CELL_W * PX, CELL_H * PX);
  const cellA = new THREE.InstancedBufferAttribute(cell, 4); cellA.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('aCell', cellA); const wear = new Float32Array(n * 2), wearA = new THREE.InstancedBufferAttribute(wear, 2); geo.setAttribute('aWear', wearA);
  const one = new THREE.DataArrayTexture(new Uint8Array(1), 1, 1, 1); one.format = THREE.RedFormat; one.needsUpdate = true;
  const U = { uPpl: { value: one }, uPpal: { value: null } };
  const patch = (m, lit) => { m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('void main() {', 'attribute vec4 aCell; attribute vec2 aWear; varying vec2 vAt; flat varying ivec4 vWho;\nvoid main() {')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvAt = vec2(mix(uv.x, 1. - uv.x, aCell.z) * ${CELL_W}., (1. - uv.y) * ${CELL_H}.); vWho = ivec4(int(aCell.x) * ${CELL_W}, int(aCell.y) * ${CELL_H}, int(aWear.x), int(aWear.y));`);
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', `uniform lowp sampler2DArray uPpl; uniform sampler2D uPpal; varying vec2 vAt; flat varying ivec4 vWho;
vec4 personAt(vec2 p) { ivec2 q = ivec2(clamp(floor(p), vec2(0.), vec2(${CELL_W - 1}., ${CELL_H - 1}.))) + vWho.xy; int k = int(texelFetch(uPpl, ivec3(q, vWho.z), 0).r * 255. + .5); return k == 0 ? vec4(0.) : vec4(texelFetch(uPpal, ivec2(k, vWho.w), 0).rgb, 1.); }
vec4 person() { vec2 f = vec2(length(vec2(dFdx(vAt.x), dFdy(vAt.x))), length(vec2(dFdx(vAt.y), dFdy(vAt.y)))); float s = max(f.x, f.y); vec4 c = vec4(0.);
  if (s <= 1.1) return personAt(vAt);   // near: the drawing's own pixels
  int n = s < 2.6 ? 2 : 3; for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) c += personAt(vAt + ((vec2(x, y) + .5) / float(n) - .5) * f);   // far: the average of what a screen pixel covers
  return c.a > 0. ? vec4(c.rgb / c.a, c.a / float(n * n)) : c; }
void main() {`).replace('#include <map_fragment>', 'vec4 who4 = person(); if (who4.a < .5) discard; diffuseColor.rgb *= who4.rgb;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= who4.rgb;'); };
    m.customProgramCacheKey = () => 'people' + (lit ? 1 : 0); return m; };
  const mesh = new THREE.InstancedMesh(geo, patch(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: .12 }), true), n);
  mesh.customDepthMaterial = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), false); mesh.castShadow = true; mesh.frustumCulled = false; mesh.count = who.length; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.visible = false;
  let gone = false; mesh.addEventListener('dispose', () => { gone = true; U.uPpl.value.dispose(); U.uPpal.value?.dispose(); });
  const ready = (async () => {
    const { name, looks } = await cast(set, seed, opt), got = await Promise.all(looks.map((l) => sheet(name, l.id).catch(() => null))); if (gone) return;
    const L = looks.map((l, i) => ({ ...l, i })).filter((l) => got[l.i]); if (!L.length) return;
    const data = new Uint8Array(SW * SH * L.length); L.forEach((l, k) => { l.k = k; data.set(got[l.i], k * SW * SH); });
    const A = new THREE.DataArrayTexture(data, SW, SH, L.length); A.format = THREE.RedFormat; A.type = THREE.UnsignedByteType; A.magFilter = A.minFilter = THREE.NearestFilter; A.unpackAlignment = 1; A.generateMipmaps = false; A.onUpdate = () => { A.image.data = null; A.onUpdate = null; }; A.needsUpdate = true;
    const r = rngOf(seed * 131 + 17), kids = L.filter((l) => l.kid), grown = L.filter((l) => !l.kid), odd = grown.filter((l) => l.race !== 'human'), share = odd.length / Math.max(1, grown.length);
    const decks = new Map(), deal = (key, xs) => { if (!decks.has(key)) decks.set(key, deck(r, xs)); return decks.get(key)(); }, homes = new Map(), races = [...new Set(odd.map((l) => l.race))];
    const rows = Math.min(PAL_ROWS, n), P = new Uint8Array(256 * 4 * rows), kidRow = [], grownRow = [], rowLook = [];
    who.forEach((w, i) => { const mine = w.kid ? kidRow : grownRow; let row = i;
      if (i >= rows && mine.length) row = pickOf(r, mine);
      else { row = Math.min(i, rows - 1); if (!homes.has(w.home)) homes.set(w.home, races.length && r() < share ? pickOf(r, races) : 'human'); const race = homes.get(w.home), own = grown.filter((l) => l.race === race);
        const ks = kids.filter((l) => l.race === race), l = w.kid && kids.length ? deal('kid' + (ks.length ? race : ''), ks.length ? ks : kids.filter((q) => q.race === 'human')) : deal(race, own.length ? own : grown); rowLook[row] = l.k; P.set(dress(l, name, r), row * 1024); mine.push(row); }
      wear[i * 2] = rowLook[row]; wear[i * 2 + 1] = row; });
    const T = new THREE.DataTexture(P, 256, rows); T.colorSpace = THREE.SRGBColorSpace; T.magFilter = T.minFilter = THREE.NearestFilter; T.generateMipmaps = false; T.needsUpdate = true;
    U.uPpl.value = A; U.uPpal.value = T; wearA.needsUpdate = true; mesh.visible = true; })().catch((e) => console.warn('people:', e?.message || e));
  return { mesh, ready, height: CELL_H * PX, pose: (i, frame, row, flip) => { const j = i * 4; cell[j] = frame; cell[j + 1] = row; cell[j + 2] = flip; }, flush: () => { cellA.needsUpdate = true; } }; }
