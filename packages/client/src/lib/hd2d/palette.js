// Per-building colour palettes: every interior asset is a tinted texture, so each building picks its own finish from a
// family chosen by what the building is (kind, wealth, trade), with four independent picks by seed: wall wash, timber,
// floor and cloth set. Two smiths in one town then still differ, and a dyer's house never looks like the guildhall.
// Medieval colours follow the panels of 2026-12-30 (period pigments: lime, ochres, umber, soot, madder, woad, weld,
// verdigris). The other kits get tint multipliers over their own textures and cloth sets of their own.

const rngOf = (s) => { let a = (s >>> 0) || 1; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const one = (r, a) => a[Math.floor(r() * a.length)];

// wall: limewash tints; beam: frame and beam timber; wood: furniture timber ('oak' class); dark: furniture 'walnut' class;
// floor / boards: upper floor planks; cloth: sets of five (bedding, hangings, cushions, runners)
const C = {
  linen: 0xe6dcc4, woad: 0x4a6a8a, madder: 0xa0352a, weld: 0xc8a640, russet: 0x7a4a2e, hodden: 0x8a8478, wool: 0xd8cdb4,
  murrey: 0x6e2639, lincoln: 0x3e6b3a, azure: 0x2d4f8e, gold: 0xc8a24a, indigo: 0x2c3a5e, verdure: 0x4a5e36, oxblood: 0x5e1f1f, sky: 0x7e9cc0,
};
const MED = {
  poor: { wall: [0xcfc4a8, 0xb8aa8c, 0xc2b494, 0xd4c8ac], beam: [0x3a2a1e, 0x33261c, 0x4a3626], wood: [0x8a6a48, 0x7a5c3e, 0x96785a], dark: [0x5a4230, 0x4c3828],
    floor: [0x7e6448, 0x8a6e50], cloth: [[C.wool, C.russet, C.hodden, 0x9a8a6a, 0x6a5a40], [0xcdbf9f, 0x8a4b2a, 0x7a7468, C.wool, 0x5a4a32], [C.hodden, 0x6a5a3e, C.wool, 0x8a5a3a, 0xa89a7a]] },
  artisan: { wall: [0xece2cc, 0xe3c98a, 0xe8dcc4, 0xdcd2b8, 0xead8b0], beam: [0x5a3d26, 0x8b3a24, 0x6b4426, 0x5a2e22], wood: [0xb08252, 0x9a7448, 0xc4965f], dark: [0x664530, 0x85603f],
    floor: [0xa07850, 0x9c7449, 0x8d6b48], cloth: [[C.woad, C.madder, C.weld, C.linen, C.russet], [C.madder, C.wool, C.woad, 0x6d7d50, C.weld], [0x6d7d50, C.weld, C.madder, C.woad, C.wool], [C.russet, C.woad, C.linen, C.madder, 0x8d6a4c]] },
  smith: { wall: [0xb8ae98, 0x9c9282, 0xaaa08a], beam: [0x2f241b, 0x33281e], wood: [0x7a5c3e, 0x8a6a48], dark: [0x4a3626, 0x3e2e20],
    floor: [0x6a5640, 0x74604a], cloth: [[0x6b4428, C.hodden, C.madder, C.wool, 0x4d4f52], [C.russet, 0x4d4f52, C.woad, C.wool, 0x6b4428]] },
  baker: { wall: [0xefe8d8, 0xf2ebdd, 0xe8e0cc], beam: [0x8a6a48, 0x7a5a3c, 0x6b4c30], wood: [0xc8ae84, 0xc4965f, 0xb8946a], dark: [0x8a6a48, 0x7a5a3c],
    floor: [0xb8986c, 0xa88a60], cloth: [[0xd9b26a, C.linen, C.madder, 0xb39a6e, C.woad], [C.linen, 0xd9b26a, 0x6d7d50, 0xb8783a, C.wool]] },
  dyer: { wall: [0xe2d8c2, 0xd8ccb0, 0xe6dcc6], beam: [0x5a3d26, 0x3f5f86, 0x6b4426], wood: [0xa88560, 0xb08252], dark: [0x5a3d26, 0x664530],
    floor: [0x8a7a62, 0x9a7c58], cloth: [[0x3d5f8c, 0x9e2f2a, 0xd1b23a, 0xf2eee2, 0x2a2622], [0x9e2f2a, 0xd1b23a, 0x3d5f8c, 0x6a3a7a, 0xf2eee2], [0xd1b23a, 0x3d5f8c, 0x9e2f2a, 0x4a7a4a, C.linen]] },
  apothecary: { wall: [0xeee6d2, 0xc3cbaa, 0xe4e0c8], beam: [0x4f6b4a, 0x4f7f6a, 0x5a3d26], wood: [0x4f7f6a, 0xb08252, 0x6a8a6a], dark: [0x4f6b4a, 0x3e5a44],
    floor: [0x9a7c58, 0x8a6e50], cloth: [[0x2f4f8f, 0x6a7a4a, 0xf4f0e6, C.gold, 0x8a3a22], [0x6a7a4a, 0x2f4f8f, C.gold, 0xf4f0e6, C.madder]] },
  chandler: { wall: [0xdcd2b2, 0xe6d8a8, 0xcfc4a0], beam: [0x4a3626, 0x3e2e20], wood: [0x9a7a54, 0xa88560], dark: [0x4a3626, 0x5a4230],
    floor: [0x8a7458, 0x7e6a50], cloth: [[0xe9dfb8, 0xc99a3a, 0x2b2622, C.madder, C.wool], [0xc99a3a, C.wool, C.woad, 0xe9dfb8, C.russet]] },
  timber: { wall: [0xece2cc, 0xe0d4b8, 0xe8dcc0], beam: [0x7a5634, 0x9a7448, 0x5a3d26], wood: [0x9a7448, 0xc7a57a, 0xb48a5c], dark: [0x4a3426, 0x664530],
    floor: [0xb48a5c, 0xa88560], cloth: [[C.russet, C.woad, C.linen, C.weld, 0x6d7d50], [0x6d7d50, C.linen, C.madder, C.russet, C.woad]] },
  tailor: { wall: [0xf4eedf, 0xece4d0, 0xf0e8d8], beam: [0x5a3d26, 0x6b4426, 0x8b3a24], wood: [0xb48a5c, 0xc4965f], dark: [0x664530, 0x5a3d26],
    floor: [0xa88560, 0xb48a5c], cloth: [[C.murrey, C.lincoln, C.sky, C.linen, C.gold], [C.lincoln, C.murrey, C.wool, C.azure, C.weld], [C.sky, C.murrey, C.weld, C.lincoln, C.linen]] },
  merchant: { wall: [0xdad6cc, 0xf0ead8, 0xe9e1cf, 0xe4dccb], beam: [0x8e3b26, 0x6a4a2e, 0x6f7f6a], wood: [0xb48a5c, 0xb08252, 0x9a7448], dark: [0x6a4a2e, 0x5c3e26],
    floor: [0x9c7449, 0xa07850, 0x8a6a48], cloth: [[C.madder, C.azure, C.gold, C.linen, 0x8c7a58], [C.azure, C.madder, C.linen, C.lincoln, C.gold], [0x8c7a58, C.madder, C.woad, C.wool, C.gold]] },
  patrician: { wall: [0xefe6d2, 0xece4d0, 0xf2ead8, 0xe8dcc4], beam: [0x9b2d24, 0x3f6b45, 0x5c3e26, 0x6b4a2e], wood: [0x6b4a2e, 0x8a623f, 0x7a5634], dark: [0x5c3e26, 0x4a3020],
    floor: [0x7e5a38, 0x8a623f], cloth: [[C.murrey, C.azure, C.lincoln, C.gold, C.linen], [0x8f2a24, C.indigo, C.verdure, C.gold, C.linen], [C.azure, C.gold, C.murrey, C.verdure, C.wool], [C.verdure, C.murrey, C.gold, C.indigo, C.linen]] },
  inn: { wall: [0xc2ae8a, 0xe4d8be, 0xd6c6a2], beam: [0x3a2a1e, 0x4a3322, 0x3e2c20], wood: [0x8b3a24, 0xc9b08a, 0xa58a62], dark: [0x4a3322, 0x5a3d26],
    floor: [0xa58a62, 0x9a7e58], cloth: [[C.madder, 0xc9a43c, C.woad, C.linen, 0x8a5a20], [0x2d4f8e, C.madder, C.wool, 0x8a5a20, C.weld], [0xc9a43c, C.madder, C.russet, C.linen, C.woad]] },
  church: { wall: [0xece4d0, 0xf0e8d8, 0xe4dcc8], beam: [0x5b3f28, 0x6b4a2e], wood: [0x6b4c30, 0x7a5634], dark: [0x5b3f28, 0x4a3426],
    floor: [0x8a6a48, 0x7e5a38], cloth: [[C.murrey, C.gold, C.azure, C.linen, C.verdure], [C.azure, C.gold, C.linen, C.madder, C.indigo], [C.verdure, C.gold, C.murrey, C.linen, C.azure]] },
  castle: { wall: [0xd8d0bc, 0xcfc6b0, 0xe0d6c0], beam: [0x3e2c1e, 0x4a3426, 0x2f241b], wood: [0x6b4a2e, 0x7a5634], dark: [0x4a3020, 0x3e2c1e],
    floor: [0x7e6448, 0x6e5840], cloth: [[C.azure, C.gold, C.madder, C.linen, C.verdure], [C.madder, C.gold, C.indigo, C.wool, C.verdure], [C.verdure, C.weld, C.murrey, C.linen, C.azure], [0x2a2a2a, C.gold, C.madder, C.wool, C.azure]] },
  civic: { wall: [0xece4d0, 0xe3c98a, 0xdad6cc, 0xefe6d2], beam: [0x8e3b26, 0x5c3e26, 0x3f6b45, 0x2d4f8e], wood: [0x8a623f, 0x6b4a2e, 0x9a7448], dark: [0x5c3e26, 0x4a3020],
    floor: [0x8a6a48, 0x9c7449], cloth: [[C.madder, C.gold, C.azure, C.linen, C.lincoln], [C.azure, C.weld, C.madder, C.wool, C.murrey], [C.lincoln, C.gold, C.madder, C.linen, C.azure]] },
  works: { wall: [0xcfc4a8, 0xd8ccb0, 0xc2b494, 0xdcd2b8], beam: [0x4a3626, 0x5a3d26, 0x3a2a1e], wood: [0x8a6a48, 0x9a7448], dark: [0x4a3626, 0x5a4230],
    floor: [0x8a6e50, 0x7e6448], cloth: [[0xb39a6e, C.russet, C.hodden, C.wool, C.woad], [C.hodden, 0xb39a6e, C.madder, C.wool, 0x6a5a40]] },
  scholar: { wall: [0xe8e4d8, 0xece4d0], beam: [0x5b3f28, 0x6b4c30], wood: [0x6b4c30, 0x5b3f28], dark: [0x4a3426, 0x3e2c1e],
    floor: [0x7e5a38, 0x8a6a48], cloth: [[0x3e5e3a, 0x7e2a22, 0x2d3e6a, 0xe8dcc0, C.gold], [0x7e2a22, 0x3e5e3a, 0xe8dcc0, 0x2d3e6a, 0x4c3a28]] },
  mage: { wall: [0x8a8378, 0x9a7a68, 0xe0d6c0, 0x7d776c], beam: [0x24201c, 0x3e2c1e], wood: [0x3e2c1e, 0x4a3426, 0x5a4230], dark: [0x24201c, 0x2f241b],
    floor: [0x5a4a3a, 0x6e5a44], cloth: [[0x2b2d5c, 0xb8bcc4, 0x5e8c78, 0xe3d3a8, C.gold], [0x5a1e22, C.gold, 0xa83a2a, 0xe3d3a8, 0x24264a], [0x556b3a, 0x4e5560, C.gold, 0xe3d3a8, 0x7a5a3a], [0xc89a40, 0xb07040, 0x5a1e22, 0xe3d3a8, 0x2b2d5c]] },
};
const TRADE_FAM = { smith: 'smith', cutler: 'smith', ironmonger: 'merchant', baker: 'baker', dyer: 'dyer', weaver: 'dyer', apothecary: 'apothecary', chandler: 'chandler',
  cooper: 'timber', carpenter: 'timber', turner: 'timber', tailor: 'tailor', shoemaker: 'artisan', mercer: 'tailor', draper: 'tailor', grocer: 'merchant', vintner: 'merchant', inn: 'inn', alehouse: 'inn' };
const KIND_FAM = { church: 'church', cathedral: 'church', abbey: 'church', chapel: 'church', bridgechapel: 'church',
  keep: 'castle', castlehall: 'castle', towerhouse: 'castle', gate: 'castle', walltower: 'castle',
  guild: 'civic', town: 'civic', guildhall: 'civic', clothhall: 'civic', bourse: 'civic', weighhouse: 'civic', markethouse: 'civic', mint: 'civic',
  mill: 'works', smelter: 'works', barn: 'works', tannery: 'works', dyeworks: 'dyer', brewhouse: 'works', bakehouse: 'baker', ropewalk: 'works', shambles: 'works',
  warehouse: 'merchant', cranehouse: 'works', windmill: 'works', windinghouse: 'works', fullingmill: 'works', mansion: 'patrician', almshouse: 'church', bathhouse: 'artisan', courtinn: 'inn' };
const VENUE_FAM = { magetower: 'mage', library: 'scholar', laboratory: 'mage', glasshouse: 'scholar' };

/** Which family a plan belongs to. */
export function familyOf(pl) {
  if (pl.venue) return VENUE_FAM[pl.venue.kind || pl.venue] || 'artisan';
  if (pl.kind && KIND_FAM[pl.kind]) return KIND_FAM[pl.kind];
  if (pl.planner && KIND_FAM[pl.planner]) return KIND_FAM[pl.planner];
  const H = pl.H || {};
  if (H.inn || H.ale || pl.trade === 'inn' || pl.trade === 'alehouse') return 'inn';
  if (pl.tier === 'poor') return 'poor';
  if (pl.tier === 'patrician') return 'patrician';
  if (pl.trade && TRADE_FAM[pl.trade]) return pl.tier === 'merchant' && TRADE_FAM[pl.trade] === 'artisan' ? 'merchant' : TRADE_FAM[pl.trade];
  if (pl.tier === 'merchant') return 'merchant';
  return 'artisan';
}

/** The seed a building's colours come from: the plan's own seed with the house's id, so neighbours differ. */
export function paletteSeed(pl) {
  const H = pl.H || {}, num = (v) => typeof v === 'number' ? v : [...String(v ?? '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 0);
  return (num(pl.seed || 1) * 7919 + num(H.id || 0) * 104729 + (pl.Wi || 0) * 31 + (pl.Di || 0) * 17 + num(familyOf(pl)) * 3) >>> 0;
}

/** The medieval palette of a plan: { fam, wall, wallLow, beam, wood, dark, floor, boards, cloth[5] }. */
export function medievalPalette(pl) {
  const fam = familyOf(pl), F = MED[fam] || MED.artisan, r = rngOf(paletteSeed(pl));
  const wall = one(r, F.wall), beam = one(r, F.beam), wood = one(r, F.wood), dark = one(r, F.dark), floor = one(r, F.floor), cloth = one(r, F.cloth);
  const shade = (h, k) => [16, 8, 0].reduce((a, s) => a | (Math.round((h >> s & 255) * k) << s), 0);
  return { fam, wall, wallLow: shade(wall, .9), beam, wood, dark: dark, floor, boards: shade(floor, .92), wains: shade(wood, .8), cloth, red: cloth[1], teal: cloth[0] };
}

// ---------------------------------------------------------------- the other kits: tints over their own textures
// wall/floor: multipliers (1 = the kit's own colour); cloth: the kit's soft furnishings in sets of five
const KIT = {
  modern: { wall: [0xffffff, 0xfbe8cc, 0xd8e4f4, 0xdcecd0, 0xf6d8d4, 0xe4e0d8, 0xc8d8d8, 0xf0e0a8, 0xd0c8d8], floor: [0xffffff, 0xe0c8b0, 0xb8a898, 0xd8d0c8, 0x9c8878, 0xf0e4d0],   // stronger tints (QC modern panel 2026-12-30: every building beige on orange planks)
    cloth: [[0x4a6a8a, 0x8a4a4a, 0x6a8a5a, 0xd8c8a8, 0x5a5a6a], [0xc87a4a, 0x3a5a6a, 0xe8dcc0, 0x8a8a4a, 0x4a3a3a], [0x6a4a7a, 0xd8b04a, 0x4a6a6a, 0xe0d8c8, 0xa04a3a], [0x2a4a6a, 0xd8d8d0, 0xb03a3a, 0x7a8a6a, 0x4a4a4a]] },
  cyber: { wall: [0xffffff, 0xe8f0ff, 0xf4e8ff, 0xe8fff4, 0xfff0e8], floor: [0xffffff, 0xe0e8ff, 0xf0e0ff, 0xe0fff0],
    cloth: [[0xa04488, 0x3f7fa4, 0x5c5478, 0xb0573e, 0x3f9484], [0xd8c040, 0x404a8a, 0xc04060, 0x2a2a34, 0x40b0a0], [0x60d040, 0x8a3ab0, 0x2a3a5a, 0xe07030, 0x4a4a5a], [0xe03a5a, 0x2a8ab0, 0x6a6a7a, 0xd0d0e0, 0x4a2a6a]] },
  space: { wall: [0xffffff, 0xeef4ff, 0xfff8ee, 0xf0fff8, 0xf8f0ff], floor: [0xffffff, 0xe8eef8, 0xf8f0e8],
    cloth: [[0x3a6a9a, 0x5a8aaa, 0xd8dce2, 0x9a5a3a, 0x4a4a5a], [0xd87a3a, 0x3a4a6a, 0xe8e8ee, 0x6a9a8a, 0x2a2a3a], [0x8a4a6a, 0xa8c8d8, 0xd8dce2, 0x4a6a4a, 0x5a5a6a]] },
  scrap: { wall: [0xffffff, 0xfff0e0, 0xf0f4ff, 0xf4ffe8, 0xffe8e0], floor: [0xffffff, 0xf0e8d8, 0xe8e0d0],
    cloth: [[0x6a7a4a, 0x8a6a3a, 0x5a5a5a, 0x7a4a3a, 0xa89a7a], [0x8a3a2a, 0x4a5a6a, 0xa8986a, 0x5a4a3a, 0x7a7a5a], [0x3a5a4a, 0xa87a3a, 0x6a5a4a, 0x8a8a7a, 0x5a3a3a]] },
  eastern: { wall: [0xffffff, 0xfff4e8, 0xf4f0e8, 0xfff0ec, 0xf8f4e0], floor: [0xffffff, 0xf0e4d4, 0xe8dccc],
    cloth: [[0x9c5145, 0x47697a, 0xbfa468, 0x6a8258, 0x46527a], [0xb03a30, 0xd8b04a, 0x2a3a5a, 0xe8dcc0, 0x5a7a5a], [0x3a6a6a, 0xa04a5a, 0xd8c890, 0x4a3a5a, 0x8a6a3a], [0x6a3a7a, 0xc89a3a, 0x3a5a3a, 0xe0d4b8, 0x9a3a2a]] },
};
/** A kit's palette for a plan: { wallTint, floorTint, cloth[5] } (tints multiply the kit's own textures). */
export function kitPalette(kit, pl) {
  const K = KIT[kit] || KIT.modern, r = rngOf(paletteSeed(pl) ^ 0x5bd1e995);
  const fam = familyOf(pl), out = { fam, wallTint: one(r, K.wall), floorTint: one(r, K.floor), cloth: one(r, K.cloth) };
  // an eastern building's lacquer: oiled plain timber for the poor, cinnabar for a temple, black or cinnabar for an official
  // hall, a household's own choice of red, black or brown for the rest (QC eastern panel 2026-12-30: one red everywhere)
  if (kit === 'eastern') out.lacquer = fam === 'poor' ? one(r, [0x6e5238, 0x7a5c3e]) : fam === 'church' ? one(r, [0x9a3426, 0x8c3a2a]) : fam === 'civic' || fam === 'castle' ? one(r, [0x2a2220, 0x8c3028, 0x3a2a24])
    : one(r, [0x8c4030, 0x2e2420, 0x5a3424, 0x6e2a22, 0x3a3428, 0x8a5a2a]);
  return out;
}
