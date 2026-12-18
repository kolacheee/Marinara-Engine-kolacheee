// @ts-nocheck
// The 3D props of the Engine's dungeon, cave and station sets: one builder per prop slot of each set (the set's own
// eight words, shared/features/world/dungeon-map.ts DUNGEON_SETS). Built from simple shapes wearing pixel textures,
// as the HD-2D town's props are; the HD-2D models (crate, barrel, chest, tomb, brazier...) are reused where they fit.
// Each builder takes (g, r, ctx) and returns { w, d, walk?, light?: [x, y, z, power, dist, colour] (local) }.
import * as THREE from 'three';
import { build, box, plain, M, flame } from '../hd2d/models.js';

const owLoader = new THREE.TextureLoader();
const owCache = {};
/** Where the 3D Overworld's textures are served from (the prototype page points it into the repo). */
export const owBase = () => globalThis.OW3D_ASSETS || '/overworld3d/';
/** A texture of the 3D Overworld's set (public/overworld3d/m), pixel-sharp and repeating. */
export function owTex(name) {
  if (owCache[name]) return owCache[name];
  const t = owLoader.load(owBase() + 'm/' + name + '.png');
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return owCache[name] = t;
}
const mat = (o) => new THREE.MeshStandardMaterial({ roughness: .85, ...o });
const mesh = (geo, m, g, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const cyl = (rt, rb, h, m, g, x, y, z, seg = 10) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, g, x, y, z);

/** A lumpy rock: an icosphere pushed about by a seeded noise, flat-shaded so the facets catch the light. */
export function lump(r, m, g, x, y, z, rnd, sy = 1, det = 1) {
  const geo = new THREE.IcosahedronGeometry(r, det); const p = geo.attributes.position, s = rnd() * 100;
  for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i); const k = 1 + .22 * Math.sin(vx * 7 + s) * Math.cos(vz * 6 - s) + .1 * Math.sin(vy * 11 + s * 2);
    p.setXYZ(i, vx * k, Math.max(-r * .35, vy * k * sy), vz * k); }
  geo.computeVertexNormals(); const o = mesh(geo, m, g, x, y, z); o.rotation.y = rnd() * 6.28; return o;
}
/** A spire: a tapering many-sided cone with a crooked tip (stalagmites, ice spires, crystals, basalt). */
function spire(rb, h, m, g, x, z, rnd, seg = 6, lean = .08) {
  const geo = new THREE.ConeGeometry(rb, h, seg, 3); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const vy = p.getY(i) + h / 2, t = vy / h; p.setX(i, p.getX(i) * (1 + .15 * Math.sin(vy * 9 + x)) + lean * t * t); p.setZ(i, p.getZ(i) * (1 + .12 * Math.cos(vy * 7 + z))); }
  geo.computeVertexNormals(); const o = mesh(geo, m, g, x, h / 2, z); o.rotation.y = rnd() * 6.28; return o;
}
function glowMat(c, ei = 1.6, o = {}) { return mat({ color: c, emissive: new THREE.Color(c), emissiveIntensity: ei, roughness: .4, ...o }); }
function crystalCluster(g, rnd, c, n = 5, s = 1, x0 = 0, z0 = 0) {
  const m = mat({ color: c, emissive: new THREE.Color(c), emissiveIntensity: .9, roughness: .25, metalness: .1, flatShading: true, transparent: true, opacity: .92 });
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, d = rnd() * .22 * s, h = (.35 + rnd() * .55) * s;
    const o = mesh(new THREE.ConeGeometry(.06 * s + rnd() * .04 * s, h, 5), m, g, x0 + Math.cos(a) * d, h / 2 - .02, z0 + Math.sin(a) * d);
    o.rotation.set((rnd() - .5) * .7, rnd() * 6, (rnd() - .5) * .7); }
}
function skeletonPile(g, rnd, tint) { const b = build('bones', Math.floor(rnd() * 9)); if (tint) b.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiply(new THREE.Color(tint)); } }); g.add(b); }
const add = (g, name, ...a) => { const o = build(name, ...a); if (o) g.add(o); return o; };

