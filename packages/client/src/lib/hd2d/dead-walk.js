// @ts-nocheck
// The walking dead of a dead city's streets (zombie towns, the owner 2027-01-02: "outside of barricades zombies should
// wander around, like enemies would normally in a dungeon. A zombie touching the player would initiate combat like
// normal"). They shamble about the open ground outside the survivors' walls, never inside them; one that sees the party
// near comes for it, and one that reaches it calls the fight (onCatch, with how many stand close enough to join).
import * as THREE from 'three';
import { Solo } from './folk3d/folk.js';
import './folk3d/wardrobe.js';
import { foe } from './folk3d/foes.js';

const KINDS = ['deadtee', 'deadhood', 'deadoffice', 'deadwork', 'deadcoat', 'deadtee'];
const SEE = 5.5, TOUCH = .62, SHAMBLE = .55, LUNGE = 1.15, JOIN = 3;

/** Raises the dead on open ground outside the walls, away from where the party came in. */
export function raiseDead(W, { seed, count, inside, start, open, rng, near, apart = 3 }) {
  const spots = [];
  for (let k = 0; k < 400 && spots.length < count; k++) {
    const x = near ? Math.floor(near[0] + (rng() - .5) * 8) : 1 + Math.floor(rng() * (open.w - 2)), y = near ? Math.floor(near[1] + (rng() - .5) * 8) : 1 + Math.floor(rng() * (open.h - 2));
    if (x < 1 || y < 1 || x > open.w - 2 || y > open.h - 2) continue;
    if (!open.at(x, y) || inside(x, y) || Math.hypot(x - start[0], y - start[1]) < 9 || spots.some((s) => Math.hypot(s[0] - x, s[1] - y) < apart)) continue;
    spots.push([x, y]);
  }
  return spots.map(([x, y], i) => {
    const s = new Solo(foe(KINDS[(seed + i) % KINDS.length], seed * 13 + i * 7), { q: .5 });
    s.root.castShadow = true;
    W.dead3d.add(s.root);
    return { s, pos: new THREE.Vector2(x + .5, y + .5), home: [x, y], roam: 8, tgt: null, wait: rng() * 3, calm: 0, rng };
  });
}

/** Walks them one frame. `hits(x, y)` says a spot is blocked; `lead` is where the party's leader stands. */
export function walkDead(list, dt, { hits, inside, lead, hAt, onCatch, halted, path }) {
  if (!list?.length) return;
  for (const D of list) {
    D.calm = Math.max(0, D.calm - dt);
    const dx = lead.x - D.pos.x, dy = lead.y - D.pos.y, far = Math.hypot(dx, dy);
    const hunting = !halted && !D.calm && far < SEE && !inside(lead.x, lead.y);
    let speed = 0;
    if (hunting) {
      if (far < TOUCH) {
        const near = list.filter((o) => !o.calm && Math.hypot(o.pos.x - lead.x, o.pos.y - lead.y) < JOIN);
        for (const o of near) o.calm = 12;
        onCatch?.(Math.max(1, Math.min(6, near.length)), near);
        continue;
      }
      // round a fence or a wall by the streets, never through held ground; straight at the party when nothing stands between
      D.think = (D.think ?? 0) - dt;
      if (D.think <= 0) { D.think = 1; const r = far > 1.2 && path?.(Math.floor(D.pos.x), Math.floor(D.pos.y), Math.floor(lead.x), Math.floor(lead.y)); D.route = r && r.length < 16 && !r.some(([x, y]) => inside(x + .5, y + .5)) ? r : null; }
      while (D.route?.length && Math.hypot(D.route[0][0] + .5 - D.pos.x, D.route[0][1] + .5 - D.pos.y) < .3) D.route.shift();
      D.tgt = D.route?.length && far > 1.2 ? [D.route[0][0] + .5, D.route[0][1] + .5] : [lead.x, lead.y];
      speed = LUNGE;
    } else if (!D.tgt) {
      D.wait -= dt;
      if (D.wait <= 0) { D.tgt = [D.home[0] + .5 + (D.rng() - .5) * D.roam, D.home[1] + .5 + (D.rng() - .5) * D.roam]; D.wait = 2 + D.rng() * 4; }
    }
    if (D.tgt) {
      const gx = D.tgt[0] - D.pos.x, gy = D.tgt[1] - D.pos.y, dd = Math.hypot(gx, gy);
      if (dd < .15) D.tgt = null;
      else {
        speed ||= SHAMBLE;
        const st = Math.min(dd, speed * dt), nx = D.pos.x + gx / dd * st, ny = D.pos.y + gy / dd * st;
        // the walls hold them: never a step onto held ground, nor into a wall or a house
        if (hits(nx, ny) || inside(nx, ny)) { D.tgt = null; D.route = null; D.think = Math.min(D.think ?? 0, .2); speed = 0; }
        else { D.pos.set(nx, ny); D.s.root.rotation.y = Math.atan2(gx, gy); }
      }
    }
    D.s.update(dt, speed);
    D.s.root.position.set(D.pos.x, hAt(D.pos.x, D.pos.y), D.pos.y);
  }
}

export function dropDead(list) { for (const D of list || []) D.s.dispose(); }
