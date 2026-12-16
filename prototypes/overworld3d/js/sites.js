// Dungeon sites that are not caves: crypts, ruins, bunkers, tunnels, derelicts. Each is a small walk-around place,
// two to three units across, built in the world's own style so it reads from the map's normal zoom:
//   medieval  crypt  = a walled graveyard round a pillared mausoleum (steps down to a dark door), yews, headstones
//             ruins  = a roofless abbey: nave walls broken to window height, a tall gable end, a tower stump,
//                      a broken cloister arcade, fallen drums and rubble, ivy
//   eastern   crypt  = an imperial tomb: a spirit way of stone guardians, a stele pavilion, a walled grass mound
//             ruins  = a burnt temple: a stone platform with steps, a grid of charred column stumps, a fallen roof
//                      on the ground, toppled lanterns, a pagoda stump
//   scrap/modern/neon  bunker = a half-sunk concrete pillbox and a blast door in a ramp, sandbags, wire, a mast
//             tunnels = a concrete portal into the hillside, rails running in; ruins/derelict = gutted blocks, wrecks
// Places are planned before the woods are planted (their ground reserved, levelled a little, worn ground under the
// ruins), then built with the other props.
import * as THREE from 'three';
import { S, LID } from './worldmap.js';
import { vnoise, rng, strSeed } from './noise.js';
import { Frame, box, gable, cyl } from './kit.js';
import * as STY from './styles.js';
import * as decor from './decor.js';

// the site's kind from its name, read the way the Engine reads a place's dungeon look (dungeon-map.ts
// dungeonSetForPlace): a building gone bad first, then shelters, then the words of a place to go down into
const MENACE = /\b(ruins?|ruined|abandoned|haunted|cursed|forsaken|burnt|burned|derelict|fallen|lost|dread|deserted|accursed|blighted)\b/;
export function kindOf(n, fam) {
  if (MENACE.test(n) && fam !== 'neon') {
    if (/\b(temples?|monaster(y|ies)|abbey|church|cathedral|chapel|shrine|priory|convent|sanctum)\b/.test(n)) return 'temple';
    if (/\b(keeps?|castles?|forts?|fortress|citadel|stronghold|towers?|bastion)\b/.test(n)) return 'keep';
    if (/\b(manors?|mansions?|estate|villa|hall|house|lodge|palace|chateau)\b/.test(n)) return 'manor'; }
  if (/\bhangars?\b/.test(n)) return 'hangar';
  if (/\b(orbital|space station|station|labs?|laborator\w*|reactors?|hydroponics?)\b/.test(n) && fam === 'neon') return 'station';
  if (/\bbunkers?\b/.test(n)) return 'bunker';
  if (/\bderelict\b/.test(n)) return 'derelict';
  if (/\b(mines?|mineshaft)\b/.test(n)) return 'mine';
  if (/\bbarrows?\b/.test(n)) return 'barrow';
  if (/\b(crypts?|tombs?|catacombs?|ossuary|mausoleum)\b/.test(n)) return 'crypt';
  if (/\b(sewers?|cisterns?|undercroft)\b/.test(n)) return 'sewer';
  if (/\btunnels?\b/.test(n)) return 'tunnels';
  if (/\bwarrens?\b/.test(n)) return 'warren';
  if (/\b(dungeons?|labyrinth|oubliette|delve)\b/.test(n)) return 'stair';
  return 'ruins';
}
const RAD = { crypt: 1.5, ruins: 1.7, bunker: 1.3, tunnels: 1.2, temple: 1.7, keep: 1.8, manor: 1.7, hangar: 1.5, station: 1.6, derelict: 1.6, mine: 1.4, barrow: 1.5, sewer: 1.1, warren: 1.3, stair: 1.3 };
// the gallery (?sites=gallery): every kind in a ring round the view, to check them side by side
export const KINDS = Object.keys(RAD);

export function plan(W) {
  W.sites = [];
  const ownD = (x, z) => (W.ownDist ? W.ownDist(x, z) : 99), fam = STY.styleOf(W.data.family);
  const ok = (x, z, r) => { for (let a = 0; a < 6.28; a += .785) for (const q of [0, r * .6, r]) { const px = x + Math.cos(a) * q, pz = z + Math.sin(a) * q;
      if (W.isWater(px, pz) || W.lookName(px, pz) === 'mountains' || W.riverDist(px, pz) < .4) return false; }
    return W.roadDist(x, z) > r + .2 && ownD(x, z) >= 5 && !W.isTaken(x, z, r) && !W.caves.some((c) => Math.hypot(c.x - x, c.z - z) < r + 2); };
  const Q = typeof location !== 'undefined' ? new URLSearchParams(location.search) : null, gal = Q?.get('sites') === 'gallery';
  let list = W.data.places.filter((q) => q.site && !W.caves.some((c) => c.id === q.id)).map((p) => ({ p, kind: kindOf(p.name.toLowerCase(), fam) }));
  if (gal) { const [gx, gz] = W.cellPos(+Q.get('x'), +Q.get('y')); list = KINDS.map((kind, i) => ({ p: { id: 'g' + i, name: kind, at: null }, kind, near: [gx + (i % 5 - 2) * 4.2, gz + (Math.floor(i / 5) - 1) * 4.2] })); }
  for (const { p, kind, near } of list) {
    const R = RAD[kind];
    let [x, z] = near || W.cellPos(p.at.x, p.at.y), found = !near && ok(x, z, R);
    if (near) { found = true; }   // the gallery stands where it is put
    for (let t = 0; t < 2000 && !found; t++) { const a = t * 2.39996, rr = .5 + Math.sqrt(t / 2000) * 14, qx = x + Math.cos(a) * rr, qz = z + Math.sin(a) * rr; if (ok(qx, qz, R)) { x = qx; z = qz; found = true; } }
    if (!found) continue;
    // face the nearest way (the entrance looks at it); the gallery faces the camera
    let ang = Math.PI / 2, best = 99; if (!near) for (let a = 0; a < 6.28; a += .393) { const q = W.roadDist(x + Math.cos(a) * 3, z + Math.sin(a) * 3); if (q < best) { best = q; ang = a; } }
    W.taken.push([x, z, R]); const s = { p, kind, fam, x, z, R, rot: Math.PI / 2 - ang }; W.sites.push(s);
    // level the ground: blend toward the centre height, full inside the footprint, easing out over a unit
    const h0 = W.heightAt(x, z), r1 = R + 1;
    for (let j = Math.floor((z - r1) * S); j <= Math.ceil((z + r1) * S); j++) for (let i = Math.floor((x - r1) * S); i <= Math.ceil((x + r1) * S); i++) {
      if (i < 0 || j < 0 || i >= W.NW || j >= W.NH) continue; const k = j * W.NW + i, d = Math.hypot((i + .5) / S - x, (j + .5) / S - z); if (d > r1) continue;
      const t = d < R * .8 ? 1 : 1 - (d - R * .8) / (r1 - R * .8); W.height[k] += (h0 - W.height[k]) * t * t * (3 - 2 * t) * .85;
      // worn ground: rubble round ruins and fallen buildings, bare yard round bunkers, hangars and wrecks (ragged edge)
      const worn = { ruins: 1, keep: .8, temple: .8, bunker: 1, hangar: 1, derelict: 1, station: .9, mine: .7, stair: .7 }[kind];
      if (worn && (fam === 'medieval' || fam === 'eastern') && d < R * worn * (.75 + vnoise(i * .3, j * .3, 5) * .45)) W.look[k] = kind === 'mine' || kind === 'bunker' || kind === 'hangar' || kind === 'derelict' || kind === 'station' ? LID.wasteland : LID.ruins;
    }
    // mounds are sculpted into the ground itself, so they wear the ground's own grass (and snow): the barrow's long
    // mound, the warren's low humps (each kept on the site for the holes dug into it)
    const mound = (cx, cz, a, b, H, rot, lk = -1) => { const c = Math.cos(rot), sn = Math.sin(rot), rr = Math.max(a, b) + .2;
      for (let j = Math.floor((cz - rr) * S); j <= Math.ceil((cz + rr) * S); j++) for (let i = Math.floor((cx - rr) * S); i <= Math.ceil((cx + rr) * S); i++) {
        if (i < 0 || j < 0 || i >= W.NW || j >= W.NH) continue; const dx = (i + .5) / S - cx, dz = (j + .5) / S - cz, lx = dx * c - dz * sn, lz = dx * sn + dz * c;
        const q = Math.hypot(lx / a, lz / b) + (vnoise(i * .5, j * .5, 9) - .5) * .12; if (q < 1) { W.height[j * W.NW + i] += H * (1 - q * q) ** 1.3; if (lk >= 0 && q < .9 + (vnoise(i * .7, j * .7, 4) - .5) * .2) W.look[j * W.NW + i] = lk; } } };
    const wl = (lx, lz) => [x + lx * Math.cos(s.rot) + lz * Math.sin(s.rot), z - lx * Math.sin(s.rot) + lz * Math.cos(s.rot)];
    if (kind === 'barrow') { const [mx, mz] = wl(0, -.1); mound(mx, mz, .62, 1.1, .85, s.rot, LID.hills); }
    if (kind === 'warren') { const r = rng(strSeed(p.id + 'w')); s.bumps = [];
      for (let i = 0; i < 5; i++) { const a = i * 1.26 + r(), d = i ? .7 + r() * .3 : 0, lx = Math.cos(a) * d, lz = Math.sin(a) * d, sz = .38 + r() * .18, [mx, mz] = wl(lx, lz); mound(mx, mz, sz, sz * (.8 + r() * .4), sz * .8, r() * 3, LID.wasteland); s.bumps.push([lx, lz, sz]); } }
  }
}

