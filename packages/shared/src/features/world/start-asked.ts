// Where the player's own words have the game begin, when the world's brief marks no starting place: the lore's own
// bunker they live in, or a home underground no lore names (Sonnet bunker game, 2026-12-25: survivors with a room in
// "The Bunker" began in the biggest city, under the open sky).
import type { WorldBrief } from "../../schemas/world-brief.schema.js";
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { worldHoldKindOf, type WorldHoldKind } from "./hold-kinds.js";
import { WORLD_STARTER_KITS } from "./starter-kits.js";

/** Says somebody lives somewhere, or that the story opens there. */
const HOME =
  /\b(?:starts?|starting|begins?|beginning|opens?|opening|lives?|living|homes?|belongs?|members? of|based|grew up|quarters|rooms? in|bunks?|dwell\w*|resid\w*|housed|shelter(?:s|ed|ing) in)\b/iu;
/** What they mean to do, or did once, is not where they are. */
const ELSEWHERE =
  /\b(?:travel|journey|head|reach|find|seek|search|look(?:ing)? for|escap\w*|fled|left|former(?:ly)?|used to|once lived|destroyed)\b/iu;
const plain = (name: string) =>
  name
    .toLowerCase()
    .replace(/^(?:the|an?)\s+/u, "")
    .trim();
const holds = (text: string, name: string) =>
  name.length > 2 &&
  new RegExp(`(?<![\\p{L}\\p{N}])${name.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}(?![\\p{L}\\p{N}])`, "iu").test(text);

/** The brief with the starting place the player's words name, or `startBelow`: the kind of underground home they live
 *  in when the brief has none. The same brief when they say nothing, or it has a start already. */
export function worldStartAsked<Brief extends Pick<WorldBrief, "places"> & { startBelow?: WorldHoldKind }>(
  kit: Pick<WorldKit, "layers">,
  brief: Brief,
  text: string,
): Brief {
  if (brief.places.some((place) => place.start)) return brief;
  const lines = text.split(/(?<=[.!?;])\s+|\n+/u).filter((line) => !ELSEWHERE.test(line));
  const said = lines.filter((line) => HOME.test(line));
  const towns = brief.places.filter((place) => kit.layers.find((layer) => layer.id === place.layer)?.settlements);
  if (!said.length) {
    // A setting that names one town and says no more of a start is set in that town ("the rusting port city of
    // Saltreach, where salvage crews fight": Sonnet Genesys playtest, 2026-12-26, which began in another one).
    // Of several, the one the words open with is where they are set: "Arkham, Massachusetts, autumn 1925. ... a house on
    // French Hill" (Sonnet Call of Cthulhu playtest, 2026-12-27, which began in a made-up city beside it).
    const only = towns.filter((place) => lines.some((line) => holds(line, plain(place.name))));
    const opens = only.filter((place) =>
      text.split(/\n+/u).some((part) => {
        const [first = ""] = part.trim().split(/\s*[,.:;(\u2013\u2014]/u);
        return plain(first.replace(/^(?:in|at|inside)\s+/iu, "")) === plain(place.name);
      }),
    );
    const start = only.length === 1 ? only[0] : opens.length === 1 ? opens[0] : undefined;
    return start
      ? { ...brief, places: brief.places.map((place) => (place === start ? { ...place, start: true } : place)) }
      : brief;
  }
  const kinds = new Set(said.map((line) => worldHoldKindOf("", line)));
  const named = towns.filter((place) => said.some((line) => holds(line, plain(place.name))));
  const below = towns.filter((place) => {
    const kind = worldHoldKindOf(place.name, place.note);
    return kind && kinds.has(kind);
  });
  const start = named.length === 1 ? named[0] : !named.length && below.length === 1 ? below[0] : undefined;
  if (start)
    return { ...brief, places: brief.places.map((place) => (place === start ? { ...place, start: true } : place)) };
  const kind = [...kinds].find(Boolean);
  return kind && !named.length && !below.length ? { ...brief, startBelow: kind } : brief;
}

/** The brief with the player's own story for its present day, where that is still the kit's summary: what they wrote as
 *  the setting, else a story told under Preferences. A few words ("dark fantasy", "much dialogue, no permadeath") tell
 *  none. */
export function worldPremiseAsked<Brief extends { premise: string }>(
  kit: { summary: string },
  brief: Brief,
  setting: string,
  preferences = "",
): Brief {
  if (brief.premise !== kit.summary) return brief;
  const story = [
    [setting, 9],
    [preferences, 20],
  ] as const;
  const told = story
    .map(([text, words]) => [text.trim().replace(/\s+/gu, " "), words] as const)
    .find(([text, words]) => text !== kit.summary && text.split(" ").length >= words)?.[0];
  if (!told) return brief;
  return { ...brief, premise: told.length > 600 ? told.slice(0, 600).replace(/\s+\S*$/u, "") : told };
}

/** The brief with this kit's own summary where its premise is still another kit's: the setting was changed after the
 *  draft was begun, and a wasteland kept "Kingdoms and provinces, walled towns" for its present day. */
export function worldBriefOfKit<Brief extends { premise: string }>(
  kit: { id: string; summary: string },
  brief: Brief,
): Brief {
  return WORLD_STARTER_KITS.some(
    (other) => other.id !== kit.id && other.summary !== kit.summary && other.summary === brief.premise,
  )
    ? { ...brief, premise: kit.summary }
    : brief;
}
