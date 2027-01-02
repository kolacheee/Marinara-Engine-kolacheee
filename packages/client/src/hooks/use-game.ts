import { useCallback, useEffect, useRef } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ApiError, api, isJsonRepairApiError, postGameStream } from "../lib/api-client";
import { captureChatMetadataVersion, chatKeys, guardServerChatSnapshot } from "./use-chats";
import { multiplayerKeys } from "./use-multiplayer";
import { lorebookKeys } from "./use-lorebooks";
import { homeFeedKeys } from "./use-home-feed";
import {
  clearPendingHudWidgetPersist,
  getHudWidgetStateSignature,
  getPendingHudWidgetPersistenceSignature,
  registerPendingHudWidgetPersistence,
  useGameModeStore,
} from "../stores/game-mode.store";
export { patchChatMetadata } from "../lib/chat-metadata-patch";
import { patchChatMetadata } from "../lib/chat-metadata-patch";
import { trackChatMetadataSave } from "../lib/chat-metadata-save-barrier";
import { readSetupDismissed } from "../lib/game-setup-dismissed";
import { useGameAssetStore } from "../stores/game-asset.store";
import { useGameStateStore } from "../stores/game-state.store";
import { generationStopId, useChatStore } from "../stores/chat.store";
import { useUIStore } from "../stores/ui.store";
import { isOverhaulLook } from "../stores/overhaul.store";
import type {
  WorldWareTrade,
  GameActiveState,
  GameState,
  GameMap,
  GameInitialSetupLabels,
  GameSetupConfig,
  GameNpc,
  DiceRollResult,
  SessionSummary,
  Combatant,
  CombatWeather,
  CombatRoundResult,
  CombatPlayerAction,
  HudWidget,
  GameBlueprint,
  TacticalCombatState,
  TacticalBattlefieldBrief,
  TacticalAction,
  TacticalEvent,
  RPGStatPool,
  WorldShopOffer,
  WorldGatherNode,
} from "@marinara-engine/shared";
import type {
  Chat,
  GameDungeonMap,
  GameDungeonWalk,
  DungeonFoeMark,
  GameWorld,
  WorldDearthKind,
  WorldJournal,
  WorldWarHeard,
  WorldRoute,
  WorldInterior,
  WorldTown,
  WorldTownVisit,
  WorldTownHd2dSpot,
  WorldTownHd2dBrief,
  WorldTownHd2dSpec,
  WorldTownDistrict,
  WorldTownBelowKept,
  WorldTownHd2dKept,
  WorldTownHd2dChronicle,
  WorldHome,
  WorldHomeHouse,
  WorldSeason,
  WorldWalk,
  GameLifeSkill,
  GameLifeSkillPoints,
  WorldRecipe,
  GameLightHold,
  WeatherType,
  WorldShipWeather,
} from "@marinara-engine/shared";
import { isJsonRecord } from "@marinara-engine/shared";
import { translate } from "../localization/i18n";

const GAME_LIST_AUTOHIDE_KEY = "marinara-game-list-autohidden";

/**
 * Collapses the chat list to give a game room. In the new layout this happens only the
 * first time a game opens on this device; after that the list keeps whatever the player chose.
 */
function collapseChatListForGame() {
  if (isOverhaulLook()) {
    try {
      if (localStorage.getItem(GAME_LIST_AUTOHIDE_KEY)) return;
      localStorage.setItem(GAME_LIST_AUTOHIDE_KEY, "1");
    } catch {
      return;
    }
  }
  useUIStore.getState().setSidebarOpen(false);
}

// ── Query Keys ──

export const gameKeys = {
  all: ["game"] as const,
  sessions: (gameId: string) => [...gameKeys.all, "sessions", gameId] as const,
  overworld: (chatId: string) => [...gameKeys.all, "overworld", chatId] as const,
  world: (chatId: string) => [...gameKeys.all, "world", chatId] as const,
  town: (chatId: string) => [...gameKeys.all, "town", chatId] as const,
  worldJournal: (chatId: string) => [...gameKeys.all, "world-journal", chatId] as const,
  dungeonMap: (chatId: string) => [...gameKeys.all, "dungeon-map", chatId] as const,
  journal: (chatId: string) => [...gameKeys.all, "journal", chatId] as const,
  /** Under the world journal's key, so its refreshes reach it, but never the same entry: this one keeps only the
   *  story's part, which the World tab's query must not read as its journal. */
  storyJournal: (chatId: string | null, turnKey: string | null) =>
    [...gameKeys.all, "world-journal", chatId, turnKey, "story"] as const,
  sceneVideos: (chatId: string | null) => [...gameKeys.all, "scene-videos", chatId] as const,
  sessionReplay: (sessionChatId: string) => [...gameKeys.all, "session-replay", sessionChatId] as const,
  marinaraUpgradePreview: (chatId: string) =>
    [...gameKeys.all, "marinara", "upgrade-legacy", "preview", chatId] as const,
};

// Types

interface CreateGameResponse {
  sessionChat: Chat;
  gameId: string;
}

interface SetupResponse {
  setup: Record<string, unknown>;
  worldOverview: string | null;
  gameNpcs?: GameNpc[];
}

interface StartGameResponse {
  status: string;
  /**
   * True when the server detected that a GM turn already exists for this chat
   * (race recovery — see #821). Callers must skip generating another initial
   * turn in this case; the existing intro is already saved.
   */
  alreadyStarted?: boolean;
}

interface StartSessionResponse {
  sessionChat: Chat;
  sessionNumber: number;
  recap: string;
}

interface ConcludeSessionResponse {
  summary: SessionSummary;
}

interface RegenerateSessionConclusionResponse {
  summary: SessionSummary;
}

interface RegenerateSessionLorebookResponse {
  sessionNumber: number;
  lorebookId: string;
  entryCount: number;
}

interface UpdateCampaignProgressionResponse {
  sessionChat: Chat;
  gameId: string;
  campaignProgression: {
    storyArc: string | null;
    plotTwists: string[];
    partyArcs: unknown[];
  };
}

export interface PartyCardChoice {
  id: string;
  name: string;
  title: string | null;
  avatarPath: string | null;
  avatarCrop: unknown;
  /** The card's library preview text, shown when it has no title. */
  summary: string | null;
}

interface RecruitPartyMemberResponse {
  rosterStatus?: "active" | "reserve";
  sessionChat: Chat;
  added: boolean;
  characterName: string;
  cardCreated: boolean;
  /** Set when several characters share the name: nothing changed, and the player picks one. */
  cardChoices?: PartyCardChoice[];
}

interface RegenerateCharacterSheetResponse {
  characterName: string;
  gameCard: {
    name: string;
    shortDescription: string;
    class: string;
    abilities: string[];
    strengths: string[];
    weaknesses: string[];
    extra: Record<string, string>;
    rpgStats?: {
      attributes: Array<{ name: string; value: number }>;
      hp: { value: number; max: number };
      pools?: RPGStatPool[];
    };
  };
}

interface RemovePartyMemberResponse {
  sessionChat: Chat;
  removed: boolean;
  characterName: string;
}

interface DiceRollResponse {
  result: DiceRollResult;
}

interface StateTransitionResponse {
  previousState: GameActiveState;
  newState: GameActiveState;
}

interface MapGenerateResponse {
  map: GameMap;
  maps?: GameMap[];
  activeGameMapId?: string | null;
}

interface MapMoveResponse {
  map: GameMap;
  maps?: GameMap[];
  activeGameMapId?: string | null;
}

interface UpdateGameWidgetsResponse {
  ok: boolean;
}

// Mirror a guarded snapshot into the active-chat store when it targets the
// active chat: several game surfaces read useChatStore.activeChat directly,
// and AppShell only re-syncs it from the detail cache in a later effect —
// without this, that gap serves stale metadata (#5641).
function syncActiveChatIfCurrent(chat: Chat) {
  const chatStore = useChatStore.getState();
  // The activeChat fallback only counts when no chat is selected: during a
  // chat switch activeChatId is already the NEW chat while activeChat still
  // holds the old one, and a delayed response for the old chat must not
  // resurrect it into the store.
  if (chatStore.activeChatId === chat.id || (!chatStore.activeChatId && chatStore.activeChat?.id === chat.id)) {
    chatStore.setActiveChat(chat);
  }
}

// Mutations

/** The layer choices `/game/create` turns a new game down over, in words that say what to do about
 *  it. The server's own message names the layers, but it is written for a log; a player who picked
 *  toggles in the wizard needs to be sent back to them. Any other refusal keeps the server's text. */
const RULESET_LAYER_REFUSAL_KEYS: Readonly<Record<string, string>> = Object.freeze({
  ruleset_layer_unknown: "game.ruleset.setup.layerUnknownRefusal",
  ruleset_layer_conflict: "game.ruleset.setup.layerConflictRefusal",
});

