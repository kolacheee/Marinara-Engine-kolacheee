import { X } from "lucide-react";
import type { CSSProperties } from "react";
import {
  rulesetWoundOut,
  skillCheckLightKeptIndices,
  skillCheckSymbolText,
  type SkillCheckResult,
} from "@marinara-engine/shared";
import { cn } from "../../lib/utils";
import { AnimatedDiceRoll } from "./AnimatedDiceRoll";
import { skillCheckTone, TONE_ACCENT } from "./dice-tone";
import { useTranslation as useUiTranslation } from "react-i18next";

interface AnimatedSkillCheckResultProps {
  result: SkillCheckResult;
  accentColor?: string;
  animate?: boolean;
  onDismiss?: () => void;
  className?: string;
}

/** "Perception check" and "Dexterity save" say themselves what they are. */
const SAYS_CHECK = /\b(?:roll|check|save|throw|test|attack)$/iu;

function resultLabel(result: SkillCheckResult, localizeUi: (key: string) => string): string {
  // The ruleset's own band, in its own words (1.135); the tone below still says success or failure.
  if (result.outcome) return result.outcome.toUpperCase();
  if (result.symbols) {
    return localizeUi(
      result.success
        ? "ui.dice.animatedskillcheckresult.symbolSuccess"
        : "ui.dice.animatedskillcheckresult.symbolFailure",
    );
  }
  if (result.criticalSuccess) return localizeUi("ui.dice.animatedskillcheckresult.criticalSuccess");
  if (result.criticalFailure) return localizeUi("ui.dice.animatedskillcheckresult.criticalFailure");
  return result.success
    ? localizeUi("ui.dice.animatedskillcheckresult.symbolSuccess")
    : localizeUi("ui.dice.animatedskillcheckresult.symbolFailure");
}

