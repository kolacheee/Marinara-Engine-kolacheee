// Build mode (owner 2027-01-02, redone Sims-style the same day): a catalogue bar along the bottom of the 3D view, a top
// bar with the cost and Undo, Cancel and Save, a card for the room being worked on, and buttons floating over the piece
// that is selected. The 3D town does the picking, the held piece's green or red ghost and the placing.
import { useEffect, useState } from "react";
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

type Tab = "furniture" | "paint" | "walls" | "yard";
const TABS: Tab[] = ["furniture", "paint", "walls", "yard"];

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
  /** Starts builders on a wall (they take days; paid now). */
  onWalls: (change: BuildingWallChange) => void;
  /** Walls the builders are still working on in this building. */
  pending: number;
}) {
  const { t } = useSettingWords();
  const [tab, setTab] = useState<Tab>("furniture");
  const [group, setGroup] = useState<BuildingCatalogueGroup>("beds");
  const [quality, setQuality] = useState<BuildingPieceQuality>("plain");
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  useEffect(() => {
    // pictures of the setting's own furniture for the cards, drawn once when build mode opens
    const id = window.setTimeout(() => setThumbs(build?.thumbs(BUILDING_CATALOGUE.map((p) => p.type)) ?? {}), 50);
    return () => window.clearTimeout(id);
  }, [build]);

  const labelOf = (kind: string) => build?.label(kind) ?? kind;
  const picked = state.selected;
  const holding = state.holding;
  const room = state.room;
  const food = furnish?.dayFood ?? 0;
  const woodworking = furnish?.woodworking ?? 0;
  const said = (n: number) => worldHomeSaid(n, currency);
  const priceOf = (kind: string, q: BuildingPieceQuality) => {
    const c = buildingCataloguePiece(kind);
    return c && food ? buildingPiecePrice(c.type, c.w, c.h, q, food) : 0;
  };
  const bill = state.bought.reduce((n, b) => n + priceOf(b.type, b.quality), 0);
  // yard pieces added since build mode opened (removed ones are refunded at half price when saving)
  const yardLeft = [...state.yardStart];
  const yardNew = state.yard.filter((k) => {
    const i = yardLeft.indexOf(k);
    if (i >= 0) {
      yardLeft.splice(i, 1);
      return false;
    }
    return true;
  });
  const yardBill = food
    ? yardNew.reduce((n, k) => n + (k in BUILDING_YARD ? buildingYardPrice(k as BuildingYardPiece, food) : 0), 0)
    : 0;
  const mendBill = food
    ? state.mended.reduce((n, m) => n + buildingPieceMendPrice(m.type, m.w, m.h, m.made, food), 0)
    : 0;
  const paintBill = 0; // paint and floors are priced by the server per room; shown on each card
  const total = bill + yardBill + mendBill + paintBill;
  const changed = state.undo > 0 || state.yard.join() !== state.yardStart.join();
  const inGroup = BUILDING_CATALOGUE.filter((p) => p.group === group);
  const days = (n: number) => t("game.town3d.build.days", { count: n });
  // after a button press the keys (R to rotate, Esc to stop, Delete to sell) go back to the 3D view
  const then = (fn: () => unknown) => () => {
    fn();
    (document.activeElement as HTMLElement | null)?.blur?.();
  };

  return (
    <div className="gm-skin hd2d-build" data-component="Hd2dTownView.Build" aria-label={t("game.town3d.build.title")}>
      {/* top bar: cost, undo and redo, cancel and save */}
      <div className="hd2d-build-top" role="toolbar" aria-label={t("game.town3d.build.title")}>
        <strong className="hd2d-build-title">{t("game.town3d.build.title")}</strong>
        <span className="hd2d-build-cost">
          {total ? t("game.town3d.build.cost", { price: said(total) }) : t("game.town3d.build.noCost")}
          {state.sold ? ` · ${t("game.town3d.build.sold", { count: state.sold })}` : ""}
        </span>
        <button type="button" className="gm-button is-small" disabled={!state.undo || busy} onClick={() => build?.undo()}>
          {t("game.town3d.build.undo")}
        </button>
        <button type="button" className="gm-button is-small" disabled={!state.redo || busy} onClick={() => build?.redo()}>
          {t("game.town3d.build.redo")}
        </button>
        <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.stop(false)}>
          {t("game.town3d.build.cancel")}
        </button>
        <button type="button" className="gm-button is-small is-primary" disabled={busy || !changed} onClick={onSave}>
          {t("game.town3d.build.save")}
        </button>
      </div>

      {/* the room being worked on */}
      {room ? (
        <div className="hd2d-build-room">
          <strong>{room.name}</strong>
          <span className="gm-muted">
            {t("game.town3d.build.usedAs", { use: t(`game.town3d.rooms.uses.${room.use}`) })}
          </span>
          {room.wants.length ? (
            <>
              <span>{t("game.town3d.build.needs", { pieces: room.wants.map(labelOf).join(", ") })}</span>
              <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.furnish()}>
                {t("game.town3d.build.furnish", {
                  price: said(room.wants.reduce((n, w) => n + priceOf(w, "plain"), 0)),
                })}
              </button>
            </>
          ) : (
            <span className="gm-muted">{t("game.town3d.build.furnished")}</span>
          )}
          {pending ? <span className="gm-muted">{t("game.town3d.build.building", { count: pending })}</span> : null}
        </div>
      ) : null}

      {/* buttons over the selected piece */}
      {picked && state.selAt && !holding ? (
        <div className="hd2d-build-chips" style={{ left: state.selAt.x, top: state.selAt.y }} role="toolbar" aria-label={picked.label}>
          <div className="hd2d-build-chiprow">
            <strong>{picked.label}</strong>
            <button type="button" className="gm-button is-small" disabled={busy} onClick={then(() => build?.turn())}>
              {t("game.town3d.build.rotate")}
            </button>
            <button type="button" className="gm-button is-small" disabled={busy} onClick={then(() => build?.lift())}>
              {t("game.town3d.build.move")}
            </button>
            <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.carry(1)}>
              {t("game.town3d.build.upstairs")}
            </button>
            <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.carry(-1)}>
              {t("game.town3d.build.downstairs")}
            </button>
            {picked.broken ? (
              <button type="button" className="gm-button is-small" disabled={busy} onClick={() => build?.mend()}>
                {t("game.town3d.build.repair", {
                  price: said(food ? buildingPieceMendPrice(picked.type, picked.w, picked.h, picked.made ?? undefined, food) : 0),
                })}
              </button>
            ) : null}
            <button type="button" className="gm-button is-small hd2d-build-sell" disabled={busy} onClick={() => build?.sell()}>
              {t("game.town3d.build.sell")}
            </button>
          </div>
          {picked.broken ? <span className="gm-muted">{t("game.town3d.build.broken")}</span> : null}
          {picked.flair ? <span className="gm-muted">{t("game.town3d.build.flair", { name: picked.flair })}</span> : null}
        </div>
      ) : null}

      {/* placing a piece, or why the last change didn't work */}
      {holding || state.why ? (
        <div className="hd2d-build-hint" role="status">
          {holding ? (
            <>
              <span>
                {t(holding.move ? "game.town3d.build.moving" : "game.town3d.build.placing", { name: holding.label })}
              </span>
              {state.ghostWhy ? <span className="hd2d-build-why">{t(`game.town3d.build.why.${state.ghostWhy}`)}</span> : null}
              <button type="button" className="gm-button is-small" onClick={then(() => build?.turn())}>
                {t("game.town3d.build.rotate")}
              </button>
              <button type="button" className="gm-button is-small" onClick={then(() => build?.drop())}>
                {t(holding.move ? "game.town3d.build.cancelMove" : "game.town3d.build.stopPlacing")}
              </button>
            </>
          ) : (
            <span className="hd2d-build-why">{t(`game.town3d.build.why.${state.why}`)}</span>
          )}
        </div>
      ) : null}

      {/* catalogue bar */}
      <div className="hd2d-build-bar">
        <div className="hd2d-build-tabs" role="tablist" aria-label={t("game.town3d.build.title")}>
          {TABS.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              className={`hd2d-build-tab${tab === k ? " is-on" : ""}`}
              onClick={() => setTab(k)}
            >
              {t(`game.town3d.build.tabs.${k}`)}
            </button>
          ))}
        </div>
        <div className="hd2d-build-body" role="tabpanel">
          {tab === "furniture" ? (
            <>
              <div className="hd2d-build-pills">
                {BUILDING_CATALOGUE_GROUPS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`hd2d-build-pill${group === g ? " is-on" : ""}`}
                    aria-pressed={group === g}
                    onClick={() => setGroup(g)}
                  >
                    {t(`game.town3d.build.groups.${g}`)}
                  </button>
                ))}
                <span className="hd2d-build-gap" />
                <span className="gm-muted">{t("game.town3d.build.quality")}</span>
                {BUILDING_PIECE_QUALITIES.map((q) => {
                  const need = BUILDING_PIECE_QUALITY_SPECS[q].woodworking;
                  return (
                    <button
                      key={q}
                      type="button"
                      className={`hd2d-build-pill${quality === q ? " is-on" : ""}`}
                      aria-pressed={quality === q}
                      disabled={woodworking < need}
                      title={woodworking < need ? t("game.town3d.build.qualityLocked", { level: need }) : undefined}
                      onClick={() => setQuality(q)}
                    >
                      {t(`game.town3d.build.qualities.${q}`)}
                    </button>
                  );
                })}
              </div>
              <div className="hd2d-build-cards">
                {inGroup.map((p) => {
                  const on = !!holding && !holding.move && holding.type === p.type;
                  return (
                    <button
                      key={p.type}
                      type="button"
                      className={`hd2d-build-card${on ? " is-on" : ""}`}
                      aria-pressed={on}
                      disabled={busy}
                      onClick={then(() => (on ? build?.drop() : build?.hold(p.type, quality)))}
                    >
                      <span className="hd2d-build-thumb">
                        {thumbs[p.type] ? <img src={thumbs[p.type]} alt="" /> : null}
                      </span>
                      <span className="hd2d-build-name">{labelOf(p.type)}</span>
                      <span className="gm-muted">{t("game.town3d.build.size", { w: p.w, h: p.h })}</span>
                      <span className="hd2d-build-price">{said(priceOf(p.type, quality))}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : null}

          {tab === "paint" ? (
            room ? (
              <div className="hd2d-build-cards">
                {(Object.entries(BUILDING_PAINTS) as Array<[string, string]>).map(([name, hex]) => (
                  <button
                    key={name}
                    type="button"
                    className={`hd2d-build-card is-small${room.paint === name ? " is-on" : ""}`}
                    aria-pressed={room.paint === name}
                    disabled={busy}
                    onClick={() => build?.paint(room.paint === name ? null : name)}
                  >
                    <span className="hd2d-build-swatch" style={{ background: hex }} />
                    <span className="hd2d-build-name">{t(`game.town3d.build.paints.${name}`)}</span>
                    <span className="gm-muted">{t("game.town3d.build.wallPaint")}</span>
                    <span className="hd2d-build-price">{said(Math.ceil(room.cells * BUILDING_PAINT_DAYS_PER_CELL * food))}</span>
                  </button>
                ))}
                {[null, ...BUILDING_FLOORS].map((f) => (
                  <button
                    key={f ?? "none"}
                    type="button"
                    className={`hd2d-build-card is-small${(room.floor ?? null) === f ? " is-on" : ""}`}
                    aria-pressed={(room.floor ?? null) === f}
                    disabled={busy}
                    onClick={() => build?.floor(f)}
                  >
                    <span className={`hd2d-build-swatch is-floor is-${f ?? "none"}`} />
                    <span className="hd2d-build-name">{t(`game.town3d.build.floors.${f ?? "none"}`)}</span>
                    <span className="gm-muted">{t("game.town3d.build.floor")}</span>
                    <span className="hd2d-build-price">
                      {f ? said(Math.ceil(room.cells * BUILDING_FLOOR_DAYS_PER_CELL * food)) : ""}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="gm-muted">{t("game.town3d.build.noRoom")}</p>
            )
          ) : null}

          {tab === "walls" ? (
            room ? (
              <div className="hd2d-build-cards">
                {room.split ? (
                  <button
                    type="button"
                    className="hd2d-build-card is-wide"
                    disabled={busy}
                    onClick={() => room.split && onWalls({ f: room.f, op: "split", room: room.id, ...room.split })}
                  >
                    <span className="hd2d-build-name">{t("game.town3d.build.split")}</span>
                    <span className="gm-muted">{days(BUILDING_WALL_SPECS.split.building)}</span>
                    <span className="hd2d-build-price">{said(Math.ceil(BUILDING_WALL_SPECS.split.days * food))}</span>
                  </button>
                ) : null}
                {room.joins.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className="hd2d-build-card is-wide"
                    disabled={busy}
                    onClick={() => onWalls({ f: room.f, op: "merge", a: room.id, b: o.id })}
                  >
                    <span className="hd2d-build-name">{t("game.town3d.build.join", { name: o.name })}</span>
                    <span className="gm-muted">{days(BUILDING_WALL_SPECS.merge.building)}</span>
                    <span className="hd2d-build-price">{said(Math.ceil(BUILDING_WALL_SPECS.merge.days * food))}</span>
                  </button>
                ))}
                {!room.split && !room.joins.length ? <p className="gm-muted">{t("game.town3d.build.noWalls")}</p> : null}
              </div>
            ) : (
              <p className="gm-muted">{t("game.town3d.build.noRoom")}</p>
            )
          ) : null}

          {tab === "yard" ? (
            <>
              <div className="hd2d-build-pills">
                <span className="gm-muted">{t("game.town3d.build.yardHelp")}</span>
              </div>
              <div className="hd2d-build-cards">
                {(Object.keys(BUILDING_YARD) as BuildingYardPiece[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="hd2d-build-card is-wide"
                    disabled={busy || state.yard.length >= BUILDING_YARD_MOST}
                    title={state.yard.length >= BUILDING_YARD_MOST ? t("game.town3d.build.yardFull", { count: BUILDING_YARD_MOST }) : undefined}
                    onClick={() => build?.yardAdd(k)}
                  >
                    <span className="hd2d-build-name">{t(`game.town3d.build.yards.${k}`)}</span>
                    <span className="gm-muted">
                      {t("game.town3d.build.inYard", { count: state.yard.filter((y) => y === k).length })}
                    </span>
                    <span className="hd2d-build-price">{food ? said(buildingYardPrice(k, food)) : ""}</span>
                  </button>
                ))}
                <div className="hd2d-build-yardlist">
                  {state.yard.map((kind, i) => (
                    <button
                      key={`${kind}-${i}`}
                      type="button"
                      className="hd2d-build-pill"
                      disabled={busy}
                      aria-label={t("game.town3d.build.yardRemove", { name: t(`game.town3d.build.yards.${kind}`) })}
                      onClick={() => build?.yardDrop(i)}
                    >
                      {t(`game.town3d.build.yards.${kind}`)} ×
                    </button>
                  ))}
                  {!state.yard.length ? <span className="gm-muted">{t("game.town3d.build.yardNone")}</span> : null}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
