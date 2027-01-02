// ──────────────────────────────────────────────
// Game: the 3D ground under a ruleset combat board (fork, 3D pivot phase 7), drawn by lib/board3d behind the
// board's own squares. The board tips its squares back with a CSS perspective set here on its room, and this
// backdrop's camera is matched to it, so each square's button lies over its own patch of 3D ground. The board
// keeps its clicks, highlights and tokens; this only draws, and says when it could not (onFailed).
// ──────────────────────────────────────────────
import { createContext, useContext, useEffect, useMemo, useRef, useSyncExternalStore, type RefObject } from "react";
import type { Board3dApi, Board3dCell, Board3dFighter } from "../../lib/board3d/scene";
import { wantsFullDetail, weakDevice } from "../../lib/weak-device";

type Board3dWeather = Parameters<Board3dApi["update"]>[0]["weather"];

/** Mirrors lib/board3d (kept here so the board's own bundle does not pull in three.js). */
export const BOARD3D_LIFT = 0.7;
export const BOARD3D_TILT = 36;
/** The view turned round the board in quarter turns (0-3, clockwise), shared by every 3D board on the page. The board's
 *  squares turn with a CSS rotateZ, its tokens turn back to face the camera, and the 3D ground is built from the
 *  board turned the same way, so whichever side is far is drawn as the back (its walls, its treeline). */
const TURN_KEY = "marinara.board3d.turn";
/** The turn is kept between visits (a player who likes the board from one side keeps it); null until one is picked. */
let turnPicked: number | null = (() => {
  try {
    const kept = globalThis.localStorage?.getItem(TURN_KEY);
    const v = Number(kept);
    return kept && Number.isInteger(v) && v >= 0 && v < 4 ? v : null;
  } catch {
    return null;
  }
})();
/** A screen held upright, as a phone is: a wide board laid across it has squares too small for a finger, and half the
 *  screen stands empty above it, so there it starts turned on its side, the party's end nearest, and grows to the screen's width. */
const uprightScreen = () => typeof window !== "undefined" && window.innerHeight > window.innerWidth * 1.3;
/** Up to this many squares across, a board is fitted whole into its room; a bigger one scrolls. */
const FITTED = 14;
const startTurn = (w: number, h: number) => (w > h && w <= FITTED && uprightScreen() ? 3 : 0);
/** The turn on screen, which the turn buttons go on from. */
let turnShown = 0;
const turnSubs = new Set<() => void>();
export function turnBoard3d(by: number): void {
  turnPicked = (((turnShown + by) % 4) + 4) % 4;
  try {
    globalThis.localStorage?.setItem(TURN_KEY, String(turnPicked));
  } catch {
    /* storage refused (private mode): the turn lasts for this page */
  }
  turnSubs.forEach((f) => f());
}
/** A step on screen (an arrow key: x right, y down) as a step on the board under the turned view. */
export function board3dStep(turn: number, [sx, sy]: [number, number]): [number, number] {
  let gx = sx,
    gy = sy;
  for (let k = 0; k < turn; k++) [gx, gy] = [gy, -gx];
  return [gx, gy];
}
/** A standing token's width, in squares: at the flat board's size it stood over the health bar of whoever was a row
 *  behind (rows are closer together on a board tipped back). */
export const BOARD3D_TOKEN = 0.76;
/** How high a standing token is drawn, in height levels: its own ground, or that of the tokens standing right in front
 *  of it when theirs is higher, or they would cover it whole. `standing` gives a square's height when somebody
 *  stands there, else null. */
export function board3dSeen(
  turn: number,
  x: number,
  y: number,
  own: number,
  standing: (x: number, y: number) => number | null,
): number {
  const [dx, dy] = board3dStep(turn, [0, 1]);
  let best = own;
  for (let k = 1; ; k++) {
    const front = standing(x + dx * k, y + dy * k);
    if (front === null) return best;
    best = Math.max(best, front);
  }
}
/** The square right in front of one, toward the viewer. */
export function board3dFront(turn: number, x: number, y: number): [number, number] {
  const [dx, dy] = board3dStep(turn, [0, 1]);
  return [x + dx, y + dy];
}
/** Whether somebody stands close behind a square, where a tall creature's art would cover them (it stands over about two
 *  rows of a board tipped back): its art is then drawn see-through. */
