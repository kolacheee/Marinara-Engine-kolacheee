import type {
  GameBondPair,
  GameFriendRow,
  GameGiftTaste,
  GameMusicMove,
  GameMusicView,
  GameRomanceStage,
  GameWorldCalendarMonth,
  StoryQuest,
  TavernMove,
  WorldServiceState,
  TavernView,
  StoryQuestEnded,
} from "@marinara-engine/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  GameCompany,
  GameReserve,
  CompanyBuildingKind,
  CompanyStation,
  CompanyTrade,
  CompanyBathRoom,
  CompanyBuildingShape,
  CompanyBuildingWork,
  CompanyGrowthWork,
  CompanyUpgrade,
  GameInventoryStack,
} from "@marinara-engine/shared";
import { toast } from "sonner";
import { api } from "../lib/api-client";
import { gameKeys } from "./use-game";
/** Whom the party serves (server game-service.service.ts). */
export interface CompanyService {
  group: string;
  role: string;
  rank?: string;
  duty?: string;
  state: WorldServiceState;
  /** Their orders still open, and the days left of each. */
  orders?: Array<{ name: string; days?: number }>;
  /** The unit of theirs the company is, and how many people the player's rank may lead. */
  unit?: string;
  command: number;
  jobs: number;
  pay?: string;
  /** Jobs before the next rank; 0 when it is earned and waits to be given; none at the top. */
  next?: number;
}
export interface CompanyView {
  company: GameCompany;
  service?: CompanyService[];
  /** How many ships the company owns: the repair job is offered only then. */
  ships?: number;
  /** The company's ships by name. */
  shipNames?: string[];
  reason?: string;
  placeId: string;
  placeName: string;
  placeNames: Record<string, string>;
  reserves: GameReserve[];
  holders: Array<string | null>;
  inventory: GameInventoryStack[];
  offers: Array<{ kind: CompanyBuildingKind; words?: string; price: number; rent: number; tax?: number }>;
  stations: Array<{ kind: CompanyStation; words: string; price: number }>;
  /** What each building here can run as, in the setting's words, with why not yet. */
  trades?: Array<{ buildingId: string; trade: CompanyTrade; words: string; reason?: string }>;
  /** Building work each building here could take. */
  growth?: Array<{
    buildingId: string;
    shape: CompanyBuildingShape;
    works?: CompanyBuildingWork;
    options: Array<{ work: CompanyGrowthWork; price: number; materials: number; days: number; reason?: string }>;
    lighting?: { windows: number; lamps: number };
    lights?: Array<{ what: "windows" | "lamp"; price: number; reason?: string }>;
    /** Lamps here are electric and burn nothing. */
    powered?: boolean;
  }>;
  /** Hired hands' daily wage each and how many a business may take; the law on drink here and a licence's price. */
  hire?: { wage: number; max: number; drink: "free" | "licence" | "prohibition"; licence: number };
  /** Build mode: a day's food here (what furniture, paint and floors are priced from) and the best woodworker posted here. */
  furnish?: { dayFood: number; woodworking: number };
  /** Each bathhouse here: its bath rooms (price, built, why not), the firewood and scented goods in store, its last day. */
  baths?: Array<{
    buildingId: string;
    rooms: Array<{ room: CompanyBathRoom; price: number; built: boolean; reason?: string }>;
    pools: Array<{
      pool: "main" | "second";
      size: "small" | "medium" | "large";
      for: "men" | "women" | "mixed";
      sizes: Array<{ size: "small" | "medium" | "large"; price: number; reason?: string }>;
    }>;
    separate: boolean;
    separated: boolean;
    firewood: number;
    scents: number;
    powered: boolean;
    lastDay?: { scented: number; private: number; sauna: boolean };
  }>;
  /** Each business here: its menu today (null for trades without one), its standing orders and its sellers (coin). */
  businesses?: Array<{
    buildingId: string;
    menued: boolean;
    menu: {
      today: Array<{ name: string; stock: number; tags: string[]; appeal: number; week: number; ready: boolean }>;
      pinned: string[];
      special: string | null;
      signature: string | null;
      missed: Partial<Record<string, number>>;
    } | null;
    orders: Array<{
      item: string;
      keep: number;
      most: number;
      sellers: string[];
      contract?: { seller: string; until: number };
    }>;
    sellers: Array<{
      id: string;
      kind: "market" | "farm";
      townName: string | null;
      haul: boolean;
      refused: boolean;
      goods: Array<{ item: string; price: number; daily: number }>;
    }>;
  }>;
  /** The animals kept here, the pens that can be built and the animals the market sells (coin). */
  livestock?: {
    market: Array<{ kind: string; pen: string; price: number; butcher: Record<string, number> | null }>;
    pens: Array<{ pen: string; holds: number; price: number }>;
    buildings: Array<{
      buildingId: string;
      owned: boolean;
      pens: Partial<Record<string, number>>;
      herds: Array<{
        kind: string;
        count: number;
        hungry?: number;
        sick?: number;
        ready?: Record<string, number>;
        room: number;
      }>;
    }>;
  } | null;
  /** A cart's price here, or null where none is sold. */
  cart?: number | null;
  permits?: Array<{ length: "day" | "week" | "season"; price: number }>;
  /** Today, as a day number, for permits. */
  day?: number;
  /** Settlements a cart can be sent to from here, nearest first. */
  destinations?: Array<{
    id: string;
    name: string;
    days: number;
    wants?: string[];
    plenty?: string[];
    permits?: Array<{ length: "day" | "week" | "season"; price: number }>;
    permitUntil?: number | null;
  }>;
  /** Ports a ship sailing for the trade can be sent to from here, by sea (ships/trade.ts). */
  seaDestinations?: Array<{
    id: string;
    name: string;
    days: number;
    permitUntil?: number | null;
    wants?: string[];
    plenty?: string[];
    permits?: Array<{ length: "day" | "week" | "season"; price: number }>;
  }>;
  /** A hired guard's price for one day on the road. */
  guard?: number | null;
  /** Beds where the party stands. */
  beds?: { all: number; free: number };
  upgrades?: Array<{ buildingId: string; what: CompanyUpgrade; price: number }>;
  recipes: Array<{ id: string; name: string; station: CompanyStation }>;
  /** Per member: why they couldn't gather where they are posted, and the setting's tools for what the land there gives. */
  gather?: Record<string, { reason?: string; tools: string[]; items?: string[] }>;
  /** The place a ransom is paid at where the party stands (a site's own map counts as the site). */
  heldHere?: string;
}
export function useGameCompany(chatId: string) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-company", chatId],
    queryFn: () => api.get<CompanyView>(`/game/roster/company?chatId=${encodeURIComponent(chatId)}`),
    // A turn or a click refreshes it at once; asked every 5 seconds, each changed answer cost a walking
    // party a 200 ms frame.
    refetchInterval: 20_000,
  });
  const change = useMutation({
    mutationFn: (change: Record<string, unknown>) => api.post("/game/roster/company", { chatId, change }),
    onSuccess: async () => {
      await Promise.all(
        // the Ships tab too: a ship carrying the trade moves with the carts (playtest 2027-01-02: it went stale)
        ["game-company", "chats", "game", "game-inventory", "game-ships"].map((key) =>
          client.invalidateQueries({ queryKey: key === "chats" || key === "game" ? [key] : [key, chatId] }),
        ),
      );
    },
  });
  return { ...query, change };
}

