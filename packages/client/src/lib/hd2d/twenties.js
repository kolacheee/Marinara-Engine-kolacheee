// @ts-nocheck
// The 1920s' own household and shop furniture, over the present-day kit (kits.js 'modern'): an icebox for the
// refrigerator, a wireless for the television, a gas range on legs, a brass cash register, dark wooden shop shelves with
// tins and jars. One builder each, w x d cells, front facing +z, as every kit's (Sonnet 1920s playtest, 2026-12-23: a
// rented shop was a supermarket with lit drinks coolers, a tenement had a tall white fridge).
import * as THREE from 'three';

export function twentiesPieces({ box, cyl, pl, wood, dark }) {
  const G = () => new THREE.Group(), PI = Math.PI;
  const brass = pl(0xc09a4c, { metal: .35, rough: .4 }), iron = pl(0x2c2a2a, { metal: .3, rough: .5 }), enamel = pl(0xe6e0cc, { rough: .4 }), green = pl(0x6f8a72, { rough: .45 }), black = pl(0x1a1716, { rough: .5 }), marble = pl(0xd8d2c6, { rough: .3 }), paper = pl(0xe8dcbc, { rough: .9 }), glass = pl(0xbccdc6, { rough: .1, transparent: true, opacity: .35 });
  const TINS = [0x8a2f24, 0x2f4f3a, 0xb8892e, 0x2f4660, 0xd6c49a, 0x6a3a22].map((c) => pl(c, { rough: .6 })), SWEET = [0xb83a2e, 0xd89a3a, 0x7a4a2a, 0xe0c070, 0x5a7a44].map((c) => pl(c, { rough: .6 }));
  const CLOTH = [0x4a4038, 0x6a5a48, 0x2e3440, 0x8a7a5e, 0x5a3036, 0x44503c].map((c) => pl(c, { rough: 1 })), BOOKS = [0x6a2a24, 0x2e4238, 0x2e3a54, 0x7a5a2c, 0x4a3040].map((c) => pl(c, { rough: .85 }));
  const legs = (g, W, D, h, m, z = 0, r = .03) => { for (const x of [-1, 1]) for (const s of [-1, 1]) cyl(r * .7, r, h, m, x * (W / 2 - r), h / 2, z + s * (D / 2 - r), g, 8); };
  const knob = (g, x, y, z, m = brass, r = .02) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m); b.position.set(x, y, z); g.add(b); return b; };
  const disc = (g, r, t, m, x, y, z, n = 18) => { const c = cyl(r, r, t, m, x, y, z, g, n); c.rotation.x = PI / 2; return c; };
  /** A row of goods along a shelf: tins with a paper band, packets, jars of sweets. */
  const goods = (g, W, y, z, kind, seed) => {
    const n = Math.round(W * (kind === 'books' ? 11 : 6));
    for (let i = 0; i < n; i++) { const j = (i * 7 + seed * 5) % 11, x = -W / 2 + (i + .5) * W / n; if (j === 4) continue;
      if (kind === 'books') { const h = .2 + (j % 4) * .02; box(W / n * .86, h, .2, BOOKS[(i * 3 + seed) % 5], x, y + h / 2, z, g); }
      else if (kind === 'clothes') { for (let k = 0; k < 1 + j % 3; k++) box(W / n * .84, .07, .24, CLOTH[(i + k * 2 + seed) % 6], x, y + .035 + k * .075, z, g); }
      else if (kind === 'arms') box(W / n * .8, .1 + (j % 3) * .03, .2, j % 2 ? TINS[(i + seed) % 6] : dark(), x, y + .06 + (j % 3) * .015, z, g);
      else if (j % 4 === 1) { cyl(.055, .055, .17, glass, x, y + .085, z, g, 10); cyl(.047, .047, .11, SWEET[(i + seed) % 5], x, y + .058, z, g, 10); cyl(.04, .04, .025, iron, x, y + .18, z, g, 10); }
      else if (j % 4 === 3) { const h = .16 + (j % 3) * .02; box(W / n * .72, h, .13, TINS[(i + seed * 2) % 6], x, y + h / 2, z, g); box(W / n * .74, .035, .134, paper, x, y + h * .62, z, g); }
      else { cyl(.052, .052, .15, TINS[(i * 2 + seed) % 6], x, y + .075, z, g, 10); cyl(.0535, .0535, .05, paper, x, y + .08, z, g, 10); } } };
  const P = {
    // an oak icebox: panelled doors with brass hinges and latches, the drip pan under it
    cupboard: (w, d) => { const g = G(), W = Math.min(.8, w * .74), D = d * .56, z = -d * .15, f = z + D / 2; box(W, 1.2, D, wood(), 0, .74, z, g); box(W + .06, .05, D + .05, dark(), 0, 1.36, z, g); legs(g, W, D, .14, dark(), z, .04);
      for (const [x, y, dw, dh] of [[0, 1.12, W - .1, .36], [-W * .24, .54, W * .44, .66], [W * .24, .54, W * .44, .66]]) { box(dw, dh, .03, dark(), x, y, f + .01, g); box(dw - .09, dh - .09, .025, wood(), x, y, f + .02, g); box(.07, .03, .02, brass, x + dw / 2 - .05, y, f + .04, g); for (const s of [-1, 1]) box(.05, .025, .015, brass, x - dw / 2 + .03, y + s * dh * .32, f + .03, g); }
      box(W * .6, .05, D * .6, iron, 0, .03, z + .04, g); return g; },
    // a gas range on curved legs: the oven beside the burners, a shelf over them
    stove: (w, d) => { const g = G(), W = Math.min(w * .9, 1.3), D = d * .52, z = -d * .18, f = z + D / 2; legs(g, W, D, .34, iron, z, .035); box(W, .12, D, enamel, 0, .68, z, g); box(W * .52, .03, D * .94, iron, W * .2, .76, z, g); box(W * .4, .74, D, enamel, -W * .3, .92, z, g); box(W * .32, .34, .02, green, -W * .3, 1.0, f + .012, g); box(W * .22, .02, .03, brass, -W * .3, 1.2, f + .03, g); box(W * .55, .3, D * .9, enamel, W * .2, .5, z, g); box(W * .45, .2, .02, green, W * .2, .5, f + .005, g);
      for (const x of [.06, .32]) for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.075, .014, 6, 14), black); r.rotation.x = PI / 2; r.position.set(W * x, .785, z + s * D * .22); g.add(r); } for (let i = 0; i < 4; i++) knob(g, W * (.02 + i * .11), .68, f + .02, black, .022);
      cyl(.09, .1, .13, iron, W * .32, .86, z - D * .2, g, 12); box(W * .55, .025, .16, enamel, W * .2, 1.24, z - D * .4, g); box(W * .55, .45, .02, enamel, W * .2, 1.0, z - D * .48, g); cyl(.05, .05, .9, iron, -W * .3, 1.74, z - D * .2, g, 10); return g; },
    // a sink on iron legs, its drainboard and the cloth under it
    worktop: (w, d) => { const g = G(), W = w * .94, D = d * .54, z = -d * .2; legs(g, W, D, .78, iron, z, .03); box(W, .05, D, wood(), 0, .84, z, g); box(W * .42, .17, D * .94, enamel, -W * .22, .79, z, g); box(W * .36, .02, D * .74, pl(0xb8b2a2, { rough: .4 }), -W * .22, .88, z, g); box(W, .3, .03, enamel, 0, 1.0, z - D / 2, g); for (const s of [-1, 1]) { const t = cyl(.014, .014, .15, brass, -W * .22 + s * .07, 1.0, z - D / 2 + .08, g, 8); t.rotation.x = PI / 2; knob(g, -W * .22 + s * .07, 1.04, z - D / 2 + .05, brass, .018); }
      box(W * .4, .55, .02, CLOTH[3], -W * .22, .42, z + D / 2 - .02, g); if (w > 1) { cyl(.09, .07, .1, enamel, W * .2, .92, z, g, 12); for (let i = 0; i < 4; i++) disc(g, .1, .015, marble, W * .36, .97, z - .12 + i * .04, 14); } return g; },
    // a kitchen cabinet: flour bin and glazed doors over a porcelain board, drawers under it
    dresser: (w, d) => { const g = G(), W = w * .9, D = d * .5, z = -d * .22, f = z + D / 2; box(W, .74, D, enamel, 0, .45, z, g); legs(g, W, D, .1, dark(), z, .03); box(W + .04, .04, D + .1, marble, 0, .85, z + .04, g); box(W, .72, D * .55, enamel, 0, 1.5, z - D * .2, g); box(W + .05, .05, D * .6, green, 0, 1.88, z - D * .2, g);
      const n = Math.max(2, Math.round(w * 2)); for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n, q = W / n - .05; box(q, .6, .02, green, x, 1.5, z + D * .085, g); box(q - .08, .5, .015, i % 2 ? glass : enamel, x, 1.5, z + D * .1, g); knob(g, x + q * .36, 1.4, z + D * .13); if (i % 2) for (let k = 0; k < 3; k++) box(q, .19, .02, green, x, .2 + k * .22, f + .008, g); else box(q, .63, .02, green, x, .43, f + .008, g); knob(g, x, i % 2 ? .64 : .5, f + .03); }
      for (const [x, m] of [[-.3, TINS[0]], [-.12, TINS[2]], [.2, TINS[1]]]) cyl(.06, .06, .15, m, x * W, .945, z, g, 10); return g; },
    // a wireless in its cabinet, the horn on top; nobody has a picture set yet
    sideboard: (w, d) => { const g = G(), W = w * .86, D = d * .46, z = -d * .17, f = z + D / 2; legs(g, W, D, .3, dark(), z, .035); box(W, .5, D, wood(), 0, .53, z, g); box(W + .05, .04, D + .04, dark(), 0, .8, z, g); for (const s of [-1, 1]) { box(W * .42, .38, .02, dark(), s * W * .24, .53, f + .01, g); knob(g, s * W * .06, .55, f + .03); }
      box(.62, .3, D * .7, dark(), -W * .08, .97, z, g); for (const x of [-.18, 0, .18]) { disc(g, .06, .02, black, -W * .08 + x, .98, z + D * .35 + .01); knob(g, -W * .08 + x, .98, z + D * .35 + .03, brass, .014); }
      const x = W * .32; cyl(.09, .11, .04, black, x, .84, z, g, 14); cyl(.022, .03, .22, black, x, .95, z, g, 8); const h = new THREE.Mesh(new THREE.CylinderGeometry(.19, .03, .3, 16, 1, true), pl(0x2a2422, { rough: .45 })); h.material.side = THREE.DoubleSide; h.position.set(x, 1.13, z + .08); h.rotation.x = PI * .32; h.castShadow = true; g.add(h); return g; },
    board: (w, d) => { const g = G(), z = -d / 2 + .15; box(w * .94, 1.02, .04, wood(), 0, 1.45, z, g); box(w * .86, .9, .02, pl(0x232c28, { rough: .95 }), 0, 1.45, z + .025, g); box(w * .86, .03, .08, wood(), 0, .95, z + .05, g); for (let i = 0; i < 3; i++) box(w * (.5 - i * .1), .015, .005, paper, -w * (.14 + i * .05), 1.7 - i * .14, z + .038, g); return g; },
    // -------- shops
    // an island of dark shelves, tins and jars both sides, a moulded top
    aisle: (w, d, o) => { const g = G(), W = w * .94, kind = o?.goods || 'grocer'; box(W, .12, .66, dark(), 0, .06, 0, g); box(W, 1.2, .03, wood(), 0, .72, 0, g); for (const s of [-1, 1]) box(.05, 1.26, .62, dark(), s * W / 2, .69, 0, g); box(W + .1, .05, .7, dark(), 0, 1.34, 0, g);
      for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const y = .12 + j * .4; if (j) box(W - .05, .03, .3, wood(), 0, y, s * .16, g); goods(g, W - .16, y + .015, s * .17, kind, j * 3 + (s > 0 ? 1 : 0)); } if (kind === 'grocer') { box(.34, .2, .3, wood(), -W * .25, 1.46, 0, g); for (let i = 0; i < 6; i++) { const b = knob(g, -W * .25 - .1 + (i % 3) * .1, 1.57, i < 3 ? -.06 : .07, SWEET[i % 2 ? 0 : 4], .05); b.castShadow = true; } } return g; },
    // where a later shop has its coolers: shelves to the ceiling behind a marble-topped counter of bins
    fridges: (w) => { const g = G(), W = w * .96; box(W, .84, .34, wood(), 0, .42, -.2, g); box(W + .03, .05, .42, marble, 0, .87, -.18, g); const n = w * 2; for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n; for (let k = 0; k < 2; k++) { box(W / n - .05, .34, .02, dark(), x, .24 + k * .38, -.02, g); box(.09, .025, .02, brass, x, .3 + k * .38, 0, g); } }
      box(W, 1.12, .03, dark(), 0, 1.45, -.42, g); for (let j = 0; j < 3; j++) { const y = .9 + j * .36; if (j) box(W, .03, .22, wood(), 0, y, -.31, g); goods(g, W - .1, y + .015, -.31, 'grocer', j * 2 + 3); } box(W + .06, .07, .3, dark(), 0, 2.02, -.3, g); return g; },
    // a glazed counter with a nickel-and-brass register
    till: (w) => { const g = G(), W = w * .92; box(W, .3, .56, dark(), 0, .15, 0, g); box(W, .5, .54, glass, 0, .56, 0, g); for (const s of [-1, 1]) for (const z of [-1, 1]) box(.04, .52, .04, wood(), s * (W / 2 - .02), .56, z * .26, g); box(W, .03, .48, wood(), 0, .52, 0, g); goods(g, W * .9, .31, .06, 'grocer', 2); goods(g, W * .9, .535, .06, 'arms', 5); box(W + .04, .05, .62, wood(), 0, .84, 0, g);
      const x = W * .24; box(.36, .1, .34, dark(), x, .915, 0, g); const b = box(.32, .2, .24, brass, x, 1.06, -.04, g); b.rotation.x = -.12; box(.3, .12, .06, brass, x, 1.22, -.08, g); box(.22, .07, .02, paper, x, 1.22, -.045, g); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) knob(g, x - .1 + i * .066, 1.0 + j * .05, .11 - j * .02, j % 2 ? enamel : black, .014); knob(g, x + .19, 1.05, 0, iron, .022); cyl(.05, .06, .03, dark(), -W * .3, .88, .1, g, 12); knob(g, -W * .3, .92, .1, brass, .045); return g; },
    // a talking machine on its cabinet, for the later set's jukebox and loudspeaker
    jukebox: () => { const g = G(); box(.62, .72, .46, wood(), 0, .4, 0, g); legs(g, .62, .46, .06, dark()); for (const s of [-1, 1]) { box(.26, .56, .02, dark(), s * .145, .4, .235, g); knob(g, s * .03, .42, .25); } box(.66, .05, .5, dark(), 0, .78, 0, g); cyl(.2, .2, .03, black, 0, .82, .02, g, 20); cyl(.06, .06, .035, TINS[0], 0, .822, .02, g, 12);
      const h = new THREE.Mesh(new THREE.CylinderGeometry(.34, .03, .5, 18, 1, true), brass.clone()); h.material.side = THREE.DoubleSide; h.position.set(0, 1.22, .06); h.rotation.x = PI * .3; h.castShadow = true; g.add(h); cyl(.02, .03, .24, brass, 0, .92, -.16, g, 8); return g; } };
  // a rolled-rim tub on claw feet, its taps at the head
  P.bathtub = (w, d) => { const g = G(), gg = G(), L = Math.max(w, d) * .84, B = Math.min(.68, Math.min(w, d) * .72); g.add(gg); if (d > w) gg.rotation.y = PI / 2;
    const s = new THREE.Shape(), r = B / 2, hole = new THREE.Path(), q = r - .05; s.absarc(-L / 2 + r, 0, r, PI / 2, PI * 1.5); s.absarc(L / 2 - r, 0, r, -PI / 2, PI / 2); hole.absarc(-L / 2 + r, 0, q, PI / 2, PI * 1.5); hole.absarc(L / 2 - r, 0, q, -PI / 2, PI / 2); const solid = (shape, h, y, m, k = 1) => { const b = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 10 }), m); b.rotation.x = -PI / 2; b.position.y = y; b.scale.set(k, k, 1); b.castShadow = b.receiveShadow = true; gg.add(b); };
    const full = s.clone(); solid(full, .1, .16, enamel, .9); s.holes.push(hole); solid(s, .36, .22, enamel); solid(s, .035, .57, enamel, 1.05); const inn = new THREE.Shape(hole.getPoints(10)); solid(inn, .01, .46, pl(0x8fb4b8, { rough: .15 }));
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const c = cyl(.03, .045, .18, brass, x * L * .33, .09, z * B * .3, gg, 8); c.rotation.x = z * -.25; } for (const z of [-.08, .08]) { cyl(.014, .014, .74, brass, -L / 2 - .03, .37, z, gg, 8); knob(gg, -L / 2 - .02, .76, z, brass, .03); } return g; };
  P.speaker = P.jukebox;
  // one-armed bandits in a row, where a later hall has its screens
  P.arcade = () => { const g = G(); box(.46, .76, .4, wood(), 0, .38, 0, g); box(.4, .56, .34, iron, 0, 1.04, 0, g); box(.36, .16, .02, brass, 0, 1.12, .175, g); for (let i = 0; i < 3; i++) { box(.09, .11, .02, paper, -.11 + i * .11, 1.12, .185, g); knob(g, -.11 + i * .11, 1.12, .195, SWEET[i % 2 ? 1 : 0], .026); } const t = disc(g, .2, .3, brass, 0, 1.32, 0, 20); t.scale.set(1, 1, .5); box(.24, .06, .1, brass, 0, .84, .2, g); cyl(.014, .014, .34, iron, .25, 1.16, 0, g, 8); knob(g, .25, 1.35, 0, TINS[0], .04); return g; };
  P.dancefloor = (w, d) => { const g = G(); box(w * .98, .03, d * .98, dark(), 0, .015, 0, g); for (let i = 0; i < w * 2; i++) for (let j = 0; j < d * 2; j++) { const b = box(.47, .02, .47, (i + j) % 2 ? wood() : dark(), -w / 2 + .25 + i * .5, .04, -d / 2 + .25 + j * .5, g); b.castShadow = false; } return g; };
  return P;
}
