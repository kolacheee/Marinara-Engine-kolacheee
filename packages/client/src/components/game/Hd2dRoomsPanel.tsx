// Build mode, step 1 (owner 2027-01-02): the rooms of a building the party owns, each with its use, its name and what
// the use still needs. Furniture does not move yet; that comes with the later steps of the design.
import { useEffect, useRef, useState } from "react";
import {
  BUILDING_ROOM_NAME_MOST,
  BUILDING_ROOM_USES,
  buildingRoomMissing,
  buildingRoomUseOf,
  type BuildingRoomUse,
} from "@marinara-engine/shared";
import { useSettingWords } from "../../hooks/use-setting-words";
import type { Hd2dRoomHere } from "../../lib/hd2d/town-scene";

type Floors = { key: string; floors: Array<{ f: number; rooms: Hd2dRoomHere[] }> } | null;

export function Hd2dRoomsPanel({
  rooms,
  buildingId,
  layoutKey,
  busy,
  send,
  onClose,
}: {
  /** Reads the rooms from the 3D interior the party stands in. */
  rooms: () => Floors;
  buildingId: string | null;
  /** Changes when the saved layout changes, so the list is read again. */
  layoutKey: string;
  busy: boolean;
  send: (action: Record<string, unknown>) => void;
  onClose: () => void;
}) {
  const { t } = useSettingWords();
  const read = useRef(rooms);
  read.current = rooms;
  const [here, setHere] = useState<Floors>(() => rooms());
  const [names, setNames] = useState<Record<string, string>>({});
  useEffect(() => {
    // the interior takes the saved names a moment after the company view comes back
    const id = window.setTimeout(() => setHere(read.current()), 50);
    return () => window.clearTimeout(id);
  }, [layoutKey]);
  const floors = here?.floors.filter((floor) => floor.rooms.length) ?? [];
  const save = (room: Hd2dRoomHere, change: { use?: BuildingRoomUse | null; name?: string | null }) => {
    if (buildingId) send({ action: "room", buildingId, room: room.key, ...change });
  };
  return (
    <div
      className="gm-skin gm-window gm-card gm-doorcard gm-roomspanel"
      data-component="Hd2dTownView.Rooms"
      role="dialog"
      aria-label={t("game.town3d.rooms.title")}
    >
      <h3>{t("game.town3d.rooms.title")}</h3>
      <p className="gm-muted">{t("game.town3d.rooms.help")}</p>
      {!buildingId || !floors.length ? <p className="gm-muted">{t("game.town3d.rooms.none")}</p> : null}
      {floors.map((floor) => (
        <div key={floor.f}>
          {floors.length > 1 ? (
            <h4>
              {floor.f < 0
                ? t("game.town3d.rooms.below", { count: -floor.f })
                : floor.f === 0
                  ? t("game.town3d.rooms.ground")
                  : t("game.town3d.rooms.upper", { count: floor.f })}
            </h4>
          ) : null}
          {floor.rooms.map((room) => {
            const use = (room.use as BuildingRoomUse | null) ?? buildingRoomUseOf(room.kind);
            const missing = buildingRoomMissing(use, room.pieces);
            const typed = names[room.key] ?? room.label ?? "";
            return (
              <div key={room.key} className="gm-roomrow">
                <b>{room.label ?? room.name}</b>
                <div>
                  <label>
                    {t("game.town3d.rooms.use")}{" "}
                    <select
                      value={use}
                      disabled={busy || !buildingId}
                      onChange={(e) => save(room, { use: e.target.value as BuildingRoomUse })}
                    >
                      {BUILDING_ROOM_USES.map((each) => (
                        <option key={each} value={each}>
                          {t(`game.town3d.rooms.uses.${each}`)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("game.town3d.rooms.name")}{" "}
                    <input
                      type="text"
                      value={typed}
                      maxLength={BUILDING_ROOM_NAME_MOST}
                      placeholder={room.name}
                      disabled={busy || !buildingId}
                      onChange={(e) => setNames((all) => ({ ...all, [room.key]: e.target.value }))}
                      onBlur={() => {
                        if (typed.trim() !== (room.label ?? "")) save(room, { name: typed.trim() || null });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                      }}
                    />
                  </label>
                </div>
                {missing.length ? (
                  <p className="gm-muted">
                    {t("game.town3d.rooms.missing", {
                      needs: missing.map((need) => t(`game.town3d.rooms.needs.${need}`)).join(", "),
                    })}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
      <button type="button" className="gm-button is-small" onClick={onClose}>
        {t("game.town3d.rooms.close")}
      </button>
    </div>
  );
}
