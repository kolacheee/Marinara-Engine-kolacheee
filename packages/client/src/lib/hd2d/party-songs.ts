// The songs of the party (shared game-music.ts): the one the player chose for a member, or any song of theirs that fits a party
// member in the setting. The towns, the fights and the camp all ask here.
import { GAME_SONG_NONE } from "@marinara-engine/shared";
import { songNotes, songsFor, type UserSong } from "./user-songs";

export interface PartySong {
  name: string;
  /** A path in the songs folder, `none` for made-up tunes, or undefined for any song that fits. */
  song?: string;
}
let party: readonly PartySong[] = [];
let songs: readonly UserSong[] = [];

/** Who is in the party, in its order, with the song of each, and every song in the library. */
export function setPartySongs(members: readonly PartySong[], all: readonly UserSong[]): void {
  party = members;
  songs = all;
  // the chosen ones are read now, so that they are there when a fight asks for one
  for (const { song } of members) {
    const chosen = song && all.find((each) => each.path === song);
    if (chosen) void songNotes(chosen).catch(() => undefined);
  }
}

/** What a member plays, by their name or their place in the party. `chosen`: it is the song the player gave them. */
export function songsOfMember(
  who: string | number | undefined,
  style: string,
  seed: number,
): { songs: UserSong[]; chosen: boolean } {
  const key = typeof who === "string" ? who.trim().toLowerCase() : undefined;
  const one = typeof who === "number" ? party[who] : party.find((each) => each.name.trim().toLowerCase() === key);
  if (one?.song === GAME_SONG_NONE) return { songs: [], chosen: false };
  const chosen = one?.song ? songs.find((each) => each.path === one.song) : undefined;
  return chosen
    ? { songs: [chosen], chosen: true }
    : { songs: songsFor(songs, { style, place: "party", seed }), chosen: false };
}
