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

function fitting(kind, era, face, line = '') {
  const g = new THREE.Group(), oak = std(0x6b4a2e), dark = std(0x3a2a1c), iron = std(0x2a2a2e, { metal: .5, rough: .5 }), brass = std(0xb08a3a, { metal: .65, rough: .38 });
  const canvas = std(0xe8dcc0, { rough: 1 }), rope = std(0xb89a6a, { rough: 1 }), steel = std(0x8a9098, { metal: .6, rough: .4 }), paint = std(era === 'space' ? 0xd8d8dc : 0xdcd6c8, { rough: .6 });
  const screen = (c = 0x40c8ff) => std(0x0a1418, { emissive: c, ei: .9, rough: .3 });
  switch (kind) {
    case 'mast': if (line === 'longship') {   // one mast, the square sail set on its yard, striped red and white
        cyl(.13, .16, 4.6, oak, 0, 2.3, 0, g); box(.34, .34, .34, oak, 0, .17, 0, g);
        const braced = new THREE.Group(); braced.rotation.y = .62; g.add(braced);   // the yard braced round to the wind, so the sail shows its face
        const yard = cyl(.06, .06, 3.6, oak, 0, 4.3, 0, braced); yard.rotation.x = Math.PI / 2;
        for (let k = 0; k < 7; k++) box(.04, 2.4, 3.3 / 7 + .002, std(k % 2 ? 0xe8dcc0 : 0xa02820, { rough: 1 }), .12, 3.05, -1.65 + (k + .5) * 3.3 / 7, braced);
        for (const sz of [-1, 1]) { const len = Math.hypot(2.1, 4.2), r = cyl(.012, .012, len, rope, 0, 2.1, sz * 1.05, g, 4); r.rotation.x = sz * Math.atan2(2.1, 4.2); }
        break; } else if (line === 'eastern') {   // a junk's mast and its battened sail, set fore and aft, raked a little aft
        cyl(.12, .16, 5.4, oak, 0, 2.7, 0, g); box(.34, .34, .34, oak, 0, .17, 0, g);
        const sail = new THREE.Group(); sail.position.set(-.7, 3.7, 0); sail.rotation.z = .06; g.add(sail); box(2.2, 2.4, .03, std(0xb85a38, { rough: 1 }), 0, 0, 0, sail);
        for (let k = 0; k < 7; k++) box(2.3, .05, .07, dark, 0, -1.2 + k * .4, 0, sail);
        break; } else if (line === 'dhow') {   // a lateen rig: the mast raked forward, the long yard slung across it with the sail furled along it
        const mast = cyl(.12, .15, 4.2, oak, 0, 2.1, 0, g); mast.rotation.z = -.1; box(.34, .34, .34, oak, 0, .17, 0, g);
        const yard = new THREE.Group(); yard.position.set(.3, 3.6, 0); yard.rotation.z = .55; g.add(yard); cyl(.07, .05, 5.6, oak, 0, 0, 0, yard).rotation.z = Math.PI / 2; cyl(.13, .13, 4.8, canvas, 0, -.12, 0, yard).rotation.z = Math.PI / 2;
        break; } else {   // the lower mast and the topmast over it, the top between them; two yards with their sails furled; shrouds down to the rails
      cyl(.14, .17, 4.2, oak, 0, 2.1, 0, g); cyl(.08, .11, 2.6, oak, 0, 5.3, 0, g); box(.34, .34, .34, oak, 0, .17, 0, g);
      for (const [y, len] of [[2.9, 3.4], [5.4, 2.4]]) { const yard = cyl(.06, .06, len, oak, 0, y, 0, g); yard.rotation.x = Math.PI / 2; const furl = cyl(.12, .12, len - .3, canvas, 0, y - .12, 0, g); furl.rotation.x = Math.PI / 2; }
      cyl(.4, .34, .12, oak, 0, 4.1, 0, g); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; box(.04, .36, .04, oak, Math.cos(a) * .36, 4.3, Math.sin(a) * .36, g); }
      for (const sz of [-1, 1]) for (const sx of [-.35, 0, .35]) { const len = Math.hypot(2.1, 4.0), r = cyl(.012, .012, len, rope, sx, 2.0, sz * 1.05, g, 4); r.rotation.x = sz * Math.atan2(2.1, 4.0); }
      { const stay = cyl(.012, .012, 5.66, rope, 1.5, 3.9, 0, g, 4); stay.rotation.z = Math.atan2(3, 4.8); }   // the stay forward from the masthead
      break; }
    case 'tiller': box(.24, 1.0, .24, oak, -.35, .5, 0, g); { const bar = box(1.1, .08, .1, oak, .2, .92, 0, g); bar.rotation.z = -.12; } box(.08, .12, .12, dark, .72, .86, 0, g); break;   // the rudder head at the stern, the tiller forward from it
    case 'steeringoar': { box(.3, .5, .3, oak, 0, .25, -.05, g); const o = cyl(.06, .08, 2.6, oak, 0, -.3, .55, g, 6); o.rotation.x = .5; box(.18, .9, .05, oak, 0, -1.3, 1.1, g).rotation.x = .5; const h = box(.7, .06, .06, oak, 0, .85, -.05, g); h.rotation.y = 0; break; }   // the steering oar over the side, its blade in the water, the tiller bar across
    case 'oarbench': { box(.62, .36, .4, std([0x6b4a2e, 0x5a3c24, 0x7a5636][Math.floor(Math.random() * 3)]), 0, .18, .12, g); for (const sx of [-.2, .2]) box(.05, .38, .41, iron, sx, .19, .12, g);
      const oar = cyl(.03, .035, 3.0, oak, 0, .35, -.9, g, 5); oar.rotation.x = Math.PI / 2 - .25; box(.14, .03, .5, oak, 0, -.02, -2.3, g).rotation.x = -.25; break; }   // a rower's sea chest, the oar out through the strake to the water
    // ---- below deck (interior.ts): long pieces lie along x with their front to +z (the near side); the rest front to +x
    case 'stove': if (era === 'space') { box(1.8, .9, .6, paint, 0, .45, 0, g); box(1.6, .3, .04, screen(0xffb040), 0, .7, .31, g); box(1.7, .05, .62, steel, 0, .92, 0, g); box(1.8, .7, .4, paint, 0, 1.75, -.1, g); }
      else { const ir = std(era === 'engine' ? 0xd8d4c8 : 0x2a2a2e, { metal: .4, rough: .5 }); box(1.8, .8, .66, ir, 0, .4, 0, g); box(1.84, .06, .7, iron, 0, .82, 0, g);
        for (const sx of [-.45, .45]) { box(.5, .34, .03, iron, sx, .4, .34, g); box(.1, .03, .04, brass, sx, .5, .36, g); } cyl(.08, .08, 1.5, iron, .6, 1.55, -.2, g, 8); for (const sx of [-.5, -.1]) cyl(.18, .16, .22, iron, sx, .96, 0, g, 10); }
      break;   // the ship's range: iron with its oven doors and a flue, pots on it (an enamel range on a steamer, a galley unit aboard a starship)
    case 'pump': if (era === 'sea') { box(.3, .9, .3, oak, 0, .45, 0, g); const h = box(.9, .06, .08, oak, .2, .95, 0, g); h.rotation.z = .25; box(.12, .12, .3, dark, -.2, .5, 0, g); }
      else { cyl(.12, .14, .8, iron, 0, .4, 0, g, 8); box(.5, .12, .3, iron, 0, .2, 0, g); const h = cyl(.03, .03, .7, steel, .25, .85, 0, g, 6); h.rotation.z = 1.2; cyl(.05, .05, .5, iron, 0, .15, -.3, g, 6).rotation.x = Math.PI / 2; }
      break;   // the bilge pump: a wooden pump with its brake handle, or an iron hand pump and its pipe
    case 'powder': for (let k = 0; k < 2; k++) { const kg = cyl(.18, .16, .32, oak, k * .12 - .06, .16 + k * .32, k * .05, g, 10); for (const y of [-.1, .1]) cyl(.19, .19, .03, dark, kg.position.x, kg.position.y + y, kg.position.z, g, 10); } break;   // powder kegs, one on another
    case 'shotrack': box(.8, .12, .4, oak, 0, .3, 0, g); for (const sx of [-.34, .34]) box(.06, .3, .36, dark, sx, .15, 0, g); for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), iron); b.position.set(-.27 + (k % 3) * .27, .44, k < 3 ? -.08 : .08); b.castShadow = true; g.add(b); } break;
    case 'workbench': { const top = era === 'space' ? steel : oak; box(1.0, .08, .55, top, 0, .8, 0, g); for (const [sx, sz] of [[-.44, -.22], [.44, -.22], [-.44, .22], [.44, .22]]) box(.06, .8, .06, era === 'space' ? steel : dark, sx, .4, sz, g);
      box(.16, .14, .14, iron, .36, .9, .18, g); box(.4, .03, .08, steel, -.1, .85, .05, g); box(.06, .2, .5, era === 'space' ? std(0x101418, { emissive: 0x40c8ff, ei: .6 }) : oak, -.5, 1.1, 0, g); break; }   // the carpenter's or the engineer's bench, a vice and tools on it, the tool board behind
    case 'boiler': { const b = cyl(.55, .55, 1.8, std(0x2a2a2e, { metal: .5, rough: .5 }), 0, .62, 0, g, 16); b.rotation.z = Math.PI / 2; for (const sx of [-.8, 0, .8]) { const band = cyl(.57, .57, .05, iron, sx, .62, 0, g, 16); band.rotation.z = Math.PI / 2; }
      box(.36, .3, .06, std(0x200800, { emissive: 0xff5010, ei: 1.2 }), -.5, .4, .55, g); cyl(.1, .1, 1.2, iron, .5, 1.6, 0, g, 8); box(1.9, .12, 1.0, iron, 0, .06, 0, g); break; }   // the boiler on its bed, its fire glowing at the door, the steam pipe up
    case 'engine': { const blk = era === 'space' ? paint : std(0x3a4048, { metal: .5, rough: .5 }); box(1.6, .7, .7, blk, 0, .45, 0, g); for (let k = 0; k < 3; k++) cyl(.14, .14, .4, steel, -.5 + k * .4, .95, 0, g, 10);
      const fw = cyl(.38, .38, .12, iron, .9, .45, 0, g, 16); fw.rotation.z = Math.PI / 2; box(.5, .12, .4, brass, -.2, .2, .36, g); break; }   // the engine block, its cylinders and flywheel
    case 'coal': box(.9, .5, .9, oak, 0, .25, 0, g); for (let k = 0; k < 7; k++) { const c = box(.18, .14, .16, std(0x141416, { rough: 1 }), (k % 3 - 1) * .22, .55 + (k > 3 ? .1 : 0), (k % 2 ? .15 : -.15), g); c.rotation.y = k; } break;
    case 'fueldrum': for (let k = 0; k < 2; k++) { cyl(.22, .22, .7, std([0xa02820, 0x3a5a3a][k], { metal: .3, rough: .5 }), (k - .5) * .46, .35, 0, g, 12); cyl(.23, .23, .03, iron, (k - .5) * .46, .5, 0, g, 12); } break;
    case 'core': { box(1.0, .12, 1.0, steel, 0, .06, 0, g); box(1.0, .12, 1.0, steel, 0, 1.94, 0, g); for (const [sx, sz] of [[-.44, -.44], [.44, -.44], [-.44, .44], [.44, .44]]) box(.08, 1.9, .08, steel, sx, 1, sz, g);
      const c = cyl(.26, .26, 1.7, std(0x80f0ff, { emissive: 0x40c8ff, ei: 1.6, rough: .2 }), 0, 1, 0, g, 16); c.castShadow = false; for (const y of [.5, 1, 1.5]) cyl(.32, .32, .06, steel, 0, y, 0, g, 16); break; }   // the power core: a glowing column in its frame
    case 'lifesupport': box(.5, 1.6, .9, paint, 0, .8, 0, g); for (const y of [.5, 1.1]) { const f = cyl(.2, .2, .04, std(0x303038), .26, y, 0, g, 12); f.rotation.z = Math.PI / 2; } for (let k = 0; k < 3; k++) box(.02, .06, .06, std(0x101418, { emissive: [0x30ff90, 0x30ff90, 0xffb040][k] }), .26, 1.45, -.2 + k * .2, g); cyl(.08, .08, 1.0, steel, 0, 1.9, -.3, g, 8); break;   // the air plant: fans, lights, the duct up
    case 'medchest': { const w = era === 'space' ? std(0xe8e8ec) : std(0x7a5636); box(.6, .5, .5, w, 0, .25, 0, g); const cross = era === 'space' ? std(0x30c070) : std(0xc03020); box(.04, .22, .06, cross, .31, .28, 0, g); box(.04, .06, .22, cross, .31, .28, 0, g); box(.3, .06, .2, std(0xe8dcc0), 0, .53, 0, g); break; }   // the surgeon's chest, a cross on it
    case 'sickbed': { const fr = era === 'sea' ? oak : steel; box(1.7, .08, .62, fr, 0, .42, 0, g); for (const [sx, sz] of [[-.8, -.27], [.8, -.27], [-.8, .27], [.8, .27]]) box(.06, .42, .06, fr, sx, .21, sz, g);
      box(1.6, .1, .56, std(0xe8e4dc, { rough: 1 }), 0, .51, 0, g); box(.34, .08, .44, std(0xf4f0e8, { rough: 1 }), -.6, .6, 0, g); box(.9, .04, .58, std(era === 'space' ? 0x6a9ac0 : 0x8a6a4a, { rough: 1 }), .3, .57, 0, g); break; }   // the surgeon's cot, a blanket on it
    case 'charttable': { box(.9, .08, .7, oak, 0, .8, 0, g); for (const [sx, sz] of [[-.4, -.3], [.4, -.3], [-.4, .3], [.4, .3]]) box(.06, .8, .06, dark, sx, .4, sz, g);
      box(.8, .01, .6, std(era === 'space' ? 0x102030 : 0xe8d8b0, era === 'space' ? { emissive: 0x3070a0, ei: .6 } : { rough: 1 }), 0, .85, 0, g); box(.2, .02, .04, brass, .1, .87, .1, g); box(.03, .02, .3, brass, -.2, .87, -.05, g); break; }   // the chart spread on its table, dividers and a rule on it (a plot table aboard a starship)
    case 'privy': if (era === 'sea') { box(.7, .45, .6, oak, 0, .22, 0, g); const hole = cyl(.16, .16, .02, std(0x0a0806), 0, .46, 0, g, 12); hole.castShadow = false; box(.7, .5, .06, oak, 0, .7, -.27, g); }
      else { box(.38, .4, .5, std(0xe8e8ec, { rough: .3 }), 0, .2, .05, g); cyl(.2, .2, .06, std(0xf4f4f6, { rough: .3 }), 0, .43, .08, g, 14); box(.4, .5, .2, std(0xe8e8ec, { rough: .3 }), 0, .55, -.2, g); }
      break;   // the heads: a seat over the hole in a wooden box, or a porcelain one
    case 'washstand': box(.5, .8, .5, era === 'sea' ? oak : std(0xd8d8dc), 0, .4, 0, g); cyl(.2, .16, .12, era === 'sea' ? std(0xd8c8a8) : steel, 0, .86, 0, g, 12); box(.04, .5, .4, std(0xa8c0d0, { metal: .5, rough: .1 }), -.24, 1.2, 0, g); break;   // a basin on its stand, a glass over it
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
  g.rotation.y = ['stove', 'boiler', 'engine', 'sickbed'].includes(kind) ? 0 : ['bench', 'boat', 'coop', 'pinrail'].includes(kind) ? (face === 's' ? Math.PI : 0) : TURN[face] ?? 0;   // a piece that lies along the deck keeps to it
  if (kind === 'cannon' || kind === 'oarbench') g.rotation.y = face === 'n' ? 0 : Math.PI;
  if (kind === 'steeringoar') g.rotation.y = face === 's' ? 0 : Math.PI;   // the muzzle out of the nearer side
  return g;
}

