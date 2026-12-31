// @ts-nocheck
// 1920s and modern stand-ins for the dungeon sets' medieval pieces (dungeon panels 2026-12-31: the mausoleum was still
// the fantasy tomb, torches and spike chests): a casket on a bier for the sarcophagus, a marble crypt front for the
// skeleton's niche, a wreath stand for the torch stand, a bronze plaque chest for the chest, a marble column; in the
// sewer, oil drums for barrels and a steel cabinet for the valve. Builders take (g, r) and return a footprint.
import * as THREE from 'three';
import { plain, box } from '../hd2d/models.js';

const marble = () => plain(0xe6e4de, { rough: .35 }), bronze = () => plain(0x6e5a2e, { metal: .7, rough: .4 }), verd = () => plain(0x4f8a78, { metal: .3, rough: .6 });
const shadows = (g) => g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });

/** A casket on a draped bier: rounded lid, brass handles. */
export function casket(g, r) {
  const wood = plain([0x4a2c1a, 0x2a1c14, 0x6a4a30][Math.floor(r() * 3)], { rough: .35 }), cloth = plain(r() < .5 ? 0x2a2a30 : 0x5a1a20, { rough: .9 });
  box(.7, .5, 1.7, cloth, 0, .25, 0, g);
  box(.56, .34, 1.56, wood, 0, .67, 0, g);
  box(.6, .08, 1.6, wood, 0, .88, 0, g); box(.5, .06, 1.48, wood, 0, .95, 0, g);
  for (const z of [-.5, 0, .5]) for (const s of [-1, 1]) box(.03, .03, .16, bronze(), s * .3, .66, z, g);
  if (r() < .6) { const f = plain(r() < .5 ? 0xe8e0d0 : 0xb83040, { rough: .8 }); for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), f); b.position.set((r() - .5) * .3, 1.01, -.2 + (r() - .5) * .3); g.add(b); } }
  shadows(g); g.rotation.y = r() < .5 ? 0 : Math.PI / 2;
  return { w: .7, d: 1.7 };
}
/** A wall of marble crypt fronts, each with a bronze plaque and a vase. */
export function cryptFront(g, r) {
  const m = marble();
  box(1, 2.2, .3, plain(0xc8c4bc, { rough: .5 }), 0, 1.1, -.35, g);
  for (let row = 0; row < 3; row++) for (const x of [-.25, .25]) {
    box(.46, .66, .04, m, x, .4 + row * .7, -.19, g);
    box(.2, .08, .02, r() < .3 ? verd() : bronze(), x, .42 + row * .7, -.16, g);
    if (r() < .35) { const v = new THREE.Mesh(new THREE.CylinderGeometry(.03, .02, .12, 6), bronze()); v.position.set(x + .15, .64 + row * .7, -.14); g.add(v); }
  }
  shadows(g); return { w: 1, d: .4 };
}
/** A wreath on a tripod stand. */
export function wreathStand(g, r) {
  const st = bronze();
  for (const a of [0, 2.1, 4.2]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 1.3, 5), st); l.position.set(Math.cos(a) * .12, .62, Math.sin(a) * .12); l.rotation.set(Math.sin(a) * .18, 0, -Math.cos(a) * .18); g.add(l); }
  const w = new THREE.Mesh(new THREE.TorusGeometry(.26, .07, 6, 16), plain(r() < .5 ? 0x3a5a2a : 0x6a5a3a, { rough: .95 })); w.position.y = 1.32; g.add(w);
  const bow = new THREE.Mesh(new THREE.BoxGeometry(.14, .2, .03), plain(0xe8e4dc, { rough: .9 })); bow.position.set(0, 1.08, .02); g.add(bow);
  shadows(g); return { w: .6, d: .6 };
}
/** A plain marble column with a moulded base. */
export function marbleColumn(g) {
  box(.66, .18, .66, marble(), 0, .09, 0, g);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .24, 2.1, 16), marble()); c.position.y = 1.25; g.add(c);
  box(.56, .14, .56, marble(), 0, 2.36, 0, g);
  shadows(g); return { w: .7, d: .7 };
}
/** A bell hung in a heavy oak frame, its rope down through the floor (round-6 to round-10 panels: an empty bell chamber). */
export function bellFrame(g, r, eastern = false) {
  const oak = plain(eastern ? 0x7a2a22 : 0x5a3e26, { rough: .8 }), bronze = plain(0x8a6a2a, { metal: .7, rough: .4 });
  for (const s of [-1, 1]) { box(.12, 2, .12, oak, s * .6, 1, -.25, g); box(.12, 2, .12, oak, s * .6, 1, .25, g); box(.14, .1, .7, oak, s * .6, .05, 0, g); }
  box(1.36, .14, .14, oak, 0, 1.95, 0, g); box(1.36, .1, .6, oak, 0, .05, 0, g);
  const bell = new THREE.Mesh(new THREE.LatheGeometry([[0, .62], [.12, .6], [.2, .5], [.24, .3], [.3, .12], [.36, .02], [.34, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 18), bronze);
  bell.position.y = 1.18; g.add(bell);
  box(.03, 1.1, .03, plain(0xc8b890, { rough: 1 }), .18, .62, 0, g);
  shadows(g); return { w: 1.4, d: .8 };
}
/** An oil drum, painted and rusted, now and then on its side. */
export function drum(g, r) {
  const m = plain([0x2a4a7a, 0x8a3020, 0x4a5a3a, 0x6a6a68][Math.floor(r() * 4)], { metal: .5, rough: .6 });
  const d = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .86, 14), m);
  if (r() < .3) { d.rotation.z = Math.PI / 2; d.position.y = .28; } else d.position.y = .43;
  g.add(d); for (const y of [.25, .6]) if (d.rotation.z === 0) { const h = new THREE.Mesh(new THREE.TorusGeometry(.285, .015, 4, 18), m); h.rotation.x = Math.PI / 2; h.position.y = y; g.add(h); }
  shadows(g); return { w: .6, d: .6 };
}
/** A grey steel junction cabinet on the wall. */
export function cabinet(g, r) {
  box(.6, .9, .25, plain(0x7a807c, { metal: .5, rough: .5 }), 0, .9, -.3, g);
  box(.04, .1, .04, plain(0x2a2a2a), .2, .9, -.16, g);
  if (r() < .6) box(.18, .12, .01, plain(0xe0c020, { rough: .8 }), -.1, 1.15, -.17, g);
  shadows(g); return { w: .6, d: .4 };
}

