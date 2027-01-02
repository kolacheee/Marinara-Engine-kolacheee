// Gathering nodes on the map (gameplay plan foundation, shared gather.ts places them): a small model per kind
// (per setting: see variant(); medieval: a herb tuft with flowers, an ore rock with glinting crystals, a log pile, a salvage heap), a slow sparkle over
// each node that can be taken, and a ring under the one the party stands by (the interaction outline). A node
// taken and not grown back shows bare (stub, rubble) with no sparkle.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD_LEGENDARY_FINDS } from '@marinara-engine/shared';
import { nodeFind, nodeLook } from './node-looks.js';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .8, metalness: 0, flatShading: true, ...(o.emissive ? { emissive: new THREE.Color(o.emissive), emissiveIntensity: o.ei ?? 1 } : {}) });
const box = (g, m, w, h, d, x, y, z, ry = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.rotation.y = ry; b.castShadow = true; g.add(b); return b; };

const FAM = {
  herb: { leaf: 0x4f8a3a, leaf2: 0x6aa848, bloom: 0xe8d8ff, spark: 0xb8ffb0 },
  ore: { rock: 0x7a746c, rock2: 0x5e5852, gem: 0x7ad8ff, spark: 0xbfefff },
  timber: { log: 0x7a5232, end: 0xd8b080, spark: 0xffe0a0 },
  salvage: { crate: 0x8a6a3a, sheet: 0x8a9098, rust: 0x9a5a2a, spark: 0xffd080 },
  fish: { spark: 0xa0e8ff },
  crop: { stalk: 0xc8a040, ear: 0xe8c860, leaf: 0x5a9a40, soil: 0x5a4430, spark: 0xffe890 },
  game: { spark: 0xffc8a0 },
  waystone: { spark: 0x9ad0ff },
  caravan: { spark: 0xffd27a },
  band: { spark: 0xffd27a },
  army: { spark: 0xff8a5a },
};

// An army's camp before a town (shared war.ts): rows of tents round its banner and fires; vehicles between them where
// there are engines.
function army(g, fam, flag) {
  const motor = ['modern', 'jazz_age', 'neon', 'scrap'].includes(fam), C = M(motor ? 0x6a704a : 0xb8a888, { rough: .95 }), F = M(flag ?? 0x9a2a22), P = M(0x4a3420), E = M(0xffa040, { emissive: 0xff6a10, ei: 1.6 });
  for (let i = 0; i < 17; i++) { const a = i * 2.4, d = .2 + i * .017, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (motor && i % 4 === 0) { box(g, M(0x4a5038), .14, .05, .08, x, .03, z, a); box(g, M(0x3a4030), .06, .04, .06, x, .08, z, a); continue; }
    const t = new THREE.Mesh(new THREE.ConeGeometry(.075, .11, fam === 'eastern' ? 8 : 4), C); t.position.set(x, .055, z); t.rotation.y = a; t.castShadow = true; g.add(t); }
  for (const [x, z, h] of [[0, 0, .5], [-.16, .1, .34], [.15, -.12, .34]]) { cyl(g, P, .008, .01, h, x, 0, z, 5); box(g, F, .12, .08, .008, x + .065, h - .1, z); }
  for (const [x, z] of [[.14, .1], [-.13, -.13]]) { box(g, P, .06, .015, .02, x, 0, z, .6); cyl(g, E, .004, .022, .05, x, .01, z, 6); }
}

// Traders on the road (shared roads.ts): two covered wagons and their beasts, or two trucks where there are engines.
function caravan(g, fam) {
  const motor = ['modern', 'jazz_age', 'neon', 'scrap'].includes(fam), W = M(motor ? 0x4a4e52 : 0x6a4a2c), T = M(0x241c16);
  [[0, 0], [.34, .05]].forEach(([x, z], i) => {
    const c = M(motor ? [0x7a3a2c, 0x3a5a6a][i] : fam === 'eastern' ? [0x8a3a30, 0x4a6a5a][i] : [0xd8c8a4, 0xb8a888][i], { rough: .9 });
    box(g, W, .2, .035, .11, x, .045, z);
    if (motor) { box(g, c, .13, .1, .11, x + .035, .08, z); box(g, W, .055, .075, .1, x - .075, .08, z); }
    else { const top = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .18, 9, 1, false, 0, Math.PI), c); top.rotation.z = Math.PI / 2; top.scale.x = 1.5; top.position.set(x, .08, z); top.castShadow = true; g.add(top);
      const B = M([0x5a4030, 0x8a6a4a][i]); box(g, B, .09, .05, .04, x - .17, .05, z); box(g, B, .035, .045, .03, x - .23, .085, z); for (const [a, b] of [[-.2, -.013], [-.2, .013], [-.14, -.013], [-.14, .013]]) box(g, B, .012, .05, .012, x + a, 0, z + b); }
    for (const [a, b] of [[-.065, -.06], [-.065, .06], [.065, -.06], [.065, .06]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(motor ? .026 : .036, motor ? .026 : .036, .012, 10), T); w.rotation.x = Math.PI / 2; w.position.set(x + a, motor ? .026 : .036, z + b); g.add(w); }
  });
}

