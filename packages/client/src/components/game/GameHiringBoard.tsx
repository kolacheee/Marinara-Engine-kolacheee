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
import { companionLook } from "../../lib/told-look";
import { defaultPartySpriteArt } from "../../lib/party-sprite-member";
import { PartyFigure } from "./menu/PartyFigure";
import { usePartySpriteKit } from "./PartySpriteArt";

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
  const kit = usePartySpriteKit();
  const magic = worldHasMagic(gameWorldKitFromMetadata(chat?.metadata));
  // A hire's note and error belong to the board it was made at: put them away when the board shows another place or
  // another day's recruits (Sonnet company playtest, 2026-12-23: "The recruit joined" under a town's new board).
  const boardKey = data ? `${data.placeName}:${data.refreshDay}` : "";
  const { reset } = hire;
  useEffect(() => reset(), [boardKey, reset]);
  // The board belongs to a settlement: it goes when the party leaves.
  if (data?.reason === "place") return null;
  const reason =
    hire.error instanceof ApiError
      ? (hire.error.payload as { reason?: GameHiringReason } | undefined)?.reason
      : undefined;
  const waiting = data?.offers.filter((offer) => !offer.hired) ?? [];
  const closed = data?.companyFull ? "game.hiring.full" : data?.noBed ? "game.hiring.bed" : null;
  return (
    <section className="gm-hiring" aria-label={t("game.hiring.title")}>
      {data ? (
        <p className="gm-muted">{t("game.hiring.refresh", { place: data.placeName, day: data.refreshDay })}</p>
      ) : null}
      {isPending ? <p role="status">{t("game.hiring.loading")}</p> : null}
      {error ? (
        <p role="alert">
          {t("game.hiring.failed")}{" "}
          <button type="button" className="gm-button is-small" onClick={() => void refetch()}>
            {t("game.hiring.retry")}
          </button>
        </p>
      ) : null}
      {hire.error ? (
        <p role="alert" className="gm-bad">
          {t(reason && reasons[reason] ? reasons[reason] : "game.hiring.failed")}
        </p>
      ) : null}
      {hire.isSuccess ? (
        <p role="status">
          {t("game.hiring.hired", {
            name: data?.offers.find((offer) => offer.id === hire.variables)?.name ?? t("game.hiring.recruit"),
          })}
        </p>
      ) : null}
      {data?.reason ? (
        <p>{t(reasons[data.reason])}</p>
      ) : data ? (
        <>
          {closed ? <p className="gm-low">{t(closed)}</p> : null}
          {waiting.length ? <p className="gm-muted">{t("game.hiring.terms")}</p> : null}
          {waiting.length ? null : <p>{t("game.hiring.empty")}</p>}
          <ul className="gm-recruits">
            {waiting.map((offer) => {
              // drawn as they will be once hired: from their name and what is said of their looks
              const sheet = defaultPartySpriteArt(
                kit,
                1,
                import.meta.env.BASE_URL,
                offer.name,
                companionLook(offer.name, `${offer.look}. ${offer.line}`),
              ).pack.sheets[0]?.png;
              return (
                <li key={offer.id} className="gm-window" data-hiring-offer={offer.id}>
                  {sheet ? <PartyFigure key={sheet} sheet={sheet} view="bust" /> : null}
                  <h4>{offer.name}</h4>
                  <p>
                    {t("game.lifeSkills.title")}:{" "}
                    {Object.entries(gameRecruitSkills(offer.name, `${offer.look}. ${offer.line}`, magic))
                      .map(([skill, points]) =>
                        t("game.lifeSkills.line", {
                          skill: t(`game.lifeSkills.${skill}`),
                          level: gameLifeSkillLevel(points),
                        }),
                      )
                      .join(" · ")}
                  </p>
                  <p className="gm-muted">{offer.look}</p>
                  <p className="gm-muted">{offer.line}</p>
                  <button
                    type="button"
                    className="gm-button is-primary"
                    disabled={hire.isPending || !!closed}
                    aria-label={t("game.hiring.hireNamed", { name: offer.name, fee: offer.feeSaid })}
                    onClick={() => hire.mutate(offer.id)}
                  >
                    {t("game.hiring.hire", { fee: offer.feeSaid })}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </section>
  );
}