export function useCreateGame() {
  const qc = useQueryClient();
  const store = useGameModeStore;
  const { t } = useTranslation();

  /** Stops the making of the game while its places are named, which can take minutes: nothing of it is saved yet. */
  const cancel = useCallback(
    (chatId: string) => {
      const notStopped = () => void toast.error(t("game.setup.stopFailed"));
      void api
        .post<{ aborted?: boolean }>("/generate/abort", { chatId })
        .then((stopped) => (stopped.aborted ? undefined : notStopped()), notStopped);
    },
    [t],
  );
  const mutation = useMutation({
    mutationFn: (data: {
      name: string;
      setupConfig: GameSetupConfig;
      preferences?: string;
      shareLabels?: GameInitialSetupLabels;
      connectionId?: string;
      promptPresetId?: string;
      chatId?: string;
    }) => api.post<CreateGameResponse>("/game/create", data),
    onSuccess: (res) => {
      // The player may have opened another chat while the game was made: that one stays the one on screen.
      const onScreen = useChatStore.getState().activeChatId;
      if (!onScreen || onScreen === res.sessionChat.id) {
        store.getState().setActiveGame(res.gameId, res.sessionChat.id);
        store.getState().setSetupActive(true);
        // Collapse sidebar when starting a new game to maximize game area
        collapseChatListForGame();
      }
      qc.invalidateQueries({ queryKey: chatKeys.list() });
    },
    onError: (err) => {
      if (isRequestCancelled(err)) {
        toast.info(t("game.setup.cancelled"));
        return;
      }
      console.error("[createGame] Error:", err);
      const code =
        err instanceof ApiError && isJsonRecord(err.payload) && typeof err.payload.code === "string"
          ? err.payload.code
          : null;
      const layerRefusal = code ? RULESET_LAYER_REFUSAL_KEYS[code] : undefined;
      toast.error(layerRefusal ? t(layerRefusal) : err.message || t("game.session.createFailed"), { duration: 10000 });
    },
  });
  return { ...mutation, cancel };
}

/**
 * Whether a request ended because it was cancelled, not because it failed: aborted on this side, or world setup's 499
 * when the setup stops before the Stop request's own answer arrives.
 */
export function isRequestCancelled(error: unknown): boolean {
  return (
    (error instanceof DOMException && error.name === "AbortError") ||
    (error instanceof ApiError && error.status === 499)
  );
}

/**
 * World setup. `cancel` stops a setup in flight (at maximum reasoning one can run for half an hour) through
 * the chat's generation Stop, as a closed request no longer does (#10939). The request is dropped only once the server
 * has stopped the setup: a Stop that does not go through says so, and the setup's own answer still arrives.
 */
/** The lists that leave a game out while it is still in its setup: the Games list and Home's Recent chats. */
function refreshGameLists(qc: ReturnType<typeof useQueryClient>) {
  void qc.invalidateQueries({ queryKey: chatKeys.list() });
  void qc.invalidateQueries({ queryKey: homeFeedKeys.all });
}

export function useGameSetup({ quietFailure = false }: { quietFailure?: boolean } = {}) {
  const qc = useQueryClient();
  const store = useGameModeStore;
  const { t } = useTranslation();
  const runningRef = useRef<{ chatId: string; controller: AbortController; stopping?: boolean } | null>(null);

  const mutation = useMutation({
    mutationFn: (data: {
      chatId: string;
      connectionId?: string;
      promptPresetId?: string | null;
      preferences: string;
      keepSetupActive?: boolean;
    }) => {
      const running = { chatId: data.chatId, controller: new AbortController() };
      runningRef.current = running;
      return postGameStream<SetupResponse>(
        "/game/setup",
        {
          chatId: data.chatId,
          connectionId: data.connectionId,
          promptPresetId: data.promptPresetId,
          preferences: data.preferences,
          streaming: useUIStore.getState().enableStreaming,
          debugMode: useUIStore.getState().debugMode,
          stopId: generationStopId(running.controller),
        },
        t("game.request.connectionClosed"),
        running.controller.signal,
      ).finally(() => {
        if (runningRef.current === running) runningRef.current = null;
      });
    },
    onSuccess: (res, variables) => {
      // Another game may be on screen by now: its people and its own setup stay as they are.
      const openChatId = store.getState().activeSessionChatId;
      if (!openChatId || openChatId === variables.chatId) {
        if (!variables.keepSetupActive) store.getState().setSetupActive(false);
        if (Array.isArray(res.gameNpcs)) {
          store.getState().setNpcs(res.gameNpcs);
        }
      }
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.messages(variables.chatId) });
      // A game left its setup: the Games list and Home's Recent chats show it now, not after a refresh (QC panel 5,
      // M28).
      refreshGameLists(qc);
    },
    onError: (err) => {
      if (isRequestCancelled(err)) {
        toast.info(t("game.setup.cancelled"));
        return;
      }
      console.error("[gameSetup] Error:", err);
      // The repair window opens and says what happened (with Try again), so no toast repeats it.
      if (isJsonRepairApiError(err)) return;
      if (quietFailure) return;
      toast.error(err.message || t("game.session.setupFailed"), { duration: 10000 });
    },
  });
  const cancel = useCallback(() => {
    const running = runningRef.current;
    // One Stop at a time per setup: a second one still on its way could stop the next setup in this chat.
    if (!running || running.stopping) return;
    running.stopping = true;
    const notStopped = () => {
      running.stopping = false;
      if (runningRef.current === running) toast.error(t("game.setup.stopFailed"));
    };
    void api
      .post<{ aborted?: boolean }>("/generate/abort", {
        chatId: running.chatId,
        stopId: generationStopId(running.controller),
      })
      .then((stopped) => (stopped.aborted ? running.controller.abort() : notStopped()), notStopped);
  }, [t]);
  return { ...mutation, cancel };
}

export function useStartGame() {
  const qc = useQueryClient();
  const store = useGameModeStore;

  return useMutation({
    mutationFn: (data: { chatId: string }) => api.post<StartGameResponse>("/game/start", data),
    onSuccess: () => {
      const sessionChatId = store.getState().activeSessionChatId;
      if (sessionChatId) {
        const queryKey = chatKeys.detail(sessionChatId);
        const patched = patchChatMetadata(qc.getQueryData<Chat>(queryKey), { gameSessionStatus: "active" });
        if (patched) {
          qc.setQueryData(queryKey, patched);
          if (useChatStore.getState().activeChatId === sessionChatId) {
            useChatStore.getState().setActiveChat(patched);
          }
        }
        qc.invalidateQueries({ queryKey: chatKeys.detail(sessionChatId) });
      }
      refreshGameLists(qc);
    },
    onError: (err) => {
      console.error("[startGame] Error:", err);
    },
  });
}

export function useStartSession() {
  const qc = useQueryClient();
  const store = useGameModeStore;
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { gameId: string; sourceChatId?: string; connectionId?: string }) =>
      postGameStream<StartSessionResponse>("/game/session/start", data, t("game.request.connectionClosed")),
    onMutate: (variables) => {
      toast.loading(t("game.session.starting"), {
        id: `game-session-start:${variables.gameId}`,
      });
    },
    onSuccess: (res, variables) => {
      // The stream can return the storage row with JSON metadata. The lobby needs the saved setup on first mount.
      const sessionChat = patchChatMetadata(res.sessionChat, {})!;
      if (sessionChat.metadata.multiplayer?.role === "host") {
        void qc.invalidateQueries({ queryKey: multiplayerKeys.host, exact: true });
      }
      // Deliberately unguarded (#5641): the session chat id is unknown until
      // the response arrives, and a chat being started/switched to has no
      // concurrent local metadata edits to protect.
      qc.setQueryData(chatKeys.detail(sessionChat.id), sessionChat);
      const chatStore = useChatStore.getState();
      if (chatStore.activeChatId === variables.sourceChatId) {
        useGameAssetStore.getState().resetPlaybackState();
        store.getState().setActiveGame(variables.gameId, sessionChat.id);
        store.getState().setSessionNumber(res.sessionNumber);
        chatStore.setActiveChatId(sessionChat.id);
        chatStore.setActiveChat(sessionChat);
      }
      toast.success(t("game.session.ready", { number: res.sessionNumber }), {
        id: `game-session-start:${variables.gameId}`,
      });
      qc.invalidateQueries({ queryKey: chatKeys.list() });
      qc.invalidateQueries({ queryKey: gameKeys.sessions(variables.gameId) });
      qc.invalidateQueries({ queryKey: chatKeys.messages(sessionChat.id) });
    },
    onError: (err, variables) => {
      console.error("[startSession] Error:", err);
      toast.error(err.message || t("game.session.startFailed"), {
        id: `game-session-start:${variables.gameId}`,
      });
    },
  });
}

