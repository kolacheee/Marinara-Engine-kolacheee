// Keeps a 3D scene from holding up the game on a slow machine. The time between frames is watched; where frames come
// slowly, the scene is asked to draw less, one step at a time, and where even that is slow, frames are left out so that
// clicks and the fight itself are never kept waiting for the picture.

const WARM_UP = 4;
const WINDOW = 6;
/** Slower than this between frames (about 18 a second), and the scene draws less. */
const SLOW_MS = 55;
/** Slower than this with nothing left to take away, and only every other stretch of time is spent drawing. */
const HEAVY_MS = 110;
/** A longer gap is a hidden tab or a computer that slept, not a slow frame. */
const AWAY_MS = 15_000;

export interface FramePace {
  /** Whether to draw the frame that comes at this time. */
  due: (now: number) => boolean;
  /** Something new was built: its first frames are slow on any machine. */
  settle: () => void;
}

/** `ease(step)` takes something away from the scene, from step 1 up, and says whether there was anything to take. */
export function framePace(ease: (step: number) => boolean): FramePace {
  let last = -1;
  let drawn = -1;
  /** Whether the frame before was drawn: only then does the time since say how long drawing takes. */
  let measured = false;
  let warm = WARM_UP;
  let gaps: number[] = [];
  let step = 0;
  let least = false;
  let rest = 0;
  const took = (gap: number) => {
    if (gap <= 0 || gap > AWAY_MS) return;
    if (warm > 0) {
      warm--;
      return;
    }
    gaps.push(gap);
    if (gaps.length < WINDOW) return;
    const middle = gaps.sort((a, b) => a - b)[WINDOW >> 1]!;
    gaps = [];
    if (least) rest = middle > HEAVY_MS ? Math.min(1500, middle * 2) : 0;
    else if (middle > SLOW_MS) {
      least = !ease(++step);
      warm = WARM_UP;
    }
  };
  return {
    due(now) {
      if (measured) took(now - last);
      last = now;
      measured = rest <= 0 || now - drawn >= rest;
      if (measured) drawn = now;
      return measured;
    },
    settle() {
      warm = WARM_UP;
      gaps = [];
    },
  };
}
