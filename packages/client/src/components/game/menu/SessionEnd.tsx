import { Fragment, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { SessionSummary } from "@marinara-engine/shared";
import { usePartySpriteSheets } from "../PartySpriteArt";
import { useOverlayFocus } from "../../../hooks/use-overlay-focus";
import { useBackDismiss } from "../../../hooks/use-back-dismiss";
import { takesLetterKeys } from "../../../lib/keyboard-shortcuts";
import { isAnyLayerOpen } from "../../../lib/layer-stack";
import type { GameMenuMember } from "./game-menu-types";
import { MemberPortrait } from "./PartyFigure";
import { Key } from "./parts";

/** A finished session over the scene: what happened, what each member went through, and the way on. */
export function SessionEnd({
  summary,
  members,
  starting,
  onStart,
  onReplay,
  onClose,
}: {
  summary: SessionSummary;
  members: GameMenuMember[];
  starting: boolean;
  onStart: () => void;
  onReplay: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  const sheets = usePartySpriteSheets();
  useOverlayFocus(root, { initialFocus: ".is-primary" });
  useBackDismiss(true, onClose);
  const latest = useRef({ onReplay, onClose });
  latest.current = { onReplay, onClose };
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      if (takesLetterKeys(event.target) || isAnyLayerOpen()) return;
      const run =
        event.key === "Escape"
          ? latest.current.onClose
          : event.key.toLowerCase() === "v"
            ? latest.current.onReplay
            : null;
      if (!run) return;
      event.preventDefault();
      event.stopPropagation();
      run();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);
  const moments = summary.characterMoments ?? [];
  /** The first moment told about a member, by their first name. */
  const momentOf = (name: string) => moments.find((each) => each.includes(name.split(" ")[0]!));
  const told = new Set(members.map((member) => momentOf(member.name)));
  const lists = [
    ["discoveries", summary.keyDiscoveries],
    ["moments", moments.filter((each) => !told.has(each))],
    ["people", summary.npcUpdates],
  ] as const;
  const title = t("game.sessionEnd.title", { number: summary.sessionNumber });
  return (
    <div className="gm-root">
      <div
        ref={root}
        className="gm gm-sessionend"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-component="GameSessionEnd"
        data-chat-floating-panel=""
      >
        <h2>{title}</h2>
        <div className="gm-window gm-sessionend__story">
          <h3>{t("game.sessionEnd.summary")}</h3>
          <p>{summary.summary}</p>
          {summary.resumePoint ? (
            <>
              <h3>{t("game.sessionEnd.next")}</h3>
              <p>{summary.resumePoint}</p>
            </>
          ) : null}
          {lists.map(([key, list]) =>
            list?.length ? (
              <Fragment key={key}>
                <h3>{t(`game.sessionEnd.${key}`)}</h3>
                <ul>
                  {list.map((each) => (
                    <li key={each}>{each}</li>
                  ))}
                </ul>
              </Fragment>
            ) : null,
          )}
        </div>
        <div className="gm-window gm-sessionend__party">
          <h3>{t("game.sessionEnd.party")}</h3>
          <ul>
            {members.map((member, index) => (
              <li key={member.id}>
                <MemberPortrait member={member} sheet={sheets?.[index]} />
                <div>
                  <b>{member.name}</b>
                  {momentOf(member.name) ? <p>{momentOf(member.name)}</p> : null}
                </div>
              </li>
            ))}
          </ul>
          {summary.partyDynamics ? <p>{summary.partyDynamics}</p> : null}
        </div>
        <div className="gm-actions">
          <button type="button" className="gm-button is-primary" disabled={starting} onClick={onStart}>
            {t("game.sessionEnd.start", { number: summary.sessionNumber + 1 })}
            <Key name="Enter" />
          </button>
          <button type="button" className="gm-button" onClick={onReplay}>
            {t("game.sessionEnd.replay")}
            <Key name="V" />
          </button>
          <button type="button" className="gm-button" onClick={onClose}>
            {t("game.sessionEnd.close")}
            <Key name="Esc" />
          </button>
        </div>
      </div>
    </div>
  );
}
