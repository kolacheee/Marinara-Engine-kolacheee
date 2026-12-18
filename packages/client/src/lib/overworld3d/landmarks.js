// Landmarks for a settlement's tags beyond the medieval set decor.js draws (mine, mage tower, shrine...): something on
// the map that says what the tag means, placed by decor's near() a few units out from the town.
//  wuxia: sect gate, sacred mountain stupa, spirit vein crystals, a secret realm's portal ring, a border pass tower,
//         a teahouse;  post-apocalyptic: a water source (tank and pump), a fuel depot, a scrapyard, a bunker, a dead
//         zone fence;  modern: festival grounds (big top and a wheel), a train station;  cyberpunk: a club with
//         rooftop lamps, a data haven, a capsule hotel stack, a combat zone barricade
import * as THREE from 'three';
import { Frame, box, cyl } from './kit.js';
import * as STY from './styles.js';

const disc = (K, f, key, r, y, seg = 16) => { const g = new THREE.CylinderGeometry(r, r, .01, seg); g.translate(0, y, 0); K.push(key, f.apply(g)); };

export function tagMarks(K, W, o, tags, R, near) {
  let cur = ''; const place = near; near = (fn, a, b, rad = .8) => place((x, y, z) => { (W.tagMarks ||= []).push([cur, x, z]); fn(x, y, z); }, a, b + 2, rad);   // W.tagMarks: what went where
  const w = o.winter, T = (t) => (cur = t, tags.has(t));
  // ---- wuxia
  if (T('sect_gate')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6); STY.paifang(K, f, w); for (let i = 1; i < 6; i++) box(K, f, 'wallstone', .3, .03, .14, 0, 0, -.2 - i * .17); }, 1.5, 3.5);
  if (T('sacred_mountain')) near((x, y, z) => { const f = new Frame(x, y - .05, z, R() * 6); STY.pagoda(K, f, 7, .42, w);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + .4; box(K, f, '#f0c070!c', .05, .07, .05, Math.cos(a) * .55, 0, Math.sin(a) * .55); } }, 3, 6);
  if (T('spirit_vein')) near((x, y, z) => { const f = new Frame(x, y - .05, z, R() * 6);
    for (let i = 0; i < 7; i++) { const a = R() * 6.28, q = R() * .35, h = .25 + R() * .45, g = new THREE.OctahedronGeometry(.07 + R() * .05, 0); g.scale(1, h / .14, 1); g.rotateZ((R() - .5) * .5); g.translate(Math.cos(a) * q, h * .5, Math.sin(a) * q); K.push('#60f0c0!c', f.apply(g)); }
    disc(K, f, '#2a8a70!c', .5, .005, 12); }, 2, 5);
  if (T('secret_realm')) near((x, y, z) => { const f = new Frame(x, y - .04, z, (R() - .5) * .6);   // the gate faces the view
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; box(K, f, 'wallstone', .08, .35 + (i % 2) * .15, .08, Math.cos(a) * .5, 0, Math.sin(a) * .5, -a); }
    const ring = new THREE.TorusGeometry(.3, .035, 6, 20); ring.translate(0, .45, 0); K.push('wallstone', f.apply(ring));
    const p = new THREE.CylinderGeometry(.28, .28, .02, 20); p.rotateX(Math.PI / 2); p.translate(0, .45, 0); K.push('#b090ff!c', f.apply(p)); const g = new THREE.CylinderGeometry(.18, .18, .03, 16); g.rotateX(Math.PI / 2); g.translate(0, .45, 0); K.push('#f0e0ff!c', f.apply(g)); }, 3, 6);
  if (T('border_pass')) near((x, y, z) => { const f = new Frame(x, y - .05, z, R() * 6);
    box(K, f, 'greybrick', .42, .7, .42, 0, 0, 0); STY.eRoof(K, f, 'roof_etile', .5, .5, .7, w, .1); box(K, f, 'cloth_red', .015, .3, .14, .26, .5, 0);
    for (const s of [-1, 1]) box(K, f, 'greybrick', .9, .3, .12, s * .65, 0, 0); }, 2.5, 5);
  if (T('teahouse')) near((x, y, z) => { const f = new Frame(x, y - .04, z, R() * 6);
    box(K, f, 'plaster_white', .6, .28, .42, 0, 0, 0); STY.eRoof(K, f, 'roof_etile', .6, .42, .28, w, .1); for (const s of [-1, 1]) box(K, f, '#e8a040!c', .05, .07, .05, s * .3, .2, -.25); }, 1.5, 3.5);
  // ---- post-apocalyptic
  if (T('water_source')) near((x, y, z) => { const f = new Frame(x, y - .04, z, R() * 6); STY.waterTower(K, f, false);
    cyl(K, f, 'corr_grey', .06, .06, .3, .45, 0, .2, 6); box(K, f, 'iron', .2, .02, .02, .55, .28, .2); cyl(K, f, '#5a7a8a', .14, .14, .04, .62, 0, -.2, 10); }, 1.5, 4);
  if (T('fuel_depot')) near((x, y, z) => { const f = new Frame(x, y - .04, z, R() * 6);
    for (const [ox, oz, r] of [[-.3, 0, .2], [.2, .1, .16], [.1, -.35, .12]]) { cyl(K, f, 'corr_rust', r, r, r * 1.3, ox, 0, oz, 12); cyl(K, f, 'corr_grey', r * .95, r * .6, .05, ox, r * 1.3, oz, 12); }
    box(K, f, 'concrete', 1, .07, .95, 0, -.02, -.05); for (const sz of [-1, 1]) box(K, f, '#d8b020', 1, .012, .04, 0, .05, -.05 + sz * .45);
    box(K, f, 'iron', .1, .22, .08, .4, .04, -.36); box(K, f, '#d83a2a', .06, .05, .085, .4, .2, -.36);
    box(K, f, '#8a8e94', .58, .03, .03, .05, .1, -.2, -.5); for (const t of [-.2, .1, .32]) box(K, f, 'iron', .02, .08, .02, t, .04, -.2 - (t - .05) * .55); }, 2.5, 4.5, 1.1);
  if (T('scrapyard')) near((x, y, z) => { const f = new Frame(x, y - .04, z, R() * 6);
    for (let i = 0; i < 14; i++) { const a = R() * 6.28, q = Math.sqrt(R()) * .6, g = new THREE.DodecahedronGeometry(.08 + R() * .08, 0); g.scale(1.4, .7, 1.1); g.translate(Math.cos(a) * q, .03, Math.sin(a) * q); K.push(['corr_rust', 'corr_grey', 'iron'][i % 3], f.apply(g)); }
    for (let i = 0; i < 3; i++) STY.wreck(K, f.sub((R() - .5) * 1.4, 0, (R() < .5 ? -1 : 1) * (.6 + R() * .2), R() * 6), R);
    box(K, f, 'iron', .04, .9, .04, .7, 0, 0); box(K, f, '#c8a030', .7, .03, .03, .4, .88, 0); }, 2, 4.5);
  if (T('bunker')) near((x, y, z) => { const f = new Frame(x, y - .06, z, R() * 6);
    const d = new THREE.SphereGeometry(.45, 12, 6, 0, 6.283, 0, 1.25); d.scale(1, .55, 1); K.push('concrete_dark', f.apply(d));
    box(K, f, 'concrete', .3, .28, .2, 0, 0, -.42); box(K, f, '#3a4048', .2, .2, .02, 0, .01, -.53); box(K, f, '#d8b020', .22, .02, .022, 0, .22, -.532);
    cyl(K, f, 'iron', .015, .015, .3, .15, .2, .1, 4); }, 2, 5);
  if (T('dead_zone')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 3.6 - 1.8, px = Math.cos(a) * .7, pz = Math.sin(a) * .7; box(K, f, 'iron', .025, .3, .025, px, 0, pz); if (i) box(K, f, '#8a8e94', .02, .2, .24, px - .03, .05, pz - .12, -a); }
    box(K, f, '#d8b020', .2, .2, .01, .7, .2, 0, Math.PI / 2); }, 3, 6);
  // ---- modern
  if (T('festival_grounds')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6);
    const top = new THREE.ConeGeometry(.4, .3, 10); top.translate(-.35, .4, 0); K.push('#d83a2a', f.apply(top)); cyl(K, f, '#f0e8d8', .38, .38, .25, -.35, 0, 0, 10); for (let i = 0; i < 10; i += 2) { const a = i / 10 * 6.28; box(K, f, '#d83a2a', .2, .24, .01, -.35 + Math.cos(a) * .385, 0, Math.sin(a) * .385, -a + Math.PI / 2); } cyl(K, f, 'iron', .01, .01, .25, -.35, .5, 0, 4); box(K, f, '#f0c040', .1, .05, .005, -.3, .7, 0);
    const wh = new THREE.TorusGeometry(.4, .025, 6, 18); wh.translate(.55, .55, 0); K.push('#e8e8e4', f.apply(wh));
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; box(K, f, i % 2 ? '#ffd860!e' : '#60c8ff!e', .06, .06, .06, .55 + Math.cos(a) * .4, .52 + Math.sin(a) * .4, 0); }
    for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(.03, .6, .03); g.rotateZ(s * .3); g.translate(.55 + s * .09, .27, 0); K.push('iron', f.apply(g)); } }, 2.5, 5, 1.1);
  if (T('train_station')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() < .5 ? 0 : Math.PI / 2);
    box(K, f, 'concrete', 1.6, .08, .3, 0, 0, .2); box(K, f, '#7a5a40', 1.8, .02, .22, 0, 0, -.12); for (const s of [-1, 1]) box(K, f, 'iron', 1.8, .02, .015, 0, .02, -.12 + s * .06);
    for (let i = 0; i < 4; i++) box(K, f, 'iron', .025, .3, .025, -.6 + i * .4, .08, .3); box(K, f, '#5a6470', 1.4, .03, .3, 0, .38, .22);
    box(K, f, '#c8b8a0', .5, .3, .3, .2, .08, .55); box(K, f, '#ffe8a0!e', .3, .08, .01, .2, .2, .395); }, 2, 6, .9);
  // ---- cyberpunk
  if (T('club')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6);
    box(K, f, '#1a1424', .7, .45, .6, 0, 0, 0); box(K, f, '#2a2234', .72, .03, .62, 0, .45, 0); for (const sz of [-1, 1]) { box(K, f, '#ff3fb0!c', .72, .015, .015, 0, .47, sz * .31); box(K, f, '#ff3fb0!c', .015, .015, .62, sz * .36, .47, 0); } box(K, f, '#40d8ff!c', .4, .12, .01, 0, .2, -.305); box(K, f, '#ff3fb0!c', .02, .3, .12, .37, .1, -.2); for (const s of [-1, 1]) { cyl(K, f, 'iron', .04, .05, .06, s * .2, .48, -.1, 8); box(K, f, '#e8f0ff!c', .05, .012, .05, s * .2, .54, -.1); } }, 1.5, 3.5);
  if (T('data_haven')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6);
    box(K, f, 'concrete_dark', .55, .5, .45, 0, 0, 0); for (let i = 0; i < 5; i++) box(K, f, '#40ff90!c', .02, .3, .01, -.2 + i * .1, .1, -.228);
    cyl(K, f, 'iron', .012, .01, .9, .15, .5, .1, 4); const d = new THREE.SphereGeometry(.12, 10, 4, 0, 6.283, 0, 1.2); d.rotateX(-.8); d.translate(-.12, .6, .05); K.push('#c8ccd0', f.apply(d)); box(K, f, '#ff3048!c', .04, .04, .04, .15, 1.4, .1); }, 1.5, 3.5);
  if (T('capsule_hotel')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { box(K, f, '#d8d4cc', .14, .12, .3, -.24 + c * .16, r * .13, 0); if (R() < .6) box(K, f, R() < .5 ? '#ffd890!c' : '#80e0ff!c', .1, .07, .01, -.24 + c * .16, r * .13 + .025, -.152); }
    box(K, f, '#ff3fb0!c', .5, .08, .01, 0, .7, -.152); }, 1.5, 3.5);
  if (T('combat_zone')) near((x, y, z) => { const f = new Frame(x, y - .03, z, R() * 6);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 3 - 1.5; box(K, f, i % 2 ? 'concrete' : '#d8b020', .3, .14, .08, Math.cos(a) * .6, 0, Math.sin(a) * .6, -a + Math.PI / 2); }
    STY.wreck(K, f.sub(0, 0, 0, R() * 6), R); for (let i = 0; i < 3; i++) { const g = new THREE.SphereGeometry(.06, 6, 4); g.scale(1, .4, 1); g.translate((R() - .5) * .8, 0, (R() - .5) * .8); K.push('#121014', f.apply(g)); } }, 2, 4.5);
}
