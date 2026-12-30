// What one starting gear gives, with its choices to make: an option for each, an item from each list. Shared by the
// inventory's Starting gear and the guided builder's equipment step.
import { useId } from "react";
import { useTranslation as useUiTranslation } from "react-i18next";
import {
  gameInventoryWeightText,
  rulesetStartingGearCoinCount,
  rulesetStartingGearCoins,
  rulesetStartingGearOptionOffered,
  type RulesetDefinition,
  type RulesetItemBook,
  type RulesetLayerOptions,
  type RulesetSheetBuild,
  type RulesetStartingGear,
  type RulesetStartingGearLine,
  type RulesetStartingGearSelection,
} from "@marinara-engine/shared";
import { rulesetItemStatsLine } from "../game/RulesetItemPicker";
import { Select } from "../ui/Select";

const inputClass =
  "w-full min-w-0 rounded-lg border border-[var(--border)] bg-[var(--input)] px-2 py-1 text-xs text-[var(--foreground)]";
const labelClass = "text-[0.6875rem] font-medium text-[var(--muted-foreground)]";

export function StartingGearChoices({
  definition,
  layerOptions,
  book,
  gear,
  build,
  choices,
  picks,
  onChange,
}: {
  definition: RulesetDefinition;
  layerOptions?: RulesetLayerOptions | null;
  book: RulesetItemBook;
  gear: RulesetStartingGear;
  build: RulesetSheetBuild | undefined;
  choices: readonly number[];
  picks: Readonly<Record<string, string>>;
  onChange: (next: Pick<RulesetStartingGearSelection, "choices" | "picks">) => void;
}) {
  const { t } = useUiTranslation();
  const radioName = useId();
  const weightText = (value: number) => gameInventoryWeightText(value, book.weightUnit);
  // What the items of some lines weigh, a choice's option or a kit's own: nothing where weight means
  // nothing here or none of them weighs anything.
  const linesWeight = (lines: readonly RulesetStartingGearLine[]) =>
    book.bearer
      ? lines.reduce((total, line) => total + (line.item ? (book.itemOf(line.item)?.weight ?? 0) * line.count : 0), 0)
      : 0;
  // Written as the bag writes a stack: "Handaxe x2".
  const counted = (name: string, count: number) =>
    count > 1 ? t("ui.game.inventoryslot.value1XValue2", { value1: name, value2: count }) : name;
  const lineText = (line: RulesetStartingGearLine): string => {
    if (line.item) return counted(book.itemOf(line.item)?.name ?? line.item, line.count);
    if (line.coins || line.worth !== undefined) {
      // In the coin the game pays it in; coins a layer takes out are named as left out instead.
      // Coins rolled or read off the sheet (1.157) are said as such: the amount comes when taken.
      const amount = rulesetStartingGearCoinCount(definition, line, { build });
      const paid = rulesetStartingGearCoins(
        definition,
        { coins: line.coins, worth: line.worth, count: Math.max(1, amount?.count ?? line.count) },
        layerOptions,
      );
      // Before the game has a setting, and with it money.
      if (!paid) return line.worth === undefined ? "" : t("game.ruleset.startingGear.money");
      if (line.roll)
        return t("game.ruleset.startingGear.rolledCoins", { dice: amount?.rolled ?? line.roll, coin: paid.label });
      // In the coin it is paid in, and nothing when the sheet's number is 0 (nothing is added then).
      if (line.countFrom) {
        if (!amount) return t("game.ruleset.startingGear.sheetCoins", { coin: paid.label });
        return amount.count > 0 ? `${paid.count} ${paid.label}` : "";
      }
      return `${paid.count} ${paid.label}`;
    }
    if (line.name) return counted(line.name, line.count);
    return "";
  };
  const renderLine = (line: RulesetStartingGearLine, key: string) => {
    if (!line.oneOf) {
      const text = lineText(line);
      if (!text) return null;
      return (
        <li key={key} className="text-[0.6875rem] text-[var(--foreground)]">
          {text}
        </li>
      );
    }
    const options = line.oneOf.flatMap((ref) => {
      const entry = book.entries.find((each) => each.item === ref);
      return entry ? [entry] : [];
    });
    // A list the game's layers took every item of is left out, and named as such.
    if (options.length === 0) return null;
    const picked = options.find((entry) => entry.item === picks[key]);
    const stats = picked ? rulesetItemStatsLine(picked.facts) : "";
    return (
      <li key={key} className="space-y-1">
        <div className="flex flex-col gap-1">
          <span className={labelClass}>
            {line.count > 1
              ? t("game.ruleset.startingGear.pickCount", { count: line.count })
              : t("game.ruleset.startingGear.pickOne")}
          </span>
          <Select
            label={
              line.count > 1
                ? t("game.ruleset.startingGear.pickCount", { count: line.count })
                : t("game.ruleset.startingGear.pickOne")
            }
            value={picks[key] || null}
            placeholder={t("game.ruleset.startingGear.pickPlaceholder")}
            onChange={(next) => onChange({ choices: [...choices], picks: { ...picks, [key]: String(next) } })}
            className={inputClass}
            options={options.map((entry) => ({ value: String(entry.item), label: entry.name }))}
          />
        </div>
        {stats && <span className="block text-[0.6875rem] text-[var(--muted-foreground)]">{stats}</span>}
      </li>
    );
  };

  return (
    <>
      {gear.lines.length > 0 && (
        <div className="space-y-1">
          <span className={labelClass}>{t("game.ruleset.startingGear.always")}</span>
          <ul className="space-y-1">{gear.lines.map((line, index) => renderLine(line, String(index)))}</ul>
        </div>
      )}
      {gear.choices.map((choice, choiceIndex) =>
        // Only the options offered to this sheet (1.661), and no choice with none.
        !choice.options.some((one) => rulesetStartingGearOptionOffered(definition, one, build)) ? null : (
          <fieldset key={choiceIndex} className="space-y-1.5">
            <legend className={labelClass}>{choice.label}</legend>
            {choice.options.map((option, optionIndex) =>
              !rulesetStartingGearOptionOffered(definition, option, build) ? null : (
                <div key={optionIndex} className="space-y-1">
                  <label className="flex items-start gap-2 text-xs text-[var(--foreground)]">
                    <input
                      type="radio"
                      name={`${radioName}-${choiceIndex}`}
                      checked={choices[choiceIndex] === optionIndex}
                      onChange={() =>
                        // Another option's lists are its own: a pick made for the last one goes.
                        onChange({
                          choices: gear.choices.map((_, index) =>
                            index === choiceIndex ? optionIndex : (choices[index] ?? -1),
                          ),
                          picks: Object.fromEntries(
                            Object.entries(picks).filter(([key]) => !key.startsWith(`${choiceIndex}.`)),
                          ),
                        })
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
                    />
                    <span className="min-w-0 flex-1">{option.label}</span>
                    {linesWeight(option.lines) > 0 && (
                      <span className="shrink-0 tabular-nums text-[var(--muted-foreground)]">
                        {weightText(linesWeight(option.lines))}
                      </span>
                    )}
                  </label>
                  {choices[choiceIndex] === optionIndex && (
                    <ul className="ml-6 space-y-1">
                      {option.lines.map((line, lineIndex) => renderLine(line, `${choiceIndex}.${lineIndex}`))}
                    </ul>
                  )}
                </div>
              ),
            )}
          </fieldset>
        ),
      )}
    </>
  );
}
