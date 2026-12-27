// A setting that names a real place is played there: "a night reporter in London in 1926" gets the real London, its
// year and its country's money, without the player finding the switch for the real Earth (Sonnet 1920s playtest,
// 2026-12-26: London was a made-up "Highcombe" that charged dollars).
import type { WorldBrief } from "../../schemas/world-brief.schema.js";
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { worldKitArtFamily } from "./art-family.js";
import type { WorldEarthData } from "./earth-sample.js";
import { worldEarthFold } from "./real-cities.js";

/** A city smaller than this is as likely somebody's invented town, unless it is a capital. */
export const WORLD_KNOWN_CITY = 300_000;
/** But for those everybody knows. (Sonnet Fate playtest, 2026-12-27: Venice was "a modest harbor town on the coast of
 *  Dorrance".) */
const FAMOUS = new Set(
  "venice,oxford,cambridge,york,canterbury,brugge,innsbruck,salzburg,pisa,siena,dubrovnik,savannah,anchorage,key west,galway,bergen,delft,toledo,cadiz,perugia,ravenna".split(
    ",",
  ),
);
/** Whether a city of the Earth data is one its name alone means. */
export const worldCityKnown = (city: { name: string; pop: number; capital?: unknown }) =>
  city.pop >= WORLD_KNOWN_CITY || !!city.capital || FAMOUS.has(worldEarthFold(city.name));
/** Names people use for a city that its own country calls something else. */
const CITY_CALLED: Record<string, string> = { bruges: "brugge", venezia: "venice", firenze: "florence" };
const NAME = "(\\p{Lu}[\\p{L}'’.-]*(?:\\s+\\p{Lu}[\\p{L}'’.-]*){0,3})";
/** The words a real place stands behind ("in rainy London", "the streets of Berlin"), or a setting that begins with it
 *  ("London, 1926"). A name anywhere else may be a person's. */
