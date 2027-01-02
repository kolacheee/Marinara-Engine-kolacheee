import { z } from "zod";
import { WORLD_DEFAULT_ELEMENTS, worldElementId, type WorldElementSet } from "./world/elements.js";

export const GAME_DIFFICULTIES = ["casual", "normal", "hard", "brutal"] as const;
export type GameDifficulty = (typeof GAME_DIFFICULTIES)[number];
/** Older setups stored display labels; unknown imported values retain Normal rules. */
export function normalizeGameDifficulty(value: unknown): GameDifficulty {
  const key = typeof value === "string" ? value.trim().toLowerCase() : "";
  return GAME_DIFFICULTIES.includes(key as GameDifficulty) ? (key as GameDifficulty) : "normal";
}
/** Traditional/legacy Engine rules only. Alternative rulesets must supply their own difficulty policy;
 * do not carry these damage multipliers into 5e, V20, or another ruleset by default. */
export const ENEMY_DAMAGE_MULTIPLIERS: Record<GameDifficulty, number> = {
  casual: 0.6,
  normal: 1,
  hard: 1.3,
  brutal: 1.6,
};
/** Changes decision consistency, never personality, legality or companion competence. */
export const ENEMY_AI_VARIATION: Record<GameDifficulty, number> = {
  casual: 2.5,
  normal: 1,
  hard: 0.4,
  brutal: 0.15,
};

export const WEATHER_TYPES = [
  "clear",
  "cloudy",
  "overcast",
  "rain",
  "heavy_rain",
  "storm",
  "snow",
  "blizzard",
  "fog",
  "wind",
  "hail",
  "sandstorm",
  "heat_wave",
  // space (owner, 2027-01-01): weather of the star map, felt only by a party out in it (on a hull, in a suit)
  "ion_storm",
  "solar_flare",
  "nebula_surge",
  "debris_shower",
  "radiation",
  "gravity_lensing",
] as const;
export type WeatherType = (typeof WEATHER_TYPES)[number];
/** The weathers of open space: a planet never has them, and space has none of the others. */
export const SPACE_WEATHER_TYPES = Object.freeze([
  "ion_storm",
  "solar_flare",
  "nebula_surge",
  "debris_shower",
  "radiation",
  "gravity_lensing",
] as const satisfies readonly WeatherType[]);
export type SpaceWeatherType = (typeof SPACE_WEATHER_TYPES)[number];
export function isSpaceWeather(type: unknown): type is SpaceWeatherType {
  return SPACE_WEATHER_TYPES.includes(type as SpaceWeatherType);
}
export function normalizeWeatherType(value: unknown): WeatherType | undefined {
  if (typeof value !== "string") return undefined;
  const key = value.trim().toLowerCase().replace(/[ -]+/g, "_");
  const aliases: Record<string, WeatherType> = {
    rainy: "rain",
    snowy: "snow",
    windy: "wind",
    stormy: "storm",
    foggy: "fog",
    sunny: "clear",
    ion: "ion_storm",
    flare: "solar_flare",
    solar_storm: "solar_flare",
    meteor_shower: "debris_shower",
    meteors: "debris_shower",
    debris: "debris_shower",
    radiation_belt: "radiation",
    radiation_storm: "radiation",
    lensing: "gravity_lensing",
    gravity_well: "gravity_lensing",
  };
  return WEATHER_TYPES.includes(key as WeatherType)
    ? (key as WeatherType)
    : Object.hasOwn(aliases, key)
      ? aliases[key]
      : undefined;
}
export const combatWeatherSchema = z.object({
  version: z.literal(1),
  type: z.enum(WEATHER_TYPES),
  wind: z.enum(["calm", "breezy", "windy", "gale"]),
  visibility: z.enum(["clear", "reduced", "poor"]),
  exposure: z.enum(["exposed", "sheltered", "unknown"]),
  /** Out on a ship's hull, whatever weather space has. */
  hull: z.literal(true).optional(),
  /** (fork) An alien world's sky: its rain is acid, its snow methane, its storms ash. */
  exotic: z.enum(["acid", "ash", "methane"]).optional(),
});
export type CombatWeather = z.infer<typeof combatWeatherSchema>;
export interface CombatAttackTraits {
  projectile?: boolean;
  requiresSight?: boolean;
}
/** Engine weather rules use explicit traits, never translated ability names. */
export function combatWeatherEffects(weather?: CombatWeather) {
  const exposed = weather?.exposure === "exposed";
  const wet = exposed && ["rain", "heavy_rain", "storm"].includes(weather.type);
  // an ion storm charges the air as a thunderstorm does, without the rain that damps fire
  const charged = wet || (exposed && weather.type === "ion_storm");
  return {
    fireMultiplier: wet ? 0.85 : 1,
    lightningMultiplier: charged ? 1.15 : 1,
    projectilePenalty: exposed ? (weather.wind === "gale" ? 15 : weather.wind === "windy" ? 10 : 0) : 0,
    sightPenalty: exposed ? (weather.visibility === "poor" ? 15 : weather.visibility === "reduced" ? 5 : 0) : 0,
    walkingCost: exposed && ["snow", "blizzard", "gravity_lensing"].includes(weather.type) ? 1 : 0,
    /** Space weather that hurts a party out in it (owner, 2027-01-01): percent of each fighter's max HP a round. */
    harmPercent: exposed ? (SPACE_HARM[weather.type] ?? (weather.exotic ? ALIEN_HARM[weather.exotic][weather.type] : 0) ?? 0) : 0,
  };
}
/** An alien sky's rain or snow bites whoever is out in it (owner, 2027-01-02): percent of max HP a round (my numbers). */
const ALIEN_HARM: Record<"acid" | "ash" | "methane", Partial<Record<WeatherType, number>>> = {
  acid: { rain: 3, heavy_rain: 4, storm: 5 },
  methane: { snow: 4, blizzard: 6 },
  ash: { storm: 4, heavy_rain: 3, rain: 2 },
};
/** What the weather that bites is called in a fight's log: "acid rain", not "rain", on an acid world. */
export function combatWeatherName(weather: CombatWeather | undefined): string {
  if (!weather) return "";
  const plain = weather.type.replace(/_/gu, " ");
  if (!weather.exotic || !ALIEN_HARM[weather.exotic][weather.type]) return plain;
  if (weather.exotic === "acid") return `acid ${plain === "storm" ? "storm" : "rain"}`;
  if (weather.exotic === "methane") return `methane ${plain}`;
  return weather.type === "storm" ? "ash storm" : "ash fall";
}
/** How hard each space weather bites an exposed fighter each round, in percent of max HP (my numbers, 2027-01-01). */
const SPACE_HARM: Partial<Record<WeatherType, number>> = { solar_flare: 10, radiation: 6, debris_shower: 4 };
/** Words that put a fight outside the hull: in space only these leave anybody in its weather. */
const OUT_IN_SPACE =
  /\b(?:space[ -]?walk(?:s|ing)?|on the (?:outer )?hull|outer hull|hull (?:plating|exterior)|outside the (?:ship|station|hull|airlock)|open vacuum|(?:vac|void|pressure|space)[ -]?suits?|untethered|mag(?:netic|-)? ?boots)\b/iu;