/** Asks the group the player serves for one more of its people. */
export function useCompanyMuster(chatId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () => api.post<{ sent: string }>("/game/roster/muster", { chatId }),
    onSuccess: () =>
      Promise.all(
        [["game-company", chatId], ["game-hiring", chatId], ["chats"], ["game"]].map((queryKey) =>
          client.invalidateQueries({ queryKey }),
        ),
      ),
  });
}

/** How the companions get on with each other. Read again with each turn. */
export function useCompanyBonds(chatId: string, turnKey: string | null) {
  return useQuery({
    queryKey: ["game-company", chatId, "bonds", turnKey],
    queryFn: () =>
      api.get<{ pairs: GameBondPair[]; companions: number }>(
        `/game/roster/company/bonds?chatId=${encodeURIComponent(chatId)}`,
      ),
    placeholderData: (before) => before,
  });
}

/** Gives up a quest that lets the player: it fails with the story's next turn. */
export function useDropQuest(chatId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => api.post("/game/roster/company/quests/drop", { chatId, name }),
    onSettled: () => client.invalidateQueries({ queryKey: ["game-company", chatId, "quests"] }),
    onError: (error) => toast.error(error instanceof Error ? error.message : String(error)),
  });
}

/** The quest log: what the story's replies left open and closed. Read again with each turn. */
export function useStoryQuests(chatId: string, turnKey: string | null, enabled = true) {
  return useQuery({
    queryKey: ["game-company", chatId, "quests", turnKey],
    enabled: enabled && !!chatId,
    queryFn: () =>
      api.get<{ open: StoryQuest[]; ended: StoryQuestEnded[]; followed: string | null; waiting?: true }>(
        `/game/roster/company/quests?chatId=${encodeURIComponent(chatId)}`,
      ),
    placeholderData: (before) => before,
  });
}

