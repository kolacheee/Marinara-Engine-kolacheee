import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { GraduationCap } from "lucide-react";
import type { Combatant, DirectedCombatView, RulesetDefinition } from "@marinara-engine/shared";
import { api } from "../../lib/api-client";
import {
  practiceMark,
  practiceOffered,
  practiceStepDone,
  practiceSteps,
  rememberPracticeOffered,
  usePracticeStore,
  type PracticeMark,
} from "../../lib/combat-practice";
import { cn } from "../../lib/utils";
import { DirectedCombatUI } from "./DirectedCombatUI";
import { FightWindow } from "./FightHud";

interface Practice {
  chatId: string;
  anchor: string;
  style: "classic" | "tactical" | "ruleset";
  positioned: boolean;
  party: Combatant[];
  enemies: Combatant[];
}

/** Offered over the first real fight only: the fight itself waits for the player behind it. */
export function CombatPracticeOffer() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(() => !practiceOffered());
  // A fight past its first round no longer waits, and the offer would cover the board.
  const begun = usePracticeStore((state) => state.round > 1);
  // Whoever has fought a round without it is no longer new to fighting.
  useEffect(() => {
    if (begun) rememberPracticeOffered();
  }, [begun]);
  if (!open || begun) return null;
  const close = () => {
    rememberPracticeOffered();
    setOpen(false);
  };
  return (
    <div className="gm-skin gm-practice" data-testid="combat-practice-offer">
      <FightWindow title={t("game.combat.practice.title")} onClose={close}>
        <p>{t("game.combat.practice.offer")}</p>
        <div className="gm-actions">
          <button
            type="button"
            className="gm-button is-primary"
            data-autofocus
            onClick={() => {
              close();
              usePracticeStore.setState({ open: true });
            }}
          >
            {t("game.combat.practice.start")}
          </button>
          <button type="button" className="gm-button" onClick={close}>
            {t("game.combat.practice.dismiss")}
          </button>
        </div>
      </FightWindow>
    </div>
  );
}

/** A practice bout, over the game: fought on a throwaway copy of the party the server makes, and deleted when it closes. */
export function CombatPractice({
  chatId,
  style,
  rulesetDefinition,
}: {
  chatId: string;
  style: "classic" | "tactical";
  rulesetDefinition?: RulesetDefinition;
}) {
  const onClose = useCallback(() => {
    rememberPracticeOffered();
    usePracticeStore.setState({ open: false });
  }, []);
  const { t } = useTranslation();
  const [round, setRound] = useState(0);
  const [view, setView] = useState<DirectedCombatView | null>(null);
  const made = useQuery({
    queryKey: ["combat-practice", chatId, style, round],
    queryFn: () =>
      api.post<Practice>("/game/combat/director/practice", {
        chatId,
        style,
        partner: t("game.combat.practice.partner"),
      }),
    staleTime: Infinity,
    gcTime: 0,
    retry: false,
  });
  const practice = made.data;
  // The copy goes with the screen. One a closed tab leaves behind is swept up by the next practice.
  const copy = practice?.chatId;
  useEffect(
    () => () => {
      if (copy) void api.delete(`/game/combat/director/practice/${copy}`).catch(() => undefined);
    },
    [copy],
  );
  return (
    <div
      className="absolute inset-0 z-50 flex flex-col bg-[var(--background)]"
      role="region"
      aria-label={t("game.combat.practice.title")}
      data-testid="combat-practice"
    >
      <PracticeCoach
        key={round}
        view={view}
        onClose={onClose}
        onAgain={() => {
          setView(null);
          setRound((n) => n + 1);
        }}
      />
      <div className="relative min-h-0 flex-1">
        {practice ? (
          <DirectedCombatUI
            key={practice.chatId}
            chatId={practice.chatId}
            anchor={practice.anchor}
            style={practice.style}
            positioned={practice.positioned}
            party={practice.party}
            enemies={practice.enemies}
            rulesetDefinition={rulesetDefinition}
            scenery
            onView={setView}
            onCombatEnd={onClose}
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-[var(--muted-foreground)]">
            {t(made.isError ? "game.combat.practice.failed" : "game.combat.director.loading")}
          </div>
        )}
      </div>
    </div>
  );
}

function PracticeCoach({
  view,
  onClose,
  onAgain,
}: {
  view: DirectedCombatView | null;
  onClose: () => void;
  onAgain: () => void;
}) {
  const { t } = useTranslation();
  const [at, setAt] = useState(0);
  const mark = useRef<PracticeMark | null>(null);
  // The cards are settled by the fight as it opens: a companion who falls takes none of them away.
  const [steps, setSteps] = useState<ReturnType<typeof practiceSteps>>([]);
  useEffect(() => {
    if (!view) return;
    if (!steps.length) {
      setSteps(practiceSteps(view));
      mark.current = practiceMark(view);
    }
  }, [view, steps.length]);
  const step = steps[at];
  const next = useCallback(() => {
    if (view) mark.current = practiceMark(view);
    setAt((n) => n + 1);
  }, [view]);
  useEffect(() => {
    if (view && step && mark.current && practiceStepDone(step, view, mark.current)) next();
  }, [view, step, next]);
  const over = !!view?.outcome || (steps.length > 0 && !step);
  const words = useMemo(
    () => ({
      name: view?.party[0]?.name ?? "",
      partner: view?.enemies[0]?.name ?? t("game.combat.practice.partner"),
    }),
    [view, t],
  );
  return (
    <div className="gm-skin gm-practicebar">
      <GraduationCap size={16} aria-hidden="true" className="shrink-0" />
      <div className="min-w-0 flex-1 basis-56" aria-live="polite">
        <p className="gm-muted">
          {over || !step
            ? t("game.combat.practice.title")
            : t("game.combat.practice.progress", { step: at + 1, count: steps.length })}
        </p>
        <p data-testid="combat-practice-step" data-step={over ? "over" : (step ?? "")}>
          {over
            ? t(view?.outcome === "defeat" ? "game.combat.practice.lost" : "game.combat.practice.done")
            : step
              ? t(
                  step === "finish" && view?.mercy
                    ? "game.combat.practice.step.mercy"
                    : view?.style === "ruleset" && step === "attack"
                      ? "game.combat.practice.step.act"
                      : view?.style === "tactical" && view.stage === "select" && step !== "companions"
                        ? "game.combat.practice.step.begin"
                        : view?.style === "tactical" && step === "attack"
                          ? "game.combat.practice.step.reach"
                          : `game.combat.practice.step.${step}`,
                  words,
                )
              : t("game.combat.practice.free")}
        </p>
      </div>
      {over ? (
        <button type="button" className="gm-button is-small" onClick={onAgain}>
          {t("game.combat.practice.again")}
        </button>
      ) : step && step !== "finish" ? (
        <button type="button" className="gm-button is-small" onClick={next}>
          {t(step === "companions" ? "game.combat.practice.gotIt" : "game.combat.practice.skip")}
        </button>
      ) : null}
      <button type="button" className={cn("gm-button is-small", over && "is-primary")} onClick={onClose}>
        {t("game.combat.practice.end")}
      </button>
    </div>
  );
}
