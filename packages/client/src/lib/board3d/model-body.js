// @ts-nocheck
// A pack's own creature on the board and beside its tamer (asset packs, `creature:<id>`): a loaded model that answers as
// the built bodies do (folk3d's Solo). It plays its own animations where their names say what they are, and is moved as a whole for the rest.
import * as THREE from "three";
import { assetModel } from "../asset-packs.js";

const { sin, cos, min, max, PI } = Math;
/** What a model's animations are commonly called, by what they are for; the first that fits is played. */
const CLIPS = {
  idle: /idle|stand|rest|breath/i,
  walk: /walk|move/i,
  run: /run|gallop|trot|fly|swim/i,
  attack: /attack|bite|claw|strike|slash|punch|swing|headbutt/i,
  hurt: /hurt|hit|damage|react|flinch/i,
  die: /die|death|dead|fall/i,
  roar: /roar|howl|shout|taunt|cast|yell|bark/i,
};
/** The board's moves that are no blow, by the animation that does for them. */
const AS = { hurt: "hurt", heavy: "hurt", dodge: "hurt", die: "die", rise: "rise", block: "block" };
for (const move of ["roar", "howl", "cheer", "cast", "shake", "split", "breath"]) AS[move] = "roar";
const LONG = { attack: 0.75, hurt: 0.45, die: 0.8, rise: 0.7, block: 0.5, roar: 1 };

class ModelMover {
  constructor(body, clips) {
    this.held = "none";
    this.ready = false;
    this.rest = null;
    this.move = null;
    this.body = body;
    this.mixer = clips.length ? new THREE.AnimationMixer(body.model) : null;
    this.clip = {};
    for (const kind in CLIPS) {
      const found = clips.find((each) => CLIPS[kind].test(each.name));
      if (found) this.clip[kind] = this.mixer.clipAction(found);
    }
    // a model with one animation and no telling name stands in it
    if (this.mixer && !Object.keys(this.clip).length) this.clip.idle = this.mixer.clipAction(clips[0]);
    this.clip.walk ??= this.clip.run;
    this.clip.run ??= this.clip.walk;
    this.t = Math.random() * 9;
    this.loop("idle");
  }
  has() {
    return true;
  }
  loop(kind) {
    const next = this.clip[kind] ?? this.clip.idle ?? null;
    if (this.on === next) return;
    this.on?.fadeOut(0.2);
    next?.reset().setLoop(THREE.LoopRepeat, Infinity).fadeIn(0.2).play();
    this.on = next;
  }
  play(name, { speed = 1, after, hit, done } = {}) {
    const kind = AS[name] ?? "attack",
      own = this.clip[kind],
      long = own ? min(2.4, own.getClip().duration) : LONG[kind];
    if (kind === "rise") this.fallen = false;
    if (own) {
      this.on?.fadeOut(0.1);
      own
        .reset()
        .setLoop(THREE.LoopOnce, 1)
        .setEffectiveTimeScale((own.getClip().duration / long) * speed)
        .fadeIn(0.1)
        .play();
      own.clampWhenFinished = true;
      this.on = own;
    }
    this.move = { kind, own: !!own, t: 0, long: long / speed, hit, done, after, hits: [(long / speed) * 0.45] };
    return this.move.long;
  }
  keep(name) {
    this.rest = name;
  }
  update(dt, speed) {
    this.t += dt;
    const pose = this.body.pose,
      H = this.body.tall,
      M = this.move;
    let pitch = 0,
      ahead = 0,
      up = 0,
      roll = 0,
      squash = 1;
    if (M) {
      M.t += dt;
      const u = min(1, M.t / M.long),
        bump = sin(PI * u);
      if (M.hit && M.t >= M.hits[0]) {
        M.hit();
        M.hit = null;
      }
      if (!M.own) {
        if (M.kind === "attack")
          [ahead, pitch] = [bump * 0.3 * H, sin(PI * min(1, u * 1.4)) * 0.28 - (u < 0.25 ? 0.3 * u : 0)];
        else if (M.kind === "hurt")
          [ahead, pitch, roll] = [-bump * 0.14 * H, -bump * 0.18, sin(u * 18) * 0.05 * (1 - u)];
        else if (M.kind === "roar") [pitch, up, roll] = [-bump * 0.22, bump * 0.04 * H, sin(u * 40) * 0.03 * bump];
        else if (M.kind === "block") squash = 1 - bump * 0.12;
        else if (M.kind === "die") roll = (1 - (1 - u) ** 2) * 1.45;
        else if (M.kind === "rise") roll = (1 - u) ** 2 * 1.45;
      }
      if (u >= 1) {
        this.move = null;
        this.fallen = M.kind === "die";
        this.lies = this.fallen && !M.own;
        M.done?.();
      }
    } else if (this.fallen) {
      if (this.lies) roll = 1.45;
    } else {
      this.loop(speed > 2.2 ? "run" : speed > 0.1 ? "walk" : "idle");
      if (speed > 0.1 && !this.clip.walk) [up, pitch] = [Math.abs(sin(this.t * 9)) * 0.06 * H, sin(this.t * 9) * 0.06];
      else if (!this.clip.idle) squash = 1 + sin(this.t * 2) * 0.012;
      if (this.rest === "stunned" || this.rest === "sick") roll = sin(this.t * 1.7) * 0.07;
      else if (this.rest === "afraid" || this.rest === "guard" || this.rest === "yield") squash -= 0.07;
    }
    pose.position.set(0, up + sin(Math.abs(roll)) * this.body.half, ahead);
    pose.rotation.set(pitch, 0, roll);
    pose.scale.set(1, squash, 1);
    this.mixer?.update(dt);
  }
}

/** The body for a role `{ model: name, style }`, or null when no pack has it. */
export class ModelBody {
  static of(name, style) {
    const found = assetModel("creature", name, style);
    return found && new ModelBody(found);
  }
  constructor({ root, clips }) {
    this.root = new THREE.Group();
    this.pose = new THREE.Group();
    this.model = root;
    this.root.add(this.pose);
    this.pose.add(root);
    const box = new THREE.Box3().setFromObject(root);
    // what the board and the studio read a beast's size off
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute("position", new THREE.Float32BufferAttribute([...box.min.toArray(), ...box.max.toArray()], 3));
    this.box = box;
    this.tall = max(0.01, box.max.y);
    this.half = (box.max.x - box.min.x) / 2;
    this.who = { rig: true, tall: 1, model: true };
    this.mover = new ModelMover(this, clips);
  }
  update(dt, speed = 0) {
    this.mover.update(dt, speed);
  }
  /** Its mouth is the front of its upper half; it has no other joint to ask for. */
  spot(name, out = new THREE.Vector3()) {
    if (name !== "jaw" && name !== "head") return null;
    return out.set(0, this.tall * 0.75 * cos(this.pose.rotation.x), this.box.max.z * 0.9 + this.pose.position.z);
  }
  dispose() {
    this.mover.mixer?.stopAllAction();
    this.root.removeFromParent();
    this.g.dispose();
  }
}
