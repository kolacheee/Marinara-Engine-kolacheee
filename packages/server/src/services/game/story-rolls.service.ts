// What a story asks of the party's own sheets (Capability API 1.889): its skill checks, rolled by the game's own rules,
// and the health and injuries it gives and takes, on a ruleset's sheets or on Classic Marinara's cards.
import {
  activeGamePartyCards,
  gameHurtsTold,
  isRulesetWoundTrack,
  marinaraPartyFighter,
  normalizeCharacterLookupName,
  readMarinaraCardProgression,
  readMarinaraVitals,
  readRulesetLive,
  rulesetDifficultyStep,
  rulesetDifficultyStepDc,
  rulesetTrackHealth,
  rulesetTrackHealthOp,
  serializeResolvedSkillCheckTag,
  withMarinaraVitals,
  type RulesetDefinition,
  type RulesetLiveStates,
  type StoryCheckAsked,
  type StoryCheckRolled,
} from "@marinara-engine/shared";
import { logger } from "../../lib/logger.js";
import { applyMarinaraMendTags } from "./marinara-fight-start.service.js";
import type { GameRulesetSheetContext } from "./ruleset-sheet-turn.service.js";
import {
  resolveRulesetGroupCheck,
  resolveSkillCheckWithContext,
  rulesetCheckModifierFor,
  serializeRulesetGroupCheck,
  type SkillCheckModifierContext,
  type SkillCheckRequest,
} from "./skill-check-resolution.service.js";
import { storyPartyMembers } from "./story-exposure-saves.service.js";

/** The Engine's own numbers for how hard a check is, where no ruleset says. */
const DIFFICULTY = { easy: 8, medium: 12, hard: 16, very_hard: 20 } as const;
/** How far up a ruleset's own ladder each of them is, where it has no step of that name. */
const RUNG = { easy: 0.25, medium: 0.5, hard: 0.75, very_hard: 1 } as const;

/** The number a check is rolled against in this game's rules. */
export function storyCheckDifficulty(asked: StoryCheckAsked["difficulty"], definition?: RulesetDefinition): number {
  if (typeof asked === "number") return asked;
  if (!definition) return DIFFICULTY[asked];
  const named = rulesetDifficultyStep(definition, asked.replace("_", " "));
  const ladder = definition.resolution.difficultyLadder;
  const step = named ?? ladder[Math.round((ladder.length - 1) * RUNG[asked])];
  return step ? rulesetDifficultyStepDc(step) : DIFFICULTY[asked];
}

/** Rolls the checks a story asks for on the sheets this turn starts from. A check the game's rules can't roll for
 *  somebody (a skill they may not try untrained) is one they fail. */
export function storyCheckRoller(
  context: SkillCheckModifierContext,
  meta: Record<string, unknown>,
  player: string | undefined,
  rollD20?: () => number,
): (asked: StoryCheckAsked) => StoryCheckRolled {
  return (asked) => {
    const { ruleset } = context;
    const request: SkillCheckRequest = {
      skill: asked.skill,
      dc: storyCheckDifficulty(asked.difficulty, ruleset?.definition),
    };
    const members = ruleset ? storyPartyMembers(meta, context) : [];
    try {
      if (asked.who === "everyone" && members.length > 1) {
        const group = resolveRulesetGroupCheck(context, request, members, rollD20);
        return {
          passed: group.success,
          record: serializeRulesetGroupCheck(request, group),
          said: `${group.passed} of ${members.length} passed, and half of them have to`,
        };
      }
      const best =
        ruleset && asked.who === "best"
          ? members
              .map((who) => ({ who, value: rulesetCheckModifierFor(ruleset, asked.skill, who) }))
              .reduce<{ who: string; value: number } | null>(
                (top, each) => (!top || each.value > top.value ? each : top),
                null,
              )?.who
          : undefined;
      // The player's own card, or the first one where nothing says which that is.
      const who = best ?? (ruleset?.playerByPosition ? members[0] : undefined);
      const result = resolveSkillCheckWithContext(context, { ...request, ...(who ? { who } : {}) }, rollD20);
      return {
        passed: result.success,
        record: serializeResolvedSkillCheckTag(result),
        said: `${who ?? player ?? "the player"} rolled ${result.total} against ${result.dc}`,
      };
    } catch (error) {
      logger.warn(error, "[game/story] A story's %s check could not be rolled", asked.skill);
      return { passed: false, said: "nobody in the party is able to try it" };
    }
  };
}

const TAG = /\[(mend|harm):([^[\]]*)\]/gu;
const PARTY = "party";
const told = (body: string) => ({
  who: /who="([^"]*)"/u.exec(body)?.[1] ?? PARTY,
  amount: /amount="([^"]*)"/u.exec(body)?.[1] ?? "full",
});
const isWho = (who: string, name: string) =>
  who === PARTY || normalizeCharacterLookupName(who) === normalizeCharacterLookupName(name);

