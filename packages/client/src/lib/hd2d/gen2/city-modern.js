// @ts-nocheck
// gen2/city-modern.js: the grammar of a city of our own day or later, over the Latin one: no walls, gates or convents, a
// street grid (or an old middle in a ring of boulevards, spec.plan), parks, hospitals, hotels, blocks of flats and
// warehouses. Trades and buildings keep the Latin grammar's words: the setting's kit renames them (extkits.js).
import { CITY_LATIN } from './city-latin.js';

const some = (r, n) => Math.floor(n) + (r() < n % 1 ? 1 : 0);
const LANDMARK = CITY_LATIN.nav.landmark, PRECINCT = CITY_LATIN.nav.precinct;

export const CITY_MODERN = {
  ...CITY_LATIN,
  id: 'modern',
  open: true,   // no wall, ditch or towers round it
  flags: (pf, r) => ({ bishop: pf.flags.bishop ?? (pf.pop >= 30000 || r() < .4), university: !!pf.flags.university || pf.pop >= 60000, port: pf.flags.port ?? pf.site === 'coast', bourse: true }),
  suburbShare: (pf, r) => (pf.plan === 'grid' ? .04 : .08) + r() * .06,
  history: (pf, r) => ({ core: { share: .2, era: 'the old middle' }, planned: { share: .4, era: 'c. 1880' },
    rings: pf.plan !== 'grid' && pf.pop >= 20000 ? [{ era: 'c. 1850', share: .5, fate: 'street' }, { era: 'c. 1950', share: 1, fate: 'none' }] : [{ era: 'c. 1950', share: 1, fate: 'none' }], villages: 0 }),
  gates: (pf, r) => 8 + Math.floor(r() * 3) + (pf.pop >= 60000 ? 2 : 0),
  openInside: () => 0,   // its open ground is its parks
  marketSize: { ...CITY_LATIN.marketSize, main: () => [20, 14], fish: () => [11, 7], cattle: () => [14, 10] },
  markets(pf) { const o = [{ type: 'main' }]; if (pf.site !== 'plain') o.push({ type: 'fish', near: 'water' }); for (const t of ['corn', 'cloth', 'poultry', 'timber']) if (o.length < 1 + pf.pop / 25000) o.push({ type: t }); return o; },
  precincts(pf, r) { const o = [], add = (type, n, w, h, zone) => { for (let i = 0; i < n; i++) o.push({ type, w: w + Math.floor(r() * 4), h: h + Math.floor(r() * 4), zone }); }, P = pf.pop;
    if (pf.flags.bishop) { add('great church', 1, 27, 19, 'core'); o[o.length - 1].core = [25, 16]; }
    add('castle', 1, 30, 26, 'growth');   // the police headquarters stands on the keep's lot
    add('park', 1, 30, 22, pf.site === 'plain' ? 'core' : 'water'); add('park', Math.round(1 + P / 40000), 22, 18, 'growth');
    add('hospital', Math.max(1, Math.round(P / 50000)), 15, 12, 'growth'); if (pf.flags.university) add('college', 1, 22, 20, 'growth');
    return o; },
  residents: { ...CITY_LATIN.residents, 'great church': [0, 4], castle: [0, 30], park: [0, 0] },
  fate: () => null,
  precinctPlan(p, pf, r, n) { if (p.type === 'park') return { list: [], hh: 0, wall: false }; const o = CITY_LATIN.precinctPlan.call(this, p, pf, r, n); return { ...o, list: o.list.filter((b) => b.type !== 'barn'), wall: false }; },
  wardBuildings(w, ctx, r) {
    const out = [], add = (type, n = 1, variant = '') => { for (let i = 0; i < n; i++) out.push({ type, variant }); }, u = w.units, mid = ((u.core || 0) + (u.planned || 0)) > w.cells * .35, edge = (u.suburb || 0) > w.cells * .6;
    if (r() < .75) add('parish', 1, mid && w.hh > 500 ? 'M' : 'S');
    if (ctx.mainMarket) { add('townhall'); add('bourse'); add('marketcross'); add('school'); }
    add('courtinn', (mid ? 1 : 0) + some(r, w.hh / 900));
    add('towerhouse', some(r, w.hh / 350));   // blocks of flats
    add('school', r() < .45 && !ctx.mainMarket ? 1 : 0); if (r() < .3) add('bathhouse'); if (r() < .3) add('shambles'); if (r() < .2) add('almshouse');
    if (ctx.water || ctx.quay) add('warehouse', some(r, 1.5)); if (edge && r() < .4) add('mansion'); if (r() < .15) add('brewhouse');
    return out; },
  parishGrain: () => 6000,
  nav: { ...CITY_LATIN.nav,
    trades: CITY_LATIN.nav.trades.map((t) => (t.name === 'bakers' || t.name === 'butchers' ? { ...t, unit: ['growth', 'suburb'] } : t.name === 'chandlers' ? { ...t, unit: ['core', 'planned'] } : t)),
    landmark: Object.fromEntries(['cathedral', 'parishXL', 'parishL', 'parishM', 'keep', 'guildhall', 'townhall'].map((k) => [k, LANDMARK[k]])),
    precinct: { castle: PRECINCT.castle, 'great church': PRECINCT['great church'] },
    waymark: ['parish', 'chapel', 'marketcross', 'townhall', 'guildhall'] },
};
