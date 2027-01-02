// Game: the world wizard's model calls (#10605): a setting kit, a world's brief and the places the player's lore
// states. Creation also fills an empty name pool before the world snapshot is stored.
import {
  checkWorldBrief,
  extractLeadingThinkingBlocks,
  isJsonRecord,
  worldBriefWithLorePeople,
  gameRouteWorldCanonReadSchema,
  gameRouteWorldKitWriteSchema,
  WORLD_BRIEF_LIMITS,
  type GameSetupConfig,
  type WorldBrief,
} from "@marinara-engine/shared";
import { z } from "zod";
import { getChatGenerationTimeoutMs } from "../../config/runtime-config.js";
import type { DB } from "../../db/connection.js";
import { logDebugOverride, logger } from "../../lib/logger.js";
import { clampGenerationMaxOutputTokens } from "../generation/output-token-limits.js";
import type { ChatCompletionResult, ChatMessage, ChatOptions } from "../llm/base-provider.js";
import { createConnectionsStorage } from "../storage/connections.storage.js";
import { createLorebooksStorage } from "../storage/lorebooks.storage.js";
import { parseJSON, parseMeta } from "./game-chat-records.js";
import { loadGameWorld, saveGameWorldBrief } from "./game-world.service.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import {
  createGameMainProvider,
  GAME_SETUP_DEFAULT_OUTPUT_TOKENS,
  gameGenOptions,
  mergeStoredGenerationParameters,
  resolveConnection,
  runGameChatComplete,
  type ResponseAbortSignal,
} from "./game-generation-runtime.js";
import { GameRouteRefusal } from "./game-request-results.js";
import { formatInitialGameGmConnectionError } from "./initial-game-setup.js";
import {
  buildWorldBriefPrompt,
  buildWorldCanonPrompt,
  buildWorldPlaceNamesPrompt,
  loreBatches,
  mergeWorldCanon,
  readWrittenWorldBrief,
  worldBriefRepairPrompt,
} from "./world-brief-writer.js";
import {
  WORLD_PARTS,
  buildWorldPartPrompt,
  readWrittenWorldPart,
  worldPartRepairPrompt,
  type WorldPartInput,
} from "./world-part-writer.js";
import { buildWorldKitWritingPrompt, readWrittenWorldKit, worldKitRepairPrompt } from "./world-kit-writer.js";

/** What a maker's page sends to have a part of its world written: `edits` and `story` are its own, saved or not. */
export const worldPartWriteSchema = z.object({
  part: z.enum(WORLD_PARTS),
  ask: z.string().trim().min(1).max(4000),
  place: z.string().min(1).max(16).optional(),
  edits: z.unknown().optional(),
  story: z.unknown().optional(),
  connectionId: z.string().min(1).optional(),
  language: z.string().max(100).optional(),
});
import { userMessageWithTexts } from "../generation/prompt-texts.js";

/** At most this many lore batches are read for one world; the wizard is told how many entries were left. */
const WORLD_CANON_MAX_BATCHES = 8;

