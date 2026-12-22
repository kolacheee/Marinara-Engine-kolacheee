import {
  inspectPartySpritePng,
  PARTY_SPRITE_MAX_BYTES,
  parsePartySprite,
  validatePartySpritePixels,
  type PartySprite,
} from "@marinara-engine/shared";
import type { PersonColours } from "./hd2d/people.js";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("png"));
    image.src = src;
  });
}
function canvasFor(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("png");
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(image, 0, 0);
  return { canvas, ctx };
}
/** Also used when displaying imported art: metadata alone cannot prove valid pixels. */
export async function decodePartySprite(value: unknown): Promise<PartySprite> {
  const sprite = parsePartySprite(value);
  if (!sprite) throw new Error("png");
  const image = await loadImage(sprite.png);
  const { canvas, ctx } = canvasFor(image);
  const error = validatePartySpritePixels(
    canvas.width,
    canvas.height,
    ctx.getImageData(0, 0, canvas.width, canvas.height).data,
  );
  if (error) throw new Error(error);
  return sprite;
}
export async function uploadPartySprite(file: File): Promise<PartySprite> {
  if (file.size > PARTY_SPRITE_MAX_BYTES) throw new Error("size");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const header = inspectPartySpritePng(bytes);
  if (typeof header === "string") throw new Error(header);
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const { canvas, ctx } = canvasFor(image);
    const error = validatePartySpritePixels(
      canvas.width,
      canvas.height,
      ctx.getImageData(0, 0, canvas.width, canvas.height).data,
    );
    if (error) throw new Error(error);
    // Re-encode pixels, discarding metadata/APNG chunks and keeping export self-contained.
    return await decodePartySprite({ version: 1, png: canvas.toDataURL("image/png") });
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** The drawn people of the towns, loaded only when somebody makes a sprite. */
export async function loadPeople() {
  const scope = globalThis as { HD2D_ASSETS?: string };
  scope.HD2D_ASSETS ??= `${import.meta.env.BASE_URL}hd2d/assets/`;
  return await import("./hd2d/people.js");
}
export async function createPartySprite(set: string, id: string, colours: PersonColours): Promise<PartySprite> {
  const canvas = await (await loadPeople()).personSheet(set, id, colours);
  return { version: 1, png: canvas.toDataURL("image/png") };
}
