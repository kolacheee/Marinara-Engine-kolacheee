// Where a recruit waits when the travelling camp is full, and where a hiring board is available.
import {
  lastGamePlace,
  worldPlaceInForce,
  worldPlaceByName,
  worldWalkFromMetadata,
  WORLD_ROAM_AT_PLACE,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { resolveOwnerSpatialProjection } from "../spatial-context/projection.js";

export async function gameRosterPlace(db: DB, chatId: string, meta: Record<string, unknown>) {
  const world = await loadGameWorld(db, chatId, meta);
  const told = lastGamePlace((await gameRepliesBefore(db, chatId)).scoped);
  const projection = await resolveOwnerSpatialProjection(chatId, {}, meta);
  const named = worldPlaceInForce(world, told, projection?.currentLocationId);
  const walk = worldWalkFromMetadata(meta);
  const roam = meta.gameWorldAt as { x: number; y: number; place?: string } | undefined;
  const stood = walk?.at ?? (roam && (roam.place ?? null) === (told?.name ?? null) ? roam : undefined);
  const place =
    world && !walk
      ? stood
        ? world.world.places.find((p) => Math.hypot(p.at.x - stood.x, p.at.y - stood.y) <= WORLD_ROAM_AT_PLACE)
        : named?.name
          ? worldPlaceByName(world.world, named.name)
          : world.world.places.find((p) => p.id === world.world.startId)
      : undefined;
  return {
    // Use the world's existing place id, the same id GameReservePost expects.
    id:
      place?.id ??
      (stood ? `wild:${world?.world.seed ?? chatId}:${stood.x}:${stood.y}` : (named?.name ?? "Unknown place")),
    name: place?.name ?? named?.name ?? "Wilderness",
    settlement: !walk && (place ? place.rank !== undefined : !stood && !!named?.size),
    worldPlaceId: place?.id,
    world,
  };
}
