// @ts-nocheck
// Planned buildings furnished by what each room is for (dungeon panel 2026-12-31): the plan's eight prop slots say
// where a piece stands (the middle, a wall, the back wall, a corner), and the room's name says what it is, so a cellar's
// shelves are wine racks, a kitchen's fire a hearth under its hood, a chapel's table an altar and a cell's bed a pallet.
// Also each building's palette by its seed, and which of its levels are below ground (stone, no hangings or rugs).
import { furniturePiece } from '../hd2d/interior3d.js';
import { build } from '../hd2d/models.js';
import { buddhaTriad, coffin } from './props-east.js';
import { bellFrame } from './props-period.js';

/** [w, d, scale] a piece is built at for one map cell. */
const SIZE = {
  pew: [1.15, .7, .85],
  bed: [1, 2, .62], greatbed: [2, 2, .5], pallet: [1, 2, .62], table: [1.3, 1.05, .8], longtable: [1.6, 1, .66], hightable: [1.8, 1, .55],
  dresser: [1.6, .8, .62], barrel: [1, 1, .7], stillage: [1.6, .9, .6], crate: [1, 1, .7], sack: [1, 1, .75], shelf: [1, .8, .8],
  hoodhearth: [1.6, .9, .62], fireplace: [1.6, .8, .62], woodpile: [1, 1, .75], trough: [1.6, .8, .62], oven: [1.4, 1.4, .62],
  desk: [1, 1, .8], chair: [.8, .8, .8], chairstate: [1, 1, .8], cupboard: [1, .8, .8], coffer: [1, .8, .8], chest: [1.1, .8, .8],
  armsrack: [1.6, .7, .62], stocks: [1.6, .8, .62], tomb: [1.6, .9, .62], altar: [1.3, .8, .8], lectern: [1, 1, .8], image: [1, 1, .8],
  font: [1.4, 1.4, .62], sideboard: [1.6, .8, .62], settle: [1.6, .8, .62], candlestand: [1, 1, .8], washtub: [1, 1, .8], bathtub: [1, 2, .6],
  closestool: [1, 1, .8], cradle: [1, 1, .8], anvil: [1, 1, .8], forge: [1.4, 1.4, .62], bale: [1, 1, .75], rack: [1.6, .7, .62], well: [1, 1, .85],
  bunk: [1, 2, .62], sickbed: [1, 2, .62], wardrobe: [1, .8, .8], boiler: [1.6, 1.6, .6], bartop: [2, 1, .62], barback: [2, .6, .62], cafetable: [1, 1, .8], cardtable: [1, 1, .8],
  pooltable: [2, 1.4, .55], piano: [1.6, .8, .62], barberchair: [1, 1, .8], mirrorstation: [1.4, .6, .62], washstand: [1, .8, .8], bucket: [1, 1, .8], counter: [1.6, .8, .62],
  sedilia: [1.6, .8, .62], stall: [1.8, .8, .55], form: [1.4, .8, .62], basket: [1, 1, .75], tub: [1, 1, .75],
};

/** Room names (first match wins) and the piece each slot becomes there. Slots: 0 the middle (tables), 1 beds, 2 shelves,
 *  3 the fire at the back wall, 4 the chest in a corner (a manor's chests hold loot: those stay chests). */
