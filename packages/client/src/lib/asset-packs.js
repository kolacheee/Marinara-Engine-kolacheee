/* global atob, console, fetch */
/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// Custom assets in the 3D views (the owner, 2026-12-26): the asset packs the player stacks, read once before a scene is
// built, answer keys such as `prop:well`, `texture:cobble` or `furniture:table@space`. A builder asks `assetTexture`
// for a picture, and passes the model it made through `standIn`, which gives a pack's in its place. Packs are checked by the server
// (parseAssetPack): models are self-contained .glb, pictures PNG.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import { assetPackIndex, assetPackLookup } from "@marinara-engine/shared";

let index = new Map(),
  round = 0;
let textures = new Map(); // texture name (and name@style) -> data URL
let models = new Map(); // key -> prepared THREE.Group

const bytesOf = (dataUrl) => Uint8Array.from(atob(dataUrl.slice(dataUrl.indexOf(",") + 1)), (c) => c.charCodeAt(0));
const sizeOf = (o) => new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3());

/** A loaded model stood on the floor over the middle of its footprint, turned to face +z. Its scenes scale and turn the
 *  outer group, so its own size and turn sit inside: group > fit (sized to what it replaces) > the model. */
function prepare(scene, piece) {
  const g = new THREE.Group(),
    fit = new THREE.Group(),
    inner = new THREE.Group();
  g.add(fit);
  fit.add(inner);
  inner.add(scene);
  inner.rotation.y = ((piece.turn ?? 0) * Math.PI) / 180;
  inner.scale.setScalar(piece.scale ?? 1);
  const box = new THREE.Box3().setFromObject(g),
    mid = box.getCenter(new THREE.Vector3());
  inner.position.set(-mid.x, -box.min.y, -mid.z);
  scene.traverse((o) => {
    if (o.isMesh && !o.geometry.attributes.normal) o.geometry.computeVertexNormals(); // else merge-static.js leaves it out
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
  g.name = piece.key;
  const size = sizeOf(g);
  g.userData = { asset: piece.key, fp: { w: size.x, d: size.z } };
  return g;
}

/** Use these packs, first first (the first pack wins a key). Models are parsed here, so lookups after it are synchronous.
 *  Textures already drawn change where they are; a model already standing stays until its scene is built again. */
export async function setAssetPacks(packs) {
  const mine = ++round;
  const nextIndex = assetPackIndex(packs || []);
  const nextTextures = new Map();
  const nextModels = new Map();
  const files = new Map();
  for (const pack of packs || []) for (const file of pack.files) files.set(pack.id + "\n" + file.id, file);
  const loader = new GLTFLoader();
  await Promise.all(
    [...nextIndex.entries()].map(async ([key, { pack, piece }]) => {
      const file = files.get(pack + "\n" + piece.file);
      if (!file) return;
      if (file.type === "image" && key.startsWith("texture:"))
        nextTextures.set(key.slice("texture:".length), file.data);
      if (file.type !== "model") return;
      try {
        const bytes = bytesOf(file.data);
        const gltf = await loader.parseAsync(bytes.buffer, "");
        nextModels.set(key, prepare(gltf.scene, piece));
      } catch (error) {
        console.warn("asset pack model", key, error);
      }
    }),
  );
  if (mine !== round) return; // other packs were asked for meanwhile
  index = nextIndex;
  textures = nextTextures;
  models = nextModels;
  for (const each of drawn) {
    const url = textures.get(each.name) ?? each.builtIn;
    if (url === each.url) continue;
    each.url = url;
    images.load(url, (image) => {
      if (each.url !== url) return;
      each.texture.dispose(); // its size may differ, which a texture already on the card can't take
      each.texture.image = image;
      each.texture.needsUpdate = true;
    });
  }
}

/** The packs' new pieces of a kind whose models read, for a maker to put down. */
export const assetNewPieces = (kind) =>
  [...index.values()]
    .map(({ piece }) => piece)
    .filter((p) => p.mode === "new" && p.key.startsWith(kind + ":") && models.has(p.key));

const loader = new THREE.TextureLoader();
const images = new THREE.ImageLoader();
const drawn = []; // every texture handed out, once each: the scenes keep them by name
/** A texture by name: a pack's picture, or the built-in at `builtIn`. */
export function assetTexture(name, builtIn) {
  const url = textures.get(name) ?? builtIn;
  const texture = loader.load(url);
  drawn.push({ name, builtIn, url, texture });
  return texture;
}

let ready = null;
let game = "";
const active = () =>
  fetch("/api/game-asset-packs/active" + (game && "?experience=" + encodeURIComponent(game)))
    .then((res) => (res.ok ? res.json() : { packs: [] }))
    .then(({ packs }) => setAssetPacks(packs))
    .catch((error) => console.warn("asset packs", error));
/** The packs in use: the open game's own (its Experience's), then the ones the player has stacked. Every scene waits for
 *  it before it builds. The built-ins alone when they can't be read. */
export const assetPacksReady = () => (ready ??= active());
/** Read them again, after the player changed them. */
export const assetPacksChanged = () => (ready = active());
/** The Experience the open game is of, by package id, or null. */
export function assetPacksOfGame(packageId) {
  if (game === (packageId ?? "")) return;
  game = packageId ?? "";
  if (ready) ready = active();
}

/** A pack's model for a key (its style first) in place of the built-in one just made, or the built-in when no pack has
 *  one. With no `scale` of its own the model is fitted inside the built-in's size. It keeps what the scene reads off the
 *  built-in (its cells, footprint, lamps), so walking and lighting stay right. Geometry and materials are shared. */
export function standIn(kind, name, style, builtIn) {
  const hit = assetPackLookup(index, kind, name, style),
    model = hit && models.get(hit.piece.key);
  if (!model || builtIn?.userData.asset === hit.piece.key) return builtIn;
  const copy = cloneSkinned(model); // a rigged model keeps a skeleton of its own
  if (!builtIn) return copy;
  const { piece } = hit,
    own = copy.userData,
    was = builtIn.userData;
  copy.userData = { ...was, asset: own.asset, fp: own.fp };
  if (piece.scale === undefined) {
    const from = sizeOf(copy),
      to = sizeOf(builtIn);
    copy.children[0].scale.setScalar(Math.min(to.x / (from.x || 1), to.y / (from.y || 1), to.z / (from.z || 1)) || 1);
    if (was.fp) copy.userData.fp = was.fp;
  }
  // lamps in the shape the built-in's are in: the underground's rows, or the props' { x, y, z, s }
  if (piece.lights)
    copy.userData.lights = piece.lights.map(({ at: [x, y, z], color, intensity }) => {
      const hex = parseInt(color.slice(1), 16);
      return kind === "underground" ? [x, y, z, intensity, 5.5, hex] : { x, y, z, s: intensity, color: hex };
    });
  return copy;
}
