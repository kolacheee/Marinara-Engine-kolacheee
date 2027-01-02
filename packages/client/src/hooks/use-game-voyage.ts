import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api-client";
import type { ShipDeck } from "@marinara-engine/shared";
import { useGameStateStore } from "../stores/game-state.store";
import { chatKeys } from "./use-chats";

/** What a crossing in the company's own ship met on the way (server game-voyage.service.ts). */
export interface GameVoyageView {
  voyage: {
    walkId: string;
    event: string;
    era: "sea" | "engine" | "space";
    ship: string;
    /** The game's clock as the header says it, with the hours the result cost. */
    time?: string;
    choices: Array<{ id: string; skill?: string; by?: string | null; level?: number; need?: number }>;
    chosen?: string;
    passed?: boolean;
    by?: string | null;
    line?: string;
    /** What the result gained or cost (voyage.ts VoyageEffect): hull, money in days of food, mending loads, loyalty,
     *  hours. */
    effect?: { hull?: number; money?: number; mends?: number; loyalty?: number; recruit?: boolean; hours?: number };
    /** Aboard a derelict: its deck, each room searched by index, and whether the party has left it. */
    derelict?: {
      deck: ShipDeck;
      searched: Record<
        string,
        | { kind: "loot"; money: number; mends: number }
        | { kind: "trap"; passed: boolean; by: string | null }
        | { kind: "empty" }
      >;
      left: boolean;
    };
  } | null;
}

export function useGameVoyage(chatId: string | null | undefined) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-voyage", chatId],
    queryFn: () => api.get<GameVoyageView>(`/game/roster/voyage?chatId=${encodeURIComponent(chatId!)}`),
    enabled: !!chatId,
  });
  const change = useMutation({
    mutationFn: (change: Record<string, unknown>) =>
      api.post<GameVoyageView>("/game/roster/voyage", { chatId, change }),
    onSuccess: (view, change) => {
      client.setQueryData(["game-voyage", chatId], view);
      if (change.action === "choose" || change.action === "search") {
        void client.invalidateQueries({ queryKey: chatKeys.detail(chatId!) });
        const shown = useGameStateStore.getState().current;
        if (view.voyage?.time && (view.voyage.effect?.hours ?? 0) > 0 && shown && shown.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...shown, time: view.voyage.time });
        void client.invalidateQueries({ queryKey: ["game-ships", chatId] });
      }
    },
  });
  return { ...query, change };
}
