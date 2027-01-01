// Work in the Overworld plays out in real time (the owner, 2027-01-01, as in Kenshi): a hunt, a craft or a piece of
// research runs on a clock the player can watch or stop, and only reaches the server when it is done.
// The menus stay open to use meanwhile; the party does not walk until the work is done or stopped.
import { create } from "zustand";
import { gameWorkRealMs, type GameLifeSkill } from "@marinara-engine/shared";

export interface OverworldWorkJob {
  label: string;
  who?: string;
  /** The life skill at work, for the worker's animation on the map. */
  skill?: GameLifeSkill;
  /** Real milliseconds the work takes. */
  ms: number;
  /** Real milliseconds worked so far. */
  done: number;
}

interface OverworldWorkState {
  job: OverworldWorkJob | null;
  /** Resolves true once the work is done, false if it was stopped or another job was refused. */
  run: (job: { label: string; who?: string; skill?: GameLifeSkill; minutes: number }) => Promise<boolean>;
  stop: () => void;
}

let finish: ((done: boolean) => void) | null = null;
let timer: ReturnType<typeof setInterval> | null = null;

const end = (done: boolean) => {
  if (timer) clearInterval(timer);
  timer = null;
  const resolve = finish;
  finish = null;
  useOverworldWorkStore.setState({ job: null });
  resolve?.(done);
};

export const useOverworldWorkStore = create<OverworldWorkState>((set, get) => ({
  job: null,
  run: ({ label, who, skill, minutes }) => {
    if (get().job) return Promise.resolve(false);
    set({ job: { label, who, skill, ms: gameWorkRealMs(minutes), done: 0 } });
    return new Promise<boolean>((resolve) => {
      finish = resolve;
      let last = performance.now();
      timer = setInterval(() => {
        const now = performance.now();
        const job = get().job;
        if (!job) return end(false);
        const done = Math.min(job.ms, job.done + (now - last));
        last = now;
        if (done >= job.ms) return end(true);
        set({ job: { ...job, done } });
      }, 100);
    });
  },
  stop: () => end(false),
}));
