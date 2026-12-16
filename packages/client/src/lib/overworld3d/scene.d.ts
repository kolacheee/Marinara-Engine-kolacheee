// Types for the 3D Overworld scene (scene.js, plain JavaScript moved from prototypes/overworld3d).
import type { WorldOverworld3dData } from "@marinara-engine/shared";

export interface Overworld3dOptions {
  /** The world to build (shared worldOverworld3dData). */
  data: WorldOverworld3dData;
  /** Where the textures are served from (default "/overworld3d/"). */
  assetBase?: string;
  /** 0 spring, 1 summer, 2 autumn, 3 winter. */
  season?: number;
  night?: boolean;
  /** Tilt-shift blur on (default true). */
  hq?: boolean;
  /** Camera distance and pitch (degrees). */
  distance?: number;
  pitch?: number;
  /** The map cell to look at (default: the start place). */
  target?: [number, number] | null;
  /** The map cell the party stands on (default: the start place's square). */
  party?: [number, number] | null;
  labels?: boolean;
  water?: boolean;
  /** Contact shadows under models (default true). */
  contact?: boolean;
  /** Debug: every dungeon-site kind in a grid around this cell. */
  gallery?: [number, number] | null;
  debug?: boolean;
  onReady?: () => void;
}
export interface Overworld3dApi {
  readonly W: unknown;
  readonly scene: unknown;
  readonly camera: unknown;
  lookAt(x: number, y: number, distance?: number): void;
  pause(on: boolean): void;
  dispose(): void;
}
export function mountOverworld3d(host: HTMLElement, opts: Overworld3dOptions): Promise<Overworld3dApi>;
