// @ts-nocheck
// A person put together on a card: what they are made of, kept as a short recipe inside the PNG walk sheet of the card.
// Recipes travel with cards, and cards come from strangers: readRecipe() lets through known parts, colours and measures only.
import { crc32 } from '../../crc32.ts';
import { MEN, WOMEN } from './body.js';
import { FACE_PARTS, FACE_STYLES, IRISES, blushOn, rollFace } from './faces.js';
import { KIN, TAILOR, person } from './folk.js';
import { holds } from './foes.js';
import { PEOPLES, makeKin } from './peoples.js';
import { PLAIN_POSE, POSES, POSE_NAMES, poseMove } from './poses.js';
import './wardrobe.js';
import './textured-hair.js';
import './tools.js';
import { INSTRUMENT_NAMES } from './instrument-names.ts';

const { SLOT } = TAILOR, words = (s) => s.trim().split(/\s+/);

// ---------------------------------------------------------------- what there is to choose from
/** The parts of other peoples, by where on the body they sit. One of each at a time, except the extras. */
export const FEATURES = {
  ears: words('elfears longears bigears nubears catears foxears wolfears rabbitears lopears roundears mouseears cowears horseears finears batears elephantears tufts eardiscs'),
  horns: words('devilhorns ramhorns backhorns onihorns onehorn bullhorns goathorns nubs antlers brokenhorn'),
  crown: words('halo antennae feelers headtails crest spines plume hornedtufts cap leafcrown boughs crystals flames drip tentacles forelock lionmane gemheart'),
  nose: words('hognose pointnose wolfsnout foxsnout catsnout bearsnout boarsnout bullsnout lizardsnout dragonsnout sharksnout mousesnout trunk beak hookbeak smallbeak longbeak broadbeak facedisc mandibles tusks longtusks browridges'),
  head: words('wolfhead foxhead cathead bigcathead bearhead boarhead mousehead elephanthead bullhead lizardhead dragonhead froghead sharkhead turtlehead bathead hawkhead crowhead owlhead songhead robothead stonehead bughead'),
  bones: words('elfface dwarfface smallface giantface orcface trollface goblinface onibone devilface paleface skullface greyface treeface fishface snakeface goatface bullface twistedface ridgeface'),
  tail: words('cattail ringtail foxtail ninetails wolftail bobtail cowtail horsetail deviltail scaletail sharktail mousetail feathertail'),
  wings: words('featherwings darkwings birdwings batwings fairywings bugwings backfin shell sailfin dorsal'),
  lower: words('goatlegs snakebody fishbody horsebody spiderbody'),
};
for (const k in FEATURES) FEATURES[k] = FEATURES[k].filter((x) => KIN[x]);
const PLACE = Object.fromEntries(Object.entries(FEATURES).flatMap(([k, list]) => list.map((x) => ['kin:' + x, k])));
/** Things carried and worn, apart from the clothes proper */
export const GEAR = {
  arms: words('sword dirk offdirk scimitar dao jian katana greatsword axe greataxe mace hammer club bat pipe baton shockbaton beamblade neonblade cleaver spear staff orbstaff banner bow crossbow pistol revolver raygun rifle hunting shotgun drumgun blaster scrapgun roundshield kiteshield riotshield'),
  hands: words('basket tome broom hoe mallet mug openbook lute rod briefcase tote wrench'),
};
const names = (kind) => Object.keys(TAILOR[kind.toUpperCase()]).filter((x) => !(kind === 'extra' && /^(play|work)[a-z]/.test(x)));   // (instruments and work tools come and go with what is being done)
/** the instruments somebody may play: all but those that are furniture of a room */
export const INSTRUMENT_LIST = Object.keys(INSTRUMENT_NAMES).filter((k) => !['grandpiano', 'djdeck'].includes(k));
export const CLOTHES = { hair: names('hair'), beard: names('beard'), top: names('top'), bottom: names('bottom'), hat: names('hat'), extra: names('extra').filter((x) => !GEAR.arms.includes(x) && !GEAR.hands.includes(x)) };
export { FACE_PARTS, IRISES };
/** how they stand about; `armed` poses are for those with a weapon in the right hand */
export const POSE_LIST = POSE_NAMES, isArmed = (R) => R.parts.some((x) => x.startsWith('extra:') && GEAR.arms.includes(x.slice(6)) && !/shield$|bow$/.test(x));
export const STYLES = Object.keys(FACE_STYLES), RACES = Object.keys(PEOPLES).filter((x) => !['reptilian', 'avian', 'amphibian', 'animalfolk'].includes(x));
/** settings by the wardrobe's own names; the first is the one without a name there */
export const SETTINGS = ['medieval', 'eastern', 'scrap', 'modern', 'cyber', 'space', 'twenties'];
export const COLOURS = Object.keys(SLOT);

