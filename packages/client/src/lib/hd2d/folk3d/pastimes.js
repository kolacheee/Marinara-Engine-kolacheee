// @ts-nocheck
// What each person of a town does while they aren't walking: who talks to whom, who takes which seat, who sweeps or plays.
import { SEAT, SITS } from './life.js';
import { lasts } from './motion.js';
import { NEEDS } from './tools.js';
import './work.js';   // the work loops (salvage) the scavengers use
import './instruments.js';   // and the ways of playing music

const part = (name) => (NEEDS[name] ? 'extra:' + NEEDS[name] : null), hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** how many of each tool a town shows at once */
export const TOOLS = Object.fromEntries(Object.values(NEEDS).map((t) => ['extra:' + t, 14]));
/** seats a second, thought through again */
const THINK = .4;

/** count: how many people. who(i) -> { tall, skirted, kid, set }. seats: [{ x, z, h: over the ground, tx, tz: the way they face, c: the
 *  spot people walk to, over: true when their feet hang over an edge }]. */
export function pastimes({ count, who, seats = [] }) {
  const P = Array.from({ length: count }, (_, i) => ({ name: null, t: hash(i, 1) * 5, k: 0, seat: null, with: -1, face: null, wait: hash(i, 2) * THINK, own: null, greet: -hash(i, 6) * 60, out: {} })), taken = new Map();
  const leave = (i) => { const p = P[i]; if (p.seat) { taken.delete(p.seat); p.seat = null; } p.with = -1; p.face = null; }, start = (p, name) => { if (p.name === name) return; if (p.name && name && SITS.has(p.name) !== SITS.has(name)) p.k = Math.min(p.k, .5); p.name = name; };
  let clock = 0;
  /** what someone does with nobody about */
  const alone = (i, w, evening, turn) => { const r = hash(i, turn); if (w.kid) return r < .4 ? 'hop' : r < .7 && !w.skirted ? 'squat' : null; if (r < .14 && !evening) return 'sweep_floor'; return r < .24 ? 'stretch' : null; };
  const seated = (i, w, evening, turn, beside) => { if (beside >= 0) return (turn + (i < beside ? 1 : 0)) % 2 ? 'sittalk' : 'sit'; const r = hash(i * 3, Math.floor(turn / 9)); if (w.kid) return 'sit'; return r < .24 && !evening ? 'sitread' : r < (evening ? .55 : .42) ? 'sitdrink' : r < .52 ? 'doze' : 'sit'; };
  return {
    P,
    /** gives someone one thing to do for good (a musician, a farmhand, whoever fishes): { name, face: [x, z], seat, tool and also: the
     *  parts they hold for it, where it isn't the usual tool } */
    set(i, own) { P[i].own = own; P[i].name = own.name; P[i].k = 1; P[i].face = own.face ?? null; P[i].seat = own.seat ?? null; if (own.seat) taken.set(own.seat, i); },
    tick(dt) { clock += dt; },
    /** x, z: where they stand; going: they walk. place: the seat they came for, if any. at: (j) -> [x, z] of another one who stands,
     *  or null. near: who stands close by. party: the party member next to them, or null. music: [x, z] of someone playing nearby. Returns
     *  what to draw (see Crowd.put), where to draw it, and the point they look at. */
    of(i, dt, { x, z, going, place, at, near, party, music, dance, evening, work }) {
      const p = P[i], w = who(i), o = p.out; o.doing = null; o.sx = o.sz = 0; o.seat = null; o.look = null;
      if (going) { if (p.name && !p.own) { leave(i); p.name = null; } p.k = 0; return o; }
      p.wait -= dt; p.greet -= dt;
      if (!p.own && p.wait <= 0) { p.wait = THINK * (.8 + hash(i, clock) * .4); const turn = Math.floor(clock / 3.4 + hash(i, 5));
        if (place && !p.seat && !taken.has(place)) { p.seat = place; taken.set(place, i); }
        let mate = -1; if (p.seat) { for (const j of near) if (P[j].seat && Math.hypot(P[j].seat.x - p.seat.x, P[j].seat.z - p.seat.z) < .95) { mate = j; break; } }
        else { let bd = 1.75; for (const j of near) { if (P[j].seat || P[j].own) continue; const q = at(j); if (!q) continue; const d = Math.hypot(q[0] - x, q[1] - z) - (P[j].with === i ? .5 : 0); if (d < bd) { bd = d; mate = j; } } }
        p.with = mate; const both = mate >= 0 ? Math.floor(clock / 3.4 + hash(Math.min(i, mate), Math.max(i, mate))) : 0;
        if (p.greet > 0) start(p, 'wave');
        else if (party && p.greet < -45 && !p.seat && hash(i, Math.floor(clock)) < .5) { p.greet = 1.7; start(p, 'wave'); }
        else if (p.seat) { start(p, seated(i, w, evening, both || turn, mate)); }
        else if (party) start(p, null);
        else if (work && !w.kid) { const r = hash(i, Math.floor(clock / 8 + hash(i, 8) * 3)); p.face = [work[0], work[1]];   // scavenging: pry, dig, sift; one in eight keeps watch, looking out
          if (r < .12) { p.face = [x * 2 - work[0], z * 2 - work[1]]; start(p, null); } else start(p, r < .48 ? 'salvage' : r < .72 && !w.skirted ? 'squat' : 'hoe'); }
        else if (music && !w.kid) { p.face = music; const r = hash(i, Math.floor(clock / 14)); start(p, dance || r < .3 ? 'dance' : r < .75 ? 'clap' : 'listen'); }
        else if (mate >= 0) { const speaks = (both + (i < mate ? 1 : 0)) % 2, r = hash(i + both * 7, 3); start(p, w.kid && r < .4 ? 'hop' : speaks ? (r < .5 ? 'talk' : 'tell') : r < .22 ? 'laugh' : 'listen'); }
        else start(p, alone(i, w, evening, Math.floor(clock / 19 + hash(i, 4)))); }
      p.k = p.name ? Math.min(1, p.k + dt * 2.4) : 0; p.t += dt;
      if (party && !p.seat && !p.own) o.look = party; else if (p.seat) o.look = { x: p.seat.x + p.seat.tx * 9, y: p.seat.z + p.seat.tz * 9 }; else if (p.face && (p.own || music || work)) o.look = { x: p.face[0], y: p.face[1] }; else if (p.with >= 0) { const q = at(p.with); if (q) o.look = { x: q[0], y: q[1] }; }
      if (p.seat) { const k = p.k * p.k * (3 - 2 * p.k); o.seat = p.seat; o.sx = (p.seat.x - x) * k; o.sz = (p.seat.z - z) * k; o.up = (p.seat.h - SEAT * w.tall) * k; } else o.up = 0;
      if (p.name) { const d = (o.d ??= {}); d.name = p.name; d.t = (p.t / lasts(p.name)) % 1; d.k = p.k; d.sits = SITS.has(p.name); d.tool = p.own?.tool ?? part(p.name); d.also = p.own?.also ?? null; o.doing = d; }
      return o; },
    free: (s) => !taken.has(s),
  };
}
