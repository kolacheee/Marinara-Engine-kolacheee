import { lastGamePlace } from "@marinara-engine/shared";

/** Where in a town a turn left the party, by what was written. */
export interface TownTold {
  /** The place the reply's own tag names, which wins. */
  place?: string;
  /** Else the building it put on the map, then the one the player said they go to. */
  toward: string[];
  /** The player said they go in there. */
  inside: boolean;
  /** The player said they go out of where they stood. */
  leaving: boolean;
}

const LEAVING =
  /\b(?:leaves?|leaving|exits?|(?:go|goes|step|steps|walk|walks|head|heads) (?:back )?(?:out|outside|to))\b/iu;
const GOING =
  /\b(?:(?:go|goes|going|walk|walks|head|heads|return|returns|hurry|hurries|cross|move|way|continue|set (?:out|off)|make|carry|carries|bring|brings|take|takes|lead|leads|follow|follows|duck|slip|step)\b(?: [\p{L}\p{N}]+){0,4}? (?:to|toward|towards|for|into|inside)|enters?|visits?) (?:the |our |my )?([\p{L}'’ -]+?)(?= (?:and|to|where|with|for|before|in|on|at|through|here|there|down|across|near|by|beside|besides|behind|opposite|next|off|along|under|above|around|past|just|close|outside|within|between|from|that|which|who|whose) |[,.;:!?…]|$)/giu;
const INSIDE =
  /\b(?:inside|into|enters?|indoors)\b|\b(?:go|goes|walk|walks|step|steps|follow|follows|head|heads|duck|slip)(?: (?:them|him|her|it|me|us))? in\b/iu;
/** What is only planned or asked about is not done yet, nor is what the sentence says after it. */
const NOT_YET = /\b(?:tomorrow|later|if|unless|should|could|would|might|when|don't|do not|won't|not)\b/iu;

export function townTold(reply: string, asked: string): TownTold {
  const tag = lastGamePlace([reply]);
  const mapped = [...reply.matchAll(/\[map_update:[^\]]*?\bnew_location\s*=\s*"([^"]+)"/giu)].at(-1)?.[1];
  const done = asked
    .replace(/"[^"]*"|“[^”]*”/gu, " ")
    .split(/(?<=[.!?…])\s+/u)
    .filter((sentence) => !sentence.trim().endsWith("?"))
    .map((sentence) => {
      const clauses = sentence.split(/(?<=[,;:])\s+/u);
      const planned = clauses.findIndex((clause) => NOT_YET.test(clause));
      return (planned < 0 ? clauses : clauses.slice(0, planned)).join(" ");
    })
    .join(" ");
  const going = [...done.matchAll(GOING)].at(-1)?.[1];
  return {
    ...(tag?.name ? { place: tag.name } : {}),
    toward: [mapped, going].flatMap((name) => (name?.trim() ? [name.trim()] : [])),
    inside: INSIDE.test(done.replace(/\b(?:out|back) into\b/giu, " ")),
    leaving: !tag?.newDay && LEAVING.test(done),
  };
}

const STREET =
  /\b(?:alley(?:way)?|back ?street|street|lane|square|plaza|market ?place|courtyard|rooftop|quay|wharf|promenade)\b/iu;
const ROOM =
  /\b(?:room|hall|medbay|clinic|shop|store|office|bar|tavern|inn|house|cellar|kitchen|workshop|warehouse|temple|chapel)\b/iu;
/** A fight's place, as told, is out in a town's streets: "a service alley beside the medbay", not "a room off the alley"
 *  (Sonnet space playtest, 2026-12-25: a fight in an alley was drawn in the medbay next to it). */
export function toldInTheStreet(place: string): boolean {
  const street = place.search(STREET);
  const room = place.search(ROOM);
  return street >= 0 && (room < 0 || street < room);
}

const bare = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/^(?:the|an?) /u, "");

/** Which of a town's named doors these words mean: "the Lantern Temple" is the "Temple in Old Ward", "the church" the
 *  "Parish church". */
export function townDoorNamed(name: string, doors: ReadonlyArray<readonly [key: string, words: string]>) {
  const asked = bare(name);
  if (!asked) return undefined;
  const words = doors.map(([key, said]) => [key, bare(said), bare(said).split(" in ")[0]!] as const);
  return (words.find(([, said]) => said === asked) ??
    words.find(([, , short]) => short === asked) ??
    words.find(([, , short]) => ` ${asked}`.endsWith(` ${short}`) || ` ${short}`.endsWith(` ${asked}`)))?.[0];
}
