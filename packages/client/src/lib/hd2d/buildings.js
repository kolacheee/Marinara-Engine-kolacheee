// @ts-nocheck
// every stand-alone building planner at its ideal shell, by name (test page, gallery, towngen later)
import { planParish } from './church.js';
import { planCourtInn, planHotel, planVilla, planManor, planCapsule, planFriary, planHospital, planSchool } from './precinct.js';
import { planGuild, planKeep, planTowerHouse } from './civic.js';
import { planGate, planMill, planSmelter } from './works.js';
import * as T from './trades.js';
import * as T2 from './trades2.js';
import * as GR from './great.js';
import { tidy } from './bkit.js';
import { rngOf } from './interior.js';
import { planTownHallModern, planClinic, planSchoolModern, planChurchModern, planPolice, planBank, planSpa, planApartments, planSheltered, planMegachurch, planChapelSpace, planWarehouseModern, planButcher, planLeatherWorks } from './civic-modern.js';
import { planTemple, planYamen, planSiheyuan, planMedicineHall, planAcademy, planBathEast } from './eastern.js';
import { planFlophouse, planSickHouse, planBossHouse, planShelterSchool } from './scrap.js';
// a dissolved house left unroofed (England after 1538): the same plan, drawn as broken walls and not entered
const ruined = (pl, o) => { if (o && o.ruin) pl.ruin = true; return pl; };
export const PLANNERS = { parish: (o) => planParish(o), courtinn: (o) => planCourtInn(o), hotel: planHotel, capsule: planCapsule, hostel: (o) => planCapsule({ ...o, hostel: 1 }), villa: planVilla, townhallm: planTownHallModern, clinic: planClinic, schoolm: planSchoolModern, churchm: planChurchModern, megachurch: planMegachurch, chapelspace: planChapelSpace, warehousem: planWarehouseModern, butcherm: planButcher, tannerym: planLeatherWorks, police: planPolice, bank: planBank, spa: planSpa, apartments: planApartments, sheltered: planSheltered, temple: planTemple, yamen: planYamen, siheyuan: planSiheyuan, medhall: planMedicineHall, academy: planAcademy, bathe: planBathEast, flophouse: planFlophouse, sickhouse: planSickHouse, bosshouse: planBossHouse, bossmanor: () => planBossHouse({ Wi: 16, Di: 22 }), shelterschool: planShelterSchool, friary: (o) => ruined(planFriary(o), o), hospital: planHospital, school: planSchool,
  guildhall: (o) => planGuild({}, { ...o, kind: 'guild' }), townhall: (o) => planGuild({}, { ...o, kind: 'town' }), keep: planKeep,
  gate: (o) => planGate({ gw: 2.6 }, o), mill: (o) => planMill({ x0: 0, y0: 5, y1: 8, wz: 0 }, o), smelter: (o) => planSmelter({}, o),
  barn: T.planBarn, bakehouse: T.planBakehouse, brewhouse: T.planBrewhouse, tannery: T.planTannery, dyeworks: T.planDyeworks, bathhouse: T.planBathhouse,
  markethouse: T.planMarketHouse, walltower: T.planWallTower, cranehouse: T.planCraneHouse, windinghouse: T.planWindingHouse,
  shambles: T2.planShambles, almshouse: T2.planAlmshouse, weighhouse: T2.planWeighHouse, clothhall: T2.planClothHall,
  fullingmill: (o) => planMill({ x0: 0, y0: 5, y1: 8, wz: 0 }, { ...o, fulling: 1 }), castlehall: T2.planCastleHall, towerhouse: planTowerHouse,
  cathedral: GR.planCathedral, abbey: (o) => ruined(GR.planAbbey(o), o), bourse: GR.planBourse, mansion: planManor, chapel: GR.planChapel, bridgechapel: (o) => GR.planChapel({ ...o, bridge: 1 }), warehouse: GR.planWarehouse, mint: GR.planMint, ropewalk: GR.planRopewalk, windmill: GR.planWindmill };
