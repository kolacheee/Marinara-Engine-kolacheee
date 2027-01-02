// The sound of the musicians near the party in a 3D town: who is in earshot comes from the town view a few times a second
// (Hd2dMusic), and band-sound.js plays it through the game's own sound output, at the ambient volume. The game's background music
// steps back while a band is close. What they play changes from day to day, and takes in the player's own songs (user-songs.ts).
import { audioManager } from "../game-audio";
import type { Hd2dMusic } from "./town-scene";
import { songNotes, songsFor, type UserSong } from "./user-songs";

/** Without a word from the town view for this long (it is paused, hidden or gone), the musicians fall silent. */
const SILENT_AFTER = 1200;

/** A band waits this long for a song of the player's own to be read; then it starts with others and takes the song up once it is. */
const WAIT_FOR_SONG = 4000;

/** What the bands play today: `day` the game's day, `songs` the player's own. */
export function createTownMusic(today: () => { day: number; songs: readonly UserSong[] }) {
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
    const { day, songs } = today();
    return list.flatMap((one) => {
      if (!one.place) return [one];
      const seed = one.seed + day * 977;
      const own = songsFor(songs, { style: one.style, place: one.place, seed }).map(noted);
      const read = own.filter((each) => each.song).map((each) => each.song);
      const waiting = own.some((each) => !each.song && !each.failed && performance.now() - each.since < WAIT_FOR_SONG);
      if (waiting && !read.length) return [];
      return [{ ...one, seed, songs: read, id: `${one.id}:${day}:${read.length ? "own" : ""}` }];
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
export function flourish(style: string, instrument: string, seconds: number): void {
  const live = audioManager.liveOutput();
  if (!live) return;
  void import("./band-sound.js")
    .then(({ createBands }) => {
      const bands = createBands(live.context, live.output);
      const until = performance.now() + seconds * 1000;
      const seed = Math.floor(Math.random() * 1e6);
      const step = () => {
        const left = until - performance.now();
        if (left < -900) return bands.stop();
        bands.set(left > 0 ? [{ id: "song", style, act: [instrument], seed, level: 0.95, pan: 0, fresh: true }] : []);
        setTimeout(step, 150);
      };
      step();
    })
    .catch(() => undefined); // the song is seen and not heard
}
