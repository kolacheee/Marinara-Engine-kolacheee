import { useState, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { api } from "../../../lib/api-client";
import { toastError } from "../../../lib/error-text";
import { useGameMenuStore } from "../../../stores/game-menu.store";
import { GameCheckpointList } from "../../modals/GameCheckpointsModal";
import { Tabs } from "../../ui/Tabs";

/** Save points to go back to, with a button to make one, and the sessions already played. */
export function SavesPage({ chatId, sessions }: { chatId: string; sessions: ReactNode }) {
  const { t, i18n } = useTranslation();
  const client = useQueryClient();
  const [tab, setTab] = useState<"points" | "sessions">("points");
  const save = useMutation({
    mutationFn: () =>
      api.post("/game/checkpoint", {
        chatId,
        label: t("game.menu.saveLabel", {
          when: new Intl.DateTimeFormat(i18n.language, { dateStyle: "medium", timeStyle: "short" }).format(new Date()),
        }),
        triggerType: "manual",
      }),
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: ["game-checkpoints", chatId] });
      toast.success(t("game.menu.saved"));
    },
    onError: (error) => toastError(error, t("game.menu.saveFailed")),
  });
  return (
    <>
      <Tabs
        variant="underline"
        label={t("game.menu.page.saves")}
        value={tab}
        onChange={setTab}
        items={[
          { id: "points", label: t("game.menu.savePoints") },
          { id: "sessions", label: t("game.menu.pastSessions") },
        ]}
      />
      {tab === "points" ? (
        <div className="gm-window gm-saves">
          <button
            type="button"
            className="gm-button is-primary"
            disabled={save.isPending}
            onClick={() => save.mutate()}
          >
            {t("game.menu.saveNow")}
          </button>
          <GameCheckpointList chatId={chatId} onLoaded={() => useGameMenuStore.getState().close()} />
        </div>
      ) : (
        <div className="gm-window gm-embed is-sessions">{sessions}</div>
      )}
    </>
  );
}