/** (in capitals only: somebody called Eva is no spacewalk) */
const EVA = /\bEVAs?\b/u;
export const toldOutInSpace = (text: string | undefined): boolean =>
  !!text && (OUT_IN_SPACE.test(text) || EVA.test(text));
/** Words only a walk in open space has, not a suit worn on a moon or a ship standing on its landing field. */
const SPACE_WALK =
  /\b(?:space[ -]?walk(?:s|ing)?|(?:on|along|across|over) the (?:\p{L}+ )?hull|(?:outer|exposed) (?:\p{L}+ )?hull|hull plating|open vacuum|(?:adrift|drifting|floating) in (?:open |deep )?space|untethered)\b/iu;
export const toldSpaceWalk = (text: string | undefined): boolean => !!text && (SPACE_WALK.test(text) || EVA.test(text));
/** What an exposed fighter with this much health loses to the weather as a round turns; 0 for none. */
export function weatherHarm(weather: CombatWeather | undefined, maxHp: number): number {
  const { harmPercent } = combatWeatherEffects(weather);
  return harmPercent && maxHp > 0 ? Math.max(1, Math.round((maxHp * harmPercent) / 100)) : 0;
}
/** Percentage points, bounded so weather never makes a legal attack impossible. */
export function weatherHitPenalty(weather: CombatWeather | undefined, traits: CombatAttackTraits): number {
  const effects = combatWeatherEffects(weather);
  return Math.min(
    25,
    (traits.projectile ? effects.projectilePenalty : 0) + (traits.requiresSight ? effects.sightPenalty : 0),
  );
}
/** How the weather moves an element's hit: exposed rain and storms damp a hot element (fire) and feed a
 *  charged one (lightning), as the game's element set says which they are. */
export function weatherDamageMultiplier(
  weather: CombatWeather | undefined,
  element?: string,
  elements: WorldElementSet = WORLD_DEFAULT_ELEMENTS,
): number {
  const effects = combatWeatherEffects(weather);
  const id = worldElementId(elements, element);
  const favoured = elements.elements.find((each) => each.id === id)?.weather;
  return favoured === "hot" ? effects.fireMultiplier : favoured === "charged" ? effects.lightningMultiplier : 1;
}

/** Classic uses opposed d20 rolls; five percentage points become one roll modifier. */
export function classicAttackModifier(
  attack: number,
  weather: CombatWeather | undefined,
  traits: CombatAttackTraits,
): number {
  return Math.floor(attack / 3) - Math.ceil(weatherHitPenalty(weather, traits) / 5);
}
/** Exact hit probability for opposed rolls, without consuming the combat RNG. */
export function classicHitProbability(
  attack: number,
  defense: number,
  weather: CombatWeather | undefined,
  traits: CombatAttackTraits,
): number {
  const difference = classicAttackModifier(attack, weather, traits) - Math.floor(defense / 3);
  let hits = 0;
  for (let roll = 1; roll <= 20; roll++) hits += Math.max(0, Math.min(20, roll + difference));
  return hits / 400;
}
