// @ts-nocheck
// Eastern (wuxia) stand-ins for the dungeon sets' European pieces (dungeon panel 2026-12-31): a lacquered coffin for the
// sarcophagus, a glazed jar for the barrel, a stele on its tortoise for the grave marker, ancestor tablets in the niches.
// Builders take (g, r, ctx) and return a footprint, as props.js's do.
import * as THREE from 'three';
import { plain, box } from '../hd2d/models.js';

const lacquer = () => plain(0x5a1a16, { rough: .45 }), black = () => plain(0x1c1414, { rough: .5 }), gold = () => plain(0xc49a4a, { metal: .6, rough: .4 });
const talisman = () => plain(0xe0c040, { rough: .9 }), stone = () => plain(0x9a968a, { rough: .95 });

/** A coffin on a low stone plinth: tapered from a tall, wide head end to a lower foot, the lid's head swept up,
 *  lacquered dark red with a gilt end panel, a yellow talisman pasted across it now and then. */
export function coffin(g, r) {
  const L = lacquer(), q = new THREE.Group(); g.add(q);
  box(.86, .14, 1.78, plain(0x6a3e30, { rough: .95 }), 0, .07, 0, q); box(.9, .02, 1.82, plain(0x4a2c24, { rough: 1 }), 0, .145, 0, q);   // a low brick platform, not a white plinth (eastern panels: banned kit)
  const taper = (geo, k) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getZ(i) / 1.56) + .5; p.setX(i, p.getX(i) * (1 - t * .22)); p.setY(i, p.getY(i) * (1 - t * k)); } geo.computeVertexNormals(); return geo; };
  const body = new THREE.Mesh(taper(new THREE.BoxGeometry(.66, .5, 1.56), .28), L); body.position.y = .14 + .25 - .03; q.add(body);
  const lid = new THREE.Mesh(taper(new THREE.BoxGeometry(.74, .12, 1.64), .3), L); lid.position.y = .7; q.add(lid);
  const head = new THREE.Mesh(new THREE.BoxGeometry(.8, .2, .12), L); head.position.set(0, .78, -.82); head.rotation.x = -.35; q.add(head);
  box(.42, .34, .012, gold(), 0, .42, -.785, q);
  if (r() < .7) box(.1, .012, .5, talisman(), (r() - .5) * .16, .77, (r() - .5) * .3, q);
  q.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  q.rotation.y = r() < .5 ? 0 : Math.PI;
  return { w: .86, d: 1.78 };
}
/** A stoneware jar, glazed brown or celadon, with a cloth tied over its mouth. */
export function jar(g, r) {
  const col = [0x6a4a2a, 0x7a8a6a, 0x4a3a2a][Math.floor(r() * 3)], m = plain(col, { rough: .35 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 8), m); body.scale.y = 1.15; body.position.y = .34; g.add(body);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.13, .16, .12, 12), m); neck.position.y = .7; g.add(neck);
  const cloth = new THREE.Mesh(new THREE.CylinderGeometry(.16, .15, .05, 12), plain(0x8a2a22, { rough: 1 })); cloth.position.y = .78; g.add(cloth);
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { w: .6, d: .6 };
}
/** A stele: an inscribed stone slab with a rounded crown, set on a tortoise. */
export function stele(g, r) {
  const s = stone(), q = new THREE.Group(); g.add(q);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(.42, 12, 6, 0, 6.28, 0, 1.4), s); shell.scale.set(1, .45, 1.3); q.add(shell);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), s); head.position.set(0, .12, .6); q.add(head);
  box(.6, 1.3, .16, s, 0, .82, 0, q);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .16, 12, 1, false, 0, Math.PI), s); crown.rotation.set(Math.PI / 2, 0, Math.PI / 2); crown.position.y = 1.47; q.add(crown);
  for (let i = 0; i < 5; i++) box(.05, .9, .006, plain(0x5a564e, { rough: 1 }), -.18 + i * .09, .85, .083, q);
  q.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { w: .8, d: 1 };
}
/** A row of ancestor tablets on a little shelf, for a wall niche. */
export function tablets(g, r, y = .6) {
  const L = lacquer(), G = gold();
  box(.46, .03, .1, black(), 0, y, .05, g);
  for (let i = 0, n = 2 + Math.floor(r() * 2); i < n; i++) { const x = -.14 + i * .14; box(.08, .2, .025, L, x, y + .115, .05, g); box(.05, .14, .005, G, x, y + .12, .064, g); }
}

