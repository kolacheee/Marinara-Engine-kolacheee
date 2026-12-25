// @ts-nocheck
// Underground places: what stands in them (PIECES) and how to draw one (buildPiece).
import * as THREE from 'three';
import { UNDERGROUND_PIECES } from '@marinara-engine/shared';
import { forge, kindle, kitOf } from './kit.js';
import { styleOf, UNDERGROUND_STYLES } from './styles.js';
import { SEWER_PIECES } from './sewer.js';
import { FRONT_PIECES } from './fronts.js';
import { TOWN_PIECES } from './town.js';
import { HOME_PIECES } from './homes.js';

const MAKERS = { ...SEWER_PIECES, ...FRONT_PIECES, ...HOME_PIECES, ...TOWN_PIECES };
/** Every piece that is drawn: its kind and cells from the shared list, and its maker. */
export const PIECES = Object.fromEntries(Object.entries(MAKERS).map(([name, m]) => [name, { ...UNDERGROUND_PIECES[name], ...m }]));
const dice = (seed) => { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** One piece as a group, its cells' middle at 0, 0, looking to +z. userData: lights [[x, y, z, power, distance, colour]], w, d. */
export function buildPiece(name, { style, set, setting, state, seed = 1 } = {}) {
  const P = PIECES[name]; if (!P) return null;
  const S = style?.kit ? style : styleOf(style, set, setting), K = kitOf(S), g = new THREE.Group(), W = forge(g);
  const lights = P.make(g, W, K, dice(seed * 7919 + 13), { state: state ?? (name === 'bridge' ? undefined : P.states?.[0]), setting, seed }) || [];
  W.done(); kindle(g);
  Object.assign(g.userData, { piece: name, kind: P.kind, w: P.w, d: P.d, lights: lights.filter(Boolean) });
  return g;
}
export { styleOf, UNDERGROUND_STYLES };
