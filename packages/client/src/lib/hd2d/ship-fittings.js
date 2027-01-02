// @ts-nocheck
// The fittings of a ship's top deck (shared features/ships/topdeck.ts): masts with furled sails and a crow's nest, the
// wheel, guns on their carriages, the capstan, the hatch down, a ship's boat; a steamer's funnel and engine telegraph;
// a starship's helm, stations and captain's chair. Drawn from plain shapes at the party's scale (one cell a unit), and
// the sea (or the dark) round the hull.
import * as THREE from 'three';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .8, metalness: o.metal ?? 0, ...(o.emissive ? { emissive: o.emissive, emissiveIntensity: o.ei ?? 1 } : {}) });
function box(w, h, d, m, x, y, z, g) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; }
function cyl(r0, r1, h, m, x, y, z, g, n = 10) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, n), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; g.add(c); return c; }

/** Turn for a fitting's face: its front toward +x (the bow), -z (the far side) or +z (the near side). */
const TURN = { e: 0, n: Math.PI / 2, s: -Math.PI / 2 };

function fitting(kind, era, face) {
  const g = new THREE.Group(), oak = std(0x6b4a2e), dark = std(0x3a2a1c), iron = std(0x2a2a2e, { metal: .5, rough: .5 }), brass = std(0xb08a3a, { metal: .65, rough: .38 });
  const canvas = std(0xe8dcc0, { rough: 1 }), rope = std(0xb89a6a, { rough: 1 }), steel = std(0x8a9098, { metal: .6, rough: .4 }), paint = std(era === 'space' ? 0xd8d8dc : 0xdcd6c8, { rough: .6 });
  const screen = (c = 0x40c8ff) => std(0x0a1418, { emissive: c, ei: .9, rough: .3 });
  switch (kind) {
    case 'mast': {   // the mast, a yard with its sail furled along it, and the crow's nest at the top; shrouds down to the rails
      cyl(.13, .16, 4.4, oak, 0, 2.2, 0, g); box(.34, .34, .34, oak, 0, .17, 0, g);
      const yard = cyl(.06, .06, 3.2, oak, 0, 2.7, 0, g); yard.rotation.x = Math.PI / 2; const furl = cyl(.13, .13, 2.9, canvas, 0, 2.6, 0, g); furl.rotation.x = Math.PI / 2;
      cyl(.34, .3, .12, oak, 0, 3.7, 0, g); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; box(.04, .36, .04, oak, Math.cos(a) * .32, 3.9, Math.sin(a) * .32, g); }
      for (const sz of [-1, 1]) for (const sx of [-.35, 0, .35]) { const len = Math.hypot(2.1, 3.6), r = cyl(.012, .012, len, rope, sx, 1.95, sz * 1.05, g, 4); r.rotation.x = sz * Math.atan2(2.1, 3.6); }
      break; }
    case 'perch': cyl(.06, .08, 2.2, era === 'sea' ? oak : steel, 0, 1.1, 0, g); box(.6, .06, .6, era === 'sea' ? oak : steel, 0, 2.2, 0, g); for (let k = 0; k < 4; k++) box(.04, .3, .04, steel, k < 2 ? -.28 : .28, 2.35, k % 2 ? -.28 : .28, g); break;
    case 'wheel': {   // the ship's wheel on its pedestal, spokes with handles, facing the bow
      box(.24, .9, .3, oak, -.18, .45, 0, g); const w = new THREE.Group(); w.position.set(.02, 1.0, 0); w.rotation.y = Math.PI / 2; g.add(w);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.36, .035, 6, 20), oak); ring.castShadow = true; w.add(ring); cyl(.07, .07, .12, brass, 0, 0, 0, w).rotation.x = Math.PI / 2;
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, s = cyl(.02, .02, .92, oak, 0, 0, 0, w, 5); s.rotation.z = a; }
      break; }
    case 'cannon': {   // a gun on its wooden truck carriage, run out to the port, tackle to the ring bolts
      box(.5, .22, .62, oak, 0, .2, .02, g); for (const sx of [-.2, .2]) for (const sz of [-.24, .24]) { const wh = cyl(.1, .1, .06, dark, sx, .1, sz, g, 8); wh.rotation.x = Math.PI / 2; wh.rotation.z = Math.PI / 2; }
      const b = cyl(.08, .12, .95, iron, 0, .4, -.18, g, 10); b.rotation.x = Math.PI / 2; cyl(.13, .13, .12, iron, 0, .4, .3, g).rotation.x = Math.PI / 2;
      break; }
    case 'capstan': cyl(.26, .32, .8, oak, 0, .4, 0, g, 10); cyl(.34, .34, .1, dark, 0, .82, 0, g, 10); for (let k = 0; k < 4; k++) { const bar = box(1.3, .05, .05, oak, 0, .88, 0, g); bar.rotation.y = k * Math.PI / 4; } break;
    case 'hatch': {   // the hatch down: a raised coaming round a grating, the ladder's head showing through
      const m = era === 'sea' ? oak : steel; for (const [w, d, x, z] of [[.96, .1, 0, -.43], [.96, .1, 0, .43], [.1, .96, -.43, 0], [.1, .96, .43, 0]]) box(w, .18, d, m, x, .09, z, g);
      box(.8, .02, .8, std(0x0a0806, { rough: 1 }), 0, .02, 0, g); for (let k = 0; k < 4; k++) box(.66, .04, .05, m, 0, .05 - k * .0, -.27 + k * .18, g);
      break; }
    case 'boat': {   // a ship's boat upturned on chocks: a half hull, pointed at both ends, keel up
      const hm = era === 'sea' ? std(0x7a5a3a) : paint, geo = new THREE.SphereGeometry(.5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hull = new THREE.Mesh(geo, hm);
      hull.scale.set(1.75, .55, .62); hull.position.y = .2; hull.castShadow = hull.receiveShadow = true; g.add(hull);
      box(1.6, .05, .05, dark, 0, .48, 0, g); for (const sx of [-.5, .5]) box(.12, .2, .68, dark, sx, .1, 0, g);
      break; }
    case 'funnel': cyl(.42, .46, 3.2, std(0x1e1e22, { rough: .7 }), 0, 1.6, 0, g, 14); cyl(.47, .47, .35, std(0xa02820, { rough: .6 }), 0, 2.7, 0, g, 14); cyl(.5, .5, .08, iron, 0, .06, 0, g, 14); break;
    case 'telegraph': cyl(.06, .09, .9, brass, 0, .45, 0, g, 8); { const d = cyl(.2, .2, .1, brass, 0, 1.0, 0, g, 14); d.rotation.z = Math.PI / 2; const f = cyl(.17, .17, .02, std(0xf0ead8), .06, 1.0, 0, g, 14); f.rotation.z = Math.PI / 2; } break;
    case 'deckgun': cyl(.3, .36, .3, steel, 0, .15, 0, g, 12); box(.5, .4, .4, steel, 0, .5, 0, g); { const b = cyl(.06, .08, 1.2, std(0x3a3e44, { metal: .5, rough: .45 }), .6, .55, 0, g, 8); b.rotation.z = Math.PI / 2; } box(.06, .4, .5, steel, -.1, .85, 0, g); break;
    case 'helm_console': box(.5, .8, .9, paint, 0, .4, 0, g); { const s = box(.04, .4, .8, screen(), .22, .9, 0, g); s.rotation.z = -.5; } box(.3, .04, .5, screen(0x30ff90), .1, .81, 0, g); break;
    case 'station': box(.5, .85, .7, paint, 0, .42, 0, g); { const s = box(.04, .34, .6, screen([0x40c8ff, 0xffb040, 0xff5050][Math.abs(face === 'n' ? 1 : 2) % 3]), .22, .95, 0, g); s.rotation.z = -.4; } { const c = cyl(.18, .18, .08, std(0x303038), -.45, .45, 0, g, 10); cyl(.04, .04, .4, steel, -.45, .22, 0, g, 6); c.scale.set(1, 1, 1); } break;
    case 'captain_chair': cyl(.08, .12, .4, steel, 0, .2, 0, g, 8); box(.55, .12, .55, std(0x2a3040), 0, .46, 0, g); box(.1, .7, .55, std(0x2a3040), -.24, .85, 0, g); for (const sz of [-.3, .3]) { box(.4, .06, .08, steel, 0, .66, sz, g); box(.12, .02, .07, screen(), .14, .7, sz, g); } break;
    case 'binnacle': cyl(.12, .16, .8, oak, 0, .4, 0, g, 8); { const hood = new THREE.Mesh(new THREE.SphereGeometry(.17, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), brass); hood.position.y = .82; hood.castShadow = true; g.add(hood); } break;   // the compass in its brass hood
    case 'bell': for (const sz of [-.18, .18]) box(.06, 1.1, .06, oak, 0, .55, sz, g); box(.08, .08, .5, oak, 0, 1.1, 0, g); { const b = cyl(.06, .14, .22, brass, 0, .92, 0, g, 12); b.castShadow = true; } break;
    case 'scuttlebutt': cyl(.26, .22, .7, oak, 0, .35, 0, g, 12); for (const y of [.12, .58]) cyl(.27, .27, .04, iron, 0, y, 0, g, 12); cyl(.2, .2, .03, dark, 0, .71, 0, g, 12); box(.04, .12, .04, iron, .16, .78, 0, g); break;   // the drinking cask, a dipper hung on it
    case 'bench': box(1.7, .06, .36, era === 'space' ? std(0x3a4050) : oak, 0, .42, 0, g); for (const sx of [-.7, .7]) box(.08, .4, .3, era === 'space' ? steel : dark, sx, .2, 0, g); break;
    case 'coop': box(.8, .5, .5, oak, 0, .3, 0, g); for (let k = 0; k < 5; k++) box(.03, .4, .02, dark, -.32 + k * .16, .3, .26, g); box(.9, .05, .56, dark, 0, .58, 0, g); { const hen = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), std(0xd8c8a8)); hen.position.set(.1, .18, .05); g.add(hen); } break;
    case 'lantern': box(.08, 1.5, .08, oak, 0, .75, 0, g); box(.3, .04, .04, oak, .12, 1.5, 0, g); { const l = box(.14, .2, .14, std(0xffd890, { emissive: 0xffb050, ei: 1.2 }), .24, 1.36, 0, g); l.castShadow = false; } break;
    case 'pinrail': box(.9, .08, .14, oak, 0, .75, 0, g); for (const sx of [-.4, .4]) box(.08, .75, .08, oak, sx, .37, 0, g); for (let k = 0; k < 6; k++) { box(.03, .22, .03, oak, -.35 + k * .14, .8, 0, g); const c = new THREE.Mesh(new THREE.TorusGeometry(.06, .02, 4, 10), rope); c.position.set(-.35 + k * .14, .62, .06); g.add(c); } break;   // a rail of belaying pins, lines coiled on them
    case 'lifebuoy': { const r = new THREE.Mesh(new THREE.TorusGeometry(.2, .06, 8, 16), std(0xe8e4dc)); r.position.set(0, .7, -.12); g.add(r); for (let k = 0; k < 4; k++) { const band = box(.08, .14, .14, std(0xc03020), Math.cos(k * Math.PI / 2) * .2, .7 + Math.sin(k * Math.PI / 2) * .2, -.12, g); band.rotation.z = k * Math.PI / 2; } break; }
    case 'deckchair': { const cloth = std([0x2a5a8a, 0xc03020, 0x3a7a4a][Math.floor(Math.random() * 3)], { rough: 1 }); box(.5, .04, .5, oak, 0, .3, 0, g); for (const sx of [-.22, .22]) box(.04, .3, .5, oak, sx, .15, 0, g); const back = box(.03, .6, .46, cloth, -.3, .55, 0, g); back.rotation.z = -.45; box(.3, .02, .44, cloth, .02, .33, 0, g); break; }   // the canvas seat and its back, the chair facing the way it is set
    case 'brazier': cyl(.24, .2, .55, std(0x5a3a28, { metal: .4, rough: .7 }), 0, .28, 0, g, 10); { const f = cyl(.18, .05, .3, std(0xff8030, { emissive: 0xff6010, ei: 1.5 }), 0, .66, 0, g, 8); f.castShadow = false; } break;   // an oil drum with a fire in it
    case 'tarp': for (const [sx, sz] of [[-.45, -.4], [.45, -.4], [-.45, .4], [.45, .4]]) box(.05, 1.9, .05, iron, sx, .95, sz, g); { const t = box(1.1, .03, 1.0, std(0x6a6a4a, { rough: 1 }), 0, 1.9, 0, g); t.rotation.z = .08; } break;
    case 'coffee': box(.5, .9, .4, paint, 0, .45, 0, g); box(.3, .3, .06, std(0x1a1a1e), 0, 1.05, -.12, g); box(.12, .06, .12, std(0xf0ead8), .1, .93, .06, g); box(.06, .04, .06, std(0x101418, { emissive: 0x30ff90 }), -.15, .95, .21, g); break;
    default: box(.5, .5, .5, oak, 0, .25, 0, g);
  }
  g.rotation.y = ['bench', 'boat', 'coop', 'pinrail'].includes(kind) ? (face === 's' ? Math.PI : 0) : TURN[face] ?? 0;   // a piece that lies along the deck keeps to it
  if (kind === 'cannon') g.rotation.y = face === 'n' ? 0 : Math.PI;   // the muzzle out of the nearer side
  return g;
}

