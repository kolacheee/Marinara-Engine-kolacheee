/** Portable card art. Absent (or unreadable) means the view's existing default. */
export interface PartySprite {
  version: 1;
  png: string;
}
export const PARTY_SPRITE_MAX_BYTES = 2 * 1024 * 1024;
export type PartySpriteError = "png" | "size" | "dimensions" | "frames" | "transparency";
const PREFIX = "data:image/png;base64,";

export function partySpriteDimensions(width: number, height: number): boolean {
  const scale = width / 144;
  // (half steps too: the drawn people of the towns stand in 120 x 240 cells, two and a half times the small ones)
  return Number.isInteger(scale * 2) && scale >= 1 && scale <= 4 && height * 144 === 384 * width;
}

/** Inspect before decoding, so a small compressed file cannot allocate an enormous canvas. */
export function inspectPartySpritePng(bytes: Uint8Array): { width: number; height: number } | PartySpriteError {
  if (bytes.length > PARTY_SPRITE_MAX_BYTES) return "size";
  if (bytes.length < 33 || ![137, 80, 78, 71, 13, 10, 26, 10].every((n, i) => bytes[i] === n)) return "png";
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(8) !== 13 || view.getUint32(12) !== 0x49484452) return "png";
  const width = view.getUint32(16),
    height = view.getUint32(20);
  return partySpriteDimensions(width, height) ? { width, height } : "dimensions";
}

/** Pure decoded-pixel proof: all twelve cells contain art and a transparent background. */
export function validatePartySpritePixels(
  width: number,
  height: number,
  rgba: ArrayLike<number>,
): PartySpriteError | null {
  if (!partySpriteDimensions(width, height)) return "dimensions";
  if (rgba.length !== width * height * 4) return "png";
  const fw = width / 3,
    fh = height / 4;
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 3; col++) {
      let visible = false,
        clear = false;
      for (let y = row * fh; y < (row + 1) * fh; y++)
        for (let x = col * fw; x < (col + 1) * fw; x++) {
          const alpha = rgba[(y * width + x) * 4 + 3]!;
          visible ||= alpha > 0;
          clear ||= alpha === 0;
        }
      if (!visible) return "frames";
      if (!clear) return "transparency";
    }
  return null;
}

/** Tolerant reader for optional extensions from old cards and other apps. Never accepts URLs. */
export function parsePartySprite(value: unknown): PartySprite | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const { version, png } = value as Record<string, unknown>;
  if (
    version !== 1 ||
    typeof png !== "string" ||
    png.length > PREFIX.length + Math.ceil(PARTY_SPRITE_MAX_BYTES / 3) * 4
  )
    return null;
  if (!/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(png)) return null;
  try {
    const bytes = Uint8Array.from(atob(png.slice(PREFIX.length)), (c) => c.charCodeAt(0));
    return typeof inspectPartySpritePng(bytes) === "string" ? null : { version: 1, png };
  } catch {
    return null;
  }
}
