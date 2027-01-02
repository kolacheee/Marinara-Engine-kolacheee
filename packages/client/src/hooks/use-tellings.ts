import { useCallback, useEffect, useMemo, useRef } from "react";
import { namesTold, tell, withoutAnimalName, type Telling } from "../lib/told-look";
import { readStoredJson, writeStoredJson } from "../lib/stored-settings";

const keyOf = (chatId: string) => `marinara-game-told-people:${chatId}`;
const isTelling = (value: unknown): value is Telling => {
  const telling = value as Partial<Telling> | null | undefined;
  return (
    typeof telling?.firm === "number" &&
    typeof telling.loose === "number" &&
    Array.isArray(telling.words) &&
    telling.words.every((each) => typeof each === "string")
  );
};
function readKept(chatId: string): Map<string, Telling> {
  const kept = readStoredJson(keyOf(chatId));
  return new Map(
    kept && typeof kept === "object"
      ? Object.entries(kept).filter((entry): entry is [string, Telling] => isTelling(entry[1]))
      : [],
  );
}

/** What a game's story has told of its people's looks. This browser keeps it with the game: a long game loads only its
 *  last messages, and somebody told as a red-haired woman in the first ones was drawn as a stranger once those were gone
 *  (Sonnet playtests, 2026-12-25). `party`: they were in the party from the start. `everybody`: who else
 *  the game knows, for two of one first name. */
export function useTellings(
  chatId: string | null | undefined,
  story: readonly string[],
  everybody: readonly string[] = [],
  animalWorld = false,
) {
  const names = JSON.stringify(everybody);
  const state = useRef<{
    chatId?: string | null;
    story?: readonly string[];
    read: Set<string>;
    kept: Map<string, Telling>;
  }>({
    read: new Set(),
    kept: new Map(),
  });
  const changed = useRef(false);
  useEffect(() => {
    if (!changed.current || !chatId) return;
    changed.current = false;
    writeStoredJson(keyOf(chatId), Object.fromEntries(state.current.kept));
  });
  return useCallback(
    (name: string, party = false): Telling => {
      const now = state.current;
      if (now.chatId !== chatId)
        Object.assign(now, { chatId, kept: chatId ? readKept(chatId) : new Map(), read: new Set() });
      if (now.story !== story) Object.assign(now, { story, read: new Set() });
      const key = name.trim().toLowerCase();
      const kept = now.kept.get(key);
      // (a companion called Rook was told as "Rook, ..." and stood there with a beak: whole space game N103, 2027-01-02)
      const called = (telling: Telling): Telling =>
        animalWorld ? telling : { ...telling, words: telling.words.map((words) => withoutAnimalName(words, name)) };
      if (kept && now.read.has(key)) return called(kept);
      now.read.add(key);
      const telling = tell(name, story, kept, party, JSON.parse(names) as string[]);
      if (JSON.stringify(telling) !== JSON.stringify(kept)) {
        now.kept.set(key, telling);
        if (telling.firm || telling.loose || telling.words.length) changed.current = true;
      }
      return called(telling);
    },
    [animalWorld, chatId, names, story],
  );
}

const namesKeyOf = (chatId: string) => `marinara-game-told-names:${chatId}`;
/** The names one person goes by, the first the story had for them first; only the name itself for anyone else. Kept like
 *  their looks, so somebody doesn't become a stranger once the message with their name in it is no longer loaded. */
export function useToldNames(chatId: string | null | undefined, story: readonly string[]) {
  const known = useMemo(() => {
    const kept = chatId ? readStoredJson(namesKeyOf(chatId)) : null;
    const names: Record<string, string> = {};
    if (kept && typeof kept === "object")
      for (const [name, called] of Object.entries(kept)) if (typeof called === "string") names[name] = called;
    for (const [name, called] of namesTold(story)) names[name] ??= called;
    return names;
  }, [chatId, story]);
  useEffect(() => {
    if (chatId && Object.keys(known).length) writeStoredJson(namesKeyOf(chatId), known);
  }, [chatId, known]);
  return useCallback(
    (name: string): string[] => {
      const wanted = name.trim().toLowerCase();
      const pair = Object.entries(known).find((each) => each.some((one) => one.toLowerCase() === wanted));
      return pair ? [pair[1], pair[0]] : [name];
    },
    [known],
  );
}
