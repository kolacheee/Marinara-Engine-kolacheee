import {
  defaultRulesetSheetBuild,
  evaluateRulesetSheet,
  normalizeCharacterLookupName,
  readRulesetLive,
  readRulesetSheetEnvelope,
  rulesetTrackHealth,
} from "@marinara-engine/shared";
import { useCallback, useMemo } from "react";
import { rulesetSheetLevel } from "../lib/ruleset-sheet-view";
import { useChatStore } from "../stores/chat.store";
import { useGameStateStore } from "../stores/game-state.store";
import { useChat } from "./use-chats";
import { useGameRuleset } from "./use-game-ruleset";
import { useRulesetDefinitionText } from "./use-ruleset-text";

/** What the game menu and the bars on the map say of a member whose numbers a ruleset's sheet keeps. */
export interface RulesetMember {
  /** Their health first, then what else the sheet fills and spends. */
  bars: Array<{ kind: "hp" | "mp" | "st"; label: string; value: number; max: number }>;
  attributes: Array<{ name: string; value: string }>;
  level?: number;
}

const KINDS = ["hp", "mp", "st"] as const;

/** Reads a party card's sheet in a ruleset's game; undefined for any other game. */
export function useRulesetMembers(): ((stored: Record<string, unknown> | undefined) => RulesetMember) | undefined {
  const chatId = useChatStore((state) => state.activeChatId);
  const { data: chat } = useChat(chatId);
  const metadata = useMemo(
    () =>
      ((typeof chat?.metadata === "string" ? JSON.parse(chat.metadata) : chat?.metadata) ?? {}) as Record<
        string,
        unknown
      >,
    [chat?.metadata],
  );
  const ruleset = useGameRuleset(metadata);
  const definition = ruleset.status === "ok" ? ruleset.definition : null;
  const text = useRulesetDefinitionText(definition ?? { id: "", version: 0 });
  const lives = useGameStateStore((state) =>
    state.current?.chatId === chatId ? state.current?.rulesetLive : undefined,
  );
  const read = useCallback(
    (stored: Record<string, unknown> | undefined): RulesetMember => {
      if (!definition) return { bars: [], attributes: [] };
      const envelope = readRulesetSheetEnvelope(definition, stored?.rulesetSheet) ?? undefined;
      const build = envelope?.build ?? defaultRulesetSheetBuild(definition);
      const kept = lives?.[normalizeCharacterLookupName(typeof stored?.name === "string" ? stored.name : "")];
      const live = readRulesetLive(definition, build, kept);
      const evaluated = evaluateRulesetSheet(definition, build, live);
      const cya = definition.cya?.health;
      const from =
        definition.combat?.health ??
        definition.battle?.health ??
        (cya?.how === "pool" ? { pool: cya.pool } : undefined);
      const level = rulesetSheetLevel(definition, envelope, kept, undefined);
      const health = !from
        ? undefined
        : "pool" in from
          ? live.pools.find((one) => one.key === from.pool)
          : live.tracks
              .filter((one) => one.id === from.track)
              .map((one) => ({ ...rulesetTrackHealth(one), id: one.id }))[0];
      const healthId = from && ("pool" in from ? from.pool : from.track);
      const labelOf = (id: string) =>
        [...definition.sheet.live.pools, ...definition.sheet.live.tracks].find((one) => one.id === id)?.label ?? id;
      const bars = [
        ...(health && healthId ? [{ label: labelOf(healthId), value: health.value, max: health.max }] : []),
        ...live.pools.filter((one) => one.key !== healthId && one.max > 0 && !one.tally),
        // A track of a hundred is an amount to live on, such as Sanity or Luck; one of a few boxes is harm or ruin, told
        // always where the sheet has no health, else once there is some.
        ...live.tracks
          .filter((one) => one.id !== healthId && one.max > 0)
          .filter((one) => !health || one.max > 20 || one.value !== (one.start ?? one.min))
          .map((one) => ({ label: labelOf(one.id), value: one.value, max: one.max })),
      ].slice(0, 5);
      return {
        bars: bars.map(({ label, value, max }, index) => ({
          kind: KINDS[Math.min(index, 2)]!,
          label: text(label),
          value,
          max,
        })),
        attributes: definition.sheet.abilities.map((ability) => ({
          name: text(ability.label),
          value: String(evaluated.abilityScores[ability.id] ?? ability.default),
        })),
        ...(level === null ? {} : { level }),
      };
    },
    [definition, lives, text],
  );
  return metadata.gameRuleset == null ? undefined : read;
}
