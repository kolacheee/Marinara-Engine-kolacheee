import { worldCollectionsOf } from "./overworld.service.js";
// Game: a game's world for its screen and its makers (#10605): the games with a world, the world as an editor draws it
// and its hand edits, its setting kit, its story script, its share file, a world given to a game made without one, and
// the world as the party knows it.
import {
  checkStoryScript,
  compileGameWorld,
  experienceTrackHere,
  gameRouteWorldBodySchema,
  gameRouteWorldInteriorQuerySchema,
  gameRouteWorldPeopleQuerySchema,
  gameRouteWorldTownQuerySchema,
  gameStoryFromMetadata,
  gameStoryWritten,
  gameWorldFromMetadata,
  gameWorldFromSnapshot,
  gameWorldKitFromMetadata,
  gameWorldSchema,
  lastGamePlace,
  readStoryLedger,
  storyClocks,
  storyEndingOf,
  storyObjectives,
  storyState,
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  worldEditIssues,
  worldEditsEmpty,
  worldEditsSchema,
  worldEditsVersioned,
  worldFile,
  worldGeneratorReads,
  worldJournal,
  worldKitArtFamily,
  worldMadeByThisGenerator,
  worldPlaceByName,
  worldPlaceInForce,
  worldPresent,
  worldSnapshot,
  worldTownEditIssues,
  worldWalkFromMetadata,
  type StoryScript,
  setupCalendarText,
  worldKitStarted,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { trimmedStringOrNull } from "../../utils/large-json.js";
import { capabilityPackageManager } from "../capability-packages/package-manager.service.js";
import { assertRoomGameOperation } from "../multiplayer/game-runtime.js";
import { resolveOwnerSpatialProjection } from "../spatial-context/projection.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createGameWorldSnapshotsStorage } from "../storage/game-world-snapshots.storage.js";
import { parseMeta } from "./game-chat-records.js";
import { sameGameDataValue } from "./game-data-edit.service.js";
import { gameRepliesBefore } from "./game-market.service.js";
import { GameRouteRefusal } from "./game-request-results.js";
import {
  loadGameWorld,
  OLD_GENERATOR_REFUSAL,
  readNewGameWorld,
  saveGameWorldSnapshot,
  withWorldLock,
} from "./game-world.service.js";
import { selectSessionForNextStart } from "./session.service.js";
import {
  editsStoryRefusal,
  storyDraftBodySchema,
  storyNamesOf,
  worldForEditor,
  worldInteriorForEditor,
  worldPeopleOf,
  worldViewForEditor,
  worldTownForEditor,
} from "./world-editor.service.js";

export function createGameWorldMaker(db: DB) {
  // The world as the party knows it, folded from the replies exactly as a turn folds it:
  // the ledger from all of them, the party's place from the ones the Game Master last read.
  const readWorldJournal = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const world = await loadGameWorld(db, chat.id, meta);
    if (!world) return { journal: null };
    const replies = await gameRepliesBefore(db, chatId);
    // The place in force, as a turn reads it: the map's location when it is a world place.
    const place = worldPlaceInForce(
      world,
      lastGamePlace(replies.scoped),
      (await resolveOwnerSpatialProjection(chatId, {}, meta))?.currentLocationId,
    );
    // The story's objectives, as the replies have left its flags.
    const story = gameStoryFromMetadata(meta, world);
    const storyNow = story ? storyState(story, readStoryLedger(replies.all)) : null;
    const clocks = story && storyNow ? storyClocks(story, storyNow) : [];
    // The Experience's own track for here (1.345): the story's cue, else the place's, else its default.
    const packId = (meta.gameMapPack as { packageId?: unknown } | undefined)?.packageId;
    const packMusic = typeof packId === "string" ? await capabilityPackageManager.mapPackMusic(packId) : null;
    const walking = worldWalkFromMetadata(meta);
    const music = packMusic
      ? experienceTrackHere(
          packMusic,
          world,
          walking?.to ??
            (place?.name ? worldPlaceByName(world.world, place.name)?.id : undefined) ??
            world.world.startId,
          storyNow?.music,
        )
      : undefined;
    return {
      journal: {
        ...worldJournal(world, worldPresent(world, replies.ledger), { name: place?.name }),
        ...(story && storyNow ? { story: storyObjectives(story, storyNow).filter((each) => !each.summary) } : {}),
        ...(clocks.length ? { clocks } : {}),
        ...(story && storyNow?.ended ? { ending: storyEndingOf(story, storyNow.ended) } : {}),
        ...(music !== undefined ? { music } : {}),
        ...worldCollectionsOf(meta, world),
      },
    };
  };

  const listGameWorlds = async () => {
    const worlds: Array<{
      chatId: string;
      name: string;
      updatedAt: string;
      kit: string;
      family: string | null;
      edited: boolean;
      /** A maker's test of a world in the library, not a world of its own. */
      test?: true;
    }> = [];
    for (const chat of await createChatsStorage(db).list()) {
      if (chat.mode !== "game") continue;
      const meta = parseMeta(chat.metadata);
      if (meta.gameWorld == null) continue;
      const kit = gameWorldKitFromMetadata(meta);
      const stored = gameWorldSchema.safeParse(meta.gameWorld);
      if (!kit || !stored.success || !worldGeneratorReads(stored.data.generatorVersion)) continue;
      worlds.push({
        chatId: chat.id,
        name: chat.name,
        updatedAt: chat.updatedAt,
        kit: kit.label,
        family: worldKitArtFamily(kit) ?? null,
        edited: !worldEditsEmpty(stored.data.edits),
        ...(typeof meta.gameTestOf === "string" ? { test: true as const } : {}),
      });
    }
    return { worlds };
  };

  const readWorldForEdits = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    if (!worldMadeByThisGenerator(game)) return new GameRouteRefusal(409, { error: OLD_GENERATOR_REFUSAL });
    return { world: worldForEditor(game), edits: game.edits ?? null, links: game.world.links };
  };

  const viewWorldForEdits = async (chatId: string, edits: unknown, town?: unknown, building?: unknown) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    if (!worldMadeByThisGenerator(game)) return new GameRouteRefusal(409, { error: OLD_GENERATOR_REFUSAL });
    const view = worldViewForEditor(game, edits, town, gameStoryWritten(parseMeta(chat.metadata), game), building);
    return "refused" in view ? new GameRouteRefusal(400, { error: view.refused }) : view;
  };

  /** A game's world with its maker's changes, saved or not, for a part of it to be written into. */
  const readWorldPartDraft = async (chatId: string, edits: unknown, story: unknown) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    if (!worldMadeByThisGenerator(game)) return new GameRouteRefusal(409, { error: OLD_GENERATOR_REFUSAL });
    const draft = worldPartDraft(
      game,
      edits,
      story === undefined ? gameStoryWritten(parseMeta(chat.metadata), game) : story,
    );
    return draft.ok ? draft : new GameRouteRefusal(400, { error: draft.error });
  };

  const readWorldTownForEditor = async (
    chatId: string,
    settlement: z.infer<typeof gameRouteWorldTownQuerySchema>["settlement"],
  ) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    if (!worldMadeByThisGenerator(game)) return new GameRouteRefusal(409, { error: OLD_GENERATOR_REFUSAL });
    const found = worldTownForEditor(game, settlement);
    return found ?? new GameRouteRefusal(404, { error: "No such settlement in this world." });
  };

  const readWorldInteriorForEditor = async (
    chatId: string,
    { settlement, building }: z.infer<typeof gameRouteWorldInteriorQuerySchema>,
  ) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    if (!worldMadeByThisGenerator(game)) return new GameRouteRefusal(409, { error: OLD_GENERATOR_REFUSAL });
    const found = worldInteriorForEditor(game, settlement, building);
    return found ?? new GameRouteRefusal(404, { error: "There is no building with rooms there." });
  };

  const saveWorldEdits = async (
    chatId: string,
    body: { edits?: unknown; expected?: unknown },
    parsedEdits: z.infer<typeof worldEditsSchema>,
  ) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    if (!worldMadeByThisGenerator(game)) return new GameRouteRefusal(409, { error: OLD_GENERATOR_REFUSAL });
    // A game under way has people, quests and a party standing in its places, so none is taken from under them.
    if (!sameGameDataValue(parsedEdits.removed ?? [], game.edits?.removed ?? []))
      return new GameRouteRefusal(400, { error: "Places can only be taken off the map in one of your own worlds." });
    // The layer against the world, then its towns laid out by hand against the towns it makes.
    const worldIssues = worldEditIssues(game, parsedEdits);
    const issues = worldIssues.length ? worldIssues : worldTownEditIssues(game, parsedEdits);
    if (issues.length) return new GameRouteRefusal(400, { error: issues.join(" "), issues });
    const edits = worldEditsEmpty(parsedEdits) ? undefined : worldEditsVersioned(parsedEdits);
    // The game's story names places and people: edits that take one away are refused, as
    // the story stands when the edits are written (one saved meanwhile counts).
    let storyRefusal = null as { error: string; issues: string[] } | null;
    let stale: { edits: unknown } | null = null;
    let previous: unknown;
    // One save of a chat's edits at a time, so taking back one that failed never undoes another's.
    const updated = await withWorldLock(`edits:${chatId}`, async () => {
      const saved = await chats.patchMetadata(chatId, (fresh) => {
        // The world is the same one the edits were checked against: a world is written once, at creation.
        if (!fresh.gameWorld || typeof fresh.gameWorld !== "object") {
          throw Object.assign(new Error("This game has no world."), { statusCode: 404 });
        }
        // The baseline, compared where the write happens: a layer saved since is newer than this draft.
        // The edits are the map the party is on's (world-travel.ts): the one they were checked against. The
        // party gone to another map meanwhile makes them stale.
        const here = gameWorldMapHere(fresh);
        const record = fresh.gameWorld as Record<string, unknown> & { maps?: Array<Record<string, unknown>> };
        const map = here ? record.maps?.find((each) => each.id === here) : undefined;
        const held = (map ? map.edits : record.edits) ?? null;
        if (here !== game.mapId || ("expected" in body && !sameGameDataValue(held, body.expected))) {
          stale = { edits: held };
          return {};
        }
        if (!map) {
          const now = gameWorldFromMetadata(fresh, "home");
          storyRefusal = now ? editsStoryRefusal(now, edits, gameStoryWritten(fresh, now)) : null;
          if (storyRefusal) return {};
        }
        previous = fresh.gameWorld;
        const keep = (entry: Record<string, unknown>) => {
          const { edits: _old, ...rest } = entry;
          return edits ? { ...rest, edits } : rest;
        };
        if (map)
          return { gameWorld: { ...record, maps: record.maps!.map((each) => (each === map ? keep(each) : each)) } };
        return { gameWorld: keep(record) };
      });
      // Nothing was written for a stale or refused layer: no snapshot to save, and nothing to take back.
      // (`previous` is only set on a write, so a failed snapshot here would roll the world back to nothing.)
      if (!saved || stale || storyRefusal) return saved;
      // The world with its new edits is the snapshot from now on. Edits it could not keep are taken
      // back, so the recipe and the snapshot never disagree.
      try {
        await saveGameWorldSnapshot(db, chatId, parseMeta(saved.metadata));
      } catch (err) {
        await chats.patchMetadata(chatId, () => ({ gameWorld: previous }));
        throw err;
      }
      return saved;
    });
    if (!updated) return new GameRouteRefusal(404, { error: "Chat not found" });
    // Read through a typed local: assigned only inside the updater, so TS would narrow it to null here.
    const staleEdits = stale as { edits: unknown } | null;
    if (staleEdits)
      return new GameRouteRefusal(409, {
        reason: "stale",
        error: "Someone else saved edits in the meantime.",
        ...staleEdits,
      });
    if (storyRefusal) return new GameRouteRefusal(400, storyRefusal);
    const world = compileGameWorld({ ...game, edits });
    logger.info("[game/world] %s: hand edits %s", chatId, edits ? "saved" : "cleared");
    return { edits: edits ?? null, links: world.links };
  };

  const listWorldKits = async () => {
    const games: Array<{ chatId: string; name: string; label: string }> = [];
    for (const chat of await createChatsStorage(db).list()) {
      if (chat.mode !== "game") continue;
      const kit = gameWorldKitFromMetadata(parseMeta(chat.metadata));
      if (kit) games.push({ chatId: chat.id, name: chat.name, label: kit.label });
    }
    return {
      starters: WORLD_STARTER_KITS.map((kit) => ({ id: kit.id, label: kit.label, summary: kit.summary })),
      games,
    };
  };

  const readGameWorldKit = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const kit = chat.mode === "game" ? gameWorldKitFromMetadata(parseMeta(chat.metadata)) : null;
    if (!kit) return new GameRouteRefusal(404, { error: "This game has no setting kit." });
    return { kit };
  };

  // with the hand edits kept with it, to start a new game from.
  const readWorldFile = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    return worldFile(
      chat.name,
      game.kit,
      {
        seed: game.seed,
        generatorVersion: game.frozen?.generatorVersion ?? game.generatorVersion ?? WORLD_GENERATOR_VERSION,
        grounding: game.grounding,
        brief: game.brief,
        ...(game.edits ? { edits: game.edits } : {}),
      },
      gameStoryWritten(parseMeta(chat.metadata), game),
      // The world as it was made, so the file reads the same after the generator changes.
      worldSnapshot(game),
    );
  };

  const readStory = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const meta = parseMeta(chat.metadata);
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, meta) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    const story = gameStoryFromMetadata(meta, game);
    const replies = await gameRepliesBefore(db, chatId);
    return {
      story: gameStoryWritten(meta, game),
      draft: (meta.gameStoryDraft as unknown) ?? null,
      // For a story maker: what the story has done in this game so far, and what a story can name here
      // (the world as edited; its people come from /world/people).
      state: story ? storyState(story, readStoryLedger(replies.all)) : null,
      names: storyNamesOf(game),
    };
  };

  const saveStory = async (chatId: string, rawBody: unknown) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    const body = (rawBody ?? {}) as { story?: unknown; expected?: unknown };
    const input = body.story;
    // Checked against the world as it is when the story is written: hand edits saved meanwhile count.
    let refusal = null as { error: string; issues: string[] } | null;
    let stale = null as { story: unknown } | null;
    let story = null as StoryScript | null;
    const updated = await chats.patchMetadata(chatId, (fresh) => {
      if ("expected" in body) {
        const stored = fresh.gameStory ?? null;
        if (!sameGameDataValue(stored, body.expected)) {
          stale = { story: stored };
          return {};
        }
      }
      if (input === null) return { gameStory: null, gameStoryDraft: null };
      // A world from an earlier generator is checked as its snapshot keeps it.
      const now = worldMadeByThisGenerator(game) ? gameWorldFromMetadata(fresh, "home") : game;
      const checked = now ? checkStoryScript(now, input) : null;
      if (!checked?.ok) {
        const issues = checked?.issues ?? ["the game has no world"];
        refusal = { error: `The story does not match this world: ${issues[0]}`, issues };
        return {};
      }
      story = checked.story;
      return { gameStory: checked.story, gameStoryDraft: null };
    });
    if (!updated) return new GameRouteRefusal(404, { error: "Chat not found" });
    const staleStory = stale as { story: unknown } | null;
    if (staleStory)
      return new GameRouteRefusal(409, {
        reason: "stale",
        error: "Someone else saved the story in the meantime.",
        ...staleStory,
      });
    if (refusal) return new GameRouteRefusal(400, refusal);
    logger.info("[game/story] %s: story saved", chatId);
    return { story };
  };

  /** A story that is not finished, kept as it is beside the one the game plays; null takes it away. */
  const saveStoryDraft = async (chatId: string, rawBody: unknown) => {
    const body = storyDraftBodySchema.safeParse(rawBody);
    if (!body.success) return new GameRouteRefusal(400, { error: "The draft must be a story of at most 2 MB." });
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (chat.mode !== "game" || !(await loadGameWorld(db, chat.id, parseMeta(chat.metadata)))) {
      return new GameRouteRefusal(404, { error: "This game has no world." });
    }
    const { draft } = body.data;
    if (!(await chats.patchMetadata(chatId, () => ({ gameStoryDraft: draft }))))
      return new GameRouteRefusal(404, { error: "Chat not found" });
    return { draft };
  };

  const deleteStory = async (chatId: string) => {
    const chats = createChatsStorage(db);
    const chat = await chats.getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    if (chat.mode !== "game" || !(await loadGameWorld(db, chat.id, parseMeta(chat.metadata)))) {
      return new GameRouteRefusal(404, { error: "This game has no world." });
    }
    const updated = await chats.patchMetadata(chatId, () => ({ gameStory: null, gameStoryDraft: null }));
    if (!updated) return new GameRouteRefusal(404, { error: "Chat not found" });
    logger.info("[game/story] %s: story taken away", chatId);
    return { story: null };
  };

  const readWorldPeople = async (chatId: string, place: z.infer<typeof gameRouteWorldPeopleQuerySchema>["place"]) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return new GameRouteRefusal(404, { error: "This game has no world." });
    return { people: worldPeopleOf(game, place) };
  };

  const readWorld = async (chatId: string) => {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
    const game = chat.mode === "game" ? await loadGameWorld(db, chat.id, parseMeta(chat.metadata)) : null;
    if (!game) return { world: null };
    const { frozen: _frozen, compiled: _compiled, ...shown } = game;
    return { world: shown };
  };

  const giveGameWorld = async (chatId: string, data: z.infer<typeof gameRouteWorldBodySchema>) => {
    const chats = createChatsStorage(db);
    const found = await chats.getById(chatId);
    if (!found) return new GameRouteRefusal(404, { error: "Chat not found" });
    // One at a time for a game, and never while a session starts from its latest (which would copy it
    // without the world): everything below is read again inside the lock.
    const lockKey = found.groupId ?? trimmedStringOrNull(parseMeta(found.metadata).gameId) ?? found.id;
    return withWorldLock(`game:${lockKey}`, async () => {
      const chat = await chats.getById(chatId);
      if (!chat) return new GameRouteRefusal(404, { error: "Chat not found" });
      if (chat.mode !== "game") return new GameRouteRefusal(400, { error: "Only a game has a world." });
      assertRoomGameOperation(chat);
      const meta = parseMeta(chat.metadata);
      if (meta.gameWorld != null) return new GameRouteRefusal(409, { error: "This game already has a world." });
      if (meta.gameExperienceId) {
        return new GameRouteRefusal(409, { error: "This game's Experience decides its world." });
      }
      // A VN (Classic) game given a world becomes an Overworld game from now on: its later sessions
      // carry the style as they carry the world.
      const converts = meta.gameStyle === "classic";
      const read = readNewGameWorld(data);
      if (!read.ok) return new GameRouteRefusal(400, { error: read.error, code: read.code });
      let worldKit = read.worldKit ?? data.worldKit;
      // A game made with a setting kit keeps it: its money, elements and art are that kit's.
      const ownKit = gameWorldKitFromMetadata(meta);
      if (ownKit && JSON.stringify(ownKit) !== JSON.stringify(worldKit)) {
        return new GameRouteRefusal(409, { error: "This game has its own setting kit. Make the world with that kit." });
      }
      if (!ownKit && !read.snapshot && worldKit && read.gameWorld)
        worldKit = await worldKitPaidOnEarth(worldKit, read.gameWorld.brief);
      if (!ownKit && !read.snapshot && worldKit && meta.gameSetupConfig)
        worldKit = worldKitStarted(worldKit, setupCalendarText(meta.gameSetupConfig as GameSetupConfig));
      // Only the game's latest session takes a world, and only while no session has one: the next session
      // starts from the latest, so a world given to another would be lost, and a second one could follow.
      // A game's sessions share the chat group its first session made.
      const groupId = chat.groupId ?? trimmedStringOrNull(meta.gameId);
      const sessions = groupId ? await chats.listByGroup(groupId) : [];
      if (sessions.some((session) => session.id === chat.id)) {
        if (sessions.some((session) => parseMeta(session.metadata).gameWorld != null)) {
          return new GameRouteRefusal(409, { error: "This game already has a world." });
        }
        if (selectSessionForNextStart(sessions)?.id !== chat.id) {
          return new GameRouteRefusal(409, { error: "Add the world in the game's latest session." });
        }
      }
      // The world is kept before the metadata names it, as at a game's creation; a chat that keeps a world
      // already is never given another over it.
      const snapshots = createGameWorldSnapshotsStorage(db);
      if (await snapshots.raw(chat.id)) return new GameRouteRefusal(409, { error: "This game already has a world." });
      const given = read.snapshot
        ? gameWorldFromSnapshot(read.snapshot)
        : { kit: worldKit, ...read.gameWorld!, world: compileGameWorld({ kit: worldKit, ...read.gameWorld! }) };
      // The world starts now: a place the game was in that the world does not list is left behind, so the
      // party is at the world's start until the Game Master says otherwise.
      const placed = lastGamePlace((await gameRepliesBefore(db, chat.id)).scoped);
      const lastMessage = (await chats.listMessages(chat.id)).at(-1);
      const startsAfter =
        placed?.name && !worldPlaceByName(given.world, placed.name) && lastMessage ? lastMessage.id : null;
      // A converted game names its places as a new one does, from its own setup and lorebooks.
      if (!read.snapshot && read.gameWorld) {
        const setup = (meta.gameSetupConfig ?? {}) as GameSetupConfig;
        const namingAbort = createResponseAbortTracker(null, getChatGenerationTimeoutMs(), "World place names");
        try {
          const brief = await createWorldWriting(db).ensureWorldPlaceNames(
            { ...setup, worldKit, world: read.gameWorld, ...(read.story ? { story: read.story } : {}) },
            {
              connectionId: chat.connectionId ?? undefined,
              generationParameters: meta.chatParameters ?? setup.generationParameters,
              debugMode: meta.debugMode === true,
              // The places the game has played in, read as canon with the setup, so the world keeps the town the
              // story is in (playtest, 2026-12-22: a converted game in "Lantern Ford" woke in a world without it).
              ...(placed?.name || typeof meta.gameWorldOverview === "string"
                ? {
                    preferences: [
                      placed?.name ? `The game so far is set in ${placed.name}; keep it as a place of the world.` : "",
                      typeof meta.gameWorldOverview === "string" ? meta.gameWorldOverview.slice(0, 4000) : "",
                    ]
                      .filter(Boolean)
                      .join("\n"),
                  }
                : {}),
            },
            () => {
              namingAbort.touch();
              return namingAbort.signal;
            },
          );
          if (brief) read.gameWorld.brief = brief;
        } finally {
          namingAbort.cleanup();
        }
      }
      if (read.snapshot) await snapshots.put(chat.id, read.snapshot);
      else await saveGameWorldSnapshot(db, chat.id, { gameWorld: read.gameWorld, gameWorldKit: worldKit });
      let updated: Awaited<ReturnType<typeof chats.patchMetadata>>;
      try {
        updated = await chats.patchMetadata(chat.id, (fresh) => {
          if (fresh.gameWorld != null)
            throw Object.assign(new Error("This game already has a world."), { statusCode: 409 });
          const setup = fresh.gameSetupConfig;
          return {
            ...(converts
              ? {
                  gameStyle: "overworld",
                  ...(setup && typeof setup === "object"
                    ? { gameSetupConfig: { ...setup, gameStyle: "overworld" } }
                    : {}),
                }
              : {}),
            gameWorldKit: worldKit,
            gameWorld: read.gameWorld,
            ...(read.story ? { gameStory: read.story } : {}),
            ...(startsAfter ? { gameWorldStartsAfter: startsAfter } : {}),
          };
        });
      } catch (err) {
        // The world was not given, so it is not kept either.
        await snapshots.remove(chat.id);
        throw err;
      }
      if (!updated) {
        await snapshots.remove(chat.id);
        return new GameRouteRefusal(404, { error: "Chat not found" });
      }
      return await shownWorld(chat.id, parseMeta(updated.metadata));
    });
  };

  /** The world as the screen reads it, after a world was given. */
  const shownWorld = async (chatId: string, meta: Record<string, unknown>) => {
    logger.info("[game/world] %s: a world was made for this game", chatId);
    const game = await loadGameWorld(db, chatId, meta);
    if (!game) return new GameRouteRefusal(500, { error: "The saved world could not be loaded." });
    const { frozen: _frozen, compiled: _compiled, ...shown } = game;
    return { world: shown };
  };

  return {
    readWorldJournal,
    listGameWorlds,
    readWorldForEdits,
    viewWorldForEdits,
    readWorldPartDraft,
    readWorldTownForEditor,
    readWorldInteriorForEditor,
    saveWorldEdits,
    listWorldKits,
    readGameWorldKit,
    readWorldFile,
    readStory,
    saveStory,
    saveStoryDraft,
    deleteStory,
    readWorldPeople,
    readWorld,
    giveGameWorld,
  };
}

import type { GameSetupConfig } from "@marinara-engine/shared";
import { gameWorldMapHere } from "@marinara-engine/shared";
import { getChatGenerationTimeoutMs } from "../../config/runtime-config.js";
import { createResponseAbortTracker } from "./game-generation-runtime.js";
import { worldPartDraft } from "./world-part-writer.js";
import { createWorldWriting, worldKitPaidOnEarth } from "./world-writing.service.js";
