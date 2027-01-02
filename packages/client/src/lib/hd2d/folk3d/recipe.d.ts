/** A person put together on a card. Everything in it has been checked by cleanRecipe. */
export interface Recipe {
  v: 1;
  fem: boolean;
  kid: boolean;
  bare: boolean;
  /** whose body they have: one of MEN or WOMEN, null for the usual one */
  shape: string | null;
  race: string | null;
  parts: string[];
  col: Record<string, string>;
  face: Record<string, string | number | boolean | undefined>;
  /** how they stand about when nothing happens */
  pose: string;
  wide: number;
  tall: number;
  headK: number;
  /** the instrument they play when they have a moment (instrument-names.ts) */
  plays?: string;
}
export interface RollOptions {
  set?: string;
  race?: string;
  fem?: boolean;
  kid?: boolean;
}
export declare const INSTRUMENT_LIST: string[];
export declare const FEATURES: Record<string, string[]>;
export declare const GEAR: { arms: string[]; hands: string[] };
export declare const CLOTHES: Record<"hair" | "beard" | "top" | "bottom" | "hat" | "extra", string[]>;
export declare const FACE_PARTS: Record<"eye" | "pupil" | "brow" | "nose" | "mouth" | "mark" | "form", string[]>;
/** the bodies there are for this person, the usual one first; none for a child */
export declare function shapesFor(recipe: Recipe): string[];
/** the ways of standing there are for this person */
export declare function posesFor(recipe: Recipe): string[];
export declare const STYLES: string[];
export declare const RACES: string[];
export declare const SETTINGS: string[];
export declare const COLOURS: string[];
export declare const BLUSHES: string[];
export declare const MEASURES: Record<string, [least: number, most: number, usual: number]>;
export declare function cleanRecipe(value: unknown): Recipe | null;
export declare function rollRecipe(seed: number, options?: RollOptions): Recipe;
export declare function worn(recipe: Recipe, kind: string): string | null;
export declare function wear(recipe: Recipe, kind: string, name: string | null): Recipe;
export declare function toggle(recipe: Recipe, id: string): Recipe;
export declare function redressed(recipe: Recipe, seed: number, set: string): Recipe;
export declare function refaced(recipe: Recipe, seed: number, style?: string): Recipe;
export declare function blushSwatch(skin: string, tone: string): string;
export declare function writeRecipe(url: string, recipe: Recipe): string;
export declare function readRecipe(url: unknown): Recipe | null;
