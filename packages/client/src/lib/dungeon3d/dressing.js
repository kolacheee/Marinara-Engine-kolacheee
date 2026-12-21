// Setting-specific decoration only: these builders never add collision or change map cells.
import * as THREE from 'three';
import { box, plain } from '../hd2d/models.js';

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
  if (set === 'dungeon_temple' && (setting === 'wuxia' || setting === 'wuxia_xianxia')) {
    Object.assign(look, { eastern: true, fixture: 'lantern', wall: () => dungeonTexture('plaster'),
      wallTint: 0xe7e4d6, floorTint: 0xb8b6a5, cap: 0x30292b, lamp: 0xffbd73,
      amb: [0xb0b8bd, 0x24252b, .8] });
  }
  if (set === 'station_corridor') Object.assign(look, {
    bays: true, wall: () => dungeonTexture('bays'), floor: () => dungeonTexture('deck'),
    wallTint: 0xd2d7d5, floorTint: 0xb8c6cc,
  });
  return look;
}

const glow = (color, strength = .65) => new THREE.MeshStandardMaterial({
  color, emissive: color, emissiveIntensity: strength, roughness: .65,
});
const red = () => plain(0x8c302a, { rough: .72 });
const bronze = () => plain(0xb58b47, { metal: .45, rough: .6 });

export function lantern(g, y = 1.65, z = .22) {
  const wood = red(), rim = bronze();
  box(.04, .22, .04, rim, 0, y + .32, z, g);
  box(.3, .38, .26, glow(0xe59b5b, .45), 0, y, z, g);
  for (const yy of [y - .21, y + .21]) box(.36, .06, .32, wood, 0, yy, z, g);
  for (const x of [-.14, 0, .14]) box(.022, .38, .025, wood, x, y, z + .14, g);
  box(.04, .17, .04, rim, 0, y - .32, z, g);
}

/** Fixture faces +z; caller positions it on a wall and owns the pooled light. */
export function wallFixture(g, kind, color, emergency = false) {
  const iron = plain(0x303a3d, { metal: .35, rough: .85 });
  const diffuser = new THREE.MeshBasicMaterial({ color });
  if (kind === 'lantern') {
    box(.08, .32, .07, red(), 0, 1.9, .02, g);
    box(.08, .06, .35, red(), 0, 2.02, .16, g);
    lantern(g);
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
export function templeBay(g, column) {
  const wood = red(), gold = bronze();
  box(1, .18, .16, wood, 0, 2.16, .04, g);
  box(1, .14, .1, wood, 0, .25, .04, g);
  if (column) {
    box(.28, .2, .26, plain(0x656b67), -.4, .1, .05, g);
    box(.19, 1.95, .19, wood, -.4, 1.14, .06, g);
    box(.36, .13, .24, gold, -.4, 1.98, .06, g);
    box(.48, .1, .2, wood, -.4, 2.08, .08, g);
  } else {
    box(.76, 1.25, .025, plain(0x303f3d), 0, 1.2, .02, g);
    for (const x of [-.4, -.2, 0, .2, .4]) box(.035, 1.32, .045, wood, x, 1.2, .055, g);
    for (const y of [.54, .76, .98, 1.2, 1.42, 1.64, 1.86]) box(.83, .035, .045, wood, 0, y, .055, g);
  }
}

/** Replaces only the existing shrine/altar footprint. Slot metadata is unchanged. */
export function templeProp(g, slot) {
  if (slot !== 0 && slot !== 1 && slot !== 7) return null;
  const wood = red(), gold = bronze(), stone = plain(0x7e8277, { rough: .9 });
  if (slot === 7) {
    box(.26, .1, .26, stone, 0, .05, 0, g);
    box(.06, 1.25, .06, wood, 0, .7, 0, g);
    lantern(g, 1.15, 0);
    return { w: .5, d: .5, light: [0, 1.2, 0, 2, 4, 0xffbd73] };
  }
  const w = slot === 0 ? .9 : 1, d = slot === 0 ? .7 : .6;
  box(w, .12, d, stone, 0, .06, 0, g);
  for (const x of [-w * .34, w * .34]) box(.1, .58, .34, wood, x, .38, 0, g);
  box(w * .85, .18, .08, wood, 0, .51, d * .3, g);
  box(w, .09, d * .8, wood, 0, .72, 0, g);
  box(w * .88, .025, d * .7, gold, 0, .78, 0, g);
  // An ancestral tablet in a framed shrine, with a low incense bowl in front.
  box(.36, .57, .08, gold, 0, 1.08, -.16, g);
  box(.28, .49, .09, wood, 0, 1.08, -.15, g);
  for (const y of [.96, 1.08, 1.2]) box(.08, .025, .02, gold, 0, y, -.1, g);
  box(.52, .08, .22, wood, 0, 1.4, -.16, g);
  for (const x of [-.23, .23]) box(.06, .14, .22, wood, x, 1.43, -.16, g);
  box(.23, .12, .18, gold, 0, .87, .14, g);
  for (const x of [-.06, 0, .06]) box(.012, .2, .012, plain(0x6d4839), x, 1.02, .14, g);
  return { w, d };
}
