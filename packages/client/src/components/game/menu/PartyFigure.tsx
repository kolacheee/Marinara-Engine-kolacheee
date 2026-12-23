import { useEffect, useRef } from "react";
import { avatarInitial } from "../../../lib/avatar-initial";
import { cn, getAvatarCropStyle } from "../../../lib/utils";
import type { GameMenuMember } from "./game-menu-types";
import type { FigureView, Studio } from "../../../lib/hd2d/folk3d/studio.js";

// One small renderer draws every picture on the menu, one after another. It goes when the last picture does.
let users = 0;
let shared: Promise<Studio> | null = null;
let closing = 0;
function takeStudio(): Promise<Studio> {
  users++;
  window.clearTimeout(closing);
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
export function PartyFigure({ sheet, view, className }: { sheet: string; view: FigureView; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const width = Math.max(1, Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)));
    const height = Math.max(1, Math.round(canvas.clientHeight * Math.min(2, window.devicePixelRatio)));
    canvas.width = width;
    canvas.height = height;
    const key = `${view}:${width}x${height}:${sheet}`;
    const kept = drawn.get(key);
    if (kept) {
      context.drawImage(kept, 0, 0);
      return;
    }
    let active = true;
    void takeStudio()
      .then(async (studio) => {
        if (!active || !(await studio.figure(sheet, view, context, width, height)) || !active) return;
        const copy = document.createElement("canvas");
        copy.width = width;
        copy.height = height;
        copy.getContext("2d")?.drawImage(canvas, 0, 0);
        if (drawn.size > 40) drawn.clear();
        drawn.set(key, copy);
      })
      .catch(() => undefined); // no WebGL: the picture stays empty and the name still says who it is
    return () => {
      active = false;
      leaveStudio();
    };
  }, [sheet, view]);
  return <canvas ref={ref} className={cn("gm-figure", className)} aria-hidden="true" />;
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
  return (
    <span className={cn("gm-portrait", className)}>
      {member.avatarUrl ? (
        <img src={member.avatarUrl} alt="" style={getAvatarCropStyle(member.avatarCrop)} />
      ) : sheet ? (
        <PartyFigure key={sheet} sheet={sheet} view="bust" />
      ) : (
        <span aria-hidden="true">{avatarInitial(member.name)}</span>
      )}
    </span>
  );
}
