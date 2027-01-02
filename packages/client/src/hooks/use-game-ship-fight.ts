import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api-client";

/** One ship in a fight between ships, as the server shows it (server game-ship-fight.service.ts). */
export interface ShipFightShipView {
  id: string;
  side: "party" | "foe";
  /** A second ship of the company sailing with the party. */
  escort?: boolean;
  name: string;
  label: string;
  hull: number;
  max: number;
  down: string[];
  crew: number;
  range: "long" | "medium" | "close" | "boarding";
  role?: string;
  out?: "struck" | "fled" | "crippled";
  mounts: number;
  speed: number;
  armour: number;
}
export interface ShipFightView {
  anchor: string;
  round: number;
  line: string;
  gun: string;
  ships: ShipFightShipView[];
  log: string[];
  outcome: { kind: string; by?: string; ship?: string; boarders?: number; prizes?: string[] } | null;
  settled: boolean;
  /** The chase before the first round is still to be settled. */
  chase?: boolean;
}
export interface ShipFightAnswer {
  fight: ShipFightView | null;
  /** The turn's ship fight was fought and closed. */
  done?: boolean;
  offer: { messageId: string; ship: string; vessels: string } | null;
  /** The kind of ship the company fights in, for words that fit it (space has no sea). */
  line?: string | null;
  crew: Array<{ name: string; skills: Record<string, number> }>;
}

export function useGameShipFight(chatId: string | null | undefined, messageId: string | null | undefined) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-ship-fight", chatId, messageId],
    queryFn: () =>
      api.get<ShipFightAnswer>(
        `/game/roster/ships/fight?chatId=${encodeURIComponent(chatId!)}${messageId ? `&messageId=${encodeURIComponent(messageId)}` : ""}`,
      ),
    enabled: !!chatId,
  });
  const change = useMutation({
    mutationFn: (change: Record<string, unknown>) =>
      api.post<{ fight?: ShipFightView; closed?: boolean }>("/game/roster/ships/fight", { chatId, change }),
    onSuccess: async () => {
      await Promise.all(
        ["game-ship-fight", "game-ships", "game-inventory"].map((key) =>
          client.invalidateQueries({ queryKey: [key, chatId] }),
        ),
      );
    },
  });
  return { ...query, change };
}
