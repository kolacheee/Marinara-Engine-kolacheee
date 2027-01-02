import {
  isSpaceWeather,
  lastGamePlace,
  toldOutInSpace,
  toldSpaceWalk,
  worldSceneForPlace,
  worldSceneLike,
  type WorldBattlefields,
} from "@marinara-engine/shared";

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

/** Words only the open deck of a ship has, a deck of any kind, and a ship or the sea beside it. */
const SHIP_DECK =
  /\b(?:quarterdeck|forecastle|foredeck|afterdeck|poop deck|weather deck|main ?deck|ship'?s deck|gunwales?|bulwarks?|bowsprit|main ?mast|foremast)\b/iu;
const ON_DECK = /\b(?<!(?:below|under) )decks?\b/iu;
const SHIP =
  /\b(?:ships?|boats?|brigs?|brigantines?|sloops?|schooners?|galleons?|frigates?|galleys?|warships?|cutters?|cogs?|caravels?|junks?|dhows?|longships?|ferry|barges?|riverboats?|steamers?|steamships?|trawlers?|at sea|waves|rigging|sails|masts?|boarders?)\b/iu;
const BELOW =
  /\b(?:below ?decks?|under ?decks?|in(?:side)? (?:the|its|her) (?:cargo )?(?:hold|cabin|galley|engine room)|gun ?deck)\b/iu;

/** Whether a fight is told on the open deck of a ship on the water (boarders were fought off on a meadow: playtest,
 *  2027-01-02). A starship's decks are rooms. */
export function toldAfloat(environment: string | undefined, words: string | null | undefined): boolean {
  const said = words ?? "";
  if (environment === "spaceship" || BELOW.test(said)) return false;
  return SHIP_DECK.test(said) || (ON_DECK.test(said) && SHIP.test(said));
}

/** The weather behind a fight the story tells, from what holds over the game: under a roof there is none, and space
 *  weather only reaches whoever is told to be out on the hull. */
export function toldFightWeather(
  raw: unknown,
  environment: string | undefined,
  words: string,
): { type: string; wind?: string; visibility?: string; exposure: string } | null {
  const sky = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const type = typeof sky.type === "string" ? sky.type : "clear";
  const space = isSpaceWeather(type as never);
  const onHull = (space || environment === "spaceship") && toldOutInSpace(words);
  if (environment === "spaceship" && !space) return onHull ? { type: "clear", exposure: "exposed" } : null;
  if (typeof sky.type !== "string") return null;
  return {
    type,
    ...(typeof sky.wind === "string" ? { wind: sky.wind } : {}),
    ...(typeof sky.visibility === "string" ? { visibility: sky.visibility } : {}),
    exposure: space
      ? onHull
        ? "exposed"
        : "sheltered"
      : ["dungeon", "cave", "mansion", "castle"].includes(environment ?? "")
        ? "sheltered"
        : "exposed",
  };
}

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
  const walked =
    fields.scenes.some((one) => one.like === "spaceship" && one.label !== one.like) &&
    (toldSpaceWalk(place) || toldSpaceWalk(words));
  const word = walked
    ? "spaceship"
    : (worldSceneForPlace(fields, undefined, place) ?? worldSceneForPlace(fields, undefined, words, place));
  return {
    environment: worldSceneLike(fields, word) ?? (inTown ? "city" : undefined),
    words: `${place}. ${words}`,
    ...(place ? { place } : {}),
  };
}
