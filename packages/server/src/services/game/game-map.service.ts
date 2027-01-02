// Game: a game's maps and where the party is (#10605): the model drawing a map for a place, the party moving on it,
// walking the overworld, a town and the maps it goes down into, and the weather where it is.
import {
  type GameDungeonMap,
  type GameDungeonWalk,
  type GameMap,
  WORLD_WALK_STEPS_MAX,
  WeatherType,
  dungeonFromGameDungeonMap,
  dungeonPath,
  dungeonSetFor,
  dungeonSetForHandMap,
  dungeonSetForPlace,
  dungeonWalkMinutes,
  extractLeadingThinkingBlocks,
  gameDungeonLinkAt,
  gameDungeonMapForFloor,
  gameDungeonMapFromMetadata,
  gameDungeonOnWayDown,
  gameDungeonOnWayOut,
  gameDungeonOnWayUp,
  gameDungeonPlannedLevel,
  gameDungeonSeed,
  gameDungeonSiteMap,
  dungeonAreaNumberAt,
  dungeonWanderers,
  gameDungeonSitesFromMetadata,
  gameDungeonSitesWith,
  type GameDungeonSiteState,
  gameDungeonWalkFromMetadata,
  gameRouteMapBindingSchema,
  gameRouteMapEnterBodySchema,
  gameRouteMapGenerateSchema,
  gameRouteMapLeaveBodySchema,
  gameRouteMapMoveSchema,
  gameRouteMapWalkBodySchema,
  gameRouteWeatherUpdateBodySchema,
  gameWorldBattlefields,
  gameWorldKitFromMetadata,
  normalizeWeatherType,
  siteWalk,
  namedDungeonSet,
  worldIsSite,
  gameTownBelowMap,
  gameTownBelowWayUp,
  worldTownHd2dSpotsFromMetadata,
  worldTownHd2dSpotsWith,
  worldTownBelow,
  type WorldTownBelow,
  gameDungeonAtGate,
  gameDungeonNoticesGate,
  withBelowGate,
  withGateSeen,
  gameDungeonRoadAt,
  gameDungeonRoadEnd,
  withDeepRoadDoors,
  worldDeepRoadMap,
  worldDeepRoads,
  worldDeepRoadsAt,
  worldHiddenHoldNamed,
  worldHoldFound,
  worldHoldMap,
  worldStoryDungeonsWith,
  type WorldDeepRoad,
  type WorldStoryDungeon,
  type WorldWalk,
  worldHoldSet,
  worldBelowFolk,
  worldBelowFolkKnown,
  worldBelowFolkMap,
  worldBelowFound,
  worldBelowFoundWith,
  type GameWorld,
  worldKitArtFamily,
  worldPlaceMap,
  madeDungeonPatch,
  madeDungeonWalk,
} from "@marinara-engine/shared";
import { trapHarm } from "./game-traps.js";
import { z } from "zod";
import { getChatGenerationTimeoutMs } from "../../config/runtime-config.js";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import type { ChatMessage } from "../llm/base-provider.js";
import {
  type UpdateGameMapBindingInput,
  GameMapBindingError,
  updateGameMapBinding,
} from "../spatial-context/game-map-binding.js";
import { parseStoredSpatialDefinition } from "../spatial-context/state-resolution.js";
import { systemMessageWithTexts } from "../generation/prompt-texts.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createConnectionsStorage } from "../storage/connections.storage.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import {
  dungeonFoeMarks,
  dungeonMetPatch,
  dungeonPlanContext,
  dungeonSiteHere,
  dungeonSiteReplies,
  gameDay,
} from "./dungeon-spawns.service.js";
import { parseJSON, parseMeta, updateLatestGameStateWithTrackerLocks } from "./game-chat-records.js";
import {
  createGameMainProvider,
  createResponseAbortTracker,
  gameGenOptions,
  resolveConnection,
  resolveStoredGameGenerationParameters,
  runGameChatComplete,
} from "./game-generation-runtime.js";
import { passGameInventoryTime } from "./game-inventory.service.js";
import { createGameMetaLoaders } from "./game-meta-loaders.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { madeDungeonMap } from "./made-dungeon.service.js";
import { partyHeld } from "./party-held.service.js";
import { worldViewOutOf } from "./story-dungeons.service.js";
import { loadGameWorld } from "./game-world.service.js";
import { ensureGameMapId, getGameMapId, getGameMapsFromMeta, withActiveGameMapMeta } from "./map-position.service.js";
import { buildMapGenerationPrompt, normalizeMapGenerationContext } from "./map.service.js";
import { type GameTime, addMinutes, createInitialTime, formatGameTime } from "./time.service.js";
import {
  gameRadiationAfter,
  gameRadiationNow,
  gameRadiationStage,
  gamePartyOutside,
  gameWeatherNow,
} from "./world-weather.service.js";

