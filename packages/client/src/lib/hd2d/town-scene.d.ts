// Types for the HD-2D town scene (town-scene.js, plain JavaScript ported from the prototype).
import type { WorldInterior, WorldTown, WorldTownStreets } from "@marinara-engine/shared";
/** A door the world or the story names: its key, the words for what it is, and what else the world knows of it: a longer
 *  description, its name, and whether anything is sold there. */
export type Hd2dVenueDoor = readonly [
  string,
  string,
  { about?: string; name?: string; sells?: boolean; held?: ReadonlyArray<import("@marinara-engine/shared").WorldHeld> }?,
];
export interface Hd2dDoor {
  /** Town-wide key: "b<id>" a planned building, "p<plot>" a house, "gate", "other". */
  key: string;
  label: string;
  inn: boolean;
  shop: boolean;
  /** A house left empty by the town's past (its chronicle). */
  empty?: boolean;
  /** A house the party owns (homes): lived in, with a sign by its door. */
  owned?: boolean;
  /** A house's footprint in town cells, its storeys and its district's kind (homes for sale). */
  house?: { w: number; d: number; st: number; dist: "rich" | "ware" | "common" | "craft" | "poor" | "cottage" } | null;
  ward: number;
  street: string;
  tcell: number;
}
export interface Hd2dWhere {
  where: string;
  quarter: string | null;
  trade: string | null;
}
/** What the party's company has in a town. */
/** Musicians in earshot of the party. */
export interface Hd2dMusic {
  id: string;
  /** The setting's music and the instruments (folk3d/music.js). */
  style: string;
  act: string[];
  seed: number;
  /** How loud, 0 to 1, and from which side, -1 to 1. */
  level: number;
  pan: number;
  indoors?: boolean;
  /** They begin their tune now; otherwise the party comes in somewhere in the middle of it. */
  fresh?: boolean;
  /** Where they play, which says what songs of the player's own are theirs. `party`: somebody of the party does, by their place in it. */
  place?: "street" | "tavern" | "stage" | "party";
  party?: number;
  /** One song over and over, with no made-up tunes between. */
  only?: boolean;
  /** The player's own songs among their tunes (user-songs.ts), once read. */
  songs?: unknown[];
}

