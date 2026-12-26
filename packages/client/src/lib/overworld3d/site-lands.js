// Places with a map made by hand that is no cave or crypt, seen from the land: a corn maze, a flooded orchard, a mill,
// a hut on stilts (shared place-looks.ts), and spots with nothing to go down into: a stone, a road, a grave on a hill.
// Reserved and levelled with the other sites (sites.js), built here.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, strSeed } from './noise.js';
import { box, cyl, Frame, gable, spire } from './kit.js';
import { mat } from './mats.js';
import { bush, fruittree, treeMats } from './trees.js';
import { crossroads, standingStones } from './landmarks-more.js';

/** How much ground each takes. */
export const LAND_RAD = { corn: 1.7, orchard: 1.7, wood: 1.6, meadow: 1.1, heath: 1.4, snowfield: 1.5, marsh: 1.2, timber: 1.4, storehouse: 1.3, stone: 1, way: 1, grave: 1, spot: 1 };

/** What a site is drawn as here, or null: its map's look, or for a spot in the open what its name says. */
export function landKind(place) {
  if (!place.look) return null;
  if (place.look !== 'open') return place.look in LAND_RAD ? place.look : null;   // (a graveyard and ruins have models of their own)
  const n = place.name.toLowerCase();
  return /\b(stones?|menhir|monolith|pillar|obelisk)\b/.test(n) ? 'stone' : /\b(road|pass|way|crossing|crossroads|ford|bridge)\b/.test(n) ? 'way' : /\b(graves?|rise|barrow|mound|burial|rest)\b/.test(n) ? 'grave' : 'spot';
}

const rock = (K, f, key, s, x, y, z, r, sx = 1.2, sy = .7, sz = 1) => { const g = new THREE.DodecahedronGeometry(s, 0); g.scale(sx, sy, sz); g.rotateY(r() * 3); g.translate(x, y, z); K.push(key, f.apply(g)); };
/** A clump of standing corn: stalks with hanging leaves, one geometry for the whole field. */
function cornGeo() {
  const r = rng(77), parts = [], put = (g, i) => { const n = g.toNonIndexed(); for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k); parts.push([n, i]); };
  for (let i = 0; i < 5; i++) { const x = (r() - .5) * .2, z = (r() - .5) * .2, h = .34 + r() * .12; const s = new THREE.CylinderGeometry(.006, .009, h, 4); s.translate(x, h / 2, z); put(s, 0);
    for (let k = 0; k < 5; k++) { const a = k * 2.4 + r(), l = new THREE.BoxGeometry(.12, .006, .02); l.translate(.05, 0, 0); l.rotateZ(.5 - r() * .9); l.rotateY(a); l.translate(x, h * (.35 + k * .14), z); put(l, k % 2 ? 1 : 0); } }
  const m = mergeGeometries(parts.map(([g]) => g), true); m.groups.forEach((g, i) => (g.materialIndex = parts[i][1])); return m;
}

// small things stand larger than life, or a lone stone could not be found from above
const sizeOf = (kind) => ({ stone: 1.9, way: 1.5, grave: 1.7, spot: 1.8 })[kind] ?? 1;