/** A red lacquered column on a stone drum, for the crypt's fluted pillar. */
export function redColumn(g, r) {
  const s = plain(0x3a3430, { rough: .8 }); box(.7, .2, .7, s, 0, .1, 0, g);   // (a dark stone base, not a white plinth: eastern round-59 panel)
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .24, 2.1, 12), plain(0x8c2a22, { rough: .5 })); c.position.y = 1.25; c.castShadow = c.receiveShadow = true; g.add(c);
  const cap = box(.36, .1, .36, plain(0x2e4a3a, { rough: .6 }), 0, 2.32, 0, g); if (cap) c.add(cap), cap.position.set(0, 1.07, 0);   // a bracket cap riding on the shaft: smaller, and cut down with it (eastern round-60 panel)
  return { w: .7, d: .7 };
}

/** A courtyard's fittings: a great water vat (eastern) or a well head, an incense burner on legs, a small tree. */
export function courtPiece(g, r, kind, east) {
  if (kind === 0) {   // the vat or the well
    const m = east ? plain(0x5a6a5a, { metal: .4, rough: .5 }) : stone();
    const v = new THREE.Mesh(new THREE.CylinderGeometry(.42, .34, .62, 16, 1, true), m); v.position.y = .31; g.add(v);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.42, .035, 6, 20), east ? plain(0x8a7a4a, { metal: .6, rough: .4 }) : stone()); rim.rotation.x = -Math.PI / 2; rim.position.y = .62; g.add(rim); v.material.side = THREE.DoubleSide;   // (a lit rim so the vat reads as a vessel, not a dark disc on the floor: eastern panels r52-54)
    const w = new THREE.Mesh(new THREE.CircleGeometry(.4, 16), plain(0x4a7078, { rough: .08 })); w.rotation.x = -Math.PI / 2; w.position.y = .24; v.add(w);   // (the water rides on the vat: cut or hidden with it, never a lone disc in the foreground)
    box(.9, .06, .9, stone(), 0, .03, 0, g);
  } else if (kind === 1) {   // incense burner
    const b = plain(0x6a5a3a, { metal: .6, rough: .45 });
    for (const [x, z] of [[-.16, -.1], [.16, -.1], [0, .18]]) box(.05, .3, .05, b, x, .15, z, g);
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(.26, 12, 6, 0, 6.28, 0, 1.7), b); bowl.rotation.x = Math.PI; bowl.position.y = .52; g.add(bowl);
    const lid = new THREE.Mesh(new THREE.ConeGeometry(.2, .3, 8), b); lid.position.y = .66; g.add(lid);
  } else {   // a small tree in a stone bed
    box(.8, .16, .8, stone(), 0, .08, 0, g);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, .9, 6), plain(0x4a3424, { rough: 1 })); t.position.y = .6; g.add(t);
    for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.28 + r() * .1, 0), plain(east ? 0x4a6a3a : 0x3e5a30, { rough: .9 })); c.position.set((r() - .5) * .4, 1.1 + r() * .3, (r() - .5) * .4); g.add(c); }
  }
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
}

/** Grave goods set out before a coffin niche: a lidded glazed jar, a bowl of offerings and a small spirit tablet. */
export function graveGoods(g, r) {
  box(.62, .22, .4, plain(0x5a1c16, { rough: .45 }), 0, .11, -.02, g);   // a low red offering table
  const j = new THREE.Group(); jar(j, r); j.scale.setScalar(.42); j.position.set(-.18, .22, -.05); g.add(j);
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(.13, .08, .08, 12), plain(0xc8c0a8, { rough: .4 })); bowl.position.set(.1, .26, .06); g.add(bowl);
  for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.045, 8, 6), plain([0xc04a2a, 0xd89a3a, 0x8a3a2a][i], { rough: .6 })); f.position.set(.1 + (i - 1) * .05, .32, .06 + (i % 2) * .03); g.add(f); }
  box(.16, .34, .05, plain(0x1e1410, { rough: .5 }), .14, .39, -.14, g); box(.06, .26, .01, plain(0xd8b048, { metal: .6, rough: .35 }), .14, .39, -.11, g); box(.22, .05, .08, plain(0x5a1c16, { rough: .5 }), .14, .245, -.14, g);   // an upright spirit tablet, black with a gilt inscription band
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { w: .6, d: .6, walk: true };
}

/** The eastern piece for a set's slot, or null to keep the set's own. */
/** A lacquered chest: dark red body on short feet, black lid band, brass corner plates and a round lock plate
 *  (eastern round-60 to 77 panels: strapped western chests in the crypts). */