// A band of survivors on the road (shared survivors.ts): a few walkers in drab coats with packs and a rifle or two, one
// pushing a loaded shopping cart; raiders carry red rags.
function band(g, fam, raiders) {
  const coats = [0x4a4a3a, 0x5a4a3a, 0x3a4450, 0x6a5a44, 0x44503a], skin = M(0xc8a07a), P = M(0x6a5a40), G = M(0x2a2a2a), R = M(0x9a2a22);
  [[-.12, -.04], [-.03, .06], [.06, -.05], [.14, .04], [-.2, .07]].forEach(([x, z], i) => {
    const c = M(coats[i]); box(g, M(0x2e2e30), .022, .06, .03, x - .012, 0, z); box(g, M(0x2e2e30), .022, .06, .03, x + .012, 0, z);
    box(g, c, .055, .075, .04, x, .06, z); box(g, skin, .034, .034, .034, x, .135, z); box(g, i % 2 ? P : M(0x3a4a3a), .045, .05, .03, x, .075, z - .035);
    if (i === 1 || i === 3) box(g, G, .008, .09, .008, x + .03, .09, z + .02).rotation.z = .4;
    if (raiders && i % 2 === 0) box(g, R, .058, .014, .044, x, .12, z);
  });
  const cx = .26, cz = -.02, I = M(0x9aa0a4, { metal: .6, rough: .4 });   // the cart
  box(g, I, .09, .05, .06, cx, .04, cz); box(g, M(0x7a6a50), .08, .03, .05, cx, .09, cz); box(g, I, .008, .05, .06, cx - .05, .07, cz);
  for (const [a, b] of [[-.035, -.025], [-.035, .025], [.035, -.025], [.035, .025]]) box(g, G, .012, .012, .012, cx + a, 0, cz + b);
}

// A waystone (shared waystones.ts): a standing stone with a rune strip, an eastern array platform, a ring gate in
// space, a transit pod in the wastes. Lit (on the party's network): the runes / ring glow.
function waystone(g, fam, lit) {
  const glowC = fam === 'eastern' ? [0xffd890, 0xc08020] : fam === 'scrap' ? [0xffb050, 0xa05010] : [0x9ad8ff, 0x2a80d0];
  const Rn = lit ? glow(glowC[0], glowC[1], 1.6) : M(0x4a5058, { rough: .6 });
  if (fam === 'space') {
    const F = M(0x8a96a4, { rough: .45 }), D = M(0x3a404a);
    cyl(g, D, .2, .22, .03, 0, 0, 0, 10);
    box(g, F, .04, .3, .06, -.15, .03, 0); box(g, F, .04, .3, .06, .15, .03, 0);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.15, .025, 6, 18), F); ring.position.set(0, .24, 0); ring.castShadow = true; g.add(ring);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(.12, .008, 4, 18), Rn); inner.position.set(0, .24, 0); g.add(inner);
    if (lit) { const f = new THREE.Mesh(new THREE.CircleGeometry(.115, 18), new THREE.MeshBasicMaterial({ color: 0x9ad8ff, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false })); f.position.set(0, .24, 0); g.add(f); }
    return;
  }
  if (fam === 'eastern') {
    const S = M(0x8a8478), S2 = M(0x6a6458);
    cyl(g, S2, .24, .26, .04, 0, 0, 0, 8); cyl(g, S, .2, .22, .03, 0, .04, 0, 8);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; box(g, S2, .03, .12, .03, Math.cos(a) * .21, .04, Math.sin(a) * .21, a); box(g, Rn, .035, .015, .035, Math.cos(a) * .21, .16, Math.sin(a) * .21, a); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.12, .012, 4, 8), Rn); ring.rotation.x = Math.PI / 2; ring.position.y = .075; g.add(ring);
    box(g, Rn, .05, .008, .05, 0, .07, 0, .4);
    return;
  }
  if (fam === 'scrap') {
    const P = M(0xb8b0a0, { rough: .5 }), R = M(0x7a5a3a), D = M(0x3a3a40);
    box(g, R, .5, .03, .05, 0, 0, -.05); box(g, R, .5, .03, .05, 0, 0, .05);
    const c = new THREE.Mesh(new THREE.CapsuleGeometry(.08, .2, 3, 9), P); c.rotation.z = Math.PI / 2; c.position.set(0, .12, 0); c.castShadow = true; g.add(c);
    box(g, D, .1, .06, .162, .02, .1, 0); cyl(g, D, .01, .01, .18, .2, .02, .09, 5); box(g, Rn, .04, .04, .04, .2, .2, .09);
    return;
  }
  // a standing stone: tapered, on a ring of small stones, a rune strip down its face
  const S = M(0x8a8a84), S2 = M(0x6e6e68);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.06, .1, .52, 4), S); st.rotation.y = Math.PI / 4; st.scale.set(1, 1, .7); st.position.y = .26; st.castShadow = true; g.add(st);
  box(g, Rn, .02, .3, .012, 0, .1, .052);
  for (const [y, w] of [[.43, .05], [.36, .035], [.06, .045]]) box(g, Rn, w, .012, .012, 0, y, .045);
  if (lit) { const c = new THREE.Mesh(new THREE.RingGeometry(.15, .19, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: glowC[0], transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending })); c.position.y = .04; g.add(c); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; box(g, S2, .06, .03 + (i % 3) * .01, .05, Math.cos(a) * .22, 0, Math.sin(a) * .22, a); }
}


