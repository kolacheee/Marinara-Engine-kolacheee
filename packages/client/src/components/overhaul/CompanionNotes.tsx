import { useTranslation as useUiTranslation } from "react-i18next";
import {
  GAME_LIFE_SKILLS,
  gameLifeSkillBook,
  gameLifeSkillLevel,
  gameLifeSkillsOf,
  gameLoyaltyBand,
  gameLoyaltyBook,
  gameLoyaltyOf,
  gameWorkTastes,
  gameWorldKitFromMetadata,
  worldHasMagic,
} from "@marinara-engine/shared";

/** How a companion feels about the company, and what they do best (hookup plan, phase 9): one line in the Party pane,
 *  with what work they like and can't stand on hover. */
export function CompanionNotes({ name, metadata }: { name: string; metadata: Record<string, unknown> | undefined }) {
  const { t } = useUiTranslation();
  const practised = gameLifeSkillsOf(gameLifeSkillBook(metadata), name);
  const best = GAME_LIFE_SKILLS.map((skill) => ({ skill, level: gameLifeSkillLevel(practised[skill]) }))
    .filter((each) => each.level > 1)
    .sort((a, b) => b.level - a.level)
    .slice(0, 2)
    .map((each) => t("game.lifeSkills.line", { skill: t(`game.lifeSkills.${each.skill}`), level: each.level }));
  const tastes = gameWorkTastes(name, worldHasMagic(gameWorldKitFromMetadata(metadata)));
  const work = (task: (typeof tastes)["dislikes"]) =>
    t(task === "guarding" ? "game.loyalty.guarding" : `game.lifeSkills.${task}`);
  return (
    <small
      title={t("game.loyalty.tastes", { likes: tastes.likes.map(work).join(", "), dislikes: work(tastes.dislikes) })}
    >
      {[t(`game.loyalty.${gameLoyaltyBand(gameLoyaltyOf(gameLoyaltyBook(metadata), name).value)}`), ...best].join(
        " · ",
      )}
    </small>
  );
}
