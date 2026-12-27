/** Said on the window once a game checkpoint has loaded, for whatever was waiting on the player's pick
 *  (a party's fall: go back, or play on). */
export const GAME_CHECKPOINT_LOADED_EVENT = "marinara:game-checkpoint-loaded";

/** What a load says of itself: `fightAgain` when it went back to the start of the fight still on screen. */
export interface GameCheckpointLoaded {
  fightAgain: boolean;
}

type FightMark = { id: string; triggerType: string; createdAt: string };

/** Whether this save is the start of the last fight begun, which nothing has ended since. */
export function startsLastFight(save: FightMark, saves: readonly FightMark[]): boolean {
  if (save.triggerType !== "combat_start") return false;
  return !saves.some(
    (other) =>
      other.id !== save.id &&
      (other.triggerType === "combat_start" || other.triggerType === "combat_end") &&
      other.createdAt >= save.createdAt,
  );
}
