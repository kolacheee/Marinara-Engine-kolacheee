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
// cloth by setting: main, second, accent, leather, metal, white, hair, and how many dye their hair a loud colour
const CLOTH = {
  medieval: { main: ['#7a4a3a', '#5f7a4a', '#3f5f7a', '#8a6a3a', '#6a4a6a', '#9a4a3a', '#4a6a6a', '#a8884a', '#55607a', '#7a2f3a', '#3a5a4a', '#8a5a6a'], second: ['#4a4352', '#5a4a3e', '#3a3a4e', '#6b5a48', '#34507a', '#3f3530', '#586048', '#70584a'], accent: ['#c9562e', '#d1a038', '#5f7a3a', '#2f6e68', '#b84a32', '#e3d9c0', '#8a2f3a', '#3f5f9a'], leather: ['#6b4630', '#5a3d2c', '#4a3428', '#3f3640'] },
  modern: { main: ['#b8433a', '#3a5f8a', '#4a7a4e', '#c9a23a', '#6a4a8a', '#2e3a4e', '#c86a8a', '#d8d2c6', '#44444e', '#d0703a', '#5a8a9a', '#8a8f98'], second: ['#3a4f7a', '#2e3a52', '#3a3a42', '#8a7a5a', '#5a6a8a', '#6a6a6a'], accent: ['#3a8a6a', '#d0803a', '#7a9ac8', '#c84a5a', '#e0c060'], leather: ['#2e2a2c', '#4a3428', '#6b4a34', '#6a6a72'], metal: ['#c8ccd4', '#d9a93f'], white: ['#ece8e0'] },
  twenties: { main: ['#4a4a52', '#6a5a48', '#7a3a3a', '#3a4a5a', '#2e4440', '#8a7a5a', '#5a3a52', '#3f5a4a', '#9a6a5a', '#2e3448'], second: ['#3a3a42', '#5a4a3e', '#2e3a4e', '#6a6a62', '#8a8474'], accent: ['#9a2f3a', '#2f6e68', '#c9a24a', '#34507a'], leather: ['#3a2a22', '#2a2426', '#6b4630'], white: ['#ece4d4'] },
  cyber: { main: ['#33364a', '#d8488e', '#38a8b8', '#4a3a68', '#c8c8d4', '#b83a4a', '#4a5060', '#e0a830', '#2e5450', '#6a4a8a'], second: ['#2a2c38', '#33384a', '#34304a', '#3e4a5a', '#50405a'], accent: ['#40f0c0', '#f040a0', '#f0e040', '#40b0ff', '#ff6a30', '#a0ff40'], leather: ['#282a32', '#3a3c46', '#50525e'], metal: ['#b8c0cc', '#f0c040'], white: ['#d8dce8'], dye: .5 },
  space: { main: ['#c8702e', '#3a5f9a', '#5a6a7a', '#8a3a3a', '#3f7a6a', '#d0a840', '#4a4a6a', '#7a8a98'], second: ['#2e3a5a', '#3a3a46', '#4a2e3e', '#24505a', '#5a5f6e'], accent: ['#40d0a0', '#e05a3a', '#f0c040', '#50a8f0'], leather: ['#2e3038', '#50545e', '#6b5a48'], metal: ['#c8ccd4', '#e0b040'], white: ['#e4e6ea'], dye: .12 },
  scrap: { main: ['#8a6a4a', '#7a4a36', '#6a6a4a', '#5a4a42', '#a07a4a', '#6a4a4a', '#4a5a5a', '#9a8a6a'], second: ['#4a4a4e', '#5a4a3a', '#3a4a5a', '#6a5a48'], accent: ['#b0502e', '#5a7a5a', '#c09a3a', '#3a6a7a'], leather: ['#4a3428', '#6b4630', '#3a302a'], metal: ['#8a8078', '#a0603a', '#b0a898'], white: ['#cfc4ac', '#b8a88c'], dye: .08 },
  eastern: { main: ['#a83a3a', '#3a5f7a', '#4a7a6a', '#7a4a6a', '#c98a5a', '#3a3a52', '#d0a0a0', '#6a8a5a', '#8a2f3a'], second: ['#2e4a6a', '#3a5a52', '#5a3a5a', '#8ab0b8', '#d8a8a0', '#4a4a52'], accent: ['#2f7a68', '#c9a24a', '#c84a3a', '#5a8ac0'], leather: ['#3a2e2a', '#5a4632', '#2a2a32'], white: ['#ece6d8'], hair: ['#2a2730', '#1e1a22', '#2e2a33', '#3a2a28', '#2a2730'] },
};
// skins, hair, horn colours and eyes of the peoples that differ from humans
const FUR = ['#c98a4a', '#8a8a92', '#4a4450', '#e0c8a0', '#7a5236', '#b59a80'], SCALE = ['#5f9a4a', '#4a8a7a', '#a8783a', '#8a4a3a', '#5a7a9a'], BONE = ['#d8cbb0', '#4a3a3a', '#8a7a68'], AMBER = ['#eca42c', '#f0c840', '#c0d040', '#e87a30'];
const RACE = {
  elf: { skin: NAT.slice(0, 5) },
  orc: { skin: ['#7fa65a', '#4f7a4a', '#8a9a6a', '#9aa47a', '#6b7a5a'] },
  tiefling: { skin: ['#c8503c', '#b49ad8', '#8a3a4a', '#3f5a9a', ...NAT.slice(2, 6)], horn: ['#2e2a33', '#4a3a4a', '#d8cbb0', '#5a2f3a'] },
  goblin: { skin: ['#7fa65a', '#9aa45a', '#6b8a4a'] },
  fae: { skin: [...NAT.slice(0, 6), '#a8c8a0'], horn: ['#8a6a48', '#d8cbb0', '#6b4a2f'] },
  beastfolk: { skin: FUR, eye: AMBER }, birdfolk: { skin: ['#8a6a4a', '#c8a050', '#5a7a9a', '#b0503a', '#e0d8c8'], hair: ['#8a2f2e', '#3f5f9a', '#4a4450', '#c9a24a'], horn: ['#e0a030', '#d8b860'], eye: AMBER },
  dragonborn: { skin: ['#b03a30', '#4a7a9a', '#4a8a4a', '#8a8a92', '#c09a3a', '#4a4452'], hair: ['#7a2a3a', '#3a4a6a', '#c9a24a', '#5a3a5a'], horn: BONE, eye: AMBER }, lizardfolk: { skin: SCALE, hair: ['#c8603a', '#3f6a8a', '#d0a840'], horn: BONE, eye: AMBER },
  kobold: { skin: ['#b0683a', '#8a4a3a', '#6a7a4a', '#5a6a8a'], horn: BONE, eye: AMBER }, frogfolk: { skin: ['#5fa04a', '#4a8a8a', '#a0963a', '#b0603a'], eye: AMBER }, minotaur: { skin: ['#6b4630', '#4a3a36', '#9a7a5a', '#8a5a3a'], horn: BONE, hair: ['#2e2a33', '#4a3428', '#8a3a2a'] },
  satyr: { skin: [...NAT.slice(2, 7)], horn: BONE }, undead: { skin: ['#d8d0b8', '#c8c0a8'], white: ['#e6dfca', '#d2c8ae'], eye: ['#c8403a', '#40c8a0', '#6ab0ff'] }, construct: { skin: ['#8a8478', '#a08a6a', '#6a7078', '#a06a4a'], hair: ['#5a7a3a', '#6a5a3a'], eye: ['#40d0f0', '#f0a030', '#f05a3a'] },
  treefolk: { skin: ['#7a5a3a', '#6a6048', '#8a7050'], hair: ['#4a7a3a', '#6a8a3a', '#b0702e', '#3f6a4a'], eye: AMBER }, fungal: { skin: ['#c84a3a', '#a05a8a', '#c08a4a', '#5a7a9a'], hair: ['#f0e6d0', '#e8d0a0'], white: ['#e8dcc4'] }, ooze: { skin: ['#5ac07a', '#5a9ad0', '#c07ac0', '#d0a040'] },
  sharkfolk: { skin: ['#6a86a0', '#5a6a7a', '#7a8a8a'], hair: ['#4a6078', '#3f5060'], eye: ['#1e1a22', '#aab8cc'] }, merfolk: { skin: ['#7ac0b0', '#4a90a0', '#8ab0d8', ...NAT.slice(1, 6)], hair: ['#2f7a7a', '#3a5a9a', '#c85a6a', '#5aa08a', '#e0d8c8'] }, giantkin: { skin: ['#c08a6a', '#9a7a6a', '#8a8a92'] },
  celestial: { hair: ['#e8d8a0', '#f0ece4', '#c9a24a', '#6b4a2f'], horn: ['#f0d060'], eye: ['#f0c840', '#8ad0ff'] }, demon: { skin: ['#a8303a', '#5a3a4a', '#7a4a8a', '#c8603a'], horn: ['#2e2a33', '#4a3a3a'], hair: ['#1e1a22', '#5a1f2a', '#e8e4de'], eye: ['#f0c840', '#ff5a3a'] },
  vampire: { skin: ['#e8dcd8', '#d8c8c8', '#c0aeb0'], hair: ['#1e1a22', '#2e2a33', '#5a2f3a', '#d8d4d0'], main: ['#5a1f2a', '#2e2a38', '#3a2a4a'], accent: ['#a82f3a', '#c9a24a'], eye: ['#e0303a'] }, fairy: { hair: ['#d88ab0', '#8ac8a0', '#c9a24a', '#a08ad8', '#b8432a'], accent: ['#a8e8d0', '#f0c0e0', '#c0d8ff'] },
  centaur: {}, naga: { skin: ['#5f9a6a', '#4a8a8a', '#c09a5a', '#8a5a8a'], white: ['#e8dcb8'], eye: AMBER }, halfling: { hair: ['#6b4a2f', '#8a5a34', '#4a3428', '#c9a24a'] }, troll: { skin: ['#5a7a8a', '#6a8a7a', '#7a7a92'] }, foxfolk: { hair: ['#d0702c', '#e8dcc8', '#4a4450', '#b8562a'] }, catfolk: {}, rabbitfolk: {}, cowfolk: {},
  unicornfolk: { hair: ['#d8b0e0', '#a0c8f0', '#f0ece4', '#f0b8c8'], horn: ['#f0e0b0'] }, dryad: { skin: ['#a8c08a', '#8aa070', '#b59a70'], hair: ['#4a7a3a', '#6a8a3a', '#b0602e'], accent: ['#5a9a3a', '#c87a2e'] }, shadowfolk: { skin: ['#6a5a7a', '#4a4a5e', '#8a7a92'], hair: ['#1e1a22', '#d8d4e0'], eye: ['#e8e0f0', '#c070f0'] }, elemental: { skin: ['#7ac0d8', '#d07a4a', '#8a7ad0', '#9a8a78'], accent: ['#a8f0ff', '#ffc060', '#d0a8ff'], eye: ['#ffffff'] },
  oni: { skin: ['#b8402e', '#3f5f9a', '#8a5a4a', ...NAT.slice(2, 5)], horn: ['#e8dcc0', '#4a3a3a'], eye: AMBER }, dwarf: {}, gnome: {}, android: { white: ['#e8eaf0', '#d8dce8'], metal: ['#a8b0bc', '#d8b060'], skin: ['#d8dce4', '#b8c0cc'], hair: ['#c8d0dc'], eye: ['#40d0f0', '#f05a80'] }, robot: { skin: ['#9aa4b0', '#c89a3a', '#5a7a8a', '#b0603a'], white: ['#d8dce0'], eye: ['#ff5a3a', '#40f0c0', '#40b0ff'] },
  grey: { skin: ['#a0a8a0', '#8a9aa8', '#b0a8b8'] }, insectoid: { skin: ['#6aa03a', '#8a6a3a', '#3a7a7a'], hair: ['#3a4a2e', '#5a3a2e'], horn: ['#d8c890'], eye: ['#e8b030', '#d0504a', '#a040c0'] }, cephalopod: { skin: ['#a05a9a', '#5a7ab0', '#c0705a'], hair: ['#6a3a6a', '#3f4a7a'], eye: AMBER }, crystalline: { skin: ['#8a7ad0', '#6ac0c8', '#d07a9a'], hair: ['#c0b0ff', '#a8f0f0', '#ffc0d8'] },
  cyclopean: { skin: ['#c08a6a', '#8a7ab0', '#7a9a7a'], hair: ['#6a4a3a'] }, aquatic: { skin: ['#4a90a0', '#6ab0a0', '#5a70b0'], hair: ['#2f5a7a', '#c86a4a', '#3a7a6a'], eye: AMBER }, reptilian: { skin: SCALE, hair: ['#c8603a', '#3f6a8a', '#d0a840'], horn: BONE, eye: AMBER }, avian: { skin: ['#c8a050', '#5a8ab0', '#b0503a'], hair: ['#8a2f2e', '#3f5f9a', '#c9a24a'], horn: ['#e0a030'], eye: AMBER }, amphibian: { skin: ['#5fa04a', '#4a8a8a', '#b0603a'], eye: AMBER },
  antennaed: { skin: ['#7ab0d8', '#a0c8e0', '#8a9ae0'], hair: ['#e8ecf4', '#c8d0e0'] }, ridged: { skin: ['#9a6a4a', '#7a4a34', '#b08a6a'] }, headtailed: { skin: ['#4a8ad0', '#4aa06a', '#d07a4a', '#c85a7a', '#d8c060'] }, threeeyed: { skin: ['#c0a8d8', '#d8b0a0', '#a0b8b0'], hair: ['#4a3a6a', '#e8e4de'], eye: ['#c040f0', '#40d0f0', '#f0c040'] }, mutant: { skin: ['#9aa47a', '#b08a7a', '#a0969a'] },
};
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v * (1 - t) + b[i] * t));
function toHsv([r, g, b]) { r /= 255; g /= 255; b /= 255; const v = Math.max(r, g, b), d = v - Math.min(r, g, b); let h = 0;
  if (d) h = v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h / 6, v ? d / v : 0, v]; }
