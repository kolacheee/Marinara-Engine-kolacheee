import type { Board3dBeat, Board3dFighter } from "./scene";

/** The 3D figures of a fight without a board, over its stage. */
export interface Stage3dApi {
  /** The stage's size and the height of a card's picture, in css px. */
  layout(width: number, height: number, art: number): void;
  /** Who stands where: x and y are their feet on the stage, in css px. */
  place(fighters: ReadonlyArray<Board3dFighter>): void;
  /** Whether somebody stands there as a figure (one without a 3D body keeps its picture). */
  figure(id: string): boolean;
  /** The hour's light (null: day, or indoors). */
  light(hour: "dawn" | "day" | "dusk" | "night" | null): void;
  /** Out on a ship's hull everybody wears a clear helmet. */
  airless(on: boolean): void;
  /** Something is still being acted out, or somebody is still falling. */
  readonly busy: boolean;
  /** Acts one thing out now. In seconds: when it lands, when it is over. */
  act(beat: Board3dBeat): { hit: number; end: number };
  /** Acts things out one after another. */
  perform(beats: ReadonlyArray<Board3dBeat>): void;
  /** Stops the clock, moves on by some seconds and draws. For films and tests. */
  film(seconds: number): HTMLCanvasElement;
  dispose(): void;
}
export function mountStage3d(host: HTMLElement, options?: { low?: boolean; calm?: boolean }): Stage3dApi;
