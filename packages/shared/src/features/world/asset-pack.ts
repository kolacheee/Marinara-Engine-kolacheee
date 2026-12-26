// Asset packs (the owner, 2026-12-26): custom art for the Overworld and the Pixelforge creator, a whole
// pack or one piece at a time. Every piece names the key it answers to (`prop:well`, `texture:cobble`,
// `furniture:table@space`): a piece that replaces a built-in is drawn in its place wherever the
// Engine asks for that key, and a new one says where it may appear. A pack is one JSON file with its files as
// data URLs, as creature packs are, and carries no code: models are self-contained binary glTF (.glb), pictures
// PNG. `parseAssetPack` is the full check a pack passes before it is kept.
import { z } from "zod";
import { sheetPngSize } from "./creature-pack.js";

/**
 * What a key may name, and the kind of file it takes. A key is `<kind>:<name>` or `<kind>:<name>@<style>`, the
 * style narrowing it to one look (a setting, an underground style): a piece for the style wins
 * over one for the name alone.
 *
 *  - texture: a material's picture (the overworld's and towns' `m/<name>.png`).
 *  - prop: a named prop model of the towns and the wild (well, barrel, statue), its style a setting.
 *  - furniture: an indoor piece by its type (table, greatbed), its style a setting.
 *  - underground: an underground piece (UNDERGROUND_PIECES), its style an underground style's id.
 *  - building: a town building by what it is (house, shop, parish), its style a setting; it stands over its lot,
 *    its front to the street. A new one is drawn for the town building of its name.
 *  - creature: a beast or a foe of the 3D fights by its bestiary id (wolf, giant-rat). A new one is drawn for
 *    whoever goes by its name. It is sized as the creature is; its own animations play where their names say
 *    what they are (idle, walk, attack, hurt, die, roar), and it is moved as a whole where it has none.
 *
 * A kind is listed once a scene draws it, so a pack that imports is a pack that shows. Music and sounds come next.
 * Pieces that work (a gate that opens) are never replaced.
 *
 * People's figures made in the sprite creator live on their cards and always win over a pack.
 */
export const ASSET_PACK_KINDS = Object.freeze({
  texture: "image",
  prop: "model",
  furniture: "model",
  underground: "model",
  building: "model",
  creature: "model",
} as const);
export type AssetPackKind = keyof typeof ASSET_PACK_KINDS;
export type AssetPackFileType = (typeof ASSET_PACK_KINDS)[AssetPackKind];

export const ASSET_PACK_MAX = Object.freeze({
  pieces: 2000,
  files: 2000,
  /** Every file's own size, once decoded. */
  fileBytes: 16_000_000,
  /** A picture's side, in pixels. */
  imagePx: 4096,
  /** A model's triangles. */
  triangles: 60_000,
  /** Where a new piece may appear. */
  where: 8,
  lights: 8,
});
/** The most a pack's file may be. */
export const ASSET_PACK_MAX_BYTES = 64_000_000;

const KEY_PART = "[a-z0-9][a-z0-9_-]{0,63}";
const KEY = new RegExp(`^(${Object.keys(ASSET_PACK_KINDS).join("|")}):(${KEY_PART})(?:@(${KEY_PART}))?$`, "u");
const id = z.string().regex(new RegExp(`^${KEY_PART}$`, "u"), "An id is lowercase letters, digits, _ and -");
const packId = z
  .string()
  .max(80)
  .regex(/^(?:[a-z0-9][a-z0-9_-]{0,15}\/)?[a-z0-9][a-z0-9_-]{0,63}$/u, "An id is lowercase letters, digits, _ and -");

/** A key read into its parts, or null when it is not one. */
export function readAssetKey(key: string): { kind: AssetPackKind; name: string; style?: string } | null {
  const match = KEY.exec(key);
  if (!match) return null;
  return { kind: match[1] as AssetPackKind, name: match[2]!, ...(match[3] ? { style: match[3] } : {}) };
}

