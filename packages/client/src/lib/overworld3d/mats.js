// Pixel-texture materials shared by the overworld's models (the town's 32-texel textures; models scale UVs to the overworld's size).
import * as THREE from 'three';
import { assetTextureUrl } from '../asset-packs.js';
/** Where the textures are served from (scene.js sets it from its assetBase option). */
export const ASSETS = { base: 'assets/' };
const loader = new THREE.TextureLoader();
const cache = {};
export function tex(name) {
  if (cache[name]) return cache[name];
  const t = loader.load(assetTextureUrl(name) ?? ASSETS.base + 'm/' + name + '.png');
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (cache[name] = t);
}
const mc = {};
export function mat(name, o = {}) {
  const key = name + JSON.stringify(o);
  if (mc[key]) return mc[key];
  const m = new THREE.MeshStandardMaterial({ map: name ? tex(name) : null, color: o.color ?? 0xffffff, roughness: o.rough ?? .9, metalness: 0,
    flatShading: !!o.flat, side: o.double ? THREE.DoubleSide : THREE.FrontSide, alphaTest: o.alpha ? .5 : 0, transparent: false });
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.ei ?? 1; if (name && o.emap) m.emissiveMap = tex(o.emap); }
  return (mc[key] = m);
}
