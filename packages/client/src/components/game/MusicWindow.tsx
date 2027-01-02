// Music in a town (shared game-music.ts): the party performs for tips where it stands, or tips a band nearby to play a song the
// player chooses. The server rolls and pays; the town view shows the performance (Hd2dTownView).
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Coins, X } from "lucide-react";
import {
  GAME_PERFORM_A_DAY,
  gameMemberSong,
  gameMusicFameBand,
  type GameMusicView,
  type GamePerformPlace,
} from "@marinara-engine/shared";
import { toast } from "sonner";
import { useBackDismiss } from "../../hooks/use-back-dismiss";
import { useChat } from "../../hooks/use-chats";
import { useGameAssetManifest } from "../../hooks/use-game-assets";
import { useGameMusic } from "../../hooks/use-game-company";
import { useOverlayFocus } from "../../hooks/use-overlay-focus";
import { useSettingWords } from "../../hooks/use-setting-words";
import { instrumentName } from "../../lib/hd2d/folk3d/instrument-names";
import { songTitle, type UserSong } from "../../lib/hd2d/user-songs";
import { Select } from "../ui/Select";

export interface Performance {
  place: GamePerformPlace;
  /** The best player first: the song is theirs unless the player chose one. */
  players: Array<{ name: string; instrument: string }>;
  song: UserSong | "tune" | null;
  crowd: number;
}

export interface MusicWindowProps {
  chatId: string;
  /** Where the party can perform: null in a building that isn't an inn. */
  place: GamePerformPlace | null;
  /** A band is in earshot to take a request. */
  band: boolean;
  canAct: boolean;
  onPerform: (performance: Performance) => void;
  onRequest: (song: UserSong | "tune") => void;
  /** Goes up to the musicians to talk, when the party stands beside them. */
  onTalk?: () => void;
  onClose: () => void;
}

export function MusicWindow(props: MusicWindowProps) {
  const layer = document.querySelector("[data-gm-layer]");
  return layer ? createPortal(<OpenWindow {...props} />, layer) : null;
}

