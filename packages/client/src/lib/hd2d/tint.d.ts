/** A card picture of a wall finish or floor type (null: plain paint), in the picked colour when given, as a data URL. */
export function surfacePicture(kind: string | null, hex: string | null, size?: number): string;
/** A piece's colour channels. */
export type TintChannel = "frame" | "fabric" | "fabric2" | "trim";
