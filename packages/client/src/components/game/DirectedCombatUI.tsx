import { useCallback, useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { ApiError } from "../../lib/api-client";
import { usePlayerShownAs, withPlayerShownAs } from "../../lib/player-shown-as";
import type {
  Combatant,
  CombatDecisionOption,
  CombatSummary,
  DirectedCombatView,
  MarinaraDamageType,
  RulesetDefinition,
  TacticalBattlefieldBrief,
  TacticalTerrain,
} from "@marinara-engine/shared";
import { useTranslation } from "react-i18next";
import { isRulesetRefusal, useDirectedCombat } from "../../hooks/use-directed-combat";
import { FightLoads, FightMenu, FightNotice, FightStart } from "./FightHud";
import { GameCombatUI } from "./GameCombatUI";
import { RulesetCombatScreen, RulesetFightEnd } from "./RulesetCombatScreen";
import { RulesetKindsContext } from "./RulesetKindsContext";
import { RulesetTextContext, rulesetTextLookup, translateRulesetView } from "../../lib/ruleset-text";
import { useRulesetStrings } from "../../hooks/use-capability-packages";
import { readSpendChoice, writeSpendChoice } from "./RulesetSpendToggle";
import { rulesetValueLabel } from "../../lib/ruleset-combat-log";
import { rulesetSpendCarry, runRulesetSpendCarry, type RulesetSpendCarried } from "../../lib/ruleset-combat-menu";
import type { RulesetCellChoice } from "../../lib/ruleset-aim";
import { TacticalCombatUI } from "./TacticalCombatUI";
import { CombatAiControls } from "./CombatAiControls";
import { RulesetNarrationContext, useRulesetFightNarration } from "../../lib/ruleset-combat-narration";
import { usePracticeStore } from "../../lib/combat-practice";
import { cn } from "../../lib/utils";
import { useUIStore } from "../../stores/ui.store";
import { GAME_SECTION_CLASS } from "../../lib/chat-widget-colors";

export type DirectedFightOrigin = {
  anchor: string;
  instanceId?: string;
  roomTurn?: DirectedCombatView["roomTurn"];
  failedStart?: boolean;
};
type Props = Omit<ComponentProps<typeof GameCombatUI>, "onCombatEnd"> & {
  onCombatEnd: (outcome: CombatSummary["outcome"], summary: CombatSummary, fight?: DirectedFightOrigin) => void;
  anchor: string;
  roomTurn?: DirectedCombatView["roomTurn"];
  style: "classic" | "tactical" | "ruleset";
  environment?: string;
  /** The battlefield the scene is laid out like, for the board's colours; the server is
   *  sent the scene's own word and lays it out itself. */
  environmentLike?: string;
  /** The setting's own words for the board's tiles. */
  tileWords?: Partial<Record<TacticalTerrain, string>>;
  formation?: string;
  battlefield?: TacticalBattlefieldBrief;
  /** The rules the game is pinned to, for a fight the ruleset resolves. It is what names budgets,
   *  conditions, saves and tiers on screen, so the fight reads in the ruleset's own words. */
  rulesetDefinition?: RulesetDefinition;
  /** Ask for a fight the ruleset resolves to be fought on a board. The ruleset still has to say
   *  what a cell is worth, and the screen decides from the VIEW rather than from this. */
  positioned?: boolean;
  /** Told the fight as the server has it after every step (a practice bout's coach reads along). */
  onView?: (view: DirectedCombatView) => void;
};
export function DirectedCombatUI(props: Props) {
  const { t, i18n } = useTranslation();
  // The board is keyed by chat and anchor. A poll cannot move a failed start to a later turn.
  const startingTurn = useRef(props.roomTurn);
  // The AI's reasons for its Classic Marinara picks are shown only with Debug on.
  const debugMode = useUIStore((state) => state.debugMode);
  const { session, error, loading, busy, send, refresh, viewedAt } = useDirectedCombat({
    chatId: props.chatId,
    anchor: props.anchor,
    style: props.style,
    party: props.party,
    enemies: props.enemies,
    environment: props.environment,
    formation: props.formation,
    battlefield: props.battlefield,
    positioned: props.positioned,
    mechanics: props.combatMechanics,
    inventory: props.inventoryItems,
    itemEffects: props.combatItemEffects,
  });
  // A player with no persona is shown by the name the world's maker gave them; the game keeps calling them "Player".
  const shownAs = usePlayerShownAs();
  const s = useMemo(() => withPlayerShownAs(session, shownAs), [session, shownAs]);
  const startingParty = useMemo(() => withPlayerShownAs(props.party, shownAs), [props.party, shownAs]);
  // The fight's HP and MP as the server has them, for the game pane's Party tab beside the battle.
  const onCombatantsChange = props.onCombatantsChange;
  // Keyed on the server's step, not the arrays: while a control or orders switch waits to send, the hook rebuilds
  // the party on every render, and reporting each copy up re-rendered the game surface in a loop.
  useEffect(() => {
    if (session) onCombatantsChange?.(session.party, session.enemies);
  }, [session?.instanceId, session?.revision, onCombatantsChange]); // eslint-disable-line react-hooks/exhaustive-deps
  const round = s?.ruleset?.round ?? s?.round ?? 1;
  useEffect(() => usePracticeStore.setState({ round }), [round]);
  const onView = props.onView;
  useEffect(() => {
    if (session) onView?.(session);
  }, [session?.instanceId, session?.revision, onView]); // eslint-disable-line react-hooks/exhaustive-deps
  const definition = props.rulesetDefinition;
  const budgetLabel = useMemo(() => {
    const labels = new Map((definition?.combat?.economy.budgets ?? []).map((budget) => [budget.id, budget.label]));
    return (id: string) => labels.get(id) ?? id;
  }, [definition]);
  // What the ruleset calls the number an attack is rolled against, for the one prompt that shows it.
  const defenseLabel = definition ? rulesetValueLabel(definition, definition.combat?.defense) : "";
  // What the player reads of the ruleset is in their language where it ships a translation (1.811);
  // what goes back to the story (the summary, the choices sent) stays the ruleset's own English.
  const strings = useRulesetStrings(definition?.id, definition?.version, i18n.resolvedLanguage ?? i18n.language);
  const rulesetText = useMemo(() => rulesetTextLookup(strings.data?.strings), [strings.data]);
  const shown = useMemo(
    () => (s?.ruleset ? translateRulesetView(s.ruleset, rulesetText) : undefined),
    [s?.ruleset, rulesetText],
  );
  // Each blow of a ruleset fight told as prose above its roll, held here so the log's tab can close.
  const rulesetNarration = useRulesetFightNarration(
    definition ? shown : undefined,
    s ? (s.instanceId ?? s.id) : undefined,
  );
  // The kinds a zone strikes, named in the menu as it is cast (1.753), sent with that option once.
  // Every hook comes before the loading return, so the screen asks for the same hooks every time.
  const namedKinds = useRef<{ optionId: string; kinds: string[] } | null>(null);
  const nameKinds = useCallback((optionId: string, kinds: string[]) => {
    namedKinds.current = { optionId, kinds };
  }, []);
  // Leaving ends the fight for good, so it asks once more first, as the menu's own Leave does.
  const [leaving, setLeaving] = useState(false);
  // Whether the player picks their own symbol spends (1.382) is this browser's, carried into each new
  // fight once, as it opens: the fight starts with the Engine picking.
  const spendsCarried = useRef<RulesetSpendCarried | null>(null);
  const [preferSpends, setPreferSpends] = useState(readSpendChoice);
  const carry = rulesetSpendCarry(
    s?.style === "ruleset" ? s : undefined,
    viewedAt,
    busy,
    spendsCarried.current,
    preferSpends,
  );
  const carryKey = carry?.key;
  const carrySends = !!carry?.send;
  const carryRevision = carry?.revision;
  const carryView = carry?.view;
  useEffect(() => {
    if (carryKey === undefined || carryRevision === undefined || carryView === undefined) return;
    runRulesetSpendCarry(
      { key: carryKey, send: carrySends, revision: carryRevision, view: carryView },
      spendsCarried,
      send,
      isRulesetRefusal,
    );
  }, [carryKey, carrySends, carryRevision, carryView, send]);
  const chooseSpends = (choose: boolean) => {
    writeSpendChoice(choose);
    setPreferSpends(choose);
    send({ type: "spends", choose });
  };
  if (loading || !s)
    return (
      <div className="gm-fight gm-skin gm-fightwait">
        <FightNotice alert={!!error} text={error ? t("game.combat.director.error") : t("game.combat.director.loading")}>
          {/* The server's own reason, where it gave one: "Nobody in this party has a ruleset sheet". */}
          {error instanceof ApiError &&
            typeof (error.payload as { error?: unknown } | undefined)?.error === "string" && (
              <p className="gm-muted">{(error.payload as { error: string }).error}</p>
            )}
          {error && (
            <div className="gm-actions">
              <button type="button" className="gm-button is-primary" onClick={() => void refresh()}>
                {t("game.combat.director.retry")}
              </button>
              {/* A battle that cannot be read is no dead end: the party walks out of it, nothing changed, and the
                  story goes on. */}
              <button
                type="button"
                className="gm-button"
                onClick={() =>
                  leaving
                    ? props.onCombatEnd(
                        "flee",
                        { outcome: "flee", rounds: 0, party: [], enemies: [] },
                        { anchor: props.anchor, roomTurn: startingTurn.current, failedStart: true },
                      )
                    : setLeaving(true)
                }
              >
                {t(leaving ? "game.combat.ruleset.menu.fleeConfirm" : "game.combat.director.leave")}
              </button>
            </div>
          )}
        </FightNotice>
      </div>
    );
  const name = (id?: string) => [...s.party, ...s.enemies].find((u) => u.id === id)?.name ?? "";
  const label = (c: CombatDecisionOption) =>
    t(`game.combat.director.option.${c.kind}`, {
      skill: c.skillName ?? "",
      target: name(c.targetId),
      x: c.to?.x ?? 0,
      y: c.to?.y ?? 0,
    });
  const finish = () => {
    // A ruleset fight hands over its OWN summary beside the Engine's: the recap is written from the
    // ruleset's pools, its conditions and its rounds, not from a share of a maximum.
    const summary = session?.summary;
    if (summary) {
      const fought = session.ruleset?.summary;
      props.onCombatEnd(summary.outcome, fought ? { ...summary, ruleset: fought } : summary, {
        anchor: props.anchor,
        instanceId: s.instanceId,
        roomTurn: s.roomTurn ?? startingTurn.current,
      });
    } else send({ type: "flee" });
  };
  const seats = s.roomControls;
  const acting = s.window?.actorId ?? s.actorId;
  const waiting = acting && seats && !seats.yours.includes(acting) ? seats.players[acting] : undefined;
  const canAct = s.stage === "action" && !s.window && !busy && !waiting;
  const logLine = (e: (typeof s.log)[number]) =>
    `${e.message ? t(e.message.key, { ...e.message.params, defaultValue: e.text }) : e.text}${
      e.message?.suffixKey ? ` ${t(e.message.suffixKey)}` : ""
    }`;
  const classicLog = s.log
    .filter((e) => e.kind !== "marinara:reasoning")
    .map((e) => ({
      id: e.id,
      // A Classic Marinara blow is told like any other attack line.
      kind: e.blow ? "action" : e.kind,
      actorId: e.actorId,
      text: logLine(e),
      params: e.message?.params ?? e.blow,
    }));
  // A ruleset fight only reads as one when the rules it was started on can still be read here, which
  // is exactly when the server sends its view. Without either, the shell is the Classic one.
  const fight = s.style === "ruleset" && definition ? shown : undefined;
  // The screen decides from the VIEW, never from what was asked for: a grid on it is a fight with
  // positions, and a fight without one keeps the Classic stage it has had.
  const board = fight?.grid ? fight : undefined;
  /** One ruleset choice, with the two cells only a positioned fight ever carries. */
  const choose = (
    optionId: string,
    targetIds: string[],
    payWith?: string,
    cell?: RulesetCellChoice,
    style?: string,
    mode?: string,
    amount?: number,
    alters?: string[],
    spares?: string[],
    heightens?: string,
  ) => {
    const kinds = namedKinds.current?.optionId === optionId ? namedKinds.current.kinds : undefined;
    namedKinds.current = null;
    send({
      type: "ruleset",
      optionId,
      targetIds,
      ...(kinds?.length ? { kinds } : {}),
      ...(payWith ? { payWith } : {}),
      ...(style ? { style } : {}),
      ...(mode ? { mode } : {}),
      ...(cell?.to ? { to: cell.to } : {}),
      ...(cell?.at ? { at: cell.at } : {}),
      ...(cell?.toward ? { toward: cell.toward } : {}),
      ...(cell?.side ? { side: cell.side } : {}),
      ...(cell?.ring ? { ring: true } : {}),
      ...(cell?.also?.length ? { also: cell.also } : {}),
      ...(cell?.wall ? { wall: cell.wall } : {}),
      ...(cell?.dispel ? { dispel: cell.dispel } : {}),
      ...(cell?.cut ? { cut: cell.cut } : {}),
      ...(cell?.storesIn ? { storesIn: cell.storesIn } : {}),
      ...(cell?.ends?.length ? { ends: cell.ends } : {}),
      ...(cell?.carries?.length ? { carries: cell.carries } : {}),
      ...(cell?.designates?.length ? { designates: cell.designates } : {}),
      ...(cell?.to && cell.rises ? { rises: cell.rises } : {}),
      ...(amount !== undefined ? { amount } : {}),
      ...(alters?.length ? { alters } : {}),
      ...(alters?.length && spares ? { spares } : {}),
      ...(alters?.length && heightens ? { heightens } : {}),
    });
  };
  const rulesetEnd =
    fight && definition && s.outcome ? (
      <RulesetFightEnd
        definition={definition}
        view={fight}
        outcome={s.outcome}
        ended={s.summary}
        loot={s.summary?.loot}
        onFinish={finish}
      />
    ) : null;
  const start = s.outcome ? null : (
    <FightStart
      round={round}
      party={startingParty}
      enemies={props.enemies}
      away={s.stayedOut?.length}
      levels={!fight}
    />
  );
  // A fight on a board is its own screen.
  if (board && definition) {
    return (
      <RulesetFightContexts kinds={nameKinds} narration={rulesetNarration}>
        <RulesetTextContext.Provider value={rulesetText}>
          <RulesetCombatScreen
            definition={definition}
            view={board}
            units={[...s.party, ...s.enemies]}
            weather={s.weather}
            environment={board.grid?.scene ?? props.environmentLike ?? props.environment}
            busy={busy}
            budgetLabel={(id) => rulesetText(budgetLabel(id))}
            defenseLabel={rulesetText(defenseLabel)}
            onChoose={choose}
            onFlee={() => send({ type: "flee" })}
            onYield={() => send({ type: "yield" })}
            onControl={(unitId, controller) => send({ type: "control", unitId, controller })}
            onControlCompanions={(controller) => send({ type: "controlCompanions", controller })}
            onSpends={chooseSpends}
            onDeploy={(unitId, to) => send({ type: "deploy", unitId, to })}
            onDeployed={() => send({ type: "deployed" })}
            onDraw={(unitId, item) => send({ type: "draw", unitId, item })}
            onAmmo={(unitId, weapon, stack) => send({ type: "ammo", unitId, weapon, stack })}
            onIdea={(unitId, words) => send({ type: "idea", unitId, words })}
            controls={
              <CombatAiControls
                // A ruleset fight takes a companion's controller at any time but a decision (the
                // server refuses that one), so having acted this round locks nothing here. In a shared
                // room only the viewer's own are offered.
                party={s.party
                  .filter((member) => !board.yours || board.yours.includes(member.id))
                  .map((member) => ({ ...member, hasActed: false }))}
                defaultController="ai"
                locked={busy}
                onChange={(unitId, controller) => send({ type: "control", unitId, controller })}
                onOrders={(unitId, orders) => send({ type: "orders", unitId, orders })}
              />
            }
            notice={
              error ? (
                <FightNotice alert text={t("game.combat.director.error")}>
                  <button type="button" className="gm-button" onClick={() => void refresh()}>
                    {t("game.combat.director.retry")}
                  </button>
                </FightNotice>
              ) : null
            }
            end={rulesetEnd}
          />
          {start}
        </RulesetTextContext.Provider>
      </RulesetFightContexts>
    );
  }
  const windowText = s.window
    ? t(`game.combat.director.window.${s.window.kind}`, {
        name: name(s.window.actorId),
        trigger: name(s.window.triggerActorId),
        skill: s.window.triggerSkillName ?? "",
      })
    : "";
  const notes = fight
    ? []
    : [
        ...s.enemies
          .filter((u) => u.boss && u.boss.points > 0)
          .map((u) =>
            t("game.combat.director.budget", {
              name: u.name,
              points: s.budgets[u.id]?.legendary ?? 0,
              max: u.boss!.points,
            }),
          ),
        ...s.party
          .filter((u) => u.hp > 0 && u.skills?.some((k) => k.reaction))
          .map((u) => t("game.combat.director.reactions", { name: u.name, count: s.budgets[u.id]?.reaction ?? 0 })),
      ];
  const stripShows = debugMode;
  const loads = (actor: Combatant) => (
    <FightLoads
      actor={actor}
      busy={busy}
      onLoadAmmo={(unitId, type) => send({ type: "loadAmmo", unitId, ammo: type as MarinaraDamageType })}
      onChannel={(unitId, element) => send({ type: "channelElement", unitId, element: element as MarinaraDamageType })}
    />
  );
  /** What the fight waits for, over it: a failure, yielded foes to spare, somebody's reaction. */
  const asks = (
    <div role="region" aria-label={t("game.combat.director.title")} className="gm-ask gm-skin" aria-live="polite">
      {error ? (
        <FightNotice alert text={t("game.combat.director.error")}>
          <button type="button" className="gm-button" onClick={() => void refresh()}>
            {t("game.combat.director.retry")}
          </button>
        </FightNotice>
      ) : null}
      {/* Only foes who yielded are left: the party spares them or finishes them (Alyssa 2026-11-01);
          both pay loot and XP. */}
      {s.mercy && !s.outcome ? (
        <div data-testid="combat-mercy">
          <FightMenu
            title={t("game.combat.director.mercy.ask", {
              names: s.mercy.foeIds.map((id) => name(id)).join(", "),
              count: s.mercy.foeIds.length,
            })}
            commands={(["spare", "finish"] as const).map((choice) => ({
              id: choice,
              label: t(`game.combat.director.mercy.${choice}`),
              disabled: busy,
              onPick: () => send({ type: "mercy", choice }),
            }))}
          >
            <p className="gm-muted">{t("game.combat.director.mercy.help")}</p>
          </FightMenu>
        </div>
      ) : waiting ? (
        <FightNotice text={t("multiplayer.guest.fightWaitingOn", { name: waiting.name })} />
      ) : s.window ? (
        s.window.controller === "gm" ? (
          <FightNotice text={[windowText, t("game.combat.director.thinking")].join(" ")}>
            <button type="button" className="gm-button" onClick={() => send({ type: "fallback" })}>
              {t("game.combat.director.fallback")}
            </button>
          </FightNotice>
        ) : (
          <FightMenu
            key={s.window.id}
            title={windowText}
            commands={s.window.options.map((c) => ({
              id: c.id,
              label: label(c),
              detail:
                c.kind === "pass"
                  ? undefined
                  : `${
                      c.slotLevel
                        ? t("game.combat.director.slotCost", { level: c.slotLevel })
                        : t("game.combat.director.mpCost", { amount: c.mpCost })
                    } · ${t("game.combat.director.reactionCost")}`,
              disabled: busy,
              onPick: () => send({ type: "choose", candidateId: c.id }),
            }))}
          />
        )
      ) : s.stage === "select" && s.style === "classic" && !s.outcome ? (
        <FightNotice text="">
          <button
            type="button"
            className="gm-button is-primary"
            disabled={busy}
            onClick={() => send({ type: "continue" })}
          >
            {t("game.combat.director.waitRound")}
          </button>
        </FightNotice>
      ) : null}
      {/* A won or lost Classic fight (a ruleset's too) and every Tactical end has its own Continue on the battle, which
          does the same; only an escape needs this one (game panel 6, M1: two buttons ended the same fight). */}
      {s.outcome === "flee" && s.style !== "tactical" && !fight ? (
        <FightNotice text="">
          <button type="button" className="gm-button is-primary" onClick={finish}>
            {t("game.combat.director.finish")}
          </button>
        </FightNotice>
      ) : null}
    </div>
  );
  return (
    <RulesetFightContexts kinds={nameKinds} narration={rulesetNarration}>
      <RulesetTextContext.Provider value={rulesetText}>
        <div className="flex h-full min-h-0 flex-col">
          <div className="relative min-h-0 flex-1 overflow-hidden">
            {s.style === "tactical" && s.tactical ? (
              <TacticalCombatUI
                tileWords={props.tileWords}
                chatId={props.chatId}
                party={s.party}
                enemies={s.enemies}
                initialState={s.tactical}
                onCombatEnd={finish}
                directed={{
                  state: s.tactical,
                  classLabels: Object.fromEntries(
                    [...s.party, ...s.enemies].flatMap((u) =>
                      u.marinara?.classLabel ? [[u.id, u.marinara.classLabel]] : [],
                    ),
                  ),
                  items: s.inventory.flatMap((item) => {
                    const effect = (s.itemEffects ?? props.combatItemEffects)?.find(
                      (effect) => effect.name === item.name,
                    );
                    return effect && item.quantity > 0 ? [{ ...item, effect }] : [];
                  }),
                  actorId: s.actorId,
                  canAct,
                  busy: busy || !!s.window || !!waiting,
                  log: classicLog,
                  notes,
                  ready:
                    s.stage === "select" && !busy && !s.mercy && !s.window && !waiting
                      ? readyUnits(s, seats?.yours)
                      : [],
                  onBegin: (unitId) => send({ type: "begin", unitId }),
                  loads,
                  ...(s.spoils ? { spoils: s.spoils } : {}),
                  onAction: (action) =>
                    send(
                      action.type === "flee"
                        ? { type: "flee" }
                        : action.type === "control"
                          ? { type: "control", unitId: action.unitId, controller: action.controller }
                          : action.type === "orders"
                            ? { type: "orders", unitId: action.unitId, orders: action.orders }
                            : { type: "tactical", action },
                    ),
                }}
              />
            ) : (
              <GameCombatUI
                {...props}
                environment={props.environmentLike ?? props.environment}
                weather={s.weather}
                party={s.party}
                enemies={s.enemies}
                inventoryItems={s.inventory}
                combatItemEffects={s.itemEffects ?? props.combatItemEffects}
                onCombatEnd={finish}
                directed={{
                  instanceId: s.instanceId ?? s.id,
                  actorId: s.actorId,
                  canAct,
                  round: s.round,
                  paused: !!s.mercy || !!waiting,
                  outcome: s.outcome,
                  notes,
                  weather: s.weather,
                  loads,
                  ...(s.spoils ? { spoils: s.spoils } : {}),
                  onAction: (action) => send(action.type === "flee" ? { type: "flee" } : { type: "classic", action }),
                  onControl: (unitId, controller) => send({ type: "control", unitId, controller }),
                  // A Classic fight's log is its combat log; a ruleset fight keeps its own beside the menu.
                  ...(fight ? {} : { log: classicLog }),
                  onOrders: (unitId, orders) => send({ type: "orders", unitId, orders }),
                  ...(fight && definition
                    ? {
                        ruleset: {
                          definition,
                          end: rulesetEnd,
                          view: fight,
                          // Shown in the player's language, as on a board (the summary sent back stays the ruleset's own).
                          budgetLabel: (id: string) => rulesetText(budgetLabel(id)),
                          defenseLabel: rulesetText(defenseLabel),
                          busy,
                          onChoose: choose,
                          onFlee: () => send({ type: "flee" }),
                          onYield: () => send({ type: "yield" }),
                          onSpends: chooseSpends,
                          onDraw: (unitId, item) => send({ type: "draw", unitId, item }),
                          onAmmo: (unitId, weapon, stack) => send({ type: "ammo", unitId, weapon, stack }),
                          onIdea: (unitId, words) => send({ type: "idea", unitId, words }),
                        },
                      }
                    : {}),
                }}
              />
            )}
            {asks}
            {start}
          </div>
          {/* Nothing to show here (a plain Classic fight): no empty strip, so the battle keeps the room for
              both rows and their HP and MP bars while a target or a skill is picked (game panel 6, M3). */}
          {stripShows && (
            <section
              aria-label={t("game.combat.director.events")}
              data-game-section="combat-director"
              className={cn(
                GAME_SECTION_CLASS,
                "shrink-0 overflow-y-auto border-t border-[var(--border)] bg-[var(--background)] text-sm text-[var(--foreground)]",
                [...s.party, ...s.enemies].some((u) => u.marinara) && !s.mercy && !s.window
                  ? "max-h-[42svh] p-3 sm:max-h-[24svh] sm:py-2"
                  : "max-h-[42svh] p-3",
              )}
            >
              {/* Every style shows its own combat log, so this raw list (with the AI's reasons) is for debugging
                (game panel 6, M2). */}
              {debugMode && s.log.length > 0 && (
                <details className="mt-2">
                  <summary className="cursor-pointer py-1">{t("game.combat.director.events")}</summary>
                  <ol className="mt-1 space-y-1 text-xs text-[var(--muted-foreground)]">
                    {s.log
                      .filter((e) => debugMode || e.kind !== "marinara:reasoning")
                      .slice(debugMode ? -24 : -12)
                      .map((e) => (
                        <li key={e.id}>{logLine(e)}</li>
                      ))}
                  </ol>
                </details>
              )}
            </section>
          )}
        </div>
      </RulesetTextContext.Provider>
    </RulesetFightContexts>
  );
}

/** The contexts a fight's screens read: the kinds a zone strikes, and each blow's prose. */
function RulesetFightContexts({
  kinds,
  narration,
  children,
}: {
  kinds: (optionId: string, kinds: string[]) => void;
  narration: ReadonlyMap<number, string>;
  children: ReactNode;
}) {
  return (
    <RulesetNarrationContext.Provider value={narration}>
      <RulesetKindsContext.Provider value={kinds}>{children}</RulesetKindsContext.Provider>
    </RulesetNarrationContext.Provider>
  );
}

/** Who may begin their turn now. */
function readyUnits(view: DirectedCombatView, yours?: readonly string[]): string[] {
  return view.party
    .filter(
      (u) =>
        (!yours || yours.includes(u.id)) &&
        u.hp > 0 &&
        !view.tactical?.units.find((unit) => unit.id === u.id)?.hasActed &&
        u.speed +
          (u.statusEffects ?? [])
            .filter((e) => e.stat === "speed" && e.turnsLeft > 0)
            .reduce((n, e) => n + e.modifier, 0) >
          0 &&
        !(u.statusEffects ?? []).some(
          (e) =>
            e.turnsLeft > 0 &&
            /^(frozen|stun|stunned|imprisoned|paralyzed|incapacitated|sleep|asleep)$/i.test(e.name.trim()),
        ),
    )
    .map((u) => u.id);
}