/** The sea round the hull (a starship: nothing), the hull's sides down to it, and the fittings. `cell(x, y)` is the
 *  world [x, z] of a deck cell's middle; `cells` the deck's cells as [x, z] pairs. Returns what the walk must not cross. */
export function addFittings(scene, deck, { cell, cells, era }) {
  const g = new THREE.Group(); scene.add(g); const blocks = [];
  const talls = [];
  for (const f of deck.fittings) { const [x, z] = cell(f.x, f.y), n = f.long || 1; const m = fitting(f.kind, era, f.face); m.position.set(x + (n - 1) / 2, 0, z); g.add(m);
    if (f.kind !== 'hatch') for (let i = 0; i < n; i++) blocks.push([f.x + i, f.y]);
    if (['mast', 'funnel', 'perch', 'tarp', 'lantern', 'bell'].includes(f.kind)) talls.push(m); }
  if (deck.kind !== 'space') {
    // the hull below the deck, column by column (it narrows to the bow as the deck does), and the water round it
    const hullM = era === 'sea' ? std(0x3e2a1a, { rough: .9 }) : std(0x2a2e34, { metal: .3, rough: .6 }), band = era === 'sea' ? std(0xd8c890) : std(0x8a2820);
    const cols = new Map(); for (const [x, z] of cells) { const c = cols.get(x) || [z, z]; cols.set(x, [Math.min(c[0], z), Math.max(c[1], z)]); }
    for (const [x, [z0, z1]] of cols) { box(1, .85, z1 - z0 + 1 + .3, hullM, x, -.56, (z0 + z1) / 2, g); box(1, .1, z1 - z0 + 1 + .34, band, x, -.2, (z0 + z1) / 2, g);   /* its top kept under the deck's planks, or the two flicker through each other */ }
    const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: era === 'sea' ? 0x1f5570 : 0x2a4a5a, roughness: .35, metalness: .1 }));
    water.rotation.x = -Math.PI / 2; water.position.y = -.85; water.receiveShadow = true; g.add(water);
    scene.background = new THREE.Color(0x9cc4dc); scene.fog = new THREE.Fog(0x9cc4dc, 30, 90);
    const sun = new THREE.DirectionalLight(0xfff2dc, 1.6); sun.position.set(-8, 14, 10); g.add(sun);
    const t0 = performance.now(); water.onBeforeRender = () => { water.position.y = -.85 + Math.sin((performance.now() - t0) / 900) * .03; };
  }
  return { group: g, blocks, talls };
}