/** A story's health tags as commands on a ruleset's sheets. An injury is only told: a ruleset has its own conditions. */
export function storyBodySheetTags(body: string, context: GameRulesetSheetContext, live: RulesetLiveStates): string {
  const { definition } = context;
  const own = definition.cya?.health;
  const health = definition.combat?.health ?? (own?.how === "pool" ? { pool: own.pool } : undefined);
  if (!health) return "";
  const away = new Set(context.away ?? []);
  const tags: string[] = [];
  for (const [, kind, values] of body.matchAll(TAG)) {
    const { who, amount } = told(values ?? "");
    for (const card of context.cards) {
      if (away.has(card.name) || !isWho(who, card.name)) continue;
      const now = readRulesetLive(definition, card.build, live[normalizeCharacterLookupName(card.name)]);
      const pool = "pool" in health ? now.pools.find((each) => each.key === health.pool) : undefined;
      const trackId = "track" in health ? health.track : undefined;
      const track = trackId ? now.tracks.find((each) => each.id === trackId) : undefined;
      const left = pool ?? (track ? rulesetTrackHealth(track) : undefined);
      if (!left) continue;
      const points =
        kind === "mend"
          ? Math.min(
              left.max - left.value,
              amount === "full"
                ? Infinity
                : amount === "half"
                  ? Math.ceil((left.max - left.value) / 2)
                  : Number(amount) || 0,
            )
          : // Never the last of it.
            Math.min(left.value - 1, amount === "half" ? Math.floor(left.value / 2) : Number(amount) || 0);
      if (points < 1) continue;
      const name = card.name.replace(/["[\]]/gu, "");
      if (pool) {
        tags.push(
          `[sheet: who="${name}" op="${kind === "mend" ? "restore" : "damage"}" pool="${pool.key}" amount="${points}"]`,
        );
        continue;
      }
      const written = definition.sheet.live.tracks.find((each) => each.id === trackId)!;
      const lightest = isRulesetWoundTrack(written) ? (written.kinds?.[0]?.id ?? "") : "";
      const op = rulesetTrackHealthOp(written, kind === "mend" ? points : -points, lightest);
      if (op?.op === "damage" && "track" in op)
        tags.push(
          `[sheet: who="${name}" op="damage" track="${op.track}"${op.kind ? ` kind="${op.kind}"` : ""} amount="${op.amount}"]`,
        );
      else if (op?.op === "track") tags.push(`[sheet: who="${name}" op="track" track="${op.track}" by="${op.by}"]`);
    }
  }
  return tags.join(" ");
}

/** Classic Marinara's cards after a story's health tags and injuries, or null when nothing changed. */
export function storyBodyCards(
  cards: readonly Record<string, unknown>[],
  body: string,
  day: number,
): Record<string, unknown>[] | null {
  let next = [...cards];
  let touched = false;
  for (const [whole, kind, values] of body.matchAll(TAG)) {
    if (kind === "mend") {
      const mended = applyMarinaraMendTags(next, whole).cards;
      if (mended) [next, touched] = [mended, true];
      continue;
    }
    const { who, amount } = told(values ?? "");
    next = next.map((card) => {
      const progression = readMarinaraCardProgression(card.marinara);
      if (!progression || typeof card.name !== "string" || !isWho(who, card.name)) return card;
      const { maxHp } = marinaraPartyFighter(card.name, card.name, progression);
      const vitals = readMarinaraVitals(card) ?? { hpLost: 0, mpLost: 0 };
      const left = Math.max(0, maxHp - vitals.hpLost);
      const points = Math.min(left - 1, amount === "half" ? Math.floor(left / 2) : Number(amount) || 0);
      if (points < 1) return card;
      touched = true;
      return withMarinaraVitals(card, { ...vitals, hpLost: vitals.hpLost + Math.round(points) });
    });
  }
  // An injury to the whole party is each one's own.
  const hurts = [...body.matchAll(/\[hurt:[^[\]]*\]/gu)]
    .flatMap(([hurt]) =>
      hurt.includes(`who="${PARTY}"`)
        ? next.map((card) => hurt.replace(`who="${PARTY}"`, `who="${String(card.name ?? "").replace(/["[\]]/gu, "")}"`))
        : [hurt],
    )
    .join("");
  const injured = hurts ? gameHurtsTold(next, hurts, day) : null;
  if (injured) [next, touched] = [injured as Record<string, unknown>[], true];
  return touched ? next : null;
}

/** The party's cards in this chat's metadata after a story's health tags; null when nothing changed. */
export function storyBodyApplied(meta: Record<string, unknown>, body: string, day: number) {
  const changed = new Map(
    storyBodyCards(activeGamePartyCards(meta), body, day)?.map((card) => [card.name, card]) ?? [],
  );
  return changed.size
    ? (meta.gameCharacterCards as Record<string, unknown>[]).map((card) => changed.get(card.name) ?? card)
    : null;
}
