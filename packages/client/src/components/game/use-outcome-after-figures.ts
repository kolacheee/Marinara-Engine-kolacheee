import { useEffect, useRef, useState, type RefObject } from "react";

/** Never keeps the player waiting longer than this (ms), whatever the figures are doing. */
const LONGEST = 7000;

/**
 * A fight's outcome, held back while its 3D figures still act out the last blow and the fall, so the end of the fight
 * is seen before its screen. A fight that opens already over, or without figures, tells it at once.
 */
export function useOutcomeAfterFigures<T extends string>(
  outcome: T | null | undefined,
  stage: RefObject<{ readonly busy: boolean } | null>,
): T | null {
  const [told, setTold] = useState<T | null>(outcome ?? null);
  const since = useRef(0);
  useEffect(() => {
    if (!outcome || outcome === told) {
      if (!outcome && told) setTold(null);
      return;
    }
    if (!stage.current) {
      setTold(outcome);
      return;
    }
    since.current = Date.now();
    // The last lines of the log reach the figures just after the outcome does: give them a moment to start.
    const watch = setInterval(() => {
      const waited = Date.now() - since.current;
      if (waited < 350 || (stage.current?.busy && waited < LONGEST)) return;
      clearInterval(watch);
      setTold(outcome);
    }, 120);
    return () => clearInterval(watch);
  }, [outcome, told, stage]);
  return outcome && told === outcome ? outcome : null;
}
