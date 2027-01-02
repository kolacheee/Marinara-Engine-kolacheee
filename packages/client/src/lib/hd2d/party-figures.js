// @ts-nocheck
// The party's own figures in towns and rooms: each member's walk sheet (3 frames x 4 facings, their card's or the
// setting's) over the plain figure, and as many of them as the party has. The dungeon walk keeps the same rules.
import * as THREE from 'three';
import { creatureFacingToward, CREATURE_FACINGS } from '@marinara-engine/shared';
import { PX } from './people.js';
import { standIn } from './folk3d/stand-in.js';
import { follower, splitPet } from './folk3d/pet.js';

export const PARTY_FIGURES = ['knight', 'mage', 'rogue', 'cleric'];
/** One slot per member shown, four at most; with no party given, the four plain figures. */
export const partySlots = (sheets) => (sheets?.length ? sheets.slice(0, PARTY_FIGURES.length) : PARTY_FIGURES.map(() => null));

export const partyFigure = (C) => Object.assign(C, { body: null, pet: null, fallback: C.m.material.map, last: C.pos.clone(), facing: 'down', step: 0, sheet: false, png: null, texture: null, dead: false });

/** How much taller a sheet is drawn, so its people stand as high as the townsfolk (46 of 48 rows): a sheet cell keeps
 *  air over the head and under the feet, and a tall hat may stick out above. Read from the standing frame. */
export function figureFit(image, tall0 = 48 / 36 * 1.15) {
  const w = Math.round(image.width / 3), h = Math.round(image.height / 4), c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(image, w, 0, w, h, 0, 0, w, h);
  const px = g.getImageData(0, 0, w, h).data; let top = h, bottom = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i] > 127) { const y = Math.floor(i / 4 / w); top = Math.min(top, y); bottom = Math.max(bottom, y + 1); }
  if (bottom <= top) return { size: 1, feet: 0 };
  // (a sheet of the drawn people: as large as the same person in a crowd)
  if (h === 240) return { size: 240 * PX / tall0, feet: 1 - bottom / h };
  // (a built-in body fills about 70 of its 96 rows, a pointed hat 12 more: only a sheet drawn to the cell's edge is
  // measured whole)
  const tall = (bottom - top) / h;
  return { size: tall > .9 ? 1.08 / tall : 1.28, feet: 1 - bottom / h };
}
const RING = new THREE.RingGeometry(.205, .24, 32), ringMat = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: .8, depthWrite: false });
/** A thin gold ring under the player's own figure, hung on its shadow so it comes and goes with it: in a crowd of 3D people nothing told who the keys move. */
export function markLead(C) { const m = new THREE.Mesh(RING, ringMat); m.position.z = .006; m.scale.set(1, 1.35, 1); m.renderOrder = 2; C.sh.add(m); return C; }
/** A figure's plane that takes less light towards the feet, as the crowd does (material: vertexColors). */
export function figurePlane(w, h, head = .98, feet = .68) { const g = new THREE.PlaneGeometry(w, h), c = [head, head, feet, feet].flatMap((v) => [v, v, v]);
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g; }
/** The drawn people carry more dots than a far camera shows: those are blended down, the old small sheets stay crisp. */
export function fine(t) { if (t.image.height < 960) return; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; }
function wear(C, texture, sheet) {
  C.sheet = sheet; C.fit = sheet ? figureFit(texture.image, C.h) : { size: 1, feet: 0 };
  C.m.scale.set((sheet ? .75 : 1) * C.fit.size, C.fit.size, 1);   // 48:96 sheet cells, 32:48 plain figures
  C.m.material.map = C.m.material.emissiveMap = C.m.customDepthMaterial.map = texture;
  C.m.material.needsUpdate = C.m.customDepthMaterial.needsUpdate = true;
}
export function setFigureSheet(C, png) {
  if (C.png === png || C.dead) return;
  C.png = png; C.texture?.dispose(); C.texture = null; embody(C, png); wear(C, C.fallback, false);
  if (!png || C.body) return;
  const t = new THREE.TextureLoader().load(splitPet(upright(png))[0], () => { if (C.dead || C.texture !== t) t.dispose(); else { fine(t); wear(C, t, true); } }, undefined,
    () => { if (C.texture === t) { C.texture = null; wear(C, C.fallback, false); } t.dispose(); });
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / 3, 1 / 4); t.offset.set(1 / 3, 3 / 4); C.texture = t;
}
/** A sheet without the mark of somebody who lies on the ground ("#down"). */
export const upright = (png) => (png?.endsWith('#down') ? png.slice(0, -5) : png);
/** Puts a 3D figure in the plane's place (none: takes it away again), with the beast that goes with them. close: see pet.js. The plane stays as the handle everything else moves and hides. */
export function embody(C, png, close = 1) {
  const [sheet, pet] = splitPet(upright(png)); C.body?.drop(); const own = C.body = standIn(sheet, png !== upright(png), true); C.pet?.drop(); C.pet = pet ? follower(pet, { close, instead: () => { if (own) own.root.visible = false; } }) : null; C.m.material.visible = !C.body;
  if (!C.body) return;
  // the plane leans back and hangs by its middle; the figure stands upright with its feet on the ground
  const back = C.m.quaternion.clone().invert(), g = new THREE.Group(); C.m.scale.set(1, 1, 1);
  g.quaternion.copy(back); g.position.set(0, 1 / 32 - C.h / 2, -.05).applyQuaternion(back); g.add(C.body.root); C.m.add(g);
}
/** Moves the 3D figure along with its plane; returns how far over its usual height the plane hangs (never). */
export function stepBody(C, dt, clock, i, dx, dy) { C.m.scale.set(1, 1, 1); C.body.step(dt, dx, dy, clock + i * 1.7); return 0; }
/** The beast walks beside the plane, on the ground its shadow lies on. */
export function stepPet(C, dt) { if (!C.pet) return; if (C.pet.root.parent !== C.m.parent) C.m.parent?.add(C.pet.root); C.pet.step(dt, C.pos.x, C.sh.position.y - .012, C.pos.y, C.m.visible); }
export function dropFigure(C) { C.dead = true; C.body?.drop(); C.pet?.drop(); C.pet = null; C.body = null; C.texture?.dispose(); C.texture = null; }

/** Turns and steps a figure after it moved; returns how far over its usual height it is drawn (a plain one bobs). */
export function stepFigure(C, dt, clock, i) {
  const dx = C.pos.x - C.last.x, dy = C.pos.y - C.last.y, moved = Math.hypot(dx, dy) > 1e-6; C.last.copy(C.pos); stepPet(C, dt);
  if (C.body) return stepBody(C, dt, clock, i, dx, dy);
  if (!C.sheet) return C.moving ? Math.abs(Math.sin(clock * 14 + i)) * .045 : 0;
  if (moved) C.facing = creatureFacingToward(dx, dy, C.facing);
  C.step = moved ? C.step + dt : 0; C.m.scale.x = .75 * C.fit.size;
  C.texture.offset.set((moved ? [0, 1, 2, 1][Math.floor(C.step / .15) % 4] : 1) / 3, (3 - CREATURE_FACINGS.indexOf(C.facing)) / 4);
  return C.h * (C.fit.size - 1) / 2 - C.h * C.fit.size * C.fit.feet;   // feet on the ground
}
