import {
  defaultRulesetSheetBuild,
  evaluateRulesetSheet,
  normalizeCharacterLookupName,
  normalizeGameInventoryStacks,
  rulesetCardItems,
  rulesetReadsItems,
  readRulesetLive,
  readRulesetSheetEnvelope,
  rulesetTrackHealth,
} from "@marinara-engine/shared";
import { useCallback, useMemo } from "react";
import { rulesetSheetLevel } from "../lib/ruleset-sheet-view";
import { useChatStore } from "../stores/chat.store";
import { useGameStateStore } from "../stores/game-state.store";
import { usePersonas } from "./use-characters";
import { useChat } from "./use-chats";
import { useGameRuleset } from "./use-game-ruleset";
import { useRulesetItemBook } from "./use-ruleset-item-book";
import { useRulesetDefinitionText } from "./use-ruleset-text";

/** What the game menu and the bars on the map say of a member whose numbers a ruleset's sheet keeps. */
export interface RulesetMember {
  /** Their health first, then what else the sheet fills and spends. */
  bars: Array<{ kind: "hp" | "mp" | "st"; label: string; value: number; max: number; open?: boolean }>;
  attributes: Array<{ name: string; value: string }>;
  /** The attributes are words that say who they are: the sheet has no numbers of that kind. */
  inWords?: boolean;
  level?: number;
  /** The conditions on their sheet, by name. */
  conditions: string[];
  /** What the sheet says of their state in words: hurts, what they concentrate on, what the wood has made of them. */
  told?: Array<{ name: string; value: string }>;
  /** What a condition of theirs has turned them into (`drawnAs`): a werewolf in war form walks the streets as one. */
  shape?: string;
  /** No health left: they lie on the ground. */
  down?: true;
}

const KINDS = ["hp", "mp", "st"] as const;

