// What the instruments of folk3d/instruments.js are called: the shops' own names for them (shared world/instruments.ts).
import { WORLD_INSTRUMENT_NAMES } from "@marinara-engine/shared";

export const INSTRUMENT_NAMES = WORLD_INSTRUMENT_NAMES;
/** An instrument's name inside a sentence: "pan flute", "erhu". */
export const instrumentName = (key: string): string =>
  (INSTRUMENT_NAMES[key] ?? key)
    .replace(/ \(.*\)$/u, "")
    .replace(/^DJ/u, "dj")
    .replace(/^./u, (c) => c.toLowerCase())
    .replace(/^dj/u, "DJ");