/** A bronze flower vase on a marble pedestal, lilies or dried stems in it (for the brazier). */
export function flowerVase(g, r) {
  box(.4, .7, .4, marble(), 0, .35, 0, g); box(.46, .06, .46, marble(), 0, .73, 0, g);
  const v = new THREE.Mesh(new THREE.CylinderGeometry(.11, .07, .32, 12), r() < .5 ? bronze() : verd()); v.position.y = .92; g.add(v);
  const fresh = r() < .5, stem = plain(fresh ? 0x3a6a2a : 0x6a5a3a, { rough: 1 }), head = plain(fresh ? 0xf0ece0 : 0x7a5a40, { rough: .9 });
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28, t = .1 + r() * .06; const s = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .4, 4), stem); s.position.set(Math.cos(a) * t * .5, 1.24, Math.sin(a) * t * .5); s.rotation.set(Math.sin(a) * .3, 0, -Math.cos(a) * .3); g.add(s);
    const h = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), head); h.position.set(Math.cos(a) * t, 1.44, Math.sin(a) * t); g.add(h); }
  shadows(g); return { w: .5, d: .5 };
}

/** A loose, cracked floor slab, one corner sunk (for the spike trap: the trap the words call a loose slab). */
export function looseSlab(g, r) {
  const st = plain(0x8a8680, { rough: .9 }), dark = plain(0x18161a, { rough: 1 });
  box(.86, .03, .86, dark, 0, .005, 0, g);
  const a = box(.5, .05, .82, st, -.19, .02, 0, g); a.rotation.z = .05; const b = box(.32, .05, .82, st, .26, .005, 0, g); b.rotation.z = -.12; b.rotation.y = .04;
  return { w: .9, d: .9 };
}

/** A riveted steel strongbox with a brass plate (for the chest). */
export function strongbox(g, r) {
  const steel = plain(0x4a4e54, { metal: .7, rough: .45 });
  box(.6, .36, .4, steel, 0, .18, 0, g); box(.62, .06, .42, steel, 0, .39, 0, g); box(.14, .1, .02, bronze(), 0, .26, .21, g);
  for (const x of [-.27, .27]) box(.03, .38, .42, plain(0x2a2c30, { metal: .7, rough: .5 }), x, .19, 0, g);
  shadows(g); g.rotation.y = (r() - .5) * .4; return { w: .6, d: .4 };
}

/** Black bin bags and a split mattress heaped in a corner (for the rat nest: the rats still live in it). */
export function binBags(g, r) {
  const bag = plain(0x16161a, { rough: .35, metal: .1 });
  for (let i = 0; i < 4 + Math.floor(r() * 3); i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.16 + r() * .08, 8, 6), bag); b.scale.set(1, .75, 1); b.position.set((r() - .5) * .6, .12 + (i > 3 ? .18 : 0), (r() - .5) * .5); g.add(b); }
  if (r() < .5) { const m = box(.7, .1, .4, plain(0x8a7a5a, { rough: 1 }), .1, .05, .25, g); m.rotation.y = r(); }
  shadows(g); return { w: .8, d: .7 };
}

/** The period piece for a set's slot. */
export const PERIOD_PROPS = {
  dungeon_crypt: { 0: casket, 1: cryptFront, 2: wreathStand, 3: strongbox, 4: looseSlab, 6: flowerVase, 7: marbleColumn },
  dungeon_sewer: { 3: binBags, 6: cabinet, 7: drum },
};
