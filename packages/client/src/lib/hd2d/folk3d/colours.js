// @ts-nocheck
// A figure in the colours of whom it serves (shared group-colors.ts): a uniform or a livery over what it wears, or only a
// sash or a scarf on somebody who dresses as they like.
import { TAILOR } from './folk.js';

const { SLOT } = TAILOR, HEX = /^#[0-9a-f]{6}$/;
/** What of a guard's armour is cloth or painted, by the garment: [slot, which of the two colours, or 2: the first, darker]. */
const ON = {
  marine: [['linen', 0], ['top', 0], ['accent', 1]],
  riot: [['top', 0], ['trim', 1]],
  scraparmor: [['accent', 0], ['linen', 0], ['trim', 1]],
  lamellar: [['leather', 2], ['accent', 0], ['top', 1]],
};
/** lacquered plates are a darker shade of it */
const deeper = (h) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * .62).toString(16).padStart(2, '0')).join('');
const PLAIN = [['top', 0], ['trim', 1], ['accent', 1]], LONG = /^bottom:(robeskirt|qun|chima|robes|gown|dressy|tassel|midi)$/;

/** The colours the player gave this one's own gear, over any others. gear: a colour by the slot's name. */
export function inGear(p, gear) {
  if (!gear || typeof gear !== 'object') return p;
  const col = [...p.col], worn = ['top', 'trim', 'bottom', 'shoe', 'accent', 'linen', 'sash', 'leather', 'metal'];
  for (const k of worn) if (HEX.test(gear[k])) col[SLOT[k]] = gear[k];
  return { ...p, col };
}
const MARK = '#gear=';
/** A walk sheet's address and what is to be dyed on whoever wears it (lib/party-gear.ts withGear). */
export function splitGear(sheet) {
  const i = typeof sheet === 'string' ? sheet.lastIndexOf(MARK) : -1; if (i < 0) return [sheet, null];
  try { return [sheet.slice(0, i), JSON.parse(decodeURIComponent(sheet.slice(i + MARK.length)))]; } catch { return [sheet.slice(0, i), null]; }
}

/** p: a figure ({ parts, col }). C: { main, second, mark }: a mark is only a sash or a scarf. own: they were told in
 *  clothes of a colour of their own, which they keep. Gives a new figure; p stays as it was. */
export function inColours(p, C, own = false) {
  if (!C || !HEX.test(C.main) || !HEX.test(C.second)) return p;
  const col = [...p.col], two = [C.main, C.second, deeper(C.main)], top = p.parts.find((x) => x.startsWith('top:'))?.slice(4).split('~')[0];
  if (C.mark || (own && !C.full)) {
    const sash = TAILOR.EXTRA.chestsash ? 'extra:chestsash' : 'extra:sash';
    col[SLOT.sash] = C.main;
    return { ...p, col, parts: [...p.parts.filter((x) => !/^extra:(sash|chestsash|belt)$/.test(x)), sash] };
  }
  for (const [slot, which] of ON[top] ?? PLAIN) col[SLOT[slot]] = two[which];
  if (p.parts.some((x) => /^extra:(cloak|cape|scarf)$/.test(x))) col[SLOT.accent] = C.main;
  if (p.parts.some((x) => LONG.test(x))) col[SLOT.bottom] = C.main;
  return { ...p, col };
}
