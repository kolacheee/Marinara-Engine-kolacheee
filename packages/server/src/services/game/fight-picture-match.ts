// Which kept battlefield picture serves another fight. A picture is kept in the background library with tags that say
// what it shows, so a second fight in a similar place shows it again and no new one is made for every fight.
import type { BackgroundTimeOfDay } from "@marinara-engine/shared";

import { cosineSimilarity } from "../lorebook/embeddings.js";
import { normalizePlaceText } from "../generation/illustrator-background-reuse.js";

/** Where a fight is, as the game tells it. */
export interface FightPlace {
  /** The place's own name, where it has one. */
  place?: string;
  /** The battlefield it is laid out like: "forest", "city". */
  kind?: string;
  /** What the place is known by: "bridge", "altar". */
  marks: readonly string[];
  /** What the story says of it. */
  words: string;
}

export interface KeptFightPicture {
  filename: string;
  tags: readonly string[];
  /** The words it was painted from. */
  scene: string;
  time: BackgroundTimeOfDay | "";
}

const BATTLEFIELD = "battlefield";
const SCENE = "scene: ";
const ART = "art: ";
const MARK = "landmark: ";
const PLACE = "place: ";

/** Places that look much the same wherever they are. A street, a hall or a ruin can be anything. */
const ALIKE = new Set([
  "forest",
  "desert",
  "cave",
  "dungeon",
  "snow",
  "water",
  "wasteland",
  "plains",
  "mountains",
  "swamp",
  "volcanic",
]);

/** How near in meaning two places are told, from 0 to 1 above what unrelated text scores. */
const SAME_MEANING = 0.5;
/** Without an embedding model: the share of the shorter telling's words that both have. */
const SAME_WORDS = 0.4;
/** Of that, how much is enough under the same name: a town quarter's name covers a market and a dockyard alike. */
const SAME_NAME = 0.5;

export function fightPictureTags(where: FightPlace, family: string): string[] {
  const place = where.place?.trim();
  return [
    BATTLEFIELD,
    `${ART}${family}`,
    ...(where.kind ? [`${SCENE}${where.kind}`] : []),
    ...where.marks.map((mark) => `${MARK}${mark}`),
    ...(place ? [`${PLACE}${place}`, place] : []),
  ];
}

const said = (tags: readonly string[], prefix: string) =>
  tags.filter((tag) => tag.startsWith(prefix)).map((tag) => tag.slice(prefix.length));

const tellingWords = (text: string) =>
  new Set(
    normalizePlaceText(text)
      .split(" ")
      .filter((word) => word.length >= 4),
  );

function wordsShared(a: string, b: string): number {
  const [left, right] = [tellingWords(a), tellingWords(b)];
  const fewest = Math.min(left.size, right.size);
  if (fewest < 3) return 0;
  return [...left].filter((word) => right.has(word)).length / fewest;
}

/** What a place's meaning is read from. */
export const fightPlaceText = (where: FightPlace) =>
  [where.place, where.words].filter(Boolean).join(". ").slice(0, 1200);

/** Library pictures that were made for fights in this art family. */
export function keptFightPictures<T extends { tags?: readonly string[] }>(library: readonly T[], family: string): T[] {
  return library.filter((one) => one.tags?.includes(BATTLEFIELD) && one.tags.includes(`${ART}${family}`));
}

export interface PlaceMeanings {
  wanted: number[];
  /** By file name. */
  kept: ReadonlyMap<string, number[]>;
  /** What unrelated text scores with this model. */
  floor: number;
}

/**
 * The kept picture this fight is shown in front of: one of the same place, else the nearest of the same kind with the
 * same landmarks. Between pictures as good as each other, one painted at this time of day is taken.
 */
export function matchFightPicture(
  where: FightPlace,
  time: BackgroundTimeOfDay | "",
  kept: readonly KeptFightPicture[],
  meanings?: PlaceMeanings | null,
): string | null {
  const marks = [...where.marks].sort().join("|");
  const place = normalizePlaceText(where.place);
  let best: { filename: string; score: number } | null = null;
  for (const one of kept) {
    if ((said(one.tags, SCENE)[0] ?? "") !== (where.kind ?? "")) continue;
    if (said(one.tags, MARK).sort().join("|") !== marks) continue;
    const its = said(one.tags, PLACE)[0] ?? "";
    const vector = meanings?.kept.get(one.filename);
    const near = vector
      ? Math.max(0, (cosineSimilarity(meanings!.wanted, vector) - meanings!.floor) / (1 - meanings!.floor))
      : wordsShared(fightPlaceText(where), one.scene);
    const same = !!place && place === normalizePlaceText(its);
    const enough = (vector ? SAME_MEANING : SAME_WORDS) * (same ? SAME_NAME : 1);
    // (a place of which nothing more is told is known by its name)
    const known = same && Math.min(tellingWords(where.words).size, tellingWords(one.scene).size) < 3;
    if (!known && !ALIKE.has(where.kind ?? "") && near < enough) continue;
    const score = (same ? 10 : 0) + near + (time && one.time === time ? 1 : 0);
    if (!best || score > best.score) best = { filename: one.filename, score };
  }
  return best?.filename ?? null;
}
