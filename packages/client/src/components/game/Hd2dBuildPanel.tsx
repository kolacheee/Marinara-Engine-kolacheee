// Build mode, step 2 (owner 2027-01-02): the panel beside the 3D view while the player moves, turns and sells the pieces
// of a building the party owns. The 3D town does the picking and moving; this panel holds the buttons and says why a
// move was refused.
import { useSettingWords } from "../../hooks/use-setting-words";
import type { Hd2dBuildState } from "../../lib/hd2d/town-scene";

export function Hd2dBuildPanel({
  state,
  busy,
  onTurn,
  onSell,
  onUndo,
  onRedo,
  onSave,
  onCancel,
}: {
  state: Hd2dBuildState;
  busy: boolean;
  onTurn: () => void;
  onSell: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const { t } = useSettingWords();
  const picked = state.selected;
  return (
    <div
      className="gm-skin gm-window gm-card gm-doorcard gm-roomspanel"
      data-component="Hd2dTownView.Build"
      role="dialog"
      aria-label={t("game.town3d.build.title")}
    >
      <h3>{t("game.town3d.build.title")}</h3>
      <p className="gm-muted">{t("game.town3d.build.help")}</p>
      <p>
        {picked ? t("game.town3d.build.picked", { name: picked.label }) : t("game.town3d.build.nothing")}
        {picked?.flair ? ` ${t("game.town3d.build.flair", { name: picked.flair })}` : ""}
      </p>
      {state.why ? <p className="gm-muted">{t(`game.town3d.build.why.${state.why}`)}</p> : null}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        <button type="button" className="gm-button is-small" disabled={!picked || busy} onClick={onTurn}>
          {t("game.town3d.build.turn")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!picked || busy} onClick={onSell}>
          {t("game.town3d.build.sell")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!state.undo || busy} onClick={onUndo}>
          {t("game.town3d.build.undo")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!state.redo || busy} onClick={onRedo}>
          {t("game.town3d.build.redo")}
        </button>
      </div>
      {state.sold ? <p className="gm-muted">{t("game.town3d.build.sold", { count: state.sold })}</p> : null}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        <button type="button" className="gm-button is-small" disabled={busy} onClick={onSave}>
          {t("game.town3d.build.save")}
        </button>
        <button type="button" className="gm-button is-small" disabled={busy} onClick={onCancel}>
          {t("game.town3d.build.cancel")}
        </button>
      </div>
    </div>
  );
}