/** The way down (stairs or a ladder into the dark) or up (a ladder to a shaft of light), or a station's hatch. */
function wayDown(g, rnd, ctx, kind) {
  const L = ctx.look, edge = L.wallMat;
  // a dark pit under the floor (the floor leaves this cell open), lined with the set's wall
  mesh(new THREE.BoxGeometry(1, .02, 1), plain(0x020203), g, 0, -1.6, 0);
  for (const [x, z, w, d] of [[0, -.49, 1, .02], [0, .49, 1, .02], [-.49, 0, .02, 1], [.49, 0, .02, 1]]) mesh(new THREE.BoxGeometry(w, 1.6, d), edge, g, x, -.8, z);
  if (kind === 'stairs') {
    const st = L.stairMat; for (let i = 0; i < 6; i++) mesh(new THREE.BoxGeometry(.8, .12, .17), st, g, 0, -.1 - i * .2, -.4 + i * .16);
    const rail = L.trimMat; mesh(new THREE.BoxGeometry(.06, .5, .06), rail, g, -.44, .25, -.44); mesh(new THREE.BoxGeometry(.06, .5, .06), rail, g, .44, .25, -.44);
    mesh(new THREE.BoxGeometry(.06, .06, .9), rail, g, -.44, .5, 0).rotation.x = .0; mesh(new THREE.BoxGeometry(.06, .06, .9), rail, g, .44, .5, 0);
  } else {
    const wood = kind === 'hatch' ? plain(0x8a8f98, { metal: .6, rough: .35 }) : M('wood', { color: 0x9a7a5a });
    for (const sx of [-.2, .2]) mesh(new THREE.BoxGeometry(.05, 2.2, .05), wood, g, sx, -.5, -.3);
    for (let i = 0; i < 8; i++) mesh(new THREE.BoxGeometry(.42, .04, .04), wood, g, 0, -1.4 + i * .26, -.3);
    if (kind === 'hatch') { // a yellow-and-black frame round the hole and the lid standing open
      const y = mat({ color: 0xe0b020, roughness: .5 }), k = plain(0x16161a);
      for (const [x, z, w, d] of [[0, -.47, 1, .06], [0, .47, 1, .06], [-.47, 0, .06, 1], [.47, 0, .06, 1]]) mesh(new THREE.BoxGeometry(w, .04, d), (x + z) > 0 ? y : k, g, x, .02, z);
      const lid = mesh(new THREE.BoxGeometry(.8, .05, .8), plain(0x6a707a, { metal: .7, rough: .4 }), g, 0, .42, .5); lid.rotation.x = -1.35;
    }
  }
  return { w: .9, d: .9, walk: true, hole: true };
}
function ladderUp(g, rnd, ctx) {
  const wood = plain(0x6a6e72, { metal: .6, rough: .45 });
  for (const sx of [-.2, .2]) mesh(new THREE.BoxGeometry(.05, 2.4, .05), wood, g, sx, 1.2, -.42);
  for (let i = 0; i < 9; i++) mesh(new THREE.BoxGeometry(.42, .04, .04), wood, g, 0, .2 + i * .26, -.42);
  // a pale shaft of daylight falling down the manhole
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.32, .45, 2.6, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xcfe0ff, transparent: true, opacity: .12, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  beam.position.set(0, 1.3, -.2); g.add(beam);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(.45, 16), new THREE.MeshBasicMaterial({ color: 0xbcd0ff, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, .012, -.15); g.add(pool);
  return { w: .5, d: .3, walk: true, light: [0, 2, -.2, 4, 4, 0xcfdcff] };
}

// station kit pieces
const steel = () => plain(0x8c929c, { metal: .55, rough: .4 });
const dark = () => plain(0x2a2e36, { metal: .4, rough: .5 });
function screen(g, w, h, x, y, z, c = 0x4ad8ff, ry = 0) { const s = mesh(new THREE.PlaneGeometry(w, h), glowMat(c, 1.4, { roughness: .3 }), g, x, y, z); s.rotation.y = ry; s.castShadow = false; return s; }
function leds(g, n, x, y, z, w, rnd, cols = [0x40ff80, 0xffb020, 0x40c0ff]) { for (let i = 0; i < n; i++) mesh(new THREE.BoxGeometry(.025, .025, .01), glowMat(cols[Math.floor(rnd() * cols.length)], 2.4), g, x - w / 2 + (i + .5) * w / n, y, z).castShadow = false; }
function robot(g, rnd, broken, c = 0xd8a030) {
  const body = mat({ color: c, metalness: .3, roughness: .45 }), j = dark();
  const torso = mesh(new THREE.BoxGeometry(.36, .34, .28), body, g, 0, broken ? .2 : .52, 0);
  mesh(new THREE.BoxGeometry(.22, .18, .2), body, g, broken ? .3 : 0, broken ? .09 : .8, broken ? .15 : 0).rotation.z = broken ? 1.2 : 0;
  mesh(new THREE.BoxGeometry(.1, .05, .01), glowMat(broken ? 0x301010 : 0x60e0ff, broken ? .2 : 2), g, broken ? .3 : 0, broken ? .12 : .82, broken ? .26 : .105);
  if (!broken) { for (const sx of [-.12, .12]) mesh(new THREE.BoxGeometry(.08, .34, .08), j, g, sx, .18, 0); for (const sx of [-.24, .24]) mesh(new THREE.BoxGeometry(.07, .3, .07), j, g, sx, .5, 0); }
  else { torso.rotation.z = .5; mesh(new THREE.BoxGeometry(.07, .3, .07), j, g, -.3, .04, .1).rotation.z = 1.5; flame(g, .02, .3, .05, .35); }
  return { w: .45, d: .4 };
}
function tank(g, c, h = 1.3, r = .3, glow) {
  cyl(r, r, h, mat({ color: c, metalness: .45, roughness: .4 }), g, 0, h / 2, 0, 14);
  for (const y of [.12, h - .12]) cyl(r + .02, r + .02, .06, dark(), g, 0, y, 0, 14);
  if (glow) mesh(new THREE.BoxGeometry(.12, h * .5, .01), glowMat(glow, 1.6), g, 0, h * .5, r + .005);
  return { w: r * 2, d: r * 2 };
}

/** Builders per set: index = prop slot (0..7; 5 is always the way out). */
/** Props a fight's board stands on its squares beside the set's own eight (board3d SET_COVER names them): what a
 *  square of solid cover is in a place whose own props are all low (a sewer's brick pier, not a marble column). */
// stone_smooth is a warm brown; these channel weights turn it a cool grey stone (the crypt's tombs read as wood)
const grey = (k) => new THREE.Color(1.05 * k, 1.33 * k, 1.66 * k);
export const SET_BOARD_PROPS = {
  dungeon_sewer: {
    pier: (g, r, c) => { const brick = c.look.wallMat; mesh(new THREE.BoxGeometry(.7, 1.3, .7), brick, g, 0, .65, 0);
      mesh(new THREE.BoxGeometry(.8, .1, .8), plain(0x4a4c44, { rough: .9 }), g, 0, 1.35, 0);
      const slime = mesh(new THREE.BoxGeometry(.72, .18, .72), mat({ color: 0x3a4a22, roughness: .3 }), g, 0, .09, 0); slime.castShadow = false;
      return { w: .7, d: .7 }; },
  },
  // a crypt's tomb is a carved stone sarcophagus with a knight lying on the lid (the town church's chest-tomb read as
  // a brown wooden box), and its pillars are the crypt's own dark masonry, not a white marble column glaring unlit
  dungeon_crypt: {
    sarc: (g) => { const st = M('stone_smooth', { color: grey(1) }), dk = M('stone_smooth', { color: grey(.62) });
      mesh(new THREE.BoxGeometry(.86, .1, 1.5), dk, g, 0, .05, 0); mesh(new THREE.BoxGeometry(.74, .44, 1.36), st, g, 0, .32, 0);
      for (const z of [-.3, .3]) mesh(new THREE.BoxGeometry(.76, .2, .03), dk, g, 0, .32, z * 2.2);   // carved panels
      for (const x of [-.375, .375]) for (const z of [-.42, 0, .42]) mesh(new THREE.BoxGeometry(.02, .26, .3), dk, g, x, .32, z);
      mesh(new THREE.BoxGeometry(.82, .1, 1.44), st, g, 0, .59, 0);
      // the effigy: body, folded hands, head on a cushion, a sword down the middle
      mesh(new THREE.BoxGeometry(.3, .1, .82), st, g, 0, .69, .08); mesh(new THREE.BoxGeometry(.32, .06, .18), st, g, 0, .66, -.48);
      mesh(new THREE.SphereGeometry(.09, 8, 6), st, g, 0, .73, -.46); mesh(new THREE.BoxGeometry(.04, .03, .7), dk, g, 0, .755, .12);
      return { w: .86, d: 1.5 }; },
    pillar: (g, r, c) => { const s = c.look.wallMat, cap = M('stone_smooth', { color: grey(.8) });
      mesh(new THREE.BoxGeometry(.66, .16, .66), cap, g, 0, .08, 0); mesh(new THREE.BoxGeometry(.5, 1.5, .5), s, g, 0, .9, 0); mesh(new THREE.BoxGeometry(.66, .14, .66), cap, g, 0, 1.69, 0);
      if (r() < .5) mesh(new THREE.BoxGeometry(.22, .14, .18), cap, g, .3, .07, .28).rotation.y = .5;   // a chip fallen at its foot
      return { w: .66, d: .66 }; },
  },
};

export const SET_PROPS = {
  cave_rock: [
    (g, r, c) => { spire(.28, 1.3 + r() * .5, c.look.rockMat, g, 0, 0, r); return { w: .5, d: .5 }; },
    (g, r, c) => { for (let i = 0; i < 4; i++) spire(.1 + r() * .07, .3 + r() * .4, c.look.rockMat, g, (r() - .5) * .6, (r() - .5) * .6, r, 5, .03); return { w: .6, d: .6 }; },
    (g, r, c) => { lump(.4, c.look.rockMat, g, 0, .25, 0, r, .8); return { w: .75, d: .7 }; },
    (g, r) => { add(g, 'rubble', Math.floor(r() * 9)); return { w: .7, d: .7, walk: true }; },
    (g, r) => { const cap = glowMat(0x5fe8c0, 1.8, { roughness: .6 }), st = plain(0xd8d0b8);
      for (let i = 0; i < 6; i++) { const x = (r() - .5) * .6, z = (r() - .5) * .6, h = .06 + r() * .14, s = .05 + r() * .06; cyl(.015, .02, h, st, g, x, h / 2, z, 5); const k = mesh(new THREE.SphereGeometry(s, 8, 4, 0, 6.28, 0, 1.6), cap, g, x, h, z); k.castShadow = false; }
      return { w: .5, d: .5, walk: true, light: [0, .3, 0, 1.4, 3, 0x5fe8c0] }; },
    (g, r, c) => wayDown(g, r, c, 'ladder'),
    (g, r) => { const wood = M('wood', { color: 0x8a6a4a }); for (const sx of [-.3, .3]) mesh(new THREE.BoxGeometry(.06, 1.5, .06), wood, g, sx, .75, 0); mesh(new THREE.BoxGeometry(.75, .06, .06), wood, g, 0, 1.5, 0);
      mesh(new THREE.CylinderGeometry(.008, .008, .9, 4), plain(0xb09868), g, 0, 1.05, 0); const b = build('bucket'); if (b) { b.position.y = .45; g.add(b); } return { w: .7, d: .2 }; },
    (g, r) => { skeletonPile(g, r); return { w: .7, d: .7, walk: true }; },
  ],
  cave_ice: [
    (g, r, c) => { spire(.26, 1.5 + r() * .5, c.look.iceMat, g, 0, 0, r, 6, .05); return { w: .5, d: .5 }; },
    (g, r, c) => { for (let i = 0; i < 6; i++) spire(.05 + r() * .05, .25 + r() * .35, c.look.iceMat, g, (r() - .5) * .7, (r() - .5) * .7, r, 5, .02); return { w: .6, d: .6, walk: true }; },
    (g, r, c) => { lump(.38, c.look.rockMat, g, 0, .24, 0, r, .8); const ic = lump(.44, c.look.iceMat, g, 0, .26, 0, r, .85); ic.material = c.look.iceGlass; return { w: .8, d: .75 }; },
    (g, r, c) => { lump(.5, c.look.snowMat, g, 0, 0, 0, r, .32, 2); return { w: .9, d: .8, walk: true }; },
    (g, r, c) => { add(g, 'chest'); const ice = new THREE.Mesh(new THREE.BoxGeometry(.85, .6, .62), c.look.iceGlass); ice.position.y = .3; g.add(ice); return { w: .85, d: .6, chest: true }; },
    (g, r, c) => wayDown(g, r, c, 'stairs'),
    (g, r) => { crystalCluster(g, r, 0x9fd8ff, 6, 1.4); return { w: .5, d: .5, light: [0, .6, 0, 1.6, 3.5, 0x9fd8ff] }; },
    (g, r, c) => { skeletonPile(g, r, 0xc8e0ff); const ic = lump(.42, c.look.iceGlass, g, 0, .1, 0, r, .45, 2); ic.castShadow = false; return { w: .8, d: .8 }; },
  ],
  cave_crystal: [
    (g, r) => { crystalCluster(g, r, 0xb070ff, 7, 1.6); return { w: .6, d: .6, light: [0, .7, 0, 2.2, 4, 0xb070ff] }; },
    (g, r) => { crystalCluster(g, r, 0x40e8d0, 7, 1.5); return { w: .6, d: .6, light: [0, .7, 0, 2.2, 4, 0x40e8d0] }; },
    (g, r) => { for (let i = 0; i < 9; i++) { const o = mesh(new THREE.TetrahedronGeometry(.05 + r() * .05), glowMat(r() < .5 ? 0xb070ff : 0x40e8d0, 1.2), g, (r() - .5) * .7, .03, (r() - .5) * .7); o.rotation.set(r() * 3, r() * 3, r() * 3); } return { w: .7, d: .7, walk: true, light: [0, .2, 0, .8, 2.2, 0x9080ff] }; },
    (g, r, c) => { const h = new THREE.SphereGeometry(.38, 12, 8, 0, Math.PI * 2, 0, Math.PI * .55); const sh = mesh(h, c.look.rockMat, g, 0, 0, 0); sh.scale.y = .9; sh.rotation.x = -.5;
      crystalCluster(g, r, 0xd070ff, 9, .9, 0, .08); return { w: .75, d: .75, light: [0, .4, .1, 1.6, 3, 0xd070ff] }; },
    (g, r, c) => { lump(.4, c.look.rockMat, g, 0, .24, 0, r, .8); const moss = lump(.41, mat({ color: 0x4a7a38, roughness: 1, flatShading: true }), g, 0, .32, 0, r, .45); moss.scale.set(1, .6, 1); return { w: .75, d: .7 }; },
    (g, r, c) => wayDown(g, r, c, 'stairs'),
    (g, r) => { const w = M('wood', { color: 0x7a5a40 }); mesh(new THREE.BoxGeometry(.08, 1.4, .08), w, g, 0, .7, 0); mesh(new THREE.BoxGeometry(.4, .06, .06), w, g, .16, 1.38, 0);
      const lamp = mesh(new THREE.BoxGeometry(.14, .2, .14), glowMat(0xffc060, 2.2), g, .3, 1.2, 0); lamp.castShadow = false; mesh(new THREE.BoxGeometry(.17, .03, .17), dark(), g, .3, 1.31, 0);
      return { w: .3, d: .3, light: [.3, 1.2, 0, 2.6, 5, 0xffb860] }; },
    (g, r) => { const ir = plain(0x5a5048, { metal: .5, rough: .5 }), w = M('wood', { color: 0x8a6848 });
      for (const sx of [-.2, .2]) mesh(new THREE.BoxGeometry(.04, .03, 1), ir, g, sx, .015, 0);
      for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(.6, .03, .08), w, g, 0, .01, -.4 + i * .27);
      mesh(new THREE.BoxGeometry(.5, .32, .64), ir, g, 0, .32, 0); for (const sx of [-.2, .2]) for (const sz of [-.22, .22]) cyl(.08, .08, .05, dark(), g, sx, .1, sz, 8).rotation.z = Math.PI / 2;
      for (let i = 0; i < 5; i++) lump(.08, mat({ color: r() < .5 ? 0xb070ff : 0x5a5460, flatShading: true }), g, (r() - .5) * .3, .5, (r() - .5) * .4, r, 1, 0);
      return { w: .55, d: 1 }; },
  ],
  cave_lava: [
    (g, r, c) => { const m = c.look.basaltMat; for (let i = 0; i < 4; i++) { const h = .8 + r() * 1.1; mesh(new THREE.CylinderGeometry(.13, .14, h, 6), m, g, (r() - .5) * .35, h / 2, (r() - .5) * .35); } return { w: .55, d: .55 }; },
    (g, r, c) => { const cone = mesh(new THREE.CylinderGeometry(.18, .45, .3, 9, 1, true), c.look.basaltMat, g, 0, .15, 0); cone.material.side = THREE.DoubleSide;
      mesh(new THREE.CircleGeometry(.18, 10), glowMat(0xff6a1a, 2.4), g, 0, .2, 0).rotation.x = -Math.PI / 2;
      for (let i = 0; i < 5; i++) { const p = mesh(new THREE.SphereGeometry(.12 + i * .04, 6, 5), new THREE.MeshBasicMaterial({ color: 0x55504c, transparent: true, opacity: .35 - i * .05, depthWrite: false }), g, (r() - .5) * .1, .45 + i * .3, (r() - .5) * .1); p.castShadow = false; p.userData.smoke = i; }
      return { w: .8, d: .8, light: [0, .4, 0, 1.8, 3.2, 0xff6a20] }; },
    (g, r) => { const m = mat({ color: 0x141018, roughness: .12, metalness: .3, flatShading: true }); for (let i = 0; i < 6; i++) { const o = mesh(new THREE.ConeGeometry(.05 + r() * .05, .2 + r() * .35, 4), m, g, (r() - .5) * .6, .12, (r() - .5) * .6); o.rotation.set((r() - .5) * 1.2, r() * 6, (r() - .5) * 1.2); } return { w: .6, d: .6, walk: true }; },
    (g, r, c) => { lump(.4, c.look.basaltMat, g, 0, .25, 0, r, .8); const e = lump(.405, mat({ color: 0x000000, emissive: new THREE.Color(0xff4810), emissiveIntensity: .5, transparent: true, opacity: .35, flatShading: true }), g, 0, .22, 0, r, .5); e.castShadow = false; return { w: .75, d: .7 }; },
    (g, r) => { const ch = build('chest'); if (ch) { ch.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiplyScalar(.35); } }); g.add(ch); } return { w: .8, d: .55, chest: true }; },
    (g, r, c) => wayDown(g, r, c, 'stairs'),
    (g) => { add(g, 'brazier'); return { w: .5, d: .5 }; },
    (g, r) => { const bone = mat({ color: 0xd8ccb0, roughness: .8, flatShading: true }), sock = plain(0x0c0806);
      const skull = mesh(new THREE.BoxGeometry(.7, .42, .6), bone, g, 0, .24, -.1); skull.rotation.y = .3;
      const snout = mesh(new THREE.BoxGeometry(.4, .24, .6), bone, g, .12, .14, .4); snout.rotation.y = .3;
      for (const sx of [-.18, .18]) { mesh(new THREE.BoxGeometry(.12, .1, .02), sock, g, sx + .05, .32, .21).rotation.y = .3; const horn = mesh(new THREE.ConeGeometry(.07, .6, 6), bone, g, sx * 1.6, .55, -.3); horn.rotation.set(-.9, 0, sx * 1.5); }
      for (let i = 0; i < 4; i++) mesh(new THREE.ConeGeometry(.025, .12, 4), bone, g, .02 + i * .08, .02, .62 - i * .02).rotation.x = Math.PI;
      return { w: 1, d: 1.1 }; },
  ],
  dungeon_crypt: [
    (g) => { add(g, 'tomb'); return { w: .9, d: 1.6 }; },
    (g, r) => { skeletonPile(g, r); return { w: .7, d: .7, walk: true }; },
    (g) => { const ir = plain(0x3a3638, { metal: .5, rough: .5 }); cyl(.03, .04, 1.3, ir, g, 0, .65, 0, 6); cyl(.14, .16, .05, ir, g, 0, .03, 0, 8);
      cyl(.09, .05, .14, ir, g, 0, 1.36, 0, 8); flame(g, 0, 1.42, 0, .9); return { w: .3, d: .3 }; },
    (g) => { add(g, 'chest'); return { w: .8, d: .55, chest: true }; },
    (g) => { add(g, 'spikes'); return { w: .8, d: .8, walk: true }; },
    (g, r, c) => wayDown(g, r, c, 'stairs'),
    (g) => { const br = build('brazier'); if (br) { br.rotation.z = .12; g.add(br); } return { w: .5, d: .5 }; },
    (g) => { add(g, 'column'); return { w: .5, d: .5 }; },
  ],
  dungeon_sewer: [
    (g) => { const ir = plain(0x3e3c38, { metal: .6, rough: .5 }); mesh(new THREE.BoxGeometry(.8, .02, .8), plain(0x040403), g, 0, .005, 0);
      for (let i = 0; i < 7; i++) mesh(new THREE.BoxGeometry(.05, .04, .8), ir, g, -.36 + i * .12, .02, 0); for (const z of [-.4, .4]) mesh(new THREE.BoxGeometry(.84, .05, .05), ir, g, 0, .025, z);
      return { w: .8, d: .8, walk: true }; },
    (g, r, c) => { const brick = c.look.wallMat; mesh(new THREE.BoxGeometry(.9, .7, .3), brick, g, 0, .35, -.35);
      const p = cyl(.2, .2, .4, plain(0x5a4a3a, { metal: .5, rough: .6 }), g, 0, .42, -.1, 12); p.rotation.x = Math.PI / 2;
      mesh(new THREE.CircleGeometry(.16, 12), plain(0x050404), g, 0, .42, .105);
      const stream = mesh(new THREE.PlaneGeometry(.22, .45), mat({ color: 0x5a6a30, transparent: true, opacity: .7, roughness: .1 }), g, 0, .2, .14); stream.castShadow = false;
      return { w: .9, d: .5 }; },
    (g, r) => { add(g, 'rubble', Math.floor(r() * 9)); const w = M('board', { color: 0x7a6a58 }); for (let i = 0; i < 3; i++) { const b = mesh(new THREE.BoxGeometry(.6, .04, .12), w, g, (r() - .5) * .3, .06 + i * .03, (r() - .5) * .4); b.rotation.y = r() * 3; }
      const bt = cyl(.05, .05, .16, mat({ color: 0x3a6a40, roughness: .2 }), g, .25, .05, .2, 8); bt.rotation.z = 1.5; return { w: .7, d: .7, walk: true }; },
    (g, r) => { add(g, 'straw', 3); skeletonPile(g, r); const rat = plain(0x4a4040); for (let i = 0; i < 2; i++) { const b = mesh(new THREE.SphereGeometry(.06, 6, 4), rat, g, -.2 + i * .35, .05, .15 - i * .2); b.scale.set(1.6, 1, 1); b.rotation.y = r() * 3; } return { w: .7, d: .7, walk: true }; },
    (g) => { add(g, 'crate'); return { w: .6, d: .6 }; },
    (g, r, c) => ladderUp(g, r, c),
    (g) => { const ir = plain(0x6a5a4a, { metal: .6, rough: .5 }); const p = cyl(.08, .08, 1, ir, g, 0, .5, -.3, 10); mesh(new THREE.BoxGeometry(.3, .08, .2), ir, g, 0, .9, -.3);
      const wheel = mesh(new THREE.TorusGeometry(.18, .025, 6, 16), mat({ color: 0xa03020, metalness: .5, roughness: .4 }), g, 0, .9, -.17); for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(.34, .02, .02), wheel.material, g, 0, .9, -.17).rotation.z = i * 1.05;
      return { w: .4, d: .3 }; },
    (g) => { add(g, 'barrel'); return { w: .55, d: .55 }; },
  ],
  dungeon_temple: [
    (g, r, c) => { // the plinth still stands; the figure lies broken beside it
      mesh(new THREE.BoxGeometry(.5, .4, .5), c.look.trimMat, g, -.18, .2, -.1); const st = build('statue'); if (st) { const lie = new THREE.Group(); st.scale.setScalar(.8); st.rotation.z = Math.PI / 2; lie.add(st); lie.rotation.y = -.35; lie.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(lie); lie.position.set(.3 - (bb.min.x + bb.max.x) / 2, -bb.min.y, .15 - (bb.min.z + bb.max.z) / 2); g.add(lie); } add(g, 'rubble', 2); return { w: .9, d: .7 }; },
    (g) => { add(g, 'altar'); return { w: 1, d: .6 }; },
    (g, r, c) => { const s = c.look.trimMat; const col = cyl(.17, .17, 1.4, s, g, 0, .18, 0, 10); col.rotation.z = Math.PI / 2; col.rotation.y = r() * 1.2; mesh(new THREE.BoxGeometry(.42, .36, .42), s, g, -.75, .18, 0).rotation.y = .3; return { w: 1.4, d: .45 }; },
    (g) => { const clay = mat({ color: 0xb8683c, roughness: .9 }); const urn = new THREE.LatheGeometry([[0, 0], [.12, 0], [.2, .12], [.22, .3], [.14, .48], [.1, .56], [.14, .62]].map(([a, b]) => new THREE.Vector2(a, b)), 12); mesh(urn, clay, g); return { w: .4, d: .4 }; },
    (g) => { const gold = mat({ color: 0xe8b83a, metalness: .8, roughness: .3, emissive: new THREE.Color(0x3a2604) }); mesh(new THREE.BoxGeometry(.5, .5, .5), M('stone_block', { color: 0xd8c098 }), g, 0, .25, 0);
      mesh(new THREE.BoxGeometry(.2, .28, .14), gold, g, 0, .64, 0); mesh(new THREE.SphereGeometry(.1, 8, 6), gold, g, 0, .86, 0); for (const sx of [-.13, .13]) mesh(new THREE.BoxGeometry(.06, .18, .06), gold, g, sx, .66, 0);
      return { w: .5, d: .5, light: [0, .9, .3, .9, 2, 0xffd070] }; },
    (g, r, c) => wayDown(g, r, c, 'stairs'),
    (g) => { const br = mat({ color: 0x9a6a30, metalness: .7, roughness: .35 }); const b = mesh(new THREE.SphereGeometry(.2, 12, 6, 0, 6.28, Math.PI / 2, Math.PI / 2), br, g, .1, .17, 0); b.rotation.z = 1.2; b.material.side = THREE.DoubleSide;
      const cp = build('coin_pile'); if (cp) { cp.position.set(-.2, 0, .1); cp.scale.setScalar(.8); g.add(cp); } return { w: .6, d: .5, walk: true }; },
    (g) => { add(g, 'brazier'); return { w: .5, d: .5 }; },
  ],
  station_corridor: [
    (g) => { const c = mat({ color: 0x5a6a5a, roughness: .6, metalness: .3 }); mesh(new THREE.BoxGeometry(.6, .5, .5), c, g, 0, .25, 0); mesh(new THREE.BoxGeometry(.62, .06, .52), dark(), g, 0, .5, 0); mesh(new THREE.BoxGeometry(.2, .08, .01), mat({ color: 0xe0b020 }), g, 0, .3, .255); return { w: .6, d: .5 }; },
    (g, r) => { mesh(new THREE.BoxGeometry(.6, 1, .3), steel(), g, 0, .5, -.3); const s = screen(g, .46, .3, 0, .78, -.148); s.rotation.x = -.15; leds(g, 4, 0, .5, -.145, .4, r); return { w: .6, d: .35, light: [0, .8, .1, 1.1, 2.4, 0x4ad8ff] }; },
    (g, r) => { const c = [0x3a5a8a, 0xa04030, 0x6a6a6a]; for (const [x, z, y] of [[-.15, -.1, 0], [.17, -.08, 0], [0, .17, 0], [.02, 0, .46]]) { const d = new THREE.Group(); d.position.set(x, y, z); g.add(d); tank(d, c[Math.floor(r() * 3)], .44, .14); } return { w: .6, d: .6 }; },
    (g, r) => robot(g, r, false),
    (g) => tank(g, 0x4a8ab8, 1.3, .3, 0x60e0ff),
    (g, r, c) => wayDown(g, r, c, 'hatch'),
    (g) => { mesh(new THREE.BoxGeometry(.8, .02, .8), plain(0x0a0c10), g, 0, .005, 0); for (let i = 0; i < 6; i++) mesh(new THREE.BoxGeometry(.8, .03, .04), steel(), g, 0, .02, -.33 + i * .13); return { w: .8, d: .8, walk: true }; },
    (g, r) => { const cols = [0x2a6aa0, 0xa04a2a, 0x3a7a4a]; for (const [x, y, z] of [[-.25, 0, 0], [.25, 0, 0], [0, .52, 0]]) { const col = cols[Math.floor(r() * 3)]; mesh(new THREE.BoxGeometry(.48, .5, .8), mat({ color: col, roughness: .55, metalness: .3 }), g, x, y + .25, z);
      for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(.02, .44, .82), plain(new THREE.Color(col).multiplyScalar(.7).getHex()), g, x - .18 + i * .12, y + .25, z); } return { w: 1, d: .8 }; },
  ],
  station_lab: [
    (g) => { cyl(.24, .26, .12, steel(), g, 0, .06, 0, 14); cyl(.24, .26, .12, steel(), g, 0, 1.4, 0, 14);
      const glass = mesh(new THREE.CylinderGeometry(.21, .21, 1.2, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x80ffd0, emissive: new THREE.Color(0x30c890), emissiveIntensity: .9, transparent: true, opacity: .72, roughness: .1, side: THREE.DoubleSide, depthWrite: false }), g, 0, .72, 0); glass.castShadow = false;
      mesh(new THREE.SphereGeometry(.1, 8, 6), plain(0x3a4a3a), g, 0, .8, 0).scale.set(.8, 1.6, .8); return { w: .5, d: .5, light: [0, .8, .3, 1.4, 2.8, 0x50ffb0] }; },
    (g, r) => { const top = plain(0xc4ccd4, { rough: .4 }); mesh(new THREE.BoxGeometry(1, .06, .5), top, g, 0, .8, 0); mesh(new THREE.BoxGeometry(.96, .74, .44), plain(0x7c8896, { rough: .5 }), g, 0, .38, 0);
      for (let i = 0; i < 4; i++) { const f = cyl(.04, .04, .14, new THREE.MeshStandardMaterial({ color: [0x60ff90, 0xff6080, 0x60b0ff][i % 3], emissive: new THREE.Color([0x208040, 0x802030, 0x204080][i % 3]), transparent: true, opacity: .8 }), g, -.35 + i * .2, .9, (r() - .5) * .2, 8); f.castShadow = false; }
      return { w: 1, d: .5 }; },
    (g) => { mesh(new THREE.BoxGeometry(.3, .1, .3), steel(), g, 0, .05, 0); cyl(.03, .03, .5, dark(), g, 0, .3, 0, 6);
      const h = mesh(new THREE.PlaneGeometry(.7, .45), new THREE.MeshBasicMaterial({ color: 0x40c8ff, transparent: true, opacity: .55, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }), g, 0, .9, 0); h.castShadow = false;
      return { w: .3, d: .3, light: [0, .9, .2, 1.3, 2.8, 0x40c8ff] }; },
    (g) => { mesh(new THREE.BoxGeometry(.6, .1, 1.3), plain(0xa8b4c0, { rough: .5 }), g, 0, .6, 0); mesh(new THREE.BoxGeometry(.56, .1, .3), plain(0xd8e8f0), g, 0, .69, -.45);
      for (const sz of [-.5, .5]) cyl(.03, .03, .55, steel(), g, 0, .28, sz, 6); mesh(new THREE.BoxGeometry(.3, .4, .06), dark(), g, .4, .9, -.6); screen(g, .24, .16, .4, .95, -.565, 0x50ff80); return { w: .7, d: 1.3 }; },
    (g, r) => { mesh(new THREE.BoxGeometry(.7, 1.1, .5), plain(0x8e9aa8, { rough: .45 }), g, 0, .55, -.2); mesh(new THREE.BoxGeometry(.6, .5, .02), mat({ color: 0xa8d8ff, transparent: true, opacity: .85, emissive: new THREE.Color(0x203850) }), g, 0, .7, .055);
      leds(g, 3, 0, 1, .056, .3, r, [0x40c0ff]); return { w: .7, d: .5 }; },
    (g, r, c) => wayDown(g, r, c, 'hatch'),
    (g, r) => { mesh(new THREE.BoxGeometry(.6, 1.8, .55), plain(0x22262e, { metal: .4, rough: .5 }), g, 0, .9, -.2); for (let k = 0; k < 8; k++) { mesh(new THREE.BoxGeometry(.54, .02, .01), plain(0x0c0e12), g, 0, .2 + k * .2, .08); leds(g, 5, 0, .28 + k * .2, .081, .4, r); } return { w: .6, d: .55 }; },
    (g, r) => robot(g, r, true, 0xd8dce0),
  ],
  station_engine: [
    (g) => { cyl(.42, .5, .25, dark(), g, 0, .12, 0, 16); const core = cyl(.26, .26, 1.6, glowMat(0x50a8ff, 2.2, { transparent: true, opacity: .9 }), g, 0, 1.05, 0, 16); core.castShadow = false;
      for (const y of [.5, .9, 1.3, 1.7]) mesh(new THREE.TorusGeometry(.34, .05, 6, 18), steel(), g, 0, y, 0).rotation.x = Math.PI / 2; cyl(.4, .46, .2, dark(), g, 0, 1.92, 0, 16);
      return { w: 1, d: 1, light: [0, 1.1, .5, 3.2, 6, 0x60b0ff] }; },
    (g, r) => { mesh(new THREE.BoxGeometry(1, .8, .6), plain(0x5a6068, { metal: .5, rough: .45 }), g, 0, .4, -.15); for (let i = 0; i < 5; i++) mesh(new THREE.BoxGeometry(.04, .6, .62), dark(), g, -.4 + i * .2, .4, -.15);
      mesh(new THREE.BoxGeometry(.3, .14, .01), glowMat(0xffa020, 1.6), g, .25, .65, .16); leds(g, 3, -.25, .65, .16, .2, r); return { w: 1, d: .6 }; },
    (g) => { const p = plain(0x8a6a4a, { metal: .6, rough: .45 }); cyl(.1, .1, 1.6, p, g, -.2, .8, -.3, 10); const a = cyl(.08, .08, .8, p, g, .2, .9, -.3, 10); a.rotation.z = Math.PI / 2;
      mesh(new THREE.BoxGeometry(.26, .26, .26), steel(), g, -.2, .9, -.3); const v = mesh(new THREE.TorusGeometry(.1, .02, 6, 12), mat({ color: 0xc03020 }), g, -.2, .9, -.16); return { w: .5, d: .3 }; },
    (g, r) => { mesh(new THREE.BoxGeometry(.9, .7, .45), plain(0x3a3e46, { metal: .4 }), g, 0, .35, 0); const top = mesh(new THREE.BoxGeometry(.9, .06, .5), plain(0x2a2e34), g, 0, .74, .05); top.rotation.x = .4;
      screen(g, .5, .22, 0, .78, .17, 0x60ff90).rotation.x = -1.17; leds(g, 6, 0, .5, .226, .7, r); return { w: .9, d: .45, light: [0, .9, .4, .9, 2.2, 0x60ff90] }; },
    (g, r) => { for (let i = 0; i < 4; i++) { const c2 = cyl(.1, .1, .5, mat({ color: i % 2 ? 0xc03a20 : 0xd8a020, metalness: .4, roughness: .4 }), g, (i % 2 - .5) * .26, .25, (i > 1 ? .13 : -.13), 10); cyl(.04, .04, .06, dark(), g, c2.position.x, .53, c2.position.z, 6); } return { w: .55, d: .55 }; },
    (g, r, c) => wayDown(g, r, c, 'hatch'),
    (g, r) => { mesh(new THREE.BoxGeometry(.5, .6, .3), plain(0x4a4e44, { metal: .4 }), g, 0, .9, -.38); mesh(new THREE.BoxGeometry(.5, .04, .01), mat({ color: 0xe0b020 }), g, 0, 1.1, -.229);
      const cable = mesh(new THREE.CylinderGeometry(.02, .02, .7, 5), plain(0x101010), g, .1, .45, -.25); cable.rotation.x = .5;
      const spark = mesh(new THREE.SphereGeometry(.04, 6, 4), glowMat(0xd0f0ff, 4), g, .1, .12, -.05); spark.castShadow = false; spark.userData.spark = true;
      return { w: .5, d: .4, light: [.1, .3, 0, 1.2, 2.2, 0xb0e0ff] }; },
    (g) => { const red = mat({ color: 0xb02a20, metalness: .4, roughness: .45 }); mesh(new THREE.BoxGeometry(.6, .05, .4), red, g, 0, .7, 0); mesh(new THREE.BoxGeometry(.6, .05, .4), red, g, 0, .35, 0);
      for (const sx of [-.27, .27]) for (const sz of [-.17, .17]) cyl(.015, .015, .7, steel(), g, sx, .37, sz, 5); for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(.12, .03, .04), steel(), g, -.2 + i * .13, .74, 0); return { w: .6, d: .4 }; },
  ],
  station_hydro: [
    (g, r) => { mesh(new THREE.BoxGeometry(.9, .4, .5), plain(0x6a7078, { metal: .4 }), g, 0, .2, 0); mesh(new THREE.BoxGeometry(.84, .02, .44), plain(0x3a2a1e, { rough: 1 }), g, 0, .41, 0); add(g, 'tufts', 18, .8, .4, Math.floor(r() * 99))?.position.set(0, .41, 0); return { w: .9, d: .5 }; },
    (g, r) => { cyl(.4, .45, .2, steel(), g, 0, .1, 0, 16); const t = build('tree', Math.floor(r() * 9)); if (t) { t.scale.setScalar(.45); t.position.y = .2; g.add(t); }
      const dome = mesh(new THREE.SphereGeometry(.42, 16, 8, 0, 6.28, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xc8f0ff, transparent: true, opacity: .22, roughness: .05, depthWrite: false }), g, 0, .2, 0); dome.scale.y = 3; dome.castShadow = false; return { w: .9, d: .9 }; },
    (g) => tank(g, 0x6a9ab8, 1.4, .32, 0x60c8ff),
    (g, r) => { for (const sx of [-.4, .4]) mesh(new THREE.BoxGeometry(.04, 1.6, .04), steel(), g, sx, .8, -.3); for (const y of [.4, .9, 1.4]) { mesh(new THREE.BoxGeometry(.84, .04, .3), steel(), g, 0, y, -.3); add(g, 'tufts', 8, .7, .2, Math.floor(r() * 99))?.position.set(0, y + .02, -.3);
        const l = mesh(new THREE.BoxGeometry(.7, .02, .06), glowMat(0xe070ff, 2.4), g, 0, y + .42, -.3); l.castShadow = false; } return { w: .85, d: .35, light: [0, 1.2, 0, 1.8, 3, 0xd070ff] }; },
    (g, r) => { mesh(new THREE.BoxGeometry(.8, .9, .4), plain(0x8a9098, { metal: .3, rough: .5 }), g, 0, .45, -.25); for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) { mesh(new THREE.BoxGeometry(.16, .22, .01), plain(0xb8c0c8), g, -.28 + i * .19, .2 + k * .27, -.045); mesh(new THREE.BoxGeometry(.06, .02, .02), dark(), g, -.28 + i * .19, .26 + k * .27, -.035); } return { w: .8, d: .4 }; },
    (g, r, c) => wayDown(g, r, c, 'hatch'),
    (g, r) => robot(g, r, false, 0x5aa048),
    (g) => { mesh(new THREE.BoxGeometry(.6, .6, .5), mat({ color: 0x3a6a38, roughness: .7 }), g, 0, .3, 0); const lid = mesh(new THREE.BoxGeometry(.62, .05, .52), mat({ color: 0x2a5028, roughness: .7 }), g, 0, .63, -.05); lid.rotation.x = -.25;
      mesh(new THREE.BoxGeometry(.5, .03, .4), plain(0x3a2a18, { rough: 1 }), g, 0, .56, 0); return { w: .6, d: .5 }; },
  ],
};
