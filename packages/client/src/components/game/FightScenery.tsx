import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { outInSpace } from "../../lib/out-in-space";
import type { SceneryOptions } from "../../lib/board3d/scenery";
import { FightWeather } from "./FightWeather";
import { BoardPlaceContext } from "./Board3dBackdrop";
import type { FightDeck } from "../../lib/fight-scenery-words";
import { weakDevice } from "../../lib/weak-device";

/** The stage has to grow or shrink by this many px before its scenery is drawn anew; until then the picture stretches. */
const NOTICED = 40;
/** The same for where the fighters furthest back stand, in px. */
const STEPPED = 12;
/** Where no weather comes in. */
const INDOORS = ["castle", "mansion", "dungeon", "cave", "spaceship"];
/** How long the first picture waits to hear where they stand, in ms. */
const PATIENCE = 2500;

/**
 * What lies behind a fight without a board: a picture of the place it is fought in, drawn once from the boards' own 3D
 * ground, trees, walls and furniture. Fills the box it is in, under everything else, and fades in when it is ready.
 */
export function FightScenery({
  environment,
  weather,
  seed,
  feet,
  deck,
  picture: made = null,
}: {
  environment?: string;
  weather?: SceneryOptions["weather"];
  /** The same seed gives the same trees in the same spots. */
  seed: string;
  /** Where the fighters furthest back stand, down from the window's top in px (null: not known yet). The ground
   *  reaches behind them, so nobody stands on the wall. */
  feet?: number | null;
  /** The fight is on a bridge or a dock: its planks run under the fighters, with the water behind them. */
  deck?: FightDeck;
  /** A picture of the place made for this fight, shown in the scenery's stead (FightPictureContext). */
  picture?: string | null;
}) {
  const place = useContext(BoardPlaceContext);
  const host = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const box = host.current;
    if (!box) return;
    let wait: ReturnType<typeof setTimeout> | undefined;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry!.contentRect;
      if (width < 50 || height < 50) return;
      clearTimeout(wait);
      wait = setTimeout(
        () =>
          setSize((had) =>
            had && Math.abs(had.width - width) < NOTICED && Math.abs(had.height - height) < NOTICED
              ? had
              : { width: Math.round(width), height: Math.round(height) },
          ),
        size ? 400 : 0,
      );
    });
    observer.observe(box);
    return () => {
      clearTimeout(wait);
      observer.disconnect();
    };
  }, [size]);

  // The feet settle over a few frames as the cards find their size: one picture for where they end up.
  const [stood, setStood] = useState<number | null | undefined>(undefined);
  useEffect(() => {
    const wait = setTimeout(
      () => {
        const box = host.current;
        const y = feet == null || !box ? null : Math.round(feet - box.getBoundingClientRect().top);
        setStood((had) => (y === null || (had != null && Math.abs(had - y) < STEPPED) ? (had ?? null) : y));
      },
      feet == null ? PATIENCE : 500,
    );
    return () => clearTimeout(wait);
  }, [feet, size]);

  // The weather's look, not its object: a new round hands over an equal one.
  const sky = JSON.stringify(weather ?? null);
  const scene = useMemo(
    () => ({
      environment: environment || (place.town ? "city" : place.dungeonSet ? "dungeon" : "plains"),
      place,
      weather: JSON.parse(sky) as SceneryOptions["weather"],
      seed,
      deck,
    }),
    [environment, place, sky, seed, deck],
  );

  useEffect(() => {
    const canvas = picture.current;
    if (!size || !canvas || stood === undefined) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import("../../lib/board3d/scenery.js").then(
      ({ paintScenery }) => {
        if (cancelled) return;
        stop = paintScenery(canvas, {
          ...scene,
          ...size,
          feet: stood,
          low: weakDevice(),
          onDrawn: () => setDrawn(true),
        });
      },
      (error) => console.error("[scenery]", error),
    );
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [size, scene, stood]);

  const indoors =
    !outInSpace(scene.environment, scene.weather) && (!!place.dungeonSet || INDOORS.includes(scene.environment));
  const falling = !indoors && (drawn || made) ? scene.weather : null;

  return (
    <div
      ref={host}
      data-fight-scenery={drawn ? "ready" : "building"}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas
        ref={picture}
        // a little darker than a board, so the fighters stand out from it
        className={`h-full w-full brightness-[0.82] transition-opacity duration-700 motion-reduce:transition-none ${drawn ? "opacity-100" : "opacity-0"}`}
      />
      {made && (
        <img
          src={made}
          alt=""
          data-fight-picture
          className="absolute inset-0 h-full w-full animate-in object-cover brightness-[0.88] fade-in duration-700 motion-reduce:animate-none"
        />
      )}
      {falling && <FightWeather weather={falling} />}
    </div>
  );
}
