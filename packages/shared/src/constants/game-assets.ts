/** Image file extensions supported by the game-asset pipeline. */
export const IMAGE_EXTS: ReadonlySet<string> = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg"]);

/** Audio file extensions supported by the game-asset pipeline. */
export const AUDIO_EXTS: ReadonlySet<string> = new Set([".mp3", ".ogg", ".wav", ".flac", ".m4a", ".aac", ".webm"]);

/** Note files (MIDI) a song of the player's own can be kept as, beside recordings. */
export const MIDI_EXTS: ReadonlySet<string> = new Set([".mid", ".midi"]);

/** The asset folder with the player's own songs, which the musicians of the 3D Overworld play on their instruments. */
export const GAME_SONGS_FOLDER = "songs";

/** The settings' music (client folk3d/music.js ACTS) and the places it is played in, by which a song is given to them. */
export const GAME_SONG_STYLES = [
  "medieval",
  "norse",
  "arabian",
  "pirate",
  "eastern",
  "korean",
  "japanese",
  "western",
  "victorian",
  "twenties",
  "modern",
  "scrap",
  "cyber",
  "space",
] as const;
export const GAME_SONG_PLACES = ["street", "tavern", "stage", "party"] as const;
export type GameSongStyle = (typeof GAME_SONG_STYLES)[number];
export type GameSongPlace = (typeof GAME_SONG_PLACES)[number];

/** Where a song is played; an empty list is everywhere. `off`: it is kept and not played. */
export interface GameSongUse {
  styles: GameSongStyle[];
  places: GameSongPlace[];
  off?: true;
}

/** Text/code file extensions editable in the in-engine file browser. */
export const TEXT_EXTS: ReadonlySet<string> = new Set([
  ".txt",
  ".md",
  ".json",
  ".yaml",
  ".yml",
  ".js",
  ".ts",
  ".tsx",
  ".css",
  ".html",
]);

/** MIME types for audio playback (used by <source type=...> hints). */
export const AUDIO_MIME_MAP: Readonly<Record<string, string>> = {
  ".mp3": "audio/mpeg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".flac": "audio/flac",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".webm": "audio/webm",
};

/** MIME types for image responses (used by the server's file serving route). */
export const IMAGE_MIME_MAP: Readonly<Record<string, string>> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

/** Combined MIME map for any game-asset file response. */
export const GAME_ASSET_MIME_MAP: Readonly<Record<string, string>> = {
  ...AUDIO_MIME_MAP,
  ...IMAGE_MIME_MAP,
};
