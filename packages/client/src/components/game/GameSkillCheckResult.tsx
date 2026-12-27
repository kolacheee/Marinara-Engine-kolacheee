import { useEffect, useState } from "react";
import type { SkillCheckResult } from "@marinara-engine/shared";
import { cn } from "../../lib/utils";
import { AnimatedSkillCheckResult } from "../dice/AnimatedSkillCheckResult";

interface GameSkillCheckResultProps {
  result: SkillCheckResult;
  onDismiss: () => void;
  /** Whose roll it is when the result names nobody: only the player's own checks leave the name out. */
  playerName?: string;
}

export function GameSkillCheckResult({ result, onDismiss, playerName }: GameSkillCheckResultProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(false);
    const raf = requestAnimationFrame(() => setAnimate(true));
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [result]);

  return (
    <div
      className={cn(
        // In a short window the slot above the narration is lower than the card: it scrolls inside the slot rather
        // than losing its top, dismiss button and all, under the slot's clipped edge (P9 playtest, 757 px high).
        "gm-roll pointer-events-auto mx-auto mb-2 flex min-h-0 w-full max-w-md shrink justify-center overflow-y-auto transition-all duration-300",
        animate ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <AnimatedSkillCheckResult
        result={result.who || !playerName ? result : { ...result, who: playerName }}
        animate
        onDismiss={onDismiss}
        className="skill-check-roll--game"
      />
    </div>
  );
}
