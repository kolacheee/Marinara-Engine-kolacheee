import { backgroundTimeOfDay, backgroundWeatherVersion, tacticalLandmarksTold } from "@marinara-engine/shared";
import { createContext, useContext, useEffect, useRef, useState } from "react";

import { useGameStateStore } from "../../stores/game-state.store";

export interface FightPictureAsk {
  /** Which fight it is for. */
  key: string;
  /** Where the fight is: a picture of a similar place is shown again. */
  where: { place?: string; kind?: string; marks: string[]; words: string };
  /** What the image provider is told. */
  description: string;
}

/** Finds, or has made, the picture of the place a fight is in, and shows it: the nearest one at once, and the one for this
 *  hour and weather when it is ready. Null while the game draws its fights in the Overworld's own scenery. */
export const FightPictureContext = createContext<
  ((ask: FightPictureAsk, conditions: string, show: (url: string) => void) => Promise<void>) | null
>(null);

/** What to ask for: the ground alone, since the fighters are drawn standing on it. */
export function fightPictureAsk(fight: {
  id: string;
  place?: string;
  words: string;
  /** The battlefield it is laid out like. */
  kind?: string;
  /** What the fighters stand on over the water. */
  deck?: string;
  /** Who is in the fight: what is told of them is left out, or the picture would have them in it a second time. */
  people?: readonly string[];
}): FightPictureAsk {
  const names = (fight.people ?? []).flatMap((name) => {
    const word = name
      .toLowerCase()
      .match(/[\p{L}'’]{3,}/gu)
      ?.at(-1);
    return word ? [word] : [];
  });
  const words = fight.words
    .replace(/\s+/gu, " ")
    .split(/(?<=[.!?])\s+/u)
    .filter((line) => !names.some((name) => line.toLowerCase().includes(name)))
    .join(" ")
    .trim()
    .slice(0, 700);
  const place = fight.place?.trim().slice(0, 200);
  const told = [place, words].filter(Boolean).join(". ");
  return {
    key: [place, fight.kind, fight.id].filter(Boolean).join("|"),
    where: {
      ...(place ? { place } : {}),
      ...(fight.kind ? { kind: fight.kind } : {}),
      marks: [...new Set([...tacticalLandmarksTold(told), ...(fight.deck ? [fight.deck] : [])])],
      words,
    },
    description: [
      "An empty battlefield, seen from the side and slightly above.",
      "Flat open ground fills the lower two thirds across the whole width, and the place itself stands behind it.",
      "Show the place only: no people, no creatures, no text.",
      fight.place ? `The place: ${fight.place}.` : "",
      words ? `From the story: ${words}` : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
}

/** The picture of this fight's place, once there is one, and the one for the hour and the weather when they turn. */
export function useFightPicture(ask: FightPictureAsk | null): string | null {
  const make = useContext(FightPictureContext);
  const [made, setMade] = useState<{ key: string; url: string } | null>(null);
  const hour = useGameStateStore((state) => backgroundTimeOfDay(state.current?.time));
  const weather = useGameStateStore((state) => backgroundWeatherVersion(state.current?.weather));
  const latest = useRef(ask);
  latest.current = ask;
  const key = ask?.key;
  useEffect(() => {
    const asked = latest.current;
    if (!make || !key || !asked) return;
    let gone = false;
    void make(asked, `${hour}|${weather}`, (url) => {
      if (!gone) setMade({ key, url });
    });
    return () => {
      gone = true;
    };
    // The place's words may be told anew while its picture stays the same.
  }, [make, key, hour, weather]);
  return make && made && made.key === key ? made.url : null;
}