export function useConcludeSession() {
  const qc = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { chatId: string; connectionId?: string; nextSessionRequest?: string }) =>
      postGameStream<ConcludeSessionResponse>(
        "/game/session/conclude",
        { ...data, streaming: useUIStore.getState().enableStreaming },
        t("game.session.conclude.connectionClosed"),
      ),
    onMutate: (variables) => {
      console.info("[game/session/conclude] Starting conclude request", variables);
      toast.loading(t("game.session.ending"), {
        id: `game-session-conclude:${variables.chatId}`,
      });
    },
    onSuccess: (_, variables) => {
      console.info("[game/session/conclude] Conclude request completed", variables);
      toast.success(t("game.session.concluded"), {
        id: `game-session-conclude:${variables.chatId}`,
      });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.messages(variables.chatId) });
      // Game Lorebook Keeper finishes in the background after the conclusion
      // response. Refresh the chat at bounded intervals so its running/failure
      // state and retry action appear without requiring a page reload.
      for (const delay of [1_500, 5_000, 15_000, 30_000, 60_000, 120_000]) {
        window.setTimeout(() => {
          void qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
        }, delay);
      }
    },
    onError: (err, variables) => {
      console.error("[game/session/conclude] Error:", err);
      if (isJsonRepairApiError(err)) {
        toast.info(t("game.session.reviewSummaryJson"), {
          id: `game-session-conclude:${variables.chatId}`,
          duration: 8000,
        });
        return;
      }
      toast.error(err.message || t("game.session.endFailed"), {
        id: `game-session-conclude:${variables.chatId}`,
      });
    },
  });
}

export function useRegenerateSessionConclusion() {
  const qc = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { chatId: string; sessionNumber: number; connectionId?: string }) =>
      postGameStream<RegenerateSessionConclusionResponse>(
        "/game/session/regenerate-conclusion",
        data,
        t("game.request.connectionClosed"),
      ),
    onMutate: (variables) => {
      toast.loading(t("game.session.regeneratingConclusion", { number: variables.sessionNumber }), {
        id: `game-session-regenerate:${variables.chatId}:${variables.sessionNumber}`,
      });
    },
    onSuccess: (_, variables) => {
      toast.success(t("game.session.conclusionRegenerated", { number: variables.sessionNumber }), {
        id: `game-session-regenerate:${variables.chatId}:${variables.sessionNumber}`,
      });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.messages(variables.chatId) });
    },
    onError: (err, variables) => {
      console.error("[game/session/regenerate-conclusion] Error:", err);
      if (isJsonRepairApiError(err)) {
        toast.info(t("game.session.reviewConclusionJson"), {
          id: `game-session-regenerate:${variables.chatId}:${variables.sessionNumber}`,
          duration: 8000,
        });
        return;
      }
      toast.error(err.message || t("game.session.regenerateConclusionFailed"), {
        id: `game-session-regenerate:${variables.chatId}:${variables.sessionNumber}`,
      });
    },
  });
}

export function useRegenerateSessionLorebook() {
  const qc = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { chatId: string; sessionNumber: number; connectionId?: string }) =>
      postGameStream<RegenerateSessionLorebookResponse>(
        "/game/session/regenerate-lorebook",
        { ...data, streaming: useUIStore.getState().enableStreaming },
        t("game.request.connectionClosed"),
      ),
    onMutate: (variables) => {
      toast.loading(t("game.session.regeneratingLorebook", { number: variables.sessionNumber }), {
        id: `game-session-lorebook:${variables.chatId}:${variables.sessionNumber}`,
      });
    },
    onSuccess: (result, variables) => {
      toast.success(t("game.session.lorebookUpdated", { count: result.entryCount }), {
        id: `game-session-lorebook:${variables.chatId}:${variables.sessionNumber}`,
      });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: lorebookKeys.all });
      if (result.lorebookId) {
        qc.invalidateQueries({ queryKey: lorebookKeys.entries(result.lorebookId) });
      }
    },
    onError: (err, variables) => {
      console.error("[game/session/regenerate-lorebook] Error:", err);
      if (isJsonRepairApiError(err)) {
        toast.info(t("game.session.reviewLorebookJson"), {
          id: `game-session-lorebook:${variables.chatId}:${variables.sessionNumber}`,
        });
        return;
      }
      toast.error(err.message || t("game.session.regenerateLorebookFailed"), {
        id: `game-session-lorebook:${variables.chatId}:${variables.sessionNumber}`,
      });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

export function useUpdateCampaignProgression() {
  const qc = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { chatId: string; sessionNumber: number; connectionId?: string }) =>
      postGameStream<UpdateCampaignProgressionResponse>(
        "/game/session/update-campaign-progression",
        data,
        t("game.request.connectionClosed"),
      ),
    onMutate: (variables) => {
      toast.loading(t("game.session.updatingPlotArcs", { number: variables.sessionNumber }), {
        id: `game-campaign-progression:${variables.chatId}:${variables.sessionNumber}`,
      });
      return { metadataVersion: captureChatMetadataVersion(variables.chatId) };
    },
    onSuccess: (res, variables, context) => {
      const guardedChat = guardServerChatSnapshot(qc, res.sessionChat, context?.metadataVersion ?? 0);
      qc.setQueryData(chatKeys.detail(res.sessionChat.id), guardedChat);
      syncActiveChatIfCurrent(guardedChat);
      toast.success(t("game.session.plotArcsUpdated", { number: variables.sessionNumber }), {
        id: `game-campaign-progression:${variables.chatId}:${variables.sessionNumber}`,
      });
      qc.invalidateQueries({ queryKey: chatKeys.detail(res.sessionChat.id) });
      qc.invalidateQueries({ queryKey: chatKeys.list() });
      qc.invalidateQueries({ queryKey: gameKeys.sessions(res.gameId) });
    },
    onError: (err, variables) => {
      console.error("[game/session/update-campaign-progression] Error:", err);
      if (isJsonRepairApiError(err)) {
        toast.info(t("game.session.reviewPlotJson"), {
          id: `game-campaign-progression:${variables.chatId}:${variables.sessionNumber}`,
          duration: 8000,
        });
        return;
      }
      toast.error(err.message || t("game.session.updatePlotArcsFailed"), {
        id: `game-campaign-progression:${variables.chatId}:${variables.sessionNumber}`,
      });
    },
  });
}

export function useRecruitPartyMember() {
  const { t } = useTranslation();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      chatId: string;
      characterName: string;
      characterId?: string | null;
      connectionId?: string;
      copyOf?: string;
      condition?: string;
      /** MRPG games: the joiner's level, growths and stats as the Game Master wrote them. */
      mrpg?: { level?: number; growths?: string; stats?: string };
    }) => api.post<RecruitPartyMemberResponse>("/game/party/recruit", data),
    onMutate: (variables) => ({ metadataVersion: captureChatMetadataVersion(variables.chatId) }),
    onSuccess: (res, variables, context) => {
      const guardedChat = guardServerChatSnapshot(qc, res.sessionChat, context?.metadataVersion ?? 0);
      qc.setQueryData(chatKeys.detail(variables.chatId), guardedChat);
      syncActiveChatIfCurrent(guardedChat);
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.list() });
      if (res.added) {
        toast.success(
          t(res.rosterStatus === "reserve" ? "game.roster.joinedReserve" : "game.roster.joinedParty", {
            name: res.characterName,
          }),
        );
      } else if (res.cardCreated) {
        toast.success(t("game.roster.cardCreated", { name: res.characterName }));
      }
    },
    onError: (err) => {
      console.error("[recruitPartyMember] Error:", err);
      toast.error(err.message || t("game.roster.recruitFailed"));
    },
  });
}

export function useRegenerateCharacterSheet() {
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: {
      chatId: string;
      characterId: string;
      characterName: string;
      connectionId?: string;
      debugMode?: boolean;
    }) => api.post<RegenerateCharacterSheetResponse>("/game/character-sheet/regenerate", data),
    onSuccess: (res) => {
      toast.success(t("game.characterSheet.regenerate.ready", { name: res.characterName }));
    },
    onError: (err) => {
      console.error("[regenerateCharacterSheet] Error:", err);
      toast.error(err.message || t("game.characterSheet.regenerate.error"));
    },
  });
}

export function useRemovePartyMember() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: { chatId: string; characterName: string }) =>
      api.post<RemovePartyMemberResponse>("/game/party/remove", data),
    onMutate: (variables) => ({ metadataVersion: captureChatMetadataVersion(variables.chatId) }),
    onSuccess: (res, variables, context) => {
      const guardedChat = guardServerChatSnapshot(qc, res.sessionChat, context?.metadataVersion ?? 0);
      qc.setQueryData(chatKeys.detail(variables.chatId), guardedChat);
      syncActiveChatIfCurrent(guardedChat);
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.list() });
      if (res.removed) {
        toast.success(translate("game.party.left", { name: res.characterName }));
      }
    },
    onError: (err) => {
      console.error("[removePartyMember] Error:", err);
      toast.error(err.message || translate("game.party.removeFailed"));
    },
  });
}

/** Moves a companion between the active party and the reserve; with both, they change places. */
export function useMoveGameRoster() {
  const qc = useQueryClient();
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { chatId: string; rest?: string; call?: string }) =>
      api.post<{ sessionChat: Chat }>("/game/roster/move", data),
    onMutate: (variables) => ({ metadataVersion: captureChatMetadataVersion(variables.chatId) }),
    onSuccess: (res, variables, context) => {
      const guardedChat = guardServerChatSnapshot(qc, res.sessionChat, context?.metadataVersion ?? 0);
      qc.setQueryData(chatKeys.detail(variables.chatId), guardedChat);
      syncActiveChatIfCurrent(guardedChat);
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.list() });
      qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
      // who is posted where, and the beds they held (Sonnet company playtest, 2026-12-23: one called into the party
      // still read as posted at the stall until a reload)
      qc.invalidateQueries({ queryKey: ["game-company", variables.chatId] });
      toast.success(t("game.roster.moved"));
    },
    onError: (err) => {
      const why = err instanceof ApiError ? (err.payload as { why?: string } | undefined)?.why : undefined;
      toast.error(t(`game.roster.why.${why}`, { defaultValue: t("game.roster.why.other") }));
    },
  });
}