const cyl = (g, m, rt, rb, h, x, y, z, seg = 7) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); c.position.set(x, y + h / 2, z); c.castShadow = true; g.add(c); return c; };
const glow = (c, e, ei = .8) => M(c, { emissive: e, ei, rough: .4 });

// Each setting's own node looks (the medieval ones below are the fallback): eastern bamboo and lingzhi, scrap
// rebar rubble, glowing fungus and a car-wreck heap, modern paint-marked logs and copper rock, neon data crates and
// glow-weed, space asteroid chunks, polymer tube bundles and hull panels. Returns false when the family has none.
function variant(g, kind, fam, taken, r) {
  if (kind === 'fish') {
    // a fishing spot: rippling rings on the water, a fish leaping, a rod propped in a forked stick by the edge
    const ringC = fam === 'scrap' ? 0xb8e060 : fam === 'neon' ? 0x60f0ff : 0xe8f4ff;
    const Rg = new THREE.MeshBasicMaterial({ color: ringC, transparent: true, opacity: .55, depthWrite: false });
    for (const [rr, x, z] of [[.1, .1, 0], [.16, .1, 0], [.06, .2, .1]]) { const m = new THREE.Mesh(new THREE.RingGeometry(rr, rr + .008, 20).rotateX(-Math.PI / 2), Rg); m.position.set(x, .02, z); g.add(m); }
    const Wd = M(fam === 'eastern' ? 0x8aa848 : fam === 'neon' || fam === 'space' ? 0x40464e : 0x6a4a2a);
    const st = box(g, Wd, .015, .08, .015, -.12, 0, 0); st.rotation.z = .1;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(.006, .01, .42, 5), Wd); rod.rotation.z = -1.05; rod.position.set(.05, .17, 0); rod.castShadow = true; g.add(rod);
    if (!taken) {
      const F = M(fam === 'scrap' ? 0x8a9a50 : fam === 'eastern' ? 0xe08030 : fam === 'neon' || fam === 'space' ? 0x8060e0 : 0x8aa0b0, { rough: .3 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(.035, 7, 5), F); body.scale.set(2, 1, .7); body.position.set(.12, .12, 0); body.rotation.z = .5; body.castShadow = true; g.add(body);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(.03, .05, 4), F); tail.rotation.z = Math.PI / 2 + .5; tail.position.set(.055, .085, 0); g.add(tail);
      box(g, M(0xe04030, { emissive: 0x601010, ei: .5 }), .02, .02, .02, .25, .015, 0);
    }
    return true;
  }
  if (kind === 'herb' && fam !== 'medieval' && fam !== 'modern') {
    // mushrooms / fungus / pods: caps on stalks, a few spent stalks when taken
    const C = { eastern: [0x8a3020, 0x000000], scrap: [0x9ac040, 0x3a6010], neon: [0x40e0d0, 0x108080], space: [0xa060e0, 0x502080] }[fam];
    const St = M(fam === 'eastern' ? 0xd8c8a0 : fam === 'space' ? 0x6a5a80 : 0xb8b890), Cap = C[1] ? glow(C[0], C[1], .9) : M(C[0], { rough: .5 });
    const n = taken ? 2 : 5;
    for (let i = 0; i < n; i++) { const a = i * 2.3 + r() * .4, d = i ? .06 + (i % 2) * .05 : 0, h = taken ? .03 : .07 + r() * .07, x = Math.cos(a) * d, z = Math.sin(a) * d;
      cyl(g, St, .014, .018, h, x, 0, z, 5);
      if (!taken) { const cap = new THREE.Mesh(fam === 'space' ? new THREE.SphereGeometry(.04 + r() * .02, 6, 4) : new THREE.CylinderGeometry(.015, .05 + r() * .02, .035, 7), Cap); cap.position.set(x, h + .015, z); if (fam === 'eastern') cap.scale.set(1.2, .7, 1); cap.castShadow = true; g.add(cap); } }
    // a low leafy (or mossy) bed under them
    box(g, M(fam === 'scrap' ? 0x5a5a38 : fam === 'space' ? 0x3a3048 : fam === 'neon' ? 0x2a3a34 : 0x4a7038), .2, .02, .16, 0, 0, 0, r());
    return true;
  }
  if (kind === 'ore') {
    if (fam === 'scrap') { // broken concrete with rebar and a coil of copper wire
      const Cn = M(0x8a8478), Rb = M(0x6a3a20);
      box(g, Cn, .26, .09, .18, 0, 0, 0, .3); box(g, Cn, .14, .07, .12, .12, .02, .1, -.5).rotation.z = .3;
      for (let i = 0; i < 3; i++) { const b = box(g, Rb, .012, .2, .012, -.06 + i * .05, .06, -.02 + i * .02); b.rotation.z = .3 - i * .25; b.rotation.x = .2; }
      if (!taken) { const w = new THREE.Mesh(new THREE.TorusGeometry(.06, .018, 5, 10), glow(0xd88a40, 0x803a10, .7)); w.rotation.x = Math.PI / 2; w.position.set(-.1, .1, .07); g.add(w); }
      return true;
    }
    if (fam === 'space') { // dark asteroid chunk with glowing veins
      const R = M(0x3a3640), rock = new THREE.Mesh(new THREE.IcosahedronGeometry(.17, 0), R); rock.scale.set(1.3, .75, 1); rock.position.y = .09; rock.rotation.set(r(), r(), r()); rock.castShadow = true; g.add(rock);
      const r2 = new THREE.Mesh(new THREE.IcosahedronGeometry(.08, 0), R); r2.position.set(.17, .04, -.05); g.add(r2);
      if (!taken) { const V = glow(0x60fff0, 0x20c0b0, 1.2); for (let i = 0; i < 4; i++) { const v = box(g, V, .02, .015, .16, -.05 + i * .035, .13 + (i % 2) * .03, 0, i * .7); v.rotation.z = .4; } }
      return true;
    }
    return false;
  }
  if (kind === 'timber') {
    if (fam === 'eastern') { // tied bundle of cut bamboo, a few cut culms standing
      const Bm = M(0x8aa848), Nd = M(0x6a8838), Tie = M(0xb08848), Ct = M(0xe8e0b0);
      for (let i = 0; i < 3; i++) { const x = .12 + (i % 2) * .05, z = -.08 + i * .06; cyl(g, Bm, .022, .024, .07 + i * .03, x, 0, z, 6); }
      if (!taken) { for (let i = 0; i < 7; i++) { const y = .03 + (i % 3) * .035, z = -.07 + (i % 4) * .045; const c = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .36, 6), i % 3 ? Bm : Nd); c.rotation.z = Math.PI / 2; c.position.set(-.06, y, z); c.castShadow = true; g.add(c);
          for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(.019, 6), Ct); e.rotation.y = s * Math.PI / 2; e.position.set(-.06 + s * .181, y, z); g.add(e); } }
        for (const x of [-.16, .04]) box(g, Tie, .025, .12, .19, x, -.005, .0); }
      return true;
    }
    if (fam === 'neon' || fam === 'space') { // bundle of polymer pipes / conduit on a strap, cap colours
      const P = M(fam === 'space' ? 0xd0d4d8 : 0x8a96a4, { rough: .5 }), Cp = glow(fam === 'space' ? 0xffa040 : 0xff3aa0, fam === 'space' ? 0x804010 : 0x801050, .8);
      box(g, M(0x2a2e34), .3, .02, .2, 0, 0, 0, .1);
      if (!taken) for (let i = 0; i < 6; i++) { const y = .04 + Math.floor(i / 3) * .055, z = -.06 + (i % 3) * .06; const c = new THREE.Mesh(new THREE.CylinderGeometry(.026, .026, .34, 8), P); c.rotation.z = Math.PI / 2; c.position.set(0, y, z); c.castShadow = true; g.add(c);
        const e = new THREE.Mesh(new THREE.CircleGeometry(.024, 8), Cp); e.rotation.y = Math.PI / 2; e.position.set(.171, y, z); g.add(e); }
      return true;
    }
    if (fam === 'scrap') { // pallets and planks off a wreck
      const Wd = M(0x8a7458), Dk = M(0x5a4a38);
      box(g, Dk, .26, .02, .2, 0, 0, 0, .2);
      if (!taken) { for (let k = 0; k < 2; k++) { for (let i = 0; i < 4; i++) box(g, Wd, .26, .015, .04, 0, .03 + k * .05, -.075 + i * .05, .2 + k * .15); for (const z of [-.08, 0, .08]) box(g, Dk, .24, .025, .03, 0, .005 + k * .05, z, .2 + k * .15); }
        box(g, M(0x9a8868), .04, .02, .32, .14, .1, 0, .5).rotation.x = .3; }
      return true;
    }
    if (fam === 'modern') return false; // logs with an orange paint mark are added after the medieval pile
    return false;
  }
  if (kind === 'salvage') {
    if (fam === 'scrap') { // car door, oil drum, tyre
      const Dr = M(0x9a4a2a), Tyr = M(0x2a2826), Dor = M(0x6a7a6a);
      box(g, M(0x7a5a3a), .3, .02, .22, 0, 0, 0, .4);
      const t = new THREE.Mesh(new THREE.TorusGeometry(.07, .03, 6, 12), Tyr); t.rotation.x = Math.PI / 2; t.position.set(.1, .03, .08); g.add(t);
      if (!taken) { cyl(g, Dr, .06, .06, .16, -.08, 0, -.03, 9);
        const d = box(g, Dor, .18, .12, .02, .04, .02, -.08, .3); d.rotation.z = .25; box(g, M(0x9ab0c0, { rough: .2 }), .1, .05, .022, .06, .09, -.08, .3).rotation.z = .25; }
      return true;
    }
    if (fam === 'neon') { // dumped data crate with a status strip and cables
      box(g, M(0x22262c), .28, .02, .2, 0, 0, 0, .2);
      const C = M(0x5a6472, { rough: .5 }); const Cb = M(0x1a1a1e);
      for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.05 + i * .015, .008, 4, 10, 3.5), Cb); c.rotation.x = Math.PI / 2; c.position.set(.08, .02 + i * .004, .06); g.add(c); }
      if (!taken) { box(g, C, .16, .11, .12, -.04, .02, -.02, .2); box(g, glow(0x30f0ff, 0x10a0c0, 1.3), .162, .012, .02, -.04, .1, .045, .2); box(g, glow(0xff3a80, 0x901040, 1.2), .02, .02, .02, .03, .07, .045, .2); }
      return true;
    }
    if (fam === 'modern') { // fly-tipped heap: a tipped-over white appliance, a cardboard box, a black bin bag
      box(g, M(0x6a6058), .3, .015, .22, 0, 0, 0, .3);
      if (!taken) { const f = box(g, M(0xe8e8e0, { rough: .4 }), .2, .09, .12, -.03, .01, -.03, .4); f.rotation.z = .12; box(g, M(0x9aa0a8), .01, .06, .02, -.13, .03, -.0, .4);
        box(g, M(0xb08a58), .1, .08, .09, .1, .015, .07, -.3); const b = new THREE.Mesh(new THREE.DodecahedronGeometry(.06, 0), M(0x1e2024, { rough: .3 })); b.scale.set(1, .8, 1); b.position.set(-.09, .05, .08); b.castShadow = true; g.add(b); }
      return true;
    }
    if (fam === 'eastern') { // spilled cart: clay jars, a broken spoked wheel, a split basket
      box(g, M(0x7a6a50), .28, .015, .2, 0, 0, 0, .2);
      const w = new THREE.Mesh(new THREE.TorusGeometry(.08, .012, 4, 12), M(0x5a3a22)); w.rotation.x = Math.PI / 2 - .2; w.position.set(.08, .03, .06); g.add(w);
      if (!taken) { const J = M(0x9a5a3a, { rough: .6 }), Jd = M(0x3a3a40);
        for (const [x, z, s] of [[-.08, -.04, 1], [-.01, -.07, .8]]) { const j = new THREE.Mesh(new THREE.SphereGeometry(.05 * s, 7, 5), J); j.scale.y = 1.2; j.position.set(x, .055 * s, z); j.castShadow = true; g.add(j); cyl(g, Jd, .022 * s, .028 * s, .025, x, .1 * s, z, 7); }
        const k = new THREE.Mesh(new THREE.CylinderGeometry(.05, .04, .05, 8, 1, true), M(0xc8a060)); k.rotation.z = 1.3; k.position.set(-.1, .03, .07); g.add(k); }
      return true;
    }
    if (fam === 'space') { // torn hull panel and a capsule canister
      const H = M(0xc8ccd0, { rough: .5 }), Or = M(0xe07a30);
      const p = box(g, H, .26, .015, .18, 0, 0, 0, .3); p.rotation.z = .08; box(g, Or, .26, .016, .03, 0, .0, -.06, .3);
      if (!taken) { const c = new THREE.Mesh(new THREE.CapsuleGeometry(.045, .12, 3, 8), H); c.rotation.z = Math.PI / 2; c.position.set(-.02, .065, .06); c.castShadow = true; g.add(c);
        box(g, glow(0x80ff80, 0x20a020, 1.2), .03, .02, .03, -.02, .105, .06); }
      return true;
    }
    return false;
  }
  return false;
}