/** A month of the world's calendar, `ahead` of the one it is in the game. */
export function useGameCalendar(chatId: string, turnKey: string | null, ahead: number) {
  return useQuery({
    queryKey: ["game-company", chatId, "calendar", turnKey, ahead],
    enabled: !!chatId,
    queryFn: () =>
      api.get<GameWorldCalendarMonth>(
        `/game/roster/company/calendar?chatId=${encodeURIComponent(chatId)}&month=${ahead}`,
      ),
    placeholderData: (before) => before,
  });
}

/** The people the player knows, and what the player gives them or asks of them. */
export function useGameFriends(chatId: string, turnKey: string | null, enabled = true) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-company", chatId, "friends", turnKey],
    enabled: enabled && !!chatId,
    queryFn: () =>
      api.get<{ people: GameFriendRow[]; pairing: boolean; coins?: string[] }>(
        `/game/roster/company/friends?chatId=${encodeURIComponent(chatId)}`,
      ),
    placeholderData: (before) => before,
  });
  const onSuccess = () =>
    Promise.all(
      [["game-company", chatId], ["game-inventory", chatId], ["chats"]].map((queryKey) =>
        client.invalidateQueries({ queryKey }),
      ),
    );
  const gift = useMutation({
    mutationFn: (body: { to: string; stackId: string; said: string }) =>
      api.post<{ taste: GameGiftTaste }>("/game/roster/company/friends/gift", { chatId, ...body }),
    onSuccess,
  });
  const romance = useMutation({
    mutationFn: (
      body: { with: string; step: GameRomanceStage | "end" | "only"; said: string } | { pairing: boolean },
    ) => api.post("/game/roster/company/friends/romance", { chatId, ...body }),
    onSuccess,
  });
  return { ...query, gift, romance };
}

/** Dice and cards at the inn the party stands in: the table as the server keeps it, and a move at it. */
export function useTavern(chatId: string) {
  const client = useQueryClient();
  const queryKey = ["game-company", chatId, "tavern"];
  const query = useQuery({
    queryKey,
    queryFn: () => api.get<TavernView>(`/game/roster/company/tavern?chatId=${encodeURIComponent(chatId)}`),
  });
  const move = useMutation({
    mutationFn: (played: TavernMove) => api.post<TavernView>("/game/roster/company/tavern", { chatId, move: played }),
    onSuccess: (view) => {
      client.setQueryData(queryKey, view);
      return Promise.all(
        [["game-inventory", chatId], gameKeys.overworld(chatId), ["chats"]].map((key) =>
          client.invalidateQueries({ queryKey: key }),
        ),
      );
    },
    onError: () => client.invalidateQueries({ queryKey }),
  });
  return { view: query.data, isError: query.isError, move };
}

/** Music in the town the party is in (shared game-music.ts): performing for tips, and tipping a band for a request. */
export function useGameMusic(chatId: string) {
  const queryKey = ["game-company", chatId, "music"];
  const query = useQuery({
    queryKey,
    queryFn: () => api.get<GameMusicView>(`/game/roster/company/music?chatId=${encodeURIComponent(chatId)}`),
    staleTime: 0,
  });
  const move = useMusicMove(chatId);
  return { view: query.data, isError: query.isError, move };
}
export function useMusicMove(chatId: string) {
  const client = useQueryClient();
  const queryKey = ["game-company", chatId, "music"];
  return useMutation({
    mutationFn: (move: GameMusicMove) => api.post<GameMusicView>("/game/roster/company/music", { chatId, move }),
    onSuccess: (view) => {
      client.setQueryData(queryKey, view);
      return Promise.all(
        [["game-inventory", chatId], ["game-company", chatId], gameKeys.overworld(chatId), ["chats"]].map((key) =>
          client.invalidateQueries({ queryKey: key }),
        ),
      );
    },
    onError: () => client.invalidateQueries({ queryKey }),
  });
}

/** Sits the company down: the Engine picks who talks and about what, for the turn that says `said`. */
export function useCompanyTalk(chatId: string) {
  return useMutation({
    mutationFn: (body: { said: string; placeId?: string | null; where: "camp" | "inn" | "home" }) =>
      api.post<{ who: string[] }>("/game/roster/company/talk", { chatId, ...body }),
  });
}
