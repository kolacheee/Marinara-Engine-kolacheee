// The sound of the musicians near the party in a 3D town: who is in earshot comes from the town view a few times a second
// (Hd2dMusic), and band-sound.js plays it through the game's own sound output, at the ambient volume. The game's background music
// steps back while a band is close.
import { audioManager } from "../game-audio";
import type { Hd2dMusic } from "./town-scene";

/** Without a word from the town view for this long (it is paused, hidden or gone), the musicians fall silent. */
const SILENT_AFTER = 1200;

export function createTownMusic() {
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
    bands.set(list);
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
