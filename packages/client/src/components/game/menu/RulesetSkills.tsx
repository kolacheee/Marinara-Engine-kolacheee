import { useQueries } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  defaultRulesetSheetBuild,
  evaluateRulesetSheet,
  isRulesetItemHidden,
  readRulesetSheetEnvelope,
  rulesetRankDisplayText,
  rulesetShapeOf,
  rulesetSheetWithAlways,
  rulesetSkillsWorthNaming,
  type RulesetDefinition,
} from "@marinara-engine/shared";
import { useTranslation as useUiTranslation } from "react-i18next";
import { rulesetCatalogQuery } from "../../../hooks/use-capability-packages";
import { useGameRuleset } from "../../../hooks/use-game-ruleset";
import { useSettingWords } from "../../../hooks/use-setting-words";
import { useRulesetDefinitionText } from "../../../hooks/use-ruleset-text";
import { rulesetCheckValueText } from "../../../lib/ruleset-resolution";
import { rulesetListRowsShown } from "../../../lib/ruleset-sheet-view";
import { RulesetTextContext } from "../../../lib/ruleset-text";
import { RulesetSheetListView } from "../RulesetSheetListView";

/** What a member of a ruleset's game can do: the skills they have, and their powers, weapons and the like. */
export function RulesetSkills({
  metadata,
  sheet,
  onUse,
}: {
  metadata: Record<string, unknown>;
  sheet: unknown;
  /** Uses a power, spell or the like in the story; none while a turn runs or a fight is on. */
  onUse?: (name: string) => void;
}) {
  const { t } = useSettingWords();
  const ruleset = useGameRuleset(metadata);
  return ruleset.status === "ok" ? (
    <Skills definition={ruleset.definition} sheet={sheet} onUse={onUse} />
  ) : (
    <p className="gm-muted">{t("game.menu.skillsNone")}</p>
  );
}

function Skills({
  definition,
  sheet,
  onUse,
}: {
  definition: RulesetDefinition;
  sheet: unknown;
  onUse?: (name: string) => void;
}) {
  const { t } = useSettingWords();
  const { t: localizeUi } = useUiTranslation();
  const text = useRulesetDefinitionText(definition);
  // The shapes the ruleset lets everybody like them take stand on no sheet, and their words are in its catalogs.
  const given = useMemo(
    () => [
      ...new Set(
        (definition.combat?.abilities ?? []).flatMap(({ always }) =>
          (always ?? []).map(({ entry }) => entry.split("/")[0]!),
        ),
      ),
    ],
    [definition],
  );
  const catalogs = useQueries({
    queries: given.map((catalog) => rulesetCatalogQuery(definition.id, catalog, definition.version)),
    combine: (results) => results.map(({ data }) => data?.entries),
  });
  const { skills, lists } = useMemo(() => {
    const build = readRulesetSheetEnvelope(definition, sheet)?.build ?? defaultRulesetSheetBuild(definition);
    const evaluated = evaluateRulesetSheet(definition, build);
    const named = rulesetSkillsWorthNaming(definition, evaluated);
    const read = Object.fromEntries(given.map((catalog, at) => [catalog, catalogs[at] ?? []]));
    const shown = rulesetSheetWithAlways(definition, build, read, (entry) => !!rulesetShapeOf(definition, entry)).build;
    return {
      skills: definition.sheet.skills
        .filter((skill) => named.has(skill.id))
        .map((skill) => ({
          id: skill.id,
          label: skill.label,
          rank: rulesetRankDisplayText(definition, evaluated.skillTiers[skill.id], "skill"),
          value: evaluated.skillMods[skill.id] ?? 0,
        })),
      lists: definition.sheet.lists
        .filter((list) => !isRulesetItemHidden(list, build, definition))
        .map((list) => ({ list, rows: rulesetListRowsShown(definition, list.id, shown.lists?.[list.id]) }))
        .filter(({ rows }) => Array.isArray(rows) && rows.length > 0),
    };
  }, [definition, sheet, given, catalogs]);
  return (
    <RulesetTextContext.Provider value={text}>
      {skills.length ? (
        <ul className="gm-rows">
          {skills.map((skill) => (
            <li key={skill.id}>
              <span>{text(skill.label)}</span>
              <b>
                {[skill.rank && text(skill.rank), rulesetCheckValueText(definition, skill.value, localizeUi)]
                  .filter(Boolean)
                  .join(" · ")}
              </b>
            </li>
          ))}
        </ul>
      ) : null}
      {lists.map(({ list, rows }) => (
        <RulesetSheetListView
          key={list.id}
          definition={definition}
          list={list}
          rows={rows}
          yes={localizeUi("game.ruleset.sheet.yes")}
          use={
            onUse && definition.combat?.abilities?.some((source) => source.list === list.id)
              ? { label: t("game.menu.use"), of: (name) => t("game.menu.useOf", { name }), onUse }
              : undefined
          }
        />
      ))}
      {!skills.length && !lists.length ? <p className="gm-muted">{t("game.menu.skillsNone")}</p> : null}
    </RulesetTextContext.Provider>
  );
}
