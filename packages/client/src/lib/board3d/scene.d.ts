import type { BoardPack, TacticalMark } from "@marinara-engine/shared";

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
  road?: boolean;
  /** The landmark it is part of. */
  mark?: TacticalMark;
}

/** Somebody on the board, as the 3D figures need them. */
export interface Board3dFighter {
  id: string;
  side: string;
  x: number;
  y: number;
  /** How high the ground is they stand on, in levels. */
  z: number;
  /** How many squares they cover, across. */
  span?: number;
  who: {
    id: string;
    name: string;
    /** A party member's walk sheet (the stock ones have a 3D figure). */
    png?: string | null;
    /** A party member with neither a sheet nor a picture: drawn as one of the setting's own four, by `seat`. */
    ally?: boolean;
    seat?: number;
    /** The tamed beast that fights at their side (lib/tamed-beast.ts). */
    beast?: string;
    /** The creature pack's entry they are drawn as, and its size. */
    creature?: string | null;
    /** What the story says they look like (lib/told-look.ts), and whether others here go by the same name. */
    look?: object;
    many?: boolean;
    /** what the fight said of them, and whether they have no picture of their own to stand there with */
    said?: string;
    /** the walk sheet of somebody the story already showed (lib/person-sheet.ts) */
    sheet?: string;
    pictureless?: boolean;
    size?: string | null;
    /** The setting's kit: whose people they are. */
    kit?: string | null;
  };
  down?: boolean;
  flying?: boolean;
  surrendered?: boolean;
  guarding?: boolean;
  /** Moves by magic: gone here, there at once. */
  jump?: boolean;
  /** The names of what is on them. */
  conditions?: readonly string[];
  /** The ring on the ground round their feet. */
  ring?: { color: string; strong?: boolean };
}

/** One thing that happened, for the figures to act out. */
export interface Board3dBeat {
  do: "attack" | "help" | "cast" | "hurt" | "mark" | "guard" | "fall" | "rise" | "poof" | "cheer";
  by?: string;
  to?: string;
  /** What it is called: an ability, a weapon, a condition. */
  name?: string;
  element?: string;
  amount?: number;
  crit?: boolean;
  miss?: boolean;
  spell?: boolean;
  status?: boolean;
  side?: string;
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
      /** An underground place's own look (shared world/underground-looks.ts). */
      dungeonStyle?: string | null;
      town: boolean;
      family?: string | null;
      kitId?: string | null;
      kit?: string | null;
      /** The hour's light, out of doors. */
      light?: "dawn" | "day" | "dusk" | "night" | null;
      /** The map is drawn in winter: open ground lies under snow. */
      winter?: boolean;
    };
    /** The fight's weather (out of doors only): precipitation, haze, a duller or harsher sun. */
    weather?: { type: string; wind?: string; visibility?: string; exposure?: string } | null;
    /** Quarter turns of the view, clockwise (0-3). */
    turn?: number;
    /** A hex board (1.893), laid out as the flat board draws it. */
    hexes?: boolean;
  }): void;
  /** Rebuild with some of the last board's fields changed (for tests and previews). */
  rebuild(patch: Record<string, unknown>): void;
  /** Where the board's middle row is drawn and where the layout puts it (css px in the room), for tests. */
  frame(): {
    got: { left: number; right: number; cy: number };
    want: { left: number; right: number; cy: number };
    corner: [number, number];
  } | null;
  /** The fighters as 3D figures: who stands where now. The first call loads their code. */
  fighters(list: ReadonlyArray<Board3dFighter>): Promise<unknown> | undefined;
  /** Whether somebody stands there as a figure (one without a 3D body keeps its picture). */
  figure(id: string): boolean;
  /** How tall somebody stands as a figure, in grown people: 1 for a person, 2 for a giant. */
  tall(id: string): number;
  /** Acts one thing out now. In seconds: when it lands, when it is over. */
  act(beat: Board3dBeat): { hit: number; end: number };
  /** Acts things out one after another, once everybody has stopped walking. */
  perform(beats: ReadonlyArray<Board3dBeat>): void;
  /** Something is still being acted out, or somebody is still falling. */
  readonly busy: boolean;
  /** Stops the clock and draws the board some seconds on (skip: moves on without drawing). For films and tests. */
  film(seconds: number): HTMLCanvasElement;
  skip(seconds: number): void;
  dispose(): void;
}

export function mountBoard3d(host: HTMLElement, opts?: { low?: boolean; full?: boolean }): Promise<Board3dApi>;