function OpenWindow({ chatId, place, band, canAct, onPerform, onRequest, onTalk, onClose }: MusicWindowProps) {
  const { t } = useSettingWords();
  const root = useRef<HTMLDivElement>(null);
  const { view, isError, move } = useGameMusic(chatId);
  const { data: assets } = useGameAssetManifest();
  const songs = assets?.byCategory.songs ?? [];
  const [wanted, setWanted] = useState("");
  useOverlayFocus(root, { onEscape: onClose });
  useBackDismiss(true, onClose);
  const songOptions = songs.map((song) => ({ value: song.path, label: songTitle(song.path) }));
  const request = () => {
    const song = songs.find((each) => each.path === wanted);
    move.mutate(
      { kind: "request", song: song ? songTitle(song.path) : "a different tune" },
      {
        onSuccess: () => {
          onRequest(song ?? "tune");
          toast.success(t(song ? "game.music.requested" : "game.music.requestedTune", { song: songTitle(wanted) }));
          onClose();
        },
        onError: (error) =>
          toast.error(error instanceof Error && error.message ? error.message : t("game.music.failed")),
      },
    );
  };
  return (
    <div
      ref={root}
      className="gm gm-shop"
      role="dialog"
      aria-modal="true"
      aria-label={t("game.music.title")}
      tabIndex={-1}
      data-chat-floating-panel=""
      data-component="MusicWindow"
    >
      <header className="gm-head">
        <h2>{t("game.music.title")}</h2>
        {view?.purse ? (
          <div className="gm-facts">
            <span>
              <Coins size={15} aria-hidden="true" />
              {view.purse}
            </span>
          </div>
        ) : null}
        <button type="button" className="gm-round" onClick={onClose} aria-label={t("game.music.close")}>
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <div className="gm-tavern gm-music">
        {isError || (view && !view.town) ? (
          <section className="gm-window">
            <p className="gm-muted">{t("game.music.noTown")}</p>
          </section>
        ) : !view ? null : (
          <>
            {band ? (
              <section className="gm-window" data-component="MusicWindow.Request">
                <h3>{t("game.music.request")}</h3>
                <p className="gm-muted">
                  {t(view.tip ? "game.music.requestHelp" : "game.music.requestFree", { tip: view.tip?.said })}
                </p>
                <div className="gm-music__field">
                  <span>{t("game.music.song")}</span>
                  <Select
                    label={t("game.music.song")}
                    value={wanted}
                    className="gm-select"
                    onChange={setWanted}
                    options={[{ value: "", label: t("game.music.otherTune") }, ...songOptions]}
                  />
                </div>
                {songs.length ? null : <p className="gm-muted">{t("game.music.noSongs")}</p>}
                <div className="gm-tavern__pick">
                  <button
                    type="button"
                    className="gm-button is-primary"
                    disabled={!canAct || move.isPending || view.tip?.can === false}
                    onClick={request}
                  >
                    {view.tip ? t("game.music.tip", { tip: view.tip.said }) : t("game.music.ask")}
                  </button>
                  {onTalk ? (
                    <button type="button" className="gm-button" disabled={!canAct} onClick={onTalk}>
                      {t("game.music.talk")}
                    </button>
                  ) : null}
                </div>
                {view.tip?.can === false ? <p className="gm-muted">{t("game.music.short")}</p> : null}
              </section>
            ) : null}
            <Perform
              chatId={chatId}
              view={view}
              place={place}
              songs={songs}
              songOptions={songOptions}
              canAct={canAct}
              onPerform={onPerform}
            />
          </>
        )}
      </div>
    </div>
  );
}

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function Perform({
  chatId,
  view,
  place,
  songs,
  songOptions,
  canAct,
  onPerform,
}: {
  chatId: string;
  view: GameMusicView;
  place: GamePerformPlace | null;
  songs: readonly UserSong[];
  songOptions: Array<{ value: string; label: string }>;
  canAct: boolean;
  onPerform: MusicWindowProps["onPerform"];
}) {
  const { t } = useSettingWords();
  const { data: chat } = useChat(chatId);
  const [out, setOut] = useState<readonly string[]>([]);
  const [song, setSong] = useState("own");
  const able = view.members.filter((each) => each.instrument);
  const players = able.filter((each) => !out.includes(each.name)).sort((a, b) => b.level - a.level);
  const own = players[0]
    ? gameMemberSong(chat?.metadata as Record<string, unknown> | undefined, players[0].name)
    : undefined;
  const ownSong = songs.find((each) => each.path === own);
  const why = !able.length
    ? "noInstrument"
    : !place
      ? "noPlace"
      : !view.open[place]
        ? `shut.${place}`
        : !view.left
          ? "heard"
          : null;
  return (
    <section className="gm-window" data-component="MusicWindow.Perform">
      <h3>{t("game.music.perform")}</h3>
      <p>{t("game.music.performHelp")}</p>
      <ul className="gm-chips">
        <li>{t("game.music.fame", { town: view.town, fame: t(`game.music.fame.${gameMusicFameBand(view.fame)}`) })}</li>
        {place && !why ? <li>{t("game.music.crowd", { count: view.crowd[place] })}</li> : null}
        <li>{t("game.music.left", { left: view.left, max: GAME_PERFORM_A_DAY })}</li>
      </ul>
      {able.length ? (
        <fieldset className="gm-music__players">
          <legend>{t("game.music.players")}</legend>
          {view.members.map((each) => (
            <label key={each.name}>
              <input
                type="checkbox"
                checked={!!each.instrument && !out.includes(each.name)}
                disabled={!each.instrument}
                onChange={(event) =>
                  setOut((now) =>
                    event.target.checked ? now.filter((name) => name !== each.name) : [...now, each.name],
                  )
                }
              />
              <b>{each.name}</b>
              <span className="gm-muted">
                {each.instrument
                  ? t("game.music.player", {
                      instrument: capital(instrumentName(each.instrument.key)),
                      level: each.level,
                    })
                  : t("game.music.playerNone")}
              </span>
            </label>
          ))}
        </fieldset>
      ) : null}
      {able.length ? (
        <div className="gm-music__field">
          <span>{t("game.music.song")}</span>
          <Select
            label={t("game.music.song")}
            value={song}
            className="gm-select"
            onChange={setSong}
            options={[
              {
                value: "own",
                label: ownSong
                  ? t("game.music.ownSong", { name: players[0]!.name, song: songTitle(ownSong.path) })
                  : t("game.music.anySong"),
              },
              { value: "tune", label: t("game.music.madeUp") },
              ...songOptions,
            ]}
          />
        </div>
      ) : null}
      {why ? <p className="gm-muted">{t(`game.music.${why}`)}</p> : null}
      <div className="gm-tavern__pick">
        <button
          type="button"
          className="gm-button is-primary"
          disabled={!canAct || !!why || !players.length}
          onClick={() =>
            onPerform({
              place: place!,
              players: players.map((each) => ({ name: each.name, instrument: each.instrument!.key })),
              song: song === "tune" ? "tune" : (songs.find((each) => each.path === song) ?? null),
              crowd: view.crowd[place!],
            })
          }
        >
          {t("game.music.start")}
        </button>
      </div>
    </section>
  );
}