export interface Hd2dCompany {
  /** Buildings it owns: door key -> what it is and the crafting stations in it. */
  rooms: Iterable<
    readonly [
      string,
      {
        kind: string;
        stations: readonly string[];
        business?: string;
        trade?: string;
        /** Customers served on its last day open, and hired hands: drawn inside at the tables and counter. */
        served?: number;
        hands?: number;
        /** Live music there of an evening: one player, or a small band on its stage. */
        music?: "player" | "stage";
        /** The company's own people working it: drawn at the counter (serve), the stove or bench (cook), or by the door (guard). */
        /** A bathhouse's bath rooms (game-business-baths.ts): drawn in its plan. */
        baths?: readonly string[];
        /** Each bath's size (small, medium, large) and, with separate baths, who it is for (men, women, mixed). */
        bathSizes?: Partial<Record<string, string>>;
        bathFor?: Partial<Record<string, string>>;
        /** Build mode: the rooms' uses and names the player chose, by "floor:room" (building-layout.ts). */
        layout?: {
          rooms?: Record<string, { use?: string; name?: string }>;
          floors?: Array<{ f: number; props: Array<Record<string, unknown>> }>;
          walls?: Array<Record<string, unknown>>;
        };
        /** Who sleeps here, room by room as the berths have it: each dresses their room or corner to their taste. */
        sleepers?: ReadonlyArray<ReadonlyArray<{ name: string; about?: string; wears?: { colour?: string; accent?: string; people?: string } }>>;
        staff?: ReadonlyArray<{ name: string; sheet: string; job: "serve" | "cook" | "guard" }>;
      },
    ]
  >;
  /** What it keeps out of doors, one entry each: its carts and stalls on the square, its fields, and its animals' pens
   *  as "pen|sheep,goat" (the pen, then the animals shown in it). */
  pieces: ReadonlyArray<string>;
}
export interface Hd2dTownOptions {
  spec: Record<string, unknown>;
  hour?: number;
  /** The game's day number: every seventh is a rest day in town. */
  day?: number;
  season?: string;
  /** "haunted": the haunted condition's grey dusk, close mist and drained colour (gothic and small-town horror). */
  mood?: string;
  feast?: boolean;
  /** A statue to the party stands in the square. */
  statue?: boolean;
  /** An army lies before the town: few people are out. */
  siege?: boolean;
  /** Nobody is out but the people the world names (a world of only what its maker describes or adds). */
  alone?: boolean;
  /** How many of the town are of each of eight skin tones, palest first (shared demographics.ts); none: an even mix. */
  tones?: readonly number[] | null;
  /** What the town's guards wear: the colours of whoever holds it (none: their setting's own). */
  guards?: { main: string; second: string } | null;
  /** What the ways down to the town's underground are in its streets; none when nothing lies under it. */
  below?: "manhole" | "grate" | "hatch" | "well" | null;
  /** E at one of them, by its number in the town's street plan. */
  onBelow?: (way: number) => void;
  hq?: boolean;
  /** The setting's interior kit (kits.js interiorKitFor): houses entered are furnished for that world. */
  kit?: string | null;
  /** The streets' own kit where a period shares another's interiors (extkits.js: "twenties" over the modern flat). */
  townKit?: string | null;
  /** Who lives here besides humans, and how many homes are theirs; left out, the setting's usual mix. */
  people?: { share?: number; races: string[] } | null;
  /** The party's walk sheets, one per member in order (null: a plain figure); none given: the four plain figures. */
  partySheets?: readonly (string | null)[] | null;
  /** The town map to open on (-1: the town's own start) and the cell there. */
  tcell?: number;
  arriveAt?: [number, number] | null;
  /** The weather where the party stands (WeatherType), drawn from the first frame. */
  weather?: string | null;
  /** What an alien sky's rain or snow is made of (acid, ash, methane). */
  exotic?: string | null;
  /** false: the hour is set by the Engine (setHour), not run by the scene. */
  clock?: boolean;
  focus?: boolean;
  busyText?: string;
  /** The words for what is at hand (a door, a stall, someone to talk to). `name` is the door's. */
  promptText?: (id: string, name: string | null) => string;
  /** false: nobody can be talked to just now, so nobody is offered. */
  canTalk?: () => boolean;
  debug?: boolean;
  /** Pieces a maker put down (WorldTown.pieces). */
  pieces?: WorldTown["pieces"] | null;
  /** Buildings drawn from the player's asset packs because one was made for them by name: [door key, piece] (ownBuildings of town-index). */
  ownBuildings?: Iterable<readonly [string, string]> | null;
  /** The rooms behind a door, by its key, where a maker drew or furnished them by hand. */
  roomsByHand?: (door: string) => WorldInterior | null;
  /** The town lent to a world maker: a free camera, nobody walking, and a click says what it was on. */
  editor?: { onPick?: (at: Hd2dPicked) => void } | null;
  zoom?: number;
  /** Doors into venues known before the first frame (setVenues gives them later). */
  venues?: Iterable<Hd2dVenueDoor> | null;
  company?: Hd2dCompany | null;
  onEnter?: (door: Hd2dDoor) => void;
  /** E with no door at hand, beside a stall, a guard or a passer-by: who, and the street. */
  /** A door inside a building: opened, shut, a lock being tried, picked or not. */
  onDoor?: (ev: {
    act: "opened" | "shut" | "picking" | "picked" | "failed";
    room: string;
    lock?: "easy" | "fair" | "hard";
    tries?: number;
    building?: Hd2dDoor;
  }) => void;
  /** The party's best lock-picking bonus (0 = untrained); each point adds 5% to a try. */
  lockSkill?: () => number;
  /** A building the story keeps shut, by its door's key: nobody goes in. */
  sealed?: (door: string) => boolean;
  /** The walking dead of a dead city's streets reached the party; `n` stood close enough to join. Returns whether
   *  the fight is being set (when not, they let the party be a while). */
  onCaught?: (n: number) => boolean;
  /** The survivor groups the world has in this settlement (shared survivors.ts). */
  crews?: Array<{ name: string; temper: string; size: number; hold?: string; leader?: string; members?: string[]; roles?: Record<string, string>; taken?: string[]; told?: boolean }>;
  /** Walls whose group broke up, standing empty (shared survivors.ts crewEmpty). */
  emptyHolds?: string[];
  /** Where the town gave a group whose map was not drawn yet its rooms, in city cells: that map's walls go round them. */
  holdAnchor?: (name: string) => [number, number] | null | undefined;
  onTalk?: (who: {
    kind: "stall" | "guard" | "person" | "child" | "company" | "indoors" | "guest";
    /** Somebody of the story, by name. */
    name?: string;
    /** A stall that is shut for the night. */
    shut?: boolean;
    /** Their work and what they are at just now (rounds.js). */
    job?: string;
    doing?: string;
    /** A musician: the instrument they play (folk3d/instruments.js). */
    plays?: string;
    /** How the drawn figure looks, in words: "a woman with black hair, in a blue kimono". */
    looks?: string;
    /** In a dead city (zombie towns): which survivor group the person is with, and how that group treats outsiders. */
    group?: string;
    /** Indoors: they work there, they live there, and what the building is. */
    staff?: boolean;
    lives?: boolean;
    building?: string | null;
    /** For the company's own: which piece. */
    what?: "cart" | "stall" | "field";
    where: string | null;
  }) => void;
  onExit?: () => void;
  /** Build mode changed: a piece picked, moved, turned or sold; null when it ends. */
  onBuild?: (state: Hd2dBuildState | null) => void;
  onWhere?: (where: Hd2dWhere) => void;
  /** Who plays music near the party, a few times a second while anybody does, and once with nobody when it ends. */
  onMusic?: (near: Hd2dMusic[]) => void;
  onReady?: () => void;
  onSave?: (at: { tcell: number; hour: number }) => void;
}
export interface Hd2dPicked {
  /** The building's door key, or null on open ground. */
  key: string | null;
  label: string | null;
  /** The spot, in town-wide cells. */
  x: number;
  y: number;
  /** Which of the pieces put down is there, or -1. */
  piece: number;
}
/** A room of the owned building the party is in, for the Rooms list. */
export interface Hd2dRoomHere {
  key: string;
  kind: string;
  /** The generated name, and the player's own if they gave one. */
  name: string;
  label: string | null;
  use: string | null;
  /** The pieces standing in it, by their plan names. */
  pieces: string[];
}
/** Build mode's state, for the panel beside the 3D view. */
export interface Hd2dBuildState {
  on: boolean;
  floor: number;
  floors?: number[];
  selected: { type: string; label: string; w: number; h: number; flair: string | null; broken: boolean; made: string | null; fresh?: boolean; tint: string | Partial<Record<"frame" | "fabric" | "fabric2" | "trim", string>> | null } | null;
  undo: number;
  redo: number;
  sold: number;
  /** New pieces put in since build mode began, paid for at saving. */
  bought: Array<{ type: string; quality: "plain" | "fine" | "masterwork" }>;
  /** Broken pieces mended since build mode began, paid for at saving. */
  mended: Array<{ type: string; w: number; h: number; made?: string }>;
  /** The yard's pieces as they will be saved. */
  yard: string[];
  /** The yard as build mode found it. */
  yardStart: string[];
  /** Why the last change was refused: room, door, taken, fixed, full or furnished. */
  why: string | null;
  /** The room being worked on: the picked piece's, else the one the party stands in. */
  room: {
    key: string;
    name: string;
    paint: string | null;
    floor: string | null;
    /** The wall finish (BUILDING_WALL_FINISHES) and the floor's picked colour. */
    wall: string | null;
    floorTint: string | null;
    cells: number;
    wants: string[];
    f: number;
    id: number;
    /** Where a wall could split it in two, or null. */
    split: { axis: "v" | "h"; at: number } | null;
    /** Rooms it could be joined with by taking the wall down. */
    joins: Array<{ id: number; name: string }>;
    /** What the room is used for (BuildingRoomUse). */
    use: string;
  } | null;
  /** The piece in hand: a catalogue piece being placed, or a placed one being moved. */
  holding: { type: string; label: string; quality: "plain" | "fine" | "masterwork" | null; move: boolean } | null;
  /** Why the held piece can't stand where the pointer is (room, door, taken), or null. */
  ghostWhy: string | null;
  /** Where the picked piece is on the 3D view, in pixels from its top left, for the buttons over it. */
  selAt: { x: number; y: number } | null;
}
export interface Hd2dBuildSave {
  floors: Array<{ f: number; props: Array<Record<string, unknown>> }>;
  sold: Array<{ type: string; w: number; h: number; flair?: string; broken?: boolean }>;
  bought: Array<{ type: string; quality: "plain" | "fine" | "masterwork" }>;
  mended: Array<{ type: string; w: number; h: number; made?: string }>;
  /** Set only when the yard changed. */
  yard?: string[];
  rooms: Array<{ room: string; cells: number; paint: string | null; floor: string | null; wall: string | null; floorTint: string | null }>;
}
export interface Hd2dTownApi {
  /** The party performs where it stands: who plays (by their place in the party) and what, with about `crowd` people coming
   *  over to listen. Null ends it. False when it couldn't start. */
  perform(players: ReadonlyArray<{ i: number; k: string }> | null, crowd?: number): boolean;
  build: {
    start(): boolean;
    turn(): boolean;
    sell(): boolean;
    mend(): boolean;
    yardAdd(type: string): boolean;
    yardDrop(index: number): boolean;
    undo(): boolean;
    redo(): boolean;
    stop(save: boolean): Hd2dBuildSave | null;
    draft(): Hd2dBuildSave | null;
    roomChanges(): Hd2dBuildSave["rooms"];
    roomCost(everyday: number): number;
    goFloor(dir: 1 | -1): boolean;
    soldPieces(): Array<{ type: string; w: number; h: number; flair?: string; broken?: boolean }>;
    state(): Hd2dBuildState | null;
    pick(x: number, y: number): boolean;
    hold(type: string, quality?: "plain" | "fine" | "masterwork"): boolean;
    lift(): boolean;
    drop(): boolean;
    hover(x: number, y: number): boolean;
    picture(kind: string | null, hex?: string | null): string;
    thumbs(types: readonly string[], size?: number): Record<string, string>;
    buy(type: string, quality?: "plain" | "fine" | "masterwork"): boolean;
    furnish(): boolean;
    carry(dir: 1 | -1): boolean;
    /** A piece's name as the 3D view labels it. */
    label(type: string): string;
    paint(paint: string | null): boolean;
    floor(floor: string | null): boolean;
    wall(finish: string | null): boolean;
    floorTint(hex: string | null): boolean;
    tint(channel: "frame" | "fabric" | "fabric2" | "trim", hex: string | null): boolean;
    channels(type: string): Array<"frame" | "fabric" | "fabric2" | "trim">;
  };
  roomsHere(): { key: string; floors: Array<{ f: number; rooms: Hd2dRoomHere[] }> } | null;
  /** `day`: the game's day number, for rest days. */
  setHour(hour: number, day?: number): void;
  setSeason(season: string): void;
  setFeast(on: boolean, statue?: boolean): void;
  setSiege(on: boolean): void;
  /** The weather where the party stands (WeatherType): sky, light, fog, what falls, and how many stay in. */
  /** `exotic`: an alien sky's rain or snow (acid, ash, methane), laid over the weather of that kind. */
  setWeather(weather: string | null, exotic?: string | null): void;
  setHq(on: boolean): void;
  pause(on: boolean): void;
  setPartySheets(sheets: readonly (string | null)[] | null): void;
  /** Those the story has before the party just now, stood beside it; `turn`: the turn that told of them. */
  /** `held`: a prisoner of the building, drawn in its cell or chains (held.ts): who holds them, or true. */
  setGuests(guests: ReadonlyArray<{ name: string; sheet: string; held?: true | string }>, turn: string): void;
  /** Doors into venues the story names (a cinema, a garage, a mage's tower): door key -> the building's words. */
  /** A dead city's walled compounds in town cells (null in a town without them). */
  setHeld(list: Array<{ key: string; by: string; who?: string }> | null): void;
  holdMaps(): Record<string, [number, number, number, number]> | null;
  holds(): Array<{ name: string; cx: number; cy: number; r: number; empty: boolean }> | null;
  setVenues(venues: Iterable<Hd2dVenueDoor> | null): void;
  setCompany(company: Hd2dCompany | null): void;
  focus(): void;
  setPieces(pieces: WorldTown["pieces"] | null): void;
  /** For a maker's view: the building framed, the names over buildings, the camera. */
  setPicked(key: string | null): void;
  setNames(names: ReadonlyArray<{ key?: string; name: string; at?: readonly [number, number] }>): void;
  lookAt(to: string | number, y?: number): boolean;
  view(): { x: number; y: number; zoom: number } | null;
  setZoom(zoom: number): void;
  /** Walks the party to a house's door (its plot), a planned building's (its key, "b12"), or the company's own cart or
   *  stall; false when it isn't there. */
  goTo(to: number | string, inside?: boolean): boolean;
  /** Back into the building the party stands before (its door key), with no visit told. */
  backInside(key: string): boolean;
  /** To a part of the town by the story's name for it (a pier, a market, a row): the same spot each time. */
  goToSpot(name: string): void;
  /** The elevated railway's named stations, the nearest first, each with its line; none in a town without one. */
  stations(): Array<{ name: string; line: string; far: number }>;
  /** By train from the station at hand to another by name (dry: only how). Null: at no station, or no line between. */
  ride(name: string, dry?: boolean): { line: string; from: string; to: string; minutes: number } | null;
  /** A station's name as the story would say it ("Grenelle station"). */
  stationWords(name: string): string;
  /** Out of the building the party is in, onto the street before its door. */
  stepOut(): void;
  takeWalked(): number;
  /** Pixels the page covers at the bottom of the view (0 for none): the party is kept in the middle of the rest. */
  setInset(px: number): void;
  /** The town's streets, for the tunnels under it (null for one with none). */
  streets(): WorldTownStreets | null;
  position(): { tcell: number; x: number; y: number } | null;
  readonly inside: unknown;
  dispose(): void;
}
export function mountHd2dTown(host: HTMLElement, opts: Hd2dTownOptions): Promise<Hd2dTownApi>;
export function gatePassage(gate: { wide?: number }): number;
