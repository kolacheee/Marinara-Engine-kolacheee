/** Saved model kinds the Engine can select. Audio means an audio-generation model;
 * embeddings, voice and transcription sources have separate device/settings flows. */
export type ConnectionPickerKind = "chat" | "image" | "video" | "audio" | "decision" | "all";

export interface ConnectionPickerOptions {
  /** Saved Model row id, not an account id or a provider's catalog model id. */
  value?: string | null;
  kind?: ConnectionPickerKind;
  /** Package-owned translated title and label. The Engine supplies defaults. */
  title?: string;
  defaultLabel?: string;
  /** Offer null as the caller's default/inherited choice. Defaults to true. */
  includeDefault?: boolean;
  /** Chat only, explicitly opted in; the caller must support the local sidecar id. */
  includeLocalSidecar?: boolean;
}

export type ConnectionPickerResult = { status: "selected"; value: string | null } | { status: "cancelled" };

/** The Engine's 3D Overworld, lent to a package that makes worlds. */
export interface CapabilityWorldMapOptions {
  /** 0 spring, 1 summer (the default), 2 autumn, 3 winter. */
  season?: number;
  night?: boolean;
  /** A click: the place under it, if any, and the map cell (null past the map's edge). */
  onPick?: (pick: { place: string | null; cell: { x: number; y: number } | null }) => void;
}
export interface CapabilityWorldMap {
  /** Draws a world: `data` as the Engine answers POST .../world/view. False when a later call took over. */
  show(data: unknown, look?: { season?: number; night?: boolean }): Promise<boolean>;
  /** Rings a place, or none. */
  select(id: string | null): void;
  /** Glides the view to a place by id, or to a map cell. */
  glideTo(where: string | [number, number]): void;
  /** What a drag draws with: called with each cell it passes over; null for a drag that moves the map. */
  setBrush(brush: ((cell: { x: number; y: number }, first: boolean) => void) | null): void;
  /** Cells washed in a colour ([r, g, b]) until the next `show`, by index (y * width + x). */
  setMarks(marks: ReadonlyMap<number, readonly [number, number, number]> | null): void;
  pause(on: boolean): void;
  close(): void;
}

/** A 3D town, lent to a package that makes worlds. */
export interface CapabilityTownMapOptions {
  season?: number;
  night?: boolean;
  /** A click: the door of the building under it ("b12" a planned one, "p40" a house) with the word for it, or null on
   *  open ground; the spot, in cells of the whole town; and which of the pieces put down is there, or -1. */
  onPick?: (pick: { door: string | null; label: string | null; x: number; y: number; piece: number }) => void;
}
export interface CapabilityTownMap {
  /** Draws a town: `data` as the Engine answers POST .../world/view for a `town`. False when a later call took over. */
  show(data: unknown, look?: { season?: number; night?: boolean }): Promise<boolean>;
  /** Frames a building by its door, or none. */
  select(door: string | null): void;
  /** Brings the view to a building by its door, to one of the world's buildings by its id, or to a spot. */
  goTo(where: string | [number, number]): void;
  /** The door a building of the world stands at now, by its id, or null. */
  doorOf(building: string): string | null;
  /** Draws the pieces put down (a town edit's `pieces`), without building the town again. */
  setPieces(pieces: ReadonlyArray<{ piece: string; x: number; y: number; turn?: number }>): void;
  /** Labels at spots of the town: where a story's events wait. */
  setMarks(marks: ReadonlyArray<{ x: number; y: number; name: string }>): void;
  /** The new pieces of the player's asset packs, to put down beside the Engine's own props. */
  ownPieces(): Promise<Array<{ piece: string; label: string }>>;
  pause(on: boolean): void;
  close(): void;
}

/** Pictures of the Overworld's art and checks for a maker's own (Capability API 1.886). */
export interface CapabilityArtPreviews {
  /** What a piece of an asset pack may answer to: by kind, the file it takes, the Engine's own names and the settings or styles a key may be narrowed to. */
  readonly kinds: Readonly<
    Record<string, { takes: "model" | "image"; names: readonly string[]; styles: readonly string[] }>
  >;
  /** Draws a piece onto an HTML canvas at its own size: the Engine's own, or `data` (a pack file's data URL) with its `turn`. `angle` turns it for a look
   *  all round, in radians. False when there is nothing to show, as for the Engine's own buildings, which are drawn on their streets. */
  draw(canvas: unknown, piece: { key: string; data?: string; turn?: number; angle?: number }): Promise<boolean>;
  /** Draws a building's rooms as a maker drew or furnished them (`rooms` of POST .../world/view with a `town` and a
   *  `building`, `kit` of its `data`), in 3D as the town shows them. `angle` turns the view, in radians. */
  drawRooms(
    canvas: unknown,
    look: { rooms: unknown; kit?: { id: string; family: string | null }; angle?: number },
  ): Promise<boolean>;
  /** Draws somebody as they walk the world's towns: their 3D figure, made from their name and what is said of how they
   *  look (`words`: age, build, hair, clothes, colours), in the clothes of a kit's setting. `told` and `people`, the
   *  world's added people: a dog or a horse told of as an animal and nothing more goes on four legs (Capability API 1.960). */
  drawPerson(
    canvas: unknown,
    look: {
      name: string;
      words?: string;
      sex?: "woman" | "man";
      figure?: string;
      told?: { species?: string; look?: string; role?: string; manner?: string };
      people?: unknown;
      kit?: { id?: string; family?: string | null };
    },
  ): Promise<boolean>;
  /** The check a pack passes before the Engine keeps it. */
  check(pack: unknown): { ok: true; notes: string[] } | { ok: false; issues: string[] };
  /** Reads the packs in use again, after one was saved or the stack changed. */
  refresh(): Promise<void>;
  close(): void;
}

/** UI-only API injected as capabilityProps.ui. It never saves configuration,
 * exposes keys, or changes a global default. Only `openGame` changes the chat shown. */
export interface CapabilityClientUi {
  pickConnection(options?: ConnectionPickerOptions): Promise<ConnectionPickerResult>;
  /** Opens the 3D Overworld in `host`, an HTML element of the package's (Capability API 1.879). Older Engines lack it. */
  openWorldMap(host: unknown, options?: CapabilityWorldMapOptions): Promise<CapabilityWorldMap>;
  /** Opens a 3D town in `host`. Older Engines lack it. */
  openTownMap(host: unknown, options?: CapabilityTownMapOptions): Promise<CapabilityTownMap>;
  /** Opens the art previews. Older Engines lack it. */
  openArtPreviews(): Promise<CapabilityArtPreviews>;
  /** Leaves the package's page for a game, by its chat id: one just made for a maker to try. False when there is no
   *  such chat, or the player is kept by unsaved work elsewhere (Capability API 1.889). Older Engines lack it. */
  openGame(chatId: string): Promise<boolean>;
}