export function buildLand(s, W, K, F, season) {
  const winter = season === 3, r = rng(strSeed(s.p.id)), base = W.heightAt(s.x, s.z), f = new Frame(s.x, base - .02, s.z, s.rot, sizeOf(s.kind)), roof = (k) => (winter ? 'roof_snow' : k);
  const at = (lx, lz) => { const x = s.x + lx * Math.cos(s.rot) + lz * Math.sin(s.rot), z = s.z - lx * Math.sin(s.rot) + lz * Math.cos(s.rot); return [x, W.heightAt(x, z) - .02, z]; };
  const trees = (n, gap, name, geo, mats, size, skip = () => false) => { for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { if (skip(i, j)) continue; const [x, y, z] = at(i * gap + (r() - .5) * .06, j * gap + (r() - .5) * .06), v = Math.floor(r() * 3); F.add(name + v, () => geo(410 + v), mats, x, y, z, r() * 6.28, size * (.85 + r() * .3), .88 + r() * .2); } };
  switch (s.kind) {
    case 'corn': {
      const dry = season >= 2, mats = [mat(null, { color: dry ? 0xb08a48 : 0x5a8a34 }), mat(null, { color: dry ? 0xd0b068 : 0x7aa840 })];
      // rows with the maze's lanes let into them, the way in at the front
      for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) { if ((i === 0 && j > 2) || (j === 2 && Math.abs(i) < 5) || (i === -4 && j < 3 && j > -5) || (i === 3 && j < 2 && j > -4) || (j === -4 && i > -4 && i < 4)) continue; const [x, y, z] = at(i * .215, j * .215); F.add('sitecorn', cornGeo, mats, x, y, z, Math.floor(r() * 4) * 1.57, .95 + r() * .3, .85 + r() * .25); }
      for (const [x, z] of [[-.16, 1.72], [.16, 1.72]]) { cyl(K, f, 'wood', .012, .012, .42, x, 0, z, 4); cyl(K, f, '#e8963a!c', .04, .035, .06, x, .4, z, 7); } break; }
    case 'orchard': trees(2, .66, 'siteorch', fruittree, season === 0 ? [mat('bark'), mat(null, { color: 0xffe8f0 }), mat(null, { color: 0xffffff })] : treeMats('fruit', season), 1.15); break;
    case 'wood': trees(3, .5, 'sitewood', fruittree, season === 2 ? [mat('bark', { color: 0xe8e0d8 }), mat('leaves_autumn'), mat(null, { color: 0xffffff })] : treeMats('broadleaf', season), 1.7, (i, j) => Math.hypot(i, j) < 1.9 || (i === 0 && j > 0));
      trees(4, .4, 'sitebush', bush, treeMats('bush', season), .7, () => r() < .75); break;
    case 'meadow': standingStones(K, f); break;
    case 'heath': for (let i = 0; i < 7; i++) { const a = i * 2.4, d = .45 + (i % 3) * .3, q = f.sub(Math.cos(a) * d, 0, Math.sin(a) * d, r() * 3); spire(K, q, '#d0b060', .09, .24, 0, 0, 0, 6); cyl(K, q, '#e0c478', .05, .03, .05, 0, .17, 0, 6); }
      box(K, f, 'rubble', .13, .52, .1, 0, -.03, 0, .3); for (let i = 0; i < 6; i++) rock(K, f, 'rubble', .07 + r() * .06, (r() - .5) * 2.2, .02, (r() - .5) * 2.2, r); break;
    case 'snowfield': for (let i = 0; i < 12; i++) { const a = r() * 6.28, d = .3 + r() * 1.1; rock(K, f, '#e6eef8', .2 + r() * .16, Math.cos(a) * d, 0, Math.sin(a) * d, r, 1.5, .5, 1.1); }
      for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = .4 + r() * .8; spire(K, f.sub(Math.cos(a) * d, 0, Math.sin(a) * d, r()), '#a8d0ec', .06 + r() * .05, .3 + r() * .5, 0, -.02, 0, 5); } break;
    case 'marsh': {   // a hut on stilts at the end of a walk of boards
      for (const x of [-.3, 0, .3]) for (const z of [-.24, .24]) cyl(K, f, 'wood', .025, .025, .32, x, -.05, z - .3, 5);
      box(K, f, 'wood', .84, .04, .74, 0, .26, -.28); box(K, f, 'board', .58, .34, .44, 0, .3, -.32); gable(K, f.sub(0, 0, -.32), roof('roof_thatch'), .62, .48, .62, 1.3, .09, 'board'); box(K, f, '#100c0a', .12, .22, .02, .05, .3, -.095); box(K, f, '#ffb050!c', .07, .07, .02, -.16, .42, -.095);
      for (let i = 0; i < 6; i++) box(K, f, 'wood', .2, .025, .16, 0, .24 - i * .035, .18 + i * .17); for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = .7 + r() * .5; for (let k = 0; k < 4; k++) cyl(K, f, winter ? '#c8b890' : '#8a9450', .008, .003, .2 + r() * .16, Math.cos(a) * d + (r() - .5) * .1, 0, Math.sin(a) * d + (r() - .5) * .1, 3); } break; }
    case 'timber': {   // a mill by its race: tall boarded house, a wheel at its side
      box(K, f, 'wallstone', 1, .3, .72, -.1, 0, -.1); box(K, f, 'board', .96, .62, .68, -.1, .3, -.1); gable(K, f.sub(-.1, 0, -.1), roof('roof_thatch'), 1, .72, .92, 1.15, .08, 'board'); box(K, f, '#100c0a', .16, .26, .02, -.2, 0, .265); for (const x of [-.4, .12]) box(K, f, '#e8b860!e', .1, .12, .02, x, .55, .245);
      const w = f.sub(.52, .42, -.1); for (const x of [-.05, .05]) { const g = new THREE.TorusGeometry(.4, .022, 5, 20); g.rotateY(Math.PI / 2); g.translate(x, 0, 0); K.push('wood', w.apply(g)); } for (let i = 0; i < 12; i++) { const g = new THREE.BoxGeometry(.16, .15, .02); g.translate(0, .37, 0); g.rotateX(i * Math.PI / 6); K.push('wood', w.apply(g)); } for (let i = 0; i < 4; i++) { const g = new THREE.BoxGeometry(.03, .78, .03); g.rotateX(i * Math.PI / 4); K.push('beam', w.apply(g)); }
      box(K, f, '#4a7a94', .34, .03, 2.2, .55, -.01, -.05); for (const x of [.35, .75]) box(K, f, 'wallstone', .06, .07, 2.2, x, 0, -.05); break; }
    case 'storehouse': box(K, f, 'ashlar', 1.3, .46, .74, 0, 0, -.1); gable(K, f.sub(0, 0, -.1), roof('roof_slate'), 1.3, .74, .46, 1.2, .07, 'ashlar'); box(K, f, 'door', .26, .34, .03, 0, 0, .275); for (const x of [-.5, -.27, .27, .5]) box(K, f, 'stone_block', .07, .44, .08, x, 0, .29); for (let i = 0; i < 4; i++) cyl(K, f, '#b06a40', .05, .03, .11, .42 + (i % 2) * .12, 0, .45 + Math.floor(i / 2) * .12, 7); break;
    case 'stone': box(K, f, 'rubble', .26, .05, .24, 0, -.01, 0, .3); box(K, f, 'limestone', .15, .62, .1, 0, 0, 0, .1); for (let i = 0; i < 5; i++) rock(K, f, 'rubble', .05 + r() * .03, Math.cos(i * 1.3) * .24, .01, Math.sin(i * 1.3) * .22, r); break;
    case 'way': crossroads(K, f, winter); break;
    case 'grave': for (let i = 0; i < 11; i++) rock(K, f, 'rubble', .055 + r() * .03, Math.cos(i * .571) * .16, .02, Math.sin(i * .571) * .3, r); rock(K, f, winter ? '#e6eef8' : '#6a5a3c', .2, 0, 0, 0, r, .7, .4, 1.3); box(K, f, 'wood', .035, .42, .03, 0, 0, -.33); box(K, f, 'wood', .22, .035, .03, 0, .28, -.33); break;
    default: for (let i = 0; i < 9; i++) rock(K, f, 'rubble', .1 - i * .006, (r() - .5) * .12 * (1 - i / 9), .03 + i * .045, (r() - .5) * .12 * (1 - i / 9), r);
  }
}