/** The sea round the hull (a starship: nothing), the hull's sides down to it, and the fittings. `cell(x, y)` is the
 *  world [x, z] of a deck cell's middle; `cells` the deck's cells as [x, z] pairs. Returns what the walk must not cross. */
export function addFittings(scene, deck, { cell, cells, era, lift = () => 0 }) {
  const g = new THREE.Group(); scene.add(g); const blocks = [];
  const talls = [];
  for (const f of deck.fittings) { const [x, z] = cell(f.x, f.y), n = f.long || 1; const m = fitting(f.kind, era, f.face, deck.line); m.position.set(x + (n - 1) / 2, lift(f.x, f.y), z); g.add(m);
    if (f.kind !== 'hatch') for (let i = 0; i < n; i++) blocks.push([f.x + i, f.y]);
    if (['mast', 'funnel', 'perch', 'tarp', 'lantern', 'bell', 'core', 'lifesupport'].includes(f.kind)) talls.push(m); }
  if (deck.kind && deck.kind !== 'space') addHull(g, deck, { cell, era });   // the top deck: the hull round it and the sea
  return { group: g, blocks, talls };
}

// ---------------------------------------------------------------- the hull (the owner 2027-01-02: "the wooden ship looks like a box in
// the water ... add verticality to ships so they look like actual ships"): one lofted shell from the stern to a pointed
// bow, standing a good way out of the water, rising where the quarterdeck and forecastle stand up (the sheer); the raised
// decks themselves with their stairs and rails; the bowsprit, stem and stern; and a rope ladder down to the ship's boat
// where the party goes ashore