export function build(W, K, winter) {
  for (const s of W.sites || []) {
    const f = new Frame(s.x, W.heightAt(s.x, s.z) - .04, s.z, s.rot), r = rng(strSeed(s.p.id)), roof = (k) => (winter ? 'roof_snow' : k);
    const old = s.fam === 'medieval' || s.fam === 'eastern', east = s.fam === 'eastern';
    switch (s.kind) {
      case 'crypt': if (east) tomb(K, f, r, winter); else if (old) graveyard(K, f, r, roof); else bunker(K, f, r); break;
      case 'barrow': barrow(K, f, r, winter, (lx, lz) => W.heightAt(s.x + lx * Math.cos(s.rot) + lz * Math.sin(s.rot), s.z - lx * Math.sin(s.rot) + lz * Math.cos(s.rot)) - (W.heightAt(s.x, s.z) - .04)); break;
      case 'ruins': if (east) temple(K, f, r, winter); else if (old) abbey(K, f, r); else shells(K, f, r); break;
      case 'temple': if (east) temple(K, f, r, winter); else abbey(K, f, r); break;
      case 'keep': if (east) eFort(K, f, r, winter); else if (s.fam === 'scrap') bunker(K, f, r); else keep(K, f, r, roof); break;
      case 'manor': if (east) eManor(K, f, r, winter); else manor(K, f, r, roof, s.fam); break;
      case 'mine': mine(K, f, r, old); break;
      case 'sewer': sewer(K, f, r, old); break;
      case 'tunnels': portal(K, f, r); break;
      case 'warren': warren(K, f, r, s.bumps, W, s); break;
      case 'stair': stair(K, f, r, s.p.name.toLowerCase().includes('labyrinth')); break;
      case 'bunker': bunker(K, f, r); break;
      case 'hangar': hangar(K, f, r); break;
      case 'station': station(K, f, r); break;
      case 'derelict': if (s.fam === 'neon') wreckShip(K, f, r); else shells(K, f, r); break;
    }
  }
  // caves by their look: ice, crystal and lava caves dress their mouths (the mouth itself is props.js caveMouth)
  for (const c of W.caves) { const n = (c.name || '').toLowerCase(), f = new Frame(c.x, W.heightAt(c.x, c.z) - .1, c.z, c.ang), r = rng(strSeed(c.id + 'dress'));
    // a cave in open ground sits in a raised knoll: crown it with a tor of rock and let boulders spill down its flanks
    // and out over the grass, so the hill reads as a rock outcrop rather than a turf dome
    if (c.knoll) { const rock = STY.styleOf(W.data.family) === 'scrap' ? 'concrete_dark' : 'towerstone', at = (lx, lz) => { const ca = Math.cos(c.ang), sa = Math.sin(c.ang), wx = c.x + lx * ca + lz * sa, wz = c.z - lx * sa + lz * ca; return W.heightAt(wx, wz) - (W.heightAt(c.x, c.z) - .1); };
      for (let i = 0; i < 5; i++) { const lx = (r() - .5) * 1.3, lz = -.6 - r() * .6, s = .3 + r() * .22; blob(K, f, rock, s, lx, at(lx, lz) + s * .05, lz, 1.1, .9 + r() * .6, 1, r); }
      for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 1.2 + r() * 1.3, lx = Math.cos(a) * d * 1.1, lz = -1.0 + Math.sin(a) * d; if (lz > .1 && Math.abs(lx) < .7) continue; const s = .1 + r() * .18; blob(K, f, rock, s, lx, at(lx, lz) + s * .1, lz, 1.2, .8, 1, r); }
      for (let i = 0; i < 7; i++) { const lx = (r() - .5) * 2.6, lz = .4 + r() * 1.4, s = .05 + r() * .08; blob(K, f, rock, s, lx, at(lx, lz), lz, 1.3, .6, 1.1, r); } }
    if (/\b(ice|icy|frozen|glacier)\b/.test(n)) caveIce(K, f, r); else if (/\b(crystal|crystals|crystalline|geode)\b/.test(n)) caveCrystal(K, f, r); else if (/\b(lava|magma|volcanic|volcano|molten)\b/.test(n)) caveLava(K, f, r); }
}
function shells(K, f, r) {
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + r(), d = i ? .9 : 0; STY.concreteShell(K, f.sub(Math.cos(a) * d, 0, Math.sin(a) * d, r() * .3), r);
    if (i) STY.wreck(K, f.sub(Math.cos(a + 1) * 1.2, .02, Math.sin(a + 1) * 1.2, r() * 3), r); }
}
const blob = (K, f, key, s, x, y, z, sx = 1.4, sy = .6, sz = 1.1, r = Math.random) => { const g = new THREE.DodecahedronGeometry(s, 0); g.scale(sx, sy, sz); g.rotateY(r() * 3); g.translate(x, y, z); K.push(key, f.apply(g)); };
const deadTree = (K, f, x, z, r, h = .7) => { cyl(K, f, 'bark', .05, .03, h, x, 0, z, 5);
  for (let i = 0; i < 4; i++) { const g = new THREE.CylinderGeometry(.01, .022, .4, 4); g.translate(0, .2, 0); g.rotateZ(.7 + r() * .4); g.rotateY(i * 1.6 + r()); g.translate(x, h * .65 + i * .06, z); K.push('bark', f.apply(g)); } };

