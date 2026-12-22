// @ts-nocheck
// The party's own figures in towns and rooms: each member's walk sheet (3 frames x 4 facings, their card's or the
// setting's) over the plain figure, and as many of them as the party has. The dungeon walk keeps the same rules.
import * as THREE from 'three';
import { creatureFacingToward, CREATURE_FACINGS } from '@marinara-engine/shared';

export const PARTY_FIGURES = ['knight', 'mage', 'rogue', 'cleric'];
/** One slot per member shown, four at most; with no party given, the four plain figures. */
export const partySlots = (sheets) => (sheets?.length ? sheets.slice(0, PARTY_FIGURES.length) : PARTY_FIGURES.map(() => null));

export const partyFigure = (C) => Object.assign(C, { fallback: C.m.material.map, last: C.pos.clone(), facing: 'down', step: 0, sheet: false, png: null, texture: null, dead: false });

function wear(C, texture, sheet) {
  C.sheet = sheet; C.m.scale.x = sheet ? .75 : 1;   // 48:96 sheet cells, 32:48 plain figures: the same height and feet
  C.m.material.map = C.m.material.emissiveMap = C.m.customDepthMaterial.map = texture;
  C.m.material.needsUpdate = C.m.customDepthMaterial.needsUpdate = true;
}
export function setFigureSheet(C, png) {
  if (C.png === png || C.dead) return;
  C.png = png; C.texture?.dispose(); C.texture = null; wear(C, C.fallback, false);
  if (!png) return;
  const t = new THREE.TextureLoader().load(png, () => { if (C.dead || C.texture !== t) t.dispose(); else wear(C, t, true); }, undefined,
    () => { if (C.texture === t) { C.texture = null; wear(C, C.fallback, false); } t.dispose(); });
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / 3, 1 / 4); t.offset.set(1 / 3, 3 / 4); C.texture = t;
}
export function dropFigure(C) { C.dead = true; C.texture?.dispose(); C.texture = null; }

/** Turns and steps a figure after it moved; returns how far a plain one bobs. */
export function stepFigure(C, dt, clock, i) {
  const dx = C.pos.x - C.last.x, dy = C.pos.y - C.last.y, moved = Math.hypot(dx, dy) > 1e-6; C.last.copy(C.pos);
  if (!C.sheet) return C.moving ? Math.abs(Math.sin(clock * 14 + i)) * .045 : 0;
  if (moved) C.facing = creatureFacingToward(dx, dy, C.facing);
  C.step = moved ? C.step + dt : 0; C.m.scale.x = .75;
  C.texture.offset.set((moved ? [0, 1, 2, 1][Math.floor(C.step / .15) % 4] : 1) / 3, (3 - CREATURE_FACINGS.indexOf(C.facing)) / 4);
  return 0;
}