/** measures a face or a body may have: [least, most, usual] */
export const MEASURES = {
  tall: [.5, 1.35, 1], wide: [.78, 1.45, 1], headK: [.85, 1.6, 1.02],
  size: [.055, .13, .088], eyeX: [.135, .215, .172], eyeY: [.33, .46, .4], tilt: [-.4, .4, 0], irisK: [.3, .9, .6], browA: [-.4, .4, 0], browK: [.7, 1.3, 1], noseK: [.6, 1.6, 1], mouthK: [.6, 1.7, 1], jaw: [-1, 1, 0], chin: [-1, 1, 0], cheek: [-1, 1, 0], hollow: [-1, 1, 0], flush: [0, 1, .3],
};
/** the rest of what rollFace and the peoples write into a face */
const MORE = { tall: [.7, 1.5], browY: [.4, .66], noseY: [.2, .34], mouthY: [.09, .24], gaze: [-1, 1], bridge: [-1, 1], taper: [-1, 1], contour: [0, 1], lipstick: [0, 1], shadowK: [0, 1], flushY: [.2, .36], flushNose: [0, 1] };
const FACE_NUM = { ...MORE, ...Object.fromEntries(Object.entries(MEASURES).filter(([k]) => !['tall', 'wide', 'headK'].includes(k))) }, FACE_COL = words('iris iris2 white lip paint shadow browC lashC'), FACE_NAME = { eye: 'eye', pupil: 'pupil', brow: 'brow', nose: 'nose', mouth: 'mouth', mark: 'mark', mark2: 'mark', form: 'form' };
const HEX = /^#[0-9a-f]{6}$/i, FLUSH = ['rose', 'peach', 'berry', 'brick'], KNOWN = new Set([...'hair beard top bottom hat extra'.split(' ').flatMap((k) => names(k).map((x) => k + ':' + x)), ...Object.keys(KIN).map((x) => 'kin:' + x)]), MOST = 24;
export const BLUSHES = FLUSH;