export const board3dHides = (turn: number, x: number, y: number, standing: (x: number, y: number) => boolean) => {
  const [dx, dy] = board3dStep(turn, [0, 1]);
  return standing(x - dx, y - dy) || standing(x - 2 * dx, y - 2 * dy);
};
/** Where in its square (or squares) a standing token's feet are, from the middle: toward the viewer. */
export const board3dFeet = (turn: number, span = 1) => board3dStep(turn, [0, 0.22 * span]);
const onTurn = (f: () => void) => {
  turnSubs.add(f);
  window.addEventListener("resize", f);
  return () => {
    turnSubs.delete(f);
    window.removeEventListener("resize", f);
  };
};
/** The view's turn, for a board of `w` by `h` squares. Its callers draw again when the screen is turned, too. */
export function useBoard3dTurn(w: number, h: number): number {
  useSyncExternalStore(onTurn, uprightScreen, () => false);
  const turn = useSyncExternalStore(
    onTurn,
    () => turnPicked ?? startTurn(w, h),
    () => 0,
  );
  useEffect(() => {
    turnShown = turn;
  }, [turn]);
  return turn;
}
/** How much a board turned on its side is shrunk to fit the room it was laid out for (a wide board turned stands
 *  tall: its far wall would run under the bar above), never below .72 so its squares stay big enough to use. On an
 *  upright screen there is room above, and it grows to the screen's width instead
 *  (less a little: the near end is drawn wider). */
export const board3dFit = (turn: number, w: number, h: number) =>
  !(turn % 2) || w <= h ? 1 : w <= FITTED && uprightScreen() ? Math.min(1.28, (w / h) * 0.86) : Math.max(0.72, h / w);
/** The board plane's transform: tipped back, turned, and fitted (in height too, or what stands on it is stretched tall). */
export const board3dPlane = (turn: number, w = 1, h = 1) => {
  const k = board3dFit(turn, w, h);
  return `rotateX(${BOARD3D_TILT}deg) rotateZ(${turn * 90}deg)${k === 1 ? "" : ` scale3d(${k.toFixed(4)}, ${k.toFixed(4)}, ${k.toFixed(4)})`}`;
};
/** A standing token's turn back to the camera (after its lift). */
export const board3dStand = (turn: number) => `rotateZ(${-turn * 90}deg) rotateX(-${BOARD3D_TILT}deg)`;

/** Where a fight is fought, for the board's look (given by the game screen): the dungeon the party is in (its
 *  set: the board is that dungeon's own walls, floor and props), else whether the party is in a town. */