export function AnimatedSkillCheckResult({
  result,
  accentColor,
  animate = false,
  onDismiss,
  className,
}: AnimatedSkillCheckResultProps) {
  const { t: localizeUi } = useUiTranslation();
  const label = resultLabel(result, localizeUi);
  const tone = skillCheckTone(result);
  const rollMode = result.rollMode !== "normal" ? ` · ${result.rollMode}` : "";
  // Where the highest die decides, the number is one a die has to show, not a difficulty class.
  const atLeast = !!result.highest && !result.symbols && result.resolution !== "successes";
  const eachDie =
    result.resolution === "successes" && !result.symbols && result.threshold !== undefined
      ? ` · ${localizeUi("ui.dice.animatedskillcheckresult.eachDie", { face: result.threshold })}`
      : "";
  const resolvedAccent = accentColor ?? TONE_ACCENT[tone];
  const made = result.against === "at-most" ? result.total <= result.dc : result.total >= result.dc;
  const style = resolvedAccent ? ({ "--dice-accent": resolvedAccent } as CSSProperties) : undefined;

  return (
    <div
      className={cn("skill-check-roll", `skill-check-roll--${tone}`, animate && "is-animating", className)}
      style={style}
    >
      <div className="skill-check-roll-meta">
        <span>
          {/* Who rolled, when the check names a party member: a party of four cannot tell otherwise. */}
          {result.who ? localizeUi("ui.dice.rolledBy", { name: result.who }) : ""}
          {result.skill}
          {/* "Risk roll" and "Perception check" say it themselves. */}
          {SAYS_CHECK.test(result.skill) ? null : (
            <>
              {" "}
              {localizeUi(
                result.dcLabel
                  ? "ui.dice.animatedskillcheckresult.attack"
                  : "ui.agents.customagentrepositoriesmodal.check",
              )}
            </>
          )}
        </span>
        <span>
          {atLeast
            ? localizeUi("ui.dice.animatedskillcheckresult.againstAtLeast", { target: result.dc })
            : result.against
              ? localizeUi(
                  result.against === "at-most"
                    ? "ui.dice.animatedskillcheckresult.againstAtMost"
                    : "ui.dice.animatedskillcheckresult.againstAtLeast",
                  { target: result.dc },
                )
              : (result.dcLabel ??
                localizeUi(
                  result.symbols
                    ? "ui.dice.animatedskillcheckresult.difficultyDice"
                    : result.resolution === "successes"
                      ? "ui.dice.animatedskillcheckresult.successesLabel"
                      : result.faces
                        ? "ui.dice.animatedskillcheckresult.against"
                        : "ui.dice.animatedskillcheckresult.dc",
                ))}{" "}
          {atLeast || result.against ? "" : result.dc}
          {eachDie}
          {rollMode}
        </span>
      </div>
      {/* Why the pool was smaller, or the sum lower, than the sheet says. A wounded character can
          otherwise only guess at where the missing dice went. */}
      {result.penalty !== undefined && result.penalty !== 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {rulesetWoundOut(result.penalty)
              ? localizeUi("ui.dice.animatedskillcheckresult.woundOut")
              : result.resolution === "successes"
                ? localizeUi("ui.dice.animatedskillcheckresult.woundPenaltyDice", { count: -result.penalty })
                : localizeUi("ui.dice.animatedskillcheckresult.woundPenalty", { penalty: result.penalty })}
          </span>
        </div>
      )}
      {/* What the sheet itself added or took, beside any wound: a player cannot tell the two apart
          from the dice alone. */}
      {result.adjust !== undefined && result.adjust !== 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi(
              result.resolution === "successes"
                ? "ui.dice.animatedskillcheckresult.adjustDice"
                : "ui.dice.animatedskillcheckresult.adjust",
              { count: Math.abs(result.adjust), value: result.adjust > 0 ? `+${result.adjust}` : `${result.adjust}` },
            )}
          </span>
        </div>
      )}
      {/* What the character's conditions and worn or carried items did, and which ones: a player
          cannot tell a creaking coat from a bad roll otherwise. */}
      {result.effects !== undefined && result.effects !== 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi(
              result.resolution === "successes"
                ? "ui.dice.animatedskillcheckresult.effectsDice"
                : "ui.dice.animatedskillcheckresult.effects",
              {
                count: Math.abs(result.effects),
                value: result.effects > 0 ? `+${result.effects}` : `${result.effects}`,
              },
            )}
          </span>
        </div>
      )}
      {result.from !== undefined && result.from.length > 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi(
              result.automatic
                ? "ui.dice.animatedskillcheckresult.automatic"
                : "ui.dice.animatedskillcheckresult.changedBy",
              { names: result.from.join(", ") },
            )}
          </span>
        </div>
      )}
      {/* What the ruleset sold on this roll, and what the roll wrote on the sheet by itself (1.881). */}
      {(["bought", "marked"] as const).map(
        (key) =>
          result[key] && (
            <div key={key} className="skill-check-roll-meta">
              <span>{localizeUi(`ui.dice.animatedskillcheckresult.${key}`, { what: result[key] })}</span>
            </div>
          ),
      )}
      {/* A face the check moved off the ruleset's own, so extra dice or doubled faces are explained. */}
      {result.explodeFrom !== undefined && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.explodeFrom", { face: result.explodeFrom })}</span>
        </div>
      )}
      {result.doubleFrom !== undefined && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.doubleFrom", { face: result.doubleFrom })}</span>
        </div>
      )}
      {result.symbols ? (
        <div className="relative flex flex-wrap gap-2 py-2 pr-6">
          {(result.symbolFaces ?? []).map((face, index) => (
            <span
              key={index}
              className="max-w-full break-words rounded border border-[var(--border)] px-2 py-1 text-sm"
            >
              {result.thrown?.[index]} ({result.rolls[index]}):{" "}
              {face.map((id) => result.symbolLabels?.[id] ?? id).join(", ") ||
                localizeUi("ui.dice.animatedskillcheckresult.blankFace")}
            </span>
          ))}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="dice-roll-dismiss"
              aria-label={localizeUi("ui.dice.animateddiceroll.dismissDiceRollResult")}
            >
              <X size={14} />
            </button>
          )}
        </div>
      ) : result.resolution === "sum" && result.rolls.length === 0 ? (
        // A check with no dice (1.825) compares the sheet's own number: there is no die to show.
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi("ui.dice.animatedskillcheckresult.noDice", {
              value: result.total,
              dc: result.dc,
            })}
          </span>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="dice-roll-dismiss"
              aria-label={localizeUi("ui.dice.animateddiceroll.dismissDiceRollResult")}
            >
              <X size={14} />
            </button>
          )}
        </div>
      ) : (
        <AnimatedDiceRoll
          notation={result.dice ?? `${result.rolls.length}d20`}
          // Dice of minus, blank and plus are Fate's, and are called that.
          darkFrom={result.dark ? result.rolls.length - result.dark : undefined}
          called={result.faces?.join() === "-1,0,1" ? `${result.rolls.length}dF` : undefined}
          rolls={result.rolls}
          modifier={result.modifier}
          total={result.total}
          accentColor={resolvedAccent}
          mode="game"
          animate={animate}
          onDismiss={onDismiss}
          hero
          highlightIndices={skillCheckLightKeptIndices(result)}
          highlightValue={
            result.rollMode !== "normal" || result.highest === 1 || result.zeroDice ? result.usedRoll : undefined
          }
          resolution={result.resolution}
          threshold={result.threshold}
          compare={result.compare}
          faceValues={result.faces}
        />
      )}
      <div className="skill-check-roll-result">
        <span>
          {/* A pool counts successes, so it says how many it got and how many it owed. Nothing is
              added up and no single die was kept, which is why neither wording below fits it. */}
          {result.symbols
            ? skillCheckSymbolText(result) || localizeUi("ui.dice.animatedskillcheckresult.noSymbols")
            : result.resolution === "successes"
              ? localizeUi("ui.dice.animatedskillcheckresult.successesNeeded", {
                  count: result.total,
                  needed: result.dc,
                })
              : result.rollMode !== "normal"
                ? localizeUi("ui.dice.animatedskillcheckresult.usingValue1", { value1: result.usedRoll })
                : result.resolution === "sum" &&
                    result.rolls.length === 1 &&
                    result.usedRoll === result.rolls[0] &&
                    result.total === result.usedRoll + result.modifier
                  ? localizeUi("ui.dice.animatedskillcheckresult.rolledValue1", { value1: result.usedRoll })
                  : result.faces && result.total > result.dc
                    ? localizeUi("ui.dice.animatedskillcheckresult.wonBy", {
                        total: result.total,
                        by: result.total - result.dc,
                      })
                    : localizeUi("ui.dice.animatedskillcheckresult.resultValue1", { value1: result.total })}
        </span>
        <strong>{label}</strong>
      </div>
      {/* A face the ruleset marks as rolled unmodified, which its tables read apart from the total. */}
      {result.unmodified !== undefined && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.unmodified", { face: result.unmodified })}</span>
        </div>
      )}
      {/* Two named dice (1.821): which one showed more, or that they tied. */}
      {result.duality && (
        <div className="skill-check-roll-meta">
          <span>
            {result.duality === "tie"
              ? localizeUi("ui.dice.animatedskillcheckresult.dualityTie")
              : localizeUi("ui.dice.animatedskillcheckresult.duality", { label: result.duality })}
          </span>
        </div>
      )}
      {/* The plot die (1.822): its face and what the face carried. It is not one of the dice above. */}
      {result.plotFace !== undefined && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi(
              result.plotSymbol === "complication"
                ? result.plotBonus
                  ? "ui.dice.animatedskillcheckresult.plotComplicationBonus"
                  : "ui.dice.animatedskillcheckresult.plotComplication"
                : result.plotSymbol === "opportunity"
                  ? result.plotBonus
                    ? "ui.dice.animatedskillcheckresult.plotOpportunityBonus"
                    : "ui.dice.animatedskillcheckresult.plotOpportunity"
                  : result.plotBonus
                    ? "ui.dice.animatedskillcheckresult.plotBlankBonus"
                    : "ui.dice.animatedskillcheckresult.plotBlank",
              {
                label: result.plotLabel ?? localizeUi("ui.dice.animatedskillcheckresult.plotDefault"),
                face: result.plotFace,
                bonus: result.plotBonus ? (result.plotBonus > 0 ? `+${result.plotBonus}` : `${result.plotBonus}`) : "",
              },
            )}
          </span>
        </div>
      )}
      {/* A band the Game Master moved (1.823). */}
      {result.shift !== undefined && result.shift !== 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi(
              result.shift > 0
                ? "ui.dice.animatedskillcheckresult.shiftBetter"
                : "ui.dice.animatedskillcheckresult.shiftWorse",
              { count: Math.abs(result.shift) },
            )}
          </span>
        </div>
      )}
      {/* Special dice (1.824): how many of the pool they were, and what they made of the result. */}
      {result.hunger !== undefined && result.hunger > 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi("ui.dice.animatedskillcheckresult.specialDice", {
              count: result.hunger,
              label: result.hungerLabel ?? localizeUi("ui.dice.animatedskillcheckresult.specialLabel"),
            })}
          </span>
        </div>
      )}
      {(result.messy || result.bestial) && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi(
              result.messy ? "ui.dice.animatedskillcheckresult.messy" : "ui.dice.animatedskillcheckresult.bestial",
            )}
          </span>
        </div>
      )}
      {/* Dice groups and a push (1.826): each group's dice and counted 1s, and what the push threw again. */}
      {result.groups?.map((group, index) => (
        <div className="skill-check-roll-meta" key={`${index}-${group.label}`}>
          <span>
            {group.banes !== undefined
              ? localizeUi("ui.dice.animatedskillcheckresult.groupDiceOnes", {
                  count: group.dice,
                  label: group.label,
                  ones: group.banes,
                })
              : localizeUi("ui.dice.animatedskillcheckresult.groupDice", { count: group.dice, label: group.label })}
          </span>
        </div>
      ))}
      {result.pushed !== undefined && (
        <div className="skill-check-roll-meta">
          <span>
            {result.against
              ? localizeUi("ui.dice.animatedskillcheckresult.pushedRoll")
              : localizeUi("ui.dice.animatedskillcheckresult.pushed", { count: result.pushed })}
          </span>
        </div>
      )}
      {result.damage && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.damage", { damage: result.damage })}</span>
        </div>
      )}
      {result.opposed && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi("ui.dice.animatedskillcheckresult.opposed", {
              who: result.opposed.said,
              rolled: result.opposed.got,
            })}
          </span>
        </div>
      )}
      {/* A roll read against the sheet's number (1.139): how far it stayed under it, or went over. */}
      {result.against && (
        <div className="skill-check-roll-meta">
          {/* (a lowest roll always succeeds, whatever the number: "Critical success" and "Missed by 2" stood together) */}
          {!(made ? result.criticalFailure : result.criticalSuccess) && (
            <span>
              {localizeUi(
                made ? "ui.dice.animatedskillcheckresult.madeBy" : "ui.dice.animatedskillcheckresult.missedBy",
                { by: Math.abs(result.dc - result.total) },
              )}
            </span>
          )}
          {result.better && <span>{result.better}</span>}
        </div>
      )}
      {/* A keep-the-highest check (1.138) with no dice, and dark dice that beat every other one. */}
      {result.zeroDice && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.zeroDice")}</span>
        </div>
      )}
      {/* The dark dice are thrown with the others and stand last. */}
      {!!result.dark && result.rolls.length > 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi("ui.dice.animatedskillcheckresult.darkDice", {
              count: result.dark,
              label: result.darkLabel ?? localizeUi("ui.dice.animatedskillcheckresult.specialLabel"),
            })}
          </span>
        </div>
      )}
      {result.darkHighest && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.darkHighest", { label: result.darkLabel ?? "" })}</span>
        </div>
      )}
      {/* Dice that landed exactly on the target, which the ruleset names (Lasers & Feelings' insight). */}
      {result.exact !== undefined && result.exact > 0 && (
        <div className="skill-check-roll-meta">
          <span>
            {localizeUi("ui.dice.animatedskillcheckresult.exact", {
              count: result.exact,
              label: result.exactLabel ?? "",
            })}
          </span>
        </div>
      )}
      {/* Beside the outcome, never in place of it: the check still succeeded or failed as it says. */}
      {result.complication && (
        <div className="skill-check-roll-meta">
          <span>{localizeUi("ui.dice.animatedskillcheckresult.complication")}</span>
        </div>
      )}
    </div>
  );
}
