// The Skills tab (the owner 2027-01-01): the practised Overworld skills (gathering, making, trading) on their own
// page, apart from the stats. Stats still decide one-off checks (climbing, persuading); these grow only with work.
import {
  GAME_GATHER_SKILL,
  GAME_LIFE_SKILLS,
  GAME_LIFE_SKILL_MAX,
  gameLifeSkillLevel,
  gameLifeSkillPerks,
  gameLifeSkillPointsAt,
  type GameLifeSkill,
  type GameLifeSkillPoints,
} from "@marinara-engine/shared";
import { useSettingWords } from "../../hooks/use-setting-words";
import { cn } from "../../lib/utils";

export type LifeSkillGroup = "gathering" | "making" | "trade";
const GATHERING = new Set<GameLifeSkill>(Object.values(GAME_GATHER_SKILL));
export const lifeSkillGroup = (skill: GameLifeSkill): LifeSkillGroup =>
  GATHERING.has(skill) ? "gathering" : ["trading", "performing", "research"].includes(skill) ? "trade" : "making";
export const LIFE_SKILL_GROUPS: readonly LifeSkillGroup[] = ["gathering", "making", "trade"];

export interface LifeSkillRow {
  skill: GameLifeSkill;
  group: LifeSkillGroup;
  level: number;
  /** Share of the way to the next level, 0 to 100 (100 at the top). */
  progress: number;
  practised: boolean;
  perks: { time: number; rare: number; extra: number };
}

/** Every skill the setting has (no enchanting without magic), practised or not, in the book's order. */
export function lifeSkillRows(points: GameLifeSkillPoints | undefined, magic = true): LifeSkillRow[] {
  return GAME_LIFE_SKILLS.filter((skill) => magic || skill !== "enchanting").map((skill) => {
    const had = points?.[skill] ?? 0;
    const level = gameLifeSkillLevel(had);
    const from = gameLifeSkillPointsAt(level);
    const span = gameLifeSkillPointsAt(level + 1) - from;
    const progress =
      level >= GAME_LIFE_SKILL_MAX ? 100 : Math.max(0, Math.min(100, Math.round(((had - from) / span) * 100)));
    return {
      skill,
      group: lifeSkillGroup(skill),
      level,
      progress,
      practised: had > 0,
      perks: gameLifeSkillPerks(level),
    };
  });
}

/** What a level above the first is worth, in words; nothing at level 1. */
export function useLifeSkillPerkWords() {
  const { t } = useSettingWords();
  return (row: LifeSkillRow) =>
    row.level > 1
      ? t("game.lifeSkills.perks", {
          faster: Math.round((1 - row.perks.time) * 100),
          rare: Math.round(row.perks.rare * 100),
          extra: Math.round(row.perks.extra * 100),
        })
      : t("game.lifeSkills.perksNone");
}

/** The tab on the full character sheet. */
export function LifeSkillsPanel({
  points,
  magic = true,
}: {
  points: GameLifeSkillPoints | undefined;
  magic?: boolean;
}) {
  const { t } = useSettingWords();
  const perkWords = useLifeSkillPerkWords();
  const rows = lifeSkillRows(points, magic);
  return (
    <div className="space-y-4 text-[0.8125rem]" data-component="LifeSkillsPanel">
      <p className="text-[0.75rem] text-[var(--muted-foreground)]">{t("game.lifeSkills.about")}</p>
      {LIFE_SKILL_GROUPS.map((group) => (
        <section key={group}>
          <p className="mb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
            {t(`game.lifeSkills.group.${group}`)}
          </p>
          <ul>
            {rows
              .filter((row) => row.group === group)
              .map((row) => {
                const name = t(`game.lifeSkills.${row.skill}`);
                return (
                  <li
                    key={row.skill}
                    data-skill={row.skill}
                    className={cn(
                      "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-[var(--marinara-chat-chrome-panel-border)] py-1.5 last:border-b-0",
                      !row.practised && "text-[var(--muted-foreground)]",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="font-semibold">{name}</span>
                      <span className="block text-[0.6875rem] text-[var(--muted-foreground)]">{perkWords(row)}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span
                        role="progressbar"
                        aria-label={t("game.lifeSkills.progress", { skill: name })}
                        aria-valuenow={row.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--marinara-chat-chrome-panel-border)]"
                      >
                        <span className="block h-full bg-[var(--primary)]" style={{ width: `${row.progress}%` }} />
                      </span>
                      <span className="w-12 text-right tabular-nums">
                        {t("game.lifeSkills.level", { level: row.level, max: GAME_LIFE_SKILL_MAX })}
                      </span>
                    </span>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}
