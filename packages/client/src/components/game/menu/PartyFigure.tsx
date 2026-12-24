import { useEffect, useRef, useState, type ReactNode } from "react";
import { avatarInitial } from "../../../lib/avatar-initial";
import { cn, getAvatarCropStyle } from "../../../lib/utils";
import type { GameMenuMember } from "./game-menu-types";
import type { FigureView, FoeLook, Studio } from "../../../lib/hd2d/folk3d/studio.js";

// One small renderer draws every picture on the menu, one after another. It goes when the last picture does.
let users = 0;
let shared: Promise<Studio> | null = null;
let closing = 0;
function takeStudio(): Promise<Studio> {
  users++;
  window.clearTimeout(closing);
  return openStudio();
}
function openStudio(): Promise<Studio> {
  shared ??= import("../../../lib/hd2d/folk3d/studio.js").then((module) => module.studio());
  return shared;
}
function leaveStudio() {
  users--;
  closing = window.setTimeout(() => {
    if (users > 0 || !shared) return;
    void shared.then((studio) => studio.dispose());
    shared = null;
  }, 1500);
}

/** Pictures already drawn, so a menu opened again shows them at once. */
const drawn = new Map<string, ImageBitmap | HTMLCanvasElement>();

/** A party member's 3D figure from their walk sheet. Draws nothing for a drawing of the player's own. */
export function PartyFigure({
  sheet,
  view,
  className,
  fallback,
}: {
  sheet: string;
  view: FigureView;
  className?: string;
  /** What stands there until the picture is drawn, and where it can't be. */
  fallback?: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  const ref = useFigure(
    `${view}:${sheet}`,
    (studio, to, width, height) => studio.figure(sheet, view, to, width, height),
    () => setShown(true),
  );
  const waits = !!fallback && !shown;
  return (
    <>
      {waits ? fallback : null}
      <canvas ref={ref} className={cn("gm-figure", waits && "invisible absolute", className)} aria-hidden="true" />
    </>
  );
}

/** A foe's picture, as the fight's 3D scene draws them; `fallback` until it is there, and where there is no 3D body. */
export function FoeFigure({ who, fallback }: { who: FoeLook; fallback: ReactNode }) {
  const [shown, setShown] = useState(false);
  const ref = useFigure(
    `foe:${JSON.stringify(who)}`,
    (studio, to, width, height) => studio.foe(who, to, width, height),
    () => setShown(true),
  );
  return (
    <>
      {shown ? null : fallback}
      <canvas ref={ref} className={cn("gm-figure", !shown && "invisible absolute")} aria-hidden="true" />
    </>
  );
}

/** A canvas with a picture from the shared renderer on it, drawn once for each `name` and size. */
function useFigure(
  name: string,
  draw: (studio: Studio, to: CanvasRenderingContext2D, width: number, height: number) => Promise<boolean>,
  onDrawn?: () => void,
) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [opened, setOpened] = useState(false);
  const latest = useRef({ draw, onDrawn });
  latest.current = { draw, onDrawn };
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    // Mounted while its part of the screen is folded away it has no size: it is drawn once that part opens.
    if (!canvas.clientWidth || !canvas.clientHeight) {
      if (typeof ResizeObserver === "undefined") return;
      const watch = new ResizeObserver(() => {
        if (canvas.clientWidth && canvas.clientHeight) setOpened(true);
      });
      watch.observe(canvas);
      return () => watch.disconnect();
    }
    const width = Math.max(1, Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)));
    const height = Math.max(1, Math.round(canvas.clientHeight * Math.min(2, window.devicePixelRatio)));
    canvas.width = width;
    canvas.height = height;
    const key = `${width}x${height}:${name}`;
    const kept = drawn.get(key);
    if (kept) {
      context.drawImage(kept, 0, 0);
      latest.current.onDrawn?.();
      return;
    }
    let active = true;
    void takeStudio()
      .then(async (studio) => {
        if (!active) return;
        let done = await latest.current.draw(studio, context, width, height);
        // The browser took the renderer's memory for the scenes beside it: a new one draws the picture.
        if (!done && active && studio.lost) {
          if (shared && (await shared) === studio) {
            studio.dispose();
            shared = null;
          }
          done = await latest.current.draw(await openStudio(), context, width, height);
        }
        if (!done || !active) return;
        const copy = document.createElement("canvas");
        copy.width = width;
        copy.height = height;
        copy.getContext("2d")?.drawImage(canvas, 0, 0);
        if (drawn.size > 40) drawn.clear();
        drawn.set(key, copy);
        latest.current.onDrawn?.();
      })
      .catch(() => undefined); // no WebGL: the picture stays empty and the name still says who it is
    return () => {
      active = false;
      leaveStudio();
    };
  }, [name, opened]);
  return ref;
}

/** The small square picture of somebody: their card's picture, else their 3D figure, else their first letter. */
export function MemberPortrait({
  member,
  sheet,
  className,
}: {
  member: GameMenuMember;
  sheet?: string | null;
  className?: string;
}) {
  const letter = <span aria-hidden="true">{avatarInitial(member.name)}</span>;
  return (
    <span className={cn("gm-portrait", className)}>
      {member.avatarUrl ? (
        <img src={member.avatarUrl} alt="" style={getAvatarCropStyle(member.avatarCrop)} />
      ) : sheet ? (
        <PartyFigure key={sheet} sheet={sheet} view="bust" fallback={letter} />
      ) : (
        letter
      )}
    </span>
  );
}