// ---------------------------------------------------------------- a recipe: { v, fem, kid, bare, race, parts, col, face, pose, wide, tall, headK }
const within = (x, [lo, hi], or) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x * 1e4) / 1e4)) : or);
/** only one part of these at a time */
const single = (id) => { const [kind] = id.split(':'); return kind === 'kin' ? PLACE[id] ?? null : kind === 'extra' ? null : kind; };
/** Anything at all in, a sound recipe out (or null when it is none). */
export function cleanRecipe(x) {
  if (!x || typeof x !== 'object' || x.v !== 1 || !Array.isArray(x.parts)) return null;
  const parts = [], held = new Set(); for (const id of x.parts.slice(0, 60)) { if (typeof id !== 'string' || !KNOWN.has(id) || parts.includes(id) || parts.length >= MOST) continue; const s = single(id); if (s && held.has(s)) continue; if (s) held.add(s); parts.push(id); }
  // everybody wears something, whatever the card says
  const i = parts.indexOf('top:barechest'); if (i >= 0 && (x.fem === true || x.kid === true)) parts[i] = 'top:tee'; for (const [kind, plain] of [['top:', 'top:tee'], ['bottom:', 'bottom:shorts']]) if (!parts.some((p) => p.startsWith(kind))) parts.push(plain);
  const col = {}; for (const k of COLOURS) { const h = x.col?.[k]; col[k] = typeof h === 'string' && HEX.test(h) ? h.toLowerCase() : PLAIN[k]; }
  const face = {}, F = x.face && typeof x.face === 'object' ? x.face : {}; for (const [k, list] of Object.entries(FACE_NAME)) if (FACE_PARTS[list].includes(F[k])) face[k] = F[k];
  for (const k in FACE_NUM) { const n = within(F[k], FACE_NUM[k]); if (n !== undefined) face[k] = n; } for (const k of FACE_COL) if (typeof F[k] === 'string' && HEX.test(F[k])) face[k] = F[k].toLowerCase(); face.lashes = F.lashes === true; if (FLUSH.includes(F.blush)) face.blush = F.blush;
  const M = MEASURES; return { v: 1, fem: x.fem === true, kid: x.kid === true, bare: x.bare === true, shape: x.kid !== true && (x.fem === true ? WOMEN : MEN).includes(x.shape) ? x.shape : null, race: typeof x.race === 'string' && Object.keys(PEOPLES).includes(x.race) ? x.race : null, parts, col, face, pose: POSE_NAMES.includes(x.pose) ? x.pose : PLAIN_POSE, wide: within(x.wide, M.wide, 1), tall: within(x.tall, M.tall, 1), headK: within(x.headK, M.headK, 1.02), ...(x.gore === true ? { gore: true } : {}), ...(INSTRUMENT_LIST.includes(x.plays) ? { plays: x.plays } : {}) };
}
const PLAIN = { skin: '#efc39c', hair: '#3c2a24', tip: '#6a4a3a', top: '#546c86', trim: '#e0d8c8', bottom: '#4a4650', shoe: '#33303a', accent: '#c05a40', linen: '#ece6da', leather: '#4a3a32', wood: '#8a6440', metal: '#c0c6ce', horn: '#d8cbb0', fur: '#8a6a4c', inner: '#e8cdb8', glow: '#f0e0a0', dark: '#322a30', sash: '#9a3c3c' };