/** The data URL each file type is given as: its media type, then base64 and nothing else. */
const DATA_URL = Object.freeze({
  model: /^data:model\/gltf-binary;base64,[A-Za-z0-9+/]+={0,2}$/u,
  image: /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/u,
});

const vec3 = z.tuple([z.number().finite(), z.number().finite(), z.number().finite()]);

export const assetPackSchema = z
  .object({
    assetPackVersion: z.literal(1),
    id: packId,
    name: z.string().trim().min(1).max(80),
    version: z.number().int().min(1).max(100_000),
    author: z.string().trim().max(80).optional(),
    files: z
      .array(
        z
          .object({
            id,
            type: z.enum(["model", "image"]),
            data: z.string().min(1),
          })
          .strict(),
      )
      .min(1)
      .max(ASSET_PACK_MAX.files),
    pieces: z
      .array(
        z
          .object({
            key: z.string().regex(KEY, "A key is <kind>:<name> or <kind>:<name>@<style>"),
            /** replace: drawn in place of the built-in of that key. new: an object of its own. */
            mode: z.enum(["replace", "new"]),
            file: id,
            /** A new piece's name, as the creator and the Game Master see it. */
            label: z.string().trim().min(1).max(80).optional(),
            /** Where a new piece may appear (a town's market, a swamp, a temple), in plain words. */
            where: z.array(z.string().trim().min(1).max(40)).max(ASSET_PACK_MAX.where).optional(),
            /** A model's size: map units per model unit. Left out, a replacement is fitted to the size of what it
             *  replaces, and a new piece keeps its own. */
            scale: z.number().positive().max(1000).optional(),
            /** A model's turn about its upright axis, in degrees, so that its front faces +z. */
            turn: z.number().min(-360).max(360).optional(),
            /** Cells a new piece covers, for placing it. */
            cells: z
              .object({ w: z.number().int().min(1).max(16), d: z.number().int().min(1).max(16) })
              .strict()
              .optional(),
            /** Lights it carries (a torch, a lit window), from the middle of its footprint on the floor, once sized. */
            lights: z
              .array(
                z
                  .object({
                    at: vec3,
                    color: z.string().regex(/^#[0-9a-f]{6}$/iu, "A colour is #rrggbb"),
                    intensity: z.number().min(0).max(20),
                  })
                  .strict(),
              )
              .max(ASSET_PACK_MAX.lights)
              .optional(),
          })
          .strict(),
      )
      .min(1)
      .max(ASSET_PACK_MAX.pieces),
  })
  .strict();
export type AssetPack = z.infer<typeof assetPackSchema>;
export type AssetPackPiece = AssetPack["pieces"][number];
export type AssetPackFile = AssetPack["files"][number];

export type AssetPackRead = { ok: true; pack: AssetPack; notes: string[] } | { ok: false; issues: string[] };

function decodeBase64(text: string): Uint8Array | null {
  try {
    const binary = atob(text);
    const bytes = new Uint8Array(binary.length);
    for (let n = 0; n < binary.length; n += 1) bytes[n] = binary.charCodeAt(n);
    return bytes;
  } catch {
    return null;
  }
}

/** Decoded bytes of a base64 text, from its length alone. */
const base64Bytes = (text: string) =>
  Math.floor((text.length * 3) / 4) - (text.endsWith("==") ? 2 : text.endsWith("=") ? 1 : 0);

const ascii = (bytes: Uint8Array, from: number, to: number) => String.fromCharCode(...bytes.slice(from, to));

interface GltfJson {
  buffers?: Array<{ uri?: string; byteLength?: number }>;
  images?: Array<{ uri?: string; bufferView?: number; mimeType?: string }>;
  accessors?: Array<{ count?: number }>;
  nodes?: Array<{ mesh?: number }>;
  meshes?: Array<{ primitives?: Array<{ indices?: number; attributes?: { POSITION?: number }; mode?: number }> }>;
  extensionsRequired?: string[];
}

/** Extensions a model may insist on: the ones the client's loader reads with no decoder of its own to fetch. */
const GLB_EXTENSIONS = new Set(["KHR_materials_unlit", "KHR_mesh_quantization", "KHR_texture_transform"]);

/** What a binary glTF holds: its triangles, or why it is not usable (not a .glb, not self-contained). */
export function readGlb(bytes: Uint8Array): { triangles: number } | { issue: string } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 20 || ascii(bytes, 0, 4) !== "glTF") return { issue: "is not a binary glTF (.glb)" };
  if (view.getUint32(4, true) !== 2) return { issue: "is not glTF 2.0" };
  if (view.getUint32(8, true) !== bytes.length) return { issue: "is cut short or has extra bytes" };
  const jsonLength = view.getUint32(12, true);
  if (ascii(bytes, 16, 20) !== "JSON" || 20 + jsonLength > bytes.length) return { issue: "has no glTF JSON chunk" };
  let gltf: GltfJson;
  try {
    gltf = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.slice(20, 20 + jsonLength)));
  } catch {
    return { issue: "has a glTF JSON chunk that does not read" };
  }
  // Everything inside the file: a URI would make the scene fetch something the pack does not show.
  if (gltf.buffers?.some((buffer) => buffer.uri !== undefined)) return { issue: "points at a buffer outside the file" };
  if (gltf.images?.some((image) => image.uri !== undefined)) return { issue: "points at a picture outside the file" };
  if (gltf.images?.some((image) => image.mimeType !== "image/png" && image.mimeType !== "image/jpeg"))
    return { issue: "has a picture that is not PNG or JPEG" };
  const required = (gltf.extensionsRequired ?? []).filter((name) => !GLB_EXTENSIONS.has(name));
  if (required.length) return { issue: `needs glTF extensions the Engine does not read (${required.join(", ")})` };
  let triangles = 0;
  // Counted by node, since one mesh may be drawn many times over.
  for (const node of gltf.nodes ?? [])
    for (const primitive of (node.mesh === undefined ? undefined : gltf.meshes?.[node.mesh]?.primitives) ?? []) {
      const mode = primitive.mode ?? 4;
      if (mode < 4) continue; // points and lines
      const accessor = primitive.indices ?? primitive.attributes?.POSITION;
      const count = accessor === undefined ? 0 : (gltf.accessors?.[accessor]?.count ?? 0);
      triangles += mode === 4 ? Math.floor(count / 3) : Math.max(0, count - 2);
    }
  return { triangles };
}

