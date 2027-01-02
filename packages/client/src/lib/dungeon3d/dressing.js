// Setting-specific decoration only: these builders never add collision or change map cells.
import * as THREE from 'three';
import { box, plain } from '../hd2d/models.js';
import { forge, lit, paint } from './forge.js';

const textures = new Map();
export function dungeonTexture(name) {
  if (textures.has(name)) return textures.get(name);
  const urls = {
    bays: new URL('./station-bays.png', import.meta.url).href,
    deck: new URL('./station-deck.png', import.meta.url).href,
    plaster: new URL('./temple-plaster.png', import.meta.url).href,
  };
  const t = new THREE.TextureLoader().load(urls[name]);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  textures.set(name, t);
  return t;
}

export function settingLook(look, set, setting) {
  if (set === 'dungeon_sewer') {
    const fixtures = { the_1920s: 'bulb', modern_day: 'sodium', cyberpunk: 'strip' };
    const fixture = Object.hasOwn(fixtures, setting) ? fixtures[setting] : null;
    if (fixture) Object.assign(look, {
      fixture, lamp: { bulb: 0xffcd8b, sodium: 0xffb454, strip: 0x80dce8 }[fixture],
      amb: fixture === 'strip' ? [0x779fae, 0x182226, .95] : look.amb,
    });
  }
  // a space colony's reclamation ducts: ribbed panel walls and deck plates, cool strip light (round-42 panel: a brick sewer on a ship)
  if (set === 'dungeon_sewer' && setting === 'space_opera') Object.assign(look, { wall: () => dungeonTexture('bays'), floor: () => dungeonTexture('deck'),
    wallTint: 0xb8c4c8, floorTint: 0x9aa8ae, fixture: 'strip', lamp: 0xcfe8ff, amb: [0x9ab4c4, 0x1a2228, 1.3], liquid: 0x4a6a40 });
  // a precursor ruin on a colony world keeps its stone, lit cold; an undercity shrine in a cyberpunk city neon-tinted
  if (set === 'dungeon_temple' && setting === 'space_opera') Object.assign(look, { glyphs: true, wallTint: 0xc8ccd8, floorTint: 0xa8acb8, lamp: 0x9ad8ff, amb: [0xa8b8d0, 0x202838, 1.2] });
  if (set === 'dungeon_temple' && setting === 'cyberpunk') Object.assign(look, { neon: true, wallTint: 0xd0b8d8, floorTint: 0xa898b0, lamp: 0xff7ad8, amb: [0xa898d8, 0x2a2038, 1.6] });
  if (set === 'dungeon_temple' && (setting === 'wuxia' || setting === 'wuxia_xianxia')) {
    Object.assign(look, { eastern: true, fixture: 'lantern', wall: () => dungeonTexture('plaster'),
      wallTint: 0xe7e4d6, floorTint: 0xb8b6a5, cap: 0x30292b, lamp: 0xffbd73,
      amb: [0xb0b8bd, 0x24252b, .8] });
  }
  if (set === 'station_corridor') Object.assign(look, {
    bays: true, wall: () => dungeonTexture('bays'), floor: () => dungeonTexture('deck'),
    wallTint: 0xd2d7d5, floorTint: 0xb8c6cc,
  });
  // stations by setting (sci-fi panel 2026-12-31: cyberpunk and space opera drew the same, too dark): a cyberpunk
  // facility dark and neon-lit, a space opera one clean white panels in cool light, a wasteland bunker rusted with its
  // power gone but the red emergency lamps
  if (/^station_/.test(set)) {
    const amb = look.amb || [0x9ab0d0, 0x1a2028, .85];
    if (setting === 'cyberpunk') Object.assign(look, { wallTint: 0xc4c0e8, floorTint: 0xb4b0d4, cap: 0x16141e, fog: 0x0a0612,
      strips: set === 'station_hydro' ? 0x40ffa0 : set === 'station_engine' ? 0xffa030 : 0xff3cac, lamp: set === 'station_lab' ? 0x6ae8ff : 0xff7ad8,
      amb: [0xa498e8, 0x3a2a48, 2.9], liquid: set === 'station_hydro' ? 0x2a6a8a : 0x40ff90, ...(set === 'station_hydro' ? { liquidGlow: 0 } : {}), neon: true });   /* (hydro water reads as water, not a glowing blob: round-44 panel) */   // (round-3 panel: entrance zooms still 77% black)
    else if (setting === 'space_opera') Object.assign(look, { wallTint: 0xf4f6fa, floorTint: 0xc8d0d8, cap: 0x3a4250, strips: 0xbfe4ff, lamp: 0xe8f4ff,
      amb: [0xc8d8f0, 0x283040, 1.6], viewports: true });
    else if (setting === 'post_apocalyptic') Object.assign(look, { wallTint: 0xa89078, floorTint: 0x8a7a68, cap: 0x2a2018, strips: 0xffa040, lamp: 0xffb060,
      amb: [0xb0a088, 0x3a3024, 2.3], liquid: 0x6a7a30, liquidGlow: .1, derelict: true });
    else look.amb = [amb[0], amb[1], Math.max(amb[2], 1.3)];
  }
  return look;
}

