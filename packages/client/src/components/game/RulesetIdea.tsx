import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useCombatScreenStore } from "../../stores/combat-screen.store";

interface RulesetIdeaProps {
  /** Who is acting. */
  name: string;
  busy: boolean;
  /** Whether something they thought of is on the list already. */
  has: boolean;
  onIdea: (words: string) => void;
}

/** What the acting fighter tries in the player's own words. The game master's model makes it into an action with odds. */
export function RulesetIdea({ name, busy, has, onIdea }: RulesetIdeaProps) {
  const { t } = useTranslation();
  const [words, setWords] = useState("");
  const said = words.trim();
  const refused = useCombatScreenStore((state) => state.ideaRefused);
  const setRefused = useCombatScreenStore((state) => state.setIdeaRefused);
  useEffect(() => () => setRefused(null), [setRefused]);
  return (
    <form
      className="gm-idea"
      data-game-section="ruleset-idea"
      onSubmit={(event) => {
        event.preventDefault();
        if (said.length < 3 || busy) return;
        setRefused(null);
        onIdea(said);
      }}
    >
      <label htmlFor="ruleset-idea-words">{t("game.combat.ruleset.idea.label", { name })}</label>
      <textarea
        id="ruleset-idea-words"
        className="gm-field"
        rows={2}
        maxLength={300}
        value={words}
        placeholder={t("game.combat.ruleset.idea.placeholder")}
        onChange={(event) => setWords(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          event.currentTarget.form?.requestSubmit();
        }}
      />
      <div className="gm-actions">
        <button type="submit" className="gm-button is-primary" disabled={busy || said.length < 3}>
          {t(busy ? "game.combat.ruleset.idea.working" : "game.combat.ruleset.idea.check")}
        </button>
      </div>
      <p className={refused ? "is-bad" : "gm-muted"} role="status">
        {refused ?? t(has ? "game.combat.ruleset.idea.ready" : "game.combat.ruleset.idea.hint")}
      </p>
    </form>
  );
}
