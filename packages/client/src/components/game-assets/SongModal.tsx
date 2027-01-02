// A song of the player's own (songs/ in the asset library): hear it on the instruments of a setting, and say which settings and places of
// the 3D Overworld play it.
import { Loader2, Play, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  GAME_SONG_PLACES,
  GAME_SONG_STYLES,
  MIDI_EXTS,
  WORLD_INSTRUMENT_NAMES,
  type GameSongStyle,
} from "@marinara-engine/shared";
import { toast } from "sonner";
import { useGameAssetManifest, useSaveGameSong, type GameAssetEntry } from "../../hooks/use-game-assets";
import { forgetSong, previewSong, songNotes, songTrouble } from "../../lib/hd2d/user-songs";
import { gameAssetFileUrl } from "../../lib/game-asset-urls";
import { useEngineTranslation } from "../../localization/use-engine-translation";
import { Button } from "../ui/Button";
import { Checkbox } from "../ui/Checkbox";
import { Modal } from "../ui/Modal";
import { Select } from "../ui/Select";

const BUTTON = "min-h-10 px-3 text-xs";

export function SongModal({ path, name, onClose }: { path: string; name: string; onClose: () => void }) {
  const { t } = useEngineTranslation();
  const { data: manifest } = useGameAssetManifest();
  const entry = manifest?.byCategory.songs?.find((each) => each.path === path);
  return (
    <Modal
      open
      onClose={onClose}
      title={t("ui.gameAssets.song.title", { name })}
      titleSlot={<span className="truncate">{name}</span>}
      width="max-w-lg"
    >
      {entry ? (
        <SongForm key={path} entry={entry} onClose={onClose} />
      ) : (
        <p className="text-sm text-[var(--muted-foreground)]">{t("ui.gameAssets.song.loading")}</p>
      )}
    </Modal>
  );
}

