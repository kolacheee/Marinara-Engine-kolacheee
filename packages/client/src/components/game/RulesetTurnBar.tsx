// Whose turn it is in a ruleset fight and what they have left of it, the order everybody acts in, and the question a
// moment puts to the player. Every number is the view's; nothing here is worked out.
import type { Combatant, DirectedRulesetCombatant, DirectedRulesetView } from "@marinara-engine/shared";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { rulesetDistanceText, rulesetHeldCaught } from "../../lib/ruleset-combat-board";
import { cn } from "../../lib/utils";
import { FightPortrait } from "./FightHud";
import { Meter } from "./menu/parts";
import { RulesetBudgetPip, type RulesetBudgetMark } from "./RulesetBudgetPip";
import { rulesetStateWord } from "./RulesetTurnOrder";

/** The picture of somebody in the fight, as the other fights show it. */
function Portrait({
  one,
  rulesetId,
  units,
}: {
  one: DirectedRulesetCombatant;
  rulesetId: string;
  units: readonly Combatant[];
}) {
  const unit = units.find((each) => each.id === one.id);
  if (!unit) return null;
  const seat = units.filter((each) => each.side === "player").indexOf(unit);
  return (
    <FightPortrait
      combatant={unit}
      seat={seat < 0 ? undefined : seat}
      creature={{ creature: one.creature, rulesetId }}
    />
  );
}

/** The budgets a combatant has: one mark per use the turn gives, filled while it is still there. A budget of no count is
 *  shown only while a condition gives some. */
function Budgets({
  combatant,
  marks,
  spentExcept,
}: {
  combatant: DirectedRulesetCombatant;
  marks: RulesetBudgetMark[];
  /** Out of turn only these may be spent, so every other one is drawn spent. */
  spentExcept?: Set<string>;
}) {
  const { t } = useTranslation();
  return (
    <ul className="gm-budgets">
      {marks.flatMap((mark) => {
        const has = combatant.budgets[mark.id] ?? 0;
        const total = Math.max(has, mark.count);
        if (total === 0) return [];
        const left = !spentExcept || spentExcept.has(mark.id) ? has : 0;
        const title = t("game.combat.ruleset.status.budget", { label: mark.label, left });
        return [
          <li key={mark.id} className={cn(left === 0 && "is-spent")} title={title}>
            <RulesetBudgetPip mark={mark} spent={left === 0} title={title} />
            <span aria-hidden="true">{mark.label}</span>
            {total > 1 && <b>{t("game.combat.ruleset.screen.budgetCount", { left, total })}</b>}
          </li>,
        ];
      })}
    </ul>
  );
}

/** Whoever's turn it is, at the head of the bar: their health, their budgets, how far they may still walk, and what
 *  their actions spend. */
