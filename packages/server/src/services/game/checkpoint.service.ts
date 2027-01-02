// Service: Game Checkpoints
//
// Auto-save and manual checkpoint creation,
// listing, and loading for game mode.

import { keepFightSeed } from "./fight-seeds.js";
import {
  activeGamePartyIds,
  compileGameWorld,
  gameStoryFromMetadata,
  gameWorldFromMetadata,
  worldEditIssues,
  worldEditsEmpty,
  worldEditsSchema,
  worldEditsVersioned,
  worldTownEditIssues,
  gameRouteCheckpointCreateSchema,
  gameRouteCheckpointLoadSchema,
  type MultiplayerStoredRoom,
  recordOrEmpty,
  normalizeWorldCustomFields,
  parseTrackerFieldLocks,
  parseTrackerHiddenFields,
  type GameActiveState,
} from "@marinara-engine/shared";
import { and, eq, ne, desc, inArray } from "../../db/file-query.js";
import type { DB } from "../../db/connection.js";
import { gameCheckpoints, gameStateSnapshots, spatialContextSnapshots } from "../../db/schema/index.js";
import { countCheckpointLoad } from "./checkpoint-loads.js";
import { CYA_NAMESPACE } from "./cya-rules.js";
import { createGameEngineStateStorage, EXPERIENCE_GAME_TYPE_PREFIX } from "../storage/game-engine-state.storage.js";
import { createChatsStorage, withChatMetadataPatchQueue } from "../storage/chats.storage.js";
import { sameGameDataValue } from "./game-data-edit.service.js";
import { gamePartySheetRevision } from "./game-party-sheet.service.js";
import { newId, now } from "../../utils/id-generator.js";
import { logger } from "../../lib/logger.js";
import { parseJsonRecord } from "../../utils/large-json.js";
import { z } from "zod";
import {
  createGameStateStorage,
  parseStoredRulesetLive,
  parseStoredRulesetClocks,
} from "../storage/game-state.storage.js";
import { createSpatialContextStorage } from "../storage/spatial-context.storage.js";
import { resolveEffectiveSpatialState } from "../spatial-context/state-resolution.js";
import { parseJsonField } from "../../routes/generate/generate-route-utils.js";
import { withWorldLock, saveGameWorldSnapshot } from "./game-world.service.js";
import { experienceStateStampBase, type createExperienceState } from "./experience-state.service.js";
import { parseMeta } from "./game-chat-records.js";
import { assertRoomGameSettled, hostsLiveRoom } from "../multiplayer/generation-policy.js";
import { resolveOwnerSpatialProjection, formatOwnerSpatialBreadcrumb } from "../spatial-context/projection.js";
import type { MultiplayerService } from "../multiplayer/service.js";

/** What the Engine's own fights are kept under (the directed ones and Choose Your Action's). */
const ENGINE_FIGHT_PREFIX = `${EXPERIENCE_GAME_TYPE_PREFIX}marinara-engine.`;

export type CheckpointTrigger =
  | "manual"
  | "session_start"
  | "session_end"
  | "combat_start"
  | "combat_end"
  | "location_change"
  | "auto_interval"
  | "state_editor_save";

export interface CreateCheckpointInput {
  chatId: string;
  snapshotId: string;
  spatialSnapshotId?: string | null;
  messageId: string;
  label: string;
  triggerType: CheckpointTrigger;
  location?: string | null;
  gameState?: string | null;
  weather?: string | null;
  timeOfDay?: string | null;
  turnNumber?: number | null;
}

export interface CheckpointRow {
  id: string;
  chatId: string;
  snapshotId: string;
  spatialSnapshotId: string | null;
  messageId: string;
  label: string;
  triggerType: string;
  location: string | null;
  gameState: string | null;
  weather: string | null;
  timeOfDay: string | null;
  turnNumber: number | null;
  createdAt: string;
}

export interface StoredCheckpointRow extends CheckpointRow {
  snapshotData: string | null;
  spatialSnapshotData: string | null;
  engineStateData: string | null;
  gameMetadataData: string | null;
  chatCharacterIdsData: string | null;
  gameWorldEditsData: string | null;
}

/** A fight the story still waits for (`gameFightOwed`), by the reply that began it. */
interface GameFightOwed {
  messageId: string;
  /** It is over, and the story has not been told how. Otherwise a loaded save went back to its beginning. */
  over: boolean;
  /** When it came to be owed: the screen opens it once for each. */
  at: string;
}
export const fightOwed = (messageId: string, over: boolean): GameFightOwed => ({
  messageId,
  over,
  at: new Date().toISOString(),
});

/** The story's last reply that stands: no loaded save has undone it. */
async function lastReplyId(db: DB, chatId: string): Promise<string | null> {
  const played = await createChatsStorage(db).listMessages(chatId);
  for (const message of [...played].reverse())
    if (
      (message.role === "assistant" || message.role === "narrator") &&
      typeof recordOrEmpty(parseJsonRecord(message.extra).undoneByCheckpoint).by !== "string"
    )
      return message.id;
  return null;
}

/** The last reply, where the fight it began is over: its end is on the screen (or again, after a load), and the story has
 *  not been told. (A save made then lost what the story gives for the fight, and each look at the end made two more
 *  saves, which pushed out the real ones.) */
export async function untoldFightEnd(db: DB, chatId: string): Promise<string | null> {
  const reply = await lastReplyId(db, chatId);
  if (!reply) return null;
  const rows = await createGameEngineStateStorage(db).listForChat(chatId);
  const over = rows.some(
    (row) =>
      row.messageId === reply && row.gameType.startsWith(ENGINE_FIGHT_PREFIX) && !!parseJsonRecord(row.state).outcome,
  );
  return over ? reply : null;
}

/** The messages of a chat without what a loaded save took back: that never happened. */
export const standingMessages = <T extends { extra?: unknown }>(messages: readonly T[]): T[] =>
  messages.filter((message) => !recordOrEmpty(parseJsonRecord(message.extra).undoneByCheckpoint).by);

/** The screen applies what the last reply did to the widgets a moment after the save of the fight's end was made: they
 *  belong to it, as long as nothing has been said since. */
export async function widgetsOfToldFight(db: DB, chatId: string, widgets: unknown): Promise<void> {
  const [save] = await db
    .select()
    .from(gameCheckpoints)
    .where(eq(gameCheckpoints.chatId, chatId))
    .orderBy(desc(gameCheckpoints.createdAt))
    .limit(1);
  if (save?.triggerType !== "combat_end" || !save.gameMetadataData) return;
  const played = await createChatsStorage(db).listMessages(chatId);
  if (played.some((message) => message.createdAt > save.createdAt)) return;
  await db
    .update(gameCheckpoints)
    .set({ gameMetadataData: JSON.stringify({ ...parseJsonRecord(save.gameMetadataData), gameWidgetState: widgets }) })
    .where(eq(gameCheckpoints.id, save.id));
}

/** Makes the save of a fight's end once the story has been told it: the experience and the quests that reply gave are in
 *  it. */
