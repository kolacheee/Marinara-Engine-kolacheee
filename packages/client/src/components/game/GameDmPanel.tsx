import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useUpdateChatMetadata } from "../../hooks/use-chats";
import { GameDmFields, gameDmConfigFields, gameDmFieldsFromConfig, type GameDmFieldsValue } from "./GameDmFields";

interface GameDmPanelProps {
  chatId: string;
  /** The game's setup config, as its metadata keeps it. */
  setupConfig: Record<string, unknown> | null | undefined;
  multiplayer?: boolean;
}

/** The game's DM panel: who runs it, and the story the human wrote, changed at any point in the game. */
export function GameDmPanel({ chatId, setupConfig, multiplayer }: GameDmPanelProps) {
  const { t } = useTranslation();
  const updateChatMetadata = useUpdateChatMetadata();
  const [draft, setDraft] = useState<GameDmFieldsValue>(() => gameDmFieldsFromConfig(setupConfig));
  useEffect(() => setDraft(gameDmFieldsFromConfig(setupConfig)), [setupConfig]);
  const saved = gameDmFieldsFromConfig(setupConfig);
  const changed = JSON.stringify(gameDmConfigFields(draft)) !== JSON.stringify(gameDmConfigFields(saved));
  const save = async () => {
    const rest = Object.fromEntries(
      Object.entries(setupConfig ?? {}).filter(
        ([key]) => !["dmMode", "dmAiStartsFights", "dmAiPlaysParty", "dmStory"].includes(key),
      ),
    );
    try {
      await updateChatMetadata.mutateAsync({ id: chatId, gameSetupConfig: { ...rest, ...gameDmConfigFields(draft) } });
      toast.success(t("game.dm.panel.saved"));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("game.dm.panel.saveFailed"));
    }
  };
  return (
    <div className="flex flex-col gap-3 p-3">
      <p className="text-[0.6875rem] leading-relaxed text-[var(--muted-foreground)]">{t("game.dm.panel.intro")}</p>
      <GameDmFields
        value={draft}
        onChange={(patch) => setDraft((current) => ({ ...current, ...patch }))}
        multiplayer={multiplayer}
      />
      <div className="flex justify-end">
        <button
          type="button"
          disabled={!changed || updateChatMetadata.isPending}
          onClick={() => void save()}
          className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("game.dm.panel.save")}
        </button>
      </div>
    </div>
  );
}
