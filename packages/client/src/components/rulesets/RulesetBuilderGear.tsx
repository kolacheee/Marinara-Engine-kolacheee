// The guided builder's equipment step outside a game: the ruleset's starting gear is picked with the sheet, and a new
// game puts it into the character's bag (Sonnet Pathfinder playtest, 2026-12-26). One gear of each kind is taken.
import { useMemo } from "react";
import {
  rulesetStartingGearFirstPicks,
  rulesetStartingGearFits,
  rulesetStartingGearKind,
  type RulesetDefinition,
  type RulesetLayerOptions,
  type RulesetSheetBuild,
  type RulesetStartingGear,
  type RulesetStartingGearSelection,
} from "@marinara-engine/shared";
import type { ResolvedGameRulesetClient } from "../../hooks/use-game-ruleset";
import { useRulesetItemBook } from "../../hooks/use-ruleset-item-book";
import { useRulesetText } from "../../lib/ruleset-text";
import { Checkbox } from "../ui/Checkbox";
import { StartingGearChoices } from "./StartingGearChoices";

export function RulesetBuilderGear({
  definition,
  layerOptions,
  gear,
  build,
  taken,
  onChange,
}: {
  definition: RulesetDefinition;
  layerOptions?: RulesetLayerOptions;
  gear: readonly RulesetStartingGear[];
  build: RulesetSheetBuild;
  taken: readonly RulesetStartingGearSelection[];
  onChange: (next: RulesetStartingGearSelection[]) => void;
}) {
  const rt = useRulesetText();
  const ruleset = useMemo<ResolvedGameRulesetClient>(
    () => ({
      status: "ok",
      ref: { id: definition.id, version: definition.version, packageId: null, options: {} },
      definition,
      baseDefinition: definition,
      layers: [],
      layerOptions: layerOptions ?? {},
    }),
    [definition, layerOptions],
  );
  const book = useRulesetItemBook(ruleset);
  // The gear this sheet fits first, then gear for anybody, then the rest.
  const place = (each: RulesetStartingGear) =>
    rulesetStartingGearFits(definition, each, build) ? 0 : each.fits ? 2 : 1;
  const sorted = [...gear].sort((a, b) => place(a) - place(b));
  const kind = (id: string) => rulesetStartingGearKind(definition, id);
  if (!book) return null;
  return (
    <ul className="space-y-1.5">
      {sorted.map((each) => {
        const mine = taken.find((one) => one.gear === each.id);
        return (
          <li
            key={each.id}
            className="space-y-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] p-2 text-xs"
          >
            <label className="flex items-start gap-2">
              <Checkbox
                checked={!!mine}
                className="mt-0.5 shrink-0"
                onChange={(event) =>
                  onChange([
                    ...taken.filter((one) => one.gear !== each.id && kind(one.gear) !== kind(each.id)),
                    ...(event.target.checked ? [rulesetStartingGearFirstPicks(definition, each, book, build)] : []),
                  ])
                }
              />
              <span className="min-w-0 flex-1">
                <span className="font-semibold text-[var(--foreground)]">{rt(each.label)}</span>
                {each.summary && <span className="ml-1 text-[var(--muted-foreground)]">{rt(each.summary)}</span>}
              </span>
            </label>
            {mine && (
              <div className="space-y-2 pl-6">
                <StartingGearChoices
                  definition={definition}
                  layerOptions={layerOptions}
                  book={book}
                  gear={each}
                  build={build}
                  choices={mine.choices}
                  picks={mine.picks}
                  onChange={(next) =>
                    onChange(taken.map((one) => (one.gear === each.id ? { gear: each.id, ...next } : one)))
                  }
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
