// Build mode, steps 2 and 3 (owner 2027-01-02): the panel beside the 3D view while the player moves, turns, sells and
// buys the pieces of a building the party owns, furnishes a room, and paints it or lays a floor. The 3D town does the
// picking and moving; this panel holds the buttons, the prices and why a change was refused.
import { useState } from "react";
import {
  BUILDING_CATALOGUE,
  BUILDING_CATALOGUE_GROUPS,
  BUILDING_FLOORS,
  BUILDING_FLOOR_DAYS_PER_CELL,
  BUILDING_PAINTS,
  BUILDING_PAINT_DAYS_PER_CELL,
  BUILDING_PIECE_QUALITIES,
  BUILDING_PIECE_QUALITY_SPECS,
  buildingCataloguePiece,
  buildingPiecePrice,
  buildingPieceMendPrice,
  BUILDING_YARD,
  BUILDING_YARD_MOST,
  buildingYardPrice,
  type BuildingYardPiece,
  worldHomeSaid,
  type BuildingCatalogueGroup,
  type BuildingPieceQuality,
  type BuildingWallChange,
  BUILDING_WALL_SPECS,
} from "@marinara-engine/shared";
import { useSettingWords } from "../../hooks/use-setting-words";
import type { Hd2dBuildState, Hd2dTownApi } from "../../lib/hd2d/town-scene";

