import { createContext, useContext, useEffect, useState } from "react";

export interface FightPictureAsk {
  /** One picture is kept for each of these: a place, by day or by night. */
  tag: string;
  /** What the image provider is told. */
  description: string;
}

/** Makes, or finds, the picture of the place a fight is in (null: none could be made). Null while the game draws its
 *  fights in the Overworld's own scenery. */
export const FightPictureContext = createContext<((ask: FightPictureAsk) => Promise<string | null>) | null>(null);

const slugOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/gu, "")
    .slice(0, 48);

/** What to ask for: the ground alone, since the fighters are drawn standing on it. */
export function fightPictureAsk(fight: {
  id: string;
  place?: string;
  words: string;
  light?: string | null;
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
  return {
    tag: ["battlefield", slugOf(fight.place ?? ""), slugOf(fight.id).slice(-24), fight.light ?? ""]
      .filter(Boolean)
      .join("-"),
    description: [
      "An empty battlefield, seen from the side and slightly above.",
      "Flat open ground fills the lower two thirds across the whole width, and the place itself stands behind it.",
      "Show the place only: no people, no creatures, no text.",
      fight.place ? `The place: ${fight.place}.` : "",
      fight.light ? `Light: ${fight.light}.` : "",
      words ? `From the story: ${words}` : "",
    ]
      .filter(Boolean)
      .join(" "),
  };
}

/** The picture of this fight's place, once there is one. */
export function useFightPicture(ask: FightPictureAsk | null): string | null {
  const make = useContext(FightPictureContext);
  const [made, setMade] = useState<{ tag: string; url: string } | null>(null);
  const tag = ask?.tag;
  const description = ask?.description ?? "";
  useEffect(() => {
    if (!make || !tag) return;
    let gone = false;
    void make({ tag, description }).then((url) => {
      if (!gone && url) setMade({ tag, url });
    });
    return () => {
      gone = true;
    };
    // The place's words may be told anew while its picture stays the same.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [make, tag]);
  return make && made && made.tag === tag ? made.url : null;
}
