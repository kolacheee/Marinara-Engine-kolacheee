// @ts-nocheck
// The pieces a building's captives are drawn in (shared held.ts, placed by venues.js fitHeld): a barred cage with the
// creature standing in it, a specimen tank with a sample floating in green fluid, a steel dissection table with a body
// under a stained sheet, a barred cell for a held person and a wall ring with chains. The creature is a modelled figure,
// fetched once the room stands (like a stable's horse), so the room's static merge never takes it in.
import * as THREE from 'three';

const DEAD = /\b(infected|zombies?|walkers?|biters?|shamblers?|dead|undead|ghouls?|corpses?)\b/i;
const CAGED = new Set();
/** Moves the caged dead one frame: a slow shuffle on the spot, turning now and then toward the bars. */
export function tickHeld(dt) { for (const one of CAGED) { one.t += dt; one.s.update(dt, .35); one.s.root.rotation.y = Math.sin(one.t * .4) * .6; } }
const DEAD_KINDS = ['deadtee', 'deadhood', 'deadoffice', 'deadwork', 'deadcoat'];

/** The creature in a cage: an infected from the zombie streets' figures, else the bestiary's creature of that name. */
function caged(what, seed, kit) {
  const g = new THREE.Group();
  if (DEAD.test(what || '')) {
    Promise.all([import('./folk3d/folk.js'), import('./folk3d/foes.js'), import('./folk3d/wardrobe.js')]).then(([{ Solo }, { foe }]) => {
      const s = new Solo(foe(DEAD_KINDS[seed % DEAD_KINDS.length], seed * 13 + 5), { q: .5 }); s.root.castShadow = true;
      s.update(.4 + (seed % 5) * .2, 0); s.root.rotation.y = (seed % 3 - 1) * .5; g.add(s.root);
      // (it shuffles in place with its arms out, as the dead walk, so it doesn't read as a survivor standing in a cage)
      const one = { s, t: seed % 7 }; CAGED.add(one); g.userData.dispose = () => { CAGED.delete(one); s.dispose(); };
    }).catch((e) => console.error('[held]', e));
    return g;
  }
  Promise.all([import('../board3d/casting.js'), import('./folk3d/pet.js'), import('../asset-packs.js').then((m) => m.assetPacksReady())]).then(([{ rolesFor, bodyOf }, { petSize }]) => {
    const role = rolesFor({ creature: what, name: what, kit: kit || 'high_fantasy', seed }); if (!role) return;
    const body = bodyOf(role, .35); if (!body) return; body.update(.3 + (seed % 7) * .17, 0); body.root.scale.setScalar(petSize(body, 1.1).k); g.add(body.root);
  }).catch((e) => console.error('[held]', e));
  return g;
}

