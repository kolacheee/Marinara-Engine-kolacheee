// @ts-nocheck
// Instruments standing for sale: the same models the musicians hold (instruments.js), taken off the body and hung on a shop's wall.
import * as THREE from 'three';
import { mergeStill } from '../merge-static.js';
import { TAILOR } from './folk.js';
import { INSTRUMENTS } from './instruments.js';
import { ACTS } from './music.js';

const { EXTRA, SLOT } = TAILOR, NAME = Object.fromEntries(Object.entries(SLOT).map(([k, v]) => [v, k]));
const WOODS = [0xa8642e, 0x8a4422, 0xc08a48, 0x743220, 0xb87838, 0x5e3a22], PAINTS = [0xb03a2c, 0x2e5a8a, 0xd0a030, 0x3a7a5a];
const COLOR = { trim: 0xd8c49a, leather: 0x33241a, metal: 0xb8bcc2, linen: 0xe6dcc4, dark: 0x1e1a1a, horn: 0xd8cca8, glow: 0x9fe8ff, skin: 0xe6dcc4 };
/** no shop hangs these up: what stands on the floor, and a voice or a pile of buckets */
const NOT = /piano|drumkit|harp|organ|gong|taiko|buckets|guzheng|koto|gayageum|guqin|yangqin|dulcimer|doublebass|cello|keyboard|theremin|padrig|djdeck|microphone|steelpan|qanun|tanggu|buk$/;

/** One instrument on its own, upright and facing +z, its middle at the origin; null for one that can't be shown so. */
export function instrumentAlone(key, seed = 0) {
  const I = INSTRUMENTS[key], make = I?.make ?? EXTRA[I?.part]; if (!make) return null;
  const pieces = []; let place = null;
  make({ add(bone, geo, mat, o = {}) { const at = o.at ?? [0, 0, 0], rot = o.rot ?? [0, 0, 0]; if (bone !== 'body') return; place ??= { at, rot }; if (rot.some((v, i) => Math.abs(v - place.rot[i]) > .002)) return;   // a bow or a stick lies some other way: left in the back room
    const g = geo.clone(); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(1, 1, 1))); pieces.push([g, mat]); } });
  if (!pieces.length) return null;
  const back = new THREE.Matrix4().compose(new THREE.Vector3(...place.at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...place.rot)), new THREE.Vector3(1, 1, 1)).invert(), out = new THREE.Group(), made = {};
  for (const [g, mat] of pieces) { g.applyMatrix4(back); const slot = NAME[mat?.slot] ?? 'wood', color = slot === 'wood' ? WOODS[seed % WOODS.length] : slot === 'accent' ? PAINTS[seed % PAINTS.length] : slot === 'metal' && I.gold ? 0xd9a93c : (COLOR[slot] ?? COLOR.leather);
    const m = (made[slot] ??= new THREE.MeshStandardMaterial({ color, roughness: slot === 'metal' ? .3 : slot === 'wood' ? .42 : .7, metalness: slot === 'metal' ? .6 : 0, side: THREE.DoubleSide, ...(slot === 'glow' ? { emissive: color, emissiveIntensity: .8 } : {}) }));
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; out.add(mesh); }
  const box = new THREE.Box3().setFromObject(out), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3()); for (const c of out.children) c.position.set(-mid.x, -mid.y, -box.min.z);
  const body = new THREE.Group(); body.add(out); if (size.x > size.y * 1.25) { out.rotation.z = Math.PI / 2; [size.x, size.y] = [size.y, size.x]; } body.userData.size = size; return body; }

/** A wall of them, `width` wide between `low` and `high`: the long ones in a row, the short ones under them. */
export function instrumentWall(style, width, low, high, seed = 0) {
  const keys = [...new Set(Object.values(ACTS[style] ?? ACTS.medieval).flat(2))].filter((k) => !NOT.test(k)), g = new THREE.Group(), made = keys.map((k, i) => instrumentAlone(k, i + seed)).filter((x) => x && x.userData.size.y < high - low && x.userData.size.x < .5 && x.userData.size.z < .4);
  const long = made.filter((x) => x.userData.size.y >= .5), short = made.filter((x) => x.userData.size.y < .5), row = (list, top, room, from) => { if (!list.length) return 0; const take = []; let wide = 0, deep = 0; for (let i = 0; i < 12 && take.length < 9; i++) { const x = list[(from + i) % list.length], w = x.userData.size.x + .07; if (x.userData.size.y > room || wide + w > width) continue; take.push(take.includes(x) ? x.clone() : x); wide += w; deep = Math.max(deep, x.userData.size.y); }
    const gap = (width - wide) / (take.length + 1); let at = -width / 2 + gap; for (const x of take) { const w = x.userData.size?.x ?? .2; x.position.set(at + w / 2 + .035, top - (x.userData.size?.y ?? .4) / 2, 0); g.add(x); at += w + .07 + gap; } return deep; };
  const deep = row(long, high, high - low, seed); row(short, high - (deep ? deep + .12 : 0), high - low - (deep ? deep + .12 : 0), seed + 1);
  const wall = new THREE.Group(); mergeStill(g, wall); return wall; }
