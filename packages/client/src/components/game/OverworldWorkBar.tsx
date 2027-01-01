import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { useOverworldWorkStore } from "../../stores/overworld-work.store";
import { GAME_SECTION_CLASS } from "../../lib/chat-widget-colors";
import { cn } from "../../lib/utils";

/** The work under way (a hunt, a craft, research), its time left and a way to stop it. It floats over the map and
 *  the game menu alike, so the player can look through the menus while the work runs. */
export function OverworldWorkBar() {
  const { t } = useTranslation();
  const job = useOverworldWorkStore((state) => state.job);
  const stop = useOverworldWorkStore((state) => state.stop);
  if (!job) return null;
  const left = Math.max(0, Math.ceil((job.ms - job.done) / 1000));
  const share = job.ms > 0 ? Math.min(100, (job.done / job.ms) * 100) : 100;
  // on the page itself, so it stays over the game menu (which lies over the map)
  return createPortal(
    <div
      className={cn(GAME_SECTION_CLASS, "gm-skin gm-window gm-work")}
      data-component="OverworldWorkBar"
      role="status"
      aria-live="polite"
    >
      <span className="gm-bar">
        <span>
          <em>{job.who ? t("game.work.by", { what: job.label, name: job.who }) : job.label}</em>
          <span>{t("game.work.left", { time: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` })}</span>
        </span>
        <i>
          <i style={{ width: `${share}%` }} />
        </i>
      </span>
      <button type="button" className="gm-button is-small" onClick={stop}>
        {t("game.work.stop")}
      </button>
    </div>,
    document.body,
  );
}