export async function saveToldFightEnd(db: DB, chatId: string): Promise<void> {
  const chats = createChatsStorage(db);
  const metadata = parseJsonRecord((await chats.getById(chatId))?.metadata);
  const owed = recordOrEmpty(metadata.gameFightOwed);
  if (owed.over !== true) return;
  const reply = await lastReplyId(db, chatId);
  if (!reply || reply === owed.messageId) return;
  await chats.patchMetadata(chatId, () => ({ gameFightOwed: null }));
  const snap = await createGameStateStorage(db).getLatest(chatId);
  if (!snap) return;
  await createCheckpointService(db).create({
    chatId,
    snapshotId: snap.id,
    messageId: snap.messageId,
    label: "Combat ended",
    triggerType: "combat_end",
    location: snap.location,
    gameState: (metadata.gameActiveState as GameActiveState | undefined) ?? "exploration",
    weather: snap.weather,
    timeOfDay: snap.time,
  });
}

/** The chat's pointer to the Choose Your Action fight that is on, if one is. */
const openCyaPointer = (metadata: Record<string, unknown> | null) => {
  const fight = recordOrEmpty(metadata?.gameCombatState);
  return metadata?.gameActiveState === "combat" && fight.combatStyle === "cya" ? fight : null;
};

/** One captured game_engine_state blob inside a checkpoint's engineStateData array (#5102). */
export interface CapturedEngineState {
  gameType: string;
  schemaVersion: number;
  state: string;
  /** The message the row stood under, for a state that stays with it (the Engine's own fights). */
  messageId?: string;
  /** For a Choose Your Action fight that was still on: the chat's `gameCombatState`, which says which one is open. */
  open?: Record<string, unknown>;
}

/**
 * The game's own chat-metadata keys a checkpoint saves and a load puts back (#7742): what the party,
 * the people and the story have become, which lives in chat metadata rather than the turn snapshot.
 * An allow-list, so a new key is rewound only once someone decides it should be. Deliberately left
 * out: settings and prompt/media preferences (a rewind must not undo a user's choices), ids, pins and
 * lifecycle keys, live combat, caches, write ordinals, and the world itself, which keeps its own
 * snapshot and checks.
 */
/** The keys a checkpoint captured before #7743 added the State editor's own (its captures name no keys). */
const CHECKPOINT_GAME_METADATA_KEYS_V1 = [
  "gameCharacterCards",
  "gamePartyCharacterIds",
  "gameReserves",
  "gameHiringBoards",
  "gamePartySheet",
  "gameNpcs",
  "gameJournal",
  "gamePlayerNotes",
  "gameInventory",
  "gameInventedItems",
  "gameLootedFights",
  "gameStartingGearTaken",
  "gameWorldOverview",
  "gameStoryArc",
  "gamePlotTwists",
  "gamePartyArcs",
  "gamePreviousSessionSummaries",
  "gameTime",
  "gameWeather",
  "gameRadiation",
  "gameOutside",
  "gameMorale",
] as const;

export const CHECKPOINT_GAME_METADATA_KEYS = [
  ...CHECKPOINT_GAME_METADATA_KEYS_V1,
  // Property, stashes and accrued upkeep rewind with inventory and the clock.
  "gameCompany",
  "gameHomesPending",
  "gameHomeStores",
  "gameServicePaid",
  "gameWorldRulesClock",
  // The State editor writes these too (#7743), so the checkpoint it takes before a save rewinds them.
  // The world's edits layer is not here: it lives inside gameWorld, which is never written wholesale,
  // so it has its own capture and restore (gameWorldEditsData, #7783).
  "gameStory",
  "gameWidgetState",
  // Its own setting, not a count of the widgets: setup can keep widgets with it off.
  "enableCustomWidgets",
  // What a party has learned of its foes: their weak spots, and what hurts them.
  "gameCyaKnown",
  "gameMarinaraKnown",
  // The foes a fight left alive, as it left them.
  "gameReturningFoes",
  // The 3D Overworld's local actions (gather, craft, camp, jobs, discoveries): a load takes them back with
  // the inventory and clock they changed, so nodes regrow, orders reopen and the fog returns as it was.
  "gameNodesTaken",
  "gameActCount",
  "gameActsPending",
  "gameJobsDone",
  "gameSupplies",
  "gameShopOrders",
  "gameDiscovered",
  "gameSeen",
  "gameCollected",
  "gameWaystones",
  // Where the party stands on the map (in the town, on a road, on a walk), and the walk whose meeting is fought: left
  // out, a loaded save put a hero who had walked on back in the last town (CYA playtest N27, 2026-12-31).
  "gameWorldAt",
  "gameWorldView",
  "gameWorldWalk",
  "gameRegionWalkFought",
  "gameTownSpot",
  "gameTownVisit",
  // Where the party stands in each town's streets: the 3D view and the place name over it are read from here (Call of
  // Cthulhu playtest N31, 2026-12-31).
  "gameTownHd2dSpots",
  "gameOutSpots",
  "gameTownHd2dBrief",
  // The maps as they were drawn then, and what was found on them: an inn come to after the save stayed marked as where
  // the party stood (GURPS playtest N28, 2026-12-31).
  "gameMap",
  "gameMaps",
  "activeGameMapId",
  "gameTownBelow",
  "gameBelowFound",
  "gameDungeonMap",
  "gameDungeonWalk",
  "gameDungeonLeft",
  "gameDungeonSites",
  "gameDungeonFight",
  "gameDungeonMet",
  "gameTownDead",
  "gameDungeonView",
  "gameRoadFoes",
  // What was bought, sold, learned, rested, talked over and promised since, with the purse and clock it changed.
  "gamePurseStarted",
  "gameMarket",
  "gameShopSold",
  "gameStorySales",
  "gameStorySpends",
  "gameMemberGear",
  "gameLifeSkills",
  "gameSheetRest",
  "gameTavern",
  "gameMusic",
  "gameMemberSongs",
  "gameTalk",
  "gameTalks",
  "gameQuestFollowed",
  "gameQuestsEnded",
  "gameStoryThreads",
  "gameStoryCast",
  "gameFormerCards",
  // How people feel about each other and the player: a load takes back the gifts and steps given since.
  "gameLoyalty",
  "gameLoyaltyDay",
  "gameBonds",
  "gameFriends",
  "gameRomanceNever",
  // What everyone remembers from earlier sessions, and the player's edits to it (game-memories.ts). A load does not
  // take back memories that this session's later replies told: those are read again from the replies, as bonds are.
  "gameMemories",
  "gameMemoryEdits",
] as const;

/**
 * Where a capture names the keys it covered. A load restores or clears only those: a checkpoint taken
 * before a key joined the list never saw it, and must not read it as "added later" and clear it.
 */
export const CHECKPOINT_CAPTURED_KEYS_FIELD = "__capturedKeys";