// a corner of standing crop on turned soil: golden ears (medieval), rice in rows (eastern), leafy greens elsewhere, in a
// lit trough in space and the neon cities; taken, only the stubble is left
// A game trail (hunting, the owner 2027-01-01): prints in a patch of trodden earth leading past a bent tuft, and the
// beast itself on it while it can be hunted: a deer in the old and modern worlds, a boar in the east, a big scrap rat in
// the wastes, a six-legged grazer on other worlds. Taken, only the prints are left.
function game(g, fam, taken, r) {
  const mud = M(fam === 'space' || fam === 'neon' ? 0x4a4458 : 0x6a5238, { rough: 1 }), print = M(fam === 'space' || fam === 'neon' ? 0x2a2634 : 0x3a2a1c, { rough: 1 });
  for (const [x, z, sx, sz, ry] of [[0, 0, .36, .15, .1], [-.1, .03, .16, .12, .7], [.12, -.02, .14, .11, -.5]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .006, 9), mud); p.scale.set(sx, 1, sz); p.position.set(x, .003, z); p.rotation.y = ry; g.add(p); }
  for (let i = 0; i < 6; i++) { const x = -.16 + i * .062, z = (i % 2 ? .022 : -.022); for (const dz of [-.006, .006]) box(g, print, .014, .005, .009, x, .006, z + dz, .1); }
  const T = M(taken ? 0x8a8a58 : 0x6a9a44);
  for (let i = 0; i < 4; i++) { const b = box(g, T, .018, .07 + r() * .03, .018, .12 + (i - 1.5) * .02, 0, -.08 + r() * .02); b.rotation.z = -.5 - r() * .3; }
  if (taken) return;
  const kind = fam === 'eastern' ? 'boar' : fam === 'scrap' ? 'rat' : fam === 'space' || fam === 'neon' ? 'xeno' : 'deer';
  const C = { deer: 0x9a6a3e, boar: 0x4a3a30, rat: 0x7a6a58, xeno: 0x5a8a9a }[kind], Bd = M(C), Dk = M(kind === 'xeno' ? 0x2a4a5a : 0x3a2a20), Pale = M(kind === 'deer' ? 0xe8dcc8 : C);
  const tall = kind === 'deer' ? .12 : kind === 'xeno' ? .09 : .06, len = kind === 'rat' ? .16 : .2, wide = kind === 'boar' ? .09 : .07;
  const b = new THREE.Group(); b.position.set(-.02, 0, .01); b.rotation.y = .35; g.add(b);
  const body = new THREE.Mesh(new THREE.SphereGeometry(.5, 9, 7), Bd); body.scale.set(len, wide * 1.5, wide); body.position.set(0, tall + wide * .6, 0); body.castShadow = true; b.add(body);
  const legs = kind === 'xeno' ? [-.065, 0, .065] : [-.065, .065], Lg = M(new THREE.Color(C).multiplyScalar(.7).getHex());
  for (const lx of legs) for (const lz of [-wide * .28, wide * .28]) { box(b, Lg, .022, tall * .6 + wide * .3, .022, lx * (len / .2), tall * .4, lz); box(b, Dk, .016, tall * .42, .016, lx * (len / .2), 0, lz); }
  // neck and head towards +x, held high by a deer, low by a boar or a rat
  const hx = len * .55, hy = tall + wide * (kind === 'deer' ? 1.9 : kind === 'xeno' ? 1.3 : .75);
  if (kind === 'deer') { const n = box(b, Bd, .04, .1, .036, hx - .025, tall + wide * .8, 0); n.rotation.z = -.4; }
  const head = new THREE.Mesh(new THREE.SphereGeometry(.5, 7, 5), Bd); head.scale.set(kind === 'boar' || kind === 'rat' ? .09 : .07, .05, .045); head.position.set(hx + .02, hy, 0); head.castShadow = true; b.add(head);
  box(b, Dk, .02, .02, .02, hx + (kind === 'boar' || kind === 'rat' ? .07 : .055), hy - .02, 0);
  if (kind === 'deer') { box(b, Pale, .03, .03, .03, -len * .5, tall + wide * .9, 0); const A = M(0xd8c8a8); for (const s of [-1, 1]) { const a = box(b, A, .008, .07, .008, hx + .01, hy + .02, s * .018); a.rotation.x = s * .35; const t = box(b, A, .008, .035, .008, hx + .03, hy + .06, s * .03); t.rotation.z = -.6; } for (const s of [-1, 1]) { const e = box(b, Bd, .012, .025, .02, hx, hy + .02, s * .03); e.rotation.x = s * .8; } }
  if (kind === 'boar') { const W = M(0xf0e8d8); for (const s of [-1, 1]) { const t = box(b, W, .008, .025, .008, hx + .07, hy - .03, s * .018); t.rotation.z = .4; } box(b, Dk, .1, .022, .022, .01, tall + wide * 1.25, 0); }
  if (kind === 'rat') { const t = new THREE.Mesh(new THREE.CylinderGeometry(.004, .008, .16, 4), M(0xc89a8a)); t.rotation.z = Math.PI / 2 - .3; t.position.set(-len * .75, tall + wide * .3, 0); b.add(t); for (const s of [-1, 1]) box(b, M(0xc89a8a), .02, .025, .01, hx - .01, hy + .03, s * .025); }
  if (kind === 'xeno') { const G = M(0x9af0e0, { emissive: 0x20a090, ei: .9 }); for (let i = 0; i < 4; i++) box(b, G, .014, .016, .03, -.06 + i * .04, tall + wide * 1.3, 0); }
}