export function useRollDice() {
  const store = useGameModeStore;

  return useMutation({
    mutationFn: (data: { chatId: string; notation: string; context?: string }) =>
      api.post<DiceRollResponse>("/game/dice/roll", data),
    onSuccess: (res) => {
      store.getState().setDiceRollResult(res.result);
    },
  });
}

export function useSkillCheck() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      chatId: string;
      skill: string;
      /** Absent only beside `difficulty`, which a ruleset game reads off its own ladder. */
      dc?: number;
      advantage?: boolean;
      disadvantage?: boolean;
      preRolledD20?: number;
      who?: string;
      withAbility?: string;
      /** `for=` (1.752): what the check is made for. */
      purpose?: string;
      threshold?: number;
      bonusDice?: number;
      difficulty?: string;
      explode?: number;
      double?: number;
      reroll?: string;
      /** `plot=` (1.822): throw the plot die with the check. */
      plot?: boolean;
      /** `shift=` (1.823): bands to move the outcome. */
      shift?: number;
      /** `hunger=` (1.824): special dice among the pool. */
      hunger?: number;
      /** `gear=` (1.826): gear dice added to a grouped pool. */
      gear?: number;
      messageId?: string;
    }) =>
      api.post<{ result: import("@marinara-engine/shared").SkillCheckResult; updatedContent?: string }>(
        "/game/skill-check",
        data,
      ),
    onSuccess: (res, variables) => {
      if (res.updatedContent) {
        qc.invalidateQueries({ queryKey: chatKeys.messages(variables.chatId) });
        qc.invalidateQueries({ queryKey: lorebookKeys.active(variables.chatId) });
      }
    },
  });
}

export function useTransitionGameState() {
  const qc = useQueryClient();
  const store = useGameModeStore;

  return useMutation({
    mutationFn: (data: { chatId: string; newState: GameActiveState }) =>
      api.post<StateTransitionResponse>("/game/state/transition", data),
    onSuccess: (res, variables) => {
      store.getState().setGameState(res.newState);
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

export function useGenerateMap() {
  const qc = useQueryClient();
  const store = useGameModeStore;
  const { t } = useTranslation();

  return useMutation({
    mutationFn: (data: { chatId: string; locationType: string; context: string; connectionId?: string }) =>
      postGameStream<MapGenerateResponse>("/game/map/generate", data, t("game.request.connectionClosed")),
    onSuccess: (res, variables) => {
      if (res.maps?.length) {
        store.getState().setMaps(res.maps, res.activeGameMapId);
      } else {
        store.getState().setCurrentMap(res.map);
      }
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

export function useMoveOnMap() {
  const qc = useQueryClient();
  const store = useGameModeStore;

  return useMutation({
    mutationFn: (data: { chatId: string; position: { x: number; y: number } | string; mapId?: string | null }) =>
      api.post<MapMoveResponse>("/game/map/move", data),
    onSuccess: (res, variables) => {
      if (res.maps?.length) {
        store.getState().setMaps(res.maps, res.activeGameMapId);
      } else {
        store.getState().setCurrentMap(res.map);
      }
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: gameKeys.journal(variables.chatId) });
    },
  });
}

export function useUpdateGameWidgets() {
  const qc = useQueryClient();

  return useMutation({
    // `expected`: the widgets a caller opened (the State Editor); the save is refused when they changed since.
    mutationFn: ({ chatId, widgets, expected }: { chatId: string; widgets: HudWidget[]; expected?: unknown }) =>
      api.put<UpdateGameWidgetsResponse>(
        `/game/${chatId}/widgets`,
        expected === undefined ? { widgets } : { widgets, expected },
      ),
    onMutate: (variables) => {
      clearPendingHudWidgetPersist(variables.chatId);
      registerPendingHudWidgetPersistence(variables.chatId, variables.widgets);
    },
    onSuccess: (_, variables) => {
      useGameModeStore.getState().setHudWidgets(variables.widgets);
      const queryKey = chatKeys.detail(variables.chatId);
      const patched = patchChatMetadata(qc.getQueryData<Chat>(queryKey), { gameWidgetState: variables.widgets });
      if (patched) {
        qc.setQueryData(queryKey, patched);
        if (useChatStore.getState().activeChatId === variables.chatId) {
          useChatStore.getState().setActiveChat(patched);
        }
      }
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
    onError: (err) => {
      console.error("[updateGameWidgets] Error:", err);
    },
    onSettled: (_, __, variables) => {
      clearPendingHudWidgetPersist(variables.chatId, getHudWidgetStateSignature(variables.widgets));
    },
  });
}

// Queries

export function useGameSessions(gameId: string | null) {
  return useQuery({
    queryKey: gameKeys.sessions(gameId ?? ""),
    queryFn: () => api.get<Chat[]>(`/game/${gameId}/sessions`),
    enabled: !!gameId,
    staleTime: 2 * 60_000,
  });
}

// Sync hook — reads chat metadata and updates game store

function isNumericHudWidgetType(type: HudWidget["type"]) {
  return type === "progress_bar" || type === "gauge" || type === "relationship_meter";
}

function finiteNumber(value: unknown): number | null {
  const raw = typeof value === "string" && value.trim() ? Number(value.trim()) : value;
  return typeof raw === "number" && Number.isFinite(raw) ? raw : null;
}

function normalizeHudWidgets(widgets: readonly HudWidget[]): HudWidget[] {
  return widgets.map((w) => {
    if (isNumericHudWidgetType(w.type)) {
      const max = Math.max(1, finiteNumber(w.config.max) ?? 100);
      const value = finiteNumber(w.config.value) ?? finiteNumber(w.config.startingValue) ?? 0;
      const startingValue = finiteNumber(w.config.startingValue) ?? value;

      if (w.config.max !== max || w.config.value !== value || w.config.startingValue !== startingValue) {
        return {
          ...w,
          config: {
            ...w.config,
            max,
            startingValue,
            value,
          },
        };
      }
    }

    if (w.type === "inventory_grid" && !w.config.contents && Array.isArray((w.config as any).items)) {
      const items = (w.config as any).items as Array<{ name: string; slot?: string | number; quantity?: number }>;
      return {
        ...w,
        config: {
          ...w.config,
          contents: items.map((i) => ({
            name: i.name,
            slot: typeof i.slot === "string" ? i.slot : undefined,
            quantity: i.quantity ?? 1,
          })),
        },
      };
    }
    return w;
  });
}

export function useSyncGameState(activeChatId: string, chatMeta: Record<string, unknown>) {
  const prevChatIdRef = useRef<string | null>(null);

  // Reset game store only when the active chat changes, not on every metadata refetch
  useEffect(() => {
    if (prevChatIdRef.current && prevChatIdRef.current !== activeChatId) {
      useGameModeStore.getState().reset();
    }
    prevChatIdRef.current = activeChatId;
    return () => {
      useGameModeStore.getState().reset();
    };
  }, [activeChatId]);

  // Sync metadata into the game store
  const storedWidgetsRef = useRef<string | null>(null);
  useEffect(() => {
    if (!chatMeta.gameId) return;
    const state = useGameModeStore.getState();
    const activeGameChanged = chatMeta.gameId !== state.activeGameId;
    const activeSessionChanged = activeChatId !== state.activeSessionChatId;

    if (activeGameChanged || activeSessionChanged) {
      useGameModeStore.getState().setActiveGame(chatMeta.gameId as string, activeChatId);
      // Auto-collapse the chat sidebar when entering a game to maximize game area
      collapseChatListForGame();
    }
    if (chatMeta.gameActiveState && chatMeta.gameActiveState !== state.gameState) {
      useGameModeStore.getState().setGameState(chatMeta.gameActiveState as GameActiveState);
    }
    const metadataMaps = Array.isArray(chatMeta.gameMaps) ? (chatMeta.gameMaps as GameMap[]) : [];
    const activeMapId = typeof chatMeta.activeGameMapId === "string" ? chatMeta.activeGameMapId : null;
    if (metadataMaps.length > 0) {
      useGameModeStore.getState().setMaps(metadataMaps, activeMapId);
    } else if (chatMeta.gameMap && chatMeta.gameMap !== state.currentMap) {
      useGameModeStore.getState().setCurrentMap(chatMeta.gameMap as GameMap);
    } else if (!chatMeta.gameMap) {
      useGameModeStore.getState().setMaps([], null);
    }
    if (Array.isArray(chatMeta.gameNpcs)) {
      useGameModeStore.getState().setNpcs(chatMeta.gameNpcs as any[]);
    }
    if (chatMeta.gameSessionNumber) {
      useGameModeStore.getState().setSessionNumber(chatMeta.gameSessionNumber as number);
    }
    // A wizard the player closed on this unfinished setup stays closed until they open it again.
    if (chatMeta.gameSessionStatus === "setup" && !readSetupDismissed(activeChatId)) {
      useGameModeStore.getState().setSetupActive(true);
    }

    const bp =
      chatMeta.gameBlueprint && typeof chatMeta.gameBlueprint === "object"
        ? (chatMeta.gameBlueprint as GameBlueprint)
        : null;

    if (bp && (activeGameChanged || activeSessionChanged || !state.blueprint)) {
      useGameModeStore.getState().setBlueprint(bp);
    }

    const persistedWidgets = Array.isArray(chatMeta.gameWidgetState)
      ? normalizeHudWidgets(chatMeta.gameWidgetState as HudWidget[])
      : null;
    const blueprintWidgets = Array.isArray(bp?.hudWidgets) ? normalizeHudWidgets(bp.hudWidgets) : null;
    // A loaded save from before the widgets first changed has none stored: they are the ones the game began with again.
    const cleared = !persistedWidgets && storedWidgetsRef.current === activeChatId;
    storedWidgetsRef.current = persistedWidgets ? activeChatId : null;
    const nextWidgets =
      persistedWidgets ??
      (activeGameChanged || activeSessionChanged || cleared || state.hudWidgets.length === 0 ? blueprintWidgets : null);

    if (nextWidgets) {
      const nextSignature = getHudWidgetStateSignature(nextWidgets);
      const pendingSignature = getPendingHudWidgetPersistenceSignature(activeChatId);
      if (!pendingSignature || pendingSignature === nextSignature) {
        const currentSignature = getHudWidgetStateSignature(useGameModeStore.getState().hudWidgets);
        if (currentSignature !== nextSignature) {
          useGameModeStore.getState().setHudWidgets(nextWidgets);
        }
      }
    }
  }, [activeChatId, chatMeta]);
}

// New Game Mechanics Hooks

export function useCombatRound() {
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      combatants: Array<Omit<Combatant, "sprite">>;
      round: number;
      playerAction?: CombatPlayerAction;
      partyActions?: Record<string, CombatPlayerAction>;
      controlledId?: string;
      mechanics?: import("@marinara-engine/shared").CombatMechanic[];
    }) => api.post<{ result: CombatRoundResult; combatants: Combatant[] }>("/game/combat/round", data),
  });
}

// Tactical (grid) combat
// Mirrors useCombatRound's shape: thin mutations over the pure shared engine that
// lives server-side behind these endpoints. State round-trips through the client
// exactly like classic combat (no new DB table); the client persists the returned
// snapshot to chat metadata.

/** Start a fresh tactical battle. Server builds the seeded grid + spawns. */
export function useTacticalCombatStart() {
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      party: Combatant[];
      enemies: Combatant[];
      weather?: CombatWeather | null;
      seed?: number;
      battlefield?: TacticalBattlefieldBrief;
      /** Blueprint scene context — themes the terrain (styleNotes.environmentType). */
      environment?: string;
      /** Blueprint battlefield.formation — drives spawn placement. */
      formation?: string;
    }) =>
      api.post<{
        state: TacticalCombatState;
        /** By initiative, the turns taken before the first one the player commands. */
        opening?: { before: TacticalCombatState; events: TacticalEvent[] };
      }>("/game/combat/tactical/start", data),
  });
}

