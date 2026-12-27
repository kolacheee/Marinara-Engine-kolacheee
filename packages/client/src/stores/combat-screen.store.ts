// Zustand Store: Combat Screen Slice
// Which fight on a board is on screen, set by the fight's own screen while it is mounted.
import { create } from "zustand";

type BoardFight = "ruleset" | "tactical";

interface CombatScreenState {
  showing: BoardFight | null;
  setShowing: (showing: BoardFight | null) => void;
  /** Why the last "Something else" was turned down, until the next one is sent. */
  ideaRefused: string | null;
  setIdeaRefused: (reason: string | null) => void;
}

export const useCombatScreenStore = create<CombatScreenState>((set) => ({
  showing: null,
  setShowing: (showing) => set({ showing }),
  ideaRefused: null,
  setIdeaRefused: (ideaRefused) => set({ ideaRefused }),
}));