export interface BoardPlace {
  dungeonSet: string | null;
  /** An underground place's own look (shared world/underground-looks.ts). */
  dungeonStyle?: string | null;
  town: boolean;
  /** The setting's art family and kit id: a town board is built in that setting's street kit (else medieval). */
  family?: string | null;
  kitId?: string | null;
  /** On the open deck of a ship on the water: planks inside a rail, and the sea round them. */
  afloat?: boolean;
  /** The light of the game's hour, for a fight out of doors. */
  light?: "dawn" | "day" | "dusk" | "night" | null;
  /** The map is drawn in winter: open ground lies under snow. */
  winter?: boolean;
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
  boardPack,
  cells,
  weather,
  fighters,
  stage,
  onFigures,
  onFailed,
  hexes = false,
}: {
  room: RefObject<HTMLDivElement | null>;
  board: RefObject<HTMLDivElement | null>;
  width: number;
  height: number;
  environment?: string;
  boardPack?: Parameters<Board3dApi["update"]>[0]["boardPack"];
  cells: ReadonlyArray<Board3dCell>;
  /** The fight's weather, drawn on an outdoor board (rain, snow, haze). */
  weather?: Board3dWeather | null;
  /** Who stands on it, to be drawn as 3D figures. */
  fighters?: ReadonlyArray<Board3dFighter>;
  /** Handed the scene while it is up, so that the board can have its fighters act things out. */
  stage?: RefObject<Board3dApi | null>;
  /** Which fighters stand there as 3D figures now: the board hides their pictures. */
  /** who stands there as a figure, and how tall, in grown people */
  onFigures?: (ids: ReadonlyMap<string, number>) => void;
  onFailed?: () => void;
  /** A hex board (1.893): laid out as the flat board draws it, half a hex wider, and never turned. */
  hexes?: boolean;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const place = useContext(BoardPlaceContext);
  const turnPicked = useBoard3dTurn(width, height);
  const turn = hexes ? 0 : turnPicked;
  const api = useRef<Board3dApi | null>(null);
  // Only the ground counts: the cells change on every step (reach, aim), the ground only when the fight reshapes it.
  const ground = useMemo(
    () =>
      cells
        .map(
          (c) =>
            `${c.terrain}${c.height}${c.solid ? "s" : ""}${c.outside ? "o" : ""}${c.road ? "r" : ""}${c.mark ?? ""}`,
        )
        .join(","),
    [cells],
  );
  const live = useRef({
    width,
    height,
    environment,
    boardPack,
    cells,
    weather,
    fighters,
    onFigures,
    onFailed,
    place,
    turn,
    hexes,
  });
  live.current = {
    width,
    height,
    environment,
    boardPack,
    cells,
    weather,
    fighters,
    onFigures,
    onFailed,
    place,
    turn,
    hexes,
  };
  const remeasure = useRef<() => void>(() => {});
  /** Puts the fighters where they stand now, and says who has a figure (once their code is there). */
  const stand = useRef(() => {
    const scene = api.current;
    const list = live.current.fighters;
    if (!scene || !list) return;
    const tell = () => {
      if (api.current !== scene) return;
      const now = live.current.fighters ?? [];
      live.current.onFigures?.(
        new Map(now.filter((one) => scene.figure(one.id)).map((one) => [one.id, scene.tall(one.id)])),
      );
    };
    const loading = scene.fighters(list);
    if (loading) loading.then(tell, (error) => console.error("[board3d] figures", error));
    else tell();
  });

  // The board's perspective and the square's size (for the lifts) follow the board's size; the camera with them.
  useEffect(() => {
    const box = room.current;
    const plane = board.current;
    if (!box || !plane) return;
    // The backdrop lies over the room's box, outside it: a board that scrolls slides under a camera that stays,
    // as a scrolled element's CSS perspective does (its origin is the room's box, not its scrolled content).
    const measure = () => {
      const size = plane.offsetWidth / (live.current.width + (live.current.hexes ? 0.5 : 0));
      const fit = board3dFit(live.current.turn, live.current.width, live.current.height);
      const perspective = Math.min(plane.offsetWidth, box.offsetWidth * 1.4) * DEPTH;
      // On the board's own box, not the room: the squares and the fighters are each tipped back on a plane of their
      // own in it. In one shared 3D space the browser sorts them against each other and loses parts of a tall figure.
      plane.style.perspective = `${perspective}px`;
      plane.style.perspectiveOrigin = `${box.offsetWidth / 2 - plane.offsetLeft + box.scrollLeft}px ${box.offsetHeight / 2 - plane.offsetTop + box.scrollTop}px`;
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
        size: size * fit,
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
      plane.style.perspective = plane.style.perspectiveOrigin = "";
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
        const made = await mountBoard3d(el, { low: weakDevice(), full: wantsFullDetail() });
        if (cancelled) {
          made.dispose();
          return;
        }
        api.current = made;
        if (stage) stage.current = made;
        const now = live.current;
        made.update({
          width: now.width,
          height: now.height,
          environment: now.environment,
          boardPack: now.boardPack,
          cells: now.cells,
          place: now.place,
          weather: now.weather,
          turn: now.turn,
          hexes: now.hexes,
        });
        remeasure.current();
        stand.current();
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
      if (stage) stage.current = null;
    };
  }, [stage]);

  useEffect(() => {
    const now = live.current;
    api.current?.update({
      width: now.width,
      height: now.height,
      environment: now.environment,
      boardPack: now.boardPack,
      cells: now.cells,
      place: now.place,
      weather: now.weather,
      turn: now.turn,
      hexes: now.hexes,
    });
    remeasure.current();
  }, [
    turn,
    hexes,
    ground,
    width,
    height,
    environment,
    boardPack,
    place.dungeonSet,
    place.dungeonStyle,
    place.town,
    place.family,
    place.kitId,
    place.winter,
    weather?.type,
    weather?.wind,
    weather?.visibility,
    weather?.exposure,
  ]);

  useEffect(() => stand.current(), [fighters]);

  // Rendered beside the room (its sibling), sized onto the room's box by `measure`.
  // The turn buttons ride in the backdrop's box (over the room's top right corner); the canvas itself is hidden from
  // assistive tech by the scene.
  return (
    <div ref={host} data-board3d="building" className="pointer-events-none absolute">
      {/* A hex board's view never turns, so it shows no turn buttons. */}
      {!hexes && (
        <div className="pointer-events-auto absolute right-2 top-2 z-30 flex gap-1">
          {[
            [-1, "\u21ba", "Turn the view left"],
            [1, "\u21bb", "Turn the view right"],
          ].map(([by, glyph, label]) => (
            <button
              key={by as number}
              type="button"
              data-board3d-turn={by as number}
              onClick={() => turnBoard3d(by as number)}
              title={label as string}
              aria-label={label as string}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black/55 text-sm text-white/85 backdrop-blur hover:bg-black/75"
            >
              {glyph}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
