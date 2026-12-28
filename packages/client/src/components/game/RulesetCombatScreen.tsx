// The screen a fight on a board is fought on: the board fills it, with the order everybody acts in on the left, whoever's
// turn it is and what they may do along the bottom, and everything else in windows over it.
//
// Presentational, as the board and the menu are. The half-made choice lives here only because both
// the board and the menu draw it; every number is the view's.
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Flag, Info, Menu, ScrollText, Users, Wind } from "lucide-react";
import type {
  CombatController,
  CombatWeather,
  Combatant,
  DirectedRulesetView,
  RulesetDefinition,
} from "@marinara-engine/shared";
import { useTranslation } from "react-i18next";
import { CombatWeatherSummary } from "./CombatWeatherSummary";
import { FightEnd, FightMenu, FightWindow, fightTakesKey } from "./FightHud";
import { Key } from "./menu/parts";
import { rulesetBudgetMarks } from "./RulesetBudgetPip";
import { RulesetBoardLegend, RulesetCombatBoard, type RulesetCombatBoardProps } from "./RulesetCombatBoard";
import { RulesetCombatLog } from "./RulesetCombatLog";
import { RulesetCombatMenu } from "./RulesetCombatMenu";
import { RulesetCallouts, RulesetOrder } from "./RulesetTurnBar";
import { RulesetTurnOrder, rulesetStateWord, rulesetZoneLine } from "./RulesetTurnOrder";
import type { RulesetMenuStep } from "../../lib/ruleset-combat-menu";
import { rulesetFoeFates } from "../../lib/ruleset-combat-log";
import { rulesetRichLogLines } from "../../lib/ruleset-combat-log-rich";
import { useRulesetText } from "../../lib/ruleset-text";
import { useCombatScreenStore } from "../../stores/combat-screen.store";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { cn } from "../../lib/utils";

export interface RulesetCombatScreenProps {
  definition: RulesetDefinition;
  /** A view that carries a grid. */
  view: DirectedRulesetView;
  units: Combatant[];
  weather?: CombatWeather;
  environment?: string;
  busy: boolean;
  budgetLabel: (id: string) => string;
  defenseLabel?: string;
  onChoose: RulesetCombatBoardProps["onChoose"];
  onFlee: () => void;
  /** Giving the party up, offered while every foe standing would take it. */
  onYield?: () => void;
  onControl: (id: string, controller: CombatController) => void;
  /** Every companion at once, all but the player's own character. */
  onControlCompanions?: (controller: CombatController) => void;
  /** The companions' standing orders. */
  controls?: ReactNode;
  /** Whether the player picks their own symbol spends (1.382). */
  onSpends?: (choose: boolean) => void;
  /** An error, over the fight. */
  notice?: ReactNode;
  /** How it ended, over the board, once it has. */
  end?: ReactNode;
  /** Before the first turn: one of the party set down on a square, and the fight begun. */
  onDeploy?: (unitId: string, to: { x: number; y: number }) => void;
  onDeployed?: () => void;
  /** A carried item taken in hand, and the stack a weapon shoots first. */
  onDraw?: (unitId: string, item: number) => void;
  onAmmo?: (unitId: string, weapon: number, stack: number) => void;
  onIdea?: (unitId: string, words: string) => void;
}