/** Apply one tactical action; server validates + resolves, running the enemy phase if it flips. */
export function useTacticalCombatAction() {
  return useMutation({
    mutationFn: (data: { chatId: string; state: TacticalCombatState; action: TacticalAction }) =>
      api.post<{ state: TacticalCombatState; events: TacticalEvent[] }>("/game/combat/tactical/action", data),
  });
}

export function useAdvanceTime() {
  const qc = useQueryClient();
  return useMutation({
    // An action's span, or a number of minutes (the overworld's real time).
    mutationFn: (data: { chatId: string; action: string } | { chatId: string; minutes: number; keepalive?: boolean }) =>
      api.post<{ time: unknown; formatted: string }>(
        "/game/time/advance",
        "minutes" in data ? { chatId: data.chatId, minutes: data.minutes } : data,
        "minutes" in data && data.keepalive ? { keepalive: true } : undefined,
      ),
    onSuccess: (res, variables) => {
      // The new hour at once: until the chat is read again the clock would stand at the old one.
      const timed = patchChatMetadata(qc.getQueryData<Chat>(chatKeys.detail(variables.chatId)), {
        gameTime: res.time,
      });
      if (timed) qc.setQueryData(chatKeys.detail(variables.chatId), timed);
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: ["game-company", variables.chatId] });
      // Sync time into the game state snapshot so WeatherEffects updates immediately
      if (res.formatted) {
        const current = useGameStateStore.getState().current;
        // (a game just left answers late: its hour is not this one's)
        if (current?.chatId === variables.chatId) {
          useGameStateStore.getState().setGameState({
            ...current,
            time: res.formatted,
          });
        }
      }
    },
  });
}

export function useUpdateWeather() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      action: string;
      location?: string;
      season?: string;
      type?: string;
      spaceTold?: string;
    }) => api.post<{ changed: boolean; weather: { type: string; temperature: number } }>("/game/weather/update", data),
    onSuccess: (res, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      // Sync weather into the game state snapshot store so WeatherEffects updates immediately
      if (res.changed && res.weather) {
        const current = useGameStateStore.getState().current;
        if (current?.chatId === variables.chatId) {
          useGameStateStore.getState().setGameState({
            ...current,
            weather: res.weather.type,
            temperature: `${res.weather.temperature}°C`,
          });
        }
      }
    },
  });
}

export function useUpdateReputation() {
  const qc = useQueryClient();
  const store = useGameModeStore;
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      actions: Array<{ npcId: string; npcName?: string; action: string; modifier?: number }>;
    }) => api.post<{ npcs: unknown[]; changes: unknown[] }>("/game/reputation/update", data),
    onSuccess: (res, variables) => {
      store.getState().setNpcs(res.npcs as any[]);
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: gameKeys.journal(variables.chatId) });
    },
  });
}

// The overworld

/** Where the party is on the overworld, the walk its next turn tells, and the places in ruins. */
export interface OverworldState {
  here: string | null;
  walk: WorldWalk | null;
  /** Free roaming: where the party stands in the wild (a map point); none when it stands at `here`. */
  at?: { x: number; y: number } | null;
  /** What the story calls the open land there, where the map has no name for it. */
  spot?: string;
  ruined: string[];
  /** Traders on the roads the party has seen, and where they are now. */
  caravans?: Array<{ id: string; at: { x: number; y: number }; from: string; to: string }>;
  /** After the fall (fork): bands of survivors on the road between settlements. */
  roadBands?: Array<{ id: string; at: { x: number; y: number }; from: string; to: string; name: string; size: number; raiders: boolean }>;
  /** Whose army is before which settlement, as far as the party has heard (a war going on). */
  fronts?: WorldWarHeard["fronts"];
  /** Towns taken in a war, and who holds them. */
  held?: Record<string, string>;
  /** Gathering nodes taken and not grown back (older servers: none). */
  nodesTaken?: string[];
  /** Gathering orders handed in (older servers: none). */
  jobsDone?: string[];
  /** The game's everyday price and coins, for quoting a transport line's fare (none: no money system). */
  fares?: {
    everyday: number;
    family: Array<{ name: string; value: number; one?: string }>;
    purse?: number;
    members?: number;
  };
  /** Who can be asked to gather or craft, with what each has practised (life skills). */
  workers?: Array<{ name: string; skills: GameLifeSkillPoints }>;
  /** A ruleset's own recipes (Capability API 1.870), in place of the setting's (none: the setting's). */
  recipes?: WorldRecipe[];
  /** Waystones the party touched (waystones.ts; older servers: none). */
  waystones?: string[];
  /** Fast travel only by what the party can take: the kit's way ids open to it (none: every way). */
  means?: string[];
  /** What the space weather around the party does to a starship's trips (none: nothing). */
  shipWeather?: WorldShipWeather;
  /** Supplies (supplies.ts, fork): what the party holds of each and how many uses each has gone short. */
  /** perUse: how many one use takes (a day's food for the party), when the read counted the party. */
  supplies?: Array<{
    id: string;
    label: string;
    use: string;
    names: string[];
    held: number;
    short: number;
    perUse?: number;
  }>;
  /** How far the party sees now, in map cells (light sets it at night). */
  sight?: number;
  /** Supplies for sale in the settlement the party stands in (none in the wild). */
  supplyShop?: Array<{
    supply: string;
    name: string;
    price: number;
    said: string;
    runsOn?: string;
    /** The trade that sells a `ware` (shared world/shop-wares.ts). */
    trade?: WorldWareTrade;
    /** The places whose makers listed it as sold there; `only`: no other shop has it. */
    at?: string[];
    only?: true;
  }>;
  /** Why prices here are not the usual ones: a siege, a failed harvest, a good year. */
  dearth?: WorldDearthKind;
  /** What the shops here give for the party's own goods, and how many pieces they still take today. */
  shopBuys?: { offers: WorldShopOffer[]; left: number };
  /** Ordering online where the party stands (modern and sci-fi settings), and the parcels on their way or come. */
  onlineShop?: {
    goods: NonNullable<OverworldState["supplyShop"]>;
    fee: { value: number; said: string };
    hours: number;
    orders: Array<{ id: string; item: string; count: number; ready: boolean; here: boolean; townName: string }>;
  };
  /** All the party's coin, wherever it is. */
  supplyPurse?: { value: number; said: string };
  /** The coins those prices are counted in. */
  supplyMoney?: Array<{ name: string; value: number; one?: string }>;
  /** What each order posted where the party stands pays, by its id. */
  orderPays?: Record<string, string>;
  /** A night's rooms where the party stands (fork): taking them is the camp act in a settlement. */
  /** A night's rooms in this town; home names the party's own house here, where the night is free. */
  lodging?: { price: number; said: string; home?: string };
  /** Exploration: the land seen, six cells to a character (explore.ts; older servers: none, no fog). */
  seen?: string;
  /** Sites the story keeps closed until the Game Master opens them, shown sealed (older servers: none). */
  locked?: Record<string, "sealed">;
  /** Sites the story keeps off the overworld until revealed. */
  hidden?: string[];
  /** HD-2D towns as the party first saw them (their plan never moves), by settlement id: the 3D map draws these. */
  towns?: Record<string, WorldTownHd2dSpec>;
  /** Towns with a building the story placed beside another (fork): their named buildings, for the map's plan. */
  townPlaced?: Record<string, Array<{ name?: string; role?: string; use?: string; kind?: string; near?: string }>>;
  /** The towns with a statue to the party in the square (world/legend.ts). */
  monuments?: string[];
  /** What the guards of the town the party is in wear: the colors of whoever holds it. */
  guards?: { town: string; main: string; second: string };
  /** The places the story holds at a season whatever the day (1.351), by place id; none: the day's. */
  seasons?: Record<string, WorldSeason>;
  /** Places the Game Master holds at night, dusk or day (environment.ts), by place id (`*` everywhere). */
  lights?: Record<string, GameLightHold>;
  /** The weather the Game Master holds places at (environment.ts), drawn on the map whatever the sky. */
  weathers?: Record<string, WeatherType>;
  /** Region spawns (MRPG games): each settlement's level band as it stands, where it came from (the map, the
   *  creator's edit or the story) and the map's own; each cell's band low level, one base-36 character a cell;
   *  and the game's difficulty, which shifts them all in play. */
  bands?: {
    settlements: Record<
      string,
      { low: number; high: number; from: "map" | "edit" | "story"; map: { low: number; high: number } }
    >;
    cells: string;
    difficulty: string;
  };
}

