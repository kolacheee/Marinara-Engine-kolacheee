import { useEffect, useState, type RefObject } from "react";

/** How many pixels of the view's bottom the game's narration box covers, measured while `on`: 0 when the box is
 *  hidden or laid out behind the view. A scene uses it to keep the party and its prompts above the box (playtest,
 *  2026-12-23: the party, and on the map the gather prompt, stood half hidden behind the box's top edge). `also` names something else that lies
 *  over the bottom, such as the party's bar (a selector). */
export function useNarrationCover(hostRef: RefObject<HTMLElement | null>, on: boolean, also?: string): number {
  const [cover, setCover] = useState(0);
  useEffect(() => {
    if (!on) return;
    const measure = () => {
      const host = hostRef.current;
      const box = document.querySelector<HTMLElement>('[data-game-narration="true"]');
      if (!host || (!box && !also)) {
        setCover(0);
        return;
      }
      const h = host.getBoundingClientRect();
      const b = box?.getBoundingClientRect() ?? new DOMRect();
      // only a box shown over the view counts (in a town it is often laid out but behind the view)
      const shown =
        b.height > 0 &&
        b.left < h.right &&
        b.right > h.left &&
        !!box?.contains(document.elementFromPoint(b.left + b.width / 2, Math.max(b.top, h.top) + 12));
      const covers = shown ? h.bottom - Math.max(b.top, h.top) : 0;
      const over = also ? document.querySelector(also)?.getBoundingClientRect() : undefined;
      const under = over?.height ? h.bottom - over.top : 0;
      setCover(Math.round(Math.max(0, Math.min(h.height, Math.max(covers, under)))));
    };
    measure();
    const timer = setInterval(measure, 400);
    return () => {
      clearInterval(timer);
      setCover(0);
    };
  }, [also, hostRef, on]);
  return cover;
}