/**
 * An asset pack read and checked before it is kept: its shape; one id per file; every file the type its data
 * URL and its `type` say, and within its size (a model self-contained and within its triangles, a picture within
 * its side); every piece's file there and of the type its key takes; a new piece labelled, a replacing one
 * without `where`. A key given twice is noted (the first is drawn); a file no piece uses is noted.
 */
export function parseAssetPack(input: unknown): AssetPackRead {
  let value = input;
  if (typeof input === "string") {
    if (input.length > ASSET_PACK_MAX_BYTES) return { ok: false, issues: ["The asset pack is too large."] };
    try {
      value = JSON.parse(input);
    } catch {
      return { ok: false, issues: ["The asset pack is not JSON."] };
    }
  }
  const parsed = assetPackSchema.safeParse(value);
  if (!parsed.success)
    return {
      ok: false,
      issues: parsed.error.issues.slice(0, 8).map((issue) => `${issue.path.join(".") || "pack"}: ${issue.message}`),
    };
  const pack = parsed.data;
  const issues: string[] = [];
  const notes: string[] = [];
  const files = new Map<string, AssetPackFile>();
  for (const file of pack.files) {
    const label = `The file "${file.id}"`;
    if (files.has(file.id)) issues.push(`Two files are called "${file.id}".`);
    files.set(file.id, file);
    if (!DATA_URL[file.type].test(file.data)) {
      issues.push(`${label} is not a ${file.type === "model" ? ".glb" : "PNG"} data URL.`);
      continue;
    }
    const comma = file.data.indexOf(",");
    const body = file.data.slice(comma + 1);
    if (base64Bytes(body) > ASSET_PACK_MAX.fileBytes) {
      issues.push(`${label} is larger than ${ASSET_PACK_MAX.fileBytes / 1_000_000} MB.`);
      continue;
    }
    if (file.type === "image") {
      const size = sheetPngSize(file.data);
      if (!size) issues.push(`${label} is not a PNG.`);
      else if (size.width > ASSET_PACK_MAX.imagePx || size.height > ASSET_PACK_MAX.imagePx)
        issues.push(`${label} is ${size.width} by ${size.height} pixels; a side is at most ${ASSET_PACK_MAX.imagePx}.`);
      continue;
    }
    const bytes = decodeBase64(body);
    if (!bytes) {
      issues.push(`${label} does not decode.`);
      continue;
    }
    const glb = readGlb(bytes);
    if ("issue" in glb) issues.push(`${label} ${glb.issue}.`);
    else if (glb.triangles > ASSET_PACK_MAX.triangles)
      issues.push(`${label} has ${glb.triangles} triangles; a model has at most ${ASSET_PACK_MAX.triangles}.`);
    else if (glb.triangles === 0) issues.push(`${label} has no triangles to draw.`);
  }
  const keys = new Set<string>();
  const used = new Set<string>();
  for (const piece of pack.pieces) {
    const label = `The piece "${piece.key}"`;
    const key = readAssetKey(piece.key)!;
    const file = files.get(piece.file);
    used.add(piece.file);
    if (!file) issues.push(`${label}: no file "${piece.file}".`);
    else if (file.type !== ASSET_PACK_KINDS[key.kind])
      issues.push(
        `${label} takes ${ASSET_PACK_KINDS[key.kind] === "model" ? "a model" : "an image"}, not the ${file.type} "${file.id}".`,
      );
    if (piece.mode === "new" && !piece.label) issues.push(`${label} is new, so it needs a label.`);
    if (piece.mode === "replace" && piece.where) issues.push(`${label} replaces a built-in, so it takes no "where".`);
    const modelOnly = ["scale", "turn", "cells", "lights"] as const;
    if (ASSET_PACK_KINDS[key.kind] !== "model")
      for (const field of modelOnly)
        if (piece[field] !== undefined) issues.push(`${label} is not a model, so it takes no "${field}".`);
    if (keys.has(piece.key)) notes.push(`"${piece.key}" is given twice; the first is used.`);
    keys.add(piece.key);
  }
  if (pack.pieces.some(({ mode, key }) => mode === "new" && !/^(?:building|creature):/u.test(key)))
    notes.push("New pieces show once a map places them.");
  for (const file of pack.files) if (!used.has(file.id)) notes.push(`No piece uses the file "${file.id}".`);
  return issues.length ? { ok: false, issues } : { ok: true, pack, notes };
}

/**
 * The pieces packs give, in the order they are stacked (the first pack wins a key), by key. A lookup for a styled
 * key falls back to the key without its style.
 */
export function assetPackIndex(packs: readonly AssetPack[]): Map<string, { pack: string; piece: AssetPackPiece }> {
  const index = new Map<string, { pack: string; piece: AssetPackPiece }>();
  for (const pack of packs)
    for (const piece of pack.pieces) if (!index.has(piece.key)) index.set(piece.key, { pack: pack.id, piece });
  return index;
}

/** The piece answering a key, its style first: `prop:well@space`, then `prop:well`. */
export function assetPackLookup<T>(index: ReadonlyMap<string, T>, kind: AssetPackKind, name: string, style?: string) {
  return (style ? index.get(`${kind}:${name}@${style}`) : undefined) ?? index.get(`${kind}:${name}`);
}
