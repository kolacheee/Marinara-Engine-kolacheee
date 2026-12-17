// ──────────────────────────────────────────────
// Dev chat (fork, development builds only): the frame, the game's state and recent errors, for a dev note.
// Loaded by App only when import.meta.env.DEV, so none of this is in a production build.
// ──────────────────────────────────────────────
import { domToPng } from "modern-screenshot";
import { api } from "../../lib/api-client";
import { useChatStore } from "../../stores/chat.store";
import { useEncounterStore } from "../../stores/encounter.store";
import { useGameStateStore } from "../../stores/game-state.store";
import type { Overworld3dApi } from "../../lib/overworld3d/scene";

/** A mark drawn on the shot, in the shot's pixels. */
export interface DevMark {
  kind: "box" | "arrow";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface DevShot {
  /** The page as it looked (PNG data URL), the dev chat not in it. */
  png: string;
  width: number;
  height: number;
  /** When the frame was taken. */
  at: string;
  /** How long the 3D frames and the page took to draw (ms). */
  took: { frames: number; page: number };
}

// ── Recent errors: console.error / console.warn and uncaught ones, kept from the page's start ──
interface LoggedError {
  at: string;
  level: "error" | "warn" | "uncaught" | "rejection";
  text: string;
}
const ERRORS: LoggedError[] = [];
const MAX_ERRORS = 40;
const textOf = (value: unknown): string => {
  if (value instanceof Error)
    return `${value.name}: ${value.message}${value.stack ? `\n${value.stack.split("\n").slice(1, 6).join("\n")}` : ""}`;
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
};
const logError = (level: LoggedError["level"], parts: unknown[]) => {
  ERRORS.push({ at: new Date().toISOString(), level, text: parts.map(textOf).join(" ").slice(0, 1200) });
  if (ERRORS.length > MAX_ERRORS) ERRORS.splice(0, ERRORS.length - MAX_ERRORS);
};
let watching = false;
/** Starts keeping recent errors and noting WebGL canvases (call once, as early as the page allows). */
export function watchPage() {
  if (watching) return;
  watching = true;
  watchContexts();
  for (const level of ["error", "warn"] as const) {
    const original = console[level].bind(console);
    console[level] = (...parts: unknown[]) => {
      logError(level, parts);
      original(...parts);
    };
  }
  window.addEventListener("error", (event) => logError("uncaught", [event.error ?? event.message]));
  window.addEventListener("unhandledrejection", (event) => logError("rejection", [event.reason]));
}

// ── The frame ──
type DevScene = Overworld3dApi;
const overworldScene = () => (window as { __ow3dScene?: DevScene }).__ow3dScene ?? null;
const nextFrame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve));

/**
 * The page as it looks now. WebGL canvases clear their picture once it is shown, so each one is read in the frame it
 * was drawn: the 3D Overworld draws one on demand (capture()); any other (dungeon, combat board) is read in a frame
 * callback queued after its own, before the browser shows and clears it. Then the page is drawn with those pictures
 * standing in for the canvases. Anything inside `skip` (the dev chat itself) is left out.
 */
export async function captureFrame(skip?: Element | null): Promise<DevShot> {
  const at = new Date().toISOString();
  const t0 = performance.now();
  const frames = new Map<HTMLCanvasElement, string>();
  const scene = overworldScene();
  const sceneCanvas = scene?.canvas?.isConnected ? scene.canvas : null;
  if (sceneCanvas && scene) {
    try {
      frames.set(sceneCanvas, scene.capture());
    } catch (error) {
      console.warn("[devchat] overworld capture", error);
    }
  }
  const webgl = [...document.querySelectorAll("canvas")].filter(
    (canvas) => !frames.has(canvas) && !skip?.contains(canvas) && canvas.width > 0 && isWebgl(canvas),
  );
  if (webgl.length) {
    await nextFrame();
    for (const canvas of webgl) {
      try {
        frames.set(canvas, canvas.toDataURL("image/png"));
      } catch {
        // a tainted or lost canvas: drawn blank
      }
    }
  }
  // the page drawn with each WebGL canvas showing its grabbed picture
  const restore: Array<() => void> = [];
  for (const [canvas, url] of frames) {
    const own = Object.getOwnPropertyDescriptor(canvas, "toDataURL");
    Object.defineProperty(canvas, "toDataURL", { configurable: true, value: () => url });
    restore.push(() => {
      if (own) Object.defineProperty(canvas, "toDataURL", own);
      else delete (canvas as { toDataURL?: unknown }).toDataURL;
    });
  }
  const width = window.innerWidth;
  const height = window.innerHeight;
  const t1 = performance.now();
  // the 3D map holds still while the page is drawn (its frames would take the time: about 4x slower in tests)
  const hold = sceneCanvas && scene && !scene.isPaused() ? scene : null;
  hold?.pause(true);
  restore.push(() => hold?.pause(false));
  try {
    const png = await domToPng(document.body, {
      width,
      height,
      scale: 1,
      backgroundColor: getComputedStyle(document.body).backgroundColor || "#000",
      filter: (node) => !(skip && node instanceof Element && skip.contains(node) && node !== document.body),
      timeout: 8000,
    });
    return { png, width, height, at, took: { frames: Math.round(t1 - t0), page: Math.round(performance.now() - t1) } };
  } finally {
    for (const undo of restore) undo();
  }
}