export function RulesetCombatScreen({
  definition,
  view,
  units,
  weather,
  environment,
  busy,
  budgetLabel,
  defenseLabel,
  onChoose,
  onFlee,
  onYield,
  onControl,
  onControlCompanions,
  controls,
  onSpends,
  notice,
  end,
  onDeploy,
  onDeployed,
  onDraw,
  onAmmo,
  onIdea,
}: RulesetCombatScreenProps) {
  const { t } = useTranslation();
  const [step, setStep] = useState<RulesetMenuStep | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuRoot = useRef<HTMLDivElement>(null);
  const setShowing = useCombatScreenStore((state) => state.setShowing);
  useEffect(() => {
    setShowing("ruleset");
    return () => setShowing(null);
  }, [setShowing]);

  // The budgets' names in the player's language (1.806), as the rest of the fight's words are.
  const text = useRulesetText();
  const marks = useMemo(() => rulesetBudgetMarks(definition, text), [definition, text]);
  // Before the first turn the player sets their own down, and nobody acts until they begin.
  const deploy = !end && onDeploy ? view.deploy : undefined;
  const [deployPick, setDeployPick] = useState<string | null>(null);
  // A tap that sets nobody down says why (a bad tap did nothing at all).
  const [deployNote, setDeployNote] = useState(false);
  const placingId = deploy ? (deploy.ids.find((id) => id === deployPick) ?? deploy.ids[0]) : undefined;
  const placing = useMemo(
    () => (deploy ? new Set(deploy.cells.map((cell) => `${cell.x},${cell.y}`)) : undefined),
    [deploy],
  );
  const place = (cell: { x: number; y: number }) => {
    if (!deploy || !onDeploy) return;
    const there = view.combatants.find((one) => one.x === cell.x && one.y === cell.y);
    if (there && deploy.ids.includes(there.id)) {
      setDeployPick(there.id);
      setDeployNote(false);
      return;
    }
    const lit = placing?.has(`${cell.x},${cell.y}`) && !there;
    setDeployNote(!lit);
    if (placingId && lit) onDeploy(placingId, cell);
  };

  return (
    <div
      role="region"
      aria-label={t("game.combat.director.title")}
      data-game-section="combat-director"
      className={cn("gm-fight gm-skin is-board is-rules", end && "is-over")}
    >
      <RulesetCombatBoard
        className="gm-fightstage"
        view={view}
        units={units}
        environment={environment}
        weather={weather}
        busy={busy}
        onChoose={onChoose}
        step={step}
        onStepChange={setStep}
        menuRef={menuRoot}
        onHover={setHovered}
        placing={placing}
        onPlace={deploy ? place : undefined}
      />
      {!end && (
        <>
          <RulesetFightWindows
            definition={definition}
            view={view}
            units={units}
            markedId={hovered}
            weather={weather}
            busy={busy}
            onControl={onControl}
            onControlCompanions={onControlCompanions}
            onSpends={onSpends}
            controls={controls}
            onFlee={onFlee}
            onYield={onYield}
          />
          <div className="gm-ruledock">
            {notice}
            <RulesetCallouts view={view} />
            {deploy ? (
              <FightMenu
                title={t("game.combat.ruleset.deploy.title")}
                skip={/^(Arrow.*|[wasdqe])$/}
                at={placingId}
                commands={[
                  ...deploy.ids.map((id) => ({
                    id,
                    label: view.combatants.find((one) => one.id === id)?.name ?? id,
                    onPick: () => setDeployPick(id),
                  })),
                  {
                    id: "begin",
                    label: t("game.combat.ruleset.deploy.begin"),
                    main: true,
                    disabled: busy,
                    onPick: () => onDeployed?.(),
                  },
                ]}
              >
                <p role="status" className={deployNote ? undefined : "gm-muted"}>
                  {t(deployNote ? "game.combat.ruleset.deploy.notHere" : "game.combat.ruleset.deploy.hint")}
                </p>
              </FightMenu>
            ) : (
              <RulesetCombatMenu
                view={view}
                units={units}
                marks={marks}
                budgetLabel={budgetLabel}
                defenseLabel={defenseLabel}
                busy={busy}
                onChoose={onChoose}
                step={step}
                onStepChange={setStep}
                menuRef={menuRoot}
                onDraw={onDraw}
                onAmmo={onAmmo}
                onIdea={onIdea}
              />
            )}
          </div>
        </>
      )}
      {end}
    </div>
  );
}

type Over = "tools" | "log" | "fighters" | "orders" | "flee" | "yield" | "legend";

/** What lies over a ruleset fight besides the turn itself: the order on the left, and the log, the fighters, the orders
 *  and the ways out behind their keys. */
