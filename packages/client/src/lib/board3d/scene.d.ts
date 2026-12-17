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
    cells: ReadonlyArray<Board3dCell>;
    /** Where the fight is: the dungeon set the party is in (the board takes its look and props), or a town. */
    place?: { dungeonSet: string | null; town: boolean };
  }): void;
  dispose(): void;
}

export function mountBoard3d(host: HTMLElement, opts?: { low?: boolean }): Promise<Board3dApi>;
