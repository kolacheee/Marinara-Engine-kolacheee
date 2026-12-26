// @ts-nocheck
// Underground places: what stands in them (PIECES) and how to draw one (buildPiece).
import * as THREE from 'three';
import { UNDERGROUND_PIECES } from '@marinara-engine/shared';
import { standIn } from '../../asset-packs.js';
import { forge, kindle, kitOf } from './kit.js';
import { STONES, styleOf, UNDERGROUND_STYLES } from './styles.js';
import { SEWER_PIECES } from './sewer.js';
import { FRONT_PIECES } from './fronts.js';
import { TOWN_PIECES } from './town.js';
import { HOME_PIECES } from './homes.js';
import { OWN_PIECES } from './own.js';
import { ROOM_PIECES } from './rooms.js';
import { BUNKER_PIECES } from './bunker.js';

const MAKERS = { ...SEWER_PIECES, ...FRONT_PIECES, ...HOME_PIECES, ...TOWN_PIECES, ...OWN_PIECES, ...ROOM_PIECES, ...BUNKER_PIECES };
/** Every piece that is drawn: its kind and cells from the shared list, and its maker. */
export const PIECES = Object.fromEntries(Object.entries(MAKERS).map(([name, m]) => [name, { ...UNDERGROUND_PIECES[name], ...m }]));
const dice = (seed) => { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** One piece as a group, its cells' middle at 0, 0, looking to +z. userData: lights [[x, y, z, power, distance, colour]], w, d. */
export function buildPiece(name, { style, set, setting, state, seed = 1 } = {}) {
  const P = PIECES[name]; if (!P) return null;
  const S = style?.kit ? style : styleOf(style, set, setting), K = kitOf(S), g = new THREE.Group(), W = forge(g);
  const lights = P.make(g, W, K, dice(seed * 7919 + 13), { state: state ?? (name === 'bridge' ? undefined : P.states?.[0]), setting, seed }) || [];
  W.done(); kindle(g);
  // (white stone throws a lamp's light back until it whites out: the paler the stone, the weaker its lamps)
  const c = new THREE.Color(STONES[K.S.stone]?.color ?? 0x808080), pale = .3 * c.r + .59 * c.g + .11 * c.b, dim = Math.min(1, .2 / Math.max(.05, pale)) * (['magic', 'fungus', 'crystal'].includes(K.S.light) ? .6 : K.S.light === 'electric' && P.kind === 'front' ? .5 : 1);
  Object.assign(g.userData, { piece: name, kind: P.kind, w: P.w, d: P.d, lights: lights.filter(Boolean).map(([x, y, z, pw, ...rest]) => [x, y, z, pw * (.3 + .7 * dim), ...rest]) });
  return P.states ? g : standIn('underground', name, S.id, g);   // (a piece with states works: a gate opens, so it stays ours)
}
export { styleOf, UNDERGROUND_STYLES };