// every planner's props tidied as the room builder reads them (side-on beds 2 x 1, chairs facing their table: layout QC r3)
// loose stock and seating a seed may leave out or swap for its like, so two buildings of one kind are not stocked alike
// (fixtures, beds, altars, hearths and the trade's own gear are never touched)
const LOOSE = new Set(['barrel', 'crate', 'sack', 'basket', 'chest', 'coffer', 'stool', 'bale', 'bucket', 'tub', 'woodpile', 'candlestand', 'timber', 'staves', 'cart']);
const LIKE = { barrel: ['barrel', 'crate', 'sack'], crate: ['crate', 'barrel', 'sack'], sack: ['sack', 'crate', 'basket'], chest: ['chest', 'coffer'], coffer: ['coffer', 'chest'], basket: ['basket', 'sack'], bucket: ['bucket', 'tub'] };
// a hand-drawn plan mirrored left for right: rooms, doors, windows, props and the stair. Only when its street doors sit
// symmetrically, so the door the town draws outside (from seed 1) is still a door inside. (QC eastern panel 2026-12-30: the
// temple, yamen and courtyard houses were one plan at every seed.)
function mirror(pl) {
  const Wi = pl.Wi; if (!Wi || pl.yard) return false;
  const st = (pl.floors || []).flatMap((F) => (F.doors || []).filter((d) => d.street && d.e && d.e[0] === 'h').map((d) => d.x)).sort((a, b) => a - b), ms = st.map((x) => Wi - 1 - x).sort((a, b) => a - b);
  if (!st.length || ms.some((x) => !st.some((y) => Math.abs(x - y) <= 1))) return false;   // (a door pair either side of the middle may land a cell over)
  const mx = (x, w = 1) => Wi - x - w, pair = (c) => Array.isArray(c) && c.length === 2 && typeof c[0] === 'number' ? [Wi - 1 - c[0], c[1]] : c, pairs = (a) => Array.isArray(a) ? a.map(pair) : a;
  const flipRot = (r) => r === 1 ? 3 : r === 3 ? 1 : r;
  for (const F of pl.floors || []) {
    for (const q of F.rooms || []) { const x0 = Wi - 1 - q.x1, x1 = Wi - 1 - q.x0; q.x0 = x0; q.x1 = x1; }
    for (const d of F.doors || []) { if (!d.e) continue; const [k, a, b] = d.e.split(','), x = k === 'v' ? Wi - +a : Wi - 1 - +a; d.e = `${k},${x},${b}`; if (typeof d.x === 'number') d.x = k === 'v' ? x : x; if (d.p) d.p = pair(d.p); if (d.q) d.q = pair(d.q); }
    for (const w of F.windows || []) { if (w.side === 'l') w.side = 'r'; else if (w.side === 'r') w.side = 'l'; else w.i = Wi - 1 - w.i; }
    for (const p of F.props || []) { p.x = mx(p.x, p.w || 1); p.rot = flipRot(p.rot); if (p.front) p.front = pairs(p.front); }
    if (F.stair) for (const k of Object.keys(F.stair)) if (Array.isArray(F.stair[k])) F.stair[k] = pairs(F.stair[k]); }
  if (pl.core && pl.core.cells) pl.core.cells = pairs(pl.core.cells); if (typeof pl.doorX === 'number') pl.doorX = Wi - 1 - pl.doorX;
  if (pl.zone) { const z = pl.zone; pl.zone = (f, x, y) => z(f, Wi - 1 - x, y); }
  return true;
}
function vary(pl, seed) {
  if (!seed || seed === 1) return;   // seed 1 is the plan as drawn (the town draws outsides from it)
  const r = rngOf(seed * 7907 + 3); r(); r();
  if (seed % 2 === 1) mirror(pl);   // every other seed, so neighbouring seeds always differ
  for (const F of [...(pl.floors || []), ...(pl.yard ? [pl.yard] : [])]) {
    F.props = (F.props || []).filter((p) => !(LOOSE.has(p.type) && !p.goods && r() < .22));
    for (const p of F.props) if (LIKE[p.type] && p.w === 1 && p.h === 1 && !p.goods && r() < .4) { const L = LIKE[p.type]; p.type = L[Math.floor(r() * L.length)]; }
    // furniture of the same footprint facing the same way in one room trades places, so a hand-drawn civic plan is arranged
    // differently at another seed (QC round 2, 2026-12-30: a keep at two seeds differed only in its rug)
    const groups = new Map(); for (const p of F.props) { if (p.fixed || p.walk || STAY.has(p.type)) continue; const k = [p.room, p.w, p.h, p.rot].join(); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); }
    for (const g of groups.values()) { if (g.length < 2) continue; const xy = g.map((p) => [p.x, p.y, p.front]); for (let i = xy.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [xy[i], xy[j]] = [xy[j], xy[i]]; } g.forEach((p, i) => { [p.x, p.y] = xy[i]; if (xy[i][2]) p.front = xy[i][2]; }); } }
}
// fill a hand-drawn civic plan's bare rooms: a few pieces of the room's own kind along its walls, clear of doors, the stair and
// what stands there, picked by the seed (QC round 2, 2026-12-30: a keep's hall was a 9 x 19 plank floor with four pieces in it)
const FILL = [[/garrison|guard|armoury/, ['chest', 'stool', 'armsrack', 'barrel', 'chest']], [/store|undercroft|cellar|goods|granary|loft/, ['barrel', 'crate', 'sack', 'crate', 'barrel']],
  [/kitchen|bake|brew|scullery/, ['barrel', 'tub', 'bucket', 'woodpile', 'shelf']], [/hall|great|court|council|jury|chamber|parlour|solar|lodging|guest/, ['chest', 'coffer', 'candlestand', 'cupboard', 'chair', 'stool']],
  [/office|muniment|treasury|counting|toll|library|study/, ['cupboard', 'chest', 'candlestand', 'stool']]];
