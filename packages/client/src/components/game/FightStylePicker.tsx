import { Swords } from "lucide-react";
import { useTranslation as useUiTranslation } from "react-i18next";
import type { GameCombatStyle } from "@marinara-engine/shared";
import { getCombatStyle } from "./combat-styles";

const NAMES: Record<string, { name: string; text: string }> = {
  classic: { name: "game.combat.ask.classic", text: "game.combat.preference.classicDescription" },
  tactical: { name: "game.combat.ask.tactical", text: "game.combat.preference.tacticalDescription" },
  cya: { name: "game.combat.preference.cya", text: "game.combat.preference.cyaDescription" },
  narrated: { name: "game.combat.preference.narrated", text: "game.combat.preference.narratedDescription" },
};

/** Asked before a fight begins, in a game set to ask: how this one is fought. The game's own style comes first. */
export function FightStylePicker({
  styles,
  usual,
  onPick,
  onCancel,
}: {
  styles: GameCombatStyle[];
  usual?: GameCombatStyle;
  onPick: (style: GameCombatStyle) => void;
  onCancel?: () => void;
}) {
  const { t } = useUiTranslation();
  const listed = [...styles].sort((a, b) => Number(b === usual) - Number(a === usual));
  return (
    <section
      data-testid="fight-style-picker"
      aria-label={t("game.combat.ask.title")}
      className="mt-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs"
    >
      <header className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-semibold">
          <Swords size={13} aria-hidden="true" />
          {t("game.combat.ask.title")}
        </span>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="shrink-0 rounded-md px-2 py-1 underline-offset-2 hover:underline touch:min-h-11 touch:px-3"
          >
            {t("game.combat.start.notNow")}
          </button>
        )}
      </header>
      <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
        {listed.map((id) => {
          const names = NAMES[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPick(id)}
              className="rounded-md border border-current/25 px-2.5 py-2 text-left transition-colors hover:bg-amber-500/15 touch:min-h-11"
            >
              <span className="block font-semibold">
                {names ? t(names.name) : (getCombatStyle(id).label ?? id)}
                {id === usual && <span className="ml-1.5 font-normal opacity-75">{t("game.combat.ask.usual")}</span>}
              </span>
              {names && <span className="mt-0.5 block opacity-80">{t(names.text)}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}