function crop(g, fam, taken, r) {
  const ears = fam === 'medieval', rice = fam === 'eastern', trough = fam === 'space' || fam === 'neon';
  const base = trough ? M(0xb8c0c8, { rough: .5 }) : M(FAM.crop.soil);
  if (trough) { box(g, base, .4, .06, .26, 0, 0, 0); box(g, M(0x2a2e34), .36, .01, .22, 0, .055, 0); if (!taken) box(g, glow(0xe070ff, 0x8020c0, 1.1), .4, .015, .03, 0, .3, -.13); if (!taken) for (const x of [-.19, .19]) box(g, base, .015, .3, .015, x, 0, -.13); }
  else for (const z of [-.12, 0, .12]) box(g, base, .4, .025, .07, 0, 0, z);
  const S = M(taken ? 0x9a8850 : ears ? FAM.crop.stalk : rice ? 0x8ab048 : FAM.crop.leaf), E = M(ears ? FAM.crop.ear : 0xd8c060), L = M(0x78b850);
  for (const z of trough ? [-.05, .05] : [-.12, 0, .12]) for (let i = 0; i < 5; i++) {
    const x = -.16 + i * .08 + (r() - .5) * .02, y = trough ? .06 : .02;
    if (taken) { box(g, S, .012, .03, .012, x, y, z); continue; }
    if (ears || rice) { const h = .15 + r() * .05; box(g, S, .014, h, .014, x, y, z); box(g, S, .014, h * .8, .014, x + .02, y, z + .015); box(g, E, .024, .05, .024, x, y + h, z).rotation.z = rice ? .5 : .15; }
    else { box(g, S, .05, .05 + r() * .03, .05, x, y, z, r() * 3); box(g, L, .07, .015, .03, x, y + .045, z, r() * 3); }
  }
}

