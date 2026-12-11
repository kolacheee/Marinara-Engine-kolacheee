// ──────────────────────────────────────────────
// UI overhaul: the Trackers button beside Chat settings (QC panel 7, owner call 10)
//
// A Roleplay chat with its agents on shows a labelled "Trackers" button next to Chat settings on every device. It is
// the one place that shows or hides the chat's Tracker panel; Chat settings' Quick switch and the dice in its header
// did the same and are gone in the new layout. On a phone, the top bar has room for its icon only (named
// "Trackers" for screen readers and in its tooltip), in the place Game chats keep their pane button.
// ──────────────────────────────────────────────
import { useTranslation as useUiTranslation } from "react-i18next";
import { cn } from "../../lib/utils";
import { parseChatMetadata } from "../../lib/chat-display";
import { setChatTrackerPanelShown, useChatTrackerPanelShown } from "../../lib/tracker-panel-surface";
import { TRACKER_PANEL_BUBBLE_ID, useFloatingWindowStore } from "../../stores/floating-window.store";
import { TrackerPanelIcon } from "../ui/TrackerPanelIcon";

type ChatLike = { id: string; mode?: string; metadata?: unknown };

/** The chats that have a Tracker panel: Roleplay with its agents (or Advanced Memory) on, as Chat settings decides. */
export function trackersButtonShown(chat: ChatLike | undefined): boolean {
  if (chat?.mode !== "roleplay") return false;
  const meta = parseChatMetadata(chat.metadata);
  return meta.enableAgents === true || meta.advancedMemory?.enabled === true;
}

export function TrackersButton({
  chatId,
  touch = false,
  showLabel = !touch,
}: {
  chatId: string;
  /** The phone and upright-tablet top bar (ovm-icon-btn). */
  touch?: boolean;
  /** The word beside the icon; a phone's bar has room for the icon only. */
  showLabel?: boolean;
}) {
  const { t: localizeUi } = useUiTranslation();
  const shown = useChatTrackerPanelShown();
  const label = localizeUi("ui.overhaul.trackersbutton.label");
  const title = localizeUi(shown ? "ui.overhaul.trackersbutton.hide" : "ui.overhaul.trackersbutton.show");
  return (
    <button
      type="button"
      className={cn(
        touch ? "ovm-icon-btn" : "ov-text-btn",
        "ov-trackers-btn",
        showLabel && "has-label",
        shown && "is-on",
      )}
      aria-pressed={shown}
      aria-label={label}
      title={title}
      data-tracker-panel-toggle="topbar"
      data-window-opener={TRACKER_PANEL_BUBBLE_ID}
      onClick={() => {
        setChatTrackerPanelShown(chatId, !shown);
        // On a phone or tablet the panel is a sheet opened from the scene strip; turned on from here it opens at once,
        // so one tap shows the trackers (the strip then opens and closes it).
        if (!shown && touch)
          useFloatingWindowStore.getState().openWindow(TRACKER_PANEL_BUBBLE_ID, null, { focus: false });
      }}
    >
      <TrackerPanelIcon size={touch ? 22 : 15} aria-hidden="true" />
      {showLabel ? <span>{label}</span> : null}
    </button>
  );
}
