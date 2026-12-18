// ──────────────────────────────────────────────
// Game: the 3D ground under a ruleset combat board (fork, 3D pivot phase 7), drawn by lib/board3d behind the
// board's own squares. The board tips its squares back with a CSS perspective set here on its room, and this
// backdrop's camera is matched to it, so each square's button lies over its own patch of 3D ground. The board
// keeps its clicks, highlights and tokens; this only draws, and says when it could not (onFailed).
// ──────────────────────────────────────────────
import { createContext, useContext, useEffect, useMemo, useRef, type RefObject } from "react";
import type { Board3dApi, Board3dCell } from "../../lib/board3d/scene";

type Board3dWeather = Parameters<Board3dApi["update"]>[0]["weather"];

/** Mirrors lib/board3d (kept here so the board's own bundle does not pull in three.js). */
export const BOARD3D_LIFT = 0.4;
export const BOARD3D_TILT = 36;
/** Where a fight is fought, for the board's look (given by the game screen): the dungeon the party is in (its
 *  set: the board is that dungeon's own walls, floor and props), else whether the party is in a town. */
export interface BoardPlace {
  dungeonSet: string | null;
  town: boolean;
  /** The setting's art family and kit id: a town board is built in that setting's street kit (else medieval). */
  family?: string | null;
  kitId?: string | null;
}
export const BoardPlaceContext = createContext<BoardPlace>({ dungeonSet: null, town: false });

/** The perspective's distance, in board widths. */
const DEPTH = 1.6;

export function Board3dBackdrop({
  room,
  board,
  width,
  height,
  environment,
  cells,
  weather,
  onFailed,
}: {
  room: RefObject<HTMLDivElement | null>;
  board: RefObject<HTMLDivElement | null>;
  width: number;
  height: number;
  environment?: string;
  cells: ReadonlyArray<Board3dCell>;
  /** The fight's weather, drawn on an outdoor board (rain, snow, haze). */
  weather?: Board3dWeather | null;
  onFailed?: () => void;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const place = useContext(BoardPlaceContext);
  const api = useRef<Board3dApi | null>(null);
  // Only the ground counts: the cells change on every step (reach, aim), the ground only when the fight reshapes it.
  const ground = useMemo(
    () => cells.map((c) => `${c.terrain}${c.height}${c.solid ? "s" : ""}${c.outside ? "o" : ""}`).join(","),
    [cells],
  );
  const live = useRef({ width, height, environment, cells, weather, onFailed, place });
  live.current = { width, height, environment, cells, weather, onFailed, place };
  const remeasure = useRef<() => void>(() => {});

  // The room's perspective and the square's size (for the lifts) follow the board's size; the camera with them.
  useEffect(() => {
    const box = room.current;
    const plane = board.current;
    if (!box || !plane) return;
    // The backdrop lies over the room's box, outside it: a board that scrolls slides under a camera that stays,
    // as a scrolled element's CSS perspective does (its origin is the room's box, not its scrolled content).
    const measure = () => {
      const size = plane.offsetWidth / live.current.width;
      const perspective = Math.min(plane.offsetWidth, box.offsetWidth * 1.4) * DEPTH;
      box.style.perspective = `${perspective}px`;
      plane.style.setProperty("--cell", `${size}px`);
      const el = host.current;
      if (el) {
        el.style.left = `${box.offsetLeft}px`;
        el.style.top = `${box.offsetTop}px`;
        el.style.width = `${box.offsetWidth}px`;
        el.style.height = `${box.offsetHeight}px`;
      }
      api.current?.layout({
        roomW: box.offsetWidth,
        roomH: box.offsetHeight,
        perspective,
        cx: plane.offsetLeft - box.scrollLeft + plane.offsetWidth / 2,
        cy: plane.offsetTop - box.scrollTop + plane.offsetHeight / 2,
        size,
        tilt: BOARD3D_TILT,
      });
    };
    measure();
    const sized = new ResizeObserver(measure);
    sized.observe(box);
    sized.observe(plane);
    box.addEventListener("scroll", measure, { passive: true });
    remeasure.current = measure;
    return () => {
      sized.disconnect();
      box.removeEventListener("scroll", measure);
      box.style.perspective = "";
      plane.style.removeProperty("--cell");
    };
  }, [room, board]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    void (async () => {
      try {
        const { mountBoard3d } = await import("../../lib/board3d/scene.js");
        if (cancelled) return;
        const weak =
          (navigator.hardwareConcurrency || 4) <= 2 ||
          ((navigator as { deviceMemory?: number }).deviceMemory ?? 4) <= 2;
        const made = await mountBoard3d(el, { low: weak });
        if (cancelled) {
          made.dispose();
          return;
        }
        api.current = made;
        const now = live.current;
        made.update({
          width: now.width,
          height: now.height,
          environment: now.environment,
          cells: now.cells,
          place: now.place,
          weather: now.weather,
        });
        remeasure.current();
        // a handle on the scene for tests and previews (a weather or setting change without a fight to stage it)
        (el as HTMLDivElement & { board3d?: Board3dApi }).board3d = made;
        el.dataset.board3d = "ready";
      } catch (error) {
        console.error("[board3d]", error);
        if (!cancelled) live.current.onFailed?.();
      }
    })();
    return () => {
      cancelled = true;
      api.current?.dispose();
      api.current = null;
    };
  }, []);

  useEffect(() => {
    const now = live.current;
    api.current?.update({
      width: now.width,
      height: now.height,
      environment: now.environment,
      cells: now.cells,
      place: now.place,
      weather: now.weather,
    });
  }, [
    ground,
    width,
    height,
    environment,
    place.dungeonSet,
    place.town,
    place.family,
    place.kitId,
    weather?.type,
    weather?.wind,
    weather?.visibility,
    weather?.exposure,
  ]);

  // Rendered beside the room (its sibling), sized onto the room's box by `measure`.
  return <div ref={host} data-board3d="building" aria-hidden="true" className="pointer-events-none absolute" />;
}
