// @ts-nocheck
// The foes on a dungeon's map in 3D: each group of up to five bodies of the bestiary (board3d/casting.js) that keeps
// together behind its first, where the walk of the map (shared world/dungeon-foe-walk.ts) says it is. Bodies are only
// made once the party comes near, one a frame, and those far off are neither moved nor drawn.
import * as THREE from "three";
import { assetPacksReady } from "../asset-packs.js";
import { petSize } from "../hd2d/folk3d/pet.js";
import { pictureBody } from "./foe-picture.js";

const { min, max, hypot, atan2, sin, cos, sign, abs } = Math;
const SHOWN = 5,
  NEAR = 13;
/** where each stands behind the first, which way it faces being ahead: to the side, and back */
const PLACES = [
  [0, 0],
  [-0.42, -0.48],
  [0.42, -0.48],
  [0, -0.92],
  [-0.7, -0.95],
];
/** a person's height beside the party, and how long a creature of each size is, no longer than a passage takes */
const PERSON = 1.42,
  LONG = { tiny: 0.55, small: 0.85, medium: 1.15, large: 1.55, huge: 1.9, gargantuan: 2.2 };
const wrap = (a) => atan2(sin(a), cos(a));

/** the mark over whoever has seen the party */
function alarm() {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 64;
  const g = c.getContext("2d");
  g.font = "bold 60px sans-serif";
  g.textAlign = "center";
  g.lineWidth = 8;
  g.strokeStyle = "#2a0806";
  g.fillStyle = "#ffcf4a";
  g.strokeText("!", 16, 54);
  g.fillText("!", 16, 54);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** open: whether anybody can stand in a cell. kit: the game's setting, for how its people dress. */
export function foeFigures(scene, { open, kit, low = false }) {
  const groups = new Map(),
    blob = new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.34, depthWrite: false }),
    disc = new THREE.CircleGeometry(0.3, 18),
    // what tells a foe from the party and the people at a glance, in the dark too
    hoop = new THREE.RingGeometry(0.33, 0.37, 32),
    red = new THREE.MeshBasicMaterial({ color: 0xe8452c, transparent: true, opacity: 0.8, depthWrite: false }),
    alarmMap = alarm(),
    alarmMat = new THREE.SpriteMaterial({ map: alarmMap, depthTest: false, transparent: true });
  let casting = null,
    asked = false,
    gone = false;
  const ask = () => {
    if (asked) return;
    asked = true;
    Promise.all([import("../board3d/casting.js"), assetPacksReady()])
      .then(([made]) => {
        if (!gone) casting = made;
      })
      .catch((e) => console.error("[dungeon foes]", e));
  };
  /** a picture with its shadow and ring, which stays turned to the camera */
  const standing = (picture, G) => {
    const root = new THREE.Group(),
      shade = new THREE.Mesh(disc, blob),
      ring = new THREE.Mesh(hoop, red),
      k = G.heart ? 1.18 : 1;
    picture.root.scale.setScalar(k);
    picture.root.castShadow = !low;
    shade.rotation.x = ring.rotation.x = -Math.PI / 2;
    shade.position.y = 0.014;
    ring.position.y = 0.02;
    const wide = min(2.2, max(1, picture.wide * k));
    shade.scale.setScalar(wide);
    ring.scale.setScalar(wide);
    root.add(picture.root, shade, ring);
    root.userData.noCut = true; scene.add(root);
    return { root, body: picture, picture, k, tall: picture.tall * k, x: null, y: null, yaw: 0 };
  };
  const bodyFor = (G, who, i) => {
    const said = { name: who.name, id: `${G.id}-${i}`, kit, many: G.members.length > 1, pictureless: true };
    const role =
      (who.creature && casting.rolesFor({ ...said, creature: who.creature })) ||
      casting.rolesFor(who.person ? { ...said, creature: "foe-person" } : { ...said, name: who.drawnAs ?? who.name });
    // a creature with a picture of its own is drawn from it, unless an asset pack has a model of it
    if (who.picture && !role?.model) return standing(pictureBody(who.picture), G);
    const body = role && casting.bodyOf(role, low ? 0.3 : 0.45);
    if (!body) return null;
    const long = role.long ?? LONG[role.size ?? "medium"] ?? 1.15,
      k = (body.who.rig || role.beast ? petSize(body, min(long, 2.2)).k : PERSON / 1.78) * (G.heart ? 1.18 : 1);
    const root = new THREE.Group(),
      shade = new THREE.Mesh(disc, blob),
      ring = new THREE.Mesh(hoop, red);
    body.root.scale.setScalar(k);
    shade.rotation.x = -Math.PI / 2;
    shade.position.y = 0.014;
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    if (body.mover) body.mover.ready = true;
    root.add(body.root, shade, ring);
    root.traverse((o) => {
      if (o.isMesh && o !== shade && o !== ring) o.castShadow = !low;
    });
    root.userData.noCut = true; scene.add(root);
    const box = new THREE.Box3().setFromBufferAttribute(body.g.attributes.position),
      tall = box.max.y * (body.who.tall ?? 1) * k,
      wide = min(2.2, max(1, ((box.max.z - box.min.z) * k) / 1.3));
    shade.scale.setScalar(wide);
    ring.scale.setScalar(wide);
    return { root, body, k, tall, x: null, y: null, yaw: 0, out: null };
  };
  const dropOne = (one) => {
    one.root.removeFromParent();
    one.body.dispose?.();
  };
  const drop = (G) => {
    G.made.forEach((one) => one && dropOne(one));
    G.bang.removeFromParent();
    groups.delete(G.id);
  };
  return {
    /** Everybody in sight now: { id, x, y (cells), after, heart, members }. */
    set(list) {
      if (gone) return;
      for (const G of [...groups.values()])
        if (!list.some((f) => f.id === G.id && f.members.length === G.count)) drop(G);
      for (const f of list) {
        let G = groups.get(f.id);
        if (!G) {
          G = {
            id: f.id,
            count: f.members.length,
            members: f.members.slice(0, SHOWN),
            heart: f.heart,
            made: [],
            bang: new THREE.Sprite(alarmMat),
            yaw: 0,
            x: f.x,
            y: f.y,
          };
          G.bang.scale.set(0.28, 0.56, 1);
          G.bang.renderOrder = 9;
          G.bang.visible = false;
          scene.add(G.bang);
          groups.set(f.id, G);
        }
        const dx = f.x - G.x,
          dy = f.y - G.y;
        if (hypot(dx, dy) > 1e-4) G.yaw = atan2(dx, dy);
        Object.assign(G, { x: f.x, y: f.y, after: f.after });
      }
    },
    step(dt, px, py) {
      let making = false;
      for (const G of groups.values()) {
        const x = G.x + 0.5,
          y = G.y + 0.5,
          near = hypot(x - px, y - py) < NEAR;
        if (near && G.made.length < G.members.length) {
          ask();
          if (casting && !making) {
            making = true;
            try {
              G.made.push(bodyFor(G, G.members[G.made.length], G.made.length));
            } catch (e) {
              console.error("[dungeon foes]", G.id, e);
              G.made.push(null);
            }
          }
        }
        G.made.forEach((one, i) => {
          if (!one) return;
          one.root.visible = near;
          if (!near) {
            one.x = null;
            return;
          }
          const [side, back] = PLACES[i],
            s = sin(G.yaw),
            c = cos(G.yaw);
          let tx = x + c * side + s * back,
            ty = y - s * side + c * back;
          // nobody stands in a wall: they close up on the first
          if (!open(Math.floor(tx), Math.floor(ty))) [tx, ty] = [x + c * side * 0.35, y - s * side * 0.35];
          if (one.x === null || dt <= 0 || hypot(tx - one.x, ty - one.y) > 4)
            Object.assign(one, { x: tx, y: ty, yaw: G.yaw });
          const gx = tx - one.x,
            gy = ty - one.y,
            far = hypot(gx, gy),
            go = i === 0 ? far : min(far, max(1.2, far * 5) * dt);
          if (far > 1e-4) {
            one.x += (gx / far) * go;
            one.y += (gy / far) * go;
          }
          const v = dt > 0 ? go / dt : 0,
            facing = G.after && hypot(px - one.x, py - one.y) < 4,
            to = facing ? atan2(px - one.x, py - one.y) : v > 0.25 ? atan2(gx, gy) : G.yaw,
            turn = wrap(to - one.yaw);
          one.yaw += sign(turn) * min(abs(turn), dt * 8);
          one.root.position.set(one.x, 0, one.y);
          if (one.picture) one.picture.face(one.yaw);
          else one.root.rotation.y = one.yaw;
          one.body.update(dt, v / one.k);
        });
        const first = G.made[0];
        G.bang.visible = near && !!G.after && !!first;
        if (first) G.bang.position.set(first.x ?? x, first.tall + 0.4, first.y ?? y);
      }
    },
    dispose() {
      gone = true;
      [...groups.values()].forEach(drop);
      alarmMap.dispose();
      alarmMat.dispose();
      blob.dispose();
      disc.dispose();
      hoop.dispose();
      red.dispose();
    },
  };
}
