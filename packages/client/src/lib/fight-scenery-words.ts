import { lastGamePlace, worldSceneForPlace, worldSceneLike, type WorldBattlefields } from "@marinara-engine/shared";

/** What a place told in a town has water beside it by. (A loading dock is a door for goods.) */
const DOCK = /\b(?<!loading )docks?\b|\b(?:dockside|quays?|quayside|wharf|wharves|piers?|jetty)\b/iu;
const HARBOR = /\b(?:harbou?r|canals?|canalside)\b/iu;
const BRIDGE = /\b(?:foot|draw|rope)?bridges?\b/iu;
/** Beside or under one is not on it. */
const NOT_ON_BRIDGE =
  /\b(?:under|below|beneath|near|past|beyond|behind|toward|towards) (?:the|a|an) (?:\w+ ){0,2}\w*bridge\b/iu;
const OPEN = new Set(["city", "plains", "forest", "water", "mountains", "swamp", "snow", "desert", "wasteland"]);

/** What the fighters stand on over the water. */
export type FightDeck = "bridge" | "dock";

/** The scenery behind a fight, from its scene and the words that tell the place: a harbor or a canal shows its water, and
 *  a fight on a bridge or a dock stands on its planks. */
export function sceneryTold(
  environment: string | undefined,
  words: string | null | undefined,
): { environment: string | undefined; deck?: FightDeck } {
  const said = words ?? "";
  if (environment && !OPEN.has(environment)) return { environment };
  const inTown = !environment || environment === "city" || environment === "water";
  const onBridge = BRIDGE.test(said) && !NOT_ON_BRIDGE.test(said);
  const deck = onBridge ? "bridge" : inTown && DOCK.test(said) ? "dock" : undefined;
  return {
    environment: deck || (inTown && HARBOR.test(said)) ? "water" : environment,
    ...(deck ? { deck } : {}),
  };
}

/** The scene of a fight the story tells: the place it was last said to be at, else the words the fight began with. */
export function toldFightScene(
  fields: WorldBattlefields,
  replies: readonly string[],
  opening: string,
  inTown: boolean,
): { environment: string | undefined; words: string; place?: string } {
  const place = lastGamePlace(replies)?.name ?? "";
  const words = opening.replace(/\[[^\]]*\]/gu, " ").replace(/\s+/gu, " ");
  const word = worldSceneForPlace(fields, undefined, place) ?? worldSceneForPlace(fields, undefined, words, place);
  return {
    environment: worldSceneLike(fields, word) ?? (inTown ? "city" : undefined),
    words: `${place}. ${words}`,
    ...(place ? { place } : {}),
  };
}