// ---- medieval: a walled graveyard with a mausoleum
function graveyard(K, f, r, roof) {
  const hw = 1.25, hd = 1.05;
  // low wall with a gate in the front (+z) and coping stones
  const seg = (x0, z0, x1, z1, gap) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / .3);
    for (let i = 0; i < n; i++) { const t = (i + .5) / n; if (gap && Math.abs(t - .5) < .12) continue; if (r() < .05) continue; const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, v = x0 === x1;
      box(K, f, 'wallstone', v ? .1 : L / n + .01, .2 + r() * .04, v ? L / n + .01 : .1, x, 0, z); box(K, f, 'limestone', v ? .13 : L / n + .01, .03, v ? L / n + .01 : .13, x, .22, z); } };
  seg(-hw, -hd, hw, -hd); seg(-hw, hd, hw, hd, true); seg(-hw, -hd, -hw, hd); seg(hw, -hd, hw, hd);
  // the lychgate: two posts and a little slate roof over the gap
  for (const sx of [-1, 1]) box(K, f, 'beam', .06, .42, .06, sx * .2, 0, hd);
  gable(K, f.sub(0, 0, hd, Math.PI / 2), roof('roof_slate'), .22, .58, .42, .8, .05);
  // the mausoleum at the back: plinth, steps, cella, portico of four columns, pediment, an urn on the ridge
  const m = f.sub(0, 0, -hd + .55, 0);
  box(K, m, 'stone_block', .9, .1, .78, 0, 0, 0); box(K, m, 'stone_block', .5, .05, .16, 0, 0, .44); box(K, m, 'stone_block', .5, .025, .12, 0, 0, .54);
  box(K, m, 'ashlar', .7, .5, .44, 0, .1, -.08); gable(K, m.sub(0, 0, .04, 0), roof('roof_slate'), .76, .74, .6, .55, .04, 'ashlar');
  for (const cx of [-.27, -.09, .09, .27]) { cyl(K, m, 'limestone', .04, .04, .46, cx, .1, .28, 8); box(K, m, 'limestone', .1, .03, .1, cx, .56, .28); }
  box(K, m, 'limestone', .74, .05, .12, 0, .58, .28);
  box(K, m, '#0c0a0e', .18, .32, .02, 0, .1, .15); box(K, m, 'iron', .2, .02, .025, 0, .42, .16);
  cyl(K, m, 'limestone', .04, .06, .08, 0, .9, .04, 6); cyl(K, m, 'limestone', .06, .04, .08, 0, .98, .04, 6);
  // headstones in rows, an aisle up the middle; slabs, crosses, a few leaning or fallen, moss at the foot
  for (let gz = -hd + 1.15; gz < hd - .25; gz += .3) for (let gx = -hw + .3; gx < hw - .2; gx += .26) { if (Math.abs(gx) < .22 || r() < .2) continue;
    const x = gx + (r() - .5) * .06, z = gz + (r() - .5) * .05, lean = r() < .15 ? (r() - .5) * .8 : 0, hf = f.sub(x, 0, z, (r() - .5) * .2), k = r() < .7 ? 'limestone' : 'towerstone';
    const g = r(); if (g < .25) { box(K, hf, k, .035, .24, .035, 0, 0, 0); box(K, hf, k, .14, .035, .035, 0, .15, 0); }
    else if (g < .9) { const h = .13 + r() * .07, sl = new THREE.BoxGeometry(.12, h, .035); sl.translate(0, h / 2, 0); sl.rotateX(lean); K.push(k, hf.apply(sl)); }
    else box(K, hf, k, .12, .03, .2, 0, 0, 0);
    if (r() < .35) box(K, hf, '#4a5a34', .1, .012, .14, 0, 0, .09); }
  // the path from the gate, two yews and a bare tree
  box(K, f, 'cobble', .26, .012, hd - .2, 0, 0, hd / 2 - .05);
  for (const [x, z] of [[-hw + .3, -hd + .35], [hw - .3, -hd + .4]]) { cyl(K, f, 'bark', .05, .04, .25, x, 0, z, 5);
    for (let i = 0; i < 3; i++) cyl(K, f, '#24402c', .24 - i * .06, .2 - i * .06, .28, x, .18 + i * .22, z, 7); }
  { const x = hw - .3, z = hd - .35; cyl(K, f, 'bark', .05, .03, .7, x, 0, z, 5);
    for (let i = 0; i < 4; i++) { const g = new THREE.CylinderGeometry(.01, .022, .4, 4); g.translate(0, .2, 0); g.rotateZ(.7 + r() * .4); g.rotateY(i * 1.6 + r()); g.translate(x, .45 + i * .06, z); K.push('bark', f.apply(g)); } }
}

