import type { Recipe } from "./recipe.js";
export type StudioView = "whole" | "face" | "feature" | "head" | "back" | "bust" | "legs" | "hands" | "pose" | "instrument";
export type FigureView = Exclude<StudioView, "pose" | "instrument"> | "card" | "badge" | "token";
/** Who a foe is, as a fight's 3D scene is told (board3d/scene.d.ts `who`). */
export interface FoeLook {
  id: string;
  name: string;
  kit?: string | null;
  creature?: string | null;
  /** What the story says they look like (lib/told-look.ts), and whether others here go by the same name. */
  look?: object;
  many?: boolean;
  /** The fight's words for them; and whether they need a body whatever they are, having no picture. */
  said?: string;
  sheet?: string;
  pictureless?: boolean;
  size?: string | null;
}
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
  /** plays: they play their instrument, if they have one. */
  live(recipe: Recipe, how?: { plays?: boolean }): LivePerson;
  thumb(recipe: Recipe, view: StudioView, to: CanvasRenderingContext2D, width: number, height: number): void;
  /** A party member's picture from their walk sheet. False for a drawing that is no 3D person. */
  figure(
    sheet: string,
    view: FigureView,
    to: CanvasRenderingContext2D,
    width: number,
    height: number,
  ): Promise<boolean>;
  /** A foe's picture as the fight draws them. False when there is no 3D body for it. */
  foe(who: FoeLook, to: CanvasRenderingContext2D, width: number, height: number): Promise<boolean>;
  /** The walk sheet as a PNG data URL, with the recipe inside. */
  sheet(recipe: Recipe): string;
  dispose(): void;
}
export declare function studio(): Studio;
