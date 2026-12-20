// ──────────────────────────────────────────────
// Dev chat (fork, development builds only): F1 takes the frame (before this window opens, so it is not in the
// shot), then a small window takes a note; Send / Enter saves note + shot + the game's state into the repo's
// .devnotes/ for the /devnotes command (or tools/devnotes/watch.mjs) to fix. Boxes and arrows can be drawn on the
// shot. Esc closes and the game goes on. While open the 3D map is paused and keys stay in this window.
// Playtesting agents use the same path without the window: window.__devchat.file({ note, marks, by }).
// App mounts this only when import.meta.env.DEV; dev-only text, so not localized.
// ──────────────────────────────────────────────
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { captureFrame, captureState, sendNote, watchPage, type DevMark, type DevShot } from "./capture";
import type { Overworld3dApi } from "../../lib/overworld3d/scene";
import { useTranslation as useUiTranslation } from "react-i18next";

watchPage();

const scene = () => {
  const api = (window as { __ow3dScene?: Overworld3dApi }).__ow3dScene;
  return api?.canvas?.isConnected ? api : null;
};

declare global {
  interface Window {
    __devchat?: {
      /** Takes the frame and saves a note at once (no window). Marks are in the page's CSS pixels. */
      file: (input: {
        note: string;
        marks?: DevMark[];
        by?: string;
      }) => Promise<{ id: string; dir: string; json: string }>;
      /** As F1: takes the frame and opens the window. */
      open: () => Promise<void>;
      /** The frame and state a note would carry, without saving. */
      peek: () => Promise<{ shot: DevShot; state: unknown }>;
      /** The notes so far (newest first). */
      list: () => Promise<unknown>;
    };
  }
}