/** A chat's characterIds column (a JSON string or an array) as a clean list of unique ids. */
export function readCheckpointCharacterIds(raw: unknown): string[] {
  let value = raw;
  if (typeof raw === "string") {
    try {
      value = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(value)) return [];
  return Array.from(new Set(value.filter((id): id is string => typeof id === "string" && id.trim().length > 0)));
}

/** The allow-listed keys present in `metadata`, copied by value, and the list of keys it covered. */
export function captureCheckpointGameMetadata(metadata: Record<string, unknown>): Record<string, unknown> {
  const captured: Record<string, unknown> = {};
  for (const key of CHECKPOINT_GAME_METADATA_KEYS) {
    if (metadata[key] !== undefined) captured[key] = metadata[key];
  }
  return { ...structuredClone(captured), [CHECKPOINT_CAPTURED_KEYS_FIELD]: [...CHECKPOINT_GAME_METADATA_KEYS] };
}

/** The keys a capture covered: the ones it names, or the original list for a capture that names none. */
function checkpointCapturedKeys(captured: Record<string, unknown>): readonly string[] {
  const named = captured[CHECKPOINT_CAPTURED_KEYS_FIELD];
  if (!Array.isArray(named)) return CHECKPOINT_GAME_METADATA_KEYS_V1;
  // Never more than today's list: a key named here but since dropped from it is left alone.
  return CHECKPOINT_GAME_METADATA_KEYS.filter((key) => named.includes(key));
}

/**
 * The metadata patch that puts a checkpoint's captured keys back. A key the checkpoint saw is
 * restored; one it did not see, but which exists now, is cleared, so a rewind also drops what was
 * added later (an NPC met after the save). Two keys follow the ones they belong to: the shared party
 * sheet's revision moves FORWARD, so a sheet open from before the load is refused as stale instead of
 * saving over the restored one, and the inventory's record of the current turn's tellings is dropped,
 * because it describes stacks the load just replaced.
 */
export function buildCheckpointGameMetadataRestore(
  captured: Record<string, unknown>,
  current: Record<string, unknown>,
): Record<string, unknown> {
  const patch: Record<string, unknown> = {};
  for (const key of checkpointCapturedKeys(captured)) {
    if (Object.hasOwn(captured, key)) patch[key] = structuredClone(captured[key]);
    else if (current[key] != null) patch[key] = null;
  }
  if (Object.hasOwn(patch, "gamePartySheet")) patch.gamePartySheetRevision = gamePartySheetRevision(current) + 1;
  if (Object.hasOwn(patch, "gameInventory")) patch.gameInventoryTurn = null;
  return patch;
}

/**
 * The world's hand-edits layer at capture time (#7783): `{ edits }`, with `edits: null` for a world
 * without any, so a load clears edits added after the save. Null for a chat with no world: there is
 * nothing to put back, which is different from a world whose layer was empty. Beside it, the places
 * the story has added to the world so far (`dungeons`: dungeons, and towns the map lacked).
 */
export function captureCheckpointWorldEdits(
  metadata: Record<string, unknown>,
): { edits: unknown; dungeons: unknown[] } | null {
  const world = metadata.gameWorld;
  if (!world || typeof world !== "object" || Array.isArray(world)) return null;
  const { edits, dungeons } = world as { edits?: unknown; dungeons?: unknown };
  return { edits: structuredClone(edits ?? null), dungeons: Array.isArray(dungeons) ? structuredClone(dungeons) : [] };
}

/** The world with the story's own places as a checkpoint captured them, or null when they are the same, or the capture is
 *  from before they were kept. */
export function restoredCheckpointWorldPlaces(captured: unknown, world: unknown): Record<string, unknown> | null {
  const kept = (captured as { dungeons?: unknown } | null | undefined)?.dungeons;
  if (!Array.isArray(kept) || !world || typeof world !== "object" || Array.isArray(world)) return null;
  const { dungeons, ...rest } = world as Record<string, unknown>;
  if (sameGameDataValue(Array.isArray(dungeons) ? dungeons : [], kept)) return null;
  return { ...rest, ...(kept.length ? { dungeons: kept } : {}) };
}

export interface CheckpointWorldEditsRestore {
  /** The `gameWorld` patch that puts the captured layer back, or null when nothing should change. */
  patch: { gameWorld: Record<string, unknown> } | null;
  /** Why a captured layer was left as it is (the load logs it), or null. */
  refusal: string | null;
}

/**
 * The `gameWorld` patch that puts a checkpoint's captured hand-edits layer back (#7783), checked
 * the way `PUT /game/:chatId/world/edits` checks a layer: against the world and its towns, and
 * against the game's story as it stands after the rest of the load — the story is restored by the
 * same load, so the pair that fit when the checkpoint was taken still fits afterwards.
 * `metadataAfterRestore` is the chat metadata the load's other keys produce. When the current layer
 * already is the captured one there is nothing to write, so such a load takes no lock.
 */
export function buildCheckpointWorldEditsRestore(
  captured: unknown,
  metadataAfterRestore: Record<string, unknown>,
): CheckpointWorldEditsRestore {
  const nothing: CheckpointWorldEditsRestore = { patch: null, refusal: null };
  if (!captured || typeof captured !== "object" || Array.isArray(captured)) return nothing;
  const storedWorld = metadataAfterRestore.gameWorld;
  if (!storedWorld || typeof storedWorld !== "object" || Array.isArray(storedWorld)) return nothing;

  const rawEdits = (captured as { edits?: unknown }).edits;
  const parsed = rawEdits == null ? null : worldEditsSchema.safeParse(rawEdits);
  if (parsed && !parsed.success) return { patch: null, refusal: "the saved hand edits are not valid" };
  const edits = parsed?.success && !worldEditsEmpty(parsed.data) ? worldEditsVersioned(parsed.data) : undefined;
  // Nothing to put back: the chat already carries the captured layer. Then a load writes no world and
  // re-saves no snapshot for it, so the common rewind (the layer unchanged) costs nothing here.
  if (sameGameDataValue((storedWorld as { edits?: unknown }).edits, edits)) return nothing;

  const game = gameWorldFromMetadata(metadataAfterRestore, "home");
  if (!game) return { patch: null, refusal: "this game's world could not be loaded" };
  if (edits) {
    const issues = [...worldEditIssues(game, edits), ...worldTownEditIssues(game, edits)];
    if (issues.length) return { patch: null, refusal: issues[0] ?? "the saved hand edits do not match this world" };
  }
  // The story is restored by the same load: check it against the world as these edits leave it, so a
  // corrupt capture cannot bring back a pair that no longer fits (that story would read as inactive).
  const restoredGame = { ...game, edits, world: compileGameWorld({ ...game, edits }) };
  if (metadataAfterRestore.gameStory != null && !gameStoryFromMetadata(metadataAfterRestore, restoredGame)) {
    return { patch: null, refusal: "the game's story no longer matches the saved hand edits" };
  }

  const { edits: _current, ...stored } = storedWorld as Record<string, unknown>;
  return { patch: { gameWorld: edits ? { ...stored, edits } : stored }, refusal: null };
}

/** Auto-checkpoints fire at session start/end and at every combat start/end, and each row carries
 *  full copies of the captured snapshots. On the in-memory file store that is permanent heap plus a
 *  shard rewrite per checkpoint, so only the newest few PER TRIGGER TYPE are kept. A manual
 *  checkpoint is the user's explicit save point and is never pruned (#5110). */
export const MAX_AUTO_CHECKPOINTS_PER_TRIGGER = 5;

/** Delete the oldest auto-checkpoints (everything except `manual`) beyond
 *  {@link MAX_AUTO_CHECKPOINTS_PER_TRIGGER} for each trigger type in a chat. `protectId` is the
 *  id of a checkpoint that must survive regardless (the row `create` just inserted), so a
 *  same-millisecond `createdAt` collision can never prune the checkpoint we are about to return. */
export async function pruneAutoCheckpoints(db: DB, chatId: string, protectId?: string): Promise<void> {
  const autoRows = await db
    .select({
      id: gameCheckpoints.id,
      triggerType: gameCheckpoints.triggerType,
      createdAt: gameCheckpoints.createdAt,
    })
    .from(gameCheckpoints)
    .where(and(eq(gameCheckpoints.chatId, chatId), ne(gameCheckpoints.triggerType, "manual")));

  const byTrigger = new Map<string, Array<{ id: string; createdAt: string }>>();
  for (const row of autoRows) {
    const bucket = byTrigger.get(row.triggerType) ?? [];
    bucket.push({ id: row.id, createdAt: row.createdAt });
    byTrigger.set(row.triggerType, bucket);
  }

  const overflowIds: string[] = [];
  for (const bucket of byTrigger.values()) {
    if (bucket.length <= MAX_AUTO_CHECKPOINTS_PER_TRIGGER) continue;
    // Newest first. createdAt is an ISO-8601 string (lexical order == chronological); id is a
    // deterministic tiebreak for the rare same-millisecond collision.
    bucket.sort((a, b) => (a.createdAt === b.createdAt ? (a.id < b.id ? 1 : -1) : a.createdAt < b.createdAt ? 1 : -1));
    // Retain exactly MAX rows, but always keep protectId — the row create() just inserted. A
    // same-millisecond createdAt tie can sort that fresh row out of the newest MAX by the id
    // tiebreak even though it is by definition the newest, so keep it plus the newest others up
    // to the cap. This still evicts down to MAX (keeping protectId out of the overflow slice
    // alone would leave MAX+1 rows behind).
    const keep = new Set<string>();
    if (protectId !== undefined && bucket.some((row) => row.id === protectId)) keep.add(protectId);
    for (const row of bucket) {
      if (keep.size >= MAX_AUTO_CHECKPOINTS_PER_TRIGGER) break;
      keep.add(row.id);
    }
    for (const row of bucket) {
      if (!keep.has(row.id)) overflowIds.push(row.id);
    }
  }

  if (overflowIds.length > 0) {
    await db
      .delete(gameCheckpoints)
      .where(and(eq(gameCheckpoints.chatId, chatId), inArray(gameCheckpoints.id, overflowIds)));
    logger.debug("Pruned %d expired auto-checkpoint(s) for chat %s", overflowIds.length, chatId);
  }
}

/** Per-chat promise tail that serializes checkpoint insert+prune. `create` inserts then prunes
 *  across an await, so two concurrent automatic creates on one chat could otherwise both read the
 *  same over-cap bucket and build overlapping delete sets — which, under a `createdAt` tie, can
 *  delete both freshly-inserted rows and leave the bucket below the cap. Module-level so every
 *  `createCheckpointService(db)` instance shares one tail per chat. */
const checkpointWriteTails = new Map<string, Promise<unknown>>();
function withCheckpointWriteLock<T>(chatId: string, task: () => Promise<T>): Promise<T> {
  const previous = checkpointWriteTails.get(chatId) ?? Promise.resolve();
  const run = previous.then(task, task);
  const tail = run.catch(() => undefined);
  checkpointWriteTails.set(chatId, tail);
  void tail.finally(() => {
    if (checkpointWriteTails.get(chatId) === tail) checkpointWriteTails.delete(chatId);
  });
  return run;
}

export function createCheckpointService(db: DB) {
  return {
    async create(input: CreateCheckpointInput): Promise<string> {
      const capturedGameRows = await db
        .select()
        .from(gameStateSnapshots)
        .where(and(eq(gameStateSnapshots.chatId, input.chatId), eq(gameStateSnapshots.id, input.snapshotId)))
        .limit(1);
      const capturedGameSnapshot = capturedGameRows[0];
      if (!capturedGameSnapshot || capturedGameSnapshot.chatId !== input.chatId) {
        throw new Error("Checkpoint Game snapshot is missing or belongs to another chat");
      }

      const capturedSpatialRows = input.spatialSnapshotId
        ? await db
            .select()
            .from(spatialContextSnapshots)
            .where(
              and(
                eq(spatialContextSnapshots.chatId, input.chatId),
                eq(spatialContextSnapshots.id, input.spatialSnapshotId),
              ),
            )
            .limit(1)
        : await db
            .select()
            .from(spatialContextSnapshots)
            .where(
              and(
                eq(spatialContextSnapshots.chatId, input.chatId),
                eq(spatialContextSnapshots.messageId, capturedGameSnapshot.messageId),
                eq(spatialContextSnapshots.swipeIndex, capturedGameSnapshot.swipeIndex),
              ),
            )
            .limit(1);
      const capturedSpatialSnapshot = capturedSpatialRows[0] ?? null;
      if (capturedSpatialSnapshot && capturedSpatialSnapshot.chatId !== input.chatId) {
        throw new Error("Checkpoint spatial context snapshot belongs to another chat");
      }

      // Engine-state blobs (turn-games AND game-surface Experiences) are captured by VALUE at
      // create time (#5102): the legacy restore re-lookup keyed on createdAt breaks whenever a
      // writer delete-recreates one anchor (every experience save within a narration turn, and
      // silent turn games), because the checkpoint-time row's timestamp moves past the
      // checkpoint. Newest row per gameType = the world "now", mirroring snapshotData.
      // Both reads hold the queue a Choose Your Action fight ends under, so its rewards and its end are seen together.
      const [chat, engineRows] = await withChatMetadataPatchQueue(input.chatId, async () => [
        await createChatsStorage(db).getById(input.chatId),
        await createGameEngineStateStorage(db).latestPerGameType(input.chatId),
      ]);
      const capturedMetadata = chat ? parseJsonRecord(chat.metadata) : null;
      const cyaOpen = openCyaPointer(capturedMetadata);
      const capturedEngineStates = engineRows.map((row): CapturedEngineState => ({
        gameType: row.gameType,
        schemaVersion: row.schemaVersion,
        state: row.state,
        ...(row.gameType.startsWith(ENGINE_FIGHT_PREFIX) ? { messageId: row.messageId } : {}),
        ...(row.gameType === CYA_NAMESPACE && cyaOpen?.startMessageId === row.messageId ? { open: cyaOpen } : {}),
      }));
      // Taken while the fight was still being set up: it is open and has no row yet, so a load begins it anew.
      if (cyaOpen && !capturedEngineStates.some((one) => one.open))
        capturedEngineStates.push({
          gameType: CYA_NAMESPACE,
          schemaVersion: 1,
          state: "",
          messageId: String(cyaOpen.startMessageId),
          open: cyaOpen,
        });

      const capturedGameMetadata = capturedMetadata ? captureCheckpointGameMetadata(capturedMetadata) : null;
      const capturedWorldEdits = capturedMetadata ? captureCheckpointWorldEdits(capturedMetadata) : null;

      const id = newId();
      // Serialize the insert + prune per chat so concurrent automatic creates cannot race on the
      // same bucket (see withCheckpointWriteLock). The snapshot reads above touch other tables and
      // stay outside the lock.
      await withCheckpointWriteLock(input.chatId, async () => {
        await db.insert(gameCheckpoints).values({
          id,
          chatId: input.chatId,
          snapshotId: input.snapshotId,
          spatialSnapshotId: capturedSpatialSnapshot?.id ?? null,
          snapshotData: JSON.stringify(capturedGameSnapshot),
          spatialSnapshotData: capturedSpatialSnapshot ? JSON.stringify(capturedSpatialSnapshot) : null,
          engineStateData: capturedEngineStates.length > 0 ? JSON.stringify(capturedEngineStates) : null,
          // Always the keys it covered, even with none of their values yet, so a load still clears what
          // came later; null stays reserved for checkpoints from before this field.
          gameMetadataData: JSON.stringify(
            capturedGameMetadata ?? { [CHECKPOINT_CAPTURED_KEYS_FIELD]: [...CHECKPOINT_GAME_METADATA_KEYS] },
          ),
          chatCharacterIdsData: chat ? JSON.stringify(readCheckpointCharacterIds(chat.characterIds)) : null,
          // Null when there was no world; `{ edits: null }` when there was one and it had no layer.
          gameWorldEditsData: capturedWorldEdits ? JSON.stringify(capturedWorldEdits) : null,
          messageId: input.messageId,
          label: input.label,
          triggerType: input.triggerType,
          location: input.location ?? null,
          gameState: input.gameState ?? null,
          weather: input.weather ?? null,
          timeOfDay: input.timeOfDay ?? null,
          turnNumber: input.turnNumber ?? null,
          createdAt: now(),
        });
        // A manual save never grows an auto bucket, so only an auto checkpoint can push a bucket
        // over the cap; skip the scan on manual creates.
        if (input.triggerType !== "manual") {
          await pruneAutoCheckpoints(db, input.chatId, id);
        }
      });
      return id;
    },

    async listForChat(chatId: string): Promise<CheckpointRow[]> {
      // Project only the list columns so the (potentially large) captured snapshot blobs are
      // never copied out of the store just to be stripped again — the list never needs them.
      const rows = await db
        .select({
          id: gameCheckpoints.id,
          chatId: gameCheckpoints.chatId,
          snapshotId: gameCheckpoints.snapshotId,
          spatialSnapshotId: gameCheckpoints.spatialSnapshotId,
          messageId: gameCheckpoints.messageId,
          label: gameCheckpoints.label,
          triggerType: gameCheckpoints.triggerType,
          location: gameCheckpoints.location,
          gameState: gameCheckpoints.gameState,
          weather: gameCheckpoints.weather,
          timeOfDay: gameCheckpoints.timeOfDay,
          turnNumber: gameCheckpoints.turnNumber,
          createdAt: gameCheckpoints.createdAt,
        })
        .from(gameCheckpoints)
        .where(eq(gameCheckpoints.chatId, chatId))
        .orderBy(desc(gameCheckpoints.createdAt));
      // The projection already omits every blob column (snapshotData, spatialSnapshotData,
      // engineStateData, gameMetadataData, chatCharacterIdsData), so the rows are list-shaped as-is.
      return rows as CheckpointRow[];
    },

    async getById(id: string, chatId?: string): Promise<StoredCheckpointRow | null> {
      const condition = chatId
        ? and(eq(gameCheckpoints.chatId, chatId), eq(gameCheckpoints.id, id))
        : eq(gameCheckpoints.id, id);
      const rows = await db.select().from(gameCheckpoints).where(condition).limit(1);
      return (rows[0] as StoredCheckpointRow) ?? null;
    },

    async deleteForChat(chatId: string): Promise<void> {
      await db.delete(gameCheckpoints).where(eq(gameCheckpoints.chatId, chatId));
    },

    async deleteById(id: string, chatId?: string): Promise<void> {
      const condition = chatId
        ? and(eq(gameCheckpoints.chatId, chatId), eq(gameCheckpoints.id, id))
        : eq(gameCheckpoints.id, id);
      await db.delete(gameCheckpoints).where(condition);
    },
  };
}

/** A manual checkpoint, and loading one back into the chat with the game state it captured. */
export function createGameCheckpoints(
  db: DB,
  options: { roomSessions?: Pick<MultiplayerService, "gameChanged"> },
  withExperienceStateWriteLock: ReturnType<typeof createExperienceState>["withExperienceStateWriteLock"],
) {
  const createCheckpoint = async (input: z.infer<typeof gameRouteCheckpointCreateSchema>) => {
    const checkpoints = createCheckpointService(db);
    const stateStore = createGameStateStorage(db);
    const spatialStore = createSpatialContextStorage();
    const chats = createChatsStorage(db);
    const chat = await chats.getById(input.chatId);
    if (!chat) throw new Error("Chat not found");

    const snapshot = await stateStore.getLatest(input.chatId);
    if (!snapshot) throw new Error("No game state snapshot to checkpoint");
    const spatialState = await resolveEffectiveSpatialState(input.chatId, {}, chat.metadata);
    const spatialSnapshot =
      spatialState.snapshot ??
      (spatialState.definition?.enabled && spatialState.currentLocationId
        ? await spatialStore.replaceBootstrap({
            chatId: input.chatId,
            currentLocationId: spatialState.currentLocationId,
            definitionRevision: spatialState.definitionRevision,
            source: "bootstrap",
            transitionCommandId: null,
            transitionPayloadHash: null,
          })
        : null);

    const id = await checkpoints.create({
      chatId: input.chatId,
      snapshotId: snapshot.id,
      spatialSnapshotId: spatialSnapshot?.id ?? null,
      messageId: snapshot.messageId,
      label: input.label,
      triggerType: input.triggerType as CheckpointTrigger,
      location: snapshot.location,
      gameState: null, // filled by caller if needed
      weather: snapshot.weather,
      timeOfDay: snapshot.time,
      turnNumber: null,
    });

    return { id };
  };

  const loadCheckpoint = async (input: z.infer<typeof gameRouteCheckpointLoadSchema>) => {
    const checkpointSvc = createCheckpointService(db);
    const cp = await checkpointSvc.getById(input.checkpointId, input.chatId);
    if (!cp) throw new Error("Checkpoint not found");
    if (cp.chatId !== input.chatId) throw new Error("Checkpoint does not belong to this chat");

    // Stop can leave a reply awaiting recovery after the request passes the route hook.
    // Hold the queue from the fresh check through every restore write, including the anchor.
    // Both the experience and world writers take their own lock before the metadata queue.
    const capturedWorldEdits = parseJsonField<unknown>(cp.gameWorldEditsData, null);
    const restore = () =>
      withChatMetadataPatchQueue(input.chatId, () =>
        // Counted again once all of it is written: a fight begun while it was read what was there before.
        restoreCheckpoint(input, cp, capturedWorldEdits).finally(() => countCheckpointLoad(input.chatId)),
      );
    return withExperienceStateWriteLock(input.chatId, () =>
      capturedWorldEdits == null ? restore() : withWorldLock(`edits:${input.chatId}`, restore),
    );
  };

  /**
   * What was played after the save did not happen (Sonnet D&D playtest, 2026-12-26: the save before a lost fight gave
   * back the sheets, and the story of the defeat stayed): those messages leave the screen, the Game Master's sight and
   * the world's records, and are kept in the chat, so a save made among them can still be loaded. A fight begun after
   * the save goes, and can be fought again.
   */
  async function undoPlayedAfter(
    chats: ReturnType<typeof createChatsStorage>,
    played: Awaited<ReturnType<ReturnType<typeof createChatsStorage>["listMessages"]>>,
    cp: StoredCheckpointRow,
    by: string,
  ) {
    // The save's own message is the one its tracker row stands on, which a reply without one may have come after.
    const end = Math.max(
      played.findIndex((message) => message.id === cp.messageId),
      played.filter((message) => message.createdAt < cp.createdAt).length - 1,
    );
    if (end < 0) return null;
    const undoneBy = (message: (typeof played)[number]) => {
      const undone = recordOrEmpty(parseJsonRecord(message.extra).undoneByCheckpoint);
      return typeof undone.by === "string" ? { by: undone.by, hidden: undone.hidden === true } : null;
    };
    // A save among undone messages brings back what was played up to it, and undoes what took its place.
    const back = undoneBy(played[end]!)?.by;
    for (const [index, message] of played.entries()) {
      const was = undoneBy(message);
      if (index <= end) {
        if (back && was?.by === back)
          await chats.updateMessageExtra(message.id, {
            undoneByCheckpoint: null,
            ...(was.hidden ? {} : { hiddenFromAI: false }),
          });
        continue;
      }
      if (was) continue;
      await chats.updateMessageExtra(message.id, (extra) => ({
        undoneByCheckpoint: { by, ...(extra.hiddenFromAI === true ? { hidden: true } : {}) },
        hiddenFromAI: true,
      }));
    }
    const later = new Set(played.slice(end + 1).map((message) => message.id));
    // The save of a fight's beginning is made with the fight just set up under the same reply, or a moment before: it is
    // fought from the start again. (Sonnet Trophy playtest, 2026-12-26: it came back lost, in its seventh round.)
    // Begun after another load, the save stands on that load's own line, and the fight on the last reply above it.
    const reply = played
      .slice(0, end + 1)
      .filter((message) => {
        if (message.role !== "assistant" && message.role !== "narrator") return false;
        const was = undoneBy(message);
        return !was || was.by === back;
      })
      .at(-1);
    const begins =
      cp.triggerType === "combat_start"
        ? new Set([cp.messageId, played[end]!.id, ...(reply ? [reply.id] : [])])
        : new Set<string>();
    const fights = createGameEngineStateStorage(db);
    for (const row of await fights.listForChat(cp.chatId))
      if (
        row.gameType.startsWith(ENGINE_FIGHT_PREFIX) &&
        (later.has(row.messageId) || begins.has(row.messageId) || row.createdAt > cp.createdAt)
      ) {
        if (begins.has(row.messageId)) keepFightSeed(cp.chatId, row.messageId, row.state);
        await fights.deleteById(row.id, cp.chatId);
      }
    return reply?.id ?? null;
  }

  async function restoreCheckpoint(
    input: z.infer<typeof gameRouteCheckpointLoadSchema>,
    cp: StoredCheckpointRow,
    capturedWorldEdits: unknown,
  ) {
    const stateStore = createGameStateStorage(db);
    const spatialStore = createSpatialContextStorage();
    const chats = createChatsStorage(db);
    const chat = await chats.getById(input.chatId);
    if (!chat) throw new Error("Chat not found");
    const metadata = parseMeta(chat.metadata);
    assertRoomGameSettled(metadata);
    const room = hostsLiveRoom(metadata) ? (metadata.multiplayer as MultiplayerStoredRoom) : undefined;
    if (room && Object.keys(recordOrEmpty(room.round?.submissions)).length)
      throw Object.assign(new Error("Finish the multiplayer round before loading a checkpoint."), { statusCode: 409 });

    // New checkpoints carry immutable copies because the live tracker rows can
    // still be edited after capture. Older checkpoints fall back to their row IDs.
    const snapshot =
      parseJsonField<NonNullable<Awaited<ReturnType<typeof stateStore.getById>>> | null>(cp.snapshotData, null) ??
      (await stateStore.getById(cp.snapshotId, input.chatId));
    if (!snapshot) throw new Error("Checkpoint snapshot was deleted and can no longer be restored");
    if (snapshot.chatId !== input.chatId) throw new Error("Checkpoint snapshot does not belong to this chat");
    const spatialSnapshot =
      parseJsonField<NonNullable<Awaited<ReturnType<typeof spatialStore.getById>>> | null>(
        cp.spatialSnapshotData,
        null,
      ) ?? (cp.spatialSnapshotId ? await spatialStore.getById(cp.spatialSnapshotId, input.chatId) : null);
    if (cp.spatialSnapshotId && !spatialSnapshot) {
      throw new Error("Checkpoint spatial snapshot was deleted and can no longer be restored");
    }
    if (spatialSnapshot && spatialSnapshot.chatId !== input.chatId) {
      throw new Error("Checkpoint spatial snapshot does not belong to this chat");
    }

    const played = await chats.listMessages(input.chatId);
    // Create a system message to mark the restore point
    const restoreMsg = await chats.createMessage({
      chatId: input.chatId,
      role: "system",
      characterId: null,
      content: `[Checkpoint restored: ${cp.label}] The story stands again where the last reply above left it. Whatever was played after that did not happen.`,
      extra: {
        gameStateAnchor: "checkpoint_restore",
        checkpointId: cp.id,
      },
    });
    if (!restoreMsg) throw new Error("Failed to create restore message");
    const lastReply = await undoPlayedAfter(chats, played, cp, restoreMsg.id);

    // Clone the snapshot state onto the new message, preserving tracker field
    // locks and manual overrides so they keep protecting fields after a restore.
    // Tolerant parse: malformed JSON must not throw after the restore message is
    // already created, and an object value (not a string) must not be dropped.
    if (spatialSnapshot) {
      await spatialStore.replaceAtAnchor({
        chatId: input.chatId,
        messageId: restoreMsg.id,
        swipeIndex: 0,
        currentLocationId: spatialSnapshot.currentLocationId,
        definitionRevision: spatialSnapshot.definitionRevision,
        source: "definition_repair",
        transitionCommandId: null,
        transitionPayloadHash: null,
      });
    }
    const ownerSpatialProjection = await resolveOwnerSpatialProjection(
      input.chatId,
      {
        exactAnchor: { messageId: restoreMsg.id, swipeIndex: 0 },
      },
      chat.metadata,
    );
    const manualOverrides = parseJsonField<Record<string, string> | null>(snapshot.manualOverrides, null);
    if (manualOverrides && ownerSpatialProjection?.ownerMode === "game") {
      delete manualOverrides.location;
    }
    await stateStore.create(
      {
        chatId: input.chatId,
        messageId: restoreMsg.id,
        swipeIndex: 0,
        date: snapshot.date,
        time: snapshot.time,
        location:
          ownerSpatialProjection?.ownerMode === "game"
            ? formatOwnerSpatialBreadcrumb(ownerSpatialProjection)
            : snapshot.location,
        weather: snapshot.weather,
        temperature: snapshot.temperature,
        worldCustomFields: normalizeWorldCustomFields(parseJsonField(snapshot.worldCustomFields, [])),
        presentCharacters: parseJsonField(snapshot.presentCharacters, []),
        recentEvents: parseJsonField(snapshot.recentEvents, []),
        playerStats: parseJsonField(snapshot.playerStats, null),
        personaStats: parseJsonField(snapshot.personaStats, null),
        fieldLocks: parseTrackerFieldLocks(snapshot.fieldLocks),
        hiddenTrackerFields: parseTrackerHiddenFields(snapshot.hiddenTrackerFields),
        // Restoring a checkpoint restores the sheets as they stood then, spent slots included.
        rulesetLive: parseStoredRulesetLive(snapshot.rulesetLive),
        rulesetClocks: parseStoredRulesetClocks(snapshot.rulesetClocks),
        committed: true,
      },
      manualOverrides,
    );

    // #5077/#5102: engine-state snapshots (turn-games and game-surface Experiences) are anchored
    // per (message, swipe), independently of the game/spatial snapshots. Restore clones the blobs
    // the checkpoint captured BY VALUE (engineStateData, one per gameType) onto the restore anchor,
    // so getTurnGameView and the experience-state GET rewind too, through the shared resolver's
    // checkpoint_restore rule. The createdAt re-lookup is only for checkpoints made before
    // engineStateData existed; it is wrong for any writer that delete-recreates one anchor
    // (experience saves, silent turn games), whose row timestamps move PAST the checkpoint.
    countCheckpointLoad(input.chatId);
    const engineStore = createGameEngineStateStorage(db);
    const capturedEngineStates: CapturedEngineState[] = (() => {
      if (!cp.engineStateData) return [];
      try {
        const parsed = JSON.parse(cp.engineStateData);
        return Array.isArray(parsed)
          ? parsed.filter(
              (entry): entry is CapturedEngineState =>
                !!entry && typeof entry.gameType === "string" && typeof entry.state === "string",
            )
          : [];
      } catch (err) {
        // Corrupt capture: fall through to the legacy re-lookup below rather than
        // silently leaving the game on its post-checkpoint state.
        logger.error(
          err,
          "Unparseable checkpoint engineStateData for chat %s; using the legacy restore lookup",
          input.chatId,
        );
        return [];
      }
    })();
    // The save of a fight's beginning has it fought anew (above), not found as it stood.
    const fights =
      cp.triggerType === "combat_start"
        ? []
        : capturedEngineStates.filter((one) => one.gameType.startsWith(ENGINE_FIGHT_PREFIX) && one.state);
    const cyaPointer =
      cp.triggerType === "combat_start"
        ? undefined
        : capturedEngineStates.find((one) => one.gameType === CYA_NAMESPACE && one.open);
    // Open again only while the message that began it is still there.
    const cyaOpened =
      cyaPointer?.messageId && (await chats.getMessage(cyaPointer.messageId))?.chatId === input.chatId
        ? cyaPointer.open
        : undefined;
    // #5406: a restored row gets a FRESH ordinal, never the captured one, because the restore is
    // the newest write to the experience store. With the captured ordinal, the next boot comparison
    // could prefer a stale chat-metadata copy over the world the user just restored.
    //
    // The whole block runs inside the experience-state write lock, the same one the PUT holds.
    // Outside it, an autosave PUT landing at the restore anchor could allocate a HIGHER ordinal
    // than the restore and still lose the delete-then-insert race, leaving the surviving row with
    // the lower number. The restore already holds the metadata queue when allocating each ordinal.
    {
      // Only experience rows are ordered: a turn-game keeps a single store, so it has nothing to
      // compare against and its rows stay null (see game_engine_state.writeOrdinal).
      const restoreOrdinal = async (gameType: string) =>
        gameType.startsWith(EXPERIENCE_GAME_TYPE_PREFIX)
          ? await chats.allocateWriteOrdinal(input.chatId, { metadataQueueHeld: true })
          : null;
      // A fight of the Engine's own is found under the message that began it, which the load keeps: it goes back to where
      // it stood there, and a fight begun since never was. (A won fight that an earlier load had taken away was missing
      // here, so its story began it over again.)
      // One of the checkpoint's own millisecond goes as well: what the checkpoint saw of it is put back below.
      const before = new Date(Date.parse(cp.createdAt) - 1).toISOString();
      await engineStore.deleteAfter(input.chatId, before, CYA_NAMESPACE);
      for (const fight of fights) {
        if (!fight.messageId) continue;
        const row = await engineStore.getByChatAndMessage(input.chatId, fight.messageId, 0, fight.gameType);
        if (row) await engineStore.updateStateById(row.id, fight.state);
        // An older checkpoint loaded before this one had taken the fight away. It counts as begun no later than this
        // checkpoint, so loading that older one again takes it away again.
        else if ((await chats.getMessage(fight.messageId))?.chatId === input.chatId)
          await engineStore.create({
            chatId: input.chatId,
            messageId: fight.messageId,
            swipeIndex: 0,
            gameType: fight.gameType,
            schemaVersion: fight.schemaVersion,
            state: fight.state,
            committed: true,
            createdAt: cp.createdAt,
          });
      }
      if (capturedEngineStates.length > 0) {
        for (const captured of capturedEngineStates) {
          if (captured.gameType.startsWith(ENGINE_FIGHT_PREFIX)) continue;
          // Restore clones take the same monotonic stamp as the save/import family (#5405) —
          // an unstamped now() here could tie a concurrent save in the same millisecond,
          // and ties resolve differently in-process vs after a shard reload, so the NEXT
          // checkpoint's capture could flip between the restored blob and the newer save
          // across a restart.
          await engineStore.create({
            chatId: input.chatId,
            messageId: restoreMsg.id,
            swipeIndex: 0,
            gameType: captured.gameType,
            schemaVersion: typeof captured.schemaVersion === "number" ? captured.schemaVersion : 1,
            state: captured.state,
            committed: true,
            writeOrdinal: await restoreOrdinal(captured.gameType),
            createdAt: new Date(
              experienceStateStampBase(await engineStore.getLatest(input.chatId, captured.gameType)),
            ).toISOString(),
          });
        }
      } else {
        // No usable capture (pre-#5102 checkpoint, empty chat at capture time, or a
        // corrupt blob): the createdAt re-lookup is strictly better than nothing.
        const cpEngineRow = await engineStore.getLatestAtOrBefore(input.chatId, cp.createdAt);
        if (cpEngineRow && !cpEngineRow.gameType.startsWith(ENGINE_FIGHT_PREFIX)) {
          await engineStore.create({
            chatId: input.chatId,
            messageId: restoreMsg.id,
            swipeIndex: 0,
            gameType: cpEngineRow.gameType,
            schemaVersion: cpEngineRow.schemaVersion,
            state: cpEngineRow.state,
            committed: true,
            writeOrdinal: await restoreOrdinal(cpEngineRow.gameType),
            // Stamped like every other writer in the family (#5418). An unstamped now() can land
            // inside the future window a stamped burst runs ahead by (a full import stamps up to
            // ~99 ms past the clock), sorting the restored row BEHIND rows it supersedes for
            // getLatest, the anchor-cap prune and the next checkpoint's capture lookup. This branch
            // can also stamp a TURN-GAME row: in a namespace no stamped writer touched, the base is
            // plain now().
            createdAt: new Date(
              experienceStateStampBase(await engineStore.getLatest(input.chatId, cpEngineRow.gameType)),
            ).toISOString(),
          });
        }
      }
    }

    // Restore chat metadata fields from checkpoint: the game's own keys it captured (#7742), and the
    // active state. A checkpoint from before gameMetadataData leaves those keys as they are, as before.
    const capturedGameMetadata = parseJsonField<Record<string, unknown> | null>(cp.gameMetadataData, null);
    const restoresGameMetadata =
      !!capturedGameMetadata && typeof capturedGameMetadata === "object" && !Array.isArray(capturedGameMetadata);
    // #7783: the world's hand-edits layer comes back in the same queued write, so the story this
    // load restores and the edits it restores are put back together (a pair captured together
    // fits). It goes through the checks and the snapshot re-save of PUT /world/edits, never a
    // direct write to gameWorld; a capture from before the field leaves the layer as it is.
    let worldEditsWrite: { previous: unknown } | null = null;
    let worldEditsRefusal: string | null = null;
    const restorePatch = (current: Record<string, unknown>): Record<string, unknown> => {
      const patch: Record<string, unknown> = {
        ...(restoresGameMetadata ? buildCheckpointGameMetadataRestore(capturedGameMetadata, current) : {}),
        ...(cp.gameState ? { gameActiveState: cp.gameState as GameActiveState } : {}),
        // The fight on the screen is the one that was on then, or none.
        ...(cyaOpened
          ? { gameCombatState: cyaOpened, gameActiveState: "combat" satisfies GameActiveState }
          : openCyaPointer(current)
            ? { gameCombatState: null, gameActiveState: (cp.gameState as GameActiveState | null) ?? "exploration" }
            : {}),
        // The save of a fight's beginning opens the fight again, however it was begun: no word of the story need say so.
        gameFightOwed: cp.triggerType === "combat_start" && lastReply && !room ? fightOwed(lastReply, false) : null,
        ...(room && { multiplayer: { ...room, revision: room.revision + 1 } }),
      };
      // Checkpoints do not rewind session status. Keep a concluded party's history with it, even after Stop.
      if (current.gameSessionStatus === "concluded" && recordOrEmpty(current.multiplayer).role === "host")
        delete patch.gamePreviousSessionSummaries;
      if (capturedWorldEdits == null) return patch;
      const places = restoredCheckpointWorldPlaces(capturedWorldEdits, current.gameWorld);
      if (places) {
        patch.gameWorld = places;
        worldEditsWrite = { previous: current.gameWorld };
      }
      // Checked against the metadata this load produces, the restored story included.
      const restored = buildCheckpointWorldEditsRestore(capturedWorldEdits, { ...current, ...patch });
      if (restored.refusal) {
        worldEditsRefusal = restored.refusal;
        return patch;
      }
      if (!restored.patch) return patch;
      worldEditsWrite = { previous: current.gameWorld };
      return { ...patch, ...restored.patch };
    };
    // The chat's characterIds column holds the party's library members, and session start trusts it
    // over gamePartyCharacterIds. So the load puts back the list it had at the save, in the same
    // queued write, or a member recruited after the save would come back at the next session.
    const capturedCharacterIds = parseJsonField<unknown>(cp.chatCharacterIdsData, null);
    const opts = { metadataQueueHeld: true };
    const applyRestore = async (storage: ReturnType<typeof createChatsStorage>) =>
      restoresGameMetadata && Array.isArray(capturedCharacterIds)
        ? await storage.patchMetadataWithCharacterIds(
            input.chatId,
            (current) => {
              const metadata = restorePatch(current);
              return {
                metadata,
                characterIds: activeGamePartyIds(
                  { ...current, ...metadata },
                  readCheckpointCharacterIds(capturedCharacterIds),
                ).filter((id) => !id.startsWith("npc:")),
              };
            },
            opts,
          )
        : cp.gameState ||
            restoresGameMetadata ||
            capturedWorldEdits != null ||
            room ||
            cyaOpened ||
            openCyaPointer(metadata)
          ? await storage.patchMetadata(input.chatId, (current) => ({ ...restorePatch(current) }), opts)
          : null;
    // One save of a chat's edits at a time, the same lock PUT /world/edits holds — and the metadata
    // restore and the snapshot it implies are one transaction: a load that fails halfway must not
    // leave the restored story beside the snapshot of the world it replaced. The metadata queue is
    // taken before the transaction, the order chats.storage documents, and the patch runs with it
    // held so the write never waits on a queue the transaction is already serialising.
    if (capturedWorldEdits == null) await applyRestore(chats);
    else
      await db.transaction(async (tx) => {
        const saved = await applyRestore(createChatsStorage(tx));
        // Assigned only inside the queued updater, so read through a typed local.
        const worldEditsWritten = worldEditsWrite as { previous: unknown } | null;
        if (worldEditsWritten && saved) {
          await saveGameWorldSnapshot(tx, input.chatId, parseMeta(saved.metadata));
        }
      });
    const worldEditsSkip = worldEditsRefusal as string | null;
    if (worldEditsSkip) {
      // The load still restores everything else; only the layer is left as it is.
      logger.warn("[game/checkpoint] %s: World Edits not restored: %s", input.chatId, worldEditsSkip);
    }

    if (room) options.roomSessions?.gameChanged(input.chatId);
    return { ok: true, messageId: restoreMsg.id };
  }

  return { createCheckpoint, loadCheckpoint };
}