const WATER = -1.05;

function planks(base, line, n = 8, size = 64) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), h = size / n;
  x.fillStyle = base; x.fillRect(0, 0, size, size);
  for (let k = 0; k < n; k++) { x.fillStyle = k % 3 ? 'rgba(255,240,210,.08)' : 'rgba(60,30,10,.08)'; x.fillRect(0, k * h, size, h);
    x.fillStyle = line; x.fillRect(0, k * h, size, 1); x.fillRect((k * 37) % size, k * h, 1, h);
    x.fillStyle = 'rgba(90,50,20,.35)'; for (let f = 0; f < 3; f++) x.fillRect((k * 53 + f * 21) % size, k * h + 2 + (f % 2) * 3, 4 + (f * 3) % 5, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** The hull's side, painted by height: the topsides above the deck like the bulwarks, a wale and a band at the deck
 *  line, the dark planking down to the water and the bottom below it. One texture row per world unit in v. */
function hullTexture(era, line) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
  const sea = era === 'sea', H = 256, yAt = (y) => Math.round((1 - (y + 2) / 4) * H);   // v runs from y -2 (bottom) to 2 (top)
  const band = (y0, y1, col) => { x.fillStyle = col; x.fillRect(0, yAt(y1), 64, yAt(y0) - yAt(y1)); };
  if (sea) { band(-2, 2, '#4a3220'); band(-.02, 2, line === 'longship' ? '#6a4a2c' : '#a8794a'); band(-.32, -.18, '#e0cc90'); band(-.18, -.02, '#2a1c12'); band(-2, WATER + .04, '#6a3a2a');
    x.fillStyle = 'rgba(0,0,0,.28)'; for (let y = -2; y < 2; y += .14) x.fillRect(0, yAt(y), 64, 1); for (let k = 0; k < 14; k++) x.fillRect((k * 23) % 64, Math.floor(k * 18.3), 1, 9); }
  else { band(-2, 2, '#46505c'); band(-.02, 2, '#c8ccd0'); band(-.3, -.02, '#1e2226'); band(-2, WATER + .06, '#8a2820'); x.fillStyle = 'rgba(0,0,0,.2)'; for (let y = -2; y < 2; y += .5) x.fillRect(0, yAt(y), 64, 1); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.magFilter = THREE.NearestFilter; t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** A shell lofted through cross-sections: each station { x, z (centre), b (half breadth), far, near (rim heights) }. */
function loftHull(stations, mat) {
  const ring = (S) => { const b = S.b, t = Math.min(.12, b * .5), out = [];
    const f = .06 * Math.min(1, b); out.push([-b, S.far], [-b - f, -.3], [-b - f * .5, -1.15], [-b * .7, -1.5], [0, -1.72], [b * .7, -1.5], [b + f * .5, -1.15], [b + f, -.3], [b, S.near]);
    out.push([b - t, S.near], [b - t, -.22], [-b + t, -.22], [-b + t, S.far]);
    return out.map(([u, y]) => [S.x, y, S.z + u]); };
  const rings = stations.map(ring), pos = [], uv = [];
  const V = (p) => { pos.push(...p); uv.push(p[0] * .5 + p[2] * .5, (p[1] + 2) / 4); };
  for (let i = 0; i + 1 < rings.length; i++) { const A = rings[i], B = rings[i + 1];
    for (let k = 0; k < A.length; k++) { const k2 = (k + 1) % A.length; V(A[k]); V(B[k]); V(B[k2]); V(A[k]); V(B[k2]); V(A[k2]); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true;
  // the stern closed off by a flat transom
  const S0 = rings[0], shape = new THREE.Shape(S0.map((p) => new THREE.Vector2(p[2] - stations[0].z, p[1])));
  const cap = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat); cap.rotation.y = -Math.PI / 2; cap.position.set(stations[0].x, 0, stations[0].z); cap.castShadow = true;
  const g = new THREE.Group(); g.add(m, cap); return g;
}

function addHull(g, deck, { cell, era }) {
  const sea = era === 'sea', line = deck.line || (sea ? 'sail' : 'steam');
  const W = deck.width, rowsOf = new Map();
  for (let y = 0; y < deck.height; y++) for (let x = 0; x < W; x++) if (deck.ground[y * W + x] !== '#') { const r = rowsOf.get(x) || [y, y]; rowsOf.set(x, [Math.min(r[0], y), Math.max(r[1], y)]); }
  const xs = [...rowsOf.keys()].sort((a, b) => a - b), sternX = xs[0], bowCol = xs[xs.length - 1];
  const [first, last] = rowsOf.get(sternX);   // the stern's rows: the full beam (the gangway cell sticks out only amidships)
  const extent = (x) => { const r = rowsOf.get(x) || [first, last]; return [Math.max(first, r[0]), Math.min(last, r[1])]; };
  const cz = (cell(sternX, first)[1] + cell(sternX, last)[1]) / 2, west = (x) => cell(x, first)[0] - .5, half = (x) => { const [a, b] = extent(x); return (b - a + 1) / 2 + .2; };
  const raise = (x) => (deck.raised || []).find((r) => x >= r.x0 && x <= r.x1)?.rise ?? null;
  const rim = (x) => { const r = raise(x); return r == null ? [0, 0] : [r + .95, r + .5]; };
  // the stations: the stern a little overhung, each column boundary, then the bow drawn out to its stem
  const stations = [];
  const sternRim = rim(sternX), high = line === 'eastern' ? .5 : line === 'longship' ? 1.1 : 0;
  stations.push({ x: west(sternX) - (sea ? .3 : .45), z: cz, b: half(sternX) * (sea ? .9 : .62), far: sternRim[0] + high, near: sternRim[1] + high });
  for (const x of xs) { const prev = rowsOf.has(x - 1) ? x - 1 : x, r0 = rim(prev), r1 = rim(x); const b = (half(prev) + half(x)) / 2;
    stations.push({ x: west(x), z: cz, b, far: Math.max(r0[0], r1[0]), near: Math.max(r0[1], r1[1]) }); }
  { const r = rim(bowCol); stations.push({ x: west(bowCol) + 1, z: cz, b: half(bowCol) * .8, far: r[0], near: r[1] }); }
  const reach = { sail: 1.7, dhow: 2.4, eastern: .5, longship: 1.5 }[line] ?? (sea ? 1.6 : 1.1), tipX = west(bowCol) + 1 + reach;
  const tipUp = line === 'longship' ? 1.2 : line === 'eastern' ? .3 : sea ? .4 : .15, rb = rim(bowCol);
  if (line === 'eastern') stations.push({ x: tipX, z: cz, b: half(bowCol) * .55, far: rb[0] + tipUp, near: rb[1] + tipUp });   // a junk's bow is squared off
  else { stations.push({ x: west(bowCol) + 1 + reach * .6, z: cz, b: half(bowCol) * .42, far: rb[0] + tipUp * .5, near: rb[1] + tipUp * .5 }); stations.push({ x: tipX, z: cz, b: .05, far: rb[0] + tipUp, near: rb[1] + tipUp }); }
  const tex = hullTexture(era, line), mat = new THREE.MeshStandardMaterial({ map: tex, roughness: sea ? .9 : .6, metalness: sea ? 0 : .25, side: THREE.DoubleSide });
  g.add(loftHull(stations, mat));
  const oak = std(0x6b4a2e), dark = std(0x3a2a1c), rope = std(0xb89a6a, { rough: 1 }), steel = std(0x8a9098, { metal: .6, rough: .4 });
  // the raised decks: boarded over, a rail along the break with the stair left open, the stair itself
  const deckTex = sea ? planks('#d6a468', '#7a5030', 8) : planks('#8a9096', '#5e6368', 2); deckTex.repeat.set(1, 1);
  const topFor = (depth) => { const t = deckTex.clone(); t.repeat.set(1, depth / 1.6); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: .85 }); };
  const top = topFor(1), side = sea ? std(0x9a6a3e, { rough: .9 }) : std(0xb8bcc2, { metal: .3, rough: .5 }), rail = sea ? oak : steel;
  for (const r of deck.raised || []) {
    for (let x = r.x0; x <= r.x1; x++) { if (!rowsOf.has(x)) continue; const [a, b] = extent(x), z0 = cell(x, a)[1] - .5, z1 = cell(x, b)[1] + .5, wx = west(x) + .5;
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.001, r.rise, z1 - z0 + .02), [side, side, topFor(z1 - z0), side, side, side]); p.position.set(wx, r.rise / 2, (z0 + z1) / 2); p.castShadow = p.receiveShadow = true; g.add(p); }
    const aft = r.x0 <= sternX, edgeCol = aft ? r.x1 : r.x0, bx = aft ? west(edgeCol) + 1 : west(edgeCol), stairRows = new Set(r.stairs.map((s) => s.y)), [a, b] = extent(edgeCol);
    // the rail along the break: posts and a cap, broken where the stair comes up
    for (let y = a; y <= b; y++) { const z = cell(edgeCol, y)[1]; if (stairRows.has(y)) continue; box(.06, .72, .06, rail, bx, r.rise + .36, z - .42, g); box(.06, .06, 1.0, rail, bx, r.rise + .72, z, g); box(.04, .04, 1.0, rail, bx, r.rise + .36, z, g); }
    for (const yEdge of [Math.min(...stairRows), Math.max(...stairRows)]) { const z = cell(edgeCol, yEdge)[1] + (yEdge === Math.min(...stairRows) ? -.5 : .5); box(.08, .8, .08, rail, bx, r.rise + .4, z, g); }
    // the stair: steps climbing from the waist to the raised deck, open at the waist end
    const steps = Math.max(3, Math.round(r.rise / .2));
    for (const s of r.stairs) { const [sx, sz] = cell(s.x, s.y);
      for (let k = 0; k < steps; k++) { const h = r.rise * (k + 1) / (steps + 1), d = 1 / (steps + 1), fx = aft ? sx + .5 - d * (k + 1.5) : sx - .5 + d * (k + 1.5);
        box(d + .002, h, .98, top, fx, h / 2, sz, g); } }
    // the stair's handrails down each side
    const zs = [...stairRows].map((y) => cell(edgeCol, y)[1]), zA = Math.min(...zs) - .46, zB = Math.max(...zs) + .46, sxW = west(r.stairs[0].x);
    for (const z of [zA, zB]) { const len = Math.hypot(1, r.rise), hand = box(len, .05, .05, rail, sxW + .5, r.rise / 2 + .62, z, g); hand.rotation.z = aft ? -Math.atan2(r.rise, 1) : Math.atan2(r.rise, 1); box(.05, .62, .05, rail, aft ? sxW + .98 : sxW + .02, .31, z, g); }
  }
  // a longship's shields hung along both rails, overlapping, painted in the ship's colours
  if (line === 'longship') { const paint = [0xa02820, 0xe8dcc0, 0x2a4a7a, 0xc8a040].map((c) => std(c, { rough: .9 })), boss = std(0x8a8a90, { metal: .6, rough: .4 });
    for (const x of xs) { if (x === sternX || x >= bowCol - 1) continue; const [a, b] = extent(x); for (const [z, out] of [[cell(x, a)[1] - .5 - .24, -1], [cell(x, b)[1] + .5 + .24, 1]]) for (const dx of [-.25, .25]) {
      const sh = cyl(.26, .26, .04, paint[(x * 2 + (dx > 0 ? 1 : 0) + (out > 0 ? 1 : 0)) % 4], west(x) + .5 + dx, .62, z, g, 14); sh.rotation.x = Math.PI / 2; const bs = cyl(.07, .07, .06, boss, west(x) + .5 + dx, .62, z + out * .03, g, 8); bs.rotation.x = Math.PI / 2; } } }
  // the bow: a stem post, and on a sailing ship the bowsprit reaching forward and up with its jib-boom
  const tipTop = rb[0] + tipUp;
  if (sea) {
    if (line === 'longship') { for (const [x, dir] of [[tipX, 1], [stations[0].x, -1]]) { const post = cyl(.08, .14, 1.6, oak, x, tipTop - .4, cz, g, 6); post.rotation.z = -dir * .25; const curl = new THREE.Mesh(new THREE.TorusGeometry(.22, .06, 6, 12, Math.PI * 1.3), oak); curl.position.set(x + dir * .25, tipTop + .45, cz); curl.rotation.y = dir > 0 ? 0 : Math.PI; g.add(curl); } }
    else if (line !== 'eastern') { const sprit = cyl(.07, .1, 3.4, oak, tipX + 1.2, tipTop + .45, cz, g, 8); sprit.rotation.z = Math.PI / 2 - .32; const jib = cyl(.04, .05, 1.8, oak, tipX + 2.9, tipTop + 1.05, cz, g, 6); jib.rotation.z = Math.PI / 2 - .32;
      for (const sz of [-.5, .5]) { const stay = cyl(.012, .012, 3.2, rope, tipX + .9, tipTop + .2, cz + sz * .6, g, 4); stay.rotation.z = Math.PI / 2 - .1; stay.rotation.x = sz * .3; } }
    else { box(.2, 1.1, half(bowCol) * 1.2, std(0x8a2820), tipX, rb[0] + .2, cz, g); }   // a junk's painted bow board
    // the stern: the transom with its windows, lanterns over it and a gallery on the near quarter
    if (line !== 'longship') { const sx = stations[0].x, sb = stations[0].b, top0 = stations[0].far, glass = std(0xffd890, { emissive: 0xffb050, ei: .9, rough: .3 });
      for (const k of [-1, 0, 1]) box(.05, .26, .3, glass, sx - .02, top0 - .75, cz + k * sb * .5, g);
      box(.08, .08, sb * 2 + .1, oak, sx - .03, top0, cz, g); box(.08, .06, sb * 2, oak, sx - .03, top0 - .45, cz, g);
      const gz = cz + stations[1].b + .05, gx = west(sternX) + .6; box(1.1, .6, .24, side, gx, top0 - .85, gz, g); for (const k of [-.25, .25]) box(.28, .26, .03, glass, gx + k, top0 - .82, gz + .13, g); box(1.2, .06, .3, oak, gx, top0 - .52, gz, g); box(1.2, .06, .3, oak, gx, top0 - 1.15, gz, g); }
  } else { box(.1, 1.4, .1, steel, tipX - .05, tipTop - .4, cz, g); }   // a steel ship: a straight stem, a jackstaff on it
  // the way ashore: a rope ladder over the side at the gangway, the ship's boat waiting in the water below it
  const door = deck.door, dx = cell(door.x, door.y)[0], dz = cell(door.x, door.y - 1)[1] + .5;
  for (const sz of [-.2, .2]) cyl(.015, .015, 1.0 - WATER, rope, dx + sz, (WATER + 1.0) / 2 - .05, dz + .04, g, 4);
  for (let y = WATER + .2; y < .9; y += .22) box(.44, .04, .05, oak, dx, y, dz + .04, g);
  { const boat = new THREE.Group(), hm = sea ? std(0x7a5a3a) : std(0xdcd6c8, { rough: .6 }), bowl = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), hm);
    bowl.material.side = THREE.DoubleSide; bowl.scale.set(1.9, .55, .7); bowl.castShadow = bowl.receiveShadow = true; boat.add(bowl);
    box(1.6, .04, .1, dark, 0, .02, 0, boat); for (const sx of [-.4, .3]) box(.08, .04, .64, oak, sx, -.02, 0, boat);
    for (const sz of [-1, 1]) { const oar = cyl(.025, .025, 1.5, oak, 0, .06, sz * .18, boat, 4); oar.rotation.z = Math.PI / 2; box(.3, .02, .1, oak, .78, .06, sz * .18, boat); }   // the oars shipped along the thwarts
    boat.position.set(dx, WATER + .12, dz + .85); g.add(boat);
    const t0 = performance.now(); bowl.onBeforeRender = () => { boat.position.y = WATER + .12 + Math.sin((performance.now() - t0) / 900) * .03; }; }
  // the sea round it all
  const water = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: sea ? 0x1f5570 : 0x2a4a5a, roughness: .35, metalness: .1 }));
  water.rotation.x = -Math.PI / 2; water.position.y = WATER; water.receiveShadow = true; g.add(water);
  g.parent.background = new THREE.Color(0x9cc4dc); g.parent.fog = new THREE.Fog(0x9cc4dc, 30, 90);
  const sun = new THREE.DirectionalLight(0xfff2dc, 1.6); sun.position.set(-8, 14, 10); g.add(sun);
  const t0 = performance.now(); water.onBeforeRender = () => { water.position.y = WATER + Math.sin((performance.now() - t0) / 900) * .03; };
}

