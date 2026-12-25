// @ts-nocheck
// The colours of somebody's gear, for the page where the player changes them.
import { TAILOR } from './folk.js';
import { splitPet } from './pet.js';
import { standIn } from './stand-in.js';

const PARTS = ['top', 'trim', 'bottom', 'shoe', 'accent', 'linen', 'sash', 'leather', 'metal'];
const { SLOT } = TAILOR;
/** The colours a walk sheet's figure has now, by the part; null for a drawing, or a figure with no clothes to dye. */
export function gearOf(sheet) {
  const I = standIn(splitPet(sheet)[0]); if (!I) return null;
  try {
    if (I.figure?.dyed) return I.figure.dyed;
    const F = I.figure, who = F?.who, slots = F?.g?.attributes.aS; if (!who?.col || !slots) return null;
    // only what shows on them: a part some of their garments are made of (trim is mostly drawn on the others)
    const seen = new Map(); for (let i = 0; i < slots.count; i++) { const k = slots.getX(i); seen.set(k, (seen.get(k) ?? 0) + 1); }
    return Object.fromEntries(PARTS.filter((k) => k === 'trim' || seen.get(SLOT[k]) > 12).map((k) => [k, who.col[SLOT[k]]]).filter(([, c]) => /^#[0-9a-f]{6}$/i.test(c)).map(([k, c]) => [k, c.toLowerCase()]));
  } finally { I.drop(); }
}
