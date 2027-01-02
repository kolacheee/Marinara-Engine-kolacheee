// Build mode (owner 2027-01-02, redone Sims-style the same day): a catalogue bar along the bottom of the 3D view, a top
// bar with the cost and Undo, Cancel and Save, a card for the room being worked on, and buttons floating over the piece
// that is selected. The 3D town does the picking, the held piece's green or red ghost and the placing.
import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpFromLine, Coins, Hammer, Heart, Move, Palette as PaletteIcon, RotateCw } from "lucide-react";
import {
  BUILDING_CATALOGUE,
  BUILDING_CATALOGUE_GROUPS,
  BUILDING_FLOORS,
  BUILDING_FLOOR_DAYS_PER_CELL,
  BUILDING_WALL_FINISHES,
  BUILDING_PAINT_DAYS_PER_CELL,
  BUILDING_PIECE_QUALITIES,
  BUILDING_PIECE_QUALITY_SPECS,
  buildingCataloguePiece,
  buildingPiecePrice,
  buildingPieceMendPrice,
  buildingPieceMovable,
  buildingPieceRefund,
  buildingPieceSellable,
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
import { holdRootFlag } from "../../lib/root-flags";
import type { Hd2dBuildState, Hd2dTownApi } from "../../lib/hd2d/town-scene";
import type { TintChannel } from "../../lib/hd2d/tint";

type Tab = "furniture" | "paint" | "walls" | "yard";
/** The palette's ready colours; "Custom colour" opens the system's colour picker for any other. */
const SWATCHES = [
  "#f4efe4", "#e6d3a8", "#d0a050", "#b0654a", "#8e3b46", "#7a2f2f", "#c8847a", "#9a6a8a",
  "#6b4f8a", "#3e4f7f", "#7f9fc0", "#2f6b6b", "#8aa07a", "#4f7a4a", "#6b4a30", "#44444a",
];

/** A row of ready colours, a custom picker and a button for the piece's own colour. */
function Palette({
  value,
  onPick,
  label,
  natural,
  disabled,
}: {
  value: string | null;
  onPick: (hex: string | null) => void;
  label: string;
  /** The text of the button that takes the colour away. */
  natural: string;
  disabled?: boolean;
}) {
  const { t } = useSettingWords();
  return (
    <div className="hd2d-build-palette" role="group" aria-label={label}>
      {SWATCHES.map((hex) => (
        <button
          key={hex}
          type="button"
          className={`hd2d-build-dot${value === hex ? " is-on" : ""}`}
          style={{ background: hex }}
          aria-pressed={value === hex}
          aria-label={hex}
          title={hex}
          disabled={disabled}
          onClick={() => onPick(hex)}
        />
      ))}
      <label className="hd2d-build-custom" title={t("game.town3d.build.customColour")}>
        <input
          type="color"
          value={value ?? "#c8a970"}
          disabled={disabled}
          aria-label={t("game.town3d.build.customColour")}
          onChange={(e) => onPick(e.target.value)}
        />
        <span>{t("game.town3d.build.customColour")}</span>
      </label>
      <button type="button" className="hd2d-build-pill" disabled={disabled || !value} onClick={() => onPick(null)}>
        {natural}
      </button>
    </div>
  );
}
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
  const [colouring, setColouring] = useState(false);
  // what the Color button colours on the paint tab: the walls or the floor, whichever row was used last
  // Esc in build mode closes the color popover first (the town view sends it; see town-scene.js)
  useEffect(() => {
    const onEsc = (e: Event) => {
      if (!colouring) return;
      e.preventDefault();
      setColouring(false);
    };
    window.addEventListener("hd2d-build-escape", onEsc);
    return () => window.removeEventListener("hd2d-build-escape", onEsc);
  }, [colouring]);
  const [paintTarget, setPaintTarget] = useState<"wall" | "floor">("wall");
  const [channel, setChannel] = useState<TintChannel>("fabric");
  // the party bar and key hints along the bottom are hidden while building, for more room to see (owner 2027-01-02)
  useEffect(() => holdRootFlag("data-mari-game-build"), []);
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
  // paint, wall finishes and floors, priced per room the way the company charges them (playtest 2027-01-02: left out)
  const paintBill = build?.roomCost(food) ?? 0;
  const total = bill + yardBill + mendBill + paintBill;
  // what the pieces sold so far bring back (into the company's stash, at saving)
  const refund = food
    ? (build?.soldPieces() ?? []).reduce((n, p) => n + (p.broken ? 0 : buildingPieceRefund(p.type, p.w, p.h, food)), 0)
    : 0;
  const changed = state.undo > 0 || state.yard.join() !== state.yardStart.join();
  const inGroup = BUILDING_CATALOGUE.filter((p) => p.group === group);
  const days = (n: number) => t("game.town3d.build.days", { count: n });
  const wallHex = room?.paint && room.paint.startsWith("#") ? room.paint : null;
  const colourTarget: "piece" | "wall" | "floor" | null =
    // on the Paint tab the Color button colors the room (playtest 2027-01-02: it colored the picked chair instead)
    tab === "paint" && room ? (paintTarget === "floor" && room.floor ? "floor" : "wall") : picked && !holding ? "piece" : null;
  const colourTitle =
    colourTarget === "piece"
      ? t("game.town3d.build.colourOf", { name: picked?.label ?? "" })
      : colourTarget === "floor"
        ? t("game.town3d.build.floorColour")
        : t("game.town3d.build.wallColour");
  // the palette closes when what it would colour changes (another piece, or the walls instead of the floor)
  const colourKey = colourTarget === "piece" ? `piece:${picked?.type}:${state.selAt ? 1 : 0}` : colourTarget;
  const openNext = useRef(false);
  useEffect(() => {
    setColouring(openNext.current);
    openNext.current = false;
  }, [colourKey]);
  // a piece is coloured one channel at a time: its frame, its fabric or its metal trim, as far as it has them
  const channels = colourTarget === "piece" && picked ? (build?.channels(picked.type) ?? []) : [];
  const ch: TintChannel | null = channels.includes(channel) ? channel : (channels[0] ?? null);
  const pieceTint = typeof picked?.tint === "string" ? { frame: picked.tint, fabric: picked.tint, fabric2: picked.tint } : (picked?.tint ?? {});
  const colourValue =
    colourTarget === "piece" ? (ch ? (pieceTint[ch] ?? null) : null) : colourTarget === "floor" ? (room?.floorTint ?? null) : wallHex;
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
          {state.sold ? ` · ${t("game.town3d.build.soldFor", { count: state.sold, price: said(refund) })}` : ""}
        </span>
        {(state.floors?.length ?? 0) > 1 ? (
          <span className="hd2d-build-floors" role="group" aria-label={t("game.town3d.build.floorPick")}>
            <button
              type="button"
              className="gm-button is-small"
              disabled={busy || state.floor <= (state.floors?.[0] ?? 0)}
              onClick={then(() => build?.goFloor(-1))}
            >
              {t("game.town3d.build.floorDown")}
            </button>
            <span>
              {state.floor === 0
                ? t("game.town3d.build.floorGround")
                : state.floor < 0
                  ? t("game.town3d.build.floorBasement")
                  : t("game.town3d.build.floorUpper", { n: state.floor })}
            </span>
            <button
              type="button"
              className="gm-button is-small"
              disabled={busy || state.floor >= (state.floors?.at(-1) ?? 0)}
              onClick={then(() => build?.goFloor(1))}
            >
              {t("game.town3d.build.floorUp")}
            </button>
          </span>
        ) : null}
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

      {/* a small row of icon buttons over the selected piece */}
      {picked && state.selAt && !holding ? (
        <div
          className={`hd2d-build-chips${state.selAt.y < 200 ? " is-below" : ""}`}
          // kept inside the view; shown under a piece near the top so it doesn't cover the place card and top bar
          style={{ left: `clamp(9rem, ${state.selAt.x}px, calc(100% - 9rem))`, top: state.selAt.y }}
          role="toolbar"
          aria-label={picked.label}
        >
          <span className="hd2d-build-chipname" title={[picked.broken ? t("game.town3d.build.broken") : "", picked.flair ? t("game.town3d.build.flair", { name: picked.flair }) : ""].filter(Boolean).join(" ") || undefined}>
            {picked.label}
            {picked.flair ? <Heart size={12} aria-hidden="true" /> : null}
          </span>
          <div className="hd2d-build-chiprow">
            <IconButton label={t("game.town3d.build.rotate")} disabled={busy} onClick={then(() => build?.turn())}>
              <RotateCw size={16} aria-hidden="true" />
            </IconButton>
            {buildingPieceMovable(picked.type) ? (
              <IconButton label={t("game.town3d.build.move")} disabled={busy} onClick={then(() => build?.lift())}>
                <Move size={16} aria-hidden="true" />
              </IconButton>
            ) : null}
            <IconButton
              label={t("game.town3d.build.colour")}
              pressed={colouring && colourTarget === "piece"}
              disabled={busy}
              onClick={() => {
                if (tab === "paint") {
                  openNext.current = true;
                  setTab("furniture");
                } else setColouring((on) => !on);
              }}
            >
              <PaletteIcon size={16} aria-hidden="true" />
            </IconButton>
            <IconButton label={t("game.town3d.build.upstairs")} disabled={busy} onClick={then(() => build?.carry(1))}>
              <ArrowUpFromLine size={16} aria-hidden="true" />
            </IconButton>
            <IconButton label={t("game.town3d.build.downstairs")} disabled={busy} onClick={then(() => build?.carry(-1))}>
              <ArrowDownToLine size={16} aria-hidden="true" />
            </IconButton>
            {picked.broken ? (
              <IconButton
                label={t("game.town3d.build.repair", {
                  price: said(food ? buildingPieceMendPrice(picked.type, picked.w, picked.h, picked.made ?? undefined, food) : 0),
                })}
                disabled={busy}
                onClick={then(() => build?.mend())}
              >
                <Hammer size={16} aria-hidden="true" />
              </IconButton>
            ) : null}
            {buildingPieceSellable(picked.type) ? (
              <IconButton
                label={
                  picked.fresh
                    ? t("game.town3d.build.sellNew")
                    : t("game.town3d.build.sellFor", { price: said(picked.broken || !food ? 0 : buildingPieceRefund(picked.type, picked.w, picked.h, food)) })
                }
                className="hd2d-build-sell"
                disabled={busy}
                onClick={then(() => build?.sell())}
              >
                <Coins size={16} aria-hidden="true" />
              </IconButton>
            ) : null}
          </div>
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
              <div className="hd2d-build-paint">
                <div className="hd2d-build-paintrow">
                  <span className="hd2d-build-rowname">
                    {t("game.town3d.build.walls")}
                    <span className="hd2d-build-price">{said(Math.ceil(room.cells * BUILDING_PAINT_DAYS_PER_CELL * food))}</span>
                  </span>
                  {[null, ...BUILDING_WALL_FINISHES].map((f) => {
                    const on = (room.wall ?? null) === f;
                    return (
                      <button
                        key={f ?? "none"}
                        type="button"
                        className={`hd2d-build-card is-tile${on ? " is-on" : ""}`}
                        aria-pressed={on}
                        disabled={busy}
                        onClick={() => {
                          setPaintTarget("wall");
                          build?.wall(f);
                        }}
                      >
                        <img className="hd2d-build-surface" alt="" src={build?.picture(f, wallHex)} />
                        <span className="hd2d-build-name">{t(`game.town3d.build.finishes.${f ?? "none"}`)}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="hd2d-build-paintrow">
                  <span className="hd2d-build-rowname">
                    {t("game.town3d.build.floor")}
                    <span className="hd2d-build-price">{said(Math.ceil(room.cells * BUILDING_FLOOR_DAYS_PER_CELL * food))}</span>
                  </span>
                  {[null, ...BUILDING_FLOORS].map((f) => {
                    const on = (room.floor ?? null) === f;
                    return (
                      <button
                        key={f ?? "none"}
                        type="button"
                        className={`hd2d-build-card is-tile${on ? " is-on" : ""}`}
                        aria-pressed={on}
                        disabled={busy}
                        onClick={() => {
                          setPaintTarget("floor");
                          build?.floor(f);
                        }}
                      >
                        {f ? (
                          <img className="hd2d-build-surface" alt="" src={build?.picture(f, room.floorTint)} />
                        ) : (
                          <span className="hd2d-build-surface is-none" />
                        )}
                        <span className="hd2d-build-name">{t(`game.town3d.build.floors.${f ?? "none"}`)}</span>
                      </button>
                    );
                  })}
                </div>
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
        {/* the Color button, bottom right: colours the selected piece, else the walls or floor on the paint tab */}
        <div className="hd2d-build-colour">
          {colouring && colourTarget ? (
            <div className="hd2d-build-colourpop" role="dialog" aria-label={colourTitle}>
              <strong>{colourTitle}</strong>
              {channels.length > 1 ? (
                <div className="hd2d-build-paintrow" role="group" aria-label={t("game.town3d.build.part")}>
                  {channels.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`hd2d-build-pill${ch === c ? " is-on" : ""}`}
                      aria-pressed={ch === c}
                      onClick={() => setChannel(c)}
                    >
                      <span className="hd2d-build-chdot" style={{ background: pieceTint[c] ?? "transparent" }} />
                      {t(`game.town3d.build.channels.${c}`)}
                    </button>
                  ))}
                </div>
              ) : null}
              <Palette
                value={colourValue}
                label={colourTitle}
                natural={colourTarget === "wall" ? t("game.town3d.build.noPaint") : t("game.town3d.build.naturalColour")}
                disabled={busy}
                onPick={(hex) =>
                  colourTarget === "piece"
                    ? ch && build?.tint(ch, hex)
                    : colourTarget === "wall"
                      ? build?.paint(hex)
                      : build?.floorTint(hex)
                }
              />
            </div>
          ) : null}
          <button
            type="button"
            className="gm-button is-small"
            aria-pressed={colouring}
            disabled={busy || !colourTarget}
            title={colourTarget ? undefined : t("game.town3d.build.colourNone")}
            onClick={() => setColouring((on) => !on)}
          >
            <PaletteIcon size={16} aria-hidden="true" />
            {t("game.town3d.build.colour")}
          </button>
        </div>
      </div>
    </div>
  );
}

/** A small square button with an icon; its name shows as a tooltip and is read out by screen readers. */
function IconButton({
  label,
  onClick,
  disabled,
  pressed,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  pressed?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={`hd2d-build-icon${className ? ` ${className}` : ""}`}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