export function lacquerChest(g, r) {
  const L = lacquer(), B = black(), brass = plain(0xb08a3a, { metal: .6, rough: .4 }), w = .72 + r() * .12, d = .46;
  for (const x of [-w / 2 + .05, w / 2 - .05]) for (const z of [-d / 2 + .05, d / 2 - .05]) box(.07, .06, .07, B, x, .03, z, g);
  box(w, .34, d, L, 0, .23, 0, g); box(w + .02, .08, d + .02, B, 0, .44, 0, g);
  for (const x of [-w / 2, w / 2]) for (const y of [.1, .38]) box(.012, .07, .07, brass, x, y, d / 2 - .03, g);
  const lock = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .012, 14), brass); lock.rotation.x = Math.PI / 2; lock.position.set(0, .32, d / 2 + .006); g.add(lock);
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { w: w + .04, d: d + .04 };
}
/** Woven bamboo baskets, two or three stacked and one beside, with a rope tie (eastern sewer: crates read western). */
export function basketStack(g, r) {
  const cane = () => plain([0x9a7a4a, 0x8a6a3a, 0xa88a5a][Math.floor(r() * 3)], { rough: 1 }), band = plain(0x5a4028, { rough: 1 });
  const basket = (x, y, z, rad, h) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * .82, h, 14, 1, true), cane()); m.position.set(x, y + h / 2, z); g.add(m);
    const base = new THREE.Mesh(new THREE.CircleGeometry(rad * .82, 14), cane()); base.rotation.x = -Math.PI / 2; base.position.set(x, y + .01, z); g.add(base);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(rad, .018, 5, 16), band); rim.rotation.x = Math.PI / 2; rim.position.set(x, y + h, z); g.add(rim); };
  basket(-.1, 0, 0, .24, .3); basket(-.1, .3, 0, .22, .26); if (r() < .6) basket(-.1, .56, 0, .2, .22); basket(.24, 0, .08, .17, .24);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.side = THREE.DoubleSide; } });
  return { w: .72, d: .56 };
}
/** Broken crocks and a couple of split sluice boards: the junk of an eastern drain. */
export function brokenPots(g, r) {
  const ware = [0x6a4a2a, 0x7a8a6a, 0x5a4a3a], wood = plain(0x5a4630, { rough: 1 });
  const j = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 7, 0, 6.28, 0, 2.2), plain(ware[Math.floor(r() * 3)], { rough: .4 })); j.rotation.z = 1.9; j.position.set(-.12, .17, 0); g.add(j);
  for (let k = 0; k < 6; k++) { const sh = new THREE.Mesh(new THREE.BoxGeometry(.08 + r() * .07, .02, .06 + r() * .05), plain(ware[k % 3], { rough: .4 })); sh.position.set((r() - .5) * .6, .02, (r() - .5) * .5); sh.rotation.y = r() * 3; g.add(sh); }
  for (const z of [-.12, .1]) { const b = box(.7, .04, .14, wood, .12, .06 + (z > 0 ? .05 : 0), z, g); b.rotation.y = (r() - .5) * .5; b.rotation.z = z > 0 ? .12 : 0; }
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { w: .8, d: .6 };
}

export const EAST_PROPS = {
  dungeon_crypt: { 0: coffin, 1: graveGoods, 3: lacquerChest, 7: redColumn },   // (grave goods where a western crypt leaves bones: skeletons are on the eastern ban list)
  dungeon_sewer: { 2: brokenPots, 4: basketStack, 6: jar, 7: jar },
};

/** A Buddha triad on a stepped dais (eastern round-3 panel: the main hall had no images): the seated Buddha in the
 *  middle, larger, two attendants either side, gilt, with halos and lotus seats; an offering table before them. */
export function buddhaTriad(g, r) {
  const dais = plain(0x6a2a20, { rough: .5 }), skin = gold(), robe = plain(r() < .5 ? 0xb88a3a : 0xc49a4a, { metal: .5, rough: .45 }), lotus = plain(0xd8a8a0, { rough: .6 });
  box(2.4, .2, 1.1, dais, 0, .1, 0, g); box(2.1, .2, .8, dais, 0, .3, -.05, g);
  const seated = (x, s) => {
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(.26 * s, .2 * s, .14 * s, 12), lotus); seat.position.set(x, .47 + .07 * s, -.05); g.add(seat);
    const body = new THREE.Mesh(new THREE.ConeGeometry(.24 * s, .5 * s, 12), robe); body.position.set(x, .54 + .14 * s + .25 * s, -.05); g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(.1 * s, 12, 10), skin); head.position.set(x, .54 + .14 * s + .55 * s, -.05); g.add(head);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(.045 * s, 8, 6), skin); knot.position.set(x, .54 + .14 * s + .67 * s, -.05); g.add(knot);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(.2 * s, .02 * s, 6, 20), skin); halo.position.set(x, .54 + .14 * s + .56 * s, -.14); g.add(halo);
  };
  seated(0, 1.5); seated(-.75, 1.05); seated(.75, 1.05);
  box(1.2, .06, .4, lacquer(), 0, .62, .42, g); for (const x of [-.5, .5]) box(.06, .56, .3, lacquer(), x, .32, .42, g);
  g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  return { w: 2.4, d: 1.1, light: [0, 1.4, .6, 1.8, 4, 0xffd08a] };
}
