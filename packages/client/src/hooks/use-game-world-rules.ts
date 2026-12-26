import type { WorldBoon, WorldCourt } from "@marinara-engine/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useGameStateStore } from "../stores/game-state.store";
import { api } from "../lib/api-client";

/** The ruleset's world rules where the party is (server game-world-rules.service.ts). */
export interface GameWorldRulesView {
  rules: {
    sun?: { label: string; up: boolean; rise: number; set: number };
    secret?: { label: string; town: string; level: number; most: number; stage: string | null };
    court?: WorldCourt & { label: string; standing: string | null };
    boons: WorldBoon[];
    feeding?: {
      label: string;
      minutes: number;
      night: boolean;
      open: boolean;
      for: string[];
      ways: Array<{ id: string; label: string; skill: string; text?: string }>;
    };
  } | null;
}
export function useGameWorldRules(chatId: string) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-world-rules", chatId],
    queryFn: () => api.get<GameWorldRulesView>(`/game/roster/world-rules?chatId=${encodeURIComponent(chatId)}`),
    // Read each time the page opens: turns, travel and the clock all change it.
    staleTime: 0,
  });
  const feed = useMutation({
    mutationFn: (body: { way: string; who?: string }) =>
      api.post<{ success: boolean; line: string; formatted?: string; gained: number; shown: boolean }>(
        "/game/roster/world-rules/feed",
        {
          chatId,
          ...body,
        },
      ),
    onSuccess: (done) => {
      // the clock on the page: its hour is the tracker's
      const snapshot = useGameStateStore.getState().current;
      if (done.formatted && snapshot?.chatId === chatId)
        useGameStateStore.getState().setGameState({ ...snapshot, time: done.formatted });
    },
    onSettled: () =>
      Promise.all(
        [["game-world-rules", chatId], ["chats"], ["game"]].map((queryKey) => client.invalidateQueries({ queryKey })),
      ),
  });
  return { ...query, feed };
}