function SongForm({ entry, onClose }: { entry: GameAssetEntry; onClose: () => void }) {
  const { t } = useEngineTranslation();
  const save = useSaveGameSong();
  const midi = MIDI_EXTS.has(entry.ext);
  const [off, setOff] = useState(entry.song?.off === true);
  const [styles, setStyles] = useState<readonly string[]>(
    entry.song?.styles.length ? entry.song.styles : GAME_SONG_STYLES,
  );
  const [places, setPlaces] = useState<readonly string[]>(
    entry.song?.places.length ? entry.song.places : GAME_SONG_PLACES,
  );
  const [style, setStyle] = useState<GameSongStyle>(entry.song?.styles[0] ?? "medieval");
  const [state, setState] = useState<"idle" | "reading" | "playing">("idle");
  const [players, setPlayers] = useState<string[]>([]);
  const [trouble, setTrouble] = useState<string | null>(null);
  const playing = useRef<{ stop: () => void } | null>(null);
  const turn = useRef(0);

  const stop = () => {
    turn.current += 1;
    playing.current?.stop();
    playing.current = null;
    setState("idle");
  };
  useEffect(
    () => () => {
      turn.current += 1;
      playing.current?.stop();
    },
    [],
  );

  const play = async () => {
    stop();
    const mine = turn.current;
    setTrouble(null);
    setState("reading");
    const context = new AudioContext();
    const close = () => context.state !== "closed" && void context.close();
    try {
      const song = await songNotes(entry);
      if (mine !== turn.current) return close();
      const act = await previewSong(context, song, style, () => mine === turn.current && stop());
      if (mine !== turn.current) return act.stop();
      playing.current = act;
      setPlayers(act.act.map((key) => WORLD_INSTRUMENT_NAMES[key] ?? key));
      setState("playing");
    } catch (error) {
      close();
      forgetSong(entry.path);
      if (mine !== turn.current) return;
      setState("idle");
      setTrouble(t(`ui.gameAssets.song.trouble.${songTrouble(error)}`));
    }
  };

  const submit = () =>
    save.mutate(
      {
        path: entry.path,
        // Every one is ticked: then it is for all, also those that come later.
        styles:
          styles.length === GAME_SONG_STYLES.length ? [] : GAME_SONG_STYLES.filter((each) => styles.includes(each)),
        places:
          places.length === GAME_SONG_PLACES.length ? [] : GAME_SONG_PLACES.filter((each) => places.includes(each)),
        ...(off ? { off: true as const } : {}),
      },
      {
        onSuccess: onClose,
        onError: () => toast.error(t("ui.gameAssets.song.saveFailed")),
      },
    );

  const choices = (
    legend: string,
    all: readonly string[],
    chosen: readonly string[],
    set: (next: string[]) => void,
    words: string,
  ) => (
    <fieldset className="min-w-0" disabled={off}>
      <legend className="mb-1.5 flex w-full items-center justify-between gap-2 text-sm font-medium">
        {legend}
        <Button size="compact" onClick={() => set(chosen.length === all.length ? [] : [...all])}>
          {t(chosen.length === all.length ? "ui.gameAssets.song.clearAll" : "ui.gameAssets.song.selectAll")}
        </Button>
      </legend>
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 sm:grid-cols-3">
        {all.map((each) => (
          <label key={each} className="flex min-h-8 min-w-0 cursor-pointer items-center gap-2 text-sm">
            <Checkbox
              checked={chosen.includes(each)}
              onChange={(event) =>
                set(event.target.checked ? [...chosen, each] : chosen.filter((other) => other !== each))
              }
            />
            <span className="min-w-0 break-words">{t(`ui.gameAssets.song.${words}.${each}`)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--muted-foreground)]">
        {t("ui.gameAssets.song.about")} {t(midi ? "ui.gameAssets.song.midiNote" : "ui.gameAssets.song.recordingNote")}
      </p>
      {!midi && (
        <div>
          <p className="mb-1.5 text-sm font-medium">{t("ui.gameAssets.song.original")}</p>
          <audio
            controls
            preload="metadata"
            className="w-full"
            src={gameAssetFileUrl(entry.path) ?? ""}
            onPlay={stop}
          />
        </div>
      )}
      <div>
        <p className="mb-1.5 text-sm font-medium">{t("ui.gameAssets.song.preview")}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Select
            label={t("ui.gameAssets.song.previewSetting")}
            value={style}
            options={GAME_SONG_STYLES.map((value) => ({ value, label: t(`ui.gameAssets.song.styles.${value}`) }))}
            onChange={(next) => {
              stop();
              setStyle(next);
            }}
            className="mari-chrome-field min-w-40 flex-1"
          />
          {state === "idle" ? (
            <Button className={BUTTON} onClick={() => void play()}>
              <Play size="0.875rem" aria-hidden />
              {t("ui.gameAssets.song.play")}
            </Button>
          ) : (
            <Button className={BUTTON} onClick={stop}>
              {state === "reading" ? (
                <Loader2 size="0.875rem" className="animate-spin" aria-hidden />
              ) : (
                <Square size="0.875rem" aria-hidden />
              )}
              {t("ui.gameAssets.song.stop")}
            </Button>
          )}
        </div>
        <p className="mt-1.5 min-h-5 text-xs text-[var(--muted-foreground)]" role="status">
          {trouble ??
            (state === "reading"
              ? t("ui.gameAssets.song.reading")
              : state === "playing"
                ? t("ui.gameAssets.song.players", { instruments: players.join(", ") })
                : "")}
        </p>
      </div>
      <label className="flex cursor-pointer items-center gap-2 text-sm font-medium">
        <Checkbox checked={!off} onChange={(event) => setOff(!event.target.checked)} />
        {t("ui.gameAssets.song.inGame")}
      </label>
      {choices(t("ui.gameAssets.song.settings"), GAME_SONG_STYLES, styles, setStyles, "styles")}
      {choices(t("ui.gameAssets.song.places"), GAME_SONG_PLACES, places, setPlaces, "where")}
      {!off && (!styles.length || !places.length) && (
        <p className="text-xs text-[var(--destructive)]">{t("ui.gameAssets.song.chooseOne")}</p>
      )}
      <div className="flex justify-end gap-2">
        <Button className={BUTTON} onClick={onClose}>
          {t("ui.gameAssets.song.cancel")}
        </Button>
        <Button
          variant="primary"
          className={BUTTON}
          disabled={save.isPending || (!off && (!styles.length || !places.length))}
          onClick={submit}
        >
          {t("ui.gameAssets.song.save")}
        </Button>
      </div>
    </div>
  );
}
