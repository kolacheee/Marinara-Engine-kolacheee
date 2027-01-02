import type { DungeonMap, TilePack } from "@marinara-engine/shared";
import type { CreaturePicture } from "../../components/game/CreatureArt";

export interface Dungeon3dApi {
  /** Walk the party along these cells (from where it stands) in `ms`; resolves when it arrives. */
  walk(points: ReadonlyArray<{ x: number; y: number }>, ms: number): Promise<void>;
  /** Put the party on a cell at once. */
  place(at: { x: number; y: number }): void;
  /** Validated card PNGs in party order; null slots use the static defaults. */
  setPartySheets(sheets?: readonly (string | null)[]): void;
  /** Whoever stands on the map now. */
  setPeople(people?: readonly Dungeon3dPerson[]): void;
  /** The doors and chests of a map made by hand, as they stand now. */
  setThings(things?: readonly Dungeon3dThing[]): void;
  /** A cave's gathering nodes, as they stand now (a taken one drawn spent). */
  setGather(nodes?: readonly Dungeon3dNode[]): void;
  /** Whoever is hostile here and where each is now, once a frame. */
  setFoes(foes?: readonly Dungeon3dFoe[]): void;
  /** Turns the view to face the map from side k (0 south, 1 east, 2 north, 3 west), swinging round the party; now skips the swing. */
  setTurn(k: number, now?: boolean): void;
  /** Stop the party where it is; a walk under way ends there. */
  halt(): void;
  partyPoint(): { x: number; y: number };
  resize(): void;
  partyAt(): { x: number; y: number };
  screenOf(x: number, y: number): { x: number; y: number };
  dispose(): void;
}

export interface Dungeon3dFoe {
  id: string;
  /** In cells, with fractions. */
  x: number;
  y: number;
  /** It has seen the party. */
  after: boolean;
  heart: boolean;
  /** `picture`: its own picture out of a creature pack, drawn in place of a body of the bestiary. */
  members: ReadonlyArray<{ name: string; creature?: string; person?: true; picture?: CreaturePicture | null }>;
}

export interface Dungeon3dNode {
  id: string;
  kind: string;
  at: { x: number; y: number };
  item: string;
  rare: string;
  quality?: string;
  taken?: boolean;
}

export interface Dungeon3dThing {
  id: string;
  kind: "door" | "chest" | "lever" | "valve" | "vent";
  x: number;
  y: number;
  /** What blocks a passage that is not a lock (dungeon step 7). */
  how?: "bar" | "rubble" | "flood" | "secret";
  /** A door standing open, a chest emptied, a lever pulled. */
  open?: boolean;
  locked?: boolean;
}

export interface Dungeon3dPerson {
  id: string;
  x: number;
  y: number;
  sheet?: string | null;
}

/** What a planned building's floor holds beside its cells. */
export interface Dungeon3dSite {
  /** This floor's number (0 = the top). */
  level: number;
  /** How far it is above (1, 2) or below (-1, -2) the ground floor: a level below ground is drawn in stone. */
  depth?: number;
  links: ReadonlyArray<{ x: number; y: number; level: number; kind: string }>;
  /** Traps the party has found. */
  traps: ReadonlyArray<{ x: number; y: number }>;
}

export interface Dungeon3dOptions {
  map: DungeonMap;
  /** For a map made by hand under the sky (`map.look`): its season, and the hour its light is of. */
  season?: string;
  hour?: number;
  /** World setting id; omitted keeps the generic set appearance. */
  setting?: string | null;
  variant?: string | null;
  /** Resolved Experience/library dungeon pack. */
  tilePack?: TilePack | null;
  site?: Dungeon3dSite;
  at: { x: number; y: number };
  /** Omitted/empty preserves the legacy four figures. */
  partySheets?: readonly (string | null)[];
  people?: readonly Dungeon3dPerson[];
  things?: readonly Dungeon3dThing[];
  /** A gang holds this cave: its deepest chamber has their hoard. */
  hoard?: boolean;
  /** Rooms (by index) that are pitch dark: no lit fitting in them (dungeon step 7). */
  dark?: readonly number[];
  /** Rooms (by index) full of bad air, drawn with a low haze (dungeon step 7). */
  gas?: readonly number[];
  gather?: readonly Dungeon3dNode[];
  low?: boolean;
  /** Draw everything whatever the machine: for films and pictures. */
  full?: boolean;
  zoom?: number;
  /** How far south of the party the view aims (units), so the party stands higher on screen. */
  lift?: number;
  focus?: boolean;
  onPick?: (x: number, y: number) => void;
  onReady?: () => void;
}

export function mountDungeon3d(host: HTMLElement, opts: Dungeon3dOptions): Promise<Dungeon3dApi | null>;
