import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { GameHiringBoard } from "@marinara-engine/shared";
import { api } from "../lib/api-client";

export function useGameHiring(chatId: string | null) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-hiring", chatId],
    enabled: !!chatId,
    queryFn: () => api.get<GameHiringBoard>(`/game/roster/hiring-board?chatId=${encodeURIComponent(chatId!)}`),
    refetchInterval: 20_000,
  });
  const hire = useMutation({
    mutationFn: (offerId: string) => api.post("/game/roster/hire", { chatId, offerId }),
    onSuccess: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: ["game-hiring", chatId] }),
        client.invalidateQueries({ queryKey: ["chats"] }),
        client.invalidateQueries({ queryKey: ["game"] }),
        client.invalidateQueries({ queryKey: ["game-inventory", chatId] }),
        // the company's books and reserve change with a hire (Sonnet company playtest, 2026-12-23: Books stale)
        client.invalidateQueries({ queryKey: ["game-company", chatId] }),
      ]);
    },
  });
  return { ...query, hire };
}