function model(kind, fam, taken, r, lit, color, n = {}, ground) {
  const g = new THREE.Group();
  if (nodeLook(g, kind, fam, n, ground, taken, r)) return g;   // what it gives and the ground it lies on
  if (kind === 'army') { army(g, fam, color); return g; }
  if (kind === 'caravan') { caravan(g, fam); return g; }
  if (kind === 'band') { band(g, fam, n.raiders); return g; }
  if (kind === 'waystone') { waystone(g, fam, lit); return g; }
  if (kind === 'crop') { crop(g, fam, taken, r); return g; }
  if (kind === 'game') { game(g, fam, taken, r); return g; }
  if (variant(g, kind, fam, taken, r)) return g;
  if (kind === 'herb') {
    const L = M(taken ? 0x7a7a50 : FAM.herb.leaf), L2 = M(taken ? 0x6a6a48 : FAM.herb.leaf2);
    for (let i = 0; i < (taken ? 3 : 7); i++) { const a = i * 2.4 + r() * .5, d = .04 + (i % 3) * .05, h = taken ? .03 : .08 + r() * .06; box(g, i % 2 ? L : L2, .06, h, .06, Math.cos(a) * d, 0, Math.sin(a) * d, a); }
    if (!taken) { const B = M(fam === 'eastern' ? 0xffd0e0 : FAM.herb.bloom, { emissive: 0x403050, ei: .5 }); for (let i = 0; i < 4; i++) { const a = i * 1.7; box(g, B, .035, .035, .035, Math.cos(a) * .09, .13 + (i % 2) * .03, Math.sin(a) * .09); } }
  } else if (kind === 'ore') {
    const R = M(FAM.ore.rock), R2 = M(FAM.ore.rock2);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.16, 0), R); rock.scale.set(1.2, .8, 1); rock.position.y = .08; rock.castShadow = true; g.add(rock);
    const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(.09, 0), R2); r2.position.set(.15, .04, .06); g.add(r2);
    if (!taken) { const G = M(fam === 'modern' ? 0x50c0a0 : FAM.ore.gem, { emissive: fam === 'modern' ? 0x186050 : 0x2a7aa0, ei: .9, rough: .3 });
      for (const [x, y, z, s] of [[.04, .2, -.02, .05], [-.08, .16, .06, .04], [.1, .14, .1, .035]]) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(s, 0), G); c.position.set(x, y, z); c.scale.y = 1.8; g.add(c); } }
  } else if (kind === 'timber') {
    const Lg = M(FAM.timber.log), E = M(FAM.timber.end), PAINT = M(0xff7a20, { emissive: 0x602000, ei: .4 });
    const stump = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .1, 8), Lg); stump.position.set(.14, .05, .08); g.add(stump);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .01, 8), E); top.position.set(.14, .105, .08); g.add(top);
    if (!taken) for (const [y, z] of [[.04, -.05], [.04, .05], [.11, 0]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .3, 7), Lg); l.rotation.z = Math.PI / 2; l.position.set(-.04, y, z); l.castShadow = true; g.add(l);
      for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(.044, 7), fam === 'modern' && s > 0 ? PAINT : E); e.rotation.y = s * Math.PI / 2; e.position.set(-.04 + s * .151, y, z); g.add(e); } }
  } else {
    const Cr = M(fam === 'space' || fam === 'neon' ? 0x5a6470 : FAM.salvage.crate), S = M(FAM.salvage.sheet), Ru = M(FAM.salvage.rust);
    box(g, Ru, .26, .03, .18, 0, 0, 0, .3); box(g, S, .2, .02, .14, .02, .03, .02, -.4);
    if (!taken) { box(g, Cr, .14, .12, .12, -.06, .05, -.02, .2); box(g, S, .03, .16, .03, .1, .02, -.06); box(g, M(0xffc040, { emissive: 0x806010, ei: .6 }), .05, .02, .05, -.06, .17, -.02); }
  }
  return g;
}

