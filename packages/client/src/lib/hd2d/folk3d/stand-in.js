// @ts-nocheck
// A party member's 3D figure, in towns, rooms, dungeons and on the map: the person put together on their card, or one of the
// setting's own four when the card has no sprite.
import * as THREE from 'three';
import { castFigure, KNIGHT } from './cast.js';
import { Mover, poseAt, stand } from './motion.js';
import { Solo } from './folk.js';
import { inColours, inGear, splitGear } from './colours.js';
import { companionFigure } from './companion.js';
import { PARTIES, partyFigure } from './party.js';
import { figureOf, readRecipe } from './recipe.js';
import { unarmedWorld } from '../../unarmed-world';
import { plainBeastOf } from '../../plain-beasts';
import { petSize } from './pet.js';
import { instrumentMeshes, onChair } from './instruments.js';
import { SEAT } from './life.js';
import { disarmed } from './unarmed.js';
import './life.js';
import { PLAYING, WORKING, atWork, toolMeshes, workOf, workSet } from './work.js';

const STOCK = /party-sprites\/(\w+)\/([0-3])\.png(?:\?who=([^&#]+)(?:&look=([^&#]+))?)?$/;
export const isStock = (sheet) => STOCK.test(splitGear(sheet)[0] ?? '');
/** what the member's card says they look like (lib/figure-look.ts), or null */
const lookOf = (s) => { try { const L = s ? JSON.parse(decodeURIComponent(s)) : null; return L && typeof L === 'object' ? L : null; } catch { return null; } };
const named = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
/** what the fantasy four hold: a lance, a book, a sword that stays at the hip until it is needed, a staff */
const HOLD = ['spear', 'book', 'one', 'staff'];
/** the parts of theirs that are weapons, left out in a cozy world */
const WEAPONS = [['lance'], [], ['sword', 'gripR'], []];

/** One of the fantasy four with the same ways to move as everyone made of parts (folk.js Solo). */
export class Cast {
  /** dye: { colours, gear } of a leader without a card (colours.js splitGear): only the knight can wear them */
  constructor(i, dye) { const C = dye?.colours, own = i ? null : { ...(C ? { top: C.main, ...(C.mark ? {} : { trim: C.second }) } : {}), ...Object.fromEntries(Object.keys(KNIGHT).filter((k) => dye?.gear?.[k]).map((k) => [k, dye.gear[k]])) }; this.dyed = i ? null : { ...KNIGHT, ...own };
    this.root = new THREE.Group(); this.figure = castFigure(i, undefined, own && Object.keys(own).length ? this.dyed : undefined); this.root.add(this.figure); this.away = unarmedWorld() ? WEAPONS[i % 4] : []; this.mover = new Mover(this.away.length ? 'none' : HOLD[i % 4], { small: [1, .55, 1, .6][i % 4], sheathed: i % 4 === 2 && !this.away.length }); this.who = { tall: 1 }; this.update(0); }
  update(dt, speed = 0) { this.show(this.mover.update(dt, speed), Math.min(1, speed * .4), this.mover.stride); }
  show(P, wind = 0, phase = 0) { const f = this.figure, J = f.userData.J, M = this.mover; stand(f, P); if (J.gripR) J.gripR.scale.setScalar(M.ready || M.move ? 1 : .001); for (const w of this.away) J[w]?.scale.setScalar(.001); f.position.copy(f.userData.rig.all); f.quaternion.copy(f.userData.rig.q); f.userData.wind = [0, -.05 - .2 * wind, .18 + .55 * wind, wind > .3 ? phase % 1 : this.mover.t * .25]; }
  /** where a joint is just now, in the figure's own space */
  spot(name, out = new THREE.Vector3()) { const j = this.figure.userData.J[name]; if (!j) return null; let m = j; out.set(0, 0, 0); while (m && m !== this.root) { m.updateMatrix(); out.applyMatrix4(m.matrix); m = m.parent; } return out; }
  /** t seconds into a move, or t of the way round a gait: for pictures */
  at(name, t) { this.mover.ready = true; this.show(poseAt(this.mover, name, t)); }
  dispose() { this.root.removeFromParent(); this.figure.userData.skeleton.dispose(); }
}

/** what a party member gets up to when nobody goes anywhere for a while; those with something in hand keep to what one hand can do */
const IDLE = { free: ['stretch', 'listen', 'tell', 'floor', 'laugh', 'listen'], full: [null, 'laugh', null] };
/** what one of the old fantasy four holds, put away while they work */
const KEPT = ['lance', 'book', 'staff', 'tray', 'sword'];
/** One who is only an animal (lib/plain-beasts.ts), on its own four legs. Its body comes with the bestiary's, which is only fetched when there is one. */
function beastIn(sheet, down) {
  const root = new THREE.Group(), I = { root, figure: { root, who: { tall: .5, headK: 1 } }, turn: 0, speed: 0 }; let body = null, gone = false, unit = 1;
  import('../../board3d/casting.js').then(({ rolesFor, bodyOf }) => { if (gone) return; const role = rolesFor({ png: sheet }); body = role && bodyOf(role, .5); if (!body) return;
    unit = petSize(body, role.long).k; body.root.scale.setScalar(unit); root.add(body.root); if (down) body.mover.play('die', { after: 'die', speed: 50 }); body.update(.01, 0); }).catch((e) => console.error('[beast]', e));
  I.step = (dt, dx, dz) => { const d = Math.hypot(dx, dz), walks = d > 1e-6 && d < 1; if (dt <= 0) return;
    if (walks) { const to = Math.atan2(dx, dz) - I.turn; I.turn += Math.atan2(Math.sin(to), Math.cos(to)) * Math.min(1, dt * 9); }
    I.speed += ((walks ? d / dt : 0) - I.speed) * Math.min(1, dt * 14); root.rotation.y = I.turn; body?.update(dt, I.speed / unit); };
  I.drop = () => { gone = true; root.removeFromParent(); body?.dispose(); body = null; };
  return I;
}
/** what they play: as their card's sprite was made, else the instrument in their bag */
const playsOwn = (who, plays) => (who.plays || !plays ? who : { ...who, plays });
/** png: the member's walk sheet. Null when it is their own drawing, or none. down: they lie on the ground until the party walks on.
 *  works: they play the Overworld's work (work.js WORKING) while it is theirs: the places the party stands in pass it, pictures don't. */
export function standIn(sheet, down = false, works = false) {
  if (plainBeastOf(sheet)) return beastIn(sheet, down);
  const [png, dye] = splitGear(sheet);
  const made = readRecipe(png), m = made ? [png, '', String(made.parts.length % 4)] : png && STOCK.exec(png); if (!m || !(made || m[1] === 'high_fantasy' || PARTIES[m[1]])) return null;
  const cozy = unarmedWorld(), bare = (who) => (cozy ? disarmed(who) : who);
  const own = !made && m[3], F = made ? new Solo(bare(dye ? playsOwn(inGear(inColours(figureOf(made), dye.colours), dye.gear), dye.plays) : figureOf(made))) : own ? companionFigure(m[1], named(own), undefined, cozy ? { ...lookOf(m[4]), unarmed: true } : lookOf(m[4])) : m[1] === 'high_fantasy' && cozy ? companionFigure(m[1], 'traveler ' + m[2], undefined, { folk: true, unarmed: true }) : m[1] === 'high_fantasy' ? new Cast(+m[2], dye) : partyFigure(m[1], +m[2], undefined, (who) => bare(dye ? playsOwn(inGear(inColours(who, dye.colours), dye.gear), dye.plays) : who)), root = F.root, M = F.mover, busy = m[1] === 'high_fantasy' && !own && !cozy ? +m[2] !== 2 && !F.away.length : !!M && !['none', undefined].includes(M.held), I = { root, figure: F, turn: 0, speed: 0, still: 0, next: 16 + +m[2] * 7, round: +m[2], plays: F.who?.plays ?? (F.who?.parts || F instanceof Cast ? dye?.plays : null) ?? null, seat: null };
  /** whether they can play what they play on a chair (the robes of two of the fantasy four don't fold) */
  I.sitsToPlay = !!I.plays && onChair(I.plays, F.who?.skirted) && !(F instanceof Cast && +m[2] % 2);
  /** standing about for long: a while of something, then a while of nothing */
  const lie = (walks) => { if (walks) { I.lies = false; I.still = 0; if (M.rest === 'die') M.keep(null); } else if (!I.lies && (I.still += 1) > 20) { I.lies = true; M.play('die', { after: 'die', speed: I.fell ? 2 : 50 }); I.fell = true; } };
  if (down && M?.play) { I.lies = I.fell = true; M.play('die', { after: 'die', speed: 50 }); }
  const idle = (dt, walks) => { if (!M?.keep) return; if (down) return lie(walks); if (walks) { if (I.still > 0 && M.rest === I.doing && I.doing) M.keep(null); I.doing = null; I.still = 0; I.next = 16 + +m[2] * 7; return; }
    I.still += dt; if (I.still < I.next) return; const list = made ? (busy ? F.who.also.filter((x) => x === 'laugh') : F.who.also.filter((x) => x !== 'floor' || !(F.who.skirted || F.who.planted))) : busy ? IDLE.full : F.who?.skirted ? IDLE.free.filter((x) => x !== 'floor') : IDLE.free, name = I.doing || !list.length ? null : list[I.round++ % list.length]; if (I.doing && M.rest !== I.doing) { I.doing = null; return; } M.keep(name); I.doing = name; I.next = I.still + (name === 'floor' ? 24 : name === 'stretch' ? 4.2 : name === 'laugh' ? 3.7 : name ? 9 : 12); };
  /** dx, dz: how far they went since the last step, in the figure's own size */
  /** at work: the tool in hand, what they work on in front of them, turned to be seen side on; null stops */
  let job = null;
  const work = (skill, bare = false) => { if ((job?.skill ?? null) === skill) return; if (job) { job.stop(); job = null; } const W = skill && workOf(skill); if (!W || (W.music && !F.who?.parts && !(F instanceof Cast))) return;
    // one of the old fantasy four: their weapons are bones of one body and shrink away, the instrument hangs on their chest and hands
    if (W.music && F instanceof Cast) { const J = F.figure.userData.J, was = M.held, old = { R: J.gripR, L: J.gripL }, kept = [...KEPT.map((k) => J[k]), J.gripR, J.gripL].filter(Boolean), hands = {}, held = instrumentMeshes(W.music, W.seated); M.held = 'none';
      for (const n of ['R', 'L']) { const g = (hands['grip' + n] = new THREE.Group()); g.position.set(0, -.258, 0); J['fore' + n].add(g); J['grip' + n] = g; }
      for (const [joint, x] of held) (hands[joint] ?? J[joint] ?? J.body).add(x);
      M.keep(W.doing); job = { skill, update: (dt) => { F.update(dt, 0); for (const o of kept) o.scale.setScalar(.001); for (const g of Object.values(hands)) g.scale.setScalar(1); }, stop: () => { M.keep(null); M.held = was; for (const [, x] of held) { x.removeFromParent(); x.geometry.dispose(); x.material.dispose(); } for (const n of ['R', 'L']) { hands['grip' + n].removeFromParent(); if (old[n]) J['grip' + n] = old[n]; else delete J['grip' + n]; } for (const o of kept) o.scale.setScalar(1); F.update(0, 0); } }; return; }
    const set = W.music || (bare && !W.sits) ? new THREE.Group() : workSet(skill); if (!set.userData.dispose) set.userData.dispose = () => {}; root.add(set);
    if (F instanceof Cast) { const J = F.figure.userData.J, made = [], was = M.held, tools = toolMeshes(W.tool); M.held = 'none';
      // (their weapons are bones of one body: shrunk away, and their hands get joints of their own for the tool)
      const kept = [...KEPT.map((k) => J[k]).filter(Boolean), ...['R', 'L'].map((n) => J['grip' + n]).filter(Boolean)], old = { R: J.gripR, L: J.gripL }; for (const o of kept) o.scale.setScalar(.001);
      const hand = (n) => { const g = new THREE.Group(); g.position.set(0, -.258, 0); J['fore' + n].add(g); J['grip' + n] = g; made.push(n); return g; };
      if (tools) { hand('R').add(tools.R); hand('L').add(tools.L); }
      M.keep(W.doing); job = { skill, update: (dt) => { F.update(dt, 0); for (const o of kept) o.scale.setScalar(.001); for (const n of made) J['grip' + n].scale.setScalar(1); }, stop: () => { M.keep(null); M.held = was; if (tools) for (const g of [tools.R, tools.L]) g.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); for (const n of made) { J['grip' + n].removeFromParent(); if (old[n]) J['grip' + n] = old[n]; else delete J['grip' + n]; } for (const o of kept) o.scale.setScalar(1); F.update(0, 0); set.removeFromParent(); set.userData.dispose(); } }; }
    else if (F.who?.parts) { const at = new Solo(atWork(F.who, skill)); for (const o of F.own) o.visible = false; root.add(at.root); at.mover.keep(W.doing);
      job = { skill, update: (dt) => at.update(dt, 0), stop: () => { at.dispose(); for (const o of F.own) o.visible = true; set.removeFromParent(); set.userData.dispose(); } }; }
    else { set.removeFromParent(); set.userData.dispose(); return; }
    if (bare) return;   // at a counter or stove of the room itself: they keep facing it
    // side on to the camera, a little towards it, whichever side is nearer where they faced
    const side = Math.sin(I.turn) >= 0 ? 1 : -1; I.turn = side * 1.25; root.rotation.y = I.turn; };
  I.step = (dt, dx, dz) => { const d = Math.hypot(dx, dz), walks = d > 1e-6 && d < 1; if (dt <= 0) return;
    // I.job: the work of the room they stand in (a company member at the business's counter or stove): a life skill played
    // without props of its own (the room has the stove), or a plain doing such as arms folded by the door
    if (I.job && !walks && !down) { if (workOf(I.job)) { work(I.job, true); if (job) { job.update(dt); return; } } else { if (M?.keep && M.rest !== I.job) M.keep(I.job); root.rotation.y = I.turn; F.update(dt, 0); return; } }
    if (works) { const now = WORKING.now, mine = now && now.sheet === sheet && !down && !walks; if (mine) { work(now.skill); I.working = true; I.playing = null; if (job) { job.update(dt); return; } } else if (I.working) { I.working = false; work(null); } }   // (the music below is a job too, and not this one's to stop)
    // whoever plays an instrument takes it out when they have stood about for a while, and puts it away to walk on
    const asked = PLAYING.now?.get(sheet);
    if (asked && !walks && !down) { I.playing = asked; I.asked = true; work('play:' + asked, true); }
    else if (I.asked) { I.asked = false; I.playing = null; I.rest = -12; work(null); }   // the performance is over: they put the instrument away
    else if (I.plays && !down) { if (walks) { I.rest = 0; if (I.playing) { I.playing = null; work(null); } } else { I.rest = (I.rest ?? 0) + dt; const first = PLAYING.evening ? 2.5 : 9, k = (I.rest - first) % 75, on = !PLAYING.now && I.rest > first && k < (PLAYING.evening ? 62 : 48), skill = on ? (I.seat ? 'sitplay:' : 'play:') + I.plays : null; if (on !== !!I.playing || (on && job && job.skill !== skill)) { I.playing = on ? I.plays : null; work(skill, true); } } }
    // on a chair (town-scene.js takeChairs): up onto it, and sitting between two tunes
    const sits = I.seat && !walks && !down; I.up = Math.max(0, Math.min(1, (I.up ?? 0) + (sits ? dt : -dt) * 3)); if (sits) I.at = I.seat; if (I.at) { const e = I.up * I.up * (3 - 2 * I.up); root.position.set(I.at.x * e, (I.at.h - SEAT * (F.who?.tall ?? 1)) * e, I.at.z * e); if (!I.up) I.at = null; }
    const faces = sits ? I.seat.turn : 0;
    if (sits && !(I.playing && job)) { if (M?.keep && M.rest !== 'sit') M.keep('sit'); I.sat = true; I.turn += Math.atan2(Math.sin(faces - I.turn), Math.cos(faces - I.turn)) * Math.min(1, dt * 5); root.rotation.y = I.turn; I.speed = 0; F.update(dt, 0); return; }
    if (I.sat && !sits) { I.sat = false; M?.keep?.(null); }
    if (I.playing && job) { PLAYING.heard = performance.now(); I.turn += Math.atan2(Math.sin(faces - I.turn), Math.cos(faces - I.turn)) * Math.min(1, dt * 3); root.rotation.y = I.turn; job.update(dt); return; }
    // the others listen while one of them plays, and clap along now and then
    if (M?.keep && F.who?.parts && !busy && !down) { const hears = !walks && performance.now() - PLAYING.heard < 400, name = hears ? (Math.floor(performance.now() / 11000 + (F.who.seed ?? sheet.length)) % 3 ? 'listen' : 'clap') : null;
      if (hears) { I.hears = (I.hears ?? 0) + dt; if (I.hears > 1.2) { if (M.rest !== name) M.keep(name); I.doing = null; root.rotation.y = I.turn; I.speed = 0; F.update(dt, 0); return; } } else if (I.hears) { if (I.hears > 1.2) M.keep(null); I.hears = 0; } }
    idle(dt, walks); if (walks) { const to = Math.atan2(dx, dz) - I.turn; I.turn += Math.atan2(Math.sin(to), Math.cos(to)) * Math.min(1, dt * 12); }
    I.speed += ((walks ? d / dt : 0) - I.speed) * Math.min(1, dt * 14); root.rotation.y = I.turn; F.update(dt, I.speed); };
  I.drop = () => { job?.stop(); job = null; F.dispose(); };
  return I;
}
