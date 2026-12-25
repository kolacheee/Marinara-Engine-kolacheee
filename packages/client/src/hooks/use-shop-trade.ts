import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { normalizeGameInventoryStacks } from "@marinara-engine/shared";
import { useOverworldCraft } from "./use-game";

type Trade = Parameters<ReturnType<typeof useOverworldCraft>["mutate"]>[0]["body"];

/** Buying and selling over a counter, wherever it stands: what was done is told, and a life skill that grew by it. */
export function useShopTrade(chatId: string) {
  const { t } = useTranslation();
  const mutation = useOverworldCraft();
  const trade = (body: Trade) =>
    mutation.mutate(
      { chatId, body },
      {
        onSuccess: (res) => {
          // A line that names who did it ("Aldric made 1 × Tent pegs at camp") takes no "The party" before it.
          toast.success(
            t(/^\p{Lu}/u.test(res.line) ? "game.overworld3d.doneBy" : "game.overworld3d.done", { what: res.line }),
          );
          if (res.levelUp)
            toast.success(
              t("game.overworld3d.levelUp", {
                name: res.levelUp.name,
                skill: t(`game.lifeSkills.${res.levelUp.skill}`),
                level: res.levelUp.level,
              }),
            );
        },
        onError: (error) =>
          toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed")),
      },
    );
  return { trade, trading: mutation.isPending };
}

/** How many of each thing the party holds, by lower-case name. */
export function useCarried(raw: unknown): ReadonlyMap<string, number> {
  return useMemo(() => {
    const meta = (typeof raw === "string" ? JSON.parse(raw || "{}") : (raw ?? {})) as Record<string, unknown>;
    const counts = new Map<string, number>();
    for (const stack of normalizeGameInventoryStacks(meta.gameInventory))
      counts.set(stack.name.toLowerCase(), (counts.get(stack.name.toLowerCase()) ?? 0) + stack.quantity);
    return counts;
  }, [raw]);
}
