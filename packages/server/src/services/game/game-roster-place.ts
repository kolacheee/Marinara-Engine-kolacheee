// Where a recruit waits when the travelling camp is full, and where a hiring board is available.
import {
  gameShipFightOn,
  lastGamePlace,
  worldPlaceInForce,
  worldLastListedPlace,
  worldOverworldSpot,
  worldPlaceByName,
  worldPresent,
  worldWalkFromMetadata,
  worldPlaceNearest,
  worldPlaceReach,
  worldSettlementOf,
  worldOutInTheLand,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { resolveOwnerSpatialProjection } from "../spatial-context/projection.js";
import { createGameEngineStateStorage } from "../storage/game-engine-state.storage.js";
import { COMBAT_DIRECTOR_NAMESPACE } from "./combat-director-session.js";

export async function gameRosterPlace(db: DB, chatId: string, meta: Record<string, unknown>) {
  const world = await loadGameWorld(db, chatId, meta);
  const replies = await gameRepliesBefore(db, chatId);
  const told = lastGamePlace(replies.scoped);
  // The overworld's own rule (overworldPlace): a spot the world doesn't list leaves the party by the last one it does.
  const present = world ? worldPresent(world, replies.ledger) : null;
  const listed = world && present ? worldLastListedPlace(world, present, replies.scoped) : null;
  const projection = await resolveOwnerSpatialProjection(chatId, {}, meta);
  const named = worldPlaceInForce(world, told, projection?.currentLocationId);
  const walk = worldWalkFromMetadata(meta);
  const roam = meta.gameWorldAt as { x: number; y: number; place?: string } | undefined;
  const stood =
    walk?.at ??
    (roam &&
    (listed ? listed.since.has((roam.place ?? "").toLowerCase()) : (roam.place ?? null) === (told?.name ?? null))
      ? roam
      : undefined);
  // the nearest place whose reach the spot is in (a capital's walls reach further than a hamlet's)
  const near = (at: { x: number; y: number } | undefined) =>
    at
      ? worldPlaceNearest(
          (world?.world.places ?? []).filter((p) => Math.hypot(p.at.x - at.x, p.at.y - at.y) <= worldPlaceReach(p)),
          at,
        )
      : undefined;
  // A spot the story names inside a settlement ("East Market") is not a place of the world: the settlement the
  // party stands at is still where it is (play23: the hiring board emptied in its own market).
  // A walk to a place that met nothing on the way has arrived: the overworld already shows the party there and its
  // town can be entered, so the company and the hiring board stand there too before the next turn tells it (P9: back
  // in Silvaron, the Company pane still said "Drenmar Ruins: visit this settlement first").
  const arrived = world && walk && !walk.at && !walk.met ? world.world.places.find((p) => p.id === walk.to) : undefined;
  // A walk on the map (roaming) that stopped with nothing met is a spot like any other: at a town when within its
  // reach (playtest, 2026-12-23: standing 0.8 cells from Fengling's centre after roaming its streets, the company
  // read "Visit this settlement first" and the stall, stash and hiring board were gone).
  const roaming = !!walk?.at && !walk.met;
  const spot = arrived
    ? arrived
    : world && (!walk || roaming)
      ? stood
        ? near(stood)
        : named?.name
          ? (worldPlaceByName(world.world, named.name) ??
            (listed?.name ? undefined : near(roam)) ??
            // (before the story names any listed place: where the world starts the party, as the overworld shows it)
            worldOverworldSpot(world, present!, listed?.name))
          : world.world.places.find((p) => p.id === world.world.startId)
      : undefined;
  // A district is part of its town: rooms, stalls and the hiring board there are the town's (Sonnet modern day
  // playtest, 2026-12-25: in "Old Residential Rows" the property list said to visit a settlement first).
  const town = world && spot && spot.rank === undefined ? worldSettlementOf(world, spot.id) : undefined;
  const place = town && !worldOutInTheLand(spot!, town) ? town : spot;
  return {
    // Use the world's existing place id, the same id GameReservePost expects.
    id:
      place?.id ??
      (stood ? `wild:${world?.world.seed ?? chatId}:${stood.x}:${stood.y}` : (named?.name ?? "Unknown place")),
    name: place?.name ?? named?.name ?? "Wilderness",
    settlement: arrived
      ? arrived.rank !== undefined
      : (!walk || roaming) && (place ? place.rank !== undefined : !stood && !!named?.size),
    worldPlaceId: place?.id,
    world,
  };
}

/** Whether a fight is on: the last director fight says, while it has no outcome. The story's encounter flag says nothing
 *  here: a director fight never clears it (play22 F05, play23: the company stayed locked after a win). */
export async function gameFightOn(db: DB, chatId: string, meta: Record<string, unknown>): Promise<boolean> {
  if (meta.gameActiveState === "combat") return true;
  // a fight between ships (game-ship-fight.service.ts) keeps rests, trade and travel closed too
  if (gameShipFightOn(meta)) return true;
  const fight = await createGameEngineStateStorage(db).getLatest(chatId, COMBAT_DIRECTOR_NAMESPACE);
  // (`encounterActive` alone is no fight: a lost one left it on, and the next session with it, Werewolf playtest N102,
  // 2027-01-01: "Not during a fight." to a rite by the fire)
  if (!fight) return false;
  try {
    return !(JSON.parse(fight.state) as { outcome?: unknown }).outcome;
  } catch {
    return false;
  }
}

/** Whether the party is down in a dungeon, away from any settlement. A settlement underground is a map too, with its
 *  people, beds and trade in it, and what is done in a town is done there. */
export function gameInDungeon(meta: Record<string, unknown>): boolean {
  const map = meta.gameDungeonMap as { lived?: { settlementId?: string; folk?: string } } | null | undefined;
  return !!map && !(map.lived && map.lived.folk === map.lived.settlementId);
}
