export const LISTEN_RATE: number;
export function readMidi(data: ArrayBuffer | Uint8Array): unknown;
export function listen(samples: Float32Array, breathe?: () => Promise<void>): Promise<unknown>;
