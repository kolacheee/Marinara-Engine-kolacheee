import type { Hd2dMusic } from "./town-scene";

export function createBands(
  context: AudioContext,
  output: AudioNode,
): { set: (list: Hd2dMusic[]) => void; stop: () => void; readonly count: number };
export function mixdown(
  style: string,
  act: string[],
  seed: number,
  seconds: number,
): { rate: number; left: Float32Array; right: Float32Array };