const PLACED = new RegExp(
  `(?<![\\p{L}\\p{N}])(in|around|near|at|outside|across|under|beneath|of|to)\\s+(?:the\\s+)?(?:[a-z][a-z-]*\\s+){0,2}?${NAME}`,
  "gu",
);
/** The city or state after a smaller place: "in Homestead, Pittsburgh". */
const WITHIN = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:in|around|near|at|outside|of)\\s+(?:the\\s+)?\\p{Lu}[\\p{L}'’.-]*(?:\\s+\\p{Lu}[\\p{L}'’.-]*){0,3},\\s+${NAME}`,
  "gu",
);
/** Countries whose states are spoken of as places of their own ("a small town in Pennsylvania"). */
const OF_STATES = new Set(["United States of America", "Canada", "Australia"]);
const OPENS = new RegExp(`^${NAME}(?=\\s*(?:[,:;(–—-]|in\\s|during\\s|after\\s|before\\s|\\d|$))`, "u");
/** Or one said beside its year, after the street it holds, as somebody's quarter or as the setting itself ("Chicago 1998",
 *  "47th Street, Chicago, in the autumn", "on Chicago's South Side", "modern-day Chicago", "the city is Chicago"). */
const YEAR = "(?:1[0-9]|20)\\d\\ds?";
const BESIDE = [
  `(?<![\\p{L}\\p{N}])${NAME},?\\s+(?:in\\s+)?(?:the\\s+)?(?:(?:early|late|mid|spring|summer|autumn|fall|winter)[\\s-]+(?:of\\s+)?)?${YEAR}`,
  `(?<![\\p{L}\\p{N}])${YEAR}(?:['’]s?)?\\s+${NAME}`,
  `(?:Street|St\\.?|Avenue|Ave\\.?|Road|Square|Lane|Side|District|Quarter|Park|Station|Hill|Row|Boulevard|Quay|Heights|Town|End|Market|Bridge),\\s+${NAME}(?=\\s*(?:[,.;:(–—]|$))`,
  `(?<![\\p{L}\\p{N}])(?:on|through|throughout|within|over)\\s+(?:the\\s+)?${NAME}['’]s\\s+\\p{Lu}`,
  `(?<![\\p{L}\\p{N}])(?:[Mm]odern|[Pp]resent|[Pp]resent[\\s-][Dd]ay|[Mm]odern[\\s-][Dd]ay|[Cc]ontemporary|[Mm]edieval|[Vv]ictorian|[Ee]dwardian|[Pp]ost-?war|[Pp]rohibition(?:-[Ee]ra)?)\\s+${NAME}`,
  `(?:[Cc]ity|[Tt]own|[Ss]etting|[Ll]ocation|[Pp]lace)\\s+is\\s+${NAME}`,
].map((each) => new RegExp(each, "gu"));
/** Cities that open a sentence as another word. */
const WORDS = new Set(["nice", "mobile", "split", "orange", "reading", "bath"]);
/** Countries by the names people use for them. */
const CALLED: Record<string, string> = {
  england: "United Kingdom",
  scotland: "United Kingdom",
  wales: "United Kingdom",
  britain: "United Kingdom",
  "great britain": "United Kingdom",
  "united states": "United States of America",
  america: "United States of America",
  usa: "United States of America",
  holland: "Netherlands",
  "soviet union": "Russia",
};

export interface WorldEarthAsked {
  /** The place as the Earth data calls it. */
  name: string;
  /** It is a city the game can start in. */
  city: boolean;
  country: string;
  year?: number;
  /** Where the city is: the one the words mean, not the biggest of its name. */
  lon?: number;
  lat?: number;
}

/** The year a setting says it is in: "1926", "the 1880s". */
export function worldYearTold(text: string): number | undefined {
  const said = /(?<![\p{L}\p{N}])(1[0-9]\d\d|20\d\d)(s)?(?![\p{L}\p{N}])/u.exec(text);
  return said ? Number(said[1]) + (said[2] ? 5 : 0) : undefined;
}

/** The real place a setting's own words put the game in, or null. Fantasy keeps its own maps, whatever it is named. */
export function worldEarthAsked(
  data: Pick<WorldEarthData, "features">,
  kit: Pick<WorldKit, "id" | "scale"> & { family?: string },
  text: string,
): WorldEarthAsked | null {
  const family = worldKitArtFamily(kit);
  if (kit.scale === "sector" || !family || family === "fantasy") return null;
  const cities = new Map<string, WorldEarthData["features"]["cities"][number]>();
  const countries = new Map<string, string>();
  const states = new Map<string, WorldEarthData["features"]["cities"][number]>();
  const smaller = new Map<string, WorldEarthData["features"]["cities"][number][]>();
  for (const city of [...data.features.cities].sort((a, b) => b.pop - a.pop)) {
    const name = worldEarthFold(city.name);
    if (worldCityKnown(city) && !cities.has(name)) cities.set(name, city);
    else smaller.set(name, [...(smaller.get(name) ?? []), city]);
    countries.set(worldEarthFold(city.country), city.country);
    // A state is told by its biggest city.
    const state = city.state && OF_STATES.has(city.country) ? worldEarthFold(city.state) : "";
    if (state && !states.has(state)) states.set(state, city);
  }
  const year = worldYearTold(text) ?? (family === "jazz_age" ? 1925 : undefined);
  const when = year === undefined ? {} : { year };
  let land: WorldEarthAsked | null = null;
  const folded = worldEarthFold(text);
  /** The city of that name in the country or state said right after it: "Salem, Massachusetts". */
  const saidWithLand = (name: string) =>
    [...(smaller.get(name) ?? []), ...(cities.has(name) ? [cities.get(name)!] : [])].find((city) =>
      [
        city.country,
        city.state,
        ...Object.entries(CALLED).flatMap(([said, country]) => (country === city.country ? [said] : [])),
      ].some((land) => land && folded.includes(`${name}, ${worldEarthFold(land)}`)),
    );
  for (const line of text.split(/\n+|(?<=[.!?;:])\s+/u))
    for (const [said, behind] of [
      ...[...line.trim().matchAll(PLACED)].map((each) => [each[2]!, each[1]!] as const),
      ...[...line.matchAll(WITHIN)].map((each) => [each[1]!, "in"] as const),
      ...(OPENS.exec(line.trim())
        ?.slice(1)
        .map((each) => [each, ""] as const) ?? []),
      ...BESIDE.flatMap((each) => [...line.matchAll(each)].map((found) => [found[1]!, ""] as const)),
    ]) {
      const words = said.replace(/['’]s$/u, "").split(/\s+/u);
      for (let count = words.length; count > 0; count--) {
        const name = worldEarthFold(
          words
            .slice(0, count)
            .join(" ")
            .replace(/['’]s$|[.'’-]+$/gu, ""),
        );
        const city =
          saidWithLand(name) ??
          (!behind && WORDS.has(name)
            ? undefined
            : (cities.get(CITY_CALLED[name] ?? name) ?? cities.get(name.replace(/\s+city$/u, ""))));
        if (city) return { name: city.name, city: true, country: city.country, lon: city.lon, lat: city.lat, ...when };
        // (Georgia, Jordan and Chad are a state's and people's names too: only where the story is in one)
        const country = behind === "in" || CALLED[name] ? (CALLED[name] ?? countries.get(name)) : undefined;
        if (country) {
          land ??= { name: country, city: false, country, ...when };
          break;
        }
        const state = behind === "in" ? states.get(name) : undefined;
        if (state) {
          const { lon, lat } = state;
          if (!land || land.lon === undefined)
            land = { name: state.state!, city: false, country: state.country, lon, lat, ...when };
          break;
        }
      }
    }
  return land;
}

/** A brief nothing is written in yet, with the real city as the place the party starts in and the player's own words as
 *  its present day instead of the kit's (a kit tells of its own country). */
export function worldBriefAsked(
  kit: Pick<WorldKit, "layers" | "summary">,
  brief: WorldBrief,
  asked: WorldEarthAsked,
  setting: string,
): WorldBrief {
  const layer = kit.layers.find((each) => each.settlements)?.id;
  const told = setting.trim().replace(/\s+/gu, " ");
  const premise = told.length > 600 ? told.slice(0, 600).replace(/\s+\S*$/u, "") : told;
  return {
    ...brief,
    ...(brief.premise === kit.summary && premise ? { premise } : {}),
    ...(asked.city && layer && !brief.places.length
      ? { places: [{ name: asked.name, layer, tags: [], start: true as const }] }
      : {}),
  };
}