export function createGameMaps(db: DB) {
  const { buildHydratedGameMeta } = createGameMetaLoaders(db);

  const generateMap = async ({
    chatId,
    locationType,
    context,
    connectionId,
  }: z.infer<typeof gameRouteMapGenerateSchema>): Promise<unknown> => {
    const mapContext = normalizeMapGenerationContext(context);
    const chats = createChatsStorage(db);
    const connections = createConnectionsStorage(db);

    const chat = await chats.getById(chatId);
    if (!chat) throw new Error("Chat not found");

    const { conn, baseUrl, defaultGenerationParameters } = await resolveConnection(connections, connectionId, chat);
    const provider = await createGameMainProvider(connections, conn, baseUrl);

    const messages: ChatMessage[] = [
      // The context stands before the rules: on a small window its oldest part gives way, not the rules.
      systemMessageWithTexts(
        buildMapGenerationPrompt(locationType, mapContext, gameWorldBattlefields(parseMeta(chat.metadata))),
        [{ text: mapContext, keepEnd: true }],
      ),
      { role: "user", content: "Generate the map." },
    ];

    // Only the time limit stops it: a client that goes away (#10917) still gets its map saved.
    const mapAbortSignal = createResponseAbortTracker(
      null,
      getChatGenerationTimeoutMs(),
      "Game map generation",
      "chat",
    ).signal;
    const result = await runGameChatComplete(
      provider,
      messages,
      gameGenOptions(
        conn.model,
        {
          temperature: 0.6,
          signal: mapAbortSignal,
        },
        resolveStoredGameGenerationParameters(parseMeta(chat.metadata), defaultGenerationParameters),
        conn.provider,
      ),
      "Game map generation",
    );
    const mapExtraction = extractLeadingThinkingBlocks(result.content ?? "");
    const mapContent = mapExtraction.content;
    if (mapExtraction.thinking) {
      logger.debug(
        "[game/map/generate] Thinking tokens (%d chars):\n%s",
        mapExtraction.thinking.length,
        mapExtraction.thinking,
      );
    }

    let map: GameMap;
    try {
      map = parseJSON(mapContent) as GameMap;
    } catch {
      throw new Error("Failed to parse map from AI response");
    }

    // #10341: the model call above can take a while, and the chat may be saved in the meantime (a Chat
    // Settings change, a move on another map). Add the map to the chat's metadata as it is NOW, inside the
    // per-chat metadata queue, instead of writing back the copy read before the call.
    let mapWithId: GameMap = map;
    const saved = await chats.patchMetadata(chatId, async (current) => {
      const existingMaps = getGameMapsFromMeta(current);
      mapWithId = ensureGameMapId(map, existingMaps);
      const hydrated = await buildHydratedGameMeta(
        chatId,
        withActiveGameMapMeta({ ...current, gameMaps: existingMaps }, mapWithId),
      );
      // Only the keys adding a map and hydrating can change, so the rest of the chat stays as it is now.
      return {
        gameMap: hydrated.gameMap,
        gameMaps: hydrated.gameMaps,
        activeGameMapId: hydrated.activeGameMapId,
        gameJournal: hydrated.gameJournal,
        gameNpcs: hydrated.gameNpcs,
      };
    });
    if (!saved) throw new Error("Chat not found");
    const hydratedMeta = parseMeta(saved.metadata);

    return {
      map: (hydratedMeta.gameMap as GameMap) ?? mapWithId,
      maps: getGameMapsFromMeta(hydratedMeta),
      activeGameMapId: (hydratedMeta.activeGameMapId as string | null) ?? getGameMapId(hydratedMeta.gameMap as GameMap),
    };
  };

  const moveOnMap = async ({ chatId, position, mapId }: z.infer<typeof gameRouteMapMoveSchema>) => {
    const chats = createChatsStorage(db);

    // #10341: read, change and write the map inside the per-chat metadata queue, so a save that lands in
    // between (Chat Settings, a map being generated) is not overwritten with an older copy of the chat.
    let movedMap: GameMap | null = null;
    let movedTo: string | null = null;
    const saved = await chats.patchMetadata(chatId, async (current) => {
      const maps = getGameMapsFromMeta(current);
      const targetMapId =
        mapId ?? (current.activeGameMapId as string | null) ?? getGameMapId(current.gameMap as GameMap);
      const map =
        maps.find((entry, index) => getGameMapId(entry, index) === targetMapId) ?? (current.gameMap as GameMap | null);
      if (!map) throw new Error("No map exists for this game");

      const updatedMap = { ...map, partyPosition: position };

      if (map.type === "grid" && typeof position === "object" && "x" in position) {
        const cells = [...(map.cells || [])];
        const cellIdx = cells.findIndex((c) => c.x === position.x && c.y === position.y);
        if (cellIdx !== -1) {
          cells[cellIdx] = { ...cells[cellIdx]!, discovered: true };
          updatedMap.cells = cells;
        }
      } else if (map.type === "node" && typeof position === "string") {
        const nodes = [...(map.nodes || [])];
        const nodeIdx = nodes.findIndex((n) => n.id === position);
        if (nodeIdx !== -1) {
          nodes[nodeIdx] = { ...nodes[nodeIdx]!, discovered: true };
          updatedMap.nodes = nodes;
        }
      }

      // Resolve the destination's label so hydration's location-derived reconciliation
      // (syncGameMapMetaPartyPosition + reconcileJournal) runs against the explicit move
      // instead of the stale snapshot location.
      const explicitLocation =
        typeof position === "string"
          ? (updatedMap.nodes?.find((node) => node.id === position)?.label ?? position)
          : (updatedMap.cells?.find((cell) => cell.x === position.x && cell.y === position.y)?.label ?? null);
      movedTo = explicitLocation;

      const hydratedMeta = await buildHydratedGameMeta(chatId, withActiveGameMapMeta(current, updatedMap), {
        explicitLocation,
      });
      // syncGameMapMetaPartyPosition matches by label across all maps, so a label collision
      // could leave hydratedMeta.gameMap pointing at a different map than the one the client
      // clicked within. Anchor finalMap to the hydrated copy of the target map (falling back
      // to updatedMap) and re-apply the exact chosen position so the response stays consistent
      // with the user's click.
      const hydratedMaps = getGameMapsFromMeta(hydratedMeta);
      const hydratedTargetMap =
        hydratedMaps.find((entry, index) => getGameMapId(entry, index) === targetMapId) ?? updatedMap;
      const finalMap: GameMap = { ...hydratedTargetMap, partyPosition: position };
      movedMap = finalMap;
      const moved = withActiveGameMapMeta(hydratedMeta, finalMap);
      return {
        gameMap: moved.gameMap,
        gameMaps: moved.gameMaps,
        activeGameMapId: moved.activeGameMapId,
        gameJournal: moved.gameJournal,
        gameNpcs: moved.gameNpcs,
      };
    });
    if (!saved) throw new Error("Chat not found");
    // The tracker's place follows the move. Left as it was, the next hydration put the party back where the tracker
    // last said, and the Game Master kept telling the old place.
    if (movedTo) await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, { location: movedTo });
    const finalMeta = parseMeta(saved.metadata);

    return {
      map: (finalMeta.gameMap as GameMap) ?? movedMap,
      maps: getGameMapsFromMeta(finalMeta),
      activeGameMapId: (finalMeta.activeGameMapId as string | null) ?? getGameMapId(finalMeta.gameMap as GameMap),
    };
  };

  return { generateMap, moveOnMap };
}