const glow = (color, strength = .65) => new THREE.MeshStandardMaterial({
  color, emissive: color, emissiveIntensity: strength, roughness: .65,
});
const red = () => plain(0x8c302a, { rough: .72 });
const bronze = () => plain(0xb58b47, { metal: .45, rough: .6 });

export function lantern(g, y = 1.65, z = .22) {
  // a round paper lantern: ribbed body, dark caps, a tassel below
  const W = forge(g), wood = paint(0x7a2a22, 0, .7), rim = paint(0xb58b47, .4, .5), paper = paint(0xc8643a, 0, .75, { emissive: 0xe8803a, emissiveIntensity: .5 });
  const prof = [[.085, -.17], [.145, -.13], [.18, -.06], [.19, .01], [.18, .08], [.145, .15], [.085, .19]];
  W.turn(paper, prof, 0, y, z, 16);
  for (const [r, h] of prof.slice(1, -1)) W.ring(rim, r + .002, .005, 0, y + h, z, undefined, 18, Math.PI * 2, 4);
  W.cyl(wood, .095, .095, .04, 0, y - .205, z, 12).cyl(wood, .095, .095, .04, 0, y + .18, z, 12);
  W.ring(rim, .03, .007, 0, y + .245, z, [0, 0, 0], 10).rod(rim, [0, y + .27, z], [0, y + .4, z], .008, 4);
  W.ball(rim, .022, 0, y - .225, z, undefined, 7).cone(wood, .03, .15, 0, y - .39, z, 7);
  W.done(false);
}

/** Fixture faces +z; caller positions it on a wall and owns the pooled light. */
export function wallFixture(g, kind, color, emergency = false) {
  const iron = plain(0x303a3d, { metal: .35, rough: .85 });
  const diffuser = new THREE.MeshBasicMaterial({ color });
  if (kind === 'lantern') {
    box(.08, .32, .07, red(), 0, 1.9, .02, g);
    box(.08, .06, .35, red(), 0, 2.02, .16, g);
    lantern(g);
  } else if (kind === 'scrap') {   // wasteland: a bare bulb under a tin-can shade on a bent pipe, its cable stapled down the wall
    const tin = plain(0x8a8070, { metal: .6, rough: .55 }), cab = plain(0x16140f, { rough: .7 });
    box(.02, 1.1, .02, cab, .12, 1.3, .01, g); box(.14, .02, .02, cab, .05, 1.85, .01, g);
    box(.05, .05, .3, tin, 0, 1.92, .15, g);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(.07, .1, .1, 10, 1, true), tin); shade.position.set(0, 1.84, .3); g.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), diffuser); bulb.position.set(0, 1.77, .3); g.add(bulb);
  } else if (kind === 'bulb') {
    box(.24, .42, .08, iron, 0, 1.65, .04, g);
    box(.18, .28, .15, diffuser, 0, 1.66, .15, g);
    for (const x of [-.11, 0, .11]) box(.025, .34, .025, iron, x, 1.66, .24, g);
    for (const y of [1.49, 1.66, 1.83]) box(.26, .025, .22, iron, 0, y, .14, g);
    box(.34, .06, .3, iron, 0, 1.88, .14, g);
  } else {
    const width = kind === 'sodium' ? .65 : .82;
    box(width + .12, .22, .16, iron, 0, 1.8, .08, g);
    box(width, .09, .025, diffuser, 0, 1.79, .17, g);
    for (const x of [-width / 2, width / 2]) box(.045, .24, .19, iron, x, 1.8, .1, g);
    if (emergency) {
      box(.2, .22, .12, iron, .28, 1.46, .08, g);
      box(.12, .12, .04, glow(0xe65948, .7), .28, 1.46, .16, g);
    }
  }
}