function useRulesetReader(): {
  metadata: Record<string, unknown>;
  read: ((stored: Record<string, unknown> | undefined) => RulesetMember) | undefined;
} {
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
  // What they wear counts here as it does on the full sheet: a klaive takes its point of Gnosis (Sonnet Werewolf playtest,
  // 2027-01-01).
  const wears = !!definition && rulesetReadsItems(definition);
  const book = useRulesetItemBook(ruleset, undefined, metadata.gameInventedItems);
  const { data: personas } = usePersonas(wears);
  const player = (personas as Array<{ id: string; name?: string }> | undefined)?.find(
    (one) => one.id === chat?.personaId,
  )?.name;
  const worn = useMemo(
    () =>
      wears && book
        ? rulesetCardItems(
            book,
            normalizeGameInventoryStacks(metadata.gameInventory),
            (Array.isArray(metadata.gameCharacterCards) ? metadata.gameCharacterCards : []).flatMap(
              (one: { name?: unknown }) => (typeof one?.name === "string" && one.name.trim() ? [one.name.trim()] : []),
            ),
            player,
          )
        : undefined,
    [book, metadata, player, wears],
  );
  const read = useCallback(
    (stored: Record<string, unknown> | undefined): RulesetMember => {
      if (!definition) return { bars: [], attributes: [], conditions: [] };
      const envelope = readRulesetSheetEnvelope(definition, stored?.rulesetSheet) ?? undefined;
      const build = envelope?.build ?? defaultRulesetSheetBuild(definition);
      const kept = lives?.[normalizeCharacterLookupName(typeof stored?.name === "string" ? stored.name : "")];
      const items = typeof stored?.name === "string" ? worn?.(stored.name.trim()) : undefined;
      const live = readRulesetLive(definition, build, kept, items);
      const evaluated = evaluateRulesetSheet(definition, build, items ? { ...live, items } : live);
      const cya = definition.cya?.health;
      const from =
        definition.combat?.health ??
        definition.battle?.health ??
        (cya?.how === "pool" ? { pool: cya.pool } : undefined);
      const level = rulesetSheetLevel(definition, envelope, kept, items);
      const health = !from
        ? undefined
        : "pool" in from
          ? live.pools.find((one) => one.key === from.pool)
          : live.tracks
              .filter((one) => one.id === from.track)
              .map((one) => ({ ...rulesetTrackHealth(one), id: one.id }))[0];
      // Out of it by a condition alone, where health isn't what decides it: the dead lie down too.
      const struck = new Set(
        [...Object.values(cya ?? {}), ...(definition.cya?.ends ?? [])].flatMap((one) => {
          const end = one as { out?: string; conditions?: string[] } | null;
          return end && typeof end === "object" && ["down", "dying", "dead"].includes(end.out ?? "")
            ? (end.conditions ?? [])
            : [];
        }),
      );
      const healthId = from && ("pool" in from ? from.pool : from.track);
      const labelOf = (id: string) =>
        [...definition.sheet.live.pools, ...definition.sheet.live.tracks].find((one) => one.id === id)?.label ?? id;
      // Somebody dying is counted out first: only the first bars fit the party list, and the failed saves were the ones
      // left out of it (Sonnet D&D playtest, 2026-12-28).
      const dying = definition.combat?.dying;
      const saves: readonly string[] = dying?.kind === "saves" ? [dying.successes, dying.failures] : [];
      const saved = saves.flatMap((id) => live.tracks.filter((one) => one.id === id && one.value > 0));
      const bars = [
        ...(health && healthId ? [{ label: labelOf(healthId), value: health.value, max: health.max }] : []),
        ...saved.map((one) => ({ label: labelOf(one.id), value: one.value, max: one.max })),
        ...live.pools.filter((one) => one.key !== healthId && one.max > 0 && !one.tally),
        // A track of a hundred is an amount to live on, such as Sanity or Luck; one of a few boxes is harm or ruin, told
        // always where the sheet has no health, else once there is some.
        ...live.tracks
          .filter((one) => one.id !== healthId && one.max > 0 && !saves.includes(one.id))
          .filter((one) => !health || one.max > 20 || one.value !== (one.start ?? one.min))
          .map((one) => ({
            label: labelOf(one.id),
            value: one.value,
            max: one.max,
            // Fate points start at three and may never reach their ninety-nine: they have no bar.
            open: one.max >= 50 && Math.max(1, one.start ?? one.min) * 10 < one.max && one.value * 4 < one.max,
          })),
      ].slice(0, 6);
      return {
        bars: bars.map(({ label, value, max, ...bar }, index) => ({
          kind: KINDS[Math.min(index, 2)]!,
          label: text(label),
          value,
          max,
          ...("open" in bar && bar.open ? { open: true } : {}),
        })),
        ...(definition.sheet.abilities.length ? {} : { inWords: true }),
        attributes: definition.sheet.abilities.length
          ? definition.sheet.abilities.map((ability) => ({
              name: text(ability.label),
              value: String(evaluated.abilityScores[ability.id] ?? ability.default),
            }))
          : definition.sheet.fields.flatMap((field) => {
              const value = build.fields[field.id];
              return (field.type === "text" || field.type === "longtext") && typeof value === "string" && value.trim()
                ? [{ name: text(field.label), value: value.trim() }]
                : [];
            }),
        ...(level === null ? {} : { level }),
        conditions: live.conditions.filter((one) => one.active).map((one) => text(one.label)),
        told: live.text.flatMap(({ label, value }) => (value.trim() ? [{ name: text(label), value }] : [])),
        ...((one) => (one?.drawnAs ? { shape: one.drawnAs } : {}))(
          definition.combat?.conditions?.find(
            (rule) => rule.drawnAs && live.conditions.some((each) => each.active && each.id === rule.condition),
          ),
        ),
        ...((health && health.max > 0 && health.value <= 0) ||
        live.conditions.some((one) => one.active && struck.has(one.id))
          ? { down: true as const }
          : {}),
      };
    },
    [definition, lives, text, worn],
  );
  return { metadata, read: metadata.gameRuleset == null ? undefined : read };
}

/** Reads a party card's sheet in a ruleset's game; undefined for any other game. */
export const useRulesetMembers = () => useRulesetReader().read;

/** Who of these lies on the ground with no health left (true) or goes about in another shape (its creature's name), as
 *  JSON of one each: the fallen stood about in the streets (Sonnet D&D playtest, 2026-12-27), and a werewolf in war form
 *  as a human (Werewolf playtest N102, 2027-01-01). Undefined with nobody of either. */
export function useChangedMembers(names: readonly string[]): string | undefined {
  const { metadata, read } = useRulesetReader();
  const cards = metadata.gameCharacterCards;
  if (!read || !Array.isArray(cards)) return undefined;
  const changed = names.map((name) => {
    const key = normalizeCharacterLookupName(name);
    const card = (cards as Array<Record<string, unknown>>).find(
      (one) => typeof one?.name === "string" && normalizeCharacterLookupName(one.name) === key,
    );
    const member = card?.rulesetSheet ? read(card) : undefined;
    return member?.down ?? member?.shape ?? false;
  });
  return changed.some(Boolean) ? JSON.stringify(changed) : undefined;
}
