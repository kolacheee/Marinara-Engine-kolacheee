// The map and the town don't move a party the story holds (shared party-held.ts).
import { partyHeldBy } from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { GameRouteRefusal } from "./game-request-results.js";

/** The refusal a held party gets for walking off, or null when it is free. */
export async function partyHeld(db: DB, chatId: string): Promise<GameRouteRefusal | null> {
  const who = partyHeldBy((await gameRepliesBefore(db, chatId)).all.at(-1));
  return who ? new GameRouteRefusal(409, { error: `The party is held (${who}). Say what you do to get free.` }) : null;
}
