// The picture behind a fight, from the background library: one made for an earlier fight in a similar place, or a
// background of the user's that shows this one, in the story's weather and at its time of day. Only where neither is
// there does the game have a new one painted (game-assets.service.ts), which is kept in the same library.
import { z } from "zod";
import {
  backgroundTimeOfDay,
  gameArtFamily,
  resolveGameSetupArtStylePrompt,
  sceneShelter,
  type BackgroundTimeOfDay,
  type gameRouteFightPictureSchema,
} from "@marinara-engine/shared";

import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { isRecord, trimmedStringOrEmpty } from "../../utils/large-json.js";
import { reuseLibraryBackgroundByLooking } from "../generation/background-reuse-by-looking.js";
import { searchLibraryBackgroundsByPicture } from "../generation/background-picture-ranking.js";
import { matchLibraryBackgroundForPlace, readBackgroundLibrary } from "../generation/illustrator-background-reuse.js";
import { resolveImageConnectionFallback } from "../generation/media-connection-fallback.js";
import { imageConnectionTakesReferencePicture } from "../image/image-generation.js";
import { resolveConnectionImageDefaults, resolveConnectionImageQuality } from "../image/image-generation-defaults.js";
import { loadImageGenerationUserSettings } from "../image/image-generation-settings.js";
import { lorebookSimilarityBaseline, SEMANTIC_CALIBRATION_TEXTS } from "../lorebook/embeddings.js";
import { embedMemoryRecallTexts } from "../memory-recall.js";
import { resolveDefaultEmbeddingSource } from "../memory-recall-embedding.js";
import { createAgentsStorage } from "../storage/agents.storage.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createConnectionsStorage } from "../storage/connections.storage.js";
import { createGameStateStorage } from "../storage/game-state.storage.js";
import { createPromptOverridesStorage } from "../storage/prompt-overrides.storage.js";
import { readChatBackgroundIndex } from "./chat-background-indexes.js";
import {
  fightPictureTags,
  fightPlaceText,
  keptFightPictures,
  matchFightPicture,
  type FightPlace,
  type KeptFightPicture,
  type PlaceMeanings,
} from "./fight-picture-match.js";
import {
  chatBackgroundPainted,
  generateChatBackgroundWeatherVersion,
  planChatBackgroundVersion,
} from "./game-asset-generation.js";
import { parseMeta } from "./game-chat-records.js";
import { GAME_ASSET_GENERATION_TIMEOUT_MS, type ResponseAbortSignal } from "./game-generation-runtime.js";
import { resolveGameImageConnectionId } from "./game-image-prompts.js";

/** No sky is seen from these, and no hour of the day. */
const UNDERGROUND = new Set(["cave", "dungeon"]);
/** The hour is seen through a window here, the weather hardly. */
const UNDER_ROOF = new Set(["mansion", "spaceship"]);

const artFamilyOf = (meta: Record<string, unknown>) => gameArtFamily(meta) ?? "any";

/** Where a fight is, with the place the game keeps for the story where the fight itself names none. */
const fightPlaceNow = (where: FightPlace, location: string | null | undefined): FightPlace =>
  where.place?.trim() || !location?.trim() ? where : { ...where, place: location.trim().slice(0, 200) };

/** The hour and the weather a fight has: the game's own clock and sky, which a story's tracker can lag behind (a fight in
 *  the rain was painted under a clear moon, playtest 2026-12-29). */