// ---- medieval: a roofless abbey church with a tower stump and a broken cloister
function abbey(K, f, r) {
  const L = 2.2, Wd = .9, z0 = -.2;
  // nave walls as stretches of wall between window gaps, broken down unevenly toward the west end
  for (const sx of [-1, 1]) for (let i = 0; i < 9; i++) { const t = i / 8, h = (.25 + .75 * (1 - t) * (.6 + r() * .5)) * .9, z = z0 - L / 2 + t * L;
    if (r() < .1) continue; box(K, f, 'ashlar', .12, h, L / 9 + .01, sx * Wd / 2, 0, z);
    if (h > .5 && i % 2) box(K, f, '#14121a', .13, .22, .06, sx * Wd / 2, h * .45, z);   // a lancet's dark slot
    if (r() < .3) box(K, f, '#3e5a2c', .13, h * .5, .1, sx * (Wd / 2 + .005), h * .2, z); }   // ivy
  // the east gable: the tall end wall, its great window an empty arch
  const e = f.sub(0, 0, z0 - L / 2, 0);
  for (let i = -3; i <= 3; i++) { const h = 1.35 - Math.abs(i) * .15; if (Math.abs(i) <= 1) { box(K, e, 'ashlar', Wd / 7 + .01, .3, .14, i * Wd / 7, 0, 0); box(K, e, 'ashlar', Wd / 7 + .01, .25, .14, i * Wd / 7, 1.0 + (i ? 0 : .05), 0); }
    else box(K, e, 'ashlar', Wd / 7 + .01, h, .14, i * Wd / 7, 0, 0); }
  box(K, e, 'limestone', .2, .04, .16, 0, 1.27, 0);
  // a tower stump at the west end, one corner still high
  const tw = f.sub(-Wd / 2 - .1, 0, z0 + L / 2 + .15, 0);
  for (const [x, z, h] of [[-.25, -.25, .7 + r() * .3], [.25, -.25, 1.4], [.25, .25, .6 + r() * .2], [-.25, .25, .35]]) box(K, tw, 'towerstone', .14, h, .14, x, 0, z);
  for (const [x, z, w, d, h] of [[0, -.25, .4, .1, .5], [.25, 0, .1, .4, .9], [0, .25, .4, .1, .3], [-.25, 0, .1, .4, .45]]) box(K, tw, 'towerstone', w, h, d, x, 0, z);
  // the cloister: a row of arcade columns along the south side, half of them fallen
  for (let i = 0; i < 6; i++) { const z = z0 - L / 2 + .25 + i * .34, x = Wd / 2 + .55;
    if (r() < .65) { cyl(K, f, 'limestone', .04, .04, .38, x, 0, z, 8); if (i % 2 === 0 && r() < .7) box(K, f, 'limestone', .08, .06, .42, x, .38, z + .17); }
    else { const g = new THREE.CylinderGeometry(.04, .04, .3, 8); g.rotateZ(Math.PI / 2); g.rotateY(r() * 3); g.translate(x + (r() - .5) * .2, .04, z); K.push('limestone', f.apply(g)); } }
  // fallen drums, rubble heaps, a slab or two of the floor
  for (let i = 0; i < 9; i++) { const g = new THREE.DodecahedronGeometry(.06 + r() * .09, 0); g.scale(1.4, .6, 1.1); g.translate((r() - .5) * 2.4, 0, (r() - .5) * 2.8); K.push('rubble', f.apply(g)); }
  for (let i = 0; i < 4; i++) box(K, f, 'stone_big', .25, .015, .25, (r() - .5) * Wd * .7, 0, z0 + (r() - .5) * L * .8, r() * .3);
}

// ---- eastern: an imperial tomb (spirit way, stele pavilion, grass mound behind a round wall)
function tomb(K, f, r, winter) {
  // the spirit way: paired guardians (squat beasts, then robed figures) along a paved way from the front
  box(K, f, 'stone_big', .3, .015, 1.4, 0, 0, .5);
  for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) { const g = f.sub(sx * .32, 0, 1.05 - i * .32, sx * Math.PI / 2);
    if (i < 2) { box(K, g, 'limestone', .1, .07, .2, 0, 0, 0); box(K, g, 'limestone', .09, .12, .08, 0, .05, .06); box(K, g, 'limestone', .07, .06, .07, 0, .15, .08); }
    else { box(K, g, 'limestone', .1, .05, .1, 0, 0, 0); cyl(K, g, 'limestone', .05, .035, .22, 0, .05, 0, 6); box(K, g, 'limestone', .05, .05, .05, 0, .27, 0); } }
  // the stele under its pavilion
  const pv = f.sub(0, 0, .2, 0); STY.ePavilion(K, pv, winter);
  box(K, pv, 'greybrick', .12, .05, .2, 0, .02, 0); box(K, pv, '#3a3a3e', .1, .22, .04, 0, .06, 0);
  // the mound inside a round wall, a gate in the wall facing the way, a tree on the crown
  const mz = -.7, mg = new THREE.SphereGeometry(.68, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2); mg.scale(1, .55, 1); mg.translate(0, -.02, mz); K.push(winter ? 'roof_snow' : '#5a7a3a', f.apply(mg));
  for (let i = 0; i < 20; i++) { const a = i / 20 * 6.28; if (Math.abs(a - Math.PI / 2) < .25) continue; box(K, f.sub(Math.cos(a) * .82, 0, mz + Math.sin(a) * .82, -a), 'greybrick', .08, .22, .27, 0, 0, 0);
    box(K, f.sub(Math.cos(a) * .82, 0, mz + Math.sin(a) * .82, -a), winter ? 'roof_snow' : 'roof_etile', .14, .04, .29, 0, .22, 0); }
  for (const sx of [-1, 1]) box(K, f, '#8a2e22', .07, .32, .07, sx * .14, 0, mz + .82);
  STY.eRoof(K, f.sub(0, 0, mz + .82, 0), 'roof_etile', .38, .14, .32, winter, .06);
  cyl(K, f, 'bark', .03, .025, .25, 0, .33, mz, 5); cyl(K, f, '#2e4a2a', .16, .1, .2, 0, .5, mz, 6);
  for (const sx of [-1, 1]) STY.lantern(K, f.sub(sx * .3, 0, .62, 0));
}

// ---- eastern: a burnt temple on its platform
function temple(K, f, r, winter) {
  box(K, f, 'greybrick', 2.0, .16, 1.5, 0, -.04, -.1); box(K, f, 'greybrick', .7, .08, .2, 0, -.04, .74); box(K, f, 'greybrick', .7, .04, .14, 0, -.04, .86);
  // charred column stumps on the grid, a few still full height
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { if (r() < .15) continue; const x = -.76 + i * .38, z = -.66 + j * .36, h = r() < .2 ? .55 : .06 + r() * .22;
    box(K, f, 'greybrick', .1, .04, .1, x, .12, z); cyl(K, f, r() < .5 ? '#3a2420' : '#6e2a20', .035, .04, h, x, .14, z, 8); }
  // the fallen roof: a tiled slope lying on the platform, broken along its ridge
  const fr = f.sub(.2, .16, -.25, .25 + r() * .3); { const g = new THREE.BoxGeometry(1.1, .04, .5); g.rotateX(.25); g.translate(0, .08, 0); K.push(winter ? 'roof_snow' : 'roof_etile_dark', fr.apply(g)); }
  { const g = new THREE.BoxGeometry(.6, .04, .4); g.rotateX(-.35); g.rotateY(.4); g.translate(-.6, .08, .3); K.push(winter ? 'roof_snow' : 'roof_etile', fr.apply(g)); }
  box(K, fr, '#3a2420', 1.2, .05, .05, 0, .02, -.2, .05);
  // toppled lanterns and the pagoda's first storey in a corner
  STY.lantern(K, f.sub(-.5, .12, .62, 0)); { const g = f.sub(.55, .14, .66, 0); const c = new THREE.CylinderGeometry(.03, .03, .2, 6); c.rotateZ(Math.PI / 2); c.translate(0, .03, 0); K.push('limestone', g.apply(c)); box(K, g, 'limestone', .13, .1, .13, .16, 0, .03); }
  const pg = f.sub(-1.35, 0, -.6, 0); box(K, pg, 'greybrick', .5, .08, .5, 0, -.04, 0); box(K, pg, 'plaster_white', .36, .32, .36, 0, .04, 0); STY.eRoof(K, pg, 'roof_etile', .36, .36, .36, winter, .1);
  for (const sx of [-1, 1]) box(K, pg, '#3a2420', .02, .25, .3, sx * .16, .4, 0);
  for (let i = 0; i < 8; i++) { const g = new THREE.DodecahedronGeometry(.05 + r() * .06, 0); g.scale(1.4, .6, 1.1); g.translate((r() - .5) * 2.4, .12, (r() - .5) * 1.8); K.push(r() < .5 ? 'greybrick' : '#3a2420', f.apply(g)); }
}

