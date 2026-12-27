// The log of a ruleset fight: newest first, each round named once in a column of
// its own, names in their side's colour and the arithmetic of every roll in a chip. The sentences are
// the plain log's own (`rulesetCombatEventLine`); only how they are drawn is new.
import { useRulesetText } from "../../lib/ruleset-text";
import { useMemo, useState } from "react";
import { rulesetHeldBackNotes, type DirectedRulesetView, type RulesetDefinition } from "@marinara-engine/shared";
import { useTranslation } from "react-i18next";
import { rulesetRichLogLines, rulesetWindowLineSeq, type RulesetLogPiece } from "../../lib/ruleset-combat-log-rich";
import { rulesetFightNoteText } from "../../lib/ruleset-combat-log";
import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui.store";
import { useRulesetLineNarration } from "../../lib/ruleset-combat-narration";

const PIECE_CLASS: Record<RulesetLogPiece["kind"], string> = {
  text: "",
  party: "font-semibold text-[#9dbdff]",
  enemy: "font-semibold text-[#ff9aaa]",
  roll: "mx-0.5 inline-block rounded border border-[var(--border)] bg-[var(--foreground)]/[0.06] px-1 py-px font-mono text-[0.92em] text-[var(--foreground)]",
  mono: "font-mono text-[var(--foreground)]",
  good: "font-semibold text-emerald-400",
  bad: "font-semibold text-[#ff9aaa]",
};

export function RulesetCombatLog({ definition, view }: { definition: RulesetDefinition; view: DirectedRulesetView }) {
  const { t } = useTranslation();
  // With Debug on, the Engine's reason for each of its AI's steps follows the step.
  const debugMode = useUIStore((state) => state.debugMode);
  // Built fresh from the events on every view, as the plain log is, so a fight read back or a
  // language changed mid-battle prints in the language on screen now.
  const text = useRulesetText();
  const lines = useMemo(
    () => rulesetRichLogLines(definition, view, t, debugMode, text),
    [definition, view, t, debugMode, text],
  );
  const newestFirst = useMemo(() => [...lines].reverse(), [lines]);
  const told = useRulesetLineNarration();
  const asking = rulesetWindowLineSeq(view);
  const [adjustmentsOpen, setAdjustmentsOpen] = useState(false);
  // Who the story had here and does not fight is said without a click.
  const heldBack = useMemo(() => rulesetHeldBackNotes(view.adjustments).lines, [view.adjustments]);
  const notes = adjustmentsOpen ? view.adjustments : heldBack;
  return (
    <section aria-label={t("game.combat.ruleset.log.title")} data-game-section="ruleset-log">
      <header className="flex items-center gap-2">
        <span className="text-[0.8125rem] text-[var(--muted-foreground)]">
          {t("game.combat.ruleset.screen.newestFirst")}
        </span>
        <span className="flex-1" />
        {view.adjustments.length > 0 && (
          <button
            type="button"
            aria-expanded={adjustmentsOpen}
            onClick={() => setAdjustmentsOpen((open) => !open)}
            className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            {t("game.combat.ruleset.screen.adjustments", { count: view.adjustments.length })}
          </button>
        )}
      </header>
      <div>
        {notes.length > 0 && (
          <ul className="m-0 mb-1.5 list-none space-y-1 rounded-md border border-[var(--border)] p-2 text-sm text-[var(--muted-foreground)]">
            {notes.map((line) => (
              <li key={line}>{rulesetFightNoteText(line, t, text)}</li>
            ))}
          </ul>
        )}
        <ol aria-live="polite" className="m-0 list-none p-0 text-[0.8125rem] leading-relaxed">
          {newestFirst.map((line, index) => {
            // A round is named once, at the top of its own block: its newest line. Each turn inside
            // it is a block of its own under its taker's name, so "what did they just do" reads as one.
            const newer = newestFirst[index - 1];
            const firstOfRound = line.round > 0 && newer?.round !== line.round;
            const firstOfTurn = !!line.turnOf && (firstOfRound || newer?.turnOf !== line.turnOf);
            const taker = firstOfTurn ? view.combatants.find((one) => one.id === line.turnOf)?.name : undefined;
            return (
              <li
                key={line.seq}
                className={cn(
                  "grid grid-cols-[4.25rem_minmax(0,1fr)] gap-2 rounded px-1 py-0.5",
                  line.seq === asking && "bg-amber-400/15",
                  index > 0 && firstOfTurn && "mt-1 border-t border-[var(--border)] pt-1",
                )}
              >
                <span aria-hidden="true" className="flex flex-col pt-0.5 text-[0.8125rem] font-bold text-amber-300">
                  {firstOfRound ? t("game.combat.ruleset.status.round", { round: line.round }) : ""}
                  {taker && (
                    <span className="truncate font-semibold normal-case tracking-normal text-[var(--muted-foreground)]">
                      {taker}
                    </span>
                  )}
                </span>
                <span
                  data-log-reason={line.reason ? "" : undefined}
                  className={cn("min-w-0 text-[var(--muted-foreground)]", line.reason && "pl-3 text-[0.92em] italic")}
                >
                  {told.get(line.seq) && (
                    <span data-combat-narration="" className="block text-[var(--foreground)]">
                      {told.get(line.seq)}
                    </span>
                  )}
                  <span>
                    {line.pieces.map((piece, n) => (
                      <span key={n} className={PIECE_CLASS[piece.kind]}>
                        {piece.text}
                      </span>
                    ))}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