// Which canvases draw with WebGL: getContext is watched from the page's start (asking a canvas would make a context).
const WEBGL = new WeakSet<HTMLCanvasElement>();
const isWebgl = (canvas: HTMLCanvasElement) => WEBGL.has(canvas);
function watchContexts() {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
    const context = (original as (...args: unknown[]) => unknown).call(this, type, ...rest);
    if (context && (type === "webgl" || type === "webgl2" || type === "experimental-webgl")) WEBGL.add(this);
    return context;
  } as typeof original;
}

/** The shot with its marks drawn on (red boxes and arrows), as a PNG data URL. */
export async function drawMarks(shot: DevShot, marks: DevMark[]): Promise<string> {
  if (!marks.length) return shot.png;
  const image = new Image();
  image.src = shot.png;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(image, 0, 0);
  const k = image.naturalWidth / shot.width;
  ctx.strokeStyle = "#ff2d55";
  ctx.fillStyle = "#ff2d55";
  ctx.lineWidth = 4 * k;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  for (const mark of marks) {
    const [x1, y1, x2, y2] = [mark.x1 * k, mark.y1 * k, mark.x2 * k, mark.y2 * k];
    if (mark.kind === "box") {
      ctx.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    } else {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const head = 18 * k;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angle - 0.45), y2 - head * Math.sin(angle - 0.45));
      ctx.lineTo(x2 - head * Math.cos(angle + 0.45), y2 - head * Math.sin(angle + 0.45));
      ctx.closePath();
      ctx.fill();
    }
  }
  return canvas.toDataURL("image/png");
}

// ── The game's state, so the note's moment can be found again ──
const small = (value: unknown, max = 4000): unknown => {
  try {
    const json = JSON.stringify(value);
    if (json === undefined) return null;
    return json.length <= max ? value : `${json.slice(0, max)}… (${json.length} chars, cut)`;
  } catch {
    return String(value);
  }
};

const VIEWS = [
  "WorldOverworld",
  "Hd2dTownView",
  "TownView",
  "TownInterior",
  "DungeonMapView",
  "TacticalCombatUI",
  "GameCharacterSheet",
  "GameSetupWizard",
];

export async function captureState() {
  const chatId = useChatStore.getState().activeChatId;
  const state: Record<string, unknown> = {
    url: location.href,
    viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio },
    userAgent: navigator.userAgent,
    chatId,
    flags: { overworld3d: localStorage.getItem("marinara.overworld3d") },
    views: VIEWS.filter((name) => document.querySelector(`[data-component="${name}"]`)),
    overworld3d: document.querySelector("[data-overworld3d]")?.getAttribute("data-overworld3d") ?? null,
  };
  const scene = overworldScene();
  if (scene?.canvas?.isConnected) {
    try {
      state.scene = scene.view();
    } catch {
      // an older scene without view()
    }
  }
  const game = useGameStateStore.getState().current;
  if (game) state.gameState = small(game, 6000);
  const encounter = useEncounterStore.getState();
  if (encounter.active)
    state.encounter = small(
      {
        environment: encounter.environment,
        party: encounter.party.map((m) => ({ name: m.name, hp: m.hp, maxHp: m.maxHp })),
        enemies: encounter.enemies.map((m) => ({ name: m.name, hp: m.hp, maxHp: m.maxHp })),
        result: encounter.combatResult,
        lastLog: encounter.encounterLog.slice(-5),
      },
      6000,
    );
  if (chatId) {
    const [chat, overworld] = await Promise.all([
      api
        .get<{ metadata?: Record<string, unknown> | string; mode?: string; name?: string }>(`/chats/${chatId}`)
        .catch(() => null),
      api.get<unknown>(`/game/${chatId}/overworld`).catch(() => null),
    ]);
    if (chat) {
      const meta = typeof chat.metadata === "string" ? safeParse(chat.metadata) : (chat.metadata ?? {});
      const world = meta.gameWorld as Record<string, unknown> | undefined;
      const kit = meta.gameWorldKit as Record<string, unknown> | undefined;
      state.chat = { name: chat.name, mode: chat.mode };
      state.world = world
        ? {
            seed: world.seed,
            generatorVersion: world.generatorVersion,
            grounding: world.grounding,
            kit: kit?.id ?? null,
          }
        : null;
      // the game's small keys (time, weather, session, place, ruleset ...); big ones only by size
      const game: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(meta)) {
        if (!key.startsWith("game") && !key.startsWith("combat") && !key.startsWith("encounter")) continue;
        if (key === "gameWorld" || key === "gameWorldKit") continue;
        const json = JSON.stringify(value) ?? "";
        game[key] = json.length <= 600 ? value : `(${json.length} chars)`;
      }
      state.metadata = game;
    }
    if (overworld) state.overworld = small(overworld, 8000);
  }
  state.errors = ERRORS.slice(-20);
  return state;
}

const safeParse = (text: string): Record<string, unknown> => {
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return {};
  }
};

/** Saves a note in the repo's .devnotes/ (dev server route). */
export async function sendNote(input: {
  note: string;
  shot: DevShot | null;
  marks?: DevMark[];
  by?: string;
  state?: unknown;
}) {
  const marks = input.marks ?? [];
  const png = input.shot ? await drawMarks(input.shot, marks) : undefined;
  return api.post<{ id: string; dir: string; json: string }>("/dev/notes", {
    note: input.note,
    png,
    raw: input.shot && marks.length ? input.shot.png : undefined,
    marks,
    by: input.by ?? "player",
    took: input.shot?.took,
    state: input.state ?? (await captureState()),
  });
}
