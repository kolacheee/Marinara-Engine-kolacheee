// Places with a map made by hand that is no cave or crypt, seen from the land: a corn maze, a flooded orchard, a mill,
// a hut on stilts (shared place-looks.ts), and spots with nothing to go down into: a stone, a road, a grave on a hill.
// Reserved and levelled with the other sites (sites.js), built here.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng, strSeed } from './noise.js';
import { box, cyl, Frame, gable, spire } from './kit.js';
import { mat } from './mats.js';
import { bush, fruittree, treeMats } from './trees.js';
import { crossroads, MORE, standingStones } from './landmarks-more.js';
import { inn, warehouse } from './refined.js';
import { factory } from './refined-new.js';

/** How much ground each takes. */
export const LAND_RAD = { corn: 1.7, orchard: 1.7, wood: 1.6, meadow: 1.1, heath: 1.4, snowfield: 1.5, marsh: 1.2, timber: 1.4, storehouse: 1.3, stone: 1, way: 1, grave: 1, spot: 1, built: 1.8, 'built:landing': .8 };

const WORN = /\b(ruins?|ruined|abandoned|haunted|cursed|derelict|burnt|burned|fallen|deserted|disused|shuttered|closed down|crumbling|broken|rusting|rusty|old and empty|boarded[ -]up)\b/;
/** A building in the open country by its maker's words: [words, what is drawn, what is drawn when it has gone to ruin, what the old settings draw]. */
const BUILT = [
  [/light ?house|beacon tower/, 'lighthouse'], [/\b(ferry|landing|pier|jetty|wharf|quay|boat ?house)\b/, 'landing'], [/\b(dockyard|shipyard|docks)\b/, 'dockyard', null, 'landing'],
  [/\b(factory|cannery|foundry|works|ironworks|steelworks|plant|power ?station|refinery|distillery|brewery|smelter|kiln|brickworks|slaughterhouse|packing ?house|bottling)\b/, 'factory', 'abandoned_factory', 'timber'],
  [/\b(\w*mill)\b/, 'timber'], [/\b(warehouse|storehouse|depot|granary|barn|stables?|shed|silo)\b/, 'storehouse'],
  [/\b(asylum|sanatorium|sanitarium|hospital|infirmary)\b/, 'hospital', 'haunted_house', 'boarding_house'], [/\b(school|academy|orphanage)\b/, 'school', 'haunted_house', 'boarding_house'], [/\b(college|university)\b/, 'university', null, 'mansion'],
  [/\b(library|archives?|museum)\b/, 'library', null, 'mansion'], [/\b(theat(?:er|re)|cinema|opera house|music hall)\b/, 'theater', null, 'mansion'], [/\b(speakeasy)\b/, 'speakeasy'], [/\b(rail(?:way|road)?|train) (?:station|depot|yard)\b/, 'rail_depot'],
  [/\b(church|chapel|cathedral|abbey|monastery|priory|convent|temple|shrine|parsonage|mission)\b/, 'place_of_worship', 'old_church'], [/\b(inn|tavern|hotel|motel|roadhouse|hostel|boarding ?house|guest ?house|public house|pub)\b/, 'inn', 'haunted_house'],
  [/\b(manor|mansion|estate|villa|chateau|palace|country house|hall)\b/, 'mansion', 'haunted_house'], [/\b(castle|fort|fortress|keep|citadel|stronghold|bastion|garrison|barracks|outpost|watch ?tower|tower)\b/, 'keep'],
  [/\b(farm|farmstead|homestead|ranch|vineyard|croft)\b/, 'farmstead'], [/\b(house|cottage|bungalow|lodge|residence)\b/, 'farmstead', 'haunted_house'], [/\b(cabin|hut|shack|camp|hideout|hermitage)\b/, 'forest_edge'],
];
/** What is drawn for the building the words tell of, or null. */
function builtKind(words, all, fam) {
  const row = BUILT.find(([re]) => re.test(words)); if (!row) return null;
  const [, now, gone, old] = row, worn = WORN.test(all), past = fam === 'medieval' || fam === 'eastern';
  if (past) return now === 'place_of_worship' && worn ? 'old_church' : old ?? (gone === 'haunted_house' && worn ? gone : now);
  if (worn && now === 'timber') return 'abandoned_factory';
  return worn && gone ? gone : now;
}

