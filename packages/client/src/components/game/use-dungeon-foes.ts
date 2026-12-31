// The foes of a dungeon's map while the party explores it: walked once a frame by the shared rules
// (world/dungeon-foe-walk.ts), handed to whichever view draws them, and reported when one touches the party.
import { useEffect, useRef } from "react";
import { dungeonFoeWalk, type DungeonFoeMark, type DungeonFoeWalk, type DungeonMap } from "@marinara-engine/shared";
import type { CreaturePicture } from "./CreatureArt";
import { isAnyLayerOpen } from "../../lib/layer-stack";

type Point = { x: number; y: number };
/** A foe as it is drawn: in cells, with fractions. */
export interface DrawnDungeonFoe extends Point {
  id: string;
  after: boolean;
  heart: boolean;
  members: ReadonlyArray<DungeonFoeMark["members"][number] & { picture?: CreaturePicture | null }>;
}

/** The player is writing something: the foes wait for it. */
function writing(): boolean {
  const at = document.activeElement;
  if (at instanceof HTMLTextAreaElement || at instanceof HTMLInputElement) return at.value.trim() !== "";
  return at instanceof HTMLElement && at.isContentEditable && (at.textContent ?? "").trim() !== "";
}

export function useDungeonFoes(input: {
  /** Which map and floor it is: another starts everybody anew. */
  mapKey: string | null;
  /** The map's cells as they stand now, shut doors in the way. */
  cells: DungeonMap | null;
  marks: ReadonlyArray<DungeonFoeMark & { members: DrawnDungeonFoe["members"] }>;
  /** Where the party is drawn, in cells. */
  party: () => Point | null;
  /** Whether time passes on the map. */
  running: () => boolean;
  onTouch: (id: string, at: Point) => void;
  /** Once a frame while there are any, and once when the last is gone. */
  draw: (foes: DrawnDungeonFoe[]) => void;
}): { calm: (id: string) => void } {
  const live = useRef(input);
  live.current = input;
  const walk = useRef<{ key: string | null; of: DungeonFoeWalk } | null>(null);
  const { mapKey, cells, marks } = input;
  useEffect(() => {
    if (!cells) return;
    if (walk.current?.key === mapKey) walk.current.of.set(cells, marks);
    else walk.current = { key: mapKey, of: dungeonFoeWalk(cells, marks, live.current.party() ?? cells.entrance) };
  }, [mapKey, cells, marks]);
  const any = marks.length > 0;
  useEffect(() => {
    if (!any) {
      live.current.draw([]);
      return;
    }
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const of = walk.current?.of;
      const at = live.current.party();
      if (!of || !at) return;
      if (live.current.running() && !document.hidden && !isAnyLayerOpen() && !writing()) {
        const touched = of.step(dt, at);
        if (touched) live.current.onTouch(touched, { x: Math.round(at.x), y: Math.round(at.y) });
      }
      const drawn = new Map(live.current.marks.map((mark) => [mark.id, mark]));
      live.current.draw(
        of.foes().flatMap(({ id, x, y, after }) => {
          const mark = drawn.get(id);
          return mark ? [{ id, x, y, after, heart: mark.heart ?? false, members: mark.members }] : [];
        }),
      );
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [any]);
  return { calm: (id) => walk.current?.of.calm(id) };
}
