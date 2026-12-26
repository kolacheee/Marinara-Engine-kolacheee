// The quarters and words of the real city on screen (the lists are in shared world/real-cities.ts).
const BRITISH = new Set(['United Kingdom', 'Ireland']);
// Where the old town's own words are the living ones, or a truer one is to hand.
const BRITISH_WORDS = new Map([['High Street', 'High Street'], ['Grammar school', 'Grammar school'], ['Guildhall', 'Guildhall'], ['Town hall', 'Town hall'], ['Brewhouse', 'Brewery'], ['Friary', 'Friary']]);

let here = null;
/** The real city the town on screen is, or nothing: `{ country, quarters }`, the country as it is today. */
export function setRealCity(city) {
  if (!city) { here = null; return; }
  here = { wards: city.quarters ?? null, words: BRITISH.has(city.country) ? BRITISH_WORDS : null, parishes: !city.quarters && city.country !== 'United States of America' };
}
/** The name of the n-th parish in the real city on screen: a quarter of it, null for the parish's own, undefined elsewhere.
 *  A big city has several parishes of one saint (`again` 2, 3 …): they are the sides of that quarter. */
const SIDES = ['North', 'South', 'East', 'West', 'Upper', 'Lower', 'Outer', 'Inner'];
export const realWard = (n, again = 0) => { if (!here?.wards) return here?.parishes ? null : undefined;
  const name = here.wards[n]; return name ? (again > 1 ? `${SIDES[again - 2]} ${name}` : name) : null; };
export const realWord = (word) => here?.words?.get(word);