function toRgb(h, s, v) { const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f));
  return [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6].map((c) => Math.round(c * 255)); }
/** One colour as an outline and four shades: shadows lean to violet, the light to amber. `gloss`: how bright the lightest is (cloth is matte). */
export function ramp(hex, sat = 1, gloss = .42) { const [h, s, v] = toHsv(rgbOf(hex)), toward = (to, by) => { const d = ((((to - h + .5) % 1) + 1) % 1) - .5; return (((h + d * by) % 1) + 1) % 1; };
  return [[.25, .15, 1], [.14, .46, 1.02], [.07, .72, 1.02], [0, 1, 1], [Math.min(.12, gloss * .28), 1.2, .85]].map(([hs, vs, ss], i) => toRgb(i === 3 ? h : toward(i === 4 ? .12 : .72, hs), Math.min(1, s * ss * sat), Math.min(1, i === 4 ? Math.min(v + (1 - v) * gloss, v * (1 + gloss * 1.4) + .01) : v * vs))); }
// The drawings carry their light: a number is a colour + LV for the side turned to the sun, + LV * 2 for the side turned away.
const LV = 76, LIT = [1.32, 1.2, 1], AWAY = [.36, .4, .54], AWAY_SKIN = [.64, .5, .5];
const litColour = (c, w) => c.map((v, i) => Math.round(255 * Math.min(1, (v / 255) ** 2.2 * w[i]) ** (1 / 2.2)));
/** Cloth and leather are not smooth: is this dot of the drawing a darker thread? (The crowd's shader has the same.) */
const woven = (k, x, y) => [3, 4, 6, 8].includes(Math.floor((((k - 1) % LV) / 5))) && Math.abs(Math.sin(Math.floor(x / 2) * 12.99 + Math.floor(y / 4) * 78.23) * 437.5) % 1 < .34;
/** The 256 colours of one person, RGBA. */
export function palette({ skin, hair, main, second, accent, leather, metal = '#d9a93f', white = '#e9e2d0', horn = '#d8cbb0', eye }) {
  const out = new Uint8Array(256 * 4), set = (i, c) => { out[i * 4] = c[0]; out[i * 4 + 1] = c[1]; out[i * 4 + 2] = c[2]; out[i * 4 + 3] = 255; };
  const sk = ramp(skin, .95, .3), E = rgbOf(eye);
  for (const [k, r] of Object.entries({ 1: sk, 2: ramp(hair, 1, .44), 3: ramp(main, .9, .1), 4: ramp(second, .9, .1), 5: ramp(accent, 1, .3), 6: ramp(leather, 1, .26), 7: ramp(metal), 8: ramp(white, 1, .3), 13: ramp(horn) })) r.forEach((c, t) => { const i = k * 5 + t + 1; set(i, c); set(i + LV, litColour(c, LIT)); set(i + LV * 2, litColour(c, k === '1' ? AWAY_SKIN : AWAY)); });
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

/** The colours one person of a look wears, by what they colour. */
export function clothes(look, set, r) {
  const R = { ...(CLOTH[set] || CLOTH.medieval), skin: NAT.slice(1), eye: EYES, ...RACE[look.race], ...look.colours }, any = (k) => (R[k] ? { [k]: pickOf(r, R[k]) } : {});
  const main = pickOf(r, R.main), rest = R.second.filter((c) => c !== main), own = RACE[look.race]?.hair || look.colours?.hair;
  const hair = look.old && !own ? pickOf(r, GREY) : pickOf(r, !own && R.dye && r() < R.dye ? DYE : R.hair || HAIR);
  return { skin: pickOf(r, R.skin), hair, main, second: pickOf(r, rest.length ? rest : R.second), accent: pickOf(r, R.accent), leather: pickOf(r, R.leather), ...any('metal'), ...any('white'), ...any('horn'), eye: pickOf(r, R.eye) }; }
export const dress = (look, set, r) => palette(clothes(look, set, r));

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

// ---------- one person for a card ----------
/** Every person there is, by setting: { medieval: { looks: [{ id, race, sex, kid }] }, ... }. */
export const people = () => catalogue();
/** The colours a person wears for a seed, as '#rrggbb' by part. */
export async function personColours(set, id, seed = 1) { const look = (await catalogue())[set].looks.find((l) => l.id === id); return clothes(look, set, rngOf(seed)); }
/** A person as a walk sheet, 3 frames by 4 facings of 120 x 240: the step, the stand and the other step. */
export async function personSheet(set, id, colours) {
  const ix = await sheet(set, id), pal = palette(colours), W = 120, H = 240, c = document.createElement('canvas'); c.width = W * 3; c.height = H * 4;
  const g = c.getContext('2d'), im = g.createImageData(c.width, c.height), side = (CELL_W - W) / 2;
  [0, 1, 1, 2].forEach((row, r) => [3, 0, 5].forEach((col, f) => { const flip = r === 1;   // (the drawings look right)
    for (let y = 0; y < CELL_H; y++) for (let x = 0; x < W; x++) { let k = ix[(row * CELL_H + y) * SW + col * CELL_W + side + (flip ? W - 1 - x : x)]; if (!k) continue; if (flip && k > LV) k += k < LV * 2 + 1 ? LV : -LV;   // (the light keeps its side)
      const at = ((r * H + 8 + y) * c.width + f * W + x) * 4; const w = woven(k, x, y) ? .93 : 1; for (let j = 0; j < 3; j++) im.data[at + j] = pal[k * 4 + j] * w; im.data[at + 3] = 255; } }));
  g.putImageData(im, 0, 0); return c; }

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
    sh.vertexShader = sh.vertexShader.replace('void main() {', 'attribute vec4 aCell; attribute vec2 aWear; varying vec2 vAt; flat varying ivec4 vWho; flat varying int vMir;\nvoid main() {')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvAt = vec2(mix(uv.x, 1. - uv.x, aCell.z) * ${CELL_W}., (1. - uv.y) * ${CELL_H}.); vWho = ivec4(int(aCell.x) * ${CELL_W}, int(aCell.y) * ${CELL_H}, int(aWear.x), int(aWear.y)); vMir = int(aCell.z + .5);`);
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', `uniform lowp sampler2DArray uPpl; uniform sampler2D uPpal; varying vec2 vAt; flat varying ivec4 vWho; flat varying int vMir;
float weave(vec2 p, int k) { k = (k - 1) % ${LV} / 5; if (k != 3 && k != 4 && k != 6 && k != 8) return 1.; vec2 q = floor(p / vec2(2., 4.)) + float(vWho.w); return fract(sin(dot(q, vec2(12.99, 78.23))) * 437.5) < .34 ? .86 : 1.; }   // cloth and leather are not smooth
vec4 personAt(vec2 p) { ivec2 q = ivec2(clamp(floor(p), vec2(0.), vec2(${CELL_W - 1}., ${CELL_H - 1}.))) + vWho.xy; int k = int(texelFetch(uPpl, ivec3(q, vWho.z), 0).r * 255. + .5); if (vMir > 0 && k > ${LV}) k += k < ${LV * 2} ? ${LV} : -${LV}; return k == 0 ? vec4(0.) : vec4(texelFetch(uPpal, ivec2(k, vWho.w), 0).rgb * weave(p, k), 1.); }
vec4 person() { vec2 f = vec2(length(vec2(dFdx(vAt.x), dFdy(vAt.x))), length(vec2(dFdx(vAt.y), dFdy(vAt.y)))); float s = max(f.x, f.y); vec4 c = vec4(0.);
  if (s <= 1.1) return personAt(vAt);   // near: the drawing's own pixels
  int n = s < 2.6 ? 2 : 3; for (int y = 0; y < n; y++) for (int x = 0; x < n; x++) c += personAt(vAt + ((vec2(x, y) + .5) / float(n) - .5) * f);   // far: the average of what a screen pixel covers
  return c.a > 0. ? vec4(c.rgb / c.a, c.a / float(n * n)) : c; }
void main() {`).replace('#include <map_fragment>', 'vec4 who4 = person(); if (who4.a < .5) discard; diffuseColor.rgb *= who4.rgb * mix(.98, .68, smoothstep(20., 210., vAt.y));   // the head stands in more light than the feet').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= who4.rgb;'); };
    m.customProgramCacheKey = () => 'people' + (lit ? 1 : 0); return m; };
  const mesh = new THREE.InstancedMesh(geo, patch(new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide, emissive: 0xffffff, emissiveIntensity: .06 }), true), n);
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
