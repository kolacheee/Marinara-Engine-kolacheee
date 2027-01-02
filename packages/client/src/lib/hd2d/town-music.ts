// The sound of the musicians near the party in a 3D town: who is in earshot comes from the town view a few times a second
// (Hd2dMusic), and band-sound.js plays it through the game's own sound output, at the ambient volume. The game's background music
// steps back while a band is close. What they play changes from day to day, and takes in the player's own songs (user-songs.ts).
import type { GameSongPlace } from "@marinara-engine/shared";
import { audioManager } from "../game-audio";
import type { Hd2dMusic } from "./town-scene";
import { songsOfMember } from "./party-songs";
import { songNotes, songsFor, type UserSong } from "./user-songs";

/** Without a word from the town view for this long (it is paused, hidden or gone), the musicians fall silent. */
const SILENT_AFTER = 1200;

/** A band waits this long for a song of the player's own to be read; then it starts with others and takes the song up once it is. */
const WAIT_FOR_SONG = 4000;

/** What somebody tipped a band to play: one of the player's songs, or a made-up tune by its number. */
export type SongRequest = { song: UserSong } | { tune: number };

/** What the bands play today: `day` the game's day, `songs` the player's own, `requests` what each band was tipped to play, and
 *  `performing` what the party performs (undefined for what its first player always plays). */
export function createTownMusic(
  today: () => {
    day: number;
    songs: readonly UserSong[];
    requests?: ReadonlyMap<string, SongRequest>;
    performing?: SongRequest;
  },
) {
  const notes = new Map<string, { since: number; song?: unknown; failed?: true }>();
  const noted = (song: UserSong) => {
    let had = notes.get(song.path);
    if (!had) {
      const fresh: { since: number; song?: unknown; failed?: true } = { since: performance.now() };
      notes.set(song.path, (had = fresh));
      songNotes(song).then(
        (read) => (fresh.song = read),
        () => (fresh.failed = true),
      );
    }
    return had;
  };
  const withTunes = (list: Hd2dMusic[]): Hd2dMusic[] => {
    const { day, songs, requests, performing } = today();
    return list.flatMap((one) => {
      if (!one.place) return [one];
      const party = one.place === "party" ? songsOfMember(one.party, one.style, one.seed + day) : null;
      const asked = one.id.startsWith("perform") ? performing : party ? undefined : requests?.get(one.id);
      if (asked && "tune" in asked) return [{ ...one, seed: asked.tune, fresh: true, id: `${one.id}:tune:${asked.tune}` }];
      if (asked) {
        const had = noted(asked.song);
        // the band puts the song together for a moment, and plays on with its own tunes if it can't be read
        if (!had.song && !had.failed) return [];
        if (had.song)
          return [
            { ...one, songs: [had.song], only: !!party, fresh: true, id: `${one.id}:asked:${asked.song.path}` },
          ];
      }
      const seed = one.seed + day * 977;
      const own = (party ? party.songs : songsFor(songs, { style: one.style, place: one.place as GameSongPlace, seed })).map(
        noted,
      );
      const read = own.filter((each) => each.song).map((each) => each.song);
      const waiting = own.some((each) => !each.song && !each.failed && performance.now() - each.since < WAIT_FOR_SONG);
      if (waiting && !read.length) return [];
      return [
        { ...one, seed, songs: read, only: !!party?.chosen, id: `${one.id}:${day}:${read.length ? "own" : ""}` },
      ];
    });
  };

  let bands: { set: (list: Hd2dMusic[]) => void; stop: () => void } | null = null;
  let loading = false;
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const near = (list: Hd2dMusic[]) => {
    if (stopped) return;
    clearTimeout(timer);
    audioManager.setMusicUnder(Math.max(0, ...list.map((one) => one.level)));
    if (!bands && !list.length) return;
    const live = audioManager.liveOutput();
    if (!live) return;
    if (!bands) {
      if (loading) return;
      loading = true;
      void import("./band-sound.js")
        .then(({ createBands }) => {
          if (!stopped) bands = createBands(live.context, live.output);
        })
        .catch(() => {
          // No music then: the town goes on without it, and the next call tries again.
          loading = false;
        });
      return;
    }
    bands.set(withTunes(list));
    if (list.length) {
      timer = setTimeout(() => {
        bands?.stop();
        audioManager.setMusicUnder(0);
      }, SILENT_AFTER);
    }
  };
  return {
    near,
    stop() {
      stopped = true;
      clearTimeout(timer);
      bands?.stop();
      bands = null;
      audioManager.setMusicUnder(0);
    },
  };
}

/** A few bars by one player, for a song in a fight. */
export function flourish(style: string, instrument: string, seconds: number, who?: string): void {
  const live = audioManager.liveOutput();
  if (!live) return;
  // their own song, where it has been read by now; otherwise it is read for the next time
  let song: unknown;
  const mine = songsOfMember(who, style, Math.floor(Math.random() * 1e6)).songs[0];
  if (mine) void songNotes(mine).then((notes) => (song = notes), () => undefined);
  void import("./band-sound.js")
    .then(({ createBands }) => {
      const bands = createBands(live.context, live.output);
      const until = performance.now() + seconds * 1000;
      const seed = Math.floor(Math.random() * 1e6);
      const step = () => {
        const left = until - performance.now();
        if (left < -900) return bands.stop();
        bands.set(left > 0 ? [{ id: "song", style, act: [instrument], seed, level: 0.95, pan: 0, fresh: true, ...(song ? { songs: [song], only: true } : {}) }] : []);
        setTimeout(step, 150);
      };
      step();
    })
    .catch(() => undefined); // the song is seen and not heard
}