export function Hd2dBuildPanel({
  state,
  busy,
  build,
  furnish,
  currency,
  onSave,
  onWalls,
  pending,
}: {
  state: Hd2dBuildState;
  busy: boolean;
  build: Hd2dTownApi["build"] | undefined;
  /** A day's food here and the best woodworker posted here (from the company view). */
  furnish: { dayFood: number; woodworking: number } | undefined;
  currency: Parameters<typeof worldHomeSaid>[1];
  onSave: () => void;
  /** Step 5: starts builders on a wall (they take days; paid now). */
  onWalls: (change: BuildingWallChange) => void;
  /** Walls the builders are still at in this building. */
  pending: number;
}) {
  const { t } = useSettingWords();
  const labelOf = (kind: string) => build?.label(kind) ?? kind;
  const [group, setGroup] = useState<BuildingCatalogueGroup>("beds");
  const [type, setType] = useState("bed");
  const [quality, setQuality] = useState<BuildingPieceQuality>("plain");
  const [yardKind, setYardKind] = useState<BuildingYardPiece>("yardbench");
  const picked = state.selected;
  const room = state.room;
  const food = furnish?.dayFood ?? 0;
  const priceOf = (kind: string, q: BuildingPieceQuality) => {
    const c = buildingCataloguePiece(kind);
    return c && food ? buildingPiecePrice(c.type, c.w, c.h, q, food) : 0;
  };
  const said = (n: number) => worldHomeSaid(n, currency);
  const bill = state.bought.reduce((n, b) => n + priceOf(b.type, b.quality), 0);
  // yard pieces added since build mode opened (those taken away give half back at saving)
  const yardLeft = [...state.yardStart];
  const yardNew = state.yard.filter((k) => { const i = yardLeft.indexOf(k); if (i >= 0) { yardLeft.splice(i, 1); return false; } return true; });
  const yardBill = food ? yardNew.reduce((n, k) => n + (k in BUILDING_YARD ? buildingYardPrice(k as BuildingYardPiece, food) : 0), 0) : 0;
  const mendBill = food ? state.mended.reduce((n, m) => n + buildingPieceMendPrice(m.type, m.w, m.h, m.made, food), 0) : 0;
  const inGroup = BUILDING_CATALOGUE.filter((p) => p.group === group);
  const row = { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" } as const;
  return (
    <div
      className="gm-skin gm-window gm-card gm-doorcard gm-roomspanel gm-buildpanel"
      data-component="Hd2dTownView.Build"
      role="dialog"
      aria-label={t("game.town3d.build.title")}
    >
      <h3>{t("game.town3d.build.title")}</h3>
      <p className="gm-muted">{t("game.town3d.build.help")}</p>
      <p>
        {picked ? t("game.town3d.build.picked", { name: picked.label }) : t("game.town3d.build.nothing")}
        {picked?.flair ? ` ${t("game.town3d.build.flair", { name: picked.flair })}` : ""}
        {picked?.broken ? ` ${t("game.town3d.build.broken")}` : ""}
      </p>
      {state.why ? <p className="gm-muted">{t(`game.town3d.build.why.${state.why}`)}</p> : null}
      <div style={row}>
        <button type="button" className="gm-button is-small" disabled={!picked || busy} onClick={() => build?.turn()}>
          {t("game.town3d.build.turn")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!picked || busy} onClick={() => build?.sell()}>
          {t("game.town3d.build.sell")}
        </button>
        {picked?.broken ? (
          <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.mend()}>
            {t("game.town3d.build.mend", {
              price: said(food ? buildingPieceMendPrice(picked.type, picked.w, picked.h, picked.made ?? undefined, food) : 0),
            })}
          </button>
        ) : null}
        <button type="button" className="gm-button is-small" disabled={!picked || busy} onClick={() => build?.carry(1)}>
          {t("game.town3d.build.upstairs")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!picked || busy} onClick={() => build?.carry(-1)}>
          {t("game.town3d.build.downstairs")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!state.undo || busy} onClick={() => build?.undo()}>
          {t("game.town3d.build.undo")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!state.redo || busy} onClick={() => build?.redo()}>
          {t("game.town3d.build.redo")}
        </button>
      </div>

      <h4>{t("game.town3d.build.buyTitle")}</h4>
      <div style={row}>
        <select
          className="gm-select"
          aria-label={t("game.town3d.build.group")}
          value={group}
          onChange={(e) => {
            const next = e.target.value as BuildingCatalogueGroup;
            setGroup(next);
            setType(BUILDING_CATALOGUE.find((p) => p.group === next)?.type ?? "");
          }}
        >
          {BUILDING_CATALOGUE_GROUPS.map((g) => (
            <option key={g} value={g}>
              {t(`game.town3d.build.groups.${g}`)}
            </option>
          ))}
        </select>
        <select
          className="gm-select"
          aria-label={t("game.town3d.build.piece")}
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {inGroup.map((p) => (
            <option key={p.type} value={p.type}>
              {labelOf(p.type)}
            </option>
          ))}
        </select>
        <select
          className="gm-select"
          aria-label={t("game.town3d.build.quality")}
          value={quality}
          onChange={(e) => setQuality(e.target.value as BuildingPieceQuality)}
        >
          {BUILDING_PIECE_QUALITIES.map((q) => (
            <option key={q} value={q} disabled={(furnish?.woodworking ?? 0) < BUILDING_PIECE_QUALITY_SPECS[q].woodworking}>
              {t(`game.town3d.build.qualities.${q}`)}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="gm-button is-small"
          disabled={busy || !room || !type}
          onClick={() => build?.buy(type, quality)}
        >
          {t("game.town3d.build.buy", { price: said(priceOf(type, quality)) })}
        </button>
      </div>
      {quality === "plain" && (furnish?.woodworking ?? 0) < BUILDING_PIECE_QUALITY_SPECS.fine.woodworking ? (
        <p className="gm-muted">{t("game.town3d.build.qualityHelp")}</p>
      ) : null}

      {room ? (
        <>
          <h4>{t("game.town3d.build.roomTitle", { name: room.name })}</h4>
          <div style={row}>
            <button
              type="button"
              className="gm-button is-small"
              disabled={busy || !room.wants.length}
              onClick={() => build?.furnish()}
            >
              {room.wants.length
                ? t("game.town3d.build.furnish", {
                    pieces: room.wants.map(labelOf).join(", "),
                    price: said(room.wants.reduce((n, w) => n + priceOf(w, "plain"), 0)),
                  })
                : t("game.town3d.build.furnished")}
            </button>
          </div>
          <div style={row} role="group" aria-label={t("game.town3d.build.paint")}>
            <span>{t("game.town3d.build.paint")}</span>
            {(Object.entries(BUILDING_PAINTS) as Array<[string, string]>).map(([name, hex]) => (
              <button
                key={name}
                type="button"
                className="gm-button is-small"
                aria-pressed={room.paint === name}
                title={t(`game.town3d.build.paints.${name}`)}
                aria-label={t(`game.town3d.build.paints.${name}`)}
                disabled={busy}
                onClick={() => build?.paint(room.paint === name ? null : name)}
                style={{ background: hex, width: 24, height: 24, padding: 0, outline: room.paint === name ? "2px solid currentColor" : undefined }}
              />
            ))}
            <span className="gm-muted">
              {t("game.town3d.build.each", { price: said(Math.ceil(room.cells * BUILDING_PAINT_DAYS_PER_CELL * food)) })}
            </span>
          </div>
          <div style={row}>
            <label>
              {t("game.town3d.build.floor")}{" "}
              <select
                className="gm-select"
                value={room.floor ?? ""}
                disabled={busy}
                onChange={(e) => build?.floor(e.target.value || null)}
              >
                <option value="">{t("game.town3d.build.floors.none")}</option>
                {BUILDING_FLOORS.map((f) => (
                  <option key={f} value={f}>
                    {t(`game.town3d.build.floors.${f}`)}
                  </option>
                ))}
              </select>
            </label>
            <span className="gm-muted">
              {t("game.town3d.build.each", { price: said(Math.ceil(room.cells * BUILDING_FLOOR_DAYS_PER_CELL * food)) })}
            </span>
          </div>
          <h4>{t("game.town3d.build.wallsTitle")}</h4>
          <div style={row}>
            {room.split ? (
              <button
                type="button"
                className="gm-button is-small"
                style={{ whiteSpace: "normal", textAlign: "left", maxWidth: "100%" }}
                disabled={busy}
                onClick={() => room.split && onWalls({ f: room.f, op: "split", room: room.id, ...room.split })}
              >
                {t("game.town3d.build.split", {
                  price: said(Math.ceil(BUILDING_WALL_SPECS.split.days * food)),
                  count: BUILDING_WALL_SPECS.split.building,
                })}
              </button>
            ) : null}
            {room.joins.map((o) => (
              <button
                key={o.id}
                type="button"
                className="gm-button is-small"
                style={{ whiteSpace: "normal", textAlign: "left", maxWidth: "100%" }}
                disabled={busy}
                onClick={() => onWalls({ f: room.f, op: "merge", a: room.id, b: o.id })}
              >
                {t("game.town3d.build.join", {
                  name: o.name,
                  price: said(Math.ceil(BUILDING_WALL_SPECS.merge.days * food)),
                  count: BUILDING_WALL_SPECS.merge.building,
                })}
              </button>
            ))}
            {!room.split && !room.joins.length ? <span className="gm-muted">{t("game.town3d.build.noWalls")}</span> : null}
          </div>
          {pending ? <p className="gm-muted">{t("game.town3d.build.building", { count: pending })}</p> : null}
        </>
      ) : null}

      <h4>{t("game.town3d.build.yardTitle")}</h4>
      <p className="gm-muted">{t("game.town3d.build.yardHelp")}</p>
      <div style={row}>
        {state.yard.map((kind, i) => (
          <button key={`${kind}-${i}`} type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.yardDrop(i)}>
            {t("game.town3d.build.yardDrop", { name: t(`game.town3d.build.yards.${kind}`) })}
          </button>
        ))}
        {!state.yard.length ? <span className="gm-muted">{t("game.town3d.build.yardNone")}</span> : null}
      </div>
      <div style={row}>
        <select
          className="gm-select"
          aria-label={t("game.town3d.build.yardTitle")}
          value={yardKind}
          onChange={(e) => setYardKind(e.target.value as BuildingYardPiece)}
        >
          {(Object.keys(BUILDING_YARD) as BuildingYardPiece[]).map((k) => (
            <option key={k} value={k}>
              {t(`game.town3d.build.yards.${k}`)}
              {food ? ` (${said(buildingYardPrice(k, food))})` : ""}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="gm-button is-small"
          disabled={busy || state.yard.length >= BUILDING_YARD_MOST}
          onClick={() => build?.yardAdd(yardKind)}
        >
          {t("game.town3d.build.yardAdd")}
        </button>
      </div>

      {state.bought.length ? (
        <p className="gm-muted">{t("game.town3d.build.bill", { count: state.bought.length, price: said(bill) })}</p>
      ) : null}
      {yardNew.length ? (
        <p className="gm-muted">{t("game.town3d.build.yardBill", { count: yardNew.length, price: said(yardBill) })}</p>
      ) : null}
      {state.mended.length ? (
        <p className="gm-muted">{t("game.town3d.build.mendBill", { count: state.mended.length, price: said(mendBill) })}</p>
      ) : null}
      {state.sold ? <p className="gm-muted">{t("game.town3d.build.sold", { count: state.sold })}</p> : null}
      <div style={row}>
        <button type="button" className="gm-button is-small" disabled={busy} onClick={onSave}>
          {t("game.town3d.build.save")}
        </button>
        <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.stop(false)}>
          {t("game.town3d.build.cancel")}
        </button>
      </div>
    </div>
  );
}
