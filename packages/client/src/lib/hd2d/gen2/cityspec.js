// @ts-nocheck
import { worldCityPlan } from '@marinara-engine/shared';
import { CITY_LATIN } from './city-latin.js';
import { CITY_MODERN } from './city-modern.js';
/** The grammar a city's spec asks for: a city of our own day or later has its own. */
export const cityGrammar = (s) => (s?.plan ? CITY_MODERN : CITY_LATIN);
// the skeleton's spec from the page's: the year (the Dissolution, the exchange) and any status flags the world sets ('bishop,port,university=0')
export const citySpec = (s) => ({ grammar: cityGrammar(s), plan: s.plan || null, real: null, place: s.plan && s.city ? worldCityPlan(s.city, s.cyear || undefined) : null, seed: s.seed, pop: s.cpop, site: s.csite === 'lake' ? 'coast' : s.csite || 'river', region: s.region || 'en', year: s.cyear || 1500,
  flags: Object.fromEntries(String(s.cflags || '').split(',').filter(Boolean).map((t) => { const [k, v] = t.split('='); return [k.trim(), v === undefined ? true : v !== '0']; })) });