export function fightSky(
  meta: Record<string, unknown>,
  state: { time?: string | null; weather?: string | null } | null | undefined,
) {
  const clock = isRecord(meta.gameTime) ? meta.gameTime : {};
  const sky = isRecord(meta.gameWeather) ? trimmedStringOrEmpty(meta.gameWeather.type) : "";
  const { hour, minute } = clock;
  return {
    time:
      typeof hour === "number" && typeof minute === "number"
        ? `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
        : (state?.time ?? null),
    weather: sky || (state?.weather ?? null),
  };
}

/** What a new fight picture is called in the library and found by. A night picture is a file of its own, for games whose
 *  image connection can't repaint the one made by day. */
export function newFightPicture(
  meta: Record<string, unknown>,
  told: FightPlace,
  state: { location?: string | null; time?: string | null } | null | undefined,
) {
  const where = fightPlaceNow(told, state?.location);
  const family = artFamilyOf(meta);
  const night = !UNDERGROUND.has(where.kind ?? "") && backgroundTimeOfDay(fightSky(meta, state).time) === "night";
  return {
    locationSlug: ["battlefield", family, where.place || where.kind || "", ...where.marks, night ? "night" : ""]
      .filter(Boolean)
      .join(" "),
    tags: fightPictureTags(where, family),
  };
}

/** Vectors of what kept pictures were painted from, by embedding space: a place is told once and read for every fight. */
const meaningsKept = new Map<string, Map<string, number[]>>();
const MEANINGS_MOST = 60;

async function placeMeanings(
  db: DB,
  where: FightPlace,
  kept: readonly KeptFightPicture[],
  signal: AbortSignal,
): Promise<PlaceMeanings | null> {
  const source = await resolveDefaultEmbeddingSource(db).catch(() => null);
  if (!source || !kept.length) return null;
  const space = source.spaceId ?? `label:${source.label}`;
  const known = meaningsKept.get(space) ?? new Map<string, number[]>();
  meaningsKept.set(space, known);
  const pictures = kept.slice(-MEANINGS_MOST);
  const texts = [
    fightPlaceText(where),
    ...SEMANTIC_CALIBRATION_TEXTS,
    ...pictures.map((one) => one.scene || one.tags.join(", ")),
  ];
  const asked = [...new Set(texts)].filter((text) => !known.has(text));
  const vectors = await embedMemoryRecallTexts(asked, { embeddingSource: source, signal });
  asked.forEach((text, at) => {
    const vector = vectors[at];
    if (vector) known.set(text, vector);
  });
  const wanted = known.get(texts[0]!);
  if (!wanted) return null;
  return {
    wanted,
    kept: new Map(
      pictures.flatMap((one) => {
        const vector = known.get(one.scene || one.tags.join(", "));
        return vector ? [[one.filename, vector] as const] : [];
      }),
    ),
    floor: lorebookSimilarityBaseline(
      SEMANTIC_CALIBRATION_TEXTS.flatMap((text) => {
        const vector = known.get(text);
        return vector ? [vector] : [];
      }),
    ),
  };
}

export type FightPictureFound = {
  /** The picture to show now, or null: none fits, and a new one has to be made. */
  filename: string | null;
  /** It shows other weather or another time of day, and a version for this one can be made (`make`). */
  versionWaits?: true;
};

export function createFightPictures(db: DB) {
  /** The library's own: a picture named after this place, else one that shows it. */
  const fromLibrary = async (
    where: FightPlace,
    library: Awaited<ReturnType<typeof readBackgroundLibrary>>,
    signal: AbortSignal,
  ): Promise<string | null> => {
    const others = library.filter((one) => !one.tags?.includes("battlefield"));
    if (!others.length) return null;
    const named = matchLibraryBackgroundForPlace(where.place, others);
    if (named) return named;
    const told = [where.place, ...where.marks, where.kind].filter(Boolean).join(", ");
    if (!told) return null;
    const looked = await reuseLibraryBackgroundByLooking(db, told, others, signal);
    if (looked) return looked;
    // Without a place of its own there is only the kind to go by, which a picture of anything may show.
    if (!where.place) return null;
    const shown = await searchLibraryBackgroundsByPicture(db, told);
    return shown.find((one) => others.some((other) => other.filename === one.filename))?.filename ?? null;
  };

  const find = async (
    input: z.infer<typeof gameRouteFightPictureSchema>,
    abortSignal: ResponseAbortSignal,
  ): Promise<FightPictureFound> => {
    const signal = abortSignal(GAME_ASSET_GENERATION_TIMEOUT_MS, "Fight picture");
    const chat = await createChatsStorage(db).getById(input.chatId);
    if (!chat) throw new Error("Chat not found");
    const meta = parseMeta(chat.metadata);
    const state = await createGameStateStorage(db)
      .getLatest(input.chatId)
      .catch(() => null);
    const { chatId: _chat, make, ...told } = input;
    const where = fightPlaceNow(told, state?.location);
    const sky = fightSky(meta, state);
    const underground = UNDERGROUND.has(where.kind ?? "");
    const time: BackgroundTimeOfDay | "" = underground ? "" : backgroundTimeOfDay(sky.time);
    const library = await readBackgroundLibrary();
    const scenes = await readChatBackgroundIndex("backgrounds/scenes.json");
    const kept = keptFightPictures(library, artFamilyOf(meta)).map((one) => ({
      filename: one.filename,
      tags: one.tags ?? [],
      scene: scenes[one.filename]?.prompt ?? "",
      time: scenes[one.filename]?.time ?? "",
    }));
    const meanings = await placeMeanings(db, where, kept, signal).catch((error: unknown) => {
      if (signal.aborted) throw error;
      logger.warn(error, "[game/fight-picture] Could not compare places by meaning; comparing their words");
      return null;
    });
    const base =
      matchFightPicture(where, time, kept, meanings) ??
      (await fromLibrary(where, library, signal).catch((error: unknown) => {
        if (signal.aborted) throw error;
        logger.warn(error, "[game/fight-picture] Could not look through the background library");
        return null;
      }));
    if (!base) return { filename: null };

    const roofed =
      underground ||
      UNDER_ROOF.has(where.kind ?? "") ||
      sceneShelter([where.place, state?.location].filter(Boolean).join(", ")) === "indoors";
    const plan = await planChatBackgroundVersion(base, {
      weather: roofed || meta.gameFightPictureWeather === false ? null : sky.weather,
      time: underground || meta.gameFightPictureTime === false ? null : sky.time,
    });
    if (plan.kind === "keep") return { filename: base };
    if (plan.kind === "switch") return { filename: plan.filename };

    const imageConnectionId = meta.enableSpriteGeneration
      ? await resolveGameImageConnectionId(meta, createAgentsStorage(db))
      : null;
    const connections = createConnectionsStorage(db);
    const connection = imageConnectionId ? await connections.getWithKey(imageConnectionId) : null;
    if (!connection) return { filename: base };
    const imgSource = connection.imageGenerationSource || connection.model || "";
    const imgService = connection.imageService || imgSource;
    const imgBaseUrl = connection.baseUrl || "https://image.pollinations.ai";
    const imgModel = connection.model || "";
    if (
      !imageConnectionTakesReferencePicture({
        source: imgSource,
        baseUrl: imgBaseUrl,
        serviceHint: imgService,
        model: imgModel,
        comfyWorkflow: connection.comfyuiWorkflow || undefined,
      })
    ) {
      // It can't repaint one, so night and day are two pictures, and anything finer keeps the one there is.
      const painted = await chatBackgroundPainted(base);
      return { filename: plan.time && (plan.time === "night") !== (painted.time === "night") ? null : base };
    }
    if (!make) return { filename: base, versionWaits: true };

    const settings = await loadImageGenerationUserSettings(db);
    const setup = isRecord(meta.gameSetupConfig) ? meta.gameSetupConfig : {};
    const made = await generateChatBackgroundWeatherVersion({
      chatId: input.chatId,
      locationSlug: plan.baseFilename,
      sceneDescription: plan.scenePrompt || fightPlaceText(where) || "the same place",
      baseFilename: plan.baseFilename,
      version: plan.version,
      time: plan.time,
      shelter: roofed ? "indoors" : "outdoors",
      scenePrompt: plan.scenePrompt,
      genre: trimmedStringOrEmpty(setup.genre) || undefined,
      setting: trimmedStringOrEmpty(setup.setting) || undefined,
      artStyle: resolveGameSetupArtStylePrompt(setup) || undefined,
      reason: "",
      tags: [],
      sourceMode: "game",
      imgModel,
      imgBaseUrl,
      imgApiKey: connection.apiKey || "",
      imgSource,
      imgService,
      imgEndpointId: connection.imageEndpointId || undefined,
      imgComfyWorkflow: connection.comfyuiWorkflow || undefined,
      imgDefaults: resolveConnectionImageDefaults(connection),
      imgQuality: resolveConnectionImageQuality(connection),
      imgFallback: await resolveImageConnectionFallback(connections, connection.id),
      styleProfiles: settings.styleProfiles,
      styleProfileId:
        trimmedStringOrEmpty(setup.imageStyleProfileId) || trimmedStringOrEmpty(meta.imageStyleProfileId) || null,
      promptOverridesStorage: createPromptOverridesStorage(db),
      size: settings.background,
      preserveFullScenePrompt: true,
      providerReadyPrompt: true,
      omitProfileStyleText: true,
      omitProfileSubjectTags: true,
      signal,
    });
    return { filename: made ?? base };
  };

  return { find };
}
