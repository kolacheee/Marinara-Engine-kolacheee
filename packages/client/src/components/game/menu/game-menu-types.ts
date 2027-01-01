import type { AvatarCrop } from "@marinara-engine/shared";

export interface GameMenuMember {
  id: string;
  name: string;
  /** The name shown for them, where it is not the one the game keeps them by. */
  shownAs?: string;
  avatarUrl?: string | null;
  avatarCrop?: AvatarCrop | null;
}

/** A companion kept in reserve, and what may be done about them now. */
export interface GameMenuRoster {
  /** Active members and their most, the player included; the company the same way. */
  active: number;
  size: number;
  company: number;
  companyMax: number;
  /** `hurt` is the health they are short of. */
  reserves: Array<
    GameMenuMember & {
      level?: number;
      className?: string;
      hurt?: number;
      /** Their walk sheet, the same as in the party. */
      sheet?: string;
    }
  >;
  /** Members who may be sent to the reserve (not the player, nor another room player). */
  movable: ReadonlySet<string>;
  campFull: boolean;
  /** A fight is on, or a move is on its way. */
  locked: boolean;
  /** Why nobody may join or leave now, when it is more than a move on its way. */
  lockedWhy?: "fighting" | "dungeon";
  onMove: (move: { rest?: string; call?: string }) => void;
}

export interface GameMenuCard {
  title: string;
  subtitle?: string;
  mood?: string;
  status?: string;
  bio?: string;
  level?: number;
  stats?: Array<{ name: string; value: number; max?: number; color?: string }>;
  /** What the engine holds them in (starving), told in words beside their status. */
  conditions?: string[];
  inventory?: Array<{ name: string; quantity?: number; location?: string }>;
  customFields?: Record<string, string>;
  gameCard?: {
    shortDescription: string;
    class: string;
    abilities: string[];
    strengths: string[];
    weaknesses: string[];
    extra: Record<string, string>;
    rpgStats?: {
      attributes: Array<{ name: string; value: number }>;
      hp: { value: number; max: number };
      pools?: Array<{ name: string; value: number; max: number }>;
    };
  };
}

/** A party member's card as the game saved it, for a game with Classic Marinara classes. */
export type StoredMenuCard = Record<string, unknown> & { marinara?: unknown };
