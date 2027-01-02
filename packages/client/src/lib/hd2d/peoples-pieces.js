// @ts-nocheck
// Household furniture of the peoples (owner 2027-01-02: dwarves and the others had no interior pieces of their own, every
// home drew from the human set). A people's style says how its joiners and masons shape a leg, a back, a door, a top, a
// lamp; the makers below build each everyday piece from those, and a style brings its own maker where its people live
// another way (a nest, a coffin, a sleeping pool). `v` picks one of a style's variants for a whole household, so the
// homes of one people differ and the pieces within a home match. Same footing as furnish.js: (w, d, o) => Group, the
// origin at the middle of the footprint on the floor, the front to +z, one unit to a cell.
import * as THREE from 'three';
import { forge, lit, paint } from '../dungeon3d/forge.js';
import { frame, motif, outline, slab } from '../dungeon3d/carve.js';
import { makePeopleStyles } from './peoples-styles.js';

const PI = Math.PI;
const dice = (s) => { let a = (s * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** Which style each people of the worlds keeps house in. */
export const STYLE_OF = {
  dwarf: 'dwarf', elf: 'elf', shadowfolk: 'shadow', halfling: 'halfling', gnome: 'gnome', giantkin: 'giant', troll: 'giant', minotaur: 'giant', orc: 'orc', oni: 'orc', goblin: 'goblin', mutant: 'goblin',
  tiefling: 'infernal', demon: 'infernal', celestial: 'celestial', fae: 'grove', fairy: 'grove', dryad: 'grove', treefolk: 'grove', fungal: 'fungal', vampire: 'crypt', undead: 'crypt',
  catfolk: 'den', foxfolk: 'den', wolfkin: 'den', rabbitfolk: 'den', mousefolk: 'den', beastfolk: 'den', satyr: 'den', centaur: 'den', birdfolk: 'nest',
  cowfolk: 'den', batfolk: 'den', unicornfolk: 'grove', nosferatu: 'crypt', drider: 'shadow', cyclopean: 'giant', avian: 'nest', amphibian: 'tidal', sharkfolk: 'tidal', reptilian: 'scaled', mothfolk: 'hive', antennaed: 'grey', ridged: 'grey', headtailed: 'grey', threeeyed: 'grey',
  merfolk: 'tidal', aquatic: 'tidal', frogfolk: 'tidal', turtlefolk: 'tidal', cephalopod: 'tidal', ooze: 'tidal', lizardfolk: 'scaled', dragonborn: 'scaled', kobold: 'scaled', naga: 'scaled',
  elemental: 'crystal', crystalline: 'crystal', construct: 'machine', android: 'machine', robot: 'machine', grey: 'grey', insectoid: 'hive',
};
/** A people named in any words ("Half-orc", "high elves", "Dark elf") -> its style, or null. */
const WORDS = [[/drow|dark[ -]el(?:f|ves)|shadow[ -]?(?:folk|elf|elves|kin)/, 'shadow'], [/dwar(?:f|ves)|duergar/, 'dwarf'], [/\bel(?:f|ves|ven|vish)\b|half-?el/, 'elf'], [/halfling|hobbit/, 'halfling'], [/gnom/, 'gnome'], [/\borc|half-?orc|\boni\b|ogre/, 'orc'], [/troll|giant|goliath|minotaur/, 'giant'], [/kobold|lizard|dragonborn|naga|reptil|saurian/, 'scaled'], [/goblin|mutant/, 'goblin'],
  [/tiefling|demon|devil|infernal/, 'infernal'], [/celestial|angel|aasimar/, 'celestial'], [/fung|mushroom|myconid/, 'fungal'], [/\bfae|\bfey|fair(?:y|ies)|dryad|treefolk|treant/, 'grove'], [/vampir|undead|skelet|ghoul|revenant/, 'crypt'], [/bird|aarakocra|kenku|tengu|harpy/, 'nest'], [/mer(?:folk|maid|man)|aquatic|triton|frog|turtle|tortle|cephalopod|ooze|slime|fish/, 'tidal'],
  [/(?:cat|fox|wolf|rabbit|mouse|rat|beast|bear|dog)(?:folk|kin)|tabaxi|satyr|faun|centaur|kitsune|neko/, 'den'], [/crystal|elemental|genasi/, 'crystal'], [/construct|android|robot|warforged|automaton|synth/, 'machine'], [/\bgr[ea]ys?\b/, 'grey'], [/insect|thri-?kreen|hive|mantis/, 'hive']];
/** The beast peoples of an all-animal world come as 'beastfolk:owl': those that fly, swim or crawl keep house otherwise. */
const BEASTS = [[/owl|hawk|eagle|crow|raven|bird|duck|goose|hen|rooster|parrot|penguin|sparrow|swan|heron|gull|vulture/, 'nest'], [/frog|toad|turtle|tortoise|fish|shark|otter|seal|whale|dolphin|octopus|crab|axolotl|newt/, 'tidal'], [/lizard|snake|croc|gator|gecko|chameleon|iguana/, 'scaled'], [/bee|ant\b|moth|beetle|butterfly|wasp|mantis/, 'hive']];
export const styleOfPeople = (who) => { const [s, beast] = String(who || '').trim().toLowerCase().split(':'); if (beast) return BEASTS.find(([re]) => re.test(beast))?.[1] || 'den'; return STYLE_OF[s] || WORDS.find(([re]) => re.test(s))?.[1] || null; };
/** Peoples at home in the age of machines: their whole household is theirs there too. The rest, in a modern city or a
 *  station, buy what everyone buys and keep a few pieces of their own. */
const OF_TODAY = new Set(['machine', 'grey', 'hive', 'crystal']), OFF_WORLD = new Set(['aquatic', 'avian', 'amphibian', 'cephalopod', 'reptilian']);   // (an alien's quarters in a starport are their own)
const HEIRLOOMS = ['chest', 'coffer', 'settle', 'hanging', 'candlestand', 'greatbed', 'rug'];
const LATE = new Set(['modern', 'twenties', 'cyber', 'space', 'scrap']);

export function peoplesPieces(h) {
  const span = (m, n) => { m.userData.span ??= 32 / (h.SZ[n] || 32); return m; }, tn = (n, c, r) => span(h.tone(n, c, r), n);
  const X = { Cyl: THREE.CylinderGeometry, Octa: THREE.OctahedronGeometry, Torus: THREE.TorusGeometry, Ball: THREE.SphereGeometry, soot: paint(0x1a1410, 0, 1), paint, lit, slab, frame, outline, motif, PI, wood: (c, r = .78) => tn('wood', c, r), beam: (c, r = .88) => tn('beam', c, r), cloth: (c) => tn('cloth_linen', c, 1), stone: (c, r = .92) => tn('stone_block', c, r), plank: (c) => tn('board', c, .92), flame: h.flame };
  // ------------------------------------------------ small things every house has
  /** a pelt thrown flat: legs out, a ragged edge; seen from above */
  X.pelt = (W, m, x, y, z, s = 1, turn = 0) => slab(W, m, [[-.12, -.46], [-.3, -.5], [-.34, -.38], [-.24, -.26], [-.27, .14], [-.42, .24], [-.38, .36], [-.2, .34], [-.1, .5], [.1, .5], [.2, .34], [.38, .36], [.42, .24], [.27, .14], [.24, -.26], [.34, -.38], [.3, -.5], [.12, -.46], [0, -.6]].map(([a, b]) => [a * s, b * s]), .035, x, y, z, [-PI / 2, 0, turn], .008);
  X.cushion = (W, m, w, d, x, y, z, t = .09) => W.box(m, w, t, d, x, y, z, 0, t * .48);
  X.pillow = (W, m, w, x, y, z) => W.ball(m, .15, x, y, z, [w / .3, .48, .9], 12);
  X.mug = (W, m, x, y, z, s = 1) => W.cyl(m, .042 * s, .036 * s, .1 * s, x, y, z, 9).ring(m, .03 * s, .008 * s, x + .05 * s, y + .05 * s, z, [0, 0, 0], 8);
  X.bowl = (W, m, x, y, z, r = .1, food) => { W.turn(m, [[r * .45, 0], [r * .85, r * .35], [r, r * .62], [r * .9, r * .62], [r * .5, r * .2], [0, r * .18]], x, y, z, 12); if (food) for (let i = 0; i < 5; i++) W.ball(food, r * .34, x + Math.cos(i * 1.26) * r * .45, y + r * .55, z + Math.sin(i * 1.26) * r * .45, undefined, 7); };
  X.jar = (W, m, x, y, z, s = 1, top) => { W.turn(m, [[.05, 0], [.085, .05], [.08, .14], [.05, .19], [.055, .21]].map(([a, b]) => [a * s, b * s]), x, y, z, 11); if (top) W.cyl(top, .058 * s, .058 * s, .02 * s, x, y + .2 * s, z, 10); };
  X.books = (W, ms, x, y, z, n = 4, d = .15) => { for (let i = 0; i < n; i++) W.box(ms[i % ms.length], .04, .18 + (i * 7 % 3) * .025, d, x + i * .045, y, z, 0, .004); };
  X.keg = (W, m, hoop, x, y, z, r = .15, L = .34) => W.at(x, y + r, z, [PI / 2, 0, 0], () => { W.turn(m, [[0, -L / 2], [r * .82, -L / 2], [r, 0], [r * .82, L / 2], [0, L / 2]], 0, 0, 0, 14); for (const s of [-1, 1]) for (const q of [.2, .42]) W.ring(hoop, r * (q > .3 ? .88 : .97), .012, 0, s * L * q, 0, undefined, 16); W.cyl(hoop, .018, .018, .07, 0, L / 2, r * .45, 6); });
  X.candle = (g, W, x, y, z, tall = .14, m = paint(0xeadfc6, 0, .8), c) => { W.cyl(m, .022, .025, tall, x, y, z, 7); h.flame(g, x, y + tall + .03, z, .36); if (c) g.userData.candle = [x, y + tall + .1, z]; };
  /** mattress, sheet, coverlet falling over the sides, pillows; the head to -z */
  X.bedding = (c, w, L, y, o = {}) => { const { W, M } = c, two = w > 1.15, cl = L * .6, cz = L / 2 - cl / 2 - .04, cov = o.cover || M.c1;
    W.box(M.l, w - .06, .15, L - .1, 0, y, 0, 0, .05); W.box(cov, w + .03, .06, cl, 0, y + .125, cz, 0, .028); for (const s of [-1, 1]) W.box(cov, .03, .17, cl - .03, s * (w / 2 + .005), y, cz, 0, .008);
    W.box(M.l, w + .035, .065, .15, 0, y + .128, cz - cl / 2, 0, .028); if (o.trim !== null) for (const q of o.bands || [.3]) W.box(o.trim || M.c2, w + .036, .012, .07, 0, y + .182, cz + cl * q, 0, .002);
    for (const s of two ? [-1, 1] : [0]) X.pillow(W, o.pillow || M.l, two ? w * .4 : w * .62, s * w * .24, y + .2, -L / 2 + .24); return y + .185; };

  // ------------------------------------------------ the styles and what each piece is, from a style's parts
  const STYLES = makePeopleStyles(X);
  const S0 = { high: 1, seat: .46, legs: .2, item: (c, x, y, z, i) => X.jar(c.W, i % 2 ? c.M.a : c.M.c2, x, y, z) };
  const G = {
    bed: (c, big) => { const { W, M, S, w, d } = c, BW = w * (big ? .88 : .84), L = d * .93, y = S.bedY ?? .3;
      if (S.bedBase) S.bedBase(c, BW, L, y); else { for (const s of [-1, 1]) { W.box(M.a, .07, .2, L - .1, s * (BW / 2 - .035), y - .12, 0); for (const q of [-1, 1]) S.leg(c, s * (BW / 2 - .05), q * (L / 2 - .06), y); } W.box(M.b, BW - .1, .05, L - .1, 0, y - .04, 0, 0, .004); }
      W.at(0, 0, -L / 2 + .05, null, () => S.back(c, BW, big ? 1.45 : 1.08, 'bed')); W.at(0, 0, L / 2 - .05, null, () => (S.foot || S.back)(c, BW, S.footY ?? .5, 'foot'));
      const t = X.bedding(c, BW - .08, L - .16, y, S.cover ? S.cover(c, big) : {}); if (S.onBed) S.onBed(c, BW, L, t, big); if (big && S.canopy) S.canopy(c, BW, L); },
    table: (c, tall) => { const { W, M, S, w, d, o } = c, L = w * .92, D = d * .68, y = S.tableY ?? .72; S.top(c, L, D, y); if (S.base) S.base(c, L, D, y, 'table'); else for (const s of [-1, 1]) for (const q of [-1, 1]) S.leg(c, s * (L / 2 - .12), q * (D / 2 - .09), y);
      const top = y + (S.thick ?? .07); if (o?.goods) c.wares = [o.goods, L - .3, D * .8, top, 0, 1]; else S.laid ? S.laid(c, L, D, top) : laid(c, L, D, top);
      if (!o || o.forms !== false) for (const s of [-1, 1]) W.at(0, 0, s * (D / 2 + .1), null, () => bench(c, w * .74)); },
    chair: (c) => { const { W, M, S, o } = c, k = o?.big ? 1.12 : 1, y = S.seat ?? .46, sw = .5 * k; if (S.base && S.seatBase) S.seatBase(c, sw, y); else for (const s of [-1, 1]) for (const q of [-1, 1]) S.leg(c, s * (sw / 2 - .04), q * .19, y, 'chair');
      (S.pan || pan)(c, sw, .46, y); W.at(0, 0, -.2, null, () => S.back(c, sw, (S.chairH ?? 1.06) * k, 'chair')); if (S.arms) S.arms(c, sw, y, k); },
    stool: (c) => { const { S } = c, y = S.seat ?? .46; if (S.stool) return S.stool(c); for (const [x, z] of [[-.13, -.12], [.13, -.12], [-.13, .12], [.13, .12]]) S.leg(c, x, z, y, 'chair'); (S.pan || pan)(c, .4, .38, y); },
    settle: (c) => { const { W, S, w } = c, L = w * .9, y = S.seat ?? .46; for (const s of [-1, 1]) for (const q of [-1, 1]) S.leg(c, s * (L / 2 - .07), q * .2 - .04, y); W.at(0, 0, -.04, null, () => (S.pan || pan)(c, L, .5, y)); W.at(0, 0, -.27, null, () => S.back(c, L, 1.08, 'settle')); if (S.arms) S.arms(c, L, y, 1); },
    form: (c) => bench(c, c.w * .9),
    chest: (c) => { const { W, M, S, w, d } = c; if (S.chest) return S.chest(c, w * .8, d * .54); const L = w * .8, D = d * .54; W.box(M.a, L, .4, D, 0, .05, 0); S.front(c, L - .1, .32, 0, .09, D / 2, 'chest'); S.cap(c, L, D, .45, 0, 'chest'); },
    cupboard: (c) => { const { W, M, S, w, d } = c, L = w * .84, D = d * .5, z = -d / 2 + D / 2 + .05, H = 1.5 * S.high; kase(c, L, H, D, z); for (const s of [-1, 1]) S.front(c, L / 2 - .05, H - .24, s * (L / 4 - .005), .14, z + D / 2, 'door'); S.cap(c, L, D, H, z, 'cupboard'); },
    shelf: (c) => { const { W, M, S, w, d, o } = c, L = w * .86, D = d * .4, z = -d / 2 + D / 2 + .05, H = 1.7 * S.high, n = 4; if (S.rack) S.rack(c, L, H, D, z); else { for (const s of [-1, 1]) W.box(M.a, .07, H, D, s * (L / 2 - .035), 0, z); W.box(M.b, L - .1, H - .06, .03, 0, .05, z - D / 2 + .02); }
      for (let i = 0; i < n; i++) { const y = .1 + i * (H - .22) / n; W.box(M.b, L - .12, .045, D - .02, 0, y, z, 0, .006); if (o?.goods) (c.more ||= []).push([o.goods, L - .2, D, y + .045, z, i * 2]); else things(c, L - .2, 0, y + .045, z, i); } S.cap(c, L, D, H, z, 'shelf'); },
    dresser: (c) => { const { W, M, S, w, d } = c, L = w * .92, D = d * .5, z = -d / 2 + D / 2 + .05, n = Math.max(2, Math.round(w * 1.4)), H = 1.75 * S.high; kase(c, L, .8, D, z); for (let i = 0; i < n; i++) S.front(c, L / n - .06, .6, -L / 2 + (i + .5) * L / n, .12, z + D / 2, 'door'); W.box(M.b, L + .05, .06, D + .05, 0, .8, z, 0, .018);
      W.at(0, 0, -d / 2 + .14, null, () => { W.box(M.b, L - .08, H - .9, .04, 0, .86, -.06); for (const s of [-1, 1]) W.box(M.a, .07, H - .86, .2, s * (L / 2 - .05), .86, .02); }); for (const y of [1.18, 1.18 + (H - 1.1) / 2]) { W.box(M.b, L - .12, .035, .2, 0, y, -d / 2 + .17, 0, .005); things(c, L - .24, 0, y + .035, -d / 2 + .17, y > 1.3 ? 2 : 1, .8); } things(c, L * .8, 0, .86, z + .06, 3); S.cap(c, L, .24, H, -d / 2 + .17, 'dresser'); },
    sideboard: (c) => { const { W, M, S, w, d } = c, L = w * .9, D = d * .52, z = -d / 2 + D / 2 + .05, n = Math.max(2, Math.round(w * 1.3)); W.at(0, 0, z, null, () => { for (const s of [-1, 1]) for (const q of [-1, 1]) S.leg(c, s * (L / 2 - .07), q * (D / 2 - .07), .2); }); W.box(M.a, L, .58, D, 0, .2, z); for (let i = 0; i < n; i++) S.front(c, L / n - .06, .46, -L / 2 + (i + .5) * L / n, .26, z + D / 2, 'door'); W.box(M.b, L + .08, .06, D + .06, 0, .78, z, 0, .018); things(c, L * .8, 0, .84, z, c.v + 1, 1.15); },
    desk: (c) => { const { W, M, S, w, d, g } = c, L = w * .88, D = d * .56, z = -d * .14; W.at(0, 0, z, null, () => { S.top(c, L, D, .7); if (S.base && !S.deskLegs) for (const s of [-1, 1]) { W.box(M.a, .24, .7, D - .1, s * (L / 2 - .17), 0, 0); S.front(c, .2, .5, s * (L / 2 - .17), .1, D / 2 - .05, 'door'); } else for (const s of [-1, 1]) for (const q of [-1, 1]) S.leg(c, s * (L / 2 - .07), q * (D / 2 - .07), .7); });
      const y = .7 + (S.thick ?? .07); W.box(M.l, .28, .012, .22, -.04, y, z + .04, [0, .1, 0], 0); W.cyl(M.t, .028, .034, .05, L * .28, y, z - .05, 8).rod(M.l, [L * .28, y + .04, z - .05], [L * .36, y + .2, z - .08], .006, 4); X.books(W, [M.c1, M.c2, M.b], -L / 2 + .08, y, z - .1, 3, .14); if (c.o?.night) X.candle(g, W, L * .36, y, z + .08, .12, undefined, true); },
    lamp: (c) => c.S.lamp(c),
    hanging: (c) => { const { W, M, S, w, d } = c, z = -d / 2 + .17, n = Math.max(1, Math.round(w)); W.rod(M.t, [-w * .46, 1.98, z], [w * .46, 1.98, z], .022, 7); for (let i = 0; i < n; i++) { const x = -w * .46 + (i + .5) * w * .92 / n, cw = w * .92 / n * .84, m = i % 2 ? M.c2 : M.c1; S.banner ? S.banner(c, x, cw, z, m, i) : banner(c, x, cw, z, m, i); } },
    rug: (c) => { const { W, M, S, w, d } = c; if (S.rug) return S.rug(c); W.box(M.c1, w * .92, .02, d * .88, 0, 0, 0, 0, 0).box(M.c2, w * .8, .008, d * .72, 0, .02, 0, 0, 0).box(M.c1, w * .7, .008, d * .58, 0, .026, 0, 0, 0); W.at(0, .036, 0, [-PI / 2, 0, 0], () => motif(W, M.c2, S.sign(c), 0, 0, 0, Math.min(w, d) * .44)); },
  };
  const pan = (c, w, d, y) => { c.W.box(c.M.b, w, .06, d, 0, y - .03, 0, 0, .016); X.cushion(c.W, c.M.c1, w * .86, d * .84, 0, y + .02, .01, .07); };
  const bench = (c, L) => { const { W, M, S } = c, y = S.benchY ?? .42; if (S.bench) return S.bench(c, L, y); W.box(M.b, L, .065, .28, 0, y - .03, 0, 0, .016); for (const s of [-1, 1]) for (const q of [-1, 1]) S.leg(c, s * (L / 2 - .08), q * .09, y - .02, 'chair'); };
  const kase = (c, L, H, D, z) => { const { W, M } = c; W.box(M.a, L, H, D, 0, .06, z); W.box(M.a, L + .04, .08, D + .03, 0, 0, z, 0, .016); };
  /** a row of this people's things along a shelf */
  const things = (c, L, x, y, z, i0, s = 1) => { const n = Math.max(1, Math.floor(L / (.21 * s))); for (let i = 0; i < n; i++) if ((i * 5 + i0 * 3 + c.k) % 7) c.S.item(c, x - L / 2 + (i + .5) * L / n, y, z, i + i0 * 2 + c.k); };
  const laid = (c, L, D, y) => { const { W, M, k } = c; W.box(M.c1, L * .8, .01, D * .34, 0, y, 0, 0, 0).box(M.c2, L * .8, .012, .04, 0, y, D * .13, 0, 0).box(M.c2, L * .8, .012, .04, 0, y, -D * .13, 0, 0); y += .01; X.bowl(W, M.b, 0, y, 0, .13, paint([0xa84830, 0xc89038, 0x788c3c][k % 3], 0, .7)); for (let i = 0; i < 4; i++) c.S.cup ? c.S.cup(c, -L * .36 + i * L * .24, y, (i % 2 - .5) * D * .6) : X.mug(W, M.t, -L * .36 + i * L * .24, y, (i % 2 - .5) * D * .6); };
  const banner = (c, x, w, z, m, i) => { const { W, M, S } = c; W.box(m, w, 1.15, .02, x, .8, z, 0, .003); slab(W, m, [[-w / 2, 0], [0, -.2], [w / 2, 0]], .02, x, .8, z - .01, undefined, 0); for (const y of [.86, 1.86]) W.box(M.t, w, .03, .026, x, y, z, 0, 0); motif(W, i % 2 ? M.c1 : M.t, S.sign(c, i), x, 1.4, z + .02, w * .62); };

  const NAMES = { bed: ['bed'], greatbed: ['bed', 1], kingbed: ['bed', 1], table: ['table'], longtable: ['table', 1], hightable: ['table', 1], chair: ['chair'], stool: ['stool'], settle: ['settle'], form: ['form'], chest: ['chest'], coffer: ['chest'], cupboard: ['cupboard'], shelf: ['shelf'], dresser: ['dresser'], sideboard: ['sideboard'], desk: ['desk'], candlestand: ['lamp'], hanging: ['hanging'], rug: ['rug'] };
  /** One maker of a style: `v` is the household's variant. */
  const maker = (style, name, v) => { const S = STYLES[style], own = S.own?.[name], [gen, arg] = NAMES[name] || [name]; if (!own && !G[gen]) return null;
    return (w, d, o = {}) => { const g = o.g || new THREE.Group(), W = o.W || forge(g), p = o.p || {}, k = Math.abs(((p.x || 0) * 7 + (p.y || 0) * 13 + (p.w || 0)) | 0), c = { g, W, w, d, o, k, v, S: S.__proto__ === S0 ? S : Object.setPrototypeOf(S, S0), r: dice(k * 31 + v * 7 + 1) }; c.M = o.mats ? { ...S.mats(v), ...o.mats } : S.mats(v); if (p.cover != null) c.M = { ...c.M, c1: X.cloth(p.cover) };
      const s = (own || S.own?.[gen] || G[gen])(c, arg); if (!o.W) W.done(); if (c.wares) { const [goods, L, D, y, z, q] = c.wares; h.wares(goods, L, D, y, z, g, q); } for (const [goods, L, D, y, z, q] of c.more || []) h.wares(goods, L, D, y, z, g, q); if (s?.scale) g.scale.setScalar(s.scale); return g; }; };
  // what a people hangs on its walls (dressing.js): a wide cloth, a banner, their sign, a shelf of their things; the wall is at z 0
  const onWall = (style, v) => { const S = STYLES[style]; if (S.__proto__ !== S0) Object.setPrototypeOf(S, S0);
    const put = (fn) => (g, k = 0) => { const W = forge(g), c = { g, W, k, v: v + k, S, M: S.mats(v), w: 1, d: 1, r: dice(k * 31 + v * 7 + 1), o: {} }; fn(c); W.done(); };
    const plaque = ({ W, M }, x, y, r) => W.cyl(M.a, r, r, .035, x, y, 0, 8, [PI / 2, PI / 8, 0]).ring(M.t, r * .94, .014, x, y, .036, [0, 0, 0], 20);
    return {
      cloth: put((c) => { const { W, M, k } = c; W.rod(M.t, [-.8, 2.12, .06], [.8, 2.12, .06], .02, 7); for (const s of [-1, 1]) W.ball(M.t, .04, s * .8, 2.12, .06, undefined, 8); const [f, b] = k % 2 ? [M.c2, M.c1] : [M.c1, M.c2];
        W.box(f, 1.46, .98, .02, 0, 1.12, .05, 0, .004); for (const y of [1.16, 1.96]) W.box(b, 1.46, .09, .008, 0, y, .061, 0, 0); for (let i = 0; i < 12; i++) W.box(b, .05, .07, .012, -.67 + i * .122, 1.06, .05, 0, 0); for (const i of [-1, 0, 1]) motif(W, i ? b : M.t, S.sign(c, i + 1), i * .46, 1.61, .07, i ? .3 : .4); }),
      banner: put((c) => { const { W, M, k } = c; if (S.banner) { W.rod(M.t, [-.34, 2.08, .05], [.34, 2.08, .05], .018, 7); W.at(0, .1, 0, null, () => S.banner(c, 0, .5, .05, k % 2 ? M.c2 : M.c1, k)); return; } const f = k % 2 ? M.c2 : M.c1, b = k % 2 ? M.c1 : M.c2; W.rod(M.t, [-.32, 2.14, .06], [.32, 2.14, .06], .018, 7); slab(W, f, [[-.25, .2], [0, 0], [.25, .2], [.25, 1], [-.25, 1]], .018, 0, 1.12, .045, undefined, .003); for (const s of [-1, 1]) W.box(b, .035, .76, .006, s * .2, 1.34, .068, 0, 0); motif(W, M.t, S.sign(c), 0, 1.72, .078, .32); }),
      sign: put((c) => { plaque(c, 0, 1.7, .22); motif(c.W, c.M.t, S.sign(c), 0, 1.7, .05, .3); }),
      shelf: put((c) => { const { W, M, k } = c; for (const y of [1.3, 1.72]) { W.box(M.b, .82, .04, .2, 0, y, .1, 0, .008); for (const s of [-1, 1]) W.box(M.a, .04, .12, .16, s * .34, y - .12, .08, 0, .008); for (let i = 0; i < 4; i++) S.item(c, -.3 + i * .2, y + .04, .1, k + i * 2 + (y > 1.5 ? 3 : 0)); } }),
    }; };
  const made = new Map();
  /** A household's furniture makers: { build, mats } for interior3d to lay over whichever set is in use, or null. */
  const kitFor = (people, seed = 0, setting = null) => { const style = STYLES[people] ? people : styleOfPeople(people); if (!style || !STYLES[style]) return null; const S = STYLES[style], of = LATE.has(setting) && S.late, v = of ? of[Math.abs(seed | 0) % of.length] : Math.abs(seed | 0) % (S.variants || 3), few = LATE.has(setting) && !OF_TODAY.has(style) && !(setting === 'space' && OFF_WORLD.has(people)), key = style + v + (few ? 'late' : ''); if (made.has(key)) return made.get(key);
    const names = few ? HEIRLOOMS : [...Object.keys(NAMES), ...Object.keys(S.own || {})], build = {}; for (const n of names) { const f = maker(style, n, v); if (f) build[n] = f; }
    const out = { style, v, build, tint: few ? null : S.tint?.(v) || null, wall: onWall(style, v), few }; made.set(key, out); return out; };
  return { kitFor, styles: STYLES };
}
