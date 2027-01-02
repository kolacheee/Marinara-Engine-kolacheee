// @ts-nocheck
// The people of a town as 3D figures: who they are, which way they turn, how far along their step they are.
import * as THREE from 'three';
import { Crowd, OUTFITS, TAILOR, person } from './folk.js';
import { bathed } from './wardrobe.js';
import './foes.js';
import { TOOLS } from './pastimes.js';
import { CYCLE } from './motion.js';
import { inColours } from './colours.js';
import { playing, withInstrument } from './instruments.js';
import { makeKin, NEIGHBOURS, PEOPLES } from './peoples.js';
import './animal-folk.js';
import { unarmedWorld } from '../../unarmed-world';
import { disarmed } from './unarmed.js';

/** Settings whose clothes are made for the 3D figures; the others still wear the drawn people. */
const DRESSED = new Set(['medieval', ...Object.keys(OUTFITS)]);
export const has3dFolk = (set) => DRESSED.has(set);

/** sets dressed apart from the setting whose peoples they share (hanbok over the eastern kit) */
const KIN_OF = { korean: 'eastern', japanese: 'eastern' };
const near = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

const dice = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** Someone of a setting; race: one of PEOPLES, or none for a human */
export function resident(p, set, race) { const r = dice(p.seed * 7 + 3), who = person(p.seed, { ...p, set }); const [people, animal] = (race ?? '').split(':'); return PEOPLES[people] ? makeKin(who, people, r, animal ? { ...who, variant: animal } : who) : who; }
/** n different ones of a list */
const some = (list, n, r) => { const left = [...list], out = []; while (left.length && new Set(out).size < n) out.push(...left.splice(Math.floor(r() * left.length), 1)); return out; };
/** Who shares a roof is of one people. people: { share: 0..1, races: names } for this town, else six to nine peoples the setting is used to, others in the next town */
function peopling(list, set, people, seed) { const N = NEIGHBOURS[set] ?? NEIGHBOURS[KIN_OF[set]] ?? NEIGHBOURS.medieval, all = (people?.races ?? N.races).filter((x) => PEOPLES[x.split(':')[0]]), r = dice(seed * 131 + 17), races = people?.races ? all : some(all, 6 + Math.floor(r() * 4), r), share = races.length ? people?.share ?? N.share : 0, homes = new Map(); return list.map((p) => { const key = p.home ?? 'own' + p.seed; if (!homes.has(key)) homes.set(key, r() < share ? races[Math.floor(r() * races.length)] : null); return p.role === 'guard' && share < 1 ? null : homes.get(key); }); }

/** Who shares a roof is much of a colour, and the town as mixed as it is told to be. */
const SKINS = TAILOR.SKIN;
function toned(list, tones, seed) { const homes = new Map(), all = tones.reduce((a, b) => a + b, 0); if (!(all > 0)) return list;
  return list.map((p) => { const key = p.home ?? 'own' + p.seed, r = dice(p.seed * 31 + 11); if (!homes.has(key)) { let at = dice(seed * 977 + homes.size * 131)() * all, k = 0; while (k < SKINS.length - 1 && (at -= tones[k] ?? 0) >= 0) k++; homes.set(key, k); }
    const own = homes.get(key), by = r() < .25 ? (r() < .5 ? -1 : 1) : 0; return { ...p, skin: SKINS[Math.max(0, Math.min(SKINS.length - 1, own + by))] }; }); }

/** list: [{ seed, kid, role, home, plays: an instrument (instruments.js) }]. place() them between begin() and end(), each by its number in the list. */
export function townFolk(list, { q = .3, set, people, seed = 1, tools, guards, tones } = {}) {
  if (tones?.length) list = toned(list, tones, seed);
  const played = {}; for (const p of list) if (p.plays) { const d = playing(p.plays); for (const k of [d.tool, d.also]) if (k && !TOOLS[k]) played[k] = (played[k] ?? 0) + 1; }   // only the instruments somebody here plays are made
  const race = peopling(list, set, people, seed), all = list.map((p, i) => p.who ?? (guards && p.role === 'guard' ? inColours(resident(p, set, race[i]), guards) : resident(p, set, race[i]))).map((w, i) => (list[i].bath ? bathed(w, seed + i * 31) : list[i].plays ? withInstrument(w, list[i].plays) : w)), who = unarmedWorld() ? all.map(disarmed) : all, C = new Crowd(who, { q, tools: { ...(tools ? Object.fromEntries(Object.keys(TOOLS).map((k) => [k, tools])) : TOOLS), ...played } }), n = who.length;
  const x = new Float32Array(n).fill(NaN), z = new Float32Array(n), turn = new Float32Array(n), step = new Float32Array(n), go = new Float32Array(n), pace = new Float32Array(n);
  const box = new THREE.Frustum(), M = new THREE.Matrix4(), at = new THREE.Sphere(new THREE.Vector3(), 1.6); let seen = null;
  who.forEach((_, i) => { turn[i] = list[i].turn ?? Math.sin(i * 7.3) * 1.3; step[i] = (i * .377) % 1; });
  return {
    group: C.group,
    tall: (i) => who[i].tall,
    who: (i) => who[i],
    /** the people they belong to ('dwarf', 'foxfolk'), null for a human */
    race: (i) => race[i] ?? null,
    get shown() { return C.shown; },
    begin(cam) { C.begin(); seen = null; if (cam && C.group.parent) { cam.updateMatrixWorld(); C.group.updateWorldMatrix(true, false); box.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(C.group.matrixWorld)); seen = box; } },
    /** look: a point they turn to while they stand; act: what they do there and the seat they do it on (pastimes.js) */
    place(i, px, y, pz, dt, look, act) { if (Number.isNaN(x[i])) { x[i] = px; z[i] = pz; }
      const dx = px - x[i], dz = pz - z[i], d = Math.hypot(dx, dz), walks = dt > 0 && d / dt > .3 && d < 1; x[i] = px; z[i] = pz;
      go[i] += ((walks ? 1 : 0) - go[i]) * Math.min(1, dt * 9);
      if (walks) { turn[i] = near(turn[i], Math.atan2(dx, dz), Math.min(1, dt * 9)); pace[i] += (d / dt / who[i].tall - pace[i]) * Math.min(1, dt * 6); step[i] += d / who[i].tall / ((pace[i] > 2.1 ? CYCLE.run : CYCLE.walk) * (who[i].skirted ? .62 : 1)); }
      else { step[i] += dt * .3; if (look) turn[i] = near(turn[i], Math.atan2(look.x - px, look.y - pz), Math.min(1, dt * 4)); }
      if (act?.seat) { px += act.sx; pz += act.sz; y += act.up; } at.center.set(px, y + .8, pz); if (seen && !seen.intersectsSphere(at)) return;
      C.put(i, px, y, pz, turn[i], step[i], go[i] > .5 ? (pace[i] > 2.1 ? 2 : 1) : 0, act?.doing, act?.load); },
    end() { C.end(); },
    /** lets go of the figures (a room's people, when the party leaves it) */
    drop() { C.group.removeFromParent(); C.drop(); C.pal?.dispose?.(); },
  };
}