// A model is up to forty little boxes, and a map has hundreds of models: each is drawn as one piece instead, its plain
// colours kept on the corners (glowing and see-through parts stay their own, one a colour).
const PLAIN = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0, flatShading: true });
function onePiece(g) {
  g.updateMatrixWorld(true);
  const lots = new Map();
  g.traverse((o) => { if (!o.isMesh) return;
    const m = o.material, plain = m.isMeshStandardMaterial && !m.transparent && !m.emissive.getHex(), k = plain ? PLAIN : m;
    const geo = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld), n = geo.attributes.position.count;
    const painted = plain && m.userData.painted && geo.attributes.color;   // a rock painted face by face (node-looks.js)
    for (const name of Object.keys(geo.attributes)) if (name !== 'position' && name !== 'normal' && !(painted && name === 'color')) geo.deleteAttribute(name);
    geo.clearGroups(); geo.morphAttributes = {};
    if (plain && !painted) { const c = new Float32Array(n * 3); for (let i = 0; i < n; i++) m.color.toArray(c, i * 3); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
    const lot = lots.get(k) ?? { geos: [], shade: false }; lot.geos.push(geo); lot.shade ||= o.castShadow; lots.set(k, lot); o.geometry.dispose(); });
  const out = new THREE.Group();
  for (const [m, { geos, shade }] of lots) { const mesh = new THREE.Mesh(mergeGeometries(geos), m); mesh.castShadow = shade; out.add(mesh); }
  return out;
}

const scrap = (obj) => { for (const m of obj.children) m.geometry.dispose(); };