export function createWorldWriting(db: DB) {
  /**
   * One worldgen model call (kits, briefs and canon): the prompt, the reply read as JSON and
   * checked, and, when it does not hold together, the reasons sent back once. A failed connection is
   * answered the way world setup answers it. The prompt and reply are logged in debug mode. A closed
   * request still stops the call: the wizard's drafts are saved nowhere.
   */
  const askWorldModel = async <T>(args: {
    abortSignal: ResponseAbortSignal;
    connectionId?: string;
    debugMode?: boolean;
    /** The route, for the log: "world-kit". */
    route: string;
    /** The watchdog's name for the call: "Setting kit". */
    title: string;
    /** `texts` are the parts of `user` that give way when the window is too small for all of it. */
    prompt: { system: string; user: string; texts?: string[] };
    notJson: string;
    read: (data: unknown) => { ok: true; value: T } | { ok: false; issues: string[] };
    repair: (issues: string[]) => string;
    /** Room for the reply; a brief with its name lists needs more than a kit. */
    maxTokens?: number;
    attempts?: number;
    /** The game's own generation settings, over the connection's (`gameRouteWorldKitWriteSchema`). */
    generationParameters?: unknown;
  }): Promise<{ ok: true; value: T } | { ok: false; status: number; error?: string; issues: string[] }> => {
    const debugLog = (message: string, ...rest: any[]) =>
      logDebugOverride(args.debugMode === true || process.env.DEBUG_AGENTS === "true", message, ...rest);
    const connections = createConnectionsStorage(db);
    const {
      conn,
      baseUrl,
      defaultGenerationParameters: connectionParameters,
    } = await resolveConnection(connections, args.connectionId, null);
    // The setup's reasoning effort, not the connection's, as world setup itself sends it.
    const defaultGenerationParameters = mergeStoredGenerationParameters(
      connectionParameters,
      args.generationParameters,
    );
    const provider = await createGameMainProvider(connections, conn, baseUrl);
    const messages: ChatMessage[] = [
      { role: "system", content: args.prompt.system },
      userMessageWithTexts(args.prompt.user, args.prompt.texts ?? []),
    ];
    const overrides: Partial<ChatOptions> = {
      temperature: 0.7,
      maxTokens: clampGenerationMaxOutputTokens({
        provider: conn.provider,
        model: conn.model,
        maxTokens: args.maxTokens ?? 8192,
        maxTokensOverride: conn.maxTokensOverride,
      }),
      signal: args.abortSignal(getChatGenerationTimeoutMs(), args.title),
    };
    if (!defaultGenerationParameters?.reasoningEffort) {
      overrides.reasoningEffort = undefined;
      overrides.enableThinking = false;
    }
    const options = gameGenOptions(conn.model, overrides, defaultGenerationParameters, conn.provider);
    let issues: string[] = [];
    for (let attempt = 1; attempt <= (args.attempts ?? 2); attempt++) {
      for (const message of messages) {
        debugLog(`[game/${args.route}] [%s] (%d chars):\n%s`, message.role, message.content.length, message.content);
      }
      let result: ChatCompletionResult;
      try {
        result = await runGameChatComplete(
          provider,
          messages,
          options,
          attempt === 1 ? args.title : `${args.title} retry`,
        );
      } catch (error) {
        const failure = formatInitialGameGmConnectionError(error);
        logger.warn(error, "[game/%s] GM connection failed", args.route);
        return { ok: false, status: failure.statusCode, error: failure.message, issues: [] };
      }
      const text = extractLeadingThinkingBlocks(
        result.content ?? "",
        defaultGenerationParameters?.customThinkingTags,
      ).content;
      debugLog(`[game/${args.route}] Response (%d chars):\n%s`, text.length, text);
      let data: unknown = null;
      try {
        data = parseJSON(text);
      } catch {
        /* refused below */
      }
      const read = data === null ? { ok: false as const, issues: [args.notJson] } : args.read(data);
      if (read.ok) return read;
      issues = read.issues;
      logger.warn("[game/%s] Refused on attempt %d: %s", args.route, attempt, issues.join("; "));
      messages.push({ role: "assistant", content: text }, { role: "user", content: args.repair(issues) });
    }
    return { ok: false, status: 422, issues };
  };

  // The model writes a setting kit from the player's own setting. Nothing is stored:
  // the kit goes back to the wizard, where the player can change any word before the game starts.
  // A kit that does not hold together is sent back once with the reasons, then refused with them.
  const writeWorldKit = async (
    input: z.infer<typeof gameRouteWorldKitWriteSchema>,
    abortSignal: ResponseAbortSignal,
  ) => {
    const written = await askWorldModel({
      abortSignal,
      connectionId: input.connectionId,
      debugMode: input.debugMode,
      generationParameters: input.generationParameters,
      route: "world-kit",
      title: "Setting kit",
      prompt: buildWorldKitWritingPrompt(input),
      notJson: "kit: The reply was not JSON",
      read: (data) => {
        const read = readWrittenWorldKit(data);
        return read.ok ? { ok: true, value: read.kit } : read;
      },
      repair: worldKitRepairPrompt,
    });
    if (written.ok) return { kit: written.value };
    return new GameRouteRefusal(written.status, {
      error: written.error ?? "The model could not write a valid setting kit.",
      issues: written.issues,
    });
  };

  // The model writes a world's brief: what exists, in the kit's words, around the
  // places read from the player's lore, which it keeps exactly. Nothing is stored here either: the
  // wizard previews the compiled world and the brief is stored with the game.
  const writeWorldBrief = async (sent: z.infer<typeof worldBriefWriteSchema>, abortSignal: ResponseAbortSignal) => {
    // A setting in a real place is written on the real Earth, unless the player chose the drawn map.
    const said = sent.drawn
      ? null
      : worldEarthAsked(
          await loadWorldEarthData(),
          sent.kit,
          [sent.setting, sent.playerGoals].filter(Boolean).join("\n"),
        );
    const asked = sent.earth ? null : said;
    const input = asked ? { ...sent, earth: { year: asked.year } } : sent;
    const canon = input.canon ?? [];
    const canonEvents = input.canonEvents ?? [];
    const written = await askWorldModel({
      abortSignal,
      connectionId: input.connectionId,
      debugMode: input.debugMode,
      generationParameters: input.generationParameters,
      route: "world-brief",
      title: "World brief",
      maxTokens: GAME_SETUP_DEFAULT_OUTPUT_TOKENS,
      prompt: buildWorldBriefPrompt({ ...input, canon, canonEvents, strict: input.grounding === "strict" }),
      notJson: "brief: The reply was not JSON",
      read: (data) => {
        const read = readWrittenWorldBrief(input.kit, data, canon, canonEvents, input.canonMore ?? {});
        return read.ok ? { ok: true, value: { brief: read.brief, repairs: read.repairs } } : read;
      },
      repair: worldBriefRepairPrompt,
    });
    if (written.ok && input.earth) {
      const earth = await worldEarthFor(input.kit, written.value.brief, input.earth, asked ? [asked.name] : [], said);
      return earth
        ? { ...written.value, brief: withWorldEarth(written.value.brief, earth) }
        : { ...written.value, earthMissing: true };
    }
    if (written.ok) return written.value;
    return new GameRouteRefusal(written.status, {
      error: written.error ?? "The model could not write a valid world brief.",
      issues: written.issues,
    });
  };

  // The model writes one part of a maker's world. Nothing is stored: the proposals go back to the maker, who adds
  // the ones they want.
  const writeWorldPart = async (
    input: WorldPartInput & { connectionId?: string },
    abortSignal: ResponseAbortSignal,
  ) => {
    const written = await askWorldModel({
      abortSignal,
      connectionId: input.connectionId,
      route: "world-part",
      title: "World maker",
      maxTokens: GAME_SETUP_DEFAULT_OUTPUT_TOKENS,
      prompt: buildWorldPartPrompt(input),
      notJson: "The reply was not JSON",
      read: (data) => readWrittenWorldPart(input, data),
      repair: worldPartRepairPrompt,
      attempts: 3,
    });
    if (written.ok) return written.value;
    return new GameRouteRefusal(written.status, {
      error: written.error ?? "The model could not write anything that fits this world. Try again, or ask for less.",
      issues: written.issues,
    });
  };

  // The places the player's lore states, read in batches and each linked to the entries
  // that state it. The lorebooks are only read, never changed.
  const readWorldCanon = async (
    input: Omit<z.infer<typeof gameRouteWorldCanonReadSchema>, "connectionId"> & { connectionId?: string },
    abortSignal: ResponseAbortSignal,
    setup?: { text: string; entryIds: string[] },
  ) => {
    const wanted = input.entryIds ? new Set(input.entryIds) : null;
    const lorebooks = createLorebooksStorage(db);
    // Only what play would read: an off lorebook, folder or entry states nothing, and agent lore reads as the active
    // swipes read it (#9999).
    const linked = await lorebooks.listEntriesByLorebooks(input.lorebookIds);
    const selected = setup ? await lorebooks.listEligibleEntriesByIds(setup.entryIds, { unlimited: true }) : [];
    const rows = (await lorebooks.withActiveSwipes([
      ...new Map([...linked, ...selected].map((entry) => [entry.id, entry])).values(),
    ])) as unknown as Array<{
      id: string;
      name?: string | null;
      content?: string | null;
    }>;
    const eligible = new Set(
      (
        await lorebooks.listEligibleEntriesByIds(
          rows.map((entry) => entry.id),
          { unlimited: true },
        )
      ).map((entry) => entry.id),
    );
    const entries = rows
      .filter((entry) => eligible.has(entry.id) && (!wanted || wanted.has(entry.id)) && (entry.content ?? "").trim())
      .map((entry) => ({ id: entry.id, name: entry.name ?? "", content: entry.content ?? "" }));
    // Setup is read as canon too: only places explicitly stated by the player, never invented ones.
    if (setup?.text.trim()) entries.unshift({ id: "game-setup", name: "Player setup", content: setup.text });
    if (entries.length === 0) {
      return new GameRouteRefusal(400, { error: "These lorebooks have no entries to read.", issues: [] });
    }
    const batches = loreBatches(entries).slice(0, WORLD_CANON_MAX_BATCHES);
    const read: unknown[] = [];
    for (const [index, batch] of batches.entries()) {
      const answer = await askWorldModel({
        abortSignal,
        connectionId: input.connectionId,
        debugMode: input.debugMode,
        generationParameters: input.generationParameters,
        route: "world-canon",
        title: `Lore reading ${index + 1}`,
        prompt: buildWorldCanonPrompt(input.kit, batch),
        notJson: "places: The reply was not JSON",
        read: (data) =>
          data && typeof data === "object" && Array.isArray((data as { places?: unknown }).places)
            ? { ok: true, value: data }
            : { ok: false, issues: ['places: Return {"places": [...]}'] },
        repair: worldBriefRepairPrompt,
      });
      if (!answer.ok) {
        return new GameRouteRefusal(answer.status, {
          error: answer.error ?? "The model could not read the lore's places.",
          issues: answer.issues,
        });
      }
      read.push(answer.value);
    }
    const merged = mergeWorldCanon(
      input.kit,
      read,
      new Set(
        batches
          .flat()
          .filter((entry) => !setup || entry.id !== "game-setup")
          .map((entry) => entry.id),
      ),
    );
    return {
      ...merged,
      entriesRead: batches.flat().length,
      entriesLeft: entries.length - batches.flat().length,
    };
  };

  /** Only new, unedited recipes with no pool are enriched. Never reinterpret a saved recipe or a
   *  snapshot, or move the place ids used by hand edits, a story script or an Experience map pack. */
  const ensureWorldPlaceNames = async (
    setup: GameSetupConfig,
    options: {
      connectionId?: string;
      generationParameters?: unknown;
      debugMode?: boolean;
      preferences?: string;
      preserveWorld?: boolean;
    },
    abortSignal: ResponseAbortSignal,
  ): Promise<WorldBrief | undefined> => {
    const { world, worldKit: kit } = setup;
    if (!world || !kit) return undefined;
    const checked = checkWorldBrief(kit, world.brief);
    if (!checked.ok) return undefined;
    let brief = checked.brief;
    if (
      options.preserveWorld ||
      world.generatorVersion < 11 ||
      world.edits ||
      setup.story ||
      brief.placeNames?.some((group) => group.names.length)
    )
      return brief;
    const model = {
      connectionId: options.connectionId,
      generationParameters: options.generationParameters,
      debugMode: options.debugMode,
    };
    try {
      const canon = await readWorldCanon(
        {
          ...model,
          kit,
          lorebookIds: setup.activeLorebookIds ?? [],
        },
        abortSignal,
        {
          entryIds: setup.activeLorebookEntryIds ?? [],
          text: [
            brief.premise,
            setup.setting,
            setup.playerGoals,
            setup.gameSpecialInstructions,
            setup.gameSystemPrompt,
            setup.spatialMapInstructions,
            options.preferences,
          ]
            .filter(Boolean)
            .join("\n"),
        },
      );
      if (!(canon instanceof GameRouteRefusal)) {
        // Existing authored places win; newly read canon keeps its name and source entry ids.
        const read = readWrittenWorldBrief(kit, brief, [...brief.places, ...canon.places]);
        if (read.ok) brief = read.brief;
      }
    } catch (error) {
      logger.warn(error, "[game/world-names] Could not read setup canon; continuing with the existing brief");
    }
    if (world.grounding === "strict") return brief;
    for (const culture of kit.cultures) {
      try {
        const used = [...brief.places.map((place) => place.name), ...brief.placeNames.flatMap((group) => group.names)];
        const written = await askWorldModel({
          ...model,
          abortSignal,
          route: "world-names",
          title: `Place names: ${culture.label}`,
          attempts: 1,
          prompt: buildWorldPlaceNamesPrompt({ ...setup, kit }, culture.id, used),
          notJson: "placeNames: The reply was not JSON",
          repair: worldBriefRepairPrompt,
          read: (data) => {
            const parsed = z
              .object({
                placeNames: z
                  .array(z.object({ culture: z.literal(culture.id), names: z.array(z.string()).min(40).max(120) }))
                  .length(1),
              })
              .safeParse(data);
            if (!parsed.success) return { ok: false, issues: ["Expected 40–120 names for the requested culture"] };
            const reserved = new Set(used.map((name) => name.trim().toLowerCase()));
            const names = parsed.data.placeNames[0]!.names.filter((name) => {
              const key = name.trim().toLowerCase();
              if (reserved.has(key)) return false;
              reserved.add(key);
              return true;
            });
            // The brief's shared ceiling applies across all cultures.
            const remaining =
              WORLD_BRIEF_LIMITS.allNames - brief.placeNames.reduce((sum, group) => sum + group.names.length, 0);
            const checked = checkWorldBrief(kit, {
              ...brief,
              placeNames: [...brief.placeNames, { culture: culture.id, names: names.slice(0, remaining) }],
            });
            return checked.ok ? { ok: true, value: checked.brief } : checked;
          },
        });
        if (written.ok) brief = written.value;
      } catch (error) {
        logger.warn(error, "[game/world-names] Could not write place names; using the seeded names");
      }
    }
    return brief;
  };

  // The people the game's lorebooks tell, read again while the game is played, so an edited entry reaches the
  // world's people. Only people change: the world's places, groups, leaders and past stay as they are.
  const rereadWorldLorePeople = async (chatId: string, abortSignal: ResponseAbortSignal) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!game || !isJsonRecord(meta.gameWorld)) return new GameRouteRefusal(404, { error: "This game has no world." });
    const setup = (meta.gameSetupConfig ?? {}) as GameSetupConfig;
    const ids = (value: unknown) =>
      Array.isArray(value) ? value.filter((id): id is string => typeof id === "string" && !!id) : [];
    const lorebookIds = [...new Set([...ids(setup.activeLorebookIds), ...ids(meta.activeLorebookIds)])].slice(0, 20);
    if (!lorebookIds.length)
      return new GameRouteRefusal(400, { error: "This game has no lorebooks. Add a lorebook to the chat first." });
    const connectionId = chat.connectionId;
    if (!connectionId)
      return new GameRouteRefusal(400, {
        error: "This game has no connection. Choose a connection for the chat first.",
      });
    const read = await readWorldCanon(
      {
        connectionId,
        kit: game.kit,
        lorebookIds,
        generationParameters: meta.chatParameters ?? setup.generationParameters,
        debugMode: meta.debugMode === true,
      },
      abortSignal,
      { entryIds: ids(setup.activeLorebookEntryIds), text: "" },
    );
    if (read instanceof GameRouteRefusal) return read;
    const { brief, changed } = worldBriefWithLorePeople(game.brief, read);
    if (changed.length) {
      await saveGameWorldBrief(db, chat.id, brief);
      await chats.patchMetadata(chat.id, (fresh) =>
        isJsonRecord(fresh.gameWorld) ? { gameWorld: { ...fresh.gameWorld, brief } } : {},
      );
    }
    return { changed, entriesRead: read.entriesRead, entriesLeft: read.entriesLeft };
  };

  return {
    writeWorldKit,
    writeWorldBrief,
    writeWorldPart,
    readWorldCanon,
    ensureWorldPlaceNames,
    rereadWorldLorePeople,
  };
}

