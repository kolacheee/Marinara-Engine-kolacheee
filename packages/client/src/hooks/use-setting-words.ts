import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { gameArtFamily } from "@marinara-engine/shared";
import { useChat } from "./use-chats";
import { useGameModeStore } from "../stores/game-mode.store";

/** The settings with towns of shops, wages and motor traffic, where a forge, a stall or a campfire reads as another
 *  game's (Sonnet 1920s and modern playtests, 2026-12-23). */
const TODAY = new Set(["modern", "jazz_age"]);

/**
 * `useTranslation` for the running game's own words: in a modern setting a text that has a `_today` version is told by
 * it ("Metal shop" for "Forge"), and every other text stays as it is.
 */
export function useSettingWords() {
  const { t, i18n } = useTranslation();
  const chatId = useGameModeStore((state) => state.activeSessionChatId);
  const { data: chat } = useChat(chatId);
  const today = TODAY.has(gameArtFamily(chat?.metadata) ?? "");
  return useMemo(() => {
    if (!today) return { t, i18n };
    const told = (key: string, options?: Record<string, unknown>) => t(key, { ...options, context: "today" });
    return { t: told as unknown as TFunction, i18n };
  }, [t, i18n, today]);
}
