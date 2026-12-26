// @ts-nocheck
// The 3D props of the Engine's dungeon, cave and station sets: one builder per prop slot of each set (the set's own
// eight words, shared/features/world/dungeon-map.ts DUNGEON_SETS). The way out and what reuses an HD-2D town
// model (chest, brazier, barrel, crate) is here; the rest is in props-fine.js (caves, crypts, temples) and props-station.js.
// Each builder takes (g, r, ctx) and returns { w, d, walk?, light?: [x, y, z, power, dist, colour] (local) }.
import * as THREE from 'three';
import { build, plain, M } from '../hd2d/models.js';
import { assetTexture } from '../asset-packs.js';
import { chiselled } from './forge.js';
import { FINE_PROPS, sarcophagus, kerb, grey, dressed } from './props-fine.js';
import { STATION_PROPS, hatch } from './props-station.js';
import { HOUSE_PROPS } from './props-house.js';
import { UNDER_SETS, UNDER_SLOTS } from './underground/place.js';

const owCache = {};
/** Where the 3D Overworld's textures are served from (the prototype page points it into the repo). */
export const owBase = () => globalThis.OW3D_ASSETS || '/overworld3d/';
/** A texture of the 3D Overworld's set (public/overworld3d/m), pixel-sharp and repeating. */
export function owTex(name) {
  if (owCache[name]) return owCache[name];
  const t = assetTexture(name, owBase() + 'm/' + name + '.png');
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return owCache[name] = t;
}
const mat = (o) => new THREE.MeshStandardMaterial({ roughness: .85, ...o });
const mesh = (geo, m, g, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };

/** A rock with flat faces struck off it, sitting in the ground it stands on. */
export function lump(r, m, g, x, y, z, rnd, sy = 1, det = 1) {
  const geo = chiselled(r * 1.08, 1, sy, 1, rnd, 12, r < .15 ? 2 : 3 + (det > 2 ? 1 : 0)); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) < -r * .35) p.setY(i, -r * .35);
  geo.computeVertexNormals(); const o = mesh(geo, m, g, x, y, z); o.rotation.y = rnd() * 6.28; return o;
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
    kerb(g, L.cave ? L.rockMat : dressed(L), rnd);
  } else {
    const wood = kind === 'hatch' ? plain(0x8a8f98, { metal: .6, rough: .35 }) : M('wood', { color: 0x9a7a5a });
    for (const sx of [-.2, .2]) mesh(new THREE.BoxGeometry(.05, 2.2, .05), wood, g, sx, -.5, -.3);
    for (let i = 0; i < 8; i++) mesh(new THREE.BoxGeometry(.42, .04, .04), wood, g, 0, -1.4 + i * .26, -.3);
    if (kind === 'hatch') hatch(g); else kerb(g, L.rockMat, rnd);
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

/** Props a fight's board stands on its squares beside the set's own eight (board3d SET_COVER names them): what a
 *  square of solid cover is in a place whose own props are all low (a sewer's brick pier, not a marble column). */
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
    sarc: (g) => sarcophagus(g),
    pillar: (g, r, c) => { const s = c.look.wallMat, cap = M('stone_smooth', { color: grey(.8) });
      mesh(new THREE.BoxGeometry(.66, .16, .66), cap, g, 0, .08, 0); mesh(new THREE.BoxGeometry(.5, 1.5, .5), s, g, 0, .9, 0); mesh(new THREE.BoxGeometry(.66, .14, .66), cap, g, 0, 1.69, 0);
      if (r() < .5) mesh(new THREE.BoxGeometry(.22, .14, .18), cap, g, .3, .07, .28).rotation.y = .5;   // a chip fallen at its foot
      return { w: .66, d: .66 }; },
  },
};

const PLAIN_PROPS = {
  cave_rock: {
    5: (g, r, c) => wayDown(g, r, c, 'ladder'),
    7: (g, r) => { skeletonPile(g, r); return { w: .7, d: .7, walk: true }; },
  },
  cave_ice: {
    5: (g, r, c) => wayDown(g, r, c, 'stairs'),
  },
  cave_crystal: {
    5: (g, r, c) => wayDown(g, r, c, 'stairs'),
  },
  cave_lava: {
    5: (g, r, c) => wayDown(g, r, c, 'stairs'),
    6: (g) => { add(g, 'brazier'); return { w: .5, d: .5 }; },
  },
  dungeon_crypt: {
    1: (g, r) => { skeletonPile(g, r); return { w: .7, d: .7, walk: true }; },
    3: (g) => { add(g, 'chest'); return { w: .8, d: .55, chest: true }; },
    5: (g, r, c) => wayDown(g, r, c, 'stairs'),
    6: (g) => { const br = build('brazier'); if (br) { br.rotation.z = .12; g.add(br); } return { w: .5, d: .5 }; },
  },
  dungeon_sewer: {
    4: (g) => { add(g, 'crate'); return { w: .6, d: .6 }; },
    5: (g, r, c) => ladderUp(g, r, c),
    7: (g) => { add(g, 'barrel'); return { w: .55, d: .55 }; },
  },
  dungeon_temple: {
    5: (g, r, c) => wayDown(g, r, c, 'stairs'),
    7: (g) => { add(g, 'brazier'); return { w: .5, d: .5 }; },
  },
  station_corridor: {
    5: (g, r, c) => wayDown(g, r, c, 'hatch'),
  },
  station_lab: {
    5: (g, r, c) => wayDown(g, r, c, 'hatch'),
  },
  station_engine: {
    5: (g, r, c) => wayDown(g, r, c, 'hatch'),
  },
  station_hydro: {
    5: (g, r, c) => wayDown(g, r, c, 'hatch'),
  },
};
/** Builders per set: index = prop slot (0..7; 5 is always the way out). */
export const SET_PROPS = {
  ...Object.fromEntries(Object.entries(PLAIN_PROPS).map(([set, plain]) => [set, Array.from({ length: 8 }, (_, i) => plain[i] || (FINE_PROPS[set] || STATION_PROPS[set])[i])])),
  ...HOUSE_PROPS,
};
for (const set of UNDER_SETS) SET_PROPS[set] = UNDER_SLOTS;
SET_PROPS.dungeon_sewer[5] = UNDER_SLOTS[5];
