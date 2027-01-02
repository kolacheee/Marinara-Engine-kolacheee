// Types for the HD-2D town index (town-index.js).
import type { WorldTown, WorldTownBuilding } from "@marinara-engine/shared";
import type { Hd2dVenueDoor } from "./town-scene.js";
export interface Hd2dTownIndex {
  city: boolean;
  maps: [number, number];
  pop: number;
  greats: Array<{ key: string; type: string; label: string; ward: number }>;
  lots: Array<{ key: string; street: string; ward: number }>;
}
export function g2specOf(spec: Record<string, unknown>, kit?: string | null): Record<string, unknown>;
/** kit: the setting's exterior kit (null: medieval), whose words name the town's buildings and quarters. */
export function townIndex(spec: Record<string, unknown>, kit?: string | null): Hd2dTownIndex;
export function placeWorldTown(
  index: Hd2dTownIndex,
  town: WorldTown | null | undefined,
  /** The town's chronicle: its empty and burned houses are given to no one. */
  chron?: { empty?: number; ruined?: number; owned?: number[] } | null,
  /** A dead city's walled compounds (the scene's holds()): a group's buildings go inside its walls. */
  holds?: Array<{ name: string; cx: number; cy: number; r: number; empty: boolean }> | null,
  /** Which map of a city each group's walls stand on (the scene's holdMaps()). */
  holdMaps?: Record<string, [number, number, number, number]> | null,
): { byKey: Map<string, string>; byWorld: Map<string, string>; anchors?: Record<string, [number, number]> };
/** Doors the story gives a trade to: door key -> the building's words (the scene's setVenues). */
/** What the town's buildings hold captive, by door (held.ts). */
export function heldDoors(town: WorldTown | null | undefined, byKey: ReadonlyMap<string, string>): Hd2dVenueDoor[];
export function venueDoors(
  town: WorldTown | null | undefined,
  byKey: ReadonlyMap<string, string>,
  kit?: string | null,
): Hd2dVenueDoor[];
/** What a building sells over a counter, or null; `room` names a shop furnished for one trade. */
export function buildingShop(building: WorldTownBuilding, kit?: string | null): { room?: string } | null;
/** The door for a building the story goes to and the town didn't name: a planned one of its kind, else a free house. */
export function toldDoor(
  index: Hd2dTownIndex,
  words: string,
  taken: ReadonlySet<string>,
  chron?: { empty?: number; ruined?: number; owned?: number[] } | null,
): string | null;
export function townBrief(index: Hd2dTownIndex, people?: number, made?: boolean): string;
/** What the story's placings ask of the town generator: building type, the role it stands by. */
export function townWishes(town: WorldTown | null | undefined): Array<{ type: string; role: string; anchor?: string }>;
export function spotWords(
  index: Hd2dTownIndex,
  key: string,
  info?: { inn?: boolean; shop?: boolean; empty?: boolean; ward?: number; street?: string },
): string;
export function homeLots(
  index: Hd2dTownIndex,
  homes: ReadonlyArray<{ words: string; status?: string }>,
  chron?: { empty?: number; ruined?: number; owned?: number[] } | null,
  taken?: number[],
): Array<{ words: string; plot: number }>;
/** The buildings the player's asset packs have a model for, by name: [door key, the piece's name] (the scene's ownBuildings). */
export function ownBuildings(
  plan: { spec: Record<string, unknown>; plainKit: string | null; kit: string | null },
  town: WorldTown | null | undefined,
  chron?: { empty?: number; ruined?: number; owned?: number[] } | null,
  index?: Hd2dTownIndex | null,
): Array<readonly [string, string]>;
