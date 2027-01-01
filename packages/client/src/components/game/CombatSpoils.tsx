// What a won fight gave, on its outcome screen (fork: Codex playtests saw "Victory!" and nothing of the
// loot or XP the fight had already put in the bags and on the cards).
import type { DirectedCombatView } from "@marinara-engine/shared";
import { useTranslation as useUiTranslation } from "react-i18next";
import { LevelUps } from "./LevelUps";

export function CombatSpoils({ spoils }: { spoils?: DirectedCombatView["spoils"] }) {
  const { t: localizeUi } = useUiTranslation();
  if (!spoils || (!spoils.loot.length && !spoils.growth?.length)) return null;
  return (
    <div data-component="CombatSpoils" className="gm-spoils">
      {spoils.growth?.length ? (
        <section className="gm-window">
          <h3>
            {localizeUi(
              spoils.growth.some((one) => one.xp > 0) ? "game.combat.spoils.experience" : "game.combat.spoils.after",
            )}
          </h3>
          <ul className="gm-rows">
            {spoils.growth.map((one) => (
              <li key={one.name} className="flex-wrap">
                <b>{one.name}</b>
                <span>
                  {[
                    one.fallen ? localizeUi("game.combat.spoils.fallen") : null,
                    one.xp > 0 ? localizeUi("game.combat.spoils.xp", { xp: one.xp }) : null,
                    one.levelUps > 0 && !one.ups?.length
                      ? localizeUi("game.combat.spoils.levelUp", { level: one.level })
                      : null,
                    one.tamed ? localizeUi("game.combat.spoils.tamed", { name: one.tamed }) : null,
                    one.promotionReady ? localizeUi("game.combat.marinara.promotionReady") : null,
                    one.hurt
                      ? localizeUi("game.hurt.after", {
                          what: localizeUi(`game.hurt.part.${one.hurt.part}`),
                          count: one.hurt.days,
                        })
                      : null,
                    one.stableFull ? localizeUi("game.combat.marinara.stableFull") : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
                {one.ups?.length ? (
                  <div className="w-full">
                    <LevelUps ups={one.ups} />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {spoils.loot.length > 0 && (
        <section className="gm-window">
          <h3>{localizeUi("game.combat.spoils.loot")}</h3>
          <ul className="gm-rows">
            {spoils.loot.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                <span className="first-letter:uppercase">{item.name}</span>
                {/* always, so a coin says how many ("dollar" alone read as nothing) */}
                <b>×{item.quantity}</b>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
