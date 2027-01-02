import type { Dungeon3dApi, Dungeon3dOptions } from "./scene";

export function normTurn(k: number): number;
export function mountDungeon3dTurned(
  mount: (host: HTMLElement, opts: Dungeon3dOptions) => Promise<Dungeon3dApi | null>,
  host: HTMLElement,
  opts: Dungeon3dOptions,
  k: number,
): Promise<Dungeon3dApi | null>;
