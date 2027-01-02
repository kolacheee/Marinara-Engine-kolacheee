import { Cake, ChevronLeft, ChevronRight, PartyPopper } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useGameCalendar } from "../../hooks/use-game-company";
import { cn } from "../../lib/utils";

const turn = "ov-hit-y rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white";

/** The journal's calendar: a month of the game's world, with its festivals and the birthdays of the people the party
 *  knows (shared world/calendar.ts). */
export function GameCalendar({ chatId, turnKey }: { chatId: string; turnKey: string | null }) {
  const { t, i18n } = useTranslation();
  const [ahead, setAhead] = useState(0);
  const { data } = useGameCalendar(chatId, turnKey, ahead);
  if (!data) return null;
  const on = new Map(data.days.map((each) => [each.day, each]));
  const season = t(`game.calendar.season.${data.season}`);
  // January 1 2024 was a Monday
  const weekday = new Intl.DateTimeFormat(i18n.language, { weekday: "short", timeZone: "UTC" });
  const cells = Array.from({ length: data.to - data.from + 1 }, (_, index) => data.from + index);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          className={turn}
          aria-label={t("game.calendar.before")}
          onClick={() => setAhead(ahead - 1)}
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <h3 className="text-sm font-semibold text-white/85" aria-live="polite">
          {data.month ? t("game.calendar.month", { month: data.month, season }) : season}
        </h3>
        <button
          type="button"
          className={turn}
          aria-label={t("game.calendar.after")}
          onClick={() => setAhead(ahead + 1)}
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
      <ol className="grid grid-cols-7 gap-1 sm:grid-cols-10">
        {cells.map((day, index) => {
          const what = on.get(day);
          const names = [
            ...(what?.festivals ?? []).map((feast) => feast.name),
            ...(what?.birthdays ?? []).map((name) => t("game.calendar.birthday", { name })),
          ];
          return (
            <li
              key={day}
              title={names.join(", ") || undefined}
              aria-current={day === data.today ? "date" : undefined}
              className={cn(
                "flex min-h-11 flex-col items-center justify-between gap-0.5 rounded-md border border-white/5 bg-white/3 py-1 text-xs text-white/70",
                day < data.today && "text-white/35",
                names.length && "border-white/20 bg-white/8",
                day === data.today && "border-[var(--primary)] text-white",
              )}
            >
              {data.weekday === undefined ? null : (
                <span className="text-[0.625rem] leading-none text-white/45">
                  {weekday.format(Date.UTC(2024, 0, 1 + ((data.weekday + index) % 7)))}
                </span>
              )}
              {index + 1}
              <span className="flex h-3 gap-0.5 text-amber-200" aria-hidden="true">
                {what?.festivals.length ? <PartyPopper size={12} /> : null}
                {what?.birthdays.length ? <Cake size={12} /> : null}
              </span>
            </li>
          );
        })}
      </ol>
      {data.days.length ? (
        <ul className="flex flex-col gap-2 text-xs text-white/70">
          {data.days.flatMap((each) => [
            ...each.festivals.map((feast) => (
              <li key={`${each.day}:${feast.name}`} className="flex items-start gap-2">
                <PartyPopper size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-amber-200" />
                <span>
                  <b className="text-white/85">
                    {t("game.calendar.entry", { day: each.day - data.from + 1, what: feast.name })}
                  </b>
                  <span className="block text-white/50 first-letter:uppercase">
                    {feast.away ? `${feast.away}: ${feast.what}` : feast.what}
                  </span>
                </span>
              </li>
            )),
            ...each.birthdays.map((name) => (
              <li key={`${each.day}:${name}`} className="flex items-start gap-2">
                <Cake size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-amber-200" />
                <b className="text-white/85">
                  {t("game.calendar.entry", {
                    day: each.day - data.from + 1,
                    what: t("game.calendar.birthday", { name }),
                  })}
                </b>
              </li>
            )),
          ])}
        </ul>
      ) : (
        <p className="py-2 text-center text-xs text-white/50">{t("game.calendar.none")}</p>
      )}
    </div>
  );
}