/** The world as the party knows it (the Journal's World tab), read again after each turn (`turnKey`), so
 *  a swipe or branch never shows another turn's world. */
export function useWorldJournal(chatId: string, turnKey: string | null) {
  return useQuery({
    queryKey: [...gameKeys.worldJournal(chatId), turnKey],
    queryFn: () => api.get<{ journal: WorldJournal | null }>(`/game/${chatId}/world-journal`),
    select: (data) => data.journal,
    enabled: !!chatId,
  });
}

/** The overworld of a game with a world, read again after each turn (`turnKey`). */
/** The game's world as the server keeps it, never made again here from its recipe.
 *  `recipe` names the stored recipe, so a world whose edits were saved is read again. */
export function useGameWorld(chatId: string, recipe: string | null) {
  return useQuery({
    queryKey: [...gameKeys.world(chatId), recipe],
    queryFn: () => api.get<{ world: GameWorld | null }>(`/game/${chatId}/world`),
    select: (data) => data.world,
    enabled: recipe !== null && !!chatId,
    staleTime: Infinity,
    // The same game's world stays on screen while its edits are read again, never another game's.
    placeholderData: (previous, previousQuery) => (previousQuery?.queryKey[2] === chatId ? previous : undefined),
  });
}

/** While a new turn's answer is on its way, the same game's last one stands: with nothing in between, the 3D town was
 *  torn down and built again after every turn. */
const keepTurnBefore =
  (chatId: string) =>
  <T>(before: T | undefined, query: { queryKey: readonly unknown[] } | undefined): T | undefined =>
    query?.queryKey.includes(chatId) ? before : undefined;

export function useOverworld(chatId: string, turnKey: string | null, enabled: boolean) {
  return useQuery({
    queryKey: [...gameKeys.overworld(chatId), turnKey],
    queryFn: () => api.get<{ overworld: OverworldState | null }>(`/game/${chatId}/overworld`),
    select: (data) => data.overworld,
    enabled: enabled && !!chatId,
    placeholderData: keepTurnBefore(chatId),
    staleTime: 30_000,
  });
}

/** Sets (or, with no band, clears) the level band of a settlement's land by hand (region spawns): the world's
 *  edit layer with that one band changed, saved against the layer it was read from. */
export function useSaveWorldBand() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      place: string;
      band: { low: number; high: number } | null;
      edits: Record<string, unknown> | null | undefined;
    }) => {
      const current = data.edits ?? null;
      const others = (Array.isArray(current?.bands) ? (current.bands as Array<{ place: string }>) : []).filter(
        (band) => band.place !== data.place,
      );
      const bands = data.band ? [...others, { place: data.place, ...data.band }] : others;
      const { bands: _old, ...rest } = current ?? { editsVersion: 1 };
      const edits = { editsVersion: 1, ...rest, ...(bands.length ? { bands } : {}) };
      return trackChatMetadataSave(data.chatId, () =>
        api.put(`/game/${data.chatId}/world/edits`, { edits, expected: current }),
      );
    },
    onSettled: (_res, _error, variables) => {
      void qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      void qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
    },
  });
}

/** A walk to a settlement: the server reads the route and passes its days on the game's clock. */
export function useOverworldWalk() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; to: string; onFoot?: boolean }) =>
      api.post<{ walk: WorldWalk; route: WorldRoute; formatted: string; sun?: string[] }>(
        `/game/${data.chatId}/overworld/walk`,
        {
          to: data.to,
          ...(data.onFoot ? { onFoot: true } : {}),
        },
      ),
    // The party is where it walked at once, so the overworld never shows it back where it set out.
    onSuccess: (res, variables) => {
      res.sun?.forEach((line) => toast.warning(line));
      qc.setQueriesData<{ overworld: OverworldState | null }>(
        { queryKey: gameKeys.overworld(variables.chatId) },
        (old) => (old?.overworld ? { overworld: { ...old.overworld, here: res.walk.to, walk: res.walk } } : old),
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
      void qc.invalidateQueries({ queryKey: ["game-company", variables.chatId] });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

/** A life skill level one of the party reached by the work just done. */
export interface OverworldLevelUp {
  name: string;
  skill: GameLifeSkill;
  level: number;
}

/** Gathering on the map (gameplay plan): a take from the node the party stands by, resolved by the Engine from
 *  data (no model call); the items go into the inventory and the GM hears of it on the next turn. */
export function useOverworldAct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; target: string; by?: string; at?: { x: number; y: number } }) =>
      api.post<{
        node: string;
        item: string;
        count: number;
        rare: boolean;
        found?: string;
        legend?: string;
        line: string;
        formatted: string;
        by?: string;
        levelUp?: OverworldLevelUp;
      }>(`/game/${data.chatId}/overworld/act`, {
        kind: "gather",
        target: data.target,
        ...(data.by ? { by: data.by } : {}),
        ...(data.at ? { at: data.at } : {}),
      }),
    onSuccess: (res, variables) => {
      qc.setQueriesData<{ overworld: OverworldState | null }>(
        { queryKey: gameKeys.overworld(variables.chatId) },
        (old) =>
          old?.overworld
            ? { overworld: { ...old.overworld, nodesTaken: [...(old.overworld.nodesTaken ?? []), res.node] } }
            : old,
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
    },
  });
}

/** Waystones (fork): touch one to put it on the party's network, or step from it to another on the network. */
export function useOverworldWaystone() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; target: string; to?: string; at?: { x: number; y: number } }) =>
      api.post<{ attuned: string[]; walk: WorldWalk | null; to: string | null; formatted: string }>(
        `/game/${data.chatId}/overworld/act`,
        {
          kind: "waystone",
          target: data.target,
          ...(data.to ? { to: data.to } : {}),
          ...(data.at ? { at: data.at } : {}),
        },
      ),
    onSuccess: (res, variables) => {
      qc.setQueriesData<{ overworld: OverworldState | null }>(
        { queryKey: gameKeys.overworld(variables.chatId) },
        (old) => (old?.overworld ? { overworld: { ...old.overworld, waystones: res.attuned } } : old),
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
      // time passed: the company's jobs ran and its stashes changed (Sonnet village playtest, 2026-12-23)
      qc.invalidateQueries({ queryKey: ["game-company", variables.chatId] });
    },
  });
}

/** A transport line for hire (fork): booked from the town the party stands in, paid in the game's money. */
export function useOverworldHire() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; line: string; to: string }) =>
      api.post<{ walk: WorldWalk; fareSaid: string | null; formatted: string }>(`/game/${data.chatId}/overworld/act`, {
        kind: "hire",
        line: data.line,
        to: data.to,
      }),
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
      // time passed: the company's jobs ran and its stashes changed (Sonnet village playtest, 2026-12-23)
      qc.invalidateQueries({ queryKey: ["game-company", variables.chatId] });
    },
  });
}

