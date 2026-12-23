// What a won fight gave, on its outcome screen (fork: Codex playtests saw "Victory!" and nothing of the
// loot or XP the fight had already put in the bags and on the cards).
import type { DirectedCombatView } from "@marinara-engine/shared";
import { useTranslation as useUiTranslation } from "react-i18next";
import { LevelUps } from "./LevelUps";

export function CombatSpoils({ spoils }: { spoils?: DirectedCombatView["spoils"] }) {
  const { t: localizeUi } = useUiTranslation();
  if (!spoils || (!spoils.loot.length && !spoils.growth?.length)) return null;
  return (
    <div data-component="CombatSpoils" className="w-full max-w-xs space-y-2 text-left text-xs text-white/80">
      {spoils.loot.length > 0 && (
        <div>
          <p className="mb-1 font-semibold uppercase tracking-wide text-amber-200/80">
            {localizeUi("game.combat.spoils.loot")}
          </p>
          <ul className="space-y-0.5">
            {spoils.loot.map((item, index) => (
              <li key={`${item.name}-${index}`} className="flex justify-between gap-3">
                <span className="truncate">{item.name}</span>
                {/* always, so a coin says how many ("dollar" alone read as nothing) */}
                <span className="text-white/50">×{item.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {spoils.growth?.length ? (
        <div>
          <p className="mb-1 font-semibold uppercase tracking-wide text-amber-200/80">
            {localizeUi("game.combat.spoils.experience")}
          </p>
          <ul className="space-y-0.5">
            {spoils.growth.map((one) => (
              <li key={one.name}>
                <div className="flex justify-between gap-3">
                  <span className="truncate">{one.name}</span>
                  <span className="text-white/60">
                    {one.fallen
                      ? localizeUi("game.combat.spoils.fallen")
                      : [
                          one.xp > 0 ? localizeUi("game.combat.spoils.xp", { xp: one.xp }) : null,
                          one.levelUps > 0 && !one.ups?.length
                            ? localizeUi("game.combat.spoils.levelUp", { level: one.level })
                            : null,
                          one.tamed ? localizeUi("game.combat.spoils.tamed", { name: one.tamed }) : null,
                          one.promotionReady ? localizeUi("game.combat.marinara.promotionReady") : null,
                          one.stableFull ? localizeUi("game.combat.marinara.stableFull") : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                  </span>
                </div>
                {one.ups?.length ? <LevelUps ups={one.ups} /> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
