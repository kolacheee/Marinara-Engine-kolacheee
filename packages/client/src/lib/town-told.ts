import { lastGamePlace } from "@marinara-engine/shared";

/** Where in a town a turn left the party, by what was written. */
export interface TownTold {
  /** The place the reply's own tag names, which wins. */
  place?: string;
  /** Else the building it put on the map, then the one the player said they go to. */
  toward: string[];
  /** The buildings the reply gave a spot in the town ([world: fact="stands"]), when the player was on their way. */
  stands?: string[];
  /** The player said they go in there. */
  inside: boolean;
  /** The player said they go out of where they stood. */
  leaving: boolean;
}

const LEAVING =
  /\b(?:leaves?|leaving|exits?|(?:go|goes|step|steps|walk|walks|head|heads) (?:back )?(?:out|outside|to))\b/iu;
const GOING =
  /\b(?:(?:go|goes|going|walk|walks|head|heads|return|returns|hurry|hurries|cross|move|way|continue|set (?:out|off)|make|carry|carries|bring|brings|take|takes|lead|leads|follow|follows|duck|slip|step)\b(?: [\p{L}\p{N}]+){0,4}? (?:to|toward|towards|for|into|inside)|enters?|visits?) (?:the |our |my |an? )?([\p{L}'’ -]+?)(?= (?:and|to|where|with|for|before|in|on|at|through|here|there|down|across|near|by|beside|besides|behind|opposite|next|off|along|under|above|around|past|just|close|outside|within|between|from|that|which|who|whose) |[,.;:!?…]|$)/giu;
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
  // "into town to a lunch counter" goes to the lunch counter
  const going = [
    ...done.replace(/\b(?:in)?to (?:the )?(?:town|city|village) (?=(?:in)?to )/giu, "").matchAll(GOING),
  ].at(-1)?.[1];
  // "I go to a locksmith" is answered with the shop's name and its spot, and no place tag (Sonnet modern playtest,
  // 2026-12-25: the party ended up in somebody's living room).
  const stands = going
    ? [...reply.matchAll(/\[world:[^\]]*\bfact\s*=\s*"stands"[^\]]*\]/giu)].flatMap(
        ([body]) => /\bname\s*=\s*"([^"]+)"/iu.exec(body)?.[1]?.trim() || [],
      )
    : [];
  return {
    ...(stands.length ? { stands } : {}),
    ...(tag?.name ? { place: tag.name } : {}),
    toward: [mapped, going].flatMap((name) => (name?.trim() ? [name.trim()] : [])),
    inside: INSIDE.test(done.replace(/\b(?:out|back) into\b/giu, " ")),
    leaving: !tag?.newDay && LEAVING.test(done),
  };
}

/** Buildings a story goes to that every town may have. Not a square, a gate or the docks, which are no building. */
const TOLD_BUILDING =
  /\b(?:clinic|yamen|magistrate'?s|godowns?|granary|strongroom|counting ?house|treasury|headquarters|residence|mansion|manor|villa|monastery|abbey|pagoda|dormitory|surgery|infirmary|hospital|apothecary|pharmacy|hall|courthouse|town ?house|post|post office|office|shop|store ?room|store ?house|store|diner|cafe|café|bar|pub|saloon|tavern|inn|alehouse|teahouse|hotel|hostel|temple|church|chapel|shrine|library|archive|school|academy|workshop|smithy|forge|garage|warehouses?|bakery|bakehouse|bank|museum|theat(?:er|re)|barracks|precinct|bathhouse|parlou?r|salon|studio|barbershop|bookshop|bookstore|drugstore|tearoom|restaurant|canteen|cantina|lounge|casino|arcade|gym|dojo|lab|laboratory|embassy|consulate|registry|agency|bureau|depot|brewery|greenhouse|orphanage|boarding ?house|guild ?hall|guild ?house|laund(?:ry|romat)|launderette|supermarket|grocer(?:y|'s)?|butcher'?s|cinema|court|prison|jail|morgue|dentist'?s|pawnshop|barber'?s|tailor'?s|florist(?:'?s)?|flowers|drugs|outfitters?|haberdashery|speakeasy|night ?club|club|gallery|observatory|mill|stables?|lunch(?:eon)? ?(?:counter|room)|soda fountain)$/iu;
/** What people go into, or up to, that is no building of a town. */
const NO_BUILDING =
  /\b(?:gates?|streets?|alley|lane|road|square|plaza|park|garden|fields?|market|docks?|harbou?r|wharf|quay|pier|bridge|woods?|forest|caves?|caverns?|mines?|pit|crypts?|tombs?|barrow|cairn|ruins?|dungeon|sewers?|tunnels?|lair|den|camp|tent|car|cab|taxi|bus|truck|van|wagon|cart|carriage|ship|boat|shuttle|train|water|river|lake|hills?|mountains?|valley|town|city|village|country(?:side)?|wilds?|north|south|east|west|them|crowd|fight|battle|night|rain|dark(?:ness)?|cold|light|rooms?|door(?:way)?|corridor|cellar|basement|attic|yard|stairs|upstairs|downstairs|counter|table|bed|back|front|work|sleep|action|cover|position|shadows?|trees|bushes|line|queue|ground|floor)$/iu;
/** Whether a place the player goes to is a building of the town: one of a kind towns have, or any common name for a thing
 *  the player says they go into (a laundromat, Sonnet modern playtest, 2026-12-25). */
export const isToldBuilding = (name: string, inside: boolean) =>
  TOLD_BUILDING.test(name) || (inside && /(?:^|\s)\p{Ll}[\p{L}'’-]{3,}$/u.test(name) && !NO_BUILDING.test(name));

/** Whether the name a reply's place tag gives is a building of the town it left the party in, by a kind or by its owner
 *  ("Dr. Szabo's rooms"), not a quarter, a road or another place of the world. (Sonnet 1920s playtest, 2026-12-25: every
 *  shop was tagged as a place, and the party was left at the last door or on the map.) */
export function isTaggedBuilding(name: string, worldPlaces: ReadonlyArray<string>) {
  if (worldPlaces.some((place) => bare(place) === bare(name))) return false;
  if (TOLD_BUILDING.test(name)) return true;
  return /\p{L}['’]s?\s+\p{L}/u.test(name) && (!NO_BUILDING.test(name) || /\b(?:rooms?|counter)$/iu.test(name));
}

/** The last turn each game's town has followed, so one told while the map was shown is followed when the town opens. */
export const followedTurns = new Map<string, string>();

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
