import type { WorldHomeHouse } from "@marinara-engine/shared";
import { toast } from "sonner";
import { showConfirmDialog } from "../lib/app-dialogs";
import { askTownHomeEnd, useTownHomeEnd } from "./use-game";
import { useSettingWords } from "./use-setting-words";

/** Selling or giving up a place the party holds, from its door in town or the Company page. The price is said first:
 *  neither can be taken back (a playtester sold their flat with one click). */
export function useEndHome(chatId: string) {
  const { t } = useSettingWords();
  const mutation = useTownHomeEnd();
  const failed = (error: unknown) =>
    void toast.error(error instanceof Error && error.message ? error.message : t("game.town3d.home.failed"));
  const end = async (
    home: { words: string; how: "sold" | "left"; provided?: boolean; house?: WorldHomeHouse },
    done?: () => void,
  ) => {
    const { words, how, house } = home;
    const body = { home: words, how, ...(house ? { house } : {}) };
    const label = t(
      how === "sold"
        ? "game.town3d.home.sell"
        : home.provided
          ? "game.town3d.home.giveBack"
          : "game.town3d.home.giveUp",
    );
    try {
      const { said } = await askTownHomeEnd(chatId, body);
      const sure = await showConfirmDialog({
        title: label,
        message: t(
          how === "sold"
            ? "game.town3d.home.sellSure"
            : home.provided
              ? "game.town3d.home.giveBackSure"
              : "game.town3d.home.giveUpSure",
          {
            words,
            price: said ?? "",
          },
        ),
        confirmLabel: label,
        tone: "destructive",
      });
      if (!sure) return;
      const res = await mutation.mutateAsync({ chatId, ...body });
      done?.();
      toast.success(
        t(how === "sold" ? "game.town3d.home.sold" : "game.town3d.home.left", { words, price: res.said ?? "" }),
      );
    } catch (error) {
      failed(error);
    }
  };
  return { end, isPending: mutation.isPending };
}
