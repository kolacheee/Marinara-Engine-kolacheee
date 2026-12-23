import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { GraduationCap, X } from "lucide-react";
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
import { GAME_SECTION_CLASS } from "../../lib/chat-widget-colors";
import { cn } from "../../lib/utils";
import { Button, IconButton } from "../ui/Button";
import { DirectedCombatUI } from "./DirectedCombatUI";

interface Practice {
  chatId: string;
  anchor: string;
  style: "classic" | "tactical" | "ruleset";
  positioned: boolean;
  party: Combatant[];
  enemies: Combatant[];
}

const BAR_CLASS = cn(
  GAME_SECTION_CLASS,
  "flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-sm text-[var(--foreground)]",
);

/** Offered over the first real fight only: the fight itself waits for the player behind it. */
export function CombatPracticeOffer() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(() => !practiceOffered());
  if (!open) return null;
  const close = () => {
    rememberPracticeOffered();
    setOpen(false);
  };
  return (
    <div className={BAR_CLASS} data-testid="combat-practice-offer">
      <GraduationCap size={16} aria-hidden="true" className="shrink-0" />
      <span className="min-w-0 flex-1 basis-48">{t("game.combat.practice.offer")}</span>
      <Button
        size="small"
        variant="primary"
        onClick={() => {
          close();
          usePracticeStore.setState({ open: true });
        }}
      >
        {t("game.combat.practice.start")}
      </Button>
      <IconButton size="icon" label={t("game.combat.practice.dismiss")} onClick={close}>
        <X size={14} />
      </IconButton>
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
      action: t("game.combat.director.begin", { name: view?.party[0]?.name ?? "" }),
    }),
    [view, t],
  );
  return (
    <div className={BAR_CLASS}>
      <GraduationCap size={16} aria-hidden="true" className="shrink-0" />
      <div className="min-w-0 flex-1 basis-56" aria-live="polite">
        <p className="text-xs text-[var(--muted-foreground)]">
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
        <Button size="small" onClick={onAgain}>
          {t("game.combat.practice.again")}
        </Button>
      ) : step && step !== "finish" ? (
        <Button size="small" onClick={next}>
          {t(step === "companions" ? "game.combat.practice.gotIt" : "game.combat.practice.skip")}
        </Button>
      ) : null}
      <Button size="small" variant={over ? "primary" : undefined} onClick={onClose}>
        {t("game.combat.practice.end")}
      </Button>
    </div>
  );
}
