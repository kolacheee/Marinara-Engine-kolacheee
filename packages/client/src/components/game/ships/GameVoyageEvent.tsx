import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useGameVoyage } from "../../../hooks/use-game-voyage";

/**
 * What the company's ship met on a crossing (server game-voyage.service.ts): the card asks what to do, names the
 * hand aboard who would take it on, and shows how it went. `walkId` is the walk the party is on: each new walk is
 * looked at once.
 */
export function GameVoyageEvent({ chatId, walkId }: { chatId: string; walkId: string | null }) {
  const { t } = useTranslation();
  const { data, change } = useGameVoyage(chatId);
  const looked = useRef<string | null>(null);
  const { mutate } = change;
  useEffect(() => {
    if (!walkId || looked.current === walkId) return;
    looked.current = walkId;
    mutate({ action: "check" });
  }, [walkId, mutate]);
  const voyage = data?.voyage;
  if (!voyage || voyage.walkId !== walkId) return null;
  const title = t(`game.voyage.${voyage.event}.title`);
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex max-h-full w-full max-w-xl flex-col gap-3 overflow-y-auto rounded-2xl bg-[var(--background)] p-4 shadow-2xl ring-1 ring-[var(--border)]"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        <p>{t(`game.voyage.${voyage.event}.${voyage.era}`, { ship: voyage.ship })}</p>
        {change.error ? <p role="alert">{change.error.message}</p> : null}
        {voyage.chosen ? (
          <>
            <p className="font-semibold">
              {t(`game.voyage.choice.${voyage.chosen}`)}
              {voyage.by ? ` (${voyage.by})` : ""}
            </p>
            <p>{t(voyage.passed ? "game.voyage.passed" : "game.voyage.failed")}</p>
            <p className="text-sm opacity-80">{t("game.voyage.told")}</p>
            <button
              type="button"
              className="self-end rounded-lg bg-[var(--primary)] px-3 py-1.5 text-[var(--primary-foreground)]"
              onClick={() => change.mutate({ action: "close" })}
            >
              {t("game.voyage.continue")}
            </button>
          </>
        ) : (
          <div className="flex flex-col gap-2">
            {voyage.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                disabled={change.isPending}
                className="flex flex-col items-start rounded-lg border border-[var(--border)] px-3 py-2 text-left hover:bg-[var(--accent)] disabled:opacity-50"
                onClick={() => change.mutate({ action: "choose", choice: choice.id })}
              >
                <span className="font-semibold">{t(`game.voyage.choice.${choice.id}`)}</span>
                {choice.skill ? (
                  <span className="text-sm opacity-80">
                    {t("game.voyage.roll", {
                      skill: t(`game.lifeSkills.${choice.skill}`, { defaultValue: choice.skill }),
                      by: choice.by ?? t("game.voyage.nobody"),
                      level: choice.level ?? 0,
                    })}
                  </span>
                ) : (
                  <span className="text-sm opacity-80">{t("game.voyage.sure")}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
