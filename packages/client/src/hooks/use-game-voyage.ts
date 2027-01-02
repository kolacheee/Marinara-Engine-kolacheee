import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api-client";
import { chatKeys } from "./use-chats";

/** What a crossing in the company's own ship met on the way (server game-voyage.service.ts). */
export interface GameVoyageView {
  voyage: {
    walkId: string;
    event: string;
    era: "sea" | "engine" | "space";
    ship: string;
    choices: Array<{ id: string; skill?: string; by?: string | null; level?: number; need?: number }>;
    chosen?: string;
    passed?: boolean;
    by?: string | null;
    line?: string;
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
      if (change.action === "choose") {
        void client.invalidateQueries({ queryKey: chatKeys.detail(chatId!) });
        void client.invalidateQueries({ queryKey: ["game-ships", chatId] });
      }
    },
  });
  return { ...query, change };
}
