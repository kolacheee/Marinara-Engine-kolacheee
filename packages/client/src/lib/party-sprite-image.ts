import {
  inspectPartySpritePng,
  PARTY_SPRITE_MAX_BYTES,
  parsePartySprite,
  validatePartySpritePixels,
  type PartySprite,
} from "@marinara-engine/shared";
import type { Recipe } from "./hd2d/folk3d/recipe.js";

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
    // Re-encode pixels, discarding metadata/APNG chunks and keeping export self-contained. A person made in the
    // creator keeps their recipe, once it has been checked.
    const { readRecipe, writeRecipe } = await import("./hd2d/folk3d/recipe.js");
    const recipe = readRecipe(await dataUrlOf(file));
    const png = canvas.toDataURL("image/png");
    return await decodePartySprite({ version: 1, png: recipe ? writeRecipe(png, recipe) : png });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function dataUrlOf(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(`data:image/png;base64,${String(reader.result).split(",")[1] ?? ""}`);
    reader.onerror = () => reject(new Error("png"));
    reader.readAsDataURL(file);
  });
}

/** The workshop that makes 3D people, loaded only when somebody opens the creator. */
export async function loadSpriteWorkshop() {
  const [parts, { studio }] = await Promise.all([import("./hd2d/folk3d/recipe.js"), import("./hd2d/folk3d/studio.js")]);
  return { parts, studio };
}
export type SpriteWorkshop = Awaited<ReturnType<typeof loadSpriteWorkshop>>;

/** The person inside a card's sprite, or null when it is a drawing. */
export async function recipeOfSprite(sprite: PartySprite): Promise<Recipe | null> {
  return (await import("./hd2d/folk3d/recipe.js")).readRecipe(sprite.png);
}