import {
  sampleWorldEarth,
  withWorldEarth,
  WORLD_EARTH_AREAS,
  WORLD_GROUNDINGS,
  worldBriefSchema,
  worldEarthCentre,
  worldEarthLocate,
  worldEarthNames,
  worldEarthAsked,
  type WorldEarthAsked,
  worldEarthCountry,
  worldKitInYear,
  worldKitPaidIn,
  worldBriefAsked,
  worldKitSchema,
  type WorldEarth,
  type WorldKit,
} from "@marinara-engine/shared";
import { loadWorldEarthData } from "./earth-data.js";
const earthChoiceSchema = z.object({
  year: z.number().int().min(-5000).max(3000).optional(),
  /** A named area (WORLD_EARTH_AREAS), for a setting that names nowhere real. */
  area: z.string().max(40).optional(),
});
export const worldEarthSchema = z.object({
  kit: worldKitSchema,
  brief: worldBriefSchema.optional(),
  /** More real places to look for, besides the brief's (the setting's own words). */
  names: z.array(z.string().max(80)).max(40).optional(),
  /** The setting's own words: a city or country they put the game in, and its year, are looked for too. */
  setting: z.string().max(20_000).optional(),
  ...earthChoiceSchema.shape,
});
export const worldBriefWriteSchema = z.object({
  connectionId: z.string().min(1).optional(),
  kit: worldKitSchema,
  genre: z.string().min(1).max(200),
  setting: z.string().min(1),
  tone: z.string().min(1).max(200),
  playerGoals: z.string().max(2000).optional(),
  language: z.string().max(100).optional(),
  /** Places read from the player's lore (`/game/world-canon`), kept exactly. */
  canon: worldBriefSchema.shape.places.optional(),
  /** Dated events read from the player's lore, kept exactly. */
  canonEvents: worldBriefSchema.shape.events.optional(),
  /** Groups, peoples, cultures and faiths read from the player's lore, kept exactly. */
  canonMore: z
    .object({
      groups: worldBriefSchema.shape.groups.optional(),
      loners: worldBriefSchema.shape.loners,
      peoples: worldBriefSchema.shape.peoples.optional(),
      folk: worldBriefSchema.shape.folk.optional(),
      faiths: worldBriefSchema.shape.faiths.optional(),
      environments: worldBriefSchema.shape.environments.optional(),
    })
    .optional(),
  grounding: z.enum(WORLD_GROUNDINGS).default("expand"),
  /** The Earth seed: the world is the real Earth, over the real places the brief names, else the named
   *  area; in a year, for a historical setting. */
  earth: earthChoiceSchema.optional(),
  /** The player chose a map drawn from the seed: real places the setting names are not looked for. */
  drawn: z.boolean().optional(),
  generationParameters: z.unknown().optional(),
  debugMode: z.boolean().optional(),
});
export async function worldEarthFor(
  kit: WorldKit,
  brief: WorldBrief | null,
  choice: { year?: number; area?: string },
  names: string[] = [],
  near?: WorldEarthAsked | null,
): Promise<WorldEarth | null> {
  if (kit.scale === "sector") return null;
  const data = await loadWorldEarthData();
  const found = worldEarthLocate(
    data,
    kit.scale,
    worldEarthNames(brief, names),
    near ?? (brief ? worldEarthAsked(data, kit, brief.premise) : null),
  );
  const area = WORLD_EARTH_AREAS.find((each) => each.id === choice.area);
  const where = found ?? (area ? { lon: area.lon, lat: area.lat, area: area.label } : null);
  if (!where) return null;
  const middle = worldEarthCentre(data, kit.scale, where.lon, where.lat);
  const earth = sampleWorldEarth(data, { ...middle, scale: kit.scale, area: where.area, year: choice.year });
  const country = worldEarthCountry(data, { places: brief?.places ?? [], earth });
  return country ? { ...earth, country } : earth;
}
/** A brief on the real Earth when the player's own words put the game in a real place and it has no map yet that names
 *  its places (shared world/earth-asked.ts); else the same brief. */
