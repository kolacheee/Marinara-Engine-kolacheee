// ──────────────────────────────────────────────
// Game: the 3D ground under a ruleset combat board (fork, 3D pivot phase 7), drawn by lib/board3d behind the
// board's own squares. The board tips its squares back with a CSS perspective set here on its room, and this
// backdrop's camera is matched to it, so each square's button lies over its own patch of 3D ground. The board
// keeps its clicks, highlights and tokens; this only draws, and says when it could not (onFailed).
// ──────────────────────────────────────────────
import { useEffect, useMemo, useRef, type RefObject } from "react";
import type { Board3dApi, Board3dCell } from "../../lib/board3d/scene";

/** Mirrors lib/board3d (kept here so the board's own bundle does not pull in three.js). */
export const BOARD3D_LIFT = 0.32;
export const BOARD3D_TILT = 50;
/** The perspective's distance, in board widths. */
const DEPTH = 1.6;

export function Board3dBackdrop({
  room,
  board,
  width,
  height,
  environment,
  cells,
  onFailed,
}: {
  room: RefObject<HTMLDivElement | null>;
  board: RefObject<HTMLDivElement | null>;
  width: number;
  height: number;
  environment?: string;
  cells: ReadonlyArray<Board3dCell>;
  onFailed?: () => void;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const api = useRef<Board3dApi | null>(null);
  // Only the ground counts: the cells change on every step (reach, aim), the ground only when the fight reshapes it.
  const ground = useMemo(
    () => cells.map((c) => `${c.terrain}${c.height}${c.solid ? "s" : ""}${c.outside ? "o" : ""}`).join(","),
    [cells],
  );
  const live = useRef({ width, height, environment, cells, onFailed });
  live.current = { width, height, environment, cells, onFailed };
  const remeasure = useRef<() => void>(() => {});

  // The room's perspective and the square's size (for the lifts) follow the board's size; the camera with them.
  useEffect(() => {
    const box = room.current;
    const plane = board.current;
    if (!box || !plane) return;
    const measure = () => {
      const size = plane.offsetWidth / live.current.width;
      const perspective = plane.offsetWidth * DEPTH;
      box.style.perspective = `${perspective}px`;
      plane.style.setProperty("--cell", `${size}px`);
      api.current?.layout({
        roomW: box.clientWidth,
        roomH: box.clientHeight,
        perspective,
        cx: plane.offsetLeft + plane.offsetWidth / 2,
        cy: plane.offsetTop + plane.offsetHeight / 2,
        size,
        tilt: BOARD3D_TILT,
      });
    };
    measure();
    const sized = new ResizeObserver(measure);
    sized.observe(box);
    sized.observe(plane);
    remeasure.current = measure;
    return () => {
      sized.disconnect();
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
        made.update({ width: now.width, height: now.height, environment: now.environment, cells: now.cells });
        remeasure.current();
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
    api.current?.update({ width: now.width, height: now.height, environment: now.environment, cells: now.cells });
  }, [ground, width, height, environment]);

  return <div ref={host} data-board3d="building" aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
