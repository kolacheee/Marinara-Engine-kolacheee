import { gameShipFightFromMetadata, shipState, shipsFromMetadata } from "@marinara-engine/shared";

/** Whether a story turn starts a fight between ships: it names ships ([vessels: ...]) and the company has one that
 *  can fight. The server checks again (game-ship-fight.service.ts) and hands the turn back to the mode if not. */
export function shipFightAsked(content: string | undefined, meta: Record<string, unknown>): boolean {
  return (
    !!content && /\[vessels:/iu.test(content) && shipsFromMetadata(meta).some((ship) => shipState(ship) !== "crippled")
  );
}

/** The turn of a ship fight the game still has open (a reload in the middle of one), or null. */
export function shipFightHeld(meta: Record<string, unknown>): string | null {
  const held = gameShipFightFromMetadata(meta);
  return held && !held.closed ? held.anchor : null;
}
