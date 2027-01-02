import { useEffect } from "react";
import { gameMemberSong } from "@marinara-engine/shared";
import { setPartySongs } from "../lib/hd2d/party-songs";
import { useGameAssetManifest } from "./use-game-assets";

/** Keeps the songs the party plays (lib/hd2d/party-songs.ts) as the game has them. */
export function usePartySongs(members: ReadonlyArray<{ name: string }>, metadata: Record<string, unknown>): void {
  const { data } = useGameAssetManifest();
  const all = data?.byCategory.songs;
  const party = JSON.stringify(members.map(({ name }) => ({ name, song: gameMemberSong(metadata, name) })));
  useEffect(() => {
    setPartySongs(JSON.parse(party) as Array<{ name: string; song?: string }>, all ?? []);
    return () => setPartySongs([], []);
  }, [all, party]);
}