/** Crafting at a campfire or a workshop, or making camp (gameplay plan step 2): resolved by the Engine from data. */
export function useOverworldCraft() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      body:
        | { kind: "craft"; recipe: string; by?: string }
        | { kind: "research"; recipe: string; by?: string }
        | { kind: "camp"; rooms?: boolean }
        | { kind: "job"; job: string }
        | { kind: "work" }
        | { kind: "buy" | "order"; item: string; count: number }
        | { kind: "collect" }
        | { kind: "sell"; goods: string; count: number };
      at?: { x: number; y: number };
    }) =>
      api.post<{
        line: string;
        formatted: string;
        met?: boolean;
        levelUp?: OverworldLevelUp;
        /** What a rest gave the hurt of a Classic party back. */
        restored?: "full" | "half";
        /** What a night's sleep brought back on a ruleset's sheets, person by person. */
        mended?: string[];
        /** Someone still goes without food after the night. */
        hungry?: boolean;
      }>(`/game/${data.chatId}/overworld/act`, {
        ...data.body,
        ...(data.at ? { at: data.at } : {}),
      }),
    // A night's rest, a shop's price: the sheets and the purse as they stand now. (They showed the old numbers until the
    // page was loaded again.)
    onSuccess: async (_res, { chatId }) => {
      const fresh = await api.get<GameState | null>(`/chats/${chatId}/game-state`).catch(() => null);
      if (fresh && useGameStateStore.getState().current?.chatId === chatId)
        useGameStateStore.getState().setGameState(fresh);
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      qc.invalidateQueries({ queryKey: gameKeys.overworld(variables.chatId) });
      // time passed: the company's jobs ran and its stashes changed (Sonnet village playtest, 2026-12-23)
      qc.invalidateQueries({ queryKey: ["game-company", variables.chatId] });
    },
  });
}

/** Free roaming (the 3D Overworld): the party's steps since the last, sent as map points. The Engine checks
 *  them, passes their time and may stop the party where it met the land's foes (`met`). */
export function useOverworldRoam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; path: Array<{ x: number; y: number }>; untilNight?: boolean }) =>
      api.post<{
        walk: WorldWalk;
        at: { x: number; y: number };
        met: boolean;
        /** The walk ended at nightfall, short of the last step sent. */
        nightfall?: boolean;
        time: { day: number; hour: number; minute: number };
        formatted: string;
        discovered?: string[];
        supplies?: string[];
        /** What the sun did to those it harms (a ruleset's world rules). */
        sun?: string[];
        supplyChips?: OverworldState["supplies"];
      }>(`/game/${data.chatId}/overworld/roam`, { path: data.path, untilNight: data.untilNight }),
    onSuccess: (res, variables) => {
      res.sun?.forEach((line) => toast.warning(line));
      qc.setQueriesData<{ overworld: OverworldState | null }>(
        { queryKey: gameKeys.overworld(variables.chatId) },
        (old) =>
          old?.overworld
            ? {
                overworld: {
                  ...old.overworld,
                  here: res.walk.to,
                  walk: res.walk,
                  at: res.at,
                  // the roam ate food and light: the chips as they stand now
                  ...(res.supplyChips ? { supplies: res.supplyChips } : {}),
                },
              }
            : old,
      );
    },
  });
}

// ── The town (worldgen W8b) ──

/** The town the party is in, where in it the party stands, and the visit its next turn tells. */
export type TownState = WorldTown & {
  /** Where the story waits for the party in the 3D town's streets (never what waits). */
  storySpots?: Array<{ x: number; y: number; near: number }>;
  at: string;
  visit: WorldTownVisit | null;
  /** HD-2D towns (fork): the town's plan as first seen, and its chronicle drawn over it (older servers: none). */
  hd2d?: {
    spec: WorldTownHd2dSpec;
    kept: boolean;
    chron: WorldTownHd2dChronicle;
    /** A giant city's district the party is in, and all its districts. */
    district?: string;
    districts?: WorldTownDistrict[];
    /** After the fall (fork): the survivor groups that hold this settlement now, biggest first. */
    crews?: Array<{ name: string; temper: string; size: number; hold?: string; leader?: string; members?: string[]; roles?: Record<string, string>; taken?: string[]; told?: boolean }>;
    /** Walls whose group broke up, standing empty. */
    emptyHolds?: string[];
  } | null;
  /** Homes (fork): the party's homes in this town, those paid for at a door and not yet told among them. */
  homes?: WorldHome[];
  /** How many of the company's carts stand in this town (fork). */
  carts?: number;
};

/** Every home of the party's, with its settlement's name (fork, homes step 4). */
export function useGameHomes(chatId: string, turnKey: string | null, enabled: boolean) {
  return useQuery({
    queryKey: [...gameKeys.town(chatId), "homes", turnKey],
    queryFn: () => api.get<{ homes: Array<WorldHome & { place: string }> }>(`/game/${chatId}/homes`),
    select: (data) => data.homes,
    enabled: enabled && !!chatId,
  });
}

/** A house for sale at its door (fork, homes step 2): what it costs, its rent, and the party's purses. */
export interface TownHomeQuote {
  price: number;
  rent: number;
  priceSaid: string;
  rentSaid: string;
  /** The settlement's land tax on it a month, once bought (owner 2026-12-22, like Kenshi). */
  tax?: number;
  taxSaid?: string;
  purse: number;
  purseSaid: string;
  owned: boolean;
  /** Who in the party can own it: the player's character first. */
  party?: string[];
}
export type TownHomeAsk = { key: string; house: WorldHomeHouse; empty: boolean };

export function townHomeAsk(chatId: string, ask: TownHomeAsk) {
  return api.post<TownHomeQuote>(`/game/${chatId}/town/home/ask`, ask);
}

