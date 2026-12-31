import { useQueries } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  defaultRulesetSheetBuild,
  evaluateRulesetSheet,
  isRulesetItemHidden,
  normalizeCharacterLookupName,
  readRulesetSheetEnvelope,
  rulesetRankDisplayText,
  rulesetShapeOf,
  rulesetSheetWithAlways,
  rulesetSkillsWorthNaming,
  RULESET_CATALOG_ROW_KEY,
  type RulesetDefinition,
} from "@marinara-engine/shared";
import { useTranslation as useUiTranslation } from "react-i18next";
import { rulesetCatalogQuery } from "../../../hooks/use-capability-packages";
import { useGameRuleset } from "../../../hooks/use-game-ruleset";
import { useSettingWords } from "../../../hooks/use-setting-words";
import { useRulesetDefinitionText } from "../../../hooks/use-ruleset-text";
import { rulesetCheckValueText } from "../../../lib/ruleset-resolution";
import { rulesetUseShortOf } from "../../../lib/ruleset-use";
import { rulesetListRowsShown } from "../../../lib/ruleset-sheet-view";
import { RulesetTextContext } from "../../../lib/ruleset-text";
import { useGameStateStore } from "../../../stores/game-state.store";
import { RulesetSheetListView } from "../RulesetSheetListView";

/** What a member of a ruleset's game can do: the skills they have, and their powers, weapons and the like. */
export function RulesetSkills({
  metadata,
  sheet,
  name,
  onUse,
}: {
  metadata: Record<string, unknown>;
  sheet: unknown;
  /** Whose: their pools as they stand now are the game's, not the card's. */
  name?: string;
  /** Uses a power, spell or the like in the story; none while a turn runs or a fight is on. */
  onUse?: (name: string) => void;
}) {
  const { t } = useSettingWords();
  const ruleset = useGameRuleset(metadata);
  return ruleset.status === "ok" ? (
    <Skills definition={ruleset.definition} sheet={sheet} name={name} onUse={onUse} />
  ) : (
    <p className="gm-muted">{t("game.menu.skillsNone")}</p>
  );
}

function Skills({
  definition,
  sheet,
  name,
  onUse,
}: {
  definition: RulesetDefinition;
  sheet: unknown;
  name?: string;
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
  // And what a power costs stands in the catalog it was taken from.
  const taken = useMemo(() => {
    const lists = readRulesetSheetEnvelope(definition, sheet)?.build.lists ?? {};
    return [
      ...new Set(
        (definition.combat?.abilities ?? []).flatMap(({ list }) =>
          (Array.isArray(lists[list]) ? lists[list] : []).flatMap((row) => {
            const ref = (row as Record<string, unknown> | null)?.[RULESET_CATALOG_ROW_KEY];
            return typeof ref === "string" ? [ref.split("/")[0]!] : [];
          }),
        ),
      ),
    ].filter((catalog) => !given.includes(catalog));
  }, [definition, sheet, given]);
  const asked = useMemo(() => [...given, ...(onUse ? taken : [])], [given, taken, onUse]);
  const catalogs = useQueries({
    queries: asked.map((catalog) => rulesetCatalogQuery(definition.id, catalog, definition.version)),
    combine: (results) => results.map(({ data }) => data?.entries),
  });
  const live = useGameStateStore((state) =>
    name === undefined ? undefined : state.current?.rulesetLive?.[normalizeCharacterLookupName(name)],
  );
  const { skills, lists, shortOf } = useMemo(() => {
    const envelope = readRulesetSheetEnvelope(definition, sheet);
    const build = envelope?.build ?? defaultRulesetSheetBuild(definition);
    const evaluated = evaluateRulesetSheet(definition, build);
    const named = rulesetSkillsWorthNaming(definition, evaluated);
    const read = Object.fromEntries(asked.map((catalog, at) => [catalog, catalogs[at] ?? []]));
    const shown = rulesetSheetWithAlways(definition, build, read, (entry) => !!rulesetShapeOf(definition, entry)).build;
    return {
      shortOf: (name: string) => rulesetUseShortOf(definition, shown, live ?? envelope?.live, read, name),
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
  }, [definition, sheet, live, asked, catalogs]);
  const shortUse = (name: string) => {
    const pool = shortOf(name);
    return pool && t("game.menu.useShort", { pool: text(pool) });
  };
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
              ? { label: t("game.menu.use"), of: (name) => t("game.menu.useOf", { name }), onUse, short: shortUse }
              : undefined
          }
        />
      ))}
      {!onUse && lists.some(({ list }) => definition.combat?.abilities?.some((source) => source.list === list.id)) ? (
        <p className="gm-muted">{t("game.menu.useLater")}</p>
      ) : null}
      {!skills.length && !lists.length ? <p className="gm-muted">{t("game.menu.skillsNone")}</p> : null}
    </RulesetTextContext.Provider>
  );
}
