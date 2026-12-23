// Zustand Store: Combat Screen Slice
// Which fight on a board is on screen, set by the fight's own screen while it is mounted.
import { create } from "zustand";

type BoardFight = "ruleset" | "tactical";

interface CombatScreenState {
  showing: BoardFight | null;
  setShowing: (showing: BoardFight | null) => void;
}

export const useCombatScreenStore = create<CombatScreenState>((set) => ({
  showing: null,
  setShowing: (showing) => set({ showing }),
}));
