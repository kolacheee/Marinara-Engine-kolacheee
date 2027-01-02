import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api-client";

/** Every place the company sleeps, as the server shows it (server game-berths.service.ts). */
export interface GameBerthsView {
  lodgings: Array<{
    id: string;
    kind: "ship" | "place";
    label: string;
    spaces: Array<{
      id: string;
      label: string;
      rooms: Array<{ id: string; label: string; beds: number; quality: "poor" | "plain" | "fine"; sleepers: string[] }>;
    }>;
    people: Array<{
      name: string;
      player: boolean;
      wish: { room: "any" | "share" | "own"; quality: boolean };
      bed: "own" | "hotbed" | "none";
      by: number;
      why: Array<{ code: string; names?: string[] }>;
    }>;
  }>;
}

export function useGameBerths(chatId: string | null | undefined) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-berths", chatId],
    queryFn: () => api.get<GameBerthsView>(`/game/roster/berths?chatId=${encodeURIComponent(chatId!)}`),
    enabled: !!chatId,
    refetchInterval: 30_000,
  });
  const change = useMutation({
    mutationFn: (change: Record<string, unknown>) =>
      api.post<GameBerthsView>("/game/roster/berths", { chatId, change }),
    onSuccess: (view) => client.setQueryData(["game-berths", chatId], view),
  });
  return { ...query, change };
}
