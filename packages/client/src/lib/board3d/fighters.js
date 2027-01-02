// @ts-nocheck
// The fighters of the 3D board as 3D figures: they stand on their squares, walk where the fight sends them, and act
// out what the fight says happened (a blow, a spell, a breath, a fall), with its effects. The board keeps its own
// tokens for clicks, bars and marks; this only draws.
import * as THREE from "three";
import { bodyOf, rolesFor, sizeOf } from "./casting.js";
import { bearing, lookOf, markOf, suits } from "./abilities.js";
import { mountEffects } from "./effects.js";
import { petSize } from "../hd2d/folk3d/pet.js";
import { ATTACKS, MOVES } from "../hd2d/folk3d/motion.js";
import { Solo } from "../hd2d/folk3d/folk.js";
import { atPlay, workOf } from "../hd2d/folk3d/work.js";
import { flourish } from "../hd2d/town-music.ts";
import { soloFor } from "../hd2d/folk3d/music.js";

const { PI, sin, cos, min, max, hypot, atan2, sign } = Math,
  V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
/** how far the figures lean back from upright, so that a camera high above still sees their faces */
const LEAN = 0.42;
// much of these is tail or wings: measured by their whole length their bodies would come out too small
const TAILED = {
  dragon: 1.4,
  drake: 1.35,
  wyvern: 1.4,
  hydra: 1.25,
  behir: 1.25,
  rex: 1.7,
  basilisk: 1.2,
  lizard: 1.2,
  plesiosaur: 1.2,
  phoenix: 1.25,
  griffon: 1.15,
  manticore: 1.2,
  tarrasque: 1.4,
  octopus: 0.85,
};
/** a grown person's height, and how long a creature of each size is, in squares */
const PERSON = 1.36,
  LONG = { tiny: 0.62, small: 0.95, medium: 1.3, large: 2.4, huge: 3.8, gargantuan: 5.2 },
  // where everybody stands on one square whatever their size, big ones reach over its edges and loom over the party
  ROOM = { large: 1.8, huge: 2.35, gargantuan: 2.9 },
  /** what the rules call somebody who covers so many squares a side */
  SPANS = ["", "", "large", "huge", "gargantuan"],
  GIANT = { large: 1.3, huge: 1.6, gargantuan: 1.9 };
const UP = new THREE.Vector3(0, 1, 0),
  RIGHT = new THREE.Vector3(1, 0, 0),
  RIFLE = ["gun", "aim"];
const wrap = (a) => atan2(sin(a), cos(a));
/** a disc and a ring that lie under somebody's feet */
const DISC = new THREE.CircleGeometry(1, 40),
  RING = new THREE.RingGeometry(0.86, 1, 56);

/** charge: who strikes runs all the way to their foe and back (there are no squares between them). toCamera: nobody turns their face quite away. */
const BOWL = new THREE.SphereGeometry(0.155, 18, 12),
  COLLAR = new THREE.TorusGeometry(0.075, 0.016, 6, 18).rotateX(PI / 2).translate(0, -0.125, 0),
  glassM = new THREE.MeshStandardMaterial({
    color: 0xa8dcff,
    transparent: true,
    opacity: 0.36,
    roughness: 0.15,
    metalness: 0.1,
    depthWrite: false,
  }),
  collarM = new THREE.MeshStandardMaterial({ color: 0xd8dce4, roughness: 0.5, metalness: 0.4 });

