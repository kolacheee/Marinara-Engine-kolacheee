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
import { vary } from './vary.js';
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
// fill a hand-drawn civic plan's bare rooms: a few pieces of the room's own kind along its walls, clear of doors, the stair and
// what stands there, picked by the seed (QC round 2, 2026-12-30: a keep's hall was a 9 x 19 plank floor with four pieces in it)
const FILL = [[/garrison|guard|armoury/, ['chest', 'stool', 'armsrack', 'barrel', 'chest']], [/store|undercroft|cellar|goods|granary|loft/, ['barrel', 'crate', 'sack', 'crate', 'barrel']],
  [/kitchen|bake|brew|scullery/, ['barrel', 'tub', 'bucket', 'woodpile', 'shelf']], [/hall|great|court|council|jury|chamber|parlour|solar|lodging|guest/, ['chest', 'coffer', 'candlestand', 'cupboard', 'chair', 'stool']],
  [/office|muniment|treasury|counting|toll|library|study/, ['cupboard', 'chest', 'candlestand', 'stool']]];
const FILLED = new Set(['keep', 'towerhouse', 'guildhall', 'townhall', 'castlehall', 'mansion', 'clothhall', 'markethouse', 'walltower', 'mint', 'warehouse', 'courtinn', 'almshouse', 'bathhouse', 'mill', 'fullingmill']);   // the medieval civic plans (other settings' plans keep their own furnishing)
// the present-day and later public plans (police, bank, clinic, hotel, spa, school, town hall...) by setting: a big floor with a
// few pieces gets benches, shelving, desks or salvage along its walls (QC panels 2026-12-30: bare lobbies, halls and lounges)
const NOWFILL = { now: [[/store|stock|evidence|archive|records|hold|cargo|plant/, ['shelf', 'crate', 'shelf', 'crate']], [/office|study|staff|admin|clerk|record|desk|class|lab/, ['desk', 'chair', 'shelf', 'cupboard']], [/.*/, ['bench', 'chair', 'table', 'shelf', 'bench']]],
  scrap: [[/.*/, ['crate', 'barrel', 'bench', 'shelf', 'table', 'crate', 'sack']]] };
const NOW_KITS = new Set(['modern', 'cyber', 'space', 'scrap']);
function fill(pl, seed, k, kit) {
  if (!pl || pl.venue) return; const now = !FILLED.has(k) && NOW_KITS.has(kit); if (!FILLED.has(k) && !now) return;
  const LISTS = now ? NOWFILL[kit === 'scrap' ? 'scrap' : 'now'].map(([re, L]) => [re, L]) : FILL;
  const r = rngOf((seed || 1) * 6271 + 11);
  for (const F of pl.floors || []) { const occ = new Set(), I = (x, y) => x + ',' + y, mark = (x, y) => occ.add(I(x, y));
    for (const p of F.props || []) for (let j = -0; j < (p.h || 1); j++) for (let i = 0; i < (p.w || 1); i++) mark(p.x + i, p.y + j);
    const st = F.stair || {}; for (const [x, y] of [...(st.block || []), ...(st.well || []), ...(st.nbs || []), ...(st.need || [])]) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) mark(x + dx, y + dy);
    for (const d of F.doors || []) { let cs = []; if (d.street) cs = [[d.x, 0]]; else if (d.e) { const [k, a, b] = d.e.split(','), x = +a, y = +b; cs = k === 'v' ? [[x - 1, y], [x, y]] : [[x, y - 1], [x, y]]; } for (const [x, y] of cs) for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) mark(x + dx, y + dy); }
    for (const q of F.rooms || []) { const t = (q.t || '') + ' ' + (q.name || ''), L = LISTS.find(([re]) => re.test(t)); if (!L || q.t === 'cell' || q.t === 'closet' || /wc|toilet|bath|shower|pool|lift|stair|corridor|vault/i.test(t)) continue; const area = (q.x1 - q.x0 + 1) * (q.y1 - q.y0 + 1);
      const have = (F.props || []).filter((p) => p.room === q.id).reduce((a, p) => a + (p.w || 1) * (p.h || 1), 0); let want = Math.min(now ? 14 : 8, Math.round(area * (now ? .1 : .08) - have * .5)); if (now && area < 16) continue; if (want <= 0) continue;
      const cand = []; for (let y = q.y0; y <= q.y1; y++) for (let x = q.x0; x <= q.x1; x++) { const rot = y === q.y1 ? 0 : y === q.y0 && y > 0 ? 2 : x === q.x0 ? 1 : x === q.x1 ? 3 : -1; if (rot < 0 || occ.has(I(x, y))) continue;
        const [fx, fy] = rot === 0 ? [x, y - 1] : rot === 2 ? [x, y + 1] : rot === 1 ? [x + 1, y] : [x - 1, y]; if (occ.has(I(fx, fy))) continue; cand.push([x, y, rot]); }
      for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
      for (const [x, y, rot] of cand) { if (want <= 0) break; if (occ.has(I(x, y))) continue; const type = L[1][Math.floor(r() * L[1].length)];
        F.props.push({ type, room: q.id, x, y, w: 1, h: 1, rot, fill: 1 }); mark(x, y); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (r() < .5) mark(x + dx, y + dy); want--; } } }
}
for (const [k, f] of Object.entries(PLANNERS)) PLANNERS[k] = (o) => { const pl = f(o); vary(pl, o && o.seed); fill(pl, o && o.seed, k, o && o.kit); for (const F of pl.floors || []) tidy(F); if (pl.yard) tidy(pl.yard); pl.planner ??= k; pl.seed ??= (o && o.seed) || 1; return pl; };