// ---- wasteland / modern / neon: a bunker and a tunnel portal
function bunker(K, f, r) {
  STY.frustum(K, f, 'concrete', 1.0, .8, .8, .62, -.1, .38, true);
  box(K, f, '#101014', .5, .05, .02, 0, .22, .405);   // the firing slit
  // the blast door at the foot of a ramp beside it
  const d = f.sub(.85, 0, .1, 0); box(K, d, 'concrete_dark', .5, .42, .14, 0, -.1, -.3); box(K, d, '#3a3e40', .28, .28, .02, 0, -.08, -.225); box(K, d, '#c8a020', .3, .03, .02, 0, .22, -.22);
  for (const sx of [-1, 1]) box(K, d, 'concrete', .08, .2, .6, sx * .21, -.1, 0);
  box(K, d, 'concrete_dark', .34, .01, .6, 0, -.08, 0);
  // sandbags in a ring at the front, a mast with a dish, wire fence posts round about
  for (let i = 0; i < 12; i++) { const a = -.6 + i * .1, g = f.sub(Math.sin(a) * .95 - .2, 0, Math.cos(a) * .95, a); for (let k = 0; k < 2; k++) box(K, g, '#8a7a56', .1, .06, .06, (k - .5) * .02, k * .06, 0); }
  cyl(K, f, 'iron', .012, .012, 1.1, -.3, .3, -.2, 4); box(K, f, 'iron', .2, .02, .02, -.3, 1.2, -.2); cyl(K, f, '#cfd2d4', .1, .02, .05, -.3, 1.0, -.12, 8);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; if (r() < .2) continue; const g = f.sub(Math.cos(a) * 1.35, 0, Math.sin(a) * 1.15, 0); box(K, g, 'iron', .02, .3, .02, 0, 0, 0); if (r() < .7) box(K, g, '#5a5a60', .02, .01, .55, 0, .2, 0, -a); }
  STY.wreck(K, f.sub(-.9, .02, .6, 1.1), r);
}
function portal(K, f, r) {
  // a sloping cut into the ground, retaining walls either side, a concrete face with a black arch, rails running in
  STY.frustum(K, f.sub(0, 0, -.4, 0), 'concrete', 1.1, .9, .9, .7, -.1, .5, true);
  box(K, f, '#08080a', .5, .38, .04, 0, -.04, .06); box(K, f, 'concrete_dark', .64, .08, .08, 0, .34, .07); box(K, f, '#c8a020', .5, .03, .02, 0, .3, .11);
  for (const sx of [-1, 1]) { box(K, f, 'concrete', .08, .3, .9, sx * .34, -.08, .5); box(K, f, 'concrete', .08, .12, .5, sx * .34, -.08, 1.15); }
  for (const sx of [-1, 1]) box(K, f, 'iron', .02, .02, 1.5, sx * .1, -.02, .7);
  for (let i = 0; i < 10; i++) box(K, f, 'board', .34, .015, .04, 0, -.035, .1 + i * .15);
  STY.pylon(K, f.sub(.9, 0, .3, .4)); box(K, f, '#3a3e40', .3, .2, .2, -.75, 0, .5, .3);
}

// ---- a barrow: a long grass mound in a kerb of stones, a stone portal at its end, two standing stones
function barrow(K, f, r, winter, gy) {   // gy(lx, lz): the ground's height there, in the frame (each stone sits on it)
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; if (Math.abs(a - Math.PI / 2) < .2) continue; const x = Math.cos(a) * .76, z = -.1 + Math.sin(a) * 1.27, sz = .07 + r() * .03; blob(K, f, 'towerstone', sz, x, gy(x, z) + sz * .3, z, 1, 1.1, 1, r); }
  // the portal: two uprights and a capstone, a dark way in, a forecourt of flat slabs
  const py = gy(0, 1.0) - .05;
  for (const sx of [-1, 1]) box(K, f, 'towerstone', .14, .47, .12, sx * .2, py, .98);
  box(K, f, 'towerstone', .6, .1, .2, 0, py + .47, .98); box(K, f, '#07060a', .26, .45, .1, 0, py, .94);
  for (let i = 0; i < 4; i++) { const x = (i % 2 - .5) * .24, z = 1.35 + Math.floor(i / 2) * .22; box(K, f, 'stone_big', .22, .03, .2, x, gy(x, z) - .02, z, r() * .3); }
  for (const [x, z, h] of [[-.75, 1.2, .7], [.8, 1.0, .55]]) { const s = new THREE.BoxGeometry(.13, h + .08, .09); s.translate(0, (h + .08) / 2 - .08, 0); s.rotateZ((r() - .5) * .2); s.translate(x, gy(x, z), z); K.push('towerstone', f.apply(s)); }
  deadTree(K, f.sub(0, gy(-.5, -1.3) - .03, 0, 0), -.5, -1.3, r, .6);
}

// ---- medieval: a fallen keep (curtain wall with round corner towers, one stretch thrown down, a gatehouse, the
// great tower standing in the ward with its top broken, dark slits)
function keep(K, f, r, roof) {
  const h = 1.25, merl = (g, w, y, z) => { const n = Math.floor(w / .14); for (let i = 0; i < n; i++) if (i % 2 === 0 && r() > .2) box(K, g, 'wallstone', .08, .08, .1, -w / 2 + (i + .5) * w / n, y, z); };
  for (let side = 0; side < 4; side++) { const g = f.sub(0, 0, 0, side * Math.PI / 2), broken = side === 1 + Math.floor(r() * 2) * 2;
    for (let i = 0; i < 8; i++) { const x = -1.05 + (i + .5) * 2.1 / 8, gate = side === 0 && Math.abs(x) < .3; if (gate) continue;
      const hh = broken && i > 2 && i < 6 ? .1 + r() * .2 : .5 + r() * .05; box(K, g, 'wallstone', 2.1 / 8 + .01, hh, .14, x, 0, 1.05); if (hh > .4 && i % 2 === 0) box(K, g, 'wallstone', .08, .08, .14, x, hh, 1.05); }
    if (broken) for (let i = 0; i < 5; i++) blob(K, g, 'rubble', .08 + r() * .07, (r() - .5) * .9, 0, 1.05 + (r() - .3) * .5, 1.4, .6, 1.1, r);
    cyl(K, g, 'towerstone', .2, .22, .72, 1.05, 0, 1.05, 10); for (let i = 0; i < 8; i++) if (i % 2 === 0) box(K, g.sub(1.05, 0, 1.05, i * .785), 'towerstone', .07, .08, .08, 0, .72, .17); }
  // the gatehouse: two squat towers and a dark arch
  for (const sx of [-1, 1]) box(K, f, 'towerstone', .26, .78, .32, sx * .3, 0, 1.05);
  box(K, f, 'towerstone', .4, .18, .3, 0, .5, 1.05); box(K, f, '#0c0a0e', .3, .44, .02, 0, 0, 1.21);
  // the great tower, one corner fallen
  const t = f.sub(-.1, 0, -.2, 0); box(K, t, 'ashlar', .8, h, .8, 0, 0, 0); merl(t.sub(0, 0, 0, 0), .8, h, .38); merl(t.sub(0, 0, 0, Math.PI / 2), .8, h, .38);
  box(K, t, 'ashlar', .4, .35, .4, -.2, h, .2); box(K, t, roof('roof_slate'), .44, .02, .44, -.2, h + .35, .2);
  for (const [x, y] of [[-.15, .5], [.18, .5], [0, .9]]) box(K, t, '#100e14', .06, .14, .02, x, y, .41);
  for (let i = 0; i < 6; i++) blob(K, f, 'rubble', .07 + r() * .07, .35 + r() * .5, 0, -.6 + r() * .9, 1.4, .6, 1.1, r);
  box(K, t, '#3e5a2c', .3, .5, .02, .22, 0, .405);   // ivy up the face
}

