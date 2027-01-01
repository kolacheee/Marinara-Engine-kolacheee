// The looks an underground place can have. Each named variant has its own outline and pieces of its own (pieces.js), not only
// other colours, so no two cities of a people look alike. A map keeps `style: { id, stone, age, wealth }`; what it leaves
// out comes from the entry here.

import { UNDERGROUND_STYLES } from '@marinara-engine/shared';

/** What a city is cut from: a texture of the town set (hd2d/assets/m) or of the 3D Overworld (ow:), and its colour. */
export const STONES = {
  granite: { tex: 'stone_big', color: 0x8b8a90 },
  basalt: { tex: 'stone_big', color: 0x565059 },
  limestone: { tex: 'ow:limestone', color: 0xa89c86 },
  sandstone: { tex: 'ow:ashlar', color: 0xb98f64 },
  marble: { tex: 'ow:limestone', color: 0xcfc8ba },
  slate: { tex: 'ow:ashlar', color: 0x66707e },
  salt: { tex: 'stone_smooth', color: 0xe2cfc6 },
  ice: { tex: 'stone_smooth', color: 0x9cc4dc },
  crystal: { tex: 'stone_big', color: 0x857c9e },
  obsidian: { tex: 'stone_smooth', color: 0x3c3a4c },
  clay: { tex: 'clay', color: 0xa0593c },
  earth: { tex: 'dirt', color: 0x7a5c42 },
  brick: { tex: 'brick_a', color: 0x6e5448 },
  concrete: { tex: 'ow:concrete', color: 0x8e8d88 },
  steel: { tex: 'ow:space/hull_a', color: 0x6c757e },
  bone: { tex: 'stone_smooth', color: 0xcabfa2 },
  flesh: { tex: 'dirt', color: 0x86707c },
};

/** Every named variant is plain data in the shared package, where the server picks one for a map. */
export { UNDERGROUND_STYLES };
const BY_ID = new Map(UNDERGROUND_STYLES.map((s) => [s.id, s]));
const FIRST = { undercity: 'human_shanty', warren: 'thieves_den', hold_dwarf: 'dwarf_forge', cavern_drow: 'drow_spider', deep_road: 'road_dwarf', bunker: 'bunker_family', catacomb: 'catacomb_bone' };
const SEWERS = { the_1920s: 'sewer_brick', modern_day: 'sewer_concrete', post_apocalyptic: 'sewer_concrete', zombie_outbreak: 'sewer_concrete', nuclear_winter: 'sewer_concrete', drowned_world: 'sewer_concrete', cyberpunk: 'sewer_steel', space_opera: 'sewer_steel' };

/** The whole style of a map: an entry by id, the nearest one of the people it names, or the set's first. */
export function styleOf(given, set, setting) {
  const g = typeof given === 'string' ? { id: given } : given || {};
  const near = () => {
    const L = UNDERGROUND_STYLES.filter((s) => (!set || s.set === set) && (!g.people || s.people === g.people));
    if (!g.people || !L.length) return null;
    return L.map((s) => [s, (s.light === g.light) * 2 + (s.motif === g.motif) * 2 + (s.stone === g.stone)]).sort((a, b) => b[1] - a[1])[0][0];
  };
  const base = BY_ID.get(g.id) || near() || BY_ID.get(set === 'dungeon_sewer' ? SEWERS[setting] || 'sewer_stone' : FIRST[set]) || UNDERGROUND_STYLES[0];
  const keep = Object.fromEntries(Object.entries(g).filter(([k, v]) => v !== undefined && v !== null && !['id', 'people', 'set'].includes(k)));
  if (keep.stone && !STONES[keep.stone]) delete keep.stone;
  return { ...base, ...keep };
}
