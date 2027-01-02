import { combatWeatherEffects, isSpaceWeather, type CombatWeather } from "@marinara-engine/shared";
import { useTranslation } from "react-i18next";

/** What the battle's weather does to it, a line in the Fighters window. Told whatever the weather animation is set to. */
export function CombatWeatherSummary({ weather, tactical }: { weather?: CombatWeather; tactical: boolean }) {
  const { t } = useTranslation();
  if (!weather) return null;
  const effects = combatWeatherEffects(weather);
  const notes = [
    effects.fireMultiplier !== 1 ? t("game.combat.weather.rainEffect") : null,
    effects.projectilePenalty
      ? t(tactical ? "game.combat.weather.projectileEffect" : "game.combat.weather.projectileRollEffect", {
          count: effects.projectilePenalty,
          value: tactical ? effects.projectilePenalty : Math.ceil(effects.projectilePenalty / 5),
        })
      : null,
    effects.sightPenalty
      ? t(tactical ? "game.combat.weather.sightEffect" : "game.combat.weather.sightRollEffect", {
          count: effects.sightPenalty,
          value: tactical ? effects.sightPenalty : Math.ceil(effects.sightPenalty / 5),
        })
      : null,
    effects.projectilePenalty + effects.sightPenalty > 25
      ? t(tactical ? "game.combat.weather.accuracyCap" : "game.combat.weather.rollCap")
      : null,
    tactical && effects.walkingCost ? t("game.combat.weather.walkingEffect", { value: effects.walkingCost }) : null,
    effects.lightningMultiplier !== 1 && effects.fireMultiplier === 1 ? t("game.combat.weather.chargedEffect") : null,
    effects.harmPercent ? t("game.combat.weather.harmEffect", { value: effects.harmPercent }) : null,
  ].filter(Boolean);
  return (
    <p data-game-section="combat-weather" aria-label={t("game.combat.weather.label")} className="gm-muted">
      {[
        weather.exotic
          ? t(`game.combat.weather.exotic.${weather.exotic}.${weather.type}`, {
              defaultValue: t(`game.combat.weather.type.${weather.type}`),
            })
          : t(`game.combat.weather.type.${weather.type}`),
        weather.hull || (weather.exposure === "exposed" && isSpaceWeather(weather.type))
          ? t("game.combat.weather.exposure.space")
          : t(`game.combat.weather.exposure.${weather.exposure}`),
        ...(notes.length ? notes : [t("game.combat.weather.neutral")]),
      ].join(" · ")}
    </p>
  );
}
