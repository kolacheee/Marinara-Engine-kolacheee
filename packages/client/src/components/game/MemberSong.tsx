import { GAME_SONG_NONE, gameMemberSong } from "@marinara-engine/shared";
import { useChat } from "../../hooks/use-chats";
import { useGameAssetManifest } from "../../hooks/use-game-assets";
import { useGameCompany } from "../../hooks/use-game-company";
import { useSettingWords } from "../../hooks/use-setting-words";
import { songTitle } from "../../lib/hd2d/user-songs";
import { Select } from "../ui/Select";

/** The song a party member plays on their instrument (lib/hd2d/party-songs.ts). */
export function MemberSong({ chatId, name }: { chatId: string; name: string }) {
  const { t } = useSettingWords();
  const { change } = useGameCompany(chatId);
  const { data: chat } = useChat(chatId);
  const { data: assets } = useGameAssetManifest();
  const songs = assets?.byCategory.songs ?? [];
  const song = gameMemberSong(chat?.metadata as Record<string, unknown> | undefined, name);
  return (
    <section className="gm-window" data-component="MemberSong">
      <h3>{t("game.music.memberSong")}</h3>
      <p className="gm-muted">{t("game.music.memberSongHelp", { name })}</p>
      <Select
        label={t("game.music.memberSong")}
        value={song === GAME_SONG_NONE || songs.some((each) => each.path === song) ? song! : ""}
        className="gm-select"
        disabled={change.isPending}
        onChange={(next) => change.mutate({ action: "song", member: name, song: next || null })}
        options={[
          { value: "", label: t("game.music.anySong") },
          { value: GAME_SONG_NONE, label: t("game.music.madeUp") },
          ...songs.map((each) => ({ value: each.path, label: songTitle(each.path) })),
        ]}
      />
      {songs.length ? null : <p className="gm-muted">{t("game.music.noSongs")}</p>}
      {change.error ? <p role="alert">{t("game.music.songFailed")}</p> : null}
    </section>
  );
}
