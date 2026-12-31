// @ts-nocheck
// Eastern (wuxia) stand-ins for the dungeon sets' European pieces (dungeon panel 2026-12-31): a lacquered coffin for the
// sarcophagus, a glazed jar for the barrel, a stele on its tortoise for the grave marker, ancestor tablets in the niches.
// Builders take (g, r, ctx) and return a footprint, as props.js's do.
import * as THREE from 'three';
import { plain, box } from '../hd2d/models.js';

const lacquer = () => plain(0x5a1a16, { rough: .45 }), black = () => plain(0x1c1414, { rough: .5 }), gold = () => plain(0xc49a4a, { metal: .6, rough: .4 });
const talisman = () => plain(0xe0c040, { rough: .9 }), stone = () => plain(0x9a968a, { rough: .95 });

/** A coffin: a heavy lacquered box, its lid swept up at the head, a yellow talisman pasted across it. */
export function coffin(g, r) {
  const L = lacquer(), q = new THREE.Group(); g.add(q);
  box(.62, .42, 1.5, L, 0, .21, 0, q);
  box(.7, .1, 1.58, L, 0, .47, 0, q);
  box(.74, .22, .14, L, 0, .5, -.76, q); box(.66, .14, .1, L, 0, .46, .78, q);   // the swept-up head, the lower foot
  box(.4, .3, .015, gold(), 0, .25, -.755, q);
  if (r() < .7) box(.12, .012, .5, talisman(), (r() - .5) * .2, .53, (r() - .5) * .3, q);
  q.rotation.y = r() < .5 ? 0 : Math.PI;
  return { w: .7, d: 1.6 };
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
  const s = stone(); box(.7, .2, .7, s, 0, .1, 0, g);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .24, 2.1, 12), plain(0x8c2a22, { rough: .5 })); c.position.y = 1.25; c.castShadow = c.receiveShadow = true; g.add(c);
  box(.56, .12, .56, plain(0x2e4a3a, { rough: .6 }), 0, 2.32, 0, g);
  return { w: .7, d: .7 };
}

/** The eastern piece for a set's slot, or null to keep the set's own. */
export const EAST_PROPS = {
  dungeon_crypt: { 0: coffin, 7: redColumn },
  dungeon_sewer: { 6: jar, 7: jar },
};