/** Where the party is and how it gets about: the overworld, the town it is in and the maps it goes down into, a
 *  Game map's place on the world map, and the weather where the party is, whose season the place can hold. */
/** Whose tunnels a map without a street plan is, by its name. */
const belowSettlement = (world: GameWorld, name: string) =>
  world.world.places.find((place) => worldTownBelow(world, place.id)?.name === name)?.id;

/** The party knows of the community behind a map's door from now on. */
function belowFoundPatch(world: GameWorld | null, map: GameDungeonMap, metadata: Record<string, unknown>) {
  const settlement = map.under?.settlementId ?? (world ? belowSettlement(world, map.name) : undefined);
  return settlement ? { gameBelowFound: worldBelowFoundWith(worldBelowFound(metadata), `b-${settlement}`) } : {};
}

/** The tunnels under a town, with the way into whoever lives in them. */
export function townBelowMapWithFolk(input: {
  world: GameWorld;
  metadata: Record<string, unknown>;
  below: WorldTownBelow;
  chatId: string;
  way?: number;
}): GameDungeonMap {
  const { world, metadata, below } = input;
  const folk = worldBelowFolk(world, below.settlementId);
  const tunnels = withBelowGate(
    gameTownBelowMap({
      metadata,
      below,
      seed: gameDungeonSeed(input.chatId, below.name),
      id: crypto.randomUUID(),
      way: input.way,
    }),
    folk,
    !!folk && worldBelowFolkKnown(metadata, folk),
  );
  return withDeepRoadDoors(tunnels, world, below.settlementId);
}

/** A settlement underground, with the doors of the old roads that start in it. */
export function holdMapWithRoads(world: GameWorld, placeId: string, chatId: string): GameDungeonMap | null {
  const place = world.world.places.find((each) => each.id === placeId);
  const map = place && worldHoldMap(world, placeId, gameDungeonSeed(chatId, place.name), crypto.randomUUID());
  return map ? withDeepRoadDoors(map, world, placeId) : null;
}

/** An old road underground from the end that lies at a place (deep-roads.ts). */
export function deepRoadMapFrom(road: WorldDeepRoad, placeId: string, chatId: string): GameDungeonMap {
  const east = road.ends[1].placeId === placeId;
  return worldDeepRoadMap({
    road,
    seed: gameDungeonSeed(chatId, road.name),
    id: crypto.randomUUID(),
    stretch: east ? road.stretches : 1,
    at: east ? 1 : 0,
  });
}

