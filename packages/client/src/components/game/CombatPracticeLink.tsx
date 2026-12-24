import { useTranslation } from "react-i18next";
import { usePracticeStore } from "../../lib/combat-practice";

/** Another go at it, from the Party tab. */
export function CombatPracticeLink() {
  const { t } = useTranslation();
  const available = usePracticeStore((state) => state.available);
  if (!available) return null;
  return (
    <button type="button" className="gm-button is-small" onClick={() => usePracticeStore.setState({ open: true })}>
      {t("game.combat.practice.title")}
    </button>
  );
}