export function heldPieces({ box, cyl, plain }) {
  const G = () => new THREE.Group();
  const steel = plain(0x4a4e54, { metal: .6, rough: .45 }), dark = plain(0x24262a, { metal: .5, rough: .5 }), rust = plain(0x6a4030, { rough: .8 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fe0b0, transparent: true, opacity: .32, roughness: .08, metalness: .1, depthWrite: false });
  const fluid = new THREE.MeshStandardMaterial({ color: 0x5aa86a, transparent: true, opacity: .55, roughness: .2, emissive: 0x1a4a22, emissiveIntensity: .6, depthWrite: false });
  const flesh = plain(0x8a8a6a, { rough: .9 }), gore = plain(0x5a1a18, { rough: .7 }), sheet = plain(0xc8c4b8, { rough: 1 }), stain = plain(0x6a2a22, { rough: 1 });
  const bars = (g, W, D, H) => {
    box(W, .06, D, dark, 0, .03, 0, g);   // the floor plate; the top is an open frame, so the camera sees who is inside
    for (const sz of [-1, 1]) box(W, .07, .07, dark, 0, H, sz * D / 2, g); for (const sx of [-1, 1]) box(.07, .07, D, dark, sx * W / 2, H, 0, g);
    for (let i = 1; i < 3; i++) box(.03, .03, D, steel, -W / 2 + i * W / 3, H, 0, g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.08, H, .08, dark, sx * W / 2, H / 2, sz * D / 2, g);
    const n = Math.max(3, Math.round(W / .14)), m = Math.max(3, Math.round(D / .14));
    for (let i = 1; i < n; i++) { const x = -W / 2 + i * W / n; cyl(.016, .016, H, steel, x, H / 2, D / 2, g, 6); cyl(.016, .016, H, steel, x, H / 2, -D / 2, g, 6); }
    for (let i = 1; i < m; i++) { const z = -D / 2 + i * D / m; cyl(.016, .016, H, steel, W / 2, H / 2, z, g, 6); cyl(.016, .016, H, steel, -W / 2, H / 2, z, g, 6); }
    box(W, .05, .05, dark, 0, H * .55, D / 2, g); box(.1, .14, .06, rust, W * .28, H * .55, D / 2 + .04, g);   // the cross rail and its padlock
  };
  const sample = (g, y, k) => {   // what floats in a jar: a hand, a jaw, a lump of tissue
    if (k % 3 === 0) { box(.09, .12, .04, flesh, 0, y, 0, g); for (let f = 0; f < 4; f++) box(.018, .07, .02, flesh, -.03 + f * .02, y + .09, 0, g); }
    else if (k % 3 === 1) { const j = cyl(.06, .05, .05, flesh, 0, y, 0, g, 8); j.rotation.x = 1.2; box(.1, .02, .03, plain(0xe8e0c8), 0, y + .02, .03, g); }
    else { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.07, 0), gore); m.position.set(0, y, 0); m.scale.set(1, .8, 1.2); g.add(m); }
  };
  return {
    // a creature behind bars, floor to head height, locked
    heldcage: (w, d, o) => { const g = G(), W = w * .9, D = d * .86, H = 2.05; bars(g, W, D, H); box(W * .9, .02, D * .9, stain, 0, .07, 0, g);
      const c = caged(o?.p?.what, o?.p?.seed ?? 1, o?.p?.kit); c.position.y = .06; g.add(c); return g; },
    // a glass tank on a steel base, green fluid, a sample floating in it
    heldtank: (w, d, o) => { const g = G(), k = o?.p?.seed ?? 1, r = Math.min(w, d) * .3;
      cyl(r * 1.15, r * 1.25, .5, steel, 0, .25, 0, g, 12); cyl(r * 1.15, r * 1.15, .08, dark, 0, 1.44, 0, g, 12);
      const fl = cyl(r * .96, r * .96, .8, fluid, 0, .92, 0, g, 16); fl.castShadow = false; const gl = cyl(r, r, .92, glass, 0, .96, 0, g, 16); gl.castShadow = false;
      sample(g, .9 + (k % 2) * .08, k); box(.16, .08, .02, plain(0xe8e4d8), 0, .3, r * 1.2 + .01, g); return g; },   // and its label
    // a steel table with a drain, a body under a stained sheet, a tray of tools
    heldslab: (w, d, o) => { const g = G(), L = Math.max(w, d) * .9, along = w >= d;
      const top = G(); box(L, .06, .62, steel, 0, .86, 0, top); box(L, .04, .04, dark, 0, .91, .3, top); box(L, .04, .04, dark, 0, .91, -.3, top);
      for (const sx of [-1, 1]) box(.06, .84, .06, dark, sx * (L / 2 - .12), .42, 0, top);
      box(L * .78, .12, .4, sheet, -L * .04, .95, 0, top); const head = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), flesh); head.position.set(L * .39, .98, 0); top.add(head);
      for (const [x, z] of [[-.1, .05], [.2, -.08], [-.3, -.04]]) box(.18, .015, .12, stain, x, 1.015, z, top); box(.08, .2, .08, flesh, -L * .36, .95, .14, top);   // its foot bare at the end
      box(.34, .03, .22, steel, L * .1, .12, .0, top); for (let i = 0; i < 4; i++) box(.02, .012, .14, plain(0xd8dce0, { metal: .8, rough: .2 }), L * .1 - .12 + i * .08, .14, 0, top);
      if (!along) top.rotation.y = Math.PI / 2; g.add(top); return g; },
    // a barred cell for a held person: cot, bucket, the door locked
    heldcell: (w, d, o) => { const g = G(), W = w * .94, D = d * .9, H = 2.2; bars(g, W, D, H);
      box(W * .4, .14, D * .7, plain(0x5a5a50, { rough: 1 }), -W * .26, .22, -D * .05, g); box(W * .36, .05, D * .6, plain(0x8a8470, { rough: 1 }), -W * .26, .32, -D * .05, g);   // the cot
      cyl(.11, .09, .24, rust, W * .3, .12, -D * .3, g, 8); return g; },
    // a ring in the wall with chains down to shackles on the floor
    heldchains: (w, d, o) => { const g = G(), z = -d / 2 + .06; box(.16, .16, .06, dark, 0, 1.55, z, g);
      for (const sx of [-1, 1]) { for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(.03, .01, 4, 8), steel); l.position.set(sx * (.04 + i * .025), 1.5 - i * .15, z + .06 + i * .03); l.rotation.y = i % 2 ? Math.PI / 2 : 0; g.add(l); }
        box(.1, .06, .1, dark, sx * .26, .1, z + .34, g); }
      box(.7, .02, .5, stain, 0, .011, z + .3, g); return g; },
  };
}