// ---- eastern: a fallen hill fort (rammed-earth wall, a gate pavilion, corner watch pavilions, the hall burnt)
function eFort(K, f, r, winter) {
  for (let side = 0; side < 4; side++) { const g = f.sub(0, 0, 0, side * Math.PI / 2);
    for (let i = 0; i < 7; i++) { const x = -1 + (i + .5) * 2 / 7; if (side === 0 && Math.abs(x) < .25) continue; const hh = side === 2 && i > 1 && i < 5 ? .12 + r() * .12 : .42; box(K, g, 'plaster_ochre', 2 / 7 + .01, hh, .16, x, 0, 1); if (hh > .4) box(K, g, winter ? 'roof_snow' : 'roof_etile_dark', 2 / 7 + .02, .04, .22, x, hh, 1); }
    STY.ePavilion(K, g.sub(1, .42, 1, 0), winter); }
  for (const sx of [-1, 1]) box(K, f, 'greybrick', .22, .6, .3, sx * .26, 0, 1); STY.eRoof(K, f.sub(0, .6, 1, 0), 'roof_etile', .72, .36, .3, winter, .08);
  // the hall: a platform, charred posts, half its roof fallen
  box(K, f, 'greybrick', 1.0, .1, .7, 0, 0, -.25); for (let i = 0; i < 4; i++) for (const z of [-.5, 0]) cyl(K, f, r() < .5 ? '#3a2420' : '#6e2a20', .03, .035, r() < .4 ? .5 : .15 + r() * .2, -.36 + i * .24, .1, z, 6);
  { const g = new THREE.BoxGeometry(.8, .04, .45); g.rotateX(.3); g.translate(.05, .25, -.35); K.push(winter ? 'roof_snow' : 'roof_etile_dark', f.apply(g)); }
  for (let i = 0; i < 6; i++) blob(K, f, r() < .5 ? 'greybrick' : '#3a2420', .05 + r() * .05, (r() - .5) * 1.5, .05, (r() - .5) * 1.4, 1.4, .6, 1.1, r);
}

// ---- a manor gone bad: tall main block, one wing roofless to its rafters, boarded and dark windows, a broken
// fence and gate, an overgrown garden with dead trees (modern/wasteland: the same house in white weatherboard)
function manor(K, f, r, roof, fam) {
  const wall = fam === 'medieval' ? 'ashlar' : 'plaster_white', rf = roof(fam === 'medieval' ? 'roof_slate' : 'roof_brown');
  const m = f.sub(0, 0, -.25, 0); box(K, m, wall, 1.1, .8, .6, 0, 0, 0); gable(K, m, rf, 1.1, .6, .8, .8, .05, wall);
  for (const sx of [-.36, .36]) { box(K, m, 'stone_block', .14, 1.35, .12, sx, 0, -.1); }   // chimneys
  for (let i = 0; i < 4; i++) for (const y of [.18, .5]) { const x = -.4 + i * .27; if (y < .3 && Math.abs(x) < .15) continue; box(K, m, r() < .3 ? 'board' : '#100e14', .1, .16, .02, x, y, .305); }
  box(K, m, '#0c0a0e', .16, .3, .02, 0, 0, .305);   // the door, standing open
  // the porch: steps and two columns under a small pediment
  box(K, m, 'stone_block', .4, .05, .2, 0, 0, .4); for (const sx of [-1, 1]) cyl(K, m, wall, .025, .025, .36, sx * .16, .05, .45, 6); gable(K, m.sub(0, 0, .42, 0), rf, .42, .22, .41, .6, .03);
  // the east wing: walls only, rafters bare where the roof fell in
  const w = m.sub(.82, 0, .05, 0); box(K, w, wall, .55, .5, .5, 0, 0, 0);
  for (let i = 0; i < 5; i++) { const g = new THREE.BoxGeometry(.03, .03, .34); g.rotateX(.65); g.translate(-.22 + i * .11, .62, -.12); K.push('beam', w.apply(g)); const h = g.clone(); h.rotateY(Math.PI); h.translate(-.44 + i * .22, 0, 0); if (r() < .6) K.push('beam', w.apply(h)); }
  box(K, w, '#100e14', .1, .14, .02, -.1, .2, .255); box(K, w, '#100e14', .1, .14, .02, .14, .2, .255);
  // the fence with its gate hanging, the garden gone wild, dead trees
  for (let i = 0; i < 18; i++) { const x = -1.4 + i * .165; if (Math.abs(x) < .2 || r() < .15) continue; const g = new THREE.BoxGeometry(.02, .22, .02); g.translate(0, .11, 0); g.rotateZ((r() - .5) * .3); g.translate(x, 0, .95); K.push('iron', f.apply(g)); }
  box(K, f, 'iron', 2.8, .015, .015, 0, .18, .95);
  for (let i = 0; i < 7; i++) blob(K, f, '#3e5030', .1 + r() * .08, (r() - .5) * 2.4, .03, .55 + r() * .3, 1.3, .8, 1.1, r);
  deadTree(K, f, -1.25, .35, r, .8); deadTree(K, f, 1.3, -.7, r, .9);
}
// ---- eastern: an abandoned courtyard house (a gate, two side halls and the main hall round a weedy court)
function eManor(K, f, r, winter) {
  for (const [x, z, w, d, rot] of [[0, -.6, 1.2, .5, 0], [-.65, .05, .9, .4, Math.PI / 2], [.65, .05, .9, .4, -Math.PI / 2]]) { const g = f.sub(x, 0, z, rot);
    box(K, g, 'greybrick', w + .06, .06, d + .06, 0, -.02, 0); box(K, g, 'plaster_white', w, .36, d, 0, .04, 0); STY.eRoof(K, g, r() < .3 ? 'roof_etile_dark' : 'roof_etile', w, d, .4, winter, .1);
    for (let i = 0; i < 3; i++) box(K, g, r() < .4 ? '#3a2420' : '#14121a', .12, .18, .02, -w / 3 + i * w / 3, .1, d / 2 + .005); }
  for (let i = 0; i < 12; i++) { const x = -.85 + i * .155; if (Math.abs(x) < .2) continue; box(K, f, 'greybrick', .16, r() < .15 ? .12 : .32, .1, x, 0, .75); }
  box(K, f, '#5e1e18', .3, .38, .06, 0, 0, .75); STY.eRoof(K, f.sub(0, .38, .75, 0), 'roof_etile', .44, .2, .2, winter, .06);
  for (let i = 0; i < 6; i++) blob(K, f, '#4e6a34', .07 + r() * .05, (r() - .5) * .8, .02, .1 + (r() - .5) * .5, 1.3, .7, 1.1, r);
  deadTree(K, f, .25, .2, r, .6);
}

