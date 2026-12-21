import {
  inspectPartySpritePng,
  PARTY_SPRITE_MAX_BYTES,
  parsePartySprite,
  validatePartySpritePixels,
  type PartySprite,
} from "@marinara-engine/shared";

export const PARTY_BASES = ["commoner", "mage"] as const;
export const PARTY_RAMPS = {
  skin: [
    ["#5c362c", "#966044", "#d79a74", "#f6cdb0"],
    ["#241421", "#45281a", "#6a3e28", "#a87550"],
    ["#6b4147", "#b07869", "#e4b49c", "#ffe0bd"],
  ],
  hair: [
    ["#241621", "#4f342c", "#7a5236", "#b08050"],
    ["#292338", "#696064", "#ada39c", "#eee1c6"],
    ["#493047", "#926133", "#cca852", "#f5dc8e"],
    ["#311c36", "#702f32", "#ac4620", "#e28a46"],
  ],
  cloth: [
    ["#252c50", "#3f4c7a", "#5f73a8", "#a4b5dc"],
    ["#34203b", "#722d42", "#aa4b4a", "#df8b6c"],
    ["#203139", "#344f45", "#62805a", "#acb77b"],
  ],
} as const;
export type PartyPalette = { skin: number; hair: number; cloth: number };
export const DEFAULT_PARTY_PALETTE: PartyPalette = { skin: 0, hair: 0, cloth: 0 };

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

export async function createPartySprite(
  base: (typeof PARTY_BASES)[number],
  palette: PartyPalette,
): Promise<PartySprite> {
  const { canvas, ctx } = canvasFor(await loadImage(`${import.meta.env.BASE_URL}party-sprites/${base}.png`));
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const swaps = new Map<number, number[]>();
  const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  for (const kind of ["skin", "hair", "cloth"] as const) {
    PARTY_RAMPS[kind][0].forEach((hex, shade) => {
      const [r, g, b] = rgb(hex);
      swaps.set((r! << 16) | (g! << 8) | b!, rgb(PARTY_RAMPS[kind][palette[kind]]![shade]!));
    });
  }
  for (let i = 0; i < pixels.data.length; i += 4) {
    const to = swaps.get((pixels.data[i]! << 16) | (pixels.data[i + 1]! << 8) | pixels.data[i + 2]!);
    if (to && pixels.data[i + 3]) pixels.data.set(to, i);
  }
  ctx.putImageData(pixels, 0, 0);
  return { version: 1, png: canvas.toDataURL("image/png") };
}
