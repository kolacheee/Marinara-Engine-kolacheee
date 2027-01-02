import type { Hd2dRoomHere } from "../lib/hd2d/town-scene";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ShipDeck, ShipTopDeck } from "@marinara-engine/shared";
import { api } from "../lib/api-client";

/** One ship the company owns, as the server shows it (server game-ships.service.ts). */
export interface GameShipView {
  id: string;
  item: string;
  name: string;
  called: string;
  /** Sailing for the company's trade in lieu of a cart (ships/trade.ts): where it lies, or the port it is bound for. */
  trader?: { at: string | null; bound: string | null };
  hullClass: string;
  size: number;
  line: string;
  hull: number;
  maxHull: number;
  state: "sound" | "damaged" | "limping" | "crippled";
  down: string[];
  /** What the space weather has out while it lasts (it comes back by itself when the weather passes). */
  weatherDown?: string[];
  weather?: string;
  mounts: number;
  gun: string;
  crew: number;
  beds: number;
  rooms: number;
  cargo: number;
  slots: number;
  /** What a dealer here pays for it, when the party is at a port it can sail to. */
  sell?: number;
  sellSaid?: string;
  /** What a shipyard here asks to make it whole, when it is at a port and damaged. */
  yard?: number;
  yardSaid?: string;
  /** The material repair takes, and how much of it the bags hold. */
  mends: string;
  mendsHeld: number;
  slotsFree: number;
  /** The deck below, walked like a building's rooms. */
  deck: ShipDeck;
  top: ShipTopDeck;
  /** The ship as a character (ships/character.ts): its figurehead or AI and animal, and its log. */
  character?: { figurehead: string; mascot: string };
  figureheadKind: "figurehead" | "badge" | "ai";
  /** Hired sailors (ships/crew.ts): how many sail the ship well, how many are aboard, until which day, and what one
   *  costs for 30 days in this port (null away from a port). */
  crewNeed: number;
  /** The ship that leads, and how many of the party sail aboard it. */
  lead: boolean;
  partyAboard: number;
  hands: number;
  handsUntil: number | null;
  hirePerHand: string | null;
  /** Sails with the party as an escort, or why it can't. */
  escort: boolean;
  escortWhyNot: string | null;
  log?: Array<{ day: number; text: string }>;
  /** Build mode's Rooms list per deck (f 0 below, 1 the top deck), shaped like a building's. */
  roomsAboard?: Array<{ f: number; rooms: Hd2dRoomHere[] }>;
  /** Every upgrade, with what building the next rank takes, or why it can't be built. */
  upgrades: Array<{
    id: string;
    name: string;
    gives: string;
    rank: number;
    max: number;
    materials?: number;
    hours?: number;
    refused?: "not-researched" | "maxed" | "no-slot" | "too-small";
  }>;
}
export interface GameShipContractView {
  id: string;
  kind: "cargo" | "passengers";
  fromName: string;
  toName: string;
  size: number;
  goods?: string;
  due: number;
  paySaid: string;
}
export interface GameShipsView {
  port: { id: string; name: string } | null;
  reason?: string;
  research: Array<{ id: string; name: string; gives: string; level: number; known: boolean }>;
  ships: GameShipView[];
  /** Trade runs and passengers (ships/contracts.ts): what is aboard under contract, and what this port offers. */
  contracts?: {
    aboard: Array<GameShipContractView & { here: boolean; late: boolean; nowSaid: string }>;
    offers: GameShipContractView[];
  } | null;
  /** The side of the law the company sails on (ships/notoriety.ts). */
  notoriety?: {
    flag: "free" | "outlaw" | "service";
    serves?: string;
    wanted: number;
    standing: number;
    band: "unknown" | "known" | "wanted" | "notorious";
    rank: string | null;
    navy: string;
  };
  /** How much of the game is life at sea (ships/life.ts). */
  life?: "full" | "light";
  /** The crew aboard and their one mood (ships/mutiny.ts), with what the captain can answer. */
  crewMood?: {
    watches: 1 | 2 | 3;
    watch: Record<string, number>;
    mood: "calm" | "grumbling" | "refusing" | "mutiny";
    mean: number;
    ringleader: string | null;
    refusing: string[];
    answered: boolean;
    answers: Array<{ id: "rations" | "leave" | "talk" | "brig" | "punish"; price?: string; refused?: "port" }>;
  } | null;
}

export function useGameShips(chatId: string | null | undefined) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: ["game-ships", chatId],
    queryFn: () => api.get<GameShipsView>(`/game/roster/ships?chatId=${encodeURIComponent(chatId!)}`),
    enabled: !!chatId,
    refetchInterval: 20_000,
  });
  const change = useMutation({
    mutationFn: (change: Record<string, unknown>) => api.post("/game/roster/ships", { chatId, change }),
    onSuccess: async () => {
      await Promise.all(
        ["game-ships", "game-company", "game-inventory", "chats", "game"].map((key) =>
          client.invalidateQueries({ queryKey: key === "chats" || key === "game" ? [key] : [key, chatId] }),
        ),
      );
    },
  });
  return { ...query, change };
}