const FILLED = new Set(['keep', 'towerhouse', 'guildhall', 'townhall', 'castlehall', 'mansion', 'clothhall', 'markethouse', 'walltower', 'mint', 'warehouse', 'courtinn', 'almshouse', 'bathhouse', 'mill', 'fullingmill']);   // the medieval civic plans (other settings' plans keep their own furnishing)
function fill(pl, seed, k) {
  if (!pl || pl.venue || !FILLED.has(k)) return;
  const r = rngOf((seed || 1) * 6271 + 11);
  for (const F of pl.floors || []) { const occ = new Set(), I = (x, y) => x + ',' + y, mark = (x, y) => occ.add(I(x, y));
    for (const p of F.props || []) for (let j = -0; j < (p.h || 1); j++) for (let i = 0; i < (p.w || 1); i++) mark(p.x + i, p.y + j);
    const st = F.stair || {}; for (const [x, y] of [...(st.block || []), ...(st.well || []), ...(st.nbs || []), ...(st.need || [])]) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) mark(x + dx, y + dy);
    for (const d of F.doors || []) { let cs = []; if (d.street) cs = [[d.x, 0]]; else if (d.e) { const [k, a, b] = d.e.split(','), x = +a, y = +b; cs = k === 'v' ? [[x - 1, y], [x, y]] : [[x, y - 1], [x, y]]; } for (const [x, y] of cs) for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) mark(x + dx, y + dy); }
    for (const q of F.rooms || []) { const t = q.t || '', L = FILL.find(([re]) => re.test(t)); if (!L) continue; const area = (q.x1 - q.x0 + 1) * (q.y1 - q.y0 + 1);
      const have = (F.props || []).filter((p) => p.room === q.id).reduce((a, p) => a + (p.w || 1) * (p.h || 1), 0); let want = Math.min(8, Math.round(area * .08 - have * .5)); if (want <= 0) continue;
      const cand = []; for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) { const rot = y === q.y1 ? 0 : y === q.y0 && y > 0 ? 2 : x === q.x0 ? 1 : x === q.x1 ? 3 : -1; if (rot < 0 || occ.has(I(x, y))) continue;
        const [fx, fy] = rot === 0 ? [x, y - 1] : rot === 2 ? [x, y + 1] : rot === 1 ? [x + 1, y] : [x - 1, y]; if (occ.has(I(fx, fy))) continue; cand.push([x, y, rot]); }
      for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
      for (const [x, y, rot] of cand) { if (want <= 0) break; if (occ.has(I(x, y))) continue; const type = L[1][Math.floor(r() * L[1].length)];
        F.props.push({ type, room: q.id, x, y, w: 1, h: 1, rot, fill: 1 }); mark(x, y); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (r() < .5) mark(x + dx, y + dy); want--; } } }
}
// what never moves: fires and flues, altars, daises, screens, stairs and the pieces built to a fixed place in a plan
const STAY = new Set(['fireplace', 'hearth', 'hoodhearth', 'oven', 'forge', 'stack', 'altar', 'footpace', 'dais', 'hallscreen', 'hightable', 'chairstate', 'hanging', 'image', 'sedilia', 'font', 'pulpit', 'rood', 'bar', 'well', 'millstones', 'kiln', 'copper', 'stillage', 'hoist', 'counter']);
for (const [k, f] of Object.entries(PLANNERS)) PLANNERS[k] = (o) => { const pl = f(o); vary(pl, o && o.seed); fill(pl, o && o.seed, k); for (const F of pl.floors || []) tidy(F); if (pl.yard) tidy(pl.yard); pl.planner ??= k; pl.seed ??= (o && o.seed) || 1; return pl; };
