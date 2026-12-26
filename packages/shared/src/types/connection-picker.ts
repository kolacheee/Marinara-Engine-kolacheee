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

/** UI-only API injected as capabilityProps.ui. It never saves configuration,
 * changes the active chat, exposes keys, or changes a global default. */
export interface CapabilityClientUi {
  pickConnection(options?: ConnectionPickerOptions): Promise<ConnectionPickerResult>;
  /** Opens the 3D Overworld in `host`, an HTML element of the package's (Capability API 1.878). Older Engines lack it. */
  openWorldMap(host: unknown, options?: CapabilityWorldMapOptions): Promise<CapabilityWorldMap>;
}