/** Storage at home (fork, homes step 3): what is kept at a home, and what the player carries. */
export interface TownHomeStore {
  home: WorldHome;
  kept: Array<{ id: string; name: string; quantity: number }>;
  carried: Array<{ id: string; name: string; quantity: number }>;
}
export function townHomeStore(chatId: string, home: string) {
  return api.get<TownHomeStore>(`/game/${chatId}/town/home/store?home=${encodeURIComponent(home)}`);
}
/** What selling the home would bring, said in the setting's money; nothing is sold. */
export function askTownHomeEnd(chatId: string, body: { home: string; how: "sold" | "left"; house?: WorldHomeHouse }) {
  return api.post<{ ok: true; said?: string }>(`/game/${chatId}/town/home/end`, { ...body, ask: true });
}
export function useTownHomeEnd() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; home: string; how: "sold" | "left"; house?: WorldHomeHouse }) => {
      const { chatId, ...body } = data;
      return api.post<{ ok: true; how: "sold" | "left"; said?: string }>(`/game/${chatId}/town/home/end`, body);
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.town(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

export function useTownHomeStore() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; home: string; id: string; take: boolean }) => {
      const { chatId, ...body } = data;
      return api.post<{ ok: true }>(`/game/${chatId}/town/home/store`, body);
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

export function useTownHome() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (
      data: TownHomeAsk & { chatId: string; how: "bought" | "rented"; words: string; owners?: string[] },
    ) => {
      const { chatId, ...body } = data;
      return api.post<{ ok: true; how: "bought" | "rented"; said: string; owner: string; key: string }>(
        `/game/${chatId}/town/home`,
        body,
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.town(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

export function useTown(chatId: string, turnKey: string | null, enabled: boolean) {
  return useQuery({
    queryKey: [...gameKeys.town(chatId), turnKey],
    queryFn: () => api.get<{ town: TownState | null }>(`/game/${chatId}/town`),
    select: (data) => data.town,
    enabled: enabled && !!chatId,
    placeholderData: keepTurnBefore(chatId),
    staleTime: 30_000,
  });
}

/** The rooms of a building in the town the party is in. */
export function useTownInterior(chatId: string, buildingId: string | null) {
  return useQuery({
    queryKey: [...gameKeys.town(chatId), "interior", buildingId],
    queryFn: () =>
      api.get<{ interior: WorldInterior }>(`/game/${chatId}/town/interior?building=${encodeURIComponent(buildingId!)}`),
    select: (data) => data.interior,
    enabled: !!chatId && !!buildingId,
    staleTime: 5 * 60_000,
  });
}

/** A walk across town to a building or the square: its minutes go on the game's clock. */
export function useTownVisit() {
  const qc = useQueryClient();
  return useMutation({
    // HD-2D towns (fork): `walked` (3D town cells since the last visit) and, for a building the world never
    // named (to "spot"), its words.
    mutationFn: (data: {
      chatId: string;
      to: string;
      label?: string;
      walked?: number;
      spot?: { x: number; y: number };
      /** The last leg went by train. */
      rode?: { line: string; from: string; minutes: number };
    }) =>
      api.post<{
        visit: WorldTownVisit;
        at: string;
        /** The way walked, as the cells after the door the party left (older servers: none). */
        path?: Array<{ x: number; y: number }>;
        minutes: number;
        formatted: string;
        sun?: string[];
      }>(`/game/${data.chatId}/town/visit`, {
        to: data.to,
        ...(data.label ? { label: data.label } : {}),
        ...(data.walked !== undefined ? { walked: data.walked } : {}),
        ...(data.rode ? { rode: data.rode } : {}),
        // a spot the story waits at
        ...(data.spot ? { at: data.spot } : {}),
      }),
    // The party is where it walked at once, so the town never shows it back where it set out.
    onSuccess: (res, variables) => {
      res.sun?.forEach((line) => toast.warning(line));
      qc.setQueriesData<{ town: TownState | null }>({ queryKey: gameKeys.town(variables.chatId) }, (old) =>
        old?.town ? { town: { ...old.town, at: res.at, visit: res.visit } } : old,
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.town(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      void qc.invalidateQueries({ queryKey: ["game-company", variables.chatId, "quests"] });
    },
  });
}

/** HD-2D towns (fork): where the party stands in the 3D town, and the town's layout for the Game Master. */
export function useTownHd2dSave() {
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      spot?: WorldTownHd2dSpot;
      brief?: WorldTownHd2dBrief;
      kept?: WorldTownHd2dKept;
      below?: WorldTownBelowKept;
    }) =>
      api.post<{ ok: true }>(`/game/${data.chatId}/town/hd2d`, {
        ...(data.spot ? { spot: data.spot } : {}),
        ...(data.brief ? { brief: data.brief } : {}),
        ...(data.kept ? { kept: data.kept } : {}),
        ...(data.below ? { below: data.below } : {}),
      }),
  });
}

/** Go to another district of a giant city: the town is drawn again as that district. */
export function useTownDistrict() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; settlementId: string; key: string }) =>
      api.post<{ ok: true }>(`/game/${data.chatId}/town/hd2d`, {
        district: { settlementId: data.settlementId, key: data.key },
      }),
    onSuccess: (_d, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.town(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

// ── Dungeon, cave and station maps ──

/** The map the party is on, and the walk on it its next turn tells. */
export function useDungeonMap(chatId: string, turnKey: string | null, enabled: boolean) {
  return useQuery({
    queryKey: [...gameKeys.dungeonMap(chatId), turnKey],
    queryFn: () =>
      api.get<{
        map: GameDungeonMap | null;
        walk: GameDungeonWalk | null;
        /** Everybody hostile on the map, and the round each walks. */
        foes?: DungeonFoeMark[];
        /** A gang holds this cave: its deepest chamber has their hoard. */
        hoard?: boolean;
        /** A cave's gathering nodes (shared dungeon-gather.ts), each marked once taken. */
        gather?: Array<WorldGatherNode & { taken?: true }>;
      }>(`/game/${chatId}/map`),
    enabled: enabled && !!chatId,
    staleTime: 30_000,
  });
}

/** A walk on the map to a cell, by the shortest way: its minutes go on the game's clock. */
export function useDungeonWalk() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; map: string; x: number; y: number }) =>
      api.post<{
        map: GameDungeonMap;
        walk: GameDungeonWalk;
        path: Array<{ x: number; y: number }>;
        minutes: number;
        formatted: string;
        /** This walk's own news on a planned building: locks it opened, a trap it set off. */
        step?: {
          unlocked: string[];
          trap?: { area: number; dc: number; what?: string; said?: string };
          /** A hidden way in the party noticed: where it leads. */
          found?: string;
          /** Somebody new is about down there. */
          stirred?: true;
        };
      }>(`/game/${data.chatId}/map/walk`, { map: data.map, x: data.x, y: data.y }),
    // The party is where it walked at once, so the map never shows it back where it set out.
    onSuccess: (res, variables) => {
      qc.setQueriesData<{ map: GameDungeonMap | null; walk: GameDungeonWalk | null }>(
        { queryKey: gameKeys.dungeonMap(variables.chatId) },
        (old) => (old ? { ...old, map: res.map, walk: res.walk } : old),
      );
      if (res.step?.stirred) void qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      void qc.invalidateQueries({ queryKey: ["game-company", variables.chatId, "quests"] });
    },
  });
}

/** The walking dead in a dead city's streets have touched the party: the fight that starts next is with them. */
export function useTownDead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; n: number; place?: string }) =>
      api.post<{ n: number }>(`/game/${data.chatId}/town/dead`, {
        n: data.n,
        ...(data.place ? { place: data.place } : {}),
      }),
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

/** Foes on the map have touched the party: the fight that starts next is with them. */
export function useDungeonMeet() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; map: string; foe: string; x: number; y: number }) =>
      api.post<{ map: GameDungeonMap; name: string }>(`/game/${data.chatId}/map/meet`, {
        map: data.map,
        foe: data.foe,
        x: data.x,
        y: data.y,
      }),
    onSuccess: (res, variables) => {
      qc.setQueriesData<{ map: GameDungeonMap | null; walk: GameDungeonWalk | null }>(
        { queryKey: gameKeys.dungeonMap(variables.chatId) },
        (old) => (old ? { ...old, map: res.map } : old),
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      void qc.invalidateQueries({ queryKey: ["game-company", variables.chatId, "quests"] });
    },
  });
}

/** Opening the door or chest the party stands beside, on a map made by hand: with the key it carries, or not at all. */
/** The party searches the walls where it stands for hidden doors (dungeon step 6); the roll is the game's own. */
export function useDungeonSearch() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; map: string }) =>
      api.post<{
        found: Array<"shortcut" | "room">;
        why?: "untrained";
        check?: { skill: string; total: number };
        map?: GameDungeonMap;
        walk?: GameDungeonWalk;
      }>(`/game/${data.chatId}/map/search`, { map: data.map }),
    onSuccess: (res, variables) => {
      if (!res.map || !res.walk) return;
      const { map, walk } = res;
      qc.setQueriesData<{ map: GameDungeonMap | null; walk: GameDungeonWalk | null }>(
        { queryKey: gameKeys.dungeonMap(variables.chatId) },
        (old) => (old ? { ...old, map, walk } : old),
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
    },
  });
}

export function useDungeonThing() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; map: string; thing: string; how?: "pick" | "force" }) =>
      api.post<{
        opened: boolean;
        why?: "locked" | "empty" | "failed" | "untrained" | "nolock";
        check?: { skill: string; total: number; dc: number };
        name: string;
        /** A lever, valve or vent used: what it did, as the story hears it. */
        used?: string;
        key?: string;
        holds?: Array<{ item: string; count: number }>;
        money?: string;
        trap?: { what: string; dc: number; said?: string };
        lore?: { title: string; text: string; place?: string };
        map?: GameDungeonMap;
        walk?: GameDungeonWalk;
      }>(`/game/${data.chatId}/map/use`, { map: data.map, thing: data.thing, ...(data.how ? { how: data.how } : {}) }),
    onSuccess: (res, variables) => {
      if (!res.map || !res.walk) return;
      const { map, walk } = res;
      qc.setQueriesData<{ map: GameDungeonMap | null; walk: GameDungeonWalk | null }>(
        { queryKey: gameKeys.dungeonMap(variables.chatId) },
        (old) => (old ? { ...old, map, walk } : old),
      );
    },
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      void qc.invalidateQueries({ queryKey: ["game-company", variables.chatId, "quests"] });
    },
  });
}

/** The party leaves the map by the way out it stands on. */
export function useDungeonLeave() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; map: string }) =>
      api.post<{ left: string }>(`/game/${data.chatId}/map/leave`, { map: data.map }),
    onSettled: async (_res, _error, variables) => {
      // The chat first: a ladder up into a town says where in it the party stands before the town is drawn.
      await qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
      void qc.invalidateQueries({ queryKey: ["game-company", variables.chatId, "quests"] });
      await qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
    },
  });
}

/** Taking the stairs the party stands on in a place deeper than one floor: down to the next floor, or up
 *  to the one above (owner 2026-11-13: separate maps per floor). */
export function useDungeonStairs() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { chatId: string; map: string }) =>
      api.post<{ map: GameDungeonMap }>(`/game/${data.chatId}/map/stairs`, { map: data.map }),
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}

/** Going down into a place in town the party stands at (a cave, a mine, a crypt, by its words), or into a
 *  site out in the world the party is at on the overworld. */
export function useDungeonEnter() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      chatId: string;
      at?: string;
      place?: string;
      below?: true;
      way?: number;
      gate?: true;
      road?: true;
    }) =>
      api.post<{ map: GameDungeonMap }>(
        `/game/${data.chatId}/map/enter`,
        data.gate || data.road
          ? data.road
            ? { road: true }
            : { gate: true }
          : data.below
            ? { below: true, ...(data.way === undefined ? {} : { way: data.way }) }
            : data.place
              ? { place: data.place }
              : { at: data.at },
      ),
    onSettled: (_res, _error, variables) => {
      qc.invalidateQueries({ queryKey: gameKeys.dungeonMap(variables.chatId) });
      qc.invalidateQueries({ queryKey: chatKeys.detail(variables.chatId) });
    },
  });
}