export default function DevChat() {
  const { t: localizeUi } = useUiTranslation();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [shot, setShot] = useState<DevShot | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<"capturing" | "sending" | null>(null);
  const [note, setNote] = useState("");
  const [marks, setMarks] = useState<DevMark[]>([]);
  const [marking, setMarking] = useState(false);
  const [tool, setTool] = useState<DevMark["kind"]>("box");
  const [sent, setSent] = useState(0);
  const textRef = useRef<HTMLTextAreaElement | null>(null);
  const pausedRef = useRef(false);
  const busyRef = useRef(false);

  const close = useCallback(() => {
    setOpen(false);
    setMarking(false);
    setShot(null);
    setMarks([]);
    setNote("");
    if (pausedRef.current) scene()?.pause(false);
    pausedRef.current = false;
  }, []);

  const openWithShot = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy("capturing");
    try {
      // the frame first: the window is not open yet, and any old one is left out of the shot
      const next = await captureFrame(rootRef.current);
      const map = scene();
      if (map && !map.isPaused()) {
        map.pause(true);
        pausedRef.current = true;
      }
      setShot(next);
      setMarks([]);
      setOpen(true);
    } catch (error) {
      console.error("[devchat] capture failed", error);
      toast.error(localizeUi("ui.devchat.devchat.devChatTheScreenshotFailedNoteStillPossible"));
      setShot(null);
      setOpen(true);
    } finally {
      busyRef.current = false;
      setBusy(null);
    }
  }, [localizeUi]);

  const send = useCallback(async () => {
    if (busyRef.current || (!note.trim() && !shot)) return;
    busyRef.current = true;
    setBusy("sending");
    try {
      const saved = await sendNote({ note: note.trim(), shot, marks });
      setSent((n) => n + 1);
      toast.success(localizeUi("ui.devchat.devchat.devNoteSavedDevnotesValue1", { value1: saved.id }));
      close();
    } catch (error) {
      console.error("[devchat] send failed", error);
      toast.error(
        localizeUi("ui.devchat.devchat.devNoteNotSavedValue1", {
          value1: error instanceof Error ? error.message : String(error),
        }),
      );
    } finally {
      busyRef.current = false;
      setBusy(null);
    }
  }, [close, localizeUi, marks, note, shot]);

  // F1 anywhere (the browser's help page is held back); a second F1 while open takes a fresh frame
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // Esc with the focus outside the window (after a click on the page) still closes it
      if (event.key === "Escape" && open && !rootRef.current?.contains(event.target as Node)) {
        event.preventDefault();
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "F1") return;
      event.preventDefault();
      event.stopPropagation();
      if (event.repeat) return;
      if (open) {
        setOpen(false);
        requestAnimationFrame(() => void openWithShot());
      } else void openWithShot();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [close, open, openWithShot]);

  // keys typed here never reach the game (its own listeners sit on the page and the map's canvas)
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.type === "keydown" && event.key === "Escape") {
        event.preventDefault();
        if (marking) setMarking(false);
        else close();
      } else if (event.type === "keydown" && event.key === "Enter" && !event.shiftKey && !marking) {
        event.preventDefault();
        void send();
      } else if (event.type === "keydown" && (event.ctrlKey || event.metaKey) && event.key === "z" && marks.length) {
        event.preventDefault();
        setMarks((all) => all.slice(0, -1));
      }
      if (event.key !== "F1") event.stopPropagation();
    };
    for (const type of ["keydown", "keyup", "keypress"]) root.addEventListener(type, onKey as EventListener);
    return () => {
      for (const type of ["keydown", "keyup", "keypress"]) root.removeEventListener(type, onKey as EventListener);
    };
  }, [close, marking, marks.length, open, send]);

  useEffect(() => {
    if (open && !marking) textRef.current?.focus();
  }, [open, marking]);

  // playtesting agents: the same capture and save, no window
  useEffect(() => {
    window.__devchat = {
      file: async ({ note: text, marks: drawn, by }) => {
        const frame = await captureFrame(rootRef.current);
        const saved = await sendNote({ note: text, shot: frame, marks: drawn ?? [], by: by ?? "agent" });
        setSent((n) => n + 1);
        return saved;
      },
      open: openWithShot,
      peek: async () => ({ shot: await captureFrame(rootRef.current), state: await captureState() }),
      list: () => fetch("/api/dev/notes").then((r) => r.json()),
    };
    return () => {
      delete window.__devchat;
    };
  }, [openWithShot]);

  return (
    <div ref={rootRef} data-devchat="" className="contents">
      {busy === "capturing" && !open && (
        <div className="pointer-events-none fixed inset-0 z-[2147483000] animate-pulse bg-white/10" />
      )}
      {open && (
        <div
          role="dialog"
          aria-label={localizeUi("ui.devchat.devchat.devChat")}
          className="fixed right-4 bottom-4 z-[2147483001] w-[22rem] rounded-xl border border-white/15 bg-neutral-900/95 p-3 text-sm text-neutral-100 shadow-2xl backdrop-blur"
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold">{localizeUi("ui.devchat.devchat.devNote")}</span>
            <span className="text-xs text-neutral-400">
              {sent ? localizeUi("ui.devchat.devchat.value1SavedThisSession", { value1: sent }) : ""}
              {localizeUi("ui.devchat.devchat.escCloses")}
            </span>
          </div>
          {shot ? (
            <button
              type="button"
              className="group relative mb-2 block w-full overflow-hidden rounded-md border border-white/10"
              onClick={() => setMarking(true)}
              title={localizeUi("ui.devchat.devchat.markTheProblem")}
            >
              <MarkedImage shot={shot} marks={marks} />
              <span className="absolute right-1 bottom-1 rounded bg-black/70 px-1.5 py-0.5 text-[11px] opacity-80 group-hover:opacity-100">
                {marks.length
                  ? localizeUi("ui.devchat.devchat.value1MarkValue2Edit", {
                      value1: marks.length,
                      value2: marks.length > 1 ? localizeUi("ui.noodle.stageprofileview.s") : "",
                    })
                  : localizeUi("ui.devchat.devchat.clickToMark")}
              </span>
            </button>
          ) : (
            <div className="mb-2 rounded-md border border-dashed border-white/15 p-3 text-center text-xs text-neutral-400">
              {localizeUi("ui.devchat.devchat.noScreenshot")}
            </div>
          )}
          <textarea
            ref={textRef}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            placeholder={localizeUi("ui.devchat.devchat.whatSWrongHereEnterSendsShiftEnterNew")}
            className="w-full resize-none rounded-md border border-white/15 bg-black/40 p-2 text-sm outline-none focus:border-sky-400"
          />
          <div className="mt-2 flex items-center justify-between gap-2">
            <span
              className="truncate text-[11px] text-neutral-500"
              title={localizeUi("ui.devchat.devchat.savedToDevnotesWithTheGameState")}
            >
              {localizeUi("ui.devchat.devchat.savesToDevnotes")}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={close}
                className="rounded-md px-2.5 py-1 text-neutral-300 hover:bg-white/10"
              >
                {localizeUi("avatars.generation.cancel")}
              </button>
              <button
                type="button"
                disabled={busy === "sending" || (!note.trim() && !shot)}
                onClick={() => void send()}
                className="rounded-md bg-sky-500 px-3 py-1 font-medium text-white hover:bg-sky-400 disabled:opacity-50"
              >
                {busy === "sending" ? localizeUi("chat.settings.inlineEditor.saving") : localizeUi("chat.input.send")}
              </button>
            </div>
          </div>
        </div>
      )}
      {open && marking && shot && (
        <MarkingView
          shot={shot}
          marks={marks}
          tool={tool}
          onTool={setTool}
          onMarks={setMarks}
          onDone={() => setMarking(false)}
        />
      )}
    </div>
  );
}

