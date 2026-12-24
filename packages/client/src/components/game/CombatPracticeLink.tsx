import { useTranslation } from "react-i18next";
import { usePracticeStore } from "../../lib/combat-practice";
import { useGameMenuStore } from "../../stores/game-menu.store";

/** Another go at it, from the menu, which makes way for it. */
export function CombatPracticeLink() {
  const { t } = useTranslation();
  const available = usePracticeStore((state) => state.available);
  if (!available) return null;
  return (
    <button
      type="button"
      className="gm-button is-small"
      onClick={() => {
        useGameMenuStore.getState().close();
        usePracticeStore.setState({ open: true });
      }}
    >
      {t("game.combat.practice.title")}
    </button>
  );
}
