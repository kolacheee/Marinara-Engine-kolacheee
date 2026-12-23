// @ts-nocheck
// A companion whose card has no sprite: somebody of their own, made from their name, so they are the same person in every
// fight, town, dungeon and on the map, whoever else is in the party. Dressed and armed like one of the setting's own four.
import { person, Solo, TAILOR } from './folk.js';
import { foe } from './foes.js';
import { PARTIES } from './party.js';

const { SLOT } = TAILOR;
/** whose wardrobe each setting dips into, and what companions of the fantasy one are */
const WARDROBE = { cyberpunk: 'cyber', modern_day: 'modern', post_apocalyptic: 'scrap', space_opera: 'space', the_1920s: 'twenties', wuxia_xianxia: 'eastern' }, CALLINGS = ['soldier', 'scout', 'priest', 'mage', 'veteran', 'druid'];
/** a number out of a name, the same whatever its capitals or spaces */
export const seedOf = (name) => { let h = 2166136261; for (const c of String(name).trim().toLowerCase()) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return (h ^ (h >>> 13)) >>> 0; };

/** kit: a folder of party-sprites. name: who they are. As person() gives them. */
export function companion(kit, name) {
  const h = seedOf(name), seed = 1 + (h % 9973), set = WARDROBE[kit];
  if (!set || !PARTIES[kit]) { const p = foe(CALLINGS[(h >>> 8) % CALLINGS.length], seed), own = person(seed + 400, { fem: p.fem }); p.face = { ...own.face, eye: own.face.eye === 'shut' ? 'almond' : own.face.eye }; for (const k of ['accent', ...(p.kind === 'priest' ? [] : ['top'])]) p.col[SLOT[k]] = own.col[SLOT[k]]; p.sheathes = p.held === 'one'; return p; }
  const base = PARTIES[kit][(h >>> 8) % 4], fem = !!base.face.lashes, own = person(seed, { set, fem }), hatted = base.parts.some((x) => x.startsWith('hat:')), col = [...base.col];
  for (const k of ['skin', 'hair', 'tip', 'accent', ...(base.parts.some((x) => /^top:(marine|uniform)$/.test(x)) ? [] : ['top', 'trim'])]) col[SLOT[k]] = own.col[SLOT[k]];
  const hair = own.parts.find((x) => x.startsWith('hair:') && !x.includes('~')), beard = own.parts.filter((x) => x.startsWith('beard:'));
  const parts = [...base.parts.filter((x) => !x.startsWith('beard:') && !(x.startsWith('hair:') && hair && !hatted && !own.parts.some((y) => y.startsWith('hat:')))), ...(fem ? [] : beard)]; if (!parts.some((x) => x.startsWith('hair:')) && hair) parts.push(hair);
  return { ...base, parts, col, face: { ...own.face, ...(own.face.eye === 'shut' ? { eye: 'almond' } : {}) }, wide: base.wide + ((h >>> 11) % 9 - 4) * .012, tall: base.tall + ((h >>> 15) % 9 - 4) * .009 };
}
export const companionFigure = (kit, name, q) => new Solo(companion(kit, name), { q });