// ---- a mine: timbered adit in a little rock face, rails out to a spoil heap, a cart, a headframe
function mine(K, f, r, old) {
  const rock = 'towerstone', T = old ? 'beam' : 'iron';
  for (let i = 0; i < 7; i++) blob(K, f, rock, .3 + r() * .25, (i - 3) * .32 + (r() - .5) * .1, .1 + (1 - Math.abs(i - 3) / 3) * .25, -.55 - r() * .25, 1.2, 1.1, 1, r);
  box(K, f, '#07060a', .32, .38, .3, 0, 0, -.3); for (const sx of [-1, 1]) box(K, f, T, .06, .42, .06, sx * .19, 0, -.14); box(K, f, T, .5, .06, .07, 0, .42, -.14);
  for (const sx of [-1, 1]) box(K, f, 'iron', .015, .015, 1.6, sx * .07, 0, .55); for (let i = 0; i < 10; i++) box(K, f, 'board', .22, .012, .04, 0, 0, -.1 + i * .16);
  const c = f.sub(0, 0, .65, 0); box(K, c, old ? 'wood' : 'corr_rust', .2, .14, .28, 0, .04, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(K, c.sub(sx * .1, .04, sz * .09, 0), 'iron', .035, .035, .02, 0, 0, 0, 8);
  blob(K, c, 'rubble', .08, 0, .17, 0, 1.4, .6, 1.4, r);
  for (let i = 0; i < 5; i++) blob(K, f, 'rubble', .2 + r() * .12, .75 + r() * .4, -.02, .6 + r() * .5, 1.4, .55, 1.2, r);
  // the headframe: an A of legs over the shaft, a wheel on top
  const h = f.sub(-.85, 0, .3, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const g = new THREE.BoxGeometry(.04, 1.05, .04); g.translate(0, .52, 0); g.rotateZ(-sx * .14); g.rotateX(sz * .14); g.translate(sx * .2, 0, sz * .2); K.push(T, h.apply(g)); }
  box(K, h, T, .3, .04, .3, 0, .5, 0); { const g = new THREE.TorusGeometry(.14, .02, 4, 12); g.translate(0, 1.08, 0); K.push('iron', h.apply(g)); }
  box(K, h, old ? 'wood' : 'concrete', .36, .06, .36, 0, 0, 0); box(K, h, '#07060a', .26, .02, .26, 0, .05, 0);
}

// ---- a sewer outfall: a culvert arch in a bank with a grate, its dark trickle across the ground
function sewer(K, f, r, old) {
  for (let i = 0; i < 6; i++) blob(K, f, '#5a6a3a', .32 + r() * .15, (i - 2.5) * .35, .05, -.45 - r() * .15, 1.3, .9, 1, r);
  const wall = old ? 'brick_a' : 'concrete'; box(K, f, wall, 1.1, .6, .2, 0, 0, -.25); box(K, f, '#07060a', .44, .32, .04, 0, .02, -.14);
  { const g = new THREE.CylinderGeometry(.22, .22, .06, 12, 1, false, 0, Math.PI); g.rotateZ(Math.PI / 2); g.rotateY(Math.PI / 2); g.translate(0, .34, -.14); K.push('#07060a', f.apply(g)); }
  for (let i = 0; i < 6; i++) box(K, f, 'iron', .018, .5, .02, -.19 + i * .076, .02, -.11);
  box(K, f, 'iron', .44, .02, .02, 0, .3, -.11);
  for (let i = 0; i < 7; i++) box(K, f, '#24302a', .22 + r() * .08, .012, .2, (r() - .5) * .1 + Math.sin(i) * .08, 0, -.05 + i * .17);   // the dark trickle
  for (let i = 0; i < 5; i++) blob(K, f, 'rubble', .05 + r() * .05, (r() - .5) * .9, 0, (r()) * 1.0, 1.4, .6, 1.1, r);
}

// ---- warrens: earth mounds riddled with holes, bones, trampled scrub
function warren(K, f, r, bumps, W, st) {
  const y0 = W.heightAt(st.x, st.z) - .04, at = (lx, lz) => W.heightAt(st.x + lx * Math.cos(st.rot) + lz * Math.sin(st.rot), st.z - lx * Math.sin(st.rot) + lz * Math.cos(st.rot)) - y0;
  for (const [x, z, sz] of bumps || []) for (let k = 0; k < 2; k++) { const b = r() * 6.28, hx = x + Math.cos(b) * sz * .75, hz = z + Math.sin(b) * sz * .75, h = f.sub(hx, at(hx, hz) - .02, hz, -b + Math.PI / 2);
    { const g = new THREE.CircleGeometry(.08, 8); g.scale(1, .75, 1); g.rotateX(-.5); g.translate(0, .05, .02); K.push('#07060a', h.apply(g)); } for (let i = 0; i < 3; i++) blob(K, f, '#6a5236', .04 + r() * .03, hx + Math.cos(b) * (.1 + r() * .1), at(hx, hz) - .03, hz + Math.sin(b) * (.1 + r() * .1), 1.4, .5, 1.2, r); }   // a hole with its spoil
  for (let i = 0; i < 8; i++) { const g = new THREE.CylinderGeometry(.008, .008, .12, 4); g.rotateZ(Math.PI / 2); g.rotateY(r() * 3); g.translate((r() - .5) * 2, .01, (r() - .5) * 2); K.push('#e0dccb', f.apply(g)); }
}

// ---- a way down (dungeon, labyrinth, oubliette, delve): a stairwell in a stone square ringed by broken pillars;
// a labyrinth adds a maze of low ruined walls round it
function stair(K, f, r, maze) {
  box(K, f, 'stone_big', 1.1, .04, 1.1, 0, -.02, 0); box(K, f, '#07060a', .44, .02, .62, 0, .01, 0);
  for (let i = 0; i < 4; i++) box(K, f, 'stone_block', .44, .012, .1, 0, .015, .26 - i * .1);
  for (const sx of [-1, 1]) box(K, f, 'stone_block', .08, .14, .7, sx * .26, 0, 0);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; cyl(K, f, 'limestone', .06, .06, r() < .35 ? .7 : .15 + r() * .25, Math.cos(a) * .85, 0, Math.sin(a) * .85, 8); }
  { const g = f.sub(0, 0, -.45, 0); for (const sx of [-1, 1]) box(K, g, 'stone_block', .1, .62, .1, sx * .26, 0, 0); box(K, g, 'stone_block', .62, .1, .12, 0, .62, 0); }
  if (maze) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (Math.max(Math.abs(i), Math.abs(j)) < 2 || r() < .35) continue; const v = r() < .5;
    box(K, f, 'wallstone', v ? .1 : .5, .18 + r() * .12, v ? .5 : .1, i * .5, 0, j * .5); }
  else for (let i = 0; i < 5; i++) blob(K, f, 'rubble', .06 + r() * .06, (r() - .5) * 2, 0, (r() - .5) * 2, 1.4, .6, 1.1, r);
}

