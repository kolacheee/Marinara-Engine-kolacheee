import { useEffect, useRef, useState, type ReactNode } from "react";
import { avatarInitial } from "../../../lib/avatar-initial";
import { cn, getAvatarCropStyle } from "../../../lib/utils";
import { unarmedWorld } from "../../../lib/unarmed-world";
import { TokenPicture } from "../TokenPicture";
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
    `${view}:${unarmedWorld() ? "unarmed:" : ""}${sheet}`,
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

/** Whether anything was drawn: a graphics driver short of memory leaves a picture empty without saying so. */
function isEmpty(context: CanvasRenderingContext2D, width: number, height: number) {
  const small = document.createElement("canvas");
  small.width = small.height = 16;
  const probe = small.getContext("2d", { willReadFrequently: true });
  if (!probe) return false;
  probe.drawImage(context.canvas, 0, 0, width, height, 0, 0, 16, 16);
  return !probe.getImageData(0, 0, 16, 16).data.some((value, i) => i % 4 === 3 && value > 24);
}

/** Tries at a picture that came out empty, each a while after the last. */
const TRIES = 4;

/** A canvas with a picture from the shared renderer on it, drawn once for each `name` and size. */
function useFigure(
  name: string,
  draw: (studio: Studio, to: CanvasRenderingContext2D, width: number, height: number) => Promise<boolean>,
  onDrawn?: () => void,
) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [opened, setOpened] = useState(false);
  const [failed, setFailed] = useState({ name, times: 0 });
  const tries = failed.name === name ? failed.times : 0;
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
    let later = 0;
    void takeStudio()
      .then(async (studio) => {
        if (!active) return;
        let done = await latest.current.draw(studio, context, width, height);
        let empty = done && isEmpty(context, width, height);
        // The browser took the renderer's memory for the scenes beside it: a new one draws the picture.
        if (active && (empty || (!done && studio.lost))) {
          if (shared && (await shared) === studio) {
            studio.dispose();
            shared = null;
          }
          const next = await openStudio();
          done = await latest.current.draw(next, context, width, height);
          empty = done && isEmpty(context, width, height);
          if ((empty || (!done && next.lost)) && active && tries < TRIES)
            later = window.setTimeout(() => setFailed({ name, times: tries + 1 }), 2000 * (tries + 1));
        }
        if (!done || empty || !active) return;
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
      window.clearTimeout(later);
      leaveStudio();
    };
  }, [name, opened, tries]);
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
  const figure = sheet ? <PartyFigure key={sheet} sheet={sheet} view="bust" fallback={letter} /> : letter;
  return (
    <span className={cn("gm-portrait", className)}>
      {member.avatarUrl ? (
        <TokenPicture src={member.avatarUrl} alt="" style={getAvatarCropStyle(member.avatarCrop)} fallback={figure} />
      ) : (
        figure
      )}
    </span>
  );
}
