import { useEffect } from "react";
import {
  gameLifeSkillLevel,
  gameRecruitSkills,
  gameWorldKitFromMetadata,
  worldHasMagic,
  type GameHiringReason,
} from "@marinara-engine/shared";
import { useSettingWords } from "../../hooks/use-setting-words";
import { useChat } from "../../hooks/use-chats";
import { useGameHiring } from "../../hooks/use-game-hiring";
import { useGameModeStore } from "../../stores/game-mode.store";
import { ApiError } from "../../lib/api-client";

const reasons: Record<GameHiringReason, string> = {
  place: "game.hiring.place",
  unavailable: "game.hiring.unavailable",
  combat: "game.hiring.combat",
  dungeon: "game.hiring.dungeon",
  full: "game.hiring.full",
  bed: "game.hiring.bed",
  offer: "game.hiring.offer",
  money: "game.hiring.money",
};
export function GameHiringBoard() {
  const chatId = useGameModeStore((state) => state.activeSessionChatId);
  return chatId ? <HiringBoard key={chatId} chatId={chatId} /> : null;
}
function HiringBoard({ chatId }: { chatId: string }) {
  const { t } = useSettingWords();
  const { data, isPending, error, hire, refetch } = useGameHiring(chatId);
  const { data: chat } = useChat(chatId);
  const magic = worldHasMagic(gameWorldKitFromMetadata(chat?.metadata));
  // A hire's note and error belong to the board it was made at: put them away when the board shows another place or
  // another day's recruits (Sonnet company playtest, 2026-12-23: "The recruit joined" under a town's new board).
  const boardKey = data ? `${data.placeName}:${data.refreshDay}` : "";
  const { reset } = hire;
  useEffect(() => reset(), [boardKey, reset]);
  // The board belongs to a settlement's Party pane. It disappears when the party leaves.
  if (data?.reason === "place") return null;
  const reason =
    hire.error instanceof ApiError
      ? (hire.error.payload as { reason?: GameHiringReason } | undefined)?.reason
      : undefined;
  return (
    <section className="ov-gpane__reserve" aria-label={t("game.hiring.title")}>
      <p className="ov-gpane__label">{t("game.hiring.title")}</p>
      {isPending ? <p role="status">{t("game.hiring.loading")}</p> : null}
      {error ? (
        <p role="alert">
          {t("game.hiring.failed")}{" "}
          <button type="button" className="ov-gpane__link" onClick={() => void refetch()}>
            {t("game.hiring.retry")}
          </button>
        </p>
      ) : null}
      {data ? (
        <>
          <p className="ov-gpane__none">{t("game.hiring.refresh", { place: data.placeName, day: data.refreshDay })}</p>
          {data.reason ? (
            <p>{t(reasons[data.reason])}</p>
          ) : (
            <>
              {data.companyFull ? <p>{t("game.hiring.full")}</p> : data.noBed ? <p>{t("game.hiring.bed")}</p> : null}
              {!data.offers.some((offer) => !offer.hired) ? <p>{t("game.hiring.empty")}</p> : null}
              {data.offers
                .filter((offer) => !offer.hired)
                .map((offer) => (
                  <div key={offer.id} className="ov-gpane__detail break-words" data-hiring-offer={offer.id}>
                    <p className="font-semibold">{offer.name}</p>
                    <p className="text-sm">{offer.look}</p>
                    <p className="text-sm">{offer.line}</p>
                    <p className="ov-gpane__none">
                      {Object.entries(gameRecruitSkills(offer.name, `${offer.look}. ${offer.line}`, magic))
                        .map(([skill, points]) =>
                          t("game.lifeSkills.line", {
                            skill: t(`game.lifeSkills.${skill}`),
                            level: gameLifeSkillLevel(points),
                          }),
                        )
                        .join(" · ")}
                    </p>
                    <button
                      type="button"
                      className="ov-gpane__link"
                      disabled={hire.isPending || data.companyFull || data.noBed}
                      aria-label={t("game.hiring.hireNamed", { name: offer.name, fee: offer.feeSaid })}
                      onClick={() => hire.mutate(offer.id)}
                    >
                      {t("game.hiring.hire", { fee: offer.feeSaid })}
                    </button>
                  </div>
                ))}
            </>
          )}
        </>
      ) : null}
      {hire.error ? <p role="alert">{t(reason && reasons[reason] ? reasons[reason] : "game.hiring.failed")}</p> : null}
      {hire.isSuccess ? <p role="status">{t("game.hiring.hired")}</p> : null}
    </section>
  );
}