export function RulesetFightWindows({
  definition,
  view,
  units,
  markedId,
  weather,
  busy,
  onControl,
  onControlCompanions,
  onSpends,
  controls,
  onFlee,
  onYield,
}: Pick<
  RulesetCombatScreenProps,
  | "definition"
  | "view"
  | "units"
  | "weather"
  | "busy"
  | "onControl"
  | "onControlCompanions"
  | "onSpends"
  | "controls"
  | "onFlee"
  | "onYield"
> & { markedId?: string | null }) {
  const { t } = useTranslation();
  const [over, setOver] = useState<Over | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const tools = [
    { id: "log" as const, key: "L", label: t("game.fight.log"), icon: ScrollText },
    { id: "fighters" as const, key: "I", label: t("game.fight.fighters"), icon: Users },
    { id: "orders" as const, key: "O", label: t("game.fight.orders"), icon: Flag },
  ];
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || !fightTakesKey(event)) return;
      const window = { l: "log" as const, i: "fighters" as const, o: "orders" as const }[event.key.toLowerCase()];
      if (!window) return;
      event.preventDefault();
      setOver(window);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  // The newest thing somebody did, as the log puts it.
  const text = useRulesetText();
  const said = useMemo(() => {
    const quiet = new Set(
      view.events.filter((one) => /^(round|turn|initiative|move)/.test(one.event.type)).map((one) => one.seq),
    );
    return rulesetRichLogLines(definition, view, t, false, text).findLast((line) => !quiet.has(line.seq))?.text;
  }, [definition, view, t, text]);
  const close = () => setOver(null);
  const refused = !view.canYield && view.yieldRefusedBy?.length ? view.yieldRefusedBy.join(", ") : "";
  const leaving = {
    flee: { ask: t("game.fight.fleeAsk"), go: t("game.fight.command.flee"), run: onFlee },
    yield: {
      ask: t("game.fight.surrenderAsk"),
      go: t("game.combat.ruleset.menu.yield"),
      run: () => onYield?.(),
    },
  }[over as "flee" | "yield"];
  return (
    <>
      <div className="gm-ruletop">
        <RulesetOrder
          view={view}
          units={units}
          markedId={markedId}
          onPick={(id) => {
            setSelected(id);
            setOver("fighters");
          }}
        />
        <div className="gm-fighttools">
          {tools.map((tool) => (
            <button key={tool.id} type="button" className="gm-hint" onClick={() => setOver(tool.id)}>
              <Key name={tool.key} />
              {tool.label}
            </button>
          ))}
          <button type="button" className="gm-round" onClick={() => setOver("tools")} aria-label={t("game.fight.more")}>
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
        {said && (
          <p className="gm-fightsay" role="status">
            <span>{said}</span>
          </p>
        )}
      </div>
      {over === "tools" && (
        <FightWindow title={t("game.fight.more")} onClose={close}>
          <CombatWeatherSummary weather={weather} tactical={false} />
          <ul>
            {[
              ...tools,
              ...(view.grid
                ? [{ id: "legend" as const, label: t("game.combat.ruleset.legend.title"), icon: Info }]
                : []),
              { id: "flee" as const, label: t("game.fight.command.flee"), icon: Wind },
              ...(view.canYield && onYield && !view.window
                ? [{ id: "yield" as const, label: t("game.combat.ruleset.menu.yield"), icon: Flag }]
                : []),
            ].map((one) => (
              <li key={one.id}>
                <button
                  type="button"
                  disabled={busy && (one.id === "flee" || one.id === "yield")}
                  onClick={() => setOver(one.id)}
                >
                  <span>{one.label}</span>
                  <one.icon size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  close();
                  useGameMenuStore.getState().open("main");
                }}
              >
                <span>{t("game.fight.mainMenu")}</span>
                <Menu size={20} aria-hidden="true" />
              </button>
            </li>
          </ul>
          {refused && (
            <p data-yield-refused="" className="gm-muted">
              {t("game.combat.ruleset.menu.yieldRefused", { names: refused })}
            </p>
          )}
        </FightWindow>
      )}
      {over === "log" && (
        <FightWindow title={t("game.fight.log")} hotkey="l" onClose={close}>
          <RulesetCombatLog definition={definition} view={view} />
        </FightWindow>
      )}
      {over === "fighters" && (
        <FightWindow title={t("game.fight.fighters")} hotkey="i" onClose={close}>
          <RulesetTurnOrder
            definition={definition}
            view={view}
            units={units}
            selectedId={selected}
            onSelect={setSelected}
            onControl={onControl}
            onControlCompanions={onControlCompanions}
            onSpends={onSpends}
            locked={busy}
          />
          {(view.zones?.length ?? 0) > 0 && (
            <ul aria-label={t("game.combat.ruleset.status.zones")} className="gm-muted">
              {view.zones!.map((zone) => (
                <li key={`${zone.casterId}:${zone.label}`}>{rulesetZoneLine(zone, view, t)}</li>
              ))}
            </ul>
          )}
        </FightWindow>
      )}
      {over === "orders" && (
        <FightWindow title={t("game.fight.orders")} hotkey="o" onClose={close}>
          {controls}
        </FightWindow>
      )}
      {over === "legend" && (
        <FightWindow title={t("game.combat.ruleset.legend.title")} onClose={close}>
          <RulesetBoardLegend />
        </FightWindow>
      )}
      {leaving && (
        <FightWindow title={leaving.go} onClose={close}>
          <p>{leaving.ask}</p>
          <div className="gm-actions">
            <button
              type="button"
              className="gm-button is-primary"
              data-autofocus
              disabled={busy}
              onClick={() => {
                close();
                leaving.run();
              }}
            >
              {leaving.go}
            </button>
            <button type="button" className="gm-button" onClick={close}>
              {t("game.fight.cancel")}
            </button>
          </div>
        </FightWindow>
      )}
    </>
  );
}

