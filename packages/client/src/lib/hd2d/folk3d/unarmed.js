// @ts-nocheck
// Somebody of a cozy world, with no weapon in hand (a staff is for walking).
import { GEAR } from './recipe.js';

const ARMED = new Set(GEAR.arms.filter((x) => !/staff$/.test(x)).map((x) => 'extra:' + x));
export const disarmed = (who) => (who.parts.some((x) => ARMED.has(x)) ? { ...who, parts: who.parts.filter((x) => !ARMED.has(x)), held: undefined, carry: who.parts.includes('extra:basket') } : who);