/** A tall fitting the party stands behind (a mast, the funnel) fades, so the party is never lost behind it. */
export function fadeTalls(talls, x, z) {
  for (const m of talls) { const behind = z < m.position.z && z > m.position.z - 5 && Math.abs(x - m.position.x) < 1.3, o = behind ? .28 : 1;
    if (m.userData.o === o) continue; m.userData.o = o; m.traverse((c) => { if (c.material) { c.material.transparent = o < 1; c.material.opacity = o; c.material.depthWrite = o === 1; } }); }
}

// ---------------------------------------------------------------- the clutter of people living aboard (the owner 2027-01-02:
// "the ship looks so empty with only beds"): a chest at the foot of each bed, and by the walls the odds and ends of a
// crew's life, each setting its own, placed by the ship's own seed so no two ships are strewn alike

const seeded = (text) => { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };

function chest(era, rnd) {
  const g = new THREE.Group(), tone = [0x6b4a2e, 0x5a3c24, 0x7a5636][Math.floor(rnd() * 3)];
  if (era === 'sea') { const wood = std(tone), band = std(0x2a2a2e, { metal: .5, rough: .5 }); box(.62, .34, .38, wood, 0, .17, 0, g); const lid = box(.64, .1, .4, wood, 0, .39, 0, g); lid.scale.set(1, 1, 1); for (const sx of [-.2, .2]) box(.05, .45, .41, band, sx, .22, 0, g); box(.08, .08, .02, std(0xb08a3a, { metal: .6 }), 0, .3, .2, g); }
  else if (era === 'engine') { const m = std([0x4a5230, 0x3a4a5a, 0x5a4a3a][Math.floor(rnd() * 3)], { rough: .6 }); box(.66, .32, .36, m, 0, .16, 0, g); box(.66, .04, .37, std(0x2a2a2a), 0, .33, 0, g); for (const sx of [-.24, .24]) box(.06, .06, .02, std(0x9a9aa0, { metal: .6 }), sx, .26, .19, g); }
  else { const m = std(0x5a6068, { metal: .4, rough: .5 }); box(.64, .34, .38, m, 0, .17, 0, g); box(.5, .03, .02, std(0x101418, { emissive: [0x40c8ff, 0x30ff90, 0xffb040][Math.floor(rnd() * 3)], ei: .8 }), 0, .26, .2, g); }
  return g;
}

