import type { Recipe } from "./recipe.js";
export type StudioView = "whole" | "face" | "feature" | "head" | "back" | "bust" | "legs" | "hands" | "pose";
export interface LivePerson {
  draw(
    to: CanvasRenderingContext2D,
    width: number,
    height: number,
    how?: { dt?: number; turn?: number; speed?: number; zoom?: number },
  ): void;
  drop(): void;
}
export interface Studio {
  readonly lost: boolean;
  live(recipe: Recipe): LivePerson;
  thumb(recipe: Recipe, view: StudioView, to: CanvasRenderingContext2D, width: number, height: number): void;
  /** The walk sheet as a PNG data URL, with the recipe inside. */
  sheet(recipe: Recipe): string;
  dispose(): void;
}
export declare function studio(): Studio;
