import type { BoardPack } from "@marinara-engine/shared";

export const BOARD3D_LIFT: number;
export const BOARD3D_TILT: number;

export interface Board3dLayout {
  roomW: number;
  roomH: number;
  /** The CSS perspective on the room, in px. */
  perspective: number;
  /** The board's middle in the room, in px. */
  cx: number;
  cy: number;
  /** One square's size, in px. */
  size: number;
  /** Degrees the board is tipped back. */
  tilt: number;
}

export interface Board3dCell {
  x: number;
  y: number;
  terrain: string;
  height: number;
  solid: boolean;
  outside?: boolean;
}

export interface Board3dApi {
  layout(l: Board3dLayout): void;
  update(b: {
    width: number;
    height: number;
    environment?: string;
    /** The already-resolved board pack; absent keeps the built-in 3D surfaces. */
    boardPack?: BoardPack | null;
    cells: ReadonlyArray<Board3dCell>;
    /** Where the fight is: the dungeon set the party is in (the board takes its look and props), or a town. */
    place?: {
      dungeonSet: string | null;
      town: boolean;
      family?: string | null;
      kitId?: string | null;
      kit?: string | null;
    };
    /** The fight's weather (out of doors only): precipitation, haze, a duller or harsher sun. */
    weather?: { type: string; wind?: string; visibility?: string; exposure?: string } | null;
    /** Quarter turns of the view, clockwise (0-3). */
    turn?: number;
  }): void;
  /** Rebuild with some of the last board's fields changed (for tests and previews). */
  rebuild(patch: Record<string, unknown>): void;
  /** Where the board's middle row is drawn and where the layout puts it (css px in the room), for tests. */
  frame(): {
    got: { left: number; right: number; cy: number };
    want: { left: number; right: number; cy: number };
    corner: [number, number];
  } | null;
  dispose(): void;
}

export function mountBoard3d(host: HTMLElement, opts?: { low?: boolean }): Promise<Board3dApi>;
