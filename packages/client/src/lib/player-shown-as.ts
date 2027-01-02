import { createContext, useContext } from "react";

/** What the game calls a player with no persona, on its sheets, in its bags and to the server. */
export const PERSONALESS_PLAYER = "Player";

/** The name the world's maker gave a player with no persona, for the fight screens; undefined for everybody else. */
export const PlayerShownAsContext = createContext<string | undefined>(undefined);
export const usePlayerShownAs = () => useContext(PlayerShownAsContext);

/** The same fight with the player called by the name they are shown under. For the screen only: what goes back to the
 *  game keeps its own name for them. Every value that is exactly that name changes, and no key does. */
export function withPlayerShownAs<T>(fight: T, shownAs: string | undefined): T {
  if (!shownAs || shownAs === PERSONALESS_PLAYER) return fight;
  const named = (value: unknown): unknown => {
    if (value === PERSONALESS_PLAYER) return shownAs;
    if (Array.isArray(value)) return value.map(named);
    if (value && typeof value === "object")
      return Object.fromEntries(Object.entries(value).map(([key, one]) => [key, named(one)]));
    return value;
  };
  return named(fight) as T;
}