const SKIRTS = words('dressy pleats midi kneeskirt pencil tassel robeskirt qun skirt hem gown robe robes techskirt starskirt ragskirt wrapped chima'), TUCKED = words('jeogori sweater turtleneck striped tee hoodie techjacket meshvest bodysuit puffer layered ragvest'), LONG = /^top:(gown|vest|coat|longcoat|gambeson|raincoat|trench|furcoat|tunic|doublet)$/;
/** hats that sit over the hair without pressing it flat */
/** hats all the hair goes into, but for what shows round the face */
const TUCKING = words('hood cowl'), HANGS = { plait: 'hair:underplait', underplait: 'hair:underplait', braids: 'hair:underbraids', underbraids: 'hair:underbraids', boxbraids: 'hair:underbraids' };
const LOOSE = words('headset visor halfmask headband guan gogglesup facecloth skullmask ragwrap gasmask');
/** hats that leave no hair to be seen */
const COVER = words('riothelm marinehelm greathelm executioner balaclava coif');
/** can this person stand like that? */
/** What hangs down over the legs from above: it stands out like a board on somebody who squats. */
const TAILS = /^(top:(gown|coat|longcoat|gambeson|raincoat|trench|furcoat|patchcoat|redingote|tunic|doublet|surcoat|vestments|lamellar|mail|leatherarmor)|extra:(apron|work|tabard))$/;
const canPose = (R, name) => { const P = POSES[name], low = placed(R.parts, 'lower'); return !!P && !(P.armed && !isArmed(R)) && !(P.legs && (low ? low !== 'kin:goatlegs' : SKIRTS.includes(inside(R.parts, 'bottom')) || R.parts.some((x) => TAILS.test(x)))); };
/** the poses there are for this person */
export const posesFor = (R) => POSE_NAMES.filter((x) => canPose(R, x));
const inside = (parts, kind) => parts.find((x) => x.startsWith(kind + ':'))?.slice(kind.length + 1), placed = (parts, where) => parts.find((x) => PLACE[x] === where);
/** What Solo needs to draw them. */
export function figureOf(recipe) {
  const R = recipe, lower = placed(R.parts, 'lower'), skull = placed(R.parts, 'head') ?? placed(R.parts, 'bones'), hat = inside(R.parts, 'hat'), bottom = lower ? null : inside(R.parts, 'bottom'), legless = lower === 'kin:snakebody' || lower === 'kin:fishbody', skirted = legless || SKIRTS.includes(bottom), beast = !!placed(R.parts, 'head');
  const parts = R.parts.filter((x) => x !== skull && !(COVER.includes(hat) && x.startsWith('hair:')) && !(beast && (PLACE[x] === 'bones' || PLACE[x] === 'nose' || x.startsWith('beard:'))) && !(lower && /^bottom:|^extra:(apron|work)$/.test(x)))
    .map((x) => (TUCKING.includes(hat) && x.startsWith('hair:') ? (HANGS[x.slice(5)] ?? 'hair:under') : hat && !LOOSE.includes(hat) && x.startsWith('hair:') ? x + '~hat' : skirted && TUCKED.some((t) => x === 'top:' + t) ? x + '~tuck' : lower && LONG.test(x) ? (R.fem ? 'top:bodice' : 'top:jerkin') : x));
  if (R.gore) parts.forEach((x, i) => { if (/^(top|bottom):[^~]+$/.test(x)) parts[i] = x + '~gore'; });   // the infected dead: their clothes soaked in blood
  if (lower === 'kin:snakebody' && parts.some((x) => /^top:(bodice|jerkin)$/.test(x))) parts.push('kin:sash');
  parts.unshift(skull ?? (R.bare || placed(R.parts, 'ears') ? 'head:bare' : 'head'));
  const col = []; for (const k of COLOURS) col[SLOT[k]] = R.col[k]; const how = holds(parts), armed = parts.some((x) => GEAR.arms.includes(x.slice(6)) && x.startsWith('extra:')), basket = parts.includes('extra:basket');
  return { parts, col, face: { form: 'oval', ...R.face }, kid: R.kid, fem: R.fem, shape: R.shape ?? undefined, skirted, legless, wide: R.wide, tall: R.tall, headK: R.headK, race: R.race ?? undefined, plays: R.plays, carry: basket, ...(armed ? { held: how, carry: true } : {}), planted: legless || lower === 'kin:horsebody' || lower === 'kin:spiderbody', pose: poseMove(canPose(R, R.pose) ? R.pose : PLAIN_POSE), also: POSES[R.pose]?.also ?? [], still: basket ? 'stillC' : legless ? 'still0' : 'still1' };
}
/** The recipe of somebody the town or the party made. */
export function recipeOf(who) { const col = {}; for (const k of COLOURS) if (who.col[SLOT[k]]) col[k] = who.col[SLOT[k]];
  return cleanRecipe({ v: 1, fem: !!who.fem, kid: !!who.kid, bare: who.parts.includes('head:bare') && !who.parts.some((x) => PLACE[x] === 'ears'), shape: who.shape, race: who.race, gore: who.parts.some((x) => x.endsWith('~gore')), parts: who.parts.map((x) => x.split('~')[0]).filter((x) => x !== 'head' && x !== 'head:bare' && x !== 'kin:sash'), col, face: who.face, wide: who.wide, tall: who.tall, headK: who.headK }); }
export const dice = (s) => { let x = (s * 7919 + 13) % 2147483647 || 1; const r = () => (x = (x * 16807) % 2147483647) / 2147483647; r(); r(); return r; };
const GROWN = ['tipsy', 'charming'];
/** Somebody new, with a way of standing of their own. o: { set, race, fem, kid } */
export const shapesFor = (R) => (R.kid ? [] : R.fem ? WOMEN : MEN);
export function rollRecipe(seed, o = {}) { let who = person(seed, { fem: o.fem, kid: o.kid, set: o.set === 'medieval' ? undefined : o.set }); if (o.race && PEOPLES[o.race]) who = makeKin(who, o.race, dice(seed * 7 + 3), who); const N = recipeOf(who), D = dice(seed * 3 + 11), list = posesFor(N).filter((x) => !(who.kid && GROWN.includes(x))); return { ...N, pose: list[Math.floor(D() * list.length)] }; }

// ---------------------------------------------------------------- changing one thing
/** What they have on of this kind (hair, top, ears...), or null */
export const worn = (R, kind) => (PART_KINDS.has(kind) ? inside(R.parts, kind) : placed(R.parts, kind)?.slice(4)) ?? null;
const PART_KINDS = new Set(['hair', 'beard', 'top', 'bottom', 'hat']);
/** Puts on one of this kind in place of the last; null takes it off. */
export function wear(R, kind, name) { const own = PART_KINDS.has(kind), parts = R.parts.filter((x) => (own ? !x.startsWith(kind + ':') : PLACE[x] !== kind)); if (name) parts.push((own ? kind : 'kin') + ':' + name);
  return { ...R, parts, bare: kind === 'ears' ? false : R.bare }; }