/** How high the deck stands at world (x, z): a raised deck's height, partway up its stair, or down the rope ladder to the
 *  boat past the gangway. `cell(x, y)` as for addFittings; `Di` the plan's depth. */
export function deckRise(deck, { cell, Di }) {
  const W = deck.width, zOf = (y) => cell(0, y)[1], xOf = (x) => cell(x, 0)[0] - .5, gangZ = zOf(deck.door.y - 1) + .5;
  const cols = new Map(), stairs = new Map();
  for (const r of deck.raised || []) { for (let x = r.x0; x <= r.x1; x++) cols.set(x, r.rise); const aft = r.x0 <= 1; for (const s of r.stairs) stairs.set(`${s.x},${s.y}`, { rise: r.rise, aft }); }
  const x0 = cell(0, 0)[0] - .5;   // world x of deck column 0's west edge
  return (wx, wz) => {
    if (wz > gangZ) return -Math.min(-WATER - .08, (wz - gangZ) * 1.15);
    const dx = Math.floor(wx - x0), dy = Math.round(wz - zOf(0)), s = stairs.get(`${dx},${dy}`);
    if (s) { const f = wx - xOf(dx); return s.rise * Math.max(0, Math.min(1, s.aft ? 1 - f : f)); }
    return cols.get(dx) ?? 0; };
}

