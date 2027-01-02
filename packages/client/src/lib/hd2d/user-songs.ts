// The player's own songs (the "songs" folder of the asset library) as notes for the musicians of the 3D Overworld: a MIDI file is read
// as it is, and a recording is listened to and written down (band-songs.js). Each file is read once while the app is open.
import { MIDI_EXTS, type GameSongPlace, type GameSongUse } from "@marinara-engine/shared";
import { gameAssetFileUrl } from "../game-asset-urls";

export interface UserSong {
  path: string;
  ext: string;
  song?: GameSongUse;
}

/** What the song is called: its file's name. */
export const songTitle = (path: string): string => path.slice(path.lastIndexOf("/") + 1).replace(/\.[^.]+$/u, "");

/** Why a song could not be read: no notes were found in it, or the file could not be opened. */
export type SongTrouble = "notes" | "file";

/** How many songs are kept as notes at a time. */
const KEPT = 24;
const read = new Map<string, Promise<unknown>>();

/** One breath for the page between two stretches of listening. */
const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

async function readSong(path: string, ext: string): Promise<unknown> {
  const response = await fetch(gameAssetFileUrl(path) ?? "");
  if (!response.ok) throw new Error("file not found");
  const data = await response.arrayBuffer();
  const { LISTEN_RATE, listen, readMidi } = await import("./band-songs.js");
  if (MIDI_EXTS.has(ext)) return readMidi(data);
  // Decoding in a context of this rate also brings the recording to it.
  const sound = await new OfflineAudioContext(1, 1, LISTEN_RATE).decodeAudioData(data);
  const mono = new Float32Array(sound.getChannelData(0));
  for (let channel = 1; channel < sound.numberOfChannels; channel++) {
    const side = sound.getChannelData(channel);
    for (let i = 0; i < mono.length; i++) mono[i] = mono[i]! + side[i]!;
  }
  if (sound.numberOfChannels > 1) for (let i = 0; i < mono.length; i++) mono[i] = mono[i]! / sound.numberOfChannels;
  return listen(mono, breathe);
}

/** The song as notes. Only one recording is listened to at a time, since each takes a few seconds of work. */
let queue: Promise<unknown> = Promise.resolve();
export function songNotes({ path, ext }: Pick<UserSong, "path" | "ext">): Promise<unknown> {
  const had = read.get(path);
  if (had) return had;
  const song = queue.catch(() => undefined).then(() => readSong(path, ext));
  queue = song;
  read.set(path, song);
  // A file that failed is tried again the next time it is asked for.
  song.catch(() => undefined);
  if (read.size > KEPT) read.delete(read.keys().next().value!);
  return song;
}

/** Forget a song's notes, so that its file is read again. */
export const forgetSong = (path: string) => read.delete(path);

export const songTrouble = (error: unknown): SongTrouble =>
  error instanceof Error && /^(no notes|no melody|too short)$/.test(error.message) ? "notes" : "file";

/** The songs a band plays: up to two of those given to its setting and place, others on other days. */
export function songsFor(
  songs: readonly UserSong[],
  { style, place, seed }: { style: string; place: GameSongPlace; seed: number },
): UserSong[] {
  const fit = songs.filter(({ song }) => {
    if (!song) return true;
    const of = (list: readonly string[], one: string) => !list.length || list.includes(one);
    return !song.off && of(song.styles, style) && of(song.places, place);
  });
  if (fit.length < 3) return fit;
  const first = Math.abs(Math.trunc(seed)) % fit.length;
  const second = (first + 1 + (Math.abs(Math.trunc(seed / 7)) % (fit.length - 1))) % fit.length;
  return [fit[first]!, fit[second]!];
}

/** Plays a song on instruments of a setting. `context` is opened by the click, while the browser still allows sound, and is closed
 *  here. Gives who plays, and a way to stop. */
export async function previewSong(
  context: AudioContext,
  song: unknown,
  style: string,
  onEnd: () => void,
): Promise<{ act: string[]; stop: () => void }> {
  const [{ createBands }, { ACTS }] = await Promise.all([import("./band-sound.js"), import("./folk3d/music.js")]);
  const acts = Object.values(ACTS[style] ?? ACTS.medieval!).flat();
  const act = acts[Math.floor(Math.random() * acts.length)]!;
  const bands = createBands(context, context.destination);
  const until = performance.now() + ((song as { length: number }).length + 1) * 1000;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    clearTimeout(timer);
    bands.stop();
    if (context.state !== "closed") void context.close();
  };
  const step = () => {
    if (performance.now() > until) {
      stop();
      return onEnd();
    }
    bands.set([{ id: "preview", style, act, seed: 1, level: 0.95, pan: 0, fresh: true, songs: [song] }]);
    timer = setTimeout(step, 150);
  };
  step();
  return { act, stop };
}
