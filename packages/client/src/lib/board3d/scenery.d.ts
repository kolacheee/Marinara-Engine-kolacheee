import type { Board3dApi } from "./scene";

type Board = Parameters<Board3dApi["update"]>[0];

export interface SceneryOptions {
  /** In css px. */
  width: number;
  height: number;
  environment: string;
  place?: Board["place"];
  weather?: Board["weather"] | null;
  /** The same seed gives the same scenery. */
  seed?: string;
  /** Where the fighters furthest back stand, down from the picture's top in css px: the ground reaches behind them. */
  feet?: number | null;
  /** The fight stands on a bridge over the water, or on a dock beside it. */
  deck?: "bridge" | "dock";
  /** A weak device: drawn plainly. */
  low?: boolean;
  /** Called each time the picture has been drawn: again while its textures still come in. */
  onDrawn?: () => void;
}
export const SCENERY_TILT: number;
export function paintScenery(canvas: HTMLCanvasElement, options: SceneryOptions): () => void;
