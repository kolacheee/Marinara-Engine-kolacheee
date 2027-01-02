// Types for the 3D Overworld scene (scene.js, plain JavaScript moved from prototypes/overworld3d).
import type { TilePack, WeatherType, WorldOverworld3dData } from "@marinara-engine/shared";

export interface GatherNodeView {
  id: string;
  kind: string;
  at: { x: number; y: number };
  item?: string;
  /** A rare or legendary find lying there in plain sight, and what it is. */
  showing?: "rare" | "legendary";
  rare?: string;
  legend?: string;
  taken?: boolean;
  /** The colour of an army's flags. */
  color?: string;
  /** A waystone on the party's network (drawn lit). */
  lit?: boolean;
}

export interface Overworld3dOptions {
  /** The world to build (shared worldOverworld3dData). */
  data: WorldOverworld3dData;
  /** Already resolved Experience terrain pack; omitted keeps the built-in 3D surfaces. */
  tilePack?: TilePack | null;
  /** Each settlement's HD-2D town plan by place id (loadTownPlans). Given, a settlement without one keeps the map's
   *  own layout; left out, plans are made in place (slow: the prototype page). */
  townPlans?: Record<string, unknown>;
  /** Where the textures are served from (default "/overworld3d/"). */
  assetBase?: string;
  /** 0 spring, 1 summer, 2 autumn, 3 winter. */
  season?: number;
  /** The season of each map cell, row by row, where a story holds places at one of their own; null is `season`. */
  seasonCells?: ReadonlyArray<number | null> | null;
  night?: boolean;
  /** Tilt-shift blur on (default true); false keeps the whole frame sharp. */
  hq?: boolean;
  /** Soft edges by default; "strong" preserves the original miniature effect. Ignored when hq is false or detail is low. */
  tiltShift?: "soft" | "strong";
  /** Detail tier: "low" (no blur, half the trees, smaller shadows), "high", or "auto" (default: low on weak devices). */
  detail?: "low" | "high" | "auto";
  /** Camera distance and pitch (degrees). */
  distance?: number;
  pitch?: number;
  /** The map cell to look at (default: the start place). */
  target?: [number, number] | null;
  /** The map cell the party stands on (default: the start place's square). */
  party?: [number, number] | null;
  /** The leader's validated card PNG, or null for the standard marker. */
  partySheet?: string | null;
  labels?: boolean;
  water?: boolean;
  /** Contact shadows under models (default true). */
  contact?: boolean;
  /** Debug: every dungeon-site kind in a grid around this cell. */
  gallery?: [number, number] | null;
  debug?: boolean;
  onReady?: () => void;
  /** Free roaming: WASD moves the party where `open` (and, over water, `road`) allows, at `speed` cells a second (or as many as it says for a cell, and
   *  whether the party walks itself there). */
  roam?: { open: (x: number, y: number) => boolean; road?: (x: number, y: number) => boolean; speed?: number | ((x: number, y: number, self: boolean) => number) } | null;
  /** Free roaming: the party's steps since the last batch, as map points (cells with fractions). */
  onRoam?: (path: Array<[number, number]>) => void;
  /** Gathering nodes to draw (shared gather.ts), `taken` when not grown back. */
  nodes?: GatherNodeView[];
  /** Called when the node the party stands by changes (null: none in reach). */
  onNodeNear?: (node: GatherNodeView | null) => void;
  nodeReach?: number;
  /** A click on the map (not a drag): the pickable place under it, or null for open ground. */
  onPick?: (placeId: string | null, cell: { x: number; y: number } | null) => void;
}
export interface Overworld3dApi {
  readonly W: unknown;
  readonly scene: unknown;
  readonly camera: unknown;
  readonly canvas: HTMLCanvasElement;
  lookAt(x: number, y: number, distance?: number): void;
  /** Glides the view to a map cell, or to a place by id. */
  glideTo(where: [number, number] | string): void;
  /** The party on a map cell (fractions between cells while it walks). */
  setParty(x: number, y: number): void;
  setPartySheet(sheet: string | null): void;
  /** Where a place stands in the scene, as a map cell with fractions (a town's square, a site's mouth). */
  spotOf(id: string): [number, number] | null;
  /** Free roaming: hold the party (a meeting on the way) or let it walk again; `at` puts it on a map point. */
  /** Where the party stands now (map cells with fractions). */
  partyAt(): [number, number];
  /** The id of the map pack whose tiles the ground is drawn with, or null for the setting family's own. */
  groundPack(): string | null;
  haltRoam(on: boolean, at?: [number, number] | null): void;
  /** Whether the party is walking itself somewhere (roamTo) and not there yet. */
  walkingItself(): boolean;
  /** Stops the walk until a key is pressed anew (nightfall, the last food eaten). */
  stopRoam(at?: [number, number] | null): void;
  /** Free roaming: the party walks itself toward a map cell until it is `within` of it; a key pressed takes over. */
  roamTo(at: [number, number], within?: number): boolean;
  /** The view follows the party. */
  follow(on: boolean): void;
  /** The places a click picks. */
  setPickable(ids: string[]): void;
  /** Rings the chosen place, or none. */
  /** Stars the plates of these places (open quests lead there). */
  setQuests(names: readonly string[]): void;
  /** A line under a place's name on its plate, by the place's id. */
  setNotes(notes: Readonly<Record<string, string>>): void;
  setSelected(id: string | null): void;
  /** Dots the way to the chosen place along these map cells, or none. */
  setRoute(cells: ReadonlyArray<readonly [number, number]> | null): void;
  /** The weather over the map, one type per map cell (row by row), or none: clouds, rain, snow, sand, fog
   *  and the light, each only where its cells are. */
  setNodes(nodes: GatherNodeView[]): void;
  /** Exploration: per map cell 1 when seen (a light fog over the rest); null: no fog. */
  setSeen(width: number, height: number, bits: Uint8Array | null): void;
  nodeList(): Array<{ id: string; at: { x: number; y: number }; taken: boolean }>;
  /** Danger view: each map cell's band low level (0 none), row by row; null hides it. */
  setDanger(width: number, height: number, levels: Uint8Array | null): void;
  /** What a drag draws with: each map cell it passes over, instead of moving the map; null puts it down. */
  setBrush(brush: ((cell: { x: number; y: number }, first: boolean) => void) | null): void;
  /** Map cells washed in a colour each, by cell index (y * width + x); null clears. */
  setMarks(marks: ReadonlyMap<number, readonly [number, number, number]> | null): void;
  setWeather(weather: { width: number; height: number; types: WeatherType[] } | null): void;
  pause(on: boolean): void;
  isPaused(): boolean;
  /** Dev chat: the current frame as a PNG data URL. */
  capture(): string;
  /** Dev chat: the camera and build options, for a note's state. */
  view(): { target: [number, number]; distance: number; pitch: number; season: number; night: boolean; detail: string; party: [number, number] };
  dispose(): void;
}
export function mountOverworld3d(host: HTMLElement, opts: Overworld3dOptions): Promise<Overworld3dApi>;
/** The town plans of the places that have a town spec, by place id (made in a worker, kept in the browser). */
export function loadTownPlans(places: ReadonlyArray<{ id: string; town?: unknown; ruined?: boolean }>): Promise<Record<string, unknown>>;