function MarkedImage({ shot, marks }: { shot: DevShot; marks: DevMark[] }) {
  const { t: localizeUi } = useUiTranslation();
  return (
    <div className="relative">
      <img
        src={shot.png}
        alt={localizeUi("ui.devchat.markedimage.screenshot")}
        className="block w-full"
        draggable={false}
      />
      <svg viewBox={`0 0 ${shot.width} ${shot.height}`} className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <marker
            id="devchat-head"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="#ff2d55" />
          </marker>
        </defs>
        {marks.map((mark, index) =>
          mark.kind === "box" ? (
            <rect
              key={index}
              x={Math.min(mark.x1, mark.x2)}
              y={Math.min(mark.y1, mark.y2)}
              width={Math.abs(mark.x2 - mark.x1)}
              height={Math.abs(mark.y2 - mark.y1)}
              fill="none"
              stroke="#ff2d55"
              strokeWidth={4}
            />
          ) : (
            <line
              key={index}
              x1={mark.x1}
              y1={mark.y1}
              x2={mark.x2}
              y2={mark.y2}
              stroke="#ff2d55"
              strokeWidth={4}
              markerEnd="url(#devchat-head)"
            />
          ),
        )}
      </svg>
    </div>
  );
}

/** The shot large, to drag boxes or arrows onto. */
function MarkingView({
  shot,
  marks,
  tool,
  onTool,
  onMarks,
  onDone,
}: {
  shot: DevShot;
  marks: DevMark[];
  tool: DevMark["kind"];
  onTool: (tool: DevMark["kind"]) => void;
  onMarks: (marks: DevMark[]) => void;
  onDone: () => void;
}) {
  const { t: localizeUi } = useUiTranslation();
  const areaRef = useRef<HTMLDivElement | null>(null);
  const [draft, setDraft] = useState<DevMark | null>(null);
  const toShot = (event: React.PointerEvent) => {
    const box = areaRef.current!.getBoundingClientRect();
    return [
      Math.round(((event.clientX - box.left) / box.width) * shot.width),
      Math.round(((event.clientY - box.top) / box.height) * shot.height),
    ] as const;
  };
  return (
    <div className="fixed inset-0 z-[2147483002] flex flex-col items-center justify-center gap-3 bg-black/80 p-6">
      <div className="flex items-center gap-2 text-sm text-neutral-100">
        {(["box", "arrow"] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => onTool(kind)}
            className={`rounded-md px-3 py-1 ${tool === kind ? "bg-sky-500 text-white" : "bg-white/10 hover:bg-white/20"}`}
          >
            {kind === "box" ? localizeUi("ui.devchat.markingview.box") : localizeUi("ui.devchat.markingview.arrow")}
          </button>
        ))}
        <button
          type="button"
          disabled={!marks.length}
          onClick={() => onMarks(marks.slice(0, -1))}
          className="rounded-md bg-white/10 px-3 py-1 hover:bg-white/20 disabled:opacity-40"
        >
          {localizeUi("connections.star.undo")}
        </button>
        <button
          type="button"
          disabled={!marks.length}
          onClick={() => onMarks([])}
          className="rounded-md bg-white/10 px-3 py-1 hover:bg-white/20 disabled:opacity-40"
        >
          {localizeUi("connections.defaults.fix.clear")}
        </button>
        <button type="button" onClick={onDone} className="rounded-md bg-sky-500 px-3 py-1 font-medium text-white">
          {localizeUi("chat.settingsProfile.builder.done")}
        </button>
        <span className="text-xs text-neutral-400">
          {localizeUi("ui.devchat.markingview.dragOnTheShotEscGoesBack")}
        </span>
      </div>
      <div
        ref={areaRef}
        className="relative max-h-[85vh] max-w-[92vw] cursor-crosshair touch-none select-none"
        style={{
          aspectRatio: `${shot.width} / ${shot.height}`,
          width: `min(92vw, calc(85vh * ${shot.width / shot.height}))`,
        }}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          const [x, y] = toShot(event);
          setDraft({ kind: tool, x1: x, y1: y, x2: x, y2: y });
        }}
        onPointerMove={(event) => {
          if (!draft) return;
          const [x, y] = toShot(event);
          setDraft({ ...draft, x2: x, y2: y });
        }}
        onPointerUp={() => {
          if (draft && Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) > 6) onMarks([...marks, draft]);
          setDraft(null);
        }}
      >
        <MarkedImage shot={shot} marks={draft ? [...marks, draft] : marks} />
      </div>
    </div>
  );
}