export function RulesetWho({
  view,
  units,
  marks,
}: {
  view: DirectedRulesetView;
  units: readonly Combatant[];
  marks: RulesetBudgetMark[];
}) {
  const { t } = useTranslation();
  const actor = view.combatants.find((one) => one.id === view.actorId);
  if (!actor) return null;
  // A fight by ranges has no distance left to walk: a move is bought and goes from one range to the next.
  const moves =
    !view.ranges && typeof actor.movementLeft === "number" && typeof actor.movement === "number" && actor.movement > 0;
  // Where a move is bought with an action, "0 of 25 ft" read as nobody can walk (Sonnet Pathfinder playtest, 2026-12-27).
  const walks = actor.movementLeft === 0 ? marks.find((mark) => mark.walks) : undefined;
  const distance = (view.grid ?? view.ranges)?.distance;
  return (
    <section
      className="gm-rulewho"
      data-game-section="ruleset-turn"
      aria-label={t("game.combat.ruleset.board.turnOf", { name: actor.name })}
    >
      <Portrait one={actor} rulesetId={view.ruleset.id} units={units} />
      <div className="gm-rulewho__name">
        <h3>{actor.name}</h3>
        {view.declaring && !view.window && (
          <p className="gm-muted" data-game-section="ruleset-declaring">
            {t("game.combat.ruleset.screen.declareHint")}
          </p>
        )}
        <Meter
          label={t("game.combat.ruleset.screen.health")}
          value={actor.health.value}
          max={actor.health.max}
          className={actor.side === "party" ? "is-hp" : "is-hp is-foe"}
        />
      </div>
      <Budgets combatant={actor} marks={marks} />
      {(moves || (actor.pools?.length ?? 0) > 0) && (
        <dl className="gm-rulepools">
          {moves && (
            <div>
              <dt>{t("game.combat.ruleset.screen.movement")}</dt>
              <dd>
                {walks
                  ? t("game.combat.ruleset.screen.movePer", {
                      distance: rulesetDistanceText(actor.movement!, distance, t),
                      budget: walks.label,
                    })
                  : t("game.combat.ruleset.screen.ofMax", {
                      value: actor.movementLeft! * (distance?.perCell ?? 1),
                      max: rulesetDistanceText(Math.max(actor.movement!, actor.movementLeft!), distance, t),
                    })}
              </dd>
            </div>
          )}
          {actor.pools?.map((pool) => (
            <div key={pool.id} data-pool={pool.id} className={cn(pool.value === 0 && "is-spent")}>
              <dt>{pool.label}</dt>
              <dd>
                {t("game.combat.ruleset.screen.healthValue", { value: pool.value, max: pool.max })}{" "}
                {pool.limit && (
                  <small>
                    {t(
                      pool.limit.per === "turn"
                        ? "game.combat.ruleset.screen.limitTurn"
                        : "game.combat.ruleset.screen.limitRound",
                      { left: pool.limit.left },
                    )}
                  </small>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

/** The question put to the player out of turn: what is happening, who it catches, and what the answerer has left. */
export function RulesetQuestion({
  view,
  marks,
  prompt,
}: {
  view: DirectedRulesetView;
  marks: RulesetBudgetMark[];
  prompt: string;
}) {
  const { t } = useTranslation();
  const answerer = view.combatants.find((one) => one.id === view.window?.actorId);
  const caught = rulesetHeldCaught(view)
    .map((id) => view.combatants.find((combatant) => combatant.id === id)?.name)
    .filter(Boolean)
    .join(", ");
  // Only what an answer spends may be spent out of turn.
  const spends = new Set((view.options ?? []).flatMap((option) => (option.budget ? [option.budget] : [])));
  return (
    <div className="gm-rulequestion">
      <p>{prompt}</p>
      {caught && (
        <p className="gm-muted">
          {view.window?.spend && !view.window.spend.hit
            ? t("game.combat.ruleset.screen.misses", { names: caught })
            : t("game.combat.ruleset.screen.catches", { names: caught })}
        </p>
      )}
      {answerer && spends.size > 0 && <Budgets combatant={answerer} marks={marks} spentExcept={spends} />}
      {(view.window?.waiting ?? 0) > 0 && (
        <p className="gm-muted">{t("game.combat.ruleset.screen.waiting", { count: view.window!.waiting })}</p>
      )}
    </div>
  );
}

/** Everybody in the order they act, with their health; pressing one opens what is known of them. */
export function RulesetOrder({
  view,
  units,
  markedId,
  onPick,
}: {
  view: DirectedRulesetView;
  units: readonly Combatant[];
  /** Whoever the pointer is on on the board. */
  markedId?: string | null;
  onPick: (id: string) => void;
}) {
  const { t } = useTranslation();
  // One who takes two turns this round (1.238) is listed once; whoever is out of the fight not at all.
  const order = [...new Set(view.order)].flatMap(
    (id) => view.combatants.find((one) => one.id === id && !one.defeated && !one.left) ?? [],
  );
  // A long list scrolls, and whoever acts now is kept in sight in it.
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    list.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" });
  }, [view.actorId, order.length]);
  if (order.length === 0) return null;
  return (
    <section className="gm-window gm-ruleorder" data-game-section="ruleset-order">
      <header>
        <h3>{t("game.combat.ruleset.status.order")}</h3>
        <small>{t("game.fight.round", { round: view.round })}</small>
      </header>
      <ol ref={list} aria-label={t("game.combat.ruleset.status.order")}>
        {order.map((one) => {
          const share = one.health.max > 0 ? Math.max(0, Math.min(100, (one.health.value / one.health.max) * 100)) : 0;
          const state = rulesetStateWord(one, t);
          return (
            <li key={one.id} aria-current={one.id === view.actorId ? "step" : undefined}>
              <button
                type="button"
                onClick={() => onPick(one.id)}
                className={cn(
                  one.id === view.actorId && "is-on",
                  (one.id === markedId || one.id === view.window?.actorId) && "is-marked",
                )}
              >
                <Portrait one={one} rulesetId={view.ruleset.id} units={units} />
                <span>
                  <b>{one.name}</b>
                  {state ? (
                    <small>{state}</small>
                  ) : (
                    <>
                      <i className={one.side === "party" ? "is-ally" : undefined} aria-hidden="true">
                        <i style={{ width: `${share}%` }} />
                      </i>
                      <small>
                        {[
                          t("game.combat.ruleset.status.health", { value: one.health.value, max: one.health.max }),
                          view.ranges?.of[one.id],
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </small>
                    </>
                  )}
                </span>
                <em title={one.actsLast ? t("game.combat.ruleset.status.actsLastHelp") : undefined}>
                  {one.actsLast ? t("game.combat.ruleset.status.actsLast") : one.initiative}
                </em>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** What the party's companions set up that the player can follow through on: a held foe to strike from beside it, an open
 *  one to attack. Nothing when there is none. */
export function RulesetCallouts({ view }: { view: DirectedRulesetView }) {
  const { t } = useTranslation();
  const nameOf = (id: string) => view.combatants.find((one) => one.id === id)?.name;
  const callouts = view.options && !view.window ? (view.callouts ?? []).filter((one) => nameOf(one.targetId)) : [];
  if (callouts.length === 0) return null;
  return (
    <ul
      className="gm-window gm-rulecallouts"
      data-game-section="ruleset-callouts"
      aria-label={t("game.combat.ruleset.screen.callouts")}
    >
      {callouts.map((one) => (
        <li key={`${one.targetId}:${one.way}`}>
          {t(`game.combat.ruleset.screen.callout.${one.way}`, {
            by: nameOf(one.by) ?? "",
            target: nameOf(one.targetId),
          })}
        </li>
      ))}
    </ul>
  );
}
