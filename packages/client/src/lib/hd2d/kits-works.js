// @ts-nocheck
// The rest of a setting kit: everything the medieval interior has beyond the household (trade tools, church fittings,
// civic furniture, mills and works, stables and yards), remade for the kit's world. kits.js builds the household and
// hands its helpers here. A town in any setting is still planned as a gen2 town (parish, mill, tannery, smithy...),
// so each building keeps its job and only changes its gear: the parish is a church with a rail and an ambo, the
// smithy a gas forge, the stable a garage bay, the mill a roller mill, the tannery a row of drums and tanks.
// Props face +z (the room); their back is against the wall at -z. Sizes are in plan cells (w along x, d along z).
import * as THREE from 'three';

/** Contemporary kits (modern, cyber, space, scrap): builders by prop type. K = kits.js helpers. */
export function worksC(name, K) {
  const { P, M, box, cyl, pl, fab, met, wd, dk, white, black, glowM, scr, neon, lampAt, flame, build, fitTo } = K;
  const space = name === 'space', cyber = name === 'cyber', scrap = name === 'scrap', modern = name === 'modern';
  // machine paint: the colour every powered tool in the kit wears (green enamel, black with neon, white, rust)
  const mach = () => (K.mach ??= modern ? pl(0x5e8272, { rough: .5 }) : cyber ? pl(0x5e6272, { metal: .4, rough: .4 }) : space ? white : pl(0x7a5a3a, { metal: .3, rough: .85 }));
  const steel = () => (K.steel ??= pl(scrap ? 0x8a8278 : space ? 0xd0d6dc : 0xb8bcc2, { metal: .6, rough: .35 }));
  const rubber = () => (K.rubber ??= pl(0x1e1e22, { rough: .8 }));
  const water = () => (K.water ??= pl(0x5a88a8, { rough: .1, emissive: 0x2a4a60, ei: .3 }));
  const accent = (ei = 2) => glowM(P.glow2 || P.glow, ei);
  const bar = (g, w2, x, y, z) => { if (P.neon || P.strips) { const s = box(w2, .03, .03, accent(2.2), x, y, z, g); s.castShadow = false; } };
  const light = (g, x, y, z, c = P.glow2 || P.glow) => { const s = box(.1, .06, .02, glowM(c, 2.4), x, y, z, g); s.castShadow = false; return s; };
  const symbol = (g, s, y, z) => {   // the faith's mark on the wall: a plain cross (modern, salvage), a neon cross (cyber), a ring of light (station chapel)
    if (space) { const r = new THREE.Mesh(new THREE.TorusGeometry(.32 * s, .04 * s, 8, 28), glowM(P.glow2, 2)); r.position.set(0, y, z); g.add(r); return; }
    const m = cyber ? glowM(P.glow, 2.4) : scrap ? steel() : wd();
    box(.08 * s, 1.0 * s, .06, m, 0, y, z, g); box(.6 * s, .08 * s, .06, m, 0, y + .22 * s, z, g); };
  const chairRow = (g, n, W, z, rot = 0) => { for (let i = 0; i < n; i++) { const c = K.C.chair(); c.position.set(-W / 2 + (i + .5) * W / n, 0, z); c.rotation.y = rot; g.add(c); } };
  const wheelAt = (g, r, wdt, x, y, z) => { const t = cyl(r, r, wdt, rubber(), x, y, z, g, 14); t.rotation.z = Math.PI / 2; const hub = cyl(r * .5, r * .5, wdt + .01, steel(), x, y, z, g, 10); hub.rotation.z = Math.PI / 2; return t; };
  const bike = () => { const g = new THREE.Group(), body = space ? white : cyber ? pl(0xb0308a, { metal: .3, rough: .3 }) : scrap ? pl(0x6a5a3a, { rough: .8 }) : pl(0xa83028, { rough: .35 });   // a motorbike (a hover scooter on the station), nose to the room
    if (space) { box(.42, .12, 1.25, body, 0, .3, 0, g); box(.3, .1, .45, pl(0x3a4a5a, { rough: .6 }), 0, .41, -.2, g); box(.05, .6, .05, steel(), 0, .6, .5, g); box(.5, .04, .06, black, 0, .9, .5, g); const u = box(.36, .03, 1.1, accent(2), 0, .22, 0, g); u.castShadow = false; return g; }
    for (const z of [-.5, .5]) { const t = cyl(.28, .28, .1, rubber(), 0, .28, z, g, 16); t.rotation.z = Math.PI / 2; }
    box(.26, .28, .7, body, 0, .62, 0, g); box(.24, .1, .44, black, 0, .82, -.16, g); const f = box(.05, .6, .05, steel(), 0, .62, .44, g); f.rotation.x = -.35;
    box(.6, .04, .04, black, 0, .92, .38, g); box(.2, .22, .3, steel(), 0, .42, 0, g); box(.08, .08, .5, steel(), .14, .35, -.2, g);
    box(.3, .3, .34, body, 0, .74, .14, g); light(g, 0, .78, .6, 0xfff0d0); light(g, 0, .7, -.62, 0xff3030); return g; };

  const C = {
    // ------------------------------------------------ church
    pew: (w, d) => { const g = new THREE.Group(), W = w * .94, seat = space ? fab(0) : cyber ? dk() : wd(), fr = space ? white : scrap ? steel() : cyber ? met() : wd();
      box(W, .06, d * .42, seat, 0, .45, .02, g); box(W, .5, .05, seat, 0, .74, -d * .2, g); for (const sx of [-1, 1]) box(.05, .9, d * .5, fr, sx * W / 2, .45, -.02, g);
      box(W, .04, .14, fr, 0, .88, -d * .28, g); if (cyber) bar(g, W, 0, .1, d * .2); return g; },
    highaltar: (w, d, o) => { const g = new THREE.Group(), W = Math.min(w * .7, 2.4), z = -d * .1, body = space ? white : scrap ? steel() : cyber ? dk() : pl(0xece6da, { rough: .5 });
      box(W, .92, d * .45, body, 0, .46, z, g); box(W + .06, .04, d * .5, space ? white : wd(), 0, .94, z, g); box(W * .4, .02, d * .52, fab(1), 0, .965, z, g); box(W * .4, .5, .01, fab(1), 0, .72, z + d * .26, g);
      for (const sx of [-1, 1]) { cyl(.04, .05, .3, steel(), sx * W * .38, 1.11, z, g, 8); if (!space) flame(g, sx * W * .38, 1.29, z, .4); lampAt(g, sx * W * .38, 1.3, z); }
      symbol(g, w >= 2.5 ? 1.5 : 1.1, w >= 2.5 ? 2.4 : 1.95, -d / 2 + .06); if (space || cyber) light(g, 0, .3, z + d * .23); return g; },
    altar: (w, d, o) => C.highaltar(w, d, o),
    footpace: (w, d) => { const g = new THREE.Group(), top = space ? white : cyber ? pl(0x5a5e6c, { rough: .5 }) : scrap ? pl(0x9a9a96, { metal: .4, rough: .6 }) : pl(0xe8e2d4, { rough: .6 });
      box(w * .98, .16, d * .94, top, 0, .08, 0, g); box(.05, .03, d * .94, cyber || space ? accent(2) : steel(), w * .47, .16, 0, g); return g; },
    font: () => { const g = new THREE.Group(), b = space ? white : scrap ? steel() : M.stone; cyl(.12, .16, .8, b, 0, .4, 0, g, 10); cyl(.34, .2, .2, b, 0, .88, 0, g, 16);
      const wt = cyl(.3, .3, .02, water(), 0, .97, 0, g, 16); wt.castShadow = false; if (space || cyber) { const r = new THREE.Mesh(new THREE.TorusGeometry(.33, .02, 6, 24), accent(1.8)); r.rotation.x = Math.PI / 2; r.position.y = .98; g.add(r); } return g; },
    pulpit: () => { const g = new THREE.Group(), b = space ? white : scrap ? steel() : cyber ? dk() : wd();   // an ambo: a reading desk on a stepped platform, a microphone on a stalk
      box(1.1, .3, 1.0, M.hall, 0, .15, 0, g); box(.62, 1.0, .1, b, 0, .8, .32, g); for (const sx of [-1, 1]) box(.08, 1.0, .36, b, sx * .3, .8, .16, g); const t = box(.66, .04, .42, b, 0, 1.32, .22, g); t.rotation.x = .25;
      box(.02, .3, .02, black, .12, 1.45, .2, g); cyl(.03, .03, .06, black, .12, 1.6, .26, g, 8); if (cyber || space) bar(g, .6, 0, .32, .37); return g; },
    lectern: () => { const g = new THREE.Group(), b = space ? white : scrap ? steel() : met(); box(.36, .04, .36, b, 0, .02, 0, g); cyl(.04, .04, 1.05, b, 0, .55, 0, g, 8); const t = box(.48, .04, .36, b, 0, 1.1, 0, g); t.rotation.x = .4;
      const bk = box(.34, .03, .26, pl(0xf2ece0, { rough: .9 }), 0, 1.14, .02, g); bk.rotation.x = .4; return g; },
    rood: (w, d) => { const g = new THREE.Group(); symbol(g, 1.6, 2.6, 0); box(Math.min(w, 3), .08, .08, cyber ? met() : wd(), 0, 3.2, 0, g); for (const sx of [-.35, .35]) box(.015, .6, .015, steel(), sx, 2.9, 0, g); return g; },
    screen: (w, d) => { const g = new THREE.Group(), fr = space ? white : scrap ? steel() : cyber ? pl(0x6a6e7a, { metal: .4, rough: .4 }) : wd(), W = w;   // one bay of the chancel rail: top rail, balusters, posts at the ends
      box(W, .07, .14, fr, 0, .92, 0, g); box(W, .04, .06, fr, 0, .2, 0, g); for (const sx of [-1, 1]) box(.09, .96, .09, fr, sx * (W / 2 - .05), .48, 0, g);
      if (scrap) box(W - .1, .6, .02, M.fence, 0, .55, 0, g); else for (let i = 1; i < 5; i++) box(.035, .7, .035, fr, -W / 2 + i * W / 5, .55, 0, g);
      if (cyber || space) bar(g, W, 0, .96, .05); return g; },
    parclose: (w, d) => C.hallscreen(w, d),
    sedilia: (w, d) => { const g = new THREE.Group(); chairRow(g, 3, w * .9, -d * .1); return g; },
    stall: (w, d) => { const g = new THREE.Group(), W = w * .96, fr = space ? white : cyber ? dk() : wd(); const n = Math.max(1, Math.round(W / .62)); chairRow(g, n, W, -d * .18);
      box(W, .8, .06, fr, 0, .4, d * .3, g); const t = box(W, .04, .3, fr, 0, .82, d * .22, g); t.rotation.x = -.2; return g; },
    tomb: (w, d) => { const g = new THREE.Group(), st = space ? white : M.stone, top = scrap ? pl(0x8a8a86, { rough: .8 }) : pl(cyber ? 0x2a2c34 : 0x3a3a3e, { rough: .25 });   // a memorial: a slab on a plinth, a plate, flowers
      box(w * .8, .5, d * .6, st, 0, .25, 0, g); box(w * .84, .06, d * .64, top, 0, .53, 0, g); box(w * .3, .2, .02, scrap ? pl(0x9a7a5a, { metal: .3 }) : steel(), 0, .32, d * .3 + .01, g);
      if (scrap) { box(.04, .4, .04, steel(), -w * .2, .75, 0, g); box(.24, .04, .04, steel(), -w * .2, .85, 0, g); }
      cyl(.06, .05, .12, steel(), w * .25, .62, 0, g, 8); for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 5), pl([0xe8e4dc, 0xc84a5a, 0xe8c040][i], { rough: .8 })); f.position.set(w * .25 - .05 + i * .05, .72, (i % 2) * .04); g.add(f); }
      if (cyber || space) light(g, 0, .3, d * .31); return g; },
    image: () => { if (space || cyber) { const g = new THREE.Group(), hol = pl(P.glow2, { emissive: P.glow2, ei: 1.6, transparent: true, opacity: .45 });   // a lit plinth projecting a figure of light, a ring of LED candles
        box(.5, .7, .44, space ? white : pl(0x4a4e5a), 0, .35, -.1, g); const top = box(.42, .03, .36, accent(2), 0, .71, -.1, g); top.castShadow = false; const fg = cyl(.1, .18, .7, hol, 0, 1.1, -.1, g, 10); fg.castShadow = false; box(.36, .1, .12, hol, 0, 1.38, -.1, g).castShadow = false;
        const hd = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), hol); hd.position.set(0, 1.55, -.1); g.add(hd); for (let i = 0; i < 5; i++) { cyl(.03, .03, .08, pl(0xf2ece0), -.2 + i * .1, .74, .2, g, 8); box(.02, .03, .02, glowM(0xffc060, 2.4), -.2 + i * .1, .8, .2, g); } box(.5, .02, .16, steel(), 0, .7, .2, g); return g; }
      const g = new THREE.Group(), st = space ? white : M.stone, fig = pl(scrap ? 0x9a8a78 : space ? 0xeef0f2 : 0xe8e4dc, { rough: .6 }), robe = pl(scrap ? 0x8a6a4a : space ? 0xc8d8e8 : 0xd8d0c4, { rough: .7 });   // a statue on a plinth (welded and painted in the wastes): robe, shoulders, arms open, head; a stand of candles before it
      box(.5, .8, .44, st, 0, .4, -.1, g); cyl(.12, .2, .6, robe, 0, 1.1, -.1, g, 10); box(.42, .12, .16, robe, 0, 1.38, -.1, g); for (const sx of [-1, 1]) { const a = box(.08, .34, .08, robe, sx * .2, 1.26, -.02, g); a.rotation.x = -.5; a.rotation.z = sx * .3; }
      const hd = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), fig); hd.position.set(0, 1.55, -.1); g.add(hd);
      box(.5, .05, .24, steel(), 0, .55, .28, g); for (const sx of [-1, 1]) box(.03, .55, .03, steel(), sx * .22, .27, .28, g);
      for (let i = 0; i < 5; i++) { const x = -.2 + i * .1; cyl(.03, .03, .08 + (i % 2) * .05, pl(0xf2ece0), x, .62 + (i % 2) * .025, .28, g, 8); if (space || cyber) box(.02, .03, .02, glowM(0xffc060, 2.4), x, .68 + (i % 2) * .05, .28, g); else flame(g, x, .69 + (i % 2) * .05, .28, .22); }
      lampAt(g, 0, .75, .28); return g; },
    wallpaint: (w, d) => { const g = new THREE.Group(), W = Math.min(w * .9, 3), z = -(d || 1) / 2 + .14;   // a mural on the wall (modern, salvage) or a wall screen of light (cyber, station)
      const s = (cyber || space) && scr(W, 1.6); if (s) { box(W + .08, 1.68, .04, black, 0, 1.7, z, g); s.position.set(0, 1.7, z + .025); g.add(s); return g; }
      box(W + .1, 1.7, .03, scrap ? steel() : wd(), 0, 1.7, z, g); const cs = scrap ? [0x8a6a3a, 0x5a7a6a, 0xa84a2a, 0xc8b070, 0x4a5a6a] : [0x4a7ab0, 0xe8c060, 0xd86a4a, 0x6aaa7a, 0xf2ece0];
      for (let i = 0; i < 9; i++) { const c = cs[i % cs.length], bw = W * (.18 + (i * 37 % 5) * .05), bh = .3 + (i * 53 % 4) * .14; box(bw, bh, .02, pl(c, { rough: .95 }), -W * .38 + (i * 71 % 9) / 9 * W * .76, 1.15 + (i * 29 % 7) / 7 * 1.1, z + .02 + i * .001, g); }
      return g; },
    bellframe: (w, d) => { const g = new THREE.Group(), fr = steel(), W = Math.min(w * .8, 2.6), D = Math.min(d * .5, 1.2), H = 1.9;   // bells in a steel frame (a speaker array on the station)
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.1, H, .1, fr, sx * W / 2, H / 2, sz * D / 2, g); for (const sz of [-1, 1]) box(W + .1, .1, .1, fr, 0, H, sz * D / 2, g); box(W + .1, .12, .12, fr, 0, H + .02, 0, g);
      for (const sx of [-.25, .25]) { const x = sx * W;
        if (space) { box(.5, .6, .36, white, x, 1.3, 0, g); const r = new THREE.Mesh(new THREE.TorusGeometry(.18, .025, 6, 20), accent(2)); r.position.set(x, 1.3, .19); g.add(r); box(.3, .3, .01, pl(0x3a4048, { rough: .8 }), x, 1.3, .185, g); continue; }
        const bm = cyber ? pl(0x5a5e6a, { metal: .5, rough: .35 }) : pl(0x9aa0a8, { metal: .6, rough: .35 }); cyl(.12, .3, .5, bm, x, 1.6, 0, g, 14); cyl(.1, .1, .08, bm, x, 1.88, 0, g, 10); if (cyber) { const r = new THREE.Mesh(new THREE.TorusGeometry(.3, .02, 6, 20), accent(2.2)); r.rotation.x = Math.PI / 2; r.position.set(x, 1.36, 0); g.add(r); } }
      return g; },
    bellropes: () => null,
    pier: () => { const g = new THREE.Group(); if (scrap) { box(.12, 3.6, .4, steel(), 0, 1.8, 0, g); for (const sz of [-1, 1]) box(.36, 3.6, .04, steel(), 0, 1.8, sz * .18, g); box(.6, .2, .6, M.stone, 0, .1, 0, g); return g; }
      box(.42, 3.6, .42, space ? white : cyber ? pl(0x5a5e6c) : M.wall, 0, 1.8, 0, g); box(.5, .14, .5, space ? M.wallLow : M.stone, 0, .07, 0, g); if (P.neon || P.strips) { const r = box(.44, .05, .44, accent(2), 0, 2.6, 0, g); r.castShadow = false; } return g; },
    sbench: (w, d) => { const g = new THREE.Group(); box(w * .98, .44, d * .5, M.stone, 0, .22, -d * .2, g); box(w * .98, .05, d * .55, space ? white : wd(), 0, .465, -d * .2, g); return g; },
    laver: (w, d) => { const g = new THREE.Group(), s = steel(), W = w * .92, z = -d * .2;   // a steel wash trough on legs, taps along the back edge
      box(W, .22, d * .45, s, 0, .78, z, g); const wt = box(W * .94, .02, d * .38, water(), 0, .86, z, g); wt.castShadow = false; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .7, .05, s, sx * (W / 2 - .06), .35, z + sz * d * .18, g);
      const n = Math.max(2, Math.round(w)); for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n; box(.03, .3, .03, s, x, 1.02, z - d * .2, g); box(.03, .03, .12, s, x, 1.16, z - d * .15, g); } return g; },
    press: (w, d) => K.C.shelf(w, d),
    // ------------------------------------------------ halls: council, guild, court
    dais: (w, d) => { const g = new THREE.Group(), top = space ? white : cyber ? pl(0x5a5e6c, { rough: .5 }) : scrap ? pl(0x9a9a96, { metal: .4, rough: .6 }) : wd(); box(w * .995, .24, d * .995, top, 0, .12, 0, g);
      box(w * .995, .06, .06, space ? M.wallLow : dk(), 0, .21, d / 2 - .03, g); if (P.neon || P.strips) bar(g, w * .98, 0, .05, d / 2 + .01); return g; },
    hightable: (w, d) => { const g = new THREE.Group(), L = w * .94, D = d * .6, top = space ? white : cyber ? pl(0x1e2026, { metal: .3, rough: .25 }) : scrap ? steel() : dk();   // a conference table: slab top on two pedestals, papers, glasses, a screen
      box(L, .06, D, top, 0, .76, 0, g); for (const sx of [-1, 1]) box(.12, .72, D * .6, space ? M.wallLow : met(), sx * L * .32, .36, 0, g);
      for (let i = 0; i < Math.max(2, Math.floor(L / .7)); i++) { const x = -L / 2 + .35 + i * .7; box(.22, .01, .3, pl(0xf2f0ea), x, .795, .06, g); cyl(.03, .03, .1, pl(0xd8e8f0, { transparent: true, opacity: .5 }), x + .16, .84, -.06, g, 8); }
      const s = scr(.4, .24); if (s) { box(.44, .28, .03, black, 0, 1.0, -D / 2 + .1, g); s.position.set(0, 1.0, -D / 2 + .12); g.add(s); box(.04, .14, .04, black, 0, .84, -D / 2 + .1, g); box(.2, .02, .12, black, 0, .8, -D / 2 + .1, g); } return g; },
    chairstate: () => { const g = new THREE.Group(), c = space ? white : cyber ? fab(0) : pl(scrap ? 0x6a4a2a : 0x2a2a2e, { rough: .5 }); g.scale.setScalar(1.15);   // an executive chair: high padded back, arms, a swivel base
      box(.56, .14, .52, c, 0, .5, 0, g); box(.56, .82, .12, c, 0, .98, -.22, g); for (const sx of [-1, 1]) { box(.06, .06, .4, black, sx * .3, .7, 0, g); box(.04, .16, .04, black, sx * .3, .6, .1, g); }
      cyl(.04, .04, .4, met(), 0, .22, 0, g, 8); for (let i = 0; i < 5; i++) { const a = i * 1.257, l = box(.04, .03, .3, black, Math.sin(a) * .14, .03, Math.cos(a) * .14, g); l.rotation.y = a; } return g; },
    hallscreen: (w, d) => { const g = new THREE.Group(), fr = space ? white : cyber ? pl(0x6a6e7a, { metal: .4, rough: .4 }) : scrap ? steel() : pl(0xd8d4cc, { rough: .5 }), W = w;   // one bay of a glazed partition (sheet steel in the wastes): a solid dado, glass above, mullions
      box(W, .9, .06, scrap ? M.fence : fr, 0, .45, 0, g); if (scrap) box(W, 1.3, .03, M.fence, 0, 1.55, 0, g); else box(W, 1.3, .02, pl(0xc8dcea, { transparent: true, opacity: .3, rough: .1 }), 0, 1.55, 0, g);
      for (const sx of [-1, 1]) box(.06, 2.3, .08, fr, sx * (W / 2 - .03), 1.15, 0, g); box(.04, 1.3, .06, fr, 0, 1.55, 0, g); box(W, .08, .08, fr, 0, 2.24, 0, g); box(W, .06, .08, fr, 0, .92, 0, g);
      if (cyber || space) bar(g, W, 0, 2.2, .05); return g; },
    hanging: (w, d) => { const g = new THREE.Group(), z = -d / 2 + .16, W = Math.min(w * .9, 4);   // clear of the outer wall's depth (QC r4: sunk into it)   // banners behind the top table, or a wall screen
      const s = (cyber || space) && scr(W * .7, 1.2); if (s) { box(W * .7 + .08, 1.28, .04, black, 0, 1.9, z, g); s.position.set(0, 1.9, z + .03); g.add(s); return g; }
      const n = Math.max(2, Math.round(W / 1.1)); for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n; box(.04, .04, .6, steel(), x, 2.6, z + .3, g); box(.7, 1.5, .02, fab(i + 1), x, 1.85, z + .05, g); box(.5, .5, .01, pl(0xe8e0c8, { rough: .9 }), x, 1.95, z + .065, g); }
      return g; },
    townchest: () => { const g = new THREE.Group(), b = pl(space ? 0xd8dce2 : scrap ? 0x4a5a3a : cyber ? 0x4a4e5a : 0x5a5e66, { metal: space ? 0 : .6, rough: .45 }), door = pl(space ? 0xeef0f2 : scrap ? 0x6a7a5a : cyber ? 0x6a6e7c : 0x7a7e86, { metal: space ? 0 : .5, rough: .4 });   // a safe: heavy box, a lighter door, a dial and a handle bar
      box(.8, .9, .7, b, 0, .45, -.05, g); box(.64, .74, .03, door, -.02, .45, .31, g); box(.02, .74, .02, black, .31, .45, .325, g); const dl = cyl(.1, .1, .05, steel(), -.12, .52, .34, g, 14); dl.rotation.x = Math.PI / 2; box(.04, .03, .03, black, -.12, .6, .37, g);
      box(.04, .22, .05, steel(), .18, .45, .35, g); for (const y of [.3, .6]) box(.06, .1, .04, steel(), .3, y, .33, g); if (cyber || space) light(g, .2, .78, .33, 0x60ff90); return g; },
    tron: (w, d) => { const g = new THREE.Group(), s = steel();   // a platform scale: a floor plate, a post with a readout
      box(w * .8, .1, d * .7, pl(0x5a5e66, { metal: .5, rough: .5 }), 0, .05, 0, g); for (let i = 0; i < 5; i++) box(w * .78, .01, .02, black, 0, .105, -d * .3 + i * d * .15, g);
      box(.08, 1.2, .08, s, w * .32, .6, -d * .3, g); box(.36, .26, .12, black, w * .32, 1.3, -d * .3, g); if (scrap) { const f = cyl(.13, .13, .02, pl(0xe8e0c8, { rough: .6 }), w * .32, 1.3, -d * .3 + .07, g, 16); f.rotation.x = Math.PI / 2; box(.01, .1, .01, pl(0xc84a2a), w * .32, 1.33, -d * .3 + .085, g); return g; }
      const r = box(.26, .1, .01, glowM(0xff5a3a, 2.2), w * .32, 1.32, -d * .3 + .065, g); r.castShadow = false; return g; },
    stocks: (w, d) => { const g = new THREE.Group(), s = steel();   // a holding cell: a bar cage and a bench inside
      const W = w * .9, D = d * .8; for (let i = 0; i <= Math.round(W / .14); i++) box(.03, 2.0, .03, s, -W / 2 + i * W / Math.round(W / .14), 1.0, D / 2, g);
      for (const sx of [-1, 1]) for (let i = 0; i <= 4; i++) box(.03, 2.0, .03, s, sx * W / 2, 1.0, -D / 2 + i * D / 4, g); box(W, .06, D, s, 0, 2.0, 0, g);
      box(W * .7, .06, .36, wd(), 0, .45, -D / 2 + .25, g); for (const sx of [-1, 1]) box(.05, .44, .3, s, sx * W * .3, .22, -D / 2 + .25, g); return g; },
    bar: (w, d) => { const g = new THREE.Group(), s = steel(), belt = fab(0); const n = Math.max(2, Math.round(w / .9));   // stanchions with a belt between: the rail of the court
      for (let i = 0; i <= n; i++) { const x = -w * .47 + i * w * .94 / n; cyl(.14, .14, .03, s, x, .015, 0, g, 12); cyl(.03, .03, .95, s, x, .48, 0, g, 8); cyl(.04, .04, .05, s, x, .97, 0, g, 8); }
      box(w * .94, .06, .015, belt, 0, .9, 0, g); return g; },
    post: () => { const g = new THREE.Group(); if (scrap) { box(.2, 3.0, .2, steel(), 0, 1.5, 0, g); box(.5, .14, .5, M.stone, 0, .07, 0, g); return g; }
      box(.3, 3.0, .3, space ? white : cyber ? dk() : M.wall, 0, 1.5, 0, g); box(.42, .14, .42, M.stone, 0, .07, 0, g); if (P.neon || P.strips) { const s2 = box(.32, .04, .32, accent(1.8), 0, 2.4, 0, g); s2.castShadow = false; } return g; },
    armsrack: (w, d) => { const g = new THREE.Group(), b = pl(space ? 0xe8ecef : scrap ? 0x5a6a4a : cyber ? 0x4a4e5a : 0x8a9096, { metal: space ? 0 : .4, rough: .5 }), W = w * .9;   // a weapons locker: open steel cabinet, long arms stood in a rail, a helmet on top
      box(W, 1.9, .06, b, 0, .95, -d * .4, g); for (const sx of [-1, 1]) box(.06, 1.9, d * .4, b, sx * W / 2, .95, -d * .22, g); box(W, .06, d * .4, b, 0, 1.9, -d * .22, g); box(W, .1, d * .4, b, 0, .05, -d * .22, g);
      box(W - .1, 1.7, .02, pl(space ? 0xc8d0d8 : 0xb8bcc2, { rough: .5 }), 0, .95, -d * .36, g); box(W * .9, .04, .04, steel(), 0, .9, -d * .1, g);
      const n = Math.max(3, Math.round(W / .16)); for (let i = 0; i < n; i++) { const x = -W * .42 + i * W * .84 / n; const r = box(.05, 1.1, .08, pl(0x1e1e22, { rough: .5 }), x, .65, -d * .25, g); r.rotation.x = -.08; }
      if (cyber || space) { for (const sx of [-1, 1]) { const e = box(.02, 1.9, .02, accent(2), sx * W / 2, .95, -d * .02, g); e.castShadow = false; } }
      const hm = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), b); hm.position.set(W * .3, 1.92, -d * .22); g.add(hm); return g; },
    brazier: () => { const g = new THREE.Group();   // salvage: an oil drum fire; station: a radiant heat panel on a stand; elsewhere a patio heater
      if (scrap) { cyl(.26, .26, .8, pl(0x6a4a2a, { metal: .3, rough: .8 }), 0, .4, 0, g, 14); for (let i = 0; i < 4; i++) box(.06, .06, .02, glowM(0xff7020, 2.4), Math.cos(i * 1.57) * .26, .3, Math.sin(i * 1.57) * .26, g).rotation.y = -i * 1.57; flame(g, 0, .82, 0, .9); g.userData.fire = [0, .9, 0]; return g; }
      const s = steel(); cyl(.22, .26, .06, s, 0, .03, 0, g, 14);
      if (space) { box(.06, 1.2, .06, white, 0, .6, 0, g); box(.6, .8, .08, white, 0, 1.5, 0, g); const f = box(.5, .7, .01, glowM(0xffa070, 1.4), 0, 1.5, .045, g); f.castShadow = false; return g; }
      cyl(.05, .05, 1.8, s, 0, .9, 0, g, 8); cyl(.42, .2, .12, s, 0, 2.0, 0, g, 16); cyl(.09, .09, .5, glowM(0xff6a20, 2.4), 0, 1.68, 0, g, 10).castShadow = false; g.userData.fire = [0, 1.7, 0]; return g; },
    // ------------------------------------------------ gate, keep
    portslot: (w, d) => { const g = new THREE.Group(); box(w * .95, .02, .4, black, 0, .01, 0, g); for (let i = 0; i < Math.round(w * 4); i++) box(.03, .04, .4, steel(), -w * .45 + i * w * .9 / Math.round(w * 4), .03, 0, g); for (const sz of [-1, 1]) box(w * .96, .05, .06, pl(0xd8b030, { rough: .6 }), 0, .025, sz * .23, g); return g; },
    windlass: (w, d) => { const g = new THREE.Group(), m = mach();   // a powered winch: a motor, a gearbox, a drum of chain, the chain running down to the slot
      box(.5, .5, .5, m, -w * .3, .35, 0, g); box(.4, .4, .5, m, w * .3, .3, 0, g); const dr = cyl(.22, .22, w * .3, steel(), 0, .45, 0, g, 14); dr.rotation.z = Math.PI / 2; box(w * .9, .1, .6, dk(), 0, .05, 0, g);
      for (const sx of [-.06, .06]) box(.03, .45, .03, steel(), sx, .2, .22, g); light(g, -w * .3, .5, .26, 0x60ff90); return g; },
    murder: (w, d) => { const g = new THREE.Group(); for (let i = 0; i < 2; i++) { const x = -w * .25 + i * w * .5; box(.5, .02, .5, black, x, .01, 0, g); for (let k = 0; k < 6; k++) box(.03, .03, .5, steel(), x - .22 + k * .088, .03, 0, g); } return g; },
    grindstone: (w, d) => { const g = new THREE.Group(), m = mach();   // a bench grinder on its pedestal: the motor between two wheels, guards, a tray of water
      box(.36, .06, .36, m, 0, .03, 0, g); box(.14, .84, .14, m, 0, .45, 0, g); box(.4, .1, .3, m, 0, .9, 0, g); const mo = cyl(.13, .13, .34, m, 0, 1.08, 0, g, 12); mo.rotation.z = Math.PI / 2;
      for (const sx of [-1, 1]) { const wh = cyl(.16, .16, .05, pl(0x9a9690, { rough: 1 }), sx * .25, 1.08, 0, g, 16); wh.rotation.z = Math.PI / 2; const gd = cyl(.19, .19, .08, m, sx * .25, 1.12, -.03, g, 12); gd.rotation.z = Math.PI / 2; gd.scale.set(1, 1, .6); }
      return g; },
    well: () => { const g = new THREE.Group();   // a water tank and pump (a reclaimer on the station), a tap and a bucket
      const t = space ? white : cyber ? dk() : scrap ? pl(0x4a6a8a, { rough: .6 }) : pl(0x3a5a7a, { rough: .5 }); cyl(.38, .38, 1.4, t, 0, .7, -.1, g, 16); cyl(.39, .39, .04, steel(), 0, .5, -.1, g, 16); cyl(.39, .39, .04, steel(), 0, 1.1, -.1, g, 16);
      box(.06, .06, .4, steel(), .25, .3, .2, g); box(.06, .14, .06, steel(), .25, .24, .38, g); if (scrap) { box(.06, .6, .06, steel(), -.3, .9, .3, g); box(.3, .04, .04, steel(), -.18, 1.2, .3, g); }
      if (space || cyber) { const lv = box(.06, .8, .02, accent(1.6), -.38, .7, .1, g); lv.castShadow = false; } cyl(.14, .12, .26, scrap ? steel() : pl(0xc84a3a, { rough: .5 }), .25, .13, .45, g, 12); return g; },
    // ------------------------------------------------ mills and works
    millstones: (w, d) => { const g = new THREE.Group(), m = mach();   // a roller mill: the machine body, a hopper on top, the motor, a meal spout into a bag (a tote on the station)
      box(w * .6, .9, d * .5, m, 0, .45, -d * .1, g); const hp = cyl(w * .32, w * .1, .6, steel(), 0, 1.2, -d * .1, g, 4); hp.rotation.y = Math.PI / 4; box(.4, .4, .4, m, w * .38, .3, -d * .1, g);
      cyl(.06, .06, .5, steel(), w * .14, .5, d * .2, g, 8).rotation.x = .6;
      if (space) box(.4, .4, .4, pl(0xe8ecef, { rough: .5 }), w * .14, .2, d * .3, g); else { const sk = new THREE.Mesh(new THREE.SphereGeometry(.22, 8, 6), pl(0xe8e0cc, { rough: 1 })); sk.scale.set(1, 1.3, 1); sk.position.set(w * .14, .26, d * .3); g.add(sk); }
      light(g, -w * .2, .8, -d * .1 + d * .25 + .01, 0x60ff90); return g; },
    pitwheel: (w, d) => { const g = new THREE.Group(), m = mach(), R2 = Math.min(w, 2.4) * .4;   // the drive: a big gear in its guard, the motor driving it, a shaft into the wall
      const gr = cyl(R2, R2, .2, steel(), 0, R2 + .2, 0, g, 24); gr.rotation.x = Math.PI / 2; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; const t = box(.1, .12, .2, steel(), Math.cos(a) * R2, R2 + .2 + Math.sin(a) * R2, 0, g); t.rotation.z = a; }
      box(R2 * 2.2, R2 * 1.1, .06, pl(0xd8b030, { rough: .6 }), 0, R2 * .55 + .2, .2, g); box(.5, .5, .6, m, R2 + .4, .25, 0, g); const sh = cyl(.08, .08, d * .6, steel(), 0, R2 + .2, -d * .3, g, 8); sh.rotation.x = Math.PI / 2; return g; },
    hoist: (w, d) => { const g = new THREE.Group(), s = steel(), m = mach(), D2 = Math.min(d * .7, .8);   // a gantry: four legs, two beams, the chain hoist hanging from the middle over a pallet of bagged goods (a tote on the station)
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.1, 2.6, .1, s, sx * w * .42, 1.3, sz * D2 / 2, g); for (const sz of [-1, 1]) box(w * .9, .12, .1, s, 0, 2.6, sz * D2 / 2, g); box(.14, .2, D2 + .1, s, 0, 2.6, 0, g);
      box(.3, .3, .26, m, 0, 2.35, 0, g); for (const sx of [-.05, .05]) box(.02, 1.4, .02, s, sx, 1.5, 0, g); box(.12, .16, .06, pl(0xd8b030), 0, .78, 0, g); box(.9, .1, .9, space ? white : wd(), 0, .05, 0, g);
      if (space) { box(.7, .5, .7, pl(0xe8ecef, { rough: .5 }), 0, .35, 0, g); bar(g, .7, 0, .6, .36); return g; }
      for (let i = 0; i < 3; i++) { const sk = box(.34, .22, .5, pl(scrap ? 0x8a7a5a : 0xe8e4dc, { rough: 1 }), -.22 + i * .22, .21 + (i % 2) * .2, 0, g); sk.rotation.y = (i - 1) * .2; } return g; },
    bin: (w, d) => { const g = new THREE.Group(), b = pl(scrap ? 0x6a7a5a : cyber ? 0x5a5e6c : space ? 0xe8ecef : 0x4a7aaa, { rough: .5, metal: scrap ? .3 : 0 }), s = steel(), W = Math.min(w, d) * .8;   // a grain hopper on legs: a square bin, its sloped bottom, a chute and a gate
      box(W, .8, W, b, 0, 1.25, 0, g); const hp = cyl(W * .7, .1, .45, b, 0, .62, 0, g, 4); hp.rotation.y = Math.PI / 4; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, 1.6, .05, s, sx * (W / 2 - .03), .8, sz * (W / 2 - .03), g);
      box(.1, .2, .1, s, 0, .3, 0, g); box(W * .9, .02, W * .9, pl(0xd8b878, { rough: 1 }), 0, 1.64, 0, g); if (cyber || space) bar(g, W, 0, .86, W / 2 + .01); return g; },
    fullingstocks: (w, d) => { const g = new THREE.Group(), m = space ? white : scrap ? pl(0x8a867a, { metal: .2, rough: .9 }) : cyber ? pl(0x5a5e6c, { metal: .3, rough: .4 }) : pl(0xd8dcde, { rough: .35 });   // industrial washers: two drum machines with round doors, a control strip
      for (const sx of [-1, 1]) { const x = sx * w * .23, fz = -d * .1 + d * .3; box(w * .42, 1.1, d * .6, m, x, .55, -d * .1, g); const dr = cyl(.26, .26, .04, pl(0x2a3a4a, { rough: .2 }), x, .55, fz + .01, g, 18); dr.rotation.x = Math.PI / 2;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(.27, .03, 6, 18), cyber ? accent(2.2) : steel()); rim.position.set(x, .55, fz + .02); g.add(rim); box(w * .3, .08, .02, black, x, .96, fz + .01, g); light(g, x + w * .1, .96, fz + .025, space ? P.glow2 : 0x60ff90);
        if (scrap) for (let k = 0; k < 3; k++) box(.03, .3 + k * .1, .01, pl(0x8a5a34), x - w * .15 + k * .1, .7, fz + .005, g); }
      return g; },
    furnace: (w, d) => { const g = new THREE.Group(), hot = glowM(0xff7020, 2.6), r = Math.min(w, d) * .28;   // an induction furnace: a steel vessel, its glowing mouth, a hood on the wall over it, a panel on the floor; salvage: a brick kiln with a drum chimney
      if (scrap) { box(w * .7, 1.0, d * .6, pl(0x8a6a58, { rough: 1 }), 0, .5, -d * .1, g); box(.4, .3, .02, hot, 0, .4, -d * .1 + d * .3 + .01, g); cyl(.2, .2, 1.4, pl(0x5a5a5e, { metal: .3, rough: .8 }), 0, 1.7, -d * .2, g, 12); flame(g, 0, .45, d * .22, .8); g.userData.fire = [0, .9, .2]; return g; }
      cyl(r, r * .95, .9, mach(), 0, .45, 0, g, 16); const mo = cyl(r * .8, r * .8, .02, hot, 0, .91, 0, g, 16); mo.castShadow = false;
      box(r * 1.8, .3, r * 1.4, steel(), 0, 2.3, -d * .1, g); cyl(.1, .1, .6, steel(), 0, 2.75, -d * .1, g, 8); box(.4, .9, .3, cyber ? pl(0x464a58) : pl(0x8a8e96, { rough: .5 }), w * .36, .45, -d * .3, g); light(g, w * .36, .75, -d * .3 + .16, 0xff5a3a); g.userData.fire = [0, 1.1, 0]; return g; },
    bellows: (w, d) => { const g = new THREE.Group(), m = mach();   // a blower: the fan housing, its motor, the duct to the furnace
      const h = cyl(.35, .35, .3, m, 0, .45, 0, g, 18); h.rotation.x = Math.PI / 2; box(.3, .3, .3, m, 0, .45, -.3, g); box(.26, .26, w * .5, steel(), w * .2, .45, .1, g).rotation.y = Math.PI / 2; box(.6, .1, .6, dk(), 0, .05, 0, g); return g; },
    anvil: (w, d) => { const g = new THREE.Group(), s = steel(), a = pl(0x3e4248, { metal: .5, rough: .45 });   // an anvil on a steel stand: face, waist, feet, the horn to one side
      box(.36, .5, .36, s, 0, .25, 0, g); box(.5, .05, .5, s, 0, .025, 0, g); box(.34, .1, .26, a, 0, .55, 0, g); box(.2, .1, .16, a, 0, .65, 0, g); box(.6, .1, .2, a, -.02, .75, 0, g);
      const h = cyl(.01, .09, .26, a, .4, .75, 0, g, 8); h.rotation.z = Math.PI / 2; return g; },
    moulds: (w, d) => { const g = new THREE.Group(), s = steel(), ing = pl(cyber ? 0xc8c8d0 : 0xd8b050, { metal: .6, rough: .3 }); box(w * .9, .7, d * .6, s, 0, .35, 0, g);
      for (let i = 0; i < Math.max(3, Math.round(w * 3)); i++) { const x = -w * .4 + i * w * .8 / Math.max(3, Math.round(w * 3)); box(.14, .06, d * .4, black, x + .07, .73, 0, g); box(.1, .05, d * .34, ing, x + .07, .76, 0, g); } return g; },
    workbench: (w, d) => { const g = new THREE.Group(), s = steel(), m = mach(), L = w * .94, D = d * .62;   // a steel bench: a vice, a pegboard of tools behind it, a drawer unit
      box(L, .05, D, scrap ? wd() : s, 0, .88, -d * .1, g); box(L * .3, .8, D * .9, m, L * .3, .43, -d * .1, g); for (const sz of [-1, 1]) box(.05, .86, .05, s, -(L / 2 - .05), .43, -d * .1 + sz * (D / 2 - .05), g);
      box(.2, .12, .16, m, -L * .35, .97, -d * .1 + D / 2 - .05, g); box(L, .9, .03, pl(modern ? 0xc8a878 : 0x5a5e66, { rough: .8 }), 0, 1.5, -d / 2 + .02, g);
      for (let i = 0; i < 6; i++) { const x = -L * .4 + i * L * .16; box(.03, .26, .03, s, x, 1.55, -d / 2 + .05, g); box(.12, .05, .04, i % 2 ? pl(0xc84a2a) : m, x, 1.7, -d / 2 + .05, g); }
      bar(g, L, 0, 1.97, -d / 2 + .05); return g; },
    // ------------------------------------------------ barns, yards, stables
    sheaves: (w, d) => { const g = new THREE.Group(), nx = Math.max(1, Math.round(w * 1.2)), nz = Math.max(1, Math.round(d * 1.2));   // square bales stacked two high (slatted crop crates, greens on top, on the station)
      const m = space ? white : pl(0xd8c070, { rough: 1 }), tw = pl(0x8a6a3a, { rough: 1 });
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) for (let k = 0; k < 2; k++) { const x = -w / 2 + (i + .5) * w / nx, z = -d / 2 + (j + .5) * d / nz, bw = w / nx * .9, bd = d / nz * .9;
        if (space) { box(bw, .36, bd, m, x, .18 + k * .38, z, g); for (const y of [.08, .2]) box(bw + .01, .03, bd + .01, pl(0xa8b0b8), x, y + k * .38, z, g); if (k === 1) box(bw * .9, .06, bd * .9, pl(0x6aaa50, { rough: .9 }), x, .75, z, g); continue; }
        box(bw, .42, bd, m, x, .21 + k * .43, z, g); if (k === 1) for (const o of [-.15, .15]) box(.02, .01, bd * 1.02, tw, x + o, .85, z, g); }
      return g; },
    flails: (w, d) => { const g = new THREE.Group(), s = steel(), h = scrap ? pl(0x7a6a50, { rough: .9 }) : space ? pl(0xa8b0b8) : pl(0xc8a070, { rough: .7 }), z = -d / 2 + .1;   // a rail of yard tools on the wall: rake, shovel, broom, fork
      box(Math.min(w * .9, 1.4), .08, .06, space ? white : dk(), 0, 1.65, z, g); const tool = (x, k) => { box(.05, 1.3, .05, h, x, .95, z + .05, g);
        if (k === 0) { box(.32, .05, .06, s, x, .3, z + .06, g); for (let t = 0; t < 6; t++) box(.025, .12, .025, s, x - .14 + t * .056, .22, z + .06, g); }
        else if (k === 1) box(.24, .3, .03, s, x, .2, z + .06, g); else if (k === 2) box(.3, .14, .1, pl(0xc8302a, { rough: .8 }), x, .25, z + .07, g); else for (let t = 0; t < 4; t++) box(.025, .26, .025, s, x - .09 + t * .06, .2, z + .06, g); };
      [-.45, -.15, .15, .45].forEach((x, k) => tool(x * Math.min(w, 1.4), k)); return g; },
    cart: (w, d) => { const g = new THREE.Group(), gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; const L = Math.max(w, d) * .85, W = Math.min(w, d) * .7;   // a flatbed trolley (a hover sled on the station) with boxes
      const deck = scrap ? wd() : space ? white : pl(0x4a5e6e, { metal: .3, rough: .5 }); box(W, .08, L, deck, 0, space ? .4 : .3, 0, gg); if (!space) box(W, .9, .04, steel(), 0, .75, -L / 2, gg);
      if (space) { const u = box(W * .9, .03, L * .9, accent(1.8), 0, .32, 0, gg); u.castShadow = false; } else for (const sx of [-1, 1]) for (const z of [-L * .35, L * .35]) wheelAt(gg, .12, .06, sx * W * .42, .12, z);
      for (let i = 0; i < 2; i++) box(W * .7, .3, L * .3, pl(0xb08a5a, { rough: .95 }), 0, (space ? .44 : .34) + .15, -L * .15 + i * L * .32, gg); return g; },
    wagon: (w, d) => { const g = new THREE.Group(), gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; const L = Math.max(w, d) * .88, W = Math.min(w, d) * .72;   // a van (a rover on the station, a patched pickup in the wastes)
      const body = space ? white : cyber ? pl(0x5a5e70, { metal: .4, rough: .3 }) : scrap ? pl(0x7a6a4a, { metal: .3, rough: .8 }) : pl(0xd8dcde, { rough: .35 }), gl = pl(0x2a3a48, { rough: .15 });
      const wr = space ? .3 : .3; for (const sx of [-1, 1]) for (const z of space ? [-L * .35, 0, L * .35] : [-L * .32, L * .3]) wheelAt(gg, wr, .2, sx * (W / 2 - .05), wr, z);
      if (scrap) { box(W, .5, L, body, 0, .75, 0, gg); box(W, .55, L * .35, body, 0, 1.25, L * .12, gg); box(W * .9, .3, .02, gl, 0, 1.3, L * .3, gg); box(W + .1, .12, .08, steel(), 0, .65, L / 2, gg); for (let k = 0; k < 3; k++) box(W * .9, .02, .02, steel(), 0, 1.05, -L * .4 + k * .2, gg); return g; }
      box(W, space ? .9 : 1.2, L * .7, body, 0, (space ? .9 : 1.2) / 2 + .35, -L * .15, gg); box(W, .8, L * .3, body, 0, .75, L * .35, gg); const ws = box(W * .9, .4, .04, gl, 0, 1.25, L * .2 + .02, gg); ws.rotation.x = -.4;
      for (const sx of [-1, 1]) box(.02, .3, L * .2, gl, sx * (W / 2 + .005), 1.2, L * .25, gg); if (cyber) { const s = box(W + .02, .03, L * .7, accent(2), 0, .4, -L * .15, gg); s.castShadow = false; }
      if (space) { box(W * .6, .3, .3, steel(), 0, 1.45, -L * .2, gg); } for (const sx of [-1, 1]) light(gg, sx * W * .35, .7, L / 2 + .005, 0xfff0d0); return g; },
    horsestall: (w, d, o) => { const g = new THREE.Group();   // a parking bay: painted lines, a wheel stop, the bike in it
      box(w * .96, .01, d * .96, M.stone, 0, .005, 0, g); for (const sx of [-1, 1]) box(.06, .012, d * .9, pl(0xe8d040, { rough: .7 }), sx * w * .45, .011, 0, g); box(w * .5, .1, .14, pl(0xd8b030, { rough: .7 }), 0, .05, -d / 2 + .2, g);
      if (o && o.p && o.p.horse) { const b = bike(); b.rotation.y = 0; b.position.z = .1; g.add(b); } return g; },
    horse: () => bike(),
    lift: (w, d) => { const g = new THREE.Group(), st = steel(), dkS = pl(space ? 0x9aa2ac : cyber ? 0x3a3e48 : scrap ? 0x6a6458 : 0x8a9098, { metal: .7, rough: .3 }), z = -d / 2;   // a lift: steel-framed doors in the wall, the floor light over them, the call button beside
      box(w * .92, 2.45, .12, st, 0, 1.22, z + .06, g); for (const sx of [-1, 1]) box(w * .4, 2.1, .04, dkS, sx * (w * .2 + .01), 1.05, z + .14, g);
      const ind = box(w * .3, .1, .03, glowM(P.glow2 || 0xffb040, 2.2), 0, 2.28, z + .14, g); ind.castShadow = false; const b = box(.07, .12, .03, glowM(0xfff0d0, 2), w * .5 - .02, 1.1, z + .14, g); b.castShadow = false; return g; },
    dung: (w, d) => { const g = new THREE.Group();   // a heap of rubbish bags (sealed waste canisters on the station, scrap in the wastes)
      if (space) { for (let i = 0; i < 3; i++) { cyl(.2, .2, .6, pl(0xd8b030, { rough: .5 }), -.25 + i * .25, .3, (i % 2) * .15, g, 12); } return g; }
      if (scrap) { for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(.22, .09, 6, 14), rubber()); t.rotation.x = Math.PI / 2; t.position.set(-.25 + (i % 2) * .2, .09 + i * .17, -.1 + (i % 2) * .1); g.add(t); }
        const sh = box(.7, .02, .5, M.fence, .2, .25, .15, g); sh.rotation.z = .4; cyl(.22, .22, .6, pl(0x5a6a7a, { metal: .3, rough: .7 }), .3, .3, -.25, g, 12); box(.04, .04, .8, steel(), -.1, .05, .3, g).rotation.y = .7; return g; }
      const cs = [0x1e1e22, 0x2a2a30, 0x2a3a2a]; for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), pl(cs[i % 3], { rough: scrap ? 1 : .35, flat: scrap })); b.scale.set(1.1, .9, 1); b.position.set(((i * 37) % 7) / 10 - .3, .16 + (i > 3 ? .22 : 0), ((i * 53) % 7) / 10 - .3); b.castShadow = true; g.add(b); }
      return g; },
    garden: (w, d) => { const g = new THREE.Group(), hydro = space || cyber;   // raised beds; hydroponic trays under grow lights on the station and in the stacks
      const fr = hydro ? (space ? white : dk()) : scrap ? pl(0x7a6a50, { rough: 1 }) : wd(); const nx = Math.max(1, Math.round(w / 1.4)), nz = Math.max(1, Math.round(d / 1.4));
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = -w / 2 + (i + .5) * w / nx, z = -d / 2 + (j + .5) * d / nz, bw = w / nx * .8, bd = d / nz * .7;
        box(bw, hydro ? .7 : .3, bd, fr, x, hydro ? .35 : .15, z, g); box(bw * .94, .02, bd * .9, hydro ? pl(0x2a3a4a, { rough: .2 }) : pl(0x5a4030, { rough: 1 }), x, hydro ? .71 : .31, z, g);
        for (let k = 0; k < 6; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.08 + (k % 3) * .02, 6, 5), pl([0x5a8a48, 0x6a9a50, 0x4a7a3a][k % 3], { rough: .9 })); p.position.set(x - bw * .35 + (k % 3) * bw * .35, (hydro ? .76 : .36), z - bd * .2 + Math.floor(k / 3) * bd * .4); g.add(p); }
        if (hydro) { box(bw, .04, .08, glowM(cyber ? 0xff40c0 : 0xf0e8ff, 2.2), x, 1.6, z, g).castShadow = false; for (const sx of [-1, 1]) box(.02, .9, .02, steel(), x + sx * bw * .45, 1.15, z, g); } }
      return g; },
    // ------------------------------------------------ bakehouse, brewhouse, tannery, dyeworks, bathhouse
    peels: (w, d) => { const g = new THREE.Group(), s = steel(); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.03, 1.6, .03, s, sx * .25, .8, -d / 2 + .2 + sz * .14, g);   // a rolling rack of baking trays
      for (let i = 0; i < 8; i++) { box(.52, .015, .32, s, 0, .3 + i * .16, -d / 2 + .2, g); if (i % 2) for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 5), pl(0xc0803c, { rough: .9 })); b.scale.set(1.2, .6, 1); b.position.set(-.16 + k * .16, .33 + i * .16, -d / 2 + .2); g.add(b); } }
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(.03, .03, .04, rubber(), sx * .25, .02, -d / 2 + .2 + sz * .14, g, 8); return g; },
    copper: (w, d) => { const g = new THREE.Group(), s = steel(), r = Math.min(w, d) * .36;   // a steel kettle (the brew kettle, the bathhouse boiler): a domed vessel on legs, a flue, a gauge
      if (scrap) { cyl(r, r * .9, .7, pl(0x8a6a4a, { metal: .4, rough: .6 }), 0, .7, 0, g, 16); box(r * 2, .3, r * 2, pl(0x6a4a3a, { rough: 1 }), 0, .15, 0, g); flame(g, 0, .3, r * .9, .7); g.userData.fire = [0, .4, 0]; return g; }
      cyl(r, r, .9, s, 0, .85, 0, g, 18); const dm = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), s); dm.scale.y = .5; dm.position.y = 1.3; g.add(dm); cyl(.06, .06, 1.2, s, 0, 2.1, 0, g, 8);
      for (let i = 0; i < 3; i++) box(.05, .4, .05, s, Math.cos(i * 2.1) * r * .8, .2, Math.sin(i * 2.1) * r * .8, g); cyl(.07, .07, .03, white, 0, 1.0, r + .01, g, 12).rotation.x = Math.PI / 2; return g; },
    mashtun: (w, d) => { const g = new THREE.Group(), s = steel(), r = Math.min(w, d) * .4; cyl(r, r, 1.0, s, 0, .7, 0, g, 18); const mt = cyl(r * .95, r * .95, .02, pl(0xb89a60, { rough: 1 }), 0, 1.19, 0, g, 18); mt.castShadow = false;
      box(r * 2.1, .05, .1, s, 0, 1.4, 0, g); box(.06, .5, .06, s, 0, 1.15, 0, g); for (let i = 0; i < 3; i++) box(.06, .25, .06, s, Math.cos(i * 2.1) * r * .8, .1, Math.sin(i * 2.1) * r * .8, g); return g; },
    cooler: (w, d) => { const g = new THREE.Group(), s = steel(); box(w * .9, .2, d * .7, s, 0, .8, 0, g); const wt = box(w * .84, .02, d * .6, pl(0x7a4a20, { rough: .15 }), 0, .9, 0, g); wt.castShadow = false;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .72, .05, s, sx * w * .42, .36, sz * d * .3, g); box(.4, .5, .3, mach(), w * .25, .25, 0, g); return g; },
    tun: (w, d) => { const g = new THREE.Group(), s = steel(), r = Math.min(w, d) * .38;   // a fermenter: a tall cylinder on a cone, on three legs, a valve at the foot
      cyl(r, r, 1.4, s, 0, 1.4, 0, g, 18); cyl(r, .08, .5, s, 0, .45, 0, g, 18); const dm = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 6, 0, Math.PI * 2, 0, Math.PI / 2), s); dm.scale.y = .3; dm.position.y = 2.1; g.add(dm);
      for (let i = 0; i < 3; i++) box(.05, .9, .05, s, Math.cos(i * 2.1) * r * .9, .45, Math.sin(i * 2.1) * r * .9, g); light(g, 0, 1.3, r + .01, P.glow2 || 0x60ff90); return g; },
    kiln: (w, d) => { const g = new THREE.Group(), m = mach(); box(w * .85, 1.4, d * .7, m, 0, .7, -d * .1, g); box(w * .6, .7, .02, pl(0x2a1a10, { rough: .2, emissive: 0xff6020, ei: .6 }), 0, .8, -d * .1 + d * .35 + .01, g);   // a drying oven: an insulated cabinet, its window glowing, a dial panel
      box(w * .2, .3, .02, black, w * .3, 1.25, -d * .1 + d * .35 + .01, g); light(g, w * .3, 1.25, -d * .1 + d * .35 + .02, 0xff5a3a); return g; },
    pit: (w, d, o) => { const g = new THREE.Group(), lime = o && o.p && o.p.liquor === 'lime', s = steel();   // a tank sunk in the floor, a steel rim and grating at its edge
      box(w * .95, .1, d * .95, s, 0, .05, 0, g); const lq = box(w * .85, .02, d * .85, pl(lime ? 0xd8d4c4 : 0x5a3a1e, { rough: .25 }), 0, .09, 0, g); lq.castShadow = false; for (const sx of [-1, 1]) box(.05, .9, .05, pl(0xd8b030, { rough: .6 }), sx * w * .44, .45, d * .44, g);
      box(w * .9, .05, .05, pl(0xd8b030, { rough: .6 }), 0, .9, d * .44, g); return g; },
    fleshbeam: (w, d) => { const g = new THREE.Group(), s = steel(); box(w * .9, .05, d * .6, s, 0, .88, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .86, .05, s, sx * w * .42, .43, sz * d * .26, g);   // a stainless work table, a hide spread on it, a scraper
      box(w * .6, .02, d * .45, pl(0xb88a5a, { rough: .9 }), 0, .91, 0, g); box(.2, .03, .06, black, w * .3, .92, d * .1, g); return g; },
    barkheap: (w, d) => { const g = new THREE.Group(), cs = space ? [0xe8ecef, 0xd8dce2, 0xe8ecef] : scrap ? [0x5a6a7a, 0x6a5a48, 0x7a4a3a] : [0x2a5a8a, 0x3a3a40, 0x8a3a2a]; let k = 0;   // drums of tanning chemicals, stacked
      for (let i = 0; i < Math.max(2, Math.round(w * 1.6)); i++) for (let j = 0; j < Math.max(1, Math.round(d * 1.4)); j++) { cyl(.24, .24, .8, pl(cs[k++ % 3], { metal: .3, rough: .5 }), -w * .4 + i * .52, .4, -d * .3 + j * .52, g, 14); } return g; },
    barkmill: (w, d) => { const g = new THREE.Group(), m = mach(); const dr = cyl(.5, .5, w * .6, scrap ? pl(0x7a7a76, { metal: .4, rough: .7 }) : m, 0, .8, 0, g, 18); dr.rotation.z = Math.PI / 2;   // a drum mixer: the turning drum on its rollers, the motor
      for (const sx of [-1, 1]) { box(.1, .7, d * .6, steel(), sx * w * .35, .35, 0, g); const rg = new THREE.Mesh(new THREE.TorusGeometry(.5, .04, 6, 20), steel()); rg.rotation.y = Math.PI / 2; rg.position.set(sx * w * .2, .8, 0); g.add(rg); } box(.3, .3, .3, m, w * .42, .15, d * .3, g); return g; },
    dyevat: (w, d, o) => { const g = new THREE.Group(), s = steel(), c = [0x2a4a8a, 0x9a2a24, 0x4a6a3a, 0xc8a038][((o && o.p && o.p.x) || 0) % 4];   // a steel vat on a burner frame, dye in it
      box(w * .8, .5, d * .8, mach(), 0, .25, 0, g); cyl(w * .38, w * .36, .6, s, 0, .8, 0, g, 18); const lq = cyl(w * .35, w * .35, .02, pl(c, { rough: .2 }), 0, 1.08, 0, g, 18); lq.castShadow = false; box(.3, .06, .02, glowM(0xff7020, 2), 0, .3, d * .4 + .01, g); return g; },
    vat: (w, d) => { const g = new THREE.Group(), r = Math.min(w, d) * .42; cyl(r, r * .94, .85, pl(scrap ? 0x4a6a8a : 0x3a6a9a, { rough: .5 }), 0, .42, 0, g, 16); const lq = cyl(r * .9, r * .9, .02, pl(0x2a3a8a, { rough: .2 }), 0, .8, 0, g, 16); lq.castShadow = false; return g; },   // a plastic vat
    bathtub: (w, d) => { const g = new THREE.Group(), gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2; const L = Math.max(w, d) * .8, W = Math.min(w, d) * .6, H = .55, t = .06;   // an open tub (a galvanised stock tank in the wastes): rim walls round a basin of water, taps at one end
      const b = scrap ? pl(0x9a9a92, { metal: .4, rough: .6 }) : space ? white : pl(0xf2f2ee, { rough: .3 }); box(W, .08, L, b, 0, .04, 0, gg);
      for (const sx of [-1, 1]) box(t, H, L, b, sx * (W / 2 - t / 2), H / 2, 0, gg); for (const sz of [-1, 1]) box(W, H, t, b, 0, H / 2, sz * (L / 2 - t / 2), gg);
      const wt = box(W - 2 * t, .02, L - 2 * t, water(), 0, H * .7, 0, gg); wt.castShadow = false; box(W - 2 * t, H * .6, L - 2 * t, pl(space ? 0xc8d0d8 : 0xd8dcdc, { rough: .3 }), 0, H * .35, 0, gg);
      if (scrap) { const r = new THREE.Mesh(new THREE.TorusGeometry(.05, .02, 4, 8), steel()); r.position.set(0, H + .02, L / 2 - .1); gg.add(r); }
      else { box(.06, .22, .06, steel(), 0, H + .1, -L / 2 + .05, gg); box(.04, .04, .16, steel(), 0, H + .2, -L / 2 + .12, gg); } if (space || cyber) bar(gg, W, 0, .05, L / 2 + .01); return g; },
    washtub: (w, d) => K.C.tub(w, d),
    rack: (w, d) => { const g = new THREE.Group(), s = steel(); for (const sx of [-1, 1]) { box(.04, 1.6, .04, s, sx * w * .44, .8, 0, g); box(.04, .03, .4, s, sx * w * .44, .02, 0, g); } box(w * .92, .03, .03, s, 0, 1.6, 0, g);   // a clothes rail: garments on hangers
      for (let i = 0; i < Math.max(3, Math.round(w * 4)); i++) { const x = -w * .4 + i * w * .8 / Math.max(3, Math.round(w * 4)); box(.04, .9, .32, fab(i), x, 1.1, 0, g); } return g; },
    choppingblock: (w, d) => { const g = new THREE.Group(), s = steel(), W = w * .85, D = d * .6;   // a butcher's table: steel frame, a thick end-grain block top, a cleaver
      box(W, .16, D, pl(0xc8a070, { rough: .8 }), 0, .82, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .76, .05, s, sx * (W / 2 - .05), .38, sz * (D / 2 - .05), g); box(W - .1, .03, D - .1, s, 0, .2, 0, g);
      box(.22, .12, .02, s, W * .2, .96, .05, g); box(.14, .03, .03, black, W * .2 + .17, .93, .05, g); return g; },
    // ------------------------------------------------ cranes, mines, ropewalks
    treadwheel: (w, d) => { const g = new THREE.Group(), m = mach(), s = steel(), R2 = Math.min(w * .3, 1.0);   // an electric winch: the cable drum on its frame, the motor, a control box on a post
      for (const sx of [-1, 1]) box(.12, R2 * 2 + .4, d * .6, s, sx * w * .3, R2 + .2, 0, g); const dr = cyl(R2 * .7, R2 * .7, w * .5, m, 0, R2 + .2, 0, g, 20); dr.rotation.z = Math.PI / 2;
      for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(R2 * .72, .02, 4, 20), s); r.rotation.y = Math.PI / 2; r.position.set(-w * .2 + i * w * .08, R2 + .2, 0); g.add(r); } box(.5, .5, .5, m, w * .4, .25, 0, g);
      box(.06, 1.0, .06, s, -w * .4, .5, d * .25, g); box(.3, .4, .15, black, -w * .4, 1.1, d * .25, g); light(g, -w * .4, 1.2, d * .25 + .08, 0x60ff90); return g; },
    rope: (w, d) => { const g = new THREE.Group(), rp = scrap ? pl(0xb8a070, { rough: 1 }) : steel(); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.TorusGeometry(.3 - k * .02, .04, 6, 18), rp); c.rotation.x = Math.PI / 2; c.position.set(-w * .2, .05 + k * .07, 0); g.add(c); }
      const sp = cyl(.3, .3, .5, wd(), w * .2, .3, 0, g, 14); sp.rotation.x = Math.PI / 2; return g; },
    shaft: (w, d) => { const g = new THREE.Group(), s = steel(), y = pl(scrap ? 0x9a8030 : 0xd8b030, { rough: scrap ? .9 : .6 });   // a lift shaft: a hole behind a steel cage, the cage's gate, a light over it
      box(w * .7, .02, d * .7, black, 0, .01, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.08, 2.6, .08, y, sx * w * .38, 1.3, sz * d * .38, g); box(w * .8, .08, d * .8, y, 0, 2.6, 0, g);
      for (const sz of [-1, 1]) for (let i = 0; i < 6; i++) box(.02, 1.1, .02, s, -w * .35 + i * w * .14, .55, sz * d * .38, g); for (const sz of [-1, 1]) box(w * .76, .04, .04, s, 0, 1.1, sz * d * .38, g);
      for (const sx of [-.04, .04]) box(.02, 2.6, .02, s, sx, 1.3, 0, g); light(g, 0, 2.45, d * .4 + .01, 0xffb040); return g; },
    timber: (w, d) => { const g = new THREE.Group(), s = steel(); for (let i = 0; i < 6; i++) { const y = .07 + Math.floor(i / 3) * .2, z = -.2 + (i % 3) * .2; box(w * .92, .14, .04, s, 0, y, z, g); for (const sy of [-1, 1]) box(w * .92, .02, .14, s, 0, y + sy * .07, z, g); } return g; },   // steel I-beams in a stack
    toolrack: (w, d) => { const g = new THREE.Group(), m = mach(), s = steel(), z = -d * .44; box(w * .9, 1.1, .04, pl(modern ? 0xc8a878 : space ? 0xd8dce2 : 0x8a8e96, { rough: .8 }), 0, 1.25, z, g);   // a pegboard on the wall: a drill, a saw, a grinder, a coil of cable, a hard hat on its hook
      const dr = (x) => { box(.16, .1, .07, m, x, 1.5, z + .05, g); box(.05, .16, .06, black, x + .03, 1.38, z + .05, g); };
      dr(-w * .3); box(.34, .1, .02, s, -w * .05, 1.45, z + .04, g); box(.1, .14, .05, pl(0xc84a2a), -w * .05 - .2, 1.45, z + .05, g); const gr = cyl(.07, .07, .05, s, w * .15, 1.2, z + .05, g, 10); gr.rotation.x = Math.PI / 2; box(.14, .06, .06, m, w * .15 + .1, 1.2, z + .05, g);
      const c = new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 5, 14), pl(0xd84a2a)); c.position.set(w * .33, 1.05, z + .05); g.add(c); const hm = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), pl(0xe8c030, { rough: .5 })); hm.position.set(w * .33, 1.55, z + .1); g.add(hm); return g; },
    // ------------------------------------------------ trades
    lastbench: (w, d) => { const g = new THREE.Group(), s = steel(), m = mach(), L = w * .9;   // a cobbler's low bench: a seat, trays of nails and tools, a last on its post, the stitching machine, shoes waiting
      box(L * .45, .08, d * .5, wd(), -L * .25, .45, 0, g); for (const sx of [-1, 1]) box(.05, .44, d * .4, s, -L * .25 + sx * L * .2, .22, 0, g); box(L * .3, .04, d * .3, pl(0x5a5048), -L * .15, .5, d * .05, g);
      box(.06, .5, .06, s, -L * .02, .25, 0, g); box(.1, .06, .22, pl(0xc8a070), -L * .02, .53, 0, g); box(L * .38, .72, d * .5, m, L * .28, .36, -d * .1, g); box(.12, .3, .3, m, L * .28, .87, -d * .05, g); box(.04, .12, .04, s, L * .28, .75, .08, g);
      for (let i = 0; i < 3; i++) box(.08, .08, .2, pl(i % 2 ? 0x6a3e26 : 0x2a2a2e, { rough: .6 }), L * .18 + i * .11, .76, -d * .2, g); return g; },
    lathe: (w, d) => { const g = new THREE.Group(), m = mach(), s = steel(), L = w * .9;   // a metal lathe: the bed on two cabinets, the headstock and chuck, the tailstock, a carriage, swarf
      for (const sx of [-1, 1]) box(.4, .8, .45, m, sx * (L / 2 - .2), .4, 0, g); box(L, .12, .3, s, 0, .86, 0, g); box(.4, .4, .4, m, -L / 2 + .25, 1.12, 0, g);
      const ch = cyl(.12, .12, .1, s, -L / 2 + .5, 1.08, 0, g, 12); ch.rotation.z = Math.PI / 2; const bar2 = cyl(.04, .04, L * .4, pl(0xd8d8dc, { metal: .5, rough: .3 }), -L * .05, 1.08, 0, g, 8); bar2.rotation.z = Math.PI / 2;
      box(.24, .2, .3, m, L / 2 - .3, 1.02, 0, g); box(.26, .12, .36, s, L * .05, .98, .02, g); light(g, -L / 2 + .25, 1.2, .21, 0x60ff90); return g; },
    loom: (w, d) => { const g = new THREE.Group(), m = mach(), s = steel(), W = w * .86, D = d * .7;   // a power loom: the frame, rows of bobbins at the back, the warp to the cloth roll, the beater
      for (const sx of [-1, 1]) box(.12, 1.3, D, m, sx * W / 2, .65, 0, g); box(W, .1, .1, m, 0, 1.3, -D / 2, g);
      for (let i = 0; i < Math.round(W * 6); i++) for (const y of [1.0, 1.2]) cyl(.035, .035, .12, pl([0xa83a30, 0x3a5a98, 0xe8e0d0][i % 3], { rough: .9 }), -W / 2 + .1 + i * (W - .2) / Math.round(W * 6), y, -D / 2 + .05, g, 8);
      box(W - .2, .01, D * .7, pl(0xf0e8d8, { rough: 1 }), 0, .9, -.05, g); const cr = cyl(.1, .1, W - .2, pl(0xa83a30, { rough: .9 }), 0, .8, D / 2 - .12, g, 12); cr.rotation.z = Math.PI / 2;
      box(W - .2, .08, .06, s, 0, 1.0, .05, g); box(.3, .4, .2, black, W / 2 - .1, 1.1, D / 2, g); light(g, W / 2 - .1, 1.2, D / 2 + .11, 0x60ff90); return g; },
    forge: (w, d) => { const g = new THREE.Group(), s = steel(), m = mach(), hot = glowM(0xff6a20, 2.6);   // a gas forge on its bench (salvage: a drum forge; station: a fabricator), the extraction hood against the wall behind
      if (space) { box(w * .8, 1.2, d * .6, white, 0, .6, -d * .1, g); box(w * .5, .5, .02, pl(0x1a2a3a, { rough: .2 }), -w * .08, .75, -d * .1 + d * .3 + .01, g); const b = box(w * .4, .3, .01, glowM(0xff8a40, 2), -w * .08, .7, -d * .1 + d * .3 + .025, g); b.castShadow = false; box(w * .16, .3, .02, black, w * .3, .8, -d * .1 + d * .3 + .01, g); light(g, w * .3, .9, -d * .1 + d * .3 + .03); cyl(.08, .08, 1.2, white, -w * .3, 1.8, -d * .3, g, 8); return g; }
      box(w * .8, .75, d * .6, m, 0, .375, -.05, g);
      if (scrap) { const dr = cyl(.3, .3, .7, pl(0x6a4a2a, { metal: .3, rough: .8 }), 0, 1.05, -.05, g, 14); dr.rotation.z = Math.PI / 2; const mo = box(.36, .2, .02, hot, 0, 1.05, .26, g); mo.castShadow = false; }
      else { box(w * .45, .36, d * .4, s, -w * .1, .93, -.05, g); const mo = box(w * .22, .14, .02, hot, -w * .1, .92, -.05 + d * .2 + .01, g); mo.castShadow = false; cyl(.12, .12, .9, pl(0xd84a2a, { rough: .5 }), w * .44, .45, -d * .3, g, 10); box(.3, .04, .04, s, w * .44, .6, -d * .3 + .14, g); }   /* the gas bottle stands on the floor in its cradle (business panel r5: it sat on the forge) */
      const hd = box(w * .7, .5, d * .25, s, 0, 2.1, -d / 2 + .14, g); cyl(.12, .12, .5, s, 0, 2.6, -d / 2 + .14, g, 8);
      flame(g, -w * .1, .95, -.05 + d * .2, .4); g.userData.fire = [0, 1, 0]; return g; },
    mortar: () => { const g = new THREE.Group(), gl = pl(0xd8e8f0, { transparent: true, opacity: .45, rough: .1 }), body = space ? white : cyber ? pl(0x4a4e5a) : scrap ? steel() : pl(0xe8e8e4, { rough: .4 });   // a dispensing bench: drawers, a dark worktop, flasks, a scale, a microscope
      box(.86, .82, .5, body, 0, .41, -.05, g); for (let i = 0; i < 3; i++) box(.24, .02, .01, steel(), -.28 + i * .28, .62, .2 + .01, g); box(.9, .05, .55, black, 0, .845, -.05, g);
      for (let i = 0; i < 3; i++) { cyl(.05, .07, .16, gl, -.3 + i * .11, .95, -.15, g, 10); cyl(.05, .05, .05, pl([0x5a9a6a, 0xc84a4a, 0x4a6aaa][i]), -.3 + i * .11, .9, -.15, g, 10); }
      box(.16, .04, .14, pl(0xd8dce2, { rough: .4 }), .05, .89, .05, g); box(.1, .04, .14, black, .28, .89, 0, g); box(.04, .3, .04, black, .28, 1.02, -.05, g); cyl(.03, .03, .12, black, .28, 1.14, 0, g, 8); return g; },
    ironrack: (w, d) => { const g = new THREE.Group(), s = steel(); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, 1.5, .05, s, sx * w * .43, .75, sz * d * .26, g);   // steel shelving of bar stock, pipe and boxes
      for (const y of [.2, .7, 1.2]) { box(w * .9, .04, d * .58, s, 0, y, 0, g); for (let k = 0; k < 4; k++) { const p = cyl(.04, .04, w * .82, k % 2 ? pl(0x8a6a52, { rough: .8 }) : pl(0xa8adb4, { metal: .3, rough: .45 }), 0, y + .05, -d * .2 + k * d * .13, g, 8); p.rotation.z = Math.PI / 2; } }
      return g; },
    privy: () => { const g = new THREE.Group(), b = space ? white : scrap ? M.wall : cyber ? pl(0x3a3e4a) : pl(0x3a6aa8, { rough: .5 });   // a cubicle (a portable toilet; corrugated sheet in the wastes; a dark booth with a sign in the stacks)
      box(.9, 2.0, .9, b, 0, 1.0, 0, g); const rf = box(.98, .08, 1.0, space ? M.wallLow : scrap ? M.wall : pl(0xe8e8e4, { rough: .5 }), 0, 2.06, 0, g); if (scrap) { rf.rotation.x = .12; cyl(.06, .06, .4, steel(), .25, 2.25, -.2, g, 8); }
      box(.6, 1.7, .02, b, 0, .9, .46, g); box(.12, .05, .02, cyber ? glowM(0xff40c0, 2.4) : pl(0xc84a3a), .15, 1.3, .47, g); if (scrap) box(.08, .14, .01, black, 0, 1.55, .475, g); return g; },
    trap: () => { const g = new THREE.Group(), s = steel(); box(.9, .03, .9, pl(0x6a6e76, { metal: .4, rough: .5 }), 0, .015, 0, g); for (const z of [-.3, 0, .3]) box(.86, .035, .03, s, 0, .02, z, g); box(.2, .04, .04, s, .25, .04, 0, g); return g; },   // a steel floor hatch
    bench: (w, d) => C.workbench(w, d),
    staves: (w, d) => { const g = new THREE.Group(); for (let i = 0; i < Math.max(2, Math.round(w * 1.5)); i++) { const b = K.C.barrel(); b.position.set(-w * .35 + i * .6, 0, (i % 2) * .1); g.add(b); } return g; },   // drums waiting to be filled
    dipframe: (w, d) => { const g = new THREE.Group(), s = steel(), L = w * .9; box(L, .05, d * .5, s, 0, .9, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.04, .88, .04, s, sx * L * .45, .45, sz * d * .2, g);   // a candle-maker's bench: a wax melter, moulds, candles in rows
      cyl(.18, .18, .3, mach(), -L * .3, 1.07, 0, g, 14); for (let i = 0; i < 10; i++) cyl(.025, .025, .22, pl([0xf2ece0, 0xc84a4a, 0x4a6aaa][i % 3], { rough: .8 }), -L * .05 + (i % 5) * .1, 1.04, -.08 + Math.floor(i / 5) * .14, g, 6); return g; },
    clothshelf: (w, d) => { const g = K.C.shelf(w, d); return g; },
    cuttingtable: (w, d) => { const g = new THREE.Group(), L = w * .94, D = d * .74; box(L, .05, D, space ? white : wd(), 0, .88, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .86, .05, met(), sx * (L / 2 - .06), .43, sz * (D / 2 - .06), g);   // a cutting table: a cutting mat, a bolt unrolled, shears
      box(L * .6, .01, D * .8, pl(0x3a6a4a, { rough: .9 }), -L * .1, .91, 0, g); box(L * .4, .015, D * .7, fab(2), L * .2, .92, 0, g); const b = cyl(.08, .08, D * .8, fab(0), L * .42, .97, 0, g, 10); b.rotation.x = Math.PI / 2; box(.2, .02, .06, steel(), -L * .2, .93, .1, g); return g; },
    stack: (w, d) => { const g = new THREE.Group(); box(w * .9, 2.0, d * .9, space ? M.wallLow : M.wall, 0, 1.3, 0, g); box(w, .3, d, M.stone, 0, .15, 0, g); return g; },   // a duct riser boxed in
    coop: () => { const g = new THREE.Group(), fr = space ? white : scrap ? M.fence : cyber ? pl(0x6a6e7c) : wd(), s = steel(), mesh = pl(0xc8ccd0, { transparent: true, opacity: .55, rough: .6 });   // a hutch on four legs: a mesh front, a sloped roof
      box(.8, .06, .7, fr, 0, .35, 0, g); for (const sx of [-1, 1]) box(.05, .5, .7, fr, sx * .38, .6, 0, g); box(.8, .5, .04, fr, 0, .6, -.33, g); box(.74, .46, .01, mesh, 0, .6, .34, g); for (let i = 0; i < 8; i++) box(.012, .48, .012, s, -.35 + i * .1, .6, .35, g);
      const rf = box(.92, .05, .82, space ? M.wallLow : cyber ? pl(0x8a2a7a) : scrap ? M.wall : dk(), 0, .9, 0, g); rf.rotation.x = -.15; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .34, .05, fr, sx * .36, .17, sz * .3, g); return g; },
    sty: (w, d) => { const g = new THREE.Group(), s = steel(); for (const [x, z, ww, dd] of [[0, -d * .45, w * .9, .04], [0, d * .45, w * .9, .04], [-w * .45, 0, .04, d * .9], [w * .45, 0, .04, d * .9]]) for (const y of [.3, .65]) box(ww, .04, dd, s, x, y, z, g);   // a pen of steel hurdles
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.05, .75, .05, s, sx * w * .45, .37, sz * d * .45, g); box(w * .86, .02, d * .86, M.earth, 0, .01, 0, g); box(w * .4, .3, .3, s, -w * .2, .15, -d * .3, g); return g; },
    mountblock: (w, d) => { const g = new THREE.Group(), st = scrap ? pl(0x8a8a86, { rough: .9 }) : M.stone, y2 = pl(0xd8b030, { rough: .6 });   // concrete loading steps, the nosings painted, a rail
      for (let k = 0; k < 3; k++) { const dd = d * .8 * (3 - k) / 3; box(w * .8, .16, dd, st, 0, .08 + k * .16, -d * .4 + dd / 2, g); box(w * .8, .02, .05, y2, 0, .17 + k * .16, -d * .4 + dd - .02, g); }
      box(.04, .9, .04, steel(), w * .38, .45, -d * .2, g); box(.04, .04, d * .6, steel(), w * .38, .9, -d * .1, g); return g; },
    maltfloor: null,
    sickbed: (w, d) => { const g = new THREE.Group(), s = steel(), W = Math.min(w, d) * .62, L = Math.max(w, d) * .85, gg = new THREE.Group(); g.add(gg); if (w > d) gg.rotation.y = Math.PI / 2;
      if (scrap) { const pipe = pl(0x6a6258, { metal: .4, rough: .7 }); for (const sx of [-1, 1]) { box(.04, .04, L, pipe, sx * W / 2, .42, 0, gg); for (const sz of [-1, 1]) box(.04, .42, .04, pipe, sx * W / 2, .21, sz * (L / 2 - .04), gg); }   // a camp cot of pipe and canvas, a stained blanket, a crate for a bedside table (QC r3: hospital beds with drips)
        box(W, .04, L, pl(0x8a7a5a, { rough: 1 }), 0, .45, 0, gg); box(W * .9, .06, L * .45, pl(0x5a6a4a, { rough: 1 }), 0, .5, L * .15, gg); box(W * .5, .08, .24, pl(0xb8ae98, { rough: 1 }), 0, .51, -L / 2 + .18, gg); box(.34, .34, .3, wd(), W / 2 + .26, .17, -L / 2 + .2, gg); return g; }   // a hospital bed: steel frame on castors, rails, a drip stand and a monitor on its pole at the head
      box(W, .12, L, s, 0, .5, 0, gg); box(W - .04, .14, L - .06, pl(0xeef0f2, { rough: .9 }), 0, .63, 0, gg); box(W, .08, L * .5, pl(0x9ab8c8, { rough: .9 }), 0, .71, L * .2, gg); box(W * .6, .08, .26, white, 0, .73, -L / 2 + .2, gg);
      for (const sx of [-1, 1]) { for (const sz of [-1, 1]) { box(.04, .46, .04, s, sx * (W / 2 - .03), .25, sz * (L / 2 - .05), gg); cyl(.04, .04, .04, rubber(), sx * (W / 2 - .03), .03, sz * (L / 2 - .05), gg, 8); } box(.03, .03, L * .5, s, sx * (W / 2 + .02), .85, -L * .1, gg); }
      box(W, .5, .05, space ? white : pl(0xc8ccd0, { rough: .5 }), 0, .85, -L / 2 + .02, gg);
      for (const sx of [-1, 1]) { const x = sx * (W / 2 + .18); cyl(.12, .12, .02, s, x, .01, -L / 2 + .12, gg, 10); box(.03, 1.6, .03, s, x, .8, -L / 2 + .12, gg); }
      box(.12, .18, .03, pl(0xd8e8f0, { transparent: true, opacity: .6 }), W / 2 + .18, 1.5, -L / 2 + .12, gg); box(.3, .22, .06, black, -W / 2 - .18, 1.35, -L / 2 + .12, gg);
      const sc = scr(.26, .18) || box(.26, .18, .01, glowM(0x60ff90, 1.2), 0, 0, 0); sc.position.set(-W / 2 - .18, 1.35, -L / 2 + .155); gg.add(sc); return g; },
    bucket: () => { const g = new THREE.Group(); cyl(.17, .14, .32, pl(scrap ? 0x7a7a72 : cyber ? 0x2a2c34 : space ? 0xd8dce2 : 0x3a7ab8, { rough: .5, metal: scrap ? .4 : 0 }), 0, .16, 0, g, 12); const w = cyl(.15, .15, .01, water(), 0, .29, 0, g, 12); w.castShadow = false; return g; },
    hatch: (w, d, o) => { const g = new THREE.Group(), top = cyber ? pl(0x2a2c34, { metal: .3, rough: .25 }) : space ? white : scrap ? steel() : dk();   // a bar: counter, a tap tower, glasses, a back bar of bottles on the wall
      box(w * .9, 1.0, d * .4, cyber ? pl(0x4a4e5a) : scrap ? M.fence : wd(), 0, .5, d * .05, g); box(w * .94, .06, d * .5, top, 0, 1.03, d * .05, g);
      box(.08, .36, .08, steel(), -w * .15, 1.24, d * .05, g); box(.34, .06, .08, steel(), -w * .15, 1.42, d * .05, g); for (let i = 0; i < 3; i++) box(.04, .14, .04, pl([0xc84a2a, 0x2a4a8a, 0xd8b030][i]), -w * .15 - .12 + i * .12, 1.33, d * .05 + .04, g);
      for (let i = 0; i < 3; i++) cyl(.035, .03, .12, pl(0xd8e8f0, { transparent: true, opacity: .5 }), w * .15 + i * .1, 1.12, d * .1, g, 8);
      const z = -d / 2 + .06; box(w * .9, 1.2, .04, cyber ? pl(0x3a3e4a) : scrap ? M.fence : dk(), 0, 1.5, z, g); for (const y of [1.25, 1.65]) { box(w * .9, .04, .2, top, 0, y, z + .1, g); for (let i = 0; i < 8; i++) cyl(.03, .035, .22, pl([0x3a5a2a, 0x6a2a1a, 0xc8b060, 0x2a2a3a][(i + (y > 1.5 ? 2 : 0)) % 4], { rough: .3 }), -w * .4 + i * w * .11, y + .13, z + .1, g, 8); }
      bar(g, w * .9, 0, .05, d * .26); if (cyber) bar(g, w * .9, 0, 1.9, z + .05); return g; },
    tenter: (w, d, o) => { const g = new THREE.Group(), fr = scrap ? steel() : space ? white : met(), cl = pl([0x2a4a8a, 0x9a2a24, 0x4a6a3a][((o && o.p && o.p.x) || 0) % 3], { rough: 1 }), W = w * .94;   // a drying frame: two posts, top and bottom rails, the cloth stretched between on clips
      for (const sx of [-1, 1]) box(.06, 1.5, .06, fr, sx * W / 2, .75, 0, g); for (const y of [.35, 1.45]) box(W, .05, .05, fr, 0, y, 0, g); box(W - .12, 1.0, .01, cl, 0, .9, 0, g);
      for (let i = 0; i < Math.round(W * 4); i++) for (const y of [.4, 1.4]) box(.03, .05, .03, steel(), -W / 2 + .12 + i * (W - .24) / Math.max(1, Math.round(W * 4) - 1), y, .01, g); return g; },
    hides: (w, d) => { const g = new THREE.Group(), fr = scrap ? steel() : space ? white : met(), W = Math.max(w, d) * .9, gg = new THREE.Group(); g.add(gg); if (d > w) gg.rotation.y = Math.PI / 2;   // hides draped over a rail to dry
      for (const sx of [-1, 1]) box(.06, 1.3, .06, fr, sx * W / 2, .65, 0, gg); box(W, .05, .05, fr, 0, 1.3, 0, gg); const n = Math.max(2, Math.round(W / .6));
      for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n, c = pl([0xb88a5a, 0x9a6a40, 0xc8a07a][i % 3], { rough: .9 }); for (const sz of [-1, 1]) { const h = box(W / n * .8, .7 - (i % 2) * .15, .02, c, x, .95 - (i % 2) * .07, sz * .06, gg); h.rotation.x = sz * .12; } }
      return g; },
  };
  return C;
}
const NO_EDGE = new Set(['footpace', 'dais', 'trap', 'murder', 'portslot', 'rood', 'wallpaint', 'hanging', 'oreheap', 'charcoal', 'slag', 'threshfloor', 'horse', 'pier', 'post', 'screen', 'hallscreen', 'parclose', 'bellropes']);
// a thin glowing strip along the bottom of a prop's front face
function edge(g) { const b = new THREE.Box3().setFromObject(g); if (b.isEmpty()) return; const W = (b.max.x - b.min.x) * .9; if (W < .2) return;
  const s = new THREE.Mesh(new THREE.BoxGeometry(W, .025, .025), EDGE_M ??= new THREE.MeshStandardMaterial({ color: 0x40e8ff, emissive: new THREE.Color(0x40e8ff), emissiveIntensity: 2.2 }));
  s.position.set((b.min.x + b.max.x) / 2, .06, b.max.z + .005); g.add(s); }
