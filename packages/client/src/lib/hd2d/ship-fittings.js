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
    default: box(.5, .5, .5, oak, 0, .25, 0, g);
  }
  g.rotation.y = TURN[face] ?? (kind === 'cannon' ? 0 : 0);
  if (kind === 'cannon') g.rotation.y = face === 'n' ? 0 : Math.PI;   // the muzzle out of the nearer side
  return g;
}

/** The sea round the hull (a starship: nothing), the hull's sides down to it, and the fittings. `cell(x, y)` is the
 *  world [x, z] of a deck cell's middle; `cells` the deck's cells as [x, z] pairs. Returns what the walk must not cross. */
export function addFittings(scene, deck, { cell, cells, era }) {
  const g = new THREE.Group(); scene.add(g); const blocks = [];
  for (const f of deck.fittings) { const [x, z] = cell(f.x, f.y); const m = fitting(f.kind, era, f.face); m.position.set(x, 0, z); g.add(m); if (f.kind !== 'hatch') blocks.push([f.x, f.y]); }
  if (deck.kind !== 'space') {
    // the hull below the deck, column by column (it narrows to the bow as the deck does), and the water round it
    const hullM = era === 'sea' ? std(0x3e2a1a, { rough: .9 }) : std(0x2a2e34, { metal: .3, rough: .6 }), band = era === 'sea' ? std(0xd8c890) : std(0x8a2820);
    const cols = new Map(); for (const [x, z] of cells) { const c = cols.get(x) || [z, z]; cols.set(x, [Math.min(c[0], z), Math.max(c[1], z)]); }
    for (const [x, [z0, z1]] of cols) { box(1, 1, z1 - z0 + 1 + .3, hullM, x, -.5, (z0 + z1) / 2, g); box(1, .1, z1 - z0 + 1 + .34, band, x, -.12, (z0 + z1) / 2, g); }
    const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: era === 'sea' ? 0x1f5570 : 0x2a4a5a, roughness: .35, metalness: .1 }));
    water.rotation.x = -Math.PI / 2; water.position.y = -.85; water.receiveShadow = true; g.add(water);
    scene.background = new THREE.Color(0x9cc4dc); scene.fog = new THREE.Fog(0x9cc4dc, 30, 90);
    const sun = new THREE.DirectionalLight(0xfff2dc, 1.6); sun.position.set(-8, 14, 10); g.add(sun);
    const t0 = performance.now(); water.onBeforeRender = () => { water.position.y = -.85 + Math.sin((performance.now() - t0) / 900) * .03; };
  }
  return { group: g, blocks };
}
