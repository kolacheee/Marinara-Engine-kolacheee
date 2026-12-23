import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  GameCompany,
  GameReserve,
  CompanyBuildingKind,
  CompanyStation,
  CompanyUpgrade,
  GameInventoryStack,
} from "@marinara-engine/shared";
import { api } from "../lib/api-client";
export interface CompanyView {
  company: GameCompany;
  reason?: string;
  placeId: string;
  placeName: string;
  placeNames: Record<string, string>;
  reserves: GameReserve[];
  holders: Array<string | null>;
  inventory: GameInventoryStack[];
  offers: Array<{ kind: CompanyBuildingKind; words?: string; price: number; rent: number; tax?: number }>;
  stations: Array<{ kind: CompanyStation; words: string; price: number }>;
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
        ["game-company", "chats", "game", "game-inventory"].map((key) =>
          client.invalidateQueries({ queryKey: key === "chats" || key === "game" ? [key] : [key, chatId] }),
        ),
      );
    },
  });
  return { ...query, change };
}