function oddment(kind, era, rnd) {
  const g = new THREE.Group(), rope = std(0xb89a6a, { rough: 1 }), wood = std(0x6b4a2e), sack = std(0xc8b48a, { rough: 1 }), iron = std(0x3a3a3e, { metal: .5, rough: .5 });
  switch (kind) {
    case 'rope': for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.22 - k * .05, .04, 6, 16), rope); t.rotation.x = -Math.PI / 2; t.position.y = .04 + k * .07; t.castShadow = true; g.add(t); } break;
    case 'sack': for (let k = 0; k < 1 + Math.floor(rnd() * 2); k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), sack); s.scale.set(1, 1.3, .9); s.position.set(k * .22 - .1, .24, k * .08); s.castShadow = true; g.add(s); } break;
    case 'bucket': cyl(.13, .1, .26, era === 'sea' ? wood : iron, 0, .13, 0, g, 10); break;
    case 'bottles': for (let k = 0; k < 3; k++) { cyl(.04, .05, .2, std([0x2a5a2a, 0x5a3a1a, 0x3a3a5a][k], { rough: .2 }), k * .1 - .1, .1, (k % 2) * .06, g, 6); } break;
    case 'boots': for (const sx of [-.07, .07]) { box(.1, .24, .1, std(0x3a2a1c), sx, .12, 0, g); box(.1, .08, .2, std(0x3a2a1c), sx, .04, .06, g); } break;
    case 'cask': cyl(.18, .16, .4, wood, 0, .2, 0, g, 10); for (const y of [.08, .32]) cyl(.19, .19, .03, iron, 0, y, 0, g, 10); break;
    case 'dice': { cyl(.26, .24, .5, wood, 0, .25, 0, g, 10); for (let k = 0; k < 2; k++) box(.05, .05, .05, std(0xf0ead8), k * .08, .53, .03 * k, g); box(.14, .01, .2, std(0xe8dcc0), -.1, .51, -.06, g); break; }
    case 'toolbox': box(.44, .18, .2, std(0xa02820, { rough: .5 }), 0, .09, 0, g); box(.2, .04, .03, iron, 0, .22, 0, g); break;
    case 'plant': cyl(.14, .1, .24, std(0xd8d8dc, { rough: .5 }), 0, .12, 0, g, 10); for (let k = 0; k < 5; k++) { const l = box(.04, .34, .1, std(0x3a8a3a), 0, .4, 0, g); l.rotation.set(rnd() - .5, k * 1.3, rnd() * .8 - .4); } break;
    case 'cable': for (let k = 0; k < 2; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.18 + k * .05, .025, 5, 14), std([0x20242a, 0xa04020][k])); t.rotation.x = -Math.PI / 2; t.position.y = .03 + k * .04; g.add(t); } break;
    case 'tablet': box(.3, .02, .22, std(0x101418, { emissive: 0x3070a0, ei: .6 }), 0, .01, 0, g); break;
    case 'crate': { const m = era === 'space' ? std(0x8a9098, { metal: .3, rough: .6 }) : std(0x8a6a44); box(.36, .3, .36, m, 0, .15, 0, g); break; }
    default: break;
  }
  g.rotation.y = rnd() * Math.PI * 2;
  return g;
}

/** Draws a deck's belongings (shared ships/belongings.ts: the fit-out's, or what a member styled a room with).
 *  `cell(x, y)` is the world [x, z] of a deck cell's middle. Returns the cells the walk must go round, in deck cells. */
export function addClutter(scene, deck, { cell, era }) {
  const g = new THREE.Group(); scene.add(g); const blocks = [], rnd = seeded(String(deck.buildingId || 'ship'));
  for (const b of deck.belongings || []) { const m = b.kind === 'chest' ? chest(era, rnd) : oddment(b.kind, era, rnd); if (b.kind !== 'chest') m.rotation.y = (b.turn || 0) * Math.PI / 2 + rnd() * .6;
    const [wx, wz] = cell(b.x, b.y); m.position.x += wx; m.position.z += wz; g.add(m); if (b.solid) blocks.push([b.x, b.y]); }
  return { group: g, blocks };
}