// ---- science fiction: a hangar, a ground station, a crashed ship
function hangar(K, f, r) {
  const g = new THREE.CylinderGeometry(.7, .7, 1.8, 12, 1, true, Math.PI / 2, Math.PI); g.rotateX(Math.PI / 2); g.translate(0, 0, -.2); K.push('corr_grey', f.apply(g));
  for (const z of [-1.1, .7]) { const e = new THREE.CircleGeometry(.7, 12, 0, Math.PI); e.translate(0, 0, z); K.push(z > 0 ? 'concrete_dark' : 'corr_grey', f.apply(e)); }
  box(K, f, '#101014', .9, .55, .02, 0, 0, .7); box(K, f, 'corr_rust', .5, .45, .03, .5, 0, .72, .3);   // the door, one leaf fallen open
  box(K, f, '#c8a020', 1.2, .04, .02, 0, .58, .71); box(K, f, 'concrete', 1.6, .02, 1.4, 0, -.01, 1.3);
  STY.wreck(K, f.sub(-.5, .02, 1.3, .5), r); box(K, f, '#3a3e40', .3, .22, .3, .8, 0, 1.0);
}
function station(K, f, r) {
  for (const [x, z, s] of [[0, 0, .55], [-.85, .3, .35], [.75, -.4, .4]]) { const g = new THREE.SphereGeometry(s, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2); g.translate(x, 0, z); K.push('#cfd2d4', f.apply(g));
    box(K, f, '#0e2a30!c', s * .6, .04, .02, x, s * .5, z + s * .86); }
  box(K, f, 'concrete', .5, .18, .16, -.45, 0, .15, -.3); box(K, f, 'concrete', .5, .18, .16, .4, 0, -.2, .5);
  cyl(K, f, 'iron', .015, .015, 1.3, .2, 0, -.7, 4); box(K, f, '#ff3030!c', .04, .04, .04, .2, 1.3, -.7); cyl(K, f, '#cfd2d4', .16, .02, .06, .2, 1.0, -.6, 8);
  for (let i = 0; i < 4; i++) { const p = f.sub(-.7 + i * .4, 0, -1.0, 0); box(K, p, 'iron', .02, .12, .02, 0, 0, 0); const g = new THREE.BoxGeometry(.34, .01, .2); g.rotateX(-.5); g.translate(0, .14, 0); K.push('#1a3a6a', p.apply(g)); }
  for (let i = 0; i < 4; i++) blob(K, f, 'rubble', .06 + r() * .05, (r() - .5) * 2, 0, .6 + r() * .5, 1.4, .6, 1.1, r);
}
function wreckShip(K, f, r) {
  const h = f.sub(0, -.05, 0, .4); { const g = new THREE.CylinderGeometry(.32, .4, 2.0, 8); g.rotateX(Math.PI / 2); g.rotateZ(.15); g.translate(0, .22, 0); K.push('corr_grey', h.apply(g)); }
  { const g = new THREE.ConeGeometry(.32, .6, 8); g.rotateX(Math.PI / 2); g.translate(0, .25, 1.3); K.push('corr_grey', h.apply(g)); }
  for (const sx of [-1, 1]) { const g = new THREE.BoxGeometry(.9, .03, .5); g.rotateZ(sx * .25); g.translate(sx * .7, .15, -.3); K.push('concrete_dark', h.apply(g)); }
  { const g = new THREE.CircleGeometry(1.3, 10); g.rotateX(-Math.PI / 2); g.scale(1, 1, 1.5); g.translate(0, .07, 0); K.push('#2a2420', f.apply(g)); }   // the burn where it came down
  for (let i = 0; i < 6; i++) box(K, h, '#202024', .5, .02, .03, (r() - .5) * .5, .2 + r() * .3, (r() - .5) * 1.6, r());   // scorched seams
  box(K, h, '#101014', .3, .2, .02, .25, .2, .3, .3); box(K, h, '#ff6a20!c', .08, .04, .08, -.1, .5, -.6);
  for (let i = 0; i < 8; i++) box(K, f, r() < .5 ? '#6a6f76' : 'iron', .1 + r() * .15, .02, .06 + r() * .1, (r() - .5) * 2.6, 0, (r() - .5) * 2.4, r() * 3);
}

// ---- cave dressings
function caveIce(K, f, r) {
  for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI, g = new THREE.ConeGeometry(.03 + r() * .02, .15 + r() * .15, 4); g.rotateX(Math.PI); g.translate(Math.cos(a) * .4, Math.sin(a) * .42 - .05, .06); K.push('#d8eef6', f.apply(g)); }
  for (let i = 0; i < 5; i++) blob(K, f, '#a8d0e6', .12 + r() * .1, (r() - .5) * 1.6, 0, .3 + r() * .5, 1, 1.3, 1, r);
}
function caveCrystal(K, f, r) {
  for (let c = 0; c < 4; c++) { const x = (c - 1.5) * .45 + (r() - .5) * .2, z = .3 + r() * .4;
    for (let i = 0; i < 4; i++) { const g = new THREE.OctahedronGeometry(.05 + r() * .04); g.scale(1, 2.2 + r() * 1.5, 1); g.rotateZ((r() - .5) * .8); g.rotateX((r() - .5) * .8); g.translate(x + (r() - .5) * .12, .08, z + (r() - .5) * .12); K.push(c % 2 ? '#b07cff!c' : '#7ce8ff!c', f.apply(g)); } }
}
function caveLava(K, f, r) {
  for (let i = 0; i < 6; i++) box(K, f, '#ff6a20!c', .07, .012, .22, (r() - .5) * .25 + Math.sin(i * 1.3) * .1, 0, .1 + i * .18, r() * .5);
  for (let i = 0; i < 7; i++) cyl(K, f, '#24222a', .08, .08, .2 + r() * .45, (r() < .5 ? -1 : 1) * (.55 + r() * .35), -.05, .1 + r() * .6, 6);
}