/** The walls of the raised decks' breaks, for the walk: everywhere along the break but up the stair, and the stair's sides. */
export function deckBreaks(deck, { cell }) {
  const segs = [], W = deck.width, rowsAt = (x) => { const out = []; for (let y = 0; y < deck.height; y++) if (deck.ground[y * W + x] !== '#') out.push(y); return out; };
  for (const r of deck.raised || []) { const aft = r.x0 <= 1, edge = aft ? r.x1 : r.x0, bx = cell(edge, 0)[0] + (aft ? .5 : -.5), up = new Set(r.stairs.map((s) => s.y));
    for (const y of rowsAt(edge)) if (!up.has(y)) { const z = cell(0, y)[1]; segs.push([bx, z - .5, bx, z + .5]); }
    const ys = [...up], sx = r.stairs[0].x, xa = cell(sx, 0)[0] - .5, xb = xa + 1;
    for (const z of [cell(0, Math.min(...ys))[1] - .5, cell(0, Math.max(...ys))[1] + .5]) segs.push(aft ? [xa, z, xb - .45, z] : [xa + .45, z, xb, z]); }
  return segs;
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
    case 'debris': { const m = era === 'space' || era === 'engine' ? std(0x6a7078, { metal: .4, rough: .6 }) : std(0x5a4028, { rough: 1 }); for (let k = 0; k < 5; k++) { const p = box(.08 + rnd() * .4, .04, .08 + rnd() * .12, m, rnd() * .5 - .25, .03 + k * .02, rnd() * .5 - .25, g); p.rotation.y = rnd() * 3; p.rotation.z = rnd() * .3; } break; }   // broken planks or twisted scrap
    case 'beam': { const m = era === 'sea' ? std(0x4a3420, { rough: .9 }) : std(0x5a6068, { metal: .4, rough: .5 }); const b = box(1.6, .16, .18, m, 0, .12, 0, g); b.rotation.z = .12; break; }   // a fallen spar or girder
    case 'crate': { const m = era === 'space' ? std(0x8a9098, { metal: .3, rough: .6 }) : std(0x8a6a44); box(.36, .3, .36, m, 0, .15, 0, g); break; }
    default: break;
  }
  g.rotation.y = rnd() * Math.PI * 2;
  return g;
}

/** Draws a deck's belongings (shared ships/belongings.ts: the fit-out's, or what a member styled a room with).
 *  `cell(x, y)` is the world [x, z] of a deck cell's middle. Returns the cells the walk must go round, in deck cells. */
export function addClutter(scene, deck, { cell, era, lift = () => 0 }) {
  const g = new THREE.Group(); scene.add(g); const blocks = [], rnd = seeded(String(deck.buildingId || 'ship'));
  for (const b of deck.belongings || []) { const m = b.kind === 'chest' ? chest(era, rnd) : oddment(b.kind, era, rnd); if (b.kind !== 'chest') m.rotation.y = (b.turn || 0) * Math.PI / 2 + rnd() * .6;
    const [wx, wz] = cell(b.x, b.y); m.position.x += wx; m.position.z += wz; m.position.y += lift(b.x, b.y); g.add(m); if (b.solid) blocks.push([b.x, b.y]); }
  return { group: g, blocks };
}