/** Wall-attached joinery; all parts follow the wall cutaway. */
export function templeBay(g, column, style) {
  // a Japanese temple is dark cedar with white paper screens, not red lacquer; a Korean one keeps red posts over green
  // painted panels (the sub-settings sample: feudal Japan's temples read as Chinese)
  if (style === 'japanese') {
    const cedar = plain(0x3a2c22, { rough: .8 }), paper = plain(0xe6dfcc, { rough: .95 }), stone = plain(0x76786f);
    box(1, .16, .16, cedar, 0, 2.16, .04, g);
    box(1, .12, .1, cedar, 0, .25, .04, g);
    if (column) {
      box(.26, .16, .24, stone, -.4, .08, .05, g);
      box(.17, 1.98, .17, cedar, -.4, 1.14, .06, g);
      box(.44, .08, .2, cedar, -.4, 2.06, .08, g);
    } else {
      box(.78, 1.5, .02, paper, 0, 1.18, .02, g);
      for (const x of [-.39, -.13, .13, .39]) box(.03, 1.56, .04, cedar, x, 1.18, .045, g);
      for (const y of [.44, .82, 1.2, 1.58, 1.94]) box(.8, .03, .04, cedar, 0, y, .045, g);
    }
    return;
  }
  const wood = red(), gold = bronze();
  box(1, .18, .16, wood, 0, 2.16, .04, g);
  box(1, .14, .1, wood, 0, .25, .04, g);
  if (column) {
    box(.28, .2, .26, plain(0x656b67), -.4, .1, .05, g);
    box(.19, 1.95, .19, wood, -.4, 1.14, .06, g);
    box(.36, .13, .24, gold, -.4, 1.98, .06, g);
    box(.48, .1, .2, wood, -.4, 2.08, .08, g);
  } else {
    box(.76, 1.25, .025, plain(style === 'korean' ? 0x2e6a58 : 0x303f3d), 0, 1.2, .02, g);
    for (const x of [-.4, -.2, 0, .2, .4]) box(.035, 1.32, .045, wood, x, 1.2, .055, g);
    for (const y of [.54, .76, .98, 1.2, 1.42, 1.64, 1.86]) box(.83, .035, .045, wood, 0, y, .055, g);
  }
}

