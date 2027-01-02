import { useTranslation } from "react-i18next";
import { useGameBerths, type GameBerthsView } from "../../hooks/use-game-berths";

type Lodging = GameBerthsView["lodgings"][number];

/** Who sleeps where: every place the company sleeps, its rooms and beds, and each person's wishes and mood about it. */
export function GameBerths({ chatId }: { chatId: string }) {
  const { t } = useTranslation();
  const { data, error, isPending, change } = useGameBerths(chatId);
  if (isPending) return <p role="status">{t("game.berths.loading")}</p>;
  if (error || !data) return <p role="alert">{t("game.berths.failed")}</p>;
  if (!data.lodgings.length) return <p className="gm-muted">{t("game.berths.none")}</p>;
  return (
    <section className="gm-prop" aria-label={t("game.berths.title")}>
      <p className="gm-muted">{t("game.berths.hint")}</p>
      {change.error ? <p role="alert">{change.error.message || t("game.berths.failed")}</p> : null}
      {data.lodgings.map((lodging) => (
        <LodgingCard
          key={lodging.id}
          lodging={lodging}
          busy={change.isPending}
          onAuto={() => change.mutate({ action: "auto", lodging: lodging.id })}
          onMove={(name, space, room) => change.mutate({ action: "move", lodging: lodging.id, name, space, room })}
        />
      ))}
    </section>
  );
}

function LodgingCard({
  lodging,
  busy,
  onAuto,
  onMove,
}: {
  lodging: Lodging;
  busy: boolean;
  onAuto: () => void;
  onMove: (name: string, space: string, room: string) => void;
}) {
  const { t } = useTranslation();
  const beds = lodging.spaces.reduce((sum, space) => sum + space.rooms.reduce((n, room) => n + room.beds, 0), 0);
  const roomOf = (name: string) => {
    for (const space of lodging.spaces)
      for (const room of space.rooms) if (room.sleepers.includes(name)) return `${space.id}|${room.id}`;
    return "";
  };
  return (
    <div className="gm-propcard">
      <h3>
        {lodging.kind === "ship"
          ? t("game.berths.aboard", { ship: lodging.label })
          : t("game.berths.at", { place: lodging.label })}
      </h3>
      <p>{t("game.berths.count", { people: lodging.people.length, beds })}</p>
      <ul className="gm-muted">
        {lodging.spaces.flatMap((space) =>
          space.rooms.map((room) => (
            <li key={`${space.id}|${room.id}`}>
              {t("game.berths.room", {
                room: lodging.spaces.length > 1 ? `${space.label}: ${room.label}` : room.label,
                count: room.beds,
                quality: t(`game.berths.quality.${room.quality}`),
                sleepers: room.sleepers.length ? room.sleepers.join(", ") : t("game.berths.empty"),
              })}
            </li>
          )),
        )}
      </ul>
      <div className="gm-proplist">
        {lodging.people.map((person) => (
          <div key={person.name} className="gm-proprow gm-berth">
            <span className="gm-berth-name">{person.name}</span>
            <select
              aria-label={t("game.berths.roomOf", { name: person.name })}
              value={roomOf(person.name)}
              disabled={busy}
              onChange={(event) => {
                const [space, room] = event.target.value.split("|");
                if (space && room) onMove(person.name, space, room);
              }}
            >
              {!roomOf(person.name) ? <option value="">{t("game.berths.noBed")}</option> : null}
              {lodging.spaces.flatMap((space) =>
                space.rooms.map((room) => (
                  <option key={`${space.id}|${room.id}`} value={`${space.id}|${room.id}`}>
                    {lodging.spaces.length > 1 ? `${space.label}: ${room.label}` : room.label}
                  </option>
                )),
              )}
            </select>
            <span className="gm-muted">
              {person.player
                ? t("game.berths.you")
                : [
                    t(`game.berths.wish.${person.wish.room}`),
                    ...(person.wish.quality ? [t("game.berths.wish.quality")] : []),
                  ].join(" · ")}
            </span>
            {person.bed === "hotbed" ? <span>{t("game.berths.hotbed")}</span> : null}
            {person.bed === "none" ? <strong>{t("game.berths.noBed")}</strong> : null}
            {person.why.length ? (
              <span className={person.by < 0 ? "" : "gm-muted"}>
                {t(person.by < 0 ? "game.berths.unhappy" : "game.berths.happy", {
                  why: person.why
                    .map((one) =>
                      t(`game.berths.why.${one.code.replaceAll("-", "_")}`, { names: (one.names ?? []).join(", ") }),
                    )
                    .join(", "),
                })}
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <button type="button" className="gm-button is-small" disabled={busy} onClick={onAuto}>
        {t("game.berths.auto")}
      </button>
    </div>
  );
}
