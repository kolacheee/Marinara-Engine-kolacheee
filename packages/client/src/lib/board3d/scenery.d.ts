import type { Board3dApi } from "./scene";

type Board = Parameters<Board3dApi["update"]>[0];

export interface SceneryOptions {
  /** In css px. */
  width: number;
  height: number;
  environment: string;
  place?: { dungeonSet: string | null; town: boolean; family?: string | null; kitId?: string | null };
  weather?: Board["weather"] | null;
  /** The same seed gives the same scenery. */
  seed?: string;
  /** A weak device: drawn plainly. */
  low?: boolean;
  /** Called each time the picture has been drawn: again while its textures still come in. */
  onDrawn?: () => void;
}
export const SCENERY_TILT: number;
export function paintScenery(canvas: HTMLCanvasElement, options: SceneryOptions): () => void;
