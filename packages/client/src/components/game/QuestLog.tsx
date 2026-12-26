import type { StoryQuest, StoryQuestEnded, StoryTimeLeft } from "@marinara-engine/shared";
import { useQueryClient } from "@tanstack/react-query";
import { CircleCheck, CircleX, Hourglass, MapPin, Star, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useUpdateChatMetadata } from "../../hooks/use-chats";
import { useStoryQuests } from "../../hooks/use-game-company";
import { cn } from "../../lib/utils";

const row = "rounded-lg border border-white/5 bg-white/3 px-3 py-2 text-xs text-white/70";

const isShort = ({ minutes, turns }: StoryTimeLeft) =>
  (minutes !== undefined && minutes <= 6 * 60) || (turns !== undefined && turns <= 2);

/** How long a quest's time limit leaves the party, in the game's time or in turns; nearly out, it stands out. */
export function QuestTimeLeft({ left }: { left: StoryTimeLeft }) {
  const { t } = useTranslation();
  const hours = left.minutes === undefined ? undefined : Math.ceil(left.minutes / 60);
  const days = Math.floor((hours ?? 0) / 24);
  const time =
    hours === undefined
      ? undefined
      : hours === 0
        ? t("game.quests.left.none")
        : days && hours % 24
          ? t("game.quests.left.both", { days, hours: hours % 24 })
          : days
            ? t("game.quests.left.days", { count: days })
            : t("game.quests.left.hours", { count: hours });
  const turns = left.turns === undefined ? undefined : t("game.quests.left.turns", { count: left.turns });
  return (
    <span className={cn("inline-flex items-center gap-1", isShort(left) && "text-amber-200")}>
      <Hourglass size={12} aria-hidden="true" />
      {[time, turns].filter(Boolean).join(" · ")}
    </span>
  );
}

/** The journal's quest log: what the story has open for the party, and what is over. The Game Master's thread tags fill
 *  it (shared story-plot.ts); the player picks the one shown over the map. */
export function QuestLog({ chatId, turnKey }: { chatId: string; turnKey: string | null }) {
  const { t } = useTranslation();
  const client = useQueryClient();
  const updateMetadata = useUpdateChatMetadata({ serialize: true });
  const { data } = useStoryQuests(chatId, turnKey);
  if (!data) return null;
  const follow = (name: string) =>
    updateMetadata.mutate(
      { id: chatId, gameQuestFollowed: name },
      { onSuccess: () => client.invalidateQueries({ queryKey: ["game-company", chatId, "quests"] }) },
    );
  const open = (quest: StoryQuest) => {
    const followed = quest.name === data.followed;
    return (
      <li key={quest.name} className={cn(row, followed && "border-white/20")}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <b className="text-white/85">{quest.name}</b>
            {quest.main ? <span className="ml-2 text-white/50">{t("game.quests.main")}</span> : null}
          </div>
          <button
            type="button"
            aria-pressed={followed}
            onClick={() => follow(quest.name)}
            className="ov-hit-y flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[0.625rem] text-white/60 hover:bg-white/10 hover:text-white"
          >
            <Star size={12} aria-hidden="true" className={followed ? "fill-current" : undefined} />
            {t(followed ? "game.quests.followed" : "game.quests.follow")}
          </button>
        </div>
        <p className="mt-1 text-white/85">{quest.goal}</p>
        {quest.note ? <p className="mt-1">{quest.note}</p> : null}
        <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-white/50">
          {quest.from ? (
            <span className="inline-flex items-center gap-1">
              <User size={12} aria-hidden="true" />
              {t("game.quests.from", { name: quest.from })}
            </span>
          ) : null}
          {quest.where ? (
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} aria-hidden="true" />
              {quest.where}
            </span>
          ) : null}
          {quest.time ? (
            <span className="inline-flex items-center gap-1">
              <Hourglass size={12} aria-hidden="true" />
              {t(`game.quests.time.${quest.time}`)}
            </span>
          ) : null}
          {quest.left ? <QuestTimeLeft left={quest.left} /> : null}
        </p>
      </li>
    );
  };
  const over = (quest: StoryQuestEnded, index: number) => {
    const Icon = quest.outcome === "done" ? CircleCheck : CircleX;
    return (
      <li key={`${quest.name}:${index}`} className={cn(row, "flex items-start gap-2")}>
        <Icon size={14} aria-label={t(`game.quests.${quest.outcome}`)} className="mt-0.5 shrink-0" />
        <span>
          <b className="text-white/70">{quest.name}</b>
          {quest.note ? <span className="block text-white/50">{quest.note}</span> : null}
        </span>
      </li>
    );
  };
  return (
    <div className="flex flex-col gap-4">
      {data.open.length ? (
        <ul className="flex flex-col gap-2">{data.open.map(open)}</ul>
      ) : (
        <p className="py-4 text-center text-xs text-white/50">{t("game.quests.none")}</p>
      )}
      {data.ended.length ? (
        <section className="flex flex-col gap-2">
          <h3 className="text-[0.625rem] font-semibold uppercase tracking-wide text-white/50">
            {t("game.quests.over")}
          </h3>
          <ul className="flex flex-col gap-2">{data.ended.map(over)}</ul>
        </section>
      ) : null}
    </div>
  );
}