let EDGE_M = null;

/** Eastern kit: the medieval trade tools suit a wuxia town as they are (finished in its timber); the church, the hall
 *  and the court are its temple, its hall of state and its yamen. */
export function worksE(K) {
  const { P, M, box, cyl, pl, fab, met, wd, dk, flame, lampAt, glowM } = K;
  const lac = () => pl(P.lacquer, { rough: .3 }), gold = () => (K.gold ??= pl(0xc8a040, { metal: .6, rough: .35 })), bronze = () => (K.bronze ??= pl(0x6a5a3a, { metal: .5, rough: .5 })), stone = () => M.stone, paper = () => pl(0xf2ead8, { rough: .9 });
  const figure = (g, s, x, y, z) => { const b = gold();   // a seated gilt figure: lotus base, crossed legs, torso, head, a halo behind
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, p = new THREE.Mesh(new THREE.SphereGeometry(.1 * s, 6, 4), pl(0xd88a8a, { rough: .7 })); p.scale.set(1.4, .5, 1); p.position.set(x + Math.cos(a) * .3 * s, y + .05 * s, z + Math.sin(a) * .3 * s); g.add(p); }
    cyl(.32 * s, .3 * s, .1 * s, b, x, y + .1 * s, z, g, 14); box(.56 * s, .16 * s, .34 * s, b, x, y + .23 * s, z, g); box(.32 * s, .4 * s, .22 * s, b, x, y + .5 * s, z - .02 * s, g); box(.46 * s, .1 * s, .2 * s, b, x, y + .64 * s, z - .02 * s, g);
    const h = new THREE.Mesh(new THREE.SphereGeometry(.11 * s, 10, 8), b); h.position.set(x, y + .82 * s, z); g.add(h); const ha = cyl(.26 * s, .26 * s, .02 * s, pl(0xe8c860, { metal: .4, rough: .4, emissive: 0x8a6a20, ei: .4 }), x, y + .72 * s, z - .14 * s, g, 20); ha.rotation.x = Math.PI / 2; };
  const scroll = (g, x, y, z, w2 = .5, h2 = 1.3, v = 0) => { box(w2 + .08, .04, .04, dk(), x, y + h2 / 2 + .02, z, g); box(w2 + .1, .05, .05, dk(), x, y - h2 / 2 - .02, z, g); box(w2, h2, .01, paper(), x, y, z, g);   // a column of brush strokes, different on each scroll
    let sd = 3 + v * 17; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, ink = pl(0x1a1410); for (let k = 0; k < 6; k++) { const st = box(.04 + rnd() * .08, .03 + rnd() * .05, .005, ink, x + (rnd() - .5) * .06, y + h2 * .38 - k * h2 * .13, z + .008, g); st.rotation.z = (rnd() - .5) * 1.2; }
    box(.06, .06, .005, pl(0xb02a1a), x - w2 * .3, y - h2 * .38, z + .008, g); };
  const incense = (g, x, y, z, s = 1) => { cyl(.14 * s, .1 * s, .12 * s, bronze(), x, y + .06 * s, z, g, 12); for (const a of [0, 2.1, 4.2]) box(.03 * s, .1 * s, .03 * s, bronze(), x + Math.cos(a) * .1 * s, y - .02, z + Math.sin(a) * .1 * s, g); for (const dx of [-.03, 0, .03]) box(.008, .18 * s, .008, pl(0xc84a2a), x + dx, y + .2 * s, z, g); };
  const E = {
    pew: (w, d) => { const g = new THREE.Group(), L = Math.max(w, d), n = Math.max(1, Math.round(L * .94 / .7)), along = w >= d; for (let i = 0; i < n; i++) { const t = -L * .47 + (i + .5) * L * .94 / n; const c = cyl(.24, .26, .14, pl(i % 2 ? 0xb8862a : 0xa8762a, { rough: 1 }), along ? t : 0, .07, along ? 0 : t, g, 14); } return g; },   // round prayer cushions in a row
    highaltar: (w, d, o) => { const g = new THREE.Group(), W = Math.min(w * .75, 2.6), z = -d * .05;   // the altar table, the gilt figure on its dais behind, incense and lamps
      box(W, .85, d * .4, lac(), 0, .425, z, g); box(W + .1, .05, d * .45, dk(), 0, .875, z, g); box(W * .5, .55, .01, fab(2), 0, .58, z + d * .2 + .01, g); incense(g, 0, .9, z, 1.2);
      for (const sx of [-1, 1]) { cyl(.04, .06, .3, gold(), sx * W * .38, 1.05, z, g, 8); flame(g, sx * W * .38, 1.24, z, .4); lampAt(g, sx * W * .38, 1.25, z); }
      const s = w >= 2.5 ? .95 : .6; box(W * .5, .6, .5, lac(), 0, .3, -d / 2 + .25, g); figure(g, s, 0, .6, -d / 2 + .25); return g; },
    altar: (w, d, o) => E.highaltar(w, d, o),
    font: () => { const g = new THREE.Group(), b = bronze(); cyl(.38, .3, .45, b, 0, .55, 0, g, 16); for (const a of [0, 2.1, 4.2]) box(.07, .35, .07, b, Math.cos(a) * .26, .17, Math.sin(a) * .26, g);   // a bronze incense cauldron on three legs, handles, ash and sticks
      for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 5, 10), b); h.position.set(sx * .3, .86, 0); g.add(h); } cyl(.34, .34, .02, pl(0x9a9088, { rough: 1 }), 0, .77, 0, g, 16); incense(g, 0, .7, 0, 1.4); return g; },
    pulpit: () => { const g = new THREE.Group(); for (const sx of [-1, 1]) box(.08, 1.4, .08, lac(), sx * .45, .7, 0, g); box(1.0, .08, .08, lac(), 0, 1.4, 0, g); const dr = cyl(.42, .42, .5, lac(), 0, .9, 0, g, 18); dr.rotation.x = Math.PI / 2;   // the great drum in its stand
      for (const sz of [-1, 1]) cyl(.4, .4, .01, pl(0xe8d8b0, { rough: .8 }), 0, .9, sz * .255, g, 18).rotation.x = Math.PI / 2; box(.03, .5, .03, dk(), .3, .5, .3, g).rotation.z = .4; return g; },
    lectern: () => { const g = new THREE.Group(); box(.7, .35, .4, lac(), 0, .175, 0, g); box(.74, .04, .44, dk(), 0, .37, 0, g); box(.4, .04, .26, paper(), 0, .4, 0, g); cyl(.06, .06, .1, bronze(), .25, .44, 0, g, 10); return g; },   // a low sutra table: a book open, a wooden fish
    rood: (w, d) => { const g = new THREE.Group(), W = Math.min(w * .7, 2.4); box(W, .7, .08, dk(), 0, 2.8, 0, g); box(W - .12, .58, .02, lac(), 0, 2.8, .04, g); for (let k = 0; k < 4; k++) box(.24, .3, .01, gold(), -W * .3 + k * W * .2, 2.8, .055, g); return g; },   // a lacquered name plaque, gilt characters
    screen: (w, d) => { const g = new THREE.Group(), W = w;   // one bay of a lattice screen: a lacquer dado, paper lattice above, posts at the ends
      box(W, .5, .08, lac(), 0, .25, 0, g); box(W, 1.6, .04, M.wallLow, 0, 1.3, 0, g); for (const sx of [-1, 1]) box(.1, 2.4, .1, lac(), sx * (W / 2 - .05), 1.2, 0, g); box(W, .14, .12, lac(), 0, 2.4, 0, g); return g; },
    parclose: (w, d) => { const g = new THREE.Group(), W = w; box(W, .08, .08, lac(), 0, .8, 0, g); box(W, .06, .06, lac(), 0, .15, 0, g); for (const sx of [-1, 1]) box(.08, .85, .08, lac(), sx * (W / 2 - .04), .42, 0, g);   // a low red lattice rail
      for (let i = 1; i < 6; i++) { const b = box(.03, .7, .03, lac(), -W / 2 + i * W / 6, .47, 0, g); b.rotation.z = i % 2 ? .5 : -.5; b.scale.y = .9; } return g; },
    sedilia: (w, d) => { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const c = K.E.chair(); c.position.set(-w * .3 + i * w * .3, 0, -d * .1); g.add(c); } return g; },
    stall: (w, d) => { const g = new THREE.Group(), n = Math.max(1, Math.round(w * .96 / .7)); for (let i = 0; i < n; i++) { const x = -w * .48 + (i + .5) * w * .96 / n; box(.5, .08, .5, fab(3), x, .04, -d * .1, g); box(.55, .3, .3, lac(), x, .15, d * .25, g); box(.3, .02, .2, paper(), x, .31, d * .25, g); } return g; },   // cushions and low reading desks
    tomb: (w, d) => { const g = new THREE.Group(), st = pl(0x8a8a86, { rough: .9 }), dk2 = pl(0x6a6a66, { rough: .9 }), ink = pl(0x2a2a28);   // a stele on a tortoise: domed shell, head and feet, the slab with two columns of characters, a dragon crown
      const b = new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), st); b.scale.set(w * .7, .7, d * .8); g.add(b); const hd = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), st); hd.scale.set(1, .9, 1.4); hd.position.set(0, .2, d * .46); g.add(hd);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.14, .12, .16, st, sx * w * .3, .06, sz * d * .28, g);
      box(w * .42, 1.3, .2, st, 0, 1.0, 0, g); const tp = cyl(w * .23, w * .23, .22, st, 0, 1.68, 0, g, 14); tp.rotation.x = Math.PI / 2; tp.scale.set(1, 1, .6); box(w * .3, .85, .01, dk2, 0, .95, .105, g);
      for (const cx of [-.06, .06]) for (let k = 0; k < 7; k++) box(.07 - (k % 3) * .015, .05, .005, ink, cx * w * 1.2, 1.3 - k * .11, .112, g); return g; },
    // the great image at the back of a main hall: a lacquer dais, the seated gilt figure (person-high and more), a flame-shaped
    // mandorla behind, an offering table in front with the incense burner and two lamps (QC layouts r3: the household shrine was used)
    greatimage: (w, d) => { const g = new THREE.Group(), W = Math.min(w * .9, 3.2), z0 = -d * .18, s = Math.min(W * .62, 2.1);
      box(W, .5, d * .55, lac(), 0, .25, z0, g); box(W + .1, .06, d * .58, gold(), 0, .52, z0, g);
      const md = new THREE.Mesh(new THREE.CircleGeometry(s * .62, 20), pl(0xd8b048, { metal: .5, rough: .4, emissive: 0x6a4a10, ei: .35, side: THREE.DoubleSide })); md.scale.y = 1.45; md.position.set(0, .55 + s * .78, z0 - d * .2); g.add(md);
      figure(g, s, 0, .55, z0); const zt = d * .33; box(W * .55, .78, .38, lac(), 0, .39, zt, g); box(W * .58, .04, .42, dk(), 0, .8, zt, g); incense(g, 0, .82, zt, 1.1);
      for (const sx of [-1, 1]) { cyl(.04, .06, .3, gold(), sx * W * .22, .97, zt, g, 8); flame(g, sx * W * .22, 1.15, zt, .4); lampAt(g, sx * W * .22, 1.16, zt); } return g; },
    // a gate guardian: a standing armoured figure on a plinth, fierce faced, a staff in the hand (red on one side, blue on the other)
    guardian: (w, d) => { const g = new THREE.Group(), n = (K.guardN = (K.guardN || 0) + 1), face = pl(n % 2 ? 0xb03a28 : 0x3a5a9a, { rough: .4 }), arm = pl(0x4a5a3a, { metal: .3, rough: .5 }), gl = gold(), red = lac();
      box(.8, .3, .6, stone(), 0, .15, 0, g); for (const sx of [-1, 1]) box(.2, .8, .24, arm, sx * .16, .7, 0, g); box(.62, .5, .3, red, 0, 1.25, 0, g); box(.66, .14, .34, gl, 0, 1.08, 0, g);
      box(.56, .3, .28, arm, 0, 1.62, 0, g); for (const sx of [-1, 1]) { box(.3, .18, .3, gl, sx * .38, 1.72, 0, g); const a = box(.14, .6, .14, face, sx * .4, 1.4, .06, g); a.rotation.x = -.3; }
      const h = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), face); h.position.set(0, 1.95, .02); g.add(h); for (const sx of [-1, 1]) box(.05, .03, .02, pl(0xf0e8d0), sx * .06, 1.98, .17, g);
      box(.3, .14, .26, gl, 0, 2.13, 0, g); const st = cyl(.03, .03, 2.3, dk(), .42, 1.15, .22, g, 6); st.rotation.z = .08; box(.12, .3, .04, gl, .5, 2.3, .22, g); return g; },
    // a wooden cage cell in a yamen's lock-up: corner posts, square bars on every side, a barred door at the front, straw inside
    cage: (w, d) => { const g = new THREE.Group(), W = w * .92, D = d * .92, H = 1.9, t = dk();
      box(W, .06, D, pl(0xb8a060, { rough: 1 }), 0, .03, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.12, H, .12, t, sx * W / 2, H / 2, sz * D / 2, g);
      for (const y of [.12, H]) { box(W, .1, .1, t, 0, y, D / 2, g); box(W, .1, .1, t, 0, y, -D / 2, g); box(.1, .1, D, t, W / 2, y, 0, g); box(.1, .1, D, t, -W / 2, y, 0, g); }
      const n = Math.round(W / .16); for (let i = 1; i < n; i++) { const x = -W / 2 + i * W / n; box(.05, H, .05, t, x, H / 2, D / 2, g); box(.05, H, .05, t, x, H / 2, -D / 2, g); }
      const m = Math.round(D / .16); for (let i = 1; i < m; i++) { const z = -D / 2 + i * D / m; box(.05, H, .05, t, W / 2, H / 2, z, g); box(.05, H, .05, t, -W / 2, H / 2, z, g); }
      box(.1, .1, .14, pl(0x3a3430, { metal: .5 }), W * .2, 1.0, D / 2 + .06, g); return g; },
    image: () => { const g = new THREE.Group(), red = pl(0xb03a28, { rough: .3 }), dk2 = pl(0x2a1410);   // a household shrine: a red lacquer stand, an open cabinet on it (doors swung out, a small gilt figure inside), incense in front, an upswept roof
      box(.6, .9, .44, red, 0, .45, -.05, g); box(.64, .06, .48, gold(), 0, .93, -.05, g);
      box(.5, .7, .04, dk2, 0, 1.31, -.26, g); for (const sx of [-1, 1]) { box(.04, .7, .36, red, sx * .25, 1.31, -.1, g); const dr = box(.2, .6, .02, red, sx * .37, 1.3, .14, g); dr.rotation.y = sx * -.9; } box(.58, .05, .4, red, 0, 1.67, -.1, g);
      const rf = box(.7, .05, .48, dk(), 0, 1.72, -.1, g); for (const sx of [-1, 1]) { const t = box(.12, .04, .48, dk(), sx * .36, 1.76, -.1, g); t.rotation.z = sx * .4; }
      figure(g, .38, 0, .98, -.12); incense(g, 0, .96, .14, .7); lampAt(g, 0, 1.1, .12); return g; },
    wallpaint: (w, d) => { const g = new THREE.Group(), n = Math.max(1, Math.min(3, Math.round(w / 1.2))), z = -(d || 1) / 2 + .15;   // hanging scrolls: calligraphy, and an ink landscape in the middle
      for (let i = 0; i < n; i++) { const x = -w * .35 + (i + .5) * w * .7 / n; if (i === Math.floor(n / 2) && n > 1 || n === 1) { box(.68, .04, .04, dk(), x, 2.47, z, g); box(.7, .05, .05, dk(), x, .93, z, g); box(.6, 1.5, .01, paper(), x, 1.7, z, g);
          for (const [mx, mh, mw] of [[-.12, .5, .22], [.08, .7, .26], [.2, .35, .16]]) { const mt = new THREE.Mesh(new THREE.ConeGeometry(mw, mh, 4), pl(0x5a6058, { rough: 1 })); mt.scale.z = .03; mt.position.set(x + mx, 1.35 + mh / 2, z + .012); g.add(mt); } continue; }
        scroll(g, x, 1.7, z, .5, 1.4, i); } return g; },
    bellframe: (w, d) => { const g = new THREE.Group(), b = pl(0x7a8a5a, { metal: .5, rough: .45 }), W = Math.min(w * .8, 2.4);   // the temple bell, bronze gone green, in its lacquer frame; the striking log hung on ropes beside it
      for (const sx of [-1, 1]) box(.16, 2.6, .16, lac(), sx * W / 2, 1.3, 0, g); box(W + .3, .18, .2, lac(), 0, 2.6, 0, g); const rf = box(W + .6, .08, .6, dk(), 0, 2.75, 0, g);
      cyl(.4, .5, 1.1, b, 0, 1.85, 0, g, 18); cyl(.2, .2, .2, b, 0, 2.45, 0, g, 10); for (const y of [1.4, 1.9]) cyl(.51, .51, .04, pl(0xc8a040, { metal: .6, rough: .35 }), 0, y, 0, g, 18);
      const lg = cyl(.1, .1, 1.0, pl(0x9a7a58, { rough: .9 }), 0, 1.6, .75, g, 10); lg.rotation.z = Math.PI / 2; for (const sx of [-.35, .35]) box(.015, 1.0, .015, pl(0xc8b088), sx, 2.1, .75, g); return g; },
    bellropes: () => null,
    pier: () => { const g = new THREE.Group(); cyl(.22, .22, 3.4, lac(), 0, 1.8, 0, g, 14); cyl(.32, .36, .14, M.stone, 0, .07, 0, g, 12); cyl(.28, .3, .1, M.stone, 0, .17, 0, g, 12);   // a red lacquer column on a stone drum, a bracket capital
      box(.5, .12, .5, dk(), 0, 3.5, 0, g); box(.8, .1, .3, lac(), 0, 3.62, 0, g); box(.3, .1, .8, lac(), 0, 3.62, 0, g); box(1.0, .1, .36, dk(), 0, 3.74, 0, g); return g; },
    laver: (w, d) => { const g = new THREE.Group(), st = pl(0x8a8a86, { rough: .9 }), bam = pl(0x8aa050, { rough: .7 }); box(w * .8, .5, d * .5, st, 0, .25, -d * .1, g); const wt = box(w * .7, .02, d * .36, pl(0x5a88a8, { rough: .1 }), 0, .5, -d * .1, g); wt.castShadow = false;   // a stone basin, a bamboo pipe on its post running into it, a dipper laid across
      box(.08, .9, .08, bam, -w * .3, .45, -d * .38, g); const sp = cyl(.04, .04, .45, bam, -w * .3 + .2, .85, -d * .38, g, 8); sp.rotation.z = Math.PI / 2 - .2; const dp = cyl(.02, .02, .5, pl(0xc8b080), w * .1, .53, -d * .1, g, 6); dp.rotation.z = Math.PI / 2; return g; },
    press: (w, d) => K.E.shelf(w, d),
    dais: (w, d) => { const g = new THREE.Group(); box(w * .995, .24, d * .995, dk(), 0, .12, 0, g); box(w * .9, .01, d * .9, fab(0), 0, .245, 0, g); return g; },
    hightable: (w, d) => { const g = new THREE.Group(), L = w * .92, D = d * .55; box(L, .06, D, lac(), 0, .78, 0, g); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.08, .75, .08, dk(), sx * (L / 2 - .1), .375, sz * (D / 2 - .08), g);   // a long lacquer table: brushes, a seal, tea
      box(.3, .01, .3, paper(), -L * .2, .815, 0, g); box(.12, .1, .12, pl(0x9a2a1a), L * .1, .86, 0, g); cyl(.06, .05, .08, pl(0xe8e4dc, { rough: .3 }), L * .3, .85, 0, g, 10); return g; },
    chairstate: () => { const g = new THREE.Group(), b = gold(); g.scale.setScalar(1.3); box(.7, .1, .55, lac(), 0, .5, 0, g); box(.7, 1.0, .1, lac(), 0, 1.0, -.24, g); box(.8, .12, .14, b, 0, 1.55, -.24, g);   // the chair of state: lacquer, gilt cresting, arms
      for (const sx of [-1, 1]) { box(.08, .4, .5, lac(), sx * .34, .7, 0, g); box(.1, .5, .1, dk(), sx * .3, .25, .2, g); box(.1, .5, .1, dk(), sx * .3, .25, -.2, g); } box(.6, .1, .45, fab(0), 0, .58, .02, g); return g; },
    hallscreen: (w, d) => { const g = new THREE.Group(), W = w, n = Math.max(2, Math.round(W / .5));   // one bay of folding screens, panels in a zig-zag, painted with mountains
      for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n, zz = (i % 2) * .1 - .05, gp = new THREE.Group(); gp.position.set(x, 0, zz); gp.rotation.y = i % 2 ? .3 : -.3; g.add(gp);
        box(W / n - .03, 1.8, .04, paper(), 0, 1.0, 0, gp); box(W / n, .06, .06, lac(), 0, 1.92, 0, gp); box(W / n, .06, .06, lac(), 0, .08, 0, gp); for (const sx of [-1, 1]) box(.04, 1.9, .06, lac(), sx * (W / n / 2 - .02), .97, 0, gp);
        const mt = new THREE.Mesh(new THREE.ConeGeometry(W / n * .32, .6, 4), pl(0x5a6a5a, { rough: 1 })); mt.scale.z = .05; mt.position.set(0, 1.15, .025); gp.add(mt); }
      return g; },
    hanging: (w, d) => { const g = new THREE.Group(), z = -d / 2 + .16, n = Math.max(2, Math.min(4, Math.round(w / 1.1))); for (let i = 0; i < n; i++) scroll(g, -w * .4 + (i + .5) * w * .8 / n, 1.85, z, .6, 1.5); return g; },
    townchest: (w, d) => { const g = K.E.chest(w, d); g.scale.multiplyScalar(1.2); return g; },
    stocks: (w, d) => { const g = new THREE.Group(), wd2 = pl(0x7a5a3a, { rough: .9 }), dk2 = pl(0x1a1410); box(.12, 1.6, .12, dk(), 0, .8, -.2, g);   // a cangue hung on a post: a wide board, the neck hole, a paper seal
      box(.9, .9, .08, wd2, 0, 1.15, -.1, g); cyl(.09, .09, .09, dk2, 0, 1.15, -.1, g, 10).rotation.x = Math.PI / 2; box(.22, .4, .005, paper(), .25, 1.15, -.055, g); return g; },
    tron: (w, d) => { const g = new THREE.Group(), b = bronze(), wdk = pl(0x5e4230, { rough: .8 }); for (const sx of [-1, 1]) { const l = box(.08, 2.3, .08, wdk, sx * .35, 1.1, -d * .3, g); l.rotation.z = sx * .15; } box(.9, .08, .08, wdk, 0, 2.2, -d * .3, g);   // the great steelyard: one long beam hung from a frame, the pan on the short arm, the sliding weight on the long one
      box(.01, .3, .01, pl(0xc8b088), 0, 2.0, -d * .3, g); box(1.5, .05, .05, wdk, .35, 1.85, -d * .3, g); for (const k of [-.3, -.25]) box(.01, .35, .01, pl(0xc8b088), k, 1.67, -d * .3, g); cyl(.22, .18, .06, b, -.28, 1.48, -d * .3, g, 12);
      box(.01, .2, .01, pl(0xc8b088), .9, 1.75, -d * .3, g); cyl(.08, .1, .14, b, .9, 1.6, -d * .3, g, 10); return g; },
    dung: (w, d) => { const g = new THREE.Group(), m = pl(0x5a4630, { rough: 1 }); const s2 = new THREE.Mesh(new THREE.SphereGeometry(.5, 8, 6), m); s2.scale.set(w * .8, .35, d * .8); s2.position.y = .04; g.add(s2);   // a muck heap, a fork and a carrying basket beside it
      cyl(.2, .16, .28, pl(0xb89a60, { rough: .9 }), w * .3, .14, d * .3, g, 10); const f = box(.04, 1.2, .04, pl(0x9a7a58), -w * .2, .45, d * .2, g); f.rotation.z = .5; return g; },
    maltfloor: null,
    furnace: (w, d) => { const g = new THREE.Group(), cl = pl(0xa89078, { rough: 1 }), st = M.stone, hot = glowM(0xff7020, 2.6);   // a clay-plastered shaft furnace on a stone base, its tap hole glowing, a short flue
      box(w * .7, .3, d * .6, st, 0, .15, -d * .1, g); cyl(Math.min(w, d) * .3, Math.min(w, d) * .34, 1.1, cl, 0, .85, -d * .1, g, 12); cyl(.16, .2, .4, cl, 0, 1.6, -d * .1, g, 10);
      box(.26, .2, .02, hot, 0, .55, -d * .1 + Math.min(w, d) * .33, g); flame(g, 0, 1.78, -d * .1, .5); g.userData.fire = [0, 1, 0]; return g; },
    anvil: (w, d) => { const g = new THREE.Group(), a = pl(0x3e4248, { metal: .5, rough: .45 }); cyl(.28, .32, .45, pl(0x7a5a3a, { rough: 1 }), 0, .22, 0, g, 10); box(.36, .26, .3, a, 0, .58, 0, g); box(.42, .06, .34, a, 0, .73, 0, g); return g; },   // a hornless block anvil on a stump
    well: () => { const g = new THREE.Group(), st = M.stone, wdk = pl(0x5e4230, { rough: .8 });   // a square stone wellhead, a timber pulley frame, the bucket on its rope
      for (const [x, z, ww, dd] of [[0, -.4, .95, .15], [0, .4, .95, .15], [-.4, 0, .15, .95], [.4, 0, .15, .95]]) box(ww, .6, dd, st, x, .3, z, g); box(.7, .01, .7, pl(0x1a2a34, { rough: .1 }), 0, .2, 0, g);
      for (const sx of [-1, 1]) box(.08, 1.6, .08, wdk, sx * .5, .8, 0, g); box(1.1, .08, .08, wdk, 0, 1.6, 0, g); const p2 = cyl(.1, .1, .06, wdk, 0, 1.52, 0, g, 10); p2.rotation.x = Math.PI / 2;
      box(.01, .7, .01, pl(0xc8b088), .08, 1.15, 0, g); cyl(.1, .08, .16, pl(0x8a6a4a), .08, .76, 0, g, 10); return g; },
    brazier: () => { const g = new THREE.Group(), b = bronze(); cyl(.3, .24, .3, b, 0, .62, 0, g, 4).rotation.y = Math.PI / 4; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.06, .5, .06, b, sx * .16, .25, sz * .16, g);   // a bronze ding brazier, square, on four legs, coals glowing
      for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(.07, .02, 5, 10), b); h.position.set(sx * .2, .85, 0); g.add(h); } box(.3, .02, .3, glowM(0xff6020, 2), 0, .78, 0, g); flame(g, 0, .8, 0, .6); g.userData.fire = [0, .9, 0]; return g; },
    post: () => { const g = new THREE.Group(); cyl(.12, .12, 2.6, dk(), 0, 1.3, 0, g, 10); cyl(.2, .22, .16, M.stone, 0, .08, 0, g, 10); const r = new THREE.Mesh(new THREE.TorusGeometry(.08, .02, 5, 10), bronze()); r.position.set(0, 1.4, .13); g.add(r); return g; },   // a plain hitching post with an iron ring
    sbench: (w, d) => { const g = new THREE.Group(), W = w * .96; box(W, .08, d * .45, dk(), 0, .45, -d * .15, g); for (let i = 0; i <= Math.max(1, Math.round(W / 1.2)); i++) box(.1, .42, d * .38, M.stone, -W / 2 + .1 + i * (W - .2) / Math.max(1, Math.round(W / 1.2)), .21, -d * .15, g); return g; },   // a timber bench on stone blocks
    hoist: (w, d) => { const g = new THREE.Group(), wdk = pl(0x5e4230, { rough: .8 }), rope = pl(0xc8b088, { rough: 1 });   // a timber A-frame with a pulley, the rope and a bale hanging from it
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = box(.1, 2.7, .1, wdk, sx * w * .35, 1.3, sz * .25, g); l.rotation.z = -sx * .12; l.rotation.x = -sz * .08; } box(w * .8, .1, .1, wdk, 0, 2.62, 0, g); for (const sz of [-1, 1]) box(w * .7, .07, .07, wdk, 0, 1.2, sz * .28, g);
      const p2 = cyl(.12, .12, .06, wdk, 0, 2.45, 0, g, 10); p2.rotation.x = Math.PI / 2; box(.015, 1.3, .015, rope, 0, 1.8, 0, g); box(.5, .4, .4, pl(0xc8b070, { rough: .9 }), 0, .95, 0, g); return g; },
    tun: (w, d) => { const g = new THREE.Group(), r = Math.max(.38, Math.min(w, d) * .42), j = pl(0x3a2a1e, { rough: .3 });   // a great glazed wine jar, its mouth tied with cloth, a red paper label
      const b = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), j); b.scale.y = 1.25; b.position.y = r * 1.2; g.add(b); cyl(r * .45, r * .5, .2, j, 0, r * 2.45, 0, g, 12); const c = new THREE.Mesh(new THREE.SphereGeometry(r * .5, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), pl(0xc8b890, { rough: 1 })); c.position.y = r * 2.55; g.add(c);
      box(r * .5, r * .6, .01, pl(0xb02a1a), 0, r * 1.4, r * .99, g); return g; },
    bathtub: (w, d) => { const g = new THREE.Group(), r = Math.min(w, d) * .42, t = pl(0x9a6a3a, { rough: .8 }); cyl(r, r * .95, .7, t, 0, .35, 0, g, 18); for (const y of [.12, .58]) cyl(r + .01, r + .01, .04, pl(0x3a2a1a), 0, y, 0, g, 18);   // a wooden soaking tub, hooped, steaming water
      const wt = cyl(r * .92, r * .92, .02, pl(0x8aaac0, { rough: .1 }), 0, .71, 0, g, 18); cyl(r * .9, r * .9, .02, pl(0x5e3e22, { rough: .9 }), 0, .705, 0, g, 18); wt.castShadow = false; box(.4, .3, .3, t, r + .1, .15, 0, g); return g; },
    tenter: (w, d, o) => { const g = new THREE.Group(), bam = pl(0xa8a060, { rough: .8 }), cl = pl([0x2a4a8a, 0x9a2a24, 0x4a6a3a][((o && o.p && o.p.x) || 0) % 3], { rough: 1 }), W = w * .94;   // bamboo poles, the dyed cloth lashed between them
      for (const sx of [-1, 1]) cyl(.04, .04, 1.6, bam, sx * W / 2, .8, 0, g, 8); for (const y of [.3, 1.5]) { const p2 = cyl(.035, .035, W, bam, 0, y, 0, g, 8); p2.rotation.z = Math.PI / 2; } box(W - .1, 1.12, .01, cl, 0, .9, 0, g);
      for (let i = 0; i < Math.round(W * 3); i++) box(.015, .1, .015, pl(0xc8b088), -W / 2 + .1 + i * (W - .2) / Math.max(1, Math.round(W * 3) - 1), 1.42, .01, g); return g; },
    hides: (w, d) => { const g = new THREE.Group(), bam = pl(0xa8a060, { rough: .8 }), W = Math.max(w, d) * .9, gg = new THREE.Group(); g.add(gg); if (d > w) gg.rotation.y = Math.PI / 2;   // hides over a bamboo rail
      for (const sx of [-1, 1]) cyl(.04, .04, 1.3, bam, sx * W / 2, .65, 0, gg, 8); const r = cyl(.035, .035, W, bam, 0, 1.3, 0, gg, 8); r.rotation.z = Math.PI / 2; const n = Math.max(2, Math.round(W / .6));
      for (let i = 0; i < n; i++) { const x = -W / 2 + (i + .5) * W / n, c = pl([0xb88a5a, 0x9a6a40, 0xc8a07a][i % 3], { rough: .9 }); for (const sz of [-1, 1]) { const h = box(W / n * .8, .7 - (i % 2) * .15, .02, c, x, .95 - (i % 2) * .07, sz * .06, gg); h.rotation.x = sz * .12; } }
      return g; },
    horse: (w, d, o) => { const g = new THREE.Group(), c = pl([0x5a3a26, 0x7a4a2a, 0x2e221c, 0x8a6a4a][(((o && o.p && o.p.x) || 0) * 7 % 4 + 4) % 4], { rough: .8 }), m = pl(0x1a1410, { rough: .9 });   // a horse standing in its stall: body, legs, the neck reaching forward and down, a long head, ears, mane and tail
      box(.42, .5, 1.15, c, 0, 1.0, 0, g); for (const [x, z] of [[-.14, -.42], [.14, -.42], [-.14, .42], [.14, .42]]) box(.11, .78, .11, c, x, .39, z, g);
      const nk = box(.22, .6, .3, c, 0, 1.32, -.62, g); nk.rotation.x = .75; const hd = box(.2, .2, .5, c, 0, 1.5, -.98, g); hd.rotation.x = .35; box(.16, .14, .14, m, 0, 1.42, -1.2, g);
      for (const sx of [-1, 1]) box(.04, .1, .04, c, sx * .07, 1.68, -.82, g); const mn = box(.06, .5, .2, m, 0, 1.45, -.58, g); mn.rotation.x = .75; const tl = box(.08, .5, .08, m, 0, .9, .62, g); tl.rotation.x = -.3; return g; },
    loom: (w, d) => { const g = new THREE.Group(), t = pl(0x9a7a58, { rough: .8 }), td = pl(0x5e4230, { rough: .8 }), W = w * .84, D = d * .8;   // a treadle loom: low frame, warp threads sloping from the back beam to the breast beam, the heddle frame over them, the weaver's bench, treadles
      for (const sx of [-1, 1]) { box(.08, .9, .08, td, sx * W / 2, .45, -D / 2, g); box(.08, .8, .08, td, sx * W / 2, .4, D / 2 - .3, g); box(.06, .06, D, td, sx * W / 2, .78, -.15, g); box(.08, 1.6, .08, td, sx * W / 2, .8, -.05, g); }
      const bb = cyl(.07, .07, W, t, 0, .9, -D / 2, g, 8); bb.rotation.z = Math.PI / 2; const fb = cyl(.07, .07, W, t, 0, .78, D / 2 - .3, g, 8); fb.rotation.z = Math.PI / 2;
      const n = Math.round(W * 14), L = Math.hypot(D - .3, .12); for (let i = 0; i < n; i++) { const th = box(.012, .01, L, pl(0xf0e8d8, { rough: 1 }), -W / 2 + .06 + i * (W - .12) / (n - 1), .84, -.15, g); th.rotation.x = -.1; }
      box(W - .12, .02, .3, pl(0x3a5a6a, { rough: 1 }), 0, .8, D / 2 - .45, g); box(W, .06, .06, td, 0, 1.6, -.05, g); box(W - .1, .35, .03, t, 0, 1.25, -.05, g); box(W - .1, .1, .06, td, 0, 1.0, .15, g);
      box(W * .7, .08, .26, t, 0, .5, D / 2 + .05, g); for (const sx of [-1, 1]) box(.06, .48, .2, td, sx * W * .3, .24, D / 2 + .05, g); for (let i = 0; i < 3; i++) box(.05, .03, .4, td, -.15 + i * .15, .05, D / 2 - .15, g); return g; },
    barkheap: (w, d) => { const g = new THREE.Group(), cs = [pl(0x6a4a30, { rough: 1 }), pl(0x8a6040, { rough: 1 })]; let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;   // a heap of bark slabs and curls
      for (let i = 0; i < 26; i++) { const r2 = rnd(), a = rnd() * 6.28, rr = r2 * .45, h = (1 - r2) * .4; const sl = box(.36, .05, .14, cs[i % 2], Math.cos(a) * rr * w, .05 + h, Math.sin(a) * rr * d, g); sl.rotation.set(rnd() - .5, rnd() * 3, rnd() - .5); }
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(.5, 9, 6), cs[0]); s2.scale.set(w * .7, .7, d * .7); g.add(s2); return g; },
  };
  return E;
}
