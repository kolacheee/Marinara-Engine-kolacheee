// Landmarks for a settlement's tags beyond the medieval set decor.js draws (mine, mage tower, shrine...): something on
// the map that says what the tag means, placed by decor's near() a few units out from the town.
//  wuxia: sect gate, sacred mountain stupa, spirit vein crystals, a secret realm's portal ring, a border pass tower,
//         a teahouse;  post-apocalyptic: a water source (tank and pump), a fuel depot, a scrapyard, a bunker, a dead
//         zone fence;  modern: festival grounds (big top and a wheel), a train station;  cyberpunk: a club with
//         rooftop lamps, a data haven, a capsule hotel stack, a combat zone barricade
import { Frame, box } from './kit.js';
import * as STY from './styles.js';
import { teaHouse } from './refined.js';
import * as MARK from './refined-new.js';
import { MORE } from './landmarks-more.js';

export function tagMarks(K, W, o, tags, R, near) {
  // W.tagMarks: what went where. A crowded city pushes the search further out; nothing but a farm stands in the crops
  // while there is other ground; a beach needs its water, and a dockyard or a signpost looks for water or a road first.
  const ring = (x, z, r, f) => { for (let i = 0; i < 12; i++) if (f(x + Math.cos(i * .5236) * r, z + Math.sin(i * .5236) * r)) return true; return false; };
  const WANT = { beach: (x, z) => ring(x, z, 1.5, W.isWater), dockyard: (x, z) => ring(x, z, 1.7, W.isWater), crossroads: (x, z) => W.roadDist(x, z) < 1.3 && W.lookName(x, z) !== 'farmland' }, open = (x, z) => W.lookName(x, z) !== 'farmland';
  let cur = ''; const place = near; near = (fn, a, b, rad = .8) => { const put = (x, y, z) => { (W.tagMarks ||= []).push([cur, x, z]); fn(x, y, z); }, want = WANT[cur] || (cur === 'farm' ? undefined : open);
    if ([2, 6, 12].some((more) => place(put, a, b + more, rad, want))) return; if (cur !== 'beach') place(put, a, b + 6, rad); };
  const view = () => (R() - .5) * 1.7, away = () => Math.PI + view();   // fronts (+z, or -z for away) turned toward the camera's side of the map
  const w = o.winter, T = (t) => (cur = t, tags.has(t));
  // ---- wuxia
  if (T('sect_gate')) near((x, y, z) => MARK.sectGate(K, new Frame(x, y, z, view()), w), 1.5, 3.5);
  if (T('sacred_mountain')) near((x, y, z) => { const f = new Frame(x, y, z, R() * 6); STY.pagoda(K, f, 7, .42, w);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + .4; box(K, f, '#f0c070!c', .05, .07, .05, Math.cos(a) * .55, 0, Math.sin(a) * .55); } }, 3, 6);
  if (T('spirit_vein')) near((x, y, z) => MARK.spiritVein(K, new Frame(x, y, z, view())), 2, 5);
  if (T('secret_realm')) near((x, y, z) => MARK.secretRealm(K, new Frame(x, y, z, (R() - .5) * .6)), 3, 6);
  if (T('border_pass')) near((x, y, z) => MARK.borderPass(K, new Frame(x, y, z, R() * 6), w), 2.5, 5);
  if (T('teahouse')) near((x, y, z) => teaHouse(K, new Frame(x, y, z, away()), w), 1.5, 3.5);
  // ---- post-apocalyptic
  if (T('water_source')) near((x, y, z) => MARK.waterSource(K, new Frame(x, y, z, R() * 6)), 1.5, 4);
  if (T('fuel_depot')) near((x, y, z) => MARK.fuelDepot(K, new Frame(x, y, z, view())), 2.5, 4.5, 1.1);
  if (T('scrapyard')) near((x, y, z) => MARK.scrapyard(K, new Frame(x, y, z, view()), R), 2, 4.5);
  if (T('bunker')) near((x, y, z) => MARK.hideout(K, new Frame(x, y, z, away())), 2, 5);
  if (T('dead_zone')) near((x, y, z) => MARK.deadZone(K, new Frame(x, y, z, R() * 6)), 3, 6);
  // ---- modern
  if (T('festival_grounds')) near((x, y, z) => MARK.festival(K, new Frame(x, y, z, view())), 2.5, 5, 1.1);
  if (T('train_station')) near((x, y, z) => MARK.trainStation(K, new Frame(x, y, z, R() < .5 ? 0 : Math.PI / 2)), 2, 6, .9);
  // ---- cyberpunk
  if (T('club')) near((x, y, z) => MARK.club(K, new Frame(x, y, z, away())), 1.5, 3.5);
  if (T('data_haven')) near((x, y, z) => MARK.dataHaven(K, new Frame(x, y, z, away())), 1.5, 3.5);
  if (T('capsule_hotel')) near((x, y, z) => MARK.capsuleTower(K, new Frame(x, y, z, away())), 1.5, 3.5);
  if (T('combat_zone')) near((x, y, z) => MARK.combatZone(K, new Frame(x, y, z, view()), R), 2, 4.5);
  // ---- everything in landmarks-more.js; a farm is only the wastes' own word (elsewhere fields and windmills say it)
  for (const [tag, build, a, b, rad, back] of MORE) if (T(tag)) near((x, y, z) => build(K, new Frame(x, y, z, back ? away() : view() * .7, W.urb ? 1.4 : 1), w), a, b, rad);
}