export function buildNodes(W, nodes, cellToWorld, fam) {
  if (fam === 'jazz_age') fam = 'medieval';   // 1920s country: herb tufts, ore rocks and log piles as in the old world
  const group = new THREE.Group(); group.name = 'gather-nodes';
  const spark = new THREE.Group(); group.add(spark);
  const byId = new Map();
  const sparkMat = new THREE.SpriteMaterial({ color: 0xffffff, transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending });
  { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(7, 2, 2, 12); x.fillRect(2, 7, 12, 2); x.fillRect(6, 6, 4, 4); const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; sparkMat.map = t; }
  const ring = new THREE.Mesh(new THREE.RingGeometry(.34, .4, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: .85, depthWrite: false }));
  ring.visible = false; group.add(ring);
  let seed = 1; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const draw = (n) => {
    const old = byId.get(n.id); if (old) { group.remove(old.obj); scrap(old.obj); if (old.sp) spark.remove(old.sp); }
    let [x, z] = cellToWorld(n.at.x, n.at.y);
    // a camp needs dry ground all round it: the nearest there is
    if (n.kind === 'army') { const wet = (cx, cz) => { for (const d of [.7, 1.5]) for (let k = 0; k < 8; k++) { const wx = cx + Math.cos(k * .785) * d, wz = cz + Math.sin(k * .785) * d; if (W.isWater?.(wx, wz) || W.heightAt(wx, wz) < .02) return true; } return false; };
      search: for (let far = 0; far < 10; far += .7) for (let k = 0; k < 10; k++) { const px = x + Math.cos(k * .628) * far, pz = z + Math.sin(k * .628) * far; if (!wet(px, pz)) { x = px; z = pz; break search; } } }
    const y = W.heightAt(x, z) - .02;
    seed = (Number(n.id.slice(1)) || 7) % 2147483646 + 1;
    const D = W.data, ground = D?.look?.[Math.max(0, Math.min(D.height - 1, n.at.y)) * D.width + Math.max(0, Math.min(D.width - 1, n.at.x))];
    const look = model(n.kind, fam, !!n.taken, r, !!n.lit, n.color, n, ground);
    // a rare or legendary find lying there in plain sight (`showing`, nothing sets it yet): its own look beside the common good
    const legend = n.showing === 'legendary' && (n.legend ?? WORLD_LEGENDARY_FINDS[W.data?.family ?? 'fantasy']?.[n.kind] ?? WORLD_LEGENDARY_FINDS.fantasy[n.kind]);
    if (!n.taken && (n.showing === 'rare' || legend)) nodeFind(look, n.kind, legend || n.rare, legend ? 'legendary' : 'rare', r);
    const obj = onePiece(look); obj.position.set(x, y, z); obj.rotation.y = r() * 6.28; obj.scale.setScalar(n.kind === 'waystone' ? 2.3 : n.kind === 'army' ? 3 : 2.2); group.add(obj);
    // a fishing spot turns its rod and rings to the water (the sea or lake beside it, or the river through it)
    if (n.kind === 'fish') { let best = null; for (let k = 0; k < 16 && !best; k++) for (const d of [.45, .8]) { const a = k / 16 * 6.283, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (W.isWater?.(px, pz) || (W.riverDist?.(px, pz) ?? 9) < .12) { best = a; break; } }
      if (best !== null) obj.rotation.y = -best; }
    let sp = null;
    if (!n.taken) { sp = new THREE.Sprite(sparkMat.clone()); sp.material.color.set(n.showing === 'legendary' ? 0xd0a0ff : n.showing === 'rare' ? 0xffd860 : FAM[n.kind]?.spark ?? 0xffffff); sp.position.set(x, y + (n.kind === 'waystone' ? 1.35 : .55), z); sp.scale.setScalar(.16); sp.userData.ph = r() * 6.28; spark.add(sp); }
    byId.set(n.id, { n, obj, sp, x, y, z });
  };
  for (const n of nodes) draw(n);
  let active = null;
  return {
    group,
    set(list) { const keep = new Set(list.map((n) => n.id)); for (const [id, e] of byId) if (!keep.has(id)) { group.remove(e.obj); scrap(e.obj); if (e.sp) spark.remove(e.sp); byId.delete(id); }
      for (const n of list) { const e = byId.get(n.id); if (!e || !!e.n.taken !== !!n.taken || !!e.n.lit !== !!n.lit || e.n.color !== n.color || e.n.item !== n.item || e.n.showing !== n.showing || ((n.kind === 'caravan' || n.kind === 'band') && (e.n.at.x !== n.at.x || e.n.at.y !== n.at.y))) draw(n); else e.n = n; } },
    // the node the party stands by (within reach, in cells), not taken
    near(cx, cy, reach) { let best = null, bd = reach; for (const e of byId.values()) { if (e.n.taken) continue; const d = Math.hypot(e.n.at.x - cx, e.n.at.y - cy); if (d <= bd) { bd = d; best = e.n; } } return best; },
    list() { return [...byId.values()].map((e) => ({ id: e.n.id, at: e.n.at, taken: !!e.n.taken })); },
    setActive(id) { active = id ? byId.get(id) ?? null : null; ring.visible = !!active; if (active) ring.position.set(active.x, active.y + .05, active.z); },
    tick(t) {
      for (const e of byId.values()) if (e.sp) { const k = .5 + .5 * Math.sin(t * 2.2 + e.sp.userData.ph); e.sp.material.opacity = .25 + k * .75; e.sp.position.y = e.y + (e.n.kind === 'waystone' ? 1.3 : .5) + k * .08; e.sp.material.rotation = t * .6; }
      if (active) { const k = .5 + .5 * Math.sin(t * 4); ring.material.opacity = .45 + k * .45; ring.scale.setScalar(1 + k * .06); }
    },
  };
}