/** What a site is drawn as here, or null: its map's look, or for a spot in the open what its name says. */
export function landKind(place, fam = 'medieval') {
  if (!place.look) return null;
  if (place.look !== 'open') return place.look in LAND_RAD ? place.look : null;   // (a graveyard and ruins have models of their own)
  const n = place.name.toLowerCase(), all = (place.words ?? place.name).toLowerCase();
  const plain = /\b(stones?|menhir|monolith|pillar|obelisk|road|pass|way|crossing|crossroads|ford|bridge|graves?|barrow|mound|burial)$/.test(n);
  // the name says what stands there, else the maker's description of it
  const made = plain ? null : builtKind(n, all, fam) ?? builtKind(all, all, fam);
  if (made) return ['timber', 'storehouse', 'keep'].includes(made) ? made : `built:${made}`;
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

const MORE_BY = new Map(MORE.map(([tag, build, , , half, back]) => [tag, { build, half, back }]));
/** A building out in the land, half again as large as a town's landmark, its front to the way that leads there. */
function buildOne(s, W, K, season) {
  const what = s.kind.slice(6), winter = season === 3, base = W.heightAt(s.x, s.z), old = s.fam === 'medieval' || s.fam === 'eastern', r = rng(strSeed(s.p.id)), one = MORE_BY.get(what === 'inn' && s.fam !== 'eastern' ? 'boarding_house' : what === 'farmstead' && s.fam === 'scrap' ? 'farm' : what);
  const f = (size, turn = 0) => new Frame(s.x, base - .02, s.z, s.rot + turn, size), roof = (k) => (winter ? 'roof_snow' : k);
  if (what === 'lighthouse') { const q = f(1.7); cyl(K, q, 'rubble', .34, .28, .1, 0, -.03, 0, 10); cyl(K, q, 'plaster_white', .2, .14, 1.25, 0, .05, 0, 12); for (const y of [.35, .8]) cyl(K, q, 'cloth_red', .212 - y * .048, .204 - y * .048, .17, 0, y, 0, 12); cyl(K, q, 'iron', .2, .2, .025, 0, 1.3, 0, 12); cyl(K, q, '#ffd890!c', .1, .1, .15, 0, 1.32, 0, 8); spire(K, q, 'cloth_red', .15, .14, 0, 1.47, 0, 10);
    box(K, q, '#100c0a', .1, .18, .03, 0, .05, .19); box(K, q, 'plaster_white', .44, .22, .3, -.44, -.01, 0); gable(K, q.sub(-.44, 0, 0), roof('roof_slate'), .44, .3, .21, 1, .05, 'plaster_white'); box(K, q, 'door', .09, .15, .02, -.44, -.01, .155); return; }
  if (what === 'landing') { // a walk of planks toward the water, a shelter, a bell on its post and a boat drawn up
    let way = 0, near = 99; for (let k = 0; k < 16; k++) { const a = k * .3927; for (let d = .6; d < near && d < 3.5; d += .3) if (W.isWater(s.x + Math.sin(a) * d, s.z + Math.cos(a) * d)) { near = d; way = a; } }
    const wet = near < 99, q = wet ? new Frame(s.x, 0, s.z, way) : f(1), y = wet ? Math.max(.1, Math.min(base + .05, .35)) : .06, L = wet ? near + 1.6 : 1.6;
    for (let z = .1; z < L; z += .13) box(K, q, 'board', .46, .025, .11, 0, y, z); for (let z = .2; z < L; z += .55) for (const x of [-.21, .21]) cyl(K, q, 'wood', .028, .028, y + .55, x, -.4, z, 6);
    const h = q.sub(-.5, wet ? base : 0, .1); box(K, h, 'board', .46, .3, .36, 0, -.03, 0); gable(K, h, roof('roof_slate'), .46, .36, .27, 1, .07, 'board'); box(K, h, '#100c0a', .1, .18, .02, 0, 0, .18);
    const b = q.sub(.42, wet ? base : 0, .1); box(K, b, 'wood', .04, .5, .04, 0, -.02, 0); box(K, b, 'wood', .2, .03, .03, .08, .44, 0); cyl(K, b, '#8a6c34', .05, .03, .08, .14, .34, 0, 8);
    if (wet) { const c = q.sub(.48, 0, near + 1, .12); box(K, c, 'wood', .26, .1, .72, 0, .0, 0); box(K, c, '#2a1c12', .18, .02, .6, 0, .09, 0); for (const z of [-.15, .15]) box(K, c, 'board', .24, .02, .07, 0, .1, z); } return; }
  if (what === 'farmstead' && s.fam !== 'scrap') { const tone = old ? 'plaster_cream' : 'board', q = f(1.5), h = q.sub(-.3, 0, -.1), b = q.sub(.42, 0, -.16, -.2); box(K, h, tone, .58, .3, .36, 0, -.02, 0); gable(K, h, roof(old ? 'roof_thatch' : 'roof_slate'), .58, .36, .27, 1.1, .06, tone); box(K, h, 'door', .09, .17, .02, 0, -.01, .185); for (const x of [-.18, .18]) box(K, h, '#e8b860!e', .08, .08, .02, x, .1, .185); box(K, h, 'rubble', .08, .3, .08, .2, .3, -.04);
    box(K, b, old ? 'wood' : '#8a3a2c', .44, .32, .5, 0, -.02, 0); gable(K, b.sub(0, 0, 0, Math.PI / 2), roof(old ? 'roof_thatch' : 'roof_slate'), .5, .44, .29, 1.1, .05, old ? 'wood' : '#8a3a2c'); box(K, b, '#1c120c', .18, .22, .02, 0, -.01, .255);
    for (let i = 0; i < 9; i++) { box(K, q, 'wood', .018, .11, .018, -.72 + i * .18, -.02, .62); if (i < 8 && i !== 3) for (const y of [.03, .07]) box(K, q, 'wood', .18, .012, .01, -.63 + i * .18, y, .62); } return; }
  if (s.fam === 'neon' && /factory/.test(what)) { factory(K, f(1.3), 1.1, .8, r); return; }
  if (what === 'inn' && s.fam === 'medieval') { inn(K, f(1.4, Math.PI), winter, r); return; }
  if (one) { const size = Math.min(1.9, LAND_RAD.built / one.half * .85); one.build(K, f(size, one.back ? Math.PI : 0), winter); return; }
  warehouse(K, f(1.3), 1, .7, winter);
}

export function buildLand(s, W, K, F, season) {
  if (s.kind.startsWith('built:')) { buildOne(s, W, K, season); return; }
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
