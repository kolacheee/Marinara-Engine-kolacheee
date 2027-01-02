import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useGameVoyage, type GameVoyageView } from "../../../hooks/use-game-voyage";

const GameDeckWalk = lazy(() => import("./GameShipDeck").then((m) => ({ default: m.GameDeckWalk })));

/**
 * What the company's ship met on a crossing (server game-voyage.service.ts): the card asks what to do, names the
 * hand aboard who would take it on, and shows how it went. `walkId` is the walk the party is on: each new walk is
 * looked at once.
 */
export function GameVoyageEvent({ chatId, walkId }: { chatId: string; walkId: string | null }) {
  const { t } = useTranslation();
  const { data, change } = useGameVoyage(chatId);
  const looked = useRef<string | null>(null);
  const [aboard, setAboard] = useState(false);
  const { mutate } = change;
  useEffect(() => {
    if (!walkId || looked.current === walkId) return;
    looked.current = walkId;
    mutate({ action: "check" });
  }, [walkId, mutate]);
  const voyage = data?.voyage;
  if (!voyage || voyage.walkId !== walkId) return null;
  const title = t(`game.voyage.${voyage.event}.title`);
  const derelict = voyage.derelict;
  if (derelict && !derelict.left && aboard)
    return (
      <Suspense fallback={null}>
        <GameDeckWalk
          chatId={chatId}
          deck={derelict.deck}
          dark
          title={t("game.voyage.wreck.title")}
          leave={t("game.voyage.wreck.leave")}
          note={(room) => <WreckRoom searched={derelict.searched[room]} />}
          onRoom={(room) => {
            if (!derelict.searched[room] && !change.isPending) change.mutate({ action: "search", room });
          }}
          onClose={() => {
            setAboard(false);
            change.mutate({ action: "leave" });
          }}
        />
      </Suspense>
    );
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex max-h-full w-full max-w-xl flex-col gap-3 overflow-y-auto rounded-2xl bg-[var(--background)] p-4 shadow-2xl ring-1 ring-[var(--border)]"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        {/* the card opens once the trip is over, after the arrival notice: say when it happened (playtest 2027-01-02) */}
        <p className="text-sm opacity-80">{t("game.voyage.during")}</p>
        <p>{t(`game.voyage.${voyage.event}.${voyage.era}`, { ship: voyage.ship })}</p>
        {change.error ? <p role="alert">{change.error.message}</p> : null}
        {derelict && !derelict.left ? (
          <>
            <p>{t("game.voyage.wreck.intro")}</p>
            <button
              type="button"
              className="self-end rounded-lg bg-[var(--primary)] px-3 py-1.5 text-[var(--primary-foreground)]"
              onClick={() => setAboard(true)}
            >
              {t("game.voyage.wreck.go")}
            </button>
          </>
        ) : voyage.chosen ? (
          <>
            <p className="font-semibold">
              {t(`game.voyage.choice.${voyage.chosen}`)}
              {voyage.by ? ` (${voyage.by})` : ""}
            </p>
            {derelict ? (
              <p>{t("game.voyage.wreck.done", { count: Object.keys(derelict.searched).length })}</p>
            ) : // a choice with no roll has no check to pass ("No roll needed" said "The check succeeded", playtest
            // 2027-01-02)
            voyage.choices.find((choice) => choice.id === voyage.chosen)?.skill ? (
              <p>{t(voyage.passed ? "game.voyage.passed" : "game.voyage.failed")}</p>
            ) : null}
            {(() => {
              const e = voyage.effect ?? {};
              const bits = [
                e.hull
                  ? t(e.hull < 0 ? "game.voyage.effect.hullLost" : "game.voyage.effect.hullGained", {
                      count: Math.abs(e.hull),
                    })
                  : null,
                e.hours
                  ? t(e.hours > 0 ? "game.voyage.effect.hoursLost" : "game.voyage.effect.hoursGained", {
                      count: Math.abs(e.hours),
                    })
                  : null,
                e.money ? t(e.money > 0 ? "game.voyage.effect.moneyGained" : "game.voyage.effect.moneyLost") : null,
                e.mends ? t("game.voyage.effect.mends", { count: e.mends }) : null,
                e.loyalty ? t(e.loyalty > 0 ? "game.voyage.effect.moraleUp" : "game.voyage.effect.moraleDown") : null,
                e.recruit ? t("game.voyage.effect.recruit") : null,
              ].filter(Boolean);
              return bits.length ? <p className="text-sm">{bits.join(" ")}</p> : null;
            })()}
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

/** What a derelict's room turned out to hold, once searched. */
function WreckRoom({
  searched,
}: {
  searched: NonNullable<NonNullable<GameVoyageView["voyage"]>["derelict"]>["searched"][string] | undefined;
}) {
  const { t } = useTranslation();
  if (!searched) return <p className="text-sm opacity-80">{t("game.voyage.wreck.searching")}</p>;
  const text =
    searched.kind === "loot"
      ? searched.mends
        ? t("game.voyage.wreck.lootMends", { count: searched.mends })
        : t("game.voyage.wreck.loot")
      : searched.kind === "trap"
        ? t(searched.passed ? "game.voyage.wreck.trapPassed" : "game.voyage.wreck.trapFailed", {
            by: searched.by ?? t("game.voyage.nobody"),
          })
        : t("game.voyage.wreck.empty");
  return <p className="text-sm opacity-80">{text}</p>;
}