export function createGamePlaces(db: DB) {
  const {
    overworldPlace,
    townOf,
    readTown,
    readTownInterior,
    visitTown,
    readOverworld,
    walkOverworld,
    overworldUseSupplies,
  } = createOverworld(db);

  const bindGameMap = async (input: z.infer<typeof gameRouteMapBindingSchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(input.chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found.", code: "game_chat_missing" });
    if (chat.mode !== "game") {
      return new GameRouteRefusal(400, { error: "Map bindings require a Game chat.", code: "game_mode_required" });
    }
    try {
      const bindingInput = input as UpdateGameMapBindingInput & { chatId: string };
      const updated = await chats.patchMetadata(input.chatId, (metadata) => {
        const definition = parseStoredSpatialDefinition(metadata);
        if (!definition?.enabled) {
          throw Object.assign(new Error("Enable and save the world map before binding Game maps."), {
            code: "spatial_definition_missing",
            statusCode: 409,
          });
        }
        if (
          input.spatialLocationId &&
          !definition.locations.some(
            (location) => location.id === input.spatialLocationId && location.status === "active",
          )
        ) {
          throw Object.assign(new Error("The selected hierarchical location no longer exists."), {
            code: "spatial_location_missing",
            statusCode: 400,
          });
        }
        return updateGameMapBinding(metadata, bindingInput);
      });
      if (!updated) return new GameRouteRefusal(404, { error: "Chat not found.", code: "game_chat_missing" });
      const updatedMetadata = parseMeta(updated.metadata);
      return {
        sessionChat: updated,
        map: updatedMetadata.gameMap as GameMap,
        maps: getGameMapsFromMeta(updatedMetadata),
        activeGameMapId:
          (updatedMetadata.activeGameMapId as string | null) ?? getGameMapId(updatedMetadata.gameMap as GameMap | null),
      };
    } catch (error) {
      if (
        error instanceof Error &&
        "statusCode" in error &&
        typeof error.statusCode === "number" &&
        "code" in error &&
        typeof error.code === "string"
      ) {
        return new GameRouteRefusal(error.statusCode, { error: error.message, code: error.code });
      }
      if (error instanceof GameMapBindingError) {
        return new GameRouteRefusal(400, { error: error.message, code: error.code });
      }
      throw error;
    }
  };

  // The weather where the party is (world-weather.service): read from the world's climate at the party's
  // map cell and the game's clock, so it drifts instead of being rolled fresh. "set" (the scene analyzer,
  // the Game Master) asks for a weather, which is fitted to the place: never snow in a hot desert.
  const updateWeather = async (input: z.infer<typeof gameRouteWeatherUpdateBodySchema>) => {
    const { chatId, action, type, spaceTold, story } = input;
    let location = input.location;
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) throw new Error("Chat not found");
    // On arrival the page may still hold the last place's name; the trip already wrote the new one (recheck 2027-01-02:
    // landing at Solvindris from "Orembrel Derelict" read the derelict's "Calm space" until the next reply).
    // (and the clock move right after it, which still named the last place: recheck 2027-01-02)
    if (action === "arrive" || action === "time") {
      const latest = (await createGameStateStorage(db).getLatest(chatId)) as { location?: string | null } | null;
      if (latest?.location) location = latest.location;
      // a trip is made aboard: nobody is still out on the hull
      if (action === "arrive" && parseMeta(chat.metadata).gameOutside)
        await chats.patchMetadata(chatId, { gameOutside: false });
    }

    const meta = parseMeta(chat.metadata);
    const previous = meta.gameWeather as { type?: string; temperature?: number } | undefined;
    let wanted: WeatherType | null = null;
    if (action === "set" && type) {
      wanted = normalizeWeatherType(type) ?? null;
      if (!wanted) return { changed: false, weather: meta.gameWeather ?? null };
    }
    let weather = await gameWeatherNow(db, chatId, meta, { location, wanted, story });
    // a space weather the prose told counts only out in space (the same words on a planet are a story's, not the sky's)
    const told = spaceTold ? normalizeWeatherType(spaceTold) : null;
    // (and an alien sky's own rain or snow only on a world that has it: "methane snow" on an ice world)
    const alien =
      told && ["rain", "heavy_rain", "storm", "snow", "blizzard"].includes(told) && !!weather.climate?.exotic;
    if (
      told &&
      (weather.climate?.zone === "space" ? !["rain", "heavy_rain", "storm", "snow", "blizzard"].includes(told) : alien)
    ) {
      wanted = told;
      weather = await gameWeatherNow(db, chatId, meta, { location, wanted, story });
    }
    // a reply that had the party outside in a flare or a radiation belt adds to its dose (owner 2027-01-02)
    // (out is read from the player's line and the reply, and stays until they come back in)
    let dose: ReturnType<typeof gameRadiationAfter> = null;
    if (story) {
      const said = (await chats.listMessages(chatId).catch(() => []))
        .filter((message) => message.role === "user")
        .at(-1)?.content;
      const outside = gamePartyOutside(typeof said === "string" ? said : "", story, meta.gameOutside === true);
      if (outside !== (meta.gameOutside === true)) await chats.patchMetadata(chatId, { gameOutside: outside });
      dose = gameRadiationAfter(meta, weather.type, outside);
    }
    let radiation: { stage: number; rose: boolean } | undefined;
    if (dose) {
      const before = gameRadiationStage(gameRadiationNow(meta));
      await chats.patchMetadata(chatId, { gameRadiation: dose });
      const stage = gameRadiationStage(dose.dose);
      radiation = { stage, rose: stage > before };
    }
    const changed =
      !!wanted ||
      previous?.type !== weather.type ||
      Math.abs((previous?.temperature ?? NaN) - weather.temperature) >= 1;
    if (!changed && previous && (previous as { note?: string }).note === weather.note) {
      return { changed: false, weather: meta.gameWeather ?? null, ...(radiation ? { radiation } : {}) };
    }

    // #5076: narrow queued patch so a concurrent metadata write is merged, not clobbered.
    await chats.patchMetadata(chatId, { gameWeather: weather });
    // Also update the game state snapshot so WeatherEffects picks it up
    const gameStateStore = createGameStateStorage(db);
    await updateLatestGameStateWithTrackerLocks(gameStateStore, chatId, {
      weather: weather.type,
      temperature: `${weather.temperature}°C`,
    });
    return { changed, weather, ...(radiation ? { radiation } : {}) };
  };

  const readDungeonMap = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const map = gameDungeonMapFromMetadata(meta);
    // Everybody hostile on the map, for it to draw and walk (owner 2026-12-26: enemies are seen, and touch the party to
    // start a fight).
    const foes = map
      ? await dungeonFoeMarks({
          meta,
          setup: meta.gameSetupConfig as Record<string, unknown> | undefined,
          world: await loadGameWorld(db, chat.id, meta),
          replies: await dungeonSiteReplies(db, chat.id, meta),
        })
      : [];
    return { map, walk: gameDungeonWalkFromMetadata(meta), foes };
  };

  /** Foes the player saw coming have reached the party: it stands where they did, and the fight is with them. */
  const meetDungeonFoes = async (chatId: string, body: { map: string; foe: string; x: number; y: number }) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const held = await partyHeld(db, chatId);
    if (held) return held;
    const before = parseMeta(chat.metadata);
    const marks = await dungeonFoeMarks({
      meta: before,
      setup: before.gameSetupConfig as Record<string, unknown> | undefined,
      world: await loadGameWorld(db, chatId, before),
      replies: await dungeonSiteReplies(db, chatId, before),
    });
    let met: ReturnType<typeof dungeonMetPatch> = null;
    await chats.patchMetadata(chatId, (fresh) => {
      met = dungeonMetPatch(fresh, marks, body);
      return met?.patch ?? {};
    });
    const done = met as ReturnType<typeof dungeonMetPatch>;
    if (!done) return new GameRouteRefusal(409, { error: "Nobody matching that is on this map." });
    return { map: done.map, name: done.name };
  };

  /** The walking dead of a dead city's streets have caught the party (zombie towns, owner 2027-01-02): the fight that
   *  starts next is with them, as with foes who touch the party on a dungeon's map. */
  const meetTownDead = async (chatId: string, body: { n: number; place?: string }) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const held = await partyHeld(db, chatId);
    if (held) return held;
    if (gameDungeonMapFromMetadata(parseMeta(chat.metadata)))
      return new GameRouteRefusal(409, { error: "The party is inside a dungeon map, not in the town streets." });
    await chats.patchMetadata(chatId, () => ({
      gameTownDead: { n: body.n, ...(body.place ? { place: body.place } : {}) },
    }));
    return { n: body.n };
  };

  const walkDungeonMap = async (chatId: string, body: z.infer<typeof gameRouteMapWalkBodySchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    const held = await partyHeld(db, chatId);
    if (held) return held;
    const before = chat ? parseMeta(chat.metadata) : null;
    const worldBefore =
      before && gameDungeonMapFromMetadata(before)?.gate ? await loadGameWorld(db, chatId, before) : null;
    const here =
      before && gameDungeonMapFromMetadata(before)
        ? dungeonSiteHere({
            meta: before,
            setup: before.gameSetupConfig as Record<string, unknown> | undefined,
            world: await loadGameWorld(db, chatId, before),
            replies: await dungeonSiteReplies(db, chatId, before),
          })
        : null;
    let path: Array<{ x: number; y: number }> | null = null;
    let minutes = 0;
    let wandering: { key: string; state: GameDungeonSiteState } | undefined;
    let walk: GameDungeonWalk | undefined;
    let time: GameTime | undefined;
    let map: GameDungeonMap | undefined;
    let step: {
      unlocked: string[];
      found?: string;
      trap?: { area: number; dc: number; what?: string; said?: string };
      /** Somebody new is about: the map's foes are to be asked for again. */
      stirred?: true;
    } = {
      unlocked: [],
    };
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      const kept = gameDungeonMapFromMetadata(fresh);
      if (!kept || kept.id !== body.map) {
        throw Object.assign(new Error("The party is not on that map."), { statusCode: 409 });
      }
      const cells = dungeonFromGameDungeonMap(kept);
      if (kept.at.x === body.x && kept.at.y === body.y) {
        throw Object.assign(new Error("The party is already there."), { statusCode: 400 });
      }
      path = dungeonPath(cells, kept.at, body);
      if (!path) throw Object.assign(new Error("There is no path to that spot."), { statusCode: 400 });
      // A planned building: rooms walked into are seen, keys open locks, a hidden trap stops the walk.
      const walked = kept.hand ? { unlocked: [], ...madeDungeonWalk(kept, path) } : siteWalk(kept, path);
      path = walked.path;
      // Where the walk ends nobody stands: some of who lives here may come through, seen on the map like the rest.
      const end = here && here.key && here.map.id === kept.id ? dungeonAreaNumberAt(kept, walked.map.at) : 0;
      const area = end && !kept.road ? here!.areas.find((each) => each.area === end) : undefined;
      if (area && end !== dungeonAreaNumberAt(kept, kept.at)) {
        const state = dungeonWanderers(
          area,
          here!.areas,
          here!.site,
          here!.setting,
          gameDungeonSitesFromMetadata(fresh)[here!.key] ?? here!.state,
          gameDay(fresh),
          Math.random(),
        );
        if (state) wandering = { key: here!.key, state };
      }
      // Close by a hidden way in, the party notices it.
      const found = kept.gate && gameDungeonNoticesGate(kept, path) ? kept.gate : undefined;
      step = {
        unlocked: walked.unlocked,
        ...(found ? { found: found.name } : {}),
        ...(walked.trap ? { trap: walked.trap } : {}),
        ...(wandering ? { stirred: true } : {}),
      };
      const pending = gameDungeonWalkFromMetadata(fresh);
      const before = pending?.map === kept.id ? pending : undefined;
      const cellsWalked = (before?.cells ?? 0) + path.length;
      minutes = Math.max(0, dungeonWalkMinutes(cellsWalked) - (before?.cells ? before.minutes : 0));
      const unlocked = [...(before?.unlocked ?? []), ...walked.unlocked].slice(-12);
      const harm = walked.trap ? trapHarm(fresh, walked.trap) : null;
      if (harm && step.trap) step.trap = { ...step.trap, said: harm.said };
      const trap = step.trap ?? before?.trap;
      walk = {
        id: crypto.randomUUID(),
        map: kept.id,
        from: pending?.map === kept.id ? pending.from : kept.at,
        to: walked.map.at,
        ...(unlocked.length ? { unlocked } : {}),
        ...(trap ? { trap } : {}),
        ...(found || before?.found ? { found: found?.name ?? before?.found } : {}),
        minutes: Math.min(600, (before?.minutes ?? 0) + minutes),
        cells: cellsWalked,
        // On a map made by hand: its place and every cell walked, for the story's step events.
        ...(kept.hand && kept.place
          ? {
              place: kept.place,
              ...(before?.opened ? { opened: before.opened } : {}),
              ...(before?.did ? { did: before.did } : {}),
              steps: [...(pending?.map === kept.id ? (pending.steps ?? []) : []), ...path!].slice(
                -WORLD_WALK_STEPS_MAX,
              ),
            }
          : {}),
      };
      map = found ? withGateSeen(walked.map, true) : walked.map;
      time = addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), minutes);
      return {
        gameDungeonMap: map,
        gameDungeonWalk: walk,
        // Away again from whoever had reached it.
        gameDungeonMet: null,
        gameTime: time,
        ...(harm?.cards ? { gameCharacterCards: harm.cards } : {}),
        ...(wandering
          ? {
              gameDungeonSites: gameDungeonSitesWith(
                gameDungeonSitesFromMetadata(fresh),
                wandering.key,
                wandering.state,
              ),
            }
          : {}),
        ...madeDungeonPatch(fresh, map, kept),
        ...(found ? belowFoundPatch(worldBefore, kept, fresh) : {}),
      };
    });
    if (!updated || !walk || !time || !map) return new GameRouteRefusal(404, { error: "Chat not found" });
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
      time: formatGameTime(time),
    });
    if (minutes) await passGameInventoryTime(db, chatId, minutes);
    // This walk's own news (the walk record gathers every walk since the last turn): locks it opened, a
    // trap it set off.
    const chatNow = await chats.getById(chatId);
    const metaNow = chatNow ? parseMeta(chatNow.metadata) : null;
    const worldNow = chatNow?.mode === "game" && metaNow ? await loadGameWorld(db, chatId, metaNow) : null;
    const supplied =
      worldNow && metaNow && minutes
        ? await overworldUseSupplies(chatId, metaNow, worldNow, {
            awayMinutes: minutes,
            darkMinutes: /^(cave|dungeon|mine)/.test(map.set) ? minutes : 0,
          })
        : null;
    return { map, walk, path, minutes, time, formatted: formatGameTime(time), step, supplies: supplied?.lines ?? [] };
  };

  const leaveDungeonMap = async (chatId: string, body: z.infer<typeof gameRouteMapLeaveBodySchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    const world = chat?.mode === "game" ? await loadGameWorld(db, chatId, parseMeta(chat.metadata)) : null;
    if (world && gameDungeonMapFromMetadata(parseMeta(chat?.metadata))?.road)
      return leaveDeepRoad(chatId, body.map, world);
    let left: string | undefined;
    let tunnels: GameDungeonMap | undefined;
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      const kept = gameDungeonMapFromMetadata(fresh);
      if (!kept || kept.id !== body.map) {
        throw Object.assign(new Error("The party is not on that map."), { statusCode: 409 });
      }
      if (!gameDungeonOnWayOut(kept)) {
        throw Object.assign(new Error("The party is not at the exit."), { statusCode: 400 });
      }
      left = kept.name;
      // Out of where people live down there, the party stands in the tunnels again, at their door.
      const below = kept.lived && world ? worldTownBelow(world, kept.lived.settlementId) : null;
      if (below && world) {
        const back = townBelowMapWithFolk({ world, metadata: fresh, below, chatId });
        tunnels = back.gate ? { ...withGateSeen(back, true), at: { x: back.gate.x, y: back.gate.y } } : back;
        return { gameDungeonMap: tunnels, gameDungeonWalk: null, gameDungeonLeft: kept.name };
      }
      // Out of the tunnels under a town, the party stands where this ladder comes up.
      const up = gameTownBelowWayUp(kept);
      return {
        ...(up ? { gameTownHd2dSpots: worldTownHd2dSpotsWith(worldTownHd2dSpotsFromMetadata(fresh), up) } : {}),
        gameDungeonMap: null,
        // What was opened or stepped on in there is still to be told.
        gameDungeonWalk: kept.hand ? (fresh.gameDungeonWalk ?? null) : null,
        gameDungeonLeft: kept.name,
        ...worldViewOutOf(world, kept.name, fresh),
      };
    });
    if (!updated || !left) return new GameRouteRefusal(404, { error: "Chat not found" });
    return { left, ...(tunnels ? { map: tunnels } : {}) };
  };

  // ── The old roads underground (deep-roads.ts) ──
  /** What the way from one stretch to the next takes, and from the last one up to the place at its end. */
  const roadStretchMinutes = (road: WorldDeepRoad) => Math.round((road.days * 24 * 60) / road.stretches);
  const roadTime = (fresh: Record<string, unknown>, minutes: number) => ({
    gameTime: addMinutes((fresh.gameTime as GameTime) ?? createInitialTime(), minutes),
  });
  /** The rest of what days in the dark do: food and light used, food gone stale, the header's clock. */
  const passRoadTime = async (chatId: string, world: GameWorld, minutes: number, location?: string) => {
    const meta = parseMeta((await createChatsStorage(db).getById(chatId))?.metadata);
    await updateLatestGameStateWithTrackerLocks(createGameStateStorage(db), chatId, {
      time: formatGameTime((meta.gameTime as GameTime) ?? createInitialTime()),
      ...(location ? { location } : {}),
    });
    await passGameInventoryTime(db, chatId, minutes);
    await overworldUseSupplies(chatId, meta, world, { awayMinutes: minutes, darkMinutes: minutes });
  };
  /** Off the road at one of its ends: back where the party set out, or days later in the place at the other end. */
  const leaveDeepRoad = async (chatId: string, mapId: string, started: GameWorld) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    const meta = parseMeta(chat?.metadata);
    const kept = gameDungeonMapFromMetadata(meta);
    const at = kept?.id === mapId ? gameDungeonRoadEnd(kept) : null;
    const road = worldDeepRoads(started).find((each) => each.name === kept?.name);
    if (!kept || at === null || !road) return new GameRouteRefusal(400, { error: "There is no exit here." });
    const { here, walk } = await overworldPlace(chatId, meta, started);
    const end = road.ends[at];
    const back = !!end.placeId && end.placeId === here;
    // A place no map had, come into from below: it is found.
    const secret = end.placeId ? undefined : worldHiddenHoldNamed(started, end.name);
    if (secret) {
      const message = (await chats.listMessages(chatId)).at(-1)?.id;
      if (!message) return new GameRouteRefusal(409, { error: "The party can't leave from here yet." });
      await chats.patchMetadata(chatId, (fresh) => ({
        gameWorld: {
          ...(fresh.gameWorld as object),
          dungeons: worldStoryDungeonsWith(
            (fresh.gameWorld as { dungeons?: WorldStoryDungeon[] } | undefined)?.dungeons ?? [],
            [{ ...worldHoldFound(secret), ...(started.mapId ? { map: started.mapId } : {}), message, chat: chatId }],
          ),
        },
      }));
    }
    const world = secret
      ? ((await loadGameWorld(db, chatId, parseMeta((await chats.getById(chatId))?.metadata))) ?? started)
      : started;
    const place = world.world.places.find((each) => each.name === end.name && each.rank !== undefined);
    if (!place) return new GameRouteRefusal(409, { error: "This exit is blocked." });
    const minutes = back ? 0 : roadStretchMinutes(road);
    let map: GameDungeonMap | undefined;
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      if (gameDungeonMapFromMetadata(fresh)?.id !== mapId)
        throw Object.assign(new Error("The party is not on that map."), { statusCode: 409 });
      const below = place.hold ? null : worldTownBelow(world, place.id);
      const inside = place.hold
        ? { ...holdMapWithRoads(world, place.id, chatId)!, style: place.hold.style, place: place.id }
        : below
          ? townBelowMapWithFolk({ world, metadata: fresh, below, chatId })
          : null;
      const door = inside?.roads?.find((each) => each.name === road.name);
      map = inside && door ? { ...inside, at: { x: door.x, y: door.y } } : (inside ?? undefined);
      const arrived: WorldWalk = {
        id: crypto.randomUUID(),
        from: walk?.from ?? here ?? place.id,
        to: place.id,
        days: Math.round(((walk?.days ?? 0) + road.days) * 100) / 100,
        ways: walk?.ways ?? [],
        by: `came all the way under the ground by the ${road.name} and up into ${map?.name ?? place.name}`.slice(
          0,
          240,
        ),
      };
      return {
        gameDungeonMap: map ?? null,
        gameDungeonWalk: null,
        gameDungeonLeft: kept.name,
        ...(map ? { gameDungeonView: "map" } : {}),
        ...(back ? {} : { gameWorldWalk: arrived, gameWorldAt: null, ...roadTime(fresh, minutes) }),
      };
    });
    if (!updated) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (minutes) await passRoadTime(chatId, world, minutes, place.name);
    return { left: kept.name, ...(map ? { map } : {}) };
  };

  // The party takes the stairs it stands on (owner 2026-11-13: separate maps per floor): the way down to the
  // next floor, at its way in; the way up to the floor above, at its way down. Each floor is laid out again
  // from the place's seed, the same every time.
  const takeDungeonStairs = async (chatId: string, body: { map: string }) => {
    const chats = createChatsStorage(db);
    const before = parseMeta((await chats.getById(chatId))?.metadata);
    const world = gameDungeonMapFromMetadata(before)?.road ? await loadGameWorld(db, chatId, before) : null;
    let minutes = 0;
    let map: GameDungeonMap | undefined;
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      const kept = gameDungeonMapFromMetadata(fresh);
      if (!kept || kept.id !== body.map) {
        throw Object.assign(new Error("The party is not on that map."), { statusCode: 409 });
      }
      // A planned building: the link the party stands on, to its level, at the link back.
      const link = gameDungeonLinkAt(kept);
      const level = link ? gameDungeonPlannedLevel(kept, link.level, crypto.randomUUID()) : null;
      if (level) {
        map = level;
        return { gameDungeonMap: map, gameDungeonWalk: null };
      }
      const floor = kept.floor ?? 1;
      const down = gameDungeonOnWayDown(kept);
      if ((!down && !gameDungeonOnWayUp(kept)) || kept.siteSeed === undefined || !kept.floors) {
        throw Object.assign(new Error("There are no stairs here."), { statusCode: 400 });
      }
      const road = kept.road && world ? worldDeepRoads(world).find((each) => each.name === kept.name) : undefined;
      if (kept.road) {
        if (!road) throw Object.assign(new Error("There is no road onward from here."), { statusCode: 409 });
        map = worldDeepRoadMap({
          road,
          seed: kept.siteSeed,
          id: crypto.randomUUID(),
          stretch: down ? floor + 1 : floor - 1,
          at: down ? 0 : 1,
        });
        minutes = roadStretchMinutes(road);
        return { gameDungeonMap: map, gameDungeonWalk: null, ...roadTime(fresh, minutes) };
      }
      const next = gameDungeonMapForFloor({
        setId: kept.set,
        name: kept.name,
        siteSeed: kept.siteSeed,
        floor: down ? floor + 1 : floor - 1,
        floors: kept.floors,
        id: crypto.randomUUID(),
      });
      map = {
        ...next,
        ...(kept.place ? { place: kept.place } : {}),
        ...(kept.style ? { style: kept.style } : {}),
        // Up, the party comes out at the way down of the floor above.
        ...(!down && next.down ? { at: next.down } : {}),
      };
      return { gameDungeonMap: map, gameDungeonWalk: null };
    });
    if (!updated || !map) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (world && minutes) await passRoadTime(chatId, world, minutes);
    return { map };
  };

  const enterDungeonMap = async (chatId: string, body: z.infer<typeof gameRouteMapEnterBodySchema>) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!world) return new GameRouteRefusal(400, { error: "This game has no world." });
    if (body.road) {
      let onto: GameDungeonMap | undefined;
      const updated = await chats.patchMetadata(chatId, (fresh) => {
        const kept = gameDungeonMapFromMetadata(fresh);
        const door = kept && gameDungeonRoadAt(kept);
        const from = kept?.under?.settlementId ?? kept?.lived?.settlementId;
        const road = from && door ? worldDeepRoadsAt(world, from).find((each) => each.name === door.name) : undefined;
        if (!road) return {};
        onto = deepRoadMapFrom(road, from!, chatId);
        return { gameDungeonMap: onto, gameDungeonWalk: null, gameDungeonLeft: null, gameDungeonView: "map" };
      });
      return updated && onto ? { map: onto } : new GameRouteRefusal(400, { error: "There is no road here." });
    }
    if (body.gate) {
      const refusal = new GameRouteRefusal(400, { error: "There is no door here." });
      let home: GameDungeonMap | undefined;
      const updated = await chats.patchMetadata(chatId, (fresh) => {
        const tunnels = gameDungeonMapFromMetadata(fresh);
        const folk =
          tunnels && gameDungeonAtGate(tunnels)
            ? worldBelowFolk(world, tunnels.under?.settlementId ?? belowSettlement(world, tunnels.name))
            : null;
        if (!folk) return {};
        home = worldBelowFolkMap(folk, gameDungeonSeed(chatId, folk.name), crypto.randomUUID());
        return { gameDungeonMap: home, gameDungeonWalk: null, gameDungeonLeft: null, gameDungeonView: "map" };
      });
      return updated && home ? { map: home } : refusal;
    }
    // A site out in the world (design-game-overworld-sites.md): the one the party is at on the overworld.
    // Else a building in the town the party is in, where it stands.
    let building: { id: string; placeId?: string; name?: string } | undefined;
    let placeKey: string | undefined;
    let below: WorldTownBelow | null = null;
    if (body.below) {
      const found = await townOf(chatId, meta, world);
      below = worldTownBelow(world, found?.town.settlementId);
      if (!below) return new GameRouteRefusal(400, { error: "There is no way down here." });
      building = { id: below.settlementId, name: below.name };
    } else if (body.place) {
      const { here, locks } = await overworldPlace(chatId, meta, world);
      if (
        here !== body.place ||
        (!worldIsSite(world, body.place) && !world.world.places.some((each) => each.id === body.place && each.hold))
      )
        return new GameRouteRefusal(400, { error: "The party is not there." });
      if (locks.has(body.place)) return new GameRouteRefusal(400, { error: "The party cannot enter that place yet." });
      building = { id: body.place, placeId: body.place };
      placeKey = body.place;
    } else {
      const found = await townOf(chatId, meta, world);
      if (!found) return new GameRouteRefusal(400, { error: "The party is not in a town." });
      if (found.at !== body.at) return new GameRouteRefusal(400, { error: "The party is not there." });
      building = found.town.buildings.find((each) => each.id === body.at);
      placeKey = building?.placeId ?? `${found.town.settlementId}:${building?.id}`;
    }
    const place = building?.placeId ? world.world.places.find((each) => each.id === building.placeId) : undefined;
    const name = building?.name ?? place?.name;
    const family = worldKitArtFamily(gameWorldKitFromMetadata(meta) ?? undefined);
    // A map made for the place by hand is the one gone down into; else one laid out
    // from its name, for a place whose words say it is one to go down into.
    const hand = building?.placeId ? worldPlaceMap(world, building.placeId) : null;
    // A settlement underground is a map of its own, with its people in it.
    const settled = place?.hold && place.rank !== undefined ? place : undefined;
    const set = settled
      ? dungeonSetFor(undefined, family, worldHoldSet(settled.hold!.style))
      : below
        ? dungeonSetFor(undefined, family, below.set)
        : building && name
          ? place?.dungeon
            ? namedDungeonSet({ name, ...place.dungeon }, family)
            : (dungeonSetForPlace({ name, tags: place?.tags }, family) ??
              (hand ? dungeonSetForHandMap({ name, tags: place?.tags }, family) : null))
          : null;
    if (!building || !name || !set) return new GameRouteRefusal(400, { error: "There is no way down here." });
    let map: GameDungeonMap | undefined;
    // A building laid out to a plan reads its fate and land from the world, and its traps from the rules.
    const planContext = await dungeonPlanContext({ world, meta, name, placeId: building.placeId });
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      const current = gameDungeonMapFromMetadata(fresh);
      // (what lies under a town is known by its name, as the Game Master opens it)
      if (current && (placeKey ? current.place === placeKey : current.name.toLowerCase() === name.toLowerCase())) {
        map = current;
        return { gameDungeonView: "map" };
      }
      // Another map the party is on (one the Game Master opened) is never thrown away for this one.
      if (current)
        throw Object.assign(new Error("The party is on another map. Leave that map first."), { statusCode: 409 });
      if (hand) {
        // A hand-made map the game cannot keep (made for a later Engine) is never half kept.
        const kept = madeDungeonMap(world, fresh, building.placeId!, { name, set, key: placeKey ?? building.id });
        if (!kept) throw Object.assign(new Error("This place's map can't be read."), { statusCode: 400 });
        map = kept;
      } else {
        // Its first floor; a place deeper than one floor has its way down (owner 2026-11-13).
        map = {
          ...(settled
            ? holdMapWithRoads(world, settled.id, chatId)!
            : below
              ? townBelowMapWithFolk({ world, metadata: fresh, below, chatId, way: body.way })
              : gameDungeonSiteMap({
                  setId: set.id,
                  name,
                  siteSeed: gameDungeonSeed(chatId, name),
                  id: crypto.randomUUID(),
                  ...planContext,
                })),
          ...(place?.hold ? { style: place.hold.style } : {}),
          ...(placeKey ? { place: placeKey } : {}),
        };
      }
      return { gameDungeonMap: map, gameDungeonWalk: null, gameDungeonLeft: null, gameDungeonView: "map" };
    });
    if (!updated || !map) return new GameRouteRefusal(404, { error: "Chat not found" });
    return { map };
  };

  return {
    bindGameMap,
    updateWeather,
    readTown,
    readTownInterior,
    visitTown,
    readDungeonMap,
    walkDungeonMap,
    meetDungeonFoes,
    meetTownDead,
    leaveDungeonMap,
    takeDungeonStairs,
    enterDungeonMap,
    readOverworld,
    walkOverworld,
  };
}

import { createOverworld } from "./overworld.service.js";
