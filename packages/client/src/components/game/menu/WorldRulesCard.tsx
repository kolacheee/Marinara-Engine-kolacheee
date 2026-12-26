import { useState } from "react";
import { useGameWorldRules } from "../../../hooks/use-game-world-rules";
import { useSettingWords } from "../../../hooks/use-setting-words";
import { showConfirmDialog } from "../../../lib/app-dialogs";
import { Meter } from "./parts";

const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(Math.round(minutes % 60)).padStart(2, "0")}`;

/** What the game's ruleset asks of the world here: the sun, its secret, the hidden court, favors, and ways to feed. */
export function WorldRulesCard({ chatId, name, fighting }: { chatId: string; name: string; fighting: boolean }) {
  const { t } = useSettingWords();
  const { data, feed } = useGameWorldRules(chatId);
  const [told, setTold] = useState<string | null>(null);
  const rules = data?.rules;
  if (!rules) return null;
  const { sun, secret, court, boons } = rules;
  const eater = rules.feeding?.for.find((one) => one.name === name);
  const feeding = eater ? rules.feeding : undefined;
  if (!sun && !secret && !feeding && !court && !boons.length) return null;
  const full = !!eater && eater.max > 0 && eater.value >= eater.max;
  const goOut = async (way: string) => {
    setTold(null);
    if (
      !(await showConfirmDialog({
        title: feeding!.label,
        message: t("game.worldRules.feedConfirm", { name, hours: Math.round(feeding!.minutes / 6) / 10 }),
        confirmLabel: t("game.worldRules.goOut"),
      }))
    )
      return;
    feed.mutate(
      { way, who: name },
      {
        onSuccess: (done) => setTold(done.shown ? t("game.worldRules.toldSeen", { line: done.line }) : done.line),
        onError: (error) => {
          const reason = (error as { payload?: { reason?: string } }).payload?.reason ?? "";
          setTold(
            t(
              ["daylight", "nearDawn", "full", "fighting", "notHere", "notTheirs", "untrained"].includes(reason)
                ? `game.worldRules.refused.${reason}`
                : "game.worldRules.refused.noWay",
              { name },
            ),
          );
        },
      },
    );
  };
  return (
    <section className="gm-window">
      {sun ? (
        <>
          <h3>{sun.label}</h3>
          <p>
            {t(sun.up ? "game.worldRules.sunUp" : "game.worldRules.sunDown", {
              rise: clock(sun.rise),
              set: clock(sun.set),
            })}
          </p>
        </>
      ) : null}
      {secret ? (
        <>
          <Meter
            label={t("game.worldRules.secret", { secret: secret.label, town: secret.town })}
            value={secret.level}
            max={secret.most}
          />
          <p className="gm-muted">{secret.stage ?? t("game.worldRules.unnoticed")}</p>
        </>
      ) : null}
      {feeding ? (
        <>
          <h3>{feeding.label}</h3>
          <Meter label={feeding.fills} value={eater!.value} max={eater!.max} />
          {full ? (
            <p className="gm-muted">{t("game.worldRules.refused.full", { name })}</p>
          ) : !feeding.open ? (
            <p className="gm-muted">{t("game.worldRules.refused.daylight")}</p>
          ) : feeding.ways.length ? (
            <ul className="gm-rows">
              {feeding.ways.map((way) => (
                <li key={way.id}>
                  <span title={way.text}>
                    {way.label} <small>{way.skill}</small>
                  </span>
                  <button
                    type="button"
                    className="gm-button"
                    disabled={fighting || feed.isPending}
                    aria-label={t("game.worldRules.goOutTo", { way: way.label })}
                    onClick={() => void goOut(way.id)}
                  >
                    {t("game.worldRules.goOut")}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="gm-muted">{t("game.worldRules.refused.notHere")}</p>
          )}
          {told ? <p role="status">{told}</p> : null}
        </>
      ) : null}
      {court ? (
        <>
          <h3>{t("game.worldRules.court", { court: court.label, town: court.town })}</h3>
          <ul className="gm-rows">
            {[court.ruler, ...court.offices].map((one) => (
              <li key={one.title}>
                <span>{one.title}</span>
                <b>{[one.name, one.house].filter(Boolean).join(", ")}</b>
              </li>
            ))}
            {court.districts.map((part) => (
              <li key={part.name}>
                <span>{part.name}</span>
                <b>{part.holder}</b>
              </li>
            ))}
            {court.sanctuary ? (
              <li>
                <span>{court.sanctuary.label}</span>
                <b>{court.sanctuary.at}</b>
              </li>
            ) : null}
          </ul>
          {court.standing ? <p>{t(`game.worldRules.standing.${court.standing}`)}</p> : null}
        </>
      ) : null}
      {boons.length ? (
        <>
          <h3>{t("game.worldRules.favors")}</h3>
          <ul className="gm-rows">
            {boons.map((boon, index) => (
              <li key={`${boon.who}-${index}`}>
                <span title={boon.note}>
                  {t(boon.owed ? "game.worldRules.owedToYou" : "game.worldRules.youOwe", { name: boon.who })}
                </span>
                <b>{t(`game.worldRules.size.${boon.size}`)}</b>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