export async function worldBriefOnEarth(
  kit: WorldKit,
  brief: WorldBrief,
  words: { setting: string; more?: string },
): Promise<WorldBrief> {
  // (the setup page may have put a brief without places on the map already: the game still starts in the city)
  if ((brief.earth && brief.places.length) || kit.scale === "sector") return brief;
  const asked = worldEarthAsked(
    await loadWorldEarthData(),
    kit,
    [words.setting, words.more].filter(Boolean).join("\n"),
  );
  if (!asked) return brief;
  const placed = worldBriefAsked(kit, brief, asked, words.setting);
  const earth = await worldEarthFor(kit, placed, { year: brief.earth?.year ?? asked.year }, [asked.name], asked);
  return earth ? withWorldEarth(placed, earth) : brief;
}
/** The kit with what its year had, and with the money of the real country and time its game is in, where it was written in dollars. */
export async function worldKitPaidOnEarth(kit: WorldKit, brief: WorldBrief): Promise<WorldKit> {
  if (!brief.earth) return kit;
  const then = worldKitInYear(kit, brief.earth.year);
  if (!then.money) return then;
  return worldKitPaidIn(
    then,
    brief.earth.country ?? worldEarthCountry(await loadWorldEarthData(), brief),
    brief.earth.year,
  );
}
export async function readWorldEarth(input: z.infer<typeof worldEarthSchema>) {
  const { setting, brief = null, names = [] } = input;
  const said = setting ? worldEarthAsked(await loadWorldEarthData(), input.kit, setting) : null;
  const asked = !input.area && !brief?.places.length ? said : null;
  const earth = await worldEarthFor(
    input.kit,
    brief,
    { ...input, year: input.year ?? asked?.year },
    asked ? [asked.name, ...names] : names,
    said,
  );
  return earth
    ? { earth }
    : new GameRouteRefusal(422, { error: "No real place in the setting was found on Earth; pick an area." });
}