const OUTCOME_LINE = {
  victory: "game.combat.ruleset.event.outcomeVictory",
  defeat: "game.combat.ruleset.event.outcomeDefeat",
  flee: "game.combat.ruleset.event.outcomeFled",
} as const;
const OUTCOME_TITLE = {
  victory: "game.fight.victory",
  defeat: "game.fight.defeat",
  flee: "ui.game.tacticalcombatui.retreated",
} as const;

/** The end of a ruleset fight: how it went, how the party stands, what it found, and the way back to the story. */
export function RulesetFightEnd({
  definition,
  view,
  outcome,
  ended,
  loot,
  onFinish,
}: {
  definition: RulesetDefinition;
  view: DirectedRulesetView;
  outcome: keyof typeof OUTCOME_LINE;
  /** How a defeat came: given up alive to honourable foes, or broken off with both sides standing. */
  ended?: { yielded?: true; stalled?: true };
  loot?: Array<{ name: string; quantity?: number }>;
  onFinish: () => void;
}) {
  const { t } = useTranslation();
  const [log, setLog] = useState(false);
  const party = view.combatants.filter((combatant) => combatant.side === "party" && !combatant.left);
  const { fates, beaten, total } = rulesetFoeFates(view);
  return (
    <>
      <FightEnd
        title={t(OUTCOME_TITLE[outcome])}
        lost={outcome === "defeat"}
        note={t(
          ended?.yielded
            ? "game.combat.ruleset.event.outcomeYielded"
            : ended?.stalled
              ? "game.combat.ruleset.event.outcomeStalled"
              : OUTCOME_LINE[outcome],
        )}
        onContinue={onFinish}
      >
        <div className="gm-spoils">
          <section className="gm-window" aria-label={t("game.combat.ruleset.screen.endTitle")}>
            <p className="gm-muted">
              {t("game.combat.ruleset.screen.endRounds", { count: view.round })}
              {total > 0 && <> · {t("game.combat.ruleset.screen.endFoes", { beaten, total })}</>}
            </p>
            {fates.map(([key, list]) => (
              <p key={key} className="gm-muted">
                {t(`game.combat.ruleset.screen.${key}`, { names: list.map((one) => one.name).join(", ") })}
              </p>
            ))}
            <ul className="gm-rulestand">
              {party.map((combatant) => {
                // What the fight cost them, pool by pool: only what was spent.
                const spent = (combatant.pools ?? []).filter((pool) => pool.value < pool.max);
                return (
                  <li key={combatant.id}>
                    <b>{combatant.name}</b>
                    <span>
                      {rulesetStateWord(combatant, t) ||
                        t("game.combat.ruleset.status.health", {
                          value: combatant.health.value,
                          max: combatant.health.max,
                        })}
                    </span>
                    {spent.length > 0 && (
                      <small>
                        {spent
                          .map((pool) =>
                            t("game.combat.ruleset.screen.endPool", {
                              label: pool.label,
                              value: pool.value,
                              max: pool.max,
                            }),
                          )
                          .join(" · ")}
                      </small>
                    )}
                  </li>
                );
              })}
            </ul>
            {loot && loot.length > 0 && (
              <p>
                {t("game.combat.ruleset.screen.endLoot", {
                  items: loot
                    .map((item) => ((item.quantity ?? 1) > 1 ? `${item.name} ×${item.quantity}` : item.name))
                    .join(", "),
                })}
              </p>
            )}
          </section>
        </div>
        <button type="button" className="gm-button" onClick={() => setLog(true)}>
          {t("game.fight.log")}
        </button>
      </FightEnd>
      {log && (
        <FightWindow title={t("game.fight.log")} onClose={() => setLog(false)}>
          <RulesetCombatLog definition={definition} view={view} />
        </FightWindow>
      )}
    </>
  );
}