const RECIPES = [
  // eastern buildings (site-plans EASTERN_TEMPLATES): matched first, their names being their own
  [/ancestral hall/i, { 0: 'altar', 2: 'image', 3: 'candlestand' }],
  [/hall of heavenly kings|^main hall$|pagoda chamber|stupa vault|side hall/i, { 0: 'altar', 1: 'altar', 2: 'image', 3: 'candlestand' }],
  [/court hall/i, { 0: 'desk', 2: 'rack', 3: 'chairstate' }],
  [/main hall|gate hall/i, { 0: 'table', 2: 'cupboard', 3: 'chairstate' }],
  [/east wing|west wing|rear quarters|magistrate's residence|abbot's|maids' room|guest quarters|servants' rooms|embroidery/i, { 0: 'table', 1: 'bed', 2: 'cupboard', 3: 'woodpile' }],
  [/monks' quarters/i, { 0: 'table', 1: 'pallet', 2: 'shelf' }],
  [/clerks'|archive|sutra|book loft|study|tea room|medicine room/i, { 0: 'desk', 2: 'shelf' }],
  [/cage jail|cage cell|secret cell/i, { 0: 'stocks', 1: 'pallet', 2: 'rack', 4: 'tub' }],
  [/coffin chamber|side chamber|front chamber|niche chamber/i, { 0: 'tomb', 1: 'tomb', 2: 'tomb', 3: 'candlestand', 4: 'tomb' }],
  [/grain cellar|grain store|jar store|granary|loft store|hidden vault|strongroom|goods chamber|relic/i, { 0: 'crate', 2: 'shelf', 3: 'barrel', 4: 'sack' }],
  // 1920s and modern buildings (site-plans period templates): precincts, asylums, prisons, hotels, a speakeasy, the
  // mansion, the parish church, the mausoleum
  [/holding cell|prison cell|solitary cell|seclusion room/i, { 0: 'closestool', 1: 'bunk', 4: 'bucket' }],
  [/dormitory|locker room/i, { 0: 'table', 1: 'bunk', 2: 'cupboard' }],
  [/hydrotherapy|^bathroom|washroom/i, { 0: 'bathtub', 2: 'washstand', 4: 'closestool' }],
  [/morgue|treatment room|infirmary/i, { 0: 'sickbed', 1: 'sickbed', 2: 'cupboard', 3: 'washstand' }],
  [/boiler room/i, { 0: 'crate', 3: 'boiler', 4: 'barrel' }],
  [/laundry/i, { 0: 'washtub', 2: 'shelf', 4: 'basket' }],
  [/bar room/i, { 0: 'cafetable', 2: 'bartop', 3: 'barback' }],
  [/bandstand/i, { 0: 'piano' }],
  [/card room/i, { 0: 'cardtable' }],
  [/billiard/i, { 0: 'pooltable', 2: 'sideboard' }],
  [/barbershop|barber shop/i, { 0: 'barberchair', 2: 'mirrorstation' }],
  [/squad room|records room|captain's|superintendent's|warden's|manager's|parish office|telegraph|control room|booking room|nurses' station|turnkey's|front desk|office$/i, { 0: 'desk', 2: 'cupboard', 3: 'cupboard', 4: 'chest' }],
  [/evidence room|pharmacy|liquor|linen|storage|coal store|safe room/i, { 0: 'crate', 2: 'shelf', 3: 'barrel', 4: 'crate' }],
  [/day room|lounge|visiting room|waiting room|muster room|hotel lobby|drawing room|morning room|rectory parlour/i, { 0: 'table', 2: 'sideboard', 3: 'fireplace' }],
  [/dining hall|mess hall|parish hall|sunday school/i, { 0: 'longtable', 2: 'shelf' }],
  [/master bedroom|guest room|suite|^bedroom|spare bedroom/i, { 0: 'table', 1: 'bed', 2: 'wardrobe', 3: 'fireplace' }],
  [/lodge room/i, { 0: 'altar', 1: 'altar', 3: 'candlestand' }],
  [/crypt corridor|family room|columbarium|receiving vault|coffin store|side vault/i, { 0: 'tomb', 1: 'tomb', 2: 'tomb', 3: 'candlestand', 4: 'tomb' }],
  [/bell tower|drum tower|bell loft|drum loft|watch post/i, { 0: 'crate', 2: 'rack', 4: 'barrel' }],
  [/bell|ringers|watch room|signal|lookout|beacon|wall walk|tower top/i, { 0: 'crate', 2: 'rack', 4: 'barrel' }],
  [/kitchen|bakehouse|brewhouse/i, { 0: 'trough', 1: 'pallet', 2: 'dresser', 3: 'hoodhearth', 4: 'woodpile' }],
  [/wine cellar|rock cellars|cut cellar|^cellar/i, { 0: 'stillage', 2: 'stillage', 3: 'barrel', 4: 'barrel' }],
  [/pantry|larder|buttery|cold room|coal store|granary|store ?room|storehouse|lumber|attic store|powder|well chamber|well house/i, { 0: 'crate', 2: 'shelf', 3: 'barrel', 4: 'sack' }],
  [/great hall|refectory|servants' hall|dining room|ballroom/i, { 0: 'longtable', 2: 'sideboard', 3: 'fireplace', 4: 'chest' }],
  [/lord's chamber|master bedroom|solar/i, { 0: 'table', 1: 'greatbed', 2: 'cupboard', 3: 'fireplace' }],
  [/barracks|garret|monks' cells|officers' quarters|guard room|guardroom|guard post/i, { 0: 'table', 1: 'pallet', 2: 'armsrack', 3: 'brazier' }],
  [/^cell|oubliette|gaoler|interrogation|dungeons/i, { 0: 'stocks', 1: 'pallet', 2: 'rack', 3: 'brazier', 4: 'tub' }],
  [/armoury|arsenal/i, { 0: 'table', 2: 'armsrack', 3: 'anvil', 4: 'crate' }],
  [/smithy/i, { 0: 'anvil', 2: 'rack', 3: 'forge', 4: 'woodpile' }],
  [/stables|kennels/i, { 0: 'trough', 2: 'rack', 4: 'bale' }],
  [/study|muniment|counting|scriptorium|library|gallery/i, { 0: 'desk', 2: 'shelf' }],
  [/nursery/i, { 0: 'table', 1: 'cradle' }],
  [/bathroom|garderobe/i, { 0: 'bathtub', 2: 'cupboard', 4: 'closestool' }],
  [/dressing room|wardrobe/i, { 0: 'table', 2: 'cupboard' }],
  [/chapel|sanctuary|apse|reliquary|vestry/i, { 0: 'altar', 2: 'image', 3: 'candlestand' }],
  [/nave|narthex/i, { 2: 'image', 3: 'candlestand' }],
  [/cloister|chapter/i, { 0: 'lectern', 2: 'image' }],
  [/ossuary|charnel|bone pit/i, { 0: 'bones', 1: 'bones', 2: 'bones', 3: 'candlestand', 4: 'bones' }],
  [/family crypt|family vault|burial vault|founder's tomb|^tomb|sealed vault|old vault|mortuary|embalming|crypt chapel/i, { 0: 'tomb', 1: 'tomb', 2: 'tomb', 3: 'candlestand', 4: 'tomb' }],
  [/treasury|vault/i, { 0: 'coffer', 2: 'shelf', 4: 'coffer' }],
  [/bedroom|guest|chamber|quarters|chaplain/i, { 0: 'table', 2: 'cupboard', 3: 'fireplace' }],
];

/** One to a room: the next of the same slot in that room is the second piece (pews before the altar, chairs round
 *  the great bed's table, a bench before a tomb). */
const ONE = { altar: 'pew', greatbed: 'chest', tomb: 'candlestand', stocks: 'pallet', anvil: 'crate', forge: 'woodpile', bathtub: 'washtub', font: 'pew', chairstate: 'form' };
/** The piece a slot becomes in a room of this name, as a builder (g, r, ctx) -> footprint; null keeps the set's own.
 *  `nth`: how many of this slot the room has drawn already. */
export function roomPiece(set, slot, name, kit, nth = 0, dead = false) {
  if (!name) return null;
  const hit = RECIPES.find(([re]) => re.test(name));
  let type = hit?.[1][slot];
  if (type && nth > 0 && ONE[type]) type = ONE[type];

  if (!type) return null;
  if (type === 'brazier') return null;   // the set's own brazier lights the room
  if (type === 'tomb' && kit === 'eastern') return (g, r) => coffin(g, r);
  if (type === 'altar' && kit === 'eastern' && nth === 0 && /temple/.test(set) && /^main hall$|stupa vault/i.test(name)) return (g, r) => buddhaTriad(g, r);
  if (slot === 0 && /^bell chamber|^bell loft/i.test(name || '')) return (g, r) => bellFrame(g, r, kit === 'eastern');
  if (type === 'bones') return (g, r) => {   // an ossuary's stacked bones: two or three piles heaped together
    for (let k = 0, n = 2 + Math.floor(r() * 2); k < n; k++) {
      const b = build('bones', Math.floor(r() * 9)); if (!b) continue;
      b.position.set((r() - .5) * .5, k * .12, (r() - .5) * .4); b.rotation.y = r() * 6.28; g.add(b);
    }
    return { w: 1, d: 1 };
  };
  const [w, d, s] = SIZE[type] || [1, 1, .8];
  return (g, r) => {
    const p = furniturePiece(kit, type, w, d, { night: !/^(?:modern|scrap|cyber|space)$/.test(kit), forms: false }, r);   // (round-3 panel: no candles on desks in later worlds)
    if (!p) return null;
    if (/^(?:modern|scrap|cyber|space)$/.test(kit) && !p.userData.fire && !/hearth|fireplace|forge|stove/.test(type)) {   // no candle or flame on a later world's desk or table (round-4 panel)
      const drop = []; p.traverse((o) => { if (o.isSprite || (o.isMesh && o.material?.color?.getHex?.() === 0xeadfc6)) drop.push(o); });
      for (const o of drop) o.parent?.remove(o); p.traverse((o) => { delete o.userData.candle; delete o.userData.lights; });
    }
    if (dead) p.traverse((o) => {   // a derelict building has no power: lamps and screens dark (round-4 panel)
      if (!o.isMesh || !o.material) return; const m = Array.isArray(o.material) ? o.material : [o.material];
      o.material = m.map((x) => { if (!x.emissive || x.emissive.getHex() === 0 || !(x.emissiveIntensity > 0)) return x; const c = x.clone(); c.emissiveIntensity = 0; if (c.color) c.color.multiplyScalar(.45); return c; });
      if (o.material.length === 1) o.material = o.material[0];
      if (o.material.isMeshBasicMaterial) { o.material = o.material.clone(); o.material.color.multiplyScalar(.3); } });
    p.scale.multiplyScalar(s); g.add(p);
    const fire = p.userData.fire || type === 'hoodhearth' || type === 'fireplace' || type === 'forge';
    return { w: w * s, d: d * s, ...(fire && !dead ? { light: [0, .9, .1, 2.4, 5, 0xffa860] } : {}), ...((type === 'candlestand' || type === 'altar') && !dead && !/^(?:scrap|cyber|space)$/.test(kit) ? { light: [0, 1.3, .2, 1.6, 3.5, 0xffd08a] } : {}) };
  };
}

/** Rooms below ground or for the dead: stone walls and floor, no hangings, pictures or rugs. */
const BELOW = /cellar|vault|crypt|dungeons|^cell|oubliette|ossuary|catacomb|burial|undercroft|cistern|tomb|cave|bone pit|gaoler|interrogation|storeroom|guard post|powder|well chamber|grave goods|deep|guardians|embalming|mortuary|coal|larder|brewhouse|lumber/i;
/** Whether this level of a planned building is below ground: its depth when the site gives it, else most of its
 *  rooms are cellar or crypt rooms. */
export function levelBelow(map, site) {
  if (typeof site?.depth === 'number') return site.depth < 0;
  const names = map.roomNames || [];
  if (!names.length) return false;
  return names.filter((n) => BELOW.test(n)).length * 2 > names.length;
}

const pickOf = (seed, k, n) => { let a = (seed * 2654435761 + k * 40503) >>> 0; a ^= a >>> 15; a = Math.imul(a, 2246822519) >>> 0; a ^= a >>> 13; return (a >>> 0) % n; };
/** Tints (they multiply the drawn wall and floor) by building kind: limewash, stone and timber families. */
const HOUSE_TINTS = {
  manor: [[0xffffff, 0xffffff], [0xffe2b4, 0xf0d8c0], [0xffd4c8, 0xe8d0c0], [0xe4ecd4, 0xe0d8c8], [0xf4ece4, 0xc8b8a8], [0xffeab0, 0xd8c0a0]],
  keep: [[0xffffff, 0xffffff], [0xfff0d0, 0xf0e4cc], [0xf0c4b0, 0xe0c0b0], [0xd8dce0, 0xccd0d4], [0xfffaee, 0xf0ece0], [0xe8d8b8, 0xd8c8a8]],
  temple: [[0xffffff, 0xffffff], [0xfff8f0, 0xf8f0e8], [0xf0c8b0, 0xe8c8b8], [0xd8e0cc, 0xd0d8c4], [0xe8dcc8, 0xd8ccb8]],
};
/** A planned building's palette by its seed: wall and floor tints (every level of one building agrees). */
export function housePalette(kind, seed) {
  const list = HOUSE_TINTS[kind] || HOUSE_TINTS.manor, [wall, floor] = list[pickOf(seed || 1, 3, list.length)];
  return { wallTint: wall, floorTint: floor, variant: pickOf(seed || 1, 11, 4) };
}

/** Families for the carved sets by seed: wall and floor tints over their textures, the liquid, the wall-top colour.
 *  From the panels' stone and mineral families (limestone, red sandstone, granite, chalk; old brick, damp ashlar...). */
const CARVED = {
  cave_rock: [{}, { wallTint: 0xe8b498, floorTint: 0xd8b0a0, cap: 0x3a2620, liquid: 0x2a3e44 }, { wallTint: 0xb8bcc4, floorTint: 0xb0b4bc, cap: 0x2a2c30, liquid: 0x243848 }, { wallTint: 0xf4f0e4, floorTint: 0xe0dccc, cap: 0x4a4840, liquid: 0x3a5a5a }],
  cave_ice: [{}, { wallTint: 0xa0d4c8, floorTint: 0x98c8bc, liquid: 0x1e5450 }, { wallTint: 0xc0c8cc, floorTint: 0xb4bcc0, liquid: 0x334a56 }],
  cave_crystal: [{}, { wallTint: 0xc8c4bc, floorTint: 0xb8b4ac, liquid: 0xd0b870, lamp: 0xfff0c8, amb: [0xb0a890, 0x201c14, 1.2] }, { wallTint: 0x88b8a4, floorTint: 0x88a89c, liquid: 0x30d0a0, lamp: 0xa8ffd8, amb: [0x78c0a0, 0x102018, 1.2] }],
  cave_lava: [{}, { wallTint: 0x6a4a40, floorTint: 0x8a6a60, cap: 0x2a1410 }, { wallTint: 0x585448, floorTint: 0x7a766a, lamp: 0xffe070, cap: 0x26241c }],
  dungeon_crypt: [{}, { wallTint: 0xe8b8a0, floorTint: 0xc0a090, cap: 0x3a2620 }, { wallTint: 0xf8f0dc, floorTint: 0xd8d0bc, cap: 0x4a4436 }, { wallTint: 0xc0bca8, floorTint: 0xa89c88, cap: 0x2e2c24 }],
  dungeon_sewer: [{}, { wallTint: 0xd08a70, floorTint: 0x9a8a78, liquid: 0x4c4a28, cap: 0x2e2018 }, { wallTint: 0x9a9c8c, floorTint: 0x8a8c80, liquid: 0x3f4a28, cap: 0x22241e }],
  dungeon_temple: [{}, { wallTint: 0xfff4ea, floorTint: 0xf0e8dc, liquid: 0x3a6670, cap: 0x5a5448 }, { wallTint: 0xb8c4a4, floorTint: 0xb0b8a0, liquid: 0x245048, cap: 0x2e3428 }],
};
/** The set's look with its family for this seed laid over it (family 0 keeps the set's own). */
export function carvedPalette(look, set, seed) {
  const list = CARVED[set];
  if (!list) return look;
  return Object.assign(look, list[pickOf(seed || 1, 7, list.length)]);
}