export function mountFighters(root, { low = false, lift = 0.7, onChange, charge = false, toCamera = false } = {}) {
  const group = new THREE.Group();
  root.add(group);
  const fx = mountEffects(root, { low }),
    all = new Map();
  let board = { W: 1, H: 1, turn: 0 },
    dead = false;
  const queue = [];
  let wait = 0,
    first = true;
  const shadeMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });
  /** a place on the board (squares, the middle of a fighter that covers `span` of them) in the turned board's space */
  const at = (x, y, span = 1, z = 0) => {
    // On a hex board (1.893), where the flat board draws the hex: odd rows half a hex right, rows .866 apart.
    if (board.hex) {
      const R = Math.sqrt(3) / 2,
        w = board.W + 0.5,
        h = (board.H + 1 / 3) * R;
      return V(x + (y % 2 ? 1 : 0.5) - w / 2, h / 2 - (y + 2 / 3) * R - 0.1, z * lift);
    }
    let X = x + span / 2,
      Y = y + span / 2,
      h = board.H,
      w = board.W;
    for (let k = 0; k < board.turn; k++) {
      [X, Y] = [h - Y, X];
      [w, h] = [h, w];
    }
    return V(X - w / 2, h / 2 - Y - 0.1 * span, z * lift);
  };
  const twins = new Set(); // names more than one here goes by
  /** A tamer's beast stands at their side, half a step ahead. It is nobody's target and has no ring; it strikes when it is sent in. */
  const PET = "~pet",
    withPets = (list) => {
      const mid = (side) => {
          const q = list.filter((f) => (f.side === "party") === side);
          return q.length ? q.reduce((n, f) => n + f.x, 0) / q.length : 0;
        },
        ahead = sign(mid(false) - mid(true)) || 1;
      return list.flatMap((f) =>
        f.who.beast
          ? [
              f,
              {
                ...f,
                id: f.id + PET,
                of: f.id,
                who: { id: f.id + PET, name: f.who.beast, pet: f.who.beast },
                by: charge ? [ahead * 0.5, -0.34] : [ahead * 0.02, -0.33],
                ring: null,
                down: false,
                conditions: [],
                guarding: false,
                surrendered: false,
                flying: false,
                fit: null,
              },
            ]
          : [f],
      );
    };
  // a beast longer than its tamer is broad stands behind them, a small one before them
  const spot = (f) => {
    const p = at(f.x, f.y, f.span, f.z);
    if (f.of) {
      const big = charge && rolesFor(f.who).long > 1.2;
      p.add(V(f.by[0] * (big ? 1.7 : 1), big ? 0.42 : f.by[1], 0));
    }
    return p;
  };
  const add = (f) => {
    const role = rolesFor(twins.has(f.who.name) ? { ...f.who, many: true } : f.who);
    let body = null;
    try {
      body = role && bodyOf(role, low ? 0.35 : 0.5);
    } catch (e) {
      console.error("[board3d] fighter", f.id, e);
    }
    if (!body) return null;
    const beast = !!body.who.rig,
      stand = new THREE.Group(),
      lean = new THREE.Group(),
      turn = new THREE.Group();
    stand.add(lean);
    lean.add(turn);
    turn.add(body.root);
    let k,
      broad = 0.9;
    if (role.long) {
      const s = petSize(body, ((charge ? role.long * 1.1 : min(1.5, role.long) * 0.68) * PERSON) / 1.78);
      k = s.k;
      broad = s.wide;
    } else if (beast) {
      const box = new THREE.Box3().setFromBufferAttribute(body.g.attributes.position),
        s = box.getSize(V()),
        tall = body.who.tall,
        size =
          f.span > 1
            ? SPANS[min(f.span, 4)]
            : f.span
              ? (role.size ?? f.who.size ?? "medium")
              : sizeOf({ size: f.who.size, ...role }, f.who.name),
        long = LONG[size] ?? 1.3;
      k =
        (min(long, f.span ? f.span * 1.3 : (ROOM[size] ?? 1.3)) / max(s.z, s.y * 0.95, s.x * 0.6) / tall) *
        (TAILED[role.kind] ?? 1);
      broad = max(s.z * 0.9, s.x) * tall * k;
    } else
      k =
        (PERSON *
          (f.span > 1
            ? f.span * 0.5 + 0.45
            : f.span
              ? 1
              : max(1, (GIANT[role.size ?? f.who.size] ?? 1) / (body.who.tall ?? 1)))) /
        1.78;
    const height = beast
      ? new THREE.Box3().setFromBufferAttribute(body.g.attributes.position).max.y * body.who.tall * k
      : 1.78 * k * (body.who.tall ?? 1);
    // a long body leaning back would sink its hind end into the ground
    const tip = beast && !charge ? LEAN * min(1, (1.3 / broad) ** 0.6) : LEAN;
    lean.rotation.x = PI / 2 - tip;
    const ring = new THREE.Mesh(
        RING,
        new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.8 }),
      ),
      shade = new THREE.Mesh(DISC, shadeMat);
    ring.renderOrder = 4;
    shade.renderOrder = 3;
    ring.position.z = 0.025;
    shade.position.z = 0.018;
    stand.add(ring, shade);
    group.add(stand);
    if (body.mover) body.mover.ready = true;
    const M = body.mover;
    const o = {
      id: f.id,
      key: keyOf(f),
      body,
      beast,
      stand,
      lean,
      tip,
      turn,
      ring,
      shade,
      k,
      height,
      role,
      n: 0,
      yaw: 0,
      to: 0,
      pos: V(),
      goal: V(),
      path: null,
      slow: 0,
      whole: { k, height, broad },
      push: V(),
      pushTo: V(),
      pushT: 0,
      fade: 1,
      gone: false,
      down: false,
      busy: 0,
      f,
      as: {
        beast,
        held: M.held,
        kind: role.kind,
        el: role.el,
        attacks: ATTACKS[M.held] ?? ATTACKS.none,
        has: (m) => (beast ? M.has(m) : !!MOVES[m] && suits(m, M.held)),
        n: 0,
      },
    };
    all.set(f.id, o);
    fit(o, f.fit);
    return o;
  };
  /** Somebody too big for the room they have ({ tall, wide } in squares) stands there smaller. */
  const fit = (o, room) => {
    const { k, height, broad } = o.whole,
      by = room ? min(1, room.tall / height, room.wide / broad) : 1;
    o.k = k * by;
    o.height = height * by;
    o.body.root.scale.setScalar(o.k);
  };
  const keyOf = (f) =>
    [
      f.who.png,
      f.who.pet,
      f.who.ally,
      f.who.creature,
      f.who.name,
      f.who.kit,
      f.span,
      JSON.stringify(f.who.look ?? ""),
    ].join("|");
  /** A song: they play their instrument for it (their own, or one of their setting), as a figure of its own over theirs. */
  const SONG = 2.6;
  const plays = (o) => {
    const who = o.body.who;
    if (o.beast || !who?.parts || o.tune) return false;
    const { style, k } = soloFor(who.set ?? o.f.who.kit, who.plays, o.f.who.name ?? o.id);
    try {
      const body = new Solo(atPlay(who, k), { q: low ? 0.35 : 0.5 });
      body.root.scale.copy(o.body.root.scale);
      body.root.position.copy(o.body.root.position);
      body.mover.keep(workOf(`play:${k}`).doing);
      o.turn.add(body.root);
      o.body.root.visible = false;
      o.tune = { body, left: SONG };
      flourish(style, k, SONG, o.f.who.name);
      return true;
    } catch (e) {
      console.error("[board3d] song", o.id, e);
      return false;
    }
  };
  const putAway = (o) => {
    o.tune?.body.dispose();
    o.tune = null;
    o.body.root.visible = true;
  };
  const drop = (o) => {
    putAway(o);
    o.body.dispose();
    o.helmet?.removeFromParent();
    o.ring.material.dispose();
    o.stand.removeFromParent();
    all.delete(o.id);
  };
  /** the middle of somebody's chest, their mouth or hand, in the board's space */
  const chest = (o, up = 0.55) => {
    const h = o.height * up;
    return V(o.pos.x + o.push.x, o.pos.y + o.push.y + h * sin(o.tip), o.pos.z + o.push.z + h * cos(o.tip));
  };
  const reachOut = (o, up, ahead) => {
    const p = chest(o, up);
    p.x += sin(o.yaw) * ahead;
    p.y -= cos(o.yaw) * ahead;
    return p;
  };
  /** a joint of theirs, where it is just now */
  const joint = (o, name) => {
    const p = o.body.spot?.(name);
    if (!p) return null;
    p.multiplyScalar(o.k)
      .applyAxisAngle(UP, o.yaw)
      .setY(p.y + o.turn.position.y)
      .applyAxisAngle(RIGHT, o.lean.rotation.x)
      .add(o.stand.position);
    return p;
  };
  let airless = false;
  const helmetOn = (o) => {
    if (o.beast || (!airless && !o.helmet)) return;
    if (!o.helmet) {
      o.helmet = new THREE.Group();
      o.helmet.add(new THREE.Mesh(BOWL, glassM), new THREE.Mesh(COLLAR, collarM));
      o.helmet.children[0].renderOrder = 6;
      group.add(o.helmet);
    }
    const p = airless && !o.gone && !o.f.hidden ? joint(o, "head") : null;
    o.helmet.visible = !!p;
    if (!p) return;
    const s = o.k * 1.78;
    o.helmet.scale.setScalar(s);
    o.helmet.rotation.x = o.lean.rotation.x;
    o.helmet.position.copy(p).add(V(0, sin(o.tip) * 0.09 * s, cos(o.tip) * 0.09 * s));
  };
  /** where what they shoot, throw, cast or breathe comes from */
  const muzzle = (o) => {
    if (o.beast) return joint(o, "jaw") ?? joint(o, "head") ?? reachOut(o, 0.68, o.height * 0.62);
    const p = joint(o, "gripR") ?? joint(o, "foreR") ?? reachOut(o, 0.62, 0.34);
    if (RIFLE.includes(o.as.held)) p.add(V(sin(o.yaw) * 0.38, -cos(o.yaw) * 0.38, 0.04));
    return p;
  };
  const face = (o, p) => {
    const dx = p.x - o.pos.x,
      dy = p.y - o.pos.y;
    if (hypot(dx, dy) < 0.05) return;
    o.to = atan2(dx, -dy);
    if (toCamera) {
      const a = Math.abs(o.to);
      o.to = sign(o.to || 1) * (a < 2.1 ? min(a, 1.08) : 2.3);
    }
  };
  const foeOf = (o) => {
    let best = null,
      far = 1e9;
    for (const q of all.values())
      if (q.f.side !== o.f.side && !q.down && !q.f.of) {
        const d = q.goal.distanceTo(o.goal);
        if (d < far) {
          far = d;
          best = q;
        }
      }
    return best;
  };
  const shove = (o, dir, amount, hold = 0.1) => {
    o.pushTo.copy(dir).setZ(0).normalize().multiplyScalar(amount);
    o.pushT = hold;
  };
  const settle = (o) => {
    const M = o.body.mover;
    if (!M) return;
    if (o.down) return;
    M.keep(o.f.surrendered ? "yield" : (bearing(o.f.conditions ?? []) ?? (o.f.guarding ? "guard" : null)));
  };
  let rested = 0; // when the last fall is over (ms)
  const fall = (o, still) => {
    if (o.down) return;
    o.down = true;
    if (!still) rested = performance.now() + 1500;
    const M = o.body.mover;
    if (still) {
      M.play("die", { after: "die", speed: 50 });
    } else {
      M.play("die", { after: "die" });
      fx.later(0.55, () => fx.dust(o.pos, o.height, 8));
    }
  };
  const stir = (o) => {
    if (!o.down) return;
    o.down = false;
    o.body.mover.rest = null;
    o.body.mover.play("rise");
  };
  /** What somebody does when it lands on them */
  const suffer = (o, b, from, el, how) => {
    const dir = from ? o.pos.clone().sub(from.pos) : V(0, 1, 0),
      p = chest(o);
    if (b.miss) {
      if (!o.down && o.body.mover) {
        o.body.mover.play("dodge");
      }
      fx.miss(p);
      return;
    }
    o.hurtAt = performance.now() / 1000;
    const big = b.crit || how?.heavy;
    if (how?.claws || how?.teeth) {
      for (const t of [-0.22, 0, 0.22])
        fx.slash(p.clone().add(V(t, 0, t * 0.4)), how.teeth ? 1.2 + t : 0.9, o.height * 0.75, "#ffe6d8");
    }
    fx.impact(p, el === "physical" ? null : el, min(1.6, 0.7 + o.height * 0.35), b.crit);
    if (!o.down && b.amount !== 0) {
      o.body.mover.play(big && (o.beast ? o.body.mover.has("heavy") : true) ? "heavy" : "hurt");
      shove(o, dir, big ? 0.2 : 0.1);
    }
  };

  /** Acts out one thing that happened. b: { do, by, to, name, element, crit, miss, amount, good, again, spell, status, far }.
   *  Answers when it lands and when it is over, in seconds. */
  const act = (b) => {
    const sent = b.by && /^sic\b/i.test(b.name ?? "") && all.get(b.by + PET),
      A = sent || (b.by && all.get(b.by)),
      T = b.to && all.get(b.to),
      none = { hit: 0, end: 0 };
    // a beast sent in runs up and strikes with what it was born with
    if (sent)
      b = { ...b, do: b.to ? "attack" : "help", name: undefined, spell: false, element: undefined, status: false };
    switch (b.do) {
      case "attack":
      case "help":
      case "cast":
      case "curse": {
        if (b.do === "cast")
          b = {
            ...b,
            do: !T || T === A || (A && T.f.side === A.f.side) ? "help" : b.status ? "curse" : "attack",
            to: b.to ?? b.by,
          };
        if (b.do === "help" && !T && A) return act({ ...b, to: b.by });
        if (!A && !T) return none;
        if (!A || A.down) {
          const el = lookOf({ ...b }, { beast: false, held: "none", has: () => true, attacks: [], n: 0 }).el;
          if (b.do === "help") fx.bless(T.pos, "heal", 1);
          else suffer(T, b, null, el);
          return { hit: 0, end: 0.5 };
        }
        const dist =
            T && T !== A
              ? hypot(T.goal.x - A.goal.x, T.goal.y - A.goal.y) - ((A.f.span ?? 1) + (T.f.span ?? 1) - 2) / 2
              : 0,
          L = lookOf(
            {
              name: b.name,
              element: b.element,
              far: sent || (charge && !["bow", "staff", "book", "cast"].includes(A.as.held)) ? 0 : dist,
              good: b.do === "help",
              self: T === A,
              spell: b.spell,
              status: b.do === "curse",
            },
            { ...A.as, n: A.n++ },
          ),
          M = A.body.mover;
        if (T && T !== A) face(A, T.goal);
        if (T && T !== A && !T.down && b.do !== "help") face(T, A.goal);
        let when = 0.4;
        const later = [];
        const go = () => later.forEach((f) => f());
        const X = A.beast ? null : MOVES[L.move],
          len =
            M.play(L.move, {
              hit: () => {
                if (!later.done) {
                  later.done = true;
                  go();
                }
              },
            }) || 0.6,
          el = L.el;
        const song = !A.down && (L.music || (A.body.who?.plays && (b.spell || b.do === "help"))) && plays(A);
        let hit = A.beast ? hitOf(M) : (X?.hit ?? 0.35);
        if (!len) hit = 0.2;
        const land = (f) => later.push(f),
          tell = () => T && suffer(T, b, A, el, L),
          done = (extra = 0) => ({ hit: hit + extra, end: max(song ? SONG * 0.8 : 0, len, hit + extra + 0.35) });
        const magic =
          ["orb", "missile"].includes(L.what) ||
          ["nova", "blast", "mark", "pillar", "zap", "summon", "bless", "drain"].includes(L.fx);
        if (magic && el && L.fx !== "shout") fx.gather(A.pos, el, hit, A.height * 0.55);
        const to = () => (T ? chest(T) : reachOut(A, 0.5, 2));
        if (T && T !== A && ["strike", "bind", "drain"].includes(L.fx)) {
          const gap = max(0, dist - 0.62),
            step = L.leap ? min(gap, 3) : L.fx === "drain" && dist > 1.7 ? 0 : charge || sent ? gap : min(gap, 0.62);
          if (step > 0.02) {
            A.pushTo.copy(T.goal).sub(A.goal).setZ(0).normalize().multiplyScalar(step);
            A.pushT = hit + 0.14;
          }
        }
        switch (L.fx) {
          case "strike":
            land(() => {
              if (
                T &&
                !b.miss &&
                !A.beast &&
                ["slash", "chop", "sweep", "flurry", "thrust", "stab", "spin", "rising", "whirl"].includes(L.move)
              )
                fx.slash(
                  chest(T),
                  { chop: 1.4, thrust: 0, stab: 0, sweep: -0.1, spin: -0.1, whirl: -0.1, rising: 2.3 }[L.move] ?? 0.6,
                  0.75 + T.height * 0.2,
                  el && el !== "physical" ? undefined : "#fff6e0",
                  L.move === "flurry",
                );
              if (L.heavy) fx.dust(T ? T.pos : A.pos, 1.1, 10);
              tell();
            });
            return done();
          case "bind":
            land(() => {
              if (T && !b.miss) fx.mark(chest(T, 0.8), "web", "#d8c8a0", 2);
              tell();
            });
            return done();
          case "fly":
          case "lob": {
            const what = L.fx === "lob" ? "boulder" : (L.what ?? (A.beast ? "spit" : "orb")),
              n = L.shots ?? 1;
            let extra = 0;
            if (T && T !== A) {
              const d = A.pos.distanceTo(T.pos);
              extra =
                what === "bullet" || el === "lightning"
                  ? 0.05
                  : d / ({ arrow: 13, knife: 10, orb: 8, boulder: 7, spit: 8, missile: 7 }[what] ?? 9);
            }
            const shot = (i) => {
              const from = muzzle(A),
                end = to();
              if (b.miss) end.add(V(sign((i % 2) - 0.5) * 0.5, 0.6, 0.2));
              if (what === "bullet") fx.impact(from, null, 0.35);
              fx.fly(from, end, what, what === "orb" ? (el ?? "force") : el, () => {
                if (i === n - 1) {
                  if (L.fx === "lob") fx.blast(T ? T.pos : end, el ?? "fire", 1.8);
                  tell();
                } else fx.impact(end, el, 0.5);
              });
            };
            land(() => {
              for (let i = 0; i < n; i++) fx.later(i * 0.1, () => shot(i));
            });
            return done(extra + (n - 1) * 0.1);
          }
          case "zap":
            land(() => {
              fx.zap(muzzle(A), to(), el ?? "force", !!L.beam);
              tell();
            });
            return done(0.03);
          case "web":
            land(() =>
              fx.fly(muzzle(A), to(), "web", null, () => {
                if (T && !b.miss) fx.web(T.pos, 0.9 + T.height * 0.3);
                tell();
              }),
            );
            return done(dist / 9);
          case "breath": {
            const span = 1.2;
            later.length = 0;
            fx.later(max(0, hit - 0.06), () => {
              const end = T ? chest(T, 0.35) : reachOut(A, 0.2, 3),
                dir = end.clone().sub(A.pos).normalize();
              end.addScaledVector(dir, 0.6);
              fx.breath(
                () => muzzle(A),
                () => end,
                el ?? "fire",
                0.85,
                0.42,
              );
            });
            fx.later(hit + 0.32, tell);
            return { hit: hit + 0.32, end: max(len, hit + span) };
          }
          case "nova":
            land(() => {
              fx.nova(A.pos, el ?? "force", max(1.6, dist));
              fx.later(0.15, tell);
            });
            return done(0.15);
          case "blast":
            land(() =>
              fx.fly(muzzle(A), to(), "orb", el ?? "fire", () => {
                fx.blast(T ? T.pos.clone().add(V(0, 0, 0.3)) : to(), el ?? "fire", 2.4);
                tell();
              }),
            );
            return done(A.pos.distanceTo(T?.pos ?? A.pos) / 8);
          case "pillar":
            land(() => {
              if (T) {
                const p = chest(T, 0.5);
                for (let i = 0; i < 3; i++)
                  fx.later(i * 0.05, () =>
                    fx.zap(p.clone().add(V((i - 1) * 0.12, 0, 3)), p.clone().add(V((i - 1) * 0.1, 0, -0.4)), el, true),
                  );
                fx.nova(T.pos, el, 0.8);
              }
              tell();
            });
            return done();
          case "quake":
            land(() => {
              fx.nova(A.pos, "earth", max(2, dist));
              for (let i = 0; i < 5; i++)
                fx.later(i * 0.05, () => fx.dust(A.pos.clone().lerp(T ? T.pos : A.pos, i / 4), 1.3, 8));
              fx.later(0.2, tell);
            });
            return done(0.2);
          case "drain":
            land(() => {
              tell();
              if (T && T !== A && !b.miss)
                for (let i = 0; i < 5; i++)
                  fx.later(0.05 + i * 0.07, () => fx.fly(chest(T), chest(A), "orb", "necrotic"));
            });
            return done();
          case "shout":
          case "gaze":
            land(() => {
              if (L.fx === "gaze") fx.zap(muzzle(A), to(), el ?? "psychic", true);
              else
                fx.shout(
                  muzzle(A),
                  el && el !== "physical"
                    ? ({ fire: "#ffb060", necrotic: "#b080e0", psychic: "#f0a0e0", radiant: "#ffe9a0" }[el] ??
                        "#ffffff")
                    : "#ffffff",
                  A.height,
                );
              if (T && b.do === "attack") tell();
              else if (T && b.do === "curse" && T !== A) T.body.mover.play("hurt");
            });
            return done();
          case "mark":
            land(() => {
              fx.fly(muzzle(A), to(), "orb", el ?? "psychic", () => {
                if (b.do === "attack") tell();
                else if (T && T !== A) {
                  fx.impact(chest(T), el ?? "psychic", 0.7);
                  T.body.mover.play("hurt");
                }
              });
            });
            return done(dist / 8);
          case "step":
            land(() => fx.poof(chest(A), el ?? "force", A.height));
            return done();
          case "summon":
            land(() => {
              fx.nova(A.pos, el ?? "force", 1.3);
              if (T && T !== A && b.do === "attack") tell();
            });
            return done();
          case "self":
            land(() => {
              fx.bless(A.pos, el ?? "force", A.height);
              if (el === "fire") fx.shout(muzzle(A), "#ffb060", 0.7);
            });
            return done();
          default:
            land(() => {
              const who = T ?? A;
              if (L.shout) fx.shout(muzzle(A), "#ffe9a0", A.height * 0.8);
              fx.bless(who.pos, el ?? "heal", who.height);
            });
            return done();
        }
      }
      case "hurt":
        if (!T) return none;
        suffer(
          T,
          b,
          null,
          lookOf(
            { name: b.name, element: b.element },
            { beast: false, held: "none", has: () => true, attacks: [], n: 0 },
          ).el,
        );
        return { hit: 0, end: 0.4 };
      case "mark": {
        if (!T) return none;
        const [shape, c] = markOf(b.name ?? "");
        fx.mark(chest(T, 1.02), shape, c);
        return { hit: 0, end: 0.35 };
      }
      case "guard":
        if (!A) return none;
        A.f.guarding = true;
        A.body.mover.play("block");
        fx.mark(chest(A, 0.9), "plus", "#a0c8ff", 1);
        settle(A);
        return { hit: 0.14, end: 0.5 };
      case "fall":
        if (!T) return none;
        fall(T);
        return { hit: 0, end: 1.1 };
      case "rise":
        if (!T) return none;
        stir(T);
        return { hit: 0, end: 0.9 };
      case "poof":
        if (!T) return none;
        fx.poof(chest(T), b.element ?? "force", T.height);
        return { hit: 0, end: 0.5 };
      case "cheer":
        for (const o of all.values())
          if (o.f.side === b.side && !o.down)
            o.body.mover.play(o.beast ? "howl" : "cheer", o.beast ? {} : { after: "cheer" });
        return { hit: 0, end: 1.2 };
      default:
        return none;
    }
  };
  const hitOf = (M) => (M.move?.hits?.[0] < 100 ? M.move.hits[0] : 0.35);

  return {
    group,
    fx,
    /** out of the air (a ship's hull): every person wears a helmet of clear glass */
    airless(on) {
      airless = on;
    },
    /** the board they stand on: how many squares, and how it is turned */
    lay(W, H, turn, hex = false) {
      const was = board.turn,
        same = board.W === W && board.H === H && !!board.hex === hex;
      board = { W, H, turn: ((turn % 4) + 4) % 4, hex };
      if (was !== board.turn || !same)
        for (const o of all.values()) {
          o.goal = spot(o.f);
          o.pos.copy(o.goal);
          o.path = null;
          const e = foeOf(o);
          if (e) {
            face(o, e.goal);
            o.yaw = o.to;
          }
        }
    },
    /** Who is there now. f: { id, who, x, y, z (level), span, side, down, hidden, faint, surrendered, conditions, guarding, ring, flying } */
    set(list) {
      const seen = new Set();
      let fresh = [];
      list = withPets(list);
      for (const f of list) {
        const n = f.who.name;
        if (n && list.some((q) => q !== f && q.who.name === n)) twins.add(n);
      }
      for (const f of list) {
        seen.add(f.id);
        let o = all.get(f.id);
        if (o && o.key !== keyOf(f)) {
          drop(o);
          o = null;
        }
        if (!o) {
          if (o === null || !all.has(f.id)) o = add(f);
          if (!o) continue;
          o.goal = spot(f);
          o.pos.copy(o.goal);
          fresh.push(o);
          if (f.down) fall(o, true);
          if (!first) {
            fx.poof(chest(o), "force", o.height);
          }
        }
        const goal = spot(f);
        if (f.snap) {
          if (goal.distanceTo(o.goal) > 0.01) {
            o.goal = goal;
            o.pos.copy(goal);
            fresh.push(o);
          }
        } else if (goal.distanceTo(o.goal) > 0.01) {
          const d = hypot(goal.x - o.pos.x, goal.y - o.pos.y);
          o.goal = goal;
          if (f.jump || d > 14) {
            fx.poof(chest(o), "force", o.height);
            o.pos.copy(goal);
            fx.poof(chest(o), "force", o.height);
          } else if (d > 0.02) {
            o.path = { from: o.pos.clone(), to: goal.clone(), t: 0, T: min(1.15, max(0.32, d / 5.2)), d };
            face(o, goal);
          }
        }
        fit(o, f.fit);
        const was = o.f;
        o.f = { ...f, guarding: f.guarding ?? was.guarding };
        settle(o);
      }
      for (const o of all.values())
        if (!seen.has(o.id)) o.left = true;
        else o.left = o.gone = false;
      for (const o of fresh) {
        const e = foeOf(o);
        if (e) {
          face(o, e.goal);
          o.yaw = o.to;
        } else {
          o.yaw = o.to = o.f.side === "party" ? PI : 0;
        }
      }
      first = false;
      onChange?.();
    },
    /** whether somebody stands there as a figure */
    has: (id) => all.has(id),
    /** how tall somebody stands, in grown people */
    tall: (id) => (all.get(id)?.height ?? PERSON) / PERSON,
    act: (b) => {
      if (b.do === "attack" || b.do === "guard" || b.do === "help" || b.do === "cast") {
        const A = all.get(b.by);
        if (A && b.do !== "guard") {
          A.f.guarding = false;
        }
      }
      return act(b);
    },
    /** Things that happened one after another: each waits for the last, and for those who are still walking. done: when all are over. */
    perform(list) {
      queue.push(...list);
    },
    get playing() {
      return queue.length > 0 || wait > 0;
    },
    /** something is still being acted out, or somebody is still falling */
    get busy() {
      return (
        queue.length > 0 ||
        wait > 0 ||
        performance.now() < rested ||
        [...all.values()].some((o) => o.path || (!o.left && !!o.f.down !== o.down))
      );
    },
    get walking() {
      for (const o of all.values()) if (o.path) return true;
      return false;
    },
    step(dt) {
      if (dead) return;
      if (queue.length > 5) dt *= 1.5;
      if (queue.length) {
        wait -= dt;
        if (wait <= 0 && ![...all.values()].some((o) => o.path)) {
          const b = queue.shift(),
            r = act(b);
          b.shown?.(r);
          wait = max(b.do === "attack" ? 0.5 : 0.12, r.end * 0.82);
        }
      } else if (wait > 0) wait -= dt;
      const now = performance.now() / 1000;
      for (const o of all.values()) {
        let speed = 0;
        if (o.path) {
          const P = o.path;
          P.t = min(1, P.t + dt / P.T);
          const u = P.t,
            e = u < 0.12 ? (u * u) / 0.24 : u > 0.88 ? 1 - (1 - u) ** 2 / 0.24 : 0.06 + (u - 0.12) * (0.88 / 0.76);
          o.pos.lerpVectors(P.from, P.to, e);
          const dz = P.to.z - P.from.z;
          if (Math.abs(dz) > 0.1) {
            o.pos.z = P.from.z + dz * (dz > 0 ? min(1, e * 2) : max(0, e * 2 - 1)) + sin(PI * e) * 0.25;
          }
          speed = P.d / P.T / o.k;
          if (P.t >= 1) {
            o.path = null;
            const E = foeOf(o);
            if (E) face(o, E.goal);
          }
        }
        if (o.pushT > 0) o.pushT -= dt;
        else o.pushTo.set(0, 0, 0);
        o.push.lerp(o.pushTo, min(1, dt * 13));
        if (!o.path && o.push.length() > 0.05 && o.pushT > 0 && o.pushTo.length() > 0.8) speed = 3 / o.k;
        const turnBy = wrap(o.to - o.yaw);
        o.yaw = wrap(o.yaw + turnBy * min(1, dt * 12));
        if (!o.left && !!o.f.down !== o.down && !queue.length && wait <= 0) {
          if (o.f.down) fall(o);
          else stir(o);
          settle(o);
        }
        if (o.left && !o.gone && !queue.length && wait <= 0) {
          o.gone = true;
          o.fade = 1;
          if (o.hurtAt > now - 6) {
            fall(o);
            o.fade = 2.6;
          } else if (!o.down) fx.dust(o.pos, o.height, 8);
        }
        if (o.gone) {
          o.fade -= dt * 1.1;
          if (o.fade <= 0) {
            drop(o);
            continue;
          }
        }
        const fly = o.f.flying && !o.down ? 0.28 + 0.04 * sin(now * 2.2 + o.n) : 0;
        o.stand.position.set(o.pos.x + o.push.x, o.pos.y + o.push.y, o.pos.z + 0.01);
        o.turn.rotation.y = o.yaw;
        o.turn.position.y = fly;
        const lean = o.down ? 0.1 : o.tip;
        o.lean.rotation.x += (PI / 2 - lean - o.lean.rotation.x) * min(1, dt * 4);
        const s = o.gone ? min(1, max(0.001, o.fade)) : 1;
        o.lean.scale.setScalar(o.gone && !o.down ? s : 1);
        if (o.gone && o.down) o.lean.position.z = -(1 - s) * 0.5 * o.height;
        o.lean.visible = !o.f.hidden;
        const r = 0.4 * (o.f.span ?? 1),
          c = o.f.ring;
        o.ring.visible = !!c && !o.gone && !o.f.hidden;
        if (c) {
          o.ring.material.color.set(c.color);
          o.ring.material.opacity = c.strong ? 0.75 + 0.25 * sin(now * 4) : 0.55;
          const R = r * (c.strong ? 1.12 : 1);
          o.ring.scale.set(R, R * 0.92, 1);
        }
        o.shade.scale.set(r * 0.78, r * 0.62, 1);
        o.shade.visible = !o.gone && !o.f.hidden;
        if (o.tune) {
          o.tune.left -= dt;
          if (o.tune.left <= 0 || o.down || o.gone || speed > 0.05) putAway(o);
          else o.tune.body.update(dt, 0);
        }
        o.body.update?.(dt, speed);
        helmetOn(o);
      }
      fx.step(dt);
    },
    get shake() {
      return fx.shake;
    },
    dispose() {
      dead = true;
      for (const o of [...all.values()]) drop(o);
      fx.dispose();
      shadeMat.dispose();
      group.removeFromParent();
    },
  };
}