/** Replaces only the existing shrine/altar footprint. Slot metadata is unchanged. */
export function templeProp(g, slot) {
  if (slot !== 0 && slot !== 1 && slot !== 7) return null;
  const W = forge(g), wood = paint(0x7a2a22, 0, .65), gold = paint(0xc09848, .45, .45), stone = paint(0x7e8277, 0, .9), dark = paint(0x3a201c, 0, .7), ash = paint(0xb8b0a0, 0, 1);
  if (slot === 7) {
    W.box(stone, .3, .07, .3).box(stone, .22, .06, .22, 0, .07).box(wood, .06, 1.62, .06, 0, .13, -.1).beam(wood, [0, 1.66, -.14], [0, 1.66, .16], .05).beam(wood, [0, 1.4, -.1], [0, 1.64, .06], .035).box(gold, .075, .04, .075, 0, 1.75, -.1);
    W.done(); lantern(g, 1.22, .1);
    return { w: .5, d: .5, light: [0, 1.2, 0, 2, 4, 0xffbd73] };
  }
  const w = slot === 0 ? .9 : 1, d = slot === 0 ? .7 : .6;
  // the altar table: stone foot, waisted legs, a carved apron, a top whose ends turn up
  W.box(stone, w, .09, d);
  for (const x of [-1, 1]) for (const z of [-1, 1]) W.pipe(wood, [[x * w * .4, .69, z * d * .34], [x * w * .43, .55, z * d * .36], [x * w * .38, .3, z * d * .32], [x * w * .42, .1, z * d * .36]], .035, 7, 12);
  W.box(wood, w * .84, .1, .035, 0, .57, d * .34).box(gold, w * .7, .012, .04, 0, .6, d * .345); for (let i = -3; i <= 3; i++) W.ring(gold, .028, .006, i * w * .1, .575, d * .365, [0, 0, 0], 10, Math.PI, 4);
  W.box(wood, w * .98, .05, d * .82, 0, .69).box(dark, w * .84, .012, d * .7, 0, .738); for (const x of [-1, 1]) W.loft(wood, [[x * w * .5, .69, 0, .035, d * .41], [x * w * .515, .76, 0, .025, d * .41], [x * w * .53, .8, 0, .012, d * .41]], { up: true, seg: 10, sq: .3 });
  // the shrine on it: posts, tablet in a gilt frame, a small swept roof
  const y = .75, z = -.13; W.box(dark, .5, .04, .24, 0, y, z).box(dark, .42, .5, .02, 0, y + .04, z - .09); for (const x of [-.2, .2]) W.cyl(wood, .02, .022, .5, x, y + .04, z + .08, 8);
  W.box(gold, .22, .4, .03, 0, y + .06, z - .02).box(wood, .165, .34, .035, 0, y + .09, z - .018); for (let i = 0; i < 4; i++) W.box(gold, .06, .014, .01, 0, y + .15 + i * .07, z + .003).box(gold, .014, .045, .01, (i % 2 - .5) * .03, y + .135 + i * .07, z + .003);
  W.box(gold, .46, .03, .2, 0, y + .54, z); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) W.box(k % 2 ? dark : wood, .68 - k * .035, .03, .062, 0, y + .565 + k * .028 - (k === 0 ? -.006 : 0), z + s * (.17 - k * .045), [s * .5, 0, 0], .008);
  W.box(gold, .6, .035, .035, 0, y + .67, z); for (const x of [-1, 1]) W.pipe(gold, [[x * .28, y + .685, z], [x * .33, y + .7, z], [x * .35, y + .75, z]], .014, 6);
  // incense bowl, candles, a plate of oranges
  W.turn(gold, [[0, .75], [.05, .75], [.035, .775], [.085, .82], [.09, .86], [.078, .86], [.07, .84], [0, .84]], 0, 0, .12, 14).cyl(ash, .07, .07, .008, 0, .842, .12, 12); for (const x of [-.03, 0, .03]) W.rod(paint(0x6d4839, 0, .9), [x * .5, .84, .12], [x, 1.0, .12], .004, 4).ball(lit(0xff7030, 1.6), .007, x, 1.0, .12, undefined, 5);
  for (const x of [-1, 1]) W.turn(gold, [[.04, .75], [.012, .77], [.012, .82], [.028, .83]], x * .34, 0, .08, 8).cyl(wood, .017, .017, .11, x * .34, .83, .08, 8); for (const [x, h, q] of [[.17, 0, .15], [.23, 0, .15], [.2, 0, .1], [.2, .045, .135]]) W.ball(paint(0xe08a28, 0, .6), .032, x, .785 + h, q, undefined, 8);
  W.done();
  return { w, d };
}