/** Takes something along, or leaves it. */
export const toggle = (R, id) => ({ ...R, parts: R.parts.includes(id) ? R.parts.filter((x) => x !== id) : [...R.parts, id] });
const redress = (R, from, take) => ({ ...R, parts: [...R.parts.filter((x) => !take(x)), ...from.parts.filter(take)] });
/** Another outfit of a setting on the same person */
export function redressed(R, seed, set) { const from = rollRecipe(seed, { set, fem: R.fem, kid: R.kid }), take = (x) => /^(top|bottom|hat|extra):/.test(x), N = redress(R, from, take); return { ...N, col: { ...R.col, ...Object.fromEntries(words('top trim bottom shoe accent linen leather wood metal').map((k) => [k, from.col[k]])) } }; }
/** Another face, or one in the manner of a kind of series; eye colour stays */
export function refaced(R, seed, style) { const r = dice(seed), F = style ? FACE_STYLES[style] : null, rolled = rollFace(r, { fem: R.fem, kid: R.kid }), face = F ? { ...rolled, mark: 'none', mark2: 'none', lip: undefined, shadow: undefined, ...F } : rolled; return cleanRecipe({ ...R, face: { ...face, iris: R.face.iris, iris2: R.face.iris2 } }); }
/** blush as it comes out on this skin, for a swatch */
export const blushSwatch = (skin, tone) => '#' + blushOn(skin, tone).map((x) => Math.round(Math.min(1, x) * 255).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- the recipe in a PNG: one tEXt chunk before the end
const WORD = 'marinara-figure', HEAD = 'data:image/png;base64,', LONGEST = 16384;
const bytesOf = (url) => Uint8Array.from(atob(url.slice(HEAD.length)), (c) => c.charCodeAt(0)), textOf = (d) => { let s = ''; for (let i = 0; i < d.length; i += 8192) s += String.fromCharCode(...d.subarray(i, i + 8192)); return s; };
/** [where it starts, how long its data is, its name] of every chunk */
function* chunks(d) { const v = new DataView(d.buffer, d.byteOffset, d.byteLength); for (let i = 8; i + 12 <= d.length;) { const n = v.getUint32(i); if (i + 12 + n > d.length) return; yield [i, n, textOf(d.subarray(i + 4, i + 8))]; i += 12 + n; } }
export function writeRecipe(url, recipe) {
  const d = bytesOf(url), end = [...chunks(d)].find((c) => c[2] === 'IEND')?.[0]; if (end === undefined) return url;
  const text = 'tEXt' + WORD + '\0' + JSON.stringify(recipe).replace(/[^\x20-\x7e]/g, ''), body = Uint8Array.from(text, (c) => c.charCodeAt(0)), out = new Uint8Array(d.length + body.length + 8), v = new DataView(out.buffer);
  out.set(d.subarray(0, end)); v.setUint32(end, body.length - 4); out.set(body, end + 4); v.setUint32(end + 4 + body.length, crc32(body)); out.set(d.subarray(end), end + 8 + body.length); return HEAD + btoa(textOf(out)); }
const seen = new Map();
/** The recipe in a walk sheet, or null when it is a drawing. */
export function readRecipe(sheet) {
  const url = typeof sheet === 'string' ? sheet.split('#gear=')[0] : sheet;
  if (typeof url !== 'string' || !url.startsWith(HEAD)) return null; if (seen.has(url)) return seen.get(url);
  let found = null; try { const d = bytesOf(url); for (const [i, n, name] of chunks(d)) { if (name !== 'tEXt' || n > LONGEST) continue; const s = textOf(d.subarray(i + 8, i + 8 + n)); if (s.startsWith(WORD + '\0')) { found = cleanRecipe(JSON.parse(s.slice(WORD.length + 1))); break; } } } catch { found = null; }
  if (seen.size > 15) seen.delete(seen.keys().next().value); seen.set(url, found); return found;
}
